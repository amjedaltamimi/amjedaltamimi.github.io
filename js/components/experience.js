import { text, tags, section, disclosure } from '../utils/html.js';

export function experience(profile, lang) {
  const t = value => text(value, lang);
  const cards = profile.experience.map(item => `<article class="card experience-card" data-reveal><p class="eyebrow">${t(item.type)}</p><h3>${t(item.role)}</h3><p class="company">${t(item.company)}</p><p class="muted period">${t(item.period)}</p>${tags(item.stack, lang)}${disclosure(t(profile.ui.details), item.points?.length ? `<ul class="bullet-list">${item.points.map(point => `<li>${t(point)}</li>`).join('')}</ul>` : '')}</article>`).join('');
  return section('experience', t(profile.ui.experience), `<div class="cards-grid grid grid-cols-1 gap-4 md:grid-cols-2">${cards}</div>`);
}
