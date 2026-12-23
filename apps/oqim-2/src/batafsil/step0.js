(function () {
  var q = new URLSearchParams(location.search), b = q.get('b') || 'yechim', dan = q.get('dan') || '';
  if (!/^\/[\w\-\/.]*$/.test(dan) || dan.indexOf('//') === 0) dan = '../';                 // only a path on this site
  var home = dan + '?theme=' + document.documentElement.getAttribute('data-theme');
  function homes() { home = dan + '?theme=' + document.documentElement.getAttribute('data-theme'); [].forEach.call(document.querySelectorAll('[data-home]'), function (a) { a.href = home; }); [].forEach.call(document.querySelectorAll('a[href$="#xizmatlar"]'), function (a) { a.href = home + '#xizmatlar'; }); }
  var L = document.querySelector('.rn-nav__links'); L.innerHTML = RonnaCopy.nav.map(function (n) { var on = n[1].indexOf('b=' + b) > 0 || (b === 'xizmatlar' && n[1] === '#xizmatlar'); if (on) document.title = 'Ronna: ' + n[0]; return '<a href="' + n[1] + '"' + (on ? ' aria-current="page"' : '') + '>' + n[0] + '</a>'; }).join('');
  homes(); document.addEventListener('ronna:theme', homes);
  addEventListener('DOMContentLoaded', function () { RonnaBody.mount(document.getElementById('body'), Object.assign({ forma: 'yulduz', categories: 'grid', page: b }, b === 'jarayon' ? { process: 'path', processTop: 76 } : {})); setTimeout(homes, 300); });
})();
