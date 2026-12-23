/* Ronna block: tur/himoya, fourth version (2026-12-24): a check-up, not a product of ours. One paper report with seven findings in plain words and the proofs beside it.
   Step 1: found (.b1 the red marker), step 2: the same paper, rows close one by one (.yop), step 3: before | after and a message on the phone. Older versions: ~/ronna/_arxiv/tur-1224-b, tur-2026-12-24. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  var KAM = [['Ishdan ketgan 3 xodimning kirishi hali ochiq', 'Kirish yopildi', 1], ['Zaxira nusxa 4 oydan beri olinmagan', 'Har kecha nusxa olinadi', 1], ['Hamma xodim bitta paroldan foydalanadi', "Har kimning o'z paroli bor"], ['Mijozlar bazasini istalgan xodim yuklab oladi', "Faqat rahbar ruxsati bilan"], ["Dasturga kirishda SMS kod so'ralmaydi", 'Kod har safar so\'raladi'], ['Server dasturi eskirgan', 'Yangilandi'], ["Ofis Wi-Fi paroli mehmonlarga ham ma'lum", 'Mehmonlarga alohida tarmoq']];
  var KET = [['OT', 'Otabek T.', 'Sotuvchi', '3 kun oldin kirgan'], ['ZN', 'Zarina N.', 'Buxgalter', '2 hafta oldin kirgan'], ['UM', 'Umid M.', 'Omborchi', '1 oy oldin kirgan']], OY = [['Avg', 1], ['Sen'], ['Okt'], ['Noy'], ['Dek', 2]];
  var belgi = '<svg class="hm-mk" viewBox="0 0 400 60" preserveAspectRatio="none"><path pathLength="100" d="M22 34C18 8 150 3 262 5c96 2 128 14 122 30-6 17-120 22-226 20C70 54 14 48 20 28"/></svg>';
  var qogoz = function (c, sar, ichi) { return '<div class="hm-q ' + c + '">' + sar + ichi + '</div>'; };
  var sar = '<div class="hm-sr"><div><b>Xavfsizlik tekshiruvi</b><span>Mebel do\'koni, 24-dekabr</span></div><div class="hm-sn"><b class="n1">7</b><span class="ik"><span class="a">ta kamchilik,<br>2 tasi shoshilinch</span><span class="b">ta ochiq<br>kamchilik</span></span></div></div>';
  var qator = map(KAM, function (x, i) { return '<div class="hm-r' + (x[2] ? ' sh' : '') + '" style="--i:' + i + '"><i>' + (i + 1) + '</i><div><b>' + x[0] + '</b><em>' + q.ic('ok') + x[1] + '</em></div>' + (x[2] ? '<u>Shoshilinch</u>' + belgi : '') + '</div>'; });
  var dalil = '<div class="hm-d d1"><b>Ishdan ketgan, kirishi ochiq</b>' + map(KET, function (x, i) { return '<div class="hm-x" style="--i:' + i + '">' + q.av(x[0], 'och') + '<div><b>' + x[1] + '</b><span class="ik"><span class="a">' + x[3] + '</span><span class="b">Kirishi yopilgan</span></span></div><i class="hm-t"></i></div>'; }) + '</div>' +
    '<div class="hm-d d2"><b>Zaxira nusxa</b><div class="hm-oy">' + map(OY, function (x) { return '<div class="' + (x[1] === 1 ? 'bor' : x[1] === 2 ? 'yan' : '') + '"><i>' + q.ic(x[1] ? 'ok' : 'srv') + '</i><span>' + x[0] + '</span></div>'; }) + '</div><span class="ik"><span class="a">Oxirgi nusxa 19-avgustda olingan</span><span class="b">Bugun nusxa olindi va tiklab ko\'rildi</span></span></div>';
  var HOL = [['Ketgan xodimlar', '3 tasi kira oladi', 'Kira olmaydi'], ['Zaxira nusxa', '4 oy oldin', 'Kecha, 02:00'], ['Parol', 'Hammaga bitta', 'Har kimniki alohida'], ['Mijozlar bazasi', 'Hammaga ochiq', '2 kishiga ochiq'], ['Kirishda kod', "So'ralmaydi", "So'raladi"]];
  var holat = function (c, n, s, k) { return qogoz(c, '<div class="hm-h2"><b>' + n + '</b><span>' + s + '</span></div>', map(HOL, function (x, i) { return '<div class="hm-hq" style="--i:' + i + '"><span>' + x[0] + '</span><b>' + x[k] + '</b><i class="tq-ok">' + q.ic(k === 1 ? 'dots' : 'ok') + '</i></div>'; })); };
  var tel = q.tel('<div class="hm-tg"><div class="hm-kn">' + q.av('X', 'qiz') + '<div><b>Xavfsizlik</b><span>Telegram</span></div></div><div class="hm-xb k1">Dushanba xulosasi: ochiq kamchilik yo\'q. Nusxa har kecha olingan.</div><div class="hm-xb k2 qz"><b>G\'alati kirish to\'sildi</b>23:14, notanish kompyuter, buxgalteriya</div><div class="hm-xb k3">Bu siz emasmisiz?<div><span class="tq-b qiz bs">Men emasman</span><span class="tq-b och">Menman</span></div></div><div class="hm-xb k4 men">Men emasman</div><div class="hm-xb k5">Parol almashtirildi. Buxgalterga xabar berdik.</div></div>', { vaqt: '23:15' });

  T.chiz.himoya = function (host, api) {
    var ro;
    return {
      mahsulot: function () { host.innerHTML = '<div class="hm" data-n="0"><div class="hm-v"><div class="hm-s hm-j1"><div class="hm-o"></div><div class="hm-o o2"></div>' + qogoz('bosh', sar, qator) + dalil + '</div><div class="hm-s hm-j2">' + holat('old', 'Oldin', '24-dekabr', 1) + holat('key', 'Keyin', '11-yanvar', 2) + tel + '</div></div></div>'; ro = host.firstChild; },
      qadam: function (k) {
        var n = ro.querySelector('.n1'), b = ro.querySelector('.bs'); ro.setAttribute('data-n', k); ro.classList.remove('b1', 'b2', 'yop'); b.classList.remove('bos'); n._son = (n._son || 0) + 1; n.textContent = '7';
        if (k < 2) { api.kech(function () { ro.classList.add('b1'); }, k ? 700 : 200); return; }
        ro.classList.add('b1');
        if (k === 2) { api.kech(function () { ro.classList.add('yop'); for (var i = 1; i < 8; i++) (function (i) { api.kech(function () { n.textContent = 7 - i; }, i * 260 - 100); })(i); }, 600); return; }
        api.kech(function () { ro.classList.add('b2'); b.classList.add('bos'); }, 1700);
      },
      tozala: function () { ro = null; }
    };
  };
})();
