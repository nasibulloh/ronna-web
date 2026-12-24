/* Ronna block: yangi/sahifa (2026-12-24): the page of one service, /yangi-xizmat/<id>/. One screen: name, one sentence, what is inside on the left, the living picture on the right. Then the form and the next service.
   RonnaYangi.sahifa('devops', { ildiz: '../../' })      address #3 = third item */
(function () {
  'use strict';
  var Y = window.RonnaYangi, T = window.RonnaTur, map = function (a, f) { return a.map(f).join(''); };
  var LOGO = '<svg viewBox="0 0 480 120" aria-hidden="true"><rect width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></svg>';
  Y.sahifa = function (id, o) {
    var x = Y.top(id), I = o.ildiz, n = Y.X[(Y.X.indexOf(x) + 1) % Y.X.length], uy = I + (/\/ronna-web\//.test(location.pathname) ? 'iplar-ronna-yangi/' : 'signal-v3/iplar-yangi/'), cur = -1, J = null; try { var esk = sessionStorage.getItem('ronna-uy'); if (/^\/[^\/]/.test(esk || '')) uy = esk; } catch (e) {} Y.ildiz = I + 'yangi-xizmat/';
    var tl = function (k) { return '<a href="' + Y.manzil(k.id) + '"' + (k === x ? ' aria-current="page"' : '') + '>' + k.nom + '</a>'; }, el = document.createElement('div'); el.className = 'tu yx'; el.setAttribute('data-fon', document.documentElement.getAttribute('data-theme') === 'dark' ? 'tun' : 'oq');
    el.innerHTML = '<a class="tu-o" href="#ariza">Arizaga o\'tish</a><header class="tu-top"><a class="tu-lg" href="' + uy + '" aria-label="Ronna bosh sahifasi">' + LOGO + '</a><nav aria-label="Asosiy"><details><summary>Xizmatlar</summary><div class="tu-dd">' + map(Y.X, tl) + '</div></details></nav><a class="tu-b tu-cta" href="#ariza">Loyihani boshlash ' + Y.ok + '</a></header>' +
      '<main><section class="yx-h"><div class="yx-m"><p class="yx-y"><a href="' + uy + '#x-' + id + '">Xizmatlar</a><span>' + Y.yon[x.y] + '</span></p><h1>' + x.nom + '</h1><p class="yx-g">' + x.gap + '</p><div class="yx-r" role="group" aria-label="Ichida nima bor">' + map(x.ich, function (k, i) { return (k[3] ? '<p class="yx-gr">' + k[3] + '</p>' : '') + '<button type="button" data-k="' + i + '" aria-pressed="false"><b>' + k[0] + '</b><span><em>' + k[1] + '</em></span></button>'; }) + '</div><a class="yx-b">Bosqichma-bosqich ko\'rish ' + Y.ok + '</a></div><div class="yx-s" aria-hidden="true"></div></section>' +
      '<section class="tu-ar" id="ariza" aria-labelledby="tu-ah"></section><section class="tu-key"><a href="' + Y.manzil(n.id) + '"><small>Keyingi xizmat</small><b>' + n.nom + '</b><span>' + n.gap + '</span></a></section></main>' +
      '<footer class="tu-f"><nav aria-label="Boshqa xizmatlar"><h2>Boshqa xizmatlar</h2>' + map(Y.X.filter(function (k) { return k !== x; }), tl) + '</nav><div class="tu-fb"><a class="tu-lg" href="' + uy + '" aria-label="Ronna bosh sahifasi">' + LOGO + '</a><small>Ekranlardagi ism, summa va ko\'rsatkichlar namuna.' + (id === 'ai' ? ' Videolar: Intel IoT DevKit (CC BY 4.0, qirqilgan) va Mixkit.' : '') + '</small></div></footer>';
    document.body.appendChild(el); document.title = 'Ronna: ' + x.nom;
    var B = [].slice.call(el.querySelectorAll('.yx-r button')), S = el.querySelector('.yx-s'), D = el.querySelector('details'), BQ = el.querySelector('.yx-b');
    T.ariza.mount(el.querySelector('#ariza'), x.ich.map(function (k) { return k[0]; }));
    function tanla(i, boshi) {
      if (i === cur) return; cur = i; var v = x.ich[i][2]; B.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); }); if (J) J.destroy(); S.classList.remove('kir'); void S.offsetWidth; S.classList.add('kir');
      J = Y.rasm(S, v); if (J.play) J.play();
      var pr = v[0] === 'tur' && T.matn[v[1]].mahsulotlar[v[2]], bor = !!(pr && pr.id !== v[1]); BQ.classList.toggle('yoq', !bor); if (bor) BQ.href = I + 'tur/' + v[1] + '/?u=3#' + pr.id + (v[3] ? '/' + v[3] : ''); else BQ.removeAttribute('href'); T.ariza.tanla(x.ich[i][0]);   // the button opens the full earlier page of this product
      var r = B[i].parentNode; if (r.scrollWidth > r.clientWidth) r.scrollLeft = B[i].offsetLeft - 20; if (!boshi) history.replaceState(null, '', '#' + (i + 1));
    }
    B.forEach(function (b, i) { b.addEventListener('click', function () { tanla(i); }); });
    document.addEventListener('click', function (e) { if (D.open && !D.contains(e.target)) D.open = false; }); addEventListener('keydown', function (e) { if (e.key === 'Escape' && D.open) { D.open = false; D.firstChild.focus(); } });
    var h = +location.hash.slice(1); tanla(h >= 1 && h <= x.ich.length ? h - 1 : 0, true); addEventListener('hashchange', function () { var h = +location.hash.slice(1); if (h >= 1 && h <= x.ich.length) tanla(h - 1, true); });
    if (location.hash === '#ariza') el.querySelector('#ariza').scrollIntoView();
  };
})();
