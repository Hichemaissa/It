// Run with node tests/parts.cjs. Text matching only, not hardware certification.
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const context={window:{},document:{addEventListener(){}}};
vm.runInNewContext(readFileSync(require.resolve('../smart-parts.js'),'utf8'),context);
const m=context.window.OPSmart;
const cases=[["Chargeur","19.5/1.58 5.5*1.7 30w","19,5V 1.58A 30W","19V"],
["Chargeur","16/3.75 6.5*4.4","16V 3.75A 6.5×4.4","6.5*4.5"],
["Chargeur","16/3.25 6.5*4.4","16V 3.25A","16V 3.75A"],
["Chargeur","19/1.58 5.5*1.7 30w Ecran","19V 1.58A 30W","19.5V"],
["Chargeur","19/3.42 5.5*1.7 65w","19V 3,42A 65W","90W"],
["Chargeur","19/4.74 5.5*1.7 90w","19V 90W","19V 65W"],
["Chargeur","19.5/4.62 7.4*5.0 pin 90w","7.4×5.0 pin 90W","7.4*5 sans pin"],
["Chargeur","20/3.25 5.5*2.5 65w","20V 3.25A","19V"],
["Chargeur","20/4.5 5.5*2.5 90w","20V 4.5A","20V 3.25A"],
["Chargeur","USB-C 5v-20v/3.25A 65w","USB-C 65W","USB-C 90W"],
["Chargeur","USB-C 5v-20v/4.5A 90w","USB C 90W","USB-C 65W"],
["Chargeur","USB-C 5v-20v/6.5A 130w","130W","65W"],
["Chargeur","USB-C 5v-20v/3.25A 65w","type-c 65w","USB-C 45W"],
["Dalle","Screen 10.1\" LED 40pin M101VWT2/B101AW03 (25mm)","10.1\" 40 pins","10.1\" 30 pins"],
["Dalle","Screen 10.1\" Slim 40pin (Fix GD) B101AW06 (H232)","10,1″ 40pin","30 pins"],
["Dalle","Screen 13.3\" LED 40pin LP133WH1","13.3″ 40 pins","13.3″ 30 pins"],
["Dalle","Screen 13.3\" Slim 40pin (Fix GD) LP133WH2 (TL)","40pins","15.6″"],
["Dalle","Screen 10\" LED 30pin LVDS HSD100IFW1 Fiche Large","10″ 30 pins LVDS","10″ eDP"],
["Dalle","Screen 11.6\" Slim 40pin (Fix GD) LP116WH2(TL)(C1)","11.6″ 40 pins","11.6″ 30 pins"],
["Dalle","Screen 12.1\" LCD 20pin LVDS B121EW03 hp Elit 2530","12,1″ 20pin LVDS","30pins"],
["Dalle","Screen 12.5\" Slim 30pin (NoFix) HD LP125WH2(SP)(T1) (ips)","12.5\" 30pins","FHD"],
["Dalle","Screen 13.3\" Slim 40pin (Carre) FHD NV133FHM-T0A/Touch (H300)","13.3″ 40 pins FHD tactile","non tactile"],
["Dalle","Screen 13.3\" Slim 40pin(narrow) (Carre) FHD R133NW4K-R0","13.3″ 40 pins FHD","30pin"],
["Dalle","Screen 13.3\" Slim 30pin (NoFix) FHD NV133FHM-N56_HP Spectre X360","13.3″ FHD 30pin","40pin"],
["Dalle","Screen 13.3\" Slim 30pin (Carre) FHD LM133LF9L 01 (H300)","30pins 1920x1080","40pins"],
["Dalle","Screen 13.3\" Slim 40pin(narrow) (Carre) FHD NV133WUM-T01/Touch (H290)","FHD tactile","non tactile"],
["Dalle","Screen 13.3\" Slim 30pin(narrow) (Carre) N133HCE-E7A FHD (H300)","30 pins FHD","40 pins FHD"],
["Dalle","Screen 30pins FHD","30pins FHD","30pins HD"],
["Dalle","Screen 30pins 14.5\"","30pins 14.5","30pins 14"],
["Clavier","Clavier AZERTY non-rétroéclairé","AZERTY non rétroéclairé","AZERTY rétroéclairé"],
["Chargeur","19V 3000mA","19V 3A","19V 3.5A"]];
for(const [kind,line,yes,no] of cases){
 for(const [query,expected] of [[yes,true],[no,false]]){
  assert.equal(m.match(m.analyze(kind+' '+query),line,[],kind),expected,query+' / '+line)
 }
}
console.log(cases.length*2+' checks passed')
