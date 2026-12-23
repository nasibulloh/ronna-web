/* Ronna block: tur/konsalt (ko-, 2026-12-24): IT consulting. The same eight tiles (departments of a sample company) travel through four pictures:
   1 audit: which work is done by hand, 2 plan: three columns, 3 the written task of one tile, 4 architecture: all tiles around one database.
   Places are percent of the stage: J = desktop, T = phone: [x, y, w, h]. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  var B = [['Savdo', 'Excel jadvalda', 'cart'], ['Ombor', 'Daftarda', 'box'], ['Buxgalteriya', '1C dasturida', 'doc', 1], ['Mijozlar', 'Telefon xotirasida', 'user'], ['Yetkazish', "Qo'ng'iroq orqali", 'bell'], ['Xarid', 'Excel jadvalda', 'list'], ['Hisobot', "Qo'lda yig'iladi", 'chart'], ['Kadrlar', "Qog'ozda", 'home']];
  function tor(n, x0, y0, w, h, dx, dy, k) { for (var a = [], i = 0; i < n; i++) a.push([x0 + i % k * dx, y0 + Math.floor(i / k) * dy, w, h]); return a; }
  var J = { 1: tor(8, 4, 27, 21.5, 29, 23.5, 33, 4),
    2: [[4, 47, 28.6, 16], [4, 29, 28.6, 16], [67.4, 29, 28.6, 16], [4, 65, 28.6, 16], [35.7, 29, 28.6, 16], [35.7, 47, 28.6, 16], [35.7, 65, 28.6, 16], [67.4, 47, 28.6, 16]],
    3: [[4, 6, 21, 8.8], [4, 33, 31, 34], [4, 18, 21, 8.8], [4, 73, 14.8, 8.8], [4, 84, 14.8, 8.8], [20.2, 73, 14.8, 8.8], [20.2, 84, 14.8, 8.8], [26.500, 6, 8.5, 8.8]],
    4: [[4, 8, 24, 17], [4, 30.300, 24, 17], [4, 52.600, 24, 17], [4, 75, 24, 17], [72, 8, 24, 17], [72, 30.300, 24, 17], [72, 52.600, 24, 17], [72, 75, 24, 17]] };
  var P = { 1: tor(8, 4, 21, 45, 17.5, 47, 19.5, 2),
    2: [[4, 26, 45, 11.500], [4, 12.500, 45, 11.500], [4, 85, 45, 11.500], [51, 12.500, 45, 11.500], [4, 49, 45, 11.500], [51, 49, 45, 11.500], [4, 62.500, 45, 11.500], [51, 85, 45, 11.500]],
    3: [[4, 120, 40, 12], [4, 5, 92, 18], [50, 120, 40, 12], [4, 120, 40, 12], [50, 120, 40, 12], [4, 120, 40, 12], [50, 120, 40, 12], [50, 120, 40, 12]],
    4: [[3, 5, 32, 19], [3, 28, 32, 19], [3, 51, 32, 19], [3, 74, 32, 19], [65, 5, 32, 19], [65, 28, 32, 19], [65, 51, 32, 19], [65, 74, 32, 19]] };
  var TOP = [['Kim ishlatadi', 'Omborchi, sotuvchi, rahbar'], ['Nima qiladi', "Kirim, chiqim va qoldiqni yuritadi"], ['Nimaga ulanadi', '1C, kassa va sayt'], ['Qachon tayyor', "Qoldiq omborning o'zi bilan mos kelsa"]];
  T.chiz.konsalt = function (host, api) {
    var ro, el, K = 1;
    function joyla() { var A = (api.tor() ? P : J)[K]; el.forEach(function (e, i) { var p = A[i]; e.style.cssText = '--x:' + p[0] + ';--y:' + p[1] + ';--w:' + p[2] + ';--h:' + p[3] + ';--i:' + i; }); }
    return {
      mahsulot: function () {
        host.innerHTML = '<div class="ko" data-n="1"><div class="ko-v"><div class="ko-s"><div class="ko-b b1"><b>Kompaniya xaritasi</b><span><em>7</em> ta ish qo\'lda, <strong>1</strong> tasi tizimda</span></div>' +
          '<div class="ko-u">' + map([['1', 'Birinchi'], ['2', 'Keyin'], ['3', 'Hozircha shart emas']], function (x) { return '<div><i>' + x[0] + '</i><b>' + x[1] + '</b></div>'; }) + '</div>' +
          '<div class="ko-q"><small>Texnik topshiriq</small><h4>Ombor tizimi</h4>' + map(TOP, function (x, i) { return '<div style="--i:' + i + '"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }) + '</div>' +
          '<svg class="ko-l" viewBox="0 0 100 100" preserveAspectRatio="none">' + map([16.500, 38.800, 61.100, 83.500], function (y) { return '<path d="M28 ' + y + 'C36 ' + y + ' 36 50 42 50"/><path d="M72 ' + y + 'C64 ' + y + ' 64 50 58 50"/>'; }) + '</svg><div class="ko-m">' + q.ic('srv') + '<b>Yagona baza</b><span>Hamma bitta raqamni ko\'radi</span></div>' +
          map(B, function (x) { return '<div class="ko-t' + (x[3] ? ' bor' : '') + '">' + q.ic(x[2]) + '<b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }) + '</div></div></div>';
        ro = host.firstChild; el = [].slice.call(ro.querySelectorAll('.ko-t')); joyla();
      },
      olcham: function () { if (el) joyla(); },
      qadam: function (k) { K = k || 1; ro.setAttribute('data-n', K); ro.classList.remove('bel'); joyla(); api.kech(function () { ro.classList.add('bel'); }, K === 1 ? 500 : 650); },
      tozala: function () { ro = el = null; }
    };
  };
})();
