/* Ufq (owner, 2026-12-22, after a black-hole reel he liked): a river of light runs round a black hole; scroll takes the camera down to the
   river, then only a thin ring is left with the words inside it, and the ring becomes the "o" of Ronna. Own scene, own ending, own words.
   Light really bends here: every pixel follows a ray round the hole. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
const Q = new URLSearchParams(location.search), pin = Q.get('p'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl = x => x < 0 ? 0 : x > 1 ? 1 : x, sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const cv = document.getElementById('cv'), stage = document.getElementById('stage'), story = document.getElementById('story'), boot = document.getElementById('boot'), bootDone = () => boot && boot.classList.add('done');
let R3; try { R3 = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); } catch (e) { document.documentElement.classList.add('no-gl'); bootDone(); throw e; }
R3.toneMapping = THREE.ACESFilmicToneMapping; R3.toneMappingExposure = 1.15;
const U = { uT: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uEye: { value: new THREE.Vector3() }, uMat: { value: new THREE.Matrix3() }, uTan: { value: .4 }, uSh: { value: new THREE.Vector2() }, uDisk: { value: 1 }, uHole: { value: 1 }, uRing: { value: new THREE.Vector4(0, 0, .6, .004) }, uRk: { value: 0 }, uFlat: { value: 0 }, uIn: { value: 0 }, uFilm: { value: 0 }, uFine: { value: 1 }, uZone: { value: new THREE.Vector4(0, 0, 1, 1) }, uZk: { value: 0 } };
const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: `
  uniform float uFine, uFilm, uT, uTan, uDisk, uHole, uRk, uFlat, uIn; uniform vec2 uRes, uSh; uniform vec3 uEye; uniform mat3 uMat; uniform vec4 uRing, uZone; uniform float uZk;
  float h3(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fil(float r, float a, float rot){ float b = a + rot; vec2 c = vec2(cos(b), sin(b)); float lr = r + .22 * n3(vec3(c * 1.7, r * .7));
    float x = n3(vec3(c * 1.5, lr * 4.)) * .5 + n3(vec3(c * 2.6 + 7., lr * 11.)) * .3 + mix(.5, n3(vec3(c * 4. + 3., lr * 27.)), uFine) * .2, y = n3(vec3(c * 2.2 + 11., lr * mix(9., 17., uFine)));
    return pow(smoothstep(.3, .86, x), mix(2.7, 1.5, uFilm)) * 1.25 + pow(1. - abs(y * 2. - 1.), 10.) * mix(.75, .3, uFilm); }
  vec4 disk(vec3 p, float r){
    float a = atan(p.z, p.x), w = 1.5 / pow(r, 1.5), P = 26., t1 = mod(uT, P), t2 = mod(uT + P * .5, P), k = abs(t1 / P * 2. - 1.);
    float s = mix(fil(r, a, w * (t1 - P * .5)), fil(r, a, w * (t2 - P * .5)), k);
    float side = smoothstep(2.2, -5.2, p.x - .1 * p.z) * (1. - uFilm), left = smoothstep(4., -4., p.x);                                   // blue river on the left, gold on the right
    float outer = mix(mix(9.5, 13., uFilm), 17., side), env = smoothstep(2.35, 3., r) * pow(max(0., 1. - (r - 2.4) / (outer - 2.4)), 1.35);
    vec3 gold = mix(mix(vec3(1., .5, .2), vec3(1., .4, .12), uFilm), vec3(1., .82, .58), smoothstep(8., 2.6, r)), blue = mix(vec3(.1, .34, 1.), vec3(.62, .82, 1.), smoothstep(9., 2.8, r)); vec3 c = mix(gold, blue, side * .94);
    float hot = 1. + 1.1 * exp(-(r - 2.5) * 1.3); return vec4(c * (s * mix(1.45, .95, smoothstep(9., 17., uFine * 17.)) + mix(.012, .09, uFilm)) * env * hot * uDisk * mix(1., 1.55, side) * mix(1., mix(.75, 1.5, left), uFilm), clamp((s * .62 + .05) * env, 0., .9) * uDisk); }
  void main(){
    vec2 px = (gl_FragCoord.xy / uRes * 2. - 1.), q = px - uSh * 2.; float asp = uRes.x / uRes.y; vec3 col = vec3(0.); float T = 1.;
    if (uHole > .003) {
      vec3 rd = normalize(uMat * vec3(q.x * asp * uTan, q.y * uTan, -1.)), p = uEye, v = rd; vec3 L = cross(p, v); float h2 = dot(L, L), mr = 99.; bool cap = false;
      float jump = max(0., -dot(p, v) - 19.); p += v * jump;
      for (int i = 0; i < 130; i++) { float r2 = dot(p, p), r = sqrt(r2); mr = min(mr, r); if (r < 1.02) { cap = true; break; } if (r > 24. && dot(p, v) > 0.) break;
        float dt = clamp(r * .1, .05, 1.1); if (abs(p.y) < .8 && r > 2.) dt = min(dt, max(.07, abs(p.y) * .8 + .06)); vec3 ac = -1.5 * h2 * p / (r2 * r2 * r); v += ac * dt; vec3 np = p + v * dt;
        if (p.y * np.y < 0.) { vec3 hit = mix(p, np, p.y / (p.y - np.y)); float hr = length(hit); if (hr > 2.3 && hr < 17.) { vec4 d = disk(hit, hr); col += d.rgb * T; T *= 1. - d.a; if (T < .02) break; } } p = np; }
      if (!cap) { vec3 d = normalize(v) * 190.; vec3 id = floor(d); float st = h3(id); if (st > .9985) { vec3 f = fract(d) - .5; col += T * vec3(.85, .9, 1.) * exp(-dot(f, f) * 26.) * (.25 + h3(id + 3.)) * .9; }
        float b = sqrt(h2), e = max(0., b - 2.598), g = exp(-e * 17.) * 2.2 + exp(-e * 4.2) * .42 + exp(-e * 1.3) * .05;   // the thin ring hugging the shadow
        vec3 rc = mix(vec3(1., .72, .4), mix(vec3(1., .66, .36), vec3(.75, .84, 1.), smoothstep(.15, -.5, q.x) * (1. - uFilm) * .7), smoothstep(0., .5, e)); col += T * rc * g * uDisk; }
      col *= uHole; }
    if (uRk > .003) { vec2 d = vec2((px.x - uRing.x) * asp, px.y - uRing.y); float r = length(d), e = max(0., abs(r - uRing.z) - uRing.w), an = atan(d.y, d.x), li = mix(.5 + .5 * sin(an * 1. + 2.4 + uT * .25), 1., uFlat); float aa = 1.6 / uRes.y;
      float core = 1. - smoothstep(0., aa * 2., e); vec3 rc = mix(mix(vec3(.42, .6, 1.), vec3(1.), .55), vec3(.93, .92, .9), uFlat); float gl = exp(-e * 34.) * .5 + exp(-e * 8.) * .13; gl *= mix(1., .25, uFlat);
      col += uRk * (rc * core * mix(.7 + 1.5 * li, .95, uFlat) + vec3(.2, .42, 1.) * gl * (.35 + li)); }
    vec2 zd = (px - uZone.xy) / uZone.zw; zd *= zd; col *= mix(1., .16 + .84 * smoothstep(.75, 1.7, sqrt(sqrt(zd.x * zd.x + zd.y * zd.y))), uZk);
    gl_FragColor = vec4(col * uIn, 1.); }` });
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(), tri = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); tri.frustumCulled = false; scene.add(tri);
const comp = new EffectComposer(R3); comp.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .2, .5, .72); comp.addPass(bloom); comp.addPass(new OutputPass());

/* two colours to compare: 0 = blue river + gold (the reel), 1 = all gold (the film). ?rang=oltin; the switch is only for choosing */
let film = Q.get('rang') === 'kok' ? 0 : 1;   // gold, as in the film; ?tanlov shows the switch U.uFilm.value = film;
if (Q.has('tanlov')) { const b = document.createElement('div'); b.className = 'rang'; b.innerHTML = "<button type=button>Ko'k-oltin</button><button type=button>Oltin</button>"; const bs = [...b.children], on = () => bs.forEach((x, i) => x.setAttribute('aria-pressed', i === film)); bs.forEach((x, i) => x.onclick = () => { film = i; on(); }); on(); stage.appendChild(b); }
/* f, distance, height angle (deg), turn (deg), look aside x, look up y, lens (tan), picture shift x, y */
const K = [[0, 17, 2.6, 0, 0, 0, .42, .2, .02], [.16, 15.4, 2.9, 3, 0, 0, .4, .2, 0], [.3, 11, 5.2, 10, -1.4, .1, .4, .24, .04], [.44, 9, 7, 18, -1.8, .2, .39, .22, .06], [.55, 11, 2.6, 5, 0, 0, .34, .02, 0], [.62, 13, 1, 0, 0, 0, .3, 0, 0], [1, 13, 1, 0, 0, 0, .3, 0, 0]];
const at = f => { let i = 0; while (i < K.length - 2 && f > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], t = sm(a[0], b[0], f); return a.map((x, j) => x + (b[j] - x) * t); };

/* ---------- words: one stage of text per stage of the picture ---------- */
const eOut = x => 1 - Math.pow(1 - x, 3), eIn = x => x * x * x;
const STG = [...document.querySelectorAll('.stg')].map(el => ({ el, w: el.dataset.w.split(',').map(Number), fx: el.dataset.fx, lns: [...el.querySelectorAll('.ln')], vis: null, key: '' }));
function line(fx, i, n, e, x) { const st = .32, span = 1 + st * (n - 1), ei = cl(e * span - st * i), xi = cl(x * span - st * i); if (RM) return ['', ei * (1 - xi)]; const k = 1 - eOut(ei), o = eIn(xi), mid = i - (n - 1) / 2; let tx = 0, ty = 0, sx = 1;
  if (fx === 'flow') { tx = -90 * k + 220 * o; } else if (fx === 'speed') { tx = 300 * k - 420 * o; sx = 1 + .6 * k + .7 * o; } else if (fx === 'gather') { ty = mid * 90 * k - mid * 20 * o; tx = -120 * k - 90 * o; } else ty = 26 * k;
  return [`translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${sx.toFixed(3)},1)`, ei * (1 - o)]; }
function zones() { const B = stage.getBoundingClientRect(); for (const S of STG) { const keep = S.lns.map(l => l.style.transform); S.lns.forEach(l => l.style.transform = 'none'); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const rg = document.createRange();
  S.el.querySelectorAll('h1,h2,.sub').forEach(e => { rg.selectNodeContents(e); for (const r of rg.getClientRects()) { if (r.width < 2) continue; x0 = Math.min(x0, r.left); x1 = Math.max(x1, r.right); y0 = Math.min(y0, r.top); y1 = Math.max(y1, r.bottom); } }); S.lns.forEach((l, i) => l.style.transform = keep[i]);
  S.z = [((x0 + x1) / 2 - B.left) / B.width * 2 - 1, 1 - ((y0 + y1) / 2 - B.top) / B.height * 2, (x1 - x0) / B.width + .02, (y1 - y0) / B.height + .03]; } }
let t0 = 0, zoneK = 0;
function words(f, now) { let zk = 0; if (!t0) t0 = now; const intro = RM ? 1 : cl((now - t0) / 1500);
  for (const S of STG) { const [a, b, c, d] = S.w, e = a < 0 ? intro : cl((f - a) / (b - a)), x = cl((f - c) / (d - c)), key = e.toFixed(3) + x.toFixed(3); { const o = Math.min(1, e * 1.6) * (1 - x); if (o > zk && S.z) { zk = o; U.uZone.value.set(...S.z); } } if (key === S.key) continue; S.key = key; let any = false;
    S.lns.forEach((ln, i) => { const [t, o] = line(S.fx, i, S.lns.length, e, x); ln.style.opacity = o.toFixed(3); ln.style.transform = t; if (o > .01) any = true; }); if (any !== S.vis) { S.vis = any; S.el.style.visibility = any ? 'visible' : 'hidden'; } S.el.classList.toggle('live', any && e > .9 && x < .1); } zoneK = zk * (f > .8 ? .0 : 1); }



/* the word that the ring completes */
const word = document.createElement('div'); word.className = 'ufq-word'; word.setAttribute('role', 'img'); word.setAttribute('aria-label', 'Ronna');
word.innerHTML = '<svg viewBox="0 0 480 120" aria-hidden="true"><rect class="uw" width="12" height="120" fill="#E10014"/><g fill="#F2F1EE"><path class="uw" d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path class="uw" d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="#F2F1EE" stroke-width="15"><path class="uw" d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path class="uw" d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><g class="uw"><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></g></svg>'; stage.appendChild(word); const uw = [...word.querySelectorAll('.uw')];
let W_ = 1, H_ = 1, asp = 1, top = 0, len = 1, q01 = 1, O = [0, 0, .1, .02], pos = 0, last = 0, vis = true, n = 0, slow = 0, start = 0, mx = 0, my = 0, ex = 0, ey = 0;
function measure() { top = story.getBoundingClientRect().top + scrollY; len = Math.max(1, story.offsetHeight - innerHeight); }
function size() { const r = stage.getBoundingClientRect(); W_ = r.width; H_ = r.height; asp = W_ / H_; const pr = Math.min(devicePixelRatio || 1, 1.25) * q01 * (asp < 1 ? .9 : 1); R3.setPixelRatio(pr); R3.setSize(W_, H_, false); comp.setPixelRatio(pr); comp.setSize(W_, H_); const b = R3.getDrawingBufferSize(new THREE.Vector2()); U.uRes.value.copy(b);
  const w = word.getBoundingClientRect(), s = w.width / 480; O = [((w.left - r.left + 168 * s) / W_) * 2 - 1, 1 - ((w.top - r.top + 78 * s) / H_) * 2, 34.5 * s / H_ * 2, 7.5 * s / H_ * 2]; measure(); zones(); }
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
new IntersectionObserver(([e]) => { vis = e.isIntersecting; last = 0; }).observe(story);
const M4 = new THREE.Matrix4(), eye = U.uEye.value, look = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
function frame(now) {
  requestAnimationFrame(frame); if (!vis || document.hidden) return; const raw = last ? (now - last) / 1000 : 1 / 60, dt = Math.min(.05, raw); last = now; if (!start) start = now; if (!RM) U.uT.value += dt;
  const tg = pin !== null ? +pin : cl((scrollY - top) / len); pos = RM || pin !== null ? tg : pos + (tg - pos) * (1 - Math.exp(-dt * 6)); if (Math.abs(tg - pos) < 1e-5) pos = tg; const f = pos, c = at(f); ex += (mx - ex) * dt * 2.5; ey += (my - ey) * dt * 2.5; const am = RM ? 0 : 1 - sm(.5, .6, f);
  const el = (c[2] + ey * 3 * am) * Math.PI / 180, az = (c[3] + ex * 7 * am + (RM ? 0 : Math.sin(now * .00013) * 2 * am)) * Math.PI / 180, D = c[1] * (asp < 1 ? 1.5 : 1); eye.set(Math.sin(az) * Math.cos(el) * D, Math.sin(el) * D, Math.cos(az) * Math.cos(el) * D); look.set(c[4], c[5], 0); M4.lookAt(eye, look, up); U.uMat.value.setFromMatrix4(M4); if (!RM) { const rl = -.055 * am; const e = U.uMat.value.elements, C = Math.cos(rl), S = Math.sin(rl); for (let j = 0; j < 3; j++) { const a = e[j], b = e[3 + j]; e[j] = a * C + b * S; e[3 + j] = b * C - a * S; } }
  U.uTan.value = c[6]; U.uFine.value = cl((17 - c[1]) / 6); U.uSh.value.set(asp > 1 ? c[7] : 0, asp > 1 ? c[8] : .16);
  const gone = sm(.47, .57, f), rk = sm(.5, .58, f), o = sm(.74, .85, f), R0 = asp > 1 ? .66 : .84 * asp; U.uDisk.value = 1 - gone; U.uHole.value = 1 - sm(.53, .6, f); U.uRk.value = rk; U.uFlat.value = sm(.79, .87, f);
  const big = R0 * (1.35 - .35 * rk) * (1 + (RM ? 0 : .006 * Math.sin(now * .001))); U.uRing.value.set(O[0] * o, (asp > 1 ? -.02 : 0) * (1 - o) + O[1] * o, big + (O[2] - big) * o, .003 + (O[3] - .003) * sm(.78, .86, f)); U.uIn.value = RM ? 1 : cl((now - start) / 1400);
  uw.forEach((e, i) => { const k = sm(.83 + i * .014, .88 + i * .014, f); e.style.opacity = k; e.style.transform = `translateY(${((1 - k) * 14).toFixed(2)}px)`; });
  comp.render(dt); words(f, now); if (window.RonnaYulduz) RonnaYulduz.frame(f, now, dt, W_ / 2, H_ / 2, 0); U.uZk.value = f < .5 ? zoneK : 0; U.uFilm.value += (film - U.uFilm.value) * (RM ? 1 : 1 - Math.exp(-dt * 4)); if (n++ === 1) bootDone();
  if (n > 50 && pin === null) { slow += ((raw > .024 ? 1 : 0) - slow) * .04; if (slow > .55 && n % 40 === 0 && q01 > .45) { q01 -= .15; size(); slow = 0; } }
}
size(); addEventListener('resize', size); document.addEventListener('ronna:body-ready', measure); requestAnimationFrame(frame); setTimeout(bootDone, 6000); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vis = false; });
window.__signal = () => ({ shakl: 'ufq', pos: +pos.toFixed(3), quality: q01, gl: true });
