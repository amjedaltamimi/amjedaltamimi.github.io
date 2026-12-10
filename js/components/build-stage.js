import { profile } from '../data/profile.js';
import { text } from '../utils/html.js';

// Decorative collaborators, keyboard and entrance/exit portal. Never intercept page input.
export function createBuildStage(lang) {
  const t = value => text(value, lang);
  const root = document.createElement('div');
  root.className = 'build-stage';
  root.dir = 'ltr';
  const keys = Array.from({ length: 28 }, (_, i) => `<span class="build-key${i === 24 ? ' build-space' : ''}"></span>`).join('');
  // Each worker holds the tool for its job; every tool's working tip sits at (3, 2), like the old arrow.
  const tools = [
    // Pencil (draw): graphite tip at the top-left, body running down-right.
    '<path d="M3 2 9.6 5.4 22.4 18.2 18.2 22.4 5.4 9.6Z" fill="currentColor" stroke="white" stroke-width="1.4" stroke-linejoin="round"/><path d="M5.4 9.6 9.6 5.4M18.2 22.4 22.4 18.2" fill="none" stroke="white" stroke-width="1.2"/><path d="M3 2 5.6 3.3 3.3 5.6Z" fill="white"/>',
    // Text cursor (write): an I-beam whose top serif marks the insertion point.
    '<path d="M1 2.5h5M3.5 2.5v18M1 20.5h5" fill="none" stroke="white" stroke-width="4.4" stroke-linecap="round"/><path d="M1 2.5h5M3.5 2.5v18M1 20.5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    // Brush (paint): bristles at the top-left, handle running down-right.
    '<path d="M10.2 9.2 21.6 20.6" stroke="white" stroke-width="5.8" stroke-linecap="round"/><path d="M10.2 9.2 21.6 20.6" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M3 2C7.2 2.3 10.8 4.6 11.8 7.5L8.6 10.7C5.7 9.7 3.3 6.2 3 2Z" fill="currentColor" stroke="white" stroke-width="1.3" stroke-linejoin="round"/>'
  ];
  const cursors = profile.ui.builders.map((label, i) => `<div class="build-cursor builder-${i}" data-cursor="${i}"><svg viewBox="0 0 24 28" width="23" height="27" aria-hidden="true">${tools[i]}</svg><span>${t(label)}</span>${i === 2 ? '<i class="build-swatch"></i>' : ''}<i class="build-click"></i></div>`).join('');
  root.innerHTML = `<div class="build-decoration" aria-hidden="true"><div class="build-grid"></div><svg class="build-trace" aria-hidden="true"><path/></svg><div class="build-select"><i></i><i></i><i></i><i></i><b></b></div><div class="build-editor"><div class="build-editor-bar"><i></i><i></i><i></i><span>index.html</span></div><pre class="build-editor-code"></pre></div>${cursors}<div class="build-keyboard"><div class="build-key-grid">${keys}</div></div><div class="build-door"><div class="build-door-frame"><div class="build-door-dark"><div class="build-term-bar"><i></i><i></i><i></i></div><p class="build-term-line"><b>$</b><span class="build-term-in">npm run build</span><span class="build-term-out">✓ build complete</span></p></div><div class="build-door-leaf"><i></i></div></div></div></div><button class="build-skip" type="button">${t(profile.ui.skipBuild)}</button>`;
  document.body.append(root);
  document.documentElement.classList?.add('is-building');
  return root;
}
