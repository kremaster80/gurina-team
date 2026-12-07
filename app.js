'use strict';

const config = { socials: [], managerUrl: '' }; // Set the approved HTTPS contact URL here.

const plans = [
  {
    id:'full',
    title:'Полное сопровождение',
    price:'15 000 ₽',
    early:'13 000 ₽',
    items:[
      'индивидуальный протокол под запрос',
      'расчет БЖУ и его корректировка под форму раз в 12-14 дней',
      'ежедневная проверка дневника питания',
      'ежедневная обратная связь',
      'проверка техники с каждой тренировки',
      'онлайн растяжка 1 раз в неделю',
      'видеоматериалы с техникой',
      'корректировка техники и развернутая обратная связь с каждой тренировки',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь'
    ],
    highlight:'всё сопровождение происходит под наблюдением Виктории в одном чате с тренером'
  },
  {
    id:'light',
    title:'Сопровождение Лайт',
    price:'10 000 ₽',
    early:'8 000 ₽',
    items:[
      'индивидуальный протокол под запрос',
      'расчет БЖУ и его корректировка под форму один раз в 14 дней',
      'обратная связь 2 раза в неделю на возникающие вопросы',
      'проверка техники 10-12 видео раз в неделю',
      'онлайн растяжка 1 раз в неделю',
      'видеоматериалы с техникой',
      'корректировка техники и развернутая обратная связь до 10 видео 1 раз в неделю',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь',
      'каждая корректировка БЖУ и рекомендаций проходит через личный отчет Виктории от вашего тренера'
    ],
    no:[
      'проверка и корректировка техники с каждой тренировки',
      'ежедневная обратная связь',
      'ежедневная проверка дневника питания (на данном тарифе дневник питания ведете самостоятельно)',
      'всё сопровождение происходит под наблюдением Виктории в одном чате с тренером'
    ]
  },
  {
    id:'home',
    title:'Я дома',
    price:'12 000 ₽',
    early:'10 000 ₽',
    items:[
      'групповые онлайн тренировки с тренером в живом формате (*при желании Вы можете приобрести за отдельную плату индивидуальные тренировки)',
      'расчет БЖУ и его корректировка под форму раз в 12-14 дней',
      'ежедневная проверка дневника питания',
      'ежедневная обратная связь',
      'онлайн растяжка 1 раз в неделю',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь',
      'каждая корректировка БЖУ и рекомендаций проходит через личный отчет Виктории от вашего тренера'
    ]
  }
];

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

// Common conditions in the same order, then tariff-specific benefits, then explicit exclusions.
// Each column has its own compact list: no placeholder cells or artificial row gaps.
const orders = [[5,8,9,10,1,0,6,3,2,4,7],[4,7,8,9,1,0,5,2,3,6,10],[4,5,6,7,1,3,2,0,8]];
const track = document.querySelector('#plan-track');
for (const [index, plan] of plans.entries()) {
  const column = el('article', 'plan-column');
  const heading = el('div', 'plan-heading');
  const title = el('h3', 'plan-title', plan.title);
  title.id = 'plan-title-' + plan.id;
  column.setAttribute('aria-labelledby', title.id);
  heading.append(
    title,
    el('div', 'plan-price', plan.price),
    el('div', 'plan-early', 'предварительный список заходит за ' + plan.early)
  );
  column.append(heading);
  const list = el('ul', 'plan-features');
  const items = orders[index].map(i => ({text:plan.items[i], ok:true}));
  if (plan.highlight) items.push({text:plan.highlight, ok:true});
  for (const text of plan.no || []) items.push({text, ok:false});
  for (const item of items) {
    const line = el('li', 'feature' + (item.ok ? '' : ' excluded'));
    const mark = el('span', 'mark', item.ok ? '✓' : '✕');
    mark.setAttribute('aria-label', item.ok ? 'Входит' : 'Не входит');
    line.append(mark, el('span', '', item.text));
    list.append(line);
  }
  column.append(list);
  track.append(column);
}

const comparison = document.querySelector('#comparison');
const tabs = [...document.querySelectorAll('[data-plan]')];
const columns = [...track.children];
function columnWidth() {
  return columns[0].getBoundingClientRect().width;
}
function currentIndex() {
  const max = comparison.scrollWidth - comparison.clientWidth;
  if (max > 1 && comparison.scrollLeft >= max - 3) return columns.length - 1;
  return Math.min(columns.length - 1, Math.max(0, Math.round(comparison.scrollLeft / Math.max(columnWidth(), 1))));
}
function syncTabs() {
  const active = currentIndex();
  tabs.forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === active));
  });
}
function scrollToPlan(index) {
  comparison.scrollTo({
    left: Math.min(index * columnWidth(), comparison.scrollWidth - comparison.clientWidth),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  });
}
tabs.forEach((button, index) => button.addEventListener('click', () => scrollToPlan(index)));
comparison.addEventListener('scroll', syncTabs, { passive: true });
window.addEventListener('resize', syncTabs, { passive: true });
syncTabs();

const managerLink = document.querySelector('#manager-link');
if (managerLink && config.managerUrl.startsWith('https://')) {
  managerLink.href = config.managerUrl;
  managerLink.target = '_blank';
  managerLink.rel = 'noopener noreferrer';
  managerLink.removeAttribute('aria-disabled');
}

const socials = document.querySelector('#socials');
for (const social of config.socials) {
  if (!social.url?.startsWith('https://')) continue;
  const a = el('a', '', social.label);
  a.href = social.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  socials.append(a);
}
socials.hidden = !socials.childElementCount;

const cookie = document.querySelector('#cookie-banner');
const cookieKey = 'gurina-cookie-choice-v1';
function getStoredChoice() {
  try { return localStorage.getItem(cookieKey); } catch { return null; }
}
function saveChoice(choice) {
  try { localStorage.setItem(cookieKey, JSON.stringify({ choice, at: new Date().toISOString() })); } catch {}
  cookie.hidden = true;
}
cookie.hidden = !!getStoredChoice();
document.querySelector('#cookie-all').addEventListener('click', () => saveChoice('all'));
document.querySelector('#cookie-essential').addEventListener('click', () => saveChoice('essential'));
document.querySelector('#cookie-settings').addEventListener('click', () => {
  cookie.hidden = false;
  document.querySelector('#cookie-essential').focus();
});

// Scroll-scrubbed background animation with softened motion.
const canvas = document.querySelector('#motion');
const ctx = canvas.getContext('2d', { alpha: false });
const frameCount = 140;
const cache = new Map();
const pending = new Map();
const failed = new Set();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let target = 0;
let position = 0;
let lastTime = 0;
let raf = 0;
let activeLoads = 0;
let lastDraw = null;
let direction = 1;
let dirty = true;
const maxCache = 44;
const maxRequests = 6;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

function framePath(n) {
  return 'assets/frames/' + String(n).padStart(3, '0') + '.webp';
}
function touch(n) {
  const img = cache.get(n);
  if (img) {
    cache.delete(n);
    cache.set(n, img);
  }
  return img;
}
function schedule() {
  if (!raf) raf = requestAnimationFrame(render);
}
function requestFrame(n) {
  if (n < 0 || n >= frameCount || cache.has(n) || pending.has(n) || failed.has(n) || activeLoads >= maxRequests) return;
  activeLoads++;
  const img = new Image();
  pending.set(n, img);
  img.onload = () => {
    pending.delete(n);
    activeLoads--;
    cache.set(n, img);
    while (cache.size > maxCache) cache.delete(cache.keys().next().value);
    dirty = true;
    schedule();
  };
  img.onerror = () => {
    pending.delete(n);
    activeLoads--;
    failed.add(n);
  };
  img.src = framePath(n);
}
function preload() {
  const a = Math.floor(position);
  const b = Math.floor(target);
  [a, a + 1, b, b + 1].forEach(requestFrame);
  if (reduced.matches) return;
  for (let i = 1; i <= 12; i++) {
    requestFrame(a + i * direction);
    requestFrame(a - i * direction);
    requestFrame(b + i * direction);
  }
}
function drawImage(img, alpha) {
  const w = canvas.width;
  const h = canvas.height;
  const mobile = innerWidth <= 860;
  const zone = mobile ? w : Math.max(w * .66, h * .72);
  const scale = mobile ? Math.max(w / img.width, h / img.height) : Math.max(zone / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  const x = mobile ? (w - dw) / 2 : w - dw;
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, x, (h - dh) / 2, dw, dh);
  ctx.globalAlpha = 1;
}
function draw(a, b, mix, n) {
  if (!a) return;
  ctx.fillStyle = '#090909';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawImage(a, 1);
  if (b && b !== a && mix > 0) drawImage(b, mix);
  lastDraw = { a, b, mix, n };
}
function render(now) {
  raf = 0;
  const dt = lastTime ? clamp(now - lastTime, 1, 50) : 16;
  lastTime = now;
  const range = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const next = reduced.matches ? 0 : clamp(scrollY / range, 0, 1) * (frameCount - 1);
  if (Math.abs(next - target) > .001) direction = next > target ? 1 : -1;
  target = next;
  const delta = target - position;
  position = reduced.matches || Math.abs(delta) < .03 ? target : position + delta * (1 - Math.exp(-dt / 82));
  position = clamp(position, 0, frameCount - 1);
  const low = Math.floor(position);
  const high = Math.min(low + 1, frameCount - 1);
  const mix = position - low;
  const a = touch(low);
  const b = touch(high);
  if (a && b) {
    if (dirty || !lastDraw || Math.abs(lastDraw.n - position) > .012) draw(a, b, mix, position);
  } else if (!lastDraw && (a || b || cache.has(0))) {
    const img = a || b || touch(0);
    draw(img, img, 0, a ? low : b ? high : 0);
  }
  dirty = false;
  preload();
  if (Math.abs(target - position) > .012) schedule();
  else lastTime = 0;
}
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  if (lastDraw) draw(lastDraw.a, lastDraw.b, lastDraw.mix, lastDraw.n);
  dirty = true;
  schedule();
}
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', resize, { passive: true });
reduced.addEventListener?.('change', () => { dirty = true; schedule(); });
resize();
requestFrame(0);
schedule();
