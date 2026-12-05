/* Páginas de sistema (PRJ-000715): palco 3D, inclinação dos cartões e entrada em profundidade.
   Sem dependências. Fonte: tools-sistemas/sistema.js → publicado com hash por build-sistemas.mjs. */
(() => {
  const d = document;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  d.documentElement.classList.add('sx-js');

  /* Entrada em profundidade */
  const els = d.querySelectorAll('.sx-reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add('is-in'));
  }
  if (reduce) return;

  /* Palco: segue o ponteiro (desktop) e ganha profundidade ao rolar (todos) */
  const stage = d.querySelector('[data-sx-stage]');
  const scene = stage && stage.querySelector('.sx-scene');
  if (scene) {
    let px = 0, py = 0, sc = 0, raf = 0;
    const paint = () => {
      raf = 0;
      scene.style.setProperty('--ry', (px * 10 + sc * 9).toFixed(2) + 'deg');
      scene.style.setProperty('--rx', (-py * 7 + sc * 6).toFixed(2) + 'deg');
      scene.style.setProperty('--sz', (sc * 90).toFixed(1));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
    if (fine) {
      addEventListener('pointermove', (e) => {
        px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; ask();
      }, { passive: true });
    }
    addEventListener('scroll', () => {
      const r = stage.getBoundingClientRect();
      sc = Math.min(1, Math.max(0, -r.top / (r.height || 1) + 0.15));
      ask();
    }, { passive: true });
  }

  /* Cartões: inclinam na direção do ponteiro */
  if (fine) {
    d.querySelectorAll('[data-sx-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--ty', (((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2) + 'deg');
        card.style.setProperty('--tx', ((0.5 - (e.clientY - r.top) / r.height) * 9).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tx', '0deg'); card.style.setProperty('--ty', '0deg');
      });
    });
  }
})();
