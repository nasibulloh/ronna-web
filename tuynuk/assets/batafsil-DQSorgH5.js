import{n as e,r as t,t as n}from"./start-zBX3C4Im.js";var r=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="ronna-logo" viewBox="0 0 480 120"><rect x="0" y="0" width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></symbol></svg>
<header id="hdr"><nav class="rn-nav" aria-label="Asosiy"><a class="rn-nav__logo" data-home aria-label="Ronna, bosh sahifa"><svg viewBox="0 0 480 120"><use href="#ronna-logo"/></svg></a><div class="rn-nav__links"></div><div class="end"><button data-theme-toggle></button><a class="rn-btn rn-btn--primary rn-btn--sm" href="#aloqa">Loyihani boshlash</a></div></nav></header>
<a class="orqa" data-home><span aria-hidden="true">←</span> Bosh sahifa</a>
<div id="body"></div>
`,i=t(),a=[{code:`(function () {
  var q = new URLSearchParams(location.search), b = q.get('b') || 'yechim', dan = q.get('dan') || '';
  if (!/^\\/[\\w\\-\\/.]*$/.test(dan) || dan.indexOf('//') === 0) dan = '../';                 // only a path on this site
  var home = dan + '?theme=' + document.documentElement.getAttribute('data-theme');
  function homes() { home = dan + '?theme=' + document.documentElement.getAttribute('data-theme'); [].forEach.call(document.querySelectorAll('[data-home]'), function (a) { a.href = home; }); [].forEach.call(document.querySelectorAll('a[href$="#xizmatlar"]'), function (a) { a.href = home + '#xizmatlar'; }); }
  var L = document.querySelector('.rn-nav__links'); L.innerHTML = RonnaCopy.nav.map(function (n) { var on = n[1].indexOf('b=' + b) > 0 || (b === 'xizmatlar' && n[1] === '#xizmatlar'); if (on) document.title = 'Ronna: ' + n[0]; return '<a href="' + n[1] + '"' + (on ? ' aria-current="page"' : '') + '>' + n[0] + '</a>'; }).join('');
  homes(); document.addEventListener('ronna:theme', homes);
  addEventListener('DOMContentLoaded', function () { RonnaBody.mount(document.getElementById('body'), Object.assign({ forma: 'yulduz', categories: 'grid', page: b }, b === 'jarayon' ? { process: 'path', processTop: 76 } : {})); setTimeout(homes, 300); });
})();
`},{src:`../_ds/bundle.js`},{src:`../_blocks/body/body.js`}];n(i.jsx(function(){return i.jsx(e,{markup:r,steps:a})},{}));