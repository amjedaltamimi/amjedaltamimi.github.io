import { text, tags, section, disclosure } from '../utils/html.js';

export function skills(profile, lang) {
  const t = value => text(value, lang);
  // A list of skill groups: each item is a titled group holding its own list of skills.
  const groups = profile.skills.map(item => `<li class="skill-card" data-reveal><h3>${t(item.name)}</h3>${tags(item.items, lang, t(item.name))}</li>`).join('');
  return section('skills', t(profile.ui.skills), `<ul class="skills-grid cards-grid grid grid-cols-1 gap-4 md:grid-cols-2" role="list">${groups}</ul>`);
}
export function training(profile, lang) {
  const t = value => text(value, lang);
  const cards = profile.training.map(item => `<article class="training-card" data-reveal><h3>${t(item.title)}</h3><p class="company">${t(item.provider)}</p>${disclosure(t(profile.ui.details), item.description ? `<p>${t(item.description)}</p>` : '')}</article>`).join('');
  return section('training', t(profile.ui.training), `<div class="training-list cards-grid grid grid-cols-1 gap-4 md:grid-cols-2">${cards}</div>`);
}
