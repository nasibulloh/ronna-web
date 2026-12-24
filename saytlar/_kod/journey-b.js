/* Galaktika variant B — the galaxy journey with the black hole as its climax: light rays on the approach, a disc of fiery
   filaments, the camera falls into the shadow and comes out where the particles gather into "Ronna".
   Based on live/journey.js (round 3).
   A: a large galaxy, already turning -> B: it tilts, accelerates, the arms stretch, we dive ->
   C: flight through the disc -> D: out into a universe of different galaxies ->
   E: a black hole (inflowing disc, gravitational lensing, photon ring) -> F: burst into the glowing "Ronna".
   Every stage has its own headline; on desktop the headline gathers from particles and the crisp HTML text holds on top.
   Brand colours only: black, white stars, #E10014 and deeper reds. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const params = new URLSearchParams(location.search);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('still');
const mobile = innerWidth < 768;
const ptext = !mobile && !reduce && !params.has('notext');          // particle headlines: desktop only (unreadable at 390 px)
const TIERS = mobile ? [{ k: .5, dpr: 1.5 }, { k: .36, dpr: 1.25 }, { k: .25, dpr: 1 }]
                     : [{ k: 1, dpr: 1.5 }, { k: .68, dpr: 1.25 }, { k: .45, dpr: 1 }];
const KMAX = TIERS[0].k;
let tier = { high: 0, mid: 1, low: 2 }[params.get('q')] ?? 0;
let posterMode = params.has('poster');
const GAIN = +(params.get('gain') || 1);

/* ---------- renderer ---------- */
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
let DPR = Math.min(devicePixelRatio || 1, TIERS[tier].dpr);
renderer.setPixelRatio(DPR); renderer.setSize(innerWidth, innerHeight); renderer.setClearColor(0x000000, 1);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.05, 4000);
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.75, 0.32, 0.16);
composer.addPass(bloom);
// inside the shadow, drop the bloom haze and all light: the shadow is page black (the approved look)
const shadowPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uC: { value: new THREE.Vector2(.5, .5) }, uR: { value: 0 }, uAsp: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uC; uniform float uR, uAsp; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); if (uR <= 0.0) { gl_FragColor = c; return; }
      vec2 d = vUv - uC; d.x *= uAsp; float m = 1.0 - smoothstep(uR * 0.8, uR, length(d));
      gl_FragColor = vec4(c.rgb * (1.0 - m), 1.0); }` });
composer.addPass(shadowPass);
// light theme: the same light read as ink on warm paper, like a printed star chart. White light -> ink, red light -> red ink,
// the black hole's shadow -> a dark disc on which the near disc band shows as pale light. Linear values (OutputPass converts).
if (params.get('theme')) document.documentElement.dataset.theme = params.get('theme');
const isLight = () => false;   // owner's choice: the scene stays on black in both themes (ink version kept below, unused)
const KW = +(params.get('kw') || (mobile ? 4.6 : 3.2)), KR = +(params.get('kr') || 2.6), FLOOR = +(params.get('fl') || 0.09);
const inkPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uC: { value: new THREE.Vector2(.5, .5) }, uR: { value: 0 }, uAsp: { value: 1 },
    uKw: { value: 3.2 }, uKr: { value: 2.6 }, uFloor: { value: 0 }, uFill: { value: 0 }, uIris: { value: 0 },
    uPaper: { value: new THREE.Vector3(0.888, 0.879, 0.855) }, uInk: { value: new THREE.Vector3(0.008, 0.007, 0.008) }, uRed: { value: new THREE.Vector3(0.753, 0.0, 0.007) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uC; uniform float uR, uAsp, uKw, uKr, uFloor, uFill, uIris; uniform vec3 uPaper, uInk, uRed; varying vec2 vUv;
    void main(){ vec3 c = max(texture2D(tDiffuse, vUv).rgb, 0.0);
      float w = min(c.r, min(c.g, c.b)), r = max(c.r - w, 0.0); w = max(w - uFloor, 0.0) / (1.0 - uFloor); r = max(r - uFloor * 0.5, 0.0);
      float iw = 1.0 - exp(-w * uKw), ir = 1.0 - exp(-r * uKr);
      vec3 col = mix(mix(uPaper, uRed, ir), uInk, iw);
      if (uR > 0.0) { vec2 d = vUv - uC; d.x *= uAsp; float m = 1.0 - smoothstep(uR * 0.95, uR * 0.975, length(d));
        vec3 inside = mix(uInk, mix(uPaper, uRed, ir / max(ir + iw, 1e-3)), smoothstep(0.35, 0.85, iw + ir));
        col = mix(col, inside, m); }
      col = mix(col, uInk, uFill);
      if (uIris > 0.0) { vec2 d = vUv - 0.5; d.x *= uAsp; float l = length(d);   // coming out of the black: paper opens from the middle, with a thin red rim
        col = mix(uInk, col, smoothstep(uIris, uIris * 0.93, l)); col = mix(col, uRed, smoothstep(uIris * 0.9, uIris * 0.97, l) * smoothstep(uIris * 1.04, uIris * 0.98, l) * 0.8); }
      gl_FragColor = vec4(col, 1.0); }` });
composer.addPass(inkPass);
composer.addPass(new OutputPass());

/* ---------- helpers ---------- */
const R = Math.random;
const gauss = () => { let u = 0, v = 0; while (!u) u = R(); while (!v) v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const C = { white: [1, .97, .94], warm: [1, .9, .86], red: [.753, 0, .007], hot: [1, .02, .02], pink: [1, .25, .25], deep: [.16, 0, .002], dark: [.05, 0, .001] };   // linear values: #E10014 = (.753, 0, .007)

/* ---------- shared GLSL ---------- */
const U = { uTime: { value: 0 }, uH: { value: 1 }, uDPR: { value: DPR }, uLens: { value: new THREE.Vector4() }, uGain: { value: GAIN }, uDim: { value: 1 } };
const LENS_RAMP = (+(params.get('ramp') || 1.2)).toFixed(2);
const COMMON = /* glsl */`
uniform float uTime, uH, uDPR, uGain, uDim, uNorm;
uniform vec4 uLens;              // xyz: black hole centre in view space, w: Einstein term K/dl (0 = off)
varying vec3 vColor; varying float vAlpha;
float gMu;
vec3 lensV(vec3 v, float img){   // thin-lens point mass: img = +1 primary image, -1 secondary image
  gMu = 1.0;
  if (uLens.w <= 0.0) { if (img < 0.0) gMu = 0.0; return v; }
  float dl = -uLens.z, ds = -v.z;
  if (ds <= dl) { if (img < 0.0) gMu = 0.0; return v; }
  vec2 c = uLens.xy / dl, b = v.xy / ds - c;
  float bb = max(length(b), 1e-5);
  float te2 = uLens.w * smoothstep(0.0, ${LENS_RAMP}, ds - dl) * mix(0.75, 1.0, (ds - dl) / ds);   // near-field: bend strongly right behind the hole, so the shadow is empty
  float r = sqrt(bb * bb + 4.0 * te2);
  float th = 0.5 * (bb + img * r), dth = 0.5 * (1.0 + img * bb / r);
  gMu = min(abs(th / bb * dth), 3.5);
  if (img < 0.0) gMu *= smoothstep(0.72, 0.95, abs(th) / sqrt(te2));   // secondary images only as the thin inner ring: the shadow stays black
  return vec3((c + b / bb * th) * ds, v.z);
}
void emit(vec3 world, float size, float a, float img, float maxPx){
  vec4 mv = viewMatrix * vec4(world, 1.0);
  vec3 v = lensV(mv.xyz, img);
  float d = -v.z;
  float px = size * uH / max(d, 1e-3);
  float m = 1.4 * uDPR;
  if (px < m) { a *= px * px / (m * m); px = m; }      // sub-pixel stars dim instead of growing
  float M = maxPx * uDPR; if (px > M) { a *= mix(1.0, M / px, 0.5); px = M; }
  a *= gMu * smoothstep(0.25, 1.2, d);
  vAlpha = a * uNorm * uGain * uDim;
  gl_PointSize = px;
  gl_Position = projectionMatrix * vec4(v, 1.0);
  if (vAlpha < 0.0004) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }
}`;
const FRAG = /* glsl */`
varying vec3 vColor; varying float vAlpha;
void main(){ vec2 c = gl_PointCoord - 0.5; float d2 = dot(c, c); if (d2 > 0.25) discard; gl_FragColor = vec4(vColor * exp(-d2 * 18.0) * vAlpha, 1.0); }`;
function pointsMat(vs, own = {}) {
  return new THREE.ShaderMaterial({ uniforms: { ...U, uNorm: { value: 1 }, ...own }, vertexShader: COMMON + vs, fragmentShader: FRAG,
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
}
const systems = [];   // {obj, n, norm:true} for tiering
function addPoints(geo, mat, n, norm = true) {
  const o = new THREE.Points(geo, mat); o.frustumCulled = false; scene.add(o); systems.push({ obj: o, n, norm }); return o;
}
function buf(geo, name, arr, size) { geo.setAttribute(name, new THREE.BufferAttribute(arr, size)); }

/* ---------- galaxies ---------- */
const GAL_VS = /* glsl */`
uniform mat4 uM; uniform float uSpin, uTwist, uRad, uFadeG, uBoost;
attribute vec3 aCol; attribute vec4 aS;      // seed, size, rigid, alpha ; position = (r, theta, h)
void main(){
  float r = position.x;
  float th = position.y + uSpin + uTwist * (1.0 - r / uRad) * (1.0 - aS.z);
  vec3 w = (uM * vec4(r * cos(th), position.z, r * sin(th), 1.0)).xyz;
  float tw = 0.82 + 0.18 * sin(uTime * (1.3 + aS.x * 2.0) + aS.x * 60.0);
  vColor = aCol;
  emit(w, aS.y, aS.w * tw * uFadeG * uBoost, 1.0, 14.0);
}`;
function genGalaxy(d) {
  const n = Math.round(d.n * KMAX), Rr = d.R;
  const P = new Float32Array(n * 3), Cc = new Float32Array(n * 3), S = new Float32Array(n * 4);
  const base = d.size ?? 0.035 * Rr / 10;
  const knots = Array.from({ length: d.arms * 110 }, (_, i) => { const arm = i % d.arms; const r = Rr * (d.r0 + (1 - d.r0) * Math.pow(R(), 0.8)); return [r, arm * 2 * Math.PI / d.arms + Math.log(r / (d.r0 * Rr)) / Math.tan(d.pitch) + gauss() * 0.05]; });
  const armTh = (r, arm) => arm * 2 * Math.PI / d.arms + Math.log(Math.max(r, d.r0 * Rr * 0.5) / (d.r0 * Rr)) / Math.tan(d.pitch) + (d.flocc ? 0.35 * Math.sin(r * 2.2 / Rr * 6 + arm * 1.7) : 0);
  const put = (i, r, th, h, col, size, rigid, a) => { P.set([r, th, h], i * 3); Cc.set(col, i * 3); S.set([R(), size, rigid, a], i * 4); };
  const pal = d.pal || {};
  for (let i = 0; i < n; i++) {
    const k = R();
    if (i < n * 0.0015) { const x = gauss() * Rr * 0.05, z = gauss() * Rr * 0.05; put(i, Math.hypot(x, z), Math.atan2(z, x), gauss() * Rr * 0.03, C.warm, base * 30, 1, 0.014); continue; } // soft core glow (kept tight: space stays black)
    if (d.type === 'ring') {
      if (k < 0.3) { const x = gauss() * Rr * 0.09, z = gauss() * Rr * 0.09; put(i, Math.hypot(x, z), Math.atan2(z, x), gauss() * Rr * 0.07, C.warm, base * 1.2, 1, 0.5); }
      else if (k < 0.9) { const r = Rr * (0.74 + gauss() * 0.035); const red = R() < 0.35; put(i, r, R() * 6.2832, gauss() * Rr * 0.012, red ? (R() < .5 ? C.red : C.hot) : C.white, base * (red ? 1.5 : 1), 0, red ? 0.7 : 0.4); }
      else { const r = Rr * (0.15 + R() * 0.9); put(i, r, R() * 6.2832, gauss() * Rr * 0.02, C.white, base * 0.8, 0, 0.12); }
      continue;
    }
    if (k < d.bulge) { const x = gauss() * Rr * 0.085, z = gauss() * Rr * 0.085; put(i, Math.hypot(x, z), Math.atan2(z, x), gauss() * Rr * (d.type === 'edge' ? 0.07 : 0.05), pal.core || C.warm, base * 1.25, 1, 0.55); continue; }
    if (k < d.bulge + (d.bar || 0) * 0.5) { const x = (R() * 2 - 1) * d.bar * Rr, z = gauss() * Rr * 0.045; put(i, Math.hypot(x, z), Math.atan2(z, x), gauss() * Rr * 0.02, C.white, base, 1, 0.5); continue; }
    const r = Rr * (d.r0 + (1 - d.r0) * Math.pow(R(), 0.85)), arm = Math.floor(R() * d.arms), sp = 0.1 + 0.07 * r / Rr;
    let th = armTh(r, arm), h = gauss() * Rr * 0.018 * (1.25 - 0.6 * r / Rr);
    const kk = R();
    if (kk < (d.knots ?? 0.06)) { const kn = knots[Math.floor(R() * knots.length)]; const rr = kn[0] + gauss() * Rr * 0.007, t2 = kn[1] + gauss() * 0.012;
      put(i, rr, t2, h * 0.5, C.red, base * 1.1, 0, 0.95); continue; }
    if (kk < (d.knots ?? 0.06) + (d.neb ?? 0.05)) { put(i, r, th - sp * 0.5 + gauss() * sp * 0.4, h * 0.6, pal.neb || C.deep, base * 7, 0, 0.022); continue; }
    if (R() < (d.inter ?? 0.25)) th += R() * 2 * Math.PI / d.arms;
    else { let off; do { off = gauss() * sp; } while (off < -0.6 * sp && off > -1.3 * sp && R() < 0.8); th += off; }   // dust lane on the inner side of each arm
    if (d.type === 'edge' && Math.abs(h) < Rr * 0.007 && r < Rr * 0.85 && R() < 0.85) h = Math.sign(h || 1) * Rr * (0.007 + R() * 0.01);
    if (d.flocc && Math.sin(r / Rr * 28 + arm * 2.1) < -0.55 && R() < 0.7) th += R() * 2 * Math.PI / d.arms;
    const tint = R(); const col = tint < (pal.redFrac ?? 0.1) ? C.red : C.white;
    put(i, r, th, h, col, base * (0.6 + 0.9 * R() * R()), 0, 0.3 * (0.5 + R()));
  }
  const geo = new THREE.BufferGeometry(); buf(geo, 'position', P, 3); buf(geo, 'aCol', Cc, 3); buf(geo, 'aS', S, 4);
  const m = new THREE.Matrix4().compose(new THREE.Vector3(...(d.pos || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(d.rot || [0, 0, 0]))), new THREE.Vector3(1, 1, 1));
  const mat = pointsMat(GAL_VS, { uM: { value: m }, uSpin: { value: 0 }, uTwist: { value: 0 }, uRad: { value: Rr }, uFadeG: { value: 1 }, uBoost: { value: d.boost ?? 1 } });
  const o = addPoints(geo, mat, n); o.userData.def = d; return o;
}
const G = [
  { n: 160000, R: 10, arms: 2, pitch: 0.3, r0: 0.08, bulge: 0.12, knots: 0.07, neb: 0.05, inter: 0.25 },                                         // two-arm (we live here)
  { boost: 1.9, n: 26000, R: 10, arms: 2, pitch: 0.36, r0: 0.34, bar: 0.34, bulge: 0.07, pos: [-15.4, 6.8, -6.9], rot: [0.75, 0.5, 0.3] },                       // barred
  { boost: 2.6, n: 22000, R: 8.5, arms: 5, pitch: 0.17, r0: 0.08, bulge: 0.1, flocc: true, inter: 0.15, pos: [-32, 3, -42.5], rot: [-0.9, 0.3, 0.5] },         // tight spiral
  { n: 18000, R: 9.5, arms: 2, pitch: 0.28, r0: 0.08, bulge: 0.16, neb: 0.07, type: 'edge', pos: [38, -22, -66], rot: [1.52, 0.0, 0.32] },       // edge-on
  { boost: 1.9, n: 18000, R: 9, type: 'ring', pos: [-22, 16, -78], rot: [1.15, 0.2, -0.3] },                                                                // ring
  { n: 16000, R: 11, arms: 3, pitch: 0.42, r0: 0.1, bulge: 0.08, knots: 0.12, neb: 0.08, pos: [-104, -12, -28], rot: [0.62, 0.5, 0.0], pal: { redFrac: 0.35, core: C.white, neb: C.red } }, // red three-arm
].map(genGalaxy);
const G0 = G[0];

/* ---------- field stars and far smudges (static, world space) ---------- */
const FIELD_VS = /* glsl */`
attribute vec3 aCol; attribute vec4 aS;   // size, alpha, seed, -
void main(){ float tw = 0.75 + 0.25 * sin(uTime * (0.8 + aS.z * 2.0) + aS.z * 90.0); vColor = aCol; emit(position, aS.x, aS.y * tw, 1.0, 24.0); }`;
{
  const nS = Math.round(22000 * KMAX), nB = Math.round(60 * KMAX) * 200, n = nS + nB;
  const P = new Float32Array(n * 3), Cc = new Float32Array(n * 3), S = new Float32Array(n * 4);
  for (let i = 0; i < nS; i++) {
    let p, size, a;
    if (R() < 0.7) { const u = R() * 2 - 1, t = R() * 6.2832, s = Math.sqrt(1 - u * u), rr = 700 + R() * 700; p = [s * Math.cos(t) * rr, u * rr, s * Math.sin(t) * rr]; size = rr * 0.0016 * (0.6 + R() * R() * 2.2); a = 0.5 + R() * 0.5; }
    else { p = [(R() * 2 - 1) * 220, (R() * 2 - 1) * 140, (R() * 2 - 1) * 260]; size = 0.09 * (0.6 + R() * 1.4); a = 0.45 + R() * 0.4; }
    const t = R(); P.set(p, i * 3); Cc.set(t < 0.06 ? C.red : t < 0.12 ? C.pink : C.white, i * 3); S.set([size, a, R(), 0], i * 4);
  }
  for (let b = 0, i = nS; i < n; b++) {
    const u = R() * 2 - 1, t = R() * 6.2832, s = Math.sqrt(1 - u * u), rr = 260 + R() * 500; const c = [s * Math.cos(t) * rr, u * rr * 0.7, s * Math.sin(t) * rr];
    const ax = [2 + R() * 6, 0.6 + R() * 2, 2 + R() * 6], red = R() < 0.4;
    for (let j = 0; j < 200 && i < n; j++, i++) { P.set([c[0] + gauss() * ax[0], c[1] + gauss() * ax[1], c[2] + gauss() * ax[2]], i * 3); Cc.set(red ? C.red : j % 9 ? C.white : C.pink, i * 3); S.set([0.35 + R() * 0.3, 0.09, R(), 0], i * 4); }
  }
  // shuffle so a draw-range prefix is a fair subset
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); for (const [A, k] of [[P, 3], [Cc, 3], [S, 4]]) for (let q = 0; q < k; q++) { const x = A[i * k + q]; A[i * k + q] = A[j * k + q]; A[j * k + q] = x; } }
  const geo = new THREE.BufferGeometry(); buf(geo, 'position', P, 3); buf(geo, 'aCol', Cc, 3); buf(geo, 'aS', S, 4);
  addPoints(geo, pointsMat(FIELD_VS), n);
}

/* ---------- black hole: inflowing disc, matter streams, photon ring (drawn twice: primary + secondary lensed image) ---------- */
const BHP = new THREE.Vector3(-56, 6, -96);
const BH_VS = /* glsl */`
uniform vec3 uBH; uniform float uImg, uBurst, uStream, uFadeB, uPh;
attribute vec4 aS;      // kind (0 disc, 1 stream, 2 photon ring), seed, size, alpha ; position = (rOut, rIn, theta0)
void main(){
  float kind = aS.x, seed = aS.y;
  if (kind > 1.5) {
    if (uImg < 0.0 || uLens.w <= 0.0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float dl = -uLens.z, rr = 2.35 * position.x;
    float a = position.z + uTime * 0.25;
    vec3 v = uLens.xyz + vec3(cos(a) * rr, sin(a) * rr, 0.0);
    float px = max(aS.z * uH / dl, 1.4 * uDPR);
    vColor = mix(vec3(1.0, 0.93, 0.9), vec3(0.9, 0.0, 0.01), fract(seed * 5.3));
    vAlpha = aS.w * uGain * uDim * uFadeB * (1.0 - uBurst) * uNorm * (0.7 + 0.3 * sin(a * 3.0 + uTime));
    gl_PointSize = px; gl_Position = projectionMatrix * vec4(v, 1.0); return;
  }
  float rOut = position.x, rIn = position.y;
  float ph = fract(seed * 13.7 + uTime * (kind > 0.5 ? 0.03 : 0.012) + uPh);
  float q = kind > 0.5 ? 1.0 - ph : pow(1.0 - ph, 1.7);
  float r = rIn + (rOut - rIn) * q;
  float th = position.z + 9.0 * pow(r / rIn, -1.5) + (kind > 0.5 ? 0.0 : uTime * 0.04);   // the whole set of strands turns slowly
  float h = (fract(seed * 91.3) - 0.5) * (kind > 0.5 ? 0.088 : 0.009) * r;
  vec3 p = vec3(r * cos(th), h, r * sin(th));
  vec3 sw = normalize(vec3(sin(seed * 40.0), cos(seed * 23.0) * 0.6, sin(seed * 17.0)) + 1e-4);
  p += (normalize(p + 1e-4) * (6.0 + fract(seed * 7.0) * 26.0) + sw * 6.0) * uBurst * uBurst;
  vec3 w = uBH + p;
  float t = clamp((r - rIn) / (9.0 - rIn), 0.0, 1.0);
  vec3 col = mix(vec3(1.0, 0.9, 0.88), vec3(0.753, 0.0, 0.007), smoothstep(0.0, 0.16, t));
  col = mix(col, vec3(0.12, 0.0, 0.002), smoothstep(0.3, 1.0, t)) * mix(1.0, 0.45, smoothstep(0.35, 1.0, t));
  vec3 vel = vec3(-sin(th), 0.0, cos(th));
  float beam = 1.0 + 0.28 * dot(vel, normalize(cameraPosition - w));
  float a = (uImg < 0.0 ? 0.35 : 0.3) * aS.w * beam * (1.0 + 1.2 * pow(1.0 - t, 3.0)) * (kind > 0.5 ? uStream * smoothstep(0.0, 0.15, ph) : 1.0) * uFadeB * (1.0 - uBurst);
  vColor = col;
  if (kind < 0.5) a *= smoothstep(1.2, 4.0, length(w - cameraPosition));   // strands close to the lens thin out instead of turning into large blobs
  emit(w, aS.z, a, uImg, kind < 0.5 ? 4.5 : 36.0);
}`;
let BH, BH2;
{
  const nD = Math.round(84000 * KMAX), nS = Math.round(14000 * KMAX), nR = Math.round(4000 * KMAX), n = nD + nS + nR;
  const P = new Float32Array(n * 3), S = new Float32Array(n * 4);
  const kinds = []; for (let i = 0; i < n; i++) kinds.push(i < nD ? 0 : i < nD + nS ? 1 : 2);
  for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
  kinds.forEach((k, i) => {
    if (k === 0) {   // fiery strands: 54 threads, each a thin spiral that matter flows along; the threads differ in brightness
      const f = Math.floor(R() * 54), thin = R() < 0.8; P.set([4 + R() * 5.5, 2.15 + R() * 0.15, f * 6.2832 / 54 + (f * 0.37 % 1) * 0.06 + gauss() * (thin ? 0.0045 : 0.02)], i * 3);
      const sw = 0.3 + 1.7 * Math.pow((f * 0.6180339) % 1, 2.2); S.set([0, R(), 0.04 * (0.7 + 0.6 * R()), 0.55 * (0.6 + 0.6 * R()) * sw * (thin ? 1 : 0.45)], i * 4); return; }
    else if (k === 1) { const arm = R() < 0.5 ? 0 : Math.PI; P.set([22 + R() * 14, 3.5 + R() * 4, arm + gauss() * 0.18], i * 3); S.set([1, R(), 0.07 * (0.6 + R()), 0.45 * (0.5 + R())], i * 4); }
    else { P.set([1 + gauss() * 0.012, 0, R() * 6.2832], i * 3); S.set([2, R(), 0.03, 0.55 * (0.5 + R())], i * 4); }
  });
  const geo = new THREE.BufferGeometry(); buf(geo, 'position', P, 3); buf(geo, 'aS', S, 4);
  const own = () => ({ uBH: { value: BHP }, uImg: { value: 1 }, uBurst: { value: 0 }, uStream: { value: 0 }, uFadeB: { value: 1 }, uPh: { value: 0 } });
  BH = addPoints(geo, pointsMat(BH_VS, own()), n);
  const m2 = pointsMat(BH_VS, own()); m2.uniforms.uImg.value = -1; m2.uniforms.uBurst = BH.material.uniforms.uBurst; m2.uniforms.uStream = BH.material.uniforms.uStream;
  m2.uniforms.uFadeB = BH.material.uniforms.uFadeB; m2.uniforms.uPh = BH.material.uniforms.uPh;
  BH2 = addPoints(geo, m2, n);
}

/* fiery strands: thin threads along the disc's inflow spirals, with brightness running along them toward the hole */
const STRANDS = (() => {
  const nS = mobile ? 44 : 72, nG = 150, P = new Float32Array(nS * nG * 2 * 3), A = new Float32Array(nS * nG * 2 * 4);
  let o = 0;
  for (let s = 0; s < nS; s++) {
    const th0 = s * 6.2832 / nS + gauss() * 0.03, seed = R(), br = 0.25 + 1.0 * Math.pow(R(), 1.8), u0 = R() * 0.35;   // some threads start further in
    for (let g = 0; g < nG; g++) for (let e = 0; e < 2; e++) { const u = u0 + (1 - u0) * (g + e) / nG; A.set([th0, u, seed, br], o * 4); o++; }
  }
  const geo = new THREE.BufferGeometry(); buf(geo, 'position', P, 3); buf(geo, 'aL', A, 4);
  const mat = new THREE.ShaderMaterial({ uniforms: { ...U, uNorm: { value: 1 }, uBH: { value: BHP }, uFadeB: BH.material.uniforms.uFadeB, uOn: { value: 0 } },
    vertexShader: COMMON + /* glsl */`
      uniform vec3 uBH; uniform float uFadeB, uOn; attribute vec4 aL;
      void main(){
        float r = mix(9.5, 2.25, aL.y);
        float th = aL.x + 9.0 * pow(r / 2.2, -1.5) + uTime * 0.04;
        vec3 w = uBH + vec3(r * cos(th), 0.0, r * sin(th));
        vec4 mv = viewMatrix * vec4(w, 1.0); vec3 v = lensV(mv.xyz, 1.0);
        float t = clamp((r - 2.2) / 6.8, 0.0, 1.0);
        vec3 col = mix(vec3(1.0, 0.9, 0.88), vec3(0.753, 0.0, 0.007), smoothstep(0.0, 0.2, t));
        vColor = mix(col, vec3(0.2, 0.0, 0.003), smoothstep(0.45, 1.0, t));
        float band = pow(0.5 + 0.5 * sin(6.2832 * (aL.y * 2.6 - uTime * (0.16 + 0.12 * aL.z) + aL.z * 7.0)), 2.5);   // light runs inward along the thread
        float a = aL.w * (0.22 + 0.78 * band) * (0.6 + 1.6 * pow(1.0 - t, 2.5)) * smoothstep(0.0, 0.08, aL.y) * smoothstep(1.2, 4.0, -mv.z);
        vAlpha = a * gMu * uFadeB * uOn * uGain * uDim * 1.1;
        gl_Position = projectionMatrix * vec4(v, 1.0); if (vAlpha < 0.0005) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`,
    fragmentShader: 'varying vec3 vColor; varying float vAlpha; void main(){ gl_FragColor = vec4(vColor * vAlpha, 1.0); }',
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
  const l = new THREE.LineSegments(geo, mat); l.frustumCulled = false; l.visible = false; scene.add(l); return l;
})();

/* ---------- wordmark: "Sayyora cheti" Ronna gathered from the burst ---------- */
const WM_VS = /* glsl */`
uniform float uForm, uOut, uWg; uniform mat4 uWM;
attribute vec3 aStart; attribute vec3 aCol; attribute vec4 aS;    // seed, delay, size, alpha ; position = target on the unit-width plane
void main(){
  float e = clamp((uForm - aS.y * 0.45) / 0.55, 0.0, 1.0); e = e * e * (3.0 - 2.0 * e);
  vec3 tgt = (uWM * vec4(position, 1.0)).xyz;
  vec3 sw = vec3(sin(aS.x * 40.0), cos(aS.x * 23.0), sin(aS.x * 17.0));
  vec3 p = mix(aStart, tgt, e) + sw * sin(3.14159 * e) * (2.0 + 4.0 * aS.x);
  float o = clamp((uOut - aS.y * 0.3) / 0.7, 0.0, 1.0);   // formed: stands still; leaving: it only fades
  vColor = aCol;
  emit(p, aS.z * mix(1.8, 1.0, e), aS.w * mix(0.3, 1.0, e) * (1.0 - o) * step(0.001, uForm) * uWg, 1.0, 30.0);
}`;
const WM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 120" width="1920" height="480"><rect width="12" height="120" fill="#E10014"/><g fill="#F2F1EE"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2F1EE"/><stop offset=".42" stop-color="#F2F1EE" stop-opacity=".75"/><stop offset=".8" stop-color="#F2F1EE" stop-opacity=".12"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="100" y="10" width="160" height="150"><rect x="100" y="10" width="160" height="150" fill="#fff"/><circle cx="172" cy="82" r="36.5" fill="#000"/></mask></defs><circle cx="168" cy="78" r="42" fill="url(#g)" mask="url(#m)"/><g fill="none" stroke="#F2F1EE" stroke-width="15"><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>`;
const nW = Math.round(62000 * KMAX);
const WM = (() => {
  const geo = new THREE.BufferGeometry();
  buf(geo, 'position', new Float32Array(nW * 3), 3); buf(geo, 'aStart', new Float32Array(nW * 3), 3); buf(geo, 'aCol', new Float32Array(nW * 3), 3); buf(geo, 'aS', new Float32Array(nW * 4), 4);
  const o = addPoints(geo, pointsMat(WM_VS, { uWg: { value: 2.7 }, uForm: { value: 0 }, uOut: { value: 0 }, uWM: { value: new THREE.Matrix4() } }), nW);
  const img = new Image(); img.onload = () => {
    const W = 1960, H = 520, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(img, 20, 20, 1920, 480);
    const d = g.getImageData(0, 0, W, H).data, px = [];
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { const a = d[(y * W + x) * 4 + 3]; if (a > 30 && R() < a / 255) px.push(x, y, (y * W + x) * 4); }
    const P = geo.attributes.position.array, A = geo.attributes.aStart.array, Cc = geo.attributes.aCol.array, S = geo.attributes.aS.array, m = px.length / 3;
    const nBar = Math.round(nW * 0.09);
    for (let i = 0; i < nW; i++) {
      if (i < nBar) {   // the R bar: solid #E10014
        const x = 20 + R() * 48, y = 20 + R() * 480; P.set([(x - W / 2) / 1920, -(y - H / 2) / 1920, gauss() * 0.002], i * 3); Cc.set([0.753, 0, 0.007], i * 3);
        const r = 2.3 + R() * 7, t = R() * 6.2832; A.set([BHP.x + r * Math.cos(t), BHP.y + gauss() * 0.3, BHP.z + r * Math.sin(t)], i * 3);
        S.set([R(), R() * 0.3, 0.019 * (0.8 + R() * 0.4), 1.25], i * 4); continue;
      }
      const j = Math.floor(R() * m) * 3, x = px[j], y = px[j + 1], q = px[j + 2];
      P.set([(x + R() * 2 - W / 2) / 1920, -(y + R() * 2 - H / 2) / 1920, gauss() * 0.003], i * 3);
      const red = d[q] > 150 && d[q + 1] < 80;
      Cc.set(red ? [0.753, 0, 0.007] : [d[q] / 255, d[q + 1] / 255 * 0.98, d[q + 2] / 255 * 0.96], i * 3);
      const r = 2.3 + R() * 7, t = R() * 6.2832; A.set([BHP.x + r * Math.cos(t), BHP.y + gauss() * 0.3, BHP.z + r * Math.sin(t)], i * 3);
      S.set([R(), clamp((x - 20) / 1920 * 0.7 + R() * 0.3), 0.018 * (0.7 + R() * 0.6), (red ? 1.0 : 0.6) * (0.6 + R() * 0.4)], i * 4);
    }
    for (const k of ['position', 'aStart', 'aCol', 'aS']) geo.attributes[k].needsUpdate = true;
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(WM_SVG);
  return o;
})();

/* ---------- flight streaks (camera space) ---------- */
const STREAK = (() => {
  const n = mobile ? 900 : 2200, P = new Float32Array(n * 2 * 3), A = new Float32Array(n * 2 * 4);
  for (let i = 0; i < n; i++) { const a = R() * 6.2832, r = 0.7 + Math.pow(R(), 0.7) * 7; const p = [Math.cos(a) * r, Math.sin(a) * r * 0.7, R(), R()];
    for (let e = 0; e < 2; e++) { P.set([e, 0, 0], (i * 2 + e) * 3); A.set(p, (i * 2 + e) * 4); } }
  const geo = new THREE.BufferGeometry(); buf(geo, 'position', P, 3); buf(geo, 'aP', A, 4);
  const mat = new THREE.ShaderMaterial({ uniforms: { uTravel: { value: 0 }, uLen: { value: 1 }, uWarp: { value: 0 }, uInk: { value: 0 }, uGain: U.uGain },
    vertexShader: `uniform float uTravel, uLen, uWarp, uInk, uGain; attribute vec4 aP; varying vec3 vColor; varying float vAlpha;
      void main(){ float z = fract(aP.z - uTravel) * 36.0 + 0.6; float zz = z + position.x * uLen * (0.5 + aP.w);
        vAlpha = uWarp * smoothstep(36.6, 22.0, z) * smoothstep(0.6, 3.5, z) * (1.0 - position.x * mix(0.92, 0.55, uInk)) * mix(0.55, 1.6, uInk) * uGain;
        vColor = aP.w > 0.82 ? vec3(0.753, 0.0, 0.007) : vec3(1.0, 0.95, 0.93);
        gl_Position = projectionMatrix * vec4(aP.x, aP.y, -zz, 1.0); if (vAlpha < 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
    fragmentShader: `varying vec3 vColor; varying float vAlpha; void main(){ gl_FragColor = vec4(vColor * vAlpha, 1.0); }`,
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
  const o = new THREE.LineSegments(geo, mat); o.frustumCulled = false; scene.add(o); return o;
})();

/* ---------- light rays around the black hole on the approach (image plane at the hole's depth, streaming inward) ---------- */
const RAYS = (() => {
  const n = mobile ? 700 : 1700, P = new Float32Array(n * 2 * 3), A = new Float32Array(n * 2 * 4);
  for (let i = 0; i < n; i++) { const a = [R() * 6.2832, R(), R(), R() < 0.22 ? 1 : 0]; for (let e = 0; e < 2; e++) { P.set([e, 0, 0], (i * 2 + e) * 3); A.set(a, (i * 2 + e) * 4); } }
  const geo = new THREE.BufferGeometry(); buf(geo, 'position', P, 3); buf(geo, 'aP', A, 4);
  const mat = new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Vector3() }, uRs: { value: 1 }, uOn: { value: 0 }, uFlow: { value: 0 }, uLen: { value: 1 }, uGain: U.uGain },
    vertexShader: `uniform vec3 uC; uniform float uRs, uOn, uFlow, uLen, uGain; attribute vec4 aP; varying vec3 vColor; varying float vAlpha;
      void main(){ float ph = fract(aP.y - uFlow * (0.6 + 0.8 * aP.z));
        float r = uRs * (1.45 + ph * ph * 11.0), len = uRs * (0.5 + 3.5 * ph) * uLen, rr = r + position.x * len;
        vec3 v = uC + vec3(cos(aP.x) * rr, sin(aP.x) * rr, 0.0);
        vAlpha = uOn * (1.0 - position.x * 0.85) * smoothstep(0.0, 0.12, ph) * smoothstep(1.0, 0.55, ph) * (0.35 + 0.4 * aP.z) * uGain;
        vColor = aP.w > 0.5 ? vec3(0.9, 0.0, 0.01) : vec3(1.0, 0.95, 0.92);
        gl_Position = projectionMatrix * vec4(v, 1.0); if (vAlpha < 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
    fragmentShader: `varying vec3 vColor; varying float vAlpha; void main(){ gl_FragColor = vec4(vColor * vAlpha, 1.0); }`,
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
  const o = new THREE.LineSegments(geo, mat); o.frustumCulled = false; o.visible = false; scene.add(o); return o;
})();

/* ---------- particle headlines (desktop): gather from star-like points, crisp HTML text holds on top ---------- */
const NT = 15000;
const TXT = (() => {
  const geo = new THREE.BufferGeometry();
  buf(geo, 'position', new Float32Array(NT * 3), 3); buf(geo, 'aT', new Float32Array(NT * 2), 2); buf(geo, 'aS', new Float32Array(NT * 4), 4); buf(geo, 'aCol', new Float32Array(NT * 3), 3);
  const S = geo.attributes.aS.array; for (let i = 0; i < NT; i++) S.set([R() * 2.4 - 1.2, R() * 2.4 - 1.2, R(), R()], i * 4);
  const mat = new THREE.ShaderMaterial({ uniforms: { uForm: { value: 0 }, uLeave: { value: 0 }, uDrift: { value: new THREE.Vector2() }, uPx: { value: 2 }, uGain: U.uGain },
    vertexShader: `uniform float uForm, uLeave, uPx, uGain; uniform vec2 uDrift; attribute vec2 aT; attribute vec4 aS; attribute vec3 aCol; varying vec3 vColor; varying float vAlpha;
      void main(){ float e = clamp((uForm - aS.w * 0.4) / 0.6, 0.0, 1.0); e = e * e * (3.0 - 2.0 * e);
        float l = clamp((uLeave - aS.w * 0.35) / 0.65, 0.0, 1.0);
        vec2 p = mix(aS.xy, aT, e); vec2 dv = aT - aS.xy; p += vec2(-dv.y, dv.x) * sin(3.14159 * e) * 0.3 * (fract(aS.z * 7.1) - 0.5);
        vec2 dir = normalize(vec2(sin(aS.z * 91.0), cos(aS.z * 53.0)) + 1e-4); p += (dir * (0.12 + 0.5 * fract(aS.z * 3.7)) + uDrift) * l * l;
        vAlpha = smoothstep(0.0, 0.06, uForm) * mix(mix(0.16, 0.6, e), 0.32, smoothstep(0.88, 1.0, e)) * (1.0 - l) * uGain; vColor = aCol;
        gl_PointSize = uPx * mix(1.6, 1.0, e); gl_Position = vec4(p, 0.0, 1.0); if (vAlpha < 0.001) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); } }`,
    fragmentShader: FRAG, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
  const o = new THREE.Points(geo, mat); o.frustumCulled = false; o.visible = false; scene.add(o); return o;
})();
const heads = [...document.querySelectorAll('#story .hl')];
const samples = [];       // per headline: {t: Float32Array(NT*2), c: Float32Array(NT*3)}
function sampleHeads() {
  if (!ptext) return;
  const cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true });
  heads.forEach((h, hi) => {
    const r = h.getBoundingClientRect(); if (!r.width) return;
    cv.width = Math.ceil(r.width) + 8; cv.height = Math.ceil(r.height) + 8; g.clearRect(0, 0, cv.width, cv.height);
    const cs = getComputedStyle(h); g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; g.letterSpacing = cs.letterSpacing; g.textBaseline = 'alphabetic';
    h.querySelectorAll('.ln').forEach(ln => {
      const lr = ln.getBoundingClientRect(), mt = g.measureText('Hg'); const base = lr.top - r.top + (lr.height - (mt.fontBoundingBoxAscent + mt.fontBoundingBoxDescent)) / 2 + mt.fontBoundingBoxAscent;
      let x = lr.left - r.left;
      if (getComputedStyle(ln).textAlign === 'right') x = lr.right - r.left - g.measureText(ln.textContent).width;
      ln.childNodes.forEach(nd => { const t = nd.textContent; g.fillStyle = nd.nodeType === 1 ? '#ff3347' : '#f2f1ee'; g.fillText(t, x, base); x += g.measureText(t).width; });
    });
    const d = g.getImageData(0, 0, cv.width, cv.height).data, pts = [];
    for (let y = 0; y < cv.height; y += 2) for (let x = 0; x < cv.width; x += 2) { const q = (y * cv.width + x) * 4; if (d[q + 3] > 120) pts.push(x, y, q); }
    const t = new Float32Array(NT * 2), c = new Float32Array(NT * 3), m = pts.length / 3;
    for (let i = 0; i < NT && m; i++) { const j = Math.floor(R() * m) * 3; const x = r.left + pts[j] + R() - 0.5, y = r.top + pts[j + 1] + R() - 0.5;
      t.set([x / innerWidth * 2 - 1, 1 - y / innerHeight * 2], i * 2); const q = pts[j + 2]; c.set(d[q] > 200 && d[q + 1] < 120 ? [0.9, 0.004, 0.01] : [1, 0.97, 0.94], i * 3); }
    samples[hi] = { t, c };
  });
  curHead = -1;
}
let curHead = -1;
function useHead(i) {
  if (i === curHead || !samples[i]) return; curHead = i;
  TXT.geometry.attributes.aT.array.set(samples[i].t); TXT.geometry.attributes.aCol.array.set(samples[i].c);
  const S = TXT.geometry.attributes.aS.array, t = samples[i].t;   // start near the words, as a loose cloud of stars
  for (let k = 0; k < NT; k++) { const a = R() * 6.2832, r = 0.08 + Math.pow(R(), 0.6) * 0.5; S[k * 4] = t[k * 2] + Math.cos(a) * r * 0.75; S[k * 4 + 1] = t[k * 2 + 1] + Math.sin(a) * r; }
  TXT.geometry.attributes.aT.needsUpdate = TXT.geometry.attributes.aCol.needsUpdate = TXT.geometry.attributes.aS.needsUpdate = true;
}
if (ptext) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(sampleHeads));

/* ---------- camera path (keyframes by stage value T) ---------- */
const B = BHP.toArray();
const bh = (x, y, z) => [B[0] + x, B[1] + y, B[2] + z];
// T, position, target, roll (deg), fov, screen shift x/y (NDC) ; m: mobile overrides
const KEYS = [
  { T: 0.00, p: [0, 7.4, 15.6], t: [0.4, -0.9, 0], r: 0, f: 42, s: [0.34, 0.06], m: { p: [0, 12, 25], s: [0, 0.16] } },
  { T: 0.55, p: [-1.6, 8.8, 12.4], t: [0.2, -0.6, 0], r: -5, f: 44, s: [0.24, 0.05], m: { p: [-1.8, 13, 20], s: [0, 0.18] } },
  { T: 1.00, p: [-5.5, 9.6, 8.4], t: [0, -0.4, 0], r: -12, f: 47, s: [0.26, 0], m: { p: [-6, 13, 15], s: [0, 0.2] } },
  { T: 1.45, p: [-10.5, 5.4, -1.5], t: [1, -0.4, 0.6], r: -24, f: 54, s: [0.34, 0], m: { p: [-14, 7.5, -2], s: [0, 0.2] } },
  { T: 1.95, p: [-6.6, 0.75, -4.4], t: [-2.4, 0.1, -0.8], r: -8, f: 64, s: [0.3, 0.06], m: { s: [0, 0.16] } },
  { T: 2.35, p: [-3.7, 0.24, -2.5], t: [0.2, 0.05, 0.2], r: 4, f: 68, s: [0.28, 0.12] },
  { T: 2.70, p: [-1.2, 0.42, 0.9], t: [2.6, 0.3, 2.4], r: 10, f: 70, s: [0.28, 0.12] },
  { T: 3.00, p: [2.8, 1.5, 3.9], t: [8, 0.2, 9.5], r: 4, f: 62, s: [0, 0] },
  { T: 3.30, p: [16, 14, 34], t: [0, 0, 0], r: 0, f: 50, s: [-0.2, 0] },
  { T: 3.55, p: [8, 10, 6], t: [-30, 2, -40], r: -4, f: 52, s: [-0.24, 0], m: { s: [0, 0.32] } },
  { T: 3.80, p: [-14, 8, -28], t: [-50, 4, -76], r: 3, f: 52, s: [-0.24, 0], m: { s: [0, 0.28] } },
  { T: 4.05, p: [-32, 9, -50], t: [-56, 6, -96], r: -3, f: 50, s: [0.1, 0], m: { s: [0, 0.12] } },
  { T: 4.25, p: bh(6, 4.5, 24), t: bh(0, 0.3, 0), r: -2, f: 44, s: [0.38, 0.02], m: { p: bh(6, 6, 32), s: [0, 0.16] } },
  { T: 4.55, p: bh(0, 2.9, 12.5), t: bh(0, 0.3, 0), r: 1, f: 42, s: [0.5, 0.02], m: { p: bh(0, 4, 21), s: [0, 0.2] } },
  { T: 4.85, p: bh(0, 2.2, 10), t: bh(0, 0.25, 0), r: 0, f: 42, s: [0.5, 0.02], m: { p: bh(0, 3.2, 18.5), s: [0, 0.2] } },
  { T: 5.03, p: bh(0, 1.15, 5.6), t: bh(0, 0.05, 0), r: 0, f: 48, s: [0.2, 0.0], m: { p: bh(0, 1.6, 8.5), s: [0, 0.1] } },
  { T: 5.11, p: bh(2.2, 0.32, 4.2), t: bh(-0.6, 0.02, 0), r: -8, f: 58, s: [0, 0], m: { p: bh(2.2, 0.4, 4.6) } },
  { T: 5.18, p: bh(0, 0.35, 1.5), t: bh(0, 0.0, -2), r: 0, f: 52, s: [0, 0], m: { p: bh(0, 0.4, 1.6), s: [0, 0] } },
  { T: 5.22, p: bh(0, 2.7, 29), t: bh(0, 1.3, 0), r: 0, f: 42, s: [0, 0], m: { p: bh(0, 2.7, 34), s: [0, 0.08] } },
  { T: 5.45, p: bh(0, 2.6, 26), t: bh(0, 1.3, 0), r: 0, f: 42, s: [0, 0], m: { p: bh(0, 2.6, 31), s: [0, 0.08] } },
  { T: 6.00, p: bh(0, 2.4, 23.5), t: bh(0, 1.3, 0), r: 0, f: 42, s: [0, 0], m: { p: bh(0, 2.4, 28.5), s: [0, 0.08] } },
];
KEYS.forEach(k => { if (mobile && k.m) Object.assign(k, k.m); });
// light theme: pass the other galaxies closer (ink needs size where the dark version has glow)
const KEYS_L = KEYS.map(k => ({ ...k }));
const LK = { 3.55: { p: [-14, 6, -20], t: [-32, 3, -42.5] }, 3.80: { p: [-25, 11, -52], t: [-22, 16, -78] } };
KEYS_L.forEach(k => { if (LK[k.T.toFixed(2)]) Object.assign(k, LK[k.T.toFixed(2)]); });
const cr = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
function camAt(T, out, K = KEYS) {
  let i = 0; while (i < K.length - 2 && T > K[i + 1].T) i++;
  const k1 = K[i], k2 = K[i + 1], k0 = K[Math.max(0, i - 1)], k3 = K[Math.min(K.length - 1, i + 2)];
  const u = clamp((T - k1.T) / (k2.T - k1.T));
  const v = (f, j) => cr(f(k0, j), f(k1, j), f(k2, j), f(k3, j), u);
  for (let j = 0; j < 3; j++) { out.p[j] = v((k, j) => k.p[j], j); out.t[j] = v((k, j) => k.t[j], j); }
  out.r = v(k => k.r); out.f = v(k => k.f); out.sx = v(k => k.s[0]); out.sy = v(k => k.s[1]);
  return out;
}
// wordmark plane: faces the final camera, sized to the viewport
function placeWordmark() {
  const cam = camAt(6, { p: [], t: [] }); const at = new THREE.Vector3(...bh(0, mobile ? 1.9 : 2.05, 3)); const eye = new THREE.Vector3(...cam.p);
  const dist = eye.distanceTo(at), visW = 2 * dist * Math.tan(THREE.MathUtils.degToRad(42 / 2)) * (innerWidth / innerHeight);
  const w = Math.min(mobile ? visW * 0.86 : visW * 0.62, 20);
  const o = new THREE.Object3D(); o.position.copy(at); o.lookAt(eye); o.scale.setScalar(w); o.updateMatrix();
  WM.material.uniforms.uWM.value.copy(o.matrix);
}
placeWordmark();

/* exposure by stage value: near, dense views are darker, far views brighter */
const EXPO = [[0, .42], [1, .42], [1.7, .36], [2.1, .2], [2.6, .12], [2.85, .16], [3.15, .45], [3.5, .85], [4.1, .85], [4.3, .55], [4.6, .4], [4.85, .45], [5.05, .75], [5.12, .8], [5.3, .5], [5.7, 1], [6, 1]];
const expoAt = T => { for (let i = 1; i < EXPO.length; i++) if (T <= EXPO[i][0]) { const [a, x] = EXPO[i - 1], [b, y] = EXPO[i]; return x + (y - x) * ss(a, b, T); } return 1; };
const EXP_K = +(params.get('exp') || 1);

/* ---------- story timeline (in vh of scroll) ---------- */
const story = document.getElementById('story');
const SV = [75, 105, 35, 45, 110, 108];                    // stage lengths: short opening (~4.3 screens); dive, flight and universe pass without text
const S0 = SV.map((_, i) => SV.slice(0, i).reduce((a, b) => a + b, 0));
story.style.height = `calc(${SV.reduce((a, b) => a + b, 0)}vh + 100vh)`; story.style.height = `calc(${SV.reduce((a, b) => a + b, 0)}svh + 100svh)`;
const panels = [...document.querySelectorAll('#story .panel')];
const hdr = document.getElementById('hdr');
const navLogo = document.querySelector('#hdr .logo');
const poster = document.getElementById('poster'), posterImgs = poster ? [...poster.querySelectorAll('picture')] : [];
let yvh = 0, post = 0;
function readScroll() {
  const r = story.getBoundingClientRect(), len = story.offsetHeight - innerHeight;
  yvh = clamp(-r.top, 0, len) / innerHeight * 100;
  post = Math.max(0, (-r.top - len) / innerHeight);
  hdr.classList.toggle('solid', -r.top > len + innerHeight * 0.3);
}
addEventListener('scroll', readScroll, { passive: true }); readScroll();
const tOf = y => { for (let i = 0; i < SV.length; i++) if (y < S0[i] + SV[i]) return i + (y - S0[i]) / SV[i]; return SV.length; };
// text windows: [enter start, enter end, leave start, leave end] in vh
const PS = panels.map(el => +el.dataset.s);              // the stage each panel belongs to
const WIN = PS.map(i => { const L = SV[i]; return i === 0 ? [-1, 0, 56, 72] : i === 5 ? [S0[i] + 38, S0[i] + 50, S0[i] + L - 10, S0[i] + L - 1] : [S0[i] + 10, S0[i] + 26, S0[i] + L - 20, S0[i] + L - 6]; });
const skip = document.getElementById('skip');

/* ---------- quality: tiers, adaptive step-down, poster fallback ---------- */
function applyTier(t) {
  tier = t; DPR = Math.min(devicePixelRatio || 1, TIERS[t].dpr); U.uDPR.value = DPR;
  renderer.setPixelRatio(DPR); composer.setPixelRatio(DPR); composer.setSize(innerWidth, innerHeight);
  const k = TIERS[t].k / KMAX;
  systems.forEach(s => { s.obj.geometry.setDrawRange(0, Math.floor(s.n * k)); if (s.norm) s.obj.material.uniforms.uNorm.value = 1 / k; });
  TXT.material.uniforms.uPx.value = 2.1 * DPR;
}
applyTier(tier);
function posterTheme() {   // light theme uses posters/light/
  if (!poster) return; const lt = isLight();
  poster.querySelectorAll('img,source').forEach(n => { const k = n.tagName === 'IMG' ? 'src' : 'srcset', v = n.getAttribute(k).replace('posters/light/', 'posters/');
    n.setAttribute(k, lt ? v.replace('posters/', 'posters/light/') : v); });
}
document.addEventListener('ronna:theme', () => { if (posterMode) posterTheme(); });
function enterPoster() { posterTheme(); posterMode = true; canvas.style.visibility = 'hidden'; TXT.visible = false; if (poster) poster.hidden = false; document.documentElement.classList.add('poster'); }
if (posterMode) enterPoster();
const perf = { tier: () => tier, dpr: () => DPR, med: 0, poster: () => posterMode, steps: [] };
window.__perf = perf;
let pdt = [], pT0 = performance.now();
function watchPerf(dt) {
  if (posterMode || params.has('q')) return;
  if (performance.now() - pT0 < 2500) return;
  pdt.push(dt); if (pdt.length < 90) return;
  const m = pdt.slice().sort((a, b) => a - b)[45]; perf.med = m; pdt = [];
  if (m > 0.0195 && tier < TIERS.length - 1) { applyTier(tier + 1); perf.steps.push(['tier', tier, m]); pT0 = performance.now(); }
  else if (m > 0.026 && tier === TIERS.length - 1) { enterPoster(); perf.steps.push(['poster', m]); }
}

/* ---------- frame ---------- */
const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
if (!mobile) addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; });
const cam = { p: [0, 0, 0], t: [0, 0, 0] }, vT = new THREE.Vector3(), lastCam = new THREE.Vector3();
const clock = new THREE.Clock();
let drawn = false, Tcur = tOf(yvh), Tvel = 0, travel = 0, simT = 0, snapT = -1;
const fixedT = params.has('t') ? +params.get('t') : null;      // capture helper: ?t=2.5 pins the stage value
function frame() {
  const rawDt = clock.getDelta(); watchPerf(rawDt);
  const dt = Math.min(rawDt, 0.05);
  if (!reduce) simT += dt;
  U.uTime.value = simT;
  let Tt = fixedT ?? tOf(yvh);
  if (reduce) { const s = Math.min(5, Math.floor(Tt)) + 0.62; if (s !== snapT) { snapT = s; } Tt = snapT; }
  const Tprev = Tcur;
  Tcur += (Tt - Tcur) * (reduce || fixedT !== null ? 1 : 1 - Math.exp(-dt * 7));
  Tvel += ((Tcur - Tprev) / Math.max(dt, 1e-3) - Tvel) * 0.15;
  const T = Tcur, sp = Math.abs(Tvel);

  /* panels: one headline at a time, fixed to the scroll */
  const yv = fixedT !== null ? S0[Math.min(5, Math.floor(fixedT))] + SV[Math.min(5, Math.floor(fixedT))] * (fixedT % 1) : yvh;
  let active = -1, act = { e: 0, l: 0 };
  panels.forEach((el, k) => {
    const i = PS[k], [a, b, c, d] = WIN[k]; const e = i === 0 ? 1 : ss(a, b, yv), l = Math.min(1, ss(c, d, yv) + (i === 5 ? ss(0, 0.1, post) : 0));
    const o = e * (1 - l);
    if (o > 0.001 && i > 0 && i < 5 && (active < 0 || o > act.o)) { active = k; act = { e, l, o }; }
    el.style.visibility = o < 0.002 ? 'hidden' : 'visible';
    el.classList.toggle('live', o > 0.5);
    if (i === 0) { el.style.opacity = o.toFixed(3); el.style.transform = `translateY(${(-l * 40).toFixed(1)}px)`; return; }
    const h = el.querySelector('.hl'), p = el.querySelector('.sub');
    if (ptext && h && i < 5) {
      el.style.opacity = 1;
      h.style.opacity = (ss(0.8, 1, e) * (1 - ss(0, 0.35, l))).toFixed(3);
      if (p) { p.style.opacity = (ss(0.35, 0.9, e) * (1 - ss(0, 0.5, l))).toFixed(3); p.style.transform = `translateY(${((1 - e) * 18 - l * 18).toFixed(1)}px)`; }
    } else {
      el.style.opacity = o.toFixed(3); el.style.transform = reduce ? '' : `translateY(${((1 - e) * 26 - l * 26).toFixed(1)}px)`;
    }
  });
  if (ptext && !posterMode) {
    TXT.visible = active > 0;
    if (active > 0) { useHead(heads.indexOf(panels[active].querySelector('.hl'))); TXT.material.uniforms.uForm.value = act.e; TXT.material.uniforms.uLeave.value = act.l; }
  }
  const heroO = 1 - ss(WIN[0][2], WIN[0][3], yv), wmForm = ss(5.23, 5.62, T), wmOut = ss(0.15, 0.7, post);
  if (skip) skip.classList.toggle('gone', post > 0.02);
  if (navLogo) navLogo.classList.toggle('off', heroO > 0.02 || (wmForm > 0.3 && wmOut < 0.7));

  /* camera */
  const light = isLight();
  camAt(clamp(T, 0, 6), cam, light ? KEYS_L : KEYS);
  const md = mobile ? 0 : 1; mouse.sx += (mouse.x - mouse.sx) * 0.04; mouse.sy += (mouse.y - mouse.sy) * 0.04;
  const drift = reduce ? 0 : 1, dd = Math.hypot(cam.p[0] - cam.t[0], cam.p[1] - cam.t[1], cam.p[2] - cam.t[2]) * 0.012;
  camera.position.set(cam.p[0] + (Math.sin(simT * 0.13) * drift + mouse.sx * 0.6 * md) * dd * 4, cam.p[1] + (Math.sin(simT * 0.17) * 0.5 * drift - mouse.sy * 0.4 * md) * dd * 4, cam.p[2] + post * 3);
  camera.up.set(0, 1, 0); camera.lookAt(cam.t[0], cam.t[1] + post * 1.5, cam.t[2]); camera.rotateZ(THREE.MathUtils.degToRad(cam.r));
  camera.fov = cam.f + Math.min(sp * 9, 9) * (reduce ? 0 : 1); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8] = -cam.sx; camera.projectionMatrix.elements[9] = -cam.sy; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.updateMatrixWorld();
  U.uH.value = renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  const camMove = camera.position.distanceTo(lastCam); lastCam.copy(camera.position);
  travel += Math.min(camMove, 2) * 0.06 + dt * 0.02;

  /* galaxies */
  const g0 = G0.material.uniforms;
  g0.uSpin.value = simT * 0.05 + T * 0.9 + Math.pow(ss(0.6, 2.2, T), 1.6) * 3.2;
  g0.uTwist.value = 2.2 * ss(0.9, 1.9, T) - 1.6 * ss(2.4, 3.3, T);
  g0.uFadeG.value = 1 - 0.35 * ss(4.0, 4.6, T);
  G.forEach((g, i) => { if (i) { g.material.uniforms.uSpin.value = simT * (0.03 + i * 0.006) + T * 0.25; g.visible = T > 2.55; } });
  G0.visible = T < 4.9;

  /* black hole */
  const burst = 0, bu = BH.material.uniforms, fallen = T > 5.205;
  BH.visible = BH2.visible = STRANDS.visible = T > 3.3 && !fallen; STRANDS.material.uniforms.uOn.value = ss(4.2, 4.6, T);
  bu.uBurst.value = burst; bu.uStream.value = ss(3.9, 4.4, T) * (1 - ss(4.85, 5.1, T)); bu.uPh.value = T * 0.08; bu.uFadeB.value = ss(3.3, 3.9, T);
  vT.copy(BHP).applyMatrix4(camera.matrixWorldInverse);
  const dl = -vT.z, K = fallen ? 0 : +(params.get('lens') || 0.55) * ss(3.3, 3.8, T);
  U.uLens.value.set(vT.x, vT.y, vT.z, dl > 1 ? K / dl : 0);
  if (BH.visible && dl > 1 && K > 0.05 && dl < 80) {
    const rs = Math.min(Math.sqrt(K * dl), 2.3) * 0.78, c = BHP.clone().project(camera);
    shadowPass.uniforms.uC.value.set(c.x * 0.5 + 0.5, c.y * 0.5 + 0.5);
    const fall = ss(5.1, 5.19, T);   // the fall: the shadow grows until it fills the screen
    shadowPass.uniforms.uR.value = rs / dl * camera.projectionMatrix.elements[5] * 0.5 * ss(3.5, 4.0, T) * (1 + 6 * fall * fall * fall);
    shadowPass.uniforms.uAsp.value = innerWidth / innerHeight;
  } else shadowPass.uniforms.uR.value = 0;
  { const ru = RAYS.material.uniforms; ru.uC.value.copy(vT); ru.uRs.value = Math.min(Math.sqrt(Math.max(K, 0.05) * Math.max(dl, 1)), 2.3) * 0.78;
    ru.uOn.value = fallen ? 0 : ss(3.95, 4.3, T) * (1 - 0.55 * ss(4.6, 4.85, T)) * (1 - ss(5.08, 5.16, T)) * (reduce ? 0.6 : 1);
    ru.uFlow.value += reduce ? 0 : dt * (0.05 + Math.min(sp, 3) * 0.25); ru.uLen.value = 1 + Math.min(sp * 2, 2.5); }

  /* wordmark */
  WM.visible = T > 5.21;
  WM.material.uniforms.uForm.value = wmForm; WM.material.uniforms.uOut.value = wmOut;

  /* flight streaks */
  STREAK.material.uniforms.uTravel.value = travel;
  STREAK.material.uniforms.uWarp.value = reduce ? 0 : ss(1.75, 2.1, T) * (1 - ss(2.9, 3.2, T)) * (0.5 + Math.min(sp * 1.5, 1.2));
  STREAK.material.uniforms.uLen.value = (0.6 + Math.min(sp * 5, 5)) * (light ? 2.2 : 1);
  if (light && !reduce) STREAK.material.uniforms.uWarp.value = Math.max(STREAK.material.uniforms.uWarp.value, 0.9 * ss(1.72, 2.0, T) * (1 - ss(2.95, 3.2, T)));
  STREAK.visible = STREAK.material.uniforms.uWarp.value > 0.002;
  TXT.material.uniforms.uDrift.value.set(-cam.sx * 0.3, 0.12);

  inkPass.enabled = light; WM.material.uniforms.uWg.value = light ? 8.5 : 2.7;
  { const bump = (a, b, c, d) => ss(a, b, T) * (1 - ss(c, d, T)), iu = inkPass.uniforms, uni = bump(3.2, 3.45, 4.0, 4.25);
    iu.uKw.value = KW * (1 + 1.2 * uni + 0.8 * ss(5.3, 5.6, T)); iu.uKr.value = KR * (1 + 2.0 * uni); iu.uFloor.value = FLOOR * bump(1.55, 1.85, 2.95, 3.2);
    STREAK.material.uniforms.uInk.value = light ? 1 : 0; } { const a = inkPass.uniforms, b = shadowPass.uniforms; a.uC.value.copy(b.uC.value); a.uR.value = b.uR.value; a.uAsp.value = b.uAsp.value; } bloom.strength = light ? +(params.get('lb') || 0.3) * (1 - 0.6 * ss(5.2, 5.5, T)) : 0.75;
  U.uDim.value = expoAt(T) * EXP_K * (1 - 0.45 * ss(0.6, 1.6, post)) * (1 - ss(5.12, 5.19, T) * (1 - ss(5.22, 5.3, T)));   // the fall: into black, out at the wordmark
  RAYS.visible = RAYS.material.uniforms.uOn.value > 0.002;
  inkPass.uniforms.uFill.value = T > 5.17 && T < 5.22 ? ss(5.17, 5.19, T) : 0;   // light theme: fully inside the black
  inkPass.uniforms.uAsp.value = innerWidth / innerHeight;
  document.documentElement.classList.toggle('falling', T > 5.13 && T < 5.3);   // header steps aside while the screen is black
  inkPass.uniforms.uIris.value = T >= 5.22 && T < 5.36 ? 0.02 + 1.3 * Math.pow(ss(5.22, 5.36, T), 1.4) : 0;
  if (!posterMode) { composer.render(); if (!drawn) { drawn = true; document.documentElement.classList.add('gl-on'); } }
  else if (posterImgs.length) posterImgs.forEach((im, i) => { im.style.opacity = Math.max(0, 1 - Math.abs(clamp(T, 0.62, 5.62) - (i + 0.62)) * 1.6).toFixed(3); });
  requestAnimationFrame(frame);
}
// compile every program up front, so a system appearing later in the story does not stall a frame
scene.traverse(o => { o.userData.v = o.visible; o.visible = true; }); renderer.compile(scene, camera); scene.traverse(o => { o.visible = o.userData.v; });
requestAnimationFrame(frame);

let rT = 0;
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); readScroll(); placeWordmark();
  clearTimeout(rT); rT = setTimeout(sampleHeads, 250);
});

/* optional smooth scrolling */
if (!reduce && !mobile && !params.has('nolenis')) {
  import('https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.mjs').then(({ default: Lenis }) => {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true }); window.__lenis = lenis;
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1) { e.preventDefault(); lenis.scrollTo(id, { duration: 1.8 }); } }));
  }).catch(() => {});
}
window.__ronna = { bloom, renderer, composer, camera, U, G, BH, WM, TXT, KEYS, tOf: () => Tcur };
