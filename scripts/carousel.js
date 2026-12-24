// Image carousels: arrow buttons move one picture at a time and loop around at the ends.
// Swiping and sideways scrolling work without this script.
const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');

for (const carousel of document.querySelectorAll('.carousel')) {
  const track = carousel.querySelector('.carousel__track');
  const slides = [...track.children];
  let target = null; // picture a button press is moving to, so quick presses add up
  let settle;

  const current = () => Math.round(track.scrollLeft / track.clientWidth);

  // Forget the target once the movement has stopped
  const release = () => {
    clearTimeout(settle);
    settle = setTimeout(() => { target = null; }, 150);
  };

  const go = (step) => {
    target = ((target ?? current()) + step + slides.length) % slides.length;
    track.scrollTo({
      left: target * track.clientWidth,
      behavior: lessMotion.matches ? 'auto' : 'smooth',
    });
    release();
  };

  track.addEventListener('scroll', release, { passive: true });

  for (const button of carousel.querySelectorAll('.carousel__button')) {
    button.addEventListener('click', () => go(button.classList.contains('carousel__button--next') ? 1 : -1));
    button.hidden = slides.length < 2; // nothing to move to with a single picture
  }

  // Load every picture as the carousel gets close, so none appear late
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    for (const image of track.querySelectorAll('img')) image.loading = 'eager';
    observer.disconnect();
  }, { rootMargin: '100% 0px' }).observe(carousel);
}
