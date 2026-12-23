/* Signal, live engine (owner, 2026-12-22: the frame version was cut at the edges, blurred and stood still without scrolling).
   Thousands of small light dashes flow all the time; scroll drives the story: formation -> speed -> the Ronna mark.
   One engine, five formations chosen by <html data-shakl>: oqim | sayyora | girdob | tolqin | galaktika.
   All motion is computed in the vertex shader from story progress + time, so scrolling back plays it in reverse. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const Q = new URLSearchParams(location.search), pin = Q.get('p');
const SHAKL = document.documentElement.dataset.shakl || 'oqim';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, SMALL = Math.min(innerWidth, innerHeight) < 600;
const cl = x => x < 0 ? 0 : x > 1 ? 1 : x, sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.28318 * rnd());

/* ---------- formations: vec3 P(float s, vec4 r, float f). s = 0..1 along the flow, r = the dash's own random numbers, f = story ---------- */
const FORM = {
  oqim: { word: false, loop: 0, speed: .026, rush: 1.5, n: 9000, glsl: `
    vec3 P(float s, vec4 r, float f){
      float S = (s - .5) * 52., tube = 1. - .42 * smoothstep(.2, .56, f);
      vec3 c = vec3(S, .9 * sin(.11 * S) + .3, -(2.6 + .03 * S * S));
      vec3 tg = normalize(vec3(1., .099 * cos(.11 * S), -.06 * S));
      vec3 n0 = normalize(vec3(0., 1., 0.) - tg * tg.y), b0 = cross(tg, n0);
      float a = (r.w < .95 ? mix(-.21, 3.35, r.y) : r.y * 6.283) + .035 * S;
      return c + (b0 * cos(a) * -1.35 + n0 * sin(a)) * 2.1 * (.62 + .38 * pow(r.z, .6)) * tube;
    }`,
    cam: [[0, -2.6, -2.5, 5.6, 2.1, 1.0, -6, 24], [.14, -2.8, -2.3, 6.2, 2.0, .9, -5.4, 25], [.3, -2.6, -1.4, 6.6, 1.7, .5, -4.4, 26], [.46, -3.6, .2, 7.6, .9, .1, -2.4, 32], [.62, -1.2, .15, 9.6, .05, -.05, -.6, 44], [.8, -.9, .05, 9.6, 0, 0, 0, 47], [1, 0, 0, 9, 0, 0, 0, 48]] },
  sayyora: { word: false, loop: 1, speed: .02, rush: .5, n: 10000, ball: 2.5, h: .8, glsl: `
    vec3 P(float s, vec4 r, float f){
      float a = s * 6.28318, g = smoothstep(.42, .66, f);
      vec3 p;
      if (r.w < .76) { float y = r.y * 2. - 1.; y = mix(y, floor(y * 17.) / 17., .8); float q = sqrt(max(0., 1. - y * y)); p = vec3(cos(a) * q, y, -sin(a) * q) * (2.62 + .1 * r.z * r.z); }
      else { float R = 3.7 + 2.3 * pow(r.y, 1.3); R += .16 * sign(sin(R * 9.)); p = vec3(cos(a) * R, (r.z - .5) * .05, -sin(a) * R); }
      float t = .42; p.xy = mat2(cos(t), sin(t), -sin(t), cos(t)) * p.xy; t = .3; p.yz = mat2(cos(t), sin(t), -sin(t), cos(t)) * p.yz;
      return p * (1. + .5 * g);
    }`,
    cam: [[0, 0, .5, 14.4, 0, 0, 0, 34], [.2, -1.2, .9, 12.4, 0, .1, 0, 34], [.34, -2.2, 2.3, 7.6, .2, 1.1, 0, 28], [.5, -.4, 2.6, 7.6, .3, 1.1, 0, 28], [.66, 0, .8, 9.4, 0, 0, 0, 42], [.8, 0, 0, 9.6, 0, 0, 0, 47], [1, 0, 0, 9, 0, 0, 0, 48]] },
  girdob: { word: false, loop: 0, speed: .03, rush: 1.7, n: 9500, glsl: `
    vec3 P(float s, vec4 r, float f){
      float z = -64. + s * 78., k = (z + 20.) * .06, a = r.y * 6.28318 + z * .085;
      a += .22 * sin(a * 3. + z * .1);
      float R = (3.1 + 1.5 * r.z * r.z) * (1. + .16 * sin(z * .22 + r.w * .6)) * mix(1., .72, smoothstep(.25, .55, f));
      vec2 c = vec2(2.4 * sin(z * .045 + .5), 1.3 * cos(z * .06)) * smoothstep(6., -40., z) * 2.2;
      return vec3(c + vec2(cos(a), sin(a)) * R, z);
    }`,
    cam: [[0, 0, -.2, 9.6, 1.4, .6, -12, 21], [.2, .3, 0, 9.6, 1.2, .5, -12, 20], [.45, 0, .2, 9.6, .4, .1, -10, 26], [.62, 0, 0, 9.6, 0, 0, 0, 42], [.8, 0, 0, 9.6, 0, 0, 0, 47], [1, 0, 0, 9, 0, 0, 0, 48]] },
  tolqin: { word: false, loop: 0, speed: .02, rush: .9, n: 11000, glsl: `
    vec3 P(float s, vec4 r, float f){
      float x = (s - .5) * 44., d = pow(r.y, 1.25) * 34., z = 5. - floor(d * 5.) / 5. - r.z * .08, A = 1. + 1.15 * smoothstep(.12, .45, f), t = uT * .22;
      float y = sin(x * .24 + z * .2 + t) * .85 + sin(x * .11 - z * .34 - t * .8) * .8 + sin(x * .55 + z * .5 + t * 1.3) * .2;
      y = y * A + 1.5 * A * exp(-sq((z + 11. + 3. * sin(x * .15 + t)) / 3.4));
      return vec3(x, y - 1.3 + r.z * .12, z);
    }`,
    cam: [[0, 0, 1.7, 11, 0, 1.0, -8, 26], [.2, -1, 1.7, 10.6, .6, 1.0, -8, 26], [.4, -2.6, 3.3, 10.4, 1, .6, -7, 28], [.6, -.8, .8, 10, 0, 0, -1, 42], [.8, 0, 0, 9.6, 0, 0, 0, 47], [1, 0, 0, 9, 0, 0, 0, 48]] },
  galaktika: { word: true, loop: 1, lock: 1, speed: .011, rush: .6, n: 12500, ball: 1.55, h: .62, len: .8, lum: .8, glsl: `
    vec3 P(float s, vec4 r, float f){
      float a = s * 6.28318, g = smoothstep(.28, .48, f);
      float R = .25 + 6.9 * pow(r.y, .8), j = r.z - .5, off = r.w < .8 ? j * abs(j) * 2.1 : j * 3.1;
      float th = step(.5, fract(r.w * 31.)) * 3.14159 + 2.35 * log(R + .3) + off + a;
      vec3 gal = vec3(cos(th) * R, (fract(r.w * 57.) - .5) * (.08 + 1.3 * exp(-R * 1.3)), -sin(th) * R);
      float D = 2.1 + 4.4 * pow(r.y, 1.7), b = r.x * 6.28318 + a * floor(1. + 5. * (1. - r.y));
      vec3 hole = vec3(cos(b) * D, (r.z - .5) * .05 * D, -sin(b) * D);
      if (r.w > .72) { float q = 1.66 + .7 * r.z * r.z * r.z; hole = vec3(cos(b) * q, sin(b) * q, sin(b) * .25); }
      vec3 p = mix(gal, hole, g);
      float t = mix(.24, .13, g); p.xy = mat2(cos(t), sin(t), -sin(t), cos(t)) * p.xy;
      return p;
    }`,
    cam: [[0, 0, 7.6, 11.6, 0, 0, 0, 33], [.14, -.6, 6.4, 10.6, 0, .1, 0, 33], [.28, -2.2, 2.4, 8.4, .2, 0, 0, 30], [.42, -.8, 1.15, 11.4, 0, 0, 0, 36], [.58, 0, .95, 11, 0, 0, 0, 38], [.76, 0, .2, 10.6, 0, 0, 0, 44], [1, 0, 0, 10.2, 0, 0, 0, 46]] }
  ,/* Oqim (owner, 2026-12-23): a red quasar. The disc turns fast, faster near the middle, two jets shoot out; every grain leaves a short trail */
  kvazar: { word: false, loop: 1, speed: .02, rush: .5, n: 12500, trail: 1, glsl: `
    float gT, gD;
    vec3 P(float s, vec4 r, float f){
      vec3 p;
      if (r.w > .93) { float h = fract(r.x + gT * (.26 + .3 * r.z)), sd = r.y < .5 ? -1. : 1., y = .25 + h * h * 9., a = r.z * 18.85 + y * 1.5 - gT * 4.2, q = (.03 + .055 * y) * sqrt(fract(r.y * 37.)); p = vec3(cos(a) * q, y * sd, sin(a) * q); gD = -1. - h; }
      else { float D = .72 + 6.4 * pow(r.y, 1.75), b = r.x * 6.28318 + gT * 3.3 / pow(D, 1.12), w = 2. * b + 5.2 * log(D) - gT * .9; b += .42 * sin(w); D *= 1. + .05 * sin(w + 1.3); p = vec3(cos(b) * D, (r.z - .5) * (.05 + .075 * D) + .1 * sin(b * 3. + D) * smoothstep(2., 6., D), -sin(b) * D); gD = D; }
      float t = -.34; p.xy = mat2(cos(t), sin(t), -sin(t), cos(t)) * p.xy; return p;
    }
    vec3 C(vec4 r){
      if (gD < 0.) return mix(vec3(1., .82, .74), vec3(1., .16, .14), smoothstep(1.05, 1.7, -gD)) * (.5 - .36 * (-gD - 1.));
      vec3 c = mix(vec3(1., .66, .42), vec3(1., .25, .07), smoothstep(.75, 1.7, gD)); c = mix(c, vec3(1., .10, .07), smoothstep(1.7, 3.6, gD)); c = mix(c, vec3(.78, .02, .045), smoothstep(3.6, 6.6, gD));
      return mix(c, vec3(1., .9, .84), step(.95, r.z)) * mix(.17, .95, smoothstep(.75, 3.6, gD));
    }`,
    cam: [[0, 0, 3.5, 12.4, 0, 0, 0, 33], [.16, -1.4, 2.9, 11, 0, 0, 0, 33], [.31, -3.8, 1.0, 7.2, .4, .1, 0, 27], [.46, -1.6, .8, 8.8, .1, 0, 0, 30], [.62, 0, .6, 9.6, 0, 0, 0, 42], [.8, 0, 0, 9.6, 0, 0, 0, 47], [1, 0, 0, 9, 0, 0, 0, 48]] }
  ,/* Tuynuk (owner, 2026-12-23): Gargantua in star dust. Every grain of the disc is seen where its light arrives: the far side of the disc is bent
      over the top of the hole, a second fainter image shows below, and a thin ring of light hugs the shadow (thin-lens formula) */
  gargantua: { word: true, loop: 1, speed: .012, rush: .4, n: 15000, ball: 1.4, trail: 1, lens: 1, glsl: `
    float gT, gD, gX, gL;
    const float G = .56;
    vec3 P(float s, vec4 r, float f){
      if (r.w > .93) { gD = -1.; gX = 0.; return vec3(0.); }
      float D = 3. + 9.5 * pow(r.y, 1.55); D += .16 * sin(D * 7.) + .07 * sin(D * 19.); gD = D; float b = r.x * 6.28318 + gT * 1.75 * pow(3. / D, 1.5); b += .05 * sin(3. * b + D);
      vec3 p = vec3(cos(b), 0., -sin(b)) * D * G; gX = cos(b); p.y = (r.z - .5) * .03 * D * G; float t = .1; p.xy = mat2(cos(t), sin(t), -sin(t), cos(t)) * p.xy; return p;
    }
    vec3 lens(vec3 p, vec4 r){
      gL = 1.; float De = length(uEye); vec3 d = -uEye / De;
      if (gD < 0.) { vec3 e1 = normalize(cross(d, vec3(0., 1., 0.))), e2 = cross(e1, d); float a = r.x * 6.28318 + gT * .9, q = G * (2.63 + .2 * pow(r.y, 5.)); return (e1 * cos(a) + e2 * sin(a)) * q; }
      float z = dot(p, d); if (z <= 0.) return p;
      vec3 pe = (p - d * z) * De / (De + z); float b = length(pe); pe /= max(b, 1e-4); float E = 2.7 * G * z * De / (De + z), q = sqrt(b * b + 4. * E); bool two = r.z > .7; q = two ? .5 * (b - q) : .5 * (b + q);
      gL = smoothstep(2.5 * G, 2.64 * G, abs(q)) * (two ? .75 : 1.); return pe * q;
    }
    vec3 C(vec4 r){
      if (gD < 0.) return vec3(1., .8, .56) * .62;
      vec3 c = mix(vec3(1., .84, .62), vec3(1., .52, .18), smoothstep(3., 5.4, gD)); c = mix(c, vec3(.92, .22, .06), smoothstep(5., 10.5, gD)); c = mix(c, vec3(1., .93, .84), step(.95, fract(r.z * 41.)));
      return c * mix(.42, .95, smoothstep(3., 7., gD)) * mix(.72, 1.45, smoothstep(.9, -.9, gX));
    }`,
    cam: [[0, 0, 1.25, 13, 0, 0, 0, 33], [.14, -.8, 1.35, 11.8, 0, 0, 0, 33], [.28, -2.6, 1.9, 8.6, .1, 0, 0, 29], [.42, -1, .8, 10.8, 0, 0, 0, 33], [.58, 0, .5, 11, 0, 0, 0, 38], [.76, 0, .2, 10.6, 0, 0, 0, 44], [1, 0, 0, 10.2, 0, 0, 0, 46]] }
}[SHAKL];

/* ---------- the mark: rows of dashes cut out of the logo ---------- */
const LOGO = { R: '<path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/>' };
/* ---------- renderer ---------- */
const cv = document.getElementById('cv'), stage = document.getElementById('stage'), story = document.getElementById('story');
let R3;
try { R3 = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); } catch (e) { document.documentElement.classList.add('no-gl'); }
const boot = document.getElementById('boot'), bootDone = () => boot && boot.classList.add('done');
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .05, 200); scene.background = new THREE.Color(0x050506);
const U = { uF: { value: 0 }, uPh: { value: 0 }, uT: { value: 0 }, uStretch: { value: 0 }, uIn: { value: 0 }, uPx: { value: .001 }, uEye: { value: new THREE.Vector3() }, uFwd: { value: new THREE.Vector3() }, uZone: { value: new THREE.Vector4(0, 0, 1, 1) }, uZk: { value: 0 } };

/* two looks to compare (switch at the bottom left, ?zarra=chang): fine light dashes, or star dust */
/* powder: every grain is one soft point of light that rides the same formation */
const DUST = `
  attribute vec4 aR; attribute vec3 aT; attribute vec4 aM; attribute vec4 aC; attribute vec3 aW;
  uniform float uF, uPh, uT, uStretch, uIn, uPx; uniform vec3 uEye, uFwd; varying vec2 vU; varying vec3 vC;
  uniform vec4 uZone; uniform float uZk; float sq(float x){ return x * x; }
  ${FORM.glsl.replace('floor(d * 5.) / 5.', 'd')}
  float ez(float t){ t = clamp(t, 0., 1.); return t * t * t * (t * (t * 6. - 15.) + 10.); }
  void main(){
    float f = uF, s = ${FORM.lock ? 'fract(uPh)' : `fract(aR.x + aM.w * uPh${FORM.loop ? ' * (.6 + .8 * aR.z)' : ''})`}, k = ez((f - aM.x) / aM.y);
    ${FORM.trail ? 'gT = uT;' : ''} vec3 p = P(s, aR, f);${FORM.lens ? ' p = lens(p, aR);' : ''}${FORM.trail ? (FORM.lens ? ' vec3 own = C(aR) * gL; gT = uT - .05; vec3 pb = lens(P(s, aR, f), aR) - p;' : ' vec3 own = C(aR); gT = uT - .05; vec3 pb = P(s, aR, f) - p;') : ''} vec3 dr = vec3(sin(uT * .31 + aR.y * 40.), cos(uT * .27 + aR.z * 40.), sin(uT * .23 + aR.w * 40.));
    p += (fract(vec3(aR.y * 91.7, aR.z * 57.3, aR.w * 73.1)) - .5) * float(${FORM.trail ? .05 : .34}) + dr * float(${FORM.trail ? .012 : .05});
    float lit = 1.; ${FORM.loop ? '' : 'lit *= smoothstep(0., .1, s) * smoothstep(1., .92, s);'}
    if (aM.z < .5) lit *= 1. - smoothstep(.57, .77, f); if (aM.z > 1.5) lit *= pow(max(0., 1. - k), 1.5);
    float mk = step(.5, aM.z) * step(aM.z, 1.5); lit = mix(lit, mk > .5 ? 1. : lit, k);
    float sw = sin(3.14159 * k); vec3 q0 = mix(p, aT + dr * .006, k) + vec3(cos(aR.y * 6.283 + k * 5.), sin(aR.y * 6.283 + k * 5.), .6) * sw * .42;
    q0 += (vec3(aR.y, aR.z, aR.w) - .5) * 5. * (1. - uIn) * (1. - uIn);
    float dist = max(.05, dot(q0 - uEye, uFwd)), px = uPx * dist, r = mix(aC.z, .0105 + .006 * aR.y, k * mk), mn = px * 1.25, th = clamp(r / mn, .3, 1.); r = max(r, mn);
    lit *= mix(mix(1., .3, smoothstep(9., 46., dist)), 1., k) * smoothstep(.3, 1.4, dist) * mix(th, max(th, .8), k);
    float tw = .7 + .3 * sin(uT * (.8 + 2. * aR.z) + aR.w * 60.), shine = k * mk * (.12 * exp(-sq(fract(aT.x * .16 - aT.y * .1 - uT * .1) - .5) * 40.) + 1.7 * exp(-sq((f - .83) / .022)));
    float land = 1. + 1.8 * exp(-sq((f - aM.x - aM.y) / .017)) * mk;
    vec3 c = mix(mix(vec3(.86, .9, 1.), vec3(1., .86, .78), aR.y), vec3(1., .03, .06), aC.x);${FORM.trail ? ' c = mix(own * (1. - smoothstep(.5, .66, f)) * mix(1., .55, smoothstep(.2, .32, f)), c, k * mk);' : ''} vec4 cp = projectionMatrix * viewMatrix * vec4(q0, 1.); vec2 zd = (cp.xy / max(cp.w, .01) - uZone.xy) / uZone.zw; float zn = mix(1., .03 + .97 * smoothstep(.98, 1.6, sqrt(sqrt(sq(zd.x * zd.x) + sq(zd.y * zd.y)))), uZk);
    float e = mix(aC.y * 3.1 + .6, aC.x > .5 ? .8 : .5, k * mk); vC = c * (e * land + shine) * lit * uIn * zn * tw; vU = position.xy; ${FORM.trail ? `{ vec4 cb = projectionMatrix * viewMatrix * vec4(q0 + pb * (1. - k), 1.); float as = projectionMatrix[1][1] / projectionMatrix[0][0]; vec2 dv = (cp.xy / cp.w - cb.xy / max(cb.w, .05)) * vec2(as, 1.); float L = length(dv), r1 = r * projectionMatrix[1][1] / cp.w; vec2 u = L > 1e-5 ? dv / L : vec2(1., 0.); L = min(L * (1. + uStretch), .16); vC *= mix(1., .5, clamp(L / (r1 * 14.), 0., 1.)) * 1.15; vec2 o = u * position.x * (r1 + L * .5) + vec2(-u.y, u.x) * position.y * r1; cp.xy += o * vec2(1. / as, 1.) * cp.w; }` : 'cp.xy += position.xy * r * vec2(projectionMatrix[0][0], projectionMatrix[1][1]);'} gl_Position = lit * uIn * zn < .008 ? vec4(2., 2., 2., 1.) : cp;
  }`;
function rows(DOT) {
  const W = FORM.word ? 480 : 104, k = 5, c = document.createElement('canvas'); c.width = W * k; c.height = 120 * k + 2;
  const x = c.getContext('2d', { willReadFrequently: true }); x.scale(k, k); x.fillStyle = x.strokeStyle = '#fff';
  x.fill(new Path2D('M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z')); x.fill(new Path2D('M50 60H76L104 120H76Z'));
  if (FORM.word) { x.lineWidth = 15; for (const d of ['M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120', 'M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120', 'M472.5 36V120']) x.stroke(new Path2D(d)); for (const cx of [168, 438]) { x.beginPath(); x.arc(cx, 78, 34.5, 0, 7); x.stroke(); } }
  const D = x.getImageData(0, 0, c.width, c.height).data, S = FORM.word ? .0142 : .02, row = FORM.word ? 2.1 : 1.02, out = [];
  if (DOT) {   // powder: single grains inside the letter, a little denser at its edge
    const want = SMALL ? 5200 : 11500, on = (a, b) => a >= 0 && b >= 0 && a < c.width && b < c.height && D[((b | 0) * c.width + (a | 0)) * 4 + 3] > 128; let tries = 0;
    while (out.length < want && tries++ < want * 30) { const a = rnd() * c.width, b = rnd() * 120 * k; if (!on(a, b)) continue; const e = 7 * k * .35, edge = !on(a + e, b) || !on(a - e, b) || !on(a, b + e) || !on(a, b - e); if (!edge && rnd() > .62) continue; out.push([(a / k - W / 2) * S, (60 - b / k) * S, gauss() * .035, 0, 0]); }
    for (let i = 0; i < want * .16; i++) out.push([(.4 + rnd() * 11.2 - W / 2) * S, (60 - rnd() * 120) * S, gauss() * .03, 0, 0, 1]);
    return { out, S, W };
  }
  for (const [dz, dens] of [[.05, 1], [0, .8], [-.06, .5]]) for (let y = row / 2; y < 120; y += row) {
    let st = -1; const Y = Math.floor(y * k);
    for (let i = 0; i <= c.width; i++) { const on = i < c.width && D[(Y * c.width + i) * 4 + 3] > 128;
      if (on && st < 0) st = i;
      if (!on && st >= 0) { let a = st / k; const b = i / k; st = -1;
        while (b - a > (FORM.word ? 1.2 : 1.6)) { const w = Math.min(b - a, 1.7 + rnd() * (FORM.word ? 7 : 5)); if (rnd() < dens) out.push([(a + w / 2 - W / 2) * S, (60 - y) * S, dz + gauss() * .004, w * S, row * .7 * S]); a += w + .45 + rnd() * .55; } } }
  }
  for (let c = 0; c < 9; c++) for (const dz of [.04, -.03]) { let y = rnd() * 6; while (y < 118) { const l = Math.min(119.5 - y, 6 + rnd() * 15); out.push([(1 + c * 1.25 - W / 2) * S, (60 - y - l / 2) * S, dz, l * S, 0.8 * S, 1]); y += l + 1 + rnd() * 2; } }
  return { out, S, W };
}
const mark = { S: FORM.word ? .0142 : .02, W: FORM.word ? 480 : 104 };
function make(DOT) {
  seed = 7; const mark = rows(DOT), NR = mark.out.length, NS = Math.round(FORM.n * (DOT ? (SMALL ? (SHAKL === 'oqim' ? 2.4 : 1.7) : SHAKL === 'oqim' ? 7.5 : 4.6) : SMALL ? .8 : 1.6)), N = NR + NS;
  const q = new THREE.InstancedBufferGeometry(); { const sg = DOT ? 1 : SMALL ? 4 : 8, v = [], ix = []; for (let i = 0; i <= sg; i++) { const x = i / sg * 2 - 1; v.push(x, -1, 0, x, 1, 0); if (i < sg) { const k = i * 2; ix.push(k, k + 2, k + 3, k, k + 3, k + 1); } } q.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v), 3)); q.setIndex(ix); } q.instanceCount = N;
const aR = new Float32Array(N * 4), aT = new Float32Array(N * 3), aM = new Float32Array(N * 4), aC = new Float32Array(N * 4), aW = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  const r = i < NR ? mark.out[i] : null; aR.set([rnd(), rnd(), rnd(), rnd()], i * 4);
  let tc = 9, dur = .125, kind = 0;
  if (r) { aT.set([r[0], r[1], r[2]], i * 3); aW.set([r[3], r[4], r[5] || 0], i * 3); tc = .49 + .15 * cl((r[1] + 1.2) / 2.4) + rnd() * (DOT ? .075 : .055); kind = 1; }
  else { const t = mark.out[(rnd() * NR) | 0]; aT.set([t[0], t[1], gauss() * .15], i * 3); aW.set([.1, .02, 0], i * 3); if (rnd() < .42) { tc = .45 + rnd() * .26; dur = .075 + rnd() * .05; kind = 2; } }
  aM.set([tc, dur, kind, .75 + .5 * rnd()], i * 4);
  // size: height and length of the dash in flight, metres
  const big = rnd() < .1, h = DOT ? (rnd() < .035 ? .02 + rnd() * .022 : .0055 + rnd() * .0085) : (big ? .022 + rnd() * .014 : .009 + rnd() * .012) * (SMALL ? 1.7 : 1), red = r && r[5] ? true : rnd() < (r ? .15 : .34), e = red ? .55 + rnd() * .6 : .1 + .95 * Math.pow(rnd(), 1.6);
  aC.set([red ? 1 : 0, r ? (red ? .6 : .26 + rnd() * .22) : e, h, h * (7 + 19 * Math.pow(rnd(), 1.5)) / (SMALL ? 1.25 : 1)], i * 4);
}
q.setAttribute('aR', new THREE.InstancedBufferAttribute(aR, 4)); q.setAttribute('aT', new THREE.InstancedBufferAttribute(aT, 3)); q.setAttribute('aM', new THREE.InstancedBufferAttribute(aM, 4)); q.setAttribute('aC', new THREE.InstancedBufferAttribute(aC, 4)); q.setAttribute('aW', new THREE.InstancedBufferAttribute(aW, 3));
const mat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, alphaToCoverage: !DOT, transparent: DOT, depthWrite: !DOT, blending: DOT ? THREE.AdditiveBlending : THREE.NormalBlending, vertexShader: DOT ? DUST : `
  attribute vec4 aR; attribute vec3 aT; attribute vec4 aM; attribute vec4 aC; attribute vec3 aW;
  uniform float uF, uPh, uT, uStretch, uIn, uPx; uniform vec3 uEye, uFwd; varying vec2 vU; varying vec3 vC; varying float vA; varying float vL;
  uniform vec4 uZone; uniform float uZk; float sq(float x){ return x * x; }
  ${FORM.glsl}
  float ez(float t){ t = clamp(t, 0., 1.); return t * t * t * (t * (t * 6. - 15.) + 10.); }
  void main(){
    float f = uF, s = ${FORM.lock ? 'fract(uPh)' : `fract(aR.x + aM.w * uPh${FORM.loop ? ' * (.6 + .8 * aR.z)' : ''})`}, k = ez((f - aM.x) / aM.y);
    vec3 p0 = P(s, aR, f), t0 = P(s + .0015, aR, f) - p0; float sp = max(length(t0) / .0015, .001);
    float str = 1. + uStretch * (.6 + aM.w), w = aC.w * str * float(${FORM.len || 1}), h = aC.z * float(${FORM.h||1});
    float s1 = s + clamp(position.x * w * .5 / sp, -.07, .07);
    vec3 p = P(s1, aR, f), t = P(s1 + .0015, aR, f) - p; t = normalize(t + vec3(1e-6, 0., 0.));
    vec3 toC = normalize(uEye - p), up = cross(toC, t); up = normalize(up + vec3(0., 1e-5, 0.));
    float sg = sign(dot(t0, vec3(1., 0., .01)) + 1e-6);
    float lit = 1.;
    ${FORM.loop ? '' : 'lit *= smoothstep(0., .1, s) * smoothstep(1., .92, s);'}
    lit *= mix(1., k > .5 ? 1. : 1., k);
    if (aM.z < .5) lit *= 1. - smoothstep(.57, .75, f);
    if (aM.z > 1.5) lit *= pow(max(0., 1. - k), 1.5);
    lit = mix(lit, aM.z > .5 && aM.z < 1.5 ? 1. : lit, k);
    vec3 q0 = mix(p, aT + mix(vec3(position.x * sg * aW.x * .5, 0., 0.), vec3(0., position.x * aW.x * .5, 0.), aW.z), k) + vec3(0., .2, 1.) * sin(3.14159 * k) * .35;
    q0 += (vec3(aR.y, aR.z, aR.w) - .5) * 5. * (1. - uIn) * (1. - uIn);
    vec3 ex = normalize(mix(t * sg, mix(vec3(1., 0., 0.), vec3(0., 1., 0.), aW.z), k) + vec3(1e-6, 0., 0.)), ey = mix(up * sign(t0.x + 1e-6), mix(vec3(0., 1., 0.), vec3(-1., 0., 0.), aW.z), k) + vec3(0., 1e-5, 0.); ey = normalize(ey - ex * dot(ey, ex));
    w = mix(w, aW.x, k); h = mix(h, aW.y, k);
    float dist = max(.05, dot(q0 - uEye, uFwd)), px = uPx * dist;                // one pixel in metres here
    float thin = clamp(h / (px * 1.15), .22, 1.); h = max(h, px * 1.15); w = max(w, h);
    lit *= mix(mix(1., .16, smoothstep(9., 46., dist)), 1., k) * smoothstep(.3, 1.6, dist) * mix(thin, 1., k * .4);
    float shine = k * (.07 * exp(-sq(fract(aT.x * .16 - aT.y * .1 - uT * .1) - .5) * 40.) + 1.5 * exp(-sq((f - .83) / .022)));      // a slow light runs over the finished mark
    float land = 1. + 1.6 * exp(-sq((f - aM.x - aM.y) / .017)) * step(.5, aM.z) * step(aM.z, 1.5);
    vec3 c = mix(vec3(.92, .93, .97), vec3(.78, .0, .012), aC.x); vec4 cp = projectionMatrix * viewMatrix * vec4(mix(p0, aT, k), 1.); vec2 zd = (cp.xy / max(cp.w, .01) - uZone.xy) / uZone.zw; float zn = mix(1., .03 + .97 * smoothstep(.98, 1.6, sqrt(sqrt(sq(zd.x * zd.x) + sq(zd.y * zd.y)))), uZk);
    vC = c * (aC.y * land + shine) * lit * uIn * zn * float(${FORM.lum || .8}); lit *= zn;
    vA = lit * uIn; vL = max(1., w / h); vU = position.xy;
    q0 += ey * position.y * h * .5;
    gl_Position = projectionMatrix * viewMatrix * vec4(q0, 1.);
    if (lit * uIn < .012) gl_Position = vec4(2., 2., 2., 1.);
  }`, fragmentShader: DOT ? 'varying vec2 vU; varying vec3 vC; void main(){ float d = dot(vU, vU); if (d > 1.) discard; gl_FragColor = vec4(vC * (exp(-d * 4.5) * .8 + exp(-d * 22.) * .9), 1.); }' : `
  varying vec2 vU; varying vec3 vC; varying float vA; varying float vL;
  void main(){ vec2 p = vec2(max(0., abs(vU.x) * vL - (vL - 1.)), vU.y); float d = length(p), aa = fwidth(d) + .001, a = 1. - smoothstep(1. - aa, 1., d); if (a < .05) discard; gl_FragColor = vec4(vC, a); }` });
const mesh = new THREE.Mesh(q, mat); mesh.frustumCulled = false; mesh.renderOrder = 1; return { mesh, q, mat, NR, NS };
}
// owner's choice (2026-12-23): star dust everywhere; ?tanlov brings the comparison switch back
let DOT = (Q.get('zarra') || 'chang') === 'chang', cur = make(DOT), q = cur.q; scene.add(cur.mesh);
function setDot(v) { if (v === DOT) return; DOT = v; scene.remove(cur.mesh); cur.q.dispose(); cur.mat.dispose(); cur = make(DOT); q = cur.q; scene.add(cur.mesh); slow = 0; n = 41; }
if (Q.has('tanlov')) { const b = document.createElement('div'); b.className = 'zar'; b.setAttribute('role', 'group'); b.setAttribute('aria-label', "Zarralar ko'rinishi"); b.innerHTML = '<button type="button">Mayda chiziq</button><button type="button">Kosmik chang</button>'; const bs = [...b.children], on = () => bs.forEach((x, i) => x.setAttribute('aria-pressed', (i === 1) === DOT)); bs.forEach((x, i) => x.onclick = () => { setDot(i === 1); on(); }); on(); stage.appendChild(b); }

/* dust, soft light in the air, the red bar of the mark, the dark ball inside planet / black hole */
const dustG = new THREE.BufferGeometry(), dp = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) dp.set([(rnd() - .5) * 44, (rnd() - .5) * 22, 7 - rnd() * 42], i * 3); dustG.setAttribute('position', new THREE.BufferAttribute(dp, 3));
const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ color: 0x8b8b96, size: .035, transparent: true, opacity: .55, depthWrite: false })); scene.add(dust);
const glow = (color, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: false, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(color) }, o: { value: op } }, vertexShader: 'varying vec2 v; void main(){ v = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float o; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } void main(){ float a = max(0., 1. - length(v)); a = a * a * (3. - 2. * a); gl_FragColor = vec4(c * a * o + (h(gl_FragCoord.xy) - .5) / 420. * step(.001, a), 1.); }' })); m.renderOrder = -5; m.frustumCulled = false; scene.add(m); return m; };
const air = glow(0x7a0a14, .2), air2 = glow(0x2a2c38, .4); air.scale.set(30, 17, 1); air.position.set(-5, 1, -9); air2.scale.set(34, 18, 1); air2.position.set(7, 3, -12);
const barW = 12 * mark.S, barH = 120 * mark.S, barX = (6 - mark.W / 2) * mark.S, bar = new THREE.Group(); bar.position.set(barX, -barH / 2, 0); scene.add(bar);
const barM = new THREE.Mesh(new THREE.PlaneGeometry(barW, barH), new THREE.ShaderMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthTest: false, uniforms: { o: { value: 0 }, t: U.uT }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 v; uniform float o, t; float sq2(float x){ return x * x; } void main(){ float x = abs(v.x - .5) * 2., c = exp(-x * x * 9.); float rim = exp(-sq2((x - .84) * 14.)), k0 = exp(-x * x * 26.); vec3 k = vec3(.42, 0., .006) + vec3(.55, .0, .01) * c + vec3(.95, .2, .2) * k0 * .7 + vec3(.6, .32, .32) * rim * (.35 + .35 * step(.5, v.x)); k *= .92 + .08 * sin(v.y * 5. - t * 1.6); gl_FragColor = vec4(k * o, 1.); }' })); barM.position.y = barH / 2; bar.add(barM);
const barG = glow(0xd0000f, 0); barG.scale.set(barH * 3.4, barH * 2.7, 1); barG.position.set(barX, 0, -.6);
const barH2 = glow(0xff1420, 0); barH2.scale.set(barH * .62, barH * 1.5, 1); barH2.position.set(barX, 0, -.4);
let ball = null; if (FORM.ball) { ball = new THREE.Mesh(new THREE.SphereGeometry(FORM.ball, 64, 48), new THREE.MeshBasicMaterial({ color: 0x030304 })); scene.add(ball); }
const core = SHAKL === 'kvazar' ? [glow(0xff2a12, 0), glow(0xffb48a, 0)] : null; if (core) core.forEach(c => c.renderOrder = 3);
const mood = glow(SHAKL === 'gargantua' ? 0xa8480e : FORM.word ? 0xb8101c : 0x9a0c18, 0);   // the light of the formation itself

/* ---------- sizes, quality ---------- */
const comp = R3 && new EffectComposer(R3, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); let bloom;
if (R3) { R3.setClearColor(0x050506, 1); R3.toneMapping = THREE.NoToneMapping; comp.addPass(new RenderPass(scene, cam)); bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .3, .6, .55); comp.addPass(bloom); comp.addPass(new OutputPass()); }
let W = 1, H = 1, q01 = 1, asp = 1;
function size() { const r = stage.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); asp = W / H; const pr = Math.min(devicePixelRatio || 1, SMALL ? 1.6 : 1.5) * q01; R3.setPixelRatio(pr); R3.setSize(W, H, false); comp.setPixelRatio(pr); comp.setSize(W, H); measure(); zones(); } if (document.fonts) document.fonts.ready.then(zones);

/* ---------- camera ---------- */
const K = FORM.cam;
function camAt(f) { let i = 0; while (i < K.length - 2 && f > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], t = cl((f - a[0]) / h), p = K[i - 1] || a, n = K[i + 2] || b, o = [];
  for (let j = 1; j < 8; j++) { const m1 = i ? (b[j] - p[j]) / (b[0] - p[0]) * h : 0, m2 = i + 2 < K.length ? (n[j] - a[j]) / (n[0] - a[0]) * h : 0, t2 = t * t, t3 = t2 * t; o.push((2 * t3 - 3 * t2 + 1) * a[j] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * b[j] + (t3 - t2) * m2); } return o; }
/* the picture moves aside for the words by shifting the lens, so nothing is ever cut at an edge */
const PAN = { oqim: [[0, 0, .1], [.24, 0, .1], [.33, 0, .12], [.52, 0, .1], [.63, -.17, 0], [.78, -.17, 0], [.86, .17, 0], [1, .17, 0]], sayyora: [[0, .2, .06], [.2, .2, .06], [.34, -.1, .02], [.52, -.1, .02], [.63, -.17, 0], [.78, -.17, 0], [.86, .17, 0], [1, .17, 0]], girdob: [[0, .12, .06], [.24, .12, .06], [.34, -.1, .06], [.54, -.1, .04], [.63, -.17, 0], [.78, -.17, 0], [.86, .17, 0], [1, .17, 0]], kvazar: [[0, .19, .01], [.18, .19, .01], [.32, -.13, .05], [.5, -.13, .05], [.63, -.17, 0], [.78, -.17, 0], [.86, .17, 0], [1, .17, 0]], tolqin: [[0, 0, .06], [.24, 0, .06], [.34, 0, .1], [.54, 0, .06], [.63, -.17, 0], [.78, -.17, 0], [.86, .17, 0], [1, .17, 0]], gargantua: [[0, .17, 0], [.18, .17, 0], [.3, .15, -.02], [.42, .17, 0], [.57, .17, 0], [.74, 0, .2], [1, 0, .2]], galaktika: [[0, .15, -.02], [.18, .15, -.02], [.3, .14, -.03], [.42, .17, 0], [.57, .17, 0], [.74, 0, .2], [1, 0, .2]] }[SHAKL];
const PANM = [[0, 0, .14], [.5, 0, .14], [.66, 0, .15], [1, 0, .15]];
function panAt(f) { const A = asp > 1 ? PAN : PANM; for (let i = 1; i < A.length; i++) if (f <= A[i][0]) { const t = sm(A[i - 1][0], A[i][0], f); return [A[i - 1][1] + (A[i][1] - A[i - 1][1]) * t, A[i - 1][2] + (A[i][2] - A[i - 1][2]) * t]; } return A[A.length - 1].slice(1); }

/* ---------- words: one stage of text per stage of the picture ---------- */
const eOut = x => 1 - Math.pow(1 - x, 3), eIn = x => x * x * x;
const STG = [...document.querySelectorAll('.stg')].map(el => ({ el, w: el.dataset.w.split(',').map(Number), fx: el.dataset.fx, lns: [...el.querySelectorAll('.ln')], vis: null, key: '' }));
function line(fx, i, n, e, x) { const st = .32, span = 1 + st * (n - 1), ei = cl(e * span - st * i), xi = cl(x * span - st * i); if (RM) return ['', ei * (1 - xi)]; const k = 1 - eOut(ei), o = eIn(xi), mid = i - (n - 1) / 2; let tx = 0, ty = 0, sx = 1;
  if (fx === 'flow') { tx = -90 * k + 220 * o; } else if (fx === 'speed') { tx = 300 * k - 420 * o; sx = 1 + .6 * k + .7 * o; } else if (fx === 'gather') { ty = mid * 90 * k - mid * 20 * o; tx = -120 * k - 90 * o; } else ty = 26 * k;
  return [`translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${sx.toFixed(3)},1)`, ei * (1 - o)]; }
function zones() { const B = stage.getBoundingClientRect(); for (const S of STG) { const keep = S.lns.map(l => l.style.transform); S.lns.forEach(l => l.style.transform = 'none'); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const rg = document.createRange();
  S.el.querySelectorAll('h1,h2,.sub').forEach(e => { rg.selectNodeContents(e); for (const r of rg.getClientRects()) { if (r.width < 2) continue; x0 = Math.min(x0, r.left); x1 = Math.max(x1, r.right); y0 = Math.min(y0, r.top); y1 = Math.max(y1, r.bottom); } }); S.lns.forEach((l, i) => l.style.transform = keep[i]);
  S.z = [((x0 + x1) / 2 - B.left) / B.width * 2 - 1, 1 - ((y0 + y1) / 2 - B.top) / B.height * 2, (x1 - x0) / B.width + .02, (y1 - y0) / B.height + .03]; } }
let t0 = 0;
function words(f, now) { let zk = 0; if (!t0) t0 = now; const intro = RM ? 1 : cl((now - t0) / 1500);
  for (const S of STG) { const [a, b, c, d] = S.w, e = a < 0 ? intro : cl((f - a) / (b - a)), x = cl((f - c) / (d - c)), key = e.toFixed(3) + x.toFixed(3); { const o = Math.min(1, e * 1.6) * (1 - x); if (o > zk && S.z) { zk = o; U.uZone.value.set(...S.z); } } if (key === S.key) continue; S.key = key; let any = false;
    S.lns.forEach((ln, i) => { const [t, o] = line(S.fx, i, S.lns.length, e, x); ln.style.opacity = o.toFixed(3); ln.style.transform = t; if (o > .01) any = true; }); if (any !== S.vis) { S.vis = any; S.el.style.visibility = any ? 'visible' : 'hidden'; } S.el.classList.toggle('live', any && e > .9 && x < .1); } U.uZk.value = zk * (f > .8 ? .0 : 1); }

/* ---------- loop ---------- */
let top = 0, len = 1, pos = 0, last = 0, ph = 0, vis = true, mx = 0, my = 0, ex = 0, ey = 0, slow = 0, n = 0, start = 0, acc = 0;
function measure() { top = story.getBoundingClientRect().top + scrollY; len = Math.max(1, story.offsetHeight - innerHeight); }
new IntersectionObserver(([e]) => { vis = e.isIntersecting; last = 0; }).observe(story);
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
const v3 = new THREE.Vector3(), eye = new THREE.Vector3();
function frame(now) {
  requestAnimationFrame(frame); if (!vis || document.hidden) return;
  const raw = last ? (now - last) / 1000 : 1 / 60, dt = Math.min(.05, raw); last = now; if (!start) start = now;
  const target = pin !== null ? +pin : cl((scrollY - top) / len), was = pos;
  pos = RM || pin !== null ? target : pos + (target - pos) * (1 - Math.exp(-dt * 7.5)); if (Math.abs(target - pos) < 1e-5) pos = target;
  const f = pos, rush = sm(.17, .5, f) * (1 - sm(.62, .84, f)), v = Math.abs(pos - was) / Math.max(dt, .001);
  if (!RM) { ph += dt * FORM.speed * (1 + FORM.rush * rush); U.uT.value += dt; }
  acc += (Math.min(1.8, v * 5) - acc) * (1 - Math.exp(-dt * 6));
  U.uF.value = f; U.uPh.value = ph + f * FORM.rush * .3; U.uStretch.value = rush * 1.5 + acc * 1.2; U.uIn.value = RM ? 1 : eOut(cl((now - start) / 1700));
  const c = camAt(f); ex += (mx - ex) * dt * 3; ey += (my - ey) * dt * 3; const amp = asp > 1 && !RM ? .55 : 0;
  eye.set(c[0] + ex * amp + (RM ? 0 : Math.sin(now * .00023) * .1), c[1] - ey * amp * .6 + (RM ? 0 : Math.cos(now * .00019) * .06), c[2]); cam.position.copy(eye); cam.lookAt(v3.set(c[3], c[4], c[5]));
  let tan = 18 / c[6] / (16 / 9); if (asp < 16 / 9) { const need = (FORM.word ? 7.9 : 3.1) / 2 / Math.max(3, eye.length()) / asp, k = sm(.45, .68, f); tan = Math.max(tan * (1 + (Math.min(1.7, 1.78 / asp) - 1) * .35), need * k); }
  cam.fov = 2 * Math.atan(tan) * 180 / Math.PI; cam.aspect = asp; cam.updateProjectionMatrix(); const [px, py] = panAt(f); cam.projectionMatrix.elements[8] -= 2 * px; cam.projectionMatrix.elements[9] -= 2 * py; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  U.uEye.value.copy(eye); cam.getWorldDirection(U.uFwd.value); U.uPx.value = 2 * tan / (H * R3.getPixelRatio());
  const g = sm(.6, .75, f), lit = sm(.62, .78, f), pulse = 1 + (RM ? 0 : .08 * Math.sin(now * .0011)); const yarq = Math.exp(-Math.pow((f - .83) / .026, 2)), flare = sm(.88, 1, f) * .5 + 1.6 * yarq; bar.scale.y = Math.max(.001, g); bar.visible = g > .002; barM.material.uniforms.o.value = (.35 + .65 * lit) * (DOT ? .3 : 1); barG.material.uniforms.o.value = (.2 + .16 * flare) * lit * pulse; barH2.material.uniforms.o.value = (.3 + .5 * flare) * lit * pulse;
  air.material.uniforms.o.value = .09 * (1 - .6 * lit); air2.material.uniforms.o.value = .22 * (1 - .7 * lit);
  if (ball) { const on = SHAKL === 'sayyora' || SHAKL === 'gargantua' ? 1 : sm(.3, .46, f), k = on * (1 - sm(.52, .64, f)); ball.visible = k > .01; ball.scale.setScalar(Math.max(.01, k) * (SHAKL === 'sayyora' ? 1 + .5 * sm(.42, .66, f) : 1)); }
  { const s = SHAKL, k = 1 - sm(.5, .68, f); mood.quaternion.copy(cam.quaternion); mood.position.set(0, 0, 0); let o = 0, z = 9; if (s === 'sayyora') { o = .16; z = 12; } else if (s === 'galaktika') { o = .22; z = 8 + 4 * sm(.3, .5, f); } else if (s === 'girdob') { mood.position.set(3.6, .6, -50); o = .5; z = 34; } else if (s === 'gargantua') { o = .13; z = 14; } else if (s === 'kvazar') { o = .3; z = 14; const pl = 1 + (RM ? 0 : .07 * Math.sin(now * .004) + .04 * Math.sin(now * .0117)); core.forEach((c, i) => { c.quaternion.copy(cam.quaternion); c.position.set(0, 0, 0); c.scale.setScalar((i ? 1.5 : 4.6) * pl); c.material.uniforms.o.value = (i ? .95 : .3) * (1 - sm(.46, .6, f)); }); } else if (s === 'tolqin') { mood.position.set(4, 3, -34); o = .2; z = 64; } mood.scale.set(z, z * (s === 'tolqin' ? .45 : 1), 1); mood.material.uniforms.o.value = o * k * (DOT ? .45 : 1); }
  dust.rotation.y = Math.sin(U.uT.value * .02) * .1; bloom.strength = (SHAKL === 'gargantua' ? .1 : .26) + .08 * lit + .5 * Math.exp(-Math.pow((f - .83) / .026, 2));
  comp.render(dt); words(f, now); if (window.RonnaYulduz) { v3.set(0, 0, 0).project(cam); RonnaYulduz.frame(f, now, dt, (v3.x * .5 + .5) * W, (.5 - v3.y * .5) * H, Math.min(1, v * 5)); } if (n++ === 1) bootDone();
  // keep it smooth on weaker machines: fewer pixels first, then fewer dashes
  if (n > 40 && pin === null) { slow += ((raw > .024 ? 1 : 0) - slow) * .03; if (slow > .6 && n % 60 === 0) { if (q01 > .6) { q01 -= .15; size(); } else if (q.instanceCount > cur.NR + cur.NS * .4) q.instanceCount = Math.round(q.instanceCount * .85); slow = 0; } }
}
if (R3) { size(); addEventListener('resize', size); document.addEventListener('ronna:body-ready', measure); requestAnimationFrame(frame); setTimeout(bootDone, 6000);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vis = false; }); cv.addEventListener('webglcontextrestored', () => { vis = true; last = 0; size(); }); }
else { bootDone(); const f = now => { words(cl((scrollY - top) / len), now); requestAnimationFrame(f); }; measure(); addEventListener('resize', measure); requestAnimationFrame(f); }
window.__signal = () => ({ shakl: SHAKL, dashes: q.instanceCount, mark: cur.NR, chang: DOT, pos: +pos.toFixed(3), quality: q01, gl: !!R3 });
