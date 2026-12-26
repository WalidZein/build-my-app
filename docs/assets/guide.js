const R=document.documentElement,$=s=>document.querySelector(s),idea=$('#idea');
const START={pay:['Which app do you pay for, and what do you use it for?','Example: I pay for a budget app. I only use it to add expenses and see the monthly total.','I pay for this app and want my own version: '],idea:['What is your idea?','Example: an app that reminds me when each plant needs water.','I have this idea: '],ideas:['Your idea','Choose an idea above, or write your own.','I have this idea: ']};
const HOME={laptop:['Prompt 1: laptop','a laptop at home that stays on. I will open it from my phone with Tailscale.'],cloud:['Prompt 2: cloud','online, with free Vercel and Supabase accounts.']};
const ALLOWED={start:Object.keys(START),home:Object.keys(HOME),app:['claude','gpt']};
const get=k=>{try{return localStorage.getItem('build-'+k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem('build-'+k,v)}catch{}};
for(const k in ALLOWED)if(ALLOWED[k].includes(get(k)))R.dataset[k]=get(k);
idea.value=get('idea')||'';
function draw(){
  document.querySelectorAll('[data-set]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',R.dataset[g.dataset.set]===b.dataset.v)));
  document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===idea.value));
  const s=START[R.dataset.start]||['','','[choose what you will build in step 1] '],h=HOME[R.dataset.home],slot=document.createElement('span');
  $('#ideaLabel').textContent=s[0];idea.placeholder=s[1];$('#pname').textContent=h[0];
  slot.className='slot';slot.textContent=R.dataset.start?idea.value.trim()||'[write it here]':'';
  $('#main').replaceChildren(`I want to build my own web app. I am not technical, so explain things simply and talk to me in my language.

${s[2]}`,slot,`

Where it will live: ${h[1]}

Install the build-my-app skill from https://github.com/WalidZein/build-my-app in this folder only. Then read its SKILL.md and follow it. Research first, then ask me one question at a time. Do not build anything until I approve the plan.`);
}
function oldCopy(text){
  const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style.cssText='position:fixed;opacity:0;font-size:16px';document.body.append(t);
  t.select();t.setSelectionRange(0,text.length);let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok;
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  const g=b.closest('[data-set]');
  if(g){R.dataset[g.dataset.set]=b.dataset.v;put(g.dataset.set,b.dataset.v);draw()}
  if(b.dataset.t){idea.value=b.dataset.t;put('idea',idea.value);draw()}
  if(b.dataset.copy==='main'&&!R.dataset.start){
    b.textContent='Choose in step 1 first';clearTimeout(b.timer);b.timer=setTimeout(()=>b.textContent='Copy',2600);
    $('[data-set=start]').scrollIntoView({block:'center'});return;
  }
  if(b.dataset.copy){
    const p=document.getElementById(b.dataset.copy);let ok=true;
    try{await navigator.clipboard.writeText(p.textContent)}catch{ok=oldCopy(p.textContent)}
    b.textContent=ok?'Copied':'Select and copy';if(!ok)getSelection().selectAllChildren(p);
    clearTimeout(b.timer);b.timer=setTimeout(()=>b.textContent='Copy',1800);
  }
});
idea.addEventListener('input',()=>{put('idea',idea.value);draw()});draw();
