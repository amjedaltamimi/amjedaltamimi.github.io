import { text, tags, section, disclosure } from '../utils/html.js';

export function experience(profile, lang) {
  const t = value => text(value, lang);
  // A timeline, newest first: each entry has a dot on the line, its dates, then the role card.
  const items = profile.experience.map(item => `<li class="timeline-item"><p class="timeline-date">${t(item.period)}</p><article class="card experience-card" data-reveal><p class="eyebrow">${t(item.type)}</p><h3>${t(item.role)}</h3><p class="company">${t(item.company)}</p>${tags(item.stack, lang)}${disclosure(t(profile.ui.details), item.points?.length ? `<ul class="bullet-list">${item.points.map(point => `<li>${t(point)}</li>`).join('')}</ul>` : '')}</article></li>`).join('');
  return section('experience', t(profile.ui.experience), `<ol class="timeline" role="list">${items}</ol>`);
}
