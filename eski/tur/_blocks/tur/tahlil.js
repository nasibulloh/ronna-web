/* Ronna block: tur/tahlil, third version (2026-12-24, owner: "juda sodda"): one product, three rich pictures: the owner's panel, next month's sales, the map of branches.
   Older ones: ~/ronna/_arxiv/tur-2026-12-24/tahlil, tahlil-2. Map with columns: tahlil/reja/manba/himoya3d.py (x-ustun).
   Numbers agree with each other: December 4 820 mln = sum of the branches = sum of the products = the last bar; 4 820 - 3 900 = 920; plan of a branch = sales / plan. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, R = new URL('rasm/', document.currentScript.src).href, map = function (a, f) { return a.map(f).join(''); };
  var OY = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
  var S25 = [2.95, 3.02, 3.20, 3.31, 3.38, 3.45, 3.42, 3.56, 3.70, 3.84, 3.98, 4.05], S26 = [3.75, 3.94, 4.12, 4.26, 4.37, 4.53, 4.60, 4.75, 4.90, 5.06, 5.22, 4.82], YAN = [4.9, 5.2, 5.5];
  var MAH = [['Divan', 1429, 993, 1], ['Stol', 1163, 1175, 4], ['Javon', 1066, 1066, 5], ['Kreslo', 787, 799, 2], ['Torsher', 775, 787, 3]];
  var FL = [['Toshkent', 1418, 96, .7975, .1507], ['Samarqand', 879, 102, .6479, .3866], ["Farg'ona", 666, 71, .9449, .3733], ['Buxoro', 539, 94, .4794, .4344], ['Qarshi', 425, 99, .5666, .5365], ['Urganch', 340, 97, .2676, .3253], ['Nukus', 298, 108, .2222, .2687], ['Termiz', 255, 101, .6711, .7305]];
  var XAR = [['Divan', 40, 355, 1], ['Kreslo', 60, 120, 2], ['Torsher', 28, 88, 3]];
  var v2 = function (x) { return x.toFixed(2).replace('.', ','); }, v1 = function (x) { return x.toFixed(1).replace('.', ','); }, im = function (n) { return '<img src="' + R + n + '" alt="">'; }, foiz = function (a, b) { var p = (b / a - 1) * 100; return (Math.abs(p) < .05 ? '0' : (p > 0 ? '+' : '−') + v1(Math.abs(p))) + '%'; }, ik = function (a, b) { return '<span class="ik"><span class="a">' + a + '</span><span class="b">' + b + '</span></span>'; };

  /* 1. the panel */
  var kpi = function (n, a, b, y) { return '<div class="kp"><small>' + n + '</small><b class="sn" data-v="' + b + '">' + q.pul(b) + '</b><p><span class="' + (y ? 'qz' : '') + '">' + foiz(a, b) + '</span> noyabrga ko\'ra</p></div>'; };
  function panel() {
    return '<div class="pa"><header><b>Mebel savdosi</b><span>Dekabr, 2026</span><em>mln so\'mda</em></header><div class="ks">' + kpi('Savdo', 5220, 4820, 1) + kpi('Xarajat', 4180, 3900) + kpi('Foyda', 1040, 920, 1) + kpi('Buyurtmalar, ta', 1846, 1712, 1) + '</div>' +
      '<section class="k1"><h4>Oylar bo\'yicha savdo, mlrd so\'m</h4><div class="us">' + map(S26, function (x, i) { return '<div style="--h:' + (x / 5.6).toFixed(3) + ';--i:' + i + '"' + (i === 11 ? ' class="z"' : '') + '><b>' + v1(x) + '</b><i></i><span>' + OY[i] + '</span></div>'; }) + '</div></section>' +
      '<section class="k2"><h4>Mahsulotlar, mln so\'m</h4>' + map(MAH, function (x, i) { return '<p class="mh' + (i ? '' : ' z') + '" style="--i:' + i + '">' + im('mebel/m' + x[3] + '.webp') + '<b>' + x[0] + '</b><span class="br"><i style="width:' + x[2] / 14.5 + '%"></i></span><em>' + q.pul(x[2]) + '</em><u>' + foiz(x[1], x[2]) + '</u></p>'; }) + '</section>' +
      '<section class="k3"><h4>Filiallar, reja bajarilishi</h4><div class="fr">' + map(FL.slice(0, 6), function (x, i) { return '<p class="' + (x[2] < 80 ? 'z' : '') + '" style="--i:' + i + '"><span>' + x[0] + '</span><span class="br"><i style="width:' + Math.min(100, x[2]) + '%"></i></span><b>' + x[2] + '%</b></p>'; }) + '</div></section>' +
      '<section class="k4 ke">' + im('mebel/m1.webp') + '<div><h4>Savdo nega tushdi?</h4><p>Divan 9 kun omborda bo\'lmagan. Shu sabab divan savdosi 436 mln so\'mga kamaydi.</p><span class="tq-b oq bs">' + ik('Xaridni tezlashtirish', "Xarid bo'limiga yuborildi") + '</span></div></section></div>';
  }
  /* 2. the forecast: 24 months and January. One drawing in 1040 x 380 units, for the phone the last 12 months in 366 x 190 */
  function grafik(t) {
    var A = t ? S26 : S25.concat(S26), W = t ? 366 : 1040, H = t ? 190 : 372, x0 = t ? 6 : 44, x1 = t ? 262 : 838, xk = t ? 306 : 930, lo = t ? 3.2 : 2.4, hi = 5.8, y0 = H - (t ? 24 : 34), f = t ? 13 : 15, X = function (i) { return +(x0 + (x1 - x0) * i / (A.length - 1)).toFixed(1); }, Y = function (v) { return +(y0 - (v - lo) / (hi - lo) * (y0 - 14)).toFixed(1); };
    var P = map(A, function (v, i) { return (i ? 'L' : 'M') + X(i) + ' ' + Y(v); }), oxir = A.length - 1, id = t ? 'gt' : 'gk', yoz = function (x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + f + '" text-anchor="' + (a || 'middle') + '" class="' + (c || '') + '">' + s + '</text>'; };
    return '<svg class="gr ' + (t ? 'tl' : 'kt2') + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0B0C" stop-opacity=".20"/><stop offset="1" stop-color="#0B0B0C" stop-opacity="0"/></linearGradient></defs>' +
      map(t ? [4, 5] : [3, 4, 5], function (v) { return '<path class="to" d="M' + x0 + ' ' + Y(v) + 'H' + (t ? xk : xk) + '"/>' + (t ? '' : yoz(x0 - 12, Y(v) + 5, v, 'xr2', 'end')); }) +
      '<rect class="ky" x="' + X(oxir) + '" y="6" width="' + (W - X(oxir)) + '" height="' + (y0 - 6) + '" rx="10"/>' +
      '<path class="ma" fill="url(#' + id + ')" d="' + P + 'L' + X(oxir) + ' ' + y0 + 'L' + X(0) + ' ' + y0 + 'Z"/><path class="ch" pathLength="100" d="' + P + '"/>' +
      '<g class="ba"><path class="el" d="M' + X(oxir) + ' ' + Y(4.82) + 'L' + xk + ' ' + Y(YAN[2]) + 'V' + Y(YAN[0]) + 'Z"/><path class="ku2" d="M' + X(oxir) + ' ' + Y(4.82) + 'L' + xk + ' ' + Y(YAN[1]) + '"/><circle cx="' + xk + '" cy="' + Y(YAN[1]) + '" r="' + (t ? 5.5 : 9) + '"/>' + (t ? '' : yoz(xk + 16, Y(YAN[2]) + 3, v1(YAN[2]), 'xr2', 'start') + yoz(xk + 16, Y(YAN[0]) + 9, v1(YAN[0]), 'xr2', 'start')) + '<text class="kt4" x="' + (xk + (t ? 11 : 18)) + '" y="' + (Y(YAN[1]) + (t ? 7 : 10)) + '" font-size="' + (t ? 20 : 30) + '">' + v1(YAN[1]) + '</text></g>' +
      '<circle class="nd" cx="' + X(oxir) + '" cy="' + Y(4.82) + '" r="' + (t ? 4 : 6) + '"/>' + yoz(X(oxir) - (t ? 4 : 0), Y(4.82) + (t ? 20 : 28), t ? '4,8' : '4,8 dekabr', 'b7', t ? 'end' : 'middle') + (t ? '' : yoz(X(22), Y(5.22) - 14, '5,2 noyabr', 'b7', 'end') + yoz(X(0), Y(2.95) - 16, '3,0', 'b7', 'start')) +
      (t ? yoz(X(0), H - 5, 'Yan', 'xr2', 'start') + yoz(X(5), H - 5, 'Iyn', 'xr2') + yoz(X(11), H - 5, 'Dek', 'xr2') : map([0, 3, 6, 9, 12, 15, 18, 21, 23], function (i) { return yoz(X(i), H - 8, OY[i % 12] + (i % 12 ? '' : ' ' + (2025 + i / 12)), 'xr2', i ? 'middle' : 'start'); })) + yoz(t ? 322 : xk, H - (t ? 5 : 8), 'Yanvar', 'z7') + '</svg>';
  }
  function bashorat() {
    return '<div class="gf"><header><h3>Yanvarda 5,2 mlrd so\'m savdo kutilmoqda</h3><p>Eng kami 4,9, eng ko\'pi 5,5 mlrd so\'m</p></header>' + grafik(0) + grafik(1) + '</div>' +
      '<div class="xq"><header><h4>Yanvar uchun xarid ro\'yxati</h4><span class="tq-b qiz bs">' + ik('Tasdiqlash', 'Buyurtma berildi') + '</span></header><div class="xs">' + map(XAR, function (x, i) { return '<div style="--i:' + i + '">' + im('mebel/m' + x[3] + '.webp') + '<p><b>' + x[0] + '</b><span>Omborda ' + x[1] + ', kerak ' + x[2] + '</span><span class="br"><i style="width:' + x[1] / x[2] * 100 + '%"></i></span></p><em><small>Olish</small><b>' + (x[2] - x[1]) + '</b></em></div>'; }) + '</div></div>';
  }
  /* 3 and the banner: the map */
  var yorliq = function (k) { return map(FL, function (x) { var z = x[2] < 80; return '<div class="pn' + (z ? ' qiz' : '') + (k === 0 && !/Tosh|Farg|Sam/.test(x[0]) || k && !/Tosh|Farg/.test(x[0]) ? ' kam' : '') + (x[0] === 'Nukus' ? ' np' : x[0] === 'Urganch' ? ' up' : '') + (x[0] === "Farg'ona" ? ' chp' : '') + '" style="left:' + x[3] * 100 + '%;top:' + x[4] * 100 + '%"><b>' + x[0] + '</b><span>' + q.pul(x[1]) + ' mln' + (k && z ? ', rejaning 71%' : '') + '</span></div>'; }); };
  var xarita = function (k) { return '<div class="rs xr">' + im('himoya/x-ustun.webp') + yorliq(k) + '</div>'; };
  function filial() {
    return xarita(1) + '<p class="jm"><b class="sn" data-v="4820">4 820</b><span>mln so\'m, 8 ta filial, dekabr</span></p>' +
      '<div class="fk ke"><header><b>Farg\'ona nega orqada?</b></header>' + map([['Divan', 'Tugagan', 1, 1], ['Kreslo', '4 dona qoldi', 2], ['Torsher', 'Tugagan', 3, 1]], function (x) { return '<p>' + im('mebel/m' + x[2] + '.webp') + '<b>' + x[0] + '</b><span class="' + (x[3] ? 'qz' : '') + '">' + x[1] + '</span></p>'; }) + '<footer><p>Toshkent omborida 64 ta divan bor</p><span class="tq-b qiz bs">' + ik("Farg'onaga yuborish", "Yuk yo'lga chiqdi") + '</span></footer></div>';
  }

  T.chiz.tahlil = function (host, api) {
    var ro;
    return {
      mahsulot: function () { host.innerHTML = '<div class="tt"><div class="tt-v">' + map([xarita(0), panel(), bashorat(), filial()], function (x, k) { return '<div class="w" data-k="' + k + '">' + x + '</div>'; }) + '</div></div>'; ro = host.firstChild; },
      qadam: function (k) {
        ro.classList.remove('b1', 'b2'); [].forEach.call(ro.querySelectorAll('.w'), function (w) { w.classList.toggle('on', +w.dataset.k === k); if (+w.dataset.k !== k) return; [].forEach.call(w.querySelectorAll('.sn'), function (e) { api.son(e, +e.dataset.v, { dan: +e.dataset.v * .6, ms: 1200 }); }); });
        api.kech(function () { ro.classList.add('b1'); }, k === 1 ? 1900 : 1300); if (!k) return;
        api.kech(function () { ro.classList.add('b2'); [].forEach.call(ro.querySelectorAll('.w .bs'), function (b) { b.classList.toggle('bos', !!b.closest('.on')); }); }, 4200);
      },
      olcham: function () {}, tozala: function () {}
    };
  };
})();
