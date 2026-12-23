/* Ronna block: xizmat (owner, 2026-12-23): six different ways to show the same five service directions, for choosing one.
   RonnaXizmat.mount('xarita'|'jarayon'|'yulduz'|'buyum'|'solishtir'|'royxat', el). Words and sub-services: RonnaSayt.DIRS; details: RonnaGroups.enter. */
(function () {
  'use strict';
  var BASE = new URL('.', document.currentScript.src).href, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D = function () { return window.RonnaSayt.DIRS; }, G = function () { return window.RonnaGroups; };
  var sub = function (d) { return '<div class="xz-sub">' + d.sub.map(function (s) { return '<button type="button" data-enter="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>'; };
  function each(q, r, f) { [].forEach.call(r.querySelectorAll(q), f); }
  // one set of tabs: click, arrows, and calls pick(i)
  function tabs(root, pick) {
    var T = [].slice.call(root.querySelectorAll('[role=tab]')), cur = -1;
    function go(i, f) { if (i === cur) return; cur = i; T.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; }); if (f) T[i].focus({ preventScroll: true }); var p = T[i].parentNode; if (p.scrollWidth > p.clientWidth + 4) p.scrollTo({ left: T[i].offsetLeft - 20, behavior: 'smooth' }); pick(i); }
    T.forEach(function (t, i) { t.addEventListener('click', function () { go(i); }); t.addEventListener('keydown', function (e) { var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go((cur + d + T.length) % T.length, true); } }); });
    go(0); return go;
  }
  function seen(el, f) { new IntersectionObserver(function (e) { var v = e[e.length - 1].isIntersecting; el.classList.toggle('xz-live', v); if (f) f(v); }, { rootMargin: '5% 0px' }).observe(el); }
  function live(host, d, o) { return RonnaEkran.mount(host, Object.assign({ scene: D().indexOf(d) }, o || {})); }

  /* ---------- 1. the map of a system: four isometric floors and the audit frame around them ---------- */
  function xarita(el) {
    var U = 27, CX = 268, CY = 96, GAP = 150, P = function (x, y, z) { return [(CX + (x - y) * .866 * U).toFixed(1), (CY + (x + y) * .5 * U - z * U).toFixed(1)]; };
    var pg = function (a, c) { return '<polygon class="' + c + '" points="' + a.map(function (p) { return p.join(); }).join(' ') + '"/>'; };
    var box = function (x, y, z, w, d, h, c) { c = c || ''; return pg([P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)], 'fl ' + c) + pg([P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)], 'fr ' + c) + pg([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], 'ft ' + c); };
    var flat = function (x, y, z, w, d, c) { return pg([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], c); };
    var ln = function (a, b, c) { return '<line class="' + c + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; };
    var slab = box(0, 0, -.35, 10, 10, .35, 'sl');
    var L = [
      function () { // products: a site and a phone lying on the floor
        var s = box(.9, .9, 0, 5.4, 7.6, .3) + flat(1.2, 1.2, .3, .7, 7, 'u2') + flat(2.2, 1.2, .3, 1.8, 3.9, 'ur') + flat(2.2, 5.5, .3, 1.8, 2.7, 'u1'); for (var i = 0; i < 3; i++) s += flat(4.4, 1.2 + i * 2.4, .3, 1.5, 2.1, 'u1');
        s += box(7.1, 2.6, 0, 2.1, 4.6, .4) + flat(7.35, 2.9, .4, 1.6, 1.7, 'ur'); for (i = 0; i < 3; i++) s += flat(7.35, 4.85 + i * .7, .4, 1.6, .45, 'u1'); return s; },
      function () { // business systems: modules of one system standing next to each other
        var H = [[.9, 1.7, .7], [1.4, .8, 2.1], [.6, 1.2, 1]], s = ''; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { s += box(.9 + i * 2.9, .9 + j * 2.9, 0, 2.3, 2.3, H[i][j], i === 1 && j === 2 ? 'rd' : ''); s += flat(1.25 + i * 2.9, 1.25 + j * 2.9, H[i][j], 1.6, .35, i === 1 && j === 2 ? 'uw' : 'u1'); s += flat(1.25 + i * 2.9, 1.95 + j * 2.9, H[i][j], .9, .35, 'u2'); } return s; },
      function () { // ai and data: a processor with data flowing in from every side
        var s = '', N = [[1.1, 1.4], [1.1, 5], [1.4, 8.4], [4.9, 1.1], [8.5, 1.5], [8.6, 5], [4.9, 8.7], [8.4, 8.4]], c = P(5, 5, .05); N.forEach(function (n, i) { s += ln(P(n[0], n[1], .05), c, 'wr') + ln(P(n[0], n[1], .05), c, 'wp w' + i % 3); });
        var order = N.slice().sort(function (a, b) { return a[0] + a[1] - b[0] - b[1]; }), done = false; order.forEach(function (n) { if (!done && n[0] + n[1] > 10.5) { done = true; s += chip(); } s += box(n[0] - .45, n[1] - .45, 0, .9, .9, .55); }); return s; function chip() { return box(3.3, 3.3, 0, 3.4, 3.4, .5) + box(4, 4, .5, 2, 2, .7, 'rd') + flat(4.5, 4.5, 1.2, 1, 1, 'uw'); } },
      function () { // infrastructure: server cabinets
        var s = ''; for (var i = 0; i < 2; i++) for (var j = 0; j < 4; j++) { var x = 1.2 + i * 4.3, y = .8 + j * 2.25, h = 2.5; s += box(x, y, 0, 3.2, 1.6, h, i === 1 && j === 3 ? 'rd' : ''); for (var k = 0; k < 5; k++) { s += ln(P(x + 3.2, y + .25, .4 + k * .42), P(x + 3.2, y + 1.05, .4 + k * .42), 'rk'); s += ln(P(x + 3.2, y + 1.2, .4 + k * .42), P(x + 3.2, y + 1.38, .4 + k * .42), 'ld l' + (i + j + k) % 3); } } return s; }
    ];
    var svg = ''; for (var i = 3; i >= 0; i--) { // the lowest floor first
      var up = ''; if (i < 3) [[1, 9.4], [9.4, 9.4], [9.4, 1]].forEach(function (q, n) { var a = P(q[0], q[1], -.35); up += '<line class="up u' + n + '" x1="' + a[0] + '" x2="' + a[0] + '" y1="' + a[1] + '" y2="' + (+a[1] + GAP - .35 * U) + '"/>'; });
      var r = P(10, 0, -.17); svg += '<g transform="translate(0 ' + i * GAP + ')"><g class="fl-g" data-i="' + i + '">' + slab + L[i]() + '<g class="lb"><path d="M' + (+r[0] + 6) + ' ' + r[1] + 'H' + (+r[0] + 46) + '"/><circle cx="' + (+r[0] + 6) + '" cy="' + r[1] + '" r="3"/><text x="' + (+r[0] + 58) + '" y="' + (+r[1] + 6) + '">' + D()[i].short + '</text></g></g><g class="ups">' + up + '</g></g>'; }
    var f = [P(-.9, -.9, 0), P(10.9, -.9, 0), P(10.9, 10.9, 0), P(-.9, 10.9, 0)], y0 = 3 * GAP, r5 = f[2];
    svg += '<g class="scan" data-i="4"><polygon points="' + f.map(function (p) { return p.join(); }).join(' ') + '"/>' + f.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5"/>'; }).join('') + '<g class="lb"><path d="M' + (+r5[0] + 8) + ' ' + r5[1] + 'H' + (+r5[0] + 290) + '"/><text x="' + (+r5[0] + 302) + '" y="' + (+r5[1] + 6) + '">' + D()[4].short + '</text></g></g>';
    el.innerHTML = '<div class="xz-w xz-map"><div class="xz-l"><h2>Kompaniyangizning butun raqamli tizimi</h2><div class="xz-acc" role="tablist" aria-label="Xizmatlar">' + D().map(function (d, i) { return '<div class="xz-ac"><button type="button" role="tab">' + d.title + '</button><div class="xz-ab"><div><p>' + d.lead + '</p>' + sub(d) + '</div></div></div>'; }).join('') + '</div></div><div class="xz-iso"><svg viewBox="0 0 780 ' + (CY + 10 * U + 3 * GAP + 50) + '" role="img" aria-label="Tizim qatlamlari">' + svg + '</svg></div></div>';
    el.querySelector('.scan').style.setProperty('--y', y0 + 'px');
    var go = tabs(el, function (i) { each('.xz-ac', el, function (e, k) { e.classList.toggle('on', k === i); e.querySelector('.xz-ab').toggleAttribute('inert', k !== i); }); each('[data-i]', el, function (e) { var k = +e.getAttribute('data-i'); e.classList.toggle('on', k === i); e.classList.toggle('hi', k < i && i < 4); }); el.querySelector('svg').classList.toggle('all', i === 4); });
    each('svg [data-i]', el, function (e) { e.addEventListener('click', function () { go(+e.getAttribute('data-i')); }); }); seen(el);
  }

  /* ---------- 2. the way work flows: what comes in, what we build, what the company gets ---------- */
  var IC = { tel: 'M7 2h10v20H7zM11 18.5h2', xl: 'M3 4h18v16H3zM3 9.5h18M3 14.5h18M9 4v16', chat: 'M3 4h18v12H10l-5 4v-4H3z', doc: 'M6 2h8l5 5v15H6zM14 2v5h5M9 12h7M9 16h7', chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3', card: 'M2 5h20v14H2zM2 10h20M6 15h4', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6', idea: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.5 1.1.5 1.1h6s0-.7.5-1.1A6 6 0 0 0 12 3z', tag: 'M3 3h9l9 9-9 9-9-9zM7.5 7.5h.01', app: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', web: 'M3 4h18v16H3zM3 9h18M6 6.5h.01', api: 'M8 6l-6 6 6 6M16 6l6 6-6 6', up: 'M12 20V5M5 12l7-7 7 7', shield: 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z', bolt: 'M13 2L4 14h7l-1 8 9-12h-7z', srv: 'M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 3', bug: 'M12 3l10 18H2zM12 10v5M12 18h.01' };
  var OQ = [
    { a: [['idea', "G'oya yoki muammo"], ['doc', 'Talablar'], ['tag', 'Brend']], h: 'Mahsulotni quramiz', m: ['Dizayn', 'Ishlab chiqish', 'Sinov', 'Ishga tushirish'], z: [['tel', 'iOS va Android ilova'], ['web', 'Veb-platforma'], ['api', 'Hamkorlar uchun API']] },
    { a: [['tel', 'Telefondagi buyurtma'], ['xl', 'Excel hisoblari'], ['app', '1C va kassa'], ['chat', 'Telegram']], h: 'Yagona tizim', m: ['Savdo', 'Ombor', 'Moliya', 'Xodimlar'], z: [['chart', 'Jonli hisobot'], ['card', "Avtomatik to'lov va hujjat"], ['user', 'Rahbar oynasi']] },
    { a: [['chat', 'Mijoz savoli'], ['doc', 'PDF shartnoma'], ['chart', 'Savdo tarixi']], h: 'AI yordamchi', m: ["Ma'lumotni topadi", 'Tekshiradi', 'Javob tayyorlaydi', 'Xodim nazorat qiladi'], z: [['chat', 'Mijozga javob'], ['doc', 'Hujjat xulosasi'], ['up', 'Savdo bashorati']] },
    { a: [['up', 'Yangi versiya'], ['user', "Foydalanuvchi so'rovlari"], ['bug', 'Hujum urinishlari']], h: 'Himoyalangan muhit', m: ['Himoya', 'Serverlar', 'Zaxira nusxa', 'Kuzatuv'], z: [['clock', 'Uzluksiz ish'], ['bolt', 'Xavfsiz yangilanish'], ['shield', "Himoyalangan ma'lumot"]] },
    { a: [['clock', 'Sekin tizim'], ['bug', 'Takroriy xatolar'], ['api', 'Eski kod']], h: 'Tekshiruv va tuzatish', m: ['Audit', 'Reja', 'Tuzatish', 'Test'], z: [['doc', 'Audit hisoboti'], ['bolt', 'Tezroq tizim'], ['eye', 'Doimiy texnik xizmat']] }];
  function ico(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; }
  function jarayon(el) {
    el.innerHTML = '<div class="xz-w"><div class="xz-hd"><h2>Ishingiz qanday o\'zgaradi</h2><p>Yo\'nalishni tanlang: nima kiradi, biz nima quramiz va sizga nima qoladi.</p></div><div class="xz-tb" role="tablist" aria-label="Xizmatlar">' + D().map(function (d) { return '<button type="button" role="tab">' + d.short + '</button>'; }).join('') + '</div><div class="xz-flow" role="tabpanel"></div></div>';
    var fl = el.querySelector('.xz-flow'), m = null, vis = false;
    function wire() { var sv = fl.querySelector('.xz-wr'); if (!sv) return; var b = fl.getBoundingClientRect(), c = fl.querySelector('.xz-core').getBoundingClientRect(), s = '', n = 0; sv.setAttribute('viewBox', '0 0 ' + b.width + ' ' + b.height); if (innerWidth < 821) { sv.innerHTML = ''; return; }
      each('.xz-in b, .xz-out b', fl, function (e) { var r = e.getBoundingClientRect(), inn = !!e.closest('.xz-in'), y = r.top - b.top + r.height / 2, all = e.parentNode.children, k = [].indexOf.call(all, e), cy = c.top - b.top + c.height * (k + 1) / (all.length + 1), x0 = inn ? r.right - b.left : c.right - b.left, x1 = inn ? c.left - b.left : r.left - b.left, m = (x0 + x1) / 2, p = 'M' + x0 + ' ' + (inn ? y : cy) + 'C' + m + ' ' + (inn ? y : cy) + ' ' + m + ' ' + (inn ? cy : y) + ' ' + x1 + ' ' + (inn ? cy : y); s += '<path class="w" d="' + p + '"/><path class="p" pathLength="100" style="animation-delay:-' + (n++ * .83 % 3.4).toFixed(2) + 's" d="' + p + '"/>'; }); sv.innerHTML = s; }
    tabs(el, function (i) { var o = OQ[i], d = D()[i], li = function (a) { return a.map(function (x) { return '<b>' + ico(x[0]) + '<span>' + x[1] + '</span></b>'; }).join(''); };
      fl.innerHTML = '<svg class="xz-wr" aria-hidden="true"></svg><div class="xz-col xz-in"><h3>Hozir</h3><div>' + li(o.a) + '</div></div><div class="xz-core" data-theme="dark"><h3>' + o.h + '</h3><div class="xz-lw"><div></div></div><ol>' + o.m.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div><div class="xz-col xz-out"><h3>Natija</h3><div>' + li(o.z) + '</div></div><div class="xz-ft"><div><h4>' + d.title + '</h4><p>' + d.lead + '</p></div>' + sub(d) + '</div>'; if (m) m.destroy(); m = live(fl.querySelector('.xz-lw>div'), d, { part: 'oyna' }); if (vis) m.play(); wire(); });
    new ResizeObserver(wire).observe(fl); if (document.fonts) document.fonts.ready.then(wire); seen(el, function (v) { vis = v; v ? m.play() : m.pause(); });
  }

  /* ---------- the floors of a system, each floor a real working screen lying in space ---------- */
  function qavat(el) {
    el.innerHTML = '<div class="xz-w xz-map"><div class="xz-l"><h2>Kompaniyangizning butun raqamli tizimi</h2><div class="xz-acc" role="tablist" aria-label="Xizmatlar">' + D().map(function (d) { return '<div class="xz-ac"><button type="button" role="tab">' + d.title + '</button><div class="xz-ab"><div><p>' + d.lead + '</p>' + sub(d) + '</div></div></div>'; }).join('') + '</div></div><div class="xz-fl"><div class="xz-3d">' + D().map(function (d, i) { return '<div class="xz-pl" data-i="' + i + '" style="--i:' + i + '"><div></div></div>'; }).join('') + '</div></div></div>';
    var P = [].slice.call(el.querySelectorAll('.xz-pl')), box = el.querySelector('.xz-fl'), M = P.map(function (p, i) { return live(p.firstChild, D()[i], { part: 'oyna' }); }), cur = 0, vis = false;
    var go = tabs(el, function (i) { cur = i; box.style.setProperty('--c', i); each('.xz-ac', el, function (e, k) { e.classList.toggle('on', k === i); e.querySelector('.xz-ab').toggleAttribute('inert', k !== i); }); P.forEach(function (p, k) { p.className = 'xz-pl' + (k === i ? ' on' : k < i ? ' hi' : ''); }); M.forEach(function (m, k) { vis && k === i ? m.play() : m.pause(); }); });
    P.forEach(function (p, i) { p.addEventListener('click', function () { go(i); }); });
    new ResizeObserver(function () { box.style.setProperty('--s', (box.clientWidth / 900).toFixed(4)); }).observe(box);
    seen(el, function (v) { vis = v; v ? M[cur].play() : M[cur].pause(); });
  }

  /* ---------- one large working screen; the directions follow each other by themselves until the visitor picks one ---------- */
  function jonli(el) {
    el.innerHTML = '<div class="xz-w"><div class="xz-hd"><h2>Biznesingiz uchun ishlaydigan tizimlar</h2><p>Har yo\'nalish bo\'yicha tayyor tizim qanday ishlashini ko\'ring.</p></div><div class="xz-tb xz-pr" role="tablist" aria-label="Xizmatlar">' + D().map(function (d) { return '<button type="button" role="tab">' + d.short + '<i></i></button>'; }).join('') + '</div><div class="xz-big"><div class="xz-tx"></div><div class="xz-room"><div></div></div></div></div>';
    var room = el.querySelector('.xz-room>div'), tx = el.querySelector('.xz-tx'), B = el.querySelectorAll('.xz-tb i'), m = null, vis = false, own = false, cur = 0;
    var go = tabs(el, function (i) { cur = i; var d = D()[i]; each('.xz-tb i', el, function (b) { b.style.transform = 'scaleX(0)'; }); tx.innerHTML = '<h3>' + d.title + '</h3><p>' + d.lead + '</p>' + sub(d); el.querySelector('.xz-room').setAttribute('data-i', i); if (m) m.destroy(); room.classList.remove('go'); void room.offsetWidth; room.classList.add('go');
      m = live(room, d, { onTime: function (k) { B[i].style.transform = 'scaleX(' + k.toFixed(3) + ')'; }, onEnd: function () { if (own || el.contains(document.activeElement)) return true; go((i + 1) % 5); return false; } }); if (vis) m.play(); });
    el.querySelector('.xz-tb').addEventListener('pointerdown', function () { own = true; });
    seen(el, function (v) { vis = v; v ? m.play() : m.pause(); });
  }

  /* ---------- every direction at once, each card with its own working screen ---------- */
  function panjara(el) {
    el.innerHTML = '<div class="xz-w"><div class="xz-hd"><h2>Beshta yo\'nalish, bitta jamoa</h2><p>Dasturni yaratamiz, ishga tushiramiz va keyin ham qarab turamiz.</p></div><div class="xz-bento xz-b2">' + D().map(function (d, i) { return '<article class="xz-c c' + (i + 1) + '" data-theme="' + (i === 1 || i === 3 ? 'dark' : 'light') + '"><div class="xz-ct"><h3>' + d.title + '</h3><p>' + d.lead + '</p>' + sub(d) + '</div><div class="xz-ob"><div></div></div></article>'; }).join('') + '</div></div>';
    each('.xz-ob>div', el, function (h, i) { RonnaEkran.auto(h, { scene: i }); });
  }

  /* ---------- 3. star dust: the koinot block with the five directions in the brand's colours ---------- */
  function yulduz(el) { var K = ['mobil', 'avto', 'ai', 'backend', 'tizim']; RonnaBlocks.koinot.mount(el, { brend: true, list: D().map(function (d, i) { return { k: K[i], t: d.title, p: d.lead, s: d.short, sub: d.sub }; }) }); }

  /* ---------- 4. objects: five rendered things, all seen at once ---------- */
  function buyum(el) {
    var A = ["Noutbukda internet-do'kon, telefonda yetkazib berish ilovasi", "Bir-birini aylantirayotgan tishli g'ildiraklar", 'Ichida qizil yadro yonayotgan protsessor', 'Server shkaflari', 'Lupa ostida topilgan nosoz qism'];
    el.innerHTML = '<div class="xz-w"><div class="xz-hd"><h2>Beshta yo\'nalish, bitta jamoa</h2><p>Dasturni yaratamiz, ishga tushiramiz va keyin ham qarab turamiz.</p></div><div class="xz-bento">' + D().map(function (d, i) { return '<article class="xz-c c' + (i + 1) + '" data-theme="dark"><div class="xz-ob"><img src="' + BASE + '3d/d' + (i + 1) + '.webp" width="1600" height="1200" alt="' + A[i].replace(/"/g, '&quot;') + '" decoding="async"></div><div class="xz-ct"><h3>' + d.title + '</h3><p>' + d.lead + '</p>' + sub(d) + '</div></article>'; }).join('') + '</div></div>';
    if (matchMedia('(hover:hover)').matches && !RM) each('.xz-c', el, function (c) { c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); c.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); }); c.addEventListener('pointerleave', function () { c.style.setProperty('--mx', 0); c.style.setProperty('--my', 0); }); });
  }

  /* ---------- 5. before and after: the divider is dragged by the visitor ---------- */
  var xl = function (r, h) { return '<div class="q xl"><i>' + h + '</i><table>' + r.map(function (x) { return '<tr>' + x.map(function (c) { return '<td' + (/^#/.test(c) ? ' class="e"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; };
  var chat = function (a) { return '<div class="q ch">' + a.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div>'; }, note = function (t, c) { return '<div class="q nt ' + (c || '') + '">' + t + '</div>'; }, dlg = function (h, t) { return '<div class="q dl"><i>' + h + '</i><p>' + t + '</p><u>OK</u></div>'; };
  var OLD = [
    { c: ['Buyurtma telefon va yozishmada qoladi', "Mijoz o'zi buyurtma beradi va yo'lini ko'radi"], h: [chat(['Osh bormi?', 'Narxi qancha?', 'Buyurtmam qani?', 'Allo?']), note("Yunusobod, 2 ta osh,<br>1 ta salat<br><s>Chilonzor</s>"), dlg("O'tkazib yuborilgan", "7 ta qo'ng'iroq"), note('Kuryer: qaysi uy edi?', 'y')] },
    { c: ["Hisob Excel, daftar va guruhlarda bo'lingan", 'Buyurtma, ombor va hisobot bitta oynada'], h: [xl([['Mijoz', 'Summa', 'Qoldi'], ['Savdo 1', '48 200', '#REF!'], ['Savdo 2', '???', '12 000'], ['Jami', '#NOM?', '']], 'hisobot_yangi_oxirgi(3).xlsx'), note('Sement: 40 qop<br>yoki 14?'), chat(['Kim tasdiqladi?', 'Hisobotni qayta yuboring']), note('Qarzlar: daftarda', 'y')] },
    { c: ['Savollar javobsiz, hujjatlar qo\'lda o\'qiladi', 'AI javob beradi, xodim nazorat qiladi'], h: [chat(['Yetkazib berish bormi?', 'Ish vaqtingiz?', 'Kimdir bormi?', 'Boshqa joydan oldim']), dlg('Pochta', "214 ta o'qilmagan xat"), note('Shartnoma, 48 bet:<br>muddatini topish kerak'), note('Hisobot: qo\'lda', 'y')] },
    { c: ["Sayt o'chib qoladi, sababi noma'lum", 'Tizim kuzatuvda, yangilanish xavfsiz'], h: [dlg('502 Bad Gateway', 'Server javob bermayapti'), chat(['Sayt ochilmayapti', "To'lov o'tmadi", "Yana o'chdimi?"]), note('Zaxira nusxa:<br>oxirgisi qachon edi?'), note('Parol: monitorda', 'y')] },
    { c: ['Tizim sekin, xatolar takrorlanadi', "Sabab topilgan, tizim tez va nazoratda"], h: [dlg('Dastur javob bermayapti', 'Kutasizmi yoki yopasizmi?'), xl([['Xato', 'Marta'], ['#4012', '38'], ['#4012', '41'], ['#4012', '57']], 'xatolar.xlsx'), note('Eski dasturchi<br>ketib qolgan'), note('Tegmang, ishlab turibdi!', 'y')] }];
  function solishtir(el) {
    el.innerHTML = '<div class="xz-w"><div class="xz-hd"><h2>Avval va keyin</h2><p>Chiziqni suring: tartibsiz ish qanday tizimga aylanishini ko\'ring.</p></div><div class="xz-tb" role="tablist" aria-label="Xizmatlar">' + D().map(function (d) { return '<button type="button" role="tab">' + d.short + '</button>'; }).join('') + '</div><div class="xz-cmp" style="--p:46%"><div class="xz-af" data-theme="light"><div class="xz-sc"></div></div><div class="xz-be"><div class="xz-ds"></div></div><span class="xz-cb"></span><span class="xz-ca"></span><i class="xz-hn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></i><input type="range" min="4" max="96" value="46" aria-label="Avval va keyin chizig\'i"></div><div class="xz-ft"><div><h4></h4><p></p></div><div class="s"></div></div></div>';
    var q = function (s) { return el.querySelector(s); }, cmp = q('.xz-cmp'), rg = q('input'), m = null, vis = false, moved = false, raf = 0;
    var set = function (v) { cmp.style.setProperty('--p', v + '%'); cmp.classList.toggle('lo', v < 24); cmp.classList.toggle('hi', v > 76); };
    rg.addEventListener('input', function () { moved = true; cancelAnimationFrame(raf); set(+rg.value); });
    function hint() { if (moved || RM) return; var t0 = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(function f(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 2600), v = 46 + (72 - 46) * Math.sin(Math.PI * 2 * k) * (1 - k * .4); rg.value = v; set(+v.toFixed(2)); if (k < 1 && !moved) raf = requestAnimationFrame(f); }); }
    tabs(el, function (i) { var d = D()[i], o = OLD[i]; if (m) m.destroy(); var h = q('.xz-sc'); h.innerHTML = ''; m = live(h, d); if (vis) m.play(); q('.xz-ds').innerHTML = o.h.join(''); q('.xz-cb').textContent = o.c[0]; q('.xz-ca').textContent = o.c[1]; q('.xz-ft h4').textContent = d.title; q('.xz-ft p').textContent = d.lead; q('.xz-ft .s').innerHTML = sub(d); });
    var first = true; new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; if (m) vis ? m.play() : m.pause(); if (vis && first) { first = false; hint(); } }, { threshold: .45 }).observe(cmp);
  }

  /* ---------- 6. a large index: names fill the page, the chosen one opens ---------- */
  function royxat(el) {
    el.innerHTML = '<div class="xz-w"><h2 class="xz-vh">Xizmatlar</h2><div class="xz-idx" role="tablist" aria-orientation="vertical" aria-label="Xizmatlar">' + D().map(function (d) { return '<div class="xz-r"><button type="button" role="tab"><span>' + d.title + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></button><div class="xz-rb"><div><div class="xz-rg"><div><p>' + d.lead + '</p><ul>' + d.sub.map(function (s) { return '<li><button type="button" data-enter="' + s[0] + '">' + s[1] + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></li>'; }).join('') + '</ul></div><div class="xz-rs" data-theme="light"><div></div></div></div></div></div></div>'; }).join('') + '</div></div>';
    var R = [].slice.call(el.querySelectorAll('.xz-r')), M = [], cur = 0, vis = false;
    tabs(el, function (i) { if (M[cur]) M[cur].pause(); cur = i; R.forEach(function (r, k) { r.classList.toggle('on', k === i); r.querySelector('.xz-rb').toggleAttribute('inert', k !== i); }); if (!M[i]) M[i] = live(R[i].querySelector('.xz-rs>div'), D()[i]); if (vis) M[i].play(); });
    seen(el, function (v) { vis = v; if (M[cur]) v ? M[cur].play() : M[cur].pause(); });
  }

  var V = { xarita: xarita, jarayon: jarayon, qavat: qavat, jonli: jonli, panjara: panjara, yulduz: yulduz, buyum: buyum, solishtir: solishtir, royxat: royxat };
  window.RonnaXizmat = { mount: function (n, el) { el.classList.add('xz', 'xz-' + n); V[n](el); if (n !== 'yulduz') el.addEventListener('click', function (e) { var b = e.target.closest('[data-enter]'); if (b) G().enter(b.getAttribute('data-enter'), { from: b }); }); } };
})();
