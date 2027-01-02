/**
 * The living orchard. The still picture stays underneath and is what everybody sees first. This draws the same picture
 * again with its depth: mist drifts between the trees, near things move a little more than far ones, leaves stir, and
 * night falls. Without WebGL 2, or when the visitor wants little motion, the still picture is the scene.
 */

const VERTEX = `#version 300 es
  in vec2 corner;
  out vec2 place; // 0, 0 is the upper left corner of the window, 1, 1 the lower right one

  void main() {
    place = corner * .5 + .5;
    place.y = 1. - place.y;
    gl_Position = vec4(corner, 0, 1);
  }`;

const FRAGMENT = `#version 300 es
  precision highp float;
  in vec2 place;
  out vec4 colour;

  uniform sampler2D day, night, depth; // depth: 0 is near, 1 is 40 m away
  uniform vec2 windowSize, pictureSize;
  uniform vec2 hold;                   // which part of the picture stays in view: --x and --y of .scene
  uniform vec2 look;                   // the pointer, from -1 to 1 in both directions
  uniform float time, dusk;            // seconds; 0 is day, 1 is night

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 cell = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(cell), hash(cell + vec2(1, 0)), f.x), mix(hash(cell + vec2(0, 1)), hash(cell + 1.), f.x), f.y);
  }
  float cloud(vec2 p) {
    float sum = 0., strength = .5;
    for (int i = 0; i < 4; i++) {
      sum += strength * noise(p);
      p = p * 2.03 + 7.1;
      strength *= .5;
    }
    return sum;
  }

  void main() {
    // the same cut as object-fit: cover, a little larger, so that moving things never show an edge
    float scale = max(windowSize.x / pictureSize.x, windowSize.y / pictureSize.y);
    vec2 seen = windowSize / (pictureSize * scale);
    vec2 p = (1. - seen) * hold + place * seen;
    p = (p - .5) * .985 + .5;

    // near things move more than far ones, and the leaves of the front tree stir
    float away = texture(depth, p).r;
    vec2 q = p + look * (.62 - away) * vec2(.012, .006);
    float crown = smoothstep(.44, .3, away) * smoothstep(.66, .5, p.y);
    q.x += (noise(p * 11. + vec2(time * .5, 0)) - .5) * .0026 * crown;

    away = texture(depth, q).r;
    vec3 byDay = texture(day, q).rgb, byNight = texture(night, q).rgb;

    // at dusk the switches light up first, then the sky follows; at night each one flickers a little
    float lamp = smoothstep(.5, .85, byNight.r) * smoothstep(.02, .25, byNight.r - byNight.b);
    byNight *= 1. + lamp * .16 * (noise(floor(q * 46.) + time * .7) - .5);
    float turned = smoothstep(0., 1., dusk * 1.7 - (1. - lamp) * .7);
    vec3 c = mix(byDay, byNight, turned);

    // mist lies low between the trees and drifts
    float band = smoothstep(.3, .62, away) * smoothstep(.36, .62, q.y) * (1. - smoothstep(.86, .99, q.y) * .6);
    float mist = cloud(vec2(q.x * 3.1 - time * .045, q.y * 8. + time * .012)) * .65 + cloud(vec2(q.x * 6. + time * .03, q.y * 13.)) * .35;
    vec3 mistByDay = mix(vec3(.97, .88, .87), vec3(1., .9, .8), q.y), mistByNight = vec3(.42, .34, .6);
    c = mix(c, mix(mistByDay, mistByNight, turned), band * clamp((mist - .4) * 1.5, 0., .62));

    colour = vec4(c, 1);
  }`;

const NIGHTFALL = 1.6;    // seconds
const SHARPNESS = 1.5;    // at most this many pixels of the canvas for one of the page

const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const isNight = () => root.classList.contains('night');

/** Compiles the program, or returns null. */
function build(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      return null;
    }
  }
  gl.linkProgram(program);
  gl.useProgram(program);

  // one triangle that covers the whole window
  const corner = gl.getAttribLocation(program, 'corner');
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  return program;
}

async function load(src) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

export async function orchard(section) {
  const canvas = section.querySelector('canvas');
  const still = section.querySelector('.by-day img');
  const gl = calm.matches ? null : canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
  const program = gl && build(gl);
  if (!program) return;

  const uniform = Object.fromEntries(
    ['day', 'night', 'depth', 'windowSize', 'pictureSize', 'hold', 'look', 'time', 'dusk'].map(name => [name, gl.getUniformLocation(program, name)]),
  );

  /* The pictures: the file the browser chose for the still one, its night, and the depth */
  const textures = ['day', 'night', 'depth'].map((name, unit) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
    gl.uniform1i(uniform[name], unit);
    return texture;
  });

  let shown = '';
  async function showPictures() {
    const file = still.currentSrc;
    if (file === shown) return;
    shown = file;
    const depth = file.includes('-phone-') ? 'img/orchard-phone-depth.webp' : 'img/orchard-depth.webp';
    const images = await Promise.all([file, file.replace('orchard-day', 'orchard-night'), depth].map(load));
    if (file !== shown) return; // the window changed its shape in the meantime
    images.forEach((image, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    });
    gl.uniform2f(uniform.pictureSize, images[0].naturalWidth, images[0].naturalHeight);
  }

  function fit() {
    const scale = Math.min(devicePixelRatio, SHARPNESS);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform.windowSize, canvas.width, canvas.height);
    const style = getComputedStyle(canvas);
    gl.uniform2f(uniform.hold, style.getPropertyValue('--x'), style.getPropertyValue('--y'));
    draw();
  }

  /* Every frame, as long as somebody can see it */
  let time = 0;
  let dusk = isNight() ? 1 : 0;
  let inView = true;
  let moving = true; // not read from calm in every frame: Chrome then no longer tells when it changes
  let frame = 0;
  let last = 0;
  const look = [0, 0];    // where the view is
  const pointer = [0, 0]; // where it is going

  function draw() {
    gl.uniform1f(uniform.time, time);
    gl.uniform1f(uniform.dusk, dusk);
    gl.uniform2f(uniform.look, ...look);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function tick(now) {
    const step = Math.min(.05, (now - last) / 1000);
    last = now;
    time += step;
    dusk = Math.min(1, Math.max(0, dusk + (isNight() ? step : -step) / NIGHTFALL));
    for (const axis of [0, 1]) look[axis] += (pointer[axis] - look[axis]) * Math.min(1, step * 3);
    draw();
    frame = seen() ? requestAnimationFrame(tick) : 0;
  }

  const seen = () => inView && moving && !document.hidden;

  function wake() {
    if (frame || !seen()) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  await still.decode();
  await showPictures();
  new ResizeObserver(fit).observe(canvas);
  fit();
  canvas.classList.add('alive');
  wake();

  still.addEventListener('load', async () => { await showPictures(); draw(); });
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; wake(); }).observe(section);
  document.addEventListener('visibilitychange', wake);
  section.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    pointer[0] = event.clientX / innerWidth * 2 - 1;
    pointer[1] = event.clientY / innerHeight * 2 - 1;
  });

  function change() { // the visitor wants little motion, or the graphics are gone: the still picture takes over
    moving = !calm.matches && !gl.isContextLost();
    canvas.classList.toggle('alive', moving);
    wake();
  }
  calm.addEventListener('change', change);
  canvas.addEventListener('webglcontextlost', change);
}
