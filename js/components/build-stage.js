import { profile } from '../data/profile.js';
import { text } from '../utils/html.js';

// Decorative collaborators, keyboard and entrance/exit portal. Never intercept page input.
export function createBuildStage(lang) {
  const t = value => text(value, lang);
  const root = document.createElement('div');
  root.className = 'build-stage';
  root.dir = 'ltr';
  const keys = Array.from({ length: 28 }, (_, i) => `<span class="build-key${i === 24 ? ' build-space' : ''}"></span>`).join('');
  const arrow = '<svg viewBox="0 0 24 28" width="23" height="27" aria-hidden="true"><path d="M3 2 21 15 12 17 8 25Z" fill="currentColor" stroke="white" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const cursors = profile.ui.builders.map((label, i) => `<div class="build-cursor builder-${i}" data-cursor="${i}">${arrow}<span>${t(label)}</span>${i === 2 ? '<i class="build-swatch"></i>' : ''}<i class="build-click"></i></div>`).join('');
  root.innerHTML = `<div class="build-decoration" aria-hidden="true"><div class="build-grid"></div><svg class="build-trace" aria-hidden="true"><path/></svg><div class="build-select"><i></i><i></i><i></i><i></i><b></b></div><div class="build-editor"><div class="build-editor-bar"><i></i><i></i><i></i><span>index.html</span></div><pre class="build-editor-code"></pre><div class="build-cursor build-coder builder-3">${arrow}<span>${t(profile.ui.coder)}</span></div></div>${cursors}<div class="build-keyboard"><div class="build-key-grid">${keys}</div></div><div class="build-door"><div class="build-door-frame"><div class="build-door-dark"><div class="build-term-bar"><i></i><i></i><i></i></div><p class="build-term-line"><b>$</b><span class="build-term-in">npm run build</span><span class="build-term-out">✓ build complete</span></p></div><div class="build-door-leaf"><i></i></div></div></div></div><button class="build-skip" type="button">${t(profile.ui.skipBuild)}</button>`;
  document.body.append(root);
  document.documentElement.classList?.add('is-building');
  return root;
}
