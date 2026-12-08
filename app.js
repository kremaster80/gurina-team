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

// Compare equivalent topics in real shared rows, not independent list offsets.
// Only the remaining plan-specific conditions use compact independent lists.
const sharedRows = [[5,4,4],[8,7,5],[9,8,6],[10,9,7],[1,1,1],[3,2,3],[2,null,2]];
const extraOrders = [[0,6,4,7],[0,5,3,6,10],[0,8]];
const track = document.querySelector('#plan-track');
const table = el('table', 'plan-table');
table.setAttribute('aria-label', 'Сравнение трёх тарифов');
const head = el('thead');
const headRow = el('tr');
for (const plan of plans) {
  const th = el('th', 'plan-heading');
  th.scope = 'col';
  th.setAttribute('aria-label', plan.title);
  th.append(el('div', 'plan-price', plan.price),
    el('div', 'plan-early', 'предварительный список заходит за ' + plan.early));
  headRow.append(th);
}
head.append(headRow);
table.append(head);
const body = el('tbody');
function feature(text, status = 'included', tag = 'div') {
  const line = el(tag, 'feature' + (status === 'excluded' ? ' excluded' : status === 'note' ? ' note' : ''));
  if (status !== 'note') {
    const mark = el('span', 'mark', status === 'excluded' ? '✕' : '✓');
    mark.setAttribute('aria-label', status === 'excluded' ? 'Не входит' : 'Входит');
    line.append(mark);
  }
  line.append(el('span', 'feature-text', text));
  return line;
}
// The original Light exclusion explicitly says that the diary is kept independently.
// Show this factual note on the aligned diary row, and its exclusion at the bottom.
const diaryExclusion = plans[1].no[2];
const diaryParts = diaryExclusion.match(/^(.+?) \((.+)\)$/);
if (!diaryParts) throw new Error('Unexpected Light diary wording');
for (const [rowIndex, row] of sharedRows.entries()) {
  const tr = el('tr', 'shared-row');
  tr.dataset.row = String(rowIndex);
  row.forEach((itemIndex, planIndex) => {
    const td = el('td');
    if (itemIndex === null) {
      td.append(feature(diaryParts[2], 'note'));
    } else {
      td.append(feature(plans[planIndex].items[itemIndex]));
    }
    tr.append(td);
  });
  body.append(tr);
}
// One continuous glass widget. Separate lists below the aligned rows avoid
// implying that unrelated benefits are equivalent or adding empty cells.
const extraRow = el('tr', 'extras-row');
for (const [index, plan] of plans.entries()) {
  const td = el('td');
  const list = el('ul', 'plan-features');
  for (const i of extraOrders[index]) list.append(feature(plan.items[i], 'included', 'li'));
  if (plan.highlight) list.append(feature(plan.highlight, 'included', 'li'));
  for (const [i, text] of (plan.no || []).entries()) {
    list.append(feature(i === 2 ? diaryParts[1] : text, 'excluded', 'li'));
  }
  td.append(list);
  extraRow.append(td);
}
body.append(extraRow);
table.append(body);
track.append(table);

const comparison = document.querySelector('#comparison');
const nav = document.querySelector('.plan-nav');
const tabs = [...document.querySelectorAll('[data-plan]')];
const columns = [...headRow.children];
const lists = [...extraRow.children].map(cell => cell.firstElementChild);
// Full-height snap areas are more reliable than table header cells on mobile Safari.
const snapPoints = columns.map((_, i) => {
  const point = el('div', 'plan-snap-point');
  point.setAttribute('aria-hidden', 'true');
  point.style.left = (i * 100 / columns.length) + '%';
  track.append(point);
  return point;
});
let activePlan = 0;
let requestedPlan = null;
let snapAttempted = false;
let gesture = null;
let settleTimer = 0;
let scrollFrame = 0;
const clampPlan = i => Math.max(0, Math.min(columns.length - 1, i));

function planOffset(index) {
  const max = Math.max(0, comparison.scrollWidth - comparison.clientWidth);
  return Math.max(0, Math.min(max, index * comparison.clientWidth));
}
function currentIndex() {
  let nearest = 0;
  for (let i = 1; i < columns.length; i++) {
    if (Math.abs(comparison.scrollLeft - planOffset(i)) < Math.abs(comparison.scrollLeft - planOffset(nearest))) nearest = i;
  }
  return nearest;
}
// Fit the selected tariff only after snapping, avoiding height changes mid-gesture.
function fitHeight() {
  const list = lists[activePlan];
  if (!list) return;
  const height = Math.ceil(list.getBoundingClientRect().bottom - table.getBoundingClientRect().top + 1);
  if (height > 0) comparison.style.height = height + 'px';
}
function paintTabs(index) {
  nav.style.setProperty('--active-plan', String(index));
  tabs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
}
function commitPlan(index) {
  activePlan = index;
  requestedPlan = null;
  snapAttempted = false;
  paintTabs(index);
  fitHeight();
}
function queueSettle(delay = 160) {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settle, delay);
}
function settle() {
  if (gesture) return;
  const index = requestedPlan ?? currentIndex();
  const left = planOffset(index);
  if (Math.abs(comparison.scrollLeft - left) > 1) {
    // Prefer a smooth correction, with an exact final fallback if needed.
    const smooth = !snapAttempted && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestedPlan = index;
    snapAttempted = true;
    comparison.scrollTo({left, behavior: smooth ? 'smooth' : 'instant'});
    if (smooth) { queueSettle(200); return; }
  }
  commitPlan(index);
}
function scrollToPlan(index) {
  requestedPlan = clampPlan(index);
  snapAttempted = true;
  paintTabs(requestedPlan);
  comparison.scrollTo({
    left: planOffset(requestedPlan),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
  queueSettle();
}
tabs.forEach((button, index) => button.addEventListener('click', () => scrollToPlan(index)));
comparison.addEventListener('scroll', () => {
  queueSettle();
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    paintTabs(requestedPlan ?? currentIndex());
  });
}, {passive:true});
comparison.addEventListener('scrollend', () => queueSettle(70), {passive:true});
comparison.addEventListener('touchstart', event => {
  clearTimeout(settleTimer);
  requestedPlan = null;
  snapAttempted = false;
  if (event.touches.length !== 1) { gesture = null; return; }
  const touch = event.touches[0];
  gesture = {x:touch.clientX, y:touch.clientY, index:currentIndex()};
}, {passive:true});
comparison.addEventListener('touchend', event => {
  if (!gesture) { queueSettle(); return; }
  const touch = event.changedTouches[0], start = gesture;
  gesture = null;
  if (!touch) { queueSettle(); return; }
  const dx = touch.clientX - start.x, dy = touch.clientY - start.y;
  if (Math.abs(dx) > Math.abs(dy) * 1.15 && Math.abs(dx) >= 12) {
    const threshold = Math.min(42, comparison.clientWidth * .12);
    const index = clampPlan(start.index + (Math.abs(dx) >= threshold ? (dx < 0 ? 1 : -1) : 0));
    // Let native inertia finish; then guarantee the intended page.
    requestedPlan = index;
    paintTabs(index);
  }
  queueSettle();
}, {passive:true});
comparison.addEventListener('touchcancel', () => {gesture = null; queueSettle();}, {passive:true});
function onArrow(event) {
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  scrollToPlan(clampPlan((requestedPlan ?? currentIndex()) + (event.key === 'ArrowRight' ? 1 : -1)));
}
comparison.addEventListener('keydown', onArrow);
nav.addEventListener('keydown', onArrow);
window.addEventListener('resize', () => {
  clearTimeout(settleTimer);
  gesture = null;
  requestedPlan = null;
  comparison.scrollTo({left:planOffset(activePlan), behavior:'instant'});
  commitPlan(activePlan);
}, {passive:true});
if ('ResizeObserver' in window) {
  const resizeObserver = new ResizeObserver(fitHeight);
  resizeObserver.observe(table);
}
document.fonts?.ready.then(fitHeight);
commitPlan(currentIndex());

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
