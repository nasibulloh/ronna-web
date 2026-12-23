/* Ronna block: tur/fraud (fr-, 2026-12-24): antifraud, a tool that watches a stream of payments. 1 one of them steps out of the stream, 2 why, 3 the customer answers and the money stays. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  var O = [['Dorixona', '74 000'], ['Kommunal to\'lov', '310 000'], ['Taksi', '28 000'], ['Oziq-ovqat', '186 000'], ['Aviachipta', '3 240 000'], ['Kafe', '92 000'], ['Kitob', '65 000'], ['Benzin', '240 000']];
  var SAB = [['clock', 'Soat 03:12', 'Mijoz odatda kunduzi to\'laydi'], ['user', 'Yangi telefon', 'Bu qurilmadan birinchi kirish'], ['money', 'Katta summa', "Odatdagidan 40 barobar ko'p"]];
  var ust = function (c) { return '<div class="fr-u ' + c + '"><div>' + map(O.concat(O), function (x) { return '<div class="fr-o"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }) + '</div></div>'; };
  T.chiz.fraud = function (host, api) {
    var ro;
    return {
      mahsulot: function () { host.innerHTML = '<div class="fr" data-n="1"><div class="fr-v"><div class="fr-s">' + ust('a1') + ust('a2') + ust('a3') + '<div class="fr-k"><small>Shubhali to\'lov</small><strong>14 800 000 so\'m</strong><span>Noma\'lum hisobga o\'tkazma</span><em class="ik"><span class="a">To\'xtatib turildi</span><span class="b">Bekor qilindi</span></em></div>' +
        '<div class="fr-b">' + map(SAB, function (x, i) { return '<div style="--i:' + i + '"><i>' + q.ic(x[0]) + '</i><div><b>' + x[1] + '</b><span>' + x[2] + '</span></div></div>'; }) + '</div>' + q.tel('<div class="fr-t"><b>Bu to\'lov sizniki emasmi?</b><strong>14 800 000 so\'m</strong><span class="tq-b qiz bs">Meniki emas</span><span class="tq-b">Meniki</span><p>Pul hisobingizda qoldi</p></div>', { vaqt: '03:12', cls: 'tun' }) + '</div></div></div>'; ro = host.firstChild; },
      qadam: function (k) { k = k || 1; ro.setAttribute('data-n', k); ro.classList.remove('b1', 'b2'); var b = ro.querySelector('.bs'); b.classList.remove('bos'); api.kech(function () { ro.classList.add('b1'); }, 500); api.kech(function () { ro.classList.add('b2'); if (k === 3) b.classList.add('bos'); }, 1700); },
      tozala: function () { ro = null; }
    };
  };
})();
