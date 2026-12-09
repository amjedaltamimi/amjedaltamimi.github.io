import { text, tags, section, safeURL, external, disclosure } from '../utils/html.js';
import { icon } from '../utils/icons.js';
import { imageIcon } from '../utils/image-icon.js';

// Render links independently so private projects do not create empty anchors.
function projectCard(item, profile, lang) {
  const t = value => text(value, lang);
  const repo = safeURL(item.repositoryUrl);
  const demo = safeURL(item.url);
  const links = [
    repo ? `<a class="repository-link" href="${repo}" ${external} aria-label="${t(profile.ui.repository)} — ${t(item.name)}" title="${t(profile.ui.repository)}">${imageIcon(item.repositoryIconPath ?? profile.projectIcons?.repository)}<span>${t(profile.ui.repository)}</span>${icon('arrow')}</a>` : '',
    demo ? `<a class="project-demo-link" href="${demo}" ${external}>${t(profile.ui.projectLink)}${icon('arrow')}</a>` : ''
  ].filter(Boolean).join('');
  return `<article class="card project-card" data-reveal><p class="eyebrow">${t(item.context)}</p><h3>${t(item.name)}</h3>${tags(item.stack ?? [], lang)}${disclosure(t(profile.ui.details), [item.description ?? item.problem, item.description ? null : item.solution].filter(Boolean).map(value => `<p>${t(value)}</p>`).join(''))}${links ? `<div class="project-links">${links}</div>` : ''}</article>`;
}

function projectGrid(items, profile, lang) {
  return items.length ? `<div class="cards-grid grid grid-cols-1 gap-4 md:grid-cols-2">${items.map(item => projectCard(item, profile, lang)).join('')}</div>` : `<p class="muted">${text(profile.ui.noProjects, lang)}</p>`;
}

// The home page shows at most six projects. The archive always shows all projects.
export function projects(profile, lang) {
  const limit = profile.settings.homeProjectLimit;
  const more = profile.projects.length > limit ? `<div class="projects-more" data-reveal><a class="button secondary" href="./projects.html">${text(profile.ui.viewAllProjects, lang)}${icon('arrow')}</a></div>` : '';
  return section('projects', text(profile.ui.projects, lang), projectGrid(profile.projects.slice(0, limit), profile, lang) + more);
}

export function allProjects(profile, lang) {
  const t = value => text(value, lang);
  return `<section class="project-archive" aria-labelledby="archive-title"><a class="text-link archive-back" href="./index.html#projects">${t(profile.ui.backHome)}</a><h1 id="archive-title" data-reveal>${t(profile.ui.allProjects)}</h1>${projectGrid(profile.projects, profile, lang)}</section>`;
}
