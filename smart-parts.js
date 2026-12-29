/* On Peace – analyse locale des désignations */
window.OPSmart=(()=>{
'use strict';
const normalize=s=>String(s??'').normalize('NFKC').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/(\d),(?=\d)/g,'$1.').replace(/[_،;]+/g,' ').replace(/ديل/g,'dell').replace(/ايسر|أيسر/g,'acer').replace(/لينوفو/g,'lenovo').replace(/شاحن|شارجر/g,'chargeur').replace(/شاش[ةه]/g,'dalle').replace(/لوحة المفاتيح|كلافي/g,'clavier').replace(/بطاري[ةه]/g,'batterie').replace(/فولت/g,'v').replace(/امبير/g,'a').replace(/واط/g,'w').replace(/\s+/g,' ').trim();
function alias(s){return String(s||'').replace(/\b(?:lat|latitdue|latitud|lattitude)\.?(?=[\s-]*\d)/ig,'Latitude').replace(/\b(?:think pad|thinkpd)\b/ig,'ThinkPad').replace(/\b(?:el itebook|elite book)\b/ig,'EliteBook').replace(/^ديل/,'Dell').replace(/^لينوفو/,'Lenovo').replace(/^(?:أيسر|ايسر)/,'Acer')}
const labels={range:'Plage de tension',center:'Broche centrale',V:'Tension',A:'Intensité',W:'Puissance',Wh:'Capacité',plug:'Fiche',screen:'Taille',pins:'Broches',resolution:'Définition',signal:'Interface',layout:'Disposition',light:'Rétroéclairage',touch:'Tactile',hz:'Fréquence',memory:'Mémoire',capacity:'Stockage'};
const units={V:' V',A:' A',W:' W',Wh:' Wh',screen:'″',hz:' Hz',pins:' pins',capacity:' Go'};
const types=[['Chargeur',/\b(?:chargeurs?|chargers?|adaptateur secteur|ac adapter)\b/],['Batterie',/\b(?:batteries?|battery)\b/],['Clavier',/\b(?:clavier[s]?|calavier|keyboards?|clavire)\b/],['Dalle',/\b(?:dalle[s]?|screens?|ecrans?|lcd|edp|lvds)\b/],['Carcasse',/\b(?:coque|carcasse|chassis)\b/],['RAM',/\b(?:ram|ddr[345])\b/],['SSD',/\b(?:ssd|nvme)\b/]];
function analyze(raw){
 let s=normalize(alias(raw)),f={},issues=[],kind=types.find(([,r])=>r.test(s))?.[0]||'';
 const brand=s.match(/\b(?:acer|asus|dell|hp|msi|lenovo|apple|toshiba|samsung|huawei|sony|fujitsu|packard bell)\b/)?.[0];
 const set=(k,v)=>{if(f[k]!=null&&f[k]!==v)issues.push(labels[k]+' : plusieurs valeurs');else f[k]=v};
 if(/\d\s*\/\s*\*|\d+\.\s*a\b/.test(s))issues.push('Intensité illisible dans la fiche fournisseur')
 let rest=s.replace(/\b(\d+(?:\.\d+)?)\s*v?\s*[-–]\s*(\d+(?:\.\d+)?)\s*v(?:\s*\/\s*(\d+(?:\.\d+)?)\s*a)?\b/g,(m,lo,hi,amps)=>{
 if(+hi<=+lo)issues.push('Plage de tensions incohérente')
 set('range',+lo+'–'+ +hi+' V');if(amps)set('A',+amps);return ' '
 }).replace(/\b(\d{1,2}(?:\.\d+)?)\s*v?\s*\/\s*(\d{1,2}(?:\.\d+)?)\s*a?(?=\s|$)/g,(m,v,a)=>{if(+v<5||+v>50||+a>20||+a<=0||(!kind&&!a.includes('.')&&!s.match(/\d\s*(?:[wW]\b|[x*×])/))||kind&&kind!=='Chargeur')return m;set('V',+v);set('A',+a);return ' '})
 .replace(/\b(\d+(?:\.\d+)?)\s*[x*×]\s*(\d+(?:\.\d+)?)(?:\s*mm)?(?![\d.])/g,(m,x,y)=>{if(+x>=640&&+y>=320)set('resolution',+x+'×'+ +y);else if(+x<=25&&+y<+x&&+y>0)set('plug',+x+'×'+ +y+' mm');else return m;return ' '})
 .replace(/(\d+(?:\.\d+)?)\s*(wh|hz|ma|v|a|w|pins?|broches?|pouces?|inch(?:es)?|go|gb)(?![a-z])/g,(m,n,u,offset,t)=>{if(offset&&/[a-z]/.test(t[offset-1])&&!/\d[va]$/.test(t.slice(0,offset)))return m;if(u==='ma'){set('A',+n/1000);return ' '}set(({v:'V',a:'A',w:'W',wh:'Wh',hz:'hz',go:'capacity',gb:'capacity'})[u]||(/^(pin|broch)/.test(u)?'pins':'screen'),+n);return ' '})
 .replace(/\b(\d{1,2}(?:\.\d+)?)\s*["″′]{1,2}/g,(_,v)=>{set('screen',+v);return ' '});
 for(const [k,r,v] of [['plug',/\b(?:usb[\s-]*c|type[\s-]*c)\b/g,'USB-C'],['signal',/\b(?:edp|lvds)\b/g],['layout',/\b(?:azerty|qwerty|qwertz)\b/g],['memory',/\bddr[345]\b/g],['resolution',/\b(?:full[\s-]*hd|fhd)\b/g,'1920×1080'],['resolution',/\bhd\+(?!\w)/g,'HD+'],['resolution',/\bhd\b/g,'HD'],['light',/\b(?:non[ -]|sans |no )?(?:retro[\s-]*eclairee?|retro[\s-]*eclairage|backlit)\b/g],['touch',/\b(?:non[ -]|sans |no )?(?:tactile|touch)\b/g]]){
 rest=rest.replace(r,m=>{set(k,v||(['light','touch'].includes(k)?(/^(non[ -]|sans |no )/.test(m)?'Non':'Oui'):m.toUpperCase()));return ' '})
 }
 if(f.plug&&f.plug!=='USB-C')rest=rest.replace(/\b(sans pin|no pin|pin|avec pin)\b/g,m=>{set('center',/^(sans|no)/.test(m)?'Non':'Oui');return ' '})
 if(kind==='Dalle'&&f.pins&&!f.screen)rest=rest.replace(/(?:^|\s)(\d{1,2}(?:\.\d+)?)(?=\s|$)/g,(v,n)=>{if(+n<7||+n>19)return v;set('screen',+n);return ' '})
 if(!kind){if(f.A&&f.V||f.plug)kind='Chargeur';else if(f.screen||f.pins||f.signal)kind='Dalle';else if(f.layout)kind='Clavier';else if(f.Wh)kind='Batterie'}
 if(f.range&&f.V!=null)issues.push('Vérifier les profils de tension')
 if(f.range&&f.A&&f.W&&f.W>Number(f.range.split('–')[1].split(' ')[0])*f.A*1.035)issues.push('Puissance supérieure au maximum indiqué')
 const watts=!f.range&&f.V&&f.A?Math.round(f.V*f.A*100)/100:null;
 if(watts&&f.W&&Math.abs(watts-f.W)>Math.max(1,f.W*.035))issues.push('V × A = '+watts+' W. Vérifier les profils et la puissance annoncée.');
 const missing=({Chargeur:f.plug==='USB-C'?['W']:['V','A','plug'],Dalle:['screen','pins','signal','resolution'],Clavier:['layout','light'],Batterie:['V','Wh']}[kind]||[]).filter(k=>f[k]==null).map(k=>labels[k]);
 const ref=s.match(/(?:^|\s)(?:ref(?:erence)?\s*[:#-]?\s*|p\/n\s*[:#]?\s*)([a-z0-9][a-z0-9./-]+)/i)?.[1]||s.match(/^([a-z0-9-]*\d[a-z0-9-]*)\s+(?=chargeur|clavier|dalle|screen|lcd|batterie)/)?.[1];
 const terms=rest.replace(/\b(?:chargeurs?|chargers?|adaptateur secteur|ac adapter|batteries?|battery|claviers?|keyboards?|dalles?|screens?|ecrans?|lcd|fiche|connecteur|ref(?:erence)?|mm|pour|avec)\b/g,' ').split(/[\s:;,]+/).map(x=>x.replace(/[-_]/g,'')).filter(Boolean)
 return {kind,brand,ref,f,issues:[...new Set(issues)],missing,watts,terms}
}
function match(q,raw,pcs=[],kind=''){
 if(q.issues.length)return false;
 if(!Object.keys(q.f).length)return null;
 if(q.kind&&kind&&q.kind!==kind)return false;
 const a=analyze((kind||'')+' '+raw);
 if(q.issues.length||a.issues.length||a.f.range&&(q.f.V!=null||q.f.A!=null)&&!q.f.range)return false;
 for(const [k,v] of Object.entries(q.f)){
  if(k==='W'&&a.f.W==null&&a.watts&&Math.abs(a.watts-v)<=.5)continue;
  if(a.f[k]!==v)return false
 }
 const flat=s=>normalize(alias(s)).replace(/[\s_-]/g,'');
 const all=flat(raw),left=q.terms.filter(w=>!all.includes(w));
 return !left.length||pcs.some(pc=>left.every(t=>flat(pc).includes(t)))
}
function near(a,b){
 const clean=x=>normalize(x).replace(/[\s-]/g,'');a=clean(a);b=clean(b);
 if(a.length<6||Math.abs(a.length-b.length)>1||!/\d/.test(a)||a.replace(/\D/g,'')!==b.replace(/\D/g,'')||a.slice(a.search(/\d/))!==b.slice(b.search(/\d/)))return false;
 if(a.length>b.length)[a,b]=[b,a];
 let i=0;while(i<a.length&&a[i]===b[i])i++;
 return i<a.length&&(a.slice(i+(a.length===b.length?1:0))===b.slice(i+1)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
function summary(q){
 const values=Object.entries(q.f).map(([k,v])=>labels[k]+' : '+v+(units[k]||''))
 if(q.brand)values.unshift(q.brand.toUpperCase())
 if(q.kind)values.unshift(q.kind)
 if(q.ref)values.unshift('Réf. '+q.ref.toUpperCase())
 if(q.watts&&!q.f.W)values.push('Calcul : '+q.watts+' W')
 return values.join(' · ')
}
function report(host,q){
 host.replaceChildren()
 if(!Object.keys(q.f).length&&!q.kind&&!q.ref&&!q.issues.length)return
 const line=(s,color)=>{const n=document.createElement('div');n.style.cssText='color:'+color+';margin:5px 0;overflow-wrap:anywhere;font-size:14px;line-height:1.55';n.textContent=s;host.append(n)}
 line(summary(q),'#123652')
 if(q.issues.length)line('À contrôler • '+q.issues.join(' / '),'#a63221')
 if(q.f.range)line('Profils multiples : contrôler les tensions prises en charge.','#8a4905')
 if(q.missing.length)line('À compléter • '+q.missing.join(', '),'#8a4905')
 line('Caractéristiques détectées. Confirmez la référence et la variante avant montage.','#465d70')
}
function install(){
 const category=document.getElementById('category'),form=category?.form
 if(!form)return
 const title=form.elements.namedItem('name'),desc=form.elements.namedItem('description')
 if(!title||!desc)return
 const box=document.createElement('div')
 box.style.cssText='grid-column:1/-1;border:1px solid #bcd5e3;border-radius:12px;padding:12px;background:#f3f9fc;color:#17354a;min-width:0;text-align:left'
 box.innerHTML='<strong>Analyse de la pièce</strong><div role="status"></div><button type="button">Ajouter les caractéristiques à la description</button><details style="margin-top:12px"><summary style="cursor:pointer">Analyser une liste fournisseur</summary><textarea rows="4" maxlength="50000" style="width:100%;margin:10px 0" placeholder="Une désignation par ligne, 200 lignes maximum" aria-label="Liste fournisseur"></textarea><div style="max-height:260px;overflow:auto"></div></details>'
 category.closest('label')?.after(box)
 if(!box.isConnected)category.after(box)
 const result=box.querySelector('div'),apply=box.querySelector('button'),batch=box.querySelector('textarea'),out=box.querySelector('details div')
 function refresh(){
 const q=analyze(title.value)
 report(result,q)
 const opts=[...category.options]
 const opt=opts.find(o=>analyze(o.textContent).kind===q.kind&&q.kind)
 if(opt&&opt.value!==category.value){
 const choose=document.createElement('button');choose.type='button';choose.textContent='Choisir : '+opt.textContent
 choose.onclick=()=>{category.value=opt.value;category.dispatchEvent(new Event('change',{bubbles:true}));refresh()};result.append(choose)
 }
 const line=summary(q)
 apply.hidden=!Object.keys(q.f).length||!!q.issues.length||desc.value.includes(line)
 apply.onclick=()=>{let v=[desc.value,line].filter(Boolean).join('\n');if(desc.maxLength>0&&v.length>desc.maxLength)return alert('Description trop longue.');desc.value=v;desc.dispatchEvent(new Event('input',{bubbles:true}));refresh()}
 }
 let timer
 batch.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{
 const lines=batch.value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
 out.replaceChildren()
 if(lines.length>200){out.textContent='Limite de 200 lignes par analyse.';return}
 const seen=new Set()
 lines.forEach((s,i)=>{
 const q=analyze(s),id=q.ref||normalize(s),dup=seen.has(id);seen.add(id)
 const d=document.createElement('div');d.style.cssText='padding:10px 0;border-top:1px solid #c3d9e0;overflow-wrap:anywhere'
 d.textContent=(i+1)+'. '+(dup?'Doublon possible · ':'')+s
 const detail=document.createElement('div');report(detail,q);d.append(detail)
 const use=document.createElement('button');use.type='button';use.textContent='Utiliser cette ligne'
 use.onclick=()=>{if(title.maxLength>0&&s.length>title.maxLength)return alert('Désignation trop longue.');if(title.value&&title.value!==s&&!confirm('Remplacer uniquement la désignation ? Vérifiez les autres champs.'))return;title.value=s;title.dispatchEvent(new Event('input',{bubbles:true}));title.focus()}
 d.append(use);out.append(d)
 })
 },180)}
 for(const input of [title,desc])input.addEventListener('input',refresh)
 category.addEventListener('change',refresh)
 form.addEventListener('reset',()=>setTimeout(()=>{batch.value='';out.replaceChildren();refresh()},0))
 const dialog=form.closest('dialog')
 if(dialog)new MutationObserver(refresh).observe(dialog,{attributes:true,attributeFilter:['open']})
 refresh()
}
document.addEventListener('DOMContentLoaded',install)
function review(r){
 const a=analyze('Chargeur '+r.specs)
 return 'À vérifier · '+(a.issues.join(' / ')||'Valeur signalée par le fournisseur')
}
return {review,report,summary,analyze,alias,match,near,labels,units,normalize}
})();