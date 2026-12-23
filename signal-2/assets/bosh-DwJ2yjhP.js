import{n as e,r as t,t as n}from"./start-zBX3C4Im.js";var r=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="ronna-logo" viewBox="0 0 480 120"><rect x="0" y="0" width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></symbol>
</svg>

<div id="boot" aria-hidden="true" data-theme="dark"><div><pre>Ronna
Yuklanmoqda… <span id="bootn" hidden>0</span></pre><span class="bar"><i id="bootbar"></i></span></div></div>

<header class="nav" id="nav">
  <nav class="rn-nav" aria-label="Asosiy">
    <a class="rn-nav__logo" href="#top" aria-label="Ronna — bosh sahifa" id="navLogo"><svg viewBox="0 0 480 120" role="img" aria-label="Ronna"><use href="#ronna-logo"/></svg></a>
    <div class="rn-nav__links"><a href="#xizmatlar">Xizmatlar</a><a href="#portfolio">Portfolio</a><a href="#jarayon">Jarayon</a><a href="#savollar">Savollar</a></div>
    <div class="ntools"><button data-theme-toggle></button><a class="rn-btn rn-btn--primary rn-btn--sm" href="#aloqa">Loyihani boshlash <span class="rn-ar">→</span></a></div>
  </nav>
</header>


<section id="story" aria-label="Ronna: biznesingiz uchun dasturiy yechimlar" data-theme="dark">
  <a id="top"></a>
  <div class="stage" id="stage"><div class="exitveil" id="exitveil" aria-hidden="true"></div>
    <canvas id="cv" aria-hidden="true"></canvas>
    <div class="shade" id="shade"></div>
    <div class="flashv" id="flashv"></div>

    <!-- one text stage per animation stage; enters, holds and leaves with the same frame progress -->
    <a class="skip" href="#xizmatlar">O'tkazib yuborish <span aria-hidden="true">↓</span></a>
    <div class="stg s1" data-w="-1,-1,0.2,0.26" data-fx="flow" data-copy="0">
      <h1></h1>
      <div class="ln row"><p class="sub"></p><div class="cta" data-copy-cta></div></div>
    </div>
    <div class="stg s2" data-w="0.31,0.36,0.54,0.58" data-fx="speed" data-copy="1"><h2></h2><p class="ln sub"></p></div>
    <div class="stg s3" data-w="0.6,0.63,0.78,0.8" data-fx="gather" data-copy="2"><h2></h2><p class="ln sub"></p></div>
    <div class="stg s4" data-w="0.81,0.85,2,2" data-fx="calm" data-copy="3"><h2></h2><p class="ln sub"></p><div class="ln cta" data-copy-cta></div></div>
  </div>
</section>


<main><div id="body"></div></main>
`,i=t(),a=[{code:`/* opening text from _blocks/shared/copy.js (same words on every design); Signal only decides line breaks and accents */
(function () {
  var C = window.RonnaCopy; if (!C) return;
  var E = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var AR = ' <span class="rn-ar">→</span>';
  // two lines, broken near the middle; the second line carries Signal's accent
  function lines(h, acc) {
    var w = String(h).split(' '); if (w.length < 2) return '<span class="ln">' + E(h) + '</span>';
    var best = 1, half = h.length / 2;
    for (var i = 2; i < w.length; i++) if (Math.abs(w.slice(0, i).join(' ').length - half) < Math.abs(w.slice(0, best).join(' ').length - half)) best = i;
    var a = w.slice(0, best).join(' '), b = w.slice(best).join(' ');
    return '<span class="ln">' + E(a) + '</span><span class="ln' + (acc === 'dim' ? ' dim' : '') + '">' + (acc === 'em' ? '<em>' + E(b) + '</em>' : E(b)) + '</span>';
  }
  var ACC = ['em', 'dim', 'dim', ''];
  var btns = '<a class="rn-btn rn-btn--primary rn-btn--lg" href="' + C.cta.main[1] + '">' + E(C.cta.main[0]) + AR + '</a>' +
    '<a class="rn-btn rn-btn--outline rn-btn--lg" href="' + C.cta.second[1] + '">' + E(C.cta.second[0]) + '</a>';
  document.querySelectorAll('#story [data-copy]').forEach(function (st) {
    var c = C.hero[+st.dataset.copy]; if (!c) { st.remove(); return; }
    st.querySelector('h1,h2').innerHTML = lines(c.h, ACC[+st.dataset.copy]);
    st.querySelector('.sub').textContent = c.s;
    var cta = st.querySelector('[data-copy-cta]'); if (cta) cta.innerHTML = btns;
  });
  document.title = C.title;
  var md = document.querySelector('meta[name="description"]'); if (md) md.content = C.description;
  document.getElementById('story').setAttribute('aria-label', C.title);
  var links = document.querySelector('#nav .rn-nav__links');
  if (links) links.innerHTML = C.nav.map(function (n) { return '<a href="' + n[1] + '">' + E(n[0]) + '</a>'; }).join('');
  var nb = document.querySelector('#nav .ntools .rn-btn'); if (nb) { nb.href = C.cta.main[1]; nb.innerHTML = E(C.cta.main[0]) + AR; }
})();
`},{code:`(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const Q = new URLSearchParams(location.search);
  const pParam = Q.get('p'), sParam = Q.get('s');
  const N = 160;

  /* ---------------- frame player (adapted from the 05 player) ----------------
     Compressed WebP blobs are fetched progressively (frame 0, every 16th, every 8th, 4th, 2nd, the rest; 4 at
     a time) and kept compressed. Only a direction-aware window around the play head is decoded into
     ImageBitmaps (createImageBitmap off the main thread); everything outside is closed, so decoded memory stays
     ~34 frames. Drawing crossfades the nearest decoded frame at/behind the play head with the next decoded
     one, weighted by the sub-frame position: the picture never jumps, it only blends across a wider gap.
     Scroll is a two-way scrub: the play head follows scroll progress through a damped lerp with an EMA dt. */
  const cv = document.getElementById('cv'), ctx = cv.getContext('2d', { alpha: false });
  const story = document.getElementById('story');
  const PHONE = () => innerWidth / innerHeight < .8, AHEAD = PHONE() ? 13 : 18, BEHIND = PHONE() ? 8 : 11, DECODERS = 4, FETCHERS = PHONE() ? 6 : 4;
  let flowT = 0, still = 0;   // the picture never stops: see flowAt()
  const canBlob = typeof createImageBitmap === 'function';
  const dprOf = () => Math.min(devicePixelRatio || 1, 2);
  const isLight = () => false;   // owner's choice: the story stays on black in both themes (frames-light/ kept, unused)
  const tierOf = () => PHONE() ? 'frames-m' : (innerWidth * dprOf() > 1500 ? 'frames' : 'frames-1280');
  let tier = tierOf();                                   // size tier only ever grows (no reload on shrink)
  const wantSet = () => tier + (isLight() ? '-light' : '');   // only the active theme's frames are fetched
  let BG = '#050505', BGA = 'rgba(5,5,6,0)';
  function syncTheme() {
    const l = isLight();
    BG = l ? '#F2F1EE' : '#050505'; BGA = l ? 'rgba(242,241,238,0)' : 'rgba(5,5,5,0)';
    story.setAttribute('data-theme', l ? 'light' : 'dark');
    const bt = document.getElementById('boot'); if (bt) bt.setAttribute('data-theme', l ? 'light' : 'dark');
  }
  syncTheme();
  let set = wantSet(), gen = 0, blobs = [], fetched = 0, allFetched = false, coarse = false;
  const bmps = new Map(), decoding = new Set();
  let dirSign = 1, dirty = true, misses = 0, shown = -1;
  const bootn = document.getElementById('bootn'), bootbar = document.getElementById('bootbar');
  async function fetchOne(which, i, g) {
    const src = \`\${which}/f_\${String(i).padStart(3, '0')}.webp\`;
    for (let k = 0; k < 4; k++) {
      try {
        let item;
        if (canBlob) { const r = await fetch(k ? \`\${src}?r=\${k}\` : src); if (!r.ok) throw 0; item = await r.blob(); }
        else { item = new Image(); item.src = src; await item.decode(); }
        if (g !== gen) return; blobs[i] = item; break;
      } catch (e) { if (g !== gen) return; await new Promise(r => setTimeout(r, 300 * (k + 1))); }
    }
    if (g !== gen) return;
    fetched++; if (fetched === N) allFetched = true;
  }
  async function load(which) {
    const g = ++gen; blobs = new Array(N); fetched = 0; allFetched = false; coarse = false;
    bmps.forEach(b => b.close && b.close()); bmps.clear(); decoding.clear();
    const order = [], seen = new Set([0]);
    for (const step of [16, 8, 4, 2, 1]) for (let k = 0; k < N; k += step) if (!seen.has(k)) { seen.add(k); order.push(k); }
    if (!seen.has(N - 1)) order.splice(15, 0, N - 1);
    // frames near the pinned / current position first
    await fetchOne(which, 0, g); dirty = true;
    const COARSE = Math.ceil(N / 16);
    let next = 0;
    const worker = async () => {
      while (next < order.length && g === gen) {
        await fetchOne(which, order[next++], g);
        if (!coarse && fetched >= COARSE) { coarse = true; ready(); }
        bootn.textContent = fetched; bootbar.style.transform = \`scaleX(\${Math.min(1, fetched / COARSE)})\`;
      }
    };
    await Promise.all(Array.from({ length: FETCHERS }, worker));
    coarse = true; ready();
  }
  /* pictures are unpacked in a worker, so a finger on the screen never waits for them */
  let wk = null, wid = 0; const wait = new Map();
  if (canBlob && typeof Worker === 'function') try {
    wk = new Worker(URL.createObjectURL(new Blob(['onmessage=function(e){createImageBitmap(e.data.b).then(function(m){postMessage({i:e.data.i,m:m},[m])},function(){postMessage({i:e.data.i})})}'], { type: 'text/javascript' })));
    wk.onmessage = e => { const w = wait.get(e.data.i); if (!w) { if (e.data.m) e.data.m.close(); return; } wait.delete(e.data.i); e.data.m ? w[0](e.data.m) : createImageBitmap(w[2]).then(w[0], w[1]); };
    wk.onerror = () => { wk = null; wait.forEach(w => createImageBitmap(w[2]).then(w[0], w[1])); wait.clear(); };
  } catch (e) { wk = null; }
  function decode(b) { if (!canBlob) return Promise.resolve(b); if (!wk) return createImageBitmap(b); return new Promise((ok, no) => { const i = ++wid; wait.set(i, [ok, no, b]); wk.postMessage({ i, b }); }); }
  function decodeAround(f) {
    const base = Math.floor(f), keep = Math.max(AHEAD, BEHIND);
    for (const [i, b] of bmps) if (Math.abs(i - base) > keep + 2) { b.close && b.close(); bmps.delete(i); }
    const fw = dirSign >= 0 ? AHEAD : BEHIND, bw = dirSign >= 0 ? BEHIND : AHEAD, order = [0, 1];
    for (let k = 1; k <= Math.max(fw, bw); k++) {
      if (k <= fw) order.push(dirSign >= 0 ? k + 1 : -k);
      if (k <= bw) order.push(dirSign >= 0 ? -k : k + 1);
    }
    for (const k of order) {
      if (decoding.size >= DECODERS) break;
      const i = base + k; if (i < 0 || i >= N) continue;
      if (!blobs[i] || bmps.has(i) || decoding.has(i)) continue;
      const g = gen; decoding.add(i);
      decode(blobs[i]).then(b => {
        decoding.delete(i); if (g !== gen) { b.close && b.close(); return; } bmps.set(i, b); dirty = true;
      }, () => decoding.delete(i));
    }
  }
  let fit = { x: 0, y: 0, w: 1, h: 1 };
  function size() {
    const r = cv.getBoundingClientRect();
    // cover on landscape; on portrait never zoom in past ~2.3x the viewport width so the R stays whole
    let sc = Math.max(r.width / 1920, r.height / 1080);
    if (r.height > r.width) sc = Math.min(sc, (r.width * 2.3) / 1920);
    // backing store no denser than the frames themselves: a 1920 px frame gains nothing from a 3456 px canvas,
    // and filling 3.4x fewer pixels per crossfade keeps the scrub inside the frame budget
    const srcW = tier === 'frames' ? 1920 : 1280;
    const dpr = Math.max(1, Math.min(dprOf(), (srcW / 1920) / sc * 1.1));
    const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    if (w && h && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; }
    let s = sc * dpr;
    fit = { w: 1920 * s, h: 1080 * s }; fit.x = (w - fit.w) / 2; fit.y = (h - fit.h) / 2 - (h > w ? h * 0.14 : 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    dirty = true;
  }
  /* while nobody scrolls the stream still runs: two copies of the picture play a few frames forward, half a turn apart, and cross-fade,
     so the loop has no seam. When the R stands, only its light breathes. */
  function flowAt(f, dt) {
    const p = f / (N - 1), run = 1 - sm(cl((p - .56) / .12)), len = (PHONE() ? 11 : 14) - 6 * sm(cl((p - .12) / .16)), c = f + len / 2 * (1 - cl(f / 30)) * run;
    flowT += dt * (reduce || pParam !== null ? 0 : 1);
    if (run < .02) { const e = sm(cl((p - .84) / .1)), v = 3.4 * e * Math.sin(flowT * 1.15) + 1.1 * (1 - e) * Math.sin(flowT * .9); return [[Math.max(0, Math.min(N - 1, f - 3.4 * e + v)), 1]]; }
    const a = flowT / 1.7 % 1, b = (a + .5) % 1, L = len * run, at = u => Math.max(0, Math.min(N - 1, c + (u - .5) * L)); return [[at(a), 1], [at(b), 1 - (1 - Math.abs(2 * a - 1))]];
  }
  function near(f) { const i = Math.round(f); for (let k = 0; k <= 16; k++) { if (bmps.has(i - k)) return i - k; if (bmps.has(i + k)) return i + k; } return -1; }
  function draw(f) {
    const LY = flowAt(f, dtS); let a = near(LY[0][0]);
    if (a < 0) { if (!bmps.size) { ctx.fillStyle = BG; ctx.fillRect(0, 0, cv.width, cv.height); } return; }
    if (allFetched && Math.abs(a - LY[0][0]) > 3) misses++;
    ctx.fillStyle = BG; ctx.fillRect(0, 0, cv.width, cv.height);
    const [px, py] = pan(f / (N - 1));
    const X = fit.x + px * cv.width, Y = fit.y + py * cv.height, W = fit.w, H = fit.h;
    // as in the first Signal: the R is built in place. While the stream still runs the frame is enlarged just enough to cover the small
    // sideways move, so there is no cut and no reflection; later only plain red light is mirrored on the left; other edges melt into black
    const land = cv.width >= cv.height, z = land && px < 0 ? 1 - 2 * px : 1, L = land && X > 0.5;
    const crop = set === 'frames-m', DX = X - W * (z - 1) / 2, DY = Y - H * (z - 1) / 2;
    const put = im => { if (crop) { ctx.drawImage(im, DX + W * z * 510 / 1920, DY, W * z * 900 / 1920, H * z); return; }
      ctx.drawImage(im, DX, DY, W * z, H * z);
      if (L) { ctx.save(); ctx.translate(2 * X, 0); ctx.scale(-1, 1); ctx.drawImage(im, X, Y, W, H); ctx.restore(); } };
    for (const [g, al] of LY) { const b0 = Math.floor(g), i0 = bmps.has(b0) ? b0 : near(g); if (i0 < 0 || al < .004) continue; ctx.globalAlpha = al; put(bmps.get(i0)); const u = g - i0; if (u > .02 && u < 1 && bmps.has(i0 + 1)) { ctx.globalAlpha = al * u; put(bmps.get(i0 + 1)); } }
    ctx.globalAlpha = 1;
    const fe = (y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, BG); g.addColorStop(1, BGA); ctx.fillStyle = g; ctx.fillRect(0, Math.min(y0, y1), cv.width, H * 0.16 + 1); };
    const Y0 = Y - H * (z - 1) / 2, Y1 = Y + H + H * (z - 1) / 2;
    if (Y0 > 0.5) fe(Y0 - 1, Y0 + H * 0.16); if (Y1 < cv.height - 0.5) fe(Y1 + 1, Y1 - H * 0.16);
    shown = f; dirty = false;
  }

  /* ---------------- story progress ---------------- */
  let storyTop = 0, storyLen = 1, pTarget = 0, pos = 0, last = 0, dtS = 1 / 60;
  function measure() { storyTop = story.offsetTop; storyLen = Math.max(1, story.offsetHeight - document.getElementById('stage').offsetHeight); }
  const readP = () => Math.min(1, Math.max(0, (scrollY - storyTop) / storyLen));
  const shade = document.getElementById('shade'), flashv = document.getElementById('flashv');
  const sm = x => x * x * (3 - 2 * x);
  const cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
  const eOut = x => 1 - Math.pow(1 - x, 3), eIn = x => x * x * x;
  /* text stages: each enters, holds and leaves with its own animation stage, driven by the frame progress,
     so scrolling back plays it in reverse. The motion echoes the picture: flow / speed / gather / calm. */
  const STG = [...document.querySelectorAll('.stg')].map(el => ({
    el, w: el.dataset.w.split(',').map(Number), fx: el.dataset.fx, lns: [...el.querySelectorAll('.ln')], vis: null, key: '' }));
  let introT = reduce ? 1 : 0, introStart = 0;          // stage 1 is on screen at load: it flows in once on its own clock
  function lineStyle(fx, i, n, e, x) {
    const st = 0.32, span = 1 + st * (n - 1);
    const ei = cl(e * span - st * i), xi = cl(x * span - st * i);
    let tx = 0, ty = 0, sx = 1, sc = 1, o = 1, org = '0% 50%';
    if (reduce) return { t: '', o: ei * (1 - xi), org };
    const mid = i - (n - 1) / 2;
    if (fx === 'flow') {                                   // slides in along the stream, leaves with it toward the vortex
      const k = 1 - eOut(ei), q = eIn(xi);
      tx = -90 * k + 260 * q; ty = 10 * k - 40 * q; o = ei * (1 - q);
    } else if (fx === 'speed') {                           // arrives fast and stretched, snaps tight; rushes off stretched
      const k = 1 - eOut(ei), q = eIn(xi);
      tx = 360 * k - 520 * q; sx = 1 + 0.9 * k + 1.1 * q; o = Math.pow(ei, 0.6) * (1 - q);
      org = q > 0 ? '0% 50%' : '100% 50%';
    } else if (fx === 'gather') {                          // spread lines draw together; then fold toward the R
      const k = 1 - eOut(ei), q = eIn(xi);
      ty = mid * 110 * k - mid * 26 * q; tx = -160 * k - 110 * q; sc = 1 - 0.08 * q; o = ei * Math.max(0, 1 - 1.6 * q);
    } else {                                               // calm: a slow rise, then still
      const k = 1 - eOut(ei); ty = 26 * k; o = ei;
    }
    return { t: \`translate3d(\${tx.toFixed(1)}px,\${ty.toFixed(1)}px,0) scale(\${(sx * sc).toFixed(3)},\${sc.toFixed(3)})\`, o, org };
  }
  function overlays(p) {
    const now = performance.now();
    if (introT < 1) { if (!introStart) introStart = now; introT = cl((now - introStart) / 1500); }
    for (const S of STG) {
      const [a, b, c, d] = S.w;
      let e = a < 0 ? introT : cl((p - a) / (b - a)), x = cl((p - c) / (d - c));
      const key = e.toFixed(4) + '|' + x.toFixed(4);
      if (key === S.key) continue; S.key = key;
      const n = S.lns.length; let any = false;
      S.lns.forEach((ln, i) => {
        const r = lineStyle(S.fx, i, n, e, x);
        ln.style.opacity = r.o.toFixed(3); ln.style.transform = r.t; ln.style.transformOrigin = r.org;
        if (r.o > 0.01) any = true;
      });
      if (any !== S.vis) { S.vis = any; S.el.style.visibility = any ? 'visible' : 'hidden'; S.el.classList.toggle('live', any && e > 0.9 && x < 0.1); }
      else S.el.classList.toggle('live', any && e > 0.9 && x < 0.1);
    }
    /* the finished R stays on screen (owner, 2026-12-23) */
  }
  /* the picture makes room for each stage's text: a gentle pan, eased between stages (fractions of the viewport) */
  const PAN_D = [[0, 0, -0.12], [0.27, 0, -0.12], [0.33, 0, -0.15], [0.56, 0, -0.15], [0.63, -0.05, 0], [0.78, -0.05, 0], [0.84, 0.14, 0], [0.9, 0.14, 0], [1, 0.14, 0.05]];
  const PAN_M = [[0, 0, -0.03], [0.27, 0, -0.03], [0.33, 0, -0.05], [0.56, 0, -0.05], [0.63, 0, 0], [1, 0, 0]];
  function pan(p) {
    const K = innerWidth > innerHeight ? PAN_D : PAN_M;
    if (p <= K[0][0]) return K[0].slice(1);
    for (let i = 1; i < K.length; i++) if (p <= K[i][0]) {
      const t = sm((p - K[i - 1][0]) / (K[i][0] - K[i - 1][0]));
      return [K[i - 1][1] + (K[i][1] - K[i - 1][1]) * t, K[i - 1][2] + (K[i][2] - K[i - 1][2]) * t];
    }
    return K[K.length - 1].slice(1);
  }

  /* the first frames show code close enough to read: soften them so the stream reads as light, not code.
     A CSS blur on the canvas layer, only while it is needed (filter:none afterwards). */
  let blurNow = -1;
  function soften(p) {
    const px = Math.round(0 * (1 - sm(cl((p - 0.12) / 0.18))) * Math.min(1.6, innerWidth / 1100) * 10) / 10;
    if (px === blurNow) return; blurNow = px;
    cv.style.filter = px > 0.05 ? \`blur(\${px}px)\` : 'none';
  }
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(story);
  function tick(now) {
    const raw = last ? Math.min(1 / 30, Math.max(0, (now - last) / 1000)) : 1 / 60; last = now;
    dtS += (raw - dtS) * 0.15;
    pTarget = pParam !== null ? +pParam : readP();
    const target = pTarget * (N - 1);
    const prev = pos;
    if (reduce || pParam !== null) pos = target;
    else { pos += (target - pos) * (1 - Math.pow(0.86, dtS * 60)); if (Math.abs(target - pos) < 0.001) pos = target; }
    const vel = pos - prev; if (Math.abs(vel) > 1e-4) dirSign = vel >= 0 ? 1 : -1;
    if (visible) { decodeAround(pos); draw(pos); overlays(pos / (N - 1)); soften(pos / (N - 1)); }
    requestAnimationFrame(tick);
  }

  /* ---------------- boot ---------------- */
  let booted = false;
  function ready() {
    if (booted) return; booted = true;
    document.getElementById('boot').classList.add('done');
  }
  addEventListener('load', () => setTimeout(ready, 9000));
  measure(); size(); load(set); requestAnimationFrame(tick);
  let rz;
  let rw = innerWidth; addEventListener('resize', () => { if (innerWidth === rw && matchMedia('(pointer: coarse)').matches) return; rw = innerWidth; clearTimeout(rz); rz = setTimeout(() => {
    measure(); size();
    if (tier !== tierOf() && tier !== 'frames') { tier = tierOf(); set = wantSet(); load(set); }
  }, 120); });
  document.addEventListener('ronna:theme', () => {
    syncTheme(); const w = wantSet(); if (w !== set) { set = w; load(set); } dirty = true;
  });

  /* ---------------- nav + shared body (_blocks/body: services ... order form, light and dark) ---------------- */
  const nav = document.getElementById('nav');
  const veil = document.getElementById('exitveil'); let veilNow = -1;
  const onScroll = () => {
    nav.classList.toggle('solid', story.getBoundingClientRect().bottom < 20);   // only once the black story has left the header
    // light theme only: as the story's end comes up, the leaving stage (R and its text) fades into the page colour
    const light = false;   // the black story leaves with a clean edge
    const b = story.getBoundingClientRect().bottom;
    const e = light ? Math.round(cl((innerHeight - b) / (innerHeight * 0.55)) * 100) / 100 : 0;
    if (e !== veilNow) { veilNow = e; veil.style.opacity = e; }
  };
  document.addEventListener('ronna:theme', onScroll);
  addEventListener('scroll', onScroll, { passive: true });
  const mountBody = () => { RonnaBody.mount(document.getElementById('body'), { categories: 'almashuv' }); measure(); onScroll(); };
  if (window.RonnaBody) mountBody(); else document.addEventListener('DOMContentLoaded', mountBody);
  document.addEventListener('ronna:body-ready', () => { measure(); size(); });

  /* ---------------- screenshot helpers ---------------- */
  const goSection = () => { const el = document.getElementById(sParam); if (el) { scrollTo(0, el.offsetTop); document.querySelectorAll('.rb-rv').forEach(x => x.classList.add('in')); } };
  if (pParam !== null) { measure(); scrollTo(0, storyTop + (+pParam) * storyLen); }
  if (sParam) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(goSection, 100));
  window.__signal = () => ({ set, fetched, allLoaded: allFetched, coarse, decoded: bmps.size, misses, pos: +pos.toFixed(3), target: +(pTarget * (N - 1)).toFixed(3),
    decodedMB: +([...bmps.values()].reduce((m, b) => m + (b.width || 0) * (b.height || 0) * 4, 0) / 1048576).toFixed(1) });
  window.__resetMisses = () => { misses = 0; };
})();
`},{src:`./_ds/bundle.js`},{src:`./_blocks/body/body.js`}];n(i.jsx(function(){return i.jsx(e,{markup:r,steps:a})},{}));