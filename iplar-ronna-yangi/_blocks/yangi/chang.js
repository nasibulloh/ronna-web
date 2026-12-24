/* Ronna block: chang. A heading gathers from star dust, like the opening words (owner, 2026-12-24). The dust then stays: the word keeps standing as glowing, twinkling grains, like the big Ronna (.yon). The real text stays under it, faint, in its place:
   layout, search and screen readers are untouched. Once per visit for a section heading; service names gather each time their service comes up.
   RonnaChang.qur(root): all headings of a page. .yig(el): gather now or when it comes into view. .yash(el): hide again, ready for the next time. */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2, cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, G = [], raf = 0, last = 0, spr;
  var TANLA = '.vr-sec>h2,.vr-sec>:not(.vr-tr) h2,.yn h2,.a-f h2,.yx-h h1,.tu-h h1,.tu-kir h2,.tu-ar h2,.yn h3,.yn-mah>p,.a-f h3,.tu-key b,.tu-f h2';
  if (!RM) { var st = document.createElement('style'); st.textContent = '.chg{position:relative}.chg,.chg *{transition:-webkit-text-fill-color .45s ease}.chg-y,.chg-y *{-webkit-text-fill-color:transparent!important;transition:none}.chg>canvas{position:absolute;pointer-events:none;z-index:2;max-width:none}'
    + '.chg-t,.chg-t *{-webkit-text-fill-color:color-mix(in srgb,currentColor var(--chf,30%),transparent)}.yz-t.chg-t{background:none!important;animation:none!important;-webkit-text-fill-color:color-mix(in srgb,var(--a) var(--chf,30%),transparent)}.yz-t{position:relative}'
    + '.chg-q{position:absolute!important;pointer-events:none;display:block!important;opacity:1!important;filter:none!important;transform:none!important;animation:chg-kel .5s ease both}.chg-q canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none}.chg-q canvas:nth-child(2){animation:chg-mil 2.7s ease-in-out infinite alternate}.chg-q canvas:nth-child(3){animation:chg-mil 1.9s ease-in-out -1.1s infinite alternate}@keyframes chg-kel{from{opacity:0}}@keyframes chg-mil{from{opacity:.12}to{opacity:1}}'; document.head.appendChild(st); }
  function sprite() { var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.16, 'rgba(255,226,206,.9)'); r.addColorStop(.42, 'rgba(255,110,60,.34)'); r.addColorStop(1, 'rgba(255,30,20,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return c; }
  function rang(c) { var m = c.match(/[\d.]+/g) || [255, 255, 255], r = +m[0], g = +m[1], b = +m[2]; return r > 150 && g < 90 ? ['#E10014', '#FF4A36', '#FFD9C4', 1] : .3 * r + .59 * g + .11 * b > 128 ? ['#FFF6EE', '#FFF6EE', '#FF8A64', 1] : ['#0B0B0C', '#0B0B0C', '#E10014', 0]; }
  /* ---- the standing word: a glow with grains, and two more layers of grains that take turns. Only opacity moves, so it costs no script time ---- */
  var TL = {};
  function qolip(n, zich, yirik, pr) { var k = n + '/' + pr; if (TL[k]) return TL[k]; var N = Math.round(220 * pr), c = document.createElement('canvas'); c.width = c.height = N; var g = c.getContext('2d'); g.fillStyle = '#fff'; for (var i = 0, m = 220 * 220 * zich; i < m; i++) { var s = (.7 + Math.random() * yirik) * pr; g.globalAlpha = .45 + Math.random() * .55; g.fillRect(Math.random() * N, Math.random() * N, s, s); } return TL[k] = c; }
  function harflar(el) {
    var B = el.getBoundingClientRect(), kx = B.width / (el.offsetWidth || B.width) || 1, ky = B.height / (el.offsetHeight || B.height) || 1, W = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), rg = document.createRange(), g = document.createElement('canvas').getContext('2d'), n, L = [], yz = el.closest('.yz-t');
    while ((n = W.nextNode())) { var cs = getComputedStyle(n.parentNode), f = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily, fs = parseFloat(cs.fontSize); g.font = f; var m = g.measureText('H'), d = ((m.fontBoundingBoxAscent || fs) - (m.fontBoundingBoxDescent || fs * .3)) / 2, c = yz ? (yz.classList.contains('yz-r') ? 'rgb(255,42,47)' : yz.classList.contains('yz-d') ? 'rgb(200,196,190)' : 'rgb(247,246,243)') : cs.color;
      for (var i = 0; i < n.data.length; i++) { if (/\s/.test(n.data[i])) continue; rg.setStart(n, i); rg.setEnd(n, i + 1); var q = rg.getBoundingClientRect(); if (q.width) L.push({ h: n.data[i], x: (q.left - B.left) / kx, y: ((q.top + q.bottom) / 2 - B.top) / ky + d, f: f, fs: fs, c: c }); } }
    return { L: L, B: B, w: el.offsetWidth, h: el.offsetHeight };
  }
  var TIK = [];
  function och(el) { if (!el) return; var q = el.querySelector(':scope>.chg-q'); if (q) q.remove(); el.classList.remove('chg-t'); TIK = TIK.filter(function (e) { return e !== el; }); }
  function yon(el) {
    if (RM || !el) return; och(el); var H = harflar(el); if (!H.L.length || H.w < 4) return; var fs = 0; H.L.forEach(function (l) { fs = Math.max(fs, l.fs); });
    var pr = Math.min(devicePixelRatio || 1, 2), V = document.documentElement.clientWidth, b = Math.round(Math.min(56, fs * .75)), a1 = Math.max(0, Math.min(b, H.B.left)), a2 = Math.max(0, Math.min(b, V - H.B.right)), w = H.w + a1 + a2, h = H.h + 2 * b, q = document.createElement('span'); q.className = 'chg-q'; q.setAttribute('aria-hidden', 'true'); q.style.cssText = 'left:' + -a1 + 'px;top:' + -b + 'px;width:' + w + 'px;height:' + h + 'px';
    var mayda = fs < 34, oq = H.L.some(function (l) { return !rang(l.c)[3]; });   // dark letters in it: the ground is light, a red word glows less there
    for (var k = 0; k < 3; k++) {
      var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.ceil(w * pr); c.height = Math.ceil(h * pr); var yoz = function (chet, nur) { x.setTransform(pr, 0, 0, pr, a1 * pr, b * pr); H.L.forEach(function (l) { var rn = rang(l.c); x.font = l.f; if (nur) { x.shadowColor = rn[0] === '#E10014' ? oq ? 'rgba(225,0,20,.3)' : 'rgba(255,24,34,.95)' : rn[3] ? 'rgba(255,176,160,.62)' : 'rgba(225,0,20,.2)'; x.shadowBlur = fs * nur * pr; x.fillStyle = l.c; x.fillText(l.h, l.x, l.y); return; } x.fillStyle = x.strokeStyle = rn[0] === '#E10014' ? oq ? '#E10014' : '#FF3A3E' : rn[3] ? (/200,/.test(l.c) ? '#CFCAC3' : '#FFFAF5') : '#0B0B0C'; x.fillText(l.h, l.x, l.y); if (chet) { x.lineWidth = chet; x.lineJoin = 'round'; x.strokeText(l.h, l.x, l.y); } }); x.shadowColor = 'transparent'; x.shadowBlur = x.shadowOffsetX = 0; x.setTransform(1, 0, 0, 1, 0, 0); };
      yoz(k === 1 ? 0 : k ? Math.max(1.2, fs * .055) : fs * .012, 0); x.globalCompositeOperation = 'destination-in'; x.fillStyle = x.createPattern(k ? qolip('s' + k, k === 1 ? .26 : .13, 1.1, pr) : qolip('a', mayda ? .95 : .72, .9, pr), 'repeat'); x.fillRect(0, 0, c.width, c.height);
      if (k && !oq) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = x.createPattern(rangli(pr), 'repeat'); x.fillRect(0, 0, c.width, c.height); }
      if (!k) {   // the glow is made apart (Safari draws no shadow for a word outside the canvas), its solid word is taken out, then it goes under the grains
        var ust = c, uz = document.createElement('canvas'); uz.width = c.width; uz.height = c.height; x = uz.getContext('2d'); yoz(0, .5); yoz(0, .16); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = .8; yoz(0, 0); x = ust.getContext('2d'); x.globalCompositeOperation = 'destination-over'; x.drawImage(uz, 0, 0); }
      q.appendChild(c);
    }
    el.style.setProperty('--chf', mayda ? '66%' : '42%'); el.classList.add('chg-t'); el.classList.remove('chg-y'); el.appendChild(q); TIK.push(el); el._chW = H.w;
  }
  function rangli(pr) { var k = 'r/' + pr; if (TL[k]) return TL[k]; var N = Math.round(180 * pr), c = document.createElement('canvas'); c.width = c.height = N; var g = c.getContext('2d'); for (var i = 0; i < 190; i++) { g.fillStyle = i % 3 ? '#FF8A64' : '#FF4A36'; var s = (1 + Math.random()) * pr; g.fillRect(Math.random() * N, Math.random() * N, s, s); } return TL[k] = c; }
  function zarra(el, kichik) {   // grains inside every letter, measured where the letter stands
    var B = el.getBoundingClientRect(); if (B.width < 4 || B.height < 4) return null; var w = Math.ceil(B.width), h = Math.ceil(B.height), c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d', { willReadFrequently: true }), W = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), rg = document.createRange(), n, L = [], fs = 16;
    while ((n = W.nextNode())) { var cs = getComputedStyle(n.parentNode), rn = rang(cs.color); g.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; fs = Math.max(fs, parseFloat(cs.fontSize)); var m = g.measureText('H'), as = m.fontBoundingBoxAscent || fs, ds = m.fontBoundingBoxDescent || fs * .3;
      for (var i = 0; i < n.data.length; i++) { if (/\s/.test(n.data[i])) continue; rg.setStart(n, i); rg.setEnd(n, i + 1); var q = rg.getBoundingClientRect(); if (!q.width) continue; g.fillText(n.data[i], q.left - B.left, (q.top + q.bottom) / 2 - B.top + (as - ds) / 2); L.push([q.left - B.left, q.right - B.left, q.top - B.top, q.bottom - B.top, rn]); } }
    var D = g.getImageData(0, 0, w, h).data, P = [], s = Math.max(1.3, Math.min(2.6, fs / 30)), sum = 0; L.forEach(function (l) { sum += (l[1] - l[0]) * fs; }); s = Math.max(s, Math.sqrt(sum / (kichik ? 9000 : 12000)));
    L.forEach(function (l) { for (var y = Math.max(0, l[2]); y < Math.min(h, l[3]); y += s) for (var x = Math.max(0, l[0]); x < Math.min(w, l[1]); x += s) { var a = Math.min(w - 1, (x + Math.random() * s) | 0), b = Math.min(h - 1, (y + Math.random() * s) | 0); if (D[(b * w + a) * 4 + 3] > 110) { var r4 = Math.random(); P.push([a, b, Math.random(), Math.random(), r4, l[4][r4 > .82 ? 2 : r4 > .4 ? 1 : 0], l[4][3]]); } } });
    P.sort(function (a, b) { return a[5] < b[5] ? -1 : a[5] > b[5] ? 1 : 0; }); return { P: P, w: w, h: h, B: B, k: Math.min(1, Math.max(.4, fs / 76)) };
  }
  function boshla(el, tez) {
    var z = zarra(el, tez); if (!z || !z.P.length) { el.classList.remove('chg-y'); return; } toxta(el); spr = spr || sprite();
    var V = document.documentElement.clientWidth, a = Math.max(0, Math.min(130, z.B.left)), b = Math.max(0, Math.min(170, V - z.B.right)), t = 90, pr = Math.min(devicePixelRatio || 1, 2), c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); c.width = Math.round((z.w + a + b) * pr); c.height = Math.round((z.h + 2 * t) * pr);
    c.style.cssText = 'left:' + -a + 'px;top:' + -t + 'px;width:' + (z.w + a + b) + 'px;height:' + (z.h + 2 * t) + 'px'; el.appendChild(c); G.push({ el: el, c: c, x: c.getContext('2d'), z: z, a: a, t: t, pr: pr, u: 0, D: tez ? 1.25 : 1.9 }); if (!raf) { last = 0; raf = requestAnimationFrame(kadr); }
  }
  function toxta(el) { G = G.filter(function (g) { if (g.el !== el) return true; g.c.remove(); return false; }); }
  function kadr(now) {
    var dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
    G = G.filter(function (g) {
      g.u += dt / g.D; var u = g.u, x = g.x, P = g.z.P, w = g.z.w, k = g.z.k, son = u > .8 ? 1 - (u - .8) / .2 : 1; if (u > .72 && !g.y) { g.y = 1; yon(g.el); if (!g.el.classList.contains('chg-t')) g.el.classList.remove('chg-y'); } if (u >= 1) { g.c.remove(); return false; }
      x.setTransform(g.pr, 0, 0, g.pr, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, g.c.width, g.c.height); x.translate(g.a, g.t); var rn = '';
      for (var n = 0; n < P.length; n++) { var p = P[n], a = cl(u * 1.55 - p[0] / w * .32 - p[3] * .23); if (!a) continue; var e = 1 - Math.pow(1 - a, 3), q = 1 - e, sw = q * (2.6 + p[4] * 2), rad = q * (70 + 210 * p[2]) * k, r = .75 + p[2] * 1.15, X = p[0] + Math.cos(p[3] * TAU + sw) * rad + q * 60 * k, Y = p[1] + Math.sin(p[3] * TAU + sw) * rad * .55;
        if (rn !== p[5]) { rn = p[5]; x.fillStyle = rn; x.globalCompositeOperation = p[6] ? 'lighter' : 'source-over'; } x.globalAlpha = Math.min(1, a * 2.4) * son * .95; x.fillRect(X - r / 2, Y - r / 2, r, r); if (p[2] > .987 && p[6]) x.drawImage(spr, X - 9 * k, Y - 9 * k, 18 * k, 18 * k); }
      return true; });
    raf = G.length ? requestAnimationFrame(kadr) : 0;
  }
  var io = !RM && window.IntersectionObserver ? new IntersectionObserver(function (E) { E.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); var el = e.target; (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { boshla(el, el._chTez); }); }); }, { rootMargin: '0px 0px -8% 0px', threshold: .3 }) : null;
  function yig(el, tez) { if (!io || !el) return; clearTimeout(el._ch); if (el._chBor) return; el._chBor = 1; el._chTez = tez; el.classList.add('chg', 'chg-y'); io.observe(el); }
  function yash(el, d) { if (!io || !el || !el._chBor && el.classList.contains('chg-y')) return; clearTimeout(el._ch); el._ch = setTimeout(function () { el._chBor = 0; io.unobserve(el); toxta(el); och(el); el.classList.add('chg', 'chg-y'); }, d || 0); }
  function qur(root) { if (!io) return; [].forEach.call((root || document).querySelectorAll(TANLA), function (h) { if (h.offsetWidth) yig(h); }); }
  var sur = 0, kut = 0; function qayta(hamma) { clearTimeout(kut); kut = setTimeout(function () { TIK.slice().forEach(function (e) { if (!e.isConnected) och(e); else if (hamma === true || e.offsetWidth !== e._chW) yon(e); }); }, 160); }   // a new width or theme: the grains are cut again
  document.addEventListener('ronna:theme', function () { qayta(true); });
  addEventListener('resize', function () { qayta(true); G.slice().forEach(function (g) { if (Math.abs(g.el.offsetWidth - g.z.w) > 2) { g.el.classList.remove('chg-y'); toxta(g.el); } }); });
  /* ---- every other text of the site, buttons and menus too (owner, 2026-12-24): the same dust, cut finer so that it reads. A grain mask over the letters and a glow in their own colour;
     no canvas, so any number of them is cheap. A button keeps its ground: only its words are wrapped. The working product screens stay as real programs look. ---- */
  var EKRAN = '.vr-m h3,.vr-r,.tu-rasm,.ek-stage,.ek-win,.ek-ph,.kz,.ta,.te,.vt-v,.chg,.yz-t,.yz-l,.chx,ch-x,svg,script,style,noscript,textarea,select,pre,canvas';
  function mato() {
    var pr = Math.min(devicePixelRatio || 1, 2), T = 160, c = document.createElement('canvas'); c.width = c.height = T * pr; var g = c.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000';
    for (var i = 0; i < T * T * .5; i++) { var s = (.55 + Math.random() * .7) * pr; g.globalAlpha = .7 + Math.random() * .3; g.fillRect(Math.random() * c.width, Math.random() * c.height, s, s); }
    var u = 'url(' + c.toDataURL() + ')', st = document.createElement('style'); st.textContent = '.chx,ch-x{-webkit-mask:' + u + ' 0 0/' + T + 'px;mask:' + u + ' 0 0/' + T + 'px;text-shadow:0 0 .14em color-mix(in srgb,currentColor 45%,transparent),0 0 .5em color-mix(in srgb,currentColor 50%,rgba(255,70,60,.5));padding:.45em;margin:-.45em}ch-x{pointer-events:none}'; document.head.appendChild(st);
    var j = st.sheet.cssRules[0].style, n = 0; addEventListener('scroll', function () { sur = performance.now(); }, { passive: true }); setInterval(function () { if (document.hidden || performance.now() - sur < 260) return; if (TIK.some(function (e) { return e.offsetWidth !== e._chW; })) qayta(); n++; var v = (n * 47 % T) + 'px ' + (n * 83 % T) + 'px'; j.webkitMaskPosition = v; j.maskPosition = v; }, 520);   // the grains change places: the words shimmer
  }
  function bir(n) {
    if (!/\S/.test(n.data)) return; var e = n.parentElement; if (!e || e.closest(EKRAN)) return;
    var x = document.createElement('ch-x'); e.insertBefore(x, n); x.appendChild(n);
  }
  function hamma(root) { if (root.nodeType === 3) return bir(root); if (root.nodeType !== 1 || root.closest(EKRAN)) return; var W = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.nodeType === 1 ? n.matches(EKRAN) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP : NodeFilter.FILTER_ACCEPT; } }), n, L = []; while ((n = W.nextNode())) L.push(n); L.forEach(bir); }
  function kuzat() {
    if (RM || !window.CSS || !(CSS.supports('mask-size', '1px') || CSS.supports('-webkit-mask-size', '1px'))) return; mato(); hamma(document.body);
    new MutationObserver(function (M) { M.forEach(function (m) {
      var e = m.target; if (e.nodeType === 1 && e.classList.contains('chg-t') && !e.querySelector(':scope>.chg-q') && TIK.indexOf(e) >= 0) { yon(e); return; }   // a standing word got a new text
      [].forEach.call(m.addedNodes, function (n) { if (n.isConnected && (n.nodeType === 1 || n.nodeType === 3)) hamma(n); }); }); }).observe(document.body, { childList: true, subtree: true });
  }
  window.RonnaChang = { hamma: kuzat, qur: qur, yig: yig, yash: yash, yon: yon, och: och };
  if (!document.getElementById('story')) document.addEventListener('DOMContentLoaded', function () { qur(); kuzat(); });   // service pages; the home calls both itself
})();
