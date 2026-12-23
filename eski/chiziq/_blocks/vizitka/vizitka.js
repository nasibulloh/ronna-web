/* Ronna business card, front and back. Lines come from the logo: its R, its planet rim, its red bar, its n-n arches.
   RonnaVizitka.front(el,{line:'a'..'l' or a mark name,look}) / .back(el,{look,name,role,phone,telegram,mail,site}). Uses ../karta (3D, film, rim). */
(function () {
  var R = 'M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z', LEG = 'M50 60H76L104 120H76Z';
  function parallel(n, f) { var s = ''; for (var i = 0; i < n; i++) s += f(i, i / (n - 1)); return s; }
  var LINE = {
    // a: the whole R in one unbroken line that comes from the left edge and leaves to the right
    a: '<path class="v-ln" d="M-40 446C170 470 430 476 520 440C562 422 566 396 566 356V152C566 122 582 108 612 108H704C772 108 806 150 806 203C806 256 770 298 704 298H652C612 298 606 322 632 350L724 448C764 490 840 474 950 418"/>',
    // b: the planet rim of the second logo with one orbit round it
    b: '<circle class="v-ln thin" cx="672" cy="250" r="132" opacity=".35"/><path class="v-ln" d="M744 139A132 132 0 1 1 566 330"/><path class="v-ln thin" d="M404 372C470 420 640 372 770 282C880 206 940 130 902 96C872 70 800 88 742 118"/><circle class="v-dot" cx="404" cy="372" r="13"/>',
    // c: many fine lines gather into the red bar of the R
    c: parallel(13, function (i, t) { var y = 96 + i * 25.6; return '<path class="v-ln hair" style="opacity:' + (.35 + .65 * t).toFixed(2) + '" d="M940 ' + (20 + i * 38) + 'C820 ' + (40 + i * 34) + ' 800 ' + y + ' 700 ' + y + 'H600"/>'; }) + '<rect class="v-bar" x="566" y="84" width="34" height="332" rx="4"/>',
    // d: the n-n arches of the word, as one walking line
    d: '<path class="v-ln" d="M452 560V300A62 62 0 0 1 576 300V356A62 62 0 0 0 700 356V240A62 62 0 0 1 824 240V296A62 62 0 0 0 948 296V120"/>',
    // e: the echo of the R: outlines spreading like rings on water
    e: '<g transform="translate(560 92) scale(2.65)">' + [96, 76, 56, 36, 16].map(function (w, i) { return '<path d="M6 0V120M21 11H58A23 23 0 0 1 58 57H21M63 60L90 120" fill="none" stroke-linejoin="round" stroke-linecap="round" class="v-ring" style="stroke-width:' + w + ';opacity:' + (.3 + i * .17).toFixed(2) + '"/><path d="M6 0V120M21 11H58A23 23 0 0 1 58 57H21M63 60L90 120" fill="none" stroke-linejoin="round" stroke-linecap="round" class="v-gap" style="stroke-width:' + (w - 2.6) + '"/>'; }).join('') + '</g>',
    // f: a huge R cut by the edge of the card, only its outline, with the solid red bar
    f: '<g transform="translate(520 -70) scale(5.3)"><rect class="v-bar" width="12" height="120"/><path class="v-out" d="' + R + '"/><path class="v-out" d="' + LEG + '"/></g>'
  };
  // g..l: second set
  function inR(x, y) { // logo R in its own 104 x 120 units
    if (x >= 0 && x <= 12 && y >= 0 && y <= 120) return 'b';
    if (y >= 60 && y <= 120) { var l = 50 + (y - 60) * .433, r = 76 + (y - 60) * .467; if (x >= l && x <= r) return 'l'; }
    if (x >= 21 && y >= 0 && y <= 68) { if (x <= 58) return (y <= 22 || y >= 46) ? 'r' : ''; var d = Math.hypot(x - 58, y - 34); return d <= 34 && d >= 12 ? 'r' : ''; }
    return '';
  }
  // g: the R as a small neural network
  LINE.g = (function () {
    var P = [[6, 0], [6, 24], [6, 48], [6, 72], [6, 96], [6, 120], [26, 11], [44, 11], [62, 11], [78, 19], [84, 34], [78, 50], [62, 57], [44, 57], [26, 57], [70, 74], [78, 90], [86, 106], [94, 120]], k = 3.1, X = 548, Y = 64, o = '';
    var L = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [12, 15], [15, 16], [16, 17], [17, 18]], T = [[1, 6], [1, 14], [2, 14], [6, 14], [7, 13], [8, 12], [7, 12], [9, 11], [3, 14], [3, 13], [4, 13], [4, 15], [5, 16], [13, 15], [11, 15], [5, 18]];
    T.forEach(function (t) { o += '<path class="v-ln hair" opacity=".32" d="M' + (X + P[t[0]][0] * k) + ' ' + (Y + P[t[0]][1] * k) + 'L' + (X + P[t[1]][0] * k) + ' ' + (Y + P[t[1]][1] * k) + '"/>'; });
    L.forEach(function (t) { o += '<path class="v-ln thin" d="M' + (X + P[t[0]][0] * k) + ' ' + (Y + P[t[0]][1] * k) + 'L' + (X + P[t[1]][0] * k) + ' ' + (Y + P[t[1]][1] * k) + '"/>'; });
    P.forEach(function (q, i) { o += '<circle class="v-dot" cx="' + (X + q[0] * k) + '" cy="' + (Y + q[1] * k) + '" r="' + (i % 3 ? 8 : 12) + '"/>'; });
    return o;
  })();
  // h: the flag cut: a red block and a hard diagonal, the R bar leaning
  LINE.h = '<path class="v-bar" d="M700 0H900V500H560Z"/><path class="v-cut" d="M664 0H686L546 500H524Z"/>';
  // i: the R in printed dots, growing to the right
  LINE.i = (function () { var o = '', k = 3.05, X = 540, Y = 68; for (var y = 2; y <= 120; y += 5.4) for (var x = 1; x <= 106; x += 5.4) { var z = inR(x, y); if (z) o += '<circle class="' + (z === 'b' ? 'v-dot' : 'v-pt') + '" cx="' + (X + x * k).toFixed(1) + '" cy="' + (Y + y * k).toFixed(1) + '" r="' + (3.2 + 4.2 * (x / 106)).toFixed(1) + '"/>'; } return o; })();
  // j: the slogan drawn: a tangle that becomes one straight line
  LINE.j = (function () { // loops shrink while the centre walks to the right, then the line runs straight
    var d = '', n = 900; for (var i = 0; i <= n; i++) { var a = i / n, w = Math.pow(Math.max(0, 1 - a / .86), 1.15), e = a * a * (3 - 2 * a), x = 545 + e * 255 + 122 * w * Math.cos(a * 58) * (1 + .3 * Math.sin(a * 19)), y = 250 + 142 * w * Math.sin(a * 47 + .6) * (1 + .25 * Math.cos(a * 23)); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    return '<path class="v-ln tangle" d="' + d + 'H960"/>';
  })();
  // k: the one-line R again, in white, for the full red card
  LINE.k = LINE.a.replace('v-ln', 'v-ln white');
  // l: almost nothing: one red bar on the edge
  LINE.l = '<rect class="v-bar" x="866" y="0" width="34" height="500"/>';
  // rorbita: the logo's own R, untouched, inside a ring of threads; the far half of the ring runs behind it, the near half in front, a small planet goes round (owner, 2026-12-24)
  LINE.rorbita = (function () {
    function arc(i, front) { var a = 184 + i * 6, b = a * .27; return 'M' + (front ? -a : a) + ' 0A' + a + ' ' + b.toFixed(1) + ' 0 0 0 ' + (front ? a : -a) + ' 0'; }
    function ring(front) { var o = ''; for (var i = 0; i < 8; i++) o += '<path d="' + arc(i, front) + '" fill="none" stroke="#E10014" stroke-width="' + (1.3 + 2.5 * Math.pow(Math.sin(Math.PI * (i + .6) / 8.2), 2)).toFixed(2) + '" opacity="' + (front ? 1 : .55) + '"/>'; return o; }
    function planet(front) { return '<g opacity="' + (front ? 1 : 0) + '"><circle class="o-pl" r="17"/><circle cx="-5" cy="-6" r="5" fill="#FF8A90"/><animateMotion dur="11s" repeatCount="indefinite" calcMode="linear" keyTimes="0;.5;1" keyPoints="' + (front ? '0;1;1' : '0;0;1') + '" path="' + arc(3.5, front) + '"/><animate attributeName="opacity" dur="11s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;.5" values="' + (front ? '1;0' : '0;1') + '"/></g>'; }
    var T = '<g transform="translate(668 250) rotate(-19)">';
    return T + ring(false) + planet(false) + '</g><g transform="translate(546 109) scale(2.35)"><rect class="v-bar" width="12" height="120"/><g fill="currentColor"><path d="' + R + '"/><path d="' + LEG + '"/></g></g>' + T + '<path d="' + arc(3.5, true) + '" fill="none" stroke="var(--face,#1f1e21)" stroke-width="27" class="o-gap"/>' + ring(true) + planet(true) + '</g>';
  })();
  var DEF = '<defs><linearGradient id="vg" x1="0" x2="1"><stop offset="0" stop-color="#8A000C" stop-opacity="0"/><stop offset=".3" stop-color="#C40011"/><stop offset=".7" stop-color="#F5182B"/><stop offset="1" stop-color="#FF4A56"/></linearGradient><linearGradient id="vb" gradientUnits="userSpaceOnUse" x1="0" x2="900"><stop offset="0" stop-color="#8A000C" stop-opacity="0"/><stop offset=".14" stop-color="#A80010"/><stop offset=".34" stop-color="#D00013"/><stop offset=".72" stop-color="#F5182B"/><stop offset="1" stop-color="#FF4A56"/></linearGradient></defs>';
  // Ronna's own marks (belgi.js), by name: r, tugun, cheksiz, lenta, nol, galaktika, sayyora, tuynuk, robot, chip, neyron
  Object.keys(window.RonnaBelgi || {}).forEach(function (k) { var b = RonnaBelgi[k]; if (LINE[k]) return;
    LINE[k] = '<mask id="vm" maskUnits="userSpaceOnUse" x="-60" y="-20" width="1020" height="540">' + b.c.map(function (c) { return '<path class="v-dr" pathLength="1" style="stroke-width:' + b.w + '" d="' + c + '"/>'; }).join('') + '</mask><g mask="url(#vm)"><path class="v-bl" d="' + b.d + '"/></g>' + (b.x ? '<path class="v-bl v-dt" d="' + b.x + '"/>' : ''); });
  var uid = 0; // each card keeps its own gradient, so hiding one card never empties another
  function own(h) { var id = 'vg' + (++uid); return h.replace('id="vm"', 'id="' + id + 'm"').replace('url(#vm)', 'url(#' + id + 'm)').replace('id="vg"', 'id="' + id + '"').replace('id="vb"', 'id="' + id + 'b"').replace(/class="v-bl( v-dt)?"/g, 'class="v-bl$1" style="fill:url(#' + id + 'b)"').replace(/class="v-ln"/g, 'class="v-ln" style="stroke:url(#' + id + ')"'); }
  function svg(k) { return '<svg class="v-art" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + own(DEF + LINE[k]) + '</svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function front(el, o) { return RonnaKarta.mount(el, { look: o.look, face: svg(o.line) + '<div class="v-front">' + RonnaKarta.logo + '<p>' + (o.slogan || 'Muammodan yechimgacha.') + '</p></div>' }); }
  function back(el, o) {
    var q = window.RonnaQR, rows = [o.phone, o.telegram, o.mail, o.site].filter(Boolean).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
    return RonnaKarta.mount(el, { look: o.look, face: '<div class="v-back"><div class="v-who"><b>' + esc(o.name) + '</b><em>' + esc(o.role) + '</em><div class="v-rows">' + rows + '</div></div>' + '<div class="v-qr"><svg viewBox="-2 -2 ' + (q.size + 4) + ' ' + (q.size + 4) + '" role="img" aria-label="QR kod"><rect x="-2" y="-2" width="' + (q.size + 4) + '" height="' + (q.size + 4) + '" rx="1.6" fill="#fff"/><path d="' + q.path + '" fill="#0B0B0C"/></svg><small>Skanerlang</small></div></div>' });
  }
  // pair(el, {line, look, name, ...}): one card with two sides. The back carries the same mark, small; a click or Enter turns it over.
  function pair(el, o) {
    var q = window.RonnaQR, k = q.size + 4, rows = [o.phone, o.telegram, o.mail, o.site].filter(Boolean).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
    var small = own(DEF + '<g transform="translate(496 282) scale(.425)">' + LINE[o.line] + '</g>');
    front(el, { line: o.line, look: o.look, slogan: o.slogan || ' ' });
    var tmp = document.createElement('div');
    RonnaKarta.mount(tmp, { look: o.look, face: '<svg class="v-art" viewBox="0 0 900 500" aria-hidden="true">' + small + '</svg><div class="v-b2"><b>' + esc(o.name) + '</b><em>' + esc(o.role) + '</em><div class="v-rows">' + rows + '</div></div><svg class="v-q2" viewBox="-2 -2 ' + k + ' ' + k + '" role="img" aria-label="QR kod"><rect x="-2" y="-2" width="' + k + '" height="' + k + '" rx="1.6" fill="#fff"/><path d="' + q.path + '" fill="#0B0B0C"/></svg>' }).destroy;
    var bk = tmp.querySelector('.rk-card'); bk.classList.add('rk-bk'); el.querySelector('.rk-plane').append(bk);
    el.classList.add('v-pair'); el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Vizitkani aylantirish');
    function turn(b) { el.classList.toggle('v-back-on', b); }
    el.addEventListener('click', function () { turn(); }); el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(); } });
    return { turn: turn };
  }
  // national(el, {pattern, look, name, ...}): the pattern (naqsh.js) covers the whole card, like a bank card; the one-line R lies over it
  function layers(p) { return RonnaNaqsh[p].map(function (l) { return '<path d="' + l.d + '" ' + (l.s ? 'fill="none" stroke="var(--n' + l.t + ')" stroke-width="' + l.s + '"' : 'fill="var(--n' + l.t + ')"') + '/>'; }).join(''); }
  // the R on a national card (option mark): logo, qolda (script), aks (echo), nuqta (dots), ip (threads), medal (logo R in a round shield). n-hl = the card colour round it, so it stands clear of the pattern
  function natMark(k) {
    var B = window.RonnaBelgi || {}, G = '<path d="' + R + '"/><path d="' + LEG + '"/>', at = function (x, y, s, h) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + h + '</g>'; }, bar = '<rect class="n-bar" width="12" height="120"/>';
    function thick(b, w) { return b.c.map(function (c) { return '<path class="n-hl" style="stroke-width:' + w + '" d="' + c + '"/>'; }).join(''); }
    if (k === 'qolda') return thick(B.r, 52) + '<path class="n-ink" d="' + B.r.d + '"/>';
    if (k === 'ip') return thick(B.rip, 24) + '<path class="n-ink" d="' + B.rip.d + '"/>';
    var hl = '<g class="n-hf"><path d="M0 0H58A34 34 0 0 1 80 60L104 120H0Z"/></g>';
    if (k === 'aks') { var E = 'M6 0V120M21 11H58A23 23 0 0 1 58 57H21M63 60L90 120'; return at(556, 84, 2.75, '<path class="n-hl" style="stroke-width:74" d="' + E + '"/>' + [64, 48, 32, 16].map(function (w) { return '<path class="n-rg" style="stroke-width:' + w + '" d="' + E + '"/><path class="n-hl" style="stroke-width:' + (w - 3) + '" d="' + E + '"/>'; }).join('')); }
    if (k === 'nuqta') return at(540, 68, 3.05, hl) + '<g class="n-dots">' + LINE.i + '</g>';
    if (k === 'medal') return '<circle class="n-disc" cx="662" cy="250" r="176"/><circle class="n-c1" cx="662" cy="250" r="164"/><circle class="n-c2" cx="662" cy="250" r="152"/>' + at(662 - 88, 250 - 96, 1.6, bar + '<g class="n-ink">' + G + '</g>');
    return at(548, 66, 3.1, hl + bar + '<g class="n-ink">' + G + '</g>');
  }
  function national(el, o) {
    var id = 'nq' + (++uid), q = window.RonnaQR, k = q.size + 4, rows = [o.phone, o.telegram, o.mail, o.site].filter(Boolean).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
    var soft = '<defs><radialGradient id="' + id + 'g"><stop offset=".45" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="500"><rect width="900" height="500" fill="#fff"/><ellipse cx="222" cy="122" rx="315" ry="128" fill="url(#' + id + 'g)"/></mask></defs>';
    RonnaKarta.mount(el, { look: o.look, face: '<svg class="v-art v-nat" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + soft + '<g mask="url(#' + id + ')"><g class="n-pat">' + layers(o.pattern) + '</g></g><g class="n-mark">' + natMark(o.mark) + '</g></svg><div class="v-front">' + RonnaKarta.logo + '</div>' });
    var tmp = document.createElement('div');
    RonnaKarta.mount(tmp, { look: o.look, face: '<svg class="v-art v-nat" viewBox="0 0 900 500" aria-hidden="true"><defs><clipPath id="' + id + 'c"><path d="M600 0H900V500H600Z"/></clipPath></defs><g clip-path="url(#' + id + 'c)">' + layers(o.pattern) + '</g><path d="M600 0V500" stroke="#E10014" stroke-width="7"/></svg><div class="v-b2"><b>' + esc(o.name) + '</b><em>' + esc(o.role) + '</em><div class="v-rows">' + rows + '</div></div><svg class="v-q2 v-q3" viewBox="-2 -2 ' + k + ' ' + k + '" role="img" aria-label="QR kod"><rect x="-2" y="-2" width="' + k + '" height="' + k + '" rx="1.6" fill="#fff"/><path d="' + q.path + '" fill="#0B0B0C"/></svg>' });
    var bk = tmp.querySelector('.rk-card'); bk.classList.add('rk-bk'); el.querySelector('.rk-plane').append(bk); el.classList.add('v-pair', 'v-natc'); if (o.pal) el.setAttribute('data-pal', o.pal);
    el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'Vizitkani aylantirish');
    function turn(b) { el.classList.toggle('v-back-on', b); }
    el.addEventListener('click', function () { turn(); }); el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(); } });
    return { turn: turn };
  }
  window.RonnaVizitka = { front: front, back: back, pair: pair, national: national, art: function (k) { return DEF + LINE[k]; }, lines: Object.keys(LINE) };
})();
