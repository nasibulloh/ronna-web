/* Ronna block: tur/himoya, second version (2026-12-24, the owner found the dark wall of monitors wrong and unpleasant; it is kept in ~/ronna/_arxiv/tur-2026-12-24).
   Things a customer knows: one laptop with a shop or an office program (.te-l) and the owner's phone with one message (.te-f). Above them one sentence says what happened (.te-t).
   Every step has its screen, message and sentence: E[product][step - 1] = { t: sentence, s: small line, h: screen, f: message }. The banner shows the first step. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, B = document.currentScript.src, X = new URL('rasm/xona/', B).href, map = function (a, f) { return a.map(f).join(''); };
  var ik = function (a, b) { return '<span class="ik"><span class="a">' + a + '</span><span class="b">' + b + '</span></span>'; };
  var dokon = function (h, qo) { return '<div class="dk"><img src="' + X + 'divan.webp" alt=""><p class="tp"><b>Uy va Ofis</b><span>Divan</span><span>Stol</span><span>Aksiya</span></p><div class="so"><h3>' + (h || 'Uyga mos<br>divan') + '</h3><p>6 900 000 so\'mdan</p><span class="tq-b">Sotib olish</span></div>' + (qo || '') + '</div>'; };
  var oyna = function (n, h) { return '<div class="oy"><h3>' + n + '</h3>' + h + '</div>'; };
  var xabar = function (v, b, s, y) { return { v: v, h: '<div class="xb' + (y ? ' qz' : '') + '"><p><i></i>Himoya xizmati</p><b>' + b + '</b><span>' + s + '</span></div>' }; };

  var E = {
    hujum: [
      { t: 'Sayt ishlayapti', s: 'Hozir 1 200 kishi xarid qilyapti', h: dokon(), f: xabar('21:30', 'Hammasi joyida', 'Sayt 0,4 soniyada ochilyapti') },
      { t: 'Sayt ochilmay qoldi', s: 'Birdan 48 000 ta soxta so\'rov keldi', h: '<div class="kt">' + dokon() + '<div class="ay"><i></i><b>Sahifa ochilmayapti</b></div></div>', f: xabar('02:14', 'Saytga hujum boshlandi', 'Himoya yoqilyapti', 1) },
      { t: 'Sayt yana ochildi', s: '312 000 ta soxta so\'rov to\'sildi', h: dokon('', '<div class="bx">' + q.ic('ok') + '<b>Buyurtma № 1482 qabul qilindi</b></div>'), f: xabar('02:16', 'Hujum to\'xtatildi', 'Mijozlar saytga kira olyapti') },
      { t: 'Zaif joylar yopildi', s: '11 joy tekshirildi, 3 tasida kamchilik bor edi', h: oyna('Tekshiruv hisoboti', '<div class="jd">' + map([["To'lov sahifasi", 'Dastur eskirgan', 'Yangilandi'], ['Kassa', 'Parol oddiy', 'Almashtirildi'], ['Zaxira nusxa', 'Olinmagan', 'Har kuni olinadi']], function (x, i) { return '<p style="--i:' + i + '"><b>' + x[0] + '</b><span>' + x[1] + '</span><em>' + q.ic('ok') + x[2] + '</em></p>'; }) + '</div>'), f: xabar('10:00', 'Hisobot tayyor', '3 ta kamchilik yopildi') }],
    kirish: [
      { t: 'Har kim faqat o\'z ishini ko\'radi', s: 'Jasur ishdan ketdi, kirishlari yopildi', h: oyna('Xodimlar', '<div class="xd">' + map([['MS', 'Malika S.', 'Menejer', ['Savdo', 'Mijozlar']], ['OB', 'Olim B.', 'Buxgalter', ['Hisob', "To'lovlar"]], ['JT', 'Jasur T.', 'Omborchi', ['Ombor', 'Yuklar'], 1]], function (x) { return '<div class="' + (x[4] ? 'kt2' : '') + '">' + q.av(x[0], x[4] ? 'qiz' : 'och') + '<b>' + x[1] + '<small>' + x[2] + '</small></b><p>' + map(x[3], function (y) { return '<span>' + y + '</span>'; }) + (x[4] ? '<em>Kirish yopildi</em>' : '') + '</p></div>'; }) + '</div>'), f: xabar('18:00', 'Jasur T. ishdan ketdi', 'Hamma kirishlari yopildi') },
      { t: 'Begona odam parolni bilib olgan', s: 'Telefondagi tasdiqsiz ichkariga kira olmaydi', h: '<div class="lg"><h3>Ichki tizimga kirish</h3><p><small>Login</small><b>malika</b></p><p><small>Parol</small><b>••••••••</b></p>' + ik('Telefondan tasdiq kutilmoqda', 'Kirish rad etildi') + '</div>', f: { v: '02:14', h: '<div class="xb sv3"><p><i></i>Himoya xizmati</p><b>Siz kiryapsizmi?</b><span>Yangi qurilmadan urinish</span><div><span class="tq-b och">Ha</span><span class="tq-b yq">Yo\'q</span></div></div>' } },
      { t: 'Maxfiy fayl tashqariga ketmadi', s: 'Ichida mijozlarning karta raqamlari bor ekan', h: oyna('Yangi xat', '<div class="xt"><p><small>Kimga</small><b>notanish@pochta</b></p><p><small>Fayl</small><b class="fl">' + q.ic('doc') + 'mijozlar.xlsx</b></p><div class="mj2">' + map([['Nilufar K.', '8600 •••• •••• 4821'], ['Jasur T.', '8600 •••• •••• 1170'], ['Madina S.', '9860 •••• •••• 3305']], function (x) { return '<p><b>' + x[0] + '</b><span>' + x[1] + '</span></p>'; }) + '</div>' + ik('Yuborilyapti', 'Yuborilmadi: karta raqamlari bor') + '</div>'), f: xabar('15:20', 'Maxfiy fayl to\'xtatildi', 'Kim yuborgani yozib qo\'yildi', 1) }],
    kuzatuv: [
      { t: 'Muammo mijozdan oldin ko\'rindi', s: 'Ombor dasturi sekinlashdi, sababi ham yozilgan', h: oyna('Dasturlar holati', '<div class="hl">' + map([['Sayt', 'Ishlayapti'], ['Kassa', 'Ishlayapti'], ['Ombor', 'Sekin: katta hisobot ochilgan', 1], ['Pochta', 'Ishlayapti']], function (x) { return '<p class="' + (x[2] ? 'z' : '') + '"><i></i><b>' + x[0] + '</b><span>' + x[1] + '</span></p>'; }) + '</div>'), f: xabar('11:05', 'Ombor dasturi sekinlashdi', 'Muhandis ko\'ryapti', 1) },
      { t: 'Aksiya kuni ham sayt tez ochiladi', s: 'Mijoz ko\'paydi, server ham o\'zi qo\'shildi', h: dokon('Aksiya<br>−30%', '<div class="sr"><p><b class="kn1" data-d="1200" data-n="14000">14 000</b><span>kishi saytda</span></p><div>' + map(Array.apply(0, Array(12)), function (x, i) { return '<i' + (i > 2 ? ' class="y" style="--i:' + i + '"' : '') + '></i>'; }) + '</div><span>Serverlar: 3 tadan 12 taga</span></div>'), f: xabar('20:00', 'Mijoz ko\'paydi', 'Serverlar o\'zi qo\'shildi') },
      { t: 'Yangilanish avval ozchilikka beriladi', s: 'Xato chiqmasa, hammaga ochiladi', h: oyna('Yangi ko\'rinish kimlarga ochildi?', '<div class="od">' + map(Array.apply(0, Array(10)), function (x, i) { return '<i style="--i:' + i + '"' + (i ? '' : ' class="bir"') + '>' + q.ic('user') + '</i>'; }) + '</div>' + ik('10 kishidan 1 tasiga', 'Xato yo\'q, hammaga ochildi')), f: xabar('09:30', 'Yangi ko\'rinish ochildi', 'Xato topilmadi') },
      { t: 'O\'chib ketgan buyurtmalar tiklandi', s: 'Nusxa har kecha olinadi', h: oyna('Zaxira nusxalar', '<div class="nx">' + map([['23-dekabr, 02:00', '1 482 ta buyurtma'], ['22-dekabr, 02:00', '1 461 ta buyurtma'], ['21-dekabr, 02:00', '1 440 ta buyurtma']], function (x, i) { return '<p' + (i ? '' : ' class="on2"') + '><b>' + x[0] + '</b><span>' + x[1] + '</span></p>'; }) + '</div><span class="tq-b yq">' + ik('Shu nusxadan tiklash', 'Tiklandi') + '</span>'), f: xabar('12:40', 'Ma\'lumot tiklandi', '1 482 ta buyurtma joyida') }]
  };

  T.chiz.himoya = function (host, api) {
    var id, ro;
    return {
      mahsulot: function (p) {
        id = p.id; var e = E[id], v = function (h, i, c) { return '<div class="' + c + '" data-k="' + (i + 1) + '">' + h + '</div>'; };
        host.innerHTML = '<div class="te"><div class="te-g"><div class="te-t">' + e.map(function (x, i) { return v('<h3>' + x.t + '</h3><p>' + x.s + '</p>', i, 'w'); }).join('') + '</div><div class="te-l"><div class="ek2">' + e.map(function (x, i) { return v(x.h, i, 'w'); }).join('') + '</div><i class="as"></i></div><div class="te-f"><div class="ek3">' + e.map(function (x, i) { return v('<time>' + x.f.v + '</time>' + x.f.h, i, 'w'); }).join('') + '</div></div></div></div>'; ro = host.firstChild;
      },
      qadam: function (k) {
        var n = k || 1; ro.classList.remove('b1', 'b2'); [].forEach.call(ro.querySelectorAll('.w'), function (w) { w.classList.toggle('on', +w.dataset.k === n); });
        var s = ro.querySelector('.ek2 .on .kn1'); if (s) api.son(s, +s.dataset.n, { dan: +s.dataset.d, ms: 2200 }); if (!k) return;
        api.kech(function () { ro.classList.add('b1'); var b = ro.querySelector('.te-f .on .yq,.ek2 .on .yq'); if (b) b.classList.add('bos'); }, 1500); api.kech(function () { ro.classList.add('b2'); }, 1900);
      }
    };
  };
})();
