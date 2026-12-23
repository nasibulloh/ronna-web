/* The one text for the opening of every Ronna design (owner, 22 Dec: all designs carry the same words; only look and effects differ).
   Change it here and every design changes. Everything below the opening already comes from ../body and ../catalog.
   window.RonnaCopy.hero = 4 scenes in order. A design with more moments repeats none: extra moments stay without text. */
/* menu items beyond the landing page open their own page (../../batafsil/), so the landing stays simple: opening, services, products, form */
window.RonnaPage = (function () { var b = new URL('../../batafsil/', (document.currentScript || {}).src || location.href).href; return function (id) { return b + '?b=' + id; }; })();
window.RonnaCopy = {
  title: "Ronna: dasturiy ta'minot ishlab chiquvchi IT kompaniya",
  slogan: "Biznes uchun IT yechimlar.",
  description: "Ronna: mobil ilovalar, veb-platformalar, ERP va CRM tizimlari, integratsiyalar va sun'iy intellekt yechimlarini ishlab chiqamiz va qo'llab-quvvatlaymiz.",
  nav: [["Xizmatlar", "#xizmatlar"], ["Mahsulotlar", RonnaPage("portfolio")], ["Yechimlar", RonnaPage("yechim")], ["Jarayon", RonnaPage("jarayon")], ["Savollar", RonnaPage("savollar")]],
  cta: { main: ["Loyihani boshlash", "#aloqa"], second: ["Xizmatlar", "#xizmatlar"] },
  hero: [
    { h: "Biznes uchun IT yechimlar.", s: "Ronna dasturiy mahsulotlarni loyihalaydi, ishlab chiqadi va qo'llab-quvvatlaydi." },
    { h: "Biznesingizni o'rganamiz.", s: "Jarayonlar va yo'qotishlarni tahlil qilib, texnik topshiriq tayyorlaymiz." },
    { h: "Yechimni yaratamiz.", s: "Mobil ilova, veb-platforma, ERP va CRM, integratsiyalar va sun'iy intellekt." },
    { h: "Ishga tushiramiz.", s: "Sinovdan o'tkazamiz, xodimlaringizni o'qitamiz va tizimni kuzatib boramiz.", cta: true }
  ]
};

/* the inner page keeps the visitor's theme and knows which design to return to */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="/batafsil/?b="]'); if (!a) return;
  var u = new URL(a.href), me = new URLSearchParams(location.search);
  u.searchParams.set('theme', document.documentElement.getAttribute('data-theme') || 'dark');
  u.searchParams.set('dan', location.pathname.indexOf('/batafsil/') >= 0 ? (me.get('dan') || '') : location.pathname); a.href = u.href;
}, true);
