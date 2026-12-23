/* Ronna block: ring — the catalog's categories on a CSS-3D carousel ("Kategoriyalar on scroll").
   Turns with scroll (both ways, spring with slight overshoot), drag, keys, tabs.
   Open-ended (BLOCKS-BRIEF "OPEN-ENDED CATEGORIES"): only a few cards exist in the DOM at once (a pool); as the ring turns,
   the cards that leave the back are refilled with the next categories, so any number of groups works.
   TWO LEVELS (BLOCKS-BRIEF): level 1 only. One stop per broad category (landing.main): large picture (RonnaPics[group.id], else
   a live scene), big title, one sentence and "Ichiga kirish", which opens level 2 (../shared/category-view.js, RonnaCategory)
   at #yonalish/<id>. Below the ring: the small closing card "Boshqa g'oya" (RonnaGroups.closing).
   API: RonnaBlocks.ring.mount(rootEl, opts) -> { destroy, goTo(i | groupId), warm() }
   opts: { theme:'light'|'dark', catalog?, order? (custom sequence), main?, rest? (false hides the closing card),
           onCta(tag, note), allHref (a URL shows a 'Hamma yechimlar' link; none by default), scroll:true, perCard:.38 (screens per card), overview (false: no list of all categories above the ring),
           scenes:true, jump (false hides the skip button), eyebrow, heading, label }
   Data: window.RonnaCatalog (../catalog/catalog.js). Shared: ../shared/groups.js + .css (loaded if missing).
   Pictures: window.RonnaPics through RonnaGroups.media; the live scene (RonnaScenes, ../scenes/) is the fallback. Only the front card plays.
   CTA (closing card, and level 2): [data-xizmat]=tag, data-note -> window.prefillAriza(tag, note) and a bubbling 'ronna:ariza' event. */
(function () {
  'use strict';
  var SRC = (document.currentScript && document.currentScript.src) || location.href;
  var POOL = 5;                                         // cards in the DOM at once: front, two each side

  function pad(k) { return (k < 10 ? '0' : '') + k; }
  var ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var ARROW_L = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg>';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* load scripts once (catalog, shared helpers, scene library) */
  var cache = {};
  function loadJS(rel) {
    var src = new URL(rel, SRC).href;
    if (cache[src]) return cache[src];
    cache[src] = new Promise(function (res) {
      var s = document.querySelector('script[src="' + src + '"]');
      if (!s) { s = document.createElement('script'); s.src = src; s.async = true; document.head.appendChild(s); }
      s.addEventListener('load', function () { res(true); });
      s.addEventListener('error', function () { console.warn('[ring] not found', src); res(false); });
      setTimeout(function () { res(false); }, 8000);
    });
    return cache[src];
  }
  function loadCSS(rel) {
    var href = new URL(rel, SRC).href;
    if (!document.querySelector('link[href="' + href + '"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); }
  }
  function needs(opts) {
    var jobs = [];
    if (!opts.catalog && !(window.RonnaCatalog && window.RonnaCatalog.groups)) jobs.push(loadJS('../catalog/catalog.js'));
    if (!window.RonnaGroups) { loadCSS('../shared/groups.css'); jobs.push(loadJS('../shared/groups.js')); }
    return jobs;
  }

  function mount(root, opts) {
    opts = opts || {};
    var jobs = needs(opts);
    if (!jobs.length) return mountNow(root, opts);
    var real = null, gone = false, want = null;
    Promise.all(jobs).then(function () {
      if (gone || !window.RonnaGroups || !(opts.catalog || window.RonnaCatalog)) return;
      real = mountNow(root, opts);
      if (want != null) real.goTo(want);
    });
    return {
      destroy: function () { gone = true; if (real) real.destroy(); },
      goTo: function (k) { if (real) real.goTo(k); else want = k; },
      warm: function () { if (real) real.warm(); }
    };
  }

  function mountNow(root, opts) {
    var G = window.RonnaGroups;
    var P = G.plan({ catalog: opts.catalog, order: opts.order, main: opts.main, rest: opts.rest });
    var items = P.seq, n = items.length, STOPS = G.stops(P), S = STOPS.length;
    if (!n) { console.warn('[ring] catalog has no groups'); return { destroy: function () {}, goTo: function () {}, warm: function () {} }; }
    var allHref = opts.allHref || '';   // no link by default: the solutions page does not exist yet
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var useScroll = opts.scroll !== false && !reduce;
    var sec = root, slot = null, orig = null;
    if (!root.classList.contains('rb-ring')) {
      slot = root; sec = document.createElement('section'); sec.className = 'rb-ring';
      root.replaceWith(sec);
    } else orig = root.innerHTML;
    sec.classList.add('rn');
    if (opts.theme) sec.setAttribute('data-theme', opts.theme);
    if (!useScroll) sec.classList.add('is-static');
    sec.setAttribute('aria-roledescription', 'karusel');
    sec.setAttribute('aria-label', opts.label || 'Xizmatlar');
    var uid = 'rbr' + Math.random().toString(36).slice(2, 7);

    var ovOn = opts.overview !== false;   // INFORMATION FIRST: the heading and every category name come first, above the ring
    sec.innerHTML = (ovOn ? '<div class="rb-ring__ovw"></div>' : '') +
      '<div class="rb-ring__track"><div class="rb-ring__stage">' +
      '<div class="rb-ring__word" aria-hidden="true">' + items.map(function (g) { var w = G.word(g); return '<span style="--len:' + Math.max(3, w.length) + '">' + esc(w) + '</span>'; }).join('') + '</div>' +
      '<div class="rb-ring__arc" aria-hidden="true"><i class="rb-ring__seg"></i></div>' +
      '<header class="rb-ring__head"><div' + (ovOn ? ' hidden' : '') + '><p class="rn-eyebrow">' + esc(opts.eyebrow || 'Xizmatlar') + '</p><h2>' + esc(opts.heading || 'Nima qilamiz') + '</h2></div>' +
      '<div class="rb-ring__meta">' + (allHref ? '<a class="rb-ring__all" href="' + esc(allHref) + '">Hamma yechimlar <span aria-hidden="true">→</span></a>' : '') +
      '</div></header>' +
      '<div class="rb-ring__view" tabindex="0" aria-label="Xizmatlar karuseli: chap va o\'ng tugmalari bilan almashtiring"><i class="rb-ring__floor" aria-hidden="true"></i><div class="rb-ring__ring">' +
      new Array(POOL + 1).join('x').split('').map(function (_, j) {
        return '<article class="rb-ring__card" role="group" aria-roledescription="slayd" data-j="' + j + '" id="' + uid + '-c' + j + '">' +
          '<div class="rb-ring__scene"><div class="rb-ring__sw"></div></div>' +
          '<div class="rb-ring__info"></div>' +
          '<span class="rb-ring__clip" aria-hidden="true"><i class="rb-ring__shade"></i></span></article>';
      }).join('') + '</div></div>' +
      '<nav class="rb-ring__nav" aria-label="Xizmatni tanlang"><span class="rb-ring__hint" aria-hidden="true">Aylantiring yoki suring</span>' +
      '<button class="rb-ring__step" type="button" aria-label="Oldingi xizmat" data-go="-1">' + ARROW_L + '</button>' +
      '<div class="rb-ring__tabs" role="tablist">' + items.map(function (g, i) {
        return '<button class="rb-ring__tab" type="button" role="tab" data-to="' + i + '">' + esc(G.short(g)) + '</button>';
      }).join('') + (P.rest.length && opts.rest !== false ? '<button class="rb-ring__tab rb-ring__tab--more" type="button" data-more="1">Boshqa g\'oya</button>' : '') + '</div>' +
      '<button class="rb-ring__step" type="button" aria-label="Keyingi xizmat" data-go="1">' + ARROW + '</button></nav>' +
      '<p class="rb-ring__sr" aria-live="polite"></p>' +
      '</div></div><div class="rb-ring__rest"></div>';

    var Q = function (s) { return sec.querySelector(s); };
    var track = Q('.rb-ring__track'), stage = Q('.rb-ring__stage'), view = Q('.rb-ring__view'), ring = Q('.rb-ring__ring');
    var cards = [].slice.call(sec.querySelectorAll('.rb-ring__card'));
    var words = [].slice.call(sec.querySelectorAll('.rb-ring__word span'));
    var tabs = [].slice.call(sec.querySelectorAll('.rb-ring__tab[data-to]'));
    var steps = [].slice.call(sec.querySelectorAll('.rb-ring__step'));
    var countB = null, live = Q('.rb-ring__sr'), wordBox = Q('.rb-ring__word'), seg = Q('.rb-ring__seg');

    /* ---------- the pool: slot j shows the category i with i ≡ j (mod POOL) nearest to the ring position ---------- */
    var slots = cards.map(function (c) { return { el: c, i: -1, media: null, sw: c.querySelector('.rb-ring__sw'), info: c.querySelector('.rb-ring__info') }; });
    var mediaOn = false;                                // media is created once the ring comes near (warm)
    function spec(i) {
      var g = items[i], it = g.items[0] || {};
      return { pic: G.picKey(g), scene: g.scene || it.scene, label: g.title };
    }
    function longest(t) { return t.split(/\s+/).reduce(function (m, w) { return Math.max(m, w.length); }, 4); }
    function infoHTML(i) {
      var g = items[i];
      return '<span class="rb-ring__num">' + pad(i + 1) + (g.en ? '<span class="rb-ring__en">' + esc(g.en) + '</span>' : '') + '</span><h3 style="--lw:' + longest(g.title) + '">' + esc(g.title).replace(/ va /g, ' va&nbsp;') + '</h3>' +
        '<p class="rb-ring__lead rb-ring__reveal">' + esc(g.lead) + '</p>' +
        (g.eg ? '<p class="rb-ring__eg rb-ring__reveal"><b>Masalan:</b> ' + esc(g.eg) + '</p>' : '') +
        '<button type="button" class="rn-btn rn-btn--primary rb-ring__cta rb-ring__reveal" data-enter="' + esc(g.id) + '">Ichiga kirish <span class="rn-ar">' + ARROW + '</span></button>';
    }
    function fillSlot(s, i) {
      s.i = i;
      if (i < 0 || i >= n) { s.el.style.visibility = 'hidden'; s.el.removeAttribute('data-i'); s.info.innerHTML = ''; if (s.media) s.media.pause(); return; }
      var g = items[i];
      s.el.setAttribute('data-i', i);
      s.el.setAttribute('aria-label', g.title);
      s.info.innerHTML = infoHTML(i);
      if (mediaOn) { if (!s.media) s.media = G.media(s.sw, { lazy: false, sizes: '(max-width: 760px) 90vw, 40vw', start: .8 }); s.media.show(spec(i), false); }
    }
    function slotOf(i) { for (var j = 0; j < POOL; j++) if (slots[j].i === i) return slots[j]; return null; }
    function assign(force) {
      var changed = false;
      for (var j = 0; j < POOL; j++) {
        // nearest i to x with i ≡ j (mod POOL)
        var base = Math.round((x - j) / POOL) * POOL + j;
        if (force || slots[j].i !== base) { fillSlot(slots[j], base); changed = true; }
      }
      if (changed) { lastFront = -2; playing = []; }
    }
    function warm() {
      if (mediaOn) return; mediaOn = true;
      var go = function () { slots.forEach(function (s) { if (s.i >= 0 && s.i < n) fillSlot(s, s.i); }); playing = []; syncScenes(true); };
      if (window.RonnaScenes || opts.scenes === false) go();
      else { loadCSS('../scenes/scenes.css'); loadJS('../scenes/scenes.js').then(go); }
    }

    /* state */
    var x = 0, v = 0, target = 0, W = 600, ppc = 600, front = -1;
    var trackTop = 0, offs = [0], total = 1, vh = innerHeight, visible = false, raf = 0, last = 0;
    var K = 95, C = 12.5;                               // spring: zeta ~ .64 -> slight overshoot
    var drag = null, suppressClick = false;
    var pos = STOPS.map(function (s) { return s.gi; });
    var PER = opts.perCard || .38;   // ~38svh per category: all ten pass in about four screens

    function measure() {
      vh = innerHeight;
      var w = ring.offsetWidth;
      W = w; ppc = Math.max(220, w * .7);
      sec.style.setProperty('--rr-wpx', String(w));
      if (useScroll) {
        offs = [0];
        for (var s = 1; s < S; s++) offs.push(offs[s - 1] + Math.round(vh * PER));
        total = offs[S - 1] || 1;
        track.style.height = (stage.offsetHeight + total) + 'px';
        trackTop = track.getBoundingClientRect().top + scrollY;
      }
      render(true);
    }
    function readU() {
      var y = clamp(scrollY - trackTop, 0, total);
      for (var s = 0; s < S - 1; s++) if (y < offs[s + 1]) return s + (y - offs[s]) / ((offs[s + 1] - offs[s]) || 1);
      return S - 1;
    }
    function dwell(u) {                                  // holds on each card, turns between
      var s = Math.floor(u), f = u - s, a = .2;
      if (s >= S - 1) return pos[S - 1];
      if (pos[s] === pos[s + 1]) return pos[s];
      var t = f <= a ? 0 : f >= 1 - a ? 1 : (f - a) / (1 - 2 * a);
      return pos[s] + t * t * (3 - 2 * t) * (pos[s + 1] - pos[s]);
    }
    function fromScroll() {
      if (!useScroll || drag) return;
      target = dwell(readU());
      kick();
    }
    function pinned() { return useScroll && scrollY >= trackTop - 2 && scrollY <= trackTop + total + 2; }

    function goTo(k) {
      if (typeof k === 'string') { var gi = items.findIndex(function (g) { return g.id === k; }); if (gi < 0) { toRest(k); return; } k = gi; }
      k = clamp(Math.round(k), 0, n - 1);
      sec.classList.add('is-touched');
      if (!useScroll) { target = k; if (reduce) { x = k; v = 0; } kick(); return; }
      var s = STOPS.findIndex(function (t) { return t.gi === k; });
      var y = trackTop + offs[s];
      if (pinned()) { target = k; kick(); window.scrollTo({ top: y, behavior: 'instant' }); }
      else window.scrollTo({ top: y, behavior: 'smooth' });
    }

    function yOf(i) { if (!useScroll) return null; var s = STOPS.findIndex(function (t) { return t.gi === i; }); return s < 0 ? null : trackTop + offs[s]; }
    function setFront(k) {
      if (k === front) return;
      var old = front; front = k;
      words.forEach(function (w, i) { w.classList.toggle('is-on', i === k); w.classList.toggle('is-out', i === old); });
      tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === k ? 'true' : 'false'); t.tabIndex = i === k ? 0 : -1; });
      steps[0].disabled = k === 0; steps[1].disabled = k === n - 1;
      if (countB) countB.textContent = pad(k + 1);
      if (old !== -1) live.textContent = items[k].title;
      var t = tabs[k]; if (t && t.parentNode.scrollWidth > t.parentNode.clientWidth) {
        t.parentNode.scrollTo({ left: t.offsetLeft - (t.parentNode.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      }
    }
    function syncFront() {
      slots.forEach(function (s) {
        var on = s.i === front; s.el.classList.toggle('is-front', on);
        s.el.setAttribute('aria-hidden', on ? 'false' : 'true');
        [].forEach.call(s.el.querySelectorAll('a, button'), function (b) { b.tabIndex = on ? 0 : -1; });
      });
    }

    var playing = [];
    function syncScenes(force) {
      for (var j = 0; j < POOL; j++) {
        var s = slots[j]; if (!s.media) continue;
        var on = visible && !reduce && s.i >= 0 && s.i < n && Math.abs(s.i - x) < .75;
        if (force || on !== !!playing[j]) { if (on) s.media.play(); else s.media.pause(); playing[j] = on; }
      }
    }

    var lastFront = -2;
    function render(force) {
      assign(false);
      for (var j = 0; j < POOL; j++) {
        var s = slots[j], i = s.i, st = s.el.style;
        if (i < 0 || i >= n) { st.visibility = 'hidden'; continue; }
        var d = i - x, ad = Math.min(1, Math.abs(d));
        // ring layout: neighbours turn ~50deg and step back; the next ones show as a hint behind
        var sg = d < 0 ? -1 : 1, a1 = Math.min(ad, 1), a2 = clamp(Math.abs(d) - 1, 0, 1.8);
        var tx = sg * W * (.86 * a1 + .6 * a2), tz = -W * (.5 * a1 + .45 * a2), ry = sg * (50 * a1 + 10 * a2);
        st.transform = 'translate3d(' + tx.toFixed(1) + 'px,0,' + tz.toFixed(1) + 'px) rotateY(' + ry.toFixed(2) + 'deg)';
        var op = clamp(2.2 - Math.abs(d), 0, 1);          // gone before a slot is refilled at |d| = 2.5
        st.opacity = op < 1 ? op.toFixed(3) : '';
        st.visibility = op <= 0 ? 'hidden' : '';
        st.zIndex = String(10 - Math.round(Math.abs(d) * 2));
        st.setProperty('--ad', ad.toFixed(4));
        st.setProperty('--o', clamp(1 - Math.abs(d) * 1.7, 0, 1).toFixed(4));
      }
      var k = clamp(Math.round(x), 0, n - 1);
      setFront(k);
      if (k !== lastFront) { lastFront = k; syncFront(); }
      wordBox.style.setProperty('--rr-wx', ((k - x) * 70).toFixed(1) + 'px');
      seg.style.transform = 'rotate(' + (-40 + (n > 1 ? x / (n - 1) : 0) * 80).toFixed(2) + 'deg)';
      syncScenes(false);
    }

    function tick(now) {
      raf = 0;
      var dt = Math.min(.04, (now - (last || now)) / 1000) || .016; last = now;
      if (!drag) {
        var a = K * (target - x) - C * v;
        v += a * dt; x += v * dt;
        if (Math.abs(target - x) < .0004 && Math.abs(v) < .002) { x = target; v = 0; }
      }
      render(false);
      var moving = drag || x !== target || v !== 0;
      setMoving(moving);
      if (moving) raf = requestAnimationFrame(tick); else last = 0;
    }
    var movingOn = false, restT = 0;
    function setMoving(on) {               // promote layers only while moving; re-raster crisp at rest
      if (on) { clearTimeout(restT); if (!movingOn) { movingOn = true; sec.classList.add('is-moving'); } }
      else if (movingOn) { clearTimeout(restT); restT = setTimeout(function () { movingOn = false; sec.classList.remove('is-moving'); }, 120); }
    }
    function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }

    /* ---- the closing card + skip button ---- */
    var close = opts.rest === false ? null : G.closing(Q('.rb-ring__rest'), P.rest);
    function toRest() {
      var el = Q('.rb-ring__rest'); if (!close || !el.firstChild) return;
      var r = el.getBoundingClientRect();
      window.scrollTo({ top: r.top + scrollY - 8, behavior: reduce ? 'auto' : 'smooth' });
    }
    var ovw = ovOn ? G.overview(Q('.rb-ring__ovw'), items, { eyebrow: opts.eyebrow || 'Xizmatlar', heading: opts.heading || 'Nima qilamiz', onGo: function (i) { goTo(i); } }) : null;
    var jump = opts.jump === false ? null : G.jump(sec, { plan: P, track: track, onGo: function (id) { goTo(id); } });

    /* ---- input ---- */
    function onScroll() { fromScroll(); }
    function onResize() { measure(); fromScroll(); x = target; v = 0; render(true); }
    function onDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x0: x, on: false, pend: true, lx: e.clientX, lt: performance.now(), vel: 0 };
    }
    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (drag.pend) {
        if (Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          drag.pend = false; drag.on = true; drag.x0 = x; drag.sx = e.clientX; dx = 0;
          view.setPointerCapture && view.setPointerCapture(e.pointerId);
          view.classList.add('is-drag'); sec.classList.add('is-touched'); v = 0;
        } else if (Math.abs(dy) > 10) { drag = null; return; }
        else return;
      }
      var nx = drag.x0 - dx / ppc;
      if (nx < 0) nx = -Math.pow(-nx, .7) * .35; else if (nx > n - 1) nx = n - 1 + Math.pow(nx - n + 1, .7) * .35;
      var now = performance.now(), dtm = Math.max(1, now - drag.lt);
      var inst = -(e.clientX - drag.lx) / ppc / (dtm / 1000);
      drag.vel = drag.vel * .7 + inst * .3; drag.lx = e.clientX; drag.lt = now;
      v = drag.vel; x = nx; kick();
      e.preventDefault();
    }
    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      if (!d.on) return;
      view.classList.remove('is-drag');
      suppressClick = true; setTimeout(function () { suppressClick = false; }, 60);
      var proj = x + clamp(d.vel, -8, 8) * .16, k = Math.round(clamp(proj, 0, n - 1));
      var k0 = Math.round(d.x0);
      if (k === k0 && Math.abs(x - d.x0) > .12) k = k0 + (x > d.x0 ? 1 : -1);
      v = clamp(d.vel, -6, 6);
      goTo(k);
    }
    function onKey(e) {
      var k = e.key, c = front;
      if (k === 'ArrowRight') { if (c < n - 1) { goTo(c + 1); e.preventDefault(); } }
      else if (k === 'ArrowLeft') { if (c > 0) { goTo(c - 1); e.preventDefault(); } }
      else if (k === 'Home') { goTo(0); e.preventDefault(); }
      else if (k === 'End') { goTo(n - 1); e.preventDefault(); }
    }
    function onClick(e) {
      if (suppressClick) { e.preventDefault(); e.stopPropagation(); return; }
      var t = e.target;
      // Chrome sometimes delivers a click on a slightly turned 3D card to the ring itself; find the real element under the pointer
      if ((t === ring || t === view) && e.clientX != null && document.elementsFromPoint) {
        var hs = document.elementsFromPoint(e.clientX, e.clientY);
        for (var hi = 0; hi < hs.length; hi++) if (hs[hi] !== ring && ring.contains(hs[hi])) { t = hs[hi]; break; }
      }
      if (jump && jump.el.contains(t)) return;
      if (t.closest('[data-more]')) { toRest(); return; }
      var go = t.closest('[data-go]'); if (go) { goTo(front + (+go.getAttribute('data-go'))); return; }
      var to = t.closest('[data-to]'); if (to) { goTo(+to.getAttribute('data-to')); return; }
      var en = t.closest('[data-enter]');
      if (en && en.closest('.rb-ring__card.is-front')) { G.enter(en.getAttribute('data-enter'), { from: en, y: yOf(front) }); return; }
      var cta = t.closest('[data-xizmat]');
      if (cta) {
        e.preventDefault(); e.stopPropagation();
        var tag = cta.getAttribute('data-xizmat'), note = cta.getAttribute('data-note') || undefined;
        var fn = opts.onCta || window.prefillAriza || function (a, b) { console.log('[ring] prefillAriza', a, b || ''); };
        fn(tag, note);
        sec.dispatchEvent(new CustomEvent('ronna:ariza', { bubbles: true, detail: { xizmat: tag, note: note || '' } }));
        return;
      }
      var card = t.closest('.rb-ring__card');
      if (!card || !card.hasAttribute('data-i')) return;
      if (!card.classList.contains('is-front')) goTo(+card.getAttribute('data-i'));
      else if (t.closest('.rb-ring__scene')) { var b = card.querySelector('[data-enter]'); if (b) G.enter(b.getAttribute('data-enter'), { from: b, y: yOf(front) }); }
    }
    function onTabKey(e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var k = clamp(front + (e.key === 'ArrowRight' ? 1 : -1), 0, n - 1);
      goTo(k); tabs[k].focus({ preventScroll: true }); e.preventDefault(); e.stopPropagation();
    }

    sec.addEventListener('click', onClick, true);
    view.addEventListener('keydown', onKey);
    Q('.rb-ring__tabs').addEventListener('keydown', onTabKey);
    view.addEventListener('pointerdown', onDown);
    view.addEventListener('pointermove', onMove);
    view.addEventListener('pointerup', onUp);
    view.addEventListener('pointercancel', onUp);
    view.addEventListener('dragstart', function (e) { e.preventDefault(); });
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    addEventListener('load', onResize);
    var ro = window.ResizeObserver ? new ResizeObserver(function () { measure(); fromScroll(); }) : null;
    if (ro) ro.observe(document.body);
    var io = new IntersectionObserver(function (es) {
      visible = es[es.length - 1].isIntersecting; if (visible) { measure(); fromScroll(); } syncScenes(false); if (visible) kick();
    }, { rootMargin: '100px 0px' });
    io.observe(stage);
    var nearIO = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) { warm(); nearIO.disconnect(); } }, { rootMargin: '200% 0px' });
    nearIO.observe(stage);

    assign(true);
    measure(); fromScroll(); x = target; v = 0; assign(true); render(true);

    return {
      goTo: goTo,
      warm: warm,          // pages may call this in idle time; it also runs by itself ~2 screens before the ring
      destroy: function () {
        clearTimeout(restT);
        if (raf) cancelAnimationFrame(raf);
        removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); removeEventListener('load', onResize);
        if (ro) ro.disconnect(); io.disconnect(); nearIO.disconnect();
        slots.forEach(function (s) { if (s.media) s.media.destroy(); });
        if (close && close.destroy) close.destroy(); if (jump) jump.destroy();
        if (slot) sec.replaceWith(slot);
        else { sec.innerHTML = orig; sec.classList.remove('rn', 'is-static', 'is-touched'); }
      }
    };
  }

  window.RonnaBlocks = window.RonnaBlocks || {};
  window.RonnaBlocks.ring = { mount: mount };
})();
