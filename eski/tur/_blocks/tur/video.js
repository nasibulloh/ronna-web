/* Ronna block: tur/video, fourth version (2026-12-24, owner: "Video streaming degani kamera va boshqa toollarda videolarni AI bilan stream analyze qilish ham"; and "Bor narsani yaratamiz deyish noto'g'ri").
   One screen: sources on the left (cameras, Zoom, a phone), the live picture, what the AI has seen on the right. Steps 1-2 are real detections (../koz/block.js follows real people in the clip);
   steps 3-4 are clips with sample words. Older versions: ~/ronna/_arxiv/tur-1224-b, tur-2026-12-24. .b1, .b2 = later moments of a step. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, B = document.currentScript.src, R = new URL('rasm/', B).href, KB = new URL('../koz/rasm/', B).href, map = function (a, f) { return a.map(f).join(''); };
  var vid = function (n) { return '<video muted playsinline loop preload="none" poster="' + R + 'video/' + n + '.jpg" src="' + R + 'video/' + n + '.mp4"></video>'; };
  var MAN = [["Do'kon", 'IP kamera', KB + 'dokon.jpg', 1], ['Sex', 'IP kamera', KB + 'ishchi.jpg', 2], ['Dars', 'Zoom', R + 'video/dars.jpg', 3], ['Jonli savdo', 'Telefon', R + 'video/kulol.jpg', 4], ['Turargoh', 'IP kamera', KB + 'turargoh.jpg', 0]];
  var XAB = { 1: ['user', "O'ng javon oldida xaridorlar to'xtayapti", 'Sotuvchiga aytildi'], 2: ['bell', "Ishchi texnika yo'liga kirdi", "Smena boshlig'iga xabar ketdi"], 3: ['doc', 'Konspekt va davomat tayyor', "O'quvchilarga yuborildi"], 4: ['cart', "Ko'za kartasi efirga chiqdi", 'Savatga 1 ta tushdi'] };
  var OQ = ['Aziza R.', 'Bekzod T.', 'Dilnoza K.', 'Jasur M.'];
  var S3 = '<div class="vt-c" data-k="3"><div class="vt-r">' + vid('dars') + '<span class="vt-m">Zoom, 9-sinf matematika</span><span class="vt-sb"><b>O\'qituvchi:</b> <span class="mz"></span></span></div><div class="vt-p"><b class="vt-h">Davomat <span><span class="n1">7</span> / 8</span></b>' + map(OQ, function (x, i) { return '<div class="vt-o" style="--i:' + i + '">' + q.av(x[0] + x.split(' ')[1][0], 'och') + '<b>' + x + '</b>' + q.ic('ok') + '</div>'; }) + '<div class="vt-o y">' + q.av('NX', 'och') + '<b>Nodir X.</b><em>Kirmadi</em></div>' +
    '<b class="vt-h ks">Konspekt</b>' + map([['04:10', 'Aylana tenglamasi'], ['11:35', 'Radiusni topish'], ['19:20', 'Vazifa: 14-mashq']], function (x, i) { return '<div class="vt-kn" style="--i:' + i + '"><time>' + x[0] + '</time><b>' + x[1] + '</b></div>'; }) + '</div></div>';
  var S4 = '<div class="vt-c" data-k="4"><div class="vt-r">' + vid('kulol') + '<span class="vt-m">Telefon, jonli efir</span><i class="vt-bx"><b>Sopol idish</b></i></div><div class="vt-p"><b class="vt-h">Tanilgan mahsulot</b><div class="vt-mh"><img src="' + R + 'sopol/koza.webp" alt=""><b>Ko\'za</b><span>' + q.pul(320000) + ' so\'m</span></div><b class="vt-h ks">Savollar <span>3</span></b>' + map([['Madina', 'Balandligi qancha?'], ['Olim', 'Samarqandga yetkazasizmi?'], ['Sevara', 'Qizil rangi bormi?']], function (x, i) { return '<div class="vt-sv" style="--i:' + i + '"><b>' + x[0] + '</b>' + x[1] + '</div>'; }) + '</div></div>';

  T.chiz.video = function (host, api) {
    var ro, kz = null, kl = '', k0 = 0, kor = true, sur = 0;   // sur: while the page is being scrolled the clips rest, or Chrome drops the whole page to their 25 frames
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { kor = e[e.length - 1].isIntersecting; yur(); }) : null; if (io) io.observe(host);
    function yur() {
      if (!ro) return; var ok = kor && !sur && !document.hidden && !api.RM && !api.tinch; if (kz) ok && k0 < 3 ? kz.play() : kz.pause();
      [].forEach.call(ro.querySelectorAll('.vt-c video'), function (v) { if (ok && +v.closest('.vt-c').dataset.k === k0) { if (v.paused) { v.preload = 'auto'; var p = v.play(); if (p) p.catch(function () {}); } } else if (!v.paused) v.pause(); });
    }
    function surish() { var bir = !sur; clearTimeout(sur); sur = setTimeout(function () { sur = 0; yur(); }, 160); if (bir) yur(); }
    document.addEventListener('visibilitychange', yur); if (!api.mini) addEventListener('scroll', surish, { passive: true });
    return {
      mahsulot: function () {
        host.innerHTML = '<div class="vt" data-n="0"><div class="vt-v"><div class="vt-w"><div class="vt-t"><b>Jonli tahlil</b><span>5 ta manba ulangan</span><em><i></i>Jonli</em></div><div class="vt-g"><div class="vt-l">' + map(MAN, function (x) { return '<div data-i="' + x[3] + '"><img src="' + x[2] + '" alt=""><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }) + '</div><div class="vt-s"><div class="vt-kz"></div>' + S3 + S4 + '<div class="vt-x"></div></div></div></div></div></div>';
        ro = host.firstChild; [].forEach.call(ro.querySelectorAll('video'), function (v) { v.muted = true; }); kl = 'dokon'; kz = RonnaKoz.mount(ro.querySelector('.vt-kz'), { klip: kl, kor: 'video', katta: !api.mini && !api.tor() });
      },
      qadam: function (k) {
        k0 = k; var n = k || 1, x = XAB[n], e = ro.querySelector('.vt-x'), mz = ro.querySelector('.mz'); ro.setAttribute('data-n', n); ro.setAttribute('data-b', k ? 0 : 1); ro.classList.remove('b1', 'b2'); [].forEach.call(ro.querySelectorAll('.vt-l>div'), function (d) { d.classList.toggle('on', +d.dataset.i === n); }); [].forEach.call(ro.querySelectorAll('.vt-c'), function (c) { c.classList.toggle('on', +c.dataset.k === n); });
        if (n < 3) { var kk = n === 2 ? 'ishchi' : 'dokon'; if (kk !== kl) kz.klip(kl = kk); }
        e.innerHTML = q.ic(x[0]) + '<b>' + x[1] + '</b><span>' + q.ic('ok') + x[2] + '</span>'; e.classList.toggle('qz', n === 2); yur();
        if (n === 3) { api.son(ro.querySelector('.n1'), 7, { ms: 1200 }); mz.textContent = ''; api.kech(function () { api.yoz(mz, "Radius ikki marta oshsa, aylana ham ikki marta uzayadi.", 2200); }, 500); }
        api.kech(function () { ro.classList.add('b1'); }, 700); api.kech(function () { ro.classList.add('b2'); }, n === 2 ? 2600 : 2200);
      },
      tozala: function () { if (ro) [].forEach.call(ro.querySelectorAll('.vt-c video'), function (v) { v.pause(); }); if (kz) kz.destroy(); kz = null; if (io) io.disconnect(); document.removeEventListener('visibilitychange', yur); removeEventListener('scroll', surish); ro = null; }
    };
  };
})();
