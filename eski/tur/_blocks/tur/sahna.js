/* Ronna block: tur/sahna. An existing working screen (../ekran) without its window and phone: only one part of it, as large as the host.
   RonnaTur.sahna(host, 'x-dala', { qism: '.v-m', moslash: 'cover'|'contain', x: .5, y: .5, yashir: '.v-cap', tayyor: function (stage) {} })   // tayyor: small changes to the scene, called after every fresh drawing
     -> { yur(a, b, fast), tur(t), tozala(), q(selector), dur }      yur: plays the scene from second a to second b and stops there; tur: stands at second t. */
(function () {
  'use strict';
  var T = window.RonnaTur = window.RonnaTur || {}, RM = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]tinch/.test(location.search);
  T.sahna = function (host, key, o) {
    var KI = window.RonnaEkran.kit.I, QI = T.q ? T.q.I : {}; Object.keys(QI).forEach(function (n) { if (!KI[n]) KI[n] = QI[n]; });   // scenes borrow icons from blocks this page may not load
    o = o || {}; var sc = window.RonnaEkran.get(key), el = document.createElement('div'), st, t = 0, k = 0, raf = 0, last = 0, b = 0, tz = 1, dead = false;
    el.className = 'tu-sn tu-sn-' + key; el.innerHTML = '<div class="ek" data-m="oyna"><div class="ek-stage"></div></div>'; host.appendChild(el); st = el.querySelector('.ek-stage');
    var q = function (s) { return st.querySelector(s); }, on = function (s, c) { var e = q(s); if (e) e.classList.add(c || 'on'); }, no = function () { };
    var api = { on: on, off: function (s) { var e = q(s); if (e) e.classList.remove('on'); }, text: function (s, x) { var e = q(s); if (e) e.textContent = x; }, move: no, click: function (s) { on(s); }, tap: no, fly: no };
    function draw() { st.innerHTML = sc.html(); t = 0; k = 0; if (o.tayyor) o.tayyor(st); if (o.yashir) [].forEach.call(st.querySelectorAll(o.yashir), function (e) { e.style.display = 'none'; }); sc.tick(q, 0); fit(); }
    function fit() { var W = el.clientWidth, H = el.clientHeight, p = q(o.qism || '.v-m'), x = 0, y = 0, e = p; if (!W || !p) return; while (e && e !== st) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } var w = p.offsetWidth, h = p.offsetHeight, s = Math[o.moslash === 'contain' ? 'min' : 'max'](W / w, H / h); st.style.transform = 'translate(' + ((W - w * s) * (o.x == null ? .5 : o.x) - x * s).toFixed(1) + 'px,' + ((H - h * s) * (o.y == null ? .5 : o.y) - y * s).toFixed(1) + 'px) scale(' + s.toFixed(4) + ')'; }
    function to(x) { while (k < sc.at.length && sc.at[k][0] <= x) sc.at[k++][1](api); t = x; sc.tick(q, Math.min(x, sc.dur)); }
    function tur(x) { cancelAnimationFrame(raf); raf = 0; if (x < t) draw(); st.classList.add('ek-still'); to(x); void st.offsetWidth; if (!RM) st.classList.remove('ek-still'); }
    function frame(n) { raf = 0; if (dead) return; var dt = last ? Math.min(.1, (n - last) / 1000) : 0; last = n; to(Math.min(b, t + dt * tz)); if (t < b) raf = requestAnimationFrame(frame); }
    draw(); var ro = new ResizeObserver(fit); ro.observe(el);
    return { el: el, q: q, dur: sc.dur, tur: tur, yur: function (a, z, fast) { if (RM) return tur(z); if (Math.abs(a - t) > .05) tur(a); b = z; tz = fast || 1; last = 0; if (!raf) raf = requestAnimationFrame(frame); }, tozala: function () { dead = true; cancelAnimationFrame(raf); ro.disconnect(); el.remove(); } };
  };
})();
