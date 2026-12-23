/* Ronna block: tur/devops (do-, 2026-12-24). Nine server blocks play all five parts: 1 a new version goes through checks and reaches them one by one,
   2 they move from the office cupboard into the cloud, 3 load grows and more of them wake up, 4 one gets hot and is healed, 5 nightly copies. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); }, N9 = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  function tor(x0, y0, w, h, dx, dy, k) { return N9.map(function (i) { return [x0 + i % k * dx, y0 + Math.floor(i / k) * dy, w, h]; }); }
  var J = { 1: tor(4, 62, 29, 26, 31.500, 40, 3), 2: tor(56, 36, 11, 13, 12, 16, 3), 3: tor(52, 20, 13.500, 20, 15, 23, 3), 4: tor(4, 74, 9.200, 16, 10.300, 0, 9), 5: tor(4, 74, 9.200, 16, 10.300, 0, 9) };
  var P = { 1: tor(4, 66, 29, 26, 31.500, 40, 3), 2: tor(12, 60, 23, 9, 26.500, 11, 3), 3: tor(4, 52, 29, 12, 31.500, 14.500, 3), 4: tor(4, 80, 9.400, 12, 10.300, 0, 9), 5: tor(4, 80, 9.400, 12, 10.300, 0, 9) };
  var YO = [['doc', 'Kod yozildi'], ['list', 'Sinovdan o\'tdi'], ['shield', 'Xavfsizligi tekshirildi'], ['srv', 'Serverga chiqdi']], KUN = ['Du', 'Se', 'Cho', 'Pa', 'Ju', 'Sha', 'Ya'];
  T.chiz.devops = function (host, api) {
    var ro, el, K = 1;
    function joyla() { var A = (api.tor() ? P : J)[K]; el.forEach(function (e, i) { var p = A[i]; e.style.cssText = '--x:' + p[0] + ';--y:' + p[1] + ';--w:' + p[2] + ';--h:' + p[3] + ';--i:' + i; }); }
    return {
      mahsulot: function () {
        host.innerHTML = '<div class="dv" data-n="1"><div class="dv-v"><div class="dv-s">' +
          '<section class="dv-p p1"><h4>Yangi versiya: 1.9</h4><div class="dv-yo"><u></u>' + map(YO, function (x, i) { return '<div style="--i:' + i + '"><i>' + q.ic(x[0]) + '</i><b>' + x[1] + '</b></div>'; }) + '</div></section>' +
          '<section class="dv-p p2"><div class="dv-of"><b>Ofisdagi server</b><span>Chiroq o\'chsa, ish ham to\'xtaydi</span><div>' + map([1, 2, 3], function () { return '<i></i>'; }) + '</div></div><svg class="dv-st" viewBox="0 0 60 24"><path d="M2 12h52M44 4l10 8-10 8"/></svg><div class="dv-bu"><b>Bulut</b><span>Bir nechta joyda ishlaydi</span></div></section>' +
          '<section class="dv-p p3"><h4>Aksiya boshlandi</h4><p>Hozir saytda <b class="son">120</b> kishi</p><svg viewBox="0 0 400 200" preserveAspectRatio="none"><path class="f" d="M0 180C70 176 110 172 160 150S240 60 300 34s70-12 100-14V200H0z"/><path class="c" pathLength="100" d="M0 180C70 176 110 172 160 150S240 60 300 34s70-12 100-14"/></svg></section>' +
          '<section class="dv-p p4"><h4 class="ik"><span class="a">3-server qizib ketdi</span><span class="b">Yuk boshqa serverlarga o\'tdi</span></h4><svg viewBox="0 0 900 260" preserveAspectRatio="none"><path class="ch" d="M0 60H900"/><path class="c" pathLength="100" d="M0 190l60-12 60 16 70-24 60 14 70-18 60 10 60-60 50-70 50 10 50 96 60 24 70-12 60 14 60-10 60 8"/></svg><div class="dv-xb"><i>' + q.ic('bell') + '</i><div><b>Muhandisga xabar bordi</b><span>14:06, mijozlar sezmadi</span></div></div></section>' +
          '<section class="dv-p p5"><h4>Har kecha nusxa olinadi</h4><div class="dv-ku">' + map(KUN, function (x, i) { return '<div style="--i:' + i + '"><i>' + q.ic('ok') + '</i><b>' + x + '</b><span>02:00</span></div>'; }) + '</div><div class="dv-xb"><i>' + q.ic('box') + '</i><div><b>Payshanba nusxasi tiklab ko\'rildi</b><span>Hamma ma\'lumot joyida</span></div></div></section>' +
          map(N9, function (i) { return '<div class="dv-t' + (i > 2 ? ' kop' : '') + (i === 2 ? ' iss' : '') + '"><b><span>' + (i + 1) + '-server</span></b><em><span class="a">1.8</span><span class="b">1.9</span></em><i></i></div>'; }) + '</div></div></div>';
        ro = host.firstChild; el = [].slice.call(ro.querySelectorAll('.dv-t')); joyla();
      },
      olcham: function () { if (el) joyla(); },
      qadam: function (k) { K = k || 1; ro.setAttribute('data-n', K); ro.classList.remove('b1', 'b2'); joyla(); var s = ro.querySelector('.son'); s._son = (s._son || 0) + 1; s.textContent = '120';
        api.kech(function () { ro.classList.add('b1'); if (K === 3) api.son(s, 8400, { dan: 120, ms: 1700 }); }, 350); api.kech(function () { ro.classList.add('b2'); }, K === 1 ? 1500 : 1650); },
      tozala: function () { ro = el = null; }
    };
  };
})();
