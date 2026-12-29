/* On Peace — Shared, read-only compatibility guide. Offers stay in the stock views. */
(function(){
'use strict';
const kinds=['Dalle','Batterie','Clavier'];
const prefixes=[
 ['Dalle',/^(?:dalles?|[ée]crans?|lcd|screens?|دال|شاش[ةه]|الشاشة)/i],
 ['Batterie',/^(?:batter(?:ies?|y)|بطاري[ةه]|البطارية)/i],
 ['Clavier',/^(?:claviers?|keyboards?|كلافي|الكلافي|لوحة المفاتيح)/i],
 ['Carcasse',/^(?:coques?|carcasses?|ch[aâ]ssis)/i],
 ['Chargeur',/^(?:chargeurs?|شارجر)/i]
];
function parse(raw){
 let term=OPSmart.alias(raw).trim().replace(/^(?:calavier|clavire|clavvier)\b/i,'Clavier').replace(/^شاحن/,'Chargeur').replace(/^charger\b/i,'Chargeur'),kind='';
 for(const [name,re] of prefixes){
  const start=term.match(re);
  if(!start)continue;
  const end=term.slice(start[0].length);
  if(end&&!/^[\s:،,-]/.test(end))continue;
  kind=name;term=end.replace(/^[\s:،,-]+/,'');break
 }
 return {kind,term:term.replace(/^ديل(?=\s|$)/i,'Dell').replace(/^apple\s+(?=macbook)/i,'')}
}
const key=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f\s‐‑–—_-]+/g,'').toLowerCase();
function sameModel(label,term){
 const q=key(term);
 if(key(label)===q)return true;
 if(!/\d/.test(q))return false;
 const words=label.split(/\s+/);
 // Keep variant suffixes intact (4732 and 4732Z are different PCs).
 for(let i=1;i<words.length;i++){
  const end=words.slice(i).join(' ');
  if(key(end)===q||key(words[0]+end)===q)return true
 }
 return false
}
function includesWords(value,term){
 const flat=key(value);
 return flat.includes(key(term))||term.split(/\s+/).every(w=>flat.includes(key(w)))
}
const cache=new WeakMap();
async function loadGuide(db){
 if(!cache.has(db)){
  const request=(async()=>{
   const rows=[];
   for(let start=0;;start+=250){
    const {data,error}=await db.from('pc_part_compatibility')
     .select('kind,reference,details,compatible_pcs,sources')
     .order('kind').order('reference').range(start,start+249);
    if(error||!data)throw error||new Error('Guide');
    rows.push(...data);
    if(data.length<250)break
   }
   return {rows,models:[...new Set(rows.flatMap(row=>row.compatible_pcs))]}
  })();
  cache.set(db,request);
  request.catch(()=>cache.delete(db))
 }
 return cache.get(db)
}
function find(guide,{kind,term,model,reference}){
 const q=key(term);
 const scope=guide.rows.filter(row=>!kind||row.kind===kind);
 // A panel may have a supplier code and a separate number printed on the LCD.
 const byRef=scope.filter(row=>key(row.reference)===q||(
  row.kind==='Dalle'&&row.details.split(' · ').some(v=>/^[a-z]+[0-9][a-z0-9-]{5,}$/i.test(v)&&key(v)===q)
 ));
 const full=guide.models.filter(v=>key(v)===q);
 const exact=reference?[]:model?[model]:full.length?full:guide.models.filter(v=>sameModel(v,term));
 if(byRef.length&&(!exact.length||reference))return {rows:byRef};
 if(exact.length===1&&!byRef.length){
  const pc=exact[0];
  return {pc,rows:scope.filter(r=>r.compatible_pcs.some(v=>key(v)===key(pc)))}
 }
 if(exact.length)return {rows:[],models:exact,refs:byRef};
 const models=[...new Set(scope.flatMap(row=>row.compatible_pcs))].filter(v=>includesWords(v,term));
 const spec=OPSmart.analyze((kind||'')+' '+term);
 const refs=scope.filter(r=>key(r.reference).includes(q)||OPSmart.match(spec,r.reference+' '+r.details,r.compatible_pcs,r.kind)===true);
 if(!refs.length&&!models.length&&term.length>=6) {
 const candidates=[...new Set(scope.flatMap(r=>r.compatible_pcs))].filter(v=>OPSmart.near(v,term)).slice(0,6)
 if(candidates.length)return {rows:[],models:candidates,suggest:true}
 }
 return {rows:[],models,refs}
}
function el(tag,cls,text){
 const n=document.createElement(tag);
 if(cls)n.className=cls;
 if(text)n.textContent=text;
 return n
}
function button(text,cb,cls='fit-chip'){
 const n=el('button',cls,text);n.type='button';n.onclick=cb;return n
}
function more(parent,n,render,step=6){
 let i=0;
 function next(){
  const end=Math.min(i+step,n);
  while(i<end)parent.append(render(i++));
  if(i<n){
   const b=button('Afficher plus ('+(n-i)+')',()=>{b.remove();next()},'fit-more');
   parent.append(b)
  }
 }
 next()
}
function links(row){
 const box=el('div','fit-links');
 for(const url of row.sources||[]){
  try{
   const u=new URL(url);
   if(u.protocol!=='https:'||!/(^|\.)(dell|hp|lenovo)\.com$/i.test(u.hostname))continue;
   const a=el('a','','Fiche constructeur'+(row.sources.length>1?' '+(box.childElementCount+1):'')+' ↗');
   a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';box.append(a)
  }catch{}
 }
 return box
}
function tile(row,pc,opts){
 const card=el('div','fit-tile'),head=el('div','fit-head');
 head.append(el('span','fit-tag',row.kind),el('strong','fit-code',row.reference));
 card.append(head);
 if(row.details)card.append(el('div','fit-detail',row.details));
 const labels=[...row.compatible_pcs].sort((a,b)=>Number(key(b)===key(pc))-Number(key(a)===key(pc)));
 if(!labels.length){
  card.append(el('div','fit-note','Compatibilité non renseignée.'));return card
 }
 const all=el('div','fit-models');
 more(all,labels.length,i=>{
  const label=labels[i];
  if(key(label)===key(pc))return el('span','fit-active',label);
  return button(label,()=>opts.onModel(label))
 },4);
 card.append(el('div','fit-count',labels.length+(labels.length===1?' modèle associé':' modèles associés')),all);
 const sources=links(row);
 if(sources.childElementCount)card.append(sources);
 if(opts.onUse)card.append(button(opts.hasSelection?'Remplacer la sélection par cette référence':'Utiliser cette référence',()=>opts.onUse(row),'fit-use'));
 return card
}
const notes={
 Dalle:'Vérifiez la taille, les broches et la position du connecteur.',
 Batterie:'Comparez la référence, la tension et le connecteur avec la batterie d’origine.',
 Clavier:'Vérifiez la disposition des touches, la nappe et le rétroéclairage.'
};
function paint(host,result,opts){
 const {pc,rows,models=[],refs=[]}=result;
 const {kind,onModel}=opts;
 const panel=el('section','fit-panel');
 const title=el('div','fit-title');
 title.append(el('strong','',pc?'Compatibilité · '+pc:'Compatibilité PC'));
 if(rows.length)title.append(el('span','fit-total',rows.length+(rows.length===1?' référence':' références')));
 panel.append(title);
 if(rows.length){
  panel.append(el('div','fit-note','Guide de références · Disponibilité à vérifier dans les annonces.'));
  const grid=el('div','fit-grid');
  more(grid,rows.length,i=>tile(rows[i],pc,opts));
  panel.append(grid);
  const types=[...new Set(rows.map(r=>r.kind))];
  panel.append(el('div','fit-note',types.length===1?notes[types[0]]:'Plusieurs versions existent. Comparez la référence et les connecteurs avec la pièce d’origine.'))
 }else if(models.length||refs.length){
  panel.append(el('div','fit-note',result.suggest?'Orthographe proche · Sélectionnez le modèle exact.':'Précisez le modèle du PC ou la référence de la pièce.'));
  const list=el('div','fit-models');
  more(list,refs.length+models.length,i=>{
   if(i<refs.length){
    const r=refs[i];return button(r.kind+' · '+r.reference,()=>opts.onRef(r))
   }
   const label=models[i-refs.length];return button(label,()=>onModel(label))
  },8);
  panel.append(list)
 }else{
  panel.append(el('div','fit-note','Aucune compatibilité enregistrée'+(kind?' pour cette catégorie':'')+'. Vérifiez la référence complète.'))
 }
 host.replaceChildren(panel)
}
// Only signed-in workspaces can query the existing supplier catalogues.
// An unlinked LCD reference is shown as such and cannot populate a listing.
async function supplier(db,opts){
 const {kind,term}=opts;
 if(!opts.workspace||!['Dalle','Clavier'].includes(kind))return [];
 const spec=OPSmart.analyze(kind+' '+term);
 const technical=kind==='Dalle'&&Object.keys(spec.f).length>0;
 if(!technical&&!/^[\w-]{3,18}$/i.test(term))return [];
 const rpc=kind==='Dalle'?'search_lcd_compatibility':'search_supplier_compatibility';
 const {data,error}=await db.rpc(rpc,{term:technical?'Screen':term});
 if(error)throw error;
 return (data||[]).filter(r=>technical?OPSmart.match(spec,r.reference+' '+r.part_name,r.compatible_pcs||[],kind):key(r.reference)===key(term)).map(r=>({
  kind,reference:r.reference,details:r.part_name,compatible_pcs:r.compatible_pcs||[],sources:[]
 }))
}
const requests=new WeakMap();
function clear(host){
 const old=requests.get(host);if(old)clearTimeout(old.timer);
 requests.delete(host);host.replaceChildren()
}
function render(host,db,opts){
 clear(host);
 const {term,kind}=opts;
 if(!term||key(term).length<2){
  const hint=el('div','fit-hint');
  hint.append(el('strong','','Compatibilité PC'),el('span','',kind?'Saisissez le modèle ou la référence de la pièce.':'Dalle, batterie ou clavier · Recherchez un modèle de PC ou une référence.'));
  const ex=({Dalle:'D540',Batterie:'TNT6H',Clavier:'E096'})[kind];
  hint.append(button('Dell Latitude 5400',()=>opts.onModel('Dell Latitude 5400')));
  if(ex)hint.append(button(ex,()=>opts.onRef({kind,reference:ex})));
  host.append(hint);return
 }
 const request={};
 requests.set(host,request);
 const current=()=>requests.get(host)===request&&host.isConnected;
 request.timer=setTimeout(async()=>{
  if(!current())return;
  host.append(el('div','fit-note','Recherche de compatibilité…'));
  try{
   const guide=await loadGuide(db);
   if(!current())return;
   const result=find(guide,opts);
   if(!result.pc&&!result.models?.length&&(!result.rows.length||opts.workspace&&kind==='Dalle'&&Object.keys(OPSmart.analyze('Dalle '+term).f).length)){
    const extra=await supplier(db,opts);
    if(extra.length){
 const existing=new Set(result.rows.map(r=>key(r.reference)))
 result.rows.push(...extra.filter(r=>!existing.has(key(r.reference))))
 result.refs=result.refs?.filter(r=>!result.rows.some(x=>key(x.reference)===key(r.reference)))||[]
 }
   }
   if(!current())return;
   paint(host,result,opts);
   if(result.rows.length)opts.onResolved?.();
   if(result.pc)opts.onExact?.(result.pc)
  }catch{
   if(!current())return;
   const warning=el('div','fit-hint','Guide de compatibilité indisponible.');
   warning.append(button('Réessayer',()=>render(host,db,opts)));
   host.replaceChildren(warning)
  }
 },opts.immediate?0:130)
}
// The editor only changes local fields after an explicit choice. Saving uses the existing form.
function bindPicker({db,getKind,known,refresh,preview}){
 const $=id=>document.getElementById(id);
 const field=$('supplierRef'),box=$('supplierMatches'),picker=$('fitPicker');
 const refs=$('pcRefs'),form=refs.form,title=form.elements.namedItem('name');
 let previous,imported=null;
 function sync(){
  const kind=getKind();
  if(kind===previous)return;
  previous=kind;
  if(imported&&kind!==imported.kind){
   if(title.value===imported.title)title.value='';
   refs.value='';imported=null;preview()
  }
  picker.hidden=!kinds.includes(kind);
  clear(box);field.value='';
  if(picker.hidden)return;
  $('fitLabel').textContent='Compatibilité · '+kind;
  const ex=({Dalle:'D540',Batterie:'TNT6H',Clavier:'E096'})[kind];
  field.placeholder=kind==='Dalle'?'D540, Dell Latitude 5400 ou 13,3″ 30 pins FHD':ex+' ou Dell Latitude 5400'
 }
 function search(reference=false){
  const kind=getKind(),q=parse(field.value);
  if(!kinds.includes(kind))return;
  if(q.kind&&q.kind!==kind){clear(box);box.textContent='Choisissez la catégorie correspondant à cette pièce.';return}
  render(box,db(),{
   kind,term:q.term,reference,workspace:true,immediate:true,hasSelection:!!refs.value,
   onModel:label=>{field.value=label;search()},
   onRef:row=>{field.value=row.reference;search(true)},
   onUse:row=>{
    if(row.kind!==getKind()||!row.compatible_pcs.length)return;
    if(row.compatible_pcs.some(v=>!known(v))){
     clear(box);box.textContent='Modèle absent du catalogue PC. Actualisez la page avant de continuer.';return
    }
    const name=row.kind+' '+row.reference;
    const auto=!title.value.trim()||title.value===title.dataset.auto||title.value===imported?.title;
    if(auto){title.value=name;title.dataset.auto=''}
    refs.value=row.compatible_pcs.map(v=>known(v).label).join('\n');
    imported={kind,title:auto?name:null};
    $('refSearch').value='';field.value=row.reference;
    refresh();preview();clear(box);
    box.textContent=name+' · '+row.compatible_pcs.length+' PC sélectionné'+(row.compatible_pcs.length>1?'s':'')+'. '+(auto?'Vérifiez la pièce avant de publier.':'Vérifiez aussi le nom de la pièce.')
   }
  })
 }
 $('supplierLookup').onclick=()=>search();
 field.oninput=()=>clear(box);
 field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();search()}};
 form.addEventListener('reset',()=>{
  imported=null;previous=undefined;clear(box);delete title.dataset.auto;
  queueMicrotask(sync)
 });
 sync();return sync
}
window.PCFit={bindPicker,kinds,parse,key,sameModel,includesWords,clear,render};
})();
