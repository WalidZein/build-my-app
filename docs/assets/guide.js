const R=document.documentElement,$=s=>document.querySelector(s),idea=$('#idea'),SKILL='https://github.com/WalidZein/build-my-app';
const T={
en:{start:{pay:['Which subscription do you want to replace, and what do you use it for?','Example: my budget app. I only use it to add expenses and see the monthly total.','I want to replace this subscription with my own app: '],idea:['What is your idea?','Example: an app that reminds me when each plant needs water.','I have this idea: '],ideas:['Your idea','Choose an idea above, or write your own.','I have this idea: ']},
  noStart:'[choose what you will build in step 1] ',home:{laptop:['Prompt 1: laptop','a laptop at home that stays on. I will open it from my phone with Tailscale.'],cloud:['Prompt 2: cloud','online, with free Vercel and Supabase accounts.']},
  noHome:['Your prompt','[choose where it will live in step 3]'],write:'[write it here]',
  prompt:['I want to build my own web app. I am not technical, so explain things simply and talk to me in my language.','Where it will live: ',`Install the build-my-app skill from ${SKILL} in this folder only. Then read its SKILL.md and follow it. Research first, then ask me one question at a time. Do not build anything until I approve the plan.`],
  locked:'<p><strong>Locked in.</strong> Next, see how we will build it.</p><a class="go" href="#how">Continue</a><button class="link" id="unlock">Change my idea</button>',
  missIdea:'Your idea is missing. <a href="#idea-step">Go to step 1</a>',missHome:'Choose where your app will live. <a href="#home-step">Go to step 3</a>',copied:'Copied',fail:'Select and copy',linkFail:'Copy the address from your browser'},
ar:{start:{pay:['أنهي اشتراك عايز تبدّله، وبتستخدمه في إيه؟','مثلًا: الـ app بتاع المصاريف. بستخدمه بس عشان أسجّل المصاريف وأشوف إجمالي الشهر.','عايز أبدّل الاشتراك ده بـ app بتاعي: '],idea:['إيه فكرتك؟','مثلًا: app يفكّرني أسقي كل زرعة إمتى.','عندي الفكرة دي: '],ideas:['فكرتك','اختار فكرة من فوق، أو اكتب فكرتك.','عندي الفكرة دي: ']},
  noStart:'[اختار هتعمل إيه في الخطوة 1] ',home:{laptop:['Prompt 1: اللابتوب','على لابتوب في البيت شغّال طول الوقت. هفتحه من موبايلي بـ Tailscale.'],cloud:['Prompt 2: الـ cloud','أونلاين، بحسابات مجانية على Vercel و Supabase.']},
  noHome:['الـ prompt بتاعك','[اختار هيعيش فين في الخطوة 3]'],write:'[اكتبها هنا]',
  prompt:['عايز أعمل web app بتاعي. أنا مش technical، فاشرحلي ببساطة وكلّمني بالعامية المصرية.','هيعيش فين: ',`سطّب الـ skill اللي اسمها build-my-app من ${SKILL} في الفولدر ده بس. بعد كده اقرا ملف SKILL.md بتاعها وامشي عليه. ابحث الأول، وبعدين اسألني سؤال واحد في المرة. ما تبنيش أي حاجة غير لما أوافق على الخطة.`],
  locked:'<p><strong>الفكرة اتثبّتت.</strong> دلوقتي شوف هنبنيها إزاي.</p><a class="go" href="#how">كمّل</a><button class="link" id="unlock">غيّر الفكرة</button>',
  missIdea:'ناقص تكتب فكرتك. <a href="#idea-step">روح للخطوة 1</a>',missHome:'اختار الـ app هيعيش فين. <a href="#home-step">روح للخطوة 3</a>',copied:'اتنسخ',fail:'حدّد النص وانسخه',linkFail:'انسخ اللينك من المتصفح'}
}[R.lang];
const ALLOWED={start:Object.keys(T.start),home:Object.keys(T.home),app:['claude','gpt']};
const get=k=>{try{return localStorage.getItem('build-'+k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem('build-'+k,v)}catch{}};
put('lang',R.lang);
// a link made with "Copy my link" carries the choices after the #, which is never sent to a server
let sent=null;
if(location.hash.startsWith('#my=')){sent=new URLSearchParams(location.hash.slice(1));history.replaceState(null,'',location.pathname+location.search)}
for(const k in ALLOWED){const v=sent?.get(k)||get(k);if(ALLOWED[k].includes(v)){R.dataset[k]=v;put(k,v)}}
idea.value=sent?.get('idea')||get('idea')||'';
let locked=(sent?!!sent.get('idea'):get('locked')==='1')&&!!R.dataset.start&&!!idea.value.trim();
if(sent){put('idea',idea.value);put('locked',locked?'1':'')}
function draw(){
  document.querySelectorAll('[data-set]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',R.dataset[g.dataset.set]===b.dataset.v)));
  document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===idea.value));
  const s=T.start[R.dataset.start]||['','',T.noStart],h=T.home[R.dataset.home]||T.noHome,slot=document.createElement('span'),lock=$('#lock'),done=$('#locked');
  $('#ideaLabel').textContent=s[0];idea.placeholder=s[1];$('#pname').textContent=h[0];
  idea.readOnly=locked;lock.hidden=locked;lock.disabled=!idea.value.trim();
  document.querySelectorAll('[data-set=start] button,#ideas button').forEach(b=>b.disabled=locked);
  if(locked!==!!done.firstChild)done.innerHTML=locked?T.locked:'';
  $('#miss').innerHTML='';
  slot.className='slot';slot.textContent=R.dataset.start?idea.value.trim()||T.write:'';
  $('#main').replaceChildren(`${T.prompt[0]}\n\n${s[2]}`,slot,`\n\n${T.prompt[1]}${h[1]}\n\n${T.prompt[2]}`);
}
function oldCopy(text){
  const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style.cssText='position:fixed;opacity:0;font-size:16px';document.body.append(t);
  t.select();t.setSelectionRange(0,text.length);let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok;
}
async function copy(b,text,fail){
  let ok=true;try{await navigator.clipboard.writeText(text)}catch{ok=oldCopy(text)}
  b.dataset.label??=b.textContent;b.textContent=ok?T.copied:fail;
  clearTimeout(b.timer);b.timer=setTimeout(()=>b.textContent=b.dataset.label,1800);return ok;
}
function setLock(on){locked=on;put('locked',on?'1':'');draw()}
document.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  const g=b.closest('[data-set]');
  if(g){R.dataset[g.dataset.set]=b.dataset.v;put(g.dataset.set,b.dataset.v);draw()}
  if(b.dataset.t){idea.value=b.dataset.t;put('idea',idea.value);draw()}
  if(b.id==='lock'||b.id==='unlock'){setLock(b.id==='lock');(locked?$('#locked .go'):idea).focus()}
  if(b.id==='link'){
    const q=new URLSearchParams({my:1});for(const k in ALLOWED)if(R.dataset[k])q.set(k,R.dataset[k]);
    if(idea.value.trim())q.set('idea',idea.value.trim());
    copy(b,location.href.split('#')[0]+'#'+q,T.linkFail);
  }
  if(b.dataset.copy){
    if(b.dataset.copy==='main'){
      const need=!R.dataset.start||!idea.value.trim()?T.missIdea:!R.dataset.home?T.missHome:'';
      if(need){$('#miss').innerHTML=need;return}
      if(!locked)setLock(true);
    }
    const p=document.getElementById(b.dataset.copy);
    if(!await copy(b,p.textContent,T.fail))getSelection().selectAllChildren(p);
  }
});
idea.addEventListener('input',()=>{put('idea',idea.value);draw()});draw();
