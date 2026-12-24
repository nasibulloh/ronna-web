/* Ronna block: yangi/sahifa (2026-12-24): the page of one service, /yangi-xizmat/<id>/. One screen: name, one sentence, what is inside on the left, the living picture on the right. Then the form and the next service.
   RonnaYangi.sahifa('devops', { ildiz: '../../' })      address #3 = third item */
(function () {
  'use strict';
  var Y = window.RonnaYangi, T = window.RonnaTur, map = function (a, f) { return a.map(f).join(''); };
  var LOGO = '<svg viewBox="0 0 480 120" aria-hidden="true"><rect width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>';
  Y.sahifa = function (id, o) {
    var x = Y.top(id), I = o.ildiz, n = Y.X[(Y.X.indexOf(x) + 1) % Y.X.length], uy = I + (/\/ronna-web\//.test(location.pathname) ? 'iplar-ronna-yangi/' : 'signal-v3/iplar-yangi/'), cur = -1; try { var esk = sessionStorage.getItem('ronna-uy'); if (/^\/[^\/]/.test(esk || '')) uy = esk; } catch (e) {} Y.ildiz = I + 'yangi-xizmat/';
    var tl = function (k) { return '<a href="' + Y.manzil(k.id) + '"' + (k === x ? ' aria-current="page"' : '') + '>' + k.nom + '</a>'; }, el = document.createElement('div'); el.className = 'tu yx'; el.setAttribute('data-fon', document.documentElement.getAttribute('data-theme') === 'dark' ? 'tun' : 'oq');
    el.innerHTML = '<a class="tu-o" href="#ariza">Arizaga o\'tish</a><header class="tu-top"><a class="tu-lg" href="' + uy + '" aria-label="Ronna bosh sahifasi">' + LOGO + '</a><nav aria-label="Asosiy"><details><summary>Xizmatlar</summary><div class="tu-dd">' + map(Y.X, tl) + '</div></details></nav><a class="tu-b tu-cta" href="#ariza">Loyihani boshlash ' + Y.ok + '</a></header>' +
      '<main><section class="yx-h"><div class="yx-m"><p class="yx-y"><a href="' + uy + '#x-' + id + '">Xizmatlar</a><span>' + Y.yon[x.y] + '</span></p><h1>' + x.nom + '</h1><p class="yx-g">' + x.gap + '</p><div class="yx-r" role="group" aria-label="Turlari">' + map(x.ich, function (k, i) { return (k[3] ? '<p class="yx-gr">' + k[3] + '</p>' : '') + '<button type="button" data-k="' + i + '" aria-pressed="false">' + k[0] + '</button>'; }) + '</div></div>' +
      '<div class="yx-s"><div class="yx-b" aria-hidden="true"></div><div class="yx-t" aria-live="polite"></div></div></section>' +
      '<section class="tu-ar" id="ariza" aria-labelledby="tu-ah"></section><section class="tu-key"><a href="' + Y.manzil(n.id) + '"><small>Keyingi xizmat</small><b>' + n.nom + '</b><span>' + n.gap + '</span></a></section></main>' +
      '<footer class="oy">' + Y.oyoqHtml({ uy: uy, aloqa: '#ariza', tug: 'tu-b', logo: LOGO }) + '</footer>';
    document.body.appendChild(el); RonnaChang.oqim(el.querySelector('.yx-h')); RonnaChang.oqim(el.querySelector('.oy-t')); document.title = 'Ronna';
    var B = [].slice.call(el.querySelectorAll('.yx-r button')), S = el.querySelector('.yx-b'), M = el.querySelector('.yx-t'), D = el.querySelector('details'), W = Y.tavsif[id], SB = null, sk = id === 'ai' ? 'aiToliq' : id;
    T.ariza.mount(el.querySelector('#ariza'), x.ich.map(function (k) { return k[0]; }));
    // the sign of the chosen kind in dust, its name under it (timsol.js); the words below say what it does and what it gives
    function och() { if (SB || !window.RonnaTimsol) return; SB = RonnaTimsol(S, [sk], [[id === 'uy' ? x.ich[0][0] : x.nom].concat(x.ich.map(function (k) { return k[0]; }))], function (w, h) { var k = Math.min(h / 3.72, w / 4.1); return [0, -.13 * k, k]; }); SB.tanla(0, cur + 1); new IntersectionObserver(function (e) { SB.kor(e[0].isIntersecting); }).observe(S); }
    var hf = Promise.race([document.fonts && document.fonts.load ? document.fonts.load('700 120px Manrope', "Ag'") : 0, new Promise(function (r) { setTimeout(r, 2500); })]).catch(function () { }); addEventListener('ronna:timsol', function () { hf.then(och); }); hf.then(och);
    var li = function (a) { return '<ul>' + map(a, function (t, i) { return '<li style="--i:' + i + '">' + t + '</li>'; }) + '</ul>'; };
    function tanla(i, boshi) {
      if (i === cur) return; cur = i; var k = x.ich[i]; B.forEach(function (b, n) { b.setAttribute('aria-pressed', n === i); }); if (SB) SB.tanla(0, i + 1);
      M.innerHTML = '<h2 class="yx-n">' + k[0] + '</h2><p class="yx-p">' + k[1] + '</p><div class="yx-u"><div><h3>Nima qiladi</h3>' + li(W[i][0]) + '</div><div class="ber"><h3>Nima beradi</h3>' + li(W[i][1]) + '</div></div>'; T.ariza.tanla(k[0]);
      var r = B[i].parentNode; if (r.scrollWidth > r.clientWidth) r.scrollTo({ left: B[i].offsetLeft - (r.clientWidth - B[i].offsetWidth) / 2, behavior: boshi ? 'auto' : 'smooth' }); if (!boshi) history.replaceState(null, '', '#' + (i + 1));
    }
    B.forEach(function (b, i) { b.addEventListener('click', function () { tanla(i); }); });
    document.addEventListener('click', function (e) { if (D.open && !D.contains(e.target)) D.open = false; }); addEventListener('keydown', function (e) { if (e.key === 'Escape' && D.open) { D.open = false; D.firstChild.focus(); } });
    var h = +location.hash.slice(1); tanla(h >= 1 && h <= x.ich.length ? h - 1 : 0, true); addEventListener('hashchange', function () { var h = +location.hash.slice(1); if (h >= 1 && h <= x.ich.length) tanla(h - 1, true); });
    if (location.hash === '#ariza') el.querySelector('#ariza').scrollIntoView();
  };
})();
