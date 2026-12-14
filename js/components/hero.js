import { text, safeURL, escapeHTML } from '../utils/html.js';
import { icon } from '../utils/icons.js';

export function stats(profile, lang) {
  const items = (profile.highlights ?? []).map(item => `<li><strong>${item.value === 'projects' ? profile.projects.length : escapeHTML(item.value)}</strong><span>${text(item.label, lang)}</span></li>`).join('');
  return items ? `<ul class="stats-strip" role="list" data-reveal>${items}</ul>` : '';
}

export function hero(profile, lang) {
  const t = value => text(value, lang);
  return `<section class="hero" aria-labelledby="hero-title">
    ${safeURL(profile.photo?.path) ? `<div class="hero-portrait" data-reveal><img src="${safeURL(profile.photo.path)}" alt="${t(profile.photo.alt)}" width="240" height="240" style="object-position:${['center','top','bottom'].includes(profile.photo.position) ? profile.photo.position : 'center'}" decoding="async"></div>` : ''}
    <div class="hero-content">
    <div class="hero-meta flex flex-wrap items-center" data-reveal><span>${t(profile.title)}</span><span class="location">${icon('location')}${t(profile.location)}</span></div>
    <h1 id="hero-title" data-reveal><bdi dir="ltr" lang="en">${t(profile.name)}<span class="hero-dot" aria-hidden="true">.</span></bdi></h1>
    <div class="hero-actions flex flex-wrap" data-reveal><a class="button primary" href="${safeURL(profile.cv.path)}" download="${escapeHTML(profile.cv.filename)}">${icon('download')}${t(profile.ui.download)}</a><a class="button secondary" href="#contact">${t(profile.ui.connect)}${icon('arrow')}</a></div>
    <p class="availability" data-reveal><span aria-hidden="true"></span>${t(profile.availability)}</p>
    </div>
  </section>`;
}
