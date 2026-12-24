/* Ronna block: yulduz (owner, 2026-12-23): no icons. Words gather from star dust, the headline changes word by word, labels are born like new stars
   (supernova, quasar, pulsar, twin star), the order form lights a constellation of the R as it is filled in.
   On the page: load block.css + block.js before the scene engine; the engine calls RonnaYulduz.frame(f, now, dt, cx, cy, speed).
   Form: RonnaBody.mount(el, { forma: 'yulduz' }) -> RonnaYulduz.forma(sectionEl). Sample design first; then the same for every design. */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2, cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, eo = function (x) { return 1 - Math.pow(1 - cl(x), 3); };
  var ROT = ['IT yechimlar.', 'mobil ilovalar.', 'web-platformalar.', 'ERP va CRM.', "sun'iy intellekt."];
  var BOSH = 'Biznes uchun'; if (window.RonnaYangi && RonnaYangi.vn && /^Iloji/.test((window.RonnaCopy || {}).slogan || '')) { BOSH = "Iloji yo'q,"; ROT = ['deyishdimi?']; }   // the fifteen sites open with the new question
  // [scene start, scene end, word, x, y from the centre of the scene (share of the screen), side of the text, kind of star]
  var LB = [[-1, .17, 'Mobil ilovalar', -.13, -.27, 'r', 0], [-1, .17, 'Web-platformalar', .13, -.165, 'r', 1], [-1, .17, 'ERP va CRM', .15, .17, 'r', 3], [-1, .17, "Sun'iy intellekt", -.1, .29, 'r', 2],
    [.29, .5, 'Jarayonlar', -.2, -.24, 'r', 2], [.29, .5, 'Moliya', .12, -.27, 'r', 0], [.29, .5, "Ma'lumotlar", .27, -.1, 'r', 1], [.29, .5, 'Mijozlar', -.24, .23, 'r', 3]];
  // where the labels stand, as a share of the screen: four for the first scene, four for the second. kvazar keeps them around its centre
  var POS = { oqim: [[.3, .2], [.47, .37], [.68, .22], [.6, .52], [.08, .26], [.3, .42], [.55, .24], [.18, .64]], girdob: [[.18, .24], [.66, .22], [.72, .47], [.46, .56], [.1, .28], [.56, .2], [.5, .45], [.16, .66]],
    tolqin: [[.2, .24], [.45, .34], [.7, .24], [.6, .54], [.12, .26], [.36, .2], [.6, .32], [.18, .66]], iplar: [[.2, .2], [.48, .35], [.7, .22], [.6, .56], [.1, .26], [.56, .2], [.62, .43], [.14, .68]],
    gal: [[.5, .2], [.76, .22], [.79, .56], [.55, .63], [.55, .24], [.75, .38], [.6, .62], [.3, .74]], gala: [[.48, .2], [.76, .2], [.84, .57], [.46, .69], [.04, .2], [.5, .19], [.04, .64], [.5, .78]],
    sayyora: [[.14, .25], [.38, .2], [.8, .2], [.44, .5], [.05, .21], [.58, .2], [.74, .36], [.05, .72]], gargantua: [[.46, .19], [.78, .2], [.8, .62], [.48, .74], [.5, .2], [.8, .27], [.66, .74], [.3, .78]], galaktika: [[.48, .2], [.76, .23], [.8, .6], [.46, .74], [.55, .21], [.78, .33], [.64, .7], [.3, .76]], ufq: [[.46, .19], [.78, .2], [.8, .62], [.5, .72], [.46, .2], [.08, .66], [.32, .76], [.54, .72]] };
  var WIN = { gargantua: [.13, .23, .37], galaktika: [.13, .23, .37], ufq: [.15, .26, .44] };   // scenes that pass at another pace: end of the first, start and end of the second
  var pos = null, gate = null, stage, cv, x, W = 1, H = 1, pr = 1, T = [], lab = [], spr, nowS = 0;
  function sprite() { var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.16, 'rgba(255,226,206,.9)'); r.addColorStop(.42, 'rgba(255,110,60,.34)'); r.addColorStop(1, 'rgba(255,30,20,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return c; }
  function size() { var r = stage.getBoundingClientRect(); W = r.width; H = r.height; pr = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(W * pr); cv.height = Math.round(H * pr); T.forEach(function (t) { t.g = null; }); }
  /* ---- a word <-> dust ---- */
  function grains(t) {   // points inside the letters, in stage pixels
    var el = t.el, r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(), cs = getComputedStyle(el), k = 1, w = Math.ceil(r.width), h = Math.ceil(r.height); if (w < 4 || h < 4) return null;
    var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d', { willReadFrequently: true }); g.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing; g.textBaseline = 'alphabetic'; var m = g.measureText(el.textContent), a = m.fontBoundingBoxAscent || h * .8, d = m.fontBoundingBoxDescent || h * .2; g.fillText(el.textContent, 0, (h - a - d) / 2 + a);
    var D = g.getImageData(0, 0, w, h).data, st = Math.max(t.yur ? 1.15 : 2, Math.sqrt(w * h / 9000)), P = []; for (var y = 0; y < h; y += st) for (var q = 0; q < w; q += st) { var i = Math.min(w - 1, (q + Math.random() * st) | 0), j = Math.min(h - 1, (y + Math.random() * st) | 0); if (D[(j * w + i) * 4 + 3] > 110) P.push([i, j, Math.random(), Math.random(), Math.random()]); }
    t.ox = r.left - s.left; t.oy = r.top - s.top; t.w = w; return P;
  }
  function word(el, cls, rot) { var s = document.createElement('span'); s.className = 'yz-t yz-off yz-' + cls; s.textContent = el.textContent; el.textContent = ''; el.appendChild(s); return { el: s, ln: el, cls: cls, rot: rot, st: 'hid', t: 0, i: 0, g: null }; }
  var CH = function (n, e) { if (window.RonnaChang && RonnaChang[n]) RonnaChang[n](e); };   // the settled word stays dust and glows
  function to(t, st) { t.st = st; t.t = 0; if (st === 'out' || st === 'hid') CH('och', t.el); if (st === 'in' || st === 'out') { t.g = grains(t); if (!t.g) { t.st = st === 'in' ? 'show' : 'hid'; } } if (t.st === 'show') { t.el.classList.remove('yz-off'); t.el.classList.remove('yz-go'); void t.el.offsetWidth; t.el.classList.add('yz-go'); } if (t.st === 'out') t.el.classList.add('yz-off'); if (t.st === 'hid') t.el.classList.add('yz-off'); }
  function stepWord(t, dt, on) {
    if (RM) { t.el.classList.toggle('yz-off', false); return; }
    t.t += dt;
    if (!on) { if (t.st !== 'hid') { t.st = 'hid'; CH('och', t.el); t.el.classList.add('yz-off'); } return; }
    if (t.st === 'hid') { to(t, 'in'); return; }
    if (t.st === 'show') { if (t.t > 13 && !t.rot) { t.t = 0; t.el.classList.remove('yz-go'); void t.el.offsetWidth; t.el.classList.add('yz-go'); } if (t.rot && t.t > (t.i ? 5.6 : 7)) to(t, 'out'); return; }
    var D = t.st === 'in' ? 2.1 : 1.35, u = t.t / D, red = t.cls === 'r';
    if (t.st === 'in' && u > .72 && t.el.classList.contains('yz-off')) { t.el.classList.remove('yz-off'); CH('yon', t.el); }
    if (u >= 1) { if (t.st === 'in') to(t, 'show'); else { t.i = (t.i + 1) % ROT.length; t.el.textContent = ROT[t.i]; to(t, 'in'); } return; }
    x.globalCompositeOperation = 'lighter'; var G = t.g, kk = t.yur ? .5 : 1; if (!G) return;
    if (t.yur) { var q1 = t.el.getBoundingClientRect(), q0 = stage.getBoundingClientRect(); t.ox = q1.left - q0.left; t.oy = q1.top - q0.top; }   // the word drifts with its stream: the dust follows it
    for (var n = 0; n < G.length; n++) { var p = G[n], a, e, X, Y, al, r = (.75 + p[2] * 1.15) * (t.yur ? .85 : 1);
      if (t.st === 'in') { a = cl(u * 1.55 - p[0] / t.w * .32 - p[3] * .23); e = eo(a); var sw = (1 - e) * (2.6 + p[4] * 2), rad = (1 - e) * (70 + 210 * p[2]) * kk; X = p[0] + Math.cos(p[3] * TAU + sw) * rad + (1 - e) * 60 * kk; Y = p[1] + Math.sin(p[3] * TAU + sw) * rad * .55; al = Math.min(1, a * 2.4) * (u > .8 ? 1 - (u - .8) / .2 : 1); }
      else { a = cl(u * 1.5 - (1 - p[0] / t.w) * .3 - p[3] * .2); e = a * a; X = p[0] + e * (90 + 260 * p[2]); Y = p[1] + e * (p[4] - .5) * 150 - Math.sin(a * 3) * 14 * p[3]; al = 1 - a; r *= 1 + a; }
      x.fillStyle = red ? (p[4] > .8 ? '#FFD9C4' : p[4] > .4 ? '#FF4A36' : '#E10014') : (p[4] > .82 ? '#FF8A64' : '#FFF6EE'); x.globalAlpha = al * .95; x.fillRect(t.ox + X - r / 2, t.oy + Y - r / 2, r, r); if (p[2] > .985) x.drawImage(spr, t.ox + X - 9 * kk, t.oy + Y - 9 * kk, 18 * kk, 18 * kk); }
    x.globalAlpha = 1;
  }
  /* ---- a label is born as a star ---- */
  function spikes(px, py, L, a, rot, n) { x.save(); x.translate(px, py); x.rotate(rot); for (var i = 0; i < n; i++) { x.rotate(TAU / n); var g = x.createLinearGradient(0, 0, L * (i % 2 ? .6 : 1), 0); g.addColorStop(0, 'rgba(255,240,228,' + a + ')'); g.addColorStop(.25, 'rgba(255,130,80,' + a * .55 + ')'); g.addColorStop(1, 'rgba(255,40,20,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, -1.5); x.lineTo(L * (i % 2 ? .6 : 1), 0); x.lineTo(0, 1.5); x.fill(); } x.restore(); }
  function glow(px, py, r, a) { x.globalAlpha = a; x.drawImage(spr, px - r, py - r, r * 2, r * 2); x.globalAlpha = 1; }
  function star(l, px, py, o, sp) {
    var u = l.t, b = cl(u / 1.1), R = Math.max(13, W * .0165) * (1 + sp * .5), tm = nowS, fl = Math.exp(-u * 3.4) * Math.min(1, u * 12), j; x.globalCompositeOperation = 'lighter';
    // the explosion: flash, shock wave, ejected dust
    if (u < 2.4) { glow(px, py, R * (3 + 9 * fl), fl * o); var e = eo(u / 1.9), q = 1 - cl(u / 1.9); x.strokeStyle = 'rgba(255,150,105,' + q * .8 * o + ')'; x.lineWidth = .6 + 2.4 * q; x.beginPath(); x.ellipse(px, py, R * 7 * e, R * 4.6 * e, -.35, 0, TAU); x.stroke();
      for (j = 0; j < 64; j++) { var s = l.d[j], v = eo(u / (1.1 + s[1])) * R * (2.4 + 6.5 * s[1]), al = (1 - cl(u / (1.3 + s[2]))) * o; if (al <= 0) continue; x.globalAlpha = al; x.fillStyle = s[2] > .6 ? '#FFE8DA' : '#FF5636'; var z = .8 + s[2] * 1.7; x.fillRect(px + Math.cos(s[0]) * v - z / 2, py + Math.sin(s[0]) * v * .7 - z / 2, z, z); } x.globalAlpha = 1; }
    var tw = .72 + .28 * Math.sin(tm * (2.1 + l.k * .4) + l.i * 2) * Math.sin(tm * 5.3 + l.i), A = o * b;
    if (l.k === 0) { glow(px, py, R * 1.7, A * tw); spikes(px, py, R * (2.2 + .9 * tw + 5 * fl), A * tw, .12, 4); spikes(px, py, R * 1.1 * tw, A * .7, .9, 4); x.strokeStyle = 'rgba(255,110,70,' + .28 * A + ')'; x.lineWidth = 1; for (j = 0; j < 30; j++) { var s2 = l.d[j], rr = R * (1.9 + .28 * s2[1]), an = s2[0] + tm * .25; x.globalAlpha = A * (.35 + .5 * s2[2]); x.fillStyle = '#FF9A72'; x.fillRect(px + Math.cos(an) * rr, py + Math.sin(an) * rr * .8, 1.6, 1.6); } x.globalAlpha = 1; }
    if (l.k === 1) { for (j = 0; j < 64; j++) { var s3 = l.d[j], rd = R * (.55 + 1.75 * s3[1]), a3 = s3[0] + tm * 5.4 / (.5 + 1.8 * s3[1]), ex = Math.cos(a3) * rd, ey = Math.sin(a3) * rd * .3; x.globalAlpha = A * (.45 + .55 * s3[2]); x.fillStyle = s3[1] < .3 ? '#FFE9DA' : s3[1] < .65 ? '#FF8A54' : '#F0341E'; x.fillRect(px + ex * .94 - ey * .34, py + ex * .34 + ey * .94, 1.9, 1.9); } x.globalAlpha = 1; spikes(px, py, R * (2.8 + .5 * tw), A * .8, .34 + Math.PI / 2, 2); glow(px, py, R * .95, A); }
    if (l.k === 2) { var bl = .45 + .55 * Math.pow(Math.max(0, Math.sin(tm * 4.2 + l.i)), 6); spikes(px, py, R * 3.5, A * (.35 + .65 * bl), tm * 1.7, 2); glow(px, py, R * (1.1 + .6 * bl), A * (.6 + .4 * bl)); }
    if (l.k === 3) { var a4 = tm * 2.3, m = R * .72; for (j = 0; j < 12; j++) { x.globalAlpha = A * .5 * (1 - j / 12); var b4 = a4 - j * .13; x.fillStyle = '#FF7A4A'; x.fillRect(px + Math.cos(b4) * m * 1.25, py + Math.sin(b4) * m * .5, 2, 2); x.fillRect(px - Math.cos(b4) * m * 1.25, py - Math.sin(b4) * m * .5, 2, 2); } glow(px + Math.cos(a4) * m * 1.25, py + Math.sin(a4) * m * .5, R * .95, A); glow(px - Math.cos(a4) * m * 1.25, py - Math.sin(a4) * m * .5, R * .7, A * .9); }
  }
  function frame(f, now, dt, cx, cy, sp) {
    if (!stage) return; nowS = now / 1000; x.setTransform(pr, 0, 0, pr, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); var PH = W < 701 || W < H;
    T.forEach(function (t) { var o = +t.ln.style.opacity || 0; stepWord(t, dt, o > (t.st === 'hid' ? (t.yur ? .3 : .72) : t.yur ? .01 : .12)); });
    if (PH) { cx = W / 2; cy = H * .29; }
    lab.forEach(function (l) { var d = l.a, on = gate ? gate(l.i < 4 ? 0 : 1) : f >= d[0] && f < d[1]; l.o += ((on ? 1 : 0) - l.o) * (1 - Math.exp(-dt * (on ? 6 : 8))); if (!on && l.o < .02) { l.t = -1; l.wait = false; l.o = 0; l.el.style.opacity = 0; l.el.classList.remove('on'); if (l.ch) { l.ch = 0; CH('och', l.el); } return; }
      if (l.t < 0 && !l.wait) { l.t = -.001 - (d[0] < 0 ? 1.3 : .1) - (l.i % 4) * .42; l.t -= 0; l.wait = true; } if (l.wait) { l.t += dt; if (l.t >= 0) l.wait = false; else { l.t = Math.min(l.t, -1e-4); return; } } else l.t += dt;
      var kx = PH ? 1.15 : 1, X = cx + d[3] * W * kx + Math.sin(nowS * .37 + l.i * 1.9) * 7, Y = cy + d[4] * H * (PH ? .78 : 1) + Math.cos(nowS * .31 + l.i * 2.3) * 7 + (d[0] < 0 ? -f * 140 : (.4 - f) * 160) * (.6 + (l.i % 3) * .25), tx = l.w + Math.max(34, W * .034); if (pos) { X = pos[l.i][0] * W + Math.sin(nowS * .37 + l.i * 1.9) * 7; Y = pos[l.i][1] * H + Math.cos(nowS * .31 + l.i * 2.3) * 7; } if (X + tx > W - 14) X = W - 14 - tx; X = Math.max(26, X); if (PH) { var P4 = (gate ? [[.08, .115], [.36, .175], [.52, .29], [.1, .335]] : [[.08, .17], [.34, .245], [.5, .41], [.14, .49]])[l.i % 4]; X = Math.min(W - 14 - tx, Math.max(26, P4[0] * W + Math.sin(nowS * .37 + l.i * 1.9) * 5)); Y = P4[1] * H + Math.cos(nowS * .31 + l.i * 2.3) * 5; }
      star(l, X, Y, l.o, sp); l.el.style.opacity = l.o.toFixed(3); l.el.style.transform = 'translate3d(' + (X + Math.max(24, W * .025)).toFixed(1) + 'px,' + Y.toFixed(1) + 'px,0) translateY(-50%) scale(' + (1 + sp * .1).toFixed(3) + ')'; if (l.t > .42) l.el.classList.add('on'); if (l.t > 1.5 && !l.ch) { l.ch = 1; CH('yon', l.el); } });
    x.globalAlpha = 1;
  }
  function init() {
    stage = document.getElementById('stage') || document.querySelector('#story .stage'); if (!stage) return; var GAL = !document.getElementById('stage'), de = document.documentElement; pos = GAL ? (de.dataset.variant === 'a' ? POS.gala : POS.gal) : POS[de.dataset.shakl] || null; cv = document.createElement('canvas'); cv.id = 'yz-cv'; cv.setAttribute('aria-hidden', 'true'); stage.appendChild(cv); x = cv.getContext('2d'); spr = sprite();
    stage.querySelectorAll('.stg').forEach(function (st, i) { var h = st.querySelector('h1,h2'); if (!h) return; h.setAttribute('aria-label', h.textContent); h.querySelectorAll('.ln').forEach(function (ln, j, all) { var em = ln.querySelector('em'); T.push(word(em || ln, em ? 'r' : ln.classList.contains('dim') ? 'd' : 'w', i === 0 && j === all.length - 1)); T[T.length - 1].ln = ln; }); });
    if (GAL) {   // Galaktika: its own engine moves the headlines; here only the first line changes word by word and the stars are born
      var p0 = document.getElementById('p0'), h1 = p0.querySelector('h1'), p1 = document.getElementById('p1'), hl = p1 && p1.querySelector('.hl'), em; h1.setAttribute('aria-label', h1.textContent); h1.innerHTML = '<span style="display:block">' + BOSH + '</span><em style="display:block;white-space:nowrap">' + ROT[0] + '</em>'; em = h1.querySelector('em'); T.push(word(em, 'r', true)); T[0].ln = p0;
      var num = function (e) { return e.style.opacity === '' ? 1 : +e.style.opacity; }; gate = function (k) { return k ? !!hl && p1.style.opacity !== '' && num(p1) * num(hl) > .4 : num(p0) > .5; };
      var lt = 0, vis = true; new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; }).observe(stage); requestAnimationFrame(function go(n) { requestAnimationFrame(go); var d = lt ? Math.min(.05, (n - lt) / 1000) : .016; lt = n; if (vis && !document.hidden) frame(0, n, d, W / 2, H / 2, 0); });
    }
    var win = !GAL && WIN[de.dataset.shakl]; if (win) LB = LB.map(function (d) { d = d.slice(); if (d[0] < 0) d[1] = win[0]; else { d[0] = win[1]; d[1] = win[2]; } return d; });
    LB.forEach(function (d, i) { var e = document.createElement('div'); e.className = 'yz-l'; e.innerHTML = d[2].split('').map(function (c, n) { return '<span style="--i:' + n + '">' + (c === ' ' ? '&nbsp;' : c) + '</span>'; }).join(''); stage.appendChild(e); lab.push({ a: d, i: i, k: d[6], el: e, o: 0, t: -1, w: e.offsetWidth, d: Array.from({ length: 64 }, function () { return [Math.random() * TAU, Math.random(), Math.random()]; }) }); });
    size(); addEventListener('resize', size); if (window.ResizeObserver) new ResizeObserver(function () { var r = stage.getBoundingClientRect(); if (Math.abs(r.width - W) > 1 || Math.abs(r.height - H) > 1) size(); }).observe(stage); if (document.fonts) document.fonts.ready.then(function () { lab.forEach(function (l) { l.w = l.el.offsetWidth; }); });
  }
  /* ---- the order form ---- */
  function forma(sec) {
    if (!sec || sec.classList.contains('yz-f') || !sec.querySelector('.rb-form')) return; sec.classList.add('yz-f'); sec.setAttribute('data-theme', 'dark'); var c = document.createElement('canvas'), g = c.getContext('2d'), form = sec.querySelector('.rb-form'), left = sec.querySelector('.rb-contact__l'); c.setAttribute('aria-hidden', 'true'); sec.prepend(c);
    var st = document.createElement('div'); st.className = 'yz-st'; st.setAttribute('aria-hidden', 'true');
    st.innerHTML = '<svg viewBox="-8 -6 120 132"><line class="rd" x1="6" y1="0" x2="6" y2="120"/><path d="M24 10H58A24 24 0 0 1 58 58H24"/><path d="M60 62L92 118"/><circle cx="6" cy="0" r="3.500"/><circle cx="6" cy="120" r="3.500"/><circle cx="58" cy="10" r="3.500"/><circle cx="82" cy="34" r="3.500"/><circle cx="58" cy="58" r="3.500"/><circle cx="92" cy="118" r="3.500"/></svg><p>Maydonlar to\'ldirilgani sari Ronna yulduz turkumi yonadi.</p>'; left.appendChild(st);
    var ln = st.querySelectorAll('line,path'), ci = st.querySelectorAll('circle'), F = [].slice.call(form.querySelectorAll('label.rn-field'));
    function upd() { F.forEach(function (l) { var i = l.querySelector('input,textarea'); l.classList.toggle('has', !!i.value); l.style.setProperty('--ly', (i.offsetTop + i.offsetHeight - 1) + 'px'); }); var v = F.map(function (l) { return !!l.querySelector('input,textarea').value.trim(); }); var s = [v[0], v[1], v[2] || v[3]]; s.forEach(function (o, i) { ln[i].classList.toggle('on', o); }); [v[0], v[0], v[1], v[1], v[1], v[2] || v[3]].forEach(function (o, i) { ci[i].classList.toggle('on', !!o); }); burst = Math.max(burst, 0); }
    var burst = 0; form.addEventListener('input', function () { upd(); burst = Math.min(1, burst + .1); }); form.addEventListener('focusin', upd);
    form.addEventListener('submit', function () { setTimeout(function () { var t = form.querySelector('.rn-toast'); if (t && !t.hidden) { ln.forEach(function (e) { e.classList.add('on'); }); ci.forEach(function (e) { e.classList.add('on'); }); st.classList.remove('ok'); void st.offsetWidth; st.classList.add('ok'); burst = 3; } }, 60); });
    // dust turning slowly around the form; it speeds up while the visitor types
    var S = Array.from({ length: innerWidth < 700 ? 260 : 620 }, function () { return [Math.random() * TAU, Math.pow(Math.random(), .7), Math.random(), Math.random()]; }), w = 1, h = 1, p = 1, vis = false, ang = 0, last = 0; spr = spr || sprite();
    function sz() { w = sec.clientWidth; h = sec.clientHeight; p = Math.min(devicePixelRatio || 1, 1.5); c.width = w * p; c.height = h * p; upd(); }
    function tick(t) { if (!vis) return; requestAnimationFrame(tick); var dt = Math.min(.05, (t - last) / 1000 || 0); last = t; ang += dt * (.05 + burst * .55); burst *= Math.exp(-dt * 1.3); g.setTransform(p, 0, 0, p, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; var fr = form.getBoundingClientRect(), sr = sec.getBoundingClientRect(), ox = fr.left - sr.left + fr.width / 2, oy = fr.top - sr.top + fr.height / 2, R0 = Math.max(w, h) * .66; g.globalAlpha = .34 + Math.min(.4, burst * .25); g.drawImage(spr, ox - R0 * .9, oy - R0 * .6, R0 * 1.8, R0 * 1.2);
      for (var i = 0; i < S.length; i++) { var s = S[i], r = R0 * (.42 + .75 * s[1]), a = s[0] + ang * (1.9 - s[1]) * 2 + 1.7 * Math.log(.4 + s[1]), X = ox + Math.cos(a) * r, Y = oy + Math.sin(a) * r * .56, z = .7 + s[2] * 1.7; if (X < -5 || Y < -5 || X > w + 5 || Y > h + 5) continue; g.globalAlpha = (.25 + .6 * s[3]) * (.7 + .3 * Math.sin(t / 1000 * (1 + 2 * s[2]) + s[0] * 9)); g.fillStyle = s[3] > .72 ? '#FFF1E8' : s[3] > .35 ? '#FF7A55' : '#D31A20'; g.fillRect(X, Y, z, z); if (s[2] > .97) { g.globalAlpha *= .9; g.drawImage(spr, X - 9, Y - 9, 18, 18); } } g.globalAlpha = 1; if (RM) vis = false; }
    new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; if (v && !vis) { vis = true; last = 0; requestAnimationFrame(tick); } else if (!v) vis = false; }).observe(sec); new ResizeObserver(sz).observe(sec); sz();
  }
  window.RonnaYulduz = { frame: frame, forma: forma, qosh: function (el) { var t = word(el, 'w'); t.yur = true; T.push(t); } };   // qosh: a small moving label also gathers from dust
  init();
})();
