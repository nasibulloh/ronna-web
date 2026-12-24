/* Ronna block: yangi/royxat (owner's yes, 2026-12-24): twelve services: our main work (web, mobile, ERP and CRM, HRM) comes first under its own name. The only source for the new home and for /yangi-xizmat/<id>/.
   ich: [name, one plain sentence, view]; view = ['tur', drawing, product, step?] (../tur) or ['ek', scene] (../ekran). Load after tur/matn.js and tur/uy.js, before xona/block.js. */
(function () {
  'use strict';
  var T = window.RonnaTur, Y = window.RonnaYangi = {};
  Y.yon = ['Maslahat', 'Yaratish', 'Aqlli qilish', 'Ishonchli ishlatish'];
  Y.X = [
    { id: 'veb', y: 1, nom: 'Web va mobil', gap: "Sayt, onlayn do'kon, iPhone va Android ilovalari.", uy: ['veb', 0], tel: ['mobil', 1], ich: [
      ["Onlayn do'kon", "Tanlash, to'lov va yetkazish bitta joyda.", ['ek', 'veb']],
      ["Mobil ilova", "iPhone va Android uchun, eng kerakli amal birinchi ekranda.", ['ek', 'mobil']],
      ["Yetkazib berish", "Mijoz va kuryer bitta buyurtmani xaritada ko'radi.", ['ek', 'n-kuryer']],
      ["Marketpleys", "Ko'p sotuvchi bitta maydonda, har birining o'z kabineti bor.", ['ek', 'n-market']],
      ["Bron qilish", "Mijoz bo'sh joy va vaqtni o'zi tanlaydi.", ['ek', 'n-bron']],
      ["Startap uchun MVP", "G'oyani sinash uchun eng kerakli qismidan boshlaymiz.", ['ek', 'h-startap']]] },
    { id: 'erp', y: 1, nom: 'ERP va CRM', gap: "Mijoz, savdo, ombor va moliya bitta tizimda yuradi.", uy: ['erp', 1], af: 'crm', ich: [
      ["CRM", "Har bir mijoz va kelishuv qaysi bosqichda ekani ko'rinib turadi.", ['ek', 'n-crm']],
      ["ERP", "Savdo, xarid, ombor va moliya bitta bazada ishlaydi.", ['ek', 'tizim']],
      ["Ombor", "Qaysi quti qaysi javonda ekani va eng qisqa yo'l ko'rinadi.", ['ek', 'n-ombor']],
      ["O'quv markazi tizimi", "Murojaat, guruh, to'lov va jonli dars bitta joyda.", ['ek', 'h-oquv']],
      ["Elektron hujjat", "Kelishish va imzolash qog'ozsiz o'tadi.", ['ek', 'n-edo']]] },
    { id: 'hrm', y: 1, nom: 'HRM', gap: "Ishga olishdan oylikkacha xodimlar bilan bog'liq hamma ish bitta tizimda.", uy: ['erp', 0], ich: [
      ['Ishga olish', "Hamma rezyume bitta ro'yxatga tushadi, mosi yuqorida turadi.", ['tur', 'erp', 0, 1]],
      ['Suhbat', "Vaqt belgilanadi, savol va baholar bir joyda qoladi.", ['tur', 'erp', 0, 2]],
      ['Hujjatlar', "Shartnoma va buyruq to'ldiriladi, elektron imzolanadi.", ['tur', 'erp', 0, 3]],
      ["Davomat va ta'til", "Ariza yozish va tasdiqlash telefonda o'tadi.", ['tur', 'erp', 0, 4]],
      ['Oylik', "Ish kuni, mukofot va soliq hisoblanadi.", ['tur', 'erp', 0, 5]]] },
    { id: 'uiux', y: 1, nom: 'UI/UX dizayn', gap: "Sayt va ilova ekranlari tushunarli bo'ladi, odam adashmaydi.", uy: ['uiux', 0], ich: [
      ["Ilova va sayt dizayni", "Ekranlar tushunarli bo'ladi, odam adashmaydi.", ['ek', 'dizayn']],
      ["Kuzatuv", "Odam qayerda to'xtab, nimani qidirayotgani ko'rinadi.", ['ek', 'n-sinov']],
      ["Eskisini yangilash", "Ortiqcha maydonlar ketadi, vazifa bitta ekranda tugaydi.", ['tur', 'uiux', 0]],
      ["Dizayn tizimi", "Hamma sahifa bir xil uslubda, yangisi tezroq yig'iladi.", ['ek', 'n-uslub']],
      ["Brending", "Sayt, ilova va ekranlar bitta uslubga keladi.", ['ek', 'h-dizayn']]] },
    { id: 'uy', y: 1, nom: 'Uy dizayni', gap: "Xona, uy va hovli qurilishdan oldin 3D da ko'rinadi.", uy: ['uiux', 2], af: 'uy', ich: [
      ['Interyer', "Xona, mebel va ranglar ta'mirdan oldin ko'rinadi.", ['tur', 'uiux', 2]],
      ['Eksteryer', "Uyning tashqi ko'rinishi va materiallari.", ['tur', 'uiux', 3]],
      ['Landshaft', "Hovli, bog' va yo'laklar rejasi.", ['tur', 'uiux', 4]],
      ["Kechki yorug'lik", "Uy kechqurun chiroqlar bilan qanday ko'rinishini oldindan bilasiz.", ['tur', 'uiux', 3, 4]]] },
    { id: 'integratsiya', y: 1, nom: 'Integratsiya', gap: "Ishlab turgan dasturlaringiz qoladi, ular orasida ma'lumot o'zi yuradi.", uy: ['ulash', 0], ich: [
      ["1C bilan ulash", "Savdo, qoldiq va hisob-faktura ikki marta yozilmaydi.", ['ek', 'h-ulash']],
      ["Bank va to'lov tizimlari", "Bank ko'chirmasi va hisoblar o'zi solishtiriladi.", ['ek', 'n-tolov']],
      ["Telegram, SMS va qo'ng'iroq", "Mijozga kerakli xabar o'z vaqtida boradi.", ['tur', 'ulash', 2]],
      ["API", "Sayt, kassa va ombor bitta umumiy yo'l orqali gaplashadi.", ['ek', 'backend']]] },
    { id: 'ai', y: 2, nom: "Sun'iy intellekt", gap: "Takroriy ishni AI bajaradi, qaror sizda qoladi.", uy: ['video', 0], ich: [
      ["AI tashkilot", "Butun kompaniya bitta ekranda: bo'limlardagi takroriy ishni AI xodimlar bajaradi, qarorni rahbar beradi.", ['ek', 'x-agent'], 'AI xodimlar'],
      ["AI sotuvchi", "Mijozga javob beradi, narxni aytadi va buyurtmani yozadi.", ['ek', 'x-chat']],
      ["AI operator", "Qo'ng'iroqqa javob beradi, qiyin savolni xodimga ulaydi.", ['ek', 'x-operator']],
      ["AI hisobchi", "Hisob-fakturani o'qiydi, to'lovni solishtiradi, xatosini ko'rsatadi.", ['ek', 'x-hisob']],
      ["AI kadrlar xodimi", "Rezyumelarni saralaydi va suhbat vaqtini belgilaydi.", ['ek', 'x-kadr']],
      ["Jarayon boshidan oxirigacha", "Ariza keladi, AI shartnoma, hisob va yetkazishni tayyorlaydi. Odam faqat tasdiqlaydi.", ['ek', 'h-avto'], 'AI avtomatlashtirish'],
      ["Dasturlarga ulanish", "1C, CRM, bank va Telegram bilan o'zi ishlaydi.", ['ek', 'x-ulan']],
      ["Yo'l kamerasi", "Mashinani uzoqdan ko'radi: raqami, tezligi va yo'lagini aniqlaydi. Tirbandlikni topib, qulay yo'l tuzadi.", ['navbat', ['koz', 'yolkam'], ['koz', 'chorraha'], ['ek', 'x-yol']], 'AI video tizimlar'],
      ["Video nazorat markazi", "Ko'p kamerani bitta ekranda kuzatadi, xavfni o'zi topadi.", ['devor', 'turargoh', 'ofis', 'oqim', 'meva']],
      ["Zavod, do'kon va transport", "Xavfli joydagi ishchini, javon oldidagi xaridorni va salondagi yo'lovchini ko'radi.", ['devor', 'ishchi', 'dokon', 'avtobus']],
      ["Tibbiyot", "Rentgen suratida shifokor qarashi kerak bo'lgan joyni belgilaydi.", ['ek', 'x-rentgen'], 'Boshqa sohalar'],
      ["Qishloq xo'jaligi", "Ekin holatini sun'iy yo'ldosh suratidan aniqlaydi.", ['ek', 'x-dala']]],
      bosh: [[7, ['koz', 'yolkam']], [0], [1], [2], [5], [8]] },
    { id: 'data', y: 2, nom: 'Data analitika', gap: "Tarqoq raqamlar bitta aniq javobga aylanadi.", uy: ['tahlil', 0], ich: [
      ["BI hisobotlar", "Savdo, xarajat va foyda rahbar uchun bitta sahifada.", ['ek', 'malumot']],
      ["Savol va javob", "Oddiy savol berasiz, raqam bilan javob olasiz.", ['ek', 'h-tahlil']],
      ["Filiallar xaritasi", "Qaysi shahar oldinda, qaysi biri ortda, darhol ko'rinadi.", ['ek', 'n-xarita']],
      ["Reklama tahlili", "Qaysi reklama mijoz olib kelgani ko'rinadi.", ['ek', 'n-mkt']],
      ["Ma'lumotlar ombori", "Sayt, kassa va Excel yozuvlari tozalanib, bitta joyga tushadi.", ['ek', 'n-dwh']]] },
    { id: 'himoya', y: 3, nom: 'Kiberxavfsizlik', gap: "Zaif joyni begona odamdan oldin topamiz va yopamiz.", uy: ['himoya', 0], ich: [
      ["Hujumdan himoya", "Soxta so'rovlar to'siladi, haqiqiy mijoz ishini davom ettiradi.", ['ek', 'x-hujum']],
      ["Antifraud", "Shubhali to'lov to'xtatib turiladi va mijozdan so'raladi.", ['ek', 'h-qalqon']],
      ["Kirish nazorati", "Begona kirish to'xtatiladi, har kim faqat o'z ishini ko'radi.", ['ek', 'xavfsizlik']],
      ["Xavfsizlik tekshiruvi", "Zaif joylar xaritada topiladi va birma-bir yopiladi.", ['ek', 'n-kodx']]] },
    { id: 'devops', y: 3, nom: 'DevOps', gap: "Yangilanish tartib bilan chiqadi, serverlar kuzatuvda turadi.", uy: ['devops', 0], ich: [
      ["Serverlar", "Nosoz server almashtiriladi, sayt ishlab turadi.", ['ek', 'h-server']],
      ["CI/CD", "Yangi versiya sinovdan o'tib, avval oz sonli mijozga ochiladi.", ['ek', 'n-reliz']],
      ["Yuklama", "Mijoz ko'paysa, serverlar ham o'zi ko'payadi.", ['ek', 'n-yuk']],
      ["Monitoring", "Nosozlik mijoz sezishidan oldin ko'rinadi.", ['ek', 'infra']],
      ["Tarmoq", "Filiallar orasidagi aloqa himoyalangan.", ['ek', 'n-tarmoq']]] },
    { id: 'yordam', y: 3, nom: "Qo'llab-quvvatlash", gap: "Tizim ishga tushgach ham yoningizda bo'lamiz.", uy: ['yordam', 0], ich: [
      ["Eski tizimni yangilash", "Dastur yangilanadi, ma'lumot joyida qoladi.", ['ek', 'n-eski']],
      ["Tezlikni oshirish", "Sekin so'rov topiladi va tezlashtiriladi.", ['ek', 'n-baza']],
      ["Testlash", "Xatoni mijozdan oldin topib, tuzatamiz.", ['ek', 'sifat']],
      ["Texnik yordam", "Savol yozasiz, muammo topilib hal qilinadi.", ['tur', 'yordam', 0, 3]]] },
    { id: 'konsalting', y: 0, nom: 'IT konsalting', gap: "Ishingizni o'rganamiz va nimadan boshlashni aniq ko'rsatamiz.", uy: ['konsalt', 0], ich: [
      ["Tizim auditi", "Ortiqcha qadamlar topiladi va jarayon qisqaradi.", ['ek', 'h-audit']],
      ["Raqamlashtirish rejasi", "Eng foydali ish birinchi turadi, qolgani keyinga qoladi.", ['ek', 'n-reja']],
      ["Biznes tahlil", "Ish qayerda to'xtab qolayotgani ko'rinadi.", ['ek', 'n-jarayon']],
      ["Kompaniya xaritasi", "Qaysi ish qo'lda, qaysi biri tizimda ekani ko'rinadi.", ['tur', 'konsalt', 0, 1]]] }
  ];
  // any view in a host: ['tur', drawing, product, step] | ['ek', scene] | ['koz', clip]; -> { play, pause, destroy }
  var EKF = ['block', 'block2', 'block3', 'block4', 'malumot', 'block5', 'malumot2', 'malumot3', 'block6', 'block7', 'block8', 'block9', 'block10', 'block11', 'block12', 'block13', 'block14'], ekk = null, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = document.createElement('style'); st.textContent = '.yr{cursor:default}.yr.tu-uy:hover{box-shadow:none}.yr-ek{overflow:visible;border-radius:0;inset:var(--ryr,5%)}.yr-koz{border-radius:inherit}.yr-koz .kz{display:block;height:100%;border-radius:0}.yr-koz .kz-v{height:100%;aspect-ratio:auto}.yr-koz .kz-a{position:absolute;left:3.500%;right:auto;bottom:4%;max-width:min(76%,520px);padding:0;border:0;display:block;overflow:visible}.yr-koz .kz-k,.yr-koz .kz-l{display:none!important}.yr-koz .kz-s{min-height:0;padding:12px 16px;border-radius:12px;background:rgba(9,10,12,.82);color:#fff;font-size:clamp(14px,1.1vw,18px)}.yr-koz .kz-s.r{background:#E10014;color:#fff}' +
    '.yo{display:inline-block;flex:none;width:18px;height:18px;vertical-align:-4px}.yo svg{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;animation:yo 1.5s infinite}@keyframes yo{0%,30%{transform:none;animation-timing-function:cubic-bezier(.5,0,.9,.5)}48%{transform:translateX(5px);animation-timing-function:ease-out}62%{transform:translateX(1px);animation-timing-function:ease-in}74%{transform:translateX(3.5px);animation-timing-function:ease-out}90%,100%{transform:none}}@media (prefers-reduced-motion:reduce){.yo svg{animation:none}}' +
    '.yr-nv,.yr-nv>div{position:absolute;inset:0;border-radius:inherit}.yr-nv>div{opacity:0;transition:opacity .6s;background:#DEDBD4}.yr-nv>.on{opacity:1}.yr-dv.uch>div:first-child{grid-column:1/-1}.yr{--yl:#0B0B0C;--yd:#F2F1EE}' +
    '.yr-dv.tu-uy{position:absolute;inset:0;display:grid;background:none;overflow:visible;border-radius:0;box-shadow:none;grid-template:1fr 1fr auto/1fr 1fr;gap:10px}.yr-dv>div{position:relative;overflow:hidden;border-radius:14px;background:#111;box-shadow:0 0 0 0 #E10014;transition:box-shadow .3s}.yr-dv>div.on{box-shadow:0 0 0 3px #E10014}.yr-dv .kz,.yr-dv .kz-v{height:100%;width:100%;border-radius:0;aspect-ratio:auto}.yr-dv p{grid-column:1/-1;margin:0;display:flex;gap:14px;align-items:center;min-height:50px;padding:10px 18px;border-radius:14px;background:#0b0b0c;color:#fff;font-size:clamp(14px,1.1vw,17px);line-height:1.3}.yr-dv p b{flex:none}.yr-dv p.r{background:#E10014}@media (max-width:900px){.yr-dv{gap:6px}.yr-dv p{display:block;padding:10px 14px}.yr-dv p b{display:none}}'; document.head.appendChild(st);
  // the arrow in every button: it stays in place and taps forward (owner: no flying out and round)
  Y.ok = '<i class="yo" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M3 10h13M11 5l5 5-5 5"/></svg></i>';
  // four cameras at once: every one is watched, the line below tells what was seen
  function devor(L, v) {
    var h = document.createElement('div'), M = [], dead = false, want = false, n = -1, tm = 0; h.className = 'tu-uy yr yr-dv' + (v.length === 4 ? ' uch' : ''); h.innerHTML = v.slice(1).map(function () { return '<div></div>'; }).join('') + '<p aria-live="off"></p>'; L.appendChild(h); var p = h.querySelector('p');
    function xabar() { if (!M.length) return; n = (n + 1) % M.length; var k = v[n + 1], E = RonnaKoz.klip[k], l = M[n].kadr().L, s = l.some(function (x) { return x.s === 'r'; }) ? 'r' : l.some(function (x) { return x.s === 'y'; }) && E.soz.y ? 'y' : 'g'; p.className = s; p.innerHTML = '<b>' + E.kam + '</b>' + (E.soz[s] || E.soz.g); [].forEach.call(h.children, function (d, i) { d.classList.toggle('on', i === n); }); }
    T.bir('koz/block').then(function () { if (dead) return; M = v.slice(1).map(function (k, i) { return RonnaKoz.mount(h.children[i], { klip: k, mini: true, yoz: true, still: RM }); }); if (want) M.forEach(function (m) { m.play(); }); setTimeout(xabar, 500); });
    return { play: function () { want = true; M.forEach(function (m) { m.play(); }); if (!tm && !RM) tm = setInterval(xabar, 1500); }, pause: function () { want = false; clearInterval(tm); tm = 0; M.forEach(function (m) { m.pause(); }); }, destroy: function () { dead = true; clearInterval(tm); M.forEach(function (m) { m.destroy(); }); h.remove(); } };
  }
  // several views one after another in one place
  function navbat(L, v, o) {
    var h = document.createElement('div'), J = null, n = -1, tm = 0, want = false; h.className = 'yr-nv'; L.appendChild(h);
    function kel() { n = (n + 1) % (v.length - 1); var eski = J, e = document.createElement('div'); h.appendChild(e); var w = v[n + 1]; e.setAttribute('data-t', w[0]); J = Y.rasm(e, w, o); J.e = e; if (want) J.play(); requestAnimationFrame(function () { requestAnimationFrame(function () { e.className = 'on'; }); }); if (eski) setTimeout(function () { eski.destroy(); eski.e.remove(); }, 700); }
    kel(); return { play: function () { want = true; J.play(); if (!tm && !RM) tm = setInterval(kel, 8400); }, pause: function () { want = false; clearInterval(tm); tm = 0; J.pause(); }, destroy: function () { want = false; clearInterval(tm); J.destroy(); h.remove(); } };
  }
  Y.rasm = function (L, v, o) {
    o = o || {}; if (v[0] === 'navbat') return navbat(L, v, o); if (v[0] === 'devor') return devor(L, v); if (v[0] === 'tur') return (Y.jonli || T.uyga)(L, v[1], { m: v[2], q: v[3], ms: o.tez ? 1300 : v[3] ? 5600 : 3600, oq: 1 });
    var h = document.createElement('div'), M = null, dead = false, want = false, koz = v[0] === 'koz'; h.className = 'tu-uy yr jonli ' + (koz ? 'yr-koz' : 'yr-ek'); L.appendChild(h);
    (koz ? T.bir('koz/block') : ekk = ekk || EKF.reduce(function (p, f) { return p.then(function () { return T.bir('ekran/' + f); }); }, Promise.resolve())).then(function () {
      if (dead) return; M = koz ? RonnaKoz.mount(h, { klip: v[1], katta: innerWidth > 900 && !o.kichik, still: RM }) : RonnaEkran.mount(h, { scene: RonnaEkran.id(v[1]), still: RM, boshi: o.tez ? .3 : 0, tez: o.tez ? 1.9 : 1 }); if (want && M.play) M.play(); });
    return { play: function () { want = true; if (M && M.play) M.play(); }, pause: function () { want = false; if (M && M.pause) M.pause(); }, destroy: function () { dead = true; if (M && M.destroy) M.destroy(); h.remove(); } };
  };
  Y.top = function (id) { return Y.X.filter(function (x) { return x.id === id; })[0]; };
  // drawings that have no page of their own in /tur/
  function q(n) { var a = []; while (n--) a.push({ nom: '' }); return a; }
  [['konsalt', 'oq', 4], ['devops', 'tun', 5], ['yordam', 'oq', 4], ['fraud', 'tun', 3]].forEach(function (d) { T.fayl[d[0]] = (T.fayl[d[0]] || []).concat(['tur/' + d[0]]); T.matn[d[0]] = { nom: d[0], fon: d[1], uy: 0, mahsulotlar: [{ id: d[0], nom: d[0], qadamlar: q(d[2]) }] }; });

  var LIVE = /\/ronna-web\//.test(location.pathname);
  Y.vn = +document.documentElement.getAttribute('data-xiz') || 0;   // <html data-xiz="4">: which look the services have on this home (4 = Kino, as on site 6)
  Y.manzil = function (id, k) { return (Y.ildiz || (LIVE ? (Y.tepa || '../') + 'yangi-xizmat/' : '/yangi-xizmat/')) + id + '/' + (k == null || k === '' ? '' : '#' + k); };
  // the home blocks ask RonnaTur for their list, sheets and addresses: here they get these services
  if (T.uyga) {
    var uyga = T.uyga; Y.jonli = uyga;
    T.uyga = function (L, id) { var x = Y.top(id); if (!x) return uyga(L, id); var r = uyga(L, x.uy[0], { m: x.uy[1], af: x.af, q: x.tel ? 1 : 0, ms: x.tel ? 9e5 : x.uy[0] === 'yordam' ? 4200 : 3600 }); L.lastChild.setAttribute('data-xiz', id); if (!x.tel) return r;
      // site and phone together: the phone lies over the corner of the site
      var h = document.createElement('div'); h.className = 'yn-tel'; L.appendChild(h); var t = uyga(h, x.tel[0], { m: x.tel[1], ms: 4200, oq: 1 }); h.lastChild.setAttribute('data-xiz', id);
      return { play: function () { r.play(); t.play(); }, pause: function () { r.pause(); t.pause(); }, destroy: function () { r.destroy(); t.destroy(); h.remove(); } }; };
    T.royxat = function () { return Y.X.map(function (x) { return { id: 'tur-' + x.id, title: x.nom, short: x.nom, en: Y.yon[x.y], lead: x.gap, tag: x.nom, items: [], ekran: 'tur-' + x.id, eg: '', tur: x.ich.map(function (k, i) { return [String(i + 1), k[0]]; }) }; }); };
    T.manzil = function (id, k) { return Y.manzil(id, k); };
    addEventListener('click', function (e) {
      var t = e.target; if (!t.closest || e.button) return; var b = t.closest('[data-enter^="tur-"]'), h = t.closest('.tu-uy[data-xiz]'); if (!b && (!h || t.closest('a'))) return;
      var id = b ? b.getAttribute('data-enter').slice(4) : h.getAttribute('data-xiz'); if (!Y.top(id)) return; e.preventDefault(); e.stopImmediatePropagation();
      h = h || document.querySelector('#xizmatlar .tu-uy[data-xiz="' + id + '"]'); if (h) h.style.viewTransitionName = 'tu-rasm'; location.href = Y.manzil(id, b && b.getAttribute('data-item') || '');
    }, true);
  }
})();
