/* opening words from the shared copy (one text for every design); the markup above is the same text as a fallback */
(() => {
  const C = window.RonnaCopy; if (!C) return;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const split = h => { const w = h.trim().split(/\s+/), last = w.pop(); return [w.join(' '), last]; };   // last word in red
  const btn = (a, [t, href]) => { if (!a) return; a.setAttribute('href', href); a.lastChild.textContent = t; };
  document.title = C.title; const md = document.querySelector('meta[name=description]'); if (md) md.content = C.description;
  const nav = document.querySelector('#hdr nav'); if (nav && C.nav) nav.innerHTML = C.nav.map(([t, h]) => `<a href="${esc(h)}">${esc(t)}</a>`).join('');
  btn(document.querySelector('#hdr .btn'), C.cta.main);
  const h0 = C.hero[0], [a0, b0] = split(h0.h);
  document.querySelector('#p0 [data-copy=h]').innerHTML = `${esc(a0)} <em>${esc(b0)}</em>`;
  document.querySelector('#p0 [data-copy=s]').textContent = h0.s;
  btn(document.querySelector('#p0 [data-copy=main]'), C.cta.main); btn(document.querySelector('#p0 [data-copy=second]'), C.cta.second);
  document.querySelectorAll('#story [data-scene]').forEach(el => {
    const sc = C.hero[+el.dataset.scene]; if (!sc) return; const [a, b] = split(sc.h), h = el.querySelector('.hl');
    h.innerHTML = h.classList.contains('fin-h') ? `<span class="ln">${esc(a)} <em>${esc(b)}</em></span>` : `<span class="ln">${esc(a)}</span><span class="ln"><em>${esc(b)}</em></span>`;
    el.querySelector('.sub').textContent = sc.s;
    const cta = el.querySelector('[data-copy=main]'); if (cta) { cta.hidden = !sc.cta; btn(cta, C.cta.main); }
  });
})();
