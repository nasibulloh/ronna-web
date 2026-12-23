(() => {
  const nav = document.getElementById('nav'), story = document.getElementById('story'), solid = () => nav.classList.toggle('solid', story.getBoundingClientRect().bottom < 20);
  addEventListener('scroll', solid, { passive: true }); document.addEventListener('ronna:theme', solid);
  const go = () => { RonnaBody.mount(document.getElementById('body'), { forma: 'yulduz', categories: 'almashuv', blockOpts: { list: RonnaXona.list(), step: 'almashuv' === 'deck' ? 42 : .7 } }); RonnaXona.portfolio(document.querySelector('#body #xizmatlar')); solid(); };
  if (window.RonnaBody) go(); else document.addEventListener('DOMContentLoaded', go);
})();
