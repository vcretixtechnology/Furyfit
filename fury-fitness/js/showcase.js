(() => {
  const slides = document.querySelectorAll('.showcase img');
  let current = 0;
  setInterval(() => {
    if (document.hidden) return;
    const next = (current + 1) % slides.length;
    if (!slides[next].naturalWidth) return;
    slides[current].classList.remove('active');
    slides[next].classList.add('active');
    current = next;
  }, 4500);
})();
