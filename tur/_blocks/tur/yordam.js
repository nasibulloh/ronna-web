/* Ronna block: tur/yordam (yr-, 2026-12-24). One order window all the way: 1 the old program is wiped into the new one (data stays), 2 a tester finds a fault and it is closed,
   3 a question from the shop is answered, 4 the same window opens faster. */
(function () {
  'use strict';
  var SELF = new URL('rasm/mebel/', document.currentScript.src).href, T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  var R = [['2041', 'Dilshod A.', 'Divan, 3 kishilik', '6 900 000'], ['2042', 'Malika R.', 'Kreslo', '2 450 000'], ['2043', 'Sardor K.', 'Jurnal stoli', '1 280 000'], ['2044', 'Nodira X.', 'Kitob javoni', '2 100 000']];
  var SIN = ['Buyurtma ochiladi', 'Qoldiq kamayadi', "Telefon raqamiga harf yozib bo'lmaydi", 'Chek chiqadi'];
  var eski = '<div class="yr-e"><div class="yr-et"><b>Buyurtmalar v3.2</b><i>_</i><i>x</i></div><div class="yr-em">Fayl&nbsp;&nbsp; Tahrir&nbsp;&nbsp; Hisobot&nbsp;&nbsp; Yordam</div><table><tr><th>N</th><th>MIJOZ</th><th>TOVAR</th><th>SUMMA</th></tr>' + map(R, function (r) { return '<tr>' + map(r, function (c) { return '<td>' + c + '</td>'; }) + '</tr>'; }) + '</table><div class="yr-eb"><span>Saqlash</span><span>Chop etish</span><span>Chiqish</span></div></div>';
  var yangi = '<div class="yr-y"><div class="yr-yt"><b>Buyurtmalar</b><span>' + q.ic('user') + 'Sotuvchi</span></div>' + map(R, function (r, i) { return '<div class="yr-r" style="--i:' + i + '"><img alt="" src="' + SELF + 'm' + (i + 1) + '.webp' + '"><div><b>' + r[2] + '</b><span>' + r[1] + ', № ' + r[0] + '</span></div><strong>' + r[3] + '</strong></div>'; }) + '</div>';
  T.chiz.yordam = function (host, api) {
    var ro;
    return {
      mahsulot: function () {
        host.innerHTML = '<div class="yr" data-n="1"><div class="yr-v"><div class="yr-s"><div class="yr-w">' + yangi + '<div class="yr-ew">' + eski + '</div><i class="yr-ch"></i></div>' +
          '<div class="yr-k k1"><h4 class="ik"><span class="a">Eski dastur</span><span class="b">Yangi dastur</span></h4><p>To\'rtta buyurtma ham joyida qoldi</p></div>' +
          '<div class="yr-k k2"><h4>Sinov</h4>' + map(SIN, function (s, i) { return '<div class="yr-c' + (i === 2 ? ' xa' : '') + '" style="--i:' + i + '"><i>' + q.ic('ok') + '</i><b>' + s + '</b></div>'; }) + '<p class="ik"><span class="a">1 ta xato topildi</span><span class="b">Xato tuzatildi</span></p></div>' +
          '<div class="yr-k k3"><h4>Texnik yordam</h4><div class="yr-x">Chek chiqmayapti, navbat bor</div><div class="yr-x biz">Ko\'ryapmiz. Printer sozlamasi o\'zgarib qolgan.</div><div class="yr-x biz x3">To\'g\'riladik, sinab ko\'ring.</div><div class="yr-x x4">Chiqdi, rahmat</div></div>' +
          '<div class="yr-k k4"><h4>Ochilish tezligi</h4><div class="yr-t"><span>Oldin</span><b>8,4 soniya</b><i></i></div><div class="yr-t yan"><span>Hozir</span><b>1,1 soniya</b><i></i></div></div></div></div></div>';
        ro = host.firstChild;
      },
      qadam: function (k) { k = k || 1; ro.setAttribute('data-n', k); ro.classList.remove('b1', 'b2'); api.kech(function () { ro.classList.add('b1'); }, k === 1 ? 700 : 350); api.kech(function () { ro.classList.add('b2'); }, 1700); },
      tozala: function () { ro = null; }
    };
  };
})();
