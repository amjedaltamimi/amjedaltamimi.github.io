import { profile } from './data/profile.js';
import { icon } from './utils/icons.js';
import { readPreference, savePreference } from './utils/storage.js';
import { initializeNavigation } from './navigation.js';
import { initializeAnimations } from './animations.js';
import { initializeScrollMotion } from './scroll-motion.js';
import { initializeNewYear } from './new-year.js';

// Application entry point: manage preferences and refresh the UI on language changes.
const root = document.documentElement;
const page = document.body.dataset.page === 'projects' ? 'projects' : 'home';
let language = readPreference('language', profile.settings.defaultLanguage);
// The device's light/dark setting decides, until the visitor picks a theme with the button.
const systemLight = window.matchMedia('(prefers-color-scheme: light)');
const savedTheme = () => { const saved = readPreference('theme', ''); return ['light', 'dark'].includes(saved) ? saved : ''; };
let theme = savedTheme() || (systemLight.matches ? 'light' : 'dark');
if (!['en', 'ar'].includes(language)) language = 'en';
systemLight.addEventListener?.('change', () => {
  if (savedTheme()) return;
  theme = systemLight.matches ? 'light' : 'dark';
  applyTheme();
});

function applyTheme() {
  root.dataset.theme = theme;
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const next = theme === 'dark' ? 'light' : 'dark';
  button.innerHTML = icon(next === 'light' ? 'sun' : 'moon');
  button.setAttribute('aria-label', profile.ui[next][language]);
  button.title = profile.ui[next][language];
}

// The generated HTML already holds the default language, so the page renderer and its logo data
// are only needed for the other language. They load quietly once the page is up.
const loadRenderer = () => import('./render.js');
// English pages use system fonts; the Arabic web font loads only when it will be used.
function loadArabicFont() {
  if (document.getElementById('font-ar')) return;
  const link = Object.assign(document.createElement('link'), { id: 'font-ar', rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap' });
  document.head.append(link);
}

async function render(resetAnimation = false) {
  if (language === 'ar') loadArabicFont();
  if (resetAnimation || root.lang !== language) {
    const { renderPage } = await loadRenderer();
    document.getElementById('app').innerHTML = renderPage(language, theme, page);
  }
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = `${profile.name} | ${page === 'projects' ? profile.ui.allProjects[language] : profile.title[language]}`;
  document.querySelector('meta[name="description"]').content = profile.introduction[language];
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
  document.getElementById('language-toggle').addEventListener('click', async () => {
    // Fetch the renderer first: if the connection drops, the page stays as it is.
    try { await loadRenderer(); } catch { return; }
    language = language === 'en' ? 'ar' : 'en';
    savePreference('language', language);
    // A language switch rebuilds the page from the top, like a first visit.
    window.scrollTo({ top: 0, behavior: 'instant' });
    await render(true);
    document.getElementById('language-toggle').focus({ preventScroll: true });
  });
}
await render();
initializeNewYear(() => render(true));
// Prepare the language switch in the background so it stays instant.
const warmUp = () => (window.requestIdleCallback ?? (run => setTimeout(run, 1500)))(() => { loadRenderer().catch(() => {}); });
if (document.readyState === 'complete') warmUp(); else addEventListener('load', warmUp, { once: true });
