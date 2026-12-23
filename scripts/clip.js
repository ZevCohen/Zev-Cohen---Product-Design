// Looping clips: play while on screen, with a button to pause.
// Visitors who ask their device for less motion start with the clip paused.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

for (const clip of document.querySelectorAll('.clip')) {
  const video = clip.querySelector('video');
  const button = clip.querySelector('.clip__button');
  let wanted = !reducedMotion;

  const play = () => video.play().catch(() => {});
  const label = () => { button.textContent = video.paused ? 'Play' : 'Pause'; };

  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  button.addEventListener('click', () => {
    wanted = video.paused;
    if (wanted) play();
    else video.pause();
  });

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && wanted) play();
    else video.pause();
  }, { threshold: 0.25 }).observe(video);

  label();
  button.hidden = false;
}
