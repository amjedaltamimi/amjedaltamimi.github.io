import { text } from '../utils/html.js';
import { icon } from '../utils/icons.js';

// Navigation and preference controls are rendered from the shared UI dictionary.
export function header(profile, lang, theme, page = 'home') {
  const t = value => text(value, lang);
  const home = page === 'projects' ? './index.html' : '';
  const links = ['about', 'experience', 'projects', 'skills', 'training', 'contact'];
  return `<header class="site-header"><div class="container header-inner flex items-center justify-between">
    <a class="brand" data-reveal href="${home}#top" aria-label="${t(profile.name)}" dir="ltr" lang="en"><span aria-hidden="true" dir="ltr">&lt;/</span> ${t(profile.name)} <span aria-hidden="true" dir="ltr">&gt;</span></a>
    <nav id="main-navigation" class="navigation" aria-label="${t(profile.ui.navigation)}"><ul class="flex">${links.map(id => `<li><a href="${home}#${id}">${t(profile.ui[id])}</a></li>`).join('')}</ul></nav>
    <div class="header-actions flex items-center" data-reveal><button id="language-toggle" type="button" class="language-button" aria-label="${t(profile.ui.languageLabel)}">${t(profile.ui.language)}</button><button id="theme-toggle" type="button" class="icon-button" aria-label="${t(profile.ui[theme === 'dark' ? 'light' : 'dark'])}">${icon(theme === 'dark' ? 'sun' : 'moon')}</button><button id="menu-toggle" type="button" class="icon-button menu-button" aria-label="${t(profile.ui.menu)}" aria-expanded="false" aria-controls="main-navigation">${icon('menu')}</button></div>
  </div></header>`;
}
