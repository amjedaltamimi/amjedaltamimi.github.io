import { readFile, writeFile } from 'node:fs/promises';
import { profile } from '../js/data/profile.js';
import { renderPage } from '../js/render.js';
import { escapeHTML } from '../js/utils/html.js';

// Build both static pages from one data source and one shared document template.
const lang = profile.settings.defaultLanguage;
const theme = profile.settings.defaultTheme;
const template = await readFile(new URL('../templates/index.html', import.meta.url), 'utf8');
for (const [page, filename] of [['home', 'index.html'], ['projects', 'projects.html']]) {
  const values = {
    PAGE: page, LANG: lang, DIR: lang === 'ar' ? 'rtl' : 'ltr', THEME: theme,
    TITLE: escapeHTML(`${profile.name} | ${page === 'home' ? profile.title[lang] : profile.ui.allProjects[lang]}`),
    DESCRIPTION: escapeHTML(profile.introduction[lang]), APP: renderPage(lang, theme, page),
    NAME: escapeHTML(profile.name),
    URL: escapeHTML(new URL(page === 'home' ? '' : filename, profile.site.url).href),
    IMAGE: escapeHTML(new URL(profile.site.shareImage, profile.site.url).href),
    // Cookie-free visit counter, only when a GoatCounter code is configured.
    ANALYTICS: /^[a-z0-9-]+$/.test(profile.site.goatcounter || '') ? `  <script data-goatcounter="https://${profile.site.goatcounter}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n` : ''
  };
  const html = template.replace(/\{\{([A-Z]+)\}\}/g, (_, key) => values[key]);
  await writeFile(new URL(`../${filename}`, import.meta.url), html);
}
console.log('Home and projects archive generated.');
