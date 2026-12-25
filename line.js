// The line. Pull it at the cherries: the ends follow, the seam bends, the fruit swings.
// What lies right of it (class "after") shows the run with the skill, what lies left of it the run without.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const spring = (s, to, stiff, dt) => { s.v += (stiff * (to - s.x) - 2 * Math.sqrt(stiff) * s.v) * dt; s.x += s.v * dt; }; // never overshoots
const near = (s, to) => Math.abs(to - s.x) < .3 && Math.abs(s.v) < 4;

/** zone: element with .over (holding .cord and .grip) and any number of .after inside. rest(): where the cherries hang, as a share of the window's height.
 *  manual: nothing moves by itself, a film steps it with step(dt). */
export function line(zone, { rest = () => .6, manual = false } = {}) {
  const over = zone.querySelector('.over'), grip = over.querySelector('.grip'), cord = over.querySelectorAll('.cord path'), afters = [...zone.querySelectorAll('.after')], listeners = [], drops = [];
  const hand = { x: 0, v: 0 }, ends = { x: 0, v: 0 }, hang = { x: 0, v: 0 }, swing = { a: 0, v: 0 }; // where the handle is, where the ends of the cord are, how high the handle hangs, how far the fruit swings
  let W, H, share = .5, to = null, stiff = 60, down = null, held = null, frame = 0, last = 0, speed = 0;
  const restY = () => clamp(H * rest() - Math.max(0, over.getBoundingClientRect().top), 60, H - 60);
  const at = y => { const t = clamp(y < hang.x ? y / hang.x : (H - y) / (H - hang.x), 0, 1); return ends.x + (hand.x - ends.x) * t * t * (3 - 2 * t); }; // the cord at height y; the same curve as the two Béziers in draw()

  function place() { grip.style.transform = `translate(${hand.x}px,${hang.x}px) rotate(${swing.a}rad)`; }
  function draw() {
    const top = over.getBoundingClientRect().top, bent = Math.abs(hand.x - ends.x) > .4, y = hang.x, e = ends.x, h = hand.x, boxes = afters.map(el => el.getBoundingClientRect());
    const d = `M${e} 0C${e} ${y / 3} ${h} ${y * 2 / 3} ${h} ${y}C${h} ${y + (H - y) / 3} ${e} ${y + (H - y) * 2 / 3} ${e} ${H}`; cord.forEach(p => p.setAttribute('d', d)); place();
    afters.forEach((el, i) => { const b = boxes[i]; if (bent && (b.bottom < -80 || b.top > H + 80)) return; const n = bent ? 18 : 1, edge = [];
      for (let j = 0; j <= n; j++) { const yy = b.height * j / n; edge.push(`${(at(b.top - top + yy) - b.left).toFixed(1)}px ${yy.toFixed(1)}px`); }
      el.style.clipPath = `polygon(${edge},${b.width}px ${b.height}px,${b.width}px 0)`; });
    share = W ? clamp(h / W, 0, 1) : .5; listeners.forEach(f => f({ share, x: h, at: yy => at(yy - top), width: W }));
    const now = Math.round(share * 100); if (grip.ariaValueNow !== String(now)) grip.setAttribute('aria-valuenow', now);
  }
  function move(dt) {
    const before = hand.x;
    for (let i = 0; i < 4; i++) { const s = dt / 4; if (to !== null) { spring(hand, to, stiff, s); if (near(hand, to)) { hand.x = to; hand.v = 0; to = null; } } spring(ends, hand.x, 260, s); if (down !== null) { spring(hang, down, 70, s); if (near(hang, down)) { hang.x = down; hang.v = 0; down = null; } } }
    ends.x = clamp(ends.x, hand.x - 130, hand.x + 130); const v = (hand.x - before) / dt, pull = clamp((v - speed) / dt, -26000, 26000); speed = v;
    for (let i = 0; i < 4; i++) { const s = dt / 4; swing.v += (-95 * Math.sin(swing.a) - 6.5 * swing.v + pull * .0042) * s; swing.a = clamp(swing.a + swing.v * s, -1, 1); }
    draw();
  }
  function tick(now) { move(clamp((now - last) / 1000, .001, .032)); last = now;
    if (held || to !== null || down !== null || !near(ends, hand.x) || Math.abs(swing.a) > .004 || Math.abs(swing.v) > .02) frame = requestAnimationFrame(tick);
    else { ends.x = hand.x; swing.a = swing.v = ends.v = speed = 0; frame = 0; draw(); } }
  function wake() { if (manual) return; if (calm) { if (to !== null) hand.x = to; if (down !== null) hang.x = down; to = down = null; ends.x = hand.x; draw(); } else if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); } }
  const glide = (x, k = 60) => { to = clamp(x, 0, W); stiff = k; wake(); };
  const measure = () => { W = zone.clientWidth; H = over.clientHeight; hand.x = ends.x = W * share; hand.v = ends.v = 0; to = down = null; hang.x = restY(); draw(); };

  // Hand: with a mouse the line comes to the pointer at once. A finger has to go sideways first, so that scrolling stays scrolling. A link inside the stage stays a link.
  const left = () => zone.getBoundingClientRect().left, top = () => over.getBoundingClientRect().top;
  function start(ev) { held.live = true; try { held.el.setPointerCapture(held.id); } catch { /* the pointer is already gone */ } document.documentElement.classList.add('dragging'); glide(ev.clientX - left() + held.dx, 900); }
  function press(ev) { if (ev.button || held || (ev.target !== ev.currentTarget && ev.target.closest('a, button'))) return; const onGrip = ev.currentTarget === grip, mouse = ev.pointerType !== 'touch'; held = { id: ev.pointerId, el: ev.currentTarget, x: ev.clientX, mouse, dx: onGrip ? hand.x - ev.clientX + left() : 0, dy: onGrip ? hang.x - ev.clientY + top() : -60 }; if (mouse) start(ev); }
  function pull(ev) { if (ev.pointerId !== held?.id) return; if (!held.live) { if (Math.abs(ev.clientX - held.x) > 6) start(ev); return; } if (held.mouse && !calm) down = clamp(ev.clientY - top() + held.dy, H * .16, H * .8); glide(ev.clientX - left() + held.dx, 900); }
  function drop(ev) { if (ev.pointerId !== held?.id) return; held = null; document.documentElement.classList.remove('dragging'); down = restY(); wake(); drops.forEach(f => f()); }
  if (!manual) {
    for (const el of [grip, ...zone.querySelectorAll('.stage, .dial')]) for (const [type, f] of [['pointerdown', press], ['pointermove', pull], ['pointerup', drop], ['pointercancel', drop], ['lostpointercapture', ev => ev.target === el && drop(ev)]]) el.addEventListener(type, f); // a finger is first captured by the part it touches; losing that is not letting go
    grip.addEventListener('keydown', ev => { const step = { ArrowLeft: -.04, ArrowDown: -.04, ArrowRight: .04, ArrowUp: .04, PageDown: -.2, PageUp: .2 }[ev.key], x = ev.key === 'Home' ? 0 : ev.key === 'End' ? W : step ? (to ?? hand.x) + step * W : null; if (x === null || ev.altKey || ev.ctrlKey || ev.metaKey) return; ev.preventDefault(); glide(x, 120); });
    addEventListener('scroll', () => { if (held) return; const y = restY(); if (frame) down = y; else if (Math.abs(y - hang.x) > H * .04 && !calm) { down = y; wake(); } else if (Math.abs(y - hang.x) > .5) { hang.x = y; draw(); } }, { passive: true });
    let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w || over.clientHeight !== H) { w = innerWidth; measure(); } });
  }
  measure(); document.fonts.ready.then(() => { if (!frame && !held) draw(); });
  return { glide: (s, k) => glide(s * W, k), jump: s => { hand.x = ends.x = s * W; hand.v = ends.v = swing.a = swing.v = speed = 0; to = null; draw(); }, step: move, aim: (s, k) => { to = s * W; stiff = k; }, onMove: f => { listeners.push(f); draw(); }, onDrop: f => drops.push(f), nudge: v => { if (!calm) { swing.v += v; wake(); } }, get target() { return (to ?? hand.x) / W; }, get busy() { return !!held; } };
}
export { calm };
