/* header colours follow the surface under the header (light theme: black story, light page) */
(() => { const m = document.getElementById('main'), h = document.documentElement;
  const f = () => h.classList.toggle('on-page', m.getBoundingClientRect().top < 44);
  addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); f(); })();
