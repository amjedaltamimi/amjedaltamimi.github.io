// Scroll motion, independent of the build cursors: a reading-progress bar, and blocks
// that rise into place as they enter the screen. It only starts once the build is over.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let observer = null;
let waitTimer = 0;
let bar = null;

function progress() {
  if (!bar) return;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
}

function arm() {
  const items = [...document.querySelectorAll('main section:not(.hero) h2, main [data-reveal]:not([data-build-detail])')];
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('sr-in');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  const groups = new Map();
  for (const el of items) {
    // Only blocks still below the fold animate; whatever is already on screen stays put.
    if (el.getBoundingClientRect().top < innerHeight * 0.92) continue;
    const parent = el.parentElement;
    const index = groups.get(parent) ?? 0;
    groups.set(parent, index + 1);
    el.style.setProperty('--sr-delay', `${Math.min(index, 4) * 80}ms`);
    el.classList.add('sr');
    observer.observe(el);
  }
}

export function initializeScrollMotion() {
  observer?.disconnect(); observer = null; clearInterval(waitTimer);
  document.querySelectorAll('.sr').forEach(el => el.classList.remove('sr', 'sr-in'));
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true');
    document.body.append(bar);
    addEventListener('scroll', progress, { passive: true });
    addEventListener('resize', progress);
  }
  progress();
  if (reduced.matches || !('IntersectionObserver' in window)) return;
  const building = () => document.documentElement.classList.contains('is-building') || document.querySelector('.build-pending, .build-draft, .build-paint, .build-stage');
  // The build sets itself up a moment after render, so check twice in a row before arming.
  let calm = 0;
  waitTimer = setInterval(() => {
    calm = building() ? 0 : calm + 1;
    if (calm >= 2) { clearInterval(waitTimer); arm(); }
  }, 200);
}
