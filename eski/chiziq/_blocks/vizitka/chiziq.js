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

  // 2 a line winds inwards, turn after turn
  (function () { var s = tail(X, Y + 164, 80, 452), p = s.concat(each(2200, function (u) { var r = 6 + 158 * Math.pow(1 - u, 1.18), a = P / 2 - u * U * 15; return [X + r * Math.cos(a), Y + r * Math.sin(a)]; })); put('ch-buram', [p], 1.8, 7, 9, function (t) { return 1.15 - .6 * t; }); })();
  // 4 a wave that starts as a thread and grows over the whole card
  put('ch-osish', [each(2400, function (t) { var x = -30 + 960 * t, k = Math.pow(t, 3.1); return [x, 372 - 118 * k - 176 * k * Math.sin(P * 34 * Math.pow(t, .82))]; })], 2, 6.4, 10, function (t) { return .55 + .6 * t; });
  // 5 rings growing out of one point, each larger than the last
  put('ch-doira', each(18, function (u, i) { var r = 7 * Math.pow(1.186, i); return each(170, function (v) { var a = P * .75 + v * U; return [X - 118 + r * .707 + r * Math.cos(a), Y + 112 - r * .707 + r * Math.sin(a)]; }); }), 1.3, 5, 8, function (t, i) { return .55 + .75 * i; });
  // 6 a wheel of threads turning out of the dark: a galaxy without a centre
  put('ch-girdob', each(25, function (u) { return each(110, function (v) { var r = 30 + 142 * Math.pow(v, .82), a = u * U * 26 / 26 * (25 / 26) + v * 2.5, x = r * Math.cos(a) * 1.18, y = r * Math.sin(a) * .74, c = Math.cos(-.32), s = Math.sin(-.32); return [X + x * c - y * s, Y + x * s + y * c]; }); }), 1.2, 5.4, 8, function (t) { return .3 + 1.2 * Math.sin(P * Math.min(1, t * 1.02)); });
  // 8 a flower of one line that never meets its own start
  put('ch-gul', [each(3000, function (u) { var t = u * U * 11, r = 112 + 54 * Math.cos(t * 27 / 11); return [X + r * Math.cos(t), Y + r * Math.sin(t)]; })], 1.3, 4.6, 8);
  // 10 a peak: every line reaches higher than the one before
  put('ch-ufq', each(20, function (u, i) { var k = Math.pow(1.17, i) - 1, h = 206 + 9.4 * k * 1.55, s = 26 + 13 * k; return each(150, function (v) { var x = v * 2 - 1; return [X + 6 + x * (150 + 22 * k), h - s * Math.exp(-x * x * 7.5) * Math.cos(x * 5.4)]; }); }).filter(function (p) { return p[75][1] < 520; }), 1.4, 4.4, 8, function (t, i) { return (.45 + i) * Math.pow(Math.sin(P * t), .5); });
  // 11 a shell: the same turn, larger every time
  (function () { var g = .176, r = function (a) { return 6.6 * Math.exp(g * a); }, A = U * 3.12, pt = function (a, m) { return [X - 30 + r(a) * (m || 1) * Math.cos(a - .5), Y + 26 + r(a) * (m || 1) * Math.sin(a - .5)]; }, L = [each(900, function (u) { return pt(u * A); })]; for (var a = U * 1.02; a <= A + .01; a += .262) L.push((function (a) { return each(30, function (u) { var m = Math.exp(-g * U), k = m + (1 - m) * u; return pt(a - .5 * Math.sin(P * u) * .62, k); }); })(a)); put('ch-chiganoq', L, 1.8, 6.4, 10, function (t, i) { return i ? .62 : .5 + .9 * t; }); })();
  // 12 two flows that wind round each other and go on past the edge
  put('ch-oqim', each(13, function (u) { return each(260, function (t) { var x = -30 + 960 * t, k = Math.pow(Math.max(0, (t - .12) / .88), 1.5), a = P * 5.2 * Math.pow(t, 1.25) + u * 1.5; return [x, 398 - 148 * k + 106 * k * Math.sin(a) * (1 - .25 * u)]; }); }), 1, 3.8, 7, function (t, i) { return .4 + .9 * t; });
  // brand threads, redrawn (owner, 2026-12-24): fine strands that together make a turning cloth; each strand is one line from edge to edge
  // rip: a ribbon of threads that turns over itself on its way across the card
  put('rip', each(31, function (u) { var v = u * 2 - 1; return each(230, function (t) { var x = -40 + 990 * t, k = t * t * (3 - 2 * t), a = .35 + t * 5.6 + v * .55, h = (46 + 150 * Math.pow(t, .8)) * Math.cos(a), z = Math.sin(a) * v; return [x + 34 * z * k, 452 - 250 * k + 34 * Math.sin(t * 6.4 + .4) + v * h + 13 * z]; }); }), 1.9, 3.1, 8, function (t, u) { return (.5 + .75 * (.5 + .5 * Math.sin(.35 + t * 5.6 + (u * 2 - 1) * .55 + 1.1))) * (.55 + .45 * t); });
  // ip-parda: a hanging cloth of threads, its folds deepen to the right
  put('ip-parda', each(27, function (u) { return each(230, function (t) { var x = -40 + 990 * t, g = Math.pow(t, 1.5), y = 505 - 30 * u - g * (40 + 400 * u) + g * (24 + 62 * (1 - u)) * Math.sin(t * 15.5 + u * 3.3) + g * 22 * Math.sin(t * 27 - u * 5); return [x, y]; }); }), 1.9, 3.0, 8, function (t, u) { return .55 + .6 * t * (.45 + .55 * Math.sin(t * 15.5 + u * 3.3 + 1.2)); });
  // ip-tolqin: threads that start together and swing apart, each a little later than its neighbour
  put('ip-tolqin', each(29, function (u) { return each(230, function (t) { var x = -40 + 990 * t, g = Math.pow(t, .9); return [x, 392 - 118 * t + (26 + 118 * g) * Math.sin(t * 6.9 - 1.1 + u * 1.75) * (.45 + .55 * u) + (u - .5) * 34 * (1 - t)]; }); }), 1.9, 3.0, 8, function (t, u) { return (.55 + .5 * u) * (.7 + .4 * t); });
  window.RonnaChiziq = [['ch-buram', 'Ichkariga', "Har aylanishda chuqurroq kiradi. Ishning tagigacha boramiz.", 2], ['ch-osish', "O'sish", "Ipdek boshlanadi, butun kartani egallaydi.", 4], ['ch-doira', 'Kengayish', 'Bitta nuqtadan chiqqan doiralar, har biri oldingisidan katta.', 5], ['ch-girdob', 'Galaktika', "Bitta markaz atrofida aylangan iplar.", 6], ['ch-gul', 'Bitta chiziq', "Naqshning hammasi qo'l uzilmay chizilgan.", 8], ['ch-ufq', "Cho'qqi", "Har chiziq oldingisidan balandroqqa intiladi.", 10], ['ch-chiganoq', "Chig'anoq", "Har aylanish oldingisining kattaroq davomi.", 11], ['ch-oqim', 'Oqim', "Iplar burala-burala kartadan tashqariga chiqib ketadi.", 12]];
})();
