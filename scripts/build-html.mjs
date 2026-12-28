import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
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
// Security policy: only this site's own files, the inline scripts below (allowed by their hash) and the
// visit counter may run. Injected scripts, event attributes, frames, plugins and forms are blocked.
const counter = /^[a-z0-9-]+$/.test(profile.site.goatcounter || '') ? `https://${profile.site.goatcounter}.goatcounter.com` : '';
// A fixed counter version whose content is checked by the browser: a changed file does not run.
const COUNTER_SCRIPT = 'https://gc.zgo.at/count.v5.js';
const COUNTER_HASH = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
const inlineHashes = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => `'sha256-${createHash('sha256').update(code.replace(/\r\n/g, '\n')).digest('base64')}'`);
const policy = [
  "default-src 'none'",
  `script-src 'self' ${inlineHashes.join(' ')}${counter && ` ${COUNTER_SCRIPT}`}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  'font-src https://fonts.gstatic.com',
  `img-src 'self' data:${counter && ` ${counter}`}`,
  `connect-src 'self'${counter && ` ${counter}`}`,
  "base-uri 'none'", "form-action 'none'"
].join('; ');
for (const [page, filename] of [['home', 'index.html'], ['projects', 'projects.html']]) {
  const values = {
    PAGE: page, LANG: lang, DIR: lang === 'ar' ? 'rtl' : 'ltr', THEME: theme,
    TITLE: escapeHTML(`${profile.name} | ${page === 'home' ? profile.title[lang] : profile.ui.allProjects[lang]}`),
    DESCRIPTION: escapeHTML(profile.introduction[lang]), APP: renderPage(lang, theme, page),
    NAME: escapeHTML(profile.name), STYLES: styles, PRELOADS: preloads,
    URL: escapeHTML(new URL(page === 'home' ? '' : filename, profile.site.url).href),
    IMAGE: escapeHTML(new URL(profile.site.shareImage, profile.site.url).href),
    // Cookie-free visit counter, only when a GoatCounter code is configured.
    POLICY: policy,
    ANALYTICS: counter ? `  <script data-goatcounter="${counter}/count" async src="${COUNTER_SCRIPT}" integrity="${COUNTER_HASH}" crossorigin="anonymous"></script>\n` : ''
  };
  const html = template.replace(/\{\{([A-Z]+)\}\}/g, (_, key) => values[key]);
  await writeFile(new URL(`../${filename}`, import.meta.url), html);
}
console.log('Home and projects archive generated.');
