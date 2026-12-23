/* Ronna's family of brand lines (owner, 2026-12-23): the logo is not touched. The idea is only the figurative sense of the name: something without end, that keeps growing.
   No figures, no zeros, nothing countable is written or named. Every line is drawn as a broad pen: thick and thin. Adds to RonnaBelgi {d outline, c centre lines, w mask width}, so any card can carry it. Load before vizitka.js. */
(function () {
  'use strict';
  var B = window.RonnaBelgi = window.RonnaBelgi || {}, P = Math.PI, U = 2 * P, X = 676, Y = 250, f = function (v) { return v.toFixed(1); };
  function each(n, g) { var a = []; for (var i = 0; i <= n; i++) a.push(g(i / n, i)); return a; }
  function pen(p, a, b, k) { // ribbon round a centre line; a thin, b thick, k(t) extra factor
    var L = [], R = [], n = p.length; for (var i = 0; i < n; i++) { var q = p[Math.max(0, i - 1)], r = p[Math.min(n - 1, i + 1)], dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy) || 1, s = Math.abs(dx * .5 + dy * .866) / l, w = (a + (b - a) * s * s) / 2 * (k ? k(i / (n - 1)) : 1); L.push(f(p[i][0] - dy / l * w) + ' ' + f(p[i][1] + dx / l * w)); R.push(f(p[i][0] + dy / l * w) + ' ' + f(p[i][1] - dx / l * w)); }
    return 'M' + L.join('L') + 'L' + R.reverse().join('L') + 'Z'; }
  function mid(p) { return 'M' + p.filter(function (x, i) { return !(i % 3) || i === p.length - 1; }).map(function (x) { return f(x[0]) + ' ' + f(x[1]); }).join('L'); }
  function put(key, lines, a, b, w, k) { B[key] = { d: lines.map(function (p, i) { return pen(p, a, b, k && function (t) { return k(t, i / Math.max(1, lines.length - 1)); }); }).join(''), c: lines.map(mid), w: w }; }
  function tail(x, y, n, y0) { return each(n, function (t) { var e = t * t * (3 - 2 * t); return [-40 + (x + 40) * t, y0 + (y - y0) * e]; }).slice(0, -1); }   // comes in from the left edge
  var bern = function (t, a) { var d = 1 + Math.sin(t) * Math.sin(t); return [a * Math.cos(t) / d, a * Math.sin(t) * Math.cos(t) / d]; };

  // 1 a coil that runs along the sign of infinity
  put('ch-prujina', [each(3400, function (u) { var t = u * U, q = bern(t, 172), a = t * 46, s = 30; return [X + q[0] + s * Math.cos(a), Y + q[1] * 1.12 + s * Math.sin(a)]; })], 1.2, 4.2, 8);
  // 2 a line winds inwards, turn after turn
  (function () { var s = tail(X, Y + 164, 80, 452), p = s.concat(each(2200, function (u) { var r = 6 + 158 * Math.pow(1 - u, 1.18), a = P / 2 - u * U * 15; return [X + r * Math.cos(a), Y + r * Math.sin(a)]; })); put('ch-buram', [p], 1.8, 7, 9, function (t) { return 1.15 - .6 * t; }); })();
  // 3 infinity whose two eyes wind inwards without end
  (function () { var A = 196, T = 8, E = 118, lobe = function (t, k) { var q = bern(t, A); return [E + (q[0] - E) * k, q[1] * 1.22 * k]; }, p = [], n = 1500, z = function (u) { var w = u * T, h = w % 1; return lobe(-P / 2 + (u === 1 ? 1 : h) * P, 1 - .97 * Math.pow(u, .9)); }, R1 = each(n, z); R1.slice().reverse().forEach(function (q) { p.push([X - q[0], Y - q[1]]); }); R1.slice(1).forEach(function (q) { p.push([X + q[0], Y + q[1]]); }); put('ch-koz', [p], 1.8, 6.4, 9, function (t) { return .5 + .8 * (1 - Math.abs(2 * t - 1)); }); })();
  // 4 a wave that starts as a thread and grows over the whole card
  put('ch-osish', [each(2400, function (t) { var x = -30 + 960 * t, k = Math.pow(t, 3.1); return [x, 372 - 118 * k - 176 * k * Math.sin(P * 34 * Math.pow(t, .82))]; })], 2, 6.4, 10, function (t) { return .55 + .6 * t; });
  // 5 rings growing out of one point, each larger than the last
  put('ch-doira', each(18, function (u, i) { var r = 7 * Math.pow(1.186, i); return each(170, function (v) { var a = P * .75 + v * U; return [X - 118 + r * .707 + r * Math.cos(a), Y + 112 - r * .707 + r * Math.sin(a)]; }); }), 1.3, 5, 8, function (t, i) { return .55 + .75 * i; });
  // 6 a wheel of threads turning out of the dark: a galaxy without a centre
  put('ch-girdob', each(25, function (u) { return each(110, function (v) { var r = 30 + 142 * Math.pow(v, .82), a = u * U * 26 / 26 * (25 / 26) + v * 2.5, x = r * Math.cos(a) * 1.18, y = r * Math.sin(a) * .74, c = Math.cos(-.32), s = Math.sin(-.32); return [X + x * c - y * s, Y + x * s + y * c]; }); }), 1.2, 5.4, 8, function (t) { return .3 + 1.2 * Math.sin(P * Math.min(1, t * 1.02)); });
  // 7 a coil closed into a ring: no first turn and no last
  put('ch-halqa', [each(2800, function (u) { var t = u * U, a = t * 31, q = 122 + 52 * Math.cos(a), z = 52 * Math.sin(a), x = q * Math.cos(t), y = q * Math.sin(t) * .5 + z * .84, c = Math.cos(-.2), s = Math.sin(-.2); return [X + x * c - y * s, Y + x * s + y * c]; })], 1.3, 4.6, 8);
  // 8 a flower of one line that never meets its own start
  put('ch-gul', [each(3000, function (u) { var t = u * U * 11, r = 112 + 54 * Math.cos(t * 27 / 11); return [X + r * Math.cos(t), Y + r * Math.sin(t)]; })], 1.3, 4.6, 8);
  // 9 threads tied into an endless knot
  put('ch-tugun', each(6, function (u) { var o = (u - .5) * 40; return each(420, function (v) { var t = v * U, g = function (t) { return [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t)]; }, p = g(t), q = g(t + .002), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [X + p[0] * 50 - dy / l * o, Y + 14 + p[1] * 50 + dx / l * o]; }); }), 1.6, 4.6, 8);
  // 10 a peak: every line reaches higher than the one before
  put('ch-ufq', each(20, function (u, i) { var k = Math.pow(1.17, i) - 1, h = 206 + 9.4 * k * 1.55, s = 26 + 13 * k; return each(150, function (v) { var x = v * 2 - 1; return [X + 6 + x * (150 + 22 * k), h - s * Math.exp(-x * x * 7.5) * Math.cos(x * 5.4)]; }); }).filter(function (p) { return p[75][1] < 520; }), 1.4, 4.4, 8, function (t, i) { return (.45 + i) * Math.pow(Math.sin(P * t), .5); });
  // 11 a shell: the same turn, larger every time
  (function () { var g = .176, r = function (a) { return 6.6 * Math.exp(g * a); }, A = U * 3.12, pt = function (a, m) { return [X - 30 + r(a) * (m || 1) * Math.cos(a - .5), Y + 26 + r(a) * (m || 1) * Math.sin(a - .5)]; }, L = [each(900, function (u) { return pt(u * A); })]; for (var a = U * 1.02; a <= A + .01; a += .262) L.push((function (a) { return each(30, function (u) { var m = Math.exp(-g * U), k = m + (1 - m) * u; return pt(a - .5 * Math.sin(P * u) * .62, k); }); })(a)); put('ch-chiganoq', L, 1.8, 6.4, 10, function (t, i) { return i ? .62 : .5 + .9 * t; }); })();
  // 12 two flows that wind round each other and go on past the edge
  put('ch-oqim', each(13, function (u) { return each(260, function (t) { var x = -30 + 960 * t, k = Math.pow(Math.max(0, (t - .12) / .88), 1.5), a = P * 5.2 * Math.pow(t, 1.25) + u * 1.5; return [x, 398 - 148 * k + 106 * k * Math.sin(a) * (1 - .25 * u)]; }); }), 1, 3.8, 7, function (t, i) { return .4 + .9 * t; });
  window.RonnaChiziq = [['ch-prujina', 'Cheksiz prujina', "Cheksizlik belgisi bo'ylab o'ralib boradi, uzilmaydi."], ['ch-buram', 'Ichkariga', "Har aylanishda chuqurroq kiradi. Ishning tagigacha boramiz."], ['ch-koz', "Cheksizlik", "Bitta chiziq, ikki uchi ham ichkariga o'ralib ketadi."], ['ch-osish', "O'sish", "Ipdek boshlanadi, butun kartani egallaydi."], ['ch-doira', 'Kengayish', 'Bitta nuqtadan chiqqan doiralar, har biri oldingisidan katta.'], ['ch-girdob', 'Galaktika', "Bitta markaz atrofida aylangan iplar."], ['ch-halqa', 'Yopiq halqa', "Boshi ham, oxiri ham yo'q o'ram."], ['ch-gul', 'Bitta chiziq', "Naqshning hammasi qo'l uzilmay chizilgan."], ['ch-tugun', 'Cheksiz tugun', "Iplar bir-birini ushlab turadi, yechilib ketmaydi."], ['ch-ufq', "Cho'qqi", "Har chiziq oldingisidan balandroqqa intiladi."], ['ch-chiganoq', "Chig'anoq", "Har aylanish oldingisining kattaroq davomi."], ['ch-oqim', 'Oqim', "Iplar burala-burala kartadan tashqariga chiqib ketadi."]];
})();
