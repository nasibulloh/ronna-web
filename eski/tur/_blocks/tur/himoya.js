/* Ronna block: tur/himoya. A control room: one wall of 3 x 3 monitors (.th-m). The camera is one transform of the wall: a step brings its monitor to the full picture.
   Monitors are laid out at their large size and shown small in the banner, so the close view is sharp. Only the monitor in view plays. The wall is built once and kept between the products.
   Scenes come from ../ekran (sahna.js); the monitor "Kirishlar" is drawn here. Prompt: 10-himoya.md */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q, map = function (a, f) { return a.map(f).join(''); };
  // k: scene; d / t: part of the scene and its place on the computer / phone; h: the still moment in the wall
  var DEV = [
    { k: 'x-hujum', n: 'Tashqi so\'rovlar', h: 5, d: { qism: '.ek-body', moslash: 'contain' }, t: { qism: '.z-gate', moslash: 'cover', x: .62 } },
    { k: 'n-yuk', n: 'Yuklama', h: 9, p: 1 }, { k: 't-zaif', n: 'Zaif joylar', h: 13, p: 1 },
    { k: 'infra', n: 'Tizimlar holati', h: 8, d: { qism: '.ek-body', moslash: 'contain' }, t: { qism: '.gp', moslash: 'contain' } },
    { n: 'Kirishlar' }, { k: 'n-reliz', n: 'Yangi versiya', h: 8, p: 1 },
    { k: 't-maxfiy', n: 'Maxfiy ma\'lumot', h: 11, p: 1 }, { k: 'n-tarmoq', n: 'Aloqa va zaxira', h: 9, p: 1 }, { k: 'n-bulut', n: 'Server xarajati', h: 9 }
  ];
  // product -> step -> [monitor, from second, to second, speed]
  var YOL = { hujum: [[0, 4.6, 11], [0, 0, 1.55, .25], [0, 1.6, 4.6, .7], [0, 4.6, 13.5], [2, 3, 13]], kirish: [[4], [4], [4], [6, 0, 11]], kuzatuv: [[1, 3, 12], [3, 0, 8.6], [1, 3, 12], [5, 0, 13, 1.5], [7, 4.5, 13]] };
  var ok = function (s) { return '<p class="o">' + q.ic('ok') + s + '</p>'; };
  var PN = {
    0: [['hujum1', '<b class="nn">1 200</b><small>so\'rov, soniyasiga</small>'], ['hujum2', '<b class="nn qz" data-d="1200" data-n="48000">48 000</b><small>so\'rov, soniyasiga</small>'], ['hujum3', '<b class="nn" data-d="0" data-n="312000">312 000</b><small>soxta so\'rov to\'xtatildi</small>']],
    2: [['hujum4', '<b class="nn">11</b><small>joy tekshirildi, 3 kamchilik yopildi</small><div class="qt">' + ok("To'lov") + ok('Kassa') + ok('Zaxira') + '</div>']],
    6: [['kirish3', '<b class="t">Faylda karta raqami bor</b>' + ok('Ismlar yashirildi') + ok('Fayl yuborilmadi') + ok('Xodimga xabar bordi')]],
    3: [['kuzatuv1', '<b class="t">Baza sekinlashdi</b><small>Sababi: katta hisobot</small>']],
    1: [['kuzatuv2', '<b class="nn" data-d="3" data-n="12">12</b><small>server ishlayapti, 3 tadan ko\'paydi</small>']],
    5: [['kuzatuv3', '<b class="t">Bosqichma-bosqich</b><div class="qt"><p class="o s1">' + q.ic('ok') + '10% mijoz</p><p class="o s2">' + q.ic('ok') + '50% mijoz</p><p class="o s3">' + q.ic('ok') + 'Hammaga</p></div>']],
    7: [['kuzatuv4', '<b class="t">Zaxira nusxa</b><small>Oxirgisi: 23-dekabr, 02:00</small>' + ok('Tiklash sinovi: o\'tdi')]]
  };
  var BOL = ['Savdo', 'Moliya', 'Ombor', 'Kadrlar'], XOD = [['MS', 'Malika S.', 'Menejer', '1010'], ['OB', 'Olim B.', 'Buxgalter', '1100'], ['JT', 'Jasur T.', 'Omborchi', '0010', 1], ['ON', 'Otabek N.', 'Rahbar', '1111']];
  var KIR = '<div class="th-hq"><p class="r h"><span>Xodim</span>' + map(BOL, function (x) { return '<span>' + x + '</span>'; }) + '</p>' + map(XOD, function (x) { return '<div class="r' + (x[4] ? ' kt' : '') + '"><p>' + q.av(x[0], x[4] ? 'qiz' : '') + '<b>' + x[1] + '<small>' + x[2] + '</small></b></p>' + map(x[3].split(''), function (v) { return '<i' + (+v ? ' class="y"' : '') + '></i>'; }) + '</div>'; }) + '<p class="yo"><b>Jasur T. ishdan ketdi</b>Hamma kirishi yopildi</p></div>' +
    '<div class="th-sk"><div class="ch"><small>Kirish urinishi, 02:14</small><b>Malika S.</b><p><span>Qurilma</span><b class="z">yangi</b></p><p><span>Joy</span><b class="z">notanish</b></p><p><span>Parol</span><b>to\'g\'ri</b></p><strong class="ik"><span class="a">Tasdiq kutilmoqda</span><span class="b">Rad etildi</span></strong></div>' + q.tel('<div class="so"><small>Ronna himoya</small><b>Hisobingizga kiryapsizmi?</b><p>Yangi qurilma, notanish joy</p><span class="tq-b">Ha, men</span><span class="tq-b oq yq">Yo\'q, rad etish</span></div>', { vaqt: '02:14', cls: 'tun' }) + '</div>';

  T.chiz.himoya = function (host, api) {
    var id, ro, dv, SN = [], M = [], k0 = 0, W, H, G, bor = -1, tur0 = api.tor();
    function sahna(i) { var d = DEV[i]; if (!d.k) return null; if (!SN[i]) { var o = (api.tor() ? d.t : d.d) || { qism: '.v-m', moslash: 'contain', x: d.p && !api.tor() ? 0 : .5, y: 0 }; SN[i] = T.sahna(M[i].querySelector('.sc'), d.k, { qism: o.qism, moslash: o.moslash, x: o.x, y: o.y == null ? 0 : o.y, yashir: '.v-cap,.v-lg', tayyor: tayyor }); SN[i].tur(d.h); } return SN[i]; }
    // scenes: no yellow (white instead), larger canvas text on the phone; the status monitor says what is wrong
    function tayyor(st) {
      var P = CanvasRenderingContext2D.prototype, tor = api.tor();
      [].forEach.call(st.querySelectorAll('canvas'), function (c) { var g = c.getContext('2d'); ['fillStyle', 'strokeStyle'].forEach(function (n) { var d = Object.getOwnPropertyDescriptor(P, n); Object.defineProperty(g, n, { get: function () { return d.get.call(g); }, set: function (v) { d.set.call(g, v === '#FFC547' ? '#fff' : v); } }); }); if (tor) { var f = Object.getOwnPropertyDescriptor(P, 'font'); Object.defineProperty(g, 'font', { get: function () { return f.get.call(g); }, set: function (v) { f.set.call(g, v.replace('13px', '21px')); } }); } });
      var s = st.querySelector('.top strong'), h = st.querySelector('.ksh'); if (s && h) { s.textContent = 'Bitta tizim sekin ishlayapti'; h.innerHTML = '<div><b>Baza sekinlashdi</b><span>Sababi: katta hisobot</span><i class="hj" hidden></i></div>'; }
    }
    function qur() {
      ro = document.createElement('div'); ro.className = 'th'; ro.innerHTML = '<div class="th-d">' + map(DEV, function (d, i) { return '<div class="th-m m' + i + (d.p ? ' p' : '') + '"><p class="nm">' + d.n + '</p><div class="sc">' + (d.k ? '' : KIR) + '</div>' + map(PN[i] || [], function (p) { return '<div class="th-p" data-p="' + p[0] + '">' + p[1] + '</div>'; }) + '</div>'; }) + '</div>';
      host.appendChild(ro); dv = ro.firstChild; M = [].slice.call(dv.children); olcham(true); DEV.forEach(function (d, i) { sahna(i); });
    }
    function olcham(bosh) {
      if (!ro || !ro.isConnected) return; var u = parseFloat(getComputedStyle(ro).getPropertyValue('--px')) || 1, tor = api.tor(), c = document.createElement('i'); c.style.cssText = 'position:absolute;visibility:hidden;width:calc(100*var(--u));height:0'; ro.appendChild(c); u = c.offsetWidth / 100; c.remove();
      if (tor !== tur0) { tur0 = tor; SN.forEach(function (s) { if (s) s.tozala(); }); SN = []; }
      var mt = tor || api.mini ? 0 : 330 * u, m = tor ? 0 : 30 * u; W = ro.clientWidth - mt - 2 * m; H = ro.clientHeight - 2 * m; G = (tor ? 30 : 18) * u;
      dv.style.setProperty('--w', W + 'px'); dv.style.setProperty('--h', H + 'px'); dv.style.setProperty('--g', G + 'px'); dv._m = m; dv._u = u; if (!SN.length && !bosh) DEV.forEach(function (d, i) { sahna(i); }); kamera(true);
    }
    function kamera(tez) {
      var i = YOL[id] ? YOL[id][k0][0] : 0, s = 1, x, y, m = dv._m;
      if (k0) { x = m - (i % 3) * (W + G); y = m - Math.floor(i / 3) * (H + G); }
      else if (api.tor()) { s = .47; var c = Math.min(1, i % 3), r = Math.min(1, Math.floor(i / 3)); x = -c * (W + G) * s + 10; y = -r * (H + G) * s + 6; }
      else { s = Math.max(ro.clientHeight * 1.02 / (3 * H + 2 * G), ro.clientWidth * .62 / (3 * W + 2 * G)); x = ro.clientWidth * .43; y = (ro.clientHeight - s * (3 * H + 2 * G)) / 2; }
      if (tez) dv.style.transition = 'none'; dv.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + s.toFixed(4) + ')'; if (tez) { void dv.offsetWidth; dv.style.transition = ''; }
      M.forEach(function (e, n) { e.classList.toggle('on', n === i); });
    }
    function yur(k) {
      var y = YOL[id][k], s = SN[y[0]]; if (bor >= 0 && bor !== y[0] && SN[bor]) { var b = bor; SN[b].yur(DEV[b].h, DEV[b].h); }
      bor = y[0]; if (s) s.yur(y[1], y[2], y[3]); if (!k && s) api.kech(function qayta() { if (k0) return; s.yur(y[1], y[2]); api.kech(qayta, (y[2] - y[1]) * 1000 + 1500); }, (y[2] - y[1]) * 1000 + 1500);
    }
    return {
      mahsulot: function (p) { id = p.id; k0 = 0; if (!ro) qur(); else host.appendChild(ro); ro.setAttribute('data-p', id); },
      qadam: function (k, e) {
        k0 = k; ro.classList.remove('b1', 'b2', 'b3'); kamera(!k && !e); yur(k);
        [].forEach.call(ro.querySelectorAll('.th-p'), function (p) { var on = p.dataset.p === id + k; p.classList.toggle('on', on); if (on) { var n = p.querySelector('[data-n]'); if (n) api.son(n, +n.dataset.n, { dan: +n.dataset.d, ms: id === 'hujum' && k === 3 ? 8000 : 3500 }); } });
        ro.classList.toggle('hq', !(id === 'kirish' && k === 2)); (id === 'kuzatuv' && k === 3 ? [2700, 5400, 8400] : [1300, 2400, 4200]).forEach(function (t, i) { api.kech(function () { ro.classList.add('b' + (i + 1)); }, t); });
      },
      olcham: function () { olcham(); }
    };
  };
})();
