// Up and down buttons: move one section at a time.
const panels = [...document.querySelectorAll('.panel')];
const pager = document.querySelector('.pager');
const up = pager.querySelector('.pager__button--up');
const down = pager.querySelector('.pager__button--down');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let target = null; // section a button press is scrolling to, so quick presses add up
let settle;

// The section covering the middle of the screen
function current() {
  const middle = innerHeight / 2;
  const index = panels.findIndex((panel) => panel.getBoundingClientRect().bottom > middle);
  return index === -1 ? panels.length - 1 : index;
}

function update() {
  const index = target ?? current();
  const focused = document.activeElement;
  up.hidden = index === 0;
  down.hidden = index === panels.length - 1;
  // Keep keyboard focus when the button in use disappears
  if (focused === up && up.hidden) down.focus({ preventScroll: true });
  if (focused === down && down.hidden) up.focus({ preventScroll: true });
}

function go(step) {
  const next = (target ?? current()) + step;
  target = Math.max(0, Math.min(panels.length - 1, next));
  panels[target].scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  release();
  update();
}

// Forget the target once scrolling has stopped
function release() {
  clearTimeout(settle);
  settle = setTimeout(() => {
    target = null;
    update();
  }, 150);
}

up.addEventListener('click', () => go(-1));
down.addEventListener('click', () => go(1));
addEventListener('scroll', () => {
  if (target !== null) release();
  update();
}, { passive: true });
addEventListener('resize', update);

pager.hidden = false;
update();
