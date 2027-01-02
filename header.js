/**
 * The header of both pages: it takes its colours from the section it lies over, and its switch turns day into night.
 * Each section names these colours in style.css: --over, --bed and --under.
 */
const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: dark)');
const header = document.querySelector('header');
const nightSwitch = header.querySelector('.night-switch');
const sections = [...document.querySelectorAll('main > section')];
const command = document.querySelector('.orchard .command');
const browserBar = document.querySelector('meta[name=theme-color]');

/** Call it whenever a section gets another colour. Scrolling and resizing do it by themselves. */
export function dressHeader() {
  const under = sections.findLast(section => section.getBoundingClientRect().top <= 40) ?? sections[0];
  const colours = getComputedStyle(under);
  for (const name of ['--over', '--bed', '--under']) header.style.setProperty(name, colours.getPropertyValue(name));

  const bed = colours.getPropertyValue('--bed').trim();
  if (browserBar.content !== bed) browserBar.content = bed;

  header.classList.toggle('lifted', scrollY > 8);
  header.classList.toggle('moved', !command || command.getBoundingClientRect().bottom < 60);
}

function setNight(night) {
  root.classList.toggle('night', night);
  nightSwitch.setAttribute('aria-checked', night);
  dressHeader();
  root.dispatchEvent(new Event('nightchange')); // for what is painted by a script: the heap in page.js
}

nightSwitch.addEventListener('click', () => {
  const night = !root.classList.contains('night');
  try { sessionStorage.setItem('time', night ? 'night' : 'day'); } catch {} // the other page reads it before its first paint

  root.classList.add('turning');
  clearTimeout(nightSwitch.timer);
  nightSwitch.timer = setTimeout(() => root.classList.remove('turning'), 1800);
  setNight(night);
});

system.addEventListener('change', () => {
  try { sessionStorage.removeItem('time'); } catch {}
  setNight(system.matches);
});

addEventListener('scroll', dressHeader, { passive: true });
addEventListener('resize', dressHeader);
setNight(root.classList.contains('night'));
