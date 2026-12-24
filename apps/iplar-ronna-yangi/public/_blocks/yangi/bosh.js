/* Ronna block: yangi/bosh (2026-12-24): the sections around the services on the new home: AI ideas by field on one stage, then company with the meaning of the name and products (Tez orada); menu and footer links.
   RonnaYangi.qur() after RonnaBody.mount. Look: bosh.css (yn-). */
(function () {
  'use strict';
  var Y = window.RonnaYangi, LIVE = /\/ronna-web\//.test(location.pathname), RM = matchMedia('(prefers-reduced-motion: reduce)').matches, SELF = document.currentScript.src, map = function (a, f) { return a.map(f).join(''); };
  // field, name, sentence, page, what AI marks on the picture: [left, top, width, height in %, word]
  var SOHA = [['dala', "Qishloq xo'jaligi", "Qaysi dalaga suv kerakligini sun'iy yo'ldosh suratidan aytadi.", 'dala', [58, 61, 14, 17, 'Suv kerak']], ['energiya', 'Elektr energiya', 'Qayerda sarf oshganini topadi.', 'shahar', [71, 42, 12, 15, 'Sarf oshdi']], ['zavod', 'Zavod', "Xavfli joyga kirgan ishchini ko'rib, xabar beradi.", 'zavod', [34.500, 20, 13, 54, 'Xavfli joyda']], ['dokon', "Do'kon", "Xaridor qaysi javon oldida to'xtashini kameradan ko'radi.", '@ai#8', [46.500, 20, 17, 57, 'Mahsulot tanlayapti']], ['ofis', 'Ofis', "Xat va hujjatni o'qib, javobini tayyorlaydi.", '@ai#4', [34, 64, 11, 11, 'Javob tayyor']], ['tibbiyot', 'Tibbiyot', "Suratda shifokor qarashi kerak bo'lgan joyni belgilaydi.", 'salomatlik', [68, 27, 12, 17, "Shifokor ko'rsin"]], ['qurilish', 'Qurilish', 'Ish rejadan orqada qolsa, maydon suratidan bilinadi.', 'qurilish', [15, 43, 63, 24, 'Rejadan orqada']], ['transport', 'Transport', "Bo'sh joy va tirbandlikni kameradan ko'radi.", '@ai#2', [41, 15, 31, 25, "Bo'sh joy"]], ['talim', "Ta'lim", "O'quvchi qaysi mavzuda qiynalayotganini ko'rsatadi.", 'sohalar', [61, 41, 17, 19, 'Shu mavzu qiyin']]];
  var IK = { 'Maslahat kerak': 'M4 4h16v12H9l-5 4zM8 8.500h8M8 12h5', 'IT konsalting': 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5M8 11l2.5 2.5L14.500 9', 'Web va mobil': 'M3 4h18v16H3zM3 9h18M6.500 6.500h.01M9.500 6.500h.01', 'Uy dizayni': 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', 'HRM': 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6.500 7-6.500s7 2.500 7 6.500M16 3.500a4 4 0 0 1 0 7M18.500 15c2.200.900 3.500 3 3.500 6', 'ERP va CRM': 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z', 'Integratsiya': 'M9 15l6-6M10 6l2-2a4 4 0 0 1 6 6l-2 2M14 18l-2 2a4 4 0 0 1-6-6l2-2', 'UI/UX dizayn': 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3', "Sun'iy intellekt": 'M12 3l2 6.500 6.500 2.500-6.500 2.500L12 21l-2-6.500L3.500 12 10 9.500z', 'Data analitika': 'M4 20V10M10 20V4M16 20v-7M21 20H3', 'Kiberxavfsizlik': 'M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5zM8.500 12l2.500 2.500 4.500-5', 'DevOps': 'M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01', "Qo'llab-quvvatlash": 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5' };
  function el(id, c, h) { var s = document.createElement('section'); s.id = id; s.className = 'yn ' + c; s.innerHTML = h; return s; }
  function ichki(x) { return x[0] === '@' ? Y.manzil(x.slice(1).split('#')[0], x.split('#')[1]) : (LIVE ? (Y.tepa || '../') + 'ichki/' : '/ichki/') + '?x=' + x; }
  // the order form (owner, 2026-12-24: very simple): two fields and one button
  Y.forma = function () {
    var s = document.createElement('section'); s.id = 'aloqa'; s.className = 'yf'; s.setAttribute('aria-labelledby', 'aloqa-h');
    s.innerHTML = '<h2 id="aloqa-h">Ertani kutmang, <span class="rb-red">bugundan boshlang.</span></h2><form novalidate><label><span>Ismingiz</span><input name="ism" autocomplete="name" required aria-describedby="yf-1"><em id="yf-1" hidden>Ismingizni yozing.</em></label><label><span>Telefon yoki Telegram</span><input name="aloqa" autocomplete="tel" required aria-describedby="yf-2"><em id="yf-2" hidden>Raqam yoki Telegram nomini yozing.</em></label><button class="rn-btn rn-btn--primary" type="submit">Yuborish ' + Y.ok + '</button><p role="status"></p></form><p class="yf-a"><a href="mailto:salom@ronna.uz">salom@ronna.uz</a><a href="https://t.me/ronna" target="_blank" rel="noopener">Telegram: @ronna</a><span>Toshkent</span></p>';
    var f = s.querySelector('form'); f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null; [f.ism, f.aloqa].forEach(function (i) { var ok = i.value.trim().length > 1; i.setAttribute('aria-invalid', !ok); i.nextElementSibling.hidden = ok; if (!ok && !bad) bad = i; }); if (bad) { bad.focus(); return; }
      location.href = 'mailto:salom@ronna.uz?subject=' + encodeURIComponent('Yangi ariza') + '&body=' + encodeURIComponent('Ism: ' + f.ism.value + '\nAloqa: ' + f.aloqa.value); f.querySelector('[role=status]').textContent = 'Pochta ilovangiz ochildi: xabarni yuboring.';
    }); return s;
  };
  // every arrow in a button moves the same way
  Y.oklar = function (r) { [].forEach.call(r.querySelectorAll('.rn-btn .rn-ar,.rn-btn .rb-ar,.rn-btn>svg:last-child'), function (a) { var t = document.createElement('i'); t.innerHTML = Y.ok; a.replaceWith(t.firstChild); }); };
  Y.qur = function () {
    var xz = document.querySelector('#body #xizmatlar'), ona = xz.parentNode;
    var P = window.RonnaXona.portfolio(xz); if (P && P.el) P.el.remove(); var yn = xz.querySelector('.xo-yana'); if (yn) yn.remove();   // menu and order form come from there, the empty portfolio does not
    var R = function (n) { return new URL('soha/' + n + '.webp', SELF).href; };
    var ai = el('ai', 'yn-ai', '<h2>AI bilan nimalar qilish mumkin</h2><div class="yn-s"><div class="yn-l" role="group" aria-label="Soha">' + map(SOHA, function (s, i) { return '<button type="button" data-i="' + i + '">' + s[1] + '</button>'; }) + '</div><figure><div class="yn-r">' + map(SOHA, function (s) { var k = s[4]; return '<div class="yn-k"><img src="' + R(s[0]) + '" alt="" width="900" height="600" loading="lazy" decoding="async"><span class="yn-m' + (k[0] > 55 ? ' o' : '') + '" style="left:' + k[0] + '%;top:' + k[1] + '%;width:' + k[2] + '%;height:' + k[3] + '%"><i>' + k[4] + '</i></span></div>'; }) + '</div><figcaption><p aria-live="off"></p><a>Batafsil ' + Y.ok + '</a></figcaption></figure></div>');
    var kom = el('haqida', 'yn-haq', '<div class="yn-q yn-kom" id="kompaniya"><img src="' + R('bloklar') + '" alt="" loading="lazy"><h2><b>Ronna</b> chegarasiz o\'sish degani.</h2><p>Biznesingiz kattalashsa, tizimingiz ham u bilan birga o\'sadi. Maslahat, dastur, AI va kundalik yordam: hammasi bitta jamoada.</p></div><div class="yn-q yn-mah" id="mahsulotlar"><img src="' + R('shisha') + '" alt="" loading="lazy"><h3>Mahsulotlar</h3><p>Tez orada</p></div>');
    ona.insertBefore(ai, xz.nextSibling); ona.insertBefore(kom, ai.nextSibling);
    var vn = Y.vn || +new URLSearchParams(location.search).get('v') || 0, VS = vn && Y.variant ? Y.variant(xz, vn) : null;   // ?v=1..12: another look of the services
    if (VS && !Y.sayt) ai.insertAdjacentHTML('beforeend', '<p class="yn-man">Videolar: Intel IoT DevKit (CC BY 4.0, qirqilgan) va Mixkit. AI belgilari namuna.</p>');   // films are inside the service sheets
    if (document.documentElement.hasAttribute('data-xiz')) {   // the owner's own lines (2026-12-24): one at the order form, one in the footer
      var ah = document.getElementById('aloqa'); if (ah) ah.replaceWith(Y.forma());
      if (window.RonnaBody) RonnaBody.slogan = 'Kelajak sari birga.';
    }
    try { sessionStorage.setItem('ronna-uy', location.pathname + location.search); } catch (e) {}   // service pages come back to this home
    // one stage: the chosen field shows its picture and what AI marks on it; changes by itself until the visitor chooses
    var B = [].slice.call(ai.querySelectorAll('.yn-l button')), K = [].slice.call(ai.querySelectorAll('.yn-k')), LI = ai.querySelector('.yn-l'), cp = ai.querySelector('figcaption p'), ca = ai.querySelector('figcaption a'), hz = 0, soat = 0, tanladi = RM;
    function sur(i) { hz = i; B.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); K.forEach(function (d, k) { d.classList.toggle('on', k === i); }); cp.textContent = SOHA[i][2]; ca.href = ichki(SOHA[i][3]); ca.setAttribute('aria-label', SOHA[i][1] + ': batafsil');
      if (LI.scrollWidth > LI.clientWidth) LI.scrollTo({ left: B[i].offsetLeft - (LI.clientWidth - B[i].offsetWidth) / 2, behavior: RM ? 'auto' : 'smooth' }); }
    function tox() { clearInterval(soat); soat = 0; } function yur() { if (!soat && !tanladi) soat = setInterval(function () { sur((hz + 1) % SOHA.length); }, 2200); }
    B.forEach(function (b, i) { b.addEventListener('click', function () { tanladi = true; tox(); sur(i); }); });
    ai.addEventListener('focusin', tox); ai.querySelector('figure').addEventListener('pointerenter', tox); ai.querySelector('figure').addEventListener('pointerleave', yur);
    sur(0); new IntersectionObserver(function (e) { e[0].isIntersecting ? yur() : tox(); }, { threshold: .35 }).observe(ai);
    var H = [['#xizmatlar', 'Xizmatlar'], ['#ai', 'AI imkoniyatlari'], ['#kompaniya', 'Kompaniya'], ['#mahsulotlar', 'Mahsulotlar'], ['#aloqa', 'Aloqa']].map(function (a) { return '<a href="' + a[0] + '">' + a[1] + '</a>'; }).join('');
    [].forEach.call(document.querySelectorAll('#nav .rn-nav__links,#hdr .rn-nav__links,#hdr nav:not(.rn-nav),#xo-mn'), function (n) { n.innerHTML = H; });
    var n = 0; (function pas() { [].forEach.call(document.querySelectorAll('.rb-foot p, footer p'), function (q) { if (/^Ronna: dasturiy/.test(q.textContent)) q.textContent = q.textContent.replace(/^Ronna:.*?kompaniya\./, "Ronna: to'liq siklli IT kompaniya."); }); var f = document.querySelector('.rb-foot__nav'); if (f) f.innerHTML = H + map(Y.X, function (x) { return '<a href="' + Y.manzil(x.id) + '">' + x.nom + '</a>'; }); var tg = document.querySelectorAll('#aloqa .rn-tag'); [].forEach.call(tg, function (b) { var p = b.querySelector('svg path'), k = IK[b.textContent.trim()]; if (p && k && p.getAttribute('d') !== k) p.setAttribute('d', k); });
      Y.oklar(document); if (++n < 12) setTimeout(pas, 250); })();
    // back from a service page (#x-<id>): straight to its sheet
    var m = /^#x-(\w+)$/.exec(location.hash), i = m ? Y.X.indexOf(Y.top(m[1])) : -1, u = 0;
    if (i >= 0 && VS) setTimeout(function () { VS.go(m[1]); }, 400);
    if (VS && location.hash === '#xizmatlar') setTimeout(function () { VS.scrollIntoView({ behavior: 'instant' }); }, 60);
    if (i >= 0 && !VS) (function top() { var b = document.querySelector('#xizmatlar [data-go="' + i + '"]'); if (!b) return ++u < 40 && setTimeout(top, 100); var o = window.scrollTo; window.scrollTo = function (x, y) { o.call(window, { top: x && x.top != null ? x.top : y, behavior: 'instant' }); }; try { b.click(); } finally { window.scrollTo = o; } })();
  };
})();
