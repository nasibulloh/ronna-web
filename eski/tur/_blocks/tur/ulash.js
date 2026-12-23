/* Ronna block: tur/ulash. One red line runs through the page and passes through every program (.tl-e stands on the line). The traveller (a black label, on the phone a dot) goes into the window, the program comes alive (.jon) and the label leaves below.
   Banner and small copy: the same line as a short snake through 4-5 small programs. Prompt: 07-ulash.md */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, B = document.currentScript.src, E = new URL('../ekran/rasm/', B).href, XR = new URL('../ekran/hayot/tar-mahalla.webp', B).href;
  var map = function (a, f) { return a.map(f).join(''); }, stol = '<img src="' + E + 'm4.webp" alt="">';
  var YUK = { onec: 'Savdo № 1042, 1 280 000 so\'m', tolov: 'Buyurtma № 1482, 7 050 000 so\'m', xabar: '№ 1482 jo\'natildi' };
  // squares that only look like a QR code: there is no address in it
  var qr = (function () { var d = '', x, y, r = 7, f = function (x, y) { d += 'M' + x + ' ' + y + 'h7v7h-7zm1 1v5h5v-5zm1 1h3v3h-3z'; }; for (y = 0; y < 23; y++) for (x = 0; x < 23; x++) { r = (r * 73 + 41) % 1009; if ((x < 8 && y < 8) || (x > 14 && y < 8) || (x < 8 && y > 14)) continue; if (r % 2) d += 'M' + x + ' ' + y + 'h1v1h-1z'; } f(0, 0); f(16, 0); f(0, 16); return '<svg class="tl-qr" viewBox="0 0 23 23"><path fill-rule="evenodd" d="' + d + '"/></svg>'; })();
  var chek = function (a, c) { return '<div class="tl-chj ' + (c || '') + '"><i></i><div class="tl-ch">' + map(a, function (x) { return '<p><span>' + x[0] + '</span><b>' + x[1] + '</b></p>'; }) + '</div></div>'; };
  var KOCH = [['12 400 000', 2], ['3 850 000', 0], ['7 200 000', 3], ['2 300 000', -1], ['1 960 000', 1], ['15 000 000', 4]], BUY = [['№ 1474', '3 850 000'], ['№ 1475', '1 960 000'], ['№ 1476', '12 400 000'], ['№ 1477', '7 200 000'], ['№ 1478', '15 000 000']];

  var X = {
    onec: [
      '<div class="tl-e tl-ks"><div class="ch"><h4>Kassa 2</h4><div class="mh">' + stol + '<p><b>Jurnal stoli</b><span>1 dona</span></p></div><p class="jm"><span>Jami</span><b>1 280 000</b></p><span class="tq-b ik"><span class="a">Karta bilan</span><span class="b">' + q.ic('ok') + 'To\'landi, karta</span></span></div>' + chek([['Chek', '№ 1042'], ['Jurnal stoli', '1'], ['Karta', '1 280 000'], ['Jami', '1 280 000']]) + '</div>',
      '<div class="tl-e tl-1c"><p class="tt"><b>1C: Savdo hujjatlari</b></p><p class="r h"><span>Hujjat</span><span>Tashkilot</span><span>Summa</span></p>' + map([['Realizatsiya № 1040', 'Uy va Ofis', '890 000'], ['Realizatsiya № 1041', 'Uy va Ofis', '2 450 000'], ['Realizatsiya № 1042', 'Uy va Ofis', '1 280 000', 'y1'], ['Tushum № 1042', 'Karta', '1 280 000', 'y2']], function (x) { return '<p class="r ' + (x[3] || '') + '"><b>' + x[0] + '</b><span>' + x[1] + '</span><b>' + x[2] + '</b></p>'; }) + '<p class="oq">Yozuvchi: <b>avtomatik</b></p></div>',
      '<div class="tl-e tl-om"><div class="jv">' + map([1, 2, 3, 4, 5, 6, 7, 8, 9], function (i) { return '<i' + (i === 9 ? ' class="k"' : '') + '>' + stol + '</i>'; }) + '</div><div class="sn"><h4>Jurnal stoli</h4><b class="ka"><span class="a">9</span><span class="b">8</span></b><p>omborda qoldi</p><p class="st">Saytda: <b class="ik"><span class="a">9 dona</span><span class="b">8 dona</span></b></p></div></div>',
      '<div class="tl-e tl-bk"><div class="ju a"><small>Bank ko\'chirmasi</small><h4>Karta to\'lovi</h4><b>1 280 000</b></div><div class="ju b"><small>Dasturdagi savdo</small><h4>Savdo № 1042</h4><b>1 280 000</b></div><span class="ms">' + q.ic('ok') + 'Mos</span></div>',
      '<div class="tl-e tl-rh"><div class="yz"><small>Bugungi savdo</small><b class="n21">21 940 000</b><p>so\'m, 12 ta buyurtma</p></div>' + q.tel('<div class="tl-tg"><p class="ks"><i>R</i><b>Hisobot<small>bot</small></b></p><div class="xb"><b>Kun yakuni</b><p>Savdo 21 940 000</p><p>12 ta buyurtma</p><p>Farq yo\'q</p><small>20:00</small></div></div>', { vaqt: '20:00' }) + '</div>'],
    tolov: [
      '<div class="tl-e tl-hv"><div class="xb"><p>To\'lov uchun havola</p><b>7 050 000 so\'m</b><p class="kc">Buyurtma № 1482</p><span class="tq-b qiz">To\'lash</span></div><div class="qq">' + qr + '</div></div>',
      '<div class="tl-e tl-tl"><h4>To\'lov usuli</h4>' + map(['Payme', 'Click', 'Bank kartasi'], function (x, i) { return '<p' + (i ? '' : ' class="on"') + '><i></i><b>' + x + '</b></p>'; }) + '<div class="os"><b>7 050 000 so\'m</b><span class="tq-b ik"><span class="a">To\'lash</span><span class="b">' + q.ic('ok') + 'To\'landi</span></span></div></div>',
      '<div class="tl-e tl-sl"><h4>Tushumlar</h4><h4>Buyurtmalar</h4><div class="u a">' + map(KOCH, function (x) { return '<p' + (x[1] < 0 ? ' class="yo"' : '') + '>' + x[0] + '</p>'; }) + '</div><div class="ln"><svg viewBox="0 0 100 600" preserveAspectRatio="none">' + map(KOCH, function (x, i) { return x[1] < 0 ? '' : '<path pathLength="100" style="--i:' + i + '" vector-effect="non-scaling-stroke" d="M0 ' + (i * 100 + 50) + 'C50 ' + (i * 100 + 50) + ' 50 ' + (x[1] * 100 + 50) + ' 100 ' + (x[1] * 100 + 50) + '"/>'; }) + '</svg></div><div class="u b">' + map(BUY, function (x) { return '<p><span>' + x[0] + '</span>' + x[1] + '</p>'; }) + '<p class="bo"></p></div><div class="eg"><p><b>2 300 000: egasi noma\'lum</b>Taxmin: buyurtma № 1479</p><span class="tq-b qiz">Tasdiqlash</span></div></div>',
      '<div class="tl-e tl-ks tl-qy"><div class="ch"><h4>Qaytarish so\'rovi</h4><p class="q1"><span>Buyurtma</span><b>№ 1467</b></p><p class="q1"><span>Summa</span><b>890 000</b></p><p class="q1"><span>Sabab</span><b>Rangi mos emas</b></p><p class="rx">' + q.ic('ok') + 'Rahbar ruxsati: bor</p></div>' + chek([['Qaytarish', '№ 1467'], ['Kartaga', '890 000'], ['Holati', 'Yuborildi']]) + '</div>'],
    xabar: [
      '<div class="tl-e tl-1c tl-hd"><p class="tt"><b>Buyurtmalar</b></p><p class="r h"><span>Raqam</span><span>Mijoz</span><span>Holat</span></p>' + map([['№ 1481', 'Jasur T.', 'Topshirildi'], ['№ 1482', 'Malika R.', ''], ['№ 1483', 'Sardor A.', 'Yangi'], ['№ 1484', 'Nilufar K.', 'Yangi']], function (x) { return '<p class="r' + (x[2] ? '' : ' on') + '"><b>' + x[0] + '</b><span>' + x[1] + '</span>' + (x[2] ? '<span>' + x[2] + '</span>' : '<b class="ik hl"><span class="a">Yig\'ildi</span><span class="b">Jo\'natildi</span></b>') + '</p>'; }) + '</div>',
      '<div class="tl-e tl-rh tl-tm"><div class="yz"><small>Birinchi kanal</small><b>Telegram</b><p>holat, xarita va tugmalar</p></div>' + q.tel('<div class="tl-tg"><p class="ks"><i>UO</i><b>Uy va Ofis<small>bot</small></b></p><div class="xb"><b>Buyurtmangiz yo\'lda</b><img src="' + XR + '" alt=""></div><span class="tg">Kuryerga qo\'ng\'iroq</span><span class="tg">Vaqtni o\'zgartirish</span></div>', { vaqt: '12:40' }) + '</div>',
      '<div class="tl-e tl-sm"><div class="kp"><div class="ek"><small>1 yangi xabar</small><p>Ronna namuna: № 1482 yo\'lda. Kod 4817</p><small>12:41</small></div><div class="tm">' + map(['1', '2', '3', '4', '5', '6', '7', '8', '9'], function (x) { return '<i>' + x + '</i>'; }) + '</div></div></div>',
      '<div class="tl-e tl-qg"><div class="to">' + map(Array.apply(0, Array(40)), function (x, i) { return '<i style="--h:' + (.18 + .82 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .43))).toFixed(2) + ';--i:' + i + '"></i>'; }) + '</div><p class="g1"><small>Ovozli yordamchi</small>Buyurtmangiz bugun yetib boradi. Uydamisiz?</p><p class="g2"><small>Mijoz</small>Ha, uydaman</p><p class="jv2">' + q.ic('ok') + 'Javob dasturga yozildi: uyda</p></div>']
  };
  // the snake: small programs of the banner
  var javon = '<span class="jv">' + map([1, 2, 3, 4, 5, 6, 7, 8, 9], function (i) { return '<i' + (i === 9 ? ' class="k"' : '') + '></i>'; }) + '</span>';
  var KB = {
    onec: [['Kassa', '1 280 000', 'qo'], ['1C', '№ 1042', 'jd'], ['Ombor', javon, 'om'], ['Bank', '+1 280 000', ''], ['Rahbar', '21 940 000', 'qo']],
    tolov: [['Havola', qr, 'om'], ["To'lov", "To'landi", 'qo'], ['Solishtirish', '6 dan 5 tasi mos', 'jd'], ['Qaytarish', '890 000', '']],
    xabar: [['Hodisa', "Jo'natildi", 'jd'], ['Telegram', "Buyurtmangiz yo'lda", ''], ['SMS', 'Kod 4817', ''], ["Qo'ng'iroq", 'Ha, uydaman', 'qo']]
  };

  T.chiz.ulash = function (host, api) {
    var id, yo, sv, pt, pl, ev, at, EK = [], Y = [], TB = [], yk, bir = 0;
    function olcham() {
      ilon(); if (!yo || !EK.length) return; var w = yo.clientWidth, h = yo.clientHeight, tor = api.tor(), R = yo.getBoundingClientRect(), d = 'M' + (tor ? 26 : w / 2) + ' 0', px = tor ? 26 : w / 2, py = 0; Y = [];
      EK.forEach(function (e, i) { var r = e.getBoundingClientRect(), x = tor ? 26 : r.left - R.left + r.width / 2, a = r.top - R.top, b = r.bottom - R.top, m = (py + a) / 2; Y.push(a + (tor ? r.height * .1 : 30)); d += 'C' + px + ' ' + m + ' ' + x + ' ' + m + ' ' + x + ' ' + a; if (i < EK.length - 1 || tor) d += 'L' + x + ' ' + b; else d += 'L' + x + ' ' + (a + r.height / 2); px = x; py = b; });
      sv.setAttribute('viewBox', '0 0 ' + w + ' ' + h); pt.forEach(function (x) { x.setAttribute('d', d); }); pl = pt[1].getTotalLength(); pt[1].style.strokeDasharray = pl; ev = api.yol(pt[1], h);
    }
    function jon(i, on) { var e = EK[i].firstChild; if (e.classList.contains('jon') === on) return; e.classList.toggle('jon', on); var n = on && e.querySelector('.n21'); if (n) api.son(n, 2194e4, { ms: 1200 }); }
    function ilon() { // straight pieces between the small programs
      var s = host.querySelector('.tl-b'); if (!s) return; var J = TB.map(function (t) { return [t.offsetLeft + t.offsetWidth / 2, t.offsetTop + t.offsetHeight / 2]; }), p = s.querySelector('svg'); p.setAttribute('viewBox', '0 0 ' + s.clientWidth + ' ' + s.clientHeight); var n = J.length; if (n === 5) J[4][0] = J[3][0]; p.querySelectorAll('path').forEach(function (x) { x.setAttribute('d', 'M' + J.map(function (a) { return a.join(' '); }).join('L')); }); TB.J = J; borib(bir, true);
    }
    function borib(i, tez) { bir = i; var J = TB.J; if (!J) return; var L = 0, l = 0; J.forEach(function (a, k) { if (!k) return; var z = Math.abs(a[0] - J[k - 1][0]) + Math.abs(a[1] - J[k - 1][1]); L += z; if (k <= i) l += z; }); var p = host.querySelector('.qz'); if (tez) yk.style.transition = p.style.transition = 'none'; yk.style.transform = 'translate(' + J[i][0] + 'px,' + J[i][1] + 'px)'; p.style.strokeDasharray = L; p.style.strokeDashoffset = L - l; if (tez) { void yk.offsetWidth; yk.style.transition = p.style.transition = ''; } TB.forEach(function (t, k) { t.classList.toggle('on', k <= i); }); }
    function aylan() { if (api.RM || api.tinch) return borib(TB.length - 1, true); var i = 0; borib(0, true); (function yana() { api.kech(function () { i++; if (i >= TB.length) { i = 0; borib(0, true); } else borib(i); yana(); }, i === TB.length - 1 ? 2600 : 1500); })(); }
    function tozala() { if (yo) [].forEach.call(yo.querySelectorAll('.tl-sv,.tl-yk'), function (x) { x.remove(); }); }
    return {
      mahsulot: function (p, ek) {
        id = p.id; EK = ek; bir = 0; host.innerHTML = '<div class="tl tl-n' + KB[id].length + '"><div class="tl-b"><svg><path/><path class="qz"/></svg><i class="tl-nq"></i>' + map(KB[id], function (x, i) { return '<div class="tl-t t' + (i + 1) + ' ' + x[2] + '"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }) + '</div></div>'; TB = [].slice.call(host.querySelectorAll('.tl-t')); yk = host.querySelector('.tl-nq');
        if (ek.length) { yo = ek[0].closest('.tu-yo'); tozala(); ek.forEach(function (e, i) { e.innerHTML = X[id][i]; }); yo.insertAdjacentHTML('afterbegin', '<svg class="tl-sv" aria-hidden="true"><path/><path/></svg><div class="tl-yk" aria-hidden="true"><b>' + YUK[id] + '</b></div>'); sv = yo.querySelector('.tl-sv'); pt = [].slice.call(sv.children); at = yo.querySelector('.tl-yk'); }
        olcham();
      },
      qadam: function (k) { if (api.mini) return borib(Math.max(0, k - 1)); if (k === 0) aylan(); },
      kir: function () { if (!ev) return; },
      oq: function (k, f) { yur(f); },
      olcham: olcham, tozala: tozala
    };
    function yur(f) { if (!ev) return; var o = ev(f), y = f * yo.clientHeight; pt[1].style.strokeDashoffset = pl * (1 - o.s); at.style.transform = 'translate(' + o.x.toFixed(1) + 'px,' + o.y.toFixed(1) + 'px)'; Y.forEach(function (a, i) { jon(i, y >= a); }); }
  };
})();
