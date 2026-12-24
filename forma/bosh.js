/* Ronna block: yangi/bosh (2026-12-24): the sections around the services on the new home: AI ideas by field on one stage, then company with the meaning of the name and products (Tez orada); menu and footer links.
   RonnaYangi.qur() after RonnaBody.mount. Look: bosh.css (yn-). */
(function () {
  'use strict';
  var Y = window.RonnaYangi, LIVE = /\/ronna-web\//.test(location.pathname), RM = matchMedia('(prefers-reduced-motion: reduce)').matches, SELF = document.currentScript.src, map = function (a, f) { return a.map(f).join(''); };
  // field, name, sentence, page, what AI marks on the picture: [left, top, width, height in %, word]
  var SOHA = [['dala', "Qishloq xo'jaligi", "Qaysi dalaga suv kerakligini sun'iy yo'ldosh suratidan aytadi.", 'dala', [58, 61, 14, 17, 'Suv kerak']], ['energiya', 'Elektr energiya', 'Qayerda sarf oshganini topadi.', 'shahar', [71, 42, 12, 15, 'Sarf oshdi']], ['zavod', 'Zavod', "Xavfli joyga kirgan ishchini ko'rib, xabar beradi.", 'zavod', [34.500, 20, 13, 54, 'Xavfli joyda']], ['dokon', "Do'kon", "Xaridor qaysi javon oldida to'xtashini kameradan ko'radi.", '@ai#8', [46.500, 20, 17, 57, 'Mahsulot tanlayapti']], ['ofis', 'Ofis', "Xat va hujjatni o'qib, javobini tayyorlaydi.", '@ai#4', [34, 64, 11, 11, 'Javob tayyor']], ['tibbiyot', 'Tibbiyot', "Suratda shifokor qarashi kerak bo'lgan joyni belgilaydi.", 'salomatlik', [68, 27, 12, 17, "Shifokor ko'rsin"]], ['qurilish', 'Qurilish', 'Ish rejadan orqada qolsa, maydon suratidan bilinadi.', 'qurilish', [15, 43, 63, 24, 'Rejadan orqada']], ['transport', 'Transport', "Bo'sh joy va tirbandlikni kameradan ko'radi.", '@ai#2', [41, 15, 31, 25, "Bo'sh joy"]], ['talim', "Ta'lim", "O'quvchi qaysi mavzuda qiynalayotganini ko'rsatadi.", 'sohalar', [61, 41, 17, 19, 'Shu mavzu qiyin']]];
  // icons of the order form: Lucide 0.468 (ISC License, Copyright (c) Lucide Contributors)
  var IK = {
    "Sun'iy intellekt": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    "Web va mobil": '<path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"/><path d="M10 19v-3.96 3.15"/><path d="M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/>',
    "ERP va CRM": '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    "HRM": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    "UI/UX dizayn": '<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>',
    "Uy dizayni": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    "Integratsiya": '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
    "Data analitika": '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    "Kiberxavfsizlik": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    "DevOps": '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
    "Qo'llab-quvvatlash": '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/>',
    "IT konsalting": '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    "Maslahat kerak": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'
  };
  function el(id, c, h) { var s = document.createElement('section'); s.id = id; s.className = 'yn ' + c; s.innerHTML = h; return s; }
  function ichki(x) { return x[0] === '@' ? Y.manzil(x.slice(1).split('#')[0], x.split('#')[1]) : (LIVE ? (Y.tepa || '../') + 'ichki/' : '/ichki/') + '?x=' + x; }
  // the order form (owner, 2026-12-24, second word: near the earlier one, but better): the white sheet and the star dust are back, the big tiles became small choices, everything stands in one screen
  Y.forma = function () {
    var s = document.createElement('section'), T = Y.X.map(function (x) { return x.nom; }).concat(['Maslahat kerak']); T.unshift(T.splice(T.indexOf("Sun'iy intellekt"), 1)[0]); s.id = 'aloqa'; s.className = 'yf'; s.setAttribute('aria-labelledby', 'aloqa-h');
    s.innerHTML = '<canvas aria-hidden="true"></canvas><div class="yf-l"><h2 id="aloqa-h">Ertani kutmang, <span class="rb-red">bugundan boshlang.</span></h2><p>Ma\'lumot qoldiring. Mutaxassisimiz bog\'lanib, vazifani aniqlashtiradi va yechim taklif qiladi.</p><dl><div><dt>Email</dt><dd>salom@ronna.uz</dd></div><div><dt>Telegram</dt><dd>@ronna</dd></div><div><dt>Ofis</dt><dd>Toshkent</dd></div></dl></div>' +
      '<form novalidate><div class="yf-t"><h3>Loyiha arizasi</h3><svg viewBox="-6 -6 108 132" aria-hidden="true"><path class="q" d="M6 0V120"/><path d="M24 10H58A24 24 0 0 1 58 58H24"/><path d="M58 60L92 118"/></svg></div>' +
      '<fieldset class="yf-x"><legend>Sizga nima kerak?</legend>' + map(T, function (t) { return '<label><input type="radio" name="nima" value="' + t + '"' + (t === 'Maslahat kerak' ? ' checked' : '') + '><span><u><svg viewBox="0 0 24 24" aria-hidden="true">' + (IK[t] || '') + '</svg></u>' + t + '</span></label>'; }) + '</fieldset>' +
      '<div class="yf-2"><label>Ismingiz<input name="ism" autocomplete="name" required aria-describedby="yf-1"><em id="yf-1" hidden>Ismingizni yozing.</em></label>' + window.RonnaTur.aloqa.maydon('yf-2') + '</div>' +
      '<label class="yf-v">Vazifangiz <i>(ixtiyoriy)</i><textarea name="vazifa" rows="2" placeholder="Masalan: savdo va ombor hisobini birlashtirish"></textarea></label><button class="rn-btn rn-btn--primary" type="submit">Arizani yuborish ' + Y.ok + '</button><p role="status"></p></form>';
    var f = s.querySelector('form'), tek = window.RonnaTur.aloqa.bog(f), R = f.querySelectorAll('.yf-t path'), tez = 0; function yoq() { [f.ism, f.aloqa, f.vazifa].forEach(function (i, k) { R[k].classList.toggle('on', !!i.value.trim()); }); }
    f.addEventListener('input', function () { yoq(); tez = Math.min(1, tez + .12); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null; [f.ism].forEach(function (i) { var ok = i.value.trim().length > 1; i.setAttribute('aria-invalid', !ok); i.nextElementSibling.hidden = ok; if (!ok && !bad) bad = i; }); bad = tek() && !bad ? f.aloqa : bad; if (bad) { bad.focus(); return; }
      [].forEach.call(R, function (p) { p.classList.add('on'); }); tez = 2; f.querySelector('[role=status]').textContent = 'Bu namuna: ariza hali ulanmagan, hech qayerga yuborilmadi.';   // the contacts are samples until the owner gives real ones
    });
    // star dust turning slowly behind the sheet, a little faster while somebody types
    var c = s.firstChild, g = c.getContext('2d'), w = 1, h = 1, d = 1, bor = false, a = 0, old = 0, P = Array.from({ length: innerWidth < 700 ? 200 : 520 }, function () { return [Math.random() * 6.283, .3 + .8 * Math.sqrt(Math.random()), Math.random(), Math.random()]; });
    function kadr(t) { if (!bor) return; if (!RM) requestAnimationFrame(kadr); var dt = Math.min(.05, (t - old) / 1000 || 0); old = t; a += dt * (.035 + tez * .4); tez *= Math.exp(-dt * 1.4); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); var b = f.getBoundingClientRect(), k = s.getBoundingClientRect(), x = b.left - k.left + b.width / 2, y = b.top - k.top + b.height / 2, r = Math.max(w, h) * .74;
      for (var i = 0; i < P.length; i++) { var p = P[i], n = p[0] + a * (1.7 - p[1]) * 2, q = .7 + p[2] * 1.6; g.globalAlpha = (.2 + .6 * p[3]) * (.7 + .3 * Math.sin(t / 900 + p[0] * 9)); g.fillStyle = p[3] > .7 ? '#FFF1E8' : p[3] > .35 ? '#FF7A55' : '#E10014'; g.fillRect(x + Math.cos(n) * p[1] * r, y + Math.sin(n) * p[1] * r * .62, q, q); } }
    function olch() { d = Math.min(devicePixelRatio || 1, 1.5); w = s.clientWidth; h = s.clientHeight; c.width = w * d; c.height = h * d; if (RM && bor) kadr(0); }
    new ResizeObserver(olch).observe(s); new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; if (v && !bor) { bor = true; old = 0; requestAnimationFrame(kadr); } else if (!v) bor = false; }).observe(s); return s;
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
    var n = 0; (function pas() { [].forEach.call(document.querySelectorAll('.rb-foot p, footer p'), function (q) { if (/^Ronna: dasturiy/.test(q.textContent)) q.textContent = q.textContent.replace(/^Ronna:.*?kompaniya\./, "Ronna: to'liq siklli IT kompaniya."); }); var f = document.querySelector('.rb-foot__nav'); if (f) f.innerHTML = H + map(Y.X, function (x) { return '<a href="' + Y.manzil(x.id) + '">' + x.nom + '</a>'; });
      Y.oklar(document); if (++n < 12) setTimeout(pas, 250); })();
    // back from a service page (#x-<id>): straight to its sheet
    var m = /^#x-(\w+)$/.exec(location.hash), i = m ? Y.X.indexOf(Y.top(m[1])) : -1, u = 0;
    if (i >= 0 && VS) setTimeout(function () { VS.go(m[1]); }, 400);
    if (VS && location.hash === '#xizmatlar') setTimeout(function () { VS.scrollIntoView({ behavior: 'instant' }); }, 60);
    if (i >= 0 && !VS) (function top() { var b = document.querySelector('#xizmatlar [data-go="' + i + '"]'); if (!b) return ++u < 40 && setTimeout(top, 100); var o = window.scrollTo; window.scrollTo = function (x, y) { o.call(window, { top: x && x.top != null ? x.top : y, behavior: 'instant' }); }; try { b.click(); } finally { window.scrollTo = o; } })();
  };
})();
