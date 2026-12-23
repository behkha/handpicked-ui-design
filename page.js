import { line, calm } from './line.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], wide = matchMedia('(min-width: 761px)');

// The wall: every pair three times in another order, once built without and once with the skill, one sheet on top of the other. Each screen opens its page.
const APPS = ['tuppence', 'pesteh', 'lido', 'murmur', 'stoep'], LANES = ['kettle tuppence radio kites lido settings turbine murmur lighthouse pesteh agents oncall stoep deliveries', 'stoep agents murmur turbine lighthouse pesteh kites deliveries tuppence oncall kettle lido settings radio', 'lighthouse lido deliveries pesteh kettle oncall stoep radio agents turbine murmur kites tuppence settings'];
const screen = (n, side) => APPS.includes(n) ? `<a class="app" href="pairs/${n}/${side}.html" tabindex="-1"><img src="img/${n}-app-${side}-402.webp" alt="" loading="lazy"></a>` : `<a href="pairs/${n}/${side}.html" tabindex="-1"><picture><source media="(max-width: 760px)" srcset="img/${n}-phone-${side}-390.webp"><img src="img/${n}-desk-${side}-800.webp" alt="" loading="lazy"></picture></a>`;
$$('.sheet').forEach(sheet => { sheet.innerHTML = LANES.map(l => `<div class="lane">${l.split(' ').map(n => screen(n, sheet.dataset.side)).join('')}</div>`).join(''); });
const hang = $('.hang'), lanes = $$('.lane');
function slide() { const r = hang.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const p = calm ? .3 : Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight))), W = document.documentElement.clientWidth, room = lanes.map(l => l.scrollWidth - W);
  lanes.forEach((l, i) => { l.style.transform = `translateX(${-room[i] * (.04 + .8 * (i % 3 === 1 ? 1 - p : p))}px)`; }); }

// The line, and what hangs on it: the two words of the headline and the three answers.
const ask = $('.ask'), asking = () => { const r = ask.getBoundingClientRect(); return r.top < innerHeight * .5 && r.bottom > innerHeight * .5; };
const l = line($('.zone'), { rest: () => asking() ? .74 : wide.matches ? .62 : .72 }), grip = $('.grip'), words = $$('.words span'), box = $('.words');
const rows = $$('.row').map(row => ({ list: row.firstElementChild, words: [...row.querySelectorAll('li')], rule: row.parentNode.querySelector('p'), on: -1 })), ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
const measure = () => rows.forEach(r => { r.mid = r.words.map(w => w.offsetLeft + w.offsetWidth / 2); });
l.onMove(({ share, x, at, width }) => {
  if (wide.matches) { const b = box.getBoundingClientRect(); if (b.bottom > -20) { const here = at(b.top + b.height / 2), gap = Math.max(16, width * .017); words[0].style.transform = `translateX(${here - gap}px)`; words[1].style.transform = `translateX(${here + gap}px)`; } } else words.forEach(w => { w.style.transform = ''; });
  if (!rows[0].mid) measure();
  for (const r of rows) { const f = share * (r.words.length - 1), i = Math.min(r.words.length - 2, Math.floor(f)), n = Math.round(f); r.list.style.transform = `translateX(${x - r.mid[i] - (r.mid[i + 1] - r.mid[i]) * ease(f - i)}px)`;
    if (n !== r.on) { r.words[r.on]?.classList.remove('on'); r.words[n].classList.add('on'); r.rule.textContent = r.words[n].dataset.rule; r.on = n; } }
  const left = Math.round(share * 100), said = asking() ? rows.map(r => r.words[r.on].textContent).join(', ') : `${left} % generic, ${100 - left} % handpicked`; if (grip.getAttribute('aria-valuetext') !== said) grip.setAttribute('aria-valuetext', said);
});
addEventListener('scroll', slide, { passive: true }); new ResizeObserver(() => { measure(); slide(); }).observe(document.documentElement); document.fonts.ready.then(() => { measure(); slide(); });

// Once, at the top of the page: everything is generic, then the line comes in from the right and stops in the middle.
if (!calm && scrollY < 40 && !location.hash) { l.jump(1.08); const first = Promise.all($$('.pair:first-child img').map(i => i.decode().catch(() => {}))); Promise.race([Promise.all([document.fonts.ready, first]), new Promise(r => setTimeout(r, 1500))]).then(() => setTimeout(() => { if (!l.busy) l.glide(.5, 17); }, 300)); }

for (const b of $$('.cmd .button')) b.addEventListener('click', async () => { const code = b.previousElementSibling; try { await navigator.clipboard.writeText(code.textContent); $('#said').textContent = `Command for ${b.parentNode.querySelector('h3').textContent} copied`; b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; $('#said').textContent = ''; }, 1800); } catch { getSelection().selectAllChildren(code); } });
