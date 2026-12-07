'use strict';
const config = { socials: [], enrollmentUrl: '' }; // Add only approved HTTPS URLs before publication.
const plans = [
 {id:'full',title:'Полное сопровождение',price:'15 000 ₽',early:'13 000 ₽',kicker:'01 / Полный формат',items:[
 'индивидуальный протокол под запрос','расчет БЖУ и его корректировка под форму раз в 12-14 дней','ежедневная проверка дневника питания','ежедневная обратная связь','проверка техники с каждой тренировки','онлайн растяжка 1 раз в неделю','видеоматериалы с техникой','корректировка техники и развернутая обратная связь с каждой тренировки','прямые эфиры от Виктории 2 раза в месяц','ежемесячные челенджи с призами за лучший результат','полезные файлы облегчающие внедрение рекомендаций в свою жизнь'],highlight:'всё сопровождение происходит под наблюдением Виктории в одном чате с тренером'},
 {id:'light',title:'Сопровождение Лайт',price:'10 000 ₽',early:'8 000 ₽',kicker:'02 / Лайт',items:[
 'индивидуальный протокол под запрос','расчет БЖУ и его корректировка под форму один раз в 14 дней','обратная связь 2 раза в неделю на возникающие вопросы','проверка техники 10-12 видео раз в неделю','онлайн растяжка 1 раз в неделю','видеоматериалы с техникой','корректировка техники и развернутая обратная связь до 10 видео 1 раз в неделю','прямые эфиры от Виктории 2 раза в месяц','ежемесячные челенджи с призами за лучший результат','полезные файлы облегчающие внедрение рекомендаций в свою жизнь','каждая корректировка БЖУ и рекомендаций проходит через личный отчет Виктории от вашего тренера'],no:['проверка и корректировка техники с каждой тренировки','ежедневная обратная связь','ежедневная проверка дневника питания (на данном тарифе дневник питания ведете самостоятельно)','всё сопровождение происходит под наблюдением Виктории в одном чате с тренером']},
 {id:'home',title:'Я дома',price:'12 000 ₽',early:'10 000 ₽',kicker:'03 / Домашний формат',items:['групповые онлайн тренировки с тренером в живом формате (*при желании Вы можете приобрести за отдельную плату индивидуальные тренировки)','расчет БЖУ и его корректировка под форму раз в 12-14 дней','ежедневная проверка дневника питания','ежедневная обратная связь','онлайн растяжка 1 раз в неделю','прямые эфиры от Виктории 2 раза в месяц','ежемесячные челенджи с призами за лучший результат','полезные файлы облегчающие внедрение рекомендаций в свою жизнь','каждая корректировка БЖУ и рекомендаций проходит через личный отчет Виктории от вашего тренера']}
];
const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x};
const [full,light,home]=plans;
const included=(plan,i)=>({text:plan.items[i],yes:true});
const excluded=(i)=>({text:light.no[i],yes:false});
// Align the original wording by subject. A dash means not specified, not excluded.
const rows=[
 [[included(full,0)],[included(light,0)],[included(home,0)]],
 [[included(full,1)],[included(light,1)],[included(home,1)]],
 [[included(full,2)],[excluded(2)],[included(home,2)]],
 [[included(full,3)],[included(light,2),excluded(1)],[included(home,3)]],
 [[included(full,4)],[included(light,3),excluded(0)],[]],
 [[included(full,5)],[included(light,4)],[included(home,4)]],
 [[included(full,6)],[included(light,5)],[]],
 [[included(full,7)],[included(light,6)],[]],
 [[included(full,8)],[included(light,7)],[included(home,5)]],
 [[included(full,9)],[included(light,8)],[included(home,6)]],
 [[included(full,10)],[included(light,9)],[included(home,7)]],
 [[{text:full.highlight,yes:true}],[included(light,10),excluded(3)],[included(home,8)]]
];
const head=document.querySelector('#plan-head'),body=document.querySelector('#plan-rows');
for(const p of plans){const th=el('th','plan-heading');th.scope='col';th.append(el('h3','',p.title),el('p','price',p.price),el('p','early','предварительный список заходит за '+p.early));head.append(th)}
for(const row of rows){const tr=el('tr');for(const items of row){const td=el('td');if(!items.length){const dash=el('span','unspecified','—');dash.setAttribute('aria-label','Не указано');td.append(dash)}for(const item of items){const line=el('div','feature'+(item.yes?'':' excluded'));const mark=el('span','mark',item.yes?'✓':'✕');mark.setAttribute('aria-label',item.yes?'Входит':'Не входит');line.append(mark,el('span','',item.text));td.append(line)}tr.append(td)}body.append(tr)}
const comparison=document.querySelector('#comparison'),tabs=[...document.querySelectorAll('[data-plan]')];
const widths=()=>head.firstElementChild.getBoundingClientRect().width;
function updateTab(){const max=comparison.scrollWidth-comparison.clientWidth;const i=max>1&&comparison.scrollLeft>=max-4?2:Math.min(2,Math.round(comparison.scrollLeft/widths()));tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
tabs.forEach((b,i)=>b.addEventListener('click',()=>comparison.scrollTo({left:i*widths(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})));
comparison.addEventListener('scroll',updateTab,{passive:true});window.addEventListener('resize',updateTab,{passive:true});
const socials=document.querySelector('#socials');for(const s of config.socials){if(!s.url.startsWith('https://'))continue;const a=el('a','',s.label);a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';socials.append(a)}socials.hidden=!socials.childElementCount;
const cookie=document.querySelector('#cookie-banner');const key='gurina-cookie-choice-v1';function stored(){try{return localStorage.getItem(key)}catch{return null}}function save(choice){try{localStorage.setItem(key,JSON.stringify({choice,at:new Date().toISOString()}))}catch{}cookie.hidden=true;}cookie.hidden=!!stored();document.querySelector('#cookie-all').addEventListener('click',()=>save('all'));document.querySelector('#cookie-essential').addEventListener('click',()=>save('essential'));document.querySelector('#cookie-settings').addEventListener('click',()=>{cookie.hidden=false;document.querySelector('#cookie-essential').focus()});
// Scroll-scrub with a continuous playhead and fractional-frame blending.
const canvas=document.querySelector('#motion'),ctx=canvas.getContext('2d',{alpha:false});
const count=140,cache=new Map(),pending=new Map(),failed=new Set();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let target=0,position=0,lastTime=0,raf=0,active=0,lastDraw=null,direction=1,dirty=true;
const maxCache=44,maxRequests=6;
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
function path(n){return 'assets/frames/'+String(n).padStart(3,'0')+'.webp'}
function touch(n){const img=cache.get(n);if(img){cache.delete(n);cache.set(n,img)}return img}
function schedule(){if(!raf)raf=requestAnimationFrame(render)}
function get(n){
 if(n<0||n>=count||cache.has(n)||pending.has(n)||failed.has(n)||active>=maxRequests)return;
 active++;const img=new Image();pending.set(n,img);
 img.onload=()=>{pending.delete(n);active--;cache.set(n,img);while(cache.size>maxCache)cache.delete(cache.keys().next().value);dirty=true;schedule()};
 img.onerror=()=>{pending.delete(n);active--;failed.add(n);schedule()};img.src=path(n);
}
function preload(){
 const a=Math.floor(position),b=Math.floor(target);
 // Keep the playhead and destination frames ahead of speculative requests.
 for(const n of [a,a+1,b,b+1])get(n);
 if(reduced.matches)return;
 for(let i=1;i<=12;i++){get(a+i*direction);get(b+i*direction);get(a-i*direction);get(b-i*direction)}
}
function paintImage(img,alpha){
 const w=canvas.width,h=canvas.height,mobile=innerWidth<=760;
 const zone=mobile?w:Math.max(w*.66,h*.72),scale=Math.max(zone/img.width,h/img.height);
 const dw=img.width*scale,dh=img.height*scale,x=mobile?(w-dw)/2:w-dw;
 ctx.globalAlpha=alpha;ctx.drawImage(img,x,(h-dh)/2,dw,dh);ctx.globalAlpha=1;
}
function draw(a,b,f,n){
 if(!a)return;
 ctx.fillStyle='#101010';ctx.fillRect(0,0,canvas.width,canvas.height);
 paintImage(a,1);if(b&&b!==a&&f>0)paintImage(b,f);
 lastDraw={a,b,f,n};canvas.dataset.frame=n.toFixed(2);
}
function render(now){
 raf=0;
 const dt=lastTime?clamp(now-lastTime,1,50):16;lastTime=now;
 const range=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 const next=reduced.matches?0:clamp(scrollY/range,0,1)*(count-1);
 if(Math.abs(next-target)>.001)direction=next>target?1:-1;target=next;
 const delta=target-position;
 // Time-based damping, independent of display refresh rate. Reverses naturally.
 position=reduced.matches||Math.abs(delta)<.035?target:position+delta*(1-Math.exp(-dt/70));
 position=clamp(position,0,count-1);
 const lo=Math.floor(position),hi=Math.min(lo+1,count-1),f=position-lo;
 const a=touch(lo),b=touch(hi);
 if(a&&b){if(dirty||!lastDraw||Math.abs(lastDraw.n-position)>.012)draw(a,b,f,position)}
 else if(!lastDraw&&(a||b||cache.has(0))){const img=a||b||touch(0);draw(img,img,0,a?lo:b?hi:0)}
 else if(!a||!b){
   // During a fast swipe retain the last good picture rather than flash empty frames.
   if(reduced.matches&&a)draw(a,a,0,0);
   else if(a&&(!lastDraw||Math.abs(lastDraw.n-position)>2))draw(a,a,0,lo);
   else if(b&&(!lastDraw||Math.abs(lastDraw.n-position)>2))draw(b,b,0,hi);
 }
 dirty=false;preload();
 if(Math.abs(target-position)>.012)schedule();else lastTime=0;
}
function resize(){
 const dpr=Math.min(devicePixelRatio||1,1.5);
 canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);
 if(lastDraw)draw(lastDraw.a,lastDraw.b,lastDraw.f,lastDraw.n);
 dirty=true;schedule();
}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',resize,{passive:true});
reduced.addEventListener?.('change',()=>{dirty=true;schedule()});
resize();get(0);schedule();
