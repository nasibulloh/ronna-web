/* Ronna block: ekran, part 13 (owner, 2026-12-24): AI builds the best route around the traffic. Names and figures are samples. Classes start with yl-. Needs block5.js (kit.v). */
(function () {
  'use strict';
  var R = window.RonnaEkran, K = R.kit, V = K.v, seg = K.seg, eio = K.eio, mix = V.mix, rows = V.rows, note = V.note, card = V.card, U = Math.PI * 2;
  // streets: [points, width]; the same street net carries the jam, the old way and the new way
  var ST = [[[[-20, 150], [620, 92]], 15], [[[-20, 300], [620, 262]], 20], [[[-20, 452], [620, 424]], 15], [[[96, -20], [120, 570]], 13], [[[236, -20], [252, 570]], 18], [[[392, -20], [398, 570]], 13], [[[520, -20], [524, 570]], 13], [[[-20, 226], [240, 214], [395, 180], [620, 176]], 8], [[[-20, 376], [620, 346]], 8], [[[168, 140], [186, 440]], 7], [[[322, 118], [330, 438]], 7], [[[460, 100], [462, 430]], 7]];
  var A = [[60, 510], [118, 510], [110, 293], [247, 285], [397, 276], [523, 268], [521, 100], [560, 97]], B = [[60, 510], [118, 510], [114, 444], [250, 440], [398, 434], [395, 356], [523, 351], [523, 268], [521, 100], [560, 97]], JAM = [[176, 289], [397, 276], [462, 272]];
  var ST2 = [[114, 444], [250, 440], [398, 434], [523, 351]];
  function len(P) { var L = [0]; for (var i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return L; }
  function at(P, k) { var L = len(P), d = L[L.length - 1] * k, i = 1; while (i < P.length - 1 && L[i] < d) i++; var u = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); return [mix(P[i - 1][0], P[i][0], u), mix(P[i - 1][1], P[i][1], u), i]; }
  function line(g, P, k, c, w) { if (k <= 0) return; var e = at(P, Math.min(1, k)); g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < e[2]; i++) g.lineTo(P[i][0], P[i][1]); g.lineTo(e[0], e[1]); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
  R.add('x-yol', "AI tirbandlikni aylanib o'tadigan eng qulay yo'lni tuzadi", { dur: 14, html: function () {
      return K.win('dk v-w yl-w', "Yo'l va yetkazish", '<div class="v-m"><canvas></canvas><div class="yl-t t0"><b>Odatdagi yo\'l</b><span>42 daqiqa</span></div><div class="yl-t t1"><b>AI tanlagan yo\'l</b><span>27 daqiqa</span></div></div><div class="v-s"><h5>Yetib borish</h5><div class="v-big"><b class="nn">42</b><span>daqiqa</span></div>' + rows([['Manzillar', '4 ta'], ['Tirband joy', '1 ta', 'r'], ["Yo'l uzunligi", '14,2 km', '', 'kk']]) + note('n0', 'bolt', "Yo'l o'zgardi", 'Haydovchiga xabar bordi') + '</div>') +
        V.app('Haydovchi', "Bugungi yo'l", card('c0', 'bell', 'Oldinda tirbandlik', "Markaziy ko'cha", '+15 daq') + card('c1', 'truck', "Yangi yo'l tuzildi", '4 ta manzil tartiblandi', '27 daq') + card('c2', 'box', 'Birinchi manzil', 'Buyurtma 318', '14:10') + card('c3', 'ok', 'Mijozga xabar', "Yetib borish vaqti yuborildi", 'Ketdi')); },
    at: [[1, function (a) { a.on('.t0'); }], [2.4, function (a) { a.on('.c0'); }], [4.4, function (a) { a.on('.t1'); a.on('.c1'); a.text('.kk', '15,6 km'); a.on('.t0', 'yoq'); }], [6, function (a) { a.on('.n0'); a.on('.c2'); }], [8, function (a) { a.on('.c3'); }]],
    tick: function (q, t) {
      q('.nn').textContent = Math.round(mix(42, 27, eio(seg(t, 4.2, 5.6)))); var c = q('canvas'), g = V.ctx(c); if (!V.fresh(c, t, 40)) return; g.lineCap = g.lineJoin = 'round'; g.fillStyle = '#17181c'; g.fillRect(0, 0, 600, 548);
      g.fillStyle = '#1c2b22'; g.fillRect(262, 306, 60, 40); g.beginPath(); g.arc(565, 500, 74, 0, U); g.fill(); g.strokeStyle = '#1d2c3b'; g.lineWidth = 34; g.beginPath(); g.moveTo(-20, 40); g.bezierCurveTo(140, 90, 330, -10, 620, 36); g.stroke();
      ST.forEach(function (s) { g.beginPath(); s[0].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.strokeStyle = '#33353d'; g.lineWidth = s[1]; g.stroke(); });
      // other cars; inside the jam they hardly move
      for (var i = 0; i < 80; i++) { var s = ST[i % 7][0], j = i % 7 === 1, v = V.hash(i), k = (v + t * (i % 2 ? .018 : -.018) * (j ? .5 : 1) + 9) % 1, p = at(s, k); g.fillStyle = 'rgba(255,255,255,.34)'; g.beginPath(); g.arc(p[0], p[1] + (i % 2 ? 4 : -4), 2, 0, U); g.fill(); }
      var jm = eio(seg(t, 1.2, 2.6)); line(g, JAM, jm, '#FF2B3D', 12); for (i = 0; i < 26 * jm; i++) { p = at(JAM, (i + .5 + .12 * Math.sin(t + i)) / 26); g.fillStyle = '#fff'; g.fillRect(p[0] - 3.5, p[1] + (i % 2 ? 1.5 : -5), 7, 3.5); }
      var b = eio(seg(t, 3.8, 5.6)); g.setLineDash([3, 12]); line(g, A, eio(seg(t, .2, 1.4)), 'rgba(255,255,255,' + (b ? .3 : .85) + ')', 5); g.setLineDash([]); if (b) { line(g, B, b, 'rgba(255,255,255,.22)', 20); line(g, B, b, '#fff', 8); }
      ST2.forEach(function (p, i) { if (b < .2 + i * .18) return; g.beginPath(); g.arc(p[0], p[1], 13, 0, U); g.fillStyle = '#fff'; g.fill(); g.fillStyle = '#0B0B0C'; g.font = '700 15px Manrope,sans-serif'; g.textAlign = 'center'; g.fillText(i + 1, p[0], p[1] + 5); }); g.textAlign = 'left';
      var d = t < 5.6 ? at(A, .1 * seg(t, .5, 3)) : at(B, mix(.08, .97, seg(t, 5.6, 13.6))); g.beginPath(); g.arc(d[0], d[1], 22 + 6 * Math.sin(t * 5), 0, U); g.fillStyle = 'rgba(225,0,20,.28)'; g.fill(); g.beginPath(); g.arc(d[0], d[1], 12, 0, U); g.fillStyle = '#E10014'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke();
      g.beginPath(); g.arc(560, 97, 10, 0, U); g.fillStyle = '#0B0B0C'; g.fill(); g.stroke();
    } });
})();
