/* Ronna service view (level 2 and deeper): one implementation for every block (deck, ring, list) and the body.
   window.RonnaCategory = {
     open(id, { theme:'light'|'dark', section:'<section id>', item:'<item id>', from: element, y: scrollY to restore })
     close()
     isOpen()
   }
   Levels (BLOCKS-BRIEF, services only): service -> its parts (catalog `sections`: title + line) -> solutions -> the chosen
   solution (picture or live scene, what it includes, "Taklif so'rash" with that solution prefilled).
   A service with one part skips the parts level. Breadcrumb on top; "Orqaga", Esc and the browser Back go one level up.
   Address: #yonalish/<service>[/<part>][/<solution>]. Old or unknown addresses (e.g. #yonalish/fin) are cleared quietly.
   Shown: title, `en` (small professional name), lead / line, `eg` ("Masalan: ..."), `ex`. Never `term` (search only).
   Desktop: content left, sticky stage right (picture first, then the chosen solution). Phones: one column, the chosen
   solution card opens downward. Focus is trapped by the modal dialog and restored to the opener; page scroll is locked.
   Needs window.RonnaCatalog and window.RonnaGroups (media: picture from RonnaPics, else live scene). */
(function () {
  'use strict';
  if (window.RonnaCategory) return;

  var ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var BACK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>';
  var X = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
  var PREFIX = '#yonalish/';
  var mq = window.matchMedia ? matchMedia('(max-width: 820px)') : { matches: false };
  var rmq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nb(s) { return String(s || '').replace(/ va /g, ' va\u00a0'); }   // 'va' stays with the next word
  function cat() { return window.RonnaCatalog; }
  function G() { return window.RonnaGroups; }
  function byId(id) { var C = cat(); return C && C.groups.filter(function (g) { return g.id === id; })[0]; }
  function seq() {        // previous / next follow the landing order, then the rest of the catalog
    var C = cat(), L = C.landing || {}, ids = (L.main || []).concat(L.more || []);
    (C.order || C.groups.map(function (g) { return g.id; })).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    return ids.map(byId).filter(Boolean);
  }
  function itemOf(g, id) { return g.items.filter(function (it) { return it.id === id; })[0] || null; }
  function partsOf(g) {
    if (g.sections && g.sections.length) return g.sections.map(function (s, k) {
      return { id: s.id || ('b' + k), title: s.title || '', line: s.line || '', items: (s.items || []).map(function (x) { return typeof x === 'string' ? itemOf(g, x) : x; }).filter(Boolean) };
    }).filter(function (s) { return s.items.length; });
    return [{ id: 'all', title: '', line: '', items: g.items }];
  }
  // #yonalish/<service>[/<part>][/<solution>] -> { g, part, it } or null; also reads the old #yonalish/<service>/<solution>
  function parse(h) {
    if (!h || h.indexOf(PREFIX) !== 0 || !cat()) return null;
    var p = h.slice(PREFIX.length).split('/').filter(Boolean), g = byId(p[0]); if (!g) return null;
    var parts = partsOf(g), multi = parts.length > 1, part = null, it = null;
    var partById = function (id) { return parts.filter(function (s) { return s.id === id; })[0] || null; };
    if (p[1]) { part = multi ? partById(p[1]) : null; if (!part) it = itemOf(g, p[1]); }
    if (p[2] && !it) it = itemOf(g, p[2]);
    if (it && !part) part = parts.filter(function (s) { return s.items.indexOf(it) >= 0; })[0] || parts[0];
    return { g: g, part: part, it: it };
  }

  var dlg = null, g = null, part = null, it = null, opener = null, y0 = 0, stack = 0, skipPop = 0, media = null, uid = 'rcv' + Math.random().toString(36).slice(2, 7);

  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'rcv rn';
    dlg.setAttribute('aria-labelledby', uid + '-h');
    dlg.innerHTML =
      '<div class="rcv__bar">' +
        '<button type="button" class="rcv__back">' + BACK + '<span>Orqaga</span></button>' +
        '<nav class="rcv__crumbs" aria-label="Siz shu yerdasiz"><ol></ol></nav>' +
        '<button type="button" class="rcv__x" aria-label="Yopish">' + X + '</button>' +
      '</div>' +
      '<div class="rcv__grid">' +
        '<div class="rcv__main">' +
          '<header class="rcv__hero"><p class="rcv__eb"></p><h2 class="rcv__h" id="' + uid + '-h" tabindex="-1"></h2><p class="rcv__en"></p>' +
            '<p class="rcv__lead"></p><p class="rcv__eg"></p><p class="rcv__page"></p></header>' +
          '<div class="rcv__slot rcv__slot--top"></div>' +
          '<div class="rcv__secs"></div>' +
          '<nav class="rcv__nav" aria-label="Boshqa xizmatlar"></nav>' +
        '</div>' +
        '<aside class="rcv__side"><div class="rcv__stage">' +
          '<div class="rcv__media"></div>' +
          '<div class="rcv__info" aria-live="polite">' +
            '<p class="rcv__k"></p><h3 class="rcv__st"></h3><p class="rcv__sl"></p><p class="rcv__exh">Ichiga nimalar kiradi</p><ul class="rcv__ex"></ul>' +
            '<a class="rn-btn rn-btn--primary rcv__cta" href="#aloqa">Loyihani boshlash <span class="rn-ar">' + ARROW + '</span></a>' +
          '</div>' +
        '</div></aside>' +
      '</div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', onClick);
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); up(); });   // Esc: one level up
    dlg.addEventListener('keydown', onKey);
    mq.addEventListener ? mq.addEventListener('change', place) : mq.addListener(place);
  }
  function $(s) { return dlg.querySelector(s); }
  function text(sel, v) { var el = $(sel); el.textContent = v || ''; el.hidden = !v; }

  function multi() { return partsOf(g).length > 1; }
  function level() { return multi() && !part ? 'service' : 'part'; }
  function address() { return PREFIX + g.id + (multi() && part ? '/' + part.id : '') + (it ? '/' + it.id : ''); }

  // draw the service (or one of its parts); keeps the chosen solution when given
  function render(group, partId, itemId) {
    g = group; it = null;
    var parts = partsOf(g), many = parts.length > 1;
    part = many ? (parts.filter(function (s) { return s.id === partId; })[0] || null) : parts[0];
    var x0 = itemId ? itemOf(g, itemId) : null;
    if (x0 && (!part || part.items.indexOf(x0) < 0)) part = parts.filter(function (s) { return s.items.indexOf(x0) >= 0; })[0] || part;
    var atPart = many && part;
    // breadcrumb: Xizmatlar > service [> part]
    var crumbs = '<li><button type="button" data-crumb="top">Xizmatlar</button></li>' +
      (atPart ? '<li><button type="button" data-crumb="service">' + esc(g.short || g.title) + '</button></li><li aria-current="page">' + esc(part.title) + '</li>'
              : '<li aria-current="page">' + esc(g.short || g.title) + '</li>');
    $('.rcv__crumbs ol').innerHTML = crumbs;
    // the heading: the service, or the part inside it
    text('.rcv__eb', atPart ? (g.short || g.title) : 'Xizmat');
    $('.rcv__h').textContent = nb(atPart ? part.title : g.title);
    var head = atPart ? part.title : g.title;
    $('.rcv__h').style.setProperty('--lw', head.split(/\s+/).reduce(function (m, w) { return Math.max(m, w.length); }, 4));
    $('.rcv__h').classList.toggle('is-part', !!atPart);
    text('.rcv__en', atPart ? '' : g.en);
    text('.rcv__lead', atPart ? part.line : g.lead);
    var eg = $('.rcv__eg'); eg.innerHTML = !atPart && g.eg ? '<b>Masalan:</b> ' + esc(g.eg) : ''; eg.hidden = atPart || !g.eg;
    var page = $('.rcv__page');
    page.innerHTML = g.page && !atPart ? '<a class="rcv__pagelink" href="' + esc(g.page) + '">' + esc(g.short || g.title) + ': to\'liq sahifa <span class="rn-ar">' + ARROW + '</span></a>' : '';
    page.hidden = !(g.page && !atPart);
    var stg = $('.rcv__stage'); if (stg && $('.rcv__secs').contains(stg)) $('.rcv__slot--top').appendChild(stg);   // keep the stage out of the cards being replaced
    // the cards: the parts of a service, or the solutions of a part
    var cards;
    if (many && !part) {
      cards = '<p class="rcv__sh">Bo\'limlar</p><ul class="rcv__cards rcv__cards--parts">' + parts.map(function (s) {
        return '<li class="rcv__li"><button type="button" class="rcv__card rcv__card--part" data-part="' + esc(s.id) + '">' +
          '<span class="rcv__ct">' + esc(nb(s.title)) + '</span>' + (s.line ? '<span class="rcv__cl">' + esc(s.line) + '</span>' : '') +
          '<span class="rcv__cs">' + s.items.slice(0, 3).map(function (x) { return esc(x.title); }).join(' · ') + (s.items.length > 3 ? ' …' : '') + '</span>' +
          '<span class="rcv__go" aria-hidden="true">' + ARROW + '</span></button></li>';
      }).join('') + '</ul>';
    } else {
      cards = '<p class="rcv__sh">Yechimlar</p><ul class="rcv__cards">' + part.items.map(function (x) {
        return '<li class="rcv__li"><button type="button" class="rcv__card" data-item="' + esc(x.id) + '" aria-pressed="false">' +
          '<span class="rcv__ct">' + esc(nb(x.title)) + '</span><span class="rcv__cl">' + esc(x.line || '') + '</span>' +
          '<span class="rcv__go" aria-hidden="true">' + ARROW + '</span></button></li>';
      }).join('') + '</ul>';
    }
    $('.rcv__secs').innerHTML = cards;
    var list = seq(), i = list.indexOf(g), prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
    $('.rcv__nav').innerHTML = list.length > 1 ?
      '<button type="button" class="rcv__to rcv__to--prev" data-to="' + esc(prev.id) + '"><small>' + BACK + 'Oldingi xizmat</small><span>' + esc(nb(prev.title)) + '</span></button>' +
      '<button type="button" class="rcv__to rcv__to--next" data-to="' + esc(next.id) + '"><small>Keyingi xizmat' + ARROW + '</small><span>' + esc(nb(next.title)) + '</span></button>' : '';
    if (!media) media = G().media($('.rcv__media'), { lazy: false, sizes: '(max-width: 820px) 100vw, 58vw', start: .3 });
    pick(x0 && part && part.items.indexOf(x0) >= 0 ? x0 : null, false);
    dlg.scrollTop = 0;
  }

  // the stage: nothing chosen = the service picture and one hint; a solution = its picture or scene, line, what it includes, order
  function pick(x, animate) {
    it = x;
    [].forEach.call(dlg.querySelectorAll('.rcv__card[data-item]'), function (b) { var on = !!x && b.getAttribute('data-item') === x.id; b.setAttribute('aria-pressed', String(on)); b.parentNode.classList.toggle('is-on', on); });
    var first = (part || partsOf(g)[0]).items[0] || g.items[0] || {};
    $('.rcv__stage').classList.toggle('is-empty', !x);
    $('.rcv__k').textContent = x ? 'Yechim' : '';
    $('.rcv__st').textContent = x ? nb(x.title) : '';
    $('.rcv__sl').textContent = x ? (x.line || '') : (level() === 'service' ? "Bo'limni tanlang: uning yechimlari shu yerda ochiladi." : 'Yechimni tanlang: namunasi va ichiga nimalar kirishi shu yerda.');
    var ex = x && x.ex && x.ex.length ? x.ex : [];
    $('.rcv__ex').innerHTML = ex.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('');
    $('.rcv__ex').hidden = $('.rcv__exh').hidden = !ex.length;
    var cta = $('.rcv__cta');
    cta.setAttribute('data-xizmat', G().tagOf(g, x));
    cta.setAttribute('data-note', x ? x.title : g.title);
    media.show(x ? { pic: G().picKey(g, x), scene: x.scene, label: x.title } : { pic: g.id, scene: (!part && g.scene) || first.scene, label: g.title }, animate && !rmq.matches);
    media.play();
    place();
    var h = address();
    if (location.hash !== h) history.replaceState(history.state, '', h);
  }
  // phones: the stage sits under the chosen card (or above the cards until one is chosen)
  function place() {
    if (!dlg || !g) return;
    var st = $('.rcv__stage'), host;
    if (mq.matches) {
      var li = it && dlg.querySelector('.rcv__card[data-item="' + it.id + '"]');
      host = li ? li.parentNode : $('.rcv__slot--top');
    } else host = $('.rcv__side');
    if (st.parentNode !== host) host.appendChild(st);
  }

  // one level deeper (a part) gets its own history entry, so the browser Back also goes one level up
  function enterPart(id) {
    history.pushState({ rcv: 1 }, '', PREFIX + g.id + '/' + id); stack++;
    render(g, id, null);
    $('.rcv__h').focus({ preventScroll: true });
  }
  function toService() {
    if (stack > 1) { history.back(); return; }       // popstate draws the service level
    render(g, null, null); history.replaceState(history.state, '', address());
    $('.rcv__h').focus({ preventScroll: true });
  }
  // "Orqaga" / Esc: chosen solution -> its part -> the service -> closed
  function up() {
    if (it) { var b = dlg.querySelector('.rcv__card[data-item="' + it.id + '"]'); pick(null, true); if (b) b.focus({ preventScroll: true }); return; }
    if (level() === 'part' && multi()) { var pid = part.id; toService(); setTimeout(function () { var c = dlg.querySelector('.rcv__card[data-part="' + pid + '"]'); if (c) c.focus({ preventScroll: true }); }, 0); return; }
    close();
  }

  function onClick(e) {
    var t = e.target;
    if (t === dlg) return;                                            // the backdrop area is the dialog itself: ignore
    if (t.closest('.rcv__back')) { up(); return; }
    if (t.closest('.rcv__x')) { close(); return; }
    var cr = t.closest('[data-crumb]');
    if (cr) { if (cr.getAttribute('data-crumb') === 'top') close(); else toService(); return; }
    var pc = t.closest('[data-part]');
    if (pc) { enterPart(pc.getAttribute('data-part')); return; }
    var card = t.closest('.rcv__card[data-item]');
    if (card) {
      var x = itemOf(g, card.getAttribute('data-item'));
      if (x === it && mq.matches) { pick(null, true); return; }      // phones: tapping the open card folds it
      pick(x, true);
      if (mq.matches) { var st = $('.rcv__stage'); setTimeout(function () { card.scrollIntoView({ block: 'start', behavior: rmq.matches ? 'auto' : 'smooth' }); }, 30); }
      return;
    }
    var to = t.closest('[data-to]');
    if (to) { var ng = byId(to.getAttribute('data-to')); if (ng) { render(ng, null, null); history.replaceState(history.state, '', address()); $('.rcv__h').focus({ preventScroll: true }); } return; }
    var cta = t.closest('.rcv__cta');
    if (cta) {
      e.preventDefault(); e.stopPropagation();
      var tag = cta.getAttribute('data-xizmat'), note = cta.getAttribute('data-note');
      close({ keepScroll: true, then: function () {
        if (typeof window.prefillAriza === 'function') window.prefillAriza(tag, note);
        else { var f = document.getElementById('aloqa'); if (f) f.scrollIntoView({ behavior: rmq.matches ? 'auto' : 'smooth' }); }
        document.dispatchEvent(new CustomEvent('ronna:ariza', { detail: { xizmat: tag, note: note } }));
      } });
    }
  }
  // arrow keys move between the cards
  function onKey(e) {
    var card = e.target.closest && e.target.closest('.rcv__card');
    if (!card) return;
    var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    var all = [].slice.call(dlg.querySelectorAll('.rcv__secs .rcv__card'));
    all[(all.indexOf(card) + d + all.length) % all.length].focus();
  }

  function lock(on, y) {
    var de = document.documentElement;
    if (on) { y0 = y != null ? y : window.scrollY; de.classList.add('rcv-lock'); }
    else { de.classList.remove('rcv-lock'); }
  }

  function open(id, o) {
    o = o || {};
    var group = byId(id); if (!group || !window.RonnaGroups) return false;
    if (!dlg) build();
    if (shutting) shutting();                                         // a close still animating ends now
    dlg.setAttribute('data-theme', o.theme === 'dark' ? 'dark' : 'light');
    var was = dlg.open;
    if (!was) {
      opener = o.from || document.activeElement;
      if (o.y == null) window.scrollTo({ top: window.scrollY, behavior: 'instant' });   // stop a running smooth scroll
      lock(true, o.y);
      dlg.showModal();
      if (!o.fromHash) { history.pushState({ rcv: 1 }, '', PREFIX + id); stack = 1; } else stack = 0;
    }
    render(group, o.section || null, o.item || null);
    history.replaceState(history.state, '', address());
    // in: rises and fades in (300 ms); out: sinks back and fades (220 ms); none with reduced motion
    if (!was && !rmq.matches && dlg.animate) dlg.animate([{ opacity: 0, transform: 'translateY(28px) scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
    $('.rcv__h').focus({ preventScroll: true });
    return true;
  }

  var shutting = null;
  function close(o) {
    o = o || {};
    if (!dlg || !dlg.open || shutting) return;
    if (media) media.pause();
    lock(false);
    if (!o.keepScroll) window.scrollTo(0, y0);
    var f = opener; opener = null;
    var done = function () {                      // the dialog leaves the top layer; focus can go back to the page
      if (!shutting) return;
      shutting = null; if (anim) anim.cancel();
      dlg.close(); dlg.classList.remove('is-out');
      if (f && f.focus && document.contains(f) && !o.keepScroll) f.focus({ preventScroll: true });
      if (o.then) o.then();
    };
    shutting = done;
    var anim = !rmq.matches && dlg.animate ? dlg.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.97)' }], { duration: 220, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }) : null;
    if (anim) { dlg.classList.add('is-out'); anim.onfinish = done; } else done();
    var n = stack; stack = 0;
    if (o.fromPop) return;
    // ordering keeps the page where prefillAriza scrolled it: no history traversal (it could restore the old scroll)
    if (n > 0 && !o.keepScroll) { skipPop++; history.go(-n); }
    else history.replaceState(null, '', location.pathname + location.search);
  }

  function fromHash() {
    if (location.hash.indexOf(PREFIX) !== 0) { if (dlg && dlg.open) close({ fromPop: true }); return; }
    if (!cat() || !window.RonnaGroups) return;
    var s = parse(location.hash);
    if (!s) {                                                          // an old or unknown address: no view, a clean URL, the page stays
      if (dlg && dlg.open) close({ fromPop: true });
      history.replaceState(null, '', location.pathname + location.search);
      return;
    }
    if (dlg && dlg.open) { if (stack > 0) stack--; render(s.g, s.part && multiOf(s.g) ? s.part.id : null, s.it && s.it.id); return; }
    open(s.g.id, { section: s.part && multiOf(s.g) ? s.part.id : null, item: s.it && s.it.id, fromHash: true, theme: G().themeOf(document.querySelector('[data-block], .rb-deck, .rb-ring, .rb-list') || document.body) });
  }
  function multiOf(group) { return partsOf(group).length > 1; }
  window.addEventListener('popstate', function () { if (skipPop) { skipPop--; return; } fromHash(); });

  // deep link: open once the catalog and the shared helpers are there
  function boot(n) {
    if (location.hash.indexOf(PREFIX) !== 0) return;
    if (cat() && window.RonnaGroups) { fromHash(); return; }
    if (n < 80) setTimeout(function () { boot(n + 1); }, 100);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { boot(0); }); else boot(0);

  window.RonnaCategory = { open: open, close: function () { close(); }, isOpen: function () { return !!(dlg && dlg.open && !shutting); }, version: '2.0.0' };
})();
