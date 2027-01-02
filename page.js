/**
 * The landing page: copying a command, the five rules, the heap of styles. The moving orchard is in orchard.js.
 * Without this file the page is whole: every command, every rule switched on, every style, every example.
 */
import { dressHeader } from './header.js?v=5.0.0';
import { orchard } from './orchard.js?v=5.0.0';

const $ = (selector, within = document) => within.querySelector(selector);
const $$ = (selector, within = document) => [...within.querySelectorAll(selector)];
const pause = ms => new Promise(done => setTimeout(done, ms));

const root = document.documentElement;
const phone = matchMedia('(max-width: 700px)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');


/* ---------- Copy a command ---------- */

const said = $('#said'); // read out by screen readers

for (const button of $$('.command button')) {
  const code = $('code', button.parentElement);
  const label = button.firstChild; // the word alone, without the part for screen readers

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
    } catch { // no clipboard: mark the command, so that it can be copied by hand
      getSelection().selectAllChildren(code);
      return;
    }
    label.data = 'Copied';
    said.textContent = 'Command copied';
    clearTimeout(button.timer);
    button.timer = setTimeout(() => { label.data = 'Copy'; said.textContent = ''; }, 1800);
  });
}


/* ---------- Five rules ---------- */

/* Each switch is one class on the small screen. The ground ripens with the number of switches that are on. */
const rules = $('.rules');
const ticket = $('.ticket');
const switches = $$('[role=switch]', rules);
const sentence = $('.now', rules);

/* A fruit that was touched: out to one side, then back in smaller and smaller swings */
const SWING = [[0, 0], [.2, 7], [.45, -5], [.7, 2.5], [1, 0]]
  .map(([offset, angle]) => ({ offset, rotate: `${angle}deg`, easing: 'ease-out' }));

const isOn = button => button.getAttribute('aria-checked') === 'true';

function turn(button, on) {
  button.setAttribute('aria-checked', on);
  ticket.classList.toggle(button.dataset.rule, on);
  rules.dataset.on = switches.filter(isOn).length;
  dressHeader();
}

function swing(button) {
  sentence.textContent = $('span', button.nextElementSibling).textContent;
  if (!calm.matches) button.animate(SWING, { duration: 1100 });
}

let touched = false;

for (const button of switches) {
  button.addEventListener('click', () => {
    touched = true;
    turn(button, !isOn(button));
    swing(button);
  });
  turn(button, calm.matches); // all off, and once in view they go on by themselves. With little motion they are simply on.
}

async function ripen() {
  await pause(900);
  for (const button of switches) {
    if (touched) return;
    turn(button, true);
    swing(button);
    await pause(phone.matches ? 1100 : 620);
  }
}

if (!calm.matches) {
  const watch = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    ripen();
  }, { threshold: .6 });
  watch.observe($('ol', rules));
}


/* ---------- The heap of fifteen styles ---------- */

/*
  A second, small picture of the same heap says which style lies where: its grey is 16 times the number of the style,
  counted from 1 in the order of the names. Pointing at a switch or a name covers all others with the colour of the page.
*/
const heap = $('.heap');
const cover = $('canvas', heap);
const names = $$('.names button');
const known = $('.names p'); // how much the collection holds of the chosen style

let styles = null; // the number of the style at every pixel of that picture
let chosen = 0;    // 0: none

function choose(style) {
  chosen = style;
  names.forEach((name, i) => name.setAttribute('aria-pressed', i + 1 === style));

  const { picks, designers } = names[style - 1]?.dataset ?? {};
  known.textContent = !style ? '' : Number(picks) ? `${picks} of the picks, by ${designers} designers` : 'No picks yet, only its conventions';

  if (styles) paintCover();
}

/** Fills the canvas with the colour of the page and cuts the chosen style out of it. */
function paintCover() {
  const { width, height } = cover;
  const context = cover.getContext('2d');
  context.clearRect(0, 0, width, height);
  if (!chosen) return;

  context.fillStyle = getComputedStyle(root).getPropertyValue('--paper');
  context.fillRect(0, 0, width, height);
  const paint = context.getImageData(0, 0, width, height);
  styles.forEach((style, pixel) => { if (style === chosen) paint.data[pixel * 4 + 3] = 0; });
  context.putImageData(paint, 0, 0);
}

async function loadStyles() {
  const picture = new Image();
  picture.src = phone.matches ? 'img/heap-phone-map.png' : 'img/heap-map.png';
  await picture.decode();

  const { naturalWidth: width, naturalHeight: height } = picture;
  Object.assign(cover, { width, height });
  const context = cover.getContext('2d', { willReadFrequently: true });
  context.drawImage(picture, 0, 0);
  const { data } = context.getImageData(0, 0, width, height);
  styles = Uint8Array.from({ length: width * height }, (_, pixel) => Math.round(data[pixel * 4] / 16));
  choose(chosen);
}

/** The style under the pointer. The picture fills its box; on a phone it stands on the lower edge and is cut at the top. */
function styleUnder(event) {
  if (!styles) return 0;
  const { width, height } = cover;
  const box = cover.getBoundingClientRect();
  const scale = Math.max(box.width / width, box.height / height);
  const x = Math.floor((event.clientX - box.left - (box.width - width * scale) / 2) / scale);
  const y = Math.floor((event.clientY - box.top - (box.height - height * scale)) / scale);
  return x < 0 || y < 0 || x >= width || y >= height ? 0 : styles[y * width + x];
}

heap.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse') return;
  const style = styleUnder(event);
  heap.style.cursor = style ? 'pointer' : '';
  if (style !== chosen) choose(style);
});
heap.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') choose(0); });
heap.addEventListener('click', event => choose(styleUnder(event)));

names.forEach((name, i) => {
  name.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') choose(i + 1); });
  name.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') choose(0); });
  name.addEventListener('focus', () => choose(i + 1));
  name.addEventListener('blur', () => choose(0));
  name.addEventListener('click', () => choose(i + 1));
});

phone.addEventListener('change', loadStyles);
root.addEventListener('nightchange', () => choose(chosen)); // the cover has the colour of the page
loadStyles();


/* ---------- The orchard ---------- */

orchard($('.orchard')).catch(error => console.warn('The orchard stays a still picture:', error));
