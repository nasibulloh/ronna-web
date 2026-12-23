/* Ronna block: tur/uiux. Before and after on one stage with a divider (.tx-ch, --b = where it stands). The divider follows the scroll until the visitor drags it (a real range input over the picture).
   yangilash: 26 fields of an old form, 6 of them travel into the new one. tizim: five buttons become one. uy, tashqi, hovli: pictures of one room, house, yard in the same frame (rasm/hovli, made by manba/hovli.py). Prompt: 05-uiux.md */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, X = new URL('rasm/xona/', document.currentScript.src).href, HV = new URL('rasm/hovli/', document.currentScript.src).href, E = new URL('../ekran/rasm/', document.currentScript.src).href;
  var map = function (a, f) { return a.map(f).join(''); };
  // [name, value, place in the new form]
  var MY = [['Mijoz kodi', '00-48213'], ['F.I.Sh.', 'Jasur Tursunov', 0], ['Tug\'ilgan sana', '14.03.1991'], ['Hujjat turi', '01'], ['Pasport', 'AB 1234567', 2], ['Kim bergan', ''], ['Berilgan sana', ''], ['STIR', ''], ['JSHSHIR', ''], ['Telefon', '90 123 45 67', 1], ['Telefon 2', ''], ['Faks', ''], ['Hudud kodi', '26'], ['Tuman kodi', ''], ['Manzil', ''], ['Indeks', ''], ['Hisob turi', 'Jamg\'arma', 3], ['Balans kodi', '20206'], ['Valyuta', "So'm", 4], ['Valyuta kodi', '000'], ['Filial', 'Chilonzor', 5], ['Bo\'lim kodi', ''], ['Xodim kodi', ''], ['Asos', ''], ['Izoh 1', ''], ['Izoh 2', '']];
  var YN = MY.filter(function (x) { return x[2] != null; }).sort(function (a, b) { return a[2] - b[2]; }), OCH = [25, 11, 23, 7, 15, 5, 19, 13, 22, 3, 24, 10, 17, 6, 21, 12, 14, 8, 2, 0];
  var chiziq = '<i class="tx-ch"><u>' + '<svg viewBox="0 0 24 24"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/></svg></u></i>', yorliq = function (a, b) { return '<em class="tx-l">' + a + '</em><em class="tx-r">' + b + '</em>'; };

  T.chiz.uiux = function (host, api) {
    var id, ro, V, k0 = 0, f0 = 0, inp, qol = false, tu = host.closest('.tu');
    function chek(b) { ro.style.setProperty('--b', b + '%'); if (inp) inp.value = b; }
    // the old form and the way of six fields into the new one
    function joyla() {
      if (id !== 'yangilash' || !V) return; var W = V.clientWidth, H = V.clientHeight, tor = api.tor(), u = W / (tor ? 390 : 1110), c = tor ? 2 : 3, r = Math.ceil(26 / c), px = (tor ? 12 : 40) * u, t0 = (tor ? 74 : 128) * u, g = (tor ? 8 : 20) * u, w = (W - 2 * px - g * (c - 1)) / c, h = (H - t0 - (tor ? 10 : 24) * u) / r;
      [].forEach.call(host.querySelectorAll('.tx-m'), function (e, i) { var n = MY[i][2], y = k0 === 3 && n != null, p; if (y) p = yangi(n, W, H, u, tor); else p = [px + Math.floor(i / r) * (w + g), t0 + (i % r) * h, w, h - (tor ? 4 : 8) * u]; e.style.width = p[2] + 'px'; e.style.height = p[3] + 'px'; e.style.transform = 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)'; });
      [].forEach.call(host.querySelectorAll('.tx-f'), function (e, i) { var p = yangi(i, W, H, u, tor); e.style.width = p[2] + 'px'; e.style.height = p[3] + 'px'; e.style.transform = 'translate(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px)'; });
    }
    function yangi(n, W, H, u, tor) { return tor ? [(n % 2 ? 201 : 16) * u, (78 + Math.floor(n / 2) * 68) * u, 173 * u, 56 * u] : [(n % 2 ? 567 : 90) * u, (190 + Math.floor(n / 2) * 118) * u, 453 * u, 92 * u]; }
    function och(f) { if (id !== 'yangilash') return; var n = k0 === 2 ? Math.min(20, Math.round(f * 1.35 * 20)) : k0 === 3 ? 20 : 0, M = host.querySelectorAll('.tx-m'); OCH.forEach(function (x, i) { M[MY.indexOf(MY[x])].classList.toggle('yoq', i < n); }); var s = host.querySelector('.tx-sn b'); if (s) s.textContent = 26 - n; }

    var M = {
      yangilash: { h: '<div class="tx-n"><h3>Yangi hisob</h3><p>Mijozning asosiy ma\'lumotlari</p>' + map(YN, function (x) { return '<div class="tx-f"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }) + '<span class="tq-b qiz">Hisob ochish</span></div>' +
        '<div class="tx-e"><div class="tt"><b>MIJOZLAR BAZASI, 4.2</b><span class="on">Umumiy</span><span>Hujjatlar</span><span>Hisob</span><span>Qo\'shimcha</span></div>' + map(MY, function (x) { return '<div class="tx-m' + (x[2] != null ? ' qol' : '') + '"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }) + '<i class="ol a"></i><i class="ol b"></i><div class="is">' + map([[20, 30, 1], [52, 26, .8], [55, 62, 1.1], [82, 40, .7], [36, 78, .75], [84, 80, .9]], function (x) { return '<i style="left:' + x[0] + '%;top:' + x[1] + '%;--s:' + x[2] + '"></i>'; }) + '</div></div>' +
        chiziq + yorliq('Oldin', 'Keyin') + '<p class="tx-iz" data-k="1"><b>26 maydon, 4 oyna</b>Bitta vazifa: mijozga hisob ochish</p><p class="tx-iz tx-sn" data-k="2"><b>26</b>maydon qoldi</p><p class="tx-iz" data-k="4"><b>6 maydon, 1 oyna</b>O\'sha vazifa, yangi ko\'rinishda</p>' },
      tizim: { h: '<div class="tx-t1">' + map(['Yuborish', 'YUBORISH', 'Yubor', 'Yuborish »', 'Jo\'natish'], function (s, i) { return '<span class="tg t' + i + '">' + s + '</span>'; }) + '<span class="tg bir">Yuborish</span><div class="qd"><div><h4>Rang</h4><p class="rn"><i></i><i></i><i></i></p></div><div><h4>Shrift</h4><p class="sh"><b>34</b><b>22</b><b>16</b></p></div><div><h4>Oraliq</h4><p class="or"><i>8</i><i>16</i><i>24</i></p></div><div><h4>Burchak</h4><p class="bu"><i></i><span>12</span></p></div></div></div>' +
        '<div class="tx-t2"><div class="hl">' + map([['Oddiy', ''], ['Ustida', 'us'], ['Bosilgan', 'bo'], ['Band', 'ba'], ["O'chirilgan", 'oc'], ['Xato', 'xa']], function (x) { return '<p><span class="tg bir ' + x[1] + '">' + (x[1] === 'ba' ? '<i></i>' : x[1] === 'xa' ? 'Qayta urinish' : 'Yuborish') + '</span><small>' + x[0] + '</small></p>'; }) + '</div><div class="qs"><div class="md"><h4>Maydon</h4><p><span>Telefon raqami</span><b>90 123 45 67</b></p><p class="xt"><span>Pasport</span><b>AB 12345</b></p><small>Raqam 7 ta bo\'lishi kerak</small></div><div class="jd"><h4>Jadval</h4>' + map([['№ 1482', 'Yangi'], ['№ 1481', "Yo'lda"], ['№ 1480', 'Topshirildi']], function (x) { return '<p><b>' + x[0] + '</b><span>' + x[1] + '</span></p>'; }) + '</div><div class="oy"><h4>Oyna</h4><div><b>Buyurtma bekor qilinsinmi?</b><p><span class="tg bir">Ha</span><span class="tg bir oq">Yo\'q</span></p></div></div></div><p class="tx-iz bor"><b>48 ta qism</b>hamma holati bilan</p></div>' +
        '<div class="tx-t3"><div class="bs"><h4>Asosiy rang</h4><p class="rn"><i></i><i class="q"></i><i></i></p><h4>Burchak</h4><p class="sl"><i></i></p></div><div class="st"><div class="hd"><b>Uy va Ofis</b><span>Katalog</span><span>Aloqa</span></div><img src="' + E + 'm1.webp" alt=""><h4>Uyga mos divan</h4><span class="ac">Savatga</span></div><div class="il"><b>Buyurtma № 1482</b><p>Yo\'lda, 15:00 gacha</p><s><i></i></s><img src="' + E + 'm1.webp" alt=""><span class="ac">Kuryerga qo\'ng\'iroq</span></div><div class="tb"><p><b>Buyurtma</b><b>Holati</b></p>' + map([['1482', "Yo'lda"], ['1481', 'Yangi'], ['1480', 'Yangi']], function (x) { return '<p><span>№ ' + x[0] + '</span><span class="ac">' + x[1] + '</span></p>'; }) + '</div></div>' },
      uy: { h: '<img class="xn" src="' + X + 'bosh.webp" alt=""><img class="xn mb" src="' + X + 'mebel.webp" alt=""><img class="xn rg" src="' + X + 'rang.webp" alt=""><img class="xn kc" src="' + X + 'kech.webp" alt="">' +
        '<svg class="tx-ol" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><path pathLength="100" d="M44 352L706 340"/><path pathLength="100" d="M706 340L796 376"/><path pathLength="100" d="M36 46V318"/></svg><b class="olc" style="left:44%;top:71.500%">5,2 m</b><b class="olc" style="left:90%;top:75%">3,8 m</b><b class="olc" style="left:4%;top:35%">2,7 m</b>' +
        '<div class="tx-pn" data-k="1"><h4>Xona o\'lchami</h4>' + map([['Eni', '5,2 m'], ["Bo'yi", '3,8 m'], ['Balandligi', '2,7 m']], function (x) { return '<p><span>' + x[0] + '</span><b>' + x[1] + '</b></p>'; }) + '</div>' +
        '<div class="tx-kt" data-k="2">' + map([1, 2, 4, 3, 5], function (n, i) { return '<i' + (i ? '' : ' class="on"') + '><img src="' + E + 'm' + n + '.webp" alt=""></i>'; }) + '<p><b>Divan 220 sm, joy 340 sm</b>Sig\'adi</p></div>' +
        '<div class="tx-pn tx-mt" data-k="3"><h4>Mato rangi</h4><p class="rn"><i style="background:#CB4038"></i><i class="q" style="background:#2F6B80"></i><i style="background:#8d8b86"></i></p><p><s>6 900 000</s><b><span class="nr">7 200 000</span> so\'m</b></p></div>' +
        chiziq + yorliq('Kunduzi', 'Kechqurun') + '<span class="tq-b qiz tx-yb">Do\'konga yuborish</span>' }
    };
    // a label lying on the picture; coordinates of the 1920 x 1273 render
    function pil(x, y, t, c) { var w = t.length * (api.tor() ? 24 : 19) + 44; return '<g transform="translate(' + x + ' ' + y + ')"' + (c ? ' class="' + c + '"' : '') + '><rect x="' + -w / 2 + '" y="-30" width="' + w + '" height="60" rx="30"/><text text-anchor="middle" y="12">' + t + '</text></g>'; }
    function kad(n, c) { return '<img class="xn ' + (c || '') + '" src="' + HV + n + '.webp" alt="">'; }
    function pan(k, h, a) { return '<div class="tx-pn tx-mt" data-k="' + k + '"><h4>' + h + '</h4>' + a + '</div>'; }
    function qat(a) { return map(a, function (x) { return '<p><span>' + x[0] + '</span><b>' + x[1] + '</b></p>'; }); }
    M.tashqi = { h: kad('t-kulrang') + kad('t-oq', 'mb') + kad('t-gisht', 'rg') + kad('t-kech', 'kc') + '<svg class="tx-sx" data-k="1" viewBox="0 0 1920 1273" preserveAspectRatio="xMidYMid slice"><path d="M520 940L1560 972M520 922v36M1560 954v36M478 470V895M460 470h36M460 895h36"/>' + pil(1040, 958, '14 m') + pil(440, 690, '6,6 m') + '</svg>' +
      pan(1, 'Uy shakli', qat([['Yer maydoni', '6 sotix'], ['Uy maydoni', '210 m²'], ['Qavat', '2']])) + pan(2, 'Fasad materiali', '<p class="mr"><i style="background:#EDEAE3"></i>Oq suvoq</p><p class="mr"><i style="background-image:url(' + HV + 'yogoch.webp)"></i>Yog\'och qoplama</p><p class="mr"><i style="background:#1b1c20"></i>Qora rom</p>') +
      pan(3, 'Fasad narxi', '<p class="mr"><i style="background:#EDEAE3"></i>Suvoq va yog\'och<b>64 200 000</b></p><p class="mr on"><i style="background-image:url(' + HV + 'gisht.webp)"></i>G\'isht<b class="nr" data-s="71400000">71 400 000</b></p>') + chiziq + yorliq('Kunduzi', 'Kechqurun') + '<span class="tq-b qiz tx-yb">Shu variant ma\'qul</span>' };
    M.hovli = { h: kad('h-reja') + kad('h-yosh', 'hy') + kad('h-katta', 'hk') + kad('h-kech', 'kc') + '<svg class="tx-sx" data-k="1" viewBox="0 0 1920 1273" preserveAspectRatio="xMidYMid slice">' + pil(630, 354, "Mashina yo'li") + pil(560, 625, "Yo'lak") + pil(700, 790, 'Maysa') + pil(573, 976, 'Hovuz') + pil(900, 900, 'Terrassa', 'q') + pil(1290, 480, 'Uy') + '</svg>' +
      pan(2, "O'simliklar", qat([['Daraxt', '4 tup'], ['Buta', '45 tup'], ['Maysa', '165 m²']])) + chiziq + yorliq('Hozir', 'O\'sgandan keyin') + '<span class="tq-b qiz tx-yb">Shu reja ma\'qul</span>' };
    var BOL = { yangilash: [4], uy: [4], tashqi: [4], hovli: [3, 4], tizim: [] }, YZ = { hovli3: ['Hozir', "O'sgandan keyin"], hovli4: ['Kunduzi', 'Kechqurun'] };
    var B0 = { yangilash: 66, uy: 100, tizim: 100, tashqi: 100, hovli: 100 };
    function bor(k, f) { if (qol) return; if (BOL[id].indexOf(k) >= 0) chek(id !== 'yangilash' ? 88 - 46 * f : 100 - 62 * f); else chek(k ? 100 : B0[id]); }

    inp = document.createElement('input'); inp.type = 'range'; inp.min = 0; inp.max = 100; inp.step = 1; inp.className = 'tx-in'; inp.setAttribute('aria-label', 'Oldingi va keyingi ko\'rinishni solishtirish'); if (!api.mini) host.parentNode.appendChild(inp);
    inp.addEventListener('input', function () { qol = true; ro.style.setProperty('--b', inp.value + '%'); });
    return {
      mahsulot: function (p) { id = p.id; k0 = 0; qol = false; host.innerHTML = '<div class="tx tx-' + id + '"><div class="tx-v">' + M[id].h + '</div></div>'; ro = host.firstChild; V = host.querySelector('.tx-v'); chek(B0[id]); joyla(); och(0); inp.hidden = true; },
      qadam: function (k) {
        k0 = k; qol = false; ro.classList.remove('b1', 'b2'); joyla(); och(f0); bor(k, f0); var bl = BOL[id].indexOf(k) >= 0, yz = YZ[id + k]; ro.classList.toggle('bl', bl); inp.hidden = !bl; if (yz) { host.querySelector('.tx-l').textContent = yz[0]; host.querySelector('.tx-r').textContent = yz[1]; } if (id === 'tashqi' && k === 3) api.son(host.querySelector('.nr'), 714e5, { dan: 642e5, ms: 1300 });
        if (id === 'uy' && k === 3) api.son(host.querySelector('.nr'), 72e5, { dan: 69e5, ms: 1500 });
        api.kech(function () { ro.classList.add('b1'); }, 900); api.kech(function () { ro.classList.add('b2'); }, 2200);
      },
      oq: function (k, f) { if (api.RM || api.tinch) f = 1; else f = Math.min(1, f * 1.35); f0 = f; if (k === k0) { bor(k, f); och(f); } },
      olcham: joyla, tozala: function () { inp.hidden = true; }
    };
  };
})();
