/* Ronna block: tur/bank. One long receipt comes up out of a slot; every step prints the next part (.s) of the same paper. The right side (.tb-e) explains that step with one picture.
   JS only says how much paper is out (--y, px); the 12 jumps are CSS steps(12). On the phone the slot stands higher and the picture lies under it. Prompt: 09-bank.md */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  var qat = function (a) { return map(a, function (x) { return '<p class="r ' + (x[2] || '') + '"><span>' + x[0] + '</span><b>' + x[1] + '</b></p>'; }); };
  var bel = function (a) { return map(a, function (x) { return '<p class="r"><span>' + x + '</span>' + q.ic('ok') + '</p>'; }); };
  var shtrix = '<svg class="sh" viewBox="0 0 120 20" preserveAspectRatio="none"><path d="' + (function () { var d = '', x = 0, r = 5; while (x < 118) { r = (r * 37 + 11) % 101; var w = 1 + r % 3; d += 'M' + x + ' 0h' + w + 'v20h-' + w + 'z'; x += w + 1 + r % 2; } return d; })() + '"/></svg>';
  // balance after each of 24 months: 80 000 000, 2% a month
  var QOL = (function () { var b = 8e7, a = []; for (var i = 0; i < 24; i++) { b = b * 1.02 - 4229688; a.push(Math.max(0, b / 8e7)); } return a; })();
  var BALL = [512, 644, 740, 798, 842, 770, 742];
  var yoy = function (a, b, r) { var f = function (g) { g = g * Math.PI / 180; return (150 + r * Math.sin(g)).toFixed(1) + ' ' + (150 - r * Math.cos(g)).toFixed(1); }; return 'M' + f(a) + 'A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + f(b); };

  // s: parts of the paper (0 = banner); e: right side of the steps 1..n
  var M = {
    kredit: { s: [
      '<h4>Ariza № 3107</h4><p class="ka">80 000 000</p><p class="os">so\'m, kredit summasi</p>' + shtrix,
      qat([['Muddat', '24 oy'], ['Maqsad', "uy ta'miri"], ['Daromad', "12 440 000 so'm"]]),
      '<h4>Hujjatlar</h4>' + bel(["Shaxsiy ma'lumot", 'Daromad', 'Ish joyi', 'Kredit tarixi', 'Qarzdorlik']) + '<p class="r j"><span>Mos keldi</span><b>5 tadan 5 tasi</b></p>',
      '<h4>Ball</h4>' + qat([["Boshlang'ich", '512'], ['Daromadi barqaror', '+132'], ['Kredit tarixi yaxshi', '+96'], ['Ish staji 6 yil', '+58'], ['Omonati bor', '+44'], ['Boshqa krediti bor', '−72', 'm'], ['Yaqinda 3 ta ariza', '−28', 'm'], ['Jami', '742', 'j']]),
      '<h4>Qaror</h4>' + qat([['Oylik to\'lov', '4 229 688'], ["To'lov yuki", '34%'], ['Qaror qildi', 'Kredit xodimi']]) + '<div class="mj"><b class="tb-m">Ma\'qullandi</b></div>',
      '<h4>To\'lov jadvali</h4>' + qat([["Oylik to'lov", "4 229 688 so'm"], ['Yillik stavka, namuna', '24%']]) + '<table><tr><th>Oy</th><th>Asosiy qarz</th><th>Foiz</th><th>Qoldiq</th></tr>' + map([['1', '2 629 688', '1 600 000', '77 370 312'], ['2', '2 682 282', '1 547 406', '74 688 031'], ['3', '2 735 927', '1 493 761', '71 952 104']], function (r) { return '<tr>' + map(r, function (x) { return '<td>' + x + '</td>'; }) + '</tr>'; }) + '</table>'
    ], e: [
      '<div class="sl" style="--v:.4"><p><span>Summa</span><b>80 000 000 so\'m</b></p><i></i></div><div class="sl" style="--v:.4"><p><span>Muddat</span><b>24 oy</b></p><i></i></div>',
      '<div class="tj"><p><small>Arizada</small><b>12 440 000</b></p><p><small>Daromad bazasida</small><b>12 440 000</b></p><em>' + q.ic('ok') + 'Mos</em></div>',
      '<div class="bl"><i class="ch"></i><span class="u">850</span><span class="o">0</span><div class="kr"><b>742</b></div></div>',
      '<div class="qr"><p><b>742</b><small>ball</small></p><p><b>34%</b><small>to\'lov yuki</small></p><div><span class="tq-b chiz">Rad etish</span><span class="tq-b ms">Ma\'qullash</span></div></div>',
      '<div class="us"><p><b>Qarz qoldig\'i</b></p><div>' + map(QOL, function (h, i) { return '<i style="--h:' + h.toFixed(4) + ';--i:' + i + '"></i>'; }) + '</div><p><span>1-oy</span><span>24-oy</span></p></div>'] },
    sondirish: { s: [
      '<h4>Bugun muddati kelgan</h4><p class="ka">1 284</p><p class="os">ta kredit</p>' + shtrix,
      qat([['№ 88121', '1 240 000'], ['№ 88134', '860 000'], ['№ 88150', '2 115 000'], ['va yana', '1 281 ta']]),
      '<h4>Mablag\'</h4>' + qat([['Yetarli', '1 180'], ['Qisman', '66'], ['Kutilmoqda', '38'], ['Jami', '1 284', 'j']]),
      '<h4>Yechish, № 88121</h4>' + qat([['Kartada', '3 400 000'], ['Qarz', '1 240 000'], ['Yechildi', '1 240 000'], ['Mijozda qoldi', '2 160 000', 'j']]),
      '<h4>Kun hisoboti</h4>' + qat([["To'liq yopildi", '1 180'], ['Qisman yopildi', '66'], ['Xodimga chiqdi', '38'], ['Jami', '1 284', 'j']])
    ], e: [
      '<div class="nv">' + map([['№ 88121', '1 240 000'], ['№ 88134', '860 000'], ['№ 88150', '2 115 000']], function (x, i) { return '<p style="--i:' + i + '"><span>' + x[0] + '</span><b>' + x[1] + '</b></p>'; }) + '</div>',
      '<div class="uc"><b>1 284 ta kredit</b><div><i style="flex:1180"></i><i style="flex:66"></i><i style="flex:38"></i></div><p><u></u>Yetarli<b>1 180</b></p><p><u></u>Qisman<b>66</b></p><p><u></u>Kutilmoqda<b>38</b></p></div>',
      '<div class="kt"><div class="a"><small>Mijozda qoldi</small><b>2 160 000</b></div><div class="b"><small>Qarz</small><b>1 240 000</b></div></div>',
      '<div class="xo"><h5>Xodimga chiqqan: 38</h5>' + map([['№ 88163', 'Karta muddati tugagan'], ['№ 88170', "Mablag' yo'q"], ['№ 88192', 'Karta almashgan']], function (x) { return '<p><b>' + x[0] + '</b><span>' + x[1] + '</span></p>'; }) + '<span class="tq-b ms">Ko\'rib chiqish</span></div>'] },
    qalqon: { s: [
      '<h4>O\'tkazma</h4><p class="ka">14 800 000</p><p class="os">so\'m</p>' + shtrix,
      qat([['Vaqti', '02:14'], ['Oluvchi', 'notanish karta'], ['Holati', 'tekshirilmoqda']]),
      '<h4>Shubhali belgilar</h4>' + map(['Yangi qurilma', 'Odatdagidan 12 barobar katta', 'Notanish oluvchi', 'Ketma-ket 3 urinish'], function (x) { return '<p class="r q"><i></i><span>' + x + '</span></p>'; }),
      '<h4>Xavf bahosi</h4>' + qat([['Baho', '94 / 100', 'j'], ['Daraja', 'yuqori']]),
      '<h4>O\'tkazma</h4><div class="mj"><b class="tb-m qz">To\'xtatildi</b></div>' + qat([['Pul joyida', "14 800 000 so'm", 'j']]),
      '<h4>Mijoz javobi</h4>' + qat([['Javob', 'men emasman'], ["O'tkazma", 'Bekor qilindi'], ['Karta', 'Vaqtincha yopildi']])
    ], e: [
      '<svg class="so" viewBox="0 0 300 300"><path class="f" d="' + yoy(0, 359.9, 124) + '"/><path class="k" d="' + yoy(135, 315, 124) + '"/><circle cx="' + (150 + 124 * Math.sin(33.5 * Math.PI / 180)).toFixed(1) + '" cy="' + (150 - 124 * Math.cos(33.5 * Math.PI / 180)).toFixed(1) + '" r="17"/><text x="150" y="168" text-anchor="middle">02:14</text></svg><p class="iz"><u></u>Mijoz odatda 09:00 dan 21:00 gacha to\'laydi</p>',
      '<div class="sq"><p><span>Odatda</span><b>1 230 000</b></p><i style="--w:.083"></i><p><span>Hozir</span><b>14 800 000</b></p><i class="qz" style="--w:1"></i></div>',
      '<svg class="yd" viewBox="0 0 300 172"><path class="f" d="' + yoy(-90, 90, 126) + '"/><path class="k" pathLength="100" d="' + yoy(-90, 90, 126) + '"/><text x="150" y="146" text-anchor="middle">94</text></svg><p class="iz o">Yuqori xavf</p>',
      '<div class="pj"><small>Hisobda turibdi</small><b>14 800 000</b><small>so\'m</small></div>',
      q.tel('<div class="sv2"><small>Bank xabari</small><b>Bu o\'tkazmani siz qildingizmi?</b><p>14 800 000 so\'m, 02:14</p><span class="tq-b och">Ha</span><span class="tq-b ms">Yo\'q, men emasman</span></div>', { vaqt: '02:15' })] }
  };

  T.chiz.bank = function (host, api) {
    var id, ro, qo, S = [], k0 = 0;
    function joyla() { if (!S[k0]) return; qo.style.setProperty('--y', S[k0].offsetTop + S[k0].offsetHeight); }
    function ball(i) { var kr = ro.querySelector('.kr'); kr.style.setProperty('--b', BALL[i] / 850); kr.firstChild.textContent = BALL[i]; }
    return {
      mahsulot: function (p) {
        id = p.id; k0 = 0; var m = M[id];
        host.innerHTML = '<div class="tb tb-' + id + '"><i class="tb-s"></i><div class="tb-v"><div class="tb-g"><i class="tb-t"></i><div class="tb-w"><div class="tb-q">' + map(m.s, function (x) { return '<section class="s">' + x + '</section>'; }) + '</div></div><i class="tb-l"></i>' + map(m.e, function (x, i) { return '<div class="tb-e" data-k="' + (i + 1) + '">' + x + '</div>'; }) + '</div></div></div>';
        ro = host.firstChild; qo = host.querySelector('.tb-q'); S = host.querySelectorAll('.s'); qo.style.setProperty('--y', 0); void qo.offsetHeight; joyla();
      },
      qadam: function (k) {
        k0 = k; ro.classList.remove('b1', 'b2'); joyla();
        [].forEach.call(ro.querySelectorAll('.tb-e'), function (e, i) { e.classList.toggle('on', i + 1 === k); });
        [].forEach.call(ro.querySelectorAll('.tb-m'), function (m) { m.classList.toggle('on', m.closest('.s') !== S[k] && [].indexOf.call(S, m.closest('.s')) < k); });
        if (id === 'kredit' && k === 3) { ball(0); BALL.forEach(function (x, i) { if (i) api.kech(function () { ball(i); }, 700 + i * 330); }); }
        api.kech(function () { ro.classList.add('b1'); var b = ro.querySelector('.tb-e.on .ms'); if (b) b.classList.add('bos'); }, 1000);
        api.kech(function () { ro.classList.add('b2'); var m = S[k] && S[k].querySelector('.tb-m'); if (m) m.classList.add('on'); }, id === 'qalqon' ? 1000 : 1350);
        [].forEach.call(ro.querySelectorAll('.bos'), function (b) { if (!b.closest('.on')) b.classList.remove('bos'); });
      },
      olcham: joyla
    };
  };
})();
