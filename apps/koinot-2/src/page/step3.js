/* shared information body (./_blocks/body): mounted in idle time after the story is up; it brings the ring, FAQ, form and footer */
(() => {
  const idle = window.requestIdleCallback || (f => setTimeout(f, 300)), el = document.getElementById('body');
  const go = () => window.RonnaBody ? RonnaBody.mount(el, { forma: 'yulduz', categories: 'almashuv', koinot: ['soha', 'portfolio', 'jarayon'] }) : setTimeout(go, 200);
  addEventListener('load', () => idle(go, { timeout: 1500 }));
})();
