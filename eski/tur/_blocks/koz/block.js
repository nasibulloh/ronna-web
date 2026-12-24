/* Ronna block: koz (owner, 2026-12-23): what an AI camera sees. Real licensed footage; objects, outlines and poses were found in it by a
   detection model beforehand (rasm/<clip>.json, 12 frames a second), so every mark follows a real thing. Rules (states, zones) run here.
   RonnaKoz.mount(host, { klip, kor: 'video'|'anonim'|'fazo', mini, still, onState }) -> { play, pause, kor(v), klip(k), destroy }
   Footage: Intel IoT DevKit sample-videos (CC BY 4.0, cut and scaled) and Mixkit free license. */
(function () {
  'use strict';
  var BASE = new URL('rasm/', document.currentScript.src).href, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, W = 960, H = 540, FPS = 12;
  var C = { g: '#2BE08A', r: '#FF3B4E', y: '#FFC247', w: '#E9EDF2' }, RGB = { g: [.17, .88, .54], r: [1, .23, .3], y: [1, .76, .28], w: [.91, .93, .95] };
  var BONE = [[5, 7], [7, 9], [6, 8], [8, 10], [5, 6], [5, 11], [6, 12], [11, 12], [11, 13], [13, 15], [12, 14], [14, 16]];
  function mid(b) { return (b[0] + b[2]) / 2; }
  function speed(t, i) { var a = Math.max(0, i - 6), b = Math.min(t.b.length - 1, i + 6), A = t.b[a], B = t.b[b], h = (B[3] - B[1]) || 1; return Math.hypot(mid(B) - mid(A), B[3] - A[3]) / h / Math.max(1, b - a) * FPS; }
  function inside(p, x, y) { var c = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }
  /* st(track, i, f): state of one object now: [colour, words]. kpi(list): the figures beside the picture. */
  var K = {
    ishchi: { nom: 'Ishchilar xavfsizligi', kam: 'Kamera 02, sex', zona: [[486, 262], [960, 372], [960, 540], [214, 540]], zt: 'Texnika yuradigan hudud',
      st: function (t, i) { var b = t.b[i]; return inside(this.zona, mid(b), b[3] - 4) ? ['r', 'Xavfli hududda'] : ['g', 'Kaska, nimcha: bor']; },
      kpi: function (L) { var r = L.filter(function (o) { return o.s === 'r'; }).length; return [['Kadrda', L.length + ' ishchi'], ['Himoya kiyimi', '100%'], ['Xavfli hududda', r + ' kishi', r ? 'r' : 'g']]; },
      soz: { r: 'Ishchi texnika yo\'liga kirdi. Smena boshlig\'iga xabar yuborildi.', g: 'Hamma xavfsiz hududda.' } },
    dokon: { nom: "Do'kon va ombor", kam: 'Kamera 05, savdo zali',
      st: function (t, i) { var k = t.k && t.k[i], b = t.b[i]; if (k) { var up = (k[19] > 0 && k[19] < k[11] + 8) || (k[21] > 0 && k[21] < k[13] + 8); if (up) return ['y', 'Javondan olmoqda']; } return speed(t, i) > .22 ? ['w', 'Yurmoqda'] : ['g', 'Mahsulot tanlayapti']; },
      kpi: function (L) { var g = L.filter(function (o) { return o.s !== 'w'; }).length; return [['Zalda', L.length + ' xaridor'], ['Javon oldida', g + ' kishi', 'g'], ['Navbat', "Yo'q"]]; },
      soz: { y: "Xaridor javonga qo'l uzatdi. Mahsulotga qiziqish hisobga olindi.", g: "Xaridorlar o'ng javon oldida ko'p to'xtayapti." } },
    avtobus: { nom: "Avtobus yo'lovchilari", kam: '67-avtobus, salon', min: 100,
      st: function (t, i) { var b = t.b[i]; return (b[3] - b[1]) / (b[2] - b[0]) > 2.1 ? ['y', 'Tik turibdi'] : ['g', "O'tiribdi"]; },
      kpi: function (L) { var y = L.filter(function (o) { return o.s === 'y'; }).length; return [["Yo'lovchi", L.length + ' kishi'], ["O'tirgan", (L.length - y) + ' kishi', 'g'], ['Tik turgan', y + ' kishi', 'y']]; },
      soz: { y: "Salon bo'sh. Bu yo'nalishda oraliqni uzaytirish mumkin.", g: "Hamma o'tiribdi." } },
    haydovchi: { nom: 'Haydovchi nazorati', kam: 'Kabina kamerasi', one: true,
      st: function (t, i, f, d) { if (t.c === 'cell phone') return ['r', 'Telefon']; return d.t.some(function (p) { return p.c === 'cell phone' && f >= p.f - 3 && f < p.f + p.b.length + 6; }) ? ['r', 'Telefonda gaplashmoqda'] : ['g', "Diqqati yo'lda"]; },
      kpi: function (L) { var r = L.some(function (o) { return o.s === 'r'; }); return [['Diqqat', r ? 'Chalg\'igan' : "Yo'lda", r ? 'r' : 'g'], ["Qo'llar rulda", r ? '1 ta' : '2 ta'], ['Ogohlantirish', r ? 'Berildi' : "Yo'q", r ? 'r' : '']]; },
      soz: { r: "Haydovchi telefonda. Kabinada ovozli ogohlantirish yoqildi.", g: "Haydovchi yo'lga qarayapti." } },
    turargoh: { nom: 'Avtoturargoh', kam: "Kamera 01, to'xtash joyi",
      st: function (t, i) { var c = t.c; return c === 'person' ? ['y', 'Piyoda'] : c === 'bicycle' ? ['y', 'Velosiped'] : speed(t, i) > .06 ? ['g', 'Avtomobil, harakatda'] : ['w', 'Avtomobil']; },
      kpi: function (L) { var a = L.filter(function (o) { return o.s !== 'y'; }).length; return [['Avtomobil', a + ' ta', 'g'], ['Piyoda, velosiped', (L.length - a) + ' ta', 'y'], ["Bo'sh joy", '12 ta']]; },
      soz: { y: "Yo'lda piyoda bor. Shlagbaum sekin ochiladi.", g: "Avtomobil bo'sh joyga yo'naltirildi." } },
    meva: { nom: 'Mahsulot saralash', kam: 'Konveyer 1, qabul',
      st: function (t) { return t.nom ? [t.hol || 'g', t.nom] : ['g', 'Mahsulot']; },
      kpi: function (L, d, f) { var n = d.t.filter(function (t) { return t.f <= f; }), r = n.filter(function (t) { return t.hol === 'r'; }).length; return [['Sanaldi', n.length + ' dona'], ['Yaroqli', (n.length - r) + ' dona', 'g'], ['Chiqarib olindi', r + ' dona', r ? 'r' : '']]; },
      soz: { r: "Shakli me'yorga mos emas. Alohida qutiga ajratiladi.", g: 'Mahsulot turi va holati aniqlandi.' } },
    oqim: { nom: 'Odamlar oqimi', kam: "Yer osti yo'lagi",
      st: function (t, i) { var a = t.b[Math.max(0, i - 5)], b = t.b[Math.min(t.b.length - 1, i + 5)]; return (b[3] - b[1]) > (a[3] - a[1]) * 1.012 ? ['y', 'Kelmoqda'] : ['g', 'Ketmoqda']; },
      kpi: function (L) { var y = L.filter(function (o) { return o.s === 'y'; }).length; return [['Kadrda', L.length + ' kishi'], ['Kelmoqda', y + ' kishi', 'y'], ['Ketmoqda', (L.length - y) + ' kishi', 'g']]; },
      soz: { y: "Oqim erkin. Tiqilish xavfi yo'q.", g: "Oqim erkin. Tiqilish xavfi yo'q." } },
    ofis: { nom: 'Ofis bandligi', kam: 'Kamera 08, ofis',
      st: function (t, i) { return speed(t, i) > .3 ? ['y', 'Harakatda'] : ['g', 'Ish joyida']; },
      kpi: function (L) { var y = L.filter(function (o) { return o.s === 'y'; }).length; return [['Ofisda', L.length + ' kishi'], ['Ish joyida', (L.length - y) + ' kishi', 'g'], ['Harakatda', y + ' kishi', 'y']]; },
      soz: { y: "O'ng qator to'la, chap qatorda bo'sh joylar bor.", g: "O'ng qator to'la, chap qatorda bo'sh joylar bor." } }
  };
  K.suhbat = { nom: "Yo'l nazorati", kam: "Yo'l kamerasi 14", at0: 2, faqat: 1,
      st: function (t) { return t.c === 'cell phone' ? ['r', 'Telefon'] : ['r', 'Telefonda gaplashmoqda']; },
      kpi: function () { return [['Haydovchi', "1 kishi"], ["Qo'lida", 'Telefon', 'r'], ['Xabar', 'Yuborildi', 'r']]; },
      soz: { r: "Haydovchi rulda telefonda gaplashmoqda. Holat yozib olindi." } };
  var MOSH = function (t, i) { return t.c === 'person' ? ['y', 'Piyoda'] : null; };
  K.chorraha = { nom: 'Chorraha', kam: 'Kamera 01, chorraha', faqat: 1,
      st: function (t, i) { return MOSH(t) || (speed(t, i) < .1 ? ['r', 'Kutmoqda'] : ['g', 'Harakatda']); },
      kpi: function (L) { var y = L.filter(function (o) { return o.s === 'r'; }).length; return [['Kadrda', L.length + ' mashina'], ['Kutmoqda', y + ' ta', 'r'], ['Harakatda', (L.length - y) + ' ta', 'g']]; },
      soz: { r: "Yon tomonda mashinalar to'planmoqda. Yashil chiroqni uzaytirish taklif qilindi.", g: "Chorrahada harakat erkin." } };
  /* the road from above, cars come from afar (Mixkit 3124; real plates are blurred, the shown one is a sample) */
  var TZ = [64, 69, 67, 96, 66, 62];
  K.yolkam = { nom: "Yo'l kamerasi", kam: "Kamera 03, magistral", faqat: 1, at0: 6,
      st: function (t, i, f, d) { var n = d.t.indexOf(t), v = TZ[n % 6] + Math.round(Math.sin(i * .14 + n)); return v > 90 ? ['r', v + ' km/soat'] : ['g', n ? v + ' km/soat' : '01 A 123 BC, ' + v + ' km/soat']; },
      kpi: function (L) { var r = L.filter(function (o) { return o.s === 'r'; }).length; return [['Kadrda', L.length + ' mashina'], ['Tezlik oshgan', r + ' ta', r ? 'r' : ''], ['Ruxsat', '70 km/soat']]; },
      soz: { r: "Tezlik oshdi: ruxsat 70 km/soat. Vaqt va yo'lak yozib olindi.", g: "Raqam, tezlik va yo'lak aniqlandi." } };
  var KATTA = { yolkam: 1, suhbat: 1, chorraha: 1,  ishchi: 1, haydovchi: 1, avtobus: 1, oqim: 1, ofis: 1 };   // clips with a large file; used only with o.katta
  var CACHE = {};
  function data(k) { return CACHE[k] || (CACHE[k] = fetch(BASE + k + '.json').then(function (r) { return r.json(); }).then(function (d) { var m = K[k].min; if (m) d.t = d.t.filter(function (t) { return t.b.length >= m; }); return d; })); }
  function pic(s) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = s; }); }

  /* ---- 3D: the scene as points, depth taken from the picture itself ---- */
  function fazo(cv) {
    var gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) return null;
    var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec4 c;uniform vec4 v;uniform vec2 s;varying vec4 k;void main(){float cy=cos(v.x),sy=sin(v.x),cx=cos(v.y),sx=sin(v.y);vec3 q=p;q.z+=v.z;q=vec3(cy*q.x+sy*q.z,q.y,-sy*q.x+cy*q.z);q=vec3(q.x,cx*q.y-sx*q.z,sx*q.y+cx*q.z);q.z-=v.z+v.w;float z=-q.z;gl_Position=vec4(q.x*2./1.7778,q.y*2.,0.,max(z,.01));if(z<.12)gl_Position=vec4(9.,9.,9.,1.);gl_PointSize=clamp(s.x*c.a/z,1.,s.y);k=c;}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 k;void main(){vec2 d=gl_PointCoord-.5;if(dot(d,d)>.25)discard;gl_FragColor=vec4(k.rgb,1.);}')); gl.linkProgram(pr); gl.useProgram(pr);
    var ap = gl.getAttribLocation(pr, 'p'), ac = gl.getAttribLocation(pr, 'c'), uv = gl.getUniformLocation(pr, 'v'), us = gl.getUniformLocation(pr, 's'), B0 = gl.createBuffer(), B1 = gl.createBuffer(), n0 = 0, Z = null, dyn = new Float32Array(7 * 26000), V = [0, 0, 1.5, 0];
    gl.enableVertexAttribArray(ap); gl.enableVertexAttribArray(ac); gl.clearColor(.027, .03, .038, 1);
    var zz = function (d) { return 1 / (d * 1.15 + .3); };
    function at(u, v) { var x = Math.max(0, Math.min(319, u * 320 | 0)), y = Math.max(0, Math.min(179, v * 180 | 0)); return Z[y * 320 + x] / 255; }
    function put(bg, z) {
      var c = document.createElement('canvas'), g; c.width = 320; c.height = 180; g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(z, 0, 0, 320, 180); var d = g.getImageData(0, 0, 320, 180).data; Z = new Uint8Array(57600); for (var i = 0; i < 57600; i++) Z[i] = d[i * 4];
      g.drawImage(bg, 0, 0, 320, 180); d = g.getImageData(0, 0, 320, 180).data; var o = new Float32Array(57600 * 7), n = 0;
      for (var y = 1; y < 179; y++) for (var x = 1; x < 319; x++) { i = y * 320 + x; var e = Math.abs(Z[i + 1] - Z[i - 1]) + Math.abs(Z[i + 320] - Z[i - 320]); if (e > 26) continue; var q = zz(Z[i] / 255), l = (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255, l2 = (d[i * 4 + 4] * .3 + d[i * 4 + 5] * .59 + d[i * 4 + 6] * .11) / 255, l3 = (d[i * 4 + 1280] * .3 + d[i * 4 + 1281] * .59 + d[i * 4 + 1282] * .11) / 255, ed = Math.min(1, (Math.abs(l - l2) + Math.abs(l - l3)) * 5), a = Math.min(1, (.1 + l * .3 + ed * .55) * (1.25 - q * .2));
        o[n++] = ((x + .5) / 320 - .5) * 1.7778 * q; o[n++] = (.5 - (y + .5) / 180) * q; o[n++] = -q; o[n++] = a * .82; o[n++] = a * .9; o[n++] = Math.min(1, a * 1.08); o[n++] = 1; }
      n0 = n / 7; gl.bindBuffer(gl.ARRAY_BUFFER, B0); gl.bufferData(gl.ARRAY_BUFFER, o.subarray(0, n), gl.STATIC_DRAW);
    }
    function bind(b) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(ap, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(ac, 4, gl.FLOAT, false, 28, 12); }
    function deep(o) { var b = o.b, foot = at(mid(b) / W, Math.min(.985, (b[3] - 3) / H)); return zz(o.sit ? Math.max(foot * .92, at(mid(b) / W, (b[1] + b[3]) / 2 / H)) : foot) * .985; }
    function world(x, y, q) { return [(x / W - .5) * 1.7778 * q, (.5 - y / H) * q, -q]; }
    function proj(p) { var cy = Math.cos(V[0]), sy = Math.sin(V[0]), cx = Math.cos(V[1]), sx = Math.sin(V[1]), x = p[0], y = p[1], z = p[2] + V[2], a = cy * x + sy * z, b = -sy * x + cy * z; x = a; z = b; a = cx * y - sx * z; b = sx * y + cx * z; y = a; z = -(b - V[2] - V[3]); if (z < .12) return null; return [(x / 1.7778 / z + .5) * W, (.5 - y / z) * H, z]; }
    function draw(L, t) {
      V = [Math.sin(t * .28) * .2, .1 + Math.sin(t * .19) * .05, 1.45, .22]; gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform4f(uv, V[0], V[1], V[2], V[3]); gl.uniform2f(us, cv.width / 320 * 1.5, cv.width / 60); bind(B0); gl.drawArrays(gl.POINTS, 0, n0);
      var n = 0; L.slice().sort(function (a, b) { return deep(b) - deep(a); }).forEach(function (o) { if (!o.p) return; var q = deep(o), c = RGB[o.s], b = o.b, st = Math.max(3, Math.min(6, (b[3] - b[1]) / 60)), P = o.p, y, x, i, w = b[2] - b[0];
        for (y = b[1]; y < b[3]; y += st) { var xs = []; for (i = 0; i < P.length; i += 2) { var j = (i + 2) % P.length, y0 = P[i + 1], y1 = P[j + 1]; if ((y0 > y) !== (y1 > y)) xs.push(P[i] + (y - y0) / (y1 - y0) * (P[j] - P[i])); } xs.sort(function (a, b) { return a - b; });
          for (i = 0; i + 1 < xs.length; i += 2) { var m = (xs[i] + xs[i + 1]) / 2, h = Math.max(1, (xs[i + 1] - xs[i]) / 2); for (x = xs[i]; x <= xs[i + 1] && n < dyn.length - 7; x += st) { var e = Math.abs(x - m) / h, bulge = Math.sqrt(Math.max(0, 1 - e * e)), z = q - bulge * h / W * 1.5 * q, a = .3 + .7 * e * e, k = world(x, y, z); dyn[n++] = k[0]; dyn[n++] = k[1]; dyn[n++] = k[2]; dyn[n++] = c[0] * a + .1 * bulge; dyn[n++] = c[1] * a + .1 * bulge; dyn[n++] = c[2] * a + .1 * bulge; dyn[n++] = st / 3; } } } });
      if (n) { gl.bindBuffer(gl.ARRAY_BUFFER, B1); gl.bufferData(gl.ARRAY_BUFFER, dyn.subarray(0, n), gl.DYNAMIC_DRAW); bind(B1); gl.drawArrays(gl.POINTS, 0, n / 7); }
    }
    return { put: put, draw: draw, world: world, proj: proj, deep: deep, lose: function () { var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); } };
  }

  function mount(host, o) {
    o = o || {}; var el = document.createElement('div'), kor = o.kor || 'video', key = '', D = null, E = null, on = false, raf = 0, t0 = 0, dead = false, F = null, ready3 = '', trail = {}, lastK = '', clock = 0, prev = 0, tk = 0;
    el.className = 'kz' + (o.mini ? ' kz-mini' : ''); el.innerHTML = '<div class="kz-v"><video muted loop playsinline preload="' + (o.mini ? 'none' : 'metadata') + '" tabindex="-1"></video><img class="kz-e" alt=""><canvas class="kz-3"></canvas><canvas class="kz-o" role="img"></canvas><div class="kz-hud"><span class="kz-cam"><i></i><b></b></span><time>14:02:00</time></div></div>' + (o.mini ? '' : '<aside class="kz-a"><div class="kz-k"></div><p class="kz-s" aria-live="off"></p><div class="kz-l"></div></aside>'); host.appendChild(el);
    var q = function (s) { return el.querySelector(s); }, vd = q('video'), ed = q('.kz-e'), c3 = q('.kz-3'), cv = q('.kz-o'), g = cv.getContext('2d'), S = 1;
    function size() { var b = q('.kz-v'), w = b.clientWidth, d = Math.min(2, devicePixelRatio || 1); if (!w) return; S = Math.max(w / W, b.clientHeight / H); cv.width = Math.round(W * S * d); cv.height = Math.round(H * S * d); c3.width = Math.min(1400, cv.width); c3.height = Math.round(c3.width * H / W); g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); paint(); }
    function list(f) { var L = [], i0 = Math.floor(f); D.t.forEach(function (t, n) { var i = i0 - t.f; if (i < 0 || i >= t.b.length) return; var a = t.b[i], b = t.b[Math.min(t.b.length - 1, i + 1)], m = f - i0, s = E.st(t, i, i0, D), p = t.p[i] || t.p[i - 1] || t.p[i + 1] || 0; L.push({ n: n, c: t.c, b: a.map(function (v, j) { return v + (b[j] - v) * m; }), p: p, k: t.k && t.k[i], s: s[0], x: s[1], sit: key === 'avtobus' || key === 'haydovchi', age: Math.min(1, i / 5, (t.b.length - 1 - i) / 4) }); }); return L; }
    function path(P) { g.beginPath(); for (var i = 0; i < P.length; i += 2) i ? g.lineTo(P[i], P[i + 1]) : g.moveTo(P[i], P[i + 1]); g.closePath(); }
    function corners(x, y, w, h, c) { var l = Math.min(22, w * .28, h * .28); g.lineWidth = 2.6; g.strokeStyle = c; g.beginPath(); [[x, y, 1, 1], [x + w, y, -1, 1], [x + w, y + h, -1, -1], [x, y + h, 1, -1]].forEach(function (p) { g.moveTo(p[0] + p[2] * l, p[1]); g.lineTo(p[0], p[1]); g.lineTo(p[0], p[1] + p[3] * l); }); g.stroke(); }
    var taken = [], tepa = host.closest && host.closest('.vr-kino') ? 124 : 0;
    function label(x, y, s, c, dark) { var fs = Math.max(13, Math.min(26, 13 / S)); if (o.mini && !o.yoz) return; g.font = '600 ' + fs + 'px Manrope,system-ui,sans-serif'; var w = g.measureText(s).width + fs * 1.1, h = fs * 1.75; x = Math.max(4, Math.min(W - w - 4, x)); y = Math.max(h + 4, y); for (var n = 0; n < 5; n++) { var hit = taken.filter(function (r) { return x < r[0] + r[2] && x + w > r[0] && y - h < r[1] && y > r[1] - r[3]; })[0]; if (!hit) break; y = hit[1] - hit[3] - 3; if (y < h + 4) return; } taken.push([x, y, w, h]); g.fillStyle = c; g.beginPath(); g.roundRect ? g.roundRect(x, y - h, w, h, 5) : g.rect(x, y - h, w, h); g.fill(); g.fillStyle = '#08090b'; g.fillText(s, x + fs * .55, y - h * .31); }
    function paint() {
      if (!D || !S) return; var f = Math.min(D.n - 1.01, clock * FPS % D.n), L = list(f), ano = kor === 'anonim', d3 = kor === 'fazo' && F && ready3 === key; taken = []; g.clearRect(0, 0, W, H);
      if (E.zona && !d3) { path([].concat.apply([], E.zona)); var hot = L.some(function (x) { return x.s === 'r'; }); g.fillStyle = hot ? 'rgba(255,59,78,.2)' : 'rgba(255,194,71,.13)'; g.fill(); g.setLineDash([12, 9]); g.lineWidth = 2; g.strokeStyle = hot ? C.r : C.y; g.stroke(); g.setLineDash([]); if (!o.mini) { var z = Math.max(13, 13 / S); g.font = '600 ' + z + 'px Manrope,system-ui,sans-serif'; g.fillStyle = hot ? C.r : C.y; g.fillText(E.zt, 262 + z * 1.4, 526); } }
      if (d3) { F.draw(L, tk);
        if (E.zona) { var hz = L.some(function (x) { return x.s === 'r'; }), Q = E.zona.map(function (p) { return F.proj(F.world(p[0], p[1], F.deep({ b: [p[0], p[1], p[0], p[1] + 2] }))); }); if (Q.every(Boolean)) { path([].concat.apply([], Q.map(function (p) { return [p[0], p[1]]; }))); g.fillStyle = hz ? 'rgba(255,59,78,.16)' : 'rgba(255,194,71,.1)'; g.fill(); g.setLineDash([12, 9]); g.lineWidth = 2; g.strokeStyle = hz ? C.r : C.y; g.stroke(); g.setLineDash([]); } }
        L.forEach(function (x) { var z = F.deep(x), b = x.b, w = (b[2] - b[0]) / 2, A = [], dz = Math.min(.16, w / W * 1.7 * z); [[b[0], b[3], z + dz], [b[2], b[3], z + dz], [b[2], b[3], z - dz], [b[0], b[3], z - dz]].forEach(function (p) { var y3 = (.5 - b[3] / H) * z, xx = (p[0] / W - .5) * 1.7778 * z, y4 = (.5 - b[1] / H) * z; A.push(F.proj([xx, y3, -p[2]]), F.proj([xx, y4, -p[2]])); }); if (!A.every(Boolean)) return; g.globalAlpha = x.age * .85; g.strokeStyle = C[x.s]; g.lineWidth = 1.6; g.beginPath(); for (var i = 0; i < 4; i++) { var a = A[i * 2], u = A[i * 2 + 1], n = A[(i * 2 + 2) % 8], m = A[(i * 2 + 3) % 8]; g.moveTo(a[0], a[1]); g.lineTo(n[0], n[1]); g.moveTo(u[0], u[1]); g.lineTo(m[0], m[1]); g.moveTo(a[0], a[1]); g.lineTo(u[0], u[1]); } g.stroke(); var lo = Math.min.apply(0, A.map(function (p) { return p[0]; })), hi = Math.min.apply(0, A.map(function (p) { return p[1]; })); label(lo, hi - 6, x.x, C[x.s]); g.globalAlpha = 1; });
      } else L.forEach(function (x) {
        var b = x.b, c = C[x.s]; if (tepa && b[1] * S - (H * S - q('.kz-v').clientHeight) / 2 < tepa) return;   // on the home the top bar lies over the picture: nothing is marked under it
        g.globalAlpha = x.age;
        if (x.p && x.c !== 'cell phone') { path(x.p); if (ano) { var gr = g.createLinearGradient(0, b[1], 0, b[3]); gr.addColorStop(0, c); gr.addColorStop(1, c + '30'); g.fillStyle = gr; g.globalAlpha = x.age * .62; } else { g.fillStyle = c + '38'; } g.fill(); g.globalAlpha = x.age; g.lineWidth = ano ? 2 : 1.8; g.strokeStyle = c; g.stroke(); }
        if (x.k && ano) { g.lineWidth = 2.6; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.92)'; g.beginPath(); BONE.forEach(function (e) { var a = e[0] * 2, d = e[1] * 2; if (x.k[a] >= 0 && x.k[d] >= 0) { g.moveTo(x.k[a], x.k[a + 1]); g.lineTo(x.k[d], x.k[d + 1]); } }); g.stroke(); g.fillStyle = '#fff'; for (var i = 5; i < 17; i++) if (x.k[i * 2] >= 0) { g.beginPath(); g.arc(x.k[i * 2], x.k[i * 2 + 1], 3.6, 0, 7); g.fill(); } }
        var m = trail[x.n] || (trail[x.n] = []), l = m[m.length - 1], px = mid(b), py = b[3] - 3; if (on && !x.sit && (!l || Math.hypot(l[0] - px, l[1] - py) > 7)) { m.push([px, py]); if (m.length > 26) m.shift(); } if (m.length > 2 && !o.mini) { g.lineWidth = 3; g.strokeStyle = c; for (i = 1; i < m.length; i++) { g.globalAlpha = x.age * i / m.length * .8; g.beginPath(); g.moveTo(m[i - 1][0], m[i - 1][1]); g.lineTo(m[i][0], m[i][1]); g.stroke(); } g.globalAlpha = x.age; }
        corners(b[0], b[1], b[2] - b[0], b[3] - b[1], c); label(b[0], b[1] - 5, x.x, c); g.globalAlpha = 1; });
      side(L, f);
    }
    function side(L, f) { var s = Math.floor(clock), tm = '14:02:' + String(s % 60).padStart(2, '0'), w = L.some(function (x) { return x.s === 'r'; }) ? 'r' : L.some(function (x) { return x.s === 'y'; }) && E.soz.y ? 'y' : 'g'; var h = q('time'); if (h.textContent !== tm) h.textContent = tm; if (o.mini) return;
      var a = E.kpi(L.filter(function (x) { return x.c !== 'cell phone'; }), D, f), sg = JSON.stringify([a, w, L.map(function (x) { return [x.n, x.s, x.x]; })]); if (sg === lastK) return; lastK = sg;
      q('.kz-k').innerHTML = a.map(function (k) { return '<div class="' + (k[2] || '') + '"><span>' + k[0] + '</span><b>' + k[1] + '</b></div>'; }).join(''); var p = q('.kz-s'); p.className = 'kz-s ' + w; p.textContent = E.soz[w] || E.soz.g;
      q('.kz-l').innerHTML = L.slice(0, 6).map(function (x) { return '<div class="' + x.s + '"><i></i><b>' + (x.c === 'person' ? 'Odam ' : x.c === 'cell phone' ? 'Buyum ' : 'Obyekt ') + (x.n + 1) + '</b><span>' + x.x + '</span></div>'; }).join(''); }
    function loop(n) { raf = 0; if (!on || dead) return; raf = requestAnimationFrame(loop); var dt = prev ? Math.min(.1, (n - prev) / 1000) : 0; prev = n; tk += dt; var old = clock; if (!vd.paused && vd.readyState > 2) clock = vd.currentTime; else clock = (clock + dt) % (D ? D.n / FPS : 10); if (clock < old - 1) trail = {}; if (o.mini && kor !== 'fazo') { loop.k = (loop.k || 0) + 1; if (loop.k % 2) return; } paint(); }
    function three() { if (kor !== 'fazo' || ready3 === key || !key) return; if (!F) F = fazo(c3); if (!F) { el.setAttribute('data-kor', kor = 'anonim'); return; } var k = key; Promise.all([pic(BASE + k + '.bg.webp'), pic(BASE + k + '.z.png')]).then(function (r) { if (dead || k !== key) return; F.put(r[0], r[1]); ready3 = k; paint(); }); }
    function klip(k) { key = k; E = K[k]; D = null; trail = {}; lastK = ''; clock = 0; tk = 0; el.setAttribute('data-kor', kor); el.setAttribute('data-klip', k); q('.kz-cam b').textContent = E.kam; cv.setAttribute('aria-label', E.nom + ': kamera kadrida obyektlar belgilangan'); var kb = o.katta && KATTA[k] ? BASE.replace('rasm/', 'katta/') : BASE; vd.poster = kb + k + '.jpg'; vd.src = kb + k + '.mp4'; if (!E.faqat) ed.src = BASE + k + '.e.webp'; data(k).then(function (d) { if (dead || k !== key) return; D = d; if (!on) { clock = (E.at0 || 4); if (!o.mini) vd.currentTime = clock; } paint(); }); three(); if (on) play(); }
    function play() { if (RM || o.still) return; on = true; var p = vd.play(); if (p) p.catch(function () { }); prev = 0; if (!raf) raf = requestAnimationFrame(loop); }
    var ro = new ResizeObserver(size); ro.observe(el); klip(o.klip || 'ishchi'); size();
    return { el: el, play: play, pause: function () { on = false; vd.pause(); }, kor: function (v) { kor = v; el.setAttribute('data-kor', v); trail = {}; three(); paint(); }, klip: klip, kadr: function () { return { v: vd, t: clock, L: D ? list(Math.min(D.n - 1.01, clock * FPS % D.n)) : [] }; }, destroy: function () { dead = true; on = false; ro.disconnect(); vd.pause(); vd.removeAttribute('src'); vd.load(); if (F) F.lose(); el.remove(); } };
  }
  window.RonnaKoz = { mount: mount, klip: K };
})();
