# Amjed Al-Tamimi — Portfolio

A bilingual, static portfolio using semantic HTML, Tailwind CSS v4 utilities, custom CSS and vanilla JavaScript modules. No backend, database, framework, runtime CDN or external fonts.

## Quick start

Extract the ZIP, open this folder in VS Code and run a local HTTP server (Live Server or `python -m http.server 8000`). Visit `http://localhost:8000`. ES modules require HTTP, so do not double-click index.html for the full interactive experience.

The initial ZIP includes a **handwritten offline preview utility stylesheet** at `css/output.css`, not compiler-generated Tailwind output. The npm registry was unreachable in the creation environment. To generate real Tailwind CSS and static HTML, install Node.js 22+ and run:

```sh
npm install
npm run build
```

`npm install` creates a lockfile; commit it. `npm run build` generates `index.html` and `projects.html` and replaces `css/output.css`. The included preview runs without npm, but compile Tailwind before the production deployment. Use `npm run watch:css` when adding new utility classes. The custom CSS is edited directly; `npm run build:html` then inlines it into both pages for a fast first paint.

## Edit content

Open `js/data/profile.js` only. All visible text, both translations, contact links, projects, skills, courses and default preferences are stored there. `name` is a single English string used in both languages. Other translated text uses `en` and `ar`. Run `npm run build:html` after every edit to content or CSS: the first visit shows the generated pages as they are. `npm test` fails if they are out of date.

- Email: change the `mailto:` URL in the email entry.
- WhatsApp: `https://wa.me/` followed by the international number, digits only.
- Facebook: currently hidden because the CV did not provide a URL. Fill its `url` to show it.
- Social icons: replace the images in `assets/icons/`, or change `iconPath` in `socialLinks` to a local image path or an HTTPS image URL. Add a new social platform by copying an entry. All icon images fit within 24 × 24 px; the circle stays 48 × 48 px regardless of image dimensions. GitHub is not a contact link.
- Portrait: place your photo in `assets/images/` and change `photo.path`, for example `./assets/images/me.jpg`. The included SVG is a placeholder, not a real photo. Set `photo.position` to `center`, `top` or `bottom` to adjust cropping; an empty `path` hides the portrait.
- Projects: add entries to `projects`. Set `repositoryUrl` to a repository URL to display a prominent View on GitHub button (opens a new tab), and `url` to an optional demo URL. Leave either empty or omit it to hide only that link. Change `projectIcons.repository` for the shared GitHub image, or set `repositoryIconPath` for an individual project.
- The home page renders the first six projects in array order; with seven or more, it displays a View all projects button linking to `projects.html`. The archive renders every project, including the first six. Both pages use the same data and retain language/theme preferences. Change `settings.homeProjectLimit` only if you want a different limit.
- PDF: replace `assets/documents/cv.pdf` or change the path in the data file.
- Theme and language: set the defaults in `profile.settings`. Existing visitors keep their saved preferences.

## Edit design

| File | Responsibility |
| --- | --- |
| `css/theme.css` | Solid palette, accent colors, outlines, radius and icon/portrait sizes |
| `css/typography.css` | English/Arabic fonts and text settings; includes a local font example |
| `css/layout.css` | Width, sections, and mobile single-column override |
| `css/header.css` | Navigation and header |
| `css/hero.css` | Introduction and primary actions |
| `css/cards.css` | Experience, projects, skills and courses |
| `css/contact.css` | Fixed-size contact icons and footer |
| `css/animations.css` | Builder cursors, keyboard, portal, reduced motion and print |
| `css/input.css` | Tailwind CLI input |
| `css/output.css` | Generated Tailwind output after build; do not edit after building |

Use `assets/fonts/` for your own licensed font files. Set `--font-en` and `--font-ar` in `typography.css`.

## Application flow

`profile.js → section components → render.js → static HTML / browser DOM`

`main.js` handles language and theme; `navigation.js` handles the menu; `animations.js` coordinates the animated construction of visible blocks, keyboard typing, cursor movement and the final exit portal; `utils/storage.js` persists preferences safely. `utils/html.js` escapes data and validates link protocols. No data is transmitted to a server.

Mobile: one column. Tablet/desktop: up to two. Landscape touch devices with a short viewport remain single-column. Content is visible without JavaScript, with the default language/theme. All animations respect reduced-motion preferences.

## Publish on GitHub Pages

1. Verify the public content. The original PDF includes a phone number and email; both are public on a published site. Replace the PDF or remove contact fields if necessary.
2. Run `npm install` then `npm run build` and verify locally.
3. Create a public repository named `<your-username>.github.io` for a root domain, or `portfolio` for a project URL. Upload the contents of this folder (including `.nojekyll`, excluding `node_modules`).
4. In repository Settings → Pages, choose **Deploy from a branch**, select `main` and `/(root)`, and save.
5. Future edits: rebuild and commit/push the generated HTML/CSS with the source. GitHub Pages deploys the updated files automatically. The site uses relative asset paths and works under either a root or project URL.

Official docs: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Tailwind docs: https://tailwindcss.com/docs/installation/tailwind-cli

## Content notes

Content is rewritten from the supplied CV. Employment title, dates, course details and project scope are retained. The education section and GPA are removed from the website, but the original downloadable CV remains unchanged. Training is not described as professional production experience. External account links and WhatsApp ownership are not verified. No Facebook URL or private project source was invented.

## Verification

Run `npm test` to check both bilingual pages, project limits (0, 1, 5, 6, 7 and 12), optional repository/demo links, contact links, escaping, local assets and metadata. The project was syntax-checked and static asset references were checked. `npm test` also runs a simulated DOM test for construction, the exit sequence, one-time state and reduced-motion fallback. Interactive browser testing could not run in the creation environment because Chromium navigation was blocked by administrator policy, including intercepted local fixture URLs. Before publishing, check the theme/language toggles, mobile menu, scroll reveal, download, and contact links on a real phone and desktop. Tailwind compilation also needs to be verified after `npm install`.

## Security

`npm run build:html` writes a Content-Security-Policy into both pages: only this site's files, the hashed inline scripts and the pinned GoatCounter script may run. A new external service (script, image, font, API or form) must be added to `policy` in `scripts/build-html.mjs`. Text goes through `escapeHTML` and links through `safeURL`.

## New Year confetti

`js/new-year.js` starts `js/confetti.js` at midnight on every 1 January, or on a visitor's first visit during that day (24 hours, visitor's clock), once per visitor per year. Change `PARTY_DAYS` to adjust the period. The page never scrolls by itself; the paper moves with the visitor's scrolling. The new year is then traced in zeros and ones, fills in as big digits, and the page is built again from the top. Add `?party` to the address to preview it. Visitors with reduced motion do not get it.

## Draw → Write → Paint animation

- `js/components/build-stage.js` creates the decorative SVG cursors, trace path, keyboard, exit door and skip button. The overlay does not intercept pointer or touch events apart from the skip button.
- `js/build-geometry.js` calculates a rounded outline from each live DOM rectangle. The cursor tip and SVG path use exactly the same point on the outline. No pre-recorded video or hard-coded element coordinates are used.
- `js/animations.js` uses an IntersectionObserver and a three-stage pipeline. Draw traces the perimeter in gray, Write reveals the real grayscale content in the reading direction, and Paint restores its original colors progressively while the swatch displays the current accent color. The three workers can work on different blocks simultaneously.
- Edit `timings` in `js/animations.js` (milliseconds per step); `BUILD_LIMIT` caps the whole build, and visitors on 3G or data saver get the page at once without it. `css/animations.css` contains the gray draft, the swatch, cursor and keyboard styling. Draw is blue, Write is purple, and Paint is amber. Edit the three `.builder-*` rules to change these fixed identity colors; the paint swatch still displays the actual theme accent. `css/theme.css` contains the final solid colors; there is no glass effect.
- Scroll normally on all devices. Each block builds once per language/reload cycle. Returning upward or changing theme does not replay it. Changing language resets both page states; a full reload also resets both. The projects archive has its own state and shows all projects; the home displays up to six with an archive link for seven or more.
- At the bottom, skipped offscreen blocks are made visible, the cursors and keyboard enter the door and it closes. Skip shows everything immediately. Reduced-motion users get the static page. Navigation controls remain usable throughout. The animation is a front-end simulation, not real AI agents.
- `npm test` verifies path geometry, draft/paint states, swatch token, language reset, reload, skip, portal completion and reduced motion in a simulated DOM, in addition to the page and project tests. Visual browser testing was blocked in the creation environment. Verify the effect on a real browser before publishing.
- Edit the three builder labels in `profile.ui.builders` and skip label in `profile.ui.skipBuild`. Use Live Server or another local HTTP server for ES modules.

## Portal entrance and vertical side dock (v3.3)

- At the beginning and end of construction, a horizontal glowing line draws across the portal's width, expands vertically into a 76 × 76 px square, and opens its leaf. Closing reverses the sequence: leaf closes, square collapses to a line, line retracts.
- All three idle cursors share a fixed vertical axis in the physical right gutter (Draw, Write, Paint), with the animated keyboard directly underneath. Workers return smoothly to their original slots after their tasks. The right gutter is reserved in the main content and footer, preventing overlap and layout shifts. On small screens, parked labels are hidden and the keyboard is compact. The actual construction still runs on the visible page elements.
- Edit `--build-rail` and `--content-gutter` in `css/layout.css` to customize the reserved side padding. `js/build-parking.js` calculates the dock geometry; `css/animations.css` owns the glowing line, square, door leaf and keyframe sequences. `js/animations.js` coordinates entrance, departure, parking, and the drawing/writing/painting durations. If changing portal timings, keep CSS keyframe durations in sync with `timings.open`, `timings.close` and `timings.settle`.
- The physical right side is intentional in both languages. The portal remains at bottom center, and the keyboard travels between the portal and the dock.
- `npm test` verifies the vertical dock geometry and keyboard bounds at widths 320, 390, 768, 844 and 1440 px, plus the simulated animation lifecycle. Chromium navigation remained blocked by administrator policy; inspect the actual visual timing and spacing in Live Server before publishing. The included offline utility stylesheet remains unchanged; run `npm install` and `npm run build` for the official Tailwind build.
