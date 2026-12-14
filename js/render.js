import { profile } from './data/profile.js';
import { text, section } from './utils/html.js';
import { header } from './components/header.js';
import { hero, stats } from './components/hero.js';
import { experience } from './components/experience.js';
import { projects, allProjects } from './components/projects.js';
import { skills, training } from './components/qualifications.js';
import { contact, footer } from './components/contact.js';

// Shared layout for the home and projects archive; both support language and theme.
export function renderPage(lang, theme, page = 'home') {
  const t = value => text(value, lang);
  const content = page === 'projects' ? allProjects(profile, lang) : `${hero(profile, lang)}${stats(profile, lang)}${section('about', t(profile.ui.about), `<p class="about-copy" data-reveal>${t(profile.about)}</p>`)}${experience(profile, lang)}${projects(profile, lang)}${skills(profile, lang)}${training(profile, lang)}${contact(profile, lang)}`;
  return `<a class="skip-link" href="#main-content">${t(profile.ui.skip)}</a>${header(profile, lang, theme, page)}<main class="container" id="main-content" tabindex="-1">${content}</main>${footer(profile, lang)}`;
}
