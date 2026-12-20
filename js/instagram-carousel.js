// Carousel Instagram (défilement horizontal + flèches)
(function () {
  const wrap = document.querySelector('.ig-wrap');
  if (!wrap) return;
  const track = wrap.querySelector('.ig-carousel');
  const prev = wrap.querySelector('.ig-prev');
  const next = wrap.querySelector('.ig-next');
  if (!track) return;

  const step = () => track.querySelector('.ig-slide')?.offsetWidth || 320;

  if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  // Grise les flèches quand on atteint un bord
  const update = () => {
    const tol = 4;
    if (prev) prev.disabled = track.scrollLeft <= tol;
    if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - tol;
  };
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
