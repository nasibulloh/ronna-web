/* Ronna block: tur/tahlil. The same 1 200 dots (520 on the phone) are every picture of the page: a number, a table, columns, a forecast, the map of Uzbekistan.
   HOL[product][step](b) says where dot i stands: b.qoy(i, x, y, colour, size); texts are HTML: b.yoz(x, y, html, class). Dots fly for .9 s, then nothing runs.
   ord: dots of the sofa (Divan) come first, so they always go to the place of the sofa and end up red. Prompt: 11-tahlil.md
   Regions of the country: ../ekran/malumot2.js (Natural Earth). */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  var RANG = ['#0B0B0C', '#3F434A', '#747A84', '#A3A9B2', '#E10014', '#C6CAD0'], OY = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
  var SAVDO = [310, 325, 340, 352, 361, 374, 380, 392, 405, 418, 431, 398];
  var BOL = [['Divan', 118, 82], ['Stol', 96, 97], ['Javon', 88, 88], ["Yorug'lik", 64, 65], ['Boshqa', 65, 66]];      // November, December: 431 and 398
  var DIV = [210, 205, 230, 240, 236, 228, 220, 232, 250, 262, 281, 322, 246, 238, 264, 275, 270, 259, 252, 268, 289, 301, 324, 371];
  var XAR = [['Divan', 140, 355], ['Kreslo', 60, 120], ['Torsher', 28, 88]];
  var FL = [["Farg'ona", 47, -7], ['Toshkent', 100, 12], ['Samarqand', 62, 9], ['Buxoro', 38, 4], ['Nukus', 21, 18], ['Qarshi', 30, 6], ['Termiz', 18, 11], ['Urganch', 24, 3]];
  var h = function (i) { var x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }, mix = function (a, b, k) { return a + (b - a) * k; };
  var trend = function (i) { return 216 + 3.1 * i; }, aks = function (i) { return i % 12 === 11 ? 60 : 0; };
  // value of a monthly row at a broken month
  var qiy = function (a, t) { var i = Math.min(a.length - 2, Math.floor(t)); return mix(a[i], a[i + 1], t - i); };
  var ichida = function (R, x, y) { var c = false; for (var r = 0; r < R.length; r++) { var P = R[r]; for (var i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > y) !== (P[j + 1] > y) && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) c = !c; } return c; };
  var XM = {};
  // n points spread evenly over the country, outside of the circles
  function mamlakat(n, D) {
    var key = n + ':' + D.map(function (d) { return Math.round(d[2]); }).join(); if (XM[key]) return XM[key]; var V = window.RonnaMalumot2.v, A = [], s;
    for (s = 16; s > 3; s -= .2) { A = []; for (var y = 80, k = 0; y < 480; y += s, k++) for (var x = 15 + (k % 2) * s / 2; x < 595; x += s) { if (D.some(function (d) { return Math.hypot(d[0] - x, d[1] - y) < d[2] + 3; })) continue; if (V.some(function (v) { return ichida(v[3], x, y); })) A.push([x, y]); } if (A.length >= n) break; if (s === 16) s = 16 * Math.sqrt(A.length / n) * 1.05; }
    while (A.length > n) A.splice(Math.floor(h(A.length) * A.length), 1); return XM[key] = A;
  }

  /* ---- the pictures ---- */
  var HOL = {
    rahbar: [
      function (b) { b.matn([['4,49', b.t ? 128 : 300], ['mlrd', b.t ? 92 : 215]]); b.yoz(b.bx, b.t ? 234 : 600, '12 oylik savdo, bitta raqamda', 'o'); },
      function (b) {
        var t = b.t, Y = t ? [108, 172, 236, 300] : [190, 325, 460, 595], x0 = t ? 84 : 210, x1 = t ? 376 : 1040, m = t ? 204 : 392;
        b.ord.forEach(function (i, n) { var s = n % 4, k = Math.pow(h(i), .8), e = k * k * (3 - 2 * k), g = (h(i + 7) + h(i + 13) + h(i + 29) - 1.5) / 1.5; b.qoy(i, mix(x0, x1, k), mix(Y[s], m, e) + g * mix(t ? 26 : 56, t ? 20 : 34, e), s, t ? 4.6 : 7); });
        ['Kassa', '1C', 'Ombor', 'Sayt'].forEach(function (x, s) { b.yoz(t ? 16 : 60, Y[s], x, 'k v'); }); b.yoz(x1, t ? 96 : m - 62, 'Bitta hisobot', 'k r'); b.bosl('Raqamlar to\'rt joyda yotibdi', 'Har bir nuqta bitta savdo yozuvi');
      },
      function (b) {
        var t = b.t, n = b.N, d = Math.round(n * 64 / 1200), K = t ? 26 : 40, p = t ? 10.4 : 16, x0 = t ? 16 : 70, y0 = t ? 84 : 148;
        b.ord.forEach(function (i, j) { var c = j - (n - d); if (c < 0) b.qoy(i, x0 + (j % K) * p, y0 + Math.floor(j / K) * p, 0, p * .66); else { var a = h(i) * 6.28, r = Math.sqrt(h(i + 3)); b.qoy(i, (t ? 338 : 910) + Math.cos(a) * r * (t ? 30 : 110), (t ? 160 : 320) + Math.sin(a) * r * (t ? 60 : 110), 5, p * .66); } });
        b.bosl('Ikki marta yozilgani olib tashlandi', '1 200 yozuvdan 1 136 tasi qoldi'); if (!t) b.yoz(910, 520, 'Savdo № 1042<br><s>Savdo № 1042</s>', 'o'); b.yoz(t ? 338 : 910, t ? 248 : 462, t ? '64 ta<br>takror' : '64 ta takror', 'k o');
      },
      function (b) {
        var t = b.t, w = t ? 2 : 4, p = t ? 10 : 14, kx = t ? 30 : 82, x0 = t ? 24 : 82, y0 = b.H - (t ? 46 : 96), bir = 4486 / b.N, j = 0, G = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0], jam = 0;
        G.forEach(function (o, g) { jam += SAVDO[o]; var oxir = g === 11 ? b.N : Math.round(jam / bir), n = 0; for (; j < oxir; j++, n++) b.qoy(b.ord[j], x0 + o * kx + (n % w) * p, y0 - Math.floor(n / w) * p, o === 11 ? 4 : 0, p * .74); });
        var top = function (v) { return y0 - v / bir / w * p; };
        OY.forEach(function (x, o) { if (!t || o % 2) b.yoz(x0 + o * kx + (w - 1) * p / 2, y0 + (t ? 20 : 30), x, 'o' + (o === 11 ? ' z' : '')); });
        SAVDO.forEach(function (v, o) { if (!t || o > 9) b.yoz(x0 + o * kx + (w - 1) * p / 2 + (t ? (o === 11 ? 5 : -5) : 0), top(v) - (t ? 14 : 22), v, 'o b' + (o === 11 ? ' z' : '')); }); b.bosl('Dekabrda savdo 7,7% tushdi', 'Ustun baland bo\'lsa, savdo ko\'p. Mln so\'m');
      },
      function (b) {
        var t = b.t, bir = b.N / 400, r = t ? 4 : 6, p = t ? 8 : 12.6, x0 = t ? 18 : 200, y0 = t ? 88 : 146, ky = t ? 50 : 98, j = 0;
        BOL.forEach(function (x, g) {
          var n = Math.round(x[2] * bir), end = g === 4 ? b.N : j + n, k = 0, Y = y0 + g * ky; for (; j < end; j++, k++) b.qoy(b.ord[j], x0 + Math.floor(k / r) * p, Y + (k % r) * p, g ? (g % 2 ? 1 : 2) : 4, p * .74);
          if (!g) for (; k < x[1] * bir; k++) b.bosh(x0 + Math.floor(k / r) * p, Y + (k % r) * p, p * .74);
          b.yoz(t ? x0 - 3 : 60, t ? Y - 14 : Y + (r - 1) * p / 2, x[0], (t ? 'v' : 'k v') + (g ? '' : ' z')); if (!t) b.yoz(x0 + Math.ceil(Math.max(x[1] * (g ? 0 : 1), x[2]) * bir / r) * p + 10, Y + (r - 1) * p / 2, g ? x[2] + ' mln' : '118 dan 82 mln', 'v b' + (g ? '' : ' z'));
        });
        b.bosl(t ? 'Divan 9 kun omborda yo\'q edi' : 'Sababi: divan 9 kun omborda bo\'lmagan', 'Bo\'sh kataklar: sotilmay qolgan divanlar'); b.tug('Xaridni tezlashtirish');
      }],
    bashorat: [
      function (b) { var t = b.t, w = t ? 346 : 720, x0 = b.bx - w / 2, y0 = t ? 190 : 530, H = t ? 130 : 360; egri(b, b.ord, DIV.slice(12).concat([355]), x0, w, y0, H, 200, 390, t ? 3 : 5, t ? 5 : 9, function (k) { return k > 11 / 12 ? 4 : 0; }); b.yoz(b.bx, t ? 226 : 616, 'Divan savdosi va yanvar bashorati', 'o'); },
      function (b) { var t = b.t, x0 = t ? 18 : 70, w = t ? 352 : 970, y0 = b.H - (t ? 70 : 130), H = t ? 200 : 385; egri(b, b.ord, DIV, x0, w, y0, H, 190, 380, t ? 3 : 5, t ? 5.4 : 9, function () { return 0; }); b.bosl('Divan oyiga nechta sotilgan?', 'Chiziq tepaga chiqsa, ko\'p sotilgan'); [['Yanvar', 0], ['Dekabr', 11], ['Dekabr', 23]].forEach(function (x, i) { b.yoz(x0 + w * x[1] / 23, y0 + (t ? 30 : 44), x[0], i ? (i === 2 ? 'r' : 'o') : 'v'); }); [[11, '322'], [23, '371']].forEach(function (x) { b.yoz(x0 + w * x[0] / 23, y0 - (DIV[x[0]] - 190) / 190 * H - (t ? 18 : 34), x[1] + ' dona', x[0] === 23 ? 'r b' : 'o b'); }); },
      function (b) {
        var t = b.t, x0 = t ? 18 : 250, w = t ? 352 : 790, Y = t ? [146, 240, 338] : [250, 432, 622], H = t ? 48 : 104, L = [0, 1, 2].map(function (g) { return b.ord.filter(function (i, n) { return n % 3 === g; }); });
        egri(b, L[0], DIV.map(function (x, i) { return trend(i); }), x0, w, Y[0], H, 210, 292, t ? 2 : 3, t ? 5 : 9, function () { return 2; });
        egri(b, L[1], DIV.map(function (x, i) { return x - trend(i) - aks(i); }), x0, w, Y[1], H, -30, 34, t ? 2 : 3, t ? 5 : 9, function () { return 1; });
        egri(b, L[2], DIV.map(function (x, i) { return aks(i); }), x0, w, Y[2], H, 0, 64, t ? 2 : 3, t ? 5 : 9, function (k, v) { return v > 4 ? 4 : 0; });
        [["O'sish", 'yildan yilga ko\'p'], ['Fasl', 'bahor va qishda ko\'p'], ['Chegirma', 'dekabr aksiyasi']].forEach(function (x, g) { var z = g === 2 ? ' z' : ''; if (t) b.yoz(18, Y[g] - H - 16, '<b>' + x[0] + ':</b> ' + x[1], 'v' + z); else { b.yoz(60, Y[g] - H / 2 - 14, x[0], 'k v' + z); b.yoz(60, Y[g] - H / 2 + 14, x[1], 'v'); } }); b.bosl('Savdo nega oshib-tushadi?', 'Uchta sababi bor');
      },
      function (b) {
        var t = b.t, x0 = t ? 18 : 70, w = t ? 190 : 600, x2 = t ? 268 : 860, y0 = b.H - (t ? 60 : 130), H = t ? 220 : 395, y = function (v) { return y0 - (v - 190) / 210 * H; }, n1 = Math.round(b.N * .55), A = DIV.slice(12), xs = x0 + w, ys = y(371);
        egri(b, b.ord.slice(b.N - n1), A, x0, w, y0, H, 190, 400, t ? 3 : 4, t ? 5.4 : 9, function () { return 0; });
        var F = b.ord.slice(0, b.N - n1), K = t ? 24 : 36; F.forEach(function (i, n) { var m = n < K; var k = m ? (n + 1) / K : Math.sqrt(h(i) * .97 + .03), v = m ? 355 : mix(320, 390, h(i + 5)); b.qoy(i, mix(xs, x2, k), mix(ys, y(v), k), m ? 4 : 3, m ? (t ? 7 : 12) : (t ? 4.4 : 7.5)); });
        [[390, '', 'ko\'p bo\'lsa'], [355, ' b z', 'kutilgani'], [320, '', 'kam bo\'lsa']].forEach(function (x) { b.yoz(x2 + (t ? 9 : 20), y(x[0]), '<b>' + x[0] + '</b>' + (t ? ' ' : ' dona, ') + x[2], 'v' + x[1]); }); b.yoz(x2, y0 + (t ? 26 : 40), 'Yanvar', 'o'); b.yoz(x0 + w, y0 + (t ? 26 : 40), 'Dekabr', 'o'); b.bosl('Yanvarda nechta divan kerak?', 'Eng kami 320 ta, eng ko\'pi 390 ta');
      },
      function (b) {
        var t = b.t, bir = b.N / 600, r = t ? 6 : 11, p = t ? 6.8 : 10.2, x0 = t ? 18 : 220, y0 = t ? 100 : 146, ky = t ? 68 : 134, j = 0;
        XAR.forEach(function (x, g) {
          var end = j + Math.round(x[2] * bir), bor = Math.round(x[1] * bir), k = 0, Y = y0 + g * ky, C = Math.ceil(x[2] * bir / r) * p, m = Y + (r - 1) * p / 2; for (; j < end; j++, k++) b.qoy(b.ord[j], x0 + Math.floor(k / r) * p, Y + (k % r) * p, k < bor ? 0 : 4, p * .74);
          if (t) b.yoz(x0 - 3, Y - 14, '<b>' + x[0] + '</b> qoldiq ' + x[1] + ', kerak ' + x[2] + ', <b class="z">buyurtma ' + (x[2] - x[1]) + '</b>', 'v'); else { b.yoz(60, m, x[0], 'k v'); b.yoz(Math.min(x0 + C + 14, 900), m, '<b class="z">Buyurtma ' + (x[2] - x[1]) + '</b><br>qoldiq ' + x[1] + ', kerak ' + x[2], 'v'); }
        });
        var R = b.N - j, Y = y0 + 3 * ky - (t ? 14 : 20); for (var k = 0; j < b.N; j++, k++) b.qoy(b.ord[j], x0 + k % Math.ceil(R / 2) * p, Y + (k >= Math.ceil(R / 2) ? p : 0), 3, p * .74);
        if (!t) b.yoz(60, Y + p / 2, 'Yana 25 ta', 'k v'); else b.yoz(x0 + Math.ceil(R / 2) * p + 6, Y + p / 2, 'yana 25 ta', 'v'); b.bosl('Yanvar uchun nima olish kerak?', 'Qora: omborda bor. Qizil: sotib olinadi'); b.tug('Tasdiqlash');
      }],
    filial: [function (b) { xarita(b, 0); }, function (b) { xarita(b, 1); }, function (b) { xarita(b, 2); }, function (b) { xarita(b, 3); }]
  };
  // dots along a monthly line, r dots thick
  function egri(b, O, A, x0, w, y0, H, lo, hi, r, p, rang) {
    var m = Math.ceil(O.length / r), i, P = [], L = 0, X = function (t) { return x0 + w * t / (A.length - 1); }, Y = function (v) { return y0 - (v - lo) / (hi - lo) * H; };
    for (i = 0; i <= 600; i++) { var t = i / 600 * (A.length - 1), v = qiy(A, t), x = X(t), y = Y(v); if (i) L += Math.hypot(x - P[i - 1][0], y - P[i - 1][1]); P.push([x, y, L, v, i / 600]); }
    for (var n = 0, c = 0; n < O.length; n++) { var s = Math.floor(n / r) / Math.max(1, m - 1) * L; while (c < 599 && P[c + 1][2] < s) c++; b.qoy(O[n], P[c][0], P[c][1] + (n % r - (r - 1) / 2) * p, rang(P[c][4], P[c][3]), p * .72); }
  }
  function xarita(b, k) {
    var t = b.t, bosh = !k, s = bosh ? (t ? .6 : 1.36) : t ? .645 : 1.5, ox = bosh ? b.bx - 305 * s : t ? 0 : 110, oy = bosh ? (t ? -34 : -32) : t ? (b.H - 376) / 2 + 4 : 0, c = window.RonnaMalumot2.c, nD = Math.round(b.N * .36), p = (t ? 4.5 : 7) * (bosh ? .8 : 1), j = 0, D = [], jam = 0;
    FL.forEach(function (f) { jam += f[1]; var end = Math.round(jam / 340 * nD), n = end - j, R = .56 * p * Math.sqrt(n), x = c[f[0]][0], y = c[f[0]][1]; D.push([x, y, R / s]); for (var m = 0; j < end; j++, m++) { var a = m * 2.39996, r = .56 * p * Math.sqrt(m + .3); b.qoy(b.ord[j], ox + x * s + Math.cos(a) * r, oy + y * s + Math.sin(a) * r, k > 1 && f[2] < 0 ? 4 : k === 2 && f[0] !== 'Nukus' ? 2 : 0, p * .82); } });
    var yo = k === 3 ? Math.round(b.N * .035) : 0, M = mamlakat(b.N - nD, D); M.forEach(function (e, m) { var i = b.ord[j + m]; if (m < yo) { var u = mix(.24, .8, (m + .5) / yo), a = c.Toshkent, z = c["Farg'ona"], X = (1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * 512 + u * u * z[0], Y = (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * 262 + u * u * z[1]; b.qoy(i, ox + X * s, oy + Y * s, 0, p); } else b.qoy(i, ox + e[0] * s, oy + e[1] * s, 5, t ? 3.4 : 6); });
    if (bosh) { b.yoz(b.bx, t ? 262 : 654, "8 filial, 4,82 mlrd so'm", 'o'); return; }
    FL.forEach(function (f, g) { if (k === 3 && g > 1) return; if (t && k === 1 && (f[0] === 'Urganch')) return; if (k === 2 && t && g !== 0 && f[0] !== 'Nukus') return; var chap = /Toshkent|Buxoro|Qarshi/.test(f[0]), past = f[0] === "Farg'ona", d = D[g], R = d[2] * s + (t ? 5 : 10), fo = k === 2 ? ' <b' + (f[2] < 0 ? ' class="z"' : '') + '>' + (f[2] > 0 ? '+' : '−') + Math.abs(f[2]) + '%</b>' : k === 1 && !t ? '<br><b>' + q.pul(f[1] / 340 * 4820) + ' mln</b>' : ''; b.yoz(ox + d[0] * s + (past ? (t ? 22 : 40) : chap ? -R : R), oy + d[1] * s + (past ? (t && k === 1 ? -1 : 1) * (R + (t ? 9 : k < 3 ? 26 : 14)) : 0), f[0] + fo, past ? 'r' : chap ? 'r' : 'v'); });
    b.bosl(['', 'Qaysi filial ko\'proq sotyapti?', 'Kim o\'sdi, kim tushdi?', 'Farg\'ona nega tushdi?'][k], ['', 'Doira katta bo\'lsa, savdo ko\'p', 'O\'tgan oyga nisbatan', 'Divan, kreslo, torsher tugagan. Yuk boradi'][k]); if (k === 3) { b.tug("Yuk jo'natish"); }
  }

  T.chiz.tahlil = function (host, api) {
    var id, ro, cv, g, lb, k0 = 0, N = 0, ORD = [], A = null, raf = 0, W, Hh, u, dpr;
    function tayyorla() { var n = api.tor() ? 520 : 1200; if (n === N) return; N = n; A = null; var a = [], c = [], i; for (i = 0; i < n; i++) (i % 30 ? c : a).push(i); c.sort(function (x, y) { return h(x + 500) - h(y + 500); }); ORD = a.concat(c); }
    function olcham() {
      if (!ro) return; tayyorla(); var c = document.createElement('i'); c.style.cssText = 'position:absolute;visibility:hidden;width:calc(100*var(--u));height:0'; ro.appendChild(c); u = c.getBoundingClientRect().width / 100 || 1; c.remove();
      W = ro.clientWidth; Hh = ro.clientHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr); bor(true);
    }
    // the box of a step: 1110 x 736 design units in the middle of the free place; the phone and the banner use the whole host
    function quti() {
      var t = api.tor(), mt = t || api.mini ? 0 : 330 * u, bosh = !k0, ox = t || bosh ? 0 : (W - mt - 1110 * u) / 2, oy = t ? 0 : (Hh - 736 * u) / 2, B = { N: N, ord: ORD, t: t, H: t ? Hh / u : 736, W: W / u, bx: t ? 195 : W / u * .705, L: '', C: [], X: new Float32Array(N), Y: new Float32Array(N), S: new Float32Array(N), R: new Uint8Array(N) };
      B.qoy = function (i, x, y, r, s) { B.X[i] = ox + x * u; B.Y[i] = oy + y * u; B.R[i] = r; B.S[i] = s * u; };
      B.yoz = function (x, y, s, c) { B.L += '<p class="' + map((c || '').split(' '), function (z) { return 'y' + z + ' '; }) + '" style="left:' + (ox + x * u).toFixed(1) + 'px;top:' + (oy + y * u).toFixed(1) + 'px"><span>' + s + '</span></p>'; };
      B.chiz = function (x1, y1, x2) { B.L += '<i class="rj" style="left:' + (ox + x1 * u) + 'px;top:' + (oy + y1 * u) + 'px;width:' + (x2 - x1) * u + 'px"></i>'; };
      B.bosh = function (x, y, s) { B.C.push([ox + x * u, oy + y * u, s * u]); }; B.bosl = function (a, z) { B.yoz(t ? 16 : 60, t ? 26 : 58, a, 'k v h'); B.L += '<p class="ys" style="left:' + (ox + (t ? 16 : 60) * u).toFixed(1) + 'px;top:' + (oy + (t ? 44 : 86) * u).toFixed(1) + 'px">' + z + '</p>'; }; B.tug = function (s) { B.L += '<span class="tq-b qiz">' + s + '</span>'; };
      B.matn = function (Q) {     // rows of text made of dots
        var c = document.createElement('canvas'), w = c.width = t ? 390 : 860, H = c.height = t ? 230 : 560, z = c.getContext('2d', { willReadFrequently: true }), y = 0, P = [], s; z.textAlign = 'center'; z.textBaseline = 'alphabetic'; Q.forEach(function (r) { z.font = '800 ' + r[1] + 'px Manrope,sans-serif'; y += r[1] * .8; z.fillText(r[0], w / 2, y); y += r[1] * .1; });
        var d = z.getImageData(0, 0, w, H).data; for (s = 16; s > 2; s -= .1) { P = []; for (var b = s / 2; b < H; b += s) for (var a = s / 2; a < w; a += s) if (d[(Math.floor(b) * w + Math.floor(a)) * 4 + 3] > 128) P.push([a, b]); if (P.length >= N) break; }
        while (P.length > N) P.splice(Math.floor(h(P.length) * P.length), 1); ORD.forEach(function (i, n) { var e = P[n % P.length]; B.qoy(i, B.bx - w / 2 + e[0], (t ? 22 : 90) + e[1], 0, s * .76); });
      };
      HOL[id][k0](B); return B;
    }
    function bor(tez) {
      var B = quti(), E = A; A = { B: B, x: new Float32Array(N), y: new Float32Array(N), s: new Float32Array(N), r: new Uint8Array(N), t0: 0 };
      if (!E) { E = { x: new Float32Array(N), y: new Float32Array(N), s: new Float32Array(N), r: new Uint8Array(N) }; for (var i = 0; i < N; i++) { E.x[i] = (api.tor() ? h(i) : .45 + .55 * h(i)) * W; E.y[i] = h(i + 99) * Hh; E.s[i] = 4 * u; E.r[i] = 3; } }
      A.E = E; lb.innerHTML = B.L; lb.classList.remove('on'); void lb.offsetWidth; lb.classList.add('on'); cancelAnimationFrame(raf); raf = 0;
      if (tez || api.RM || api.tinch) kadr(-1); else raf = requestAnimationFrame(kadr);
    }
    function kadr(t) {
      raf = 0; if (!A) return; if (t > 0 && !A.t0) A.t0 = t; var e = t < 0 ? 9 : (t - A.t0) / 1000, B = A.B, E = A.E, i, c; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Hh);
      for (i = 0; i < N; i++) { var k = (e - .25 * i / N) / .9; k = k < 0 ? 0 : k > 1 ? 1 : k; k = k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2; A.x[i] = E.x[i] + (B.X[i] - E.x[i]) * k; A.y[i] = E.y[i] + (B.Y[i] - E.y[i]) * k; A.s[i] = E.s[i] + (B.S[i] - E.s[i]) * k; A.r[i] = k > .5 ? B.R[i] : E.r[i]; }
      if (B.C.length) { g.globalAlpha = Math.max(0, Math.min(1, (e - .9) * 3)); g.strokeStyle = '#E10014'; g.lineWidth = Math.max(1, u); B.C.forEach(function (o) { g.strokeRect(o[0] - o[2] / 2 + .5, o[1] - o[2] / 2 + .5, o[2] - 1, o[2] - 1); }); g.globalAlpha = 1; }
      [5, 3, 2, 1, 0, 4].forEach(function (r) { g.fillStyle = RANG[r]; for (i = 0; i < N; i++) if (A.r[i] === r) g.fillRect(A.x[i] - A.s[i] / 2, A.y[i] - A.s[i] / 2, A.s[i], A.s[i]); });
      if (e < 1.35) raf = requestAnimationFrame(kadr);
    }
    return {
      mahsulot: function (p) { id = p.id; k0 = 0; host.innerHTML = '<div class="tt"><canvas></canvas><div class="tt-l"></div></div>'; ro = host.firstChild; cv = ro.firstChild; lb = ro.lastChild; g = cv.getContext('2d'); var E = A; olchamsiz(); A = E && E.x.length === N ? E : null; bor(false); },
      qadam: function (k, e) { if (k === k0 && !k && !e) return; k0 = k; bor(false); api.kech(function () { var b = lb.querySelector('.tq-b'); if (b) b.classList.add('bos'); }, 1900); },
      olcham: olcham, tozala: function () { cancelAnimationFrame(raf); raf = 0; }
    };
    function olchamsiz() { var f = bor; bor = function () { }; olcham(); bor = f; }
  };
})();
