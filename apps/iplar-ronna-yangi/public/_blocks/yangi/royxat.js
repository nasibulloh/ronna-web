/* Ronna block: yangi/royxat (owner's yes, 2026-12-24): twelve services: our main work (web, mobile, ERP and CRM, HRM) comes first under its own name. The only source for the new home and for /yangi-xizmat/<id>/.
   ich: [name, one plain sentence, view]; view = ['tur', drawing, product, step?] (../tur) or ['ek', scene] (../ekran). Load after tur/matn.js and tur/uy.js, before xona/block.js. */
(function () {
  'use strict';
  var T = window.RonnaTur, Y = window.RonnaYangi = {};
  Y.yon = ['Maslahat', 'Yaratish', 'Aqlli qilish', 'Ishonchli ishlatish'];
  Y.X = [
    { id: 'veb', y: 1, nom: 'Veb va mobil', gap: "Sayt, onlayn do'kon, iPhone va Android ilovalari.", uy: ['veb', 0], tel: ['mobil', 1], ich: [
      ["Onlayn do'kon", "Tanlash, to'lov va yetkazish bitta joyda.", ['tur', 'veb', 0]],
      ['Korporativ sayt', "Kompaniyangizni tanitadi va arizalarni qabul qiladi.", ['tur', 'veb', 1]],
      ['Mobil ilova', "iPhone va Android uchun. Buyurtma holati telefonda ko'rinadi.", ['tur', 'mobil', 1]],
      ['Telegram Mini App', "Do'kon Telegram ichida ochiladi, ilova o'rnatish shart emas.", ['tur', 'mobil', 2]],
      ['Marketpleys', "Ko'p sotuvchi bitta maydonda, har birining o'z kabineti bor.", ['ek', 'n-market']],
      ['Startap uchun MVP', "G'oyani sinash uchun eng kerakli qismidan boshlaymiz.", ['ek', 'startap']]] },
    { id: 'erp', y: 1, nom: 'ERP va CRM', gap: "Mijoz, savdo, ombor va moliya bitta tizimda yuradi.", uy: ['erp', 1], af: 'crm', ich: [
      ['CRM', "Har bir mijoz va kelishuv qaysi bosqichda ekani ko'rinib turadi.", ['tur', 'erp', 1]],
      ['ERP', "Savdo, xarid, ombor va moliya bitta bazada ishlaydi.", ['ek', 'tizim']],
      ['Ombor', "Nima bor, nima tugayapti, har kuni aniq.", ['tur', 'erp', 2]],
      ["O'quv markazi tizimi", "Guruhlar, to'lovlar va davomat bitta ekranda.", ['tur', 'erp', 3]],
      ['Elektron hujjat', "Kelishish va imzolash qog'ozsiz o'tadi.", ['ek', 'n-edo']]] },
    { id: 'hrm', y: 1, nom: 'HRM', gap: "Ishga olishdan oylikkacha xodimlar bilan bog'liq hamma ish bitta tizimda.", uy: ['erp', 0], ich: [
      ['Ishga olish', "Hamma rezyume bitta ro'yxatga tushadi, mosi yuqorida turadi.", ['tur', 'erp', 0, 1]],
      ['Suhbat', "Vaqt belgilanadi, savol va baholar bir joyda qoladi.", ['tur', 'erp', 0, 2]],
      ['Hujjatlar', "Shartnoma va buyruq to'ldiriladi, elektron imzolanadi.", ['tur', 'erp', 0, 3]],
      ["Davomat va ta'til", "Ariza yozish va tasdiqlash telefonda o'tadi.", ['tur', 'erp', 0, 4]],
      ['Oylik', "Ish kuni, mukofot va soliq hisoblanadi.", ['tur', 'erp', 0, 5]]] },
    { id: 'uiux', y: 1, nom: 'UI/UX dizayn', gap: "Sayt va ilova ekranlari tushunarli bo'ladi, odam adashmaydi.", uy: ['uiux', 0], ich: [
      ['Kuzatuv', "Odam qayerda to'xtab, nimani qidirayotgani ko'rinadi.", ['tur', 'uiux', 0, 1]],
      ['Soddalashtirish', "Har bir maydon ko'rib chiqiladi, keraksizi olib tashlanadi.", ['tur', 'uiux', 0, 2]],
      ['Tayyor dizayn', "Ortiqcha maydonlar ketadi, vazifa bitta ekranda tugaydi.", ['tur', 'uiux', 0, 4]],
      ['Dizayn tizimi', "Hamma sahifa bir xil uslubda, yangisi tezroq yig'iladi.", ['tur', 'uiux', 1]],
      ['Brending', "Rang, harf va belgilar bitta uslubga keladi.", ['ek', 'n-uslub']]] },
    { id: 'uy', y: 1, nom: 'Uy dizayni', gap: "Xona, uy va hovli qurilishdan oldin 3D da ko'rinadi.", uy: ['uiux', 2], af: 'uy', ich: [
      ['Interyer', "Xona, mebel va ranglar ta'mirdan oldin ko'rinadi.", ['tur', 'uiux', 2]],
      ['Eksteryer', "Uyning tashqi ko'rinishi va materiallari.", ['tur', 'uiux', 3]],
      ['Landshaft', "Hovli, bog' va yo'laklar rejasi.", ['tur', 'uiux', 4]],
      ["Kechki yorug'lik", "Uy kechqurun chiroqlar bilan qanday ko'rinishini oldindan bilasiz.", ['tur', 'uiux', 3, 4]]] },
    { id: 'integratsiya', y: 1, nom: 'Integratsiya', gap: "Ishlab turgan dasturlaringiz qoladi, ular orasida ma'lumot o'zi yuradi.", uy: ['ulash', 0], ich: [
      ['1C bilan ulash', "Savdo, qoldiq va hisob-faktura ikki marta yozilmaydi.", ['tur', 'ulash', 0]],
      ["Bank va to'lov tizimlari", "To'lov kelsa, buyurtma holati o'zi o'zgaradi.", ['tur', 'ulash', 1]],
      ["Telegram, SMS va qo'ng'iroq", "Mijozga kerakli xabar o'z vaqtida boradi.", ['tur', 'ulash', 2]],
      ['API', "Sayt, kassa va ombor bitta umumiy yo'l orqali gaplashadi.", ['ek', 'backend']]] },
    { id: 'ai', y: 2, nom: "Sun'iy intellekt", gap: "Takroriy ishni AI bajaradi, qaror sizda qoladi.", uy: ['video', 0], ich: [
      ['Kamera va video tahlili', "Kamera ko'rganini AI tushunadi va kerak bo'lsa xabar beradi.", ['tur', 'video', 0]],
      ["Hujjat o'qish", "Skanerdagi summa va sanani o'zi topib, dasturga yozadi.", ['tur', 'avto', 0]],
      ['Mijozlarga javob', "Oddiy savolga AI javob beradi, qiyinini xodimga o'tkazadi.", ['tur', 'avto', 1]],
      ['AI agentlar', "Bir necha bosqichli ishni ketma-ket bajaradi, muhimini sizdan so'raydi.", ['tur', 'avto', 2]],
      ['Bilim bazasi', "Savolga javobni kompaniyangizning o'z ma'lumotidan topadi.", ['ek', 'x-mcp']],
      ['Ovozli yordamchi', "Qo'ng'iroqqa javob beradi va suhbatni yozib boradi.", ['ek', 'x-ovoz']]] },
    { id: 'data', y: 2, nom: 'Data analitika', gap: "Tarqoq raqamlar bitta aniq javobga aylanadi.", uy: ['tahlil', 0], ich: [
      ['Savol va javob', "Oddiy savol berasiz, raqam bilan javob olasiz.", ['tur', 'tahlil', 0]],
      ['BI hisobotlar', "Savdo, xarajat va foyda rahbar uchun bitta sahifada.", ['ek', 'malumot']],
      ['Sabab va bashorat', "Savdo nega tushgani va kelasi oy nima kutilishi ko'rinadi.", ['ek', 'x-tahlil']],
      ["Ma'lumotlar ombori", "Sayt, kassa va Excel yozuvlari tozalanib, bitta joyga tushadi.", ['ek', 'n-dwh']],
      ['Mijozlar guruhi', "Kim doimiy, kim ketib qolyapti, darhol ko'rinadi.", ['ek', 'n-kamp']]] },
    { id: 'himoya', y: 3, nom: 'Kiberxavfsizlik', gap: "Zaif joyni begona odamdan oldin topamiz va yopamiz.", uy: ['himoya', 0], ich: [
      ['Xavfsizlik tekshiruvi', "Kamchiliklar ro'yxati oddiy tilda yoziladi va birma-bir yopiladi.", ['tur', 'himoya', 0]],
      ['Antifraud', "Shubhali to'lov to'xtatib turiladi va mijozdan so'raladi.", ['tur', 'fraud', 0]],
      ['Kirish nazorati', "Har bir xodim faqat o'z ishiga keraklisini ko'radi.", ['ek', 'xavfsizlik']],
      ['Hujumdan himoya', "Soxta so'rovlar to'siladi, haqiqiy mijoz ishini davom ettiradi.", ['ek', 'x-hujum']]] },
    { id: 'devops', y: 3, nom: 'DevOps', gap: "Yangilanish tartib bilan chiqadi, serverlar kuzatuvda turadi.", uy: ['devops', 0], ich: [
      ['CI/CD', "Yangi versiya sinovdan o'tadi va serverlarga birma-bir chiqadi.", ['tur', 'devops', 0, 1]],
      ["Bulutga o'tish", "Ofisdagi server ishi bulutga ko'chadi.", ['tur', 'devops', 0, 2]],
      ['Kubernetes', "Mijoz ko'paysa, serverlar ham o'zi ko'payadi.", ['tur', 'devops', 0, 3]],
      ['Monitoring', "Nosozlik mijoz sezishidan oldin ko'rinadi.", ['tur', 'devops', 0, 4]],
      ['Zaxira nusxa', "Nusxa har kecha olinadi va tiklab tekshiriladi.", ['tur', 'devops', 0, 5]]] },
    { id: 'yordam', y: 3, nom: "Qo'llab-quvvatlash", gap: "Tizim ishga tushgach ham yoningizda bo'lamiz.", uy: ['yordam', 0], ich: [
      ['Eski tizimni yangilash', "Dastur yangilanadi, ma'lumot joyida qoladi.", ['tur', 'yordam', 0, 1]],
      ['Testlash', "Xatoni mijozdan oldin topib, tuzatamiz.", ['tur', 'yordam', 0, 2]],
      ['Texnik yordam', "Savol yozasiz, muammo topilib hal qilinadi.", ['tur', 'yordam', 0, 3]],
      ['Tezlikni oshirish', "Sekin ochiladigan sahifalar tezlashadi.", ['tur', 'yordam', 0, 4]]] },
    { id: 'konsalting', y: 0, nom: 'IT konsalting', gap: "Ishingizni o'rganamiz va nimadan boshlashni aniq ko'rsatamiz.", uy: ['konsalt', 0], ich: [
      ['Tizim auditi', "Qaysi ish qo'lda, qaysi biri tizimda ekani bitta xaritada ko'rinadi.", ['tur', 'konsalt', 0, 1]],
      ['Raqamlashtirish rejasi', "Eng foydali ish birinchi turadi, shart bo'lmagani keyinga qoladi.", ['tur', 'konsalt', 0, 2]],
      ['Texnik topshiriq', "Dastur nima qilishi oddiy tilda yoziladi, keyin tortishuv chiqmaydi.", ['tur', 'konsalt', 0, 3]],
      ['Arxitektura', "Hamma bo'lim bitta bazaga ulanadi va bir xil raqamni ko'radi.", ['tur', 'konsalt', 0, 4]]] }
  ];
  Y.top = function (id) { return Y.X.filter(function (x) { return x.id === id; })[0]; };
  // drawings that have no page of their own in /tur/
  function q(n) { var a = []; while (n--) a.push({ nom: '' }); return a; }
  [['konsalt', 'oq', 4], ['devops', 'tun', 5], ['yordam', 'oq', 4], ['fraud', 'tun', 3]].forEach(function (d) { T.fayl[d[0]] = (T.fayl[d[0]] || []).concat(['tur/' + d[0]]); T.matn[d[0]] = { nom: d[0], fon: d[1], uy: 0, mahsulotlar: [{ id: d[0], nom: d[0], qadamlar: q(d[2]) }] }; });

  var LIVE = /\/ronna-web\//.test(location.pathname);
  Y.manzil = function (id, k) { return (Y.ildiz || (LIVE ? '../yangi-xizmat/' : '/yangi-xizmat/')) + id + '/' + (k == null || k === '' ? '' : '#' + k); };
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
