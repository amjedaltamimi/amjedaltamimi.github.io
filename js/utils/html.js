import { iconPaths, tagIcons } from '../data/tech-icons.js';
// Escape editable text before it enters an HTML template.
export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
export const text = (value, lang) => escapeHTML(typeof value === 'object' && value !== null ? value[lang] ?? value.en : value);

// Accept only safe contact URLs and relative paths; ignore empty links.
export function safeURL(value) {
  const url = String(value ?? '').trim();
  if (/^https?:\/\//i.test(url) || /^mailto:[^\s]+$/i.test(url) || /^tel:\+?[\d-]+$/i.test(url) || /^\.\/[\w./-]+$/i.test(url)) return escapeHTML(url);
  return '';
}
export const external = 'target="_blank" rel="noopener noreferrer"';
// A tag shows the tool's brand icon when Simple Icons has one; the icon is decorative.
const tagIcon = item => {
  const slugs = tagIcons[typeof item === 'string' ? item : item?.en] ?? [];
  return slugs.map(slug => `<svg class="tag-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${iconPaths[slug]}"/></svg>`).join('');
};
export const tags = (items, lang, label = '') => `<ul class="tags flex flex-wrap"${label ? ` aria-label="${label}"` : ''}>${items.map(item => `<li>${tagIcon(item)}${text(item, lang)}</li>`).join('')}</ul>`;
export const section = (id, title, body) => `<section class="section" id="${id}" aria-labelledby="${id}-title"><h2 class="section-heading" id="${id}-title" data-reveal>${title}</h2>${body}</section>`;

// Native disclosure: only the inner panel is built when it is opened.
export function disclosure(label, body) {
  if (!body.trim()) return '';
  return `<details class="card-disclosure"><summary>${label}</summary><div class="disclosure-content" data-reveal data-build-detail>${body}</div></details>`;
}
