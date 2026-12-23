/* Ronna block: tur/tahlil, fourth version (2026-12-24): not a new report program. The client's own files lie on a dark desk (step 1), slide under one clean page with a question, an answer and one chart (step 2), and answer on the phone (step 3).
   Sums, mln so'm: profit Nov 1040 + sales 40 - delivery 130 - rent 30 = Dec 920; delivery 180 -> 310, plan 220. Older versions: ~/ronna/_arxiv/tur-1224-b, tur-2026-12-24. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  var jad = function (c, nom, us, qt) { return '<div class="th-f ' + c + '"><div class="th-n"><i></i><b>' + nom + '</b></div><table><tr><th></th>' + map(us, function (x, i) { return '<th>' + 'ABCDE'[i] + '</th>'; }) + '</tr>' + map([us].concat(qt), function (r, i) { return '<tr' + (i ? '' : ' class="h"') + '><th>' + (i + 1) + '</th>' + map(r, function (x) { return '<td' + (/^!/.test(x) ? ' class="x"' : '') + '>' + x.replace('!', '') + '</td>'; }) + '</tr>'; }) + '</table></div>'; };
  var chek = function (c, n, a) { return '<div class="th-f th-c ' + c + '"><b>Kassa cheki</b><span>№ ' + n + '</span>' + map(a, function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }) + '<i></i></div>'; };
  var uyum = jad('f1', 'Savdo dekabr (oxirgisi) 2.xlsx', ['Filial', 'Mahsulot', 'Soni', 'Summa'], [['Toshkent', 'Divan', '42', '289 800 000'], ['Toshkent', 'Kreslo', '61', '149 450 000'], ["Farg'ona", 'Divan', '18', '!######'], ['Farg\'ona', 'Stol', '25', '32 000 000'], ['Nukus', 'Javon', '9', '27 900 000'], ['Samarqand', 'Kreslo', '33', '80 850 000'], ['Samarqand', 'Torsher', '47', '41 830 000'], ['Jami', '', '', '!#QIYMAT!']]) +
    jad('f2', 'Yetkazish xarajati.xlsx', ['Sana', 'Shahar', "Yo'l haqi"], [['02.12', "Farg'ona", '3 400 000'], ['03.12', "Farg'ona", '3 400 000'], ['03.12', 'Nukus', '9 800 000'], ['05.12', "Farg'ona", '3 400 000'], ['06.12', 'Nukus', '9 800 000'], ['08.12', 'Nukus', '!?']]) +
    '<div class="th-f f3"><div class="th-n k"><i></i><b>1C: Xarajatlar</b></div>' + map([['Ijara', '95 000 000'], ['Ish haqi', '412 000 000'], ['Yetkazish', '287 000 000'], ['Reklama', '64 000 000']], function (x) { return '<div class="th-q"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }) + '</div>' +
    chek('f4', '1042', [['Divan', '6 900 000'], ['Yetkazish', '250 000'], ['Jami', '7 150 000']]) + chek('f5', '1057', [['Kreslo', '2 450 000'], ['Torsher', '890 000'], ['Jami', '3 340 000']]) +
    '<div class="th-f f6">Foyda<br>nega kam?<br><u>kim biladi?</u></div>' +
    '<div class="th-f f7">' + q.av('BX', 'och') + '<div><b>Buxgalter</b>Menda yetkazish 287 mln chiqdi</div></div><div class="th-f f8">' + q.av('OM', 'qiz') + '<div><b>Ombor</b>Bizda 310 mln-ku</div></div>';
  // waterfall: [name, value, from, to, class]; the axis starts at 800
  var y = function (v) { return (v - 800) / 300 * 100; }, UST = [['Noyabr', '1 040', 800, 1040, ''], ['Savdo', '+40', 1040, 1080, 'q'], ['Yetkazish', '−130', 950, 1080, 'z'], ['Ijara', '−30', 920, 950, 'q'], ['Dekabr', '920', 800, 920, '']];
  var varaq = '<div class="th-p"><div class="th-m">' + map(['Savdo', 'Yetkazish', '1C', 'Kassa'], function (x) { return '<span>' + q.ic('ok') + x + '</span>'; }) + '</div><div class="th-a"><div class="th-1"><span class="th-sv">Dekabrda foyda nega kamaydi?</span><div class="th-jv">Yetkazib berish xarajati <b>130 mln so\'mga</b> oshgan.</div></div><div class="th-1 i2"><span class="th-sv">Nima qilsak bo\'ladi?</span><div class="th-jv">Haftada ikki marta birga jo\'natsak, <b>90 mln so\'m</b> qoladi.</div></div></div>' +
    '<div class="th-g"><div class="th-gr">' + map(UST, function (x, i) { return '<div class="' + x[4] + '" style="--i:' + i + '"><i style="bottom:' + y(x[2]) + '%;height:' + (y(x[3]) - y(x[2])) + '%"><b>' + x[1] + '</b></i><span>' + x[0] + '</span></div>'; }) + '</div><div class="th-gr i2 uch">' + map([['Noyabr', '180', 58, ''], ['Dekabr', '310', 100, 'z'], ['Birga jo\'natilsa', '220', 71, 'r']], function (x, i) { return '<div class="' + x[3] + '" style="--i:' + i + '"><i style="bottom:0;height:' + x[2] * .84 + '%"><b>' + x[1] + '</b></i><span>' + x[0] + '</span></div>'; }) + '</div></div>' +
    '<div class="th-iz"><span class="ik"><span class="a"><b>Sababi:</b> Farg\'ona va Nukusga har buyurtma alohida mashinada ketgan.</span><span class="b"><b>Hisob:</b> dekabrdagi 64 ta qatnov o\'rniga 18 ta qatnov.</span></span><em>mln so\'m</em></div></div>';
  var tel = q.tel('<div class="th-tg"><div class="th-kn">' + q.av('R', 'qiz') + '<div><b>Hisobot</b><span>Telegram</span></div></div><div class="th-xb men k1">Dekabrda foyda nega kamaydi?</div><div class="th-xb k2">Yetkazib berish 180 mln dan 310 mln ga oshgan.</div><div class="th-xb men k3">Nima qilsak bo\'ladi?</div><div class="th-xb k4"><b>90 mln so\'m tejaladi</b>Farg\'ona va Nukusga haftada ikki marta birga jo\'natilsa.</div><div class="th-xb k5"><span class="tq-b qiz bs">Logistikaga topshirish</span></div></div>', { vaqt: '09:12' });

  T.chiz.tahlil = function (host, api) {
    var ro;
    return {
      mahsulot: function () { host.innerHTML = '<div class="th" data-n="0"><div class="th-v"><div class="th-s">' + uyum + varaq + tel + '</div></div></div>'; ro = host.firstChild; },
      qadam: function (k) {
        var b = ro.querySelector('.bs'); ro.setAttribute('data-n', k); ro.classList.remove('b1', 'b2'); b.classList.remove('bos');
        api.kech(function () { ro.classList.add('b1'); }, k === 2 ? 900 : 500); if (k === 3) api.kech(function () { ro.classList.add('b2'); b.classList.add('bos'); }, 2300);
      },
      tozala: function () { ro = null; }
    };
  };
})();
