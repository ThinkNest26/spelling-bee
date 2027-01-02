/* =====================================================================
   SPELLING BEE PLANS: card payments for parents' home accounts
   (parent.html, parent-ar.html) and for teachers without a school
   (teacher.html). The card is typed on Stripe's own page, never here.
   The server decides who sees this (sb_pay_info) and sets the prices
   (the sb-pay function). In practice mode only ThinkNest's test accounts
   see it, and no real money moves. Schools never see it.
   ===================================================================== */
(function(){
'use strict';
const URL_='https://xpbkdnkfufkahaszfycd.supabase.co/functions/v1/sb-pay';
let I=null,BUSY=false,H={};/* H = what the page gives us: sb, page, toast, refresh */
const AR=document.documentElement.lang==='ar',BILLS=['m','q','y'],num=n=>n.toLocaleString('en-US');
const day=d=>new Date(d).toLocaleDateString(AR?'ar-AE-u-nu-latn':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Dubai'});
const MAIL='<a href="mailto:info@thinknesthub.com?subject=Spelling%20Bee%3A%20teacher%20plan%20for%20more%20than%2010%20children">info@thinknesthub.com</a>';
const T=AR?{
 bill:{m:'كل شهر',q:'كل ٣ أشهر',y:'كل سنة'},per:{m:' شهريًا',q:' كل ٣ أشهر',y:' سنويًا'},
 plan:{i:'خطة طفل واحد',f2:'خطة عائلية لطفلين',f3:'خطة عائلية لـ ٣ أطفال',f4:'خطة عائلية لـ ٤ أطفال'},kid:{i:'طفل واحد',f2:'طفلان',f3:'٣ أطفال',f4:'٤ أطفال'},
 left:d=>d<=0?'الفترة المجانية: اليوم آخر يوم':'الفترة المجانية: '+(d===1?'بقي يوم واحد':d===2?'بقي يومان':'بقيت '+d+' أيام'),
 over:'انتهت فترتك المجانية',overPlan:'انتهت خطتك',stop:'لا يستطيع طفلك التدرّب في البيت حتى تختار خطة. كل الكلمات والنتائج والتقدّم محفوظة.',
 due:'لم تنجح آخر عملية دفع. يُرجى تغيير بطاقتك.',ends:d=>'تنتهي في '+d,first:d=>'أول دفعة في '+d,next:d=>'الدفعة القادمة في '+d,
 mine:'خطتي',choose:'اختر خطة',how:'كم طفلًا؟',pay:'كيف تريد أن تدفع؟',have:n=>'لديك '+(n===2?'طفلان':num(n)+' أطفال'),go:'ادفع بالبطاقة',change:'غيّر إلى هذه الخطة',close:'إغلاق',
 card:'تغيير بطاقتي',rec:'الإيصالات',cancel:'إلغاء اشتراكي',keep:'الاحتفاظ باشتراكي',opening:'جارٍ الفتح…',same:'هذه هي خطتك الحالية.',
 chg:p=>p+'. سترى المبلغ الدقيق قبل أن توافق، ويُخصم منه ما دفعته من قبل.',later:(d,p)=>'لا تدفع شيئًا اليوم. تنتهي فترتك المجانية في '+d+'. بعدها '+p+' حتى تلغي الاشتراك. يمكنك الإلغاء في أي وقت. المبالغ المدفوعة لا تُسترد.',
 now:p=>p+'. تدفع اليوم، ويتجدد الاشتراك تلقائيًا حتى تلغيه. يمكنك الإلغاء في أي وقت. المبالغ المدفوعة لا تُسترد.',
 test:'<b>وضع التجربة.</b> لا توجد أموال حقيقية. في صفحة الدفع استخدم البطاقة <b dir="ltr">4242 4242 4242 4242</b> وأي تاريخ قادم وأي ٣ أرقام.',
 none:'لا توجد مدفوعات بعد.',open:'افتح الإيصال',recErr:'تعذّر تحميل الإيصالات. يُرجى المحاولة مرة أخرى.',kept:'اشتراكك مستمر ✓',
 err:'تعذّر فتح صفحة الدفع. يُرجى المحاولة مرة أخرى أو مراسلتنا على info@thinknesthub.com.',net:'لا يمكننا الاتصال الآن. يُرجى المحاولة مرة أخرى.',
 words:{children:'لديك أطفال أكثر مما تسمح به هذه الخطة. اختر خطة أكبر.',already:'لديك اشتراك بالفعل. حدّث الصفحة لتراه.',ending:'اشتراكك سينتهي قريبًا. اضغط «الاحتفاظ باشتراكي» أولًا، ثم غيّر خطتك.',same:'لديك هذه الخطة بالفعل.',sign_in:'يُرجى تسجيل الدخول مرة أخرى ثم المحاولة.'},
 check:'شكرًا لك! نتحقق من عملية الدفع…',wait:'يستغرق هذا بضع ثوانٍ. يُرجى إبقاء هذه الصفحة مفتوحة.',b0:'لم تدفع شيئًا. خطتك كما كانت.',bWait:'ما زلنا نتحقق من عملية الدفع. يُرجى تحديث الصفحة بعد دقيقة.',
 bTrial:d=>'تم! أول دفعة في '+d+'.',bPaid:'تم استلام الدفعة. شكرًا لك!',b4:'تم تحديث خطتك ✓',b3bad:'تم حفظ بطاقتك الجديدة، لكن الدفعة لم تنجح. يُرجى تجربة بطاقة أخرى.',b3:'تم تحديث بطاقتك ✓',bEnd:'انتهى اشتراكك.',bCan:d=>'تم إلغاء اشتراكك. يمكنك استخدام الموقع حتى '+d+'.',bSame:'خطتك كما كانت.'
}:{
 bill:{m:'Monthly',q:'Every 3 months',y:'Yearly'},per:{m:' a month',q:' every 3 months',y:' a year'},
 plan:{i:'One child plan',f2:'Family plan for 2 children',f3:'Family plan for 3 children',f4:'Family plan for 4 children',t:'Teacher plan, up to 10 children'},kid:{i:'One child',f2:'2 children',f3:'3 children',f4:'4 children'},
 left:d=>d<=0?'Free trial: last day':`Free trial: ${d} day${d===1?'':'s'} left`,
 over:'Your free trial has ended',overPlan:'Your plan has ended',stop:'Children can’t practise until you choose a plan. All word lists, results and progress are saved.',
 due:'Your last payment did not go through. Please change your card.',ends:d=>'Ends on '+d,first:d=>'First payment on '+d,next:d=>'Next payment on '+d,
 mine:'My plan',choose:'Choose a plan',how:'How many children?',pay:'How would you like to pay?',have:n=>`You have ${n} children`,go:'Pay by card',change:'Change to this plan',close:'Close',
 card:'Change my card',rec:'Receipts',cancel:'Cancel my subscription',keep:'Keep my subscription',opening:'Opening…',same:'This is the plan you have now.',
 chg:p=>p+'. You see the exact amount before you agree. What you have already paid is taken off.',later:(d,p)=>`Nothing to pay today. Your free trial ends on ${d}. Then ${p}, until you cancel. You can cancel any time. Payments are not refunded.`,
 now:p=>p+'. You pay today. It renews by itself until you cancel. You can cancel any time. Payments are not refunded.',
 test:'<b>Practice mode.</b> No real money. On the payment page, use card number <b>4242 4242 4242 4242</b>, any future date and any 3 numbers.',
 none:'No payments yet.',open:'Open receipt',recErr:'We couldn’t load your receipts. Please try again.',kept:'Your subscription continues ✓',
 err:'We couldn’t open the payment page. Please try again, or email info@thinknesthub.com.',net:'We can’t connect right now. Please try again.',
 words:{children:'You have more children than this plan allows. Choose a bigger plan.',already:'You already have a subscription. Refresh the page to see it.',ending:'Your subscription is set to end. Press “Keep my subscription” first. Then you can change your plan.',same:'You already have this plan.',sign_in:'Please sign in again, then try once more.'},
 check:'Thank you! We are checking your payment…',wait:'This takes a few seconds. Please keep this page open.',b0:'Nothing was paid. Your plan is the same as before.',bWait:'Your payment is still being checked. Please refresh this page in a minute.',
 bTrial:d=>`All set! Your first payment is on ${d}.`,bPaid:'Payment received. Thank you!',b4:'Your plan is up to date ✓',b3bad:'Your new card is saved, but the payment still did not go through. Please try another card.',b3:'Your card is up to date ✓',bEnd:'Your subscription has ended.',bCan:d=>`Your subscription is cancelled. You can use the Spelling Bee until ${d}.`,bSame:'Your plan is the same as before.'
};
const $q=s=>document.querySelector(s),on=()=>!!(I&&I.show),sub=()=>on()?I.sub||null:null;
const price=(item,b)=>'AED '+num(TNPRICES.table.AED[item+b])+T.per[b];
const mine=()=>I.sub?I.sub.item:I.solo?'t':+I.kids===1?'i':'f'+(+I.kids||4);
function want(){try{return JSON.parse(localStorage.getItem('sb-want')||'null')||{}}catch(e){return {}}}
async function call(body){
 try{const {data:{session}}=await H.sb.auth.getSession();if(!session)return {error:'sign_in'};
  const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify(Object.assign({page:H.page},body))});return await r.json()}catch(e){return {error:'net'}}}
async function load(){I=null;try{const r=await H.sb.rpc('sb_pay_info',{p_kind:H.page==='teacher'?'solo':'home'});if(!r.error)I=r.data||null}catch(e){}return I}
function fail(m){const e=$q('#spErr');if(e)e.textContent=m;else H.toast(m,6000)}
/* opens Stripe: pay (start), change (another plan), card (a new card) or cancel */
async function go(action,item,bill,btn){
 if(BUSY)return;BUSY=true;const t=btn.textContent,free=()=>{BUSY=false;btn.disabled=false;btn.textContent=t};btn.disabled=true;btn.textContent=T.opening;
 const r=await call({action,item,bill});
 if(r&&r.url&&/^https:\/\/(checkout|billing)\.stripe\.com\//.test(r.url)){location.href=r.url;setTimeout(free,4000);return}
 free();fail(T.words[r&&r.error]||T.err)}
const state=()=>{const s=sub();return s?(s.status==='past_due'?T.due:(s.ends?T.ends:s.status==='trialing'?T.first:T.next)(day(s.until))):!I.active?(I.had?T.overPlan:T.over):T.left(I.days_left)};
/* the line at the top of the page */
function banner(){const s=sub(),warn=!s||s.status==='past_due';
 return `<div class="card" style="${warn?'background:#FFF3C4;border-color:#F5D58A;':''}display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:16px"><div style="flex:1;min-width:220px"><b class="f" style="font-size:19px">${T.plan[mine()]}</b><br>${state()}${!s&&!I.active?'<br><span class="small">'+T.stop+'</span>':''}</div><button class="y" data-sbpay="1">${s?T.mine:T.choose}</button></div>`}
const radio=(n,v,t,small,sel,off)=>`<label class="sp-o"><input type="radio" name="${n}" value="${v}"${sel?' checked':''}${off?' disabled':''}><span><b>${t}</b>${small?`<small>${small}</small>`:''}</span></label>`;
const CSS=`.sp-back{position:fixed;inset:0;background:rgba(20,34,66,.55);z-index:9000;display:flex;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto}.sp-box{background:#fff;color:#1F2A44;border-radius:24px;padding:24px;width:100%;max-width:600px;margin:auto;box-shadow:0 20px 60px rgba(0,0,0,.3)}.sp-box h2{font-size:26px;margin:0 0 8px}.sp-box p{margin:10px 0}
.sp-l{display:block;font-weight:800;margin:16px 0 8px}.sp-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px}label.sp-o{display:block;margin:0;cursor:pointer;position:relative;font-size:16px}.sp-o input{position:absolute;opacity:0;width:1px;height:1px;padding:0}.sp-o span{display:block;height:100%;border:2px solid #E5DAB8;border-radius:14px;padding:10px 12px;background:#fff}.sp-o small{display:block;color:#46506B;font-size:14px;font-weight:700}
.sp-o input:checked+span{border-color:#1B3A6B;background:#FFF3C4}.sp-o input:focus-visible+span{outline:3px solid #1B3A6B;outline-offset:2px}.sp-o input:disabled+span{background:#F1F1EE;color:#46506B;cursor:default}
.sp-w{background:#EEF3FB;border-radius:14px;padding:12px 14px;font-weight:700}.sp-e{color:#991B1B;font-weight:800;min-height:1px}.sp-box button{font:600 17px Fredoka,Nunito,sans-serif;border:0;border-radius:999px;padding:11px 20px;cursor:pointer;background:#F5B700;color:#1F2A44;width:auto;margin:0}.sp-box button:disabled{opacity:.5;cursor:default}.sp-box button.sp-n{background:#fff;border:2px solid #E5DAB8}.sp-r{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.sp-t{border-top:1px solid #E5DAB8;padding-top:14px}.sp-t button{font-size:15px;padding:8px 14px}`;
async function open(){
 if($q('.sp-back')||!on()||BUSY)return;BUSY=true;await load();BUSY=false;if(!on())return H.toast(T.net);
 if(!$q('#spCss')){const c=document.createElement('style');c.id='spCss';c.textContent=CSS;document.head.appendChild(c)}
 const s=sub(),cur=mine(),kids=+I.children||0,was=document.activeElement,bill0=s?s.bill:BILLS.includes(want().bill)?want().bill:'y',item0=I.solo?'t':kids>(cur==='i'?1:+cur[1])?'f'+Math.min(4,kids):cur;
 const el=document.createElement('div');el.className='sp-back';el.innerHTML=`<div class="sp-box" role="dialog" aria-modal="true" aria-labelledby="spH"><h2 id="spH">${s?T.mine:T.choose}</h2>
  ${I.test?`<p style="background:#FDE8E8;border-radius:14px;padding:10px 14px">${T.test}</p>`:''}
  ${s?`<p><b>${T.plan[s.item]} · ${price(s.item,s.bill)}</b><br>${state()}</p>`:''}
  ${I.solo?`<p>1 teacher, and up to 10 children at the same time. More than 10? Email ${MAIL}</p>`:`<span class="sp-l" id="spK">${T.how}</span><div class="sp-g" role="radiogroup" aria-labelledby="spK">${[['i',1],['f2',2],['f3',3],['f4',4]].map(([v,n])=>radio('spi',v,T.kid[v],n<kids?T.have(kids):`<i data-p="${v}" style="font-style:normal"></i>`,v===item0,n<kids)).join('')}</div>`}
  <span class="sp-l" id="spB">${T.pay}</span><div class="sp-g" role="radiogroup" aria-labelledby="spB">${BILLS.map(v=>radio('spb',v,T.bill[v],'',v===bill0)).join('')}</div>
  <p class="sp-w" id="spW" role="status"></p><div class="sp-e" id="spErr" role="alert"></div>
  <div class="sp-r"><button type="button" id="spGo">${s?T.change:T.go}</button><button type="button" class="sp-n" id="spX">${T.close}</button></div>
  ${s?`<div class="sp-r sp-t"><button type="button" class="sp-n" data-sp="card">${T.card}</button><button type="button" class="sp-n" data-sp="receipts">${T.rec}</button>${s.ends?`<button type="button" class="sp-n" data-sp="keep">${T.keep}</button>`:`<button type="button" class="sp-n" data-sp="cancel">${T.cancel}</button>`}</div><div id="spR" role="status"></div>`:''}</div>`;
 const key=e=>{if(e.key==='Escape')shut()},shut=()=>{el.remove();document.removeEventListener('keydown',key);try{was&&was.focus()}catch(e){}};
 document.addEventListener('keydown',key);document.body.appendChild(el);
 const v=n=>(el.querySelector(`[name="${n}"]:checked`)||{}).value,item=()=>I.solo?'t':v('spi'),b=el.querySelector('#spGo');
 const show=()=>{el.querySelectorAll('[data-p]').forEach(x=>x.textContent=price(x.dataset.p,v('spb')));const same=s&&s.item===item()&&s.bill===v('spb'),p=price(item(),v('spb'));b.disabled=!!same;el.querySelector('#spErr').textContent='';
  el.querySelector('#spW').textContent=same?T.same:s?T.chg(p):I.first?T.later(day(new Date(I.first).getTime()-1),p):T.now(p)};
 el.addEventListener('change',show);show();el.querySelector('#spX').onclick=shut;b.onclick=()=>go(s?'change':'pay',item(),v('spb'),b);
 el.querySelectorAll('[data-sp]').forEach(x=>x.onclick=async()=>{const a=x.dataset.sp;if(a==='card'||a==='cancel')return go(a,'','',x);if(BUSY)return;
  BUSY=true;x.disabled=true;const r=await call({action:a});BUSY=false;x.disabled=false;
  if(a==='keep'){if(!r||!r.ok)return fail(T.net);await load();shut();await H.refresh();return H.toast(T.kept,6000)}
  const R=el.querySelector('#spR');R.textContent='';if(!r||!r.list){R.textContent=T.recErr;return}if(!r.list.length){R.textContent=T.none;return}
  r.list.forEach(i=>{const d=document.createElement('div');d.style.cssText='padding:8px 0;border-top:1px solid #E5DAB8';d.append(`AED ${num(i.amount)} · ${day(i.at*1000)} `);if(/^https:\/\/[a-z.]*stripe\.com\//.test(i.url||'')){const l=document.createElement('a');l.href=i.url;l.target='_blank';l.rel='noopener';l.textContent=T.open;d.append(l)}R.append(d)})});
 (el.querySelector('input:checked')||b).focus()}
/* back from Stripe: wait until the payment has reached us */
const BACK=new URLSearchParams(location.search).get('paid');
async function back(){
 if(BACK===null||H.done)return;H.done=true;const q=new URLSearchParams(location.search);q.delete('paid');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash);if(!on())return;
 if(BACK==='0')return H.toast(T.b0,6000);
 if(I.sub&&BACK!=='1')await call({action:'refresh',card:BACK==='3'});await load();
 for(let i=0;BACK==='1'&&i<10&&!sub();i++){$q('#app').innerHTML=`<div class="card" role="status" style="max-width:520px;margin:40px auto;text-align:center"><h2 style="font-size:24px">${T.check}</h2><p>${T.wait}</p></div>`;await new Promise(r=>setTimeout(r,2000));await load()}
 await H.refresh();const s=sub();
 H.toast(BACK==='1'?(!s?T.bWait:s.status==='trialing'?T.bTrial(day(s.until)):T.bPaid):BACK==='4'?T.b4:BACK==='3'?(s&&s.status==='past_due'?T.b3bad:T.b3):!s?T.bEnd:s.ends?T.bCan(day(s.until)):T.bSame,6000)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-sbpay]');if(b){e.preventDefault();open()}});
window.SBPay={init(h){H=h},load,on,sub,open,back,banner,state,want,returning:BACK!==null};
})();
