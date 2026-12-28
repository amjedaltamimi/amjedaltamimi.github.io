// Party confetti: pops out of the header and falls down the page. The page never scrolls by itself;
// the paper belongs to the page, so a visitor who scrolls down travels through the falling paper.
const COLORS = ['#ff3b5c', '#ffb400', '#ffe14d', '#22c55e', '#19b5fe', '#7c4dff', '#ff6ec7', '#ff7a1a'];
const GRAVITY = 900;
const SHOWER = 12; // Seconds of falling paper before the last pieces land.
const random = (min, max) => min + Math.random() * (max - min);
const pick = list => list[Math.floor(Math.random() * list.length)];
let running = false;

// The whole party: confetti, then the new year drawn in zeros and ones, then the page is built again from the top.
export async function celebrateYear(year, rebuild) {
  if (running) return;
  running = true;
  try { await throwConfetti(); await showYear(year, rebuild); } finally { running = false; }
}

async function showYear(year, rebuild) {
  const cover = document.createElement('div');
  cover.setAttribute('aria-hidden', 'true'); cover.dataset.year = year;
  cover.style.cssText = 'position:fixed;inset:0;z-index:70;background:var(--bg);color:var(--accent)';
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  cover.append(canvas); document.body.append(cover);
  try {
    await cover.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: 'ease-out' }).finished;
    // The year hides the jump back to the top.
    scrollTo({ top: 0, behavior: 'instant' });
    await drawYear(canvas, String(year));
    await rebuild();
    await cover.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(1.12)' }], { duration: 350, easing: 'ease-in', fill: 'forwards' }).finished;
  } finally { cover.remove(); }
}

// Follow the edges of the painted text and return evenly spaced points along each outline.
function outlines(text, font, width, height, gap) {
  const scale = Math.min(1, 700 / width), w = Math.ceil(width * scale), h = Math.ceil(height * scale);
  const sheet = Object.assign(document.createElement('canvas'), { width: w, height: h }), ink = sheet.getContext('2d');
  ink.scale(scale, scale); setText(ink, font); ink.fillText(text, width / 2, height / 2);
  const data = ink.getImageData(0, 0, w, h).data;
  const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] > 127;
  // Every pixel side between ink and background is a short step; joined together they form closed loops.
  const steps = new Map(), key = (x, y) => y * (w + 1) + x;
  const step = (x, y, toX, toY) => { const at = key(x, y); if (!steps.has(at)) steps.set(at, []); steps.get(at).push([toX, toY]); };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!inside(x, y)) continue;
    if (!inside(x, y - 1)) step(x, y, x + 1, y);
    if (!inside(x + 1, y)) step(x + 1, y, x + 1, y + 1);
    if (!inside(x, y + 1)) step(x + 1, y + 1, x, y + 1);
    if (!inside(x - 1, y)) step(x, y + 1, x, y);
  }
  const loops = [];
  for (const start of steps.keys()) {
    const path = [];
    for (let at = start; steps.get(at)?.length;) { const [x, y] = steps.get(at).pop(); path.push([x / scale, y / scale]); at = key(x, y); }
    if (path.length < 24) continue;
    // Average neighbours to remove the pixel staircase, then place the points at equal distances.
    const n = path.length, smooth = path.map((_, k) => [0, 1].map(axis => { let sum = 0; for (let d = -3; d <= 3; d++) sum += path[(k + d + n) % n][axis]; return sum / 7; }));
    const lengths = smooth.map((p, k) => Math.hypot(p[0] - smooth[(k + 1) % n][0], p[1] - smooth[(k + 1) % n][1]));
    const total = lengths.reduce((a, b) => a + b, 0), count = Math.max(6, Math.round(total / gap)), points = [];
    for (let k = 0, walked = 0; k < n && points.length < count; walked += lengths[k++]) if (walked >= points.length * total / count) points.push(smooth[k]);
    loops.push(points);
  }
  return loops;
}
function setText(ink, font) { ink.font = font; ink.textAlign = 'center'; ink.textBaseline = 'middle'; }

// Zeros and ones trace the outline of the year, then the outline fills in and becomes the number.
function drawYear(canvas, text) {
  const width = canvas.clientWidth, height = canvas.clientHeight, ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * ratio; canvas.height = height * ratio;
  const ink = canvas.getContext('2d'), size = Math.min(width * .38, height * .7), bit = Math.max(9, size * .05);
  const font = `800 ${size}px system-ui, sans-serif`;
  ink.scale(ratio, ratio); ink.fillStyle = getComputedStyle(canvas).color;
  const loops = outlines(text, font, width, height, bit * .82);
  const TRACE = 1900, HOLD = 450, FILL = 700, REST = 1300;
  return new Promise(done => {
    let start = 0;
    requestAnimationFrame(function frame(now) {
      start ||= now;
      const time = now - start, traced = Math.min(1, time / TRACE), solid = Math.min(1, Math.max(0, (time - TRACE - HOLD) / FILL));
      ink.clearRect(0, 0, width, height);
      if (solid < 1) {
        ink.font = `700 ${bit}px ui-monospace, Consolas, monospace`; ink.textAlign = 'center'; ink.textBaseline = 'middle';
        for (const points of loops) {
          const head = traced * points.length;
          for (let k = 0; k < head; k++) {
            // Bits alternate 0 1 0 1; the newest ones flicker before they settle.
            const fresh = traced < 1 && head - k < 6;
            ink.globalAlpha = 1 - solid;
            ink.fillText(fresh ? String(Math.round(Math.random())) : String(k % 2), points[k][0], points[k][1]);
          }
        }
      }
      if (solid > 0) { ink.globalAlpha = solid; setText(ink, font); ink.fillText(text, width / 2, height / 2); }
      ink.globalAlpha = 1;
      if (time < TRACE + HOLD + FILL + REST) requestAnimationFrame(frame); else done();
    });
  });
}

function throwConfetti() {
  let finish, active = true;
  const done = new Promise(resolve => { finish = resolve; });
  const canvas = document.createElement('canvas'), paint = canvas.getContext('2d');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:50;pointer-events:none;transition:opacity 1s';
  document.body.append(canvas);
  let width = 0, height = 0;
  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
    paint.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  resize(); addEventListener('resize', resize);

  const limit = width < 700 ? 200 : 380;
  const headerEdge = () => Math.max(0, document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0);
  // Positions are in page coordinates, so paper stays with the page when it scrolls.
  let pieces = [], flying = 0;
  function add(x, vx, vy, y = scrollY + headerEdge()) {
    if (flying >= limit) return;
    flying++;
    const kind = Math.random();
    pieces.push({
      x, y, vx, vy, color: pick(COLORS),
      shape: kind < .7 ? 'paper' : kind < .85 ? 'dot' : 'ribbon',
      size: random(7, 12), fall: random(150, 290), sway: random(20, 60), phase: random(0, 6.3), rate: random(1.5, 3.5),
      angle: random(0, 6.3), spin: random(-4, 4), flip: random(0, 6.3), flipRate: random(5, 12), lift: random(2, 24), landed: false
    });
  }
  // One popper: a cone of paper shot down and outwards from a point on the header.
  function pop(at, count, power) {
    for (let i = 0; i < count; i++) {
      const angle = random(.08, .92) * Math.PI, speed = random(.25, 1) * power;
      add(width * at + random(-8, 8), Math.cos(angle) * speed, Math.sin(angle) * speed);
    }
  }

  // Scrolling uncovers a new strip of the page: paper is already falling there, as thick as everywhere else.
  function fill(from, to) {
    for (let count = (to - from) / height * limit * .55 + Math.random(); count >= 1; count--) add(random(0, width), random(-20, 20), 200, random(from, to));
  }

  const openers = [[0, .5], [.18, .15], [.36, .85], [.9, .32], [1.1, .68]];
  let last = 0, clock = 0, nextPop = 2, rain = 0, seen = scrollY, leaving = false;
  function step(now) {
    // Real elapsed time, so a slow device drops frames instead of playing in slow motion.
    const dt = last ? Math.min((now - last) / 1000, .25) : 0;
    last = now; clock += dt;

    // Supply: opening pops, then smaller pops over a steady shower until the time is up.
    while (openers.length && clock >= openers[0][0]) pop(openers.shift()[1], limit / 9, width < 700 ? 750 : 1150);
    if (clock < SHOWER) {
      if (clock > nextPop) { pop(random(.1, .9), limit / 14, 800); nextPop = clock + random(.7, 1.1); }
      for (rain += dt * limit / 7; rain >= 1; rain--) add(random(0, width), random(-40, 40), random(20, 120));
    }

    const floor = document.documentElement.scrollHeight, top = scrollY;
    // Paper that left the screen is dropped; landed paper stays where it fell.
    pieces = pieces.filter(p => p.landed || (p.y > top - 60 && p.y < top + height + 60));
    flying = pieces.filter(p => !p.landed).length;
    if (pieces.length - flying > limit) pieces.splice(pieces.findIndex(p => p.landed), 1);
    if (clock < SHOWER + 2) {
      const bottom = Math.min(top + height, floor - 30);
      if (top > seen) fill(Math.max(top, seen + height), Math.max(top, bottom));
      else if (top < seen) fill(top, Math.min(seen, top + height));
    }
    seen = top;
    paint.clearRect(0, 0, width, height);
    for (const p of pieces) {
      if (!p.landed) {
        // Air drag pulls every piece to its own falling speed.
        const drag = Math.exp(-3.2 * dt);
        p.vx *= drag;
        p.vy = p.vy > p.fall ? p.fall + (p.vy - p.fall) * drag : Math.min(p.fall, p.vy + GRAVITY * dt);
        p.x += (p.vx + Math.sin(clock * p.rate + p.phase) * p.sway) * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt; p.flip += p.flipRate * dt;
        if (p.y >= floor - p.lift) { p.y = floor - p.lift; p.landed = true; }
      }
      draw(p, p.y - top);
    }
    paint.globalAlpha = 1;

    // Let the last paper land and rest, then fade out and clean up.
    const falling = pieces.some(p => !p.landed);
    if (!leaving && ((!falling && clock > SHOWER + 1.5) || clock > SHOWER + 7)) {
      leaving = true; canvas.style.opacity = '0'; finish();
      setTimeout(() => {
        active = false; canvas.remove(); removeEventListener('resize', resize);
      }, 1000);
    }
    if (active) requestAnimationFrame(step);
  }

  function draw(p, y) {
    if (y < -30 || y > height + 30) return;
    const turn = Math.cos(p.flip), s = p.size;
    paint.save();
    paint.translate(p.x, y); paint.rotate(p.angle);
    paint.fillStyle = paint.strokeStyle = p.color;
    // The back of the paper is a little dimmer, which makes the tumbling readable.
    paint.globalAlpha = turn < 0 ? .72 : 1;
    if (p.shape === 'ribbon') {
      paint.lineWidth = 3; paint.lineCap = 'round'; paint.beginPath();
      for (let i = 0; i <= 12; i++) paint.lineTo((i - 6) * s * .3, Math.sin(i * 1.05 + p.flip) * s * .38);
      paint.stroke();
    } else {
      paint.scale(1, Math.max(.12, Math.abs(turn)));
      if (p.shape === 'dot') { paint.beginPath(); paint.arc(0, 0, s * .45, 0, 6.3); paint.fill(); }
      else paint.fillRect(-s / 2, -s * .35, s, s * .7);
    }
    paint.restore();
  }
  requestAnimationFrame(step);
  return done;
}
