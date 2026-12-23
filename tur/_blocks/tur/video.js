/* Ronna block: tur/video. A dark cinema: the player fills the picture, the time line under it is the list of steps (--v = 0..1 of the whole line, follows the scroll).
   efir: four cameras are one stack of full-size videos, the 2x2 wall is only scale(.5) from the corners; at most two videos play, the small screens copy the playing one (canvas).
   dars: a board; kutubxona: posters. Prompt: 08-video.md */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, R = new URL('rasm/video/', document.currentScript.src).href;
  var map = function (a, f) { return a.map(f).join(''); }, rasm = function (n, c) { return '<img' + (c ? ' class="' + c + '"' : '') + ' src="' + R + n + '.jpg" alt="">'; };
  var KAM = [['sahna', 'Umumiy'], ['gitara', 'Gitara'], ['baraban', 'Baraban'], ['mikrofon', 'Boshlovchi']];
  var OQ = [['Aziza', 45], ['Bekzod', 45], ['Dilnoza', 44], ['Farrux', 18, 1], ['Gulnora', 45], ['Jasur', 43], ['Kamola', 45], ['Madina', 45], ['Nodir', 18, 1], ['Sardor', 44], ['Shahlo', 45], ['Umid', 42]];
  var FILM = [['chol', "Cho'l yo'li"], ['bulut', 'Bulutlar'], ['shahar', 'Shahar kechasi'], ['tog', "Tog' darasi"]];
  // y = x² − 4x + 3 on a board of 640 x 560: one unit is 86, the corner (0,0) stands at 170,350
  var P = (function () { var d = '', x; for (x = -.42; x <= 4.43; x += .05) d += (d ? 'L' : 'M') + (170 + x * 86).toFixed(1) + ' ' + (350 - (x * x - 4 * x + 3) * 60).toFixed(1); return d; })();
  var graf = function (c) { return '<svg class="' + c + '" viewBox="0 0 640 560"><g class="tr">' + map([0, 1, 2, 3, 4, 5, 6], function (i) { return '<path d="M' + (84 + i * 86) + ' 20V500"/>'; }) + map([0, 1, 2, 3, 4, 5, 6, 7], function (i) { return '<path d="M40 ' + (50 + i * 60) + 'H620"/>'; }) + '</g><path class="oq" d="M40 350H620M170 500V20"/><path class="eg" pathLength="100" d="' + P + '"/><g class="nq"><circle cx="256" cy="350" r="8"/><circle cx="428" cy="350" r="8"/><circle cx="342" cy="410" r="8"/><text x="236" y="386" text-anchor="end">1</text><text x="448" y="386">3</text><text x="342" y="452" text-anchor="middle">(2, −1)</text></g></svg>'; };
  var egri = 'M0 0C60 14 180 20 300 32L342 36C362 40 370 104 392 112C560 132 760 146 1000 156';

  var M = {
    efir: '<div class="tk-p">' + map(KAM, function (x, i) { return '<div class="tk-ka a' + i + '" data-n="' + x[0] + '"><video muted playsinline loop preload="none" poster="' + R + x[0] + '.jpg" src="' + R + x[0] + '.mp4"></video></div>'; }) +
      map(KAM, function (x, i) { return '<b class="tk-no n' + i + '">' + (i + 1) + ', ' + x[1] + '</b>'; }) + '<i class="tk-tn"></i><p class="tk-je"><i></i>Jonli efir</p><p class="tk-ts">1 248 tomoshabin</p>' +
      '<div class="tk-qa"><h4>Qatlamlar</h4>' + map(['Logotip', 'Sarlavha', 'Homiy', 'Subtitr'], function (x, i) { return '<p' + (i > 1 ? ' class="o"' : '') + '><span>' + x + '</span><i></i></p>'; }) + '</div><div class="tk-lg">Logotip</div><div class="tk-sa"><b>Yangi yil konserti</b><span>Ikkinchi bo\'lim</span></div>' +
      '<div class="tk-qu no"><canvas width="640" height="360"></canvas><em>720p</em></div><div class="tk-qu te"><canvas width="400" height="225"></canvas><em>480p</em></div><em class="tk-hd">1080p</em><p class="tk-su">Keyingi qo\'shiq siz uchun</p>' +
      '<div class="tk-ch"><h4>Chat</h4>' + map([['DK', 'Yozuv bo\'ladimi?', 'tn'], ['SA', 'Guruh nomi nima?'], ['', 'AI yashirdi: haqorat', 'ya'], ['MR', 'Ajoyib chiqdi'], ['JT', "Ovoz juda toza"]], function (x, i) { return '<p class="' + (x[2] || '') + '" style="--i:' + i + '">' + (x[0] ? q.av(x[0], 'och') : '<i class="ko">' + q.ic('eye') + '</i>') + '<span>' + x[1] + '</span></p>'; }) + '</div><div class="tk-sv"><small>Tomoshabin savoli</small><b>Yozuv bo\'ladimi?</b></div>' +
      '<div class="tk-yo"><h3>1 soat 24 daqiqa, 5 bo\'lim</h3><div>' + map([['pult', 'Kirish', '00:00'], ['gitara', "Birinchi qo'shiq", '06:20'], ['mikrofon', 'Suhbat', '24:10'], ['baraban', "Ikkinchi bo'lim", '38:45'], ['sahna', 'Yakun', '1:16:30']], function (x, i) { return '<p style="--i:' + i + '">' + rasm(x[0]) + '<b>' + x[1] + '</b><span>' + x[2] + '</span></p>'; }) + '</div></div></div>',
    dars: '<div class="tk-p tk-ds"><div class="tk-do"><p class="fr">y = x² − 4x + 3</p>' + graf('tk-gr') + '</div>' +
      '<div class="tk-pa" data-k="2"><h3>Davomat</h3><div class="oq">' + map(OQ, function (x) { return '<p' + (x[2] ? ' class="ji"' : '') + '>' + q.av(x[0][0], x[2] ? 'qiz' : 'och') + '<b>' + x[0] + '<small>' + x[1] + ' daqiqa' + (x[2] ? ', jim' : '') + '</small></b></p>'; }) + '</div></div>' +
      '<div class="tk-pa" data-k="3"><small>Savol, 12 kishi javob berdi</small><h3>x² − 4x + 3 = 0 ildizlari?</h3>' + map([['1 va 3', 8, 1], ['−1 va −3', 3], ['2 va −1', 1]], function (x) { return '<div class="jv' + (x[2] ? ' to' : '') + '"><p><b>' + x[0] + '</b><span>' + x[1] + ' kishi</span></p><i style="--w:' + (x[1] / 12).toFixed(3) + '"></i></div>'; }) + '<p class="ai"><u>AI</u> Ishorada xato ko\'p</p></div>' +
      '<div class="tk-ko"><small>Dars konspekti</small><h3>Kvadrat tenglama</h3><div><ol><li>Ildizlar: grafik x o\'qini kesgan joy, 1 va 3</li><li>Uchi: x = 2, y = −1</li><li>Ishora: qavs ochilganda almashadi</li></ol>' + graf('tk-gk') + '</div>' + map([['04:10', 'ildizlar'], ['12:30', 'uchi'], ['21:05', 'mashq']], function (x) { return '<p>' + q.ic('play') + '<b>' + x[0] + '</b>' + x[1] + '</p>'; }) + '</div></div>',
    kutubxona: '<div class="tk-p tk-ku"><div class="tk-af">' + rasm('afisha-tog') + '</div><div class="tk-ax"><h3>Tog\' darasi</h3><p>Hujjatli film, 52 daqiqa</p><span class="tq-b oq">' + q.ic('play') + 'Ko\'rish</span></div>' +
      '<div class="tk-qd"><p>' + q.ic('find') + '<b class="qd"></b></p><div><b>Cho\'l yo\'li</b>12:40 da aytilgan</div></div><div class="tk-ro">' + map(FILM, function (x, i) { return '<p class="f' + i + '">' + rasm('afisha-' + x[0]) + '<b>' + x[1] + '</b></p>'; }) + '</div>' +
      '<div class="tk-tv"><div class="ek">' + rasm('afisha-chol') + '<p class="sb"></p><div class="pl"><b>12:40</b><i><u></u></i><b>37:40</b></div></div></div><div class="tk-tl2"><div class="ek">' + rasm('afisha-chol') + '<span class="pz">' + q.ic('pause') + '</span><div class="pl"><b>12:40</b><i><u></u></i></div></div></div><p class="tk-ti"><span class="on">O\'zbek</span><span>Rus</span><span>Ingliz</span></p>' +
      '<div class="tk-st"><div class="ra"><b>61%</b><span>oxirigacha ko\'rgan</span></div><svg viewBox="0 0 1000 260" preserveAspectRatio="none"><path class="to" d="M0 65H1000M0 130H1000M0 195H1000"/><path class="yu" d="' + egri + 'V260H0Z"/><path class="ch" pathLength="100" vector-effect="non-scaling-stroke" d="' + egri + '"/><path class="tsh" vector-effect="non-scaling-stroke" d="M342 36C362 40 370 104 392 112"/></svg><p class="ay"><u>AI</u> 14:20 da uzun kirish bor</p><p class="os"><span>0:00</span><span>14:20</span><span>37:40</span></p></div></div>'
  };

  T.chiz.video = function (host, api) {
    var id, ro, V = [], k0 = 0, n = 1, raf = 0, kor = true, tart = [], KV = [], KC, tk = 0;
    // which cameras play; the others stand still on their picture
    function oyna(a) { tart = a; V.forEach(function (v) { var on = kor && !document.hidden && !api.RM && !api.tinch && a.indexOf(v.parentNode.dataset.n) >= 0; if (on && v.paused) { var p = v.play(); if (p) p.catch(function () {}); } else if (!on && !v.paused) v.pause(); }); }
    var io = new IntersectionObserver(function (e) { kor = e[e.length - 1].isIntersecting; oyna(tart); }); io.observe(host); document.addEventListener('visibilitychange', function () { oyna(tart); });
    // the notebook and the phone show the same frame as the big screen
    function nus(rasm1) { var v = V[1]; KV.forEach(function (c, i) { var s = v && v.readyState > 1 ? v : rasm1; if (s) KC[i].drawImage(s, 0, 0, c.width, c.height); }); }
    function kadr() { raf = 0; if (id !== 'efir' || k0 !== 3) return; if (++tk % 2) nus(); if (!api.RM && !api.tinch) raf = requestAnimationFrame(kadr); }
    return {
      mahsulot: function (p) {
        id = p.id; n = p.qadamlar.length; k0 = 0; host.innerHTML = '<div class="tk tk-' + id + '"><div class="tk-v">' + M[id] + '<div class="tk-t"><div class="ln"><i></i><u></u></div>' + p.qadamlar.map(function (s, i) { return '<button type="button" tabindex="-1" data-qadam="' + (i + 1) + '">' + s.nom + '</button>'; }).join('') + '</div></div></div>';
        ro = host.firstChild; ro.style.setProperty('--n', n); V = [].slice.call(host.querySelectorAll('video')); V.forEach(function (v) { v.muted = true; }); KV = [].slice.call(host.querySelectorAll('canvas')); KC = KV.map(function (c) { return c.getContext('2d'); });
        if (KV.length) { var g = new Image(); g.onload = function () { nus(g); }; g.src = R + 'gitara.jpg'; }
      },
      qadam: function (k) {
        k0 = k; ro.classList.remove('b1', 'b2'); [].forEach.call(host.querySelectorAll('.tk-t button'), function (b, i) { b.classList.toggle('on', i + 1 === k); }); if (!k) ro.style.setProperty('--v', 0);
        if (id === 'efir') { oyna(k === 0 ? ['sahna'] : k === 1 ? ['sahna', 'gitara'] : ['gitara']); if (k === 3 && !raf) kadr(); }
        if (id === 'kutubxona') { var s = host.querySelector('.qd'); s.textContent = ''; if (k === 1) api.kech(function () { api.yoz(s, 'karvon', 700); }, 700); if (k === 2) api.yoz(host.querySelector('.sb'), "Karvon tong otguncha yo'lda bo'ldi", 1600); if (k === 3) api.son(host.querySelector('.ra b'), 61, { f: function (v) { return Math.round(v) + '%'; } }); }
        api.kech(function () { ro.classList.add('b1'); }, 1000); api.kech(function () { ro.classList.add('b2'); }, 2200);
      },
      oq: function (k, f) { ro.classList.toggle('kt', id === 'efir' && k === 1 && f > .5); ro.style.setProperty('--v', ((k - 1 + f) / n).toFixed(4)); },
      tozala: function () { V.forEach(function (v) { v.pause(); }); V = []; if (raf) cancelAnimationFrame(raf); raf = 0; }
    };
  };
})();
