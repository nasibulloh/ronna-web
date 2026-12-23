/* Ronna block: tur/veb. The picture area IS a sample website: its own top, headings and buttons, no browser frame. Our own words stand on a black label at the bottom left.
   Travellers: the red sofa (.tv-di) in the shop, block 2 (.tv-b2) on the company site, table 5 in the hall (scene n-bron). Prompt: 03-veb.md */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, B = document.currentScript.src, X = new URL('rasm/xona/', B).href, E = new URL('../ekran/rasm/', B).href, H = new URL('../ekran/hayot/', B).href;
  var map = function (a, f) { return a.map(f).join(''); }, som = function (v) { return q.pul(v) + " so'm"; };
  var ikki = function (a, b, c) { return '<span class="tq-b tv-ik ' + (c || 'qiz') + '"><span class="a">' + a + '</span><span class="b">' + b + '</span></span>'; };
  var rasm = function (n) { return '<img src="' + E + 'm' + n + '.webp" alt="" decoding="async">'; }, top = function (n, a, r) { return '<div class="tv-top"><b>' + n + '</b><nav>' + map(a, function (x) { return '<span>' + x + '</span>'; }) + '</nav><i>' + r + '</i></div>'; };
  var K = [[1, 'Divan', 69e5, 8], [3, 'Torsher', 89e4, 14], [4, 'Jurnal stoli', 128e4, 9], [2, 'Kreslo', 245e4, 5], [5, 'Kitob javoni', 21e5, 6], [6, 'Ish stoli', 175e4, 11]];

  // a front of a building: drawn lines everywhere, colour only as high as it is built
  var nn = 0;
  function bino(f, c, p) {
    var W = 280, Y = 540, h = (Y - 60) / f, w = (W - 40) / c, s = '', o = '', i, j, id = 'tvb' + (++nn);
    for (i = 0; i < f; i++) for (j = 0; j < c; j++) { var x = 20 + j * w + w * .16, y = 34 + i * h + h * .2; s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (w * .68).toFixed(1) + '" height="' + (h * .56).toFixed(1) + '" fill="' + ((i * 7 + j * 5) % 9 === 0 ? '#F0C98A' : '#33353C') + '"/>'; if (j % 2 === 0) s += '<path d="M' + (x - 3).toFixed(1) + ' ' + (y + h * .5).toFixed(1) + 'h' + (w * .68 + 6).toFixed(1) + '" stroke="#8E897F" stroke-width="4"/>'; o += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (w * .68).toFixed(1) + '" height="' + (h * .56).toFixed(1) + '"/>'; }
    var t = 24 + (Y - 24) * (1 - p);
    return '<svg viewBox="0 0 280 540" preserveAspectRatio="xMidYMax meet"><g fill="none" stroke="#A5A29B" stroke-width="1.3"><path d="M12 540V24H268V540"/>' + o + '</g><clipPath id="' + id + '"><rect x="0" y="' + t.toFixed(1) + '" width="280" height="' + (Y - t).toFixed(1) + '"/></clipPath><g clip-path="url(#' + id + ')"><path d="M12 24H268V540H12z" fill="#CFC9BD"/><path d="M12 24H64V540H12z" fill="#BDB6A9"/>' + s + '<path d="M112 494h56v46h-56z" fill="#1d1e22"/></g>' + (p < 1 ? '<path d="M0 ' + t.toFixed(1) + 'H280" stroke="#E10014" stroke-width="3"/>' : '') + '</svg>';
  }
  var BL = [['1-blok', 100, 12, 5], ['2-blok', 72, 14, 4], ['3-blok', 35, 10, 6]];

  T.chiz.veb = function (host, api) {
    var id, ro, S, di, k0 = 0, tu = host.closest('.tu'); if (tu) tu.setAttribute('data-ustun', "yo'q");
    var M = {
      dokon: {
        h: '<div class="tv-di" data-j><img src="' + X + 'divan.webp" alt=""><img class="m" src="' + E + 'm1.webp" alt=""></div><i class="tv-jo"></i>' + top('Uy va Ofis', ['Divan', 'Stol', "Yorug'lik", 'Aksiya'], q.ic('cart') + '<u></u>') +
          '<div class="tv-v v1" data-k="1"><h3>Uyga mos<br>divan</h3><p>6 900 000 so\'mdan</p><span class="tq-b">Katalogni ochish</span></div>' +
          '<div class="tv-v v2" data-k="2"><div class="tv-sa"><h3>Katalog</h3>' + map([['Narx', "12 mln gacha"], ['Rang', 'Hammasi'], ["O'lcham", '220 sm gacha'], ['Yetkazish', 'Toshkent']], function (x) { return '<p><span>' + x[0] + '</span><b>' + x[1] + '</b></p>'; }) + '<span class="tq-b och">' + q.ic('scan') + 'Rasmdan qidirish</span></div><div class="tv-to">' + map(K, function (x, i) { return '<div class="i' + i + '"><div' + (i ? '' : ' data-slot="2"') + '>' + (i ? rasm(x[0]) : '') + '</div><p><b>' + x[1] + '</b><b>' + som(x[2]) + '</b><small>Omborda ' + x[3] + ' dona</small></p></div>'; }) + '</div></div>' +
          '<div class="tv-v v3" data-k="3"><h3>Divan,<br>3 o\'rinli</h3><p>6 900 000 so\'m</p><div class="tv-eni"><b>220 sm</b></div><div class="tv-sb"><span class="rg"><i></i><i></i><i></i></span><p><small>Yetkazish</small><b>150 000 so\'m</b></p><p><small>12 oyga bo\'lib</small><b>575 000 so\'mdan</b></p>' + ikki(q.ic('cart') + 'Savatga', q.ic('ok') + 'Savatda') + '</div></div>' +
          '<div class="tv-v v4" data-k="4"><div class="tv-tl"><h3>To\'lov</h3><p class="r"><i>' + rasm(1) + '</i><span>Divan, 3 o\'rinli</span><b>6 900 000</b></p><p class="r"><span>Yetkazish</span><b>150 000</b></p><p class="r j"><span>Jami</span><b>7 050 000 so\'m</b></p><div class="tu3"><span class="on">Payme</span><span>Click</span><span>Karta</span></div>' + ikki("To'lash", q.ic('ok') + "To'landi") + '<p class="ok">Buyurtma № 1482 qabul qilindi</p></div></div>' +
          '<div class="tv-v v5" data-k="5"><div class="tv-kun"><small>Bugun</small><b><span class="n1">12</span> ta buyurtma</b><b>21 940 000 so\'m</b></div><div class="tv-by"><h3>Buyurtmalar</h3>' + map([['1482', 'Divan', 705e4, 'Yangi'], ['1481', 'Kreslo', 245e4, "Yig'ilmoqda", 2], ['1480', 'Torsher', 89e4, "Yo'lda", 3], ['1479', 'Jurnal stoli', 128e4, 'Topshirildi', 4]], function (x, i) { return '<p' + (i ? '' : ' class="y"') + '><i' + (i ? '' : ' data-slot="5"') + '>' + (x[4] ? rasm(x[4]) : '') + '</i><span><b>№ ' + x[0] + '</b><small>' + x[1] + '</small></span><span class="o"><b>' + q.pul(x[2]) + '</b><small>' + x[3] + '</small></span></p>'; }) + '</div><div class="tv-ym"><h3>Yangi mahsulot</h3><i>' + rasm(1) + '</i><p class="yo"><span class="ora"></span><span class="yoz"></span></p>' + ikki('Chop etish', q.ic('ok') + 'Saytda') + '</div></div>',
        x: "Uch o'rinli divan. Mato qoplamasi oson tozalanadi, oyoqlari yong'oq daraxtidan.",
        bosh: function () { host.querySelector('.ora').textContent = this.x; },
        qadam: function (k) { var y = host.querySelector('.yoz'), x = this.x; if (k === 5) { y.textContent = ''; api.kech(function () { api.yoz(y, x, 1900); }, 900); api.son(host.querySelector('.n1'), 12, { ms: 800 }); } }
      },
      kompaniya: {
        h: '<div class="tv-ft"><img src="' + H + 'bino.webp" alt=""></div>' + top('Uy qurilish', ['Loyihalar', 'Xizmatlar', 'Kompaniya'], '<em>UZ</em>') +
          '<div class="tv-v c1" data-k="1"><h3>Uy va ofis<br>binolari quramiz</h3><p>3 obyekt qurilmoqda<br>Toshkent, Samarqand, Buxoro</p><span class="tq-b qiz">Uchrashuv belgilash</span></div>' +
          '<div class="tv-v c2" data-k="2"><div class="tv-lo"><h3>Loyihalar</h3>' + map([['1-blok', 'Toshkent'], ['2-blok', 'Samarqand'], ['3-blok', 'Buxoro']], function (x) { return '<p><b>' + x[0] + '</b><span>' + x[1] + '</span></p>'; }) + '</div><div class="tv-bl">' + map(BL, function (b, i) { return '<div class="b' + i + '"><div' + (i === 1 ? ' data-slot="2"' : '') + '>' + (i === 1 ? '' : bino(b[2], b[3], b[1] / 100)) + '</div><p><b>' + b[0] + '</b><span class="f" data-n="' + b[1] + '">' + b[1] + '%</span></p></div>'; }) + '</div></div>' +
          '<div class="tv-v c3" data-k="3"><i class="tv-bj" data-slot="3"></i><div class="tv-kl"><h3>2-blokni ko\'rish</h3><p>Dekabr</p><div class="kn">' + map([['Du', 21], ['Se', 22], ['Ch', 23], ['Pa', 24], ['Ju', 25], ['Sh', 26], ['Ya', 27]], function (x) { return '<span' + (x[1] === 26 ? ' class="on"' : x[1] < 24 ? ' class="ot"' : '') + '><small>' + x[0] + '</small>' + x[1] + '</span>'; }) + '</div><p>Shanba, 26-dekabr</p><div class="st">' + map(['10:00', '11:00', '14:00', '15:30'], function (x, i) { return '<span' + (i === 1 ? ' class="on"' : '') + '>' + x + '</span>'; }) + '</div>' + ikki("So'rov yuborish", q.ic('ok') + "So'rov yuborildi") + '</div><div class="tv-cr"><h3>CRM, savdo bo\'limi</h3><p class="yangi"><span><b>Yangi so\'rov, 2-blok</b><small>shanba 11:00</small></span><u>Yangi</u></p>' + map([['Narx so\'radi, 3-blok', "Menejer: Sardor A."], ['Uchrashuv, 1-blok', 'Bugun 16:00'], ['Ofis ijarasi', 'Shartnoma tayyor']], function (x) { return '<p><span><b>' + x[0] + '</b><small>' + x[1] + '</small></span></p>'; }) + '</div></div>' +
          '<div class="tv-b2" data-j>' + bino(14, 4, .72) + '</div>',
        qadam: function (k) { if (k === 2) [].forEach.call(host.querySelectorAll('.f'), function (e) { api.son(e, +e.dataset.n, { f: function (v) { return Math.round(v) + '%'; } }); }); }
      },
      bron: {
        h: '<div class="tv-za"></div>' + top('Oila restorani', ['Menyu', 'Zal', 'Manzil'], '<em>Stol band qilish</em>') +
          '<div class="tv-v r1" data-k="1"><div class="tv-vq"><h3>Stol band qilish</h3><p>Kun</p><div class="st">' + map([['Ju 25'], ['Sh 26', 'on'], ['Ya 27']], function (x) { return '<span class="' + (x[1] || '') + '">' + x[0] + '</span>'; }) + '</div><p>Soat</p><div class="st">' + map([['18:00', 'ot'], ['18:30', 'ot'], ['19:00', 'on'], ['19:30'], ['20:00', 'ot'], ['21:00']], function (x) { return '<span class="' + (x[1] || '') + '">' + x[0] + '</span>'; }) + '</div><p>Mehmonlar</p><div class="st"><span>2</span><span>3</span><span class="on">4 kishi</span><span>6</span></div><span class="tq-b qiz">Joy tanlash</span></div></div>' +
          '<div class="tv-v r2" data-k="2"><p class="tv-bq">' + q.ic('ok') + '<b>5-stol</b> deraza yonida</p></div>' +
          '<div class="tv-v r3" data-k="3"><div class="tv-xb"><small>Mijozga</small><b>Shanba 19:00, 5-stol band qilindi</b><span>4 kishi. O\'zgartirish uchun havola yuborildi.</span></div><div class="tv-xb q"><small>Administratorga</small><b>Yangi bron, 4 kishi</b><span>5-stol boshqa mijozlarga yopildi.</span></div></div>',
        bosh: function () { S = T.sahna(host.querySelector('.tv-za'), 'n-bron', { qism: '.v-m', moslash: 'cover', yashir: '.v-cap,.v-lg', y: .5 }); },
        qadam: function (k, e) { if (!k) S.yur(0, 8); else if (k === 1) S.yur(0, 2.4); else if (k === 2) S.yur(4, 8); else S.yur(e === 2 ? 8 : 7.9, 15); }
      }
    };
    function joyla(tez) { if (!di) return; var s = host.querySelector('[data-slot="' + k0 + '"]') || host.querySelector('.tv-jo'); if (id === 'kompaniya' && k0 < 2) s = host.querySelector('[data-slot="2"]'); if (tez) di.style.transition = 'none'; api.yur(di, s); if (tez) { void di.offsetWidth; di.style.transition = ''; } }
    return {
      mahsulot: function (p) { if (S) S.tozala(); S = null; id = p.id; host.innerHTML = '<div class="tv tv-' + id + '">' + M[id].h + '</div>'; ro = host.firstChild; di = host.querySelector('[data-j]'); k0 = 0; if (M[id].bosh) M[id].bosh(); joyla(true); },
      qadam: function (k, e) { k0 = k; ro.classList.remove('b1', 'b2'); joyla(!e && k > 2); M[id].qadam(k, e); if (k) { api.kech(function () { ro.classList.add('b1'); }, 900); api.kech(function () { ro.classList.add('b2'); }, id === 'dokon' && k === 5 ? 3300 : 2100); } },
      olcham: function () { joyla(true); }, tozala: function () { if (S) S.tozala(); S = null; }
    };
  };
})();
