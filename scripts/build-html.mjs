import { readFile, writeFile } from 'node:fs/promises';
import { profile } from '../js/data/profile.js';
import { renderPage } from '../js/render.js';
import { escapeHTML } from '../js/utils/html.js';

// Styles in cascade order: the utilities, then every file imported by css/site.css.
const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const sheets = ['css/output.css', ...[...(await read('css/site.css')).matchAll(/@import url\('\.\/([\w-]+\.css)'\)/g)].map(match => `css/${match[1]}`)];
const styles = (await Promise.all(sheets.map(read))).join('\n').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').trim();
if (/url\((?!['"]?(?:data:|https?:))/.test(styles) || styles.includes('</')) throw new Error('Inlined CSS needs absolute or data URLs and no closing tags.');
// Every module main.js needs at start, so the browser fetches them together instead of one level at a time.
const modules = new Set();
async function follow(path) {
  if (modules.has(path)) return;
  modules.add(path);
  for (const [, target] of (await read(path)).matchAll(/^(?:import|export)[^;]*?from '(\.[^']+)'/gm)) await follow(new URL(target, `file:///${path}`).pathname.slice(1));
}
await follow('js/main.js');
modules.delete('js/main.js');
const preloads = [...modules].map(path => `  <link rel="modulepreload" href="./${path}">\n`).join('');

// Build both static pages from one data source and one shared document template.
const lang = profile.settings.defaultLanguage;
const theme = profile.settings.defaultTheme;
const template = await readFile(new URL('../templates/index.html', import.meta.url), 'utf8');
for (const [page, filename] of [['home', 'index.html'], ['projects', 'projects.html']]) {
  const values = {
    PAGE: page, LANG: lang, DIR: lang === 'ar' ? 'rtl' : 'ltr', THEME: theme,
    TITLE: escapeHTML(`${profile.name} | ${page === 'home' ? profile.title[lang] : profile.ui.allProjects[lang]}`),
    DESCRIPTION: escapeHTML(profile.introduction[lang]), APP: renderPage(lang, theme, page),
    NAME: escapeHTML(profile.name), STYLES: styles, PRELOADS: preloads,
    URL: escapeHTML(new URL(page === 'home' ? '' : filename, profile.site.url).href),
    IMAGE: escapeHTML(new URL(profile.site.shareImage, profile.site.url).href),
    // Cookie-free visit counter, only when a GoatCounter code is configured.
    ANALYTICS: /^[a-z0-9-]+$/.test(profile.site.goatcounter || '') ? `  <script data-goatcounter="https://${profile.site.goatcounter}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n` : ''
  };
  const html = template.replace(/\{\{([A-Z]+)\}\}/g, (_, key) => values[key]);
  await writeFile(new URL(`../${filename}`, import.meta.url), html);
}
console.log('Home and projects archive generated.');
