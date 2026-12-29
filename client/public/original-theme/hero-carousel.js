(() => {
  const dots = [...document.querySelectorAll('#heroCarousel .hero-carousel__dot')];
  const slides = [...document.querySelectorAll('.hero-media .hero-carousel__slide')];
  if (!dots.length || slides.length < 2) return;

  const INTERVAL = 2500;
  let index = slides.findIndex(s => s.classList.contains('is-active'));
  if (index < 0) index = 0;
  let timer = null;

  function goTo(next) {
    if (next === index) return;
    slides[index].classList.remove('is-active');
    slides[index].setAttribute('aria-hidden', 'true');
    dots[index]?.classList.remove('is-active');
    dots[index]?.setAttribute('aria-selected', 'false');

    index = (next + slides.length) % slides.length;

    slides[index].classList.add('is-active');
    slides[index].removeAttribute('aria-hidden');
    dots[index]?.classList.add('is-active');
    dots[index]?.setAttribute('aria-selected', 'true');
  }

  function start() {
    stop();
    timer = setInterval(() => goTo(index + 1), INTERVAL);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      start();
    });
  });

  const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    start();
  }
})();
