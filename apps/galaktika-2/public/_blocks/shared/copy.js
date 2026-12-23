/* The one text for the opening of every Ronna design (owner, 22 Dec: all designs carry the same words; only look and effects differ).
   Change it here and every design changes. Everything below the opening already comes from ../body and ../catalog.
   window.RonnaCopy.hero = 4 scenes in order. A design with more moments repeats none: extra moments stay without text. */
/* menu items beyond the landing page open their own page (../../batafsil/), so the landing stays simple: opening, services, products, form */
window.RonnaPage = (function () { var b = new URL('../../batafsil/', (document.currentScript || {}).src || location.href).href; return function (id) { return b + '?b=' + id; }; })();
window.RonnaCopy = {
  title: "Ronna: biznes uchun dasturiy yechimlar",
  slogan: "Muammodan yechimgacha.",   // working text until the owner chooses; footer and offer card of every design read it
  description: "Muammoingizni ayting, yechimini quramiz: ilova, sayt, avtomatik tizim va sun'iy intellekt.",
  nav: [["Xizmatlar", "#xizmatlar"], ["Mahsulotlar", RonnaPage("portfolio")], ["Yechimlar", RonnaPage("yechim")], ["Jarayon", RonnaPage("jarayon")], ["Savollar", RonnaPage("savollar")]],
  cta: { main: ["Taklif so'rash", "#aloqa"], second: ["Xizmatlarimiz", "#xizmatlar"] },
  hero: [
    { h: "Muammodan yechimgacha.", s: "Ronna: biznes uchun dasturiy yechimlar." },
    { h: "Muammoingizni aytasiz.", s: "Qaysi ish sekin, qiyin yoki qo'lda bajarilayotganini birga aniqlaymiz." },
    { h: "Yechimini quramiz.", s: "Ilova, sayt, avtomatik tizim va sun'iy intellekt: sizga keragini tanlaymiz." },
    { h: "Natijasini ko'rasiz.", s: "Har bosqichda tayyor qismini ko'rib, tasdiqlaysiz.", cta: true }
  ]
};

/* the inner page keeps the visitor's theme and knows which design to return to */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="/batafsil/?b="]'); if (!a) return;
  var u = new URL(a.href), me = new URLSearchParams(location.search);
  u.searchParams.set('theme', document.documentElement.getAttribute('data-theme') || 'dark');
  u.searchParams.set('dan', location.pathname.indexOf('/batafsil/') >= 0 ? (me.get('dan') || '') : location.pathname); a.href = u.href;
}, true);
