/* RonnaKarta.mount(el, { look:'qora'|'marvarid'|'hoshiya', title, badge, icon }) -> { destroy }. Icons: oquv, kredit, himoya, xodim, goya. */
(function () {
  if (window.RonnaKarta) return;
  var LOGO = '<svg class="rk-logo" viewBox="0 0 480 120" role="img" aria-label="Ronna"><rect width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>';
  var S = 'viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var ICON = {
    oquv: '<svg ' + S + '><path d="M4 18 24 9l20 9-20 9zM13 23v10c6 5 16 5 22 0V23M44 18v11"/></svg>',
    kredit: '<svg ' + S + '><path d="M41 24a17 17 0 1 1-5-12M41 6v8h-8M24 15v9l6 4"/></svg>',
    himoya: '<svg ' + S + '><path d="M24 5 40 11v12c0 10-7 17-16 20C15 40 8 33 8 23V11zM17 24l5 5 10-11"/></svg>',
    xodim: '<svg ' + S + '><circle cx="18" cy="16" r="7"/><path d="M5 40c0-8 6-13 13-13s13 5 13 13M32 10a7 7 0 0 1 0 13M36 28c5 2 7 6 7 12"/></svg>',
    goya: '<svg ' + S + '><path d="M17 35c0-5-6-8-6-17a13 13 0 0 1 26 0c0 9-6 12-6 17zM18 42h12"/></svg>' };
  var SP = [[2, 26, 0], [62, 3, .35], [95, 62, .8], [8, 84, 1.15], [40, 5, 1.5], [73, 90, 1.85], [97, 28, .6]], n = 0;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mount(el, o) {
    o = o || {}; el.className = 'rk'; el.setAttribute('data-look', o.look || 'qora');
    el.innerHTML = '<div class="rk-glow"></div><div class="rk-sway"><div class="rk-plane"><div class="rk-card" style="--d:' + (1 + (n++ % 4) * 1.3) + 's">' + (o.face ? '<div class="rk-face rk-own">' + o.face + '</div>' : '<div class="rk-face"><div class="rk-l">' + LOGO + '<span class="rk-arc"></span><b class="rk-t">' + esc(o.title) + '</b>' + (o.badge ? '<span class="rk-b">' + esc(o.badge) + '</span>' : '') + '</div><div class="rk-r">' + (ICON[o.icon] || ICON.goya) + '</div></div>') + '<div class="rk-film"></div><div class="rk-rim"></div><div class="rk-glare"></div></div></div></div>' + (o.look === 'hoshiya' ? '<div class="rk-spark">' + SP.map(function (s) { return '<i style="--x:' + s[0] + '%;--y:' + s[1] + '%;--d:' + s[2] + 's"></i>'; }).join('') + '</div>' : '') + '<div class="rk-floor"></div>';
    function tilt(e) { var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.setProperty('--ry', (x * 28).toFixed(2) + 'deg'); el.style.setProperty('--rx', (-y * 22).toFixed(2) + 'deg'); el.style.setProperty('--gx', (x * 120).toFixed(1) + '%'); el.classList.add('rk-live'); }
    function rest() { ['--ry', '--rx', '--gx'].forEach(function (k) { el.style.removeProperty(k); }); el.classList.remove('rk-live'); }
    el.addEventListener('pointermove', tilt); ['pointerleave', 'pointercancel', 'pointerup'].forEach(function (t) { el.addEventListener(t, rest); });
    var io = new IntersectionObserver(function (es) { el.classList.toggle('rk-seen', es[0].isIntersecting); }); io.observe(el);
    return { destroy: function () { io.disconnect(); el.textContent = ''; } };
  }
  window.RonnaKarta = { mount: mount, logo: LOGO };
})();
