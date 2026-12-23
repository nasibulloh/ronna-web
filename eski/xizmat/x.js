/* All twelve services in the sheet look of the inner pages (owner, 2026-12-23: he meant the drawings made earlier that day, no new style).
   Adds one more page to RonnaIchki; load after ichki/block2.js and before ichki/block.js. Samples of each service come from orta/namunalar.js. */
(function () {
  'use strict';
  var N = window.RonnaNamuna, I = window.RonnaIchki2;
  // id, short name, tone, tile class, scene shown first, title, sentence, what it does
  var K = [
    'Mahsulot yaratish',
    ['mobil', 'Mobil ilovalar', 'kul', 'k2', 'n-kuryer', "Mijoz va xodim ishini telefonda bitiradi", "Mijoz buyurtma beradi, kuryer yo'lni ko'radi, siz hammasini kuzatasiz.", ['Android va iOS', "To'lov ilovaning o'zida", 'Mijozga jonli holat']],
    ['veb', 'Saytlar', 'tun', '', 's-yuk', "Sayt savolga javob beradi va buyurtma oladi", "Mijoz qo'ng'iroq qilib kutmaydi, keraklisini saytning o'zida topadi.", ['Kompyuter va telefonga mos', 'Arizalar bir joyga tushadi', "Matnni o'zingiz o'zgartirasiz"]],
    ['dizayn', 'UI/UX dizayn', 'oq', '', 't-oldin', "Murakkab ekran sodda bo'ladi", "Odam qayerda adashishini sinovda ko'ramiz va ortiqchasini olib tashlaymiz.", ['Foydalanuvchi bilan sinaymiz', 'Bosiladigan prototip', "Bir xil uslub hamma ekranda"]],
    ['startap', 'Startaplar uchun', 'yashil', '', 't-eskiz', "G'oyadan ishlaydigan ilovagacha", "Avval eskiz va prototip, keyin odamlar sinovi, oxirida tayyor mahsulot.", ["G'oyani odamlarda sinaymiz", 'Avval eng kerakli qismi', "Ish borishi sizga ochiq"]],
    'Biznes ishi',
    ['tizim', 'ERP va CRM', 'kok', '', 'n-ombor', "Savdo, ombor va hisob bitta tizimda", "Excel va daftar o'rniga hamma bir xil raqamni ko'radi.", ['Qoldiq doim aniq', 'Telefonda tasdiqlash', "Filiallar bo'yicha hisobot"]],
    ['avto', 'Avtomatlashtirish', 'qizil', '', 'n-edo', "Hujjat keyingi odamga o'zi boradi", "Tayyorlash, kelishish va imzo belgilangan tartibda o'tadi. Kimda turgani ko'rinadi.", ['Telefonda imzo', "Kechiksa, o'zi eslatadi", 'Har qadam yozib boriladi']],
    ['ai', "Sun'iy intellekt", 'tun', 'k2', 'x-mahsulot', "Ko'radi, o'qiydi, eshitadi va ishni bajaradi", "Kamera mahsulotni sanaydi, hujjat o'zi o'qiladi, qo'ng'iroq tahlil qilinadi. Qaror sizda qoladi.", ["Takroriy ishni o'ziga oladi", 'Xatoni topadi', "Muhim qarorni sizdan so'raydi"]],
    ['malumot', "Ma'lumotlar tahlili", 'kul', '', 'n-xarita', "Qaysi filial orqada ekani darhol ko'rinadi", "Tushum, foyda va reja bitta ekranda yig'iladi, sababi ham ko'rsatiladi.", ['Bitta umumiy hisobot', "O'zgarish sababi", 'Kelasi oy bashorati']],
    ['audit', 'Audit va tahlil', 'oq', '', 'n-kodx', "Muammo qayerda ekani xaritada ko'rinadi", "Dastur va jarayonlarni tekshiramiz, nimadan boshlash kerakligini oddiy tilda yozamiz.", ['Kod va tezlik tekshiruvi', "Jarayondagi to'xtashlar", 'Tuzatish rejasi']],
    'Tizim va himoya',
    ['backend', 'Tizimlar integratsiyasi', 'kok', '', 'backend', "Dasturlar ma'lumotni o'zi almashadi", "Sayt, kassa, 1C va bank ulanadi. Bir joyda yozilgani hammasida yangilanadi.", ["Qayta kiritish yo'q", "To'lov o'z hisobiga tushadi", 'Eski dasturlar ham ulanadi']],
    ['infra', 'DevOps va serverlar', 'tun', '', 'n-reliz', "Yangilanish paytida ham ish to'xtamaydi", "Yangi versiya avval oz odamda sinaladi. Xato chiqsa, eskisiga qaytadi.", ['Doimiy kuzatuv', "Yuklama oshsa, o'zi kengayadi", 'Zaxira nusxa']],
    ['xavfsizlik', 'Xavfsizlik va antifraud', 'qizil', '', 'x-hujum', "Hujum paytida ham mijoz kiraveradi", "Soxta so'rovlar devorda qoladi, shubhali to'lov esa pul ketmasidan to'xtatiladi.", ['Hujumdan himoya', "Shubhali to'lovni to'xtatadi", 'Kirishlar nazorati']]
  ];
  I.xizmat = { nom: 'Xizmatlar', bosh: 'Biznesingiz uchun nima quramiz', gap: "Xizmatni tanlang va u ishda qanday ko'rinishini tomosha qiling. Har birida beshta namuna bor.", B: K.map(function (k) {
    if (typeof k === 'string') return k;
    var L = N.find(function (n) { return n[0] === k[0]; })[2].slice().sort(function (a, b) { return (b[0] === k[4]) - (a[0] === k[4]); });
    I.V['xizmat/' + k[0]] = L.map(function (n) { return [n[1], n[0]]; });
    return [k[0], k[1], k[5], k[6], k[7], [], k[4], k[2], k[3]];
  }) };
})();
