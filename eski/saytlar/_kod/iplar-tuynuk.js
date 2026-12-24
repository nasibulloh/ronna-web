/* Signal (owner, 2026-12-22: "the R was drawn differently before"): the first Signal's living threads of light, brought back.
   Threads flow -> fall into a vortex -> part into four streams -> the red ones bend into the stem of the R, the white ones draw its body.
   Source: ~/ronna/concepts/c-signal (kept as it was). New here: today's words, no cut edges, the R stays on screen, dashes dim behind text. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
const Q = new URLSearchParams(location.search), pin = Q.get('p'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = matchMedia('(max-width: 760px)').matches || matchMedia('(pointer: coarse)').matches;
const N_RIBBONS = MOBILE ? 200 : 440, SEGS = MOBILE ? 96 : 150, ATLAS = 2048, ROWS = 64, ROW_H = ATLAS / ROWS;
const cl = x => x < 0 ? 0 : x > 1 ? 1 : x, ss = x => x * x * (3 - 2 * x), clamp01 = cl, sm = (a, b, x) => ss(cl((x - a) / (b - a)));
const band = (x, a, b, c, d) => x < a || x > d ? 0 : x < b ? ss(cl((x - a) / (b - a))) : x <= c ? 1 : 1 - ss(cl((x - c) / (d - c)));
const CODE = ["buyurtma qabul qilindi", "to'lov tushdi", "hisobot tayyor", "mijozga javob yuborildi", "ombor qoldig'i yangilandi", "kuryer yo'lga chiqdi", "ariza ko'rib chiqildi", "shartnoma imzolandi", "xodimga vazifa berildi", "yangi mijoz qo'shildi", "navbat yangilandi", "chek yuborildi", "savolga javob topildi", "hujjat o'qildi", "tizim ishlayapti", "zaxira nusxa olindi", "eslatma yuborildi", "narx yangilandi", "bron tasdiqlandi", "dars jadvali tayyor"];
const KW = new Set(['tayyor', 'tasdiqlandi', 'tushdi', 'ishlayapti', 'imzolandi', 'topildi']);
function buildAtlas(){
  const cv = document.createElement('canvas'); cv.width = cv.height = ATLAS;
  const g = cv.getContext('2d');
  g.clearRect(0,0,ATLAS,ATLAS);
  const FS = 19;
  g.font = `500 ${FS}px "JetBrains Mono", ui-monospace, Menlo, monospace`;
  g.textBaseline = 'middle';
  const rx = /(\/\/.*$)|("[^"]*")|(@[A-Za-z]+)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$']*)|(\s+)|([^\sA-Za-z_$\d"@\/]+|\/)/g;
  let li = Math.floor(Math.random()*CODE.length);
  for(let r=0;r<ROWS;r++){
    let x = 8 + Math.random()*30; const y = r*ROW_H + ROW_H/2 + 1;
    while(x < ATLAS){
      const line = CODE[li++ % CODE.length]; let m; rx.lastIndex = 0;
      while((m = rx.exec(line)) !== null){
        const tok = m[0]; let col, a = 0.92;
        if(m[1]){ col = '#00ff00'; a = 0.42; }               // comment: dim
        else if(m[2]){ col = '#80ff80'; a = 0.95; }          // string: mint
        else if(m[3]){ col = '#ffffff'; a = 0.95; }          // annotation: white
        else if(m[4]){ col = '#80ff80'; a = 0.95; }          // number: mint
        else if(m[5]){ col = KW.has(tok) ? '#ffffff' : '#00ff00'; a = KW.has(tok) ? 1 : 0.8; }
        else { col = '#00ff00'; a = 0.55; }
        if(!m[6]){ g.globalAlpha = a; g.fillStyle = col; g.fillText(tok, x, y); }
        x += g.measureText(tok).width;
        if(x > ATLAS) break;
      }
      x += FS * 2.4;
    }
  }
  g.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true; tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

const LOGO_SAMPLES = 256;
// <html data-belgi="soz">: the threads draw the whole word with Galaktika's moon-rim "o" instead of the R (owner, 2026-12-23)
const NUR = document.documentElement.hasAttribute('data-nur');   // the finished word keeps its glow and breathes softly (owner, 2026-12-24)
const SOZ = document.documentElement.dataset.belgi === 'soz', MW = SOZ ? 480 : 104, MARK_S = SOZ ? 0.0215 : 0.042;   // mark is 104 x 120 units -> world units
// The mark is rasterised into a mask. Grey/white ribbons become horizontal scanlines across the
// bowl+leg (the fragment shader masks them to the shape); red ribbons become vertical lines that
// fill the thin red stem.
function markMask(){
  const K = 4, P = 4, c = document.createElement('canvas'); c.width = (MW + 2*P)*K; c.height = (120 + 2*P)*K;
  const g = c.getContext('2d'); g.setTransform(K,0,0,K,P*K,P*K); g.fillStyle = '#fff';
  g.fill(new Path2D('M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z'));
  g.fill(new Path2D('M50 60H76L104 120H76Z'));
  g.fillRect(-0.4, 0, 12.8, 120);
  if (SOZ) {
    const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const h = o.getContext('2d'); h.setTransform(K,0,0,K,P*K,P*K);
    const gr = h.createLinearGradient(126,36,210,120); gr.addColorStop(0,'#fff'); gr.addColorStop(.5,'rgba(255,255,255,.95)'); gr.addColorStop(.85,'rgba(255,255,255,.4)'); gr.addColorStop(1,'rgba(255,255,255,.12)');
    h.fillStyle = gr; h.beginPath(); h.arc(168,78,42,0,7); h.fill(); h.globalCompositeOperation = 'destination-out'; h.fillStyle = '#000'; h.beginPath(); h.arc(175.5,85.5,37,0,7); h.fill();
    g.save(); g.setTransform(1,0,0,1,0,0); g.drawImage(o,0,0); g.restore();
    g.strokeStyle = '#fff'; g.lineWidth = 15; for (const d of ['M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120','M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120','M472.5 36V120']) g.stroke(new Path2D(d)); g.beginPath(); g.arc(438,78,34.5,0,7); g.stroke();
  }
  const tex = new THREE.CanvasTexture(c); tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const toW = (x,y) => [(x-MW/2)*MARK_S, -(y-60)*MARK_S];
  const [x0,y1] = toW(-P,-P), [x1,y0] = toW(MW+P, 120+P);
  return { tex, box: new THREE.Vector4(x0,y0,x1,y1),
    line:(red, f) => red ? [toW(0.5 + f*11, 120), toW(0.5 + f*11, 0)] : [toW(20.5, f*120), toW(MW+.5, f*120)] };
}
function resample(pts, n){
  const seg = [0]; for(let i=1;i<pts.length;i++){ seg.push(seg[i-1] + Math.hypot(pts[i][0]-pts[i-1][0], pts[i][1]-pts[i-1][1])); }
  const L = seg[seg.length-1], out = [];
  for(let k=0;k<n;k++){
    const d = L*k/(n-1); let i = 1; while(i < seg.length-1 && seg[i] < d) i++;
    const f = (d - seg[i-1]) / Math.max(1e-6, seg[i]-seg[i-1]);
    out.push([pts[i-1][0] + (pts[i][0]-pts[i-1][0])*f, pts[i-1][1] + (pts[i][1]-pts[i-1][1])*f]);
  }
  return {out, L};
}

const ribbonVS = /* glsl */`
uniform float uTime, uP, uMouseAmt, uLogoRows;
uniform vec3 uMouse;
uniform sampler2D uLogo;
attribute vec4 aSeed;   // randoms
attribute vec4 aInfo;   // x chan, y atlas row, z width, w text speed
attribute vec4 aLogo;   // x path row, y unused, z red flag, w path length
varying vec2 vUv; varying float vA, vSide, vT, vDepth, vChan, vSplit, vSeed, vLogo, vRed, vK3;
varying vec2 vMask, vClip; varying vec3 vG, vF; varying float vV; uniform vec4 uBox;
float k1, k2, k3, k4;

vec3 flowP(float t){
  vec4 s = aSeed;
  float x = mix(-18.0, 18.0, t);
  float spread = mix(1.2, 7.0, 0.5 + 0.5*sin(x*0.11 + s.w*1.7 + uTime*0.12));
  float y = sin(x*0.17 + uTime*0.22 + s.z*0.9)*1.5 + sin(x*0.05 - uTime*0.07 + 1.3)*1.1 + (s.x - 0.5)*spread;
  float z = (s.y - 0.5)*9.0 - 2.5 + cos(x*0.13 + s.z*2.0 + uTime*0.15)*1.2;
  return vec3(x, y - 0.4, z);
}
const float G = .6; float gL, gD, gX;
vec3 lensP(vec3 p, float two){   // where the light of this point arrives: the far side of the disc is bent over the top of the hole
  gL = 1.; float De = length(cameraPosition); vec3 d = -cameraPosition/De; float z = dot(p, d); if (z <= 0.) { gL = two > .5 ? 0. : 1.; return p; }
  vec3 pe = (p - d*z)*De/(De + z); float b = length(pe); pe /= max(b, 1e-4); float E = 2.7*G*z*De/(De + z), q = sqrt(b*b + 4.*E); q = two > .5 ? .5*(b - q) : .5*(b + q);
  gL = smoothstep(2.5*G, 2.66*G, abs(q))*(two > .5 ? smoothstep(0., .6, z)*.75 : 1.); return pe*q; }
vec3 vortexP(float t){
  vec4 s = aSeed; float D = 3. + 9.5*pow(s.x, 1.5); D += .16*sin(D*7.) + .07*sin(D*19.); D *= 1. + (1. - k1)*1.1; gD = D;
  float b = s.y*6.28318 + t*(1.1 + 2.2*s.z) + uTime*1.5*pow(3./D, 1.5) - (1. - k1)*2.6; gX = cos(b);
  vec3 p = vec3(cos(b), 0., -sin(b))*D*G; p.y = (s.z - .5)*.05*D*G; p.xy = mat2(.995, .0998, -.0998, .995)*p.xy; return lensP(p, step(.74, s.w)); }
vec3 fire(){ vec3 c = mix(vec3(1., .86, .66), vec3(1., .5, .17), smoothstep(3., 5.6, gD)); c = mix(c, vec3(.88, .1, .04), smoothstep(5., 10.5, gD)); return c*mix(.55, 1., smoothstep(3., 7., gD))*mix(.7, 1.5, smoothstep(.9, -.9, gX)); }
vec3 splitP(float t){
  vec4 s = aSeed; float c = aInfo.x;
  float x = mix(-19.0, 17.0, t);
  float laneY = (1.5 - c)*1.45 + 0.33;
  float fan = smoothstep(-15.0, -4.5, x);
  float dir = mod(c, 2.0)*2.0 - 1.0;
  float ang = s.y*6.2831 + x*0.5*dir + uTime*(0.45 + 0.3*s.w)*dir;
  float rad = (0.08 + 0.36*sqrt(s.x))*(0.25 + 0.75*fan);
  float wave = sin(x*0.2 + c*1.3 + uTime*0.45)*0.2*fan;
  return vec3(x, mix(0.0, laneY, fan) + sin(ang)*rad + wave, -2.0 + cos(ang)*rad*1.5);
}
vec3 logoP(float t){
  vec4 s = aSeed;
  float u = clamp(t, 0.0, 1.0);
  vec2 q = texture2D(uLogo, vec2(u*(${LOGO_SAMPLES-1}.0/${LOGO_SAMPLES}.0) + 0.5/${LOGO_SAMPLES}.0, (aLogo.x + 0.5)/uLogoRows)).xy;
  return vec3(q.x, q.y, (s.y - 0.5)*0.35 + sin(uTime*0.8 + s.w*6.28)*0.05);
}
vec3 posAt(float t){
  vec3 p = k1 < 1.0 ? flowP(t) : vec3(0.0);
  if (k1 > 0.0 && k2 < 1.0) p = mix(p, vortexP(t), k1);
  if (k2 > 0.0 && k3 < 1.0) p = mix(p, splitP(t), k2);
  if (k3 > 0.0) p = mix(p, logoP(t), k3);
  if (k4 > 0.0) {
    vec2 d = p.xy + (aSeed.xy - 0.5)*0.6;
    float e = k4*k4;
    p.xy += normalize(d + 1e-4)*e*(18.0 + 14.0*aSeed.z);
    p.z += e*(10.0 + 10.0*aSeed.w);
  }
  return p;
}
void main(){
  float t = position.x, side = position.y;
  float d = aSeed.w*0.05 + t*0.045;
  k1 = smoothstep(0.10, 0.31, uP - d);
  k2 = smoothstep(0.37, 0.52, uP - d);
  k3 = smoothstep(0.67, 0.81, uP - d*0.55);
  k4 = smoothstep(0.885, 0.985, uP - aSeed.w*0.02);
  float e = 0.004; gL = 1.; gD = 9.; gX = 0.;
  vec3 p = posAt(t); float gl0 = gL; vF = fire(); vV = k1*(1.0 - k2);
  vec3 tg = t < 0.99 ? posAt(t + e) - p : p - posAt(t - e);
  tg = length(tg) < 1e-6 ? vec3(1.0, 0.0, 0.0) : normalize(tg);

  // cursor field: streams part around the pointer
  vec2 dm = p.xy - uMouse.xy;
  float f = exp(-dot(dm, dm)*0.38)*uMouseAmt*(1.0 - k3)*(1.0 - k1*(1.0 - k2));
  p.xy += normalize(dm + 1e-4)*f*0.75;
  p.z += f*0.6;

  vec3 view = normalize(cameraPosition - p);
  vec3 sideV = cross(view, tg);
  sideV = length(sideV) < 1e-5 ? vec3(0.0, 1.0, 0.0) : normalize(sideV);
  float w = mix(aInfo.z, mix(0.05 + 0.02*aSeed.x, 0.07, aLogo.z)*${SOZ ? (innerWidth < innerHeight ? '0.95' : '0.74') : '1.0'}, k3)*(1.0 - 0.62*k1*(1.0 - k2));
  w *= mix(1.9, 1.0, k3); vG = vec3(0., side*w*0.5, w); p += sideV*side*w*0.5;

  float L = mix(mix(mix(36.0, 9.0 + 14.0*aSeed.x, k1), 36.0, k2), aLogo.w, k3);
  vG.x = t*L - uTime*(.25 + aInfo.w*6.)*(1. - k3) + aSeed.w*50.;
  float rowsPerUnit = 1.0/(aInfo.z*${ATLAS/ROW_H}.0);
  vUv = vec2(t*L*rowsPerUnit - uTime*aInfo.w, 1.0 - (aInfo.y + 1.0 - (side*0.5 + 0.5))/${ROWS}.0);

  float ends = smoothstep(0.0, 0.08, t)*(1.0 - smoothstep(0.86, 1.0, t)*(1.0 - k3));
  ends = mix(ends, 1.0, k3*(1.0 - k4));
  float vort = k1*(1.0 - k2);
  float gain = mix(mix(mix(0.32, 1.0, k1), 0.2, k2), 0.3, k3);
  vA = gain*ends*mix(1.0, gl0*1.15, vort)*(1.0 - 0.7*smoothstep(0.55, 1.0, k4));
  vRed = aLogo.z; vSide = side; vT = t; vChan = aInfo.x; vSplit = k2*(1.0 - k3); vSeed = aSeed.z; vLogo = k3*(1.0 - k4); vK3 = k3;
  { vec2 q = texture2D(uLogo, vec2(clamp(t,0.0,1.0)*(${LOGO_SAMPLES-1}.0/${LOGO_SAMPLES}.0) + 0.5/${LOGO_SAMPLES}.0, (aLogo.x + 0.5)/uLogoRows)).xy; vMask = (q - uBox.xy)/(uBox.zw - uBox.xy); }
  vec4 mv = viewMatrix*vec4(p, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix*mv; vClip = gl_Position.xy / max(gl_Position.w, .01);
}`;

const ribbonFS = /* glsl */`
uniform sampler2D uAtlas;
uniform float uTime, uIntensity;
uniform vec3 uWhite, uGrey, uRed;
varying vec2 vUv; varying float vA, vSide, vT, vDepth, vChan, vSplit, vSeed, vLogo, vRed, vK3;
varying vec2 vMask, vClip; varying vec3 vG, vF; varying float vV; float h2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); } uniform sampler2D uMask; uniform vec4 uZone; uniform float uZk;
const float FINE = ${SOZ ? '0.36' : '0.6'};   // the finished mark is drawn with much finer dust than the stream
float grain(float z){ float g = 0.; for (int k = 0; k < 2; k++) { float cs = (k == 0 ? .05 : .11)*z; vec2 q = vG.xy/cs, id = floor(q), fr = fract(q) - .5; float a = h2(id + float(k)*17.), b = h2(id + 3.7 + float(k)*9.), n = h2(id*1.7 + 11.); vec2 o = vec2(a - .5, b - .5)*.62; float r = (k == 0 ? .15 : .1)*(.5 + n); float d = length(fr - o); g += step(k == 0 ? .30 : .72, n)*(1. - smoothstep(0., r*1.7, d))*(.35 + 1.3*n*n)*(.72 + .28*sin(uTime*(1. + 3.*a) + b*40.)); } return g; }
void main(){
  vec4 tx = texture2D(uAtlas, vUv);
  // star dust instead of letters: soft grains scattered along the thread, two sizes
  float g = vK3 < .01 ? grain(1.) : mix(grain(1.), grain(FINE)*1.15, vK3); g *= 1. - smoothstep(.55, 1., abs(vSide))*(1. - vK3); g *= 1.9;
  // identifiers: soft grey-white, strings: red, keywords: bright white
  float tn = h2(vec2(floor(vG.x/.05), vSeed*91.)); vec3 col = mix(uGrey*1.3, uWhite, step(.45, tn)); col = mix(col, uRed*1.7, step(.8, tn));
  vec3 cc = vChan < 0.5 ? uWhite : vChan < 1.5 ? uGrey : vChan < 2.5 ? uRed*1.4 : vec3(0.95, 0.88, 0.80);
  col = mix(col, col*0.35 + cc*0.8, vSplit);
  col = mix(col, uRed*1.8 + vec3(0.12, 0.0, 0.0), vRed);
  col = mix(col, vF*(.55 + .9*tn), vV*.94);
  float pulse = pow(0.5 + 0.5*sin(vT*13.0 - uTime*2.0 + vSeed*40.0), 16.0);
  float core = 1.0 - abs(vSide);
  vec3 hi = mix(uRed*2.0, uWhite, 0.25);
  vec3 c = col*g*(0.6 + 1.2*pulse) + hi*g*pulse*0.6;
  vec3 coreCol = mix(mix(uWhite*0.6, cc, vSplit), uRed*1.5, vRed);
  c += coreCol*core*core*(0.012 + 0.06*pulse + 0.10*vLogo + 0.25*vRed*vLogo)*(1.0 - 0.75*vSplit);
  c = mix(c, col*g*1.25 + vF*core*core*.05, vV);
  c *= 1.0 + vSplit*0.6*g;
  float fog = 1.0 - smoothstep(16.0, 88.0, vDepth)*0.88;
  float nearF = smoothstep(0.5, 3.2, vDepth);
  float a = vA*fog*nearF*uIntensity*mix(1.0, 1.6, vRed);
  a *= mix(1.0, texture2D(uMask, clamp(vMask, 0.0, 1.0)).a, vK3);
  vec2 zd = (vClip - uZone.xy)/uZone.zw; zd *= zd; a *= mix(1.0, .06 + .94*smoothstep(.7, 1.5, sqrt(sqrt(zd.x*zd.x + zd.y*zd.y))), uZk);
  gl_FragColor = vec4(c*a, 1.0);
}`;


const cv = document.getElementById('cv'), stage = document.getElementById('stage'), story = document.getElementById('story'), boot = document.getElementById('boot'), bootDone = () => boot && boot.classList.add('done');
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); } catch (e) { document.documentElement.classList.add('no-gl'); bootDone(); throw e; }
let q01 = 1; const DPR = Math.min(devicePixelRatio || 1, 1.5);
renderer.setClearColor(0x000000, 1); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, .1, 300);
if (document.fonts) { await Promise.race([document.fonts.load('500 19px "JetBrains Mono"').catch(() => {}), new Promise(r => setTimeout(r, 1200))]); }
const atlas = buildAtlas(); atlas.anisotropy = renderer.capabilities.getMaxAnisotropy(); const MARK = markMask();
// logo data texture
const logoData = new Float32Array(LOGO_SAMPLES*N_RIBBONS*4);

// ribbon geometry: strip in (t, side), instanced per ribbon
const base = new THREE.InstancedBufferGeometry();
const pos = new Float32Array((SEGS+1)*2*3), idx = [];
for(let i=0;i<=SEGS;i++){ const t=i/SEGS; pos.set([t,-1,0, t,1,0], i*6); if(i<SEGS){ const a=i*2; idx.push(a,a+1,a+2, a+1,a+3,a+2); } }
base.setAttribute('position', new THREE.BufferAttribute(pos,3));
base.setIndex(idx);
const aSeed = new Float32Array(N_RIBBONS*4), aInfo = new Float32Array(N_RIBBONS*4), aLogo = new Float32Array(N_RIBBONS*4);
const rnd = (()=>{ let s = 1337; return ()=>{ s = (s*16807)%2147483647; return (s-1)/2147483646; }; })();
for(let i=0;i<N_RIBBONS;i++){
  aSeed.set([rnd(),rnd(),rnd(),rnd()], i*4);
  const w = 0.1 + Math.pow(rnd(),2.6)*0.3;
  aInfo.set([i%4, Math.floor(rnd()*ROWS), w, (0.02 + rnd()*0.08) * (0.6 + 0.12/w*0.2)], i*4);
  // ~9% of ribbons are red (brand accent); in the finale they become the red slit of the mark
  const red = i % 11 === 0;
  const nA = Math.ceil(N_RIBBONS/11), row = red ? (i/11)/nA : (i - Math.floor(i/11) - 1)/(N_RIBBONS - nA);
  const line = resample(MARK.line(red, Math.min(0.999, Math.max(0.001, row + (rnd()-0.5)*3/N_RIBBONS))), LOGO_SAMPLES);
  line.out.forEach(([x,y],k)=>{ const o = (i*LOGO_SAMPLES + k)*4; logoData[o]=x; logoData[o+1]=y; logoData[o+3]=1; });
  aLogo.set([i, 0, red ? 1 : 0, line.L], i*4);
}
const logoTex = new THREE.DataTexture(logoData, LOGO_SAMPLES, N_RIBBONS, THREE.RGBAFormat, THREE.FloatType);
logoTex.minFilter = logoTex.magFilter = THREE.NearestFilter; logoTex.needsUpdate = true;
base.setAttribute('aSeed', new THREE.InstancedBufferAttribute(aSeed,4));
base.setAttribute('aInfo', new THREE.InstancedBufferAttribute(aInfo,4));
base.setAttribute('aLogo', new THREE.InstancedBufferAttribute(aLogo,4));
base.instanceCount = N_RIBBONS;

const ribbonMat = new THREE.ShaderMaterial({
  vertexShader: ribbonVS, fragmentShader: ribbonFS,
  uniforms: {
    uTime:{value:0}, uP:{value:0}, uMouse:{value:new THREE.Vector3(99,99,0)}, uMouseAmt:{value:0},
    uLogo:{value:logoTex}, uMask:{value:MARK.tex}, uBox:{value:MARK.box}, uLogoRows:{value:N_RIBBONS}, uAtlas:{value:atlas},
    uIntensity:{value:0}, uZone:{value:new THREE.Vector4(0,0,1,1)}, uZk:{value:0}, uWhite:{value:new THREE.Color(0xF2F1EE)}, uGrey:{value:new THREE.Color(0x8a8986)}, uRed:{value:new THREE.Color(0xE10014)},
  },
  transparent:true, depthWrite:false, depthTest:false, blending:THREE.AdditiveBlending, side:THREE.DoubleSide,
});
const ribbons = new THREE.Mesh(base, ribbonMat); ribbons.frustumCulled = false; scene.add(ribbons);

// the powder of the disc: born in the stream, spirals in with the threads, leaves with the four streams
const NG = MOBILE ? 15000 : 52000, gS = new Float32Array(NG*4), gI = new Float32Array(NG*4), gT0 = new Float32Array(NG*3);
for (let i = 0; i < NG; i++) { gS.set([rnd(), rnd(), rnd(), rnd()], i*4); gI.set([i%4, rnd(), 0, 0], i*4); gT0[i*3] = rnd(); gT0[i*3 + 1] = rnd(); gT0[i*3 + 2] = rnd(); }
const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(gT0, 3)); gg.setAttribute('aSeed', new THREE.BufferAttribute(gS, 4)); gg.setAttribute('aInfo', new THREE.BufferAttribute(gI, 4));
const fn = (a, b) => ribbonVS.slice(ribbonVS.indexOf(a), ribbonVS.indexOf(b));
const powMat = new THREE.ShaderMaterial({ uniforms: { uTime: ribbonMat.uniforms.uTime, uP: ribbonMat.uniforms.uP, uZone: ribbonMat.uniforms.uZone, uZk: ribbonMat.uniforms.uZk, uPx: { value: 1 }, uO: { value: 0 } },
  vertexShader: 'uniform float uTime, uP, uPx, uO, uZk; uniform vec4 uZone; attribute vec4 aSeed, aInfo; varying vec3 vC; float k1, k2;\n' + fn('vec3 flowP', 'const float G') + fn('const float G', 'vec3 splitP') + fn('vec3 splitP', 'vec3 logoP') + `
    void main(){ float t = position.x, d = aSeed.w*.05 + t*.045; k1 = smoothstep(.10, .31, uP - d); k2 = smoothstep(.37, .52, uP - d); gL = 1.; gD = 9.; gX = 0.; vec3 p; bool ring = position.y > .93;
      if (ring) { float De = length(cameraPosition); vec3 q = -cameraPosition/De, e1 = normalize(cross(q, vec3(0., 1., 0.))), e2 = cross(e1, q); float a = aSeed.x*6.28318 + uTime*.9; p = (e1*cos(a) + e2*sin(a))*G*(2.63 + .16*pow(aSeed.y, 5.)); p = mix(p*3., p, k1); gD = 3.; }
      else p = vortexP(t*.2);
      float gl0 = gL; vec3 c = ring ? vec3(1., .82, .6)*.8 : fire(); p = mix(flowP(t), p, k1); if (k2 > 0.) p = mix(p, splitP(t), k2);
      p += (fract(aSeed.yzw*91.7) - .5)*.05; vec4 mv = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*mv; float z = max(.4, -mv.z), tw = .7 + .3*sin(uTime*(.8 + 2.*aSeed.z) + aSeed.w*60.), big = step(.965, position.z);
      gl_PointSize = clamp((.02 + .022*position.z + .05*big)*uPx/z, 1.4, 9.);
      vec2 zd = (gl_Position.xy/max(gl_Position.w, .01) - uZone.xy)/uZone.zw; zd *= zd; float zn = mix(1., .06 + .94*smoothstep(.7, 1.5, sqrt(sqrt(zd.x*zd.x + zd.y*zd.y))), uZk);
      vC = c*(.32 + .75*position.z)*tw*zn*uO*k1*(1. - k2)*mix(1., gl0, k1)*smoothstep(.5, 3., z); if (dot(vC, vec3(1.)) < .004) gl_Position = vec4(2., 2., 2., 1.); }`,
  fragmentShader: 'varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5)*2.; if (d > 1.) discard; gl_FragColor = vec4(vC*(exp(-d*d*4.5)*.8 + exp(-d*d*20.)*.8), 1.); }', transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending });
const powder = new THREE.Points(gg, powMat); powder.frustumCulled = false; powder.renderOrder = 2; scene.add(powder);
const hole = new THREE.Mesh(new THREE.SphereGeometry(1.5, 48, 32), new THREE.MeshBasicMaterial({ color: 0x000000, depthTest: false, depthWrite: false, transparent: true })); hole.renderOrder = .5; scene.add(hole); ribbons.renderOrder = 1;

// dust / speed particles
const NP = MOBILE ? 700 : 1800;
const pp = new Float32Array(NP*3), ps = new Float32Array(NP);
for(let i=0;i<NP;i++){ pp.set([(rnd()-0.5)*44, (rnd()-0.5)*26, -84 + rnd()*94], i*3); ps[i] = rnd(); }
const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp,3)); pg.setAttribute('aS', new THREE.BufferAttribute(ps,1));
const dustMat = new THREE.ShaderMaterial({
  uniforms:{ uTime:{value:0}, uWarp:{value:0}, uDpr:{value:DPR}, uO:{value:1} },
  vertexShader:`uniform float uTime,uWarp,uDpr; attribute float aS; varying float vA;
    void main(){ vec3 p = position; p.z = mod(p.z + 84.0 + uTime*(0.4 + aS*0.6) + uWarp*uTime*0.0, 94.0) - 84.0;
      vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
      gl_PointSize = (1.0 + aS*2.2)*uDpr*(14.0/max(1.0,-mv.z));
      vA = (0.25 + 0.75*aS)*smoothstep(90.0, 20.0, -mv.z)*smoothstep(0.5, 4.0, -mv.z); }`,
  fragmentShader:`uniform float uO; varying float vA; void main(){ vec2 q = gl_PointCoord-0.5; float d = length(q); float a = smoothstep(0.5,0.0,d);
      gl_FragColor = vec4(vec3(0.95,0.94,0.92)*a*vA*0.45*uO, 1.0); }`,
  transparent:true, depthWrite:false, depthTest:false, blending:THREE.AdditiveBlending,
});
const dust = new THREE.Points(pg, dustMat); dust.frustumCulled = false; scene.add(dust);

// singularity: photon ring + warm accretion glow
const singMat = new THREE.ShaderMaterial({
  uniforms:{ uTime:{value:0}, uO:{value:0} },
  vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader:`uniform float uTime,uO; varying vec2 vUv;
    void main(){ vec2 q = vUv - 0.5; float r = length(q)*2.0; float a = atan(q.y, q.x);
      float ring = exp(-(r - 0.26)*(r - 0.26)/0.00078);
      float disk = exp(-(r - 0.30)*(r - 0.30)/0.0144);
      float dopp = 0.45 + 0.55*pow(0.5 + 0.5*sin(a + uTime*0.5), 2.0);
      float streaks = 0.7 + 0.3*sin(a*24.0 - uTime*3.0 + r*40.0);
      vec3 warm = vec3(0.9, 0.02, 0.05), hot = vec3(1.0, 0.82, 0.8), cream = vec3(0.95, 0.94, 0.92);
      vec3 c = hot*ring*(0.7 + 1.6*dopp) + warm*disk*0.75*dopp*streaks + cream*exp(-(r-0.55)*(r-0.55)/0.0625)*0.10;
      c *= smoothstep(1.0, 0.75, r) * smoothstep(0.12, 0.22, r);
      gl_FragColor = vec4(c*uO, 1.0); }`,
  transparent:true, depthWrite:false, depthTest:false, blending:THREE.AdditiveBlending,
});
const sing = new THREE.Mesh(new THREE.PlaneGeometry(1,1), singMat);
sing.position.set(0,0,-76); sing.scale.setScalar(26); scene.add(sing);


// the finished stem: a soft bar of light behind its threads, and a breath of red around it
const barMat = new THREE.ShaderMaterial({ uniforms: { o: { value: 0 }, t: { value: 0 } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', fragmentShader: 'varying vec2 v; uniform float o, t; void main(){ vec2 p = (v - .5)*vec2(9.6, 8.); vec2 d = max(abs(p) - vec2(.25, 2.52), 0.); float r = length(d), c = 1. - smoothstep(0., .02, r), g = exp(-r*1.5)*.085 + exp(-r*6.)*.12; float up = smoothstep(-2.6, 2.6, p.y - (o*2. - 1.)*5.2); vec3 k = vec3(.72, .0, .012)*c*(.75 + .25*exp(-p.x*p.x*60.)) + vec3(.5, 0., .01)*g*(1. - c)*(.9 + .1*sin(t)); float e = (1. - smoothstep(3.4, 4.6, abs(p.x)))*(1. - smoothstep(3., 4., abs(p.y))); gl_FragColor = vec4(k*(1. - up)*o*e, 1.); }' });
const bar = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 8), barMat); bar.position.set((6 - MW / 2) * MARK_S, 0, -.3); bar.scale.setScalar(MARK_S / .042); bar.renderOrder = -1; scene.add(bar);
const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera)); const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .7, .22, .32); composer.addPass(bloom); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 v; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); } void main(){ vec3 c = texture2D(tDiffuse, v).rgb; gl_FragColor = vec4(1. - (1. - c)*(1. - vec3(.02, .02, .024)) + (h(gl_FragCoord.xy) - .5)/255., 1.); }' }));

/* scroll (0..1) -> the original story time; the end holds on the finished R instead of blowing it apart */
const MAP = [[0, 0], [.13, .1], [.27, .32], [.45, .385], [.55, .55], [.62, .65], [.8, .845], [1, .865]];
const story2 = f => { for (let i = 1; i < MAP.length; i++) if (f <= MAP[i][0]) { const a = MAP[i - 1], b = MAP[i]; return a[1] + (b[1] - a[1]) * (f - a[0]) / (b[0] - a[0]); } return MAP[MAP.length - 1][1]; };
const KEYS = [[0, 0, 0, 10, 0, 0, 0, 0], [.09, 0, 0, 10, 0, 0, 0, 0], [.24, -.8, 1.5, 11.6, 0, 0, 0, 0], [.33, -2.2, 1.7, 9, 0, 0, 0, 0], [.4, -1.4, 1.2, 9.6, 0, 0, 0, 0], [.53, -2.4, .8, 11, .6, 0, -2, 0], [.66, -1.8, .5, 10, .6, 0, -2, 0], [.81, 0, 0, 10.5, 0, 0, 0, 0], [.87, 0, 0, 9.9, 0, 0, 0, 0]];
const camAt = p => { let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++; const a = KEYS[i], b = KEYS[i + 1], f = ss(cl((p - a[0]) / (b[0] - a[0]))); return a.map((x, j) => x + (b[j] - x) * f); };
const PAN = SOZ && innerWidth > innerHeight ? [[0, .06, .12], [.2, .06, .12], [.32, -.13, .02], [.46, -.13, .02], [.55, 0, 0], [.62, 0, .06], [.72, 0, .13], [1, 0, .13]] : innerWidth > innerHeight ? [[0, .06, .12], [.2, .06, .12], [.32, -.12, .08], [.46, -.12, .08], [.55, 0, 0], [.62, -.1, 0], [.7, -.17, 0], [.79, -.17, 0], [.87, .17, 0], [1, .17, 0]] : [[0, 0, .16], [1, 0, .16]];
const panAt = f => { for (let i = 1; i < PAN.length; i++) if (f <= PAN[i][0]) { const a = PAN[i - 1], b = PAN[i], t = sm(a[0], b[0], f); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; } return PAN[PAN.length - 1].slice(1); };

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
  for (const S of STG) { const [a, b, c, d] = S.w, e = a < 0 ? intro : cl((f - a) / (b - a)), x = cl((f - c) / (d - c)), key = e.toFixed(3) + x.toFixed(3); { const o = Math.min(1, e * 1.6) * (1 - x); if (o > zk && S.z) { zk = o; ribbonMat.uniforms.uZone.value.set(...S.z); } } if (key === S.key) continue; S.key = key; let any = false;
    S.lns.forEach((ln, i) => { const [t, o] = line(S.fx, i, S.lns.length, e, x); ln.style.opacity = o.toFixed(3); ln.style.transform = t; if (o > .01) any = true; }); if (any !== S.vis) { S.vis = any; S.el.style.visibility = any ? 'visible' : 'hidden'; } S.el.classList.toggle('live', any && e > .9 && x < .1); } ribbonMat.uniforms.uZk.value = zk * (f > .8 ? .0 : 1); }


/* the four streams carry the four kinds of work */
const LB = ['Web-platformalar', 'Mobil ilovalar', 'Avtomatlashtirish', "Sun'iy intellekt"].map(t => { const e = document.createElement('div'); e.className = 'lane'; e.textContent = t; stage.appendChild(e); return e; });
let W_ = 1, H_ = 1, top = 0, len = 1, far = 1;
function measure() { top = story.getBoundingClientRect().top + scrollY; len = Math.max(1, story.offsetHeight - innerHeight); }
function size() { const r = stage.getBoundingClientRect(); W_ = r.width; H_ = r.height; const asp = W_ / H_, pr = DPR * q01; camera.aspect = asp; camera.fov = asp < 1.6 ? Math.min(64, 2 * Math.atan(Math.tan(22.5 * Math.PI / 180) * 1.6 / asp) * 180 / Math.PI) : 45; far = asp < 1 ? Math.max(1, .75 / asp) : 1; renderer.setPixelRatio(pr); renderer.setSize(W_, H_, false); composer.setPixelRatio(pr); composer.setSize(W_, H_); measure(); zones(); }
let at = 0, last = 0, time = 0, dustT = 0, inten = 0, vis = true, mA = 0, n = 0, slow = 0; const mN = new THREE.Vector2(), mS = new THREE.Vector2(), ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 2), hit = new THREE.Vector3(), v = new THREE.Vector3();
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mN.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); mA = 1; }, { passive: true });
new IntersectionObserver(([e]) => { vis = e.isIntersecting; last = 0; }).observe(story);
function frame(now) {
  requestAnimationFrame(frame); if (!vis || document.hidden) return; const raw = last ? (now - last) / 1000 : 1 / 60, dt = Math.min(.05, raw); last = now; if (!RM) time += dt;
  const tg = pin !== null ? +pin : cl((scrollY - top) / len); at = RM || pin !== null ? tg : at + (tg - at) * (1 - Math.exp(-dt * 6)); if (Math.abs(tg - at) < 1e-5) at = tg;
  const f = at, p = story2(f), U = ribbonMat.uniforms, R = sm(.72, .84, p); inten += (.34 - inten) * (1 - Math.exp(-dt * 2.4));
  U.uTime.value = time; U.uP.value = p; let yarq = Math.exp(-Math.pow((f - .85) / .046, 2)); if (NUR && f > .85) yarq = Math.max(yarq, .66 + (RM ? 0 : .07 * Math.sin(now / 1150))); U.uIntensity.value = inten * (1 + (SOZ ? (far > 1 ? 4.6 : 2.7) : 1.0) * R + 2.2 * yarq) * (1 - .62 * band(p, .39, .44, .48, .56)) * (1 - .4 * band(p, .16, .22, .27, .34)); if (!RM) dustT += dt * (1 + band(p, .12, .2, .22, .3) * 5); dustMat.uniforms.uTime.value = dustT; singMat.uniforms.uTime.value = time; singMat.uniforms.uO.value = 0; powMat.uniforms.uO.value = inten * 2.6 * (1 - .75 * sm(.39, .45, p)); powMat.uniforms.uPx.value = H_ * DPR * q01 / Math.tan(camera.fov * Math.PI / 360) / 2; hole.scale.setScalar(Math.max(.001, band(p, .16, .32, .39, .47))); hole.visible = p > .16 && p < .47; barMat.uniforms.o.value = sm(.825, .862, p) * (.55 + .8 * yarq); barMat.uniforms.t.value = time;
  bloom.strength = .56 + .5 * yarq - band(p, .16, .28, .38, .48) * .3 - R * .22;
  const c = camAt(p), k = (1 + (far - 1) * (1 - band(p, .1, .2, .4, .5))) * (SOZ && far > 1 ? 1 + .42 * sm(.62, .78, p) : 1); mS.lerp(mN, 1 - Math.exp(-dt * 4)); const par = RM ? 0 : 1 - band(p, .15, .25, .42, .5);
  camera.position.set(c[4] + (c[1] - c[4]) * k + mS.x * .45 * par, c[5] + (c[2] - c[5]) * k + mS.y * .3 * par, c[6] + (c[3] - c[6]) * k); const r = c[7] + Math.sin(time * .15) * .02; camera.up.set(Math.sin(r), Math.cos(r), 0); camera.lookAt(v.set(c[4], c[5], c[6])); camera.updateProjectionMatrix();
  const [px, py] = panAt(f); camera.projectionMatrix.elements[8] -= 2 * px; camera.projectionMatrix.elements[9] -= 2 * py; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); camera.updateMatrixWorld(); sing.lookAt(camera.position);
  ray.setFromCamera(mS, camera); if (ray.ray.intersectPlane(plane, hit)) U.uMouse.value.copy(hit); U.uMouseAmt.value += ((mA && !MOBILE ? 1 : 0) - U.uMouseAmt.value) * (1 - Math.exp(-dt * 3));
  LB.forEach((e, i) => { const o = band(p, .52 + i * .012, .56 + i * .012, .635, .665); e.style.opacity = o.toFixed(3); if (o > .003) { const x = MOBILE ? -4.5 : -3.4 + i * 1.5; v.set(x, (1.5 - i) * 1.45 + .33 + Math.sin(x * .2 + i * 1.3 + time * .45) * .2 + .48, -2).project(camera); e.style.transform = `translate(${Math.max(14, (v.x * .5 + .5) * W_).toFixed(1)}px,${((-v.y * .5 + .5) * H_ + (1 - o) * 14).toFixed(1)}px) translateY(-60%)`; } });
  composer.render(dt); words(f, now); if (window.RonnaYulduz) RonnaYulduz.frame(f, now, dt, W_ / 2, H_ / 2, 0); if (n++ === 1) bootDone();
  if (n > 60 && pin === null) { slow += ((raw > .024 ? 1 : 0) - slow) * .03; if (slow > .6 && n % 60 === 0 && q01 > .55) { q01 -= .15; size(); slow = 0; } }
}
size(); addEventListener('resize', size); document.addEventListener('ronna:body-ready', measure); if (document.fonts) document.fonts.ready.then(zones); requestAnimationFrame(frame); setTimeout(bootDone, 6000);
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vis = false; });
window.__signal = () => ({ shakl: 'iplar', pos: +at.toFixed(3), quality: q01, gl: true });
