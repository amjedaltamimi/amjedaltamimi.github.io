import { profile } from './data/profile.js';
import { renderPage } from './render.js';
import { icon } from './utils/icons.js';
import { readPreference, savePreference } from './utils/storage.js';
import { initializeNavigation } from './navigation.js';
import { initializeAnimations } from './animations.js';
import { initializeScrollMotion } from './scroll-motion.js';

// Application entry point: manage preferences and refresh the UI on language changes.
const root = document.documentElement;
const page = document.body.dataset.page === 'projects' ? 'projects' : 'home';
let language = readPreference('language', profile.settings.defaultLanguage);
let theme = readPreference('theme', profile.settings.defaultTheme);
if (!['en', 'ar'].includes(language)) language = 'en';
if (!['light', 'dark'].includes(theme)) theme = 'dark';

function applyTheme() {
  root.dataset.theme = theme;
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const next = theme === 'dark' ? 'light' : 'dark';
  button.innerHTML = icon(next === 'light' ? 'sun' : 'moon');
  button.setAttribute('aria-label', profile.ui[next][language]);
  button.title = profile.ui[next][language];
}

function render(resetAnimation = false) {
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = `${profile.name} | ${page === 'projects' ? profile.ui.allProjects[language] : profile.title[language]}`;
  document.querySelector('meta[name="description"]').content = profile.introduction[language];
  document.getElementById('app').innerHTML = renderPage(language, theme, page);
  applyTheme();
  root.classList.add('js-enabled');
  initializeNavigation();
  initializeAnimations({ reset: resetAnimation });
  initializeScrollMotion();
  document.getElementById('theme-toggle').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    savePreference('theme', theme);
    applyTheme();
  });
  document.getElementById('language-toggle').addEventListener('click', () => {
    language = language === 'en' ? 'ar' : 'en';
    savePreference('language', language);
    // A language switch rebuilds the page from the top, like a first visit.
    window.scrollTo({ top: 0, behavior: 'instant' });
    render(true);
    document.getElementById('language-toggle').focus({ preventScroll: true });
  });
}
render();
