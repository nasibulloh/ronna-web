(function () {
  'use strict';
  var E = window.RonnaEkran, X = window.RonnaNamuna, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (i) { return document.getElementById(i); }, esc = function (x) { return x.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  // id, width of 12, tone, sample shown on the plate, problem, solution
  var K = [
    ['mobil', 7, 'kul', 0, "Mijoz qo'ng'iroq qilib kutadi yoki navbatda turadi.", "Hamma ishini telefonning o'zida bajaradi."],
    ['veb', 5, 'qum', 0, 'Mijoz sizni internetdan topolmaydi.', 'Sayt mahsulotni ko\'rsatadi va buyurtma oladi.'],
    ['ai', 12, 'tun', 2, "Xodimlar hujjatni qo'lda o'qib, qo'lda kiritadi.", "AI hujjatni o'qiydi, xatosini topadi va tayyor holda beradi. Qaror sizda qoladi."],
    ['tizim', 5, 'oq', 0, "Ma'lumot Excel, daftar va chatlarda sochilgan.", "Savdo, ombor va hisob bitta tizimda turadi."],
    ['avto', 7, 'qum', 1, "Hujjat bo'limdan bo'limga o'tguncha to'xtab qoladi.", "Tizim uni keyingi odamga o'zi yuboradi."],
    ['malumot', 7, 'kul', 0, "Raqam ko'p, lekin xulosa chiqarish qiyin.", "Tushum, foyda va reja bitta ekranda ko'rinadi."],
    ['backend', 5, 'oq', 0, "Bir ma'lumot har dasturga alohida kiritiladi.", "Dasturlar ma'lumotni o'zi almashadi."],
    ['xavfsizlik', 12, 'qum', 1, 'Firibgarlik pul ketgandan keyin bilinadi.', "Shubhali to'lov to'xtatiladi va mijozdan so'raladi."],
    ['infra', 5, 'kul', 1, "Mijoz ko'paysa, tizim sekinlashadi yoki to'xtaydi.", "Server quvvati yuklamaga qarab o'zi oshadi."],
    ['dizayn', 7, 'tun', 1, 'Foydalanuvchi nima bosishni bilmay, chiqib ketadi.', "Murakkab ekranni sinab, sodda qilamiz."],
    ['audit', 7, 'oq', 3, "Tizim qachon va nega to'xtashi noma'lum.", 'Sababini topib, tuzatish rejasini beramiz.'],
    ['startap', 5, 'qum', 1, "G'oya bor, nimadan boshlash noma'lum.", 'Eskizdan ishlaydigan ilovagacha olib boramiz.']
  ], AR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  var by = function (id) { return X.find(function (x) { return x[0] === id; }); };
  $('to').innerHTML = K.map(function (k, i) { return '<article class="k s' + k[1] + ' ' + k[2] + '"><div><h2>' + esc(by(k[0])[1]) + '</h2><p class="m">' + esc(k[4]) + '</p><p class="y">' + esc(k[5]) + '</p><button type="button" class="b" data-i="' + i + '" aria-label="' + esc(by(k[0])[1]) + ': 5 ta namuna">5 ta namuna' + AR + '</button></div><div class="sh"></div></article>'; }).join('');
  // a screen is built only when it comes near, and plays only while it is seen
  var live = [], op = false, sync = function () { live.forEach(function (m) { m.see && !op ? m.play() : m.pause(); }); };
  var io = new IntersectionObserver(function (a) { a.forEach(function (e) { var h = e.target; if (e.isIntersecting && !h.M) { var k = K[h.n]; h.M = E.mount(h, { scene: E.id(by(k[0])[2][k[3]][0]) }); live.push(h.M); vis.observe(h); } }); }, { rootMargin: '500px 0px' }),
    vis = new IntersectionObserver(function (a) { a.forEach(function (e) { e.target.M.see = e.isIntersecting; }); sync(); }, { threshold: .3 });
  [].forEach.call(document.querySelectorAll('.sh'), function (h, i) { h.n = i; io.observe(h); });
  var d = $('oy'), big = null;
  function open(i) {
    var k = K[i], x = by(k[0]); d.className = k[2]; op = true; sync(); document.body.classList.add('op');
    $('ob').innerHTML = '<button type="button" class="x" aria-label="Yopish"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="l"><h2 id="oh">' + esc(x[1]) + '</h2>' + x[2].map(function (n) { return '<button type="button"><b>' + esc(n[1]) + '</b><span>' + esc(n[2]) + '</span></button>'; }).join('') + '</div><div class="r"></div>';
    var B = $('ob').querySelectorAll('.l button'), r = $('ob').querySelector('.r'), show = function (n) { [].forEach.call(B, function (b, j) { b.setAttribute('aria-pressed', j === n); }); if (big) big.destroy(); big = E.mount(r, { scene: E.id(x[2][n][0]) }); if (!RM) big.play(); };
    [].forEach.call(B, function (b, j) { b.onclick = function () { show(j); }; }); $('ob').querySelector('.x').onclick = function () { d.close(); }; d.showModal(); show(k[3]);
  }
  $('to').onclick = function (e) { var b = e.target.closest('.b'); if (b) open(+b.dataset.i); };
  d.onclick = function (e) { if (e.target === d) d.close(); }; d.onclose = function () { if (big) { big.destroy(); big = null; } op = false; document.body.classList.remove('op'); sync(); };
})();
