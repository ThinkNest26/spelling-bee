/* Spelling Bee family prices. THIS IS THE ONLY PLACE TO CHANGE A PRICE.
   All prices are in UAE dirhams (AED). i = one child; f2, f3, f4 = a family with 2, 3 or 4 children.
   m = every month, q = every 3 months, y = every year.
   t = a teacher or tutor without a school: 1 teacher, up to 10 children.
   Other currencies are worked out from AED with the rates below and are a guide only. */
(function(){
'use strict';
/* THE SWITCH. false = the site says payments are not open yet. true = 7 days free, then pay by card.
   Only change it on the day real payments open, together with sb_mode and sb_open in the database. */
const OPEN=false;
const AED={
  i:{m:19,q:49,y:149},
  f2:{m:23,q:59,y:179},
  f3:{m:27,q:69,y:209},
  f4:{m:31,q:79,y:239},
  t:{m:59,q:149,y:449}};
/* how much 1 AED is worth. USD and the Gulf currencies are steady; check EGP and GBP from time to time (set 1 January 2027). */
const CUR={
 AED:{name:'UAE dirham',rate:1},USD:{name:'US dollar',sym:'$',rate:.2723},QAR:{name:'Qatari riyal',rate:.9911},SAR:{name:'Saudi riyal',rate:1.0211},
 KWD:{name:'Kuwaiti dinar',rate:.0837},OMR:{name:'Omani rial',rate:.1047},BHD:{name:'Bahraini dinar',rate:.1024},EGP:{name:'Egyptian pound',rate:13.8},GBP:{name:'British pound',sym:'£',rate:.205}};
const round=(v,c)=>c==='AED'?v:c==='EGP'?Math.round(v/5)*5:v>=50?Math.round(v):c==='USD'||c==='GBP'?Math.round(v*100)/100:Math.round(v*10)/10;
/* table: {AED:{name,im,iq,iy,f2m,f2q,...},USD:{...}} */
const table={};
for(const c in CUR){const t=table[c]={name:CUR[c].name};if(CUR[c].sym)t.sym=CUR[c].sym;for(const p in AED)for(const b in AED[p])t[p+b]=round(AED[p][b]*CUR[c].rate,c)}
const save=(p,b)=>{const n={m:1,q:3,y:12}[b];return Math.round((1-AED[p][b]/(AED[p].m*n))*100)};
const note=c=>c==='AED'?'Prices in UAE dirhams.':'Prices in '+CUR[c].name+'s are a guide. The final amount is confirmed at checkout.';
window.TNPRICES={table,save,note,open:OPEN};
})();
