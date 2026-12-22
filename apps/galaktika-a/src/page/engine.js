/* Galaktika variants A and C — one particle cloud that changes shape with the scroll (after concepts/a-singularity),
   in brand colours only: black, white, #F5182B > #E10014 > #A3000E. Dark and light (ink on paper) like live/journey.js.
   A: black hole (matter falls in) -> it collapses to a point -> the point bursts into a sphere -> the sphere becomes a galaxy -> "Ronna"
   C: glowing point -> burst into a sphere -> layers (grid, rings, clusters, columns of light) -> tilted ring disc -> "Ronna"
   "Ronna" stands still once formed. The page sets <html data-variant="a|c">. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const VAR = document.documentElement.dataset.variant === 'a' ? 'a' : 'c';
const params = new URLSearchParams(location.search);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('still');
const mobile = innerWidth < 768;
const N = Math.round((mobile ? 52000 : 130000) * +(params.get('n') || 1));
// quality tiers: share of the particles drawn and pixel ratio; the page steps down by itself when frames run slow, then falls back to still pictures
const TIERS = mobile ? [{ k: 1, dpr: 1.5 }, { k: .7, dpr: 1.25 }, { k: .5, dpr: 1 }] : [{ k: 1, dpr: 1.5 }, { k: .68, dpr: 1.25 }, { k: .45, dpr: 1 }];
let tier = { high: 0, mid: 1, low: 2 }[params.get('q')] ?? 0;
let posterMode = params.has('poster');

/* ---------- renderer and post (same stack as live: bloom, black shadow, ink for the light theme) ---------- */
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
let DPR = Math.min(devicePixelRatio || 1, TIERS[tier].dpr);
renderer.setPixelRatio(DPR); renderer.setSize(innerWidth, innerHeight); renderer.setClearColor(0x000000, 1);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.05, 400);
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.8, 0.45, 0.14);
composer.addPass(bloom);
const QUAD = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const shadowPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uC: { value: new THREE.Vector2(.5, .5) }, uR: { value: 0 }, uAsp: { value: 1 } },
  vertexShader: QUAD,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uC; uniform float uR, uAsp; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); if (uR <= 0.0) { gl_FragColor = c; return; }
      vec2 d = vUv - uC; d.x *= uAsp; float m = 1.0 - smoothstep(uR * 0.86, uR, length(d)); gl_FragColor = vec4(c.rgb * (1.0 - m), 1.0); }` });
composer.addPass(shadowPass);
if (params.get('theme')) document.documentElement.dataset.theme = params.get('theme');
const isLight = () => false;   // owner's choice: the scene stays on black in both themes (ink version kept below, unused)
const inkPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uC: { value: new THREE.Vector2(.5, .5) }, uR: { value: 0 }, uAsp: { value: 1 }, uKw: { value: 3.2 }, uKr: { value: 2.8 },
    uPaper: { value: new THREE.Vector3(0.888, 0.879, 0.855) }, uInk: { value: new THREE.Vector3(0.008, 0.007, 0.008) }, uRed: { value: new THREE.Vector3(0.753, 0.0, 0.007) } },
  vertexShader: QUAD,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uC; uniform float uR, uAsp, uKw, uKr; uniform vec3 uPaper, uInk, uRed; varying vec2 vUv;
    void main(){ vec3 c = max(texture2D(tDiffuse, vUv).rgb, 0.0);
      float w = min(c.r, min(c.g, c.b)), r = max(c.r - w, 0.0);
      float iw = 1.0 - exp(-w * uKw), ir = 1.0 - exp(-r * uKr);
      vec3 col = mix(mix(uPaper, uRed, ir), uInk, iw);
      if (uR > 0.0) { vec2 d = vUv - uC; d.x *= uAsp; float m = 1.0 - smoothstep(uR * 0.95, uR * 0.975, length(d)); col = mix(col, uInk, m); }
      gl_FragColor = vec4(col, 1.0); }` });
composer.addPass(inkPass);
composer.addPass(new OutputPass());

/* ---------- helpers ---------- */
const R = Math.random;
const gauss = () => { let u = 0, v = 0; while (!u) u = R(); while (!v) v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const onSphere = r => { const u = R() * 2 - 1, t = R() * 6.2832, s = Math.sqrt(1 - u * u); return [s * Math.cos(t) * r, u * r, s * Math.sin(t) * r]; };
function buf(geo, name, arr, size) { geo.setAttribute(name, new THREE.BufferAttribute(arr, size)); }

/* ---------- shapes (each fills a vec3 per particle; the shader animates by kind) ---------- */
const rnd = new Float32Array(N * 4);   // x: morph delay, y: size, z: layer 0..3, w: seed
for (let i = 0; i < N; i++) rnd.set([R(), Math.pow(R(), 3), Math.floor(R() * 4), R()], i * 4);
const SH = {
  bh(a) {          // r, theta0, kind (0 disc, 1 stream, 2 halo/photon ring); animated in the shader
    for (let i = 0; i < N; i++) { const w = rnd[i * 4 + 3];
      if (w < 0.62) { const f = Math.floor(R() * 90); a.set([1.0 + R() * 3.2, f * 6.2832 / 90 + gauss() * 0.02, 0], i * 3); }
      else if (w < 0.8) { a.set([4.5 + R() * 4.5, (R() < 0.5 ? 0 : Math.PI) + gauss() * 0.16, 1], i * 3); }
      else a.set([R(), R() * 6.2832, 2], i * 3); }
  },
  point(a) {
    for (let i = 0; i < N; i++) { const w = rnd[i * 4 + 3];
      if (w < 0.10) { const ang = R() * 6.2832, r = 0.42 + Math.pow(R(), 1.6) * 0.75; a.set([Math.cos(ang) * r, gauss() * 0.012, Math.sin(ang) * r], i * 3); }
      else a.set(onSphere(0.12 * Math.pow(R(), 2.0)), i * 3); }
  },
  sphere(a) { for (let i = 0; i < N; i++) { const k = R(); a.set(onSphere(k < 0.82 ? 2.15 + gauss() * 0.04 : 2.15 * Math.cbrt(R()) * 0.97), i * 3); } },
  layers(a) {
    const nodes = Array.from({ length: 46 }, () => { const r = 2.0 * Math.sqrt(R()), t = R() * 6.2832; return [Math.cos(t) * r, Math.sin(t) * r, 0.04 + R() * 0.09]; });
    for (let i = 0; i < N; i++) {
      const L = rnd[i * 4 + 2], k = R(); let x, z, y = 0;
      if (L === 0) { const H = 2.05, st = 0.41;                     // a grid on a rounded square
        if (k < 0.22) { const s = R() * 4, t = (s % 1) * 2 - 1, side = Math.floor(s); [x, z] = side === 0 ? [t * H, -H] : side === 1 ? [H, t * H] : side === 2 ? [t * H, H] : [-H, t * H]; }
        else if (k < 0.75) { const ln = Math.round((R() * 2 - 1) * H / st) * st, t = (R() * 2 - 1) * H; [x, z] = R() < 0.5 ? [ln, t] : [t, ln]; }
        else { const cx = Math.round((R() * 2 - 1) * 4) * st, cz = Math.round((R() * 2 - 1) * 4) * st; x = cx + (R() - 0.5) * st * 0.7; z = cz + (R() - 0.5) * st * 0.7; }
      } else if (L === 1) {                                          // rings and spokes
        if (k < 0.86) { const r = (1 + Math.floor(R() * 6)) * 0.37 + gauss() * 0.01, t = R() * 6.2832; x = Math.cos(t) * r; z = Math.sin(t) * r; }
        else { const sp = Math.floor(R() * 12) / 12 * 6.2832, r = R() * 2.22; x = Math.cos(sp) * r; z = Math.sin(sp) * r; }
      } else if (L === 2) {                                          // clusters on a disc
        if (k < 0.7) { const c = nodes[Math.floor(R() * nodes.length)]; x = c[0] + gauss() * c[2]; z = c[1] + gauss() * c[2]; }
        else { const r = 2.2 * Math.sqrt(R()), t = R() * 6.2832; x = Math.cos(t) * r; z = Math.sin(t) * r; }
      } else {                                                       // columns of light on a lattice
        const H = 2.1, st = 0.35, nx = Math.round((R() * 2 - 1) * H / st), nz = Math.round((R() * 2 - 1) * H / st);
        const hgt = 0.15 + 0.75 * Math.abs(Math.sin(nx * 1.7 + nz * 2.3));
        x = nx * st + gauss() * 0.01; z = nz * st + gauss() * 0.01; y = R() < 0.5 ? 0 : Math.pow(R(), 1.5) * hgt;
      }
      a.set([x, (1.5 - L) * 0.82 + y + gauss() * 0.02, z], i * 3);
    }
  },
  torus(a) {
    for (let i = 0; i < N; i++) { const k = R(); let p;
      if (k < 0.74) { const u = R() * 6.2832, v = R() * 6.2832, Rm = 2.25, rm = 0.5 + gauss() * 0.015; p = [(Rm + rm * Math.cos(v)) * Math.cos(u), rm * Math.sin(v), (Rm + rm * Math.cos(v)) * Math.sin(u)]; }
      else if (k < 0.9) { const u = R() * 6.2832, r = 3.35 + gauss() * 0.02; p = [Math.cos(u) * r, gauss() * 0.02, Math.sin(u) * r]; }
      else { const u = R() * 6.2832, r = 3.9 + gauss() * 0.015; p = [Math.cos(u) * r, gauss() * 0.015, Math.sin(u) * r]; }
      a.set(p, i * 3); }
  },
  galaxy(a) {      // two arms, a bright bulge, red knots along the arms (like the live galaxy)
    const Rr = 5.2, pitch = 0.3, r0 = 0.1;
    for (let i = 0; i < N; i++) { const k = R();
      if (k < 0.08) { const g = 0.6 + Math.pow(R(), 2.0) * 1.4; a.set([gauss() * Rr * 0.07 * g, gauss() * Rr * 0.035 * g, gauss() * Rr * 0.07 * g], i * 3); continue; }   // soft bulge: mixed widths, no hard rim
      // arms run in from the rim and dissolve into the middle (no blunt arm ends: those read as a box)
      const r = Rr * (0.015 + 0.985 * Math.pow(R(), 0.75)), arm = Math.floor(R() * 2), rc = r0 * Rr, inner = 1 - ss(0.3 * rc, 2.6 * rc, r);
      let th = arm * Math.PI + Math.log(Math.max(r, rc) / rc) / Math.tan(pitch); th += R() < 0.22 + 0.78 * inner ? R() * 6.2832 * (0.5 + 0.5 * inner) : gauss() * (0.1 + 0.07 * r / Rr);
      a.set([r * Math.cos(th), gauss() * Rr * 0.018 * (1.25 - 0.6 * r / Rr) * (0.35 + 0.65 * ss(0, 1.6, r)), r * Math.sin(th)], i * 3); }
  },
};
// "Ronna" (Sayyora cheti wordmark): targets on a plane facing the final camera, colours sampled from the mark
const WM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 120" width="1920" height="480"><rect width="12" height="120" fill="#E10014"/><g fill="#F2F1EE"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2F1EE"/><stop offset=".42" stop-color="#F2F1EE" stop-opacity=".75"/><stop offset=".8" stop-color="#F2F1EE" stop-opacity=".12"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="100" y="10" width="160" height="150"><rect x="100" y="10" width="160" height="150" fill="#fff"/><circle cx="172" cy="82" r="36.5" fill="#000"/></mask></defs><circle cx="168" cy="78" r="42" fill="url(#g)" mask="url(#m)"/><g fill="none" stroke="#F2F1EE" stroke-width="15"><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>`;
const TXT_W = mobile ? 3.3 : 7.4;
function shapeText(a, col, done) {
  const img = new Image(); img.onload = () => {
    const W = 1960, H = 520, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(img, 20, 20, 1920, 480);
    const d = g.getImageData(0, 0, W, H).data, px = [];
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { const al = d[(y * W + x) * 4 + 3]; if (al > 30 && R() < al / 255) px.push(x, y, (y * W + x) * 4); }
    const m = px.length / 3, sc = TXT_W / 1920;
    for (let i = 0; i < N; i++) {
      if (R() < 0.09) { const x = 20 + R() * 48, y = 20 + R() * 480; a.set([(x - W / 2) * sc, -(y - H / 2) * sc, gauss() * 0.004], i * 3); col.set([0.753, 0, 0.007, 1.25], i * 4); continue; }
      const j = Math.floor(R() * m) * 3, x = px[j], y = px[j + 1], q = px[j + 2], red = d[q] > 150 && d[q + 1] < 80;
      a.set([(x + R() * 2 - W / 2) * sc, -(y + R() * 2 - H / 2) * sc, gauss() * 0.005], i * 3);
      col.set(red ? [0.753, 0, 0.007, 1.0] : [d[q] / 255, d[q + 1] / 255 * 0.98, d[q + 2] / 255 * 0.96, 0.62], i * 4);
    }
    done();
  }; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(WM_SVG);
}

/* ---------- per-kind motion and colour (GLSL) ---------- */
const KIND = {
  bh: `vec3 K(vec3 a, out vec3 col, out float al, out float sz){
      float kind = a.z, sd = aR.w;
      if (kind > 1.5) {   // the bent light around the shadow: wide over the top, thin below (as lensing draws it)
        float t = a.y + T * 0.05, top = smoothstep(-0.3, 1.0, sin(t));
        float rr = uRs * (1.03 + pow(a.x, 3.0) * mix(0.05, 0.55, top));
        col = mix(vec3(1.0, 0.95, 0.92), vec3(0.85, 0.0, 0.01), smoothstep(0.2, 1.0, a.x)); al = 0.42 * (1.0 - a.x * 0.6); sz = 0.7;
        return uBHc + (uCR * cos(t) + uCU * sin(t)) * rr; }
      float ph = fract(sd * 13.7 + T * (kind > 0.5 ? 0.05 : 0.02));
      float q = kind > 0.5 ? 1.0 - ph : pow(1.0 - ph, 1.7);
      float rIn = 1.0, r = kind > 0.5 ? mix(rIn, a.x, q) : rIn + (a.x - rIn) * q;
      float th = a.y + 3.2 * pow(r / rIn, -1.5);
      vec3 p = vec3(r * cos(th), (fract(sd * 91.3) - 0.5) * 0.03 * r * (kind > 0.5 ? 3.0 : 1.0), r * sin(th));
      p.yz = rot(-0.3) * p.yz;
      float t01 = clamp((r - rIn) / 3.0, 0.0, 1.0);
      col = mix(vec3(1.0, 0.92, 0.9), vec3(0.9, 0.0, 0.012), smoothstep(0.0, 0.22, t01));
      col = mix(col, vec3(0.36, 0.0, 0.004), smoothstep(0.45, 1.0, t01));
      al = (0.5 + 0.9 * pow(1.0 - t01, 3.0)) * (kind > 0.5 ? 0.6 * smoothstep(0.0, 0.2, ph) : 0.55) * (0.35 + 1.3 * pow(fract(floor(a.y * 90.0 / 6.2832 + 0.5) * 0.618), 2.0));
      sz = kind > 0.5 ? 0.9 : 0.75;
      if (kind > 0.5) { col = mix(vec3(0.9, 0.0, 0.012), vec3(1.0, 0.92, 0.9), pow(1.0 - q, 3.0)); al = 1.1 * smoothstep(0.0, 0.2, ph) * (0.5 + 0.5 * q); }   // matter falling in: red far out, white-hot near
      return uBHc + p; }`,
  point: `vec3 K(vec3 a, out vec3 col, out float al, out float sz){
      vec3 p = a; bool ring = aR.w < 0.10;
      if (ring) { p.xz = rot(T * (0.9 / max(length(p.xz), 0.3))) * p.xz; p.yz = rot(1.18) * p.yz; p.xy = rot(-0.32) * p.xy;
        col = mix(vec3(1.0, 0.93, 0.9), vec3(0.9, 0.0, 0.012), step(0.5, fract(aR.w * 37.0))); al = 0.55; sz = 0.55; }
      else { p *= 1.0 + uPulse * 0.9; col = vec3(1.0, 0.95, 0.92); al = (aR.w > 0.10 && aR.w < 0.135) ? 0.32 : 0.0; sz = 1.1; }
      return p; }`,
  sphere: `vec3 K(vec3 a, out vec3 col, out float al, out float sz){
      vec3 p = a * (1.0 + snoise(a * 0.9 + vec3(0.0, T * 0.35, 0.0)) * 0.045 * uNoise); p.xz = rot(T * 0.09) * p.xz;
      float f = clamp(0.5 - a.y / 4.3 + (aR.w - 0.5) * 0.55, 0.0, 1.0);
      col = mix(vec3(1.0, 0.95, 0.92), vec3(0.9, 0.0, 0.012), smoothstep(0.35, 0.9, f)); al = 0.6; sz = 1.0; return p; }`,
  layers: `vec3 K(vec3 a, out vec3 col, out float al, out float sz){
      vec3 p = a; float L = aR.z, dir = mod(L, 2.0) < 0.5 ? 1.0 : -1.0; p.xz = rot(T * 0.11 * dir + L * 0.4) * p.xz; p.y *= uSplit;
      col = L < 0.5 ? vec3(1.0, 0.95, 0.92) : L < 1.5 ? vec3(0.9, 0.0, 0.012) : L < 2.5 ? mix(vec3(1.0, 0.95, 0.92), vec3(0.9, 0.0, 0.012), step(0.7, fract(aR.w * 13.0))) : mix(vec3(0.9, 0.0, 0.012), vec3(1.0, 0.95, 0.92), step(0.6, fract(aR.w * 7.0)));
      al = 0.72; sz = 0.95; return p; }`,
  torus: `vec3 K(vec3 a, out vec3 col, out float al, out float sz){
      vec3 p = a * 0.74; p.xz = rot(T * 0.16) * p.xz; p.yz = rot(1.12) * p.yz; p.xy = rot(0.22) * p.xy;
      float f = 0.5 + 0.5 * sin(atan(a.z, a.x) + T * 0.16);
      col = mix(vec3(1.0, 0.95, 0.92), vec3(0.9, 0.0, 0.012), smoothstep(0.25, 0.85, f)); al = 0.62; sz = 0.95; return p; }`,
  galaxy: `vec3 K(vec3 a, out vec3 col, out float al, out float sz){
      vec3 p = a; float r = length(a.xz); p.xz = rot(T * 0.05 + 0.6 * (1.0 - r / 5.2)) * p.xz; p.yz = rot(0.62) * p.yz; p.xy = rot(-0.2) * p.xy;
      bool knot = fract(aR.w * 7.31) < 0.16 && r > 0.9;
      col = knot ? vec3(0.9, 0.0, 0.012) : mix(vec3(1.0, 0.92, 0.88), vec3(1.0, 0.97, 0.95), smoothstep(0.0, 2.0, r));
      al = knot ? 0.85 : mix(0.75, 0.42, smoothstep(0.0, 3.0, r)) * mix(0.22, 1.0, smoothstep(0.2, 2.2, r));   /* dense middle kept below white-out, so it reads round, not as a slab */ sz = knot ? 0.9 : 0.8; return p; }`,
  text: `vec3 K(vec3 a, out vec3 col, out float al, out float sz){
      col = aTC.rgb; al = aTC.a; sz = aTC.a > 1.1 ? 0.75 : 0.62; return a + vec3(0.0, uTextY, 0.0); }`,
};
const SLOTS = VAR === 'a' ? ['bh', 'point', 'sphere', 'galaxy', 'text'] : ['point', 'sphere', 'layers', 'torus', 'text'];

const NOISE = `vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;} vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);} vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){ const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx); vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy; i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx; vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y); vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0)); vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3))); p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m; return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3))); }`;

const geo = new THREE.BufferGeometry();
const P = SLOTS.map(() => new Float32Array(N * 3)), TC = new Float32Array(N * 4);
SLOTS.forEach((k, i) => { if (k !== 'text') SH[k](P[i]); });
buf(geo, 'position', P[0], 3); for (let i = 1; i < SLOTS.length; i++) buf(geo, 'aP' + i, P[i], 3);
buf(geo, 'aR', rnd, 4); buf(geo, 'aTC', TC, 4);
const ti = SLOTS.indexOf('text');
shapeText(P[ti], TC, () => { geo.attributes['aP' + ti].needsUpdate = true; geo.attributes.aTC.needsUpdate = true; });

const kinds = SLOTS.map((k, i) => KIND[k].replace('vec3 K(', `vec3 K${i}(`));
const mat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
  uniforms: { T: { value: 0 }, uStage: { value: 0 }, uPR: { value: DPR }, uSize: { value: mobile ? 17 : 20 }, uSplit: { value: 1 }, uNoise: { value: reduce ? 0 : 1 },
    uPulse: { value: 0 }, uDim: { value: 1 }, uNorm: { value: 1 }, uRs: { value: 0.78 }, uBHc: { value: new THREE.Vector3() }, uCR: { value: new THREE.Vector3(1, 0, 0) }, uCU: { value: new THREE.Vector3(0, 1, 0) },
    uTextY: { value: mobile ? 0.55 : 0.62 }, uWg: { value: 1 } },
  vertexShader: `attribute vec3 ${SLOTS.slice(1).map((_, i) => 'aP' + (i + 1)).join(', ')}; attribute vec4 aR, aTC;
    uniform float T, uStage, uPR, uSize, uSplit, uNoise, uPulse, uDim, uNorm, uRs, uTextY, uWg; uniform vec3 uBHc, uCR, uCU;
    varying vec3 vColor; varying float vAlpha;
    ${NOISE}
    mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
    float W(float i, float d){ float t = clamp((uStage - (i - 1.0) - d * 0.42) / 0.58, 0.0, 1.0); return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
    ${kinds.join('\n')}
    void main(){
      float d = aR.x; vec3 c0, c; float a0, a, s0, s;
      vec3 p = K0(position, c0, a0, s0);
      ${SLOTS.slice(1).map((_, j) => { const i = j + 1; return `{ float w = W(${i}.0, d); if (w > 0.0) { vec3 q = K${i}(aP${i}, c, a, s); p = mix(p, q, w); c0 = mix(c0, c, w); a0 = mix(a0, a, w); s0 = mix(s0, s, w); } }`; }).join('\n      ')}
      float tr = 0.0; ${SLOTS.slice(1).map((_, j) => `tr += sin(W(${j + 1}.0, d) * 3.14159);`).join(' ')}
      float still = W(${SLOTS.length - 1}.0, d);                 // "Ronna": no drift once formed
      vec3 q = p * 0.55 + vec3(0.0, 0.0, T * 0.25);
      p += vec3(snoise(q), snoise(q + vec3(31.4, 0.0, 0.0)), snoise(q + vec3(0.0, 47.2, 0.0))) * (tr * 0.95 + 0.02 * (1.0 - still)) * uNoise;
      vColor = c0; vAlpha = a0 * uDim * uNorm * mix(1.0, uWg, still);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_PointSize = clamp(uSize * (0.35 + aR.y * 1.6) * s0 * uPR / (-mv.z), 1.4 * uPR, 40.0 * uPR);
      gl_Position = projectionMatrix * mv;
      if (vAlpha < 0.002) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }
    }`,
  fragmentShader: `varying vec3 vColor; varying float vAlpha;
    void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard;
      gl_FragColor = vec4(vColor * (exp(-d * d * 60.0) + smoothstep(0.5, 0.0, d) * 0.3) * vAlpha, 1.0); }`,
});
const points = new THREE.Points(geo, mat); points.frustumCulled = false; scene.add(points);

/* background stars: white with a few red */
{
  const n = mobile ? 1600 : 4200, a = new Float32Array(n * 3), cl = new Float32Array(n * 3), sz = new Float32Array(n);
  for (let i = 0; i < n; i++) { a.set(onSphere(40 + R() * 60), i * 3); cl.set(R() < 0.08 ? [0.9, 0, 0.012] : [1, 0.96, 0.93], i * 3); sz[i] = 0.5 + R() * R() * 2.2; }
  const g = new THREE.BufferGeometry(); buf(g, 'position', a, 3); buf(g, 'aC', cl, 3); buf(g, 'aSz', sz, 1);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { uPR: mat.uniforms.uPR, uDim: { value: 1 }, T: mat.uniforms.T },
    vertexShader: `attribute vec3 aC; attribute float aSz; uniform float uPR, uDim, T; varying vec3 vC; varying float vA;
      void main(){ vC = aC; vA = (0.45 + 0.25 * sin(T * 1.3 + position.x)) * uDim; gl_PointSize = aSz * 1.6 * uPR; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vC; varying float vA; void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c, c); if (d > 0.25) discard; gl_FragColor = vec4(vC * exp(-d * 16.0) * vA, 1.0); }` });
  var stars = new THREE.Points(g, m); stars.frustumCulled = false; scene.add(stars);
}

/* ---------- camera keys by stage value T (0..4): position, target, fov, screen shift; m: mobile ---------- */
const BHC = new THREE.Vector3(0, 0, 0);
const KEYS = VAR === 'a' ? [
  { T: 0.0, p: [0, 1.0, 6.6], t: [0, 0, 0], f: 40, s: [0.36, 0.02], m: { p: [0, 1.6, 13], s: [0, 0.46] } },
  { T: 1.0, p: [0, 0.6, 8.4], t: [0, 0, 0], f: 40, s: [0.0, 0.05], m: { p: [0, 0.8, 13], s: [0, 0.12] } },
  { T: 2.0, p: [0, 0.4, 9.6], t: [0, 0, 0], f: 40, s: [-0.32, 0.02], m: { p: [0, 0.6, 14.5], s: [0, 0.24] } },
  { T: 3.0, p: [0, 6.0, 15.0], t: [0, -0.4, 0], f: 42, s: [-0.44, 0.02], m: { p: [0, 8, 21], s: [0, 0.18] } },
  { T: 3.55, p: [-1.0, 5.0, 13.6], t: [0, -0.3, 0], f: 42, s: [-0.46, 0.02], m: { p: [-1, 7, 19], s: [0, 0.2] } },
  { T: 4.0, p: [0, 0, 11], t: [0, 0, 0], f: 40, s: [0, -0.05], m: { p: [0, 0, 12.5], s: [0, 0.06] } },
] : [
  { T: 0.0, p: [0, 0, 9.5], t: [0, 0, 0], f: 40, s: [0.3, 0.0], m: { p: [0, 0, 12.5], s: [0, 0.22] } },
  { T: 1.0, p: [0, 0.2, 10.5], t: [0, 0, 0], f: 40, s: [0.28, 0.0], m: { p: [0, 0.3, 14], s: [0, 0.26] } },
  { T: 2.0, p: [0, 3.6, 11.5], t: [0, 0.6, 0], f: 40, s: [0.42, 0.02], m: { p: [0, 3.8, 15.5], s: [0, 0.2] } },
  { T: 2.5, p: [0, 3.4, 11.2], t: [0, 0.5, 0], f: 40, s: [0.42, 0.02], m: { p: [0, 3.6, 15.5], s: [0, 0.2] } },
  { T: 3.0, p: [0, 0.6, 10.5], t: [0, 0, 0], f: 40, s: [-0.3, 0.0], m: { p: [0, 0.6, 15], s: [0, 0.14] } },
  { T: 4.0, p: [0, 0, 11], t: [0, 0, 0], f: 40, s: [0, -0.05], m: { p: [0, 0, 12.5], s: [0, 0.06] } },
];
KEYS.forEach(k => { if (mobile && k.m) Object.assign(k, k.m); });
const cr = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
function camAt(T, out) {
  let i = 0; while (i < KEYS.length - 2 && T > KEYS[i + 1].T) i++;
  const k1 = KEYS[i], k2 = KEYS[i + 1], k0 = KEYS[Math.max(0, i - 1)], k3 = KEYS[Math.min(KEYS.length - 1, i + 2)], u = clamp((T - k1.T) / (k2.T - k1.T));
  const v = f => cr(f(k0), f(k1), f(k2), f(k3), u);
  for (let j = 0; j < 3; j++) { out.p[j] = v(k => k.p[j]); out.t[j] = v(k => k.t[j]); }
  out.f = v(k => k.f); out.sx = v(k => k.s[0]); out.sy = v(k => k.s[1]); return out;
}
const EXPO = VAR === 'a' ? [[0, .9], [1, 1], [2, .9], [3, .85], [4, 1]] : [[0, 1], [1, .9], [2, .85], [3, .9], [4, 1]];
const expoAt = T => { for (let i = 1; i < EXPO.length; i++) if (T <= EXPO[i][0]) { const [a, x] = EXPO[i - 1], [b, y] = EXPO[i]; return x + (y - x) * ss(a, b, T); } return 1; };

/* ---------- story timeline (vh of scroll per stage) and panels ---------- */
const story = document.getElementById('story');
const SV = VAR === 'a' ? [70, 60, 105, 125, 110] : [70, 105, 130, 70, 110];
const S0 = SV.map((_, i) => SV.slice(0, i).reduce((a, b) => a + b, 0));
const LAST = SV.length - 1;
story.style.height = `calc(${SV.reduce((a, b) => a + b, 0)}svh + 100svh)`;
const panels = [...document.querySelectorAll('#story .panel')], PS = panels.map(el => +el.dataset.s);
const WIN = PS.map(i => { const L = SV[i]; return i === 0 ? [-1, 0, 56, 72] : i === LAST ? [S0[i] + 26, S0[i] + 38, S0[i] + L - 10, S0[i] + L - 1] : [S0[i] + 28, S0[i] + 40, S0[i] + L - 18, S0[i] + L - 5]; });
const hdr = document.getElementById('hdr'), navLogo = document.querySelector('#hdr .logo'), skip = document.getElementById('skip');
let yvh = 0, post = 0;
function readScroll() {
  const r = story.getBoundingClientRect(), len = story.offsetHeight - innerHeight;
  yvh = clamp(-r.top, 0, len) / innerHeight * 100; post = Math.max(0, (-r.top - len) / innerHeight);
  hdr.classList.toggle('solid', -r.top > len + innerHeight * 0.3);
}
addEventListener('scroll', readScroll, { passive: true }); readScroll();
const tOf = y => { for (let i = 0; i < SV.length; i++) if (y < S0[i] + SV[i]) return i + (y - S0[i]) / SV[i]; return SV.length; };
const stageOf = T => T < 1 ? 0 : Math.min(LAST, Math.floor(T) - 1 + ss(0.0, 0.36, T % 1));   // stage k shows shape k: it forms in the first 36%, then holds

/* ---------- quality: tiers, adaptive step-down, poster fallback ---------- */
const poster = document.getElementById('poster'), posterImgs = poster ? [...poster.querySelectorAll('picture')] : [];
function applyTier(t) {
  tier = t; DPR = Math.min(devicePixelRatio || 1, TIERS[t].dpr); mat.uniforms.uPR.value = DPR;
  renderer.setPixelRatio(DPR); composer.setPixelRatio(DPR); composer.setSize(innerWidth, innerHeight);
  const k = TIERS[t].k; geo.setDrawRange(0, Math.floor(N * k)); mat.uniforms.uNorm.value = Math.pow(1 / k, 0.8);   // fewer points, each a little brighter
}
applyTier(tier);
function posterTheme() {   // light theme uses posters/light/
  if (!poster) return; const lt = isLight();
  poster.querySelectorAll('img,source').forEach(n => { const k = n.tagName === 'IMG' ? 'src' : 'srcset', v = n.getAttribute(k).replace('posters/light/', 'posters/');
    n.setAttribute(k, lt ? v.replace('posters/', 'posters/light/') : v); });
}
document.addEventListener('ronna:theme', () => { if (posterMode) posterTheme(); });
function enterPoster() { posterTheme(); posterMode = true; canvas.style.visibility = 'hidden'; if (poster) poster.hidden = false; document.documentElement.classList.add('poster'); }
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
const cam = { p: [0, 0, 0], t: [0, 0, 0] }, v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
const clock = new THREE.Clock();
const fixedT = params.has('t') ? +params.get('t') : null;
let Tcur = tOf(yvh), simT = 0, drawn = false;
function frame() {
  const rawDt = clock.getDelta(); watchPerf(rawDt);
  const dt = Math.min(rawDt, 0.05); if (!reduce) simT += dt;
  let Tt = fixedT ?? tOf(yvh); if (reduce) Tt = Math.min(LAST, Math.floor(Tt)) + 0.7;   // each stage held at the moment its still picture shows
  Tcur += (Tt - Tcur) * (reduce || fixedT !== null ? 1 : 1 - Math.exp(-dt * 6));
  const T = clamp(Tcur, 0, SV.length - 0.001), u = mat.uniforms;

  /* panels */
  const yv = fixedT !== null ? S0[Math.min(LAST, Math.floor(fixedT))] + SV[Math.min(LAST, Math.floor(fixedT))] * (fixedT % 1) : yvh;
  panels.forEach((el, k) => {
    const i = PS[k], [a, b, c, d] = WIN[k], e = i === 0 ? 1 : ss(a, b, yv), l = Math.min(1, ss(c, d, yv) + (i === LAST ? ss(0, 0.1, post) : 0)), o = e * (1 - l);
    el.style.visibility = o < 0.002 ? 'hidden' : 'visible'; el.classList.toggle('live', o > 0.5);
    el.style.opacity = o.toFixed(3); el.style.transform = reduce ? '' : `translateY(${((i === 0 ? -l * 40 : (1 - e) * 26 - l * 26)).toFixed(1)}px)`;
  });
  const heroO = 1 - ss(WIN[0][2], WIN[0][3], yv), formed = ss(LAST + 0.1, LAST + 0.36, T);
  if (navLogo) navLogo.classList.toggle('off', heroO > 0.02 || (formed > 0.3 && post < 0.6));
  if (skip) skip.classList.toggle('gone', post > 0.02);

  /* stage, camera */
  u.T.value = simT; u.uStage.value = fixedT !== null ? stageOf(fixedT) : stageOf(T);
  const pointStage = SLOTS.indexOf('point');
  u.uPulse.value = reduce ? 0 : (0.5 + 0.5 * Math.sin(simT * 2.2)) * Math.max(0, 1 - Math.abs(u.uStage.value - pointStage) * 3);
  const li = SLOTS.indexOf('layers'); u.uSplit.value = li < 0 ? 1 : 1 + 0.55 * ss(li - 0.1, li + 0.25, u.uStage.value) * (1 - ss(li + 0.45, li + 0.8, u.uStage.value));
  camAt(u.uStage.value, cam);
  mouse.sx += (mouse.x - mouse.sx) * 0.04; mouse.sy += (mouse.y - mouse.sy) * 0.04;
  const still = u.uStage.value > LAST - 0.3 ? 0 : 1;
  camera.position.set(cam.p[0] + mouse.sx * 0.7 * still, cam.p[1] - mouse.sy * 0.45 * still + post * 1.2, cam.p[2] + post * 1.5);
  camera.lookAt(cam.t[0], cam.t[1] - post * 0.6, cam.t[2]); camera.fov = cam.f; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8] = -cam.sx; camera.projectionMatrix.elements[9] = -cam.sy; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  camera.updateMatrixWorld();
  u.uCR.value.setFromMatrixColumn(camera.matrixWorld, 0); u.uCU.value.setFromMatrixColumn(camera.matrixWorld, 1);
  if (stars) stars.rotation.y = simT * 0.006 + T * 0.05;

  /* black hole shadow (A): page black inside, fades as the hole collapses into the point */
  const bhOn = SLOTS[0] === 'bh' ? 1 - ss(0.05, 0.55, u.uStage.value) : 0;
  if (bhOn > 0.001) {
    v1.copy(BHC).project(camera); v2.copy(BHC).addScaledVector(u.uCR.value, u.uRs.value).project(camera);
    shadowPass.uniforms.uC.value.set(v1.x * 0.5 + 0.5, v1.y * 0.5 + 0.5); shadowPass.uniforms.uR.value = Math.abs(v2.x - v1.x) * 0.5 * (innerWidth / innerHeight) * bhOn;
    shadowPass.uniforms.uAsp.value = innerWidth / innerHeight;
  } else shadowPass.uniforms.uR.value = 0;

  const light = isLight(); inkPass.enabled = light;
  { const a = inkPass.uniforms, b = shadowPass.uniforms; a.uC.value.copy(b.uC.value); a.uR.value = b.uR.value; a.uAsp.value = b.uAsp.value;
    a.uKw.value = (mobile ? 4.4 : 3.2) * (1 + 0.8 * formed); }
  bloom.strength = light ? 0.28 * (1 - 0.6 * formed) : 0.8;
  u.uWg.value = light ? 1.9 : 1.15;
  u.uDim.value = expoAt(u.uStage.value) * (1 - 0.62 * ss(0.2, 1.4, post));
  stars.material.uniforms.uDim.value = 1 - 0.5 * formed;

  if (!posterMode) { composer.render(); if (!drawn) { drawn = true; document.documentElement.classList.add('gl-on'); } }
  else posterImgs.forEach((im, i) => { im.style.opacity = Math.max(0, 1 - Math.abs(clamp(T, 0.7, LAST + 0.7) - (i + 0.7)) * 1.6).toFixed(3); });
  requestAnimationFrame(frame);
}
renderer.compile(scene, camera);
requestAnimationFrame(frame);
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); readScroll(); });
if (!reduce && !mobile && !params.has('nolenis')) {
  import('lenis').then(({ default: Lenis }) => {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true }); window.__lenis = lenis;
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1) { e.preventDefault(); lenis.scrollTo(id, { duration: 1.8 }); } }));
  }).catch(() => {});
}
window.__ronna = { renderer, camera, mat, SLOTS, tOf: () => Tcur };
