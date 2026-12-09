import { icon } from './utils/icons.js';

// Keep the mobile menu keyboard accessible and close it after navigation.
export function initializeNavigation() {
  const button = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-navigation');
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.innerHTML = icon(open ? 'close' : 'menu');
    nav.classList.toggle('is-open', open);
  }
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  document.querySelector('.site-header').addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { setOpen(false); button.focus(); }
  });
}
