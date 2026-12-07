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
function cta(){let a;if(config.enrollmentUrl.startsWith('https://')){a=el('a','outline plan-cta','Выбрать тариф');a.href=config.enrollmentUrl;a.rel='noopener noreferrer';}else{a=el('a','outline plan-cta','Контакты проекта');a.href='#contacts';}return a;}
function planCard(p,details=false){const card=el('article','plan '+p.id);const head=el('div','plan-head');head.append(el('div','plan-kicker',p.kicker),el('h3','',p.title),el('div','price',p.price),el('p','early','Предварительный список — '+p.early));const body=el('div','plan-body');const ul=el('ul');for(const item of p.items)ul.append(el('li','',item));if(p.no?.length){ul.append(el('li','excluded-heading','Не входит в тариф'));for(const item of p.no)ul.append(el('li','no',item))}body.append(ul);if(p.highlight)body.append(el('p','highlight',p.highlight));if(p.id==='home'){head.append(cta());card.append(head,body)}else{card.append(head,body,cta())}return card;}
const pair=document.querySelector('#pair');plans.slice(0,2).forEach(p=>{pair.append(planCard(p));document.querySelector('#mobile-details').append(planCard(p,true));});document.querySelector('#home-plan').append(planCard(plans[2]));
const toggle=document.querySelector('#toggle-details');toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));document.querySelector('#mobile-details').hidden=open;toggle.lastElementChild.textContent=open?'＋':'−';});
const socials=document.querySelector('#socials');for(const s of config.socials){if(!s.url.startsWith('https://'))continue;const a=el('a','outline',s.label);a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';socials.append(a)}if(socials.childElementCount)document.querySelector('#social-placeholder').hidden=true;
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');nav.classList.remove('open')}menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню')}});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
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
 ctx.fillStyle='#181816';ctx.fillRect(0,0,canvas.width,canvas.height);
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
 document.querySelector('.sticky-cta').classList.toggle('visible',scrollY>innerHeight*.65&&document.querySelector('#plans').getBoundingClientRect().top>innerHeight*.3);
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
