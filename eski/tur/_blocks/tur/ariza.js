/* Ronna block: tur/ariza. The order form at the end of a service page. The product the visitor looked at is already chosen.
   RonnaTur.ariza.manzil = '' : nothing is sent anywhere yet. When the owner gives an address, set it here (one place) and the form posts JSON to it. */
(function () {
  'use strict';
  var T = window.RonnaTur = window.RonnaTur || {}, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var A = T.ariza = { manzil: '', mount: mount, tanla: tanla }, host, f, nom = '';
  function mount(h, R) {
    host = h; h.innerHTML = '<div class="tu-amt"><h2 id="tu-ah">Ertani kutmang, bugundan boshlang.</h2><p>Raqamingizni qoldiring, biz bog\'lanamiz.</p></div><form novalidate>' +
      '<div class="tu-2"><label>Ismingiz<input name="ism" autocomplete="name" required><em hidden>Ismingizni yozing.</em></label><label>Telefon yoki Telegram<input name="aloqa" autocomplete="tel" required><em hidden>Telefon raqam yoki Telegram nomini yozing.</em></label></div><button class="tu-b" type="submit">Yuborish ' + ((window.RonnaYangi || {}).ok || '') + '</button><p class="tu-xb" role="status"></p></form>';
    f = h.querySelector('form'); yoz(R[0] || 'Boshqa');
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null; ['ism', 'aloqa'].forEach(function (k) { var i = f[k], ok = i.value.trim().length > 1; i.setAttribute('aria-invalid', !ok); i.nextElementSibling.hidden = ok; if (!ok && !bad) bad = i; }); if (bad) { bad.focus(); return; }
      var x = f.querySelector('.tu-xb'); if (!A.manzil) { x.textContent = 'Bu namuna: ariza hali ulanmagan, hech qayerga yuborilmadi.'; return; }
      fetch(A.manzil, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nima: nom, ism: f.ism.value, aloqa: f.aloqa.value }) }).then(function (r) { if (!r.ok) throw 0; x.textContent = "Ariza yuborildi. Siz bilan bog'lanamiz."; }).catch(function () { x.textContent = "Yuborilmadi. Internetni tekshirib, qayta bosing."; });
    });
  }
  function yoz(s) { nom = s; }   // the kind the visitor was looking at goes with the order
  // chosen from outside: a product of the page, or a name from the "boshqa tizimlar" list (then it becomes a choice of its own)
  function tanla(s) {
    if (f) yoz(s);
  }
})();
