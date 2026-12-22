// Carousel showroom (fade + flèches + points + autoplay)
(function () {
  const root = document.querySelector('.showroom-carousel');
  if (!root) return;
  const slides = Array.from(root.querySelectorAll('.showroom-slide'));
  if (slides.length < 1) return;
  const prev = root.querySelector('.showroom-prev');
  const next = root.querySelector('.showroom-next');
  const dotsWrap = root.querySelector('.showroom-dots');

  let current = 0;
  let timer = null;
  const delay = 5500;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const show = (i) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('is-active', idx === current));
    if (dotsWrap) dotsWrap.querySelectorAll('button').forEach((b, idx) => b.classList.toggle('is-active', idx === current));
  };
  const go = (d) => show(current + d);
  const start = () => { if (!timer && !reduce) timer = setInterval(() => go(1), delay); };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

  const nudge = (d) => { go(d); stop(); start(); };

  if (prev) prev.addEventListener('click', () => nudge(-1));
  if (next) next.addEventListener('click', () => nudge(1));

  // Pause au survol, reprise au départ
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);

  // Pause quand l'onglet n'est plus visible
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });

  // Navigation clavier
  root.setAttribute('tabindex', '0');
  root.style.outline = 'none';
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nudge(1);
    else if (e.key === 'ArrowLeft') nudge(-1);
  });

  // Points
  if (dotsWrap) {
    slides.forEach((_, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'showroom-dot';
      b.setAttribute('aria-label', (navigator.language?.startsWith('fr') ? 'Diapositive ' : 'Slide ') + (idx + 1));
      b.addEventListener('click', () => { show(idx); stop(); start(); });
      dotsWrap.appendChild(b);
    });
  }

  show(0);
  start();
})();
