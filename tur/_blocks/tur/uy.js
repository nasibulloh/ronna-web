/* Ronna block: tur/uy (2026-12-23). The home shows every service type as a small living copy of its own page. Nothing is drawn twice:
   the drawing of the page plays by itself inside the sheet (RonnaTur.kichik). Files of a page are fetched only when its sheet comes near.
   RonnaTur.uyga(host, 'erp') -> { play, pause, destroy }        same contract as RonnaEkran.mount, so the deck and almashuv blocks need no change
   RonnaTur.royxat()          -> list for RonnaBody (blockOpts.list): one entry per type
   RonnaTur.manzil('erp', 'hr') -> address of the page           RonnaTur.och('erp', 'hr', host): opens it, the sheet grows into the page */
(function () {
  'use strict';
  var T = window.RonnaTur = window.RonnaTur || {}, SELF = document.currentScript.src, LIVE = /\/ronna-web\//.test(location.pathname), IKKI = /iplar-ronna-2\//.test(location.pathname);
  // on the live site the pages keep their files in /ronna-web/tur/_blocks/, in the sources everything is in /_blocks/
  var BASE = LIVE ? new URL('../tur/_blocks/', location.href).href : new URL('../', SELF).href, kut = {};
  function css(f) { return new Promise(function (ok) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + f + '.css'; l.onload = l.onerror = ok; document.head.appendChild(l); }); }
  function js(f) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = BASE + f + '.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function bir(f) { if (kut[f]) return kut[f]; var c = /malumot|sahna/.test(f) ? Promise.resolve() : css(f); return kut[f] = Promise.all([c, js(f)]); }
  T.yukla = function (id) { return ['tur/qism'].concat(T.fayl[id]).reduce(function (p, f) { return p.then(function () { return bir(f); }); }, Promise.resolve()); };   // one after another: later files use the earlier ones
  T.uyga = function (L, id) {
    var h = document.createElement('div'), im = new Image(), D = null, want = false, dead = false; h.className = 'tu-uy'; h.setAttribute('data-tur', id); im.src = BASE + 'tur/afisha/' + id + '.webp'; im.alt = ''; h.appendChild(im); L.appendChild(h);
    T.yukla(id).then(function () { if (dead) return; D = T.kichik(h, id, { m: T.matn[id].uy }); h.classList.add('jonli'); if (want) D.play(); }, function () { console.warn('RonnaTur.uyga: files of', id, 'not loaded; the picture stays'); });
    return { play: function () { want = true; if (D) D.play(); }, pause: function () { want = false; if (D) D.pause(); }, destroy: function () { dead = true; if (D) D.destroy(); h.remove(); } };
  };
  T.manzil = function (id, m) { return (LIVE ? '../tur/' : new URL('../../tur/', SELF).href) + id + '/' + (IKKI ? '?u=2' : '') + (m ? '#' + m : ''); };
  T.och = function (id, m, h) { if (h) h.style.viewTransitionName = 'tu-rasm'; location.href = T.manzil(id, m); };
  addEventListener('pageshow', function () { [].forEach.call(document.querySelectorAll('.tu-uy'), function (h) { h.style.viewTransitionName = ''; }); });
  T.royxat = function () { return T.tartib.map(function (id) { var d = T.matn[id]; return { id: 'tur-' + id, title: d.nom, short: d.qisqa, en: d.en, lead: d.lead, tag: 'AI', items: [], ekran: 'tur-' + id, eg: '', tur: d.mahsulotlar.map(function (p) { return [p.id, p.nom]; }) }; }); };
})();
