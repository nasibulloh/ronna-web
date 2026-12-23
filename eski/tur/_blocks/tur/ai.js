/* Ronna block: tur/ai. What the AI sees, edge to edge: a camera, a satellite picture, an X-ray. No frame around the picture.
   .ta-v = the picture area: calc(100% - var(--mt)); in the banner it stands on the right and slides left with --kir. Prompt: 06-ai.md */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); }, KB = new URL('../koz/', document.currentScript.src).href;
  var ikki = function (a, b) { return '<span class="tq-b qiz ta-ik"><span class="a">' + a + '</span><span class="b">' + b + '</span></span>'; };
  var KL = ['ishchi', 'haydovchi', 'avtobus', 'oqim', 'ofis', 'dokon', 'turargoh', 'meva'], KN = ['Sex', 'Kabina', 'Avtobus', "Yo'lak", 'Ofis', "Do'kon", 'Turargoh', 'Saralash'];
  // people in the picture by hour (made-up sample) and how many entries into the danger area
  var SOAT = [1, 1, 1, 1, 2, 3, 6, 11, 14, 16, 17, 19, 12, 15, 21, 18, 17, 14, 9, 5, 3, 2, 2, 1], KIRDI = { 11: 1, 14: 5, 16: 1 };
  var izoh = function (k, b, s) { return '<p class="ta-iz" data-k="' + k + '"><b>' + b + '</b><span>' + s + '</span></p>'; };
  var NAV = [[114, '09:31'], [115, '09:35'], [116, '09:38'], [117, '09:40'], [118, '09:42']];

  ['drop', 'wind', 'truck'].forEach(function (n) { var I = RonnaEkran.kit.I; I[n] = I[n] || q.I[n] || q.I.dots; });   // icons of the hidden side lists

  T.chiz.ai = function (host, api) {
    var ro, id, V, S = {}, kz, kl, k0 = 0, kor = true, io;
    function sinf(c, on) { ro.classList.toggle(c, on); }
    function sahna(n, key, o) { return S[n] || (S[n] = T.sahna(host.querySelector('[data-s="' + n + '"]'), key, o)); }
    function yop() { Object.keys(S).forEach(function (x) { S[x].tozala(); }); S = {}; if (kz) kz.destroy(); kz = null; }
    function yurit() { if (!kz) return; kor && !ro.classList.contains('qot') && k0 !== 5 ? kz.play() : kz.pause(); }
    function olcham() { if (!kz) return; var W = V.clientWidth, H = V.clientHeight, w = Math.max(W, H * 16 / 9), e = kz.el.querySelector('.kz-v'); if (!W) return; e.style.width = w + 'px'; e.style.height = w * 9 / 16 + 'px'; e.style.left = (W - w) * (api.tor() || api.mini ? .3 : .5) + 'px'; e.style.top = (H - w * 9 / 16) / 2 + 'px'; }
    function klip(n) { if (kl === n) return; kl = n; kz.klip(n); [].forEach.call(host.querySelectorAll('.ta-kn [data-n]'), function (b) { b.classList.toggle('on', b.dataset.n === n); }); host.querySelector('.ta-km').textContent = RonnaKoz.klip[n].kam; }
    // the moment is held: the worker is cut out of the picture and goes into the message
    function ushla(n) {
      if (!kz || k0 !== 4) return; var f = kz.kadr(), w = f.L.filter(function (x) { return x.s === 'r'; })[0]; n = +n || 0; if (!api.RM && !api.tinch && n < 45 && (!w || f.v.seeking || f.v.readyState < 2)) return api.kech(function () { ushla(n + 1); }, 100);
      sinf('qot', true); yurit(); api.kech(function () { sinf('b2', true); }, 2700); var b = w ? w.b : [365, 118, 452, 395], e = kz.el.querySelector('.kz-v'), s = e.offsetWidth / 960, c = host.querySelector('.ta-su'), h = Math.min(540, (b[3] - b[1]) * 1.14), x = Math.max(0, Math.min(960 - h * .78, (b[0] + b[2]) / 2 - h * .39)), y = Math.max(0, Math.min(540 - h, (b[1] + b[3]) / 2 - h / 2)), g = c.getContext('2d');
      function chiz(i, W, H) { try { g.drawImage(i, x / 960 * W, y / 540 * H, h * .78 / 960 * W, h / 540 * H, 0, 0, c.width, c.height); } catch (_) { } }
      if (f.v.readyState > 1 && !f.v.seeking) chiz(f.v, f.v.videoWidth, f.v.videoHeight); else { var im = new Image(); im.onload = function () { chiz(im, im.naturalWidth, im.naturalHeight); if (f.v.readyState > 1) chiz(f.v, f.v.videoWidth, f.v.videoHeight); }; im.src = KB + 'rasm/ishchi.jpg'; }
      c.style.transition = 'none'; c.style.width = h * .78 * s + 'px'; c.style.height = h * s + 'px'; c.style.transform = 'translate(' + (e.offsetLeft + x * s) + 'px,' + (e.offsetTop + y * s) + 'px)'; void c.offsetWidth; c.style.transition = ''; sinf('b1', true); api.kech(function () { api.yur(c, '.ta-sj'); }, 450);
    }

    var M = {
      kamera: {
        h: '<div class="ta-v"><div class="ta-kz"></div><p class="ta-km"></p><div class="ta-kn">' + map(KL, function (n, i) { return '<button type="button" tabindex="-1" data-n="' + n + '"><img src="' + KB + 'rasm/' + n + '.jpg" alt="" decoding="async"><b>' + KN[i] + '</b></button>'; }) + '</div>' +
          '<div class="ta-xb"><i class="ta-sj"></i><div><small>Kamera 02, sex<em>14:32</em></small><b>Ishchi texnika yo\'liga kirdi</b>' + ikki("Ishni to'xtatish", q.ic('ok') + "To'xtatildi") + '</div></div>' +
          '<div class="ta-hs"><h3>Xavfli hududga 7 marta kirilgan,<br>5 tasi 14:00 atrofida</h3><p class="ta-lg"><span><i></i>Kadrdagi odamlar</span><span><i class="r"></i>Xavfli hududga kirilgan soat</span></p><div class="ta-us">' + map(SOAT, function (v, i) { return '<div' + (KIRDI[i] ? ' class="r"' : '') + ' style="--h:' + v / 21 + ';--i:' + i + '">' + (KIRDI[i] ? '<b>' + KIRDI[i] + '</b>' : '') + '<i></i><small>' + (KIRDI[i] || i === 6 || i === 20 || !i ? i + ':00' : '') + '</small></div>'; }) + '</div></div></div><canvas class="ta-su" width="312" height="400"></canvas>',
        bosh: function () { V = host.querySelector('.ta-v'); kl = ''; kz = RonnaKoz.mount(host.querySelector('.ta-kz'), { klip: 'ishchi', kor: 'video', katta: !api.mini && !api.tor() }); klip('ishchi'); olcham(); },
        qadam: function (k) { if (k !== 1) klip('ishchi'); kz.kor(k === 2 ? 'anonim' : k === 3 ? 'fazo' : 'video'); if (k === 4) { try { if (!api.RM && !api.tinch) kz.kadr().v.currentTime = 1.6; } catch (_) { } api.kech(ushla, 1500); } yurit(); }
      },
      dala: {
        h: '<div class="ta-v"><div class="ta-s" data-s="1"></div><div class="ta-s" data-s="2"></div><div class="ta-s" data-s="3"></div>' + izoh(1, '1 860', 'gektar kuzatuvda') + izoh(2, '78%', "sog'lom, 5 dalada o'sish orqada") + '<p class="ta-ln" data-k="2"><span>Kuchsiz</span><i></i><span>Sog\'lom</span></p>' + izoh(3, '4 ga', 'quruq joy topildi') + '<p class="ta-sh"><span>1-shlyuz<b>62%</b></span><span>2-shlyuz<b class="s2">40%</b></span></p>' +
          '<div class="ta-rj"><h3>Shu hafta</h3>' + map([['cal', 'Payshanba', 'Shamol 9 m/s, dori sepilmaydi'], ['cal', 'Juma', '3-dalaga suv'], ['cal', 'Shanba', 'Dori sepish']], function (x) { return '<p><b>' + x[1] + '</b><span>' + x[2] + '</span></p>'; }) + ikki('Tasdiqlash', q.ic('ok') + 'Tasdiqlandi') + '</div></div>',
        qadam: function (k, e) {
          var n = k < 3 ? 1 : k - 1, Y = { yashir: '.v-cap,.v-lg,.v-tb', y: .5 }; [].forEach.call(host.querySelectorAll('.ta-s'), function (x, i) { x.classList.toggle('on', i + 1 === n); });
          if (n === 1) { var a = sahna(1, 'x-dala', Y); if (!k) a.yur(0, 9); else if (k === 1) a.tur(.9); else a.yur(e === 2 ? 9 : .9, 9); }
          if (n === 2) { if (api.tor()) Y.x = .04; sahna(2, 'x-suv', Y).yur(3, 9.5); var s = host.querySelector('.s2'); s.textContent = '40%'; api.kech(function () { api.son(s, 75, { dan: 40, ms: 1800, f: function (v) { return Math.round(v) + '%'; } }); }, 3600); }
          if (n === 3) { sahna(3, 'x-havo', Y).yur(2, 16); api.kech(function () { sinf('b2', true); }, 2600); }
        }
      },
      shifokor: {
        h: '<div class="ta-v"><div class="ta-s on" data-s="1"></div><div class="ta-ch"><div class="ta-nv"><h3>Navbat</h3><div>' + map(NAV, function (x, i) { return '<p data-i="' + i + '" style="--y:' + i + '"><b>Bemor ' + x[0] + '</b><span>' + (i === 4 ? '<u>Shoshilinch</u>' : '') + x[1] + '</span></p>'; }) + '</div></div>' +
          '<div class="ta-ql"><h3>Bemor 118</h3><p><span><b>87%</b> O\'ng yuqori qism</span><em class="q">' + q.ic('ok') + 'Qabul qilindi</em></p><p><span><b>64%</b> Chap o\'rta qism</span><em>Rad etildi</em></p><div class="ta-xu"><small>Xulosa loyihasi</small><p class="yo"><span class="ora"></span><span class="yoz"></span></p><div>' + q.imzo() + '<b>Shifokor imzoladi</b></div></div></div></div></div>',
        x: "O'ng o'pkaning yuqori qismida soyalanish. KT tekshiruvi tavsiya etiladi.",
        bosh: function () { host.querySelector('.ora').textContent = this.x; sahna(1, 'x-rentgen', { moslash: 'contain', yashir: '.v-cap', x: .5 }); },
        qadam: function (k, e) {
          var a = S[1], x = this.x, y = host.querySelector('.yoz'); a.el.classList.remove('rad'); host.querySelector('.tq-im').classList.remove('on'); y.textContent = '';
          if (!k) a.yur(0, 6); else if (k === 1) a.yur(0, 3.2); else if (k === 2) { a.yur(3, 6); api.kech(function () { sinf('b1', true); }, 2100); }
          else { sinf('b1', true); a.yur(6, 7); api.kech(function () { sinf('b2', true); a.el.classList.add('rad'); }, 900); api.kech(function () { api.yoz(y, x, 1500); }, 1500); api.kech(function () { sinf('b3', true); host.querySelector('.tq-im').classList.add('on'); }, 3300); }
        }
      }
    };

    host.addEventListener('click', function (e) { var b = e.target.closest('.ta-kn [data-n]'); if (b && kz) { klip(b.dataset.n); yurit(); } });
    io = new IntersectionObserver(function (E) { kor = E[E.length - 1].isIntersecting; if (ro) yurit(); }); io.observe(host);
    return {
      mahsulot: function (p) { yop(); id = p.id; host.innerHTML = '<div class="ta ta-' + id + '">' + M[id].h + '</div>'; ro = host.firstChild; if (M[id].bosh) M[id].bosh(); },
      qadam: function (k, e) { k0 = k; ['b1', 'b2', 'b3', 'qot'].forEach(function (c) { sinf(c, false); }); M[id].qadam(k, e); },
      olcham: olcham, tozala: function () { yop(); if (api.mini) io.disconnect(); }
    };
  };
})();
