/* Ronna block: tur/himoya, third version (2026-12-24, owner: "juda sodda"): one product, three rich 3D pictures. Older ones: ~/ronna/_arxiv/tur-2026-12-24/himoya, himoya-2.
   Pictures: tahlil/reja/manba/himoya3d.py (Blender). .rs = a picture box, pins inside stand in per cent of the picture; .b1 = the second moment of a step (alarm, repaired).
   Step 1: black dots = customers on their way to the server in Tashkent, red dots = false requests, each stops where its line meets the border (HUJ, counted from the picture). */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, R = new URL('rasm/', document.currentScript.src).href, map = function (a, f) { return a.map(f).join(''); };
  var HUJ = [[0.076,0.065,0.133,0.157],[0.185,0.715,0.263,0.425],[0.877,0.296,0.58,0.338],[0.162,-0.004,0.28,0.177],[0.986,0.583,0.686,0.599],[0.535,-0.01,0.33,0.209],[0.152,0.003,0.251,0.16],[0.99,0.849,0.732,0.702],[0.935,0.13,0.918,0.43],[-0.077,0.313,0.089,0.354],[0.397,0.71,0.293,0.428],[0.773,0.791,0.908,0.523],[0.763,0.818,0.741,0.519],[0.205,0.755,0.47,0.615],[0.664,0.017,0.562,0.299],[0.063,0.079,0.137,0.157],[0.909,0.776,0.793,0.499],[1.131,0.37,0.874,0.398],[0.458,0.683,0.299,0.428],[1.121,0.326,0.877,0.401],[0.949,0.146,0.942,0.446],[0.253,0.648,0.232,0.349],[-0.081,0.329,0.075,0.371],[0.084,0.058,0.163,0.152],[0.878,0.292,0.581,0.336],[0.803,0.798,0.904,0.516],[0.395,0.958,0.604,0.743],[0.135,0.693,0.404,0.561],[0.48,1.028,0.654,0.784],[0.385,0.931,0.556,0.685],[0.008,0.18,0.279,0.309],[0.565,0.186,0.805,0.367],[1.087,0.704,0.949,0.508],[0.714,0.143,0.621,0.428],[-0.038,0.514,0.239,0.397],[0.839,0.835,0.917,0.545],[1.132,0.38,0.875,0.401],[1.109,0.288,0.908,0.431],[0.836,0.112,0.759,0.402],[-0.071,0.294,0.135,0.334],[0.244,0.806,0.491,0.635],[0.776,0.154,0.648,0.425],[1.025,0.622,0.73,0.569],[0.078,0.063,0.135,0.159],[0.975,0.864,0.735,0.689],[1.08,0.222,0.868,0.379],[0.306,0.857,0.551,0.684],[0.997,0.149,0.943,0.444],[0.625,0.125,0.632,0.425],[0.015,0.168,0.292,0.285],[0.813,0.168,0.935,0.442],[1.034,0.591,0.737,0.552],[0.68,1.03,0.667,0.791],[0.044,0.098,0.111,0.163],[0.224,0.722,0.268,0.426],[-0.075,0.308,0.133,0.338],[0.585,0.176,0.821,0.361],[0.793,0.991,0.708,0.747],[0.087,0.055,0.145,0.157],[0.309,-0.018,0.422,0.26],[0.822,0.809,0.773,0.513],[0.989,0.704,0.74,0.538],[-0.086,0.349,0.074,0.371],[1.128,0.585,0.923,0.536],[0.005,0.147,0.082,0.172],[0.105,0.603,0.402,0.56],[0.898,0.93,0.721,0.718],[0.986,0.593,0.686,0.602],[0.218,0.647,0.229,0.347],[0.943,0.894,0.719,0.722],[-0.05,0.243,0.13,0.338],[0.172,0.096,0.421,0.262],[0.136,0.695,0.405,0.562],[0.111,0.648,0.395,0.553],[1.098,0.679,0.931,0.503],[0.394,0.936,0.531,0.669],[1.067,0.197,0.86,0.361],[0.863,0.103,0.778,0.391],[0.154,0.626,0.454,0.611],[0.579,0.173,0.81,0.364],[0.061,0.533,0.36,0.506],[0.075,0.563,0.374,0.534],[0.991,0.847,0.705,0.779],[1.12,0.325,0.876,0.398],[1.092,0.247,0.909,0.428],[0.784,0.995,0.668,0.791],[0.463,0.989,0.604,0.724],[-0.072,0.297,0.072,0.39],[0.257,0.816,0.501,0.641],[0.777,0.125,0.886,0.405],[0.33,-0.022,0.441,0.256],[1.126,0.594,0.975,0.48],[0.174,0.714,0.261,0.427],[0.369,0.715,0.288,0.426],[0.617,0.142,0.824,0.359],[0.207,0.051,0.425,0.257],[0.804,0.163,0.661,0.426],[-0.073,0.301,0.137,0.333],[0.367,0.886,0.607,0.706],[0.312,0.691,0.605,0.756],[0.23,0.071,0.465,0.257],[0.291,0.834,0.55,0.683],[0.137,0.014,0.187,0.146],[1.093,0.248,0.946,0.445],[0.244,0.826,0.429,0.59],[0.791,0.123,0.523,0.257],[0.098,0.613,0.391,0.549],[1.117,0.313,0.976,0.456],[0.91,0.921,0.714,0.74],[0.795,0.771,0.884,0.485],[1.093,0.248,0.874,0.396],[0.433,0.954,0.564,0.684],[0.399,-0.085,0.322,0.205],[0.152,0.698,0.433,0.594],[0.655,0.125,0.678,0.424],[0.014,0.418,0.313,0.441],[0.406,0.956,0.65,0.781],[0.602,0.004,0.564,0.302],[0.476,0.973,0.61,0.704],[0.728,1.016,0.708,0.777]];
  var SH = { Nukus: [.2298, .3173], Urganch: [.2751, .3811], Buxoro: [.4805, .524], Navoiy: [.5384, .4984], Qarshi: [.5635, .6056], Samarqand: [.6344, .5383], Termiz: [.666, .7697], Jizzax: [.6843, .5007], Guliston: [.7372, .4725], Namangan: [.8992, .4373], "Farg'ona": [.9151, .486], Andijon: [.9415, .4553] }, TOSH = [.7568, .4113];
  var im = function (n, c) { return '<img' + (c ? ' class="' + c + '"' : '') + ' src="' + R + n + '" alt="">'; }, ik = function (a, b) { return '<span class="ik"><span class="a">' + a + '</span><span class="b">' + b + '</span></span>'; };
  var pin = function (x, y, h, c) { return '<div class="pn ' + (c || '') + '" style="left:' + x * 100 + '%;top:' + y * 100 + '%">' + h + '</div>'; };
  var ofis = function (n) { return '<div class="rs of">' + im('himoya/o-kun.webp') + im('himoya/o-qizil.webp', 'qz2') + n + '</div>'; };
  var BUYUR = [['Samarqand', 'Divan', '4 200 000'], ['Nukus', 'Kreslo', '1 850 000'], ["Farg'ona", 'Stol', '2 400 000'], ['Buxoro', 'Javon', '3 100 000'], ['Qarshi', 'Torsher', '640 000']], RASM = { Divan: 1, Kreslo: 2, Torsher: 3, Stol: 4, Javon: 5 };
  var E = [
    ofis(pin(.7284, .404, '<b>Begona kira olmadi</b><span>Eshik yopiq qoldi</span>', 'qiz')),
    '<div class="rs xr">' + im('himoya/x-oq.webp') + '<canvas></canvas>' + pin(TOSH[0], TOSH[1], '<b>Saytingiz serveri</b><span>Toshkent</span>', 'qora') + map(['Nukus', 'Buxoro', 'Termiz', 'Samarqand'], function (n) { return '<span class="sh" style="left:' + SH[n][0] * 100 + '%;top:' + SH[n][1] * 100 + '%">' + n + '</span>'; }) + '</div>' +
      '<div class="dk"><header><b>Onlayn do\'kon</b><em><i></i>Ishlayapti</em></header>' + map(BUYUR.slice(0, 3), function (x, i) { return '<p style="--i:' + i + '">' + im('mebel/m' + RASM[x[1]] + '.webp') + '<b>' + x[1] + '<small>' + x[0] + '</small></b><span>' + x[2] + ' so\'m</span></p>'; }) + '</div>' +
      '<div class="hs2"><p><i class="nq"></i><b class="n1">1 200</b><span>haqiqiy mijoz kirdi</span></p><p class="qz3"><i class="nq"></i><b class="n2">312 000</b><span>soxta so\'rov to\'sildi</span></p></div>',
    ofis(pin(.2509, .3502, '<b>Dilnoza, buxgalter</b><span>Faqat hisob-kitob</span>') + pin(.4006, .2662, '<b>Jasur, savdo</b><span>Faqat mijozlar</span>', 'kam') + pin(.6006, .3476, '<b>Sardor, administrator</b><span>Hammasi, server ham</span>', 'kam') + pin(.7284, .404, '<b>Begona odam</b><span>Kirish yopiq</span>', 'qiz ong ke')) +
      '<div class="xb ke">' + q.ic('bell') + '<p><b>Rahbarga xabar</b><span>14:32. Server xonasiga ruxsatsiz karta bilan urinish bo\'ldi. Eshik ochilmadi.</span></p></div>',
    '<div class="rs sr">' + im('himoya/s-qizil.webp') + im('himoya/s-kun.webp', 'tz') + pin(.4776, .3, '<b>' + ik("7-server to'xtab qoldi", 'Hammasi ishlayapti') + '</b><span>' + ik('Savdo bazasi shu yerda edi', "Baza zaxiradan qaytdi") + '</span>', 'hol') + '</div>' +
      '<div class="zx"><div class="z1"><small>Zaxira nusxalar, har kecha 02:00</small><div class="kn">' + map(['18', '19', '20', '21', '22', '23', '24'], function (x, i) { return '<span class="' + (i === 6 ? 't' : '') + '" style="--i:' + i + '">' + q.ic('ok') + '<b>' + x + '</b></span>'; }) + '</div></div>' +
      '<div class="z2"><p class="zb"><b>' + ik('Zaxiradan tiklanmoqda', 'Zaxiradan tiklandi') + '</b><em><span class="n3">100</span>%</em></p><div class="zl"><i></i></div><div class="zr">' + map([['user', 'Mijozlar', '12 480'], ['cart', 'Buyurtmalar', '84 210'], ['doc', 'Hujjatlar', '6 320']], function (x, i) { return '<p style="--i:' + i + '">' + q.ic(x[0]) + '<span>' + x[1] + '</span><b>' + x[2] + '</b></p>'; }) + '</div></div></div>'
  ];

  T.chiz.himoya = function (host, api) {
    var ro, cv, g, W = 0, H = 0, r = 3, raf = 0, k0 = 0, kor = true, M = [], Q = [], t0 = 0;
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { kor = e[e.length - 1].isIntersecting; yurit(); }) : null; if (io) io.observe(host);
    var h = function (i) { var x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
    // the canvas is larger than the picture (15% on every side), the red dots come from outside
    function olcham() { if (!cv) return; var w = cv.clientWidth, d = Math.min(2, devicePixelRatio || 1); if (!w) return; W = cv.width = Math.round(w * d); H = cv.height = Math.round(cv.clientHeight * d); r = W / 1.3 * (api.tor() ? .0062 : .0037); chiz(performance.now()); }
    var X = function (x) { return (x + .15) / 1.3 * W; }, Y = function (y) { return (y + .15) / 1.3 * H; };
    function chiz(t) {
      var s = api.RM || api.tinch ? 9000 : t - t0 + 2500, i, p, u, n; if (!W) return; g.clearRect(0, 0, W, H);
      g.fillStyle = '#0B0B0C'; n = Object.keys(SH);
      for (i = 0; i < 84; i++) { var c = SH[n[i % 12]]; u = (s / 4200 + h(i)) % 1; var mx = (c[0] + TOSH[0]) / 2, my = (c[1] + TOSH[1]) / 2 - .10 - .05 * h(i % 12 + 40), a = (1 - u) * (1 - u), b = 2 * u * (1 - u), d = u * u; g.globalAlpha = Math.min(1, u * 8, (1 - u) * 8); g.beginPath(); g.arc(X(a * c[0] + b * mx + d * TOSH[0]), Y(a * c[1] + b * my + d * TOSH[1]), r, 0, 7); g.fill(); }
      for (i = 0; i < HUJ.length * 2; i++) {
        p = HUJ[i % HUJ.length]; u = (s / (1900 + 900 * h(i + 9)) + h(i + 200)) % 1; g.fillStyle = g.strokeStyle = '#E10014';
        if (u < .78) { u /= .78; g.globalAlpha = Math.min(1, u * 5); g.beginPath(); g.arc(X(p[0] + (p[2] - p[0]) * u), Y(p[1] + (p[3] - p[1]) * u), r, 0, 7); g.fill(); }
        else { u = (u - .78) / .22; g.globalAlpha = 1 - u; g.lineWidth = r * .6; g.beginPath(); g.arc(X(p[2]), Y(p[3]), r * (1 + 3 * u), 0, 7); g.stroke(); }
      }
      g.globalAlpha = 1;
    }
    function yur(t) { raf = 0; chiz(t); yurit(); }
    function yurit() { var y = kor && k0 === 1 && cv && !api.RM && !api.tinch && !document.hidden; if (y && !raf) raf = requestAnimationFrame(yur); else if (!y && raf) { cancelAnimationFrame(raf); raf = 0; } }
    document.addEventListener('visibilitychange', yurit);
    return {
      mahsulot: function () { host.innerHTML = '<div class="te"><div class="te-v">' + map(E, function (x, k) { return '<div class="w" data-k="' + k + '">' + x + '</div>'; }) + '</div></div>'; ro = host.firstChild; cv = ro.querySelector('canvas'); g = cv.getContext('2d'); olcham(); },
      qadam: function (k) {
        k0 = k; ro.classList.remove('b1'); ro.setAttribute('data-n', k); [].forEach.call(ro.querySelectorAll('.w'), function (w) { w.classList.toggle('on', +w.dataset.k === k); });
        if (k === 1) { t0 = performance.now(); olcham(); api.son(ro.querySelector('.n1'), 1200, { ms: 2600 }); api.son(ro.querySelector('.n2'), 312000, { ms: 2600 }); }
        if (k === 3) { var n = ro.querySelector('.n3'); n.textContent = api.RM || api.tinch ? '100' : '0'; api.kech(function () { api.son(n, 100, { ms: 2200 }); ro.classList.add('b0'); }, 900); } else ro.classList.remove('b0');
        api.kech(function () { ro.classList.add('b1'); }, k === 3 ? 3200 : 1100); yurit();
      },
      olcham: olcham,
      tozala: function () { if (raf) cancelAnimationFrame(raf); raf = 0; k0 = 0; cv = null; }
    };
  };
})();
