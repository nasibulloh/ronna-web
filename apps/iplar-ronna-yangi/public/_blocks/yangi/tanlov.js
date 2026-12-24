/* Ronna block: tanlov. Only with ?tanlov in the address: the owner compares the "o" of the word and the ways the motto arrives, on the live last scene. ?o= and ?sh= open one directly. */
(function () {
  'use strict';
  var Q = new URLSearchParams(location.search), O = ['Hozirgi (yarim oy)', 'Quyosh tutilishi', 'Qora tuynuk', 'Halqali sayyora', 'Quyosh', 'Galaktika', 'Sayyora ortidan tong'], S = ['Hozirgi (yig\'iladi)', 'To\'lqin', 'Kursor yozadi', 'Logodan yog\'iladi', 'O harfidan sochiladi'];
  var B = window.RonnaBelgi = { o: Math.min(O.length - 1, +Q.get('o') || 0), sh: Math.min(S.length - 1, +Q.get('sh') || 0) }; if (!Q.has('tanlov')) return;
  var st = document.createElement('style'); st.textContent = '.tnl{position:fixed;z-index:60;left:50%;top:92px;transform:translateX(-50%);display:flex;gap:10px 28px;flex-wrap:wrap;justify-content:center;width:max-content;max-width:calc(100vw - 24px);color:#F2F1EE;font:600 14px var(--sans)}.tnl>div{display:flex;align-items:center;gap:6px}.tnl button{width:38px;height:38px;border-radius:99px;border:1px solid rgba(242,241,238,.22);background:rgba(12,12,14,.8);color:inherit;font:inherit;cursor:pointer}.tnl [aria-pressed=true]{background:#E10014;border-color:#E10014}.tnl span{min-width:172px;padding-left:6px}@media(max-width:700px){.tnl{top:46vh;gap:6px}.tnl>div{flex-wrap:wrap;justify-content:center}.tnl button{width:36px;height:36px}.tnl span{width:100%;text-align:center;font-size:13px;padding:0;order:-1}}'; document.head.appendChild(st);
  document.addEventListener('DOMContentLoaded', function () {
    var d = document.createElement('div'); d.className = 'tnl';
    [['o', 'O harfi', O], ['sh', 'Shior', S]].forEach(function (g) { var q = document.createElement('div'), n = document.createElement('span'); g[2].forEach(function (t, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = i; b.setAttribute('aria-label', g[1] + ': ' + t); b.onclick = function () { B[g[0]] = i; kor(); if (g[0] === 'sh') RonnaYulduz.qayta(); Q.set(g[0], i); history.replaceState(null, '', '?' + Q.toString().replace('tanlov=', 'tanlov')); }; q.appendChild(b); }); q.appendChild(n); d.appendChild(q);
      function kor() { n.textContent = g[1] + ': ' + g[2][B[g[0]]]; [].forEach.call(q.querySelectorAll('button'), function (b, i) { b.setAttribute('aria-pressed', i === B[g[0]]); }); } kor(); });
    document.body.appendChild(d); var s = document.getElementById('story'); function kor2() { d.hidden = s.getBoundingClientRect().bottom < innerHeight * .6; d.style.display = d.hidden ? 'none' : ''; } addEventListener('scroll', kor2, { passive: true });
    setTimeout(function () { scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * .9, behavior: 'instant' }); }, 900);
  });
})();
