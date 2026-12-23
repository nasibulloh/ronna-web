/* Ronna block: tur/erp. The page IS the program: module rail, work area, no window frame. Prompt: tahlil/reja/promptlar/02-erp.md
   One traveller (.te-y) moves between the slots [data-joy="k"]; a slot may exist twice (desktop and phone), the visible one is used. */
(function () {
  'use strict';
  var T = window.RonnaTur, q = T.q;
  var map = function (a, f) { return a.map(f).join(''); };

  // rail + top bar + views. m: [icon, name] per step; v: html per step
  function dastur(host, harf, m, v, yolovchi, asos, cls) {
    host.innerHTML = '<div class="te ' + (cls || '') + '"><div class="te-r"><i class="te-l">' + harf + '</i>' + map(m, function (x, i) { return '<button type="button" tabindex="-1" data-qadam="' + (i + 1) + '">' + q.ic(x[0]) + '<span>' + x[1] + '</span></button>'; }) + '</div>' +
      '<div class="te-i"><div class="te-t"><b></b><span>Chorshanba, 23-dekabr</span></div>' + (asos || '') + map(v, function (h, i) { return '<div class="te-v te-v' + (i + 1) + '">' + h + '</div>'; }) + '</div><div class="te-u"></div>' + yolovchi + '</div>';
    var te = host.firstChild, V = te.querySelectorAll('.te-v'), B = te.querySelectorAll('.te-r button'), nom = te.querySelector('.te-t b');
    return { te: te, ich: function (k) { var a = Math.max(1, k); [].forEach.call(V, function (x, i) { x.classList.toggle('on', i + 1 === a); x.classList.remove('b1', 'b2', 'b3'); }); [].forEach.call(te.querySelectorAll('.tq-im'), function (x) { x.classList.remove('on'); }); [].forEach.call(B, function (x, i) { x.classList.toggle('on', i + 1 === a); }); nom.textContent = m[a - 1][1]; te.setAttribute('data-k', k); return V[a - 1]; } };
  }
  function joyi(te, k) { return [].filter.call(te.querySelectorAll('[data-joy="' + k + '"]'), function (x) { return x.offsetWidth; })[0]; }

  /* ---------------- HR platforma ---------------- */
  var NOM = [['NK', 'Nilufar K.', 'Saytdan', 92, 2, 0], ['SM', 'Sardor M.', 'Telegramdan', 78, 3, 1], ['AR', 'Aziza R.', 'Tavsiya', 74, 0, 2], ['BT', 'Bekzod T.', 'Saytdan', 51, 1, 3]];   // ..., place on arrival, place after sorting
  var ISHCHI = [['Nilufar K.', 'NK'], ['Jasur T.', 'JT'], ['Malika S.', 'MS'], ['Otabek N.', 'ON'], ['Dilnoza R.', 'DR']];
  var OY = [[20, 8e6, 5e5, 102e4, 748e4], [20, 9e6, 0, 108e4, 792e4], [20, 72e5, 8e5, 96e4, 704e4], [19, 95e5, 0, 114e4, 836e4], [20, 65e5, 5e5, 84e4, 616e4]];   // days, pay, bonus, 12% tax, net
  var XULOSA = 'Nilufar K. savdoda 4 yil ishlagan, CRM ni biladi. Jamoaviy ishda kuchli, katta shartnomalar tajribasi kam.';
  var dam = function (d) { return d === 1 || d % 7 === 2 || d % 7 === 3; };   // January 2027: the 1st is Friday

  function hr(host, api) {
    var ishga = '<div class="h1-c"><h3>Savdo menejeri</h3><p class="xira">1 o\'rin, 4 nomzod</p><p class="h1-t">' + map(['3 yil tajriba', 'CRM bilan ishlagan', "O'zbek va rus tili"], function (s) { return '<span class="tq-ch">' + s + '</span>'; }) + '</p>' +
      '<div class="h1-r"><i class="joy" data-joy="0" style="--j:2"></i><i class="joy" data-joy="1" style="--j:0"></i>' + map(NOM.slice(1), function (n) { return '<div class="h1-q" style="--a:' + n[4] + ';--b:' + n[5] + ';--f:' + n[3] / 100 + '">' + q.av(n[0], 'och') + '<span><b>' + n[1] + '</b><small>' + n[2] + '</small></span><em><b data-f="' + n[3] + '"></b><i class="tq-bar"><i></i></i></em></div>'; }) + '</div>' + q.tug('Suhbatga chaqirish', 'qiz') + '</div>' +
      '<div class="h1-z tq-qog"><h3>Nilufar K.</h3><p class="xira">Savdo menejeri, Toshkent</p>' +
      '<h4>Tajriba</h4><p><b>Savdo menejeri</b><br>Qurilish mollari do\'koni, <mark>2022–2026</mark></p><p><b>Sotuvchi-maslahatchi</b><br>Maishiy texnika, 2020–2022</p><h4>Ko\'nikmalar</h4><p>Savdo tahlili, muzokara, <mark>CRM yuritish</mark></p><h4>Tillar</h4><p><mark>O\'zbek, rus</mark></p><h4>Ta\'lim</h4><p>Iqtisodiyot, bakalavr</p><div class="h1-m">' + q.ic('ok') + '<b>Talabga mos: 3 tadan 3 tasi</b></div></div>';

    var KUN = [['Du', 21], ['Se', 22], ['Ch', 23], ['Pa', 24], ['Ju', 25]], BAND = { '0-1': 'Majlis', '1-0': 'Hisobot', '1-2': 'Majlis', '2-1': 'Mijoz bilan uchrashuv', '3-0': 'Majlis', '4-1': 'Hisobot', '4-2': 'Majlis' };
    var suhbat = '<div class="h2-k"><span></span>' + map(KUN, function (d, i) { return '<b class="k' + i + '">' + d[0] + ' <em>' + d[1] + '</em></b>'; }) + map([10, 11, 12], function (s, r) { return '<small>' + s + ':00</small>' + map(KUN, function (_, i) { return '<div class="k' + i + (BAND[i + '-' + r] ? ' band' : '') + '">' + (BAND[i + '-' + r] || '') + (i === 3 && r === 1 ? '<i class="joy" data-joy="2"></i>' : '') + '</div>'; }); }) + '</div>' +
      '<div class="h2-p"><div class="h2-b"><h4>Baholash</h4>' + map([['Savdo tajribasi', 5], ['Mijoz bilan muloqot', 4], ['CRM bilimi', 5]], function (b, r) { return '<div><span>' + b[0] + '</span><p>' + map([1, 2, 3, 4, 5], function (x) { return '<i' + (x <= b[1] ? ' class="t"' : '') + ' style="--d:' + (r * 5 + x) * .05 + 's"></i>'; }) + '</p><b>' + b[1] + ' / 5</b></div>'; }) + '</div>' +
      '<div class="h2-x"><h4><u>AI</u> xulosasi</h4><p class="h2-yo"><span class="ora">' + XULOSA + '</span><span class="yoz"></span></p><div>' + q.tug('Rad etish', 'chiz') + '<span class="tq-b qiz h2-q"><span class="a">Qabul qilish</span><span class="b">Qabul qilindi</span></span></div></div></div>';

    var hujjat = '<div class="h3-d"><div class="tq-qog h3-o o2"><b>Moddiy javobgarlik dalolatnomasi</b></div><div class="tq-qog h3-o o1"><b>Buyruq № 47-k</b></div><div class="tq-qog h3-s"><h3>MEHNAT SHARTNOMASI № 47</h3><p class="xira">Toshkent, 28-dekabr 2026</p><i class="joy" data-joy="3"></i><dl>' + map([['Lavozim', 'Savdo menejeri'], ['Ish haqi', q.pul(8e6) + " so'm"], ['Sinov muddati', '3 oy'], ['Boshlanishi', '4-yanvar 2027']], function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }) + '</dl><div class="h3-c"><i></i><i></i><i></i><i></i></div><div class="h3-i"><span>' + q.imzo() + '<small>Direktor</small></span><span>' + q.imzo() + '<small>Xodim</small></span></div></div><span class="tq-ch qora h3-b">' + q.ic('ok') + 'Ikki tomon imzoladi</span></div>' +
      q.tel('<div class="h3-t"><h4>Shartnomani imzolang</h4><div class="tq-qog"><b>Mehnat shartnomasi № 47</b><i></i><i></i><i></i><i></i><i></i></div><div class="h3-m">' + q.imzo() + '</div>' + q.tug('Imzolash', 'qiz') + '</div>', { vaqt: '10:24' });

    var kunlar = Array.apply(null, Array(31)).map(function (_, i) { return i + 1; });
    var tabel = '<div class="h4-c"><h3>Yanvar 2027</h3><div class="h4-j"><div class="h4-q bosh"><span></span>' + map(kunlar, function (d) { return '<small' + (d < 17 ? ' class="e"' : '') + '>' + (d % 7 === 4 ? d : '') + '</small>'; }) + '</div>' + map(ISHCHI, function (x, r) { return '<div class="h4-q"><span>' + (r ? x[0] : '<i class="joy" data-joy="4"></i>') + '</span>' + map(kunlar, function (d) { return '<i class="' + (d < 17 ? 'e ' : '') + (dam(d) ? 'dam' : r === 3 && d === 13 ? 'yoq' : r === 1 && d > 26 && d < 30 ? 'tat' : 'ish') + '" style="--d:' + (d * .018).toFixed(3) + 's"></i>'; }) + '</div>'; }) + '</div><p class="h4-l"><span><i class="ish"></i>Ishladi</span><span><i class="dam"></i>Dam olish</span><span><i class="tat"></i>Ta\'til</span><span><i class="yoq"></i>Kelmadi</span><b>Oyda 20 ish kuni</b></p></div>' +
      '<div class="h4-o"><div class="h4-s"><h4>Ta\'til so\'rovi</h4><p><b>Jasur T.</b><br>27–29-yanvar, 3 kun</p><p class="xira">Qolgan ta\'til: 12 kun</p><span class="tq-b h4-tb"><span class="a">Tasdiqlash</span><span class="b">Tasdiqlandi</span></span></div><div class="h4-h"><h4>Hujjat almashish</h4>' + map(["Ish joyidan ma'lumotnoma", 'Dalolatnoma № 12', "Xizmat safari buyrug'i"], function (s) { return '<p>' + s + '<small>' + q.ic('ok') + 'Yuborildi</small></p>'; }) + '</div></div>';

    var varaqcha = '<dl><div><dt>Oylik</dt><dd>' + q.pul(8e6) + '</dd></div><div><dt>Mukofot</dt><dd>' + q.pul(5e5) + '</dd></div><div><dt>Soliq 12%</dt><dd>−' + q.pul(102e4) + '</dd></div></dl>', TOP = "Tabelda 19 kun, hisobda 20 kun edi. Farq " + q.pul(44e4) + " so'm.";
    var oylik = '<div class="h5-c"><h3>Yanvar oyligi</h3><div class="h5-j"><div class="h5-q bosh"><span>Xodim</span><span>Kun</span><span>Oylik</span><span>Mukofot</span><span>Soliq 12%</span><span>Qo\'lga</span></div>' + map(ISHCHI, function (x, r) { var o = OY[r]; return '<div class="h5-q' + (r ? '' : ' men') + (r === 3 ? ' xato' : '') + '">' + (r ? '' : '<i class="joy" data-joy="5"></i>') + '<span>' + (r ? x[0] : '') + '</span><span>' + (r === 3 ? '<s>20</s><b>19</b>' : o[0]) + '</span><span' + (r === 3 ? ' data-o="1"' : '') + '>' + q.pul(o[1]) + '</span><span>' + (o[2] ? q.pul(o[2]) : '0') + '</span><span' + (r === 3 ? ' data-o="3"' : '') + '>' + q.pul(o[3]) + '</span><span' + (r === 3 ? ' data-o="4"' : '') + '><b>' + q.pul(o[4]) + '</b></span></div>' + (r === 3 ? '<p class="h5-x"><u>AI</u> ' + TOP + '</p>' : ''); }) + '<div class="h5-q jami"><span>Jami</span><span></span><span></span><span></span><span></span><span><b>' + q.pul(3696e4) + '</b></span></div></div><span class="tq-b qiz h5-tb"><span class="a">Tasdiqlash</span><span class="b">Tasdiqlandi</span></span></div>' +
      '<div class="h5-v"><i class="joy" data-joy="5"></i><p class="xira">Yanvar oyligi</p><h3>' + q.pul(748e4) + " so'm</h3>" + varaqcha + '<p class="h5-x"><u>AI</u> Otabek N.: t' + TOP.slice(1) + '</p></div>' +
      q.tel('<div class="h5-t"><i>' + q.ic('money') + '</i><p>Yanvar oyligi</p><h3>' + q.pul(748e4) + " so'm</h3>" + varaqcha + '</div>', { vaqt: '18:05' });

    var D = dastur(host, 'J', [['user', 'Nomzodlar'], ['cal', 'Suhbat'], ['doc', 'Hujjatlar'], ['clock', 'Ish kuni'], ['money', 'Oylik']], [ishga, suhbat, hujjat, tabel, oylik],
      '<div class="te-y">' + q.av('NK', 'qiz') + '<b>Nilufar K.</b><em></em></div>', '', 'te-hr'), te = D.te, yo = te.querySelector('.te-y'), hol = yo.lastChild, k0 = 0;
    var HOL = ['Saytdan', '92% mos', '', 'Xodim', '', ''];
    function turgiz() { var s = joyi(te, k0); if (s) api.yur(yo, s); }
    return {
      qadam: function (k) {
        k0 = k; var v = D.ich(k), b = function (c, ms) { api.kech(function () { v.classList.add(c); }, ms); }; hol.textContent = HOL[k]; turgiz();
        if (k === 1) { [].forEach.call(v.querySelectorAll('[data-f]'), function (e) { api.son(e, +e.dataset.f, { f: function (x) { return Math.round(x) + '%'; } }); }); b('b1', 700); b('b2', 2100); }
        if (k === 2) { b('b1', 500); api.kech(function () { api.yoz(v.querySelector('.yoz'), XULOSA, 1500); }, 600); b('b2', 2600); }
        if (k === 3) { b('b1', 300); b('b2', 700); b('b3', 900); api.kech(function () { [].forEach.call(v.querySelectorAll('.tq-im'), function (x) { x.classList.add('on'); }); }, 800); }
        if (k === 4) { b('b1', 100); b('b2', 1700); }
        if (k === 5) {
          var x = [].slice.call(v.querySelectorAll('[data-o]')), A = { 1: [1e7, 95e5], 3: [12e5, 114e4], 4: [88e5, 836e4] }, nishon = function (e) { return e.querySelector('b') || e; };
          x.forEach(function (e) { nishon(e).textContent = q.pul(A[e.dataset.o][0]); });
          api.kech(function () { v.classList.add('b1'); x.forEach(function (e) { api.son(nishon(e), A[e.dataset.o][1], { dan: A[e.dataset.o][0], ms: 700 }); }); }, 1000); b('b2', 2300);
        }
      },
      olcham: function () { yo.style.transition = 'none'; turgiz(); void yo.offsetWidth; yo.style.transition = ''; }
    };
  }

  /* ---------------- Savdo CRM: the board stays, the work of the step opens under it ---------------- */
  function yolchi(te, api, yo) { return function (k) { var s = joyi(te, k); if (s) api.yur(yo, s); }; }
  function bosildi(v, api) { return function (c, ms) { api.kech(function () { v.classList.add(c); }, ms); }; }
  function tinchla(yo, f) { yo.style.transition = 'none'; f(); void yo.offsetWidth; yo.style.transition = ''; }
  var ikki = function (a, b, c) { return '<span class="tq-b ' + (c || 'qiz') + '"><span class="a">' + a + '</span><span class="b">' + b + '</span></span>'; };

  function crm(host, api) {
    var U = [['Murojaat', [['Mebel fabrikasi', 64]]], ['Taklif', [['Oziq-ovqat zavodi', 86], ['Tikuv korxonasi', 92]]], ['Shartnoma', [['Qurilish firmasi', 120], ["Savdo tarmog'i", 210]]], ["To'lov", []]];
    var taxta = '<div class="c-t">' + map(U, function (u, i) { return '<div class="c-u"><h4>' + u[0] + '</h4><i class="joy" data-joy="' + (i ? i + 1 : 0) + '"></i>' + (i ? '' : '<i class="joy bir" data-joy="1"></i>') + map(u[1], function (x) { return '<p><b>' + x[0] + '</b><small>' + x[1] + ' mln</small></p>'; }) + '</div>'; }) + '</div>';
    var man = '<div class="c-1"><div>' + map([['web', 'Sayt', '09:12', 'Narxini bilmoqchiman'], ['send', 'Telegram', '09:14', 'Klinika uchun tizim kerak'], ['call', "Qo'ng'iroq", '09:20', "2 daqiqa, yozuvi bor"]], function (x) { return '<p>' + q.ic(x[0]) + '<span><b>' + x[1] + '</b><small>' + x[3] + '</small></span><em>' + x[2] + '</em></p>'; }) + '</div><svg viewBox="0 0 90 210" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 35C50 35 40 105 90 105M0 105H90M0 175C50 175 40 105 90 105"/></svg><div class="c-m"><h3>3 ta murojaat, 1 ta mijoz</h3><dl><div><dt>Mijoz</dt><dd>Klinika</dd></div><div><dt>Kerak</dt><dd>Boshqaruv tizimi</dd></div><div><dt>Menejer</dt><dd>Malika S.</dd></div></dl></div></div>';
    var tak = '<div class="c-2"><div class="tq-qog"><h3>Narx taklifi</h3><dl>' + map([['Klinika boshqaruv tizimi', 36e6], ['Joriy qilish', 6e6], ["Xodimlarni o'qitish", 3e6]], function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + q.pul(x[1]) + '</dd></div>'; }) + '<div class="j"><dt>Jami</dt><dd>' + q.pul(45e6) + " so'm</dd></div></dl></div><ol><li><b>Shablondan to'ldirildi</b><small>10:02</small></li><li><b>Mijozga yuborildi</b><small>10:05</small></li><li><b>Mijoz ochdi</b><small>10:18</small></li></ol></div>";
    var sha = '<div class="c-3"><div class="tq-qog"><h3>Shartnoma</h3><dl><div><dt>Buyurtmachi</dt><dd>Klinika</dd></div><div><dt>Xizmat</dt><dd>Boshqaruv tizimi</dd></div><div class="q"><dt>Chegirma</dt><dd>7%</dd></div><div class="j"><dt>Summa</dt><dd>' + q.pul(45e6) + " so'm</dd></div></dl></div><div class=\"c-r\"><h4>Rahbar ruxsati kerak</h4><p>Chegirma 7%. Menejer o'zi 5% gacha bera oladi.</p>" + ikki('Ruxsat berish', 'Ruxsat berildi') + '</div></div>';
    var tol = '<div class="c-4"><div><p class="xira">To\'lov tushdi</p><h3><b data-s></b> so\'m</h3><p><span class="tq-ch qora">' + q.ic('ok') + 'Karta yopildi</span></p></div><div class="c-p"><p><b>Oylik savdo rejasi</b><em data-r></em></p><i class="tq-bar"><i></i></i><p class="c-k">' + q.ic('call') + "<span><b>Keyingi qo'ng'iroq</b><small>20-yanvar, tizim eslatadi</small></span></p></div></div>";
    var D = dastur(host, 'S', [['chat', 'Murojaat'], ['doc', 'Taklif'], ['pen', 'Shartnoma'], ['money', "To'lov"]], [man, tak, sha, tol], '<div class="te-y"><b>Klinika</b><em>45 mln</em></div>', taxta, 'te-crm'), te = D.te, yo = te.querySelector('.te-y'), tur = yolchi(te, api, yo), k0 = 0;
    te.querySelector('.te-t span').textContent = "Jami: 617 mln so'm";
    return { qadam: function (k) { k0 = k; var v = D.ich(k), b = bosildi(v, api); tur(k); b('b1', k ? 250 : 0); b('b2', 1700); if (k === 4) { api.son(v.querySelector('[data-s]'), 45e6); api.son(v.querySelector('[data-r]'), 79, { dan: 72, ms: 1500, f: function (x) { return Math.round(x) + '%'; } }); } }, olcham: function () { tinchla(yo, function () { tur(k0); }); } };
  }

  /* ---------------- Ombor: the plan from above ---------------- */
  function ombor(host, api) {
    var r = 7, son = function () { r = (r * 16807) % 2147483647; return r / 2147483647; }, rang = function (v) { var a = [212, 208, 200], b = [225, 0, 20], t = Math.pow(v, 1.5); return 'rgb(' + map2(a, b, t) + ')'; }, map2 = function (a, b, t) { return a.map(function (x, i) { return Math.round(x + (b[i] - x) * t); }).join(','); };
    var KER = { '1-4': 1, '3-3': 1, '5-3': 1 }, ESKI = { '0-12': 1, '3-10': 1, '4-13': 1 }, s = '';
    for (var i = 0; i < 8; i++) for (var j = 0; j < 14; j++) { var y = 34 + (i >> 1) * 128 + (i % 2) * 42, x = 50 + j * 37.6, v = Math.max(0, 1 - j / 10 + (son() - .5) * .14); s += '<rect x="' + x + '" y="' + y + '" width="34" height="38" rx="5" class="' + (KER[i + '-' + j] ? 'ker ' : '') + (ESKI[i + '-' + j] ? 'eski' : '') + '" style="--a:' + rang(Math.pow(son(), 2.2)) + ';--b:' + rang(Math.min(1, v)) + ';--d:' + (j * .03).toFixed(2) + 's"/>'; }
    var xarita = '<div class="o-x"><svg viewBox="0 0 600 560" aria-hidden="true"><path class="pol" d="M8 8H592V552H8Z"/>' + s + '<path class="y0" d="M28 540V16H529V24M28 270H452V262M28 270V398H567V390"/><path class="y1" pathLength="1" d="M28 540V400H183V376M183 400H28V272H183V248M183 272H28V144H221V120"/><circle class="ish" r="9" cx="28" cy="540"/><g class="f-k"><path class="esh" d="M8 508V552H56"/><text x="64" y="546">Eshik</text></g></svg></div>';
    var qab = '<div class="o-p"><h3>Yetkazuv № 512</h3>' + map([['Kitob javoni', 40, 40], ['Jurnal stoli', 24, 24], ['Torsher', 34, 36]], function (x) { return '<p class="o-q' + (x[1] < x[2] ? ' kam' : '') + '"><b>' + x[0] + '</b><em><b data-n="' + x[1] + '"></b> / ' + x[2] + '</em></p>'; }) + '<p class="o-i"><u>AI</u> Torsher 2 quti kam keldi</p>' + ikki('Qabul qilish', 'Qabul qilindi') + '</div>';
    var joy = '<div class="o-p"><h3>Yangi joylar</h3>' + map([['Jurnal stoli', "Ko'p olinadi", 'A-02'], ['Kitob javoni', "O'rtacha", 'B-07'], ['Torsher', 'Kam olinadi', 'D-12']], function (x) { return '<p class="o-q"><span><b>' + x[0] + '</b><small>' + x[1] + '</small></span><em>' + x[2] + '</em></p>'; }) + '<p class="o-g"><i></i><span>Kam olinadi</span><span>Ko\'p olinadi</span></p></div>';
    var yig = q.tel('<div class="o-t"><p>Buyurtma № 2041</p><h3>B-05</h3><p><b>2-qavat, chap tomon</b></p><div>' + map([1, 0, 0], function (a, i) { return '<p class="' + (a ? 'on' : '') + '">' + ['Jurnal stoli', 'Torsher', 'Kitob javoni'][i] + '<b>' + [1, 6, 2][i] + ' ta</b></p>'; }) + '</div><span class="tq-b qiz">Oldim</span></div>', { vaqt: '11:20' }) + '<div class="o-p o-tel"><h3>№ 2041: 3 ta joy</h3><p class="o-q"><b>Birinchi javon</b><em>B-05</em></p><p class="o-q"><b>Yurish yo\'li</b><em>452 metr</em></p></div>';
    var jon = '<div class="o-p"><h3>№ 2041 yuklandi</h3><p class="o-q"><b>Torsher qoldig\'i</b><em>34 → <b data-n="28" data-d="34"></b></em></p><p class="o-i">Torsher kam qoldi</p><p class="o-q"><span><b>Xarid: Torsher</b><small>AI tayyorladi</small></span><em>60 dona</em></p>' + ikki('Tasdiqlash', 'Tasdiqlandi') + '</div>';
    var D = dastur(host, 'O', [['scan', 'Qabul'], ['shelf', 'Joylash'], ['map', "Yig'ish"], ['truck', "Jo'natish"]], [qab, joy, yig, jon], '', xarita, 'te-omb'), te = D.te, sv = te.querySelector('.o-x svg'), y1 = sv.querySelector('.y1'), ish = sv.querySelector('.ish'), L = y1.getTotalLength(), so = 0;
    function yolda(f) { y1.style.strokeDashoffset = 1 - f; var p = y1.getPointAtLength(L * f); ish.setAttribute('cx', p.x); ish.setAttribute('cy', p.y); }
    return { qadam: function (k) { var v = D.ich(k), b = bosildi(v, api); b('b1', 200); b('b2', 1900); [].forEach.call(v.querySelectorAll('[data-n]'), function (e) { api.son(e, +e.dataset.n, { dan: +e.dataset.d || 0, ms: 1300 }); }); yolda(k === 3 ? (api.tinch || api.RM ? 1 : so) : 0); }, oq: function (k, f) { so = k === 3 ? Math.min(1, f / .8) : 0; if (k === 3) yolda(api.tinch || api.RM ? 1 : so); } };
  }

  /* ---------------- Ta'lim CRM ---------------- */
  function talim(host, api) {
    var R = [['Kamola B.', 'Matematika', 'Telegram', '2 soat javobsiz', 3, 0], ['Ibrohim S.', 'Ingliz tili', 'Sayt', 'Javob berildi', 0, 1], ['Laylo M.', 'Fizika', "Qo'ng'iroq", 'Javob berildi', 1, 2], ['Diyor A.', 'Matematika', 'Sayt', 'Sinov darsida', 2, 3], ['Sevara N.', 'Ona tili', 'Tavsiya', "Guruhga qo'shildi", 4, 4]];
    var mur = '<div class="l-1"><div class="l-j"><p class="bosh"><span>O\'quvchi</span><span>Fan</span><span>Manba</span><span>Holat</span></p><div><i class="joy" data-joy="0" style="--j:3"></i><i class="joy" data-joy="1" style="--j:0"></i>' + map(R, function (x, i) { return '<p class="' + (i ? '' : 'men') + '" style="--a:' + x[4] + ';--b:' + x[5] + '"><span>' + (i ? '<b>' + x[0] + '</b>' : '') + '</span><span>' + x[1] + '</span><span>' + x[2] + '</span><span>' + x[3] + '</span></p>'; }) + '</div></div><div class="l-a"><h4><u>AI</u> eslatdi</h4><p>Kamola B. 2 soatdan beri javob kutmoqda.</p><p class="l-x">Assalomu alaykum! Matematikadan sinov darsi shanba kuni 15:00 da. Kelasizmi?</p>' + ikki('Yuborish', 'Yuborildi') + '</div></div>';
    var SO = ['14:00', '15:00', '16:00'], X = ['1-xona', '2-xona', 'Onlayn'], B = { '0-0': 'Ingliz tili', '0-1': 'Ingliz tili', '1-0': 'Matematika, M-9', '2-0': 'Fizika', '1-2': 'Ona tili', '2-2': 'Matematika, M-10' };
    var sin = '<div class="l-2"><div class="l-c"><h3>Shanba, 26-dekabr</h3><div class="h2-k"><span></span>' + map(X, function (x) { return '<b>' + x + '</b>'; }) + map(SO, function (s, r) { return '<small>' + s + '</small>' + map(X, function (_, i) { var b = B[i + '-' + r]; return '<div class="' + (b ? 'band' : '') + '">' + (b || '') + (i === 1 && r === 1 ? '<i class="joy" data-joy="2"></i>' : '') + '</div>'; }); }) + '</div></div><div class="l-a och"><h4><u>AI</u> taklif qildi</h4><h3>M-9 guruhi</h3><dl><div><dt>Fan</dt><dd>Matematika</dd></div><div><dt>Daraja</dt><dd>O\'rta</dd></div><div><dt>O\'quvchilar</dt><dd>14</dd></div></dl>' + ikki("Guruhga qo'shish", "Qo'shildi") + '</div></div>';
    var pt = '', x; for (x = -3; x <= 3.001; x += .1) pt += (pt ? 'L' : 'M') + (300 + x * 70).toFixed(1) + ' ' + (250 - (x * x - 4) * 38).toFixed(1);
    var dars = '<div class="l-3"><div class="l-d"><svg viewBox="0 0 600 480" aria-hidden="true"><path class="o" d="M60 250H540M300 40V450"/><path class="g" pathLength="1" d="' + pt + '"/><circle cx="160" cy="250" r="8"/><circle cx="440" cy="250" r="8"/><text x="150" y="290">−2</text><text x="434" y="290">2</text></svg><p><b>y = x² − 4</b><span>x = −2, x = 2</span></p></div><div class="l-k"><h4>M-9, davomat</h4><i class="joy" data-joy="3"></i><div>' + map(['IS', 'LM', 'DA', 'SN', 'AR', 'BT', 'JT', 'MS', 'ON', 'DR', 'NK', 'SM', 'HA', 'ZT'], function (a, i) { return '<i class="tq-av' + (i === 0 ? ' yoq' : ' och') + '" style="--d:' + i * .05 + 's">' + a + '</i>'; }) + '</div><p><b>Keldi: 14 / 15</b><br><small>Vazifa hammaga yuborildi</small></p></div></div>';
    var P = [['Kamola B.', "To'landi", 1], ['Diyor A.', 'Muddati 25-dekabr'], ['Laylo M.', 'Eslatma yuborildi'], ['Sevara N.', "To'landi", 1]];
    var pul = '<div class="l-4"><div><h3>Yanvar to\'lovlari</h3><div class="l-p">' + map(P, function (p, i) { return '<p class="' + (i ? '' : 'men') + '">' + (i ? '' : '<i class="joy" data-joy="4"></i>') + '<b>' + (i ? p[0] : '') + '</b><span>' + p[1] + '</span><em>' + q.pul(6e5) + '</em></p>'; }) + '</div></div><div class="l-a"><h4><u>AI</u> ogohlantirdi</h4><h3>Ibrohim S.</h3><p>3 darsga kelmadi, vazifa topshirmadi. Ketib qolishi mumkin.</p>' + ikki("Qo'ng'iroq qilish", "Qo'ng'iroq qilinmoqda") + '</div></div>';
    var D = dastur(host, 'T', [['chat', 'Murojaat'], ['cal', 'Sinov darsi'], ['grad', 'Guruhlar'], ['wallet', "To'lovlar"]], [mur, sin, dars, pul], '<div class="te-y">' + q.av('KB', 'qiz') + '<b>Kamola B.</b><em></em></div>', '', 'te-tal'), te = D.te, yo = te.querySelector('.te-y'), tur = yolchi(te, api, yo), k0 = 0, H = ['', '', '', '9-sinf', ''];
    return { qadam: function (k) { k0 = k; var v = D.ich(k), b = bosildi(v, api); yo.lastChild.textContent = H[k]; tur(k); b('b1', 300); b('b2', 2000); }, olcham: function () { tinchla(yo, function () { tur(k0); }); } };
  }

  T.chiz.erp = function (host, api) {
    var now = {}, R = { hr: hr, crm: crm, ombor: ombor, talim: talim };
    return {
      mahsulot: function (p) { now = R[p.id] ? R[p.id](host, api) : {}; },
      qadam: function (k, e) { if (now.qadam) now.qadam(k, e); },
      olcham: function () { if (now.olcham) now.olcham(); }
    };
  };
})();
