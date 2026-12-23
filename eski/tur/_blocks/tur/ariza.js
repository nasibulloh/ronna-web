/* Ronna block: tur/ariza. The order form at the end of a service page. The product the visitor looked at is already chosen.
   RonnaTur.ariza.manzil = '' : nothing is sent anywhere yet. When the owner gives an address, set it here (one place) and the form posts JSON to it. */
(function () {
  'use strict';
  var T = window.RonnaTur = window.RonnaTur || {}, esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var A = T.ariza = { manzil: '', mount: mount, tanla: tanla }, host, f, nom = '';
  function mount(h, R) {
    host = h; h.innerHTML = '<div class="tu-amt"><h2 id="tu-ah"><span></span> kerakmi?</h2><p>Qanday ishlayotganingizni yozing. Tizimni ishingizga moslab taklif qilamiz.</p></div><form novalidate><fieldset><legend>Nima kerak?</legend><div class="tu-tg">' + R.concat(['Boshqa']).map(function (x, i) { return '<label><input type="radio" name="nima" value="' + esc(x) + '"' + (i ? '' : ' checked') + '><span>' + esc(x) + '</span></label>'; }).join('') + '</div></fieldset>' +
      '<div class="tu-2"><label>Ismingiz<input name="ism" autocomplete="name" required><em hidden>Ismingizni yozing.</em></label><label>Telefon yoki Telegram<input name="aloqa" autocomplete="tel" required><em hidden>Telefon raqam yoki Telegram nomini yozing.</em></label></div><label>Vazifangiz<textarea name="vazifa" rows="3" placeholder="Masalan: 40 xodimimiz bor, oylik Excelda hisoblanadi"></textarea></label><button class="tu-b" type="submit">Arizani yuborish</button><p class="tu-xb" role="status"></p></form>';
    f = h.querySelector('form'); f.addEventListener('change', function (e) { if (e.target.name === 'nima') yoz(e.target.value); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null; ['ism', 'aloqa'].forEach(function (k) { var i = f[k], ok = i.value.trim().length > 1; i.setAttribute('aria-invalid', !ok); i.nextElementSibling.hidden = ok; if (!ok && !bad) bad = i; }); if (bad) { bad.focus(); return; }
      var x = f.querySelector('.tu-xb'); if (!A.manzil) { x.textContent = 'Bu namuna: ariza hali ulanmagan, hech qayerga yuborilmadi.'; return; }
      fetch(A.manzil, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nima: nom, ism: f.ism.value, aloqa: f.aloqa.value, vazifa: f.vazifa.value }) }).then(function (r) { if (!r.ok) throw 0; x.textContent = "Ariza yuborildi. Siz bilan bog'lanamiz."; }).catch(function () { x.textContent = "Yuborilmadi. Internetni tekshirib, qayta bosing."; });
    });
  }
  function yoz(s) { nom = s; host.querySelector('h2 span').textContent = s === 'Boshqa' ? 'Boshqa tizim' : s; }
  // chosen from outside: a product of the page, or a name from the "boshqa tizimlar" list (then it becomes a choice of its own)
  function tanla(s) {
    if (!f) return; var R = [].slice.call(f.querySelectorAll('[name=nima]')), r = R.filter(function (x) { return x.value === s; })[0];
    if (!r) { var l = f.querySelector('.tu-tg .yana') || document.createElement('label'); l.className = 'yana'; l.innerHTML = '<input type="radio" name="nima" value="' + esc(s) + '"><span>' + esc(s) + '</span>'; f.querySelector('.tu-tg').insertBefore(l, R[R.length - 1].parentNode); r = l.firstChild; }
    r.checked = true; yoz(s);
  }
})();
