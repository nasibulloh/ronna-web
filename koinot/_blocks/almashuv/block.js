/* Ronna block: almashuv (owner, 2026-12-22, after the jacket video): one service fills the still screen; the next one waits small in the
   lower right corner. On scroll it flies in along an arc and grows, the old one leaves up to the left, and the whole room changes colour.
   RonnaBlocks.almashuv.mount(el, {}) -> { destroy, goTo(i) }. Services, texts, pictures and level 2: RonnaGroups. */
(function () {
  'use strict';
  var RB = window.RonnaBlocks = window.RonnaBlocks || {};
  // room colours: [background, centre light, text theme]
  var ROOM = [['#0E0E10', '#2B2B31', 'dark'], ['#D5CBBB', '#F6F0E5', 'light'], ['#7E000C', '#C80A1A', 'dark'], ['#DEDCD6', '#FFFFFF', 'light'], ['#0F1620', '#2A394C', 'dark'], ['#C6CDD3', '#F1F4F6', 'light'], ['#17181C', '#3A3D47', 'dark'], ['#6D000B', '#B90616', 'dark']];
  function mount(root, opts) {
    opts = opts || {};
    var G = window.RonnaGroups, list = opts.list || G.plan({}).seq, N = list.length, esc = G.esc, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, STEP = opts.step || .85;
    var sec = document.createElement('section'); sec.className = 'rb-alm' + (RM ? ' is-static' : '') + (list[0].ekran ? ' rb-alm--ek' : ''); sec.setAttribute('aria-label', 'Xizmatlar');
    sec.innerHTML = '<div class="alm-track" style="height:' + (RM ? 'auto' : 'calc(' + Math.round((N - 1) * STEP * 100 + 40) + 'vh + 100svh)') + '"><div class="alm-pin">' +
      list.map(function (g, i) { var r = ROOM[i % ROOM.length]; return '<i class="alm-room" style="background:radial-gradient(58% 70% at 63% 48%,' + r[1] + ',' + r[0] + ' 100%)"></i>'; }).join('') +
      '<div class="alm-items">' + list.map(function (g, i) { return '<div class="alm-x" data-theme="' + ROOM[i % ROOM.length][2] + '"><div class="alm-y"><div class="alm-pic"></div><i class="alm-sh"></i></div></div>'; }).join('') + '</div>' +
      '<div class="alm-texts">' + list.map(function (g, i) { return '<article class="alm-t" data-theme="' + ROOM[i % ROOM.length][2] + '">' + (g.en ? '<span class="alm-en">' + esc(g.en) + '</span>' : '') + '<h3>' + esc(g.title) + '</h3><p>' + esc(g.lead) + '</p>' + (g.eg ? '<p class="alm-eg">' + esc(g.eg) + '</p>' : '') + (g.tur ? '<div class="xo-tur" aria-label="Xizmat turlari">' + g.tur.map(function (s) { return '<button type="button" data-enter="' + esc(g.id) + '" data-item="' + esc(s[0]) + '">' + esc(s[1]) + '</button>'; }).join('') + '</div>' : '') + (g.sub ? '<div class="alm-sub">' + g.sub.map(function (s) { return '<button type="button" data-enter="' + esc(s[0]) + '">' + esc(s[1]) + '</button>'; }).join('') + '</div>' : '<button type="button" class="rn-btn rn-btn--lg" data-enter="' + esc(g.id) + '">Batafsil <span class="rn-ar">→</span></button>') + '</article>'; }).join('') + '</div>' +
      '<button type="button" class="alm-next"><span>Keyingisi</span><b></b></button><nav class="alm-nav" aria-label="Xizmatni tanlang">' + list.map(function (g, i) { return '<button type="button" data-go="' + i + '" aria-label="' + esc(G.short(g)) + '"></button>'; }).join('') + '</nav></div></div>';
    root.innerHTML = ''; root.appendChild(sec);
    var $$ = function (s) { return [].slice.call(sec.querySelectorAll(s)); }, track = sec.querySelector('.alm-track'), pin = sec.querySelector('.alm-pin'), rooms = $$('.alm-room'), items = $$('.alm-x'), texts = $$('.alm-t'), dots = $$('.alm-nav button'), next = sec.querySelector('.alm-next'), nb = next.querySelector('b');
    var media = [], cur = -1, tk = 0, dead = false;
    function need(i) { if (i < 0 || i >= N || media[i]) return; var g = list[i], it = g.items[0] || {}; media[i] = G.media(items[i].querySelector('.alm-pic'), { lazy: false, start: RM ? .8 : .5, spec: { scene: g.scene || it.scene, label: g.title, ekran: g.ekran } }); }
    function show(i) {
      if (i === cur) return; if (media[cur]) media[cur].pause(); cur = i; need(i); need(i + 1); need(i + 2); need(i - 1);
      items.forEach(function (e, k) { e.classList.toggle('now', k === i); e.classList.toggle('nxt', k === i + 1); e.classList.toggle('was', k < i); });
      rooms.forEach(function (e, k) { e.classList.toggle('on', k <= i); });
      texts.forEach(function (e, k) { e.classList.toggle('on', k === i); e.classList.toggle('was', k < i); e.toggleAttribute('inert', k !== i); });
      dots.forEach(function (e, k) { e.classList.toggle('on', k === i); }); pin.setAttribute('data-theme', ROOM[i % ROOM.length][2]);
      next.hidden = i >= N - 1; if (i < N - 1) nb.textContent = G.short(list[i + 1]);
      setTimeout(function () { if (!dead && cur === i && media[i]) media[i].play(); }, 700);
    }
    function read() { tk = 0; if (dead) return; var r = track.getBoundingClientRect(), H = innerHeight; if (r.top > H * 1.3 || r.bottom < 0) { if (media[cur]) media[cur].pause(); return; } show(Math.max(0, Math.min(N - 1, Math.floor(-r.top / (H * STEP) + .42)))); }
    function on() { if (!tk) tk = requestAnimationFrame(read); }
    function yOf(i) { return track.getBoundingClientRect().top + scrollY + innerHeight * STEP * i + 4; }
    function goTo(i) { scrollTo({ top: yOf(i), behavior: RM ? 'auto' : 'smooth' }); }
    if (RM) list.forEach(function (g, i) { need(i); items[i].classList.add('now'); texts[i].classList.add('on'); }); else { addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); show(0); read(); }
    sec.addEventListener('click', function (e) { var b = e.target.closest('[data-enter]'), d = e.target.closest('[data-go]'); if (b) G.enter(b.getAttribute('data-enter'), { from: b, item: b.getAttribute('data-item') || undefined, y: RM ? null : yOf(cur) }); else if (d) goTo(+d.getAttribute('data-go')); else if (e.target.closest('.alm-next')) goTo(Math.min(N - 1, cur + 1)); });
    return { goTo: goTo, destroy: function () { dead = true; removeEventListener('scroll', on); removeEventListener('resize', on); media.forEach(function (m) { if (m) m.destroy(); }); sec.remove(); } };
  }
  RB.almashuv = { mount: mount };
})();
