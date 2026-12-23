/* Ronna block: xona (owner, 2026-12-23; only for Iplar Ronna): thirteen services, each with its own working screen and service kinds,
   and the owner's four products as landing pages of their own. Texts come from ../catalog; screens from ../ekran.
   RonnaXona.list() -> list for the deck / almashuv blocks (opts.list). RonnaXona.portfolio(after) -> section placed after that element. */
(function () {
  'use strict';
  var X = [   // [catalog group, screen, kinds shown (catalog item ids)]
    ['mobil', 'mobil', ['mobile', 'bankapp', 'delivery', 'miniapp', 'booking', 'telemed']],
    ['veb', 'veb', ['site', 'shop', 'market', 'web', 'b2b', 'edu']],
    ['tizim', 'tizim', ['crm', 'erp', 'hr', 'logis', 'factory', 'clinic']],
    ['avto', 'avto', ['workflow', 'edo', 'contracts', 'integr', 'paygate', 'control']],
    ['ai', 'x-agent', ['agent', 'jarayon', 'koz', 'kod', 'energiya', 'dala']],
    ['malumot', 'malumot', ['bi', 'mktstat', 'dwh']],
    ['backend', 'backend', ['api', 'integr', 'highload', 'dbase', 'legacy']],
    ['infra', 'infra', ['cloud', 'devops', 'watch', 'network']],
    ['xavfsizlik', 'x-hujum', ['antifraud', 'hujum', 'kirish', 'tekshiruv']],
    ['dizayn', 'dizayn', ['uiux', 'arvr']],
    ['audit', 'sifat', ['sysaudit', 'audit', 'bizan', 'itplan']],
    ['startap', 'startap', ['mvp', 'uiux', 'team', 'custom']]
  ];
  // services that have an inner page of their own (../ichki): kinds are topics of that page
  var ICH = {
    ai: { title: "Sun'iy intellekt va avtomatlashtirish", lead: "Tashkilotning ichki ishlarini bajaradigan, tizimlarni boshqaradigan va kamera, ovoz, hujjatlarni tahlil qiladigan AI yechimlar.", tur: { agent: 'AI agentlar', jarayon: 'Ichki jarayonlar', koz: 'Video nazorat', kod: 'Dasturlashni avtomatlashtirish', energiya: 'Shahar va energiya', dala: "Qishloq xo'jaligi" } },
    xavfsizlik: { title: 'Axborot xavfsizligi va antifraud', lead: "Tizim, ma'lumot va to'lovlarni himoya qilamiz: hujum va firibgarlik zarar yetkazishidan oldin to'xtatiladi.", tur: { antifraud: 'Antifraud', hujum: 'Hujumdan himoya', kirish: 'Kirish nazorati', tekshiruv: 'Xavfsizlik tekshiruvi' } }
  };
  function och(x, id) { var two = /iplar-ronna-2\//.test(location.pathname), live = /iplar-ronna/.test(location.pathname); location.href = (live ? '../ichki/' : '/ichki/') + '?x=' + x + (two ? '&u=2' : '') + (id ? '#' + id : ''); }
  // "Batafsil", a kind or the screen itself opens the inner page
  addEventListener('click', function (e) {
    var t = e.target; if (!t.closest || e.button) return; var b = t.closest('[data-enter]');
    if (b) { var x = b.getAttribute('data-enter'); if (!ICH[x]) return; e.preventDefault(); e.stopImmediatePropagation(); var i = b.getAttribute('data-item'); och(x, ICH[x].tur[i] ? i : ''); return; }
    if (t.closest('a,button') || !t.closest('.ek')) return; var a = t.closest('.alm-x'), g;
    if (a) g = X[[].indexOf.call(a.parentNode.children, a)][0];
    else for (var n = t.closest('.ek'); n && !n.classList.contains('rb-deck'); n = n.parentElement) { var q = n.querySelector('[data-enter]'); if (q) { g = q.getAttribute('data-enter'); break; } }
    if (ICH[g]) { e.stopImmediatePropagation(); och(g); }
  }, true);
  // product: tone, one headline, and which feature is marked at which part of the screen's story
  var P = {
    'p-oquv': { tone: 'yashil', h: "O'quv markazingiz bitta tizimda", at: [[.08, 'Jonli darslar', "Dars onlayn o'tadi, o'quvchi uydan ham qatnashadi."], [.28, 'Dars chati', "Savol va javoblar dars davomida yoziladi."], [.54, 'AI tahlil', "Qaysi mavzu va guruhga e'tibor kerakligini ko'rsatadi."], [.68, 'Nazorat va hisobotlar', "Davomat, baho va to'lovlar rahbar ko'z oldida."]] },
    'p-kredit': { tone: 'qizil', h: "Kredit to'lovlari o'z vaqtida, avtomatik", at: [[.04, 'Navbat', "Muddati kelgan kreditlar o'zi yig'iladi va tartiblanadi."], [.12, 'Avtomatik yechish', "To'lov jadval bo'yicha kartadan yechiladi."], [.34, 'Qayta urinish', "Mablag' yetmasa, tizim keyinroq o'zi qaytadan yechadi."], [.68, 'Bank nazorati', "Rahbar natijani, operator esa hal bo'lmagan holatlarni ko'radi."]] },
    'p-antifraud': { tone: 'tun', h: "Shubhali amal pul ketmasidan oldin to'xtaydi", at: [[0, 'Jonli tekshiruv', "Har bir amal o'tayotgan paytda tekshiriladi."], [.28, 'Xavf darajasi', "Ball va uning sabablari ko'rinadi."], [.42, 'Mijozdan tasdiq', "Shubhali amal bo'yicha mijozning o'zidan so'raladi."], [.6, "To'xtatish", "Amal bajarilmaydi, karta himoyaga olinadi."]] },
    'p-hr': { tone: 'qum', h: "Ishga olishdan ish haqigacha bitta platforma", at: [[.06, 'Nomzodlar', "Har bir nomzod qaysi bosqichda ekani ko'rinadi."], [.25, 'Suhbatlar', "Vaqt belgilanadi, taklif o'zi yuboriladi."], [.35, 'Ish haqi', "Ish kunlari va ta'til hisobga olinib hisoblanadi."], [.55, 'Hujjat almashish', "Xodim hujjatni telefonida imzolaydi."]] }
  };
  function list() {
    var C = window.RonnaCatalog, by = {}; C.groups.forEach(function (g) { by[g.id] = g; });
    return X.map(function (x) { var g = by[x[0]], c = ICH[x[0]], o = Object.assign({}, g, { ekran: x[1], eg: '' }); if (c) { o.title = c.title; o.lead = c.lead; o.tur = x[2].map(function (id) { return [id, c.tur[id]]; }); return o; } o.tur = x[2].map(function (id) { var it = g.items.filter(function (i) { return i.id === id; })[0]; return it && [id, it.title]; }).filter(Boolean); return o; });
  }
  function portfolio(after) {
    var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, C = window.RonnaCatalog, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var sec = document.createElement('section'); sec.className = 'xo-port'; sec.id = 'mahsulotlar'; sec.setAttribute('aria-labelledby', 'xo-h');
    var L = C.portfolio.filter(function (p) { return P[p.id]; });
    sec.innerHTML = '<header class="xo-head"><h2 id="xo-h">Portfolio</h2><p>O\'zimiz ishlab chiqayotgan mahsulotlar. Tashkilotingiz jarayonlariga moslab joriy qilamiz.</p></header>' +
      L.map(function (p) { var d = P[p.id]; return '<article class="xo-p xo-' + d.tone + '"><div class="xo-in"><div class="xo-t"><p class="xo-k"><b>' + esc(p.title) + '</b><span>' + (p.status === 'tayyor' ? 'Tayyor' : 'Tez orada') + '</span></p><h3>' + esc(d.h) + '</h3></div>' +
        '<div class="xo-scr"></div><div class="xo-r"><ol>' + d.at.map(function (a) { return '<li><b>' + esc(a[1]) + '</b><span>' + esc(a[2]) + '</span></li>'; }).join('') + '</ol><a class="xo-b" href="#aloqa" data-xizmat="' + esc(p.tag) + '" data-note="' + esc('Mahsulot: ' + p.title) + '">Taklif so\'rash</a></div></div></article>'; }).join('');
    after.parentNode.insertBefore(sec, after.nextSibling);
    [].forEach.call(document.querySelectorAll('#nav a[href*="b=portfolio"]'), function (l) { l.setAttribute('href', '#mahsulotlar'); });
    var A = [].slice.call(sec.querySelectorAll('.xo-p')), M = [], cur = -1, tk = 0, dead = false;
    function mark(i, f) { var d = P[L[i].id].at, k = 0; d.forEach(function (a, n) { if (f >= a[0]) k = n; }); var a = A[i]; if (a._k === k) return; a._k = k; [].forEach.call(a.querySelectorAll('.xo-r li'), function (e, n) { e.classList.toggle('on', n === k); }); }
    function need(i) { if (!A[i] || M[i]) return; M[i] = RonnaEkran.mount(A[i].querySelector('.xo-scr'), { scene: RonnaEkran.id(L[i].id), still: RM, onTime: function (f) { mark(i, f); } }); mark(i, 0); }
    function read() { tk = 0; if (dead) return; var H = innerHeight, r = sec.getBoundingClientRect(), n = -1; if (r.top < H * 2 && r.bottom > -H) { A.forEach(function (a, i) { var b = a.getBoundingClientRect(); if (b.top < H * .6 && b.bottom > H * .3) n = i; if (b.top < H * 1.8 && b.bottom > -H) need(i); }); }
      if (n !== cur) { if (M[cur]) M[cur].pause(); cur = n; if (M[n] && !RM) M[n].play(); } }
    function on() { if (!tk) tk = requestAnimationFrame(read); }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); read();
    return { el: sec, destroy: function () { dead = true; removeEventListener('scroll', on); removeEventListener('resize', on); M.forEach(function (m) { if (m) m.destroy(); }); sec.remove(); } };
  }
  window.RonnaXona = { list: list, portfolio: portfolio };
})();
