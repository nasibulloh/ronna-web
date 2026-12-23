/* Ronna block: path (Qanday ishlaymiz)
   window.RonnaBlocks.path.mount(rootEl, opts) -> { destroy, goTo(i) }
   rootEl: a <section class="rb-path"> or a slot (<div data-block="path">); a slot's fallback content is replaced.
   opts: { steps?, head?: true|false, title?, lead?, theme?: 'light'|'dark', run?: '340vh',
           top?: px (fixed page nav), bottom?: px (sticky mobile CTA) } */
(function () {
  'use strict';

  var STEPS = [
    { t: 'Tahlil', d: "Biznesingizni, muammoni va maqsadni o'rganamiz.", c: '$ ronna discover' },
    { t: 'Dizayn', d: "Prototip va interfeys: nima qurilishini oldindan ko'rasiz.", c: '$ ronna prototype' },
    { t: 'Ishlab chiqish', d: 'Ikki haftalik bosqichlarda, har bosqich oxirida ishlaydigan natija.', c: '$ ronna sprint --2w' },
    { t: 'Ishga tushirish', d: 'Test, xavfsizlik tekshiruvi, serverga joylash.', c: '$ ronna deploy --prod' },
    { t: "Qo'llab-quvvatlash", d: 'Kuzatuv, yangilanishlar, rivojlantirish.', c: '$ ronna monitor --24/7' }
  ];

  var clamp01 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var ramp = function (v, a, b) { return clamp01((v - a) / (b - a)); };
  var smooth = function (t) { return t * t * t * (t * (t * 6 - 15) + 10); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var px = function (v) { return typeof v === 'number' ? v + 'px' : (v || '0px'); };

  // product illustration: wireless headphones, "photo" style (gradients + soft floor shadow)
  var HEADPHONES =
    '<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="ppG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--ink-muted)"/><stop offset="1" stop-color="var(--ink)"/></linearGradient>' +
      '<linearGradient id="ppG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--signal)"/><stop offset="1" stop-color="var(--primary-press)"/></linearGradient></defs>' +
      '<ellipse cx="104" cy="132" rx="58" ry="7" fill="var(--ink)" opacity=".16"/>' +
      '<path d="M58 96 C52 40 156 36 150 96" fill="none" stroke="url(#ppG1)" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M62 92 C60 50 148 46 146 92" fill="none" stroke="var(--surface-raised)" stroke-width="1.5" opacity=".35"/>' +
      '<rect x="44" y="84" width="30" height="44" rx="13" fill="url(#ppG1)"/><rect x="66" y="88" width="10" height="36" rx="5" fill="url(#ppG2)"/>' +
      '<rect x="134" y="84" width="30" height="44" rx="13" fill="url(#ppG1)"/><rect x="132" y="88" width="10" height="36" rx="5" fill="url(#ppG2)"/>' +
      '<path d="M50 92 q4 -4 10 -3" stroke="var(--surface-raised)" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>' +
      '<path d="M140 92 q4 -4 10 -3" stroke="var(--surface-raised)" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>' +
    '</svg>';

  function productHTML() {
    return '' +
    '<div class="rb-path__prod" aria-hidden="true"><div class="pp-rig">' +
      '<div class="pp-card">' +
        '<div class="pp-bg"></div>' +
        // 1. note
        '<div class="pp-layer pp-note">' +
          '<span class="pp-note__t">G\'oya: yetkazib berish ilovasi</span>' +
          '<svg viewBox="0 0 300 225" preserveAspectRatio="none">' +
            '<path class="ink draw" style="--len:190" d="M40 56c18-6 30 4 48-2s26-8 44-1 30 2 46-3 22 0 30 2"/>' +
            '<path class="ink draw" style="--len:160" d="M40 84c22-4 34 3 52-1s30-6 46 0 22 2 34-2"/>' +
            '<rect class="box" x="40" y="106" width="10" height="10" rx="2"/><path class="ink draw" style="--len:120" d="M60 113c14-3 26 2 40 0s28-4 46 0"/>' +
            '<rect class="box" x="40" y="133" width="10" height="10" rx="2"/><path class="ink draw" style="--len:120" d="M60 140c16-2 30 3 44 0s22-3 36 1"/>' +
            '<rect class="box" x="40" y="160" width="10" height="10" rx="2"/><path class="ink draw" style="--len:90" d="M60 167c12-3 24 2 36 0s18-2 26 1"/>' +
            // tiny sketch of the screen
            '<rect class="ink draw" style="--len:300" x="196" y="96" width="76" height="98" rx="8"/>' +
            '<path class="ink draw" style="--len:140" d="M204 110h60M204 150l18-18 14 12 10-8 18 14"/>' +
            '<path class="red draw" style="--len:120" d="M206 178h34"/>' +
            '<path class="red draw" style="--len:330" d="M188 62c34-14 74-6 76 14s-44 30-76 22-30-30 6-38"/>' +
          '</svg>' +
        '</div>' +
        // 2. wireframe
        '<div class="pp-layer pp-wire">' +
          '<div class="pp-el pp-hd"></div><span class="pp-tag">wireframe · v0.1</span>' +
          '<div class="pp-el pp-img"><svg viewBox="0 0 10 10" preserveAspectRatio="none"><line x1="0" y1="0" x2="10" y2="10" vector-effect="non-scaling-stroke"/><line x1="10" y1="0" x2="0" y2="10" vector-effect="non-scaling-stroke"/></svg></div>' +
          '<div class="pp-el pp-l1"></div><div class="pp-el pp-l2"></div><div class="pp-el pp-l3"></div><div class="pp-el pp-pr"></div>' +
          '<div class="pp-el pp-bt"></div><div class="pp-el pp-b2"></div>' +
        '</div>' +
        // 3. design (flat base, revealed by the scan)
        '<div class="pp-layer pp-design">' +
          '<div class="pp-el pp-hd"><i></i><i></i><i></i><b>Do\'kon</b></div>' +
          '<div class="pp-el pp-img"></div>' +
          '<div class="pp-el pp-l1"></div><div class="pp-el pp-l2"></div><div class="pp-el pp-l3"></div>' +
          '<span class="pp-stars">★★★★☆ demo</span>' +
          '<div class="pp-el pp-b2">Savatga</div>' +
        '</div>' +
        // lifted 3D parts
        '<div class="pp-lift pp-hero"><span class="sale">Yangi</span>' + HEADPHONES + '</div>' +
        '<div class="pp-lift pp-price">349 000<small>so\'m · demo narx</small></div>' +
        '<div class="pp-lift pp-cta">Buyurtma berish</div>' +
        '<i class="pp-scan"></i>' +
        // 4. working app
        '<div class="pp-lift pp-map">' +
          '<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice">' +
            '<rect width="200" height="150" fill="var(--surface-sunken)"/>' +
            '<rect class="park" x="118" y="14" width="56" height="40" rx="6"/>' +
            '<rect class="blk" x="14" y="12" width="46" height="34" rx="4"/><rect class="blk" x="70" y="12" width="38" height="34" rx="4"/>' +
            '<rect class="blk" x="14" y="62" width="46" height="36" rx="4"/><rect class="blk" x="70" y="62" width="38" height="36" rx="4"/><rect class="blk" x="118" y="64" width="56" height="34" rx="4"/>' +
            '<path class="st" d="M0 54H200M0 106H200M64 0V150M112 0V150M180 0V150"/>' +
            '<path class="rt" id="ppRt" d="M36 124 L64 106 L64 54 L112 54 L112 30 L150 30"/>' +
            '<circle cx="36" cy="124" r="6" fill="var(--ink)"/><circle cx="150" cy="30" r="7" fill="var(--signal)"/><circle cx="150" cy="30" r="2.5" fill="var(--surface-raised)"/>' +
            '<g><circle r="5.5" fill="var(--surface-raised)" stroke="var(--signal)" stroke-width="2.5"/>' +
              '<animateMotion dur="5s" repeatCount="indefinite" rotate="0"><mpath href="#ppRt"/></animateMotion></g>' +
          '</svg>' +
          '<span class="eta">Kuryer yo\'lda <small>· 12 daq · demo</small></span>' +
        '</div>' +
        '<div class="pp-cursor"></div>' +
        '<div class="pp-toast"><span>Buyurtma qabul qilindi<small>demo ma\'lumot</small></span></div>' +
        '<div class="pp-build"></div><span class="pp-ver">build v0.3</span>' +
        '<i class="pp-ring"></i>' +
      '</div>' +
      // 6. laptop base + phone (same app on two devices)
      '<div class="pp-base"></div>' +
      '<div class="pp-phone"><div><div class="ph-hd"></div><div class="ph-img">' + HEADPHONES.replace(/ppG/g, 'ppH') + '</div>' +
        '<div class="ph-l"></div><div class="ph-l"></div><div class="ph-p">349 000</div><div class="ph-b"></div></div></div>' +
    '</div>' +
    // 5. launched
    '<span class="pp-live">Jonli</span>' +
    '<div class="pp-checks"><span style="--i:0">test</span><span style="--i:1">xavfsizlik</span><span style="--i:2">server</span></div>' +
    // 6. monitored
    '<div class="pp-mon">' +
      '<div class="pp-mon__h">Kuzatuv<em>demo</em></div>' +
      '<svg viewBox="0 0 200 60" preserveAspectRatio="none">' +
        '<line class="grid" x1="0" y1="15" x2="200" y2="15"/><line class="grid" x1="0" y1="45" x2="200" y2="45"/>' +
        '<path class="beat" d="M0 32H40L48 32L54 12L62 52L70 24L76 32H120L128 32L134 14L142 50L150 26L156 32H200" vector-effect="non-scaling-stroke"/>' +
      '</svg>' +
      '<div class="pp-mon__f"><span>holat</span><b>● ishlayapti</b></div>' +
    '</div>' +
    '<span class="pp-upd">v1.1 yangilanish</span>' +
    '</div>';
  }

  function mount(root, opts) {
    opts = opts || {};
    var steps = opts.steps || STEPS;
    var N = steps.length;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    var sec = root, created = false;
    if (!root.classList.contains('rb-path')) {
      sec = document.createElement('section');
      sec.className = 'rb-path';
      root.replaceChildren(sec);
      created = true;
    } else {
      sec.replaceChildren();
    }
    if (opts.theme) sec.setAttribute('data-theme', opts.theme);
    if (opts.run) sec.style.setProperty('--rb-run', opts.run);
    if (opts.top != null) sec.style.setProperty('--rb-top', px(opts.top));
    if (opts.bottom != null) sec.style.setProperty('--rb-bottom', px(opts.bottom));
    if (reduce) sec.classList.add('rb-path--static');
    sec.setAttribute('aria-label', opts.title || 'Qanday ishlaymiz');

    var head = opts.head === false ? '' :
      '<header class="rb-path__head"><p class="rn-eyebrow">Jarayon · ' + N + ' bosqich</p>' +
      '<h2>' + esc(opts.title || 'Qanday ishlaymiz') + '</h2>' +
      '<p>' + esc(opts.lead || "G'oyadan ishlaydigan tizimgacha. Har bosqichda mahsulotingiz qanday o'sishini ko'rasiz.") + '</p></header>';

    var nodes = '';
    for (var i = 0; i < N; i++) {
      nodes += '<li><button type="button" class="rb-path__node" data-i="' + i + '" aria-label="' + pad(i + 1) + '. ' + esc(steps[i].t) + '">' +
        '<span class="rb-path__dot"></span><span class="rb-path__lbl"><small>' + pad(i + 1) + '</small><span>' + esc(steps[i].t) + '</span></span></button></li>';
    }

    sec.innerHTML =
      '<div class="rb-path__sticky">' + head +
        '<div class="rb-path__detail" aria-live="polite">' +
          '<div class="rb-path__count"><b>01</b> / ' + pad(N) + '</div>' +
          '<div class="rb-path__dt"></div>' +
          '<a class="rn-btn rn-btn--primary rn-btn--sm rb-path__cta" href="#aloqa" data-xizmat="" data-note="Jarayon: tahlil bosqichidan boshlaylik" tabindex="-1">Loyihani boshlash <span class="rn-ar">→</span></a>' +
        '</div>' +
        '<div class="rb-path__stage">' +
          '<div class="rb-path__world">' +
            '<svg class="rb-path__svg" aria-hidden="true"><path class="rb-path__track"/><path class="rb-path__draw"/></svg>' +
            '<span class="rb-path__shadow" aria-hidden="true"></span>' +
            '<ol class="rb-path__nodes">' + nodes + '</ol>' +
            '<span class="rb-path__pin" aria-hidden="true"></span>' +
          '</div>' +
          productHTML() +
        '</div>' +
      '</div>';

    var $ = function (s) { return sec.querySelector(s); };
    var stage = $('.rb-path__stage'), world = $('.rb-path__world'), svg = $('.rb-path__svg'), track = $('.rb-path__track'), draw = $('.rb-path__draw');
    var prod = $('.rb-path__prod'), pin = $('.rb-path__pin'), shadow = $('.rb-path__shadow'), dt = $('.rb-path__dt'), count = $('.rb-path__count b');
    var detail = $('.rb-path__detail'), cta = $('.rb-path__cta'), mapSvg = $('.pp-map svg');
    var nodeEls = Array.prototype.slice.call(sec.querySelectorAll('.rb-path__node'));

    function onCta(e) {
      if (typeof window.prefillAriza === 'function') return;
      e.preventDefault();
      console.log('[rb-path] prefillAriza', cta.dataset.xizmat, cta.dataset.note);
    }
    cta.addEventListener('click', onCta);

    // ---------- geometry (measured on resize only) ----------
    var W = 0, H = 0, L = 0, lut = [], nodeLen = [], pts = [], secTop = 0, run = 1, topPx = 0, prodW = 420, prodH = 315, mobile = false, chipRoom = 44;

    function layout() {
      var r = stage.getBoundingClientRect();
      W = r.width; H = r.height;
      mobile = W < 700;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);

      // node anchors: a gentle wave along the bottom of the stage
      pts = [];
      var ys = [0.8, 0.9, 0.82, 0.9, 0.8];
      if (mobile) {
        // phone: centre the whole composition (chips + card + route + labels) in the stage
        var mw = W - 24, mh = mw * 0.75, amp = 34, total = 40 + mh + 26 + amp + 44;
        var top0 = Math.max(0, Math.min(14, (H - total) / 2)), yHigh = top0 + 40 + mh + 26;
        ys = [yHigh + amp, yHigh, yHigh + amp, yHigh, yHigh + amp].map(function (y) { return y / H; });
      }
      for (var i = 0; i < N; i++) {
        var fx = N === 1 ? 0.5 : (mobile ? 0.1 : 0.08) + i * ((mobile ? 0.8 : 0.84) / (N - 1));
        pts.push([W * fx, H * ys[i % ys.length]]);
      }
      // product size: as large as the space above the highest node allows
      chipRoom = mobile ? 40 : 52;
      var gap = mobile ? 26 : 34;
      var availH = Math.min.apply(null, pts.map(function (p) { return p[1]; })) - gap - chipRoom;
      var w = Math.min(mobile ? W - 24 : W * 0.5, availH * 4 / 3);
      prod.style.setProperty('--w', Math.max(220, w).toFixed(0) + 'px');
      prodW = prod.offsetWidth; prodH = prod.offsetHeight;
      shadow.style.setProperty('--sw', (prodW * 0.8).toFixed(0) + 'px');

      var ext = W * 0.4;
      var all = [[-ext, pts[0][1] + (mobile ? 6 : 30)]].concat(pts, [[W + ext, pts[N - 1][1] - (mobile ? 6 : 30)]]);
      var d = 'M' + all[0][0].toFixed(1) + ' ' + all[0][1].toFixed(1);
      for (var k = 0; k < all.length - 1; k++) {
        var p0 = all[Math.max(0, k - 1)], p1 = all[k], p2 = all[k + 1], p3 = all[Math.min(all.length - 1, k + 2)];
        var c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
        var c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
        d += 'C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
      }
      track.setAttribute('d', d); draw.setAttribute('d', d);
      L = draw.getTotalLength();
      draw.style.strokeDasharray = L + ' ' + (L + 10);

      lut = [];
      var S = 500;
      for (var s = 0; s <= S; s++) { var q = draw.getPointAtLength(L * s / S); lut.push([q.x, q.y]); }
      nodeLen = pts.map(function (p) {
        var best = 0, bd = 1e9;
        for (var s2 = 0; s2 <= S; s2++) { var dx = lut[s2][0] - p[0], dy = lut[s2][1] - p[1], dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = s2; } }
        return best / S;
      });
      nodeEls.forEach(function (el, i) {
        el.style.setProperty('--x', pts[i][0] + 'px');
        el.style.setProperty('--y', pts[i][1] + 'px');
      });

      var sr = sec.getBoundingClientRect();
      var sticky = sec.firstElementChild;
      topPx = parseFloat(getComputedStyle(sec).getPropertyValue('--rb-top')) || 0;
      secTop = sr.top + scrollY;
      run = Math.max(1, sec.offsetHeight - sticky.offsetHeight);
      if (!reduce) { target = progressNow(); cur = target; }
      render(cur);
    }

    function pointAt(f) {
      var x = clamp01(f) * (lut.length - 1), i = Math.floor(x), t = x - i, a = lut[i], b = lut[Math.min(lut.length - 1, i + 1)];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }

    // ---------- scroll -> progress (no layout reads here) ----------
    function progressNow() { return clamp01((scrollY + topPx - secTop) / run); }
    var target = 0, cur = 0, raf = 0, visible = false, lastActive = -1;
    function onScroll() { if (!reduce) { target = progressNow(); kick(); } }

    function kOf(p) {
      var x = p * (N - 1), i = Math.min(N - 2, Math.floor(x)), f = x - i;
      return i + smooth(ramp(f, 0.22, 0.78));
    }

    function render(p) {
      if (!W) return;
      var k = kOf(p);
      var i0 = Math.min(N - 2, Math.floor(k)), f = k - i0;
      var len = nodeLen[i0] + (nodeLen[i0 + 1] - nodeLen[i0]) * f;
      var pt = pointAt(len);

      // camera follows the traveller a little
      var cam = (W / 2 - pt[0]) * (mobile ? 0.18 : 0.32);
      world.style.transform = 'translate3d(' + cam.toFixed(1) + 'px,0,0)';
      var sx = pt[0] + cam;

      draw.style.strokeDashoffset = (L - L * Math.min(1, len + 0.01 * (1 - p))).toFixed(1);
      pin.style.transform = 'translate(' + pt[0].toFixed(1) + 'px,' + pt[1].toFixed(1) + 'px)';

      var travel = Math.sin(f * Math.PI);
      var gap = mobile ? 26 : 34;
      var edge = mobile ? 8 : 24 + prodW * 0.07; // room for the 3D tilt + laptop base
      var pxX = Math.min(W - prodW - edge, Math.max(edge, sx - prodW / 2));
      var pyY = Math.max(chipRoom, pt[1] - prodH - gap) - travel * 16;
      prod.style.transform = 'translate3d(' + pxX.toFixed(1) + 'px,' + pyY.toFixed(1) + 'px,0)';
      shadow.style.transform = 'translate(' + (pxX + prodW / 2 - cam).toFixed(1) + 'px,' + (pt[1] + 4).toFixed(1) + 'px) scale(' + (1 - travel * 0.15).toFixed(3) + ')';
      shadow.style.opacity = (0.75 - travel * 0.25).toFixed(2);

      // 3D attitude: faces toward the centre, leans into the direction of travel
      var dir = (nodeLen[i0 + 1] >= nodeLen[i0]) ? 1 : -1;
      var rel = (pxX + prodW / 2) / W - 0.5;
      var ry = -rel * 26 - travel * 9 * dir + (mobile ? 0 : -6);
      var rx = 12 - travel * 5 + ramp(k, 3.4, 4) * -4;
      var st = prod.style;
      st.setProperty('--ry', ry.toFixed(2) + 'deg');
      st.setProperty('--rx', rx.toFixed(2) + 'deg');

      // product states
      var design = ramp(k, 0.82, 1.3);
      st.setProperty('--note', (1 - ramp(k, 0.25, 0.7)).toFixed(3));
      st.setProperty('--wire', (ramp(k, 0.25, 0.7)).toFixed(3));
      st.setProperty('--design', design.toFixed(3));
      st.setProperty('--lift', ramp(k, 1.05, 1.6).toFixed(3));
      st.setProperty('--app', ramp(k, 1.55, 2.0).toFixed(3));
      st.setProperty('--launch', ramp(k, 2.55, 3.0).toFixed(3));
      st.setProperty('--mon', ramp(k, 3.5, 4.0).toFixed(3));

      var active = Math.round(k);
      nodeEls.forEach(function (el, i) {
        el.classList.toggle('is-active', i === active);
        el.classList.toggle('is-done', i < active);
        if (i === active) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current');
      });
      if (active !== lastActive) {
        lastActive = active;
        var s = steps[active];
        dt.innerHTML = '<h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p>' + (s.c ? '<span class="rb-path__cmd">' + esc(s.c) + '</span>' : '');
        if (!reduce) { dt.classList.remove('is-swap'); void dt.offsetWidth; dt.classList.add('is-swap'); }
        count.textContent = pad(active + 1);
        detail.style.setProperty('--rb-fill', ((active + 1) / N * 100) + '%');
        var last = active === N - 1;
        sec.classList.toggle('is-last', last);
        cta.tabIndex = last ? 0 : -1;
      }
    }

    function tick() {
      raf = 0;
      var d = target - cur;
      cur = Math.abs(d) < 0.0003 ? target : cur + d * 0.1;
      render(cur);
      if (cur !== target && visible) raf = requestAnimationFrame(tick);
    }
    function kick() { if (!raf && W) raf = requestAnimationFrame(tick); }

    // ---------- interaction ----------
    function goTo(i) {
      var p = N === 1 ? 0 : i / (N - 1);
      if (reduce) { target = cur = p; render(p); return; }
      window.scrollTo({ top: secTop - topPx + p * run, behavior: 'smooth' });
    }
    function onNodeClick(e) {
      var b = e.target.closest('.rb-path__node'); if (!b) return;
      goTo(+b.dataset.i);
    }
    function onKey(e) {
      var b = e.target.closest('.rb-path__node'); if (!b) return;
      var i = +b.dataset.i, n = i;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = Math.min(N - 1, i + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = Math.max(0, i - 1);
      else return;
      e.preventDefault(); nodeEls[n].focus({ preventScroll: true }); goTo(n);
    }
    sec.addEventListener('click', onNodeClick);
    sec.addEventListener('keydown', onKey);

    var io = new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      sec.classList.toggle('is-run', visible && !reduce);
      if (mapSvg && mapSvg.pauseAnimations) { if (visible && !reduce) mapSvg.unpauseAnimations(); else mapSvg.pauseAnimations(); }
      if (visible) { layout(); if (!reduce) target = progressNow(); kick(); }
    }, { rootMargin: '10% 0px' });
    io.observe(sec);

    // re-measure when the stage resizes, and when the page height changes (a block above mounting or growing
    // moves this section; a stale secTop would open the path on its last step)
    var roRaf = 0;
    var ro = new ResizeObserver(function () { if (!roRaf) roRaf = requestAnimationFrame(function () { roRaf = 0; layout(); if (visible && !reduce) { target = progressNow(); kick(); } }); });
    ro.observe(stage); ro.observe(document.body);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', layout);
    layout();

    return {
      goTo: goTo,
      destroy: function () {
        cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
        removeEventListener('scroll', onScroll); removeEventListener('resize', layout);
        sec.removeEventListener('click', onNodeClick); sec.removeEventListener('keydown', onKey);
        cta.removeEventListener('click', onCta);
        if (created) sec.remove(); else sec.replaceChildren();
      }
    };
  }

  window.RonnaBlocks = window.RonnaBlocks || {};
  window.RonnaBlocks.path = { mount: mount };
})();
