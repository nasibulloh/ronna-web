/* Ronna block: tur/avto. A conveyor and the AI gate. The scene (.av-kd) is laid out for the steps (gate 480u wide, centre x = 300u); the camera moves it with --cx, --cs.
   One traveller (.av-h: a paper or a message) goes left of the gate -> inside -> right; the result opens in the panel. Prompt: 01-avto.md */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  var ikki = function (a, b) { return '<span class="tq-b qiz av-ik"><span class="a">' + a + '</span><span class="b">' + b + '</span></span>'; };
  var qator = function (a) { return map(a, function (x) { return '<p class="av-r"><span>' + x[0] + '</span><b>' + x[1] + '</b></p>'; }); };
  var kanal = function (a) { return map(a, function (x) { return '<p class="av-r"><span class="av-m">' + q.ic(x[0]) + '<span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></span><em>' + x[3] + '</em></p>'; }); };

  var M = {
    hujjat: { tasma: ['Hisob-faktura № 2147', 'Dalolatnoma № 88', 'Shartnoma № 31', 'Yuk xati № 512', 'Ariza'],
      h: '<div class="av-q tq-qog"><h4>Hisob-faktura № 2147</h4><p>Qurilish mollari</p><p>22.12.2026</p><dl>' + map([['Sement M400', 744e4], ['Armatura 12 mm', 216e5], ["G'isht", 1056e4]], function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + q.pul(x[1]) + '</dd></div>'; }) + '<div class="j"><dt>Jami</dt><dd><s>' + q.pul(408e5) + '</s><b>' + q.pul(396e5) + '</b></dd></div></dl></div>',
      p: ['<h3>Navbat: 6 ta hujjat</h3>' + kanal([['doc', 'Hisob-faktura № 2147', 'Pochta', '09:40'], ['send', 'Yuk xati № 512', 'Telegram', '09:41'], ['scan', 'Dalolatnoma № 88', 'Skaner', '09:43']]),
        '<h3>O\'qilgani</h3><div class="av-k">' + qator([['Yetkazib beruvchi', 'Qurilish mollari'], ['Sana', '22.12.2026'], ['Sement M400', '120 qop'], ['Armatura 12 mm', '2,4 t'], ["G'isht", '8 000 dona'], ['Jami', q.pul(408e5)]]) + '</div>',
        '<h3>Shartnoma № 31 bilan</h3>' + map([['Sement M400', '120 × 62 000', 744e4], ['Armatura 12 mm', '2,4 × 9 000 000', 216e5], ["G'isht", '8 000 × 1 320', 1056e4]], function (x) { return '<p class="av-r"><span class="av-m"><i class="tq-ok">' + q.ic('ok') + '</i><span><b>' + x[0] + '</b><small>' + x[1] + '</small></span></span><b>' + q.pul(x[2]) + '</b></p>'; }) + '<p class="av-r"><span>Hisobda</span><b>' + q.pul(396e5) + '</b></p><p class="av-f"><span>Farq</span><b>' + q.pul(12e5) + " so'm</b></p>",
        '<div class="av-o"><h3>Hisob-faktura № 2147</h3>' + qator([['Hujjatda', q.pul(408e5)], ['Hisobda', q.pul(396e5)]]) + '<p class="av-f"><span>Farq</span><b>' + q.pul(12e5) + '</b></p><div><span class="tq-b chiz f-k">Tasdiqlash</span>' + ikki('Tuzatishga qaytarish', 'Qaytarildi') + '</div></div>',
        '<h3>Kirim hujjatlari, 1C</h3><p class="av-r yangi"><span><b>№ 2147</b></span><b>' + q.pul(396e5) + '</b></p>' + qator([['№ 2146', '12 400 000'], ['№ 2145', '3 850 000']]) + '<p class="av-n"><b data-n="124"></b> hujjat<small>121 tasini AI yozdi, 3 tasi xodimga chiqdi</small></p>'] },
    javob: { tasma: ['Buyurtmam qachon yetib keladi?', 'Divan bormi?', 'Narxi qancha?', 'Ish vaqtingiz qanday?', "Manzilni o'zgartirsam bo'ladimi?"], puf: 1,
      h: '<div class="av-q puf"><small class="bir">Telegram, 23:40</small><small class="iki">Telegram, 23:52</small><p class="bir"><mark>Buyurtmam</mark> <mark>qachon</mark> yetib keladi?</p><p class="iki">Divan yirtilgan holda keldi. Pulni qaytarasizmi?</p></div>',
      p: ['<h3>Kechasi 23:40</h3>' + kanal([['send', 'Buyurtmam qachon yetib keladi?', 'Telegram', '23:40'], ['chat', 'Divan bormi?', 'Instagram', '23:41'], ['web', 'Narxi qancha?', 'Sayt', '23:41']]),
        '<h3>Tushungani</h3><div class="av-k">' + qator([['Mavzu', 'Yetkazish vaqti'], ['Buyurtma', '№ 1482'], ['Mijoz', 'Jasur T.'], ['Til', "O'zbek"]]) + '</div>',
        '<h3>Javob</h3><p class="av-j"><span class="ora"></span><span class="yoz"></span></p><p class="av-s">' + q.ic('db') + 'Manba: buyurtmalar bazasi</p>',
        '<div class="av-o"><h3>Operatorga</h3>' + qator([['Mijoz', 'Aziza R.'], ['Buyurtma', '№ 1467']]) + '<p class="av-x"><u>AI</u> Mahsulot shikastlangan, mijoz pulni qaytarishni so\'rayapti.</p><div>' + ikki('Javob yozish', 'Operator yozmoqda') + '</div></div>'],
      yoz: "№ 1482 yo'lda. Kuryer bugun 15:00 va 17:00 orasida yetib boradi." },
    agent: { tasma: ['Oy yakuni hisoboti', "Kechikkan to'lovlar", 'Ombor qoldig\'i', 'Shartnoma tekshiruvi', 'Haftalik reja'],
      h: '<div class="av-q tq-qog ish"><h4 class="bir">Topshiriq</h4><h4 class="iki">Dekabr hisoboti</h4><p class="bir av-top"><span class="ora"></span><span class="yoz"></span></p><div class="iki">' + qator([['Savdo', 'tayyor'], ['Moliya', 'tayyor'], ['Ombor', 'tayyor'], ['Sahifa', 'tayyor']]) + '</div></div>',
      p: ['<h3>Rahbar yozdi</h3><p class="av-kt">Oy yakuni hisobotini tayyorla, kechikkan to\'lovlarni eslat.</p><p class="av-s">' + q.ic('chat') + 'AI aniqladi: dekabr, 4 ta filial</p>',
        '<h3>4 ta ishga bo\'lindi</h3>' + kanal([['chart', 'Savdo agenti', "Dekabr savdosini yig'adi", ''], ['money', 'Moliya agenti', "Kechikkan 14 to'lovni topadi", ''], ['box', 'Ombor agenti', 'Qoldiqni solishtiradi', ''], ['code', 'Dasturchi agent', 'Hisobot sahifasini yangilaydi', '']]),
        '<h3>Bir vaqtda ishlayapti</h3>' + map(['Savdo', 'Moliya', 'Ombor', 'Dasturchi'], function (s, i) { return '<div class="av-t' + (i === 1 ? ' kut' : '') + '" data-i="' + i + '"><p><b>' + s + '</b><em></em></p><i class="tq-bar"><i></i></i></div>'; }),
        '<div class="av-o"><h3>Ruxsat kerak</h3>' + qator([["Yetkazib beruvchiga to'lov", q.pul(384e5)], ['Sababi', 'Muddati ertaga tugaydi']]) + '<div>' + ikki('Tasdiqlash', 'Tasdiqlandi') + '</div></div>'],
      top: "Oy yakuni hisobotini tayyorla, kechikkan to'lovlarni eslat." }
  };

  T.chiz.avto = function (host, api) {
    var d, v, V, id, qk = 0;
    return {
      mahsulot: function (p) {
        id = p.id; d = M[id]; var n = d.tasma.length;
        host.innerHTML = '<div class="av av-' + id + '" style="--n:' + n + '"><div class="av-sa"><div class="av-kd"><div class="av-b"><i></i></div><div class="av-oq">' + map(d.tasma, function (s, i) { return '<div class="' + (d.puf ? 'puf' : 'tq-qog') + '" style="--i:' + i + '"><b>' + s + '</b>' + (d.puf ? '' : '<i></i><i></i><i></i><i></i>') + '<span class="tq-ok qiz">' + q.ic('ok') + '</span></div>'; }) + '</div>' +
          '<div class="av-kut"><div class="' + (d.puf ? 'puf' : 'tq-qog') + '"></div><div class="' + (d.puf ? 'puf' : 'tq-qog') + '"></div></div><div class="av-h">' + d.h + '<i class="av-c"></i><span class="tq-ok qiz">' + q.ic('ok') + '</span></div><div class="av-g"><img src="' + RASM + 'darvoza.webp" alt=""><img class="nur" src="' + RASM + 'nur.webp" alt=""><b>AI</b></div></div></div>' +
          '<div class="av-pp">' + map(d.p, function (h, i) { return '<div class="av-p" data-k="' + (i + 1) + '">' + h + '</div>'; }) + '</div></div>';
        V = [].slice.call(host.querySelectorAll('.av-p')); [].forEach.call(host.querySelectorAll('.ora'), function (e) { e.textContent = d.yoz || d.top; });
      },
      qadam: function (k) {
        qk = k; V.forEach(function (e, i) { e.classList.toggle('on', i + 1 === k); e.classList.remove('b1', 'b2'); }); var ro = host.firstChild; ro.classList.remove('b1', 'b2'); if (!k) return; v = V[k - 1];
        api.kech(function () { v.classList.add('b1'); ro.classList.add('b1'); }, 500); api.kech(function () { v.classList.add('b2'); ro.classList.add('b2'); }, 2000);
        [].forEach.call(v.querySelectorAll('[data-n]'), function (e) { api.son(e, +e.dataset.n); });
        var y = v.querySelector('.yoz') || (id === 'agent' && k === 1 && host.querySelector('.av-top .yoz')); if (y) { y.textContent = ''; api.kech(function () { api.yoz(y, d.yoz || d.top, 1500); }, 500); } else if (id === 'agent') host.querySelector('.av-top .yoz').textContent = d.top;
      },
      oq: function (k, f) {
        if (api.RM || api.tinch) f = 1; var R = host.querySelectorAll('.av-p[data-k="' + k + '"] .av-k .av-r'); [].forEach.call(R, function (e, i) { e.classList.toggle('on', f * 1.25 > (i + .6) / R.length); });
        if (id === 'agent' && k === 3) [].forEach.call(host.querySelectorAll('.av-t'), function (e, i) { var x = Math.max(0, Math.min(i === 1 ? .8 : 1, f * [1.5, 1.1, 1.8, 1.25][i])); e.style.setProperty('--f', x); e.classList.toggle('tay', x >= 1); e.classList.toggle('tox', i === 1 && x >= .8); e.querySelector('em').textContent = i === 1 && x >= .8 ? 'Ruxsat kutmoqda' : x >= 1 ? 'Tayyor' : x > .12 ? 'Ishlayapti' : 'Boshladi'; });
      }
    };
  };
  var RASM = new URL('rasm/konveyer/', document.currentScript.src).href;
})();
