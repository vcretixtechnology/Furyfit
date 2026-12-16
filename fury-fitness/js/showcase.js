(() => {
  const slides = document.querySelectorAll('.showcase .member-slide');
  let current = 0;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  setInterval(() => {
    if (document.hidden || reduceMotion.matches) return;
    const next = (current + 1) % slides.length;
    if (!slides[next].querySelector('img').naturalWidth) return;
    slides[current].classList.remove('active');
    slides[next].classList.add('active');
    current = next;
  }, 4500);
})();
