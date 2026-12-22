/* opening text comes from the shared RonnaCopy (./_blocks/shared/copy.js): same words in every design */
(() => {
  const C = window.RonnaCopy; if (!C) return;
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  document.title = C.title;
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = C.description;
  const nav = document.querySelector('.rn-nav__links'); if (nav) nav.innerHTML = C.nav.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join('');
  const hb = document.querySelector('.hdr-r .rn-btn--primary'); if (hb) { hb.href = C.cta.main[1]; hb.innerHTML = `${esc(C.cta.main[0])} <span class="rn-ar">→</span>`; }
  const acts = `<a class="rn-btn rn-btn--primary rn-btn--lg" href="${C.cta.main[1]}">${esc(C.cta.main[0])} <span class="rn-ar">→</span></a><a class="rn-btn rn-btn--outline rn-btn--lg" href="${C.cta.second[1]}">${esc(C.cta.second[0])}</a>`;
  // the 4 scenes in order: data-s 0..3 (scene 3 is the light-born card)
  document.querySelectorAll('#story [data-s]').forEach(el => {
    const sc = C.hero[+el.dataset.s]; if (!sc) return;
    const h = el.querySelector('[data-copy-h]'), s = el.querySelector('[data-copy-s]');
    const w = sc.h.split(' '), last = w.pop();
    if (h.hasAttribute('data-words')) {   // the card types its words one by one
      el.setAttribute('aria-label', sc.h + ' ' + sc.s); h.setAttribute('aria-hidden', 'true');
      h.innerHTML = w.map(x => `<span class="w">${esc(x)}</span>`).join(' ') + ` <em><span class="w">${esc(last)}</span></em>`;
    } else h.innerHTML = (w.length ? esc(w.join(' ')) + ' ' : '') + `<em>${esc(last)}</em>`;
    s.textContent = sc.s;
    let a = el.querySelector('[data-copy-cta]');
    if (!a && sc.cta) { a = document.createElement('div'); a.className = 'acts'; a.setAttribute('data-copy-cta', ''); s.after(a); }
    if (a) a.innerHTML = acts;
  });
})();
