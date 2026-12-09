import { text, section, safeURL, external } from '../utils/html.js';
import { icon } from '../utils/icons.js';
import { imageIcon } from '../utils/image-icon.js';

// Render only configured contact platforms. Accessible names remain available to screen readers.
export function contact(profile, lang) {
  const t = value => text(value, lang);
  const links = profile.socialLinks.filter(item => safeURL(item.url)).map(item => `
    <li data-reveal><a class="social-link" href="${safeURL(item.url)}" ${/^https?:/i.test(item.url) ? external : ''} aria-label="${t(item.label)}" title="${t(item.label)}">${imageIcon(item.iconPath)}</a></li>`).join('');
  return section('contact', t(profile.ui.contact), `<ul class="social-links">${links}</ul>`);
}
export function footer(profile, lang) {
  const t = value => text(value, lang);
  return `<footer class="site-footer"><div class="container footer-inner flex flex-wrap justify-between items-center"><p data-reveal>© ${new Date().getFullYear()} <bdi dir="ltr" lang="en">${t(profile.name)}</bdi> <span>· ${t(profile.ui.footer)}</span></p><a class="text-link" href="#top">${t(profile.ui.top)}${icon('up')}</a></div></footer>`;
}
