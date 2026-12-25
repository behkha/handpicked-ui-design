import { line, calm } from './line.js?v=4.0.0';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement, wide = matchMedia('(min-width: 761px)'), clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const box = el => el.getBoundingClientRect(), placeOf = el => box(el).top + scrollY, SVG = (attr, inner) => `<svg ${attr} aria-hidden="true">${inner}</svg>`;
const branch = $('.branch'), learned = $('.learned'), ask = $('.ask'), grip = $('.grip'), said = $('#said'), holds = el => { const r = box(el); return r.top < innerHeight * .5 && r.bottom > innerHeight * .5; }, near = el => { const r = box(el); return r.top < innerHeight && r.bottom > 0; };

// The line, and what hangs on it: the two words of the headline, the share and the three answers.
const l = line($('.zone'), { rest: () => holds(ask) ? .74 : holds(learned) ? .7 : wide.matches ? .62 : .72 }), words = $$('.words span'), headline = $('.words');
const rows = $$('.row').map(row => ({ list: row.firstElementChild, words: [...row.querySelectorAll('li')], rule: row.parentNode.querySelector('p'), on: -1 })), ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
const measure = () => rows.forEach(r => { r.mid = r.words.map(w => w.offsetLeft + w.offsetWidth / 2); });
const facts = $$('.facts li').map(li => ({ share: +li.dataset.share, text: li.querySelector('span').textContent })), share = $('.share'), claim = $('.claim'), votes = $('.votes'); let fact = 0, measuring = false, kept = .5;
l.onMove(({ share: s, x, at, width }) => {
  const gap = Math.max(16, width * .017);
  if (wide.matches) { const b = box(headline); if (b.bottom > -20) { const here = at(b.top + b.height / 2); words[0].style.transform = `translateX(${here - gap}px)`; words[1].style.transform = `translateX(${here + gap}px)`; } } else words.forEach(w => { w.style.transform = ''; });
  if (near(learned)) { const most = facts[fact].share > 50; learned.classList.toggle('least', !most); // the words lie on the larger side of the line; on a phone the figure as well
    if (wide.matches) { const b = box(share), here = at(b.top + b.height / 2), right = `translateX(${here + gap}px)`, edge = parseFloat(getComputedStyle(root).getPropertyValue('--margin')), left = `translateX(calc(${here - gap}px - 100%))`; share.style.transform = right; claim.style.transform = votes.style.transform = most ? right : left; learned.style.setProperty('--room', `${(most ? width - here : here) - gap - edge}px`); } // a sentence that is too long for its side takes a second line
    else { learned.style.setProperty('--from', most ? `${Math.max(20, x + 14)}px` : '20px'); learned.style.setProperty('--to', most ? '20px' : `${Math.max(20, width - x + 14)}px`); share.style.transform = claim.style.transform = votes.style.transform = ''; } }
  if (!rows[0].mid) measure();
  for (const r of rows) { const f = s * (r.words.length - 1), i = Math.min(r.words.length - 2, Math.floor(f)), n = Math.round(f); r.list.style.transform = `translateX(${x - r.mid[i] - (r.mid[i + 1] - r.mid[i]) * ease(f - i)}px)`;
    if (n !== r.on) { r.words[r.on]?.classList.remove('on'); r.words[n].classList.add('on'); r.rule.textContent = r.words[n].dataset.rule; r.on = n; } }
  const left = Math.round(s * 100), text = measuring ? `${facts[fact].share} % ${facts[fact].text}` : holds(ask) ? rows.map(r => r.words[r.on].textContent).join(', ') : `${left} % generic, ${100 - left} % handpicked`; if (grip.getAttribute('aria-valuetext') !== text) grip.setAttribute('aria-valuetext', text);
});

// The branch: scrolling picks one twin after the other, a click or a key picks any. The picked one hangs on the line, only its bare stem stays.
const nameOf = a => a.querySelector('span').textContent, twigs = $$('.twigs a'), plates = $$('.plate'), about = $$('.about a'), bough = $('.bough'), TWIN = '<use href="#twins"/>', SIZES = { desk: [800, 1440, 2880], phone: [390, 780, 1170], app: [402, 804, 1206] };
const bend = u => 17 + 6 * Math.sin(u * 7.3 + .6) + 2.5 * Math.sin(u * 19), edge = (us, side) => us.map(u => `${u * 1000} ${(bend(u) + side * (3.75 - 2 * u)).toFixed(2)}`).join('L'), us = Array.from({ length: 41 }, (_, i) => i / 40); // one stroke of ink that thins out to the right
const wood = document.createElement('li'); wood.className = 'wood'; wood.setAttribute('role', 'presentation'); wood.innerHTML = SVG('viewBox="0 0 1000 40" preserveAspectRatio="none" width="100%" height="40"', `<path d="M${edge(us, -1)}L${edge([...us].reverse(), 1)}Z"/>`); $('.twigs').prepend(wood);
twigs.forEach((a, k) => { a.style.setProperty('--from', `${bend((k + .5) / twigs.length).toFixed(1)}px`); a.style.setProperty('--stem', `${[16, 26, 10, 21, 30, 13, 24][k % 7]}px`); a.insertAdjacentHTML('afterbegin', SVG('class="twin" viewBox="0 -14 160 174"', TWIN)); });

const describe = (img, k, side) => { const d = twigs[k].dataset; img.alt = `${side === 'with' ? 'With' : 'Without'} the skill: ${(!wide.matches && d[`${side}Phone`]) || d[side]}`; };
const shots = plates.map(p => ({ plate: p, side: p.dataset.side, list: [p.firstElementChild] })), set = (n, kind, side) => SIZES[kind].map(w => `img/${n}-${kind}-${side}-${w}.webp ${w}w`).join(', ');
function shot(s, k) { if (s.list[k] || !twigs[k]) return s.list[k]; // pictures come when their twin is next to be picked
  const { pair: n, app } = twigs[k].dataset, e = document.createElement('div'), img = new Image(); e.className = app === undefined ? 'shot' : 'shot app'; describe(img, k, s.side); img.decoding = 'async';
  if (app === undefined) { const p = document.createElement('picture'), small = document.createElement('source'); Object.assign(small, { media: '(max-width: 760px)', srcset: set(n, 'phone', s.side), sizes: 'calc(100vw - 40px)' }); [img.width, img.height] = [1440, 900]; img.sizes = 'min(78vw, calc(160vh - 346px))'; img.srcset = set(n, 'desk', s.side); p.append(small, img); e.append(p); }
  else { [img.width, img.height] = [402, 874]; img.sizes = '(max-width: 760px) calc(100vw - 40px), calc((100vh - 216px) * .43)'; img.srcset = set(n, 'app', s.side); e.append(img); }
  s.list[k] = e; s.plate.append(e); return e; }
let on = 0, flying = null; const step = () => (branch.offsetHeight - innerHeight) / twigs.length, go = k => scrollTo({ top: placeOf(branch) + (clamp(k, 0, twigs.length - 1) + .5) * step(), behavior: 'instant' });
function fly(a) { // the twin leaves its place on the branch and becomes the handle of the line
  flying?.remove(); const from = box(a.querySelector('.twin')), g = grip.offsetWidth, to = box(grip.firstElementChild), size = from.width / g, f = flying = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); f.setAttribute('viewBox', '0 -14 160 174'); f.setAttribute('class', 'fly'); f.innerHTML = TWIN; f.style.width = `${g}px`; f.style.height = `${grip.offsetHeight}px`; document.body.append(f); root.classList.add('flying');
  f.animate([{ transform: `translate(${from.x}px,${from.y}px) scale(${size})` }, { transform: `translate(${to.x}px,${to.y}px) scale(1)` }], { duration: 420, easing: 'cubic-bezier(.5,0,.2,1)' }).finished.catch(() => {}).then(() => { f.remove(); if (flying === f) { flying = null; root.classList.remove('flying'); l.nudge(2.4); } }); }
const bring = (a, behavior) => bough.scrollTo({ left: a.offsetLeft + a.offsetWidth / 2 - bough.clientWidth * .27, behavior }); // beside the line, which would cross its name in the middle
function pick(n) { const a = twigs[n], n0 = on; on = n; if (n !== n0 && !calm && root.classList.contains('picking')) fly(a);
  twigs.forEach((t, k) => k === n ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')); $('.about .kind').textContent = a.dataset.kind; const p = a.dataset.pair; [`pairs/#${p}`, `pairs/${p}/without.html`, `pairs/${p}/with.html`].forEach((h, i) => { about[i].href = h; about[i].querySelector('.vh').textContent = ` ${nameOf(a)}`; });
  bring(a, calm || n === n0 ? 'instant' : 'smooth');
  const now = shots.map(s => shot(s, n)); for (const k of [n + 1, n - 1]) shots.forEach(s => shot(s, k));
  Promise.race([Promise.all(now.map(e => e.querySelector('img').decode().catch(() => {}))), new Promise(r => setTimeout(r, 300))]).then(() => { if (on === n) shots.forEach(s => s.list.forEach((e, k) => e.classList.toggle('shown', k === n))); }); }
// Whatever takes the focus is in view: on a wide window the names and links are hidden until the branch has arrived, and it hides the first button.
const arrive = () => { if (wide.matches ? !root.classList.contains('picking') : !holds(branch)) go(on); };
about.forEach(a => a.addEventListener('focus', arrive)); $('.first .button').addEventListener('focus', () => { if (root.classList.contains('picking')) scrollTo({ top: 0, behavior: 'instant' }); });
function browse() { const top = -box(branch).top; root.classList.toggle('picking', top > -30 && top < branch.offsetHeight - innerHeight * .6); const n = clamp(Math.floor(top / step()), 0, twigs.length - 1); if (n !== on) pick(n); }
twigs.forEach((a, k) => { a.addEventListener('click', ev => { if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; ev.preventDefault(); go(k); said.textContent = `${nameOf(a)}, ${a.dataset.kind}`; }); a.addEventListener('pointerenter', () => shots.forEach(s => shot(s, k)), { passive: true });
  a.addEventListener('focus', () => { arrive(); const r = box(a); if (r.left < 0 || r.right > innerWidth) bring(a, 'instant'); }); a.addEventListener('keydown', ev => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key]; if (!d || !twigs[k + d]) return; ev.preventDefault(); twigs[k + d].focus({ preventScroll: true }); go(k + d); }); });
pick(0);

// What it has learned: each step moves the line to its share, and it goes back there when somebody pulls it away.
const crate = $('.crate'); let size = ''; // drawn to the size of its place, so that the fruit stays round
function fill() { const r = box(crate), c = r.width > r.height * 1.6 ? 20 : 10, now = `${c} ${Math.round(r.width / 8)} ${Math.round(r.height / 8)}`; if (now === size || !r.height) return; size = now;
  const h = r.height * c * c / r.width, k = Math.min(1.04, h / 114).toFixed(3); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - .5, at = Array.from({ length: 100 }, (_, i) => `translate(${(((i % c) + .5) * 100 + rnd() * 10).toFixed(1)} ${((Math.floor(i / c) + .6) * h + rnd() * 10).toFixed(1)}) rotate(${(rnd() * 34).toFixed(1)}) scale(${k})`);
  const fruit = 'M0-28C7.7-36.4 27.3-34.3 34.3-12.6 42 11.9 21.7 35 0 35-21.7 35-42 11.9-34.3-12.6-27.3-34.3-7.7-36.4 0-28Z', one = ripe => `<path d="M0-27C-2-44 6-56 14-66" fill="none" stroke="${ripe ? '#4B6B2C' : '#A3A39D'}" stroke-width="3.4" stroke-linecap="round"/><path d="${fruit}" fill="${ripe ? 'url(#ripe)' : '#D6D6D1'}" ${ripe ? '' : 'stroke="#A3A39D" stroke-width="2"'}/>${ripe ? '<path d="M8-20c8-2 15 3 17 10 1 5-2 7-5 6-5-3-7-6-13-8-4-1-4-7 1-8Z" fill="#fff" opacity=".8"/>' : ''}`;
  for (const [s, ripe] of [['.pale', 0], ['.ripe', 1]]) $(s).innerHTML = SVG(`viewBox="0 -8 ${c * 100} ${(100 / c * h + 8).toFixed(1)}"`, at.map(t => `<g transform="${t}">${one(ripe)}</g>`).join('')); }
const tell = n => { fact = n; share.textContent = `${facts[n].share}\u00a0%`; claim.textContent = facts[n].text; }, pace = () => (learned.offsetHeight - innerHeight) / facts.length, back = k => l.glide(1 - facts[fact].share / 100, k);
function weigh() { const r = box(learned), here = r.top < innerHeight * .35 && r.bottom > innerHeight * .75, n = clamp(Math.floor(-r.top / pace()), 0, facts.length - 1);
  if (here !== measuring) { const was = kept; measuring = here; if (here) { tell(n); if (!l.busy) back(26); } else l.glide(was, 40); } else if (here && n !== fact) { tell(n); if (!l.busy) back(26); } }
// Remembered is where people put the line, not where it happens to pass.
l.onDrop(() => { if (measuring) back(40); else kept = l.target; }); grip.addEventListener('keydown', () => { if (!measuring) kept = l.target; }); tell(0);
grip.parentNode.addEventListener('keydown', ev => { const d = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1, Home: -9, End: 9 }[ev.key]; if (!measuring || !d || ev.altKey || ev.ctrlKey || ev.metaKey) return; ev.preventDefault(); ev.stopPropagation(); scrollTo({ top: placeOf(learned) + (clamp(fact + d, 0, facts.length - 1) + .5) * pace(), behavior: 'instant' }); }, true); // here the arrows go from share to share

const look = () => { browse(); weigh(); }; addEventListener('scroll', look, { passive: true }); look();
let span = innerWidth; new ResizeObserver(() => { measure(); fill(); if (span !== innerWidth) { span = innerWidth; if (holds(branch)) go(on); } look(); }).observe(root); // another width keeps the picked pair
wide.addEventListener('change', () => shots.forEach(s => s.list.forEach((e, k) => describe(e.querySelector('img'), k, s.side))));
// From the later scenes the next stop is what lies below, not the branch above.
grip.addEventListener('keydown', ev => { if (ev.key === 'Tab' && !ev.shiftKey && box(branch).bottom < innerHeight * .5) { ev.preventDefault(); $('.cmd .button').focus(); } }); document.fonts.ready.then(measure);

// Once, at the top of the page: everything is generic, then the line comes in from the right and stops in the middle.
if (!calm && scrollY < 40 && !location.hash) { l.jump(1.08); const first = Promise.all($$('.shot.shown img').map(i => i.decode().catch(() => {}))); Promise.race([Promise.all([document.fonts.ready, first]), new Promise(r => setTimeout(r, 1500))]).then(() => setTimeout(() => { if (!l.busy) l.glide(.5, 17); }, 300)); }

for (const b of $$('.cmd .button')) b.addEventListener('click', async () => { const code = b.previousElementSibling; try { await navigator.clipboard.writeText(code.textContent); said.textContent = `Command for ${b.parentNode.querySelector('h3').textContent} copied`; b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; said.textContent = ''; }, 1800); } catch { getSelection().selectAllChildren(code); } });
