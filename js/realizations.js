/* ============================================================
   Amena'gym — diaporama Réalisations
   Défilement flèches / points, clavier (si le carousel a le
   focus), swipe tactile, défilement auto avec pause au survol.
   Chargement différé : seule la 1re image est eager, les autres
   arrivent via data-src au moment où leur diapo devient active.
   ============================================================ */
(function () {
  const root = document.getElementById('rz-carousel');
  if (!root) return;

  const track = root.querySelector('.rz-track');
  const slides = Array.from(track.querySelectorAll('.rz-slide'));
  const dotsWrap = root.querySelector('.rz-dots');
  const total = slides.length;
  if (total === 0) return;

  let index = 0;
  let timer = null;

  // Points de navigation
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'rz-dot';
    b.type = 'button';
    b.setAttribute('aria-label', 'Réalisation ' + (i + 1) + ' sur ' + total);
    b.addEventListener('click', () => goTo(i, true));
    dotsWrap.appendChild(b);
  });
  const dots = Array.from(dotsWrap.children);

  function loadImg(i) {
    const img = slides[i] && slides[i].querySelector('img');
    if (img && img.dataset.src && !img.src) {
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
  }

  function goTo(i, stopAuto) {
    index = (i + total) % total;
    track.style.transform = 'translateX(' + (-index * 100) + '%)';
    dots.forEach((d, k) => d.setAttribute('aria-current', k === index ? 'true' : 'false'));
    loadImg(index);
    loadImg((index + 1) % total); // précharge la suivante
    if (stopAuto) restart();
  }
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  root.querySelector('.rz-next').addEventListener('click', next);
  root.querySelector('.rz-prev').addEventListener('click', prev);

  // Défilement auto (5s), pause au survol / focus
  const start = () => { timer = setInterval(next, 5000); };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const restart = () => { stop(); start(); };
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  start();

  // Clavier : uniquement quand le focus est dans le carousel
  document.addEventListener('keydown', (e) => {
    if (!root.contains(document.activeElement)) return;
    if (e.key === 'ArrowRight') { next(); }
    if (e.key === 'ArrowLeft') { prev(); }
  });

  // Swipe tactile
  let sx = 0;
  root.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); }
  }, { passive: true });

  goTo(0);
})();
