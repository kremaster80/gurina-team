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
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let activePlan = 0;
let gesture = null;
let heightTimer = 0;
let moving = false;
const clampPlan = i => Math.max(0, Math.min(columns.length - 1, i));
const pageTransform = i => 'translate3d(' + (-100 * i / columns.length) + '%,0,0)';

function planHeight(index) {
  return Math.ceil(lists[index].getBoundingClientRect().bottom - table.getBoundingClientRect().top + 1);
}
function fitHeight() {
  if (gesture?.axis === 'x' || moving) return;
  const height = planHeight(activePlan);
  if (height > 0) comparison.style.height = height + 'px';
}
function paintTabs() {
  nav.style.setProperty('--active-plan', String(activePlan));
  tabs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === activePlan)));
}
function finishTransition() {
  clearTimeout(heightTimer);
  moving = false;
  fitHeight();
}
function selectPlan(index, animate = true) {
  index = clampPlan(index);
  const previous = activePlan;
  gesture = null;
  clearTimeout(heightTimer);
  moving = animate && !reducedMotion.matches;
  // Do not clip either tariff while it is moving. Shrink to its exact height at the end.
  if (moving) {
    const height = Math.max(planHeight(previous), planHeight(index), comparison.clientHeight);
    if (height > 0) comparison.style.height = height + 'px';
  }
  activePlan = index;
  paintTabs();
  track.style.transition = moving ? 'transform 280ms cubic-bezier(.22,.75,.22,1)' : 'none';
  track.style.transform = pageTransform(index);
  if (moving) heightTimer = setTimeout(finishTransition, 340);
  else finishTransition();
}
function visualOffset() {
  const transform = getComputedStyle(track).transform;
  try { return transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41; }
  catch { return -activePlan * comparison.clientWidth; }
}
tabs.forEach((button, index) => button.addEventListener('click', () => selectPlan(index)));
track.addEventListener('transitionend', event => {
  if (event.target === track && event.propertyName === 'transform' && !gesture) finishTransition();
});

// One controller owns the horizontal position. No native horizontal scroll,
// no scroll-snap races, no delayed scrollend corrections on iOS.
comparison.addEventListener('pointerdown', event => {
  if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
  gesture = {id:event.pointerId, x:event.clientX, y:event.clientY, axis:null,
    index:activePlan, time:performance.now(), offset:0};
}, {passive:true});
comparison.addEventListener('pointermove', event => {
  const g = gesture;
  if (!g || g.id !== event.pointerId) return;
  const dx = event.clientX - g.x, dy = event.clientY - g.y;
  if (!g.axis) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
    if (Math.abs(dy) >= Math.abs(dx)) { gesture = null; return; }
    g.axis = 'x';
    g.offset = visualOffset();
    clearTimeout(heightTimer);
    moving = false;
    track.style.transition = 'none';
    comparison.style.height = Math.max(planHeight(g.index),
      planHeight(clampPlan(g.index - 1)), planHeight(clampPlan(g.index + 1))) + 'px';
    try { comparison.setPointerCapture(event.pointerId); } catch {}
  }
  if (g.axis === 'x') {
    const width = comparison.clientWidth;
    const min = -clampPlan(g.index + 1) * width;
    const max = -clampPlan(g.index - 1) * width;
    const offset = Math.max(min, Math.min(max, g.offset + dx));
    track.style.transform = 'translate3d(' + offset + 'px,0,0)';
    if (event.cancelable) event.preventDefault();
  }
}, {passive:false});
function releaseGesture(event, cancelled = false) {
  const g = gesture;
  if (!g || g.id !== event.pointerId) return;
  gesture = null;
  if (g.axis !== 'x') return;
  const dx = event.clientX - g.x;
  const elapsed = Math.max(1, performance.now() - g.time);
  const threshold = Math.min(64, comparison.clientWidth * .19);
  const advance = Math.abs(dx) >= threshold || (Math.abs(dx) >= 24 && Math.abs(dx) / elapsed >= .35);
  const next = cancelled || !advance ? g.index : clampPlan(g.index + (dx < 0 ? 1 : -1));
  // Release immediately eases to an exact page position, never a partial offset.
  selectPlan(next);
}
comparison.addEventListener('pointerup', event => releaseGesture(event));
comparison.addEventListener('pointercancel', event => releaseGesture(event, true));
comparison.addEventListener('lostpointercapture', event => releaseGesture(event, true));
function onArrow(event) {
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  selectPlan(activePlan + (event.key === 'ArrowRight' ? 1 : -1));
}
comparison.addEventListener('keydown', onArrow);
nav.addEventListener('keydown', onArrow);
window.addEventListener('resize', () => selectPlan(activePlan, false), {passive:true});
if ('ResizeObserver' in window) {
  const resizeObserver = new ResizeObserver(fitHeight);
  resizeObserver.observe(table);
}
document.fonts?.ready.then(fitHeight);
selectPlan(0, false);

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
