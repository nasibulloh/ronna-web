import{n as e,r as t,t as n}from"./start-zBX3C4Im.js";var r=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="ronna-logo" viewBox="0 0 480 120"><rect x="0" y="0" width="12" height="120" fill="#E10014"/><g fill="currentColor"><path d="M21 0H58A34 34 0 0 1 58 68H21V46H58A12 12 0 0 0 58 22H21Z"/><path d="M50 60H76L104 120H76Z"/></g><g fill="none" stroke="currentColor" stroke-width="15"><circle cx="168" cy="78" r="34.5"/><path d="M235.5 120V36M235.5 69A25.5 25.5 0 0 1 286.5 69V120"/><path d="M319.5 120V36M319.5 69A25.5 25.5 0 0 1 370.5 69V120"/><circle cx="438" cy="78" r="34.5"/><path d="M472.5 36V120"/></g></symbol>
</svg>

<div id="boot" aria-hidden="true" data-theme="dark"><div><pre>Ronna
Yuklanmoqda… <span id="bootn" hidden>0</span></pre><span class="bar"><i id="bootbar"></i></span></div></div>

<header class="nav" id="nav">
  <nav class="rn-nav" aria-label="Asosiy">
    <a class="rn-nav__logo" href="#top" aria-label="Ronna — bosh sahifa" id="navLogo"><svg viewBox="0 0 480 120" role="img" aria-label="Ronna"><use href="#ronna-logo"/></svg></a>
    <div class="rn-nav__links"><a href="#xizmatlar">Xizmatlar</a><a href="#portfolio">Portfolio</a><a href="#jarayon">Jarayon</a><a href="#savollar">Savollar</a></div>
    <div class="ntools"><button data-theme-toggle></button><a class="rn-btn rn-btn--primary rn-btn--sm" href="#aloqa">Loyihani boshlash <span class="rn-ar">→</span></a></div>
  </nav>
</header>


<section id="story" aria-label="Ronna: biznesingiz uchun dasturiy yechimlar" data-theme="dark">
  <a id="top"></a>
  <div class="stage" id="stage"><div class="exitveil" id="exitveil" aria-hidden="true"></div>
    <canvas id="cv" aria-hidden="true"></canvas>
    <div class="shade" id="shade"></div>
    

    <!-- one text stage per animation stage; enters, holds and leaves with the same frame progress -->
    <div class="stg s1" data-w="-1,-1,0.17,0.23" data-fx="flow" data-copy="0">
      <h1></h1>
      <div class="ln row"><p class="sub"></p><div class="cta" data-copy-cta></div></div>
    </div>
    <div class="stg s2" data-w="0.29,0.34,0.46,0.5" data-fx="speed" data-copy="1"><h2></h2><p class="ln sub"></p></div>
    <div class="stg s3" data-w="0.65,0.69,0.78,0.81" data-fx="gather" data-copy="2"><h2></h2><p class="ln sub"></p></div>
    <div class="stg s4" data-w="0.83,0.88,2,2" data-fx="calm" data-copy="3"><h2></h2><p class="ln sub"></p><div class="ln cta" data-copy-cta></div></div>
  </div>
</section>


<main><div id="body"></div></main>


   <!-- the owner's picks, 2026-12-24: sunrise behind a planet as the "o", the motto arrives as a wave -->
<link rel="stylesheet" href="./_blocks/yulduz/block.css">



   <!-- six looks to choose from, only with ?uslub -->
`,i=t(),a=`modulepreload`,o=function(e){return`/ronna-web/iplar-ronna-yangi/`+e},s={},c={},l=function(e){return e.pathname.endsWith(`.css`)},u=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},d=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),d=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=o(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),f=l(i);return u(s,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=f?e.styles:e.all,n=f?c[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=f?`stylesheet`:a,f||(r.as=`script`),r.crossOrigin=``,r.href=i.href,d&&r.setAttribute(`nonce`,d),n&&delete c[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),f)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(c[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},f=[{code:`/* opening text from _blocks/shared/copy.js (same words on every design); Signal only decides line breaks and accents */
(function () {
  var C = window.RonnaCopy; if (!C) return;
C.title = "Ronna: to'liq siklli IT kompaniya"; C.description = "Dasturiy ta'minot, biznes tizimlari, integratsiya, sun'iy intellekt, kiberxavfsizlik va DevOps. Maslahatdan qo'llab-quvvatlashgacha."; C.slogan = "Kelajak siz o'ylagandan yaqin.";   /* the motto: one place, change it here */
  C.hero = [{ h: "Biznes uchun IT yechimlar.", s: "Ronna dasturiy mahsulotlarni loyihalaydi, ishlab chiqadi va qo'llab-quvvatlaydi." }, { h: "Biznesingizni o'rganamiz.", s: "Jarayonlar va yo'qotishlarni tahlil qilib, texnik topshiriq tayyorlaymiz." }, { h: "Yechimni yaratamiz.", s: "Mobil ilova, web-platforma, ERP va CRM, integratsiyalar va sun'iy intellekt." }, { h: C.slogan, s: '', cta: true }];
  var E = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var AR = ' <span class="rn-ar">→</span>';
  // two lines, broken near the middle; the second line carries Signal's accent
  function lines(h, acc) {
    var w = String(h).split(' '); if (w.length < 2) return '<span class="ln">' + E(h) + '</span>';
    var best = 1, half = h.length / 2;
    for (var i = 2; i < w.length; i++) if (Math.abs(w.slice(0, i).join(' ').length - half) < Math.abs(w.slice(0, best).join(' ').length - half)) best = i;
    var a = w.slice(0, best).join(' '), b = w.slice(best).join(' ');
    return '<span class="ln">' + E(a) + '</span><span class="ln' + (acc === 'dim' ? ' dim' : '') + '">' + (acc === 'em' ? '<em>' + E(b) + '</em>' : E(b)) + '</span>';
  }
  var ACC = ['em', 'dim', 'dim', ''];
  var btns = '<a class="rn-btn rn-btn--primary rn-btn--lg" href="' + C.cta.main[1] + '">' + E(C.cta.main[0]) + AR + '</a>' +
    '<a class="rn-btn rn-btn--outline rn-btn--lg" href="' + C.cta.second[1] + '">' + E(C.cta.second[0]) + '</a>';
  document.querySelectorAll('#story [data-copy]').forEach(function (st) {
    var c = C.hero[+st.dataset.copy]; if (!c) { st.remove(); return; }
    st.querySelector('h1,h2').innerHTML = lines(c.h, ACC[+st.dataset.copy]);
    st.querySelector('.sub').textContent = c.s;
    var cta = st.querySelector('[data-copy-cta]'); if (cta) cta.innerHTML = btns;
  });
  document.title = C.title;
  var md = document.querySelector('meta[name="description"]'); if (md) md.content = C.description;
  document.getElementById('story').setAttribute('aria-label', C.title);
  var links = document.querySelector('#nav .rn-nav__links');
  if (links) links.innerHTML = C.nav.map(function (n) { return '<a href="' + n[1] + '">' + E(n[0]) + '</a>'; }).join('');
  var nb = document.querySelector('#nav .ntools .rn-btn'); if (nb) { nb.href = C.cta.main[1]; nb.innerHTML = E(C.cta.main[0]) + AR; }
})();
`},{code:`window.RonnaBelgi = { o: 6, sh: 1 };
`},{src:`./_blocks/yulduz/block.js`},{src:`./_blocks/yangi/qadam.js`},{src:`./_blocks/yangi/uslub.js`},{code:`(() => {
  const nav = document.getElementById('nav'), story = document.getElementById('story'), solid = () => nav.classList.toggle('solid', story.getBoundingClientRect().bottom < 20);
  addEventListener('scroll', solid, { passive: true }); document.addEventListener('ronna:theme', solid);
  const go = () => { RonnaBody.mount(document.getElementById('body'), { forma: 'yulduz', categories: 'deck', blockOpts: { list: RonnaXona.list(), step: 42 }, sticky: false }); RonnaYangi.qur(); if (window.RonnaChang) { RonnaChang.qur(document.getElementById('body')); } solid(); };
  if (window.RonnaBody) go(); else document.addEventListener('DOMContentLoaded', go);
})();
`},{src:`./_blocks/catalog/catalog.js`},{src:`./_blocks/ekran/block.js`},{src:`./_blocks/tur/ui.js`},{src:`./_blocks/tur/tur.js`},{src:`./_blocks/tur/matn.js`},{src:`./_blocks/tur/uy.js`},{src:`./_blocks/yangi/royxat.js`},{src:`./_blocks/yangi/chang.js`},{src:`./_blocks/yangi/rejim.js`},{src:`./_blocks/yangi/variant.js`},{src:`./_blocks/xona/block.js`},{src:`./_blocks/yangi/bosh.js`},{src:`./_blocks/yangi/oyoq.js`},{src:`./_ds/bundle.js`},{src:`./_blocks/body/body.js`},{load:()=>d(()=>import(`./engine-BX48_YUB.js`),[])}];n(i.jsx(function(){return i.jsx(e,{markup:r,steps:f})},{}));