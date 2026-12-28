import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { profile } from '../js/data/profile.js';
import { renderPage } from '../js/render.js';
import { projects, allProjects } from '../js/components/projects.js';
import { partyDelay } from '../js/new-year.js';
import { safeURL, escapeHTML } from '../js/utils/html.js';

// Icon paths contain arbitrary numbers, so text checks ignore inline SVG.
const visible = html => html.replace(/<svg[\s\S]*?<\/svg>/g, '');
const countCards = html => (html.match(/class="card project-card"/g) || []).length;
const example = profile.projects[0];
for (const language of ['en', 'ar']) {
  const page = renderPage(language, 'dark');
  const archive = renderPage(language, 'light', 'projects');
  assert.ok(page.includes(profile.name));
  assert.ok(!page.includes('id="education"'));
  assert.ok(!visible(page).includes('3.44'));
  assert.ok(!page.includes('أمجد التميمي'));
  assert.ok(page.includes('dir="ltr" lang="en"'));
  assert.ok(archive.includes(profile.name));
  assert.equal((page.match(/<h1\b/g) || []).length, 1);
  assert.equal((archive.match(/<h1\b/g) || []).length, 1);
  for (const id of ['about', 'experience', 'projects', 'skills', 'training', 'contact']) assert.ok(page.includes(`id="${id}"`));
  const contact = page.slice(page.indexOf('id="contact"'));
  for (const link of profile.socialLinks.filter(item => item.url)) assert.ok(contact.includes(safeURL(link.url)));
  assert.ok(!contact.includes('github.com'));
  assert.ok(!contact.includes('social-text'));
  assert.ok(!page.includes('section-number'));
  assert.ok(!page.includes('project-index'));
  assert.ok(page.includes('hero-portrait'));
  assert.ok(page.includes('grid-cols-1 gap-4 md:grid-cols-2'));
  assert.ok(archive.includes('./index.html#projects'));
  for (const html of [page, archive]) {
    assert.ok(html.includes('data-reveal'));
    assert.ok(!html.includes('href=""'));
    assert.ok(!html.includes('undefined'));
  }
  // Cover zero, below limit, at limit and overflow cases, without adding fictional portfolio entries.
  for (const n of [0, 1, 5, 6, 7, 12]) {
    const fixture = { ...profile, projects: Array.from({length:n}, () => ({...example, repositoryUrl:'', url:''})) };
    const home = projects(fixture, language);
    const all = allProjects(fixture, language);
    assert.equal(countCards(home), Math.min(n, 6));
    assert.equal(countCards(all), n);
    assert.equal(home.includes('href="./projects.html"'), n > 6);
    assert.ok(!home.includes('repository-link'));
    assert.ok(!home.includes('href=""'));
  }
  for (const [repo, demo, repoExpected, demoExpected] of [
    ['', '', false, false], [undefined, undefined, false, false],
    ['https://github.com/example/project', '', true, false],
    ['', 'https://example.com', false, true],
    ['https://github.com/example/project', 'https://example.com', true, true],
    ['javascript:alert(1)', '', false, false]
  ]) {
    const fixture = { ...profile, projects:[{...example, repositoryUrl:repo, url:demo}] };
    const html = projects(fixture, language);
    assert.equal(html.includes('class="repository-link"'), repoExpected);
    if (repoExpected) {
      assert.ok(html.includes(profile.ui.repository[language]));
      assert.ok(html.includes('target="_blank" rel="noopener noreferrer"'));
    }
    assert.equal(html.includes('href="https://example.com"'), demoExpected);
    assert.ok(!html.includes('href=""'));
  }
}
assert.equal(safeURL('javascript:alert(1)'), '');
assert.equal(safeURL(''), '');
// The New Year party runs in the first minute of 1 January only, once per year, every year.
assert.equal(partyDelay(new Date(2026, 11, 31, 23, 59, 59)), 1000);
for (const year of [2027, 2028, 2035]) {
  assert.equal(partyDelay(new Date(year, 0, 1), year - 1), 0);
  assert.equal(partyDelay(new Date(year, 0, 1, 0, 0, 59), year - 1), 0);
  assert.ok(partyDelay(new Date(year, 0, 1, 0, 0, 20), year) > 300 * 86_400_000);
  assert.ok(partyDelay(new Date(year, 0, 1, 0, 1), year - 1) > 300 * 86_400_000);
  assert.ok(partyDelay(new Date(year, 5, 15), year - 1) > 0);
}
assert.equal(escapeHTML('<script>'), '&lt;script&gt;');
for (const path of [profile.cv.path, profile.photo.path, profile.projectIcons.repository, ...profile.socialLinks.map(item=>item.iconPath)]) await access(new URL('../' + path, import.meta.url));
// Text from profile.js can never become markup, and links accept only safe protocols.
const hostile = '"><img src=x onerror=alert(1)><script>alert(1)</script>';
const attacked = projects({ ...profile, projects: [{ ...example, name: hostile, context: hostile, description: hostile, stack: [hostile], repositoryUrl: 'https://example.com/' + hostile, url: 'data:text/html,x' }] }, 'en');
assert.ok(!/<script|<img src=x|href="data:/.test(attacked));
for (const url of ['data:text/html,x', 'vbscript:x', ' java\nscript:alert(1)', '//evil.example', './../x"onclick="y']) assert.equal(safeURL(url), '');
const { createHash } = await import('node:crypto');
for (const filename of ['index.html', 'projects.html']) {
  const source = (await readFile(new URL('../' + filename, import.meta.url), 'utf8')).replace(/\r\n/g, '\n');
  const policy = source.match(/Content-Security-Policy" content="([^"]+)"/)?.[1] ?? '';
  const scripts = policy.match(/script-src ([^;]+)/)?.[1] ?? '';
  assert.ok(policy.includes("default-src 'none'") && policy.includes("base-uri 'none'") && scripts && !/unsafe|\*/.test(scripts));
  assert.ok(source.indexOf('Content-Security-Policy') < source.indexOf('<script'));
  for (const [, code] of source.matchAll(/<script>([\s\S]*?)<\/script>/g)) assert.ok(scripts.includes(createHash('sha256').update(code).digest('base64')), 'Inline script is not allowed by the policy.');
  for (const [tag] of source.matchAll(/<script[^>]+src="https:[^>]*>/g)) assert.ok(/integrity="sha384-/.test(tag), 'External scripts need an integrity hash.');
  assert.ok(!/<[^>]+\son[a-z]+=/i.test(source.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')), 'No inline event handlers.');
}
for (const filename of ['index.html', 'projects.html']) {
  const html = await readFile(new URL('../' + filename, import.meta.url), 'utf8');
  assert.ok(html.includes('<meta name="description"'));
  assert.ok(!html.includes('{{APP}}'));
  assert.ok(!html.includes('id="education"'));
  assert.ok(!visible(html).includes('3.44'));
  assert.ok(html.includes(`data-page="${filename === 'index.html' ? 'home' : 'projects'}"`));
}
// The pages carry the CSS and the default language, so they must be regenerated after an edit.
const { execFileSync } = await import('node:child_process');
const pages = () => Promise.all(['index.html', 'projects.html'].map(name => readFile(new URL('../' + name, import.meta.url), 'utf8')));
const before = await pages();
execFileSync(process.execPath, [new URL('../scripts/build-html.mjs', import.meta.url).pathname.replace(/^\/(?=[A-Z]:)/i, '')], { stdio: 'ignore' });
assert.deepEqual(before.map(html => html.replace(/\r/g, '')), (await pages()).map(html => html.replace(/\r/g, '')), 'Generated pages were out of date; they are rebuilt now.');
assert.ok(!before[0].includes('tech-icons.js') && !before[0].includes('fonts.googleapis.com/css'), 'First visit must not load logo data or web fonts.');
console.log('Passed: bilingual pages, project limits, optional links, local assets, metadata, and layout contracts.');
