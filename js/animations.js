import { createBuildStage } from './components/build-stage.js';
import { traceRectangle } from './build-geometry.js';
import { dockLayout, interpolate } from './build-parking.js';

// Each page has its own completed blocks. Reload or language changes reset both pages.
const page = document.body.dataset.page || 'home';
const storageKey = `portfolio-build-${page}`;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
function resetStorage() { try { for (const name of ['home','projects']) sessionStorage.removeItem(`portfolio-build-${name}`); } catch {} }
if (performance.getEntriesByType?.('navigation')[0]?.type === 'reload') resetStorage();
function restore() { try { return JSON.parse(sessionStorage.getItem(storageKey)) || {}; } catch { return {}; } }
const saved = restore();
const built = new Set(saved.keys || []);
let finished = saved.finished === true;
let skipped = saved.skipped === true;
let stage, keyboard, door, trace, cursors = [], targets = [];
let frame = 0, generation = 0, ending = false, doneSince = null, lastKey = 0;
let queue = [], slots = [null,null,null];
let introStart = null, opening = true;
const positions = new WeakMap();
// Each worker handles one phase; the pipeline overlaps phases for different blocks.
export const timings = { draw: 360, write: 220, paint: 340, exit: 640, close: 440, open: 520, emerge: 420, settle: 480, rest: 900 };
const durations = [timings.draw,timings.write,timings.paint];
const sleep = ms => new Promise(resolve=>setTimeout(resolve,ms));
const clamp = (n,min,max)=>Math.max(min,Math.min(max,n));
function save() { try { sessionStorage.setItem(storageKey,JSON.stringify({keys:[...built],finished,skipped})); } catch {} }
function reveal(el) {
  el.classList.remove('build-pending','build-draft','build-paint');
  el.style.removeProperty('--draft-gray'); el.style.removeProperty('--write-progress');
  built.add(el.dataset.buildKey);
}
function markAll() { targets.forEach(reveal); save(); }
function clearStage() {
  generation++; cancelAnimationFrame(frame); frame=0;
  stage?.remove(); stage=null; queue=[]; slots=[null,null,null]; doneSince=null;
  document.documentElement.classList?.remove('is-building');
}
function skip() { skipped=true; markAll(); finished=true; ending=false; clearStage(); save(); }
function position(cursor,x,y) {
  // Cursor tip is at the path endpoint, including when the label extends outside the viewport.
  positions.set(cursor,{x,y});
  cursor.style.transform=`translate3d(${Math.round(x-3)}px,${Math.round(y-2)}px,0)`;
}
function currentDock() {
  const bounds = document.querySelector?.('main.container')?.getBoundingClientRect();
  return dockLayout(innerWidth,innerHeight,bounds);
}
function destination(i) { return currentDock().cursors[i]; }
function park(cursor,i) {
  const to=destination(i), from=positions.get(cursor)||to;
  cursor.classList.toggle('is-compact',to.compact);
  const p=interpolate(from,to,.16);
  position(cursor,Math.abs(p.x-to.x)<.5?to.x:p.x,Math.abs(p.y-to.y)<.5?to.y:p.y);
}
function placeKeyboard(dock=currentDock(), progress=1, origin=null) {
  keyboard.classList.toggle('is-compact',dock.compact);
  const to=dock.keyboard;
  const from=origin?{x:origin.x-to.width/2,y:origin.y-to.height/2}:to;
  const p=interpolate(from,to,progress);
  keyboard.style.left=`${p.x}px`; keyboard.style.top=`${p.y}px`;
  keyboard.style.width=`${to.width}px`; keyboard.style.height=`${to.height}px`;
}
function portalCenter() {
  const r=door.getBoundingClientRect();
  return {x:r.left+r.width/2,y:r.top+r.height/2};
}
const ease=p=>1-(1-p)**3;
// Quadratic arc from the terminal to the dock; the three arcs fan out differently.
function launchArc(from,to,p,i) {
  const t=ease(p), lift=[170,90,-60][i]??90;
  const c={x:(from.x+to.x)/2-[40,0,-40][i],y:Math.min(from.y,to.y)-lift};
  const u=1-t;
  return {x:u*u*from.x+2*u*t*c.x+t*t*to.x,y:u*u*from.y+2*u*t*c.y+t*t*to.y};
}
// Power on a tiny terminal, type the build command, launch the workers and keyboard, then power it off.
function intro(now) {
  if(introStart===null) introStart=now;
  const elapsed=now-introStart, center=portalCenter();
  const travel=timings.open+timings.emerge+120;
  cursors.forEach((cursor,i)=>{
    const to=destination(i), p=clamp((elapsed-timings.open-i*55)/timings.emerge,0,1);
    // Each worker is launched out of the terminal on its own arc, spinning as it flies.
    const at=launchArc(center,to,p,i);
    cursor.classList.add('is-idle');cursor.classList.toggle('is-compact',to.compact);
    cursor.classList.toggle('is-flying',p>0&&p<1);
    position(cursor,at.x,at.y);
    // Rotation and scale go after the translate so they turn the cursor, not its path.
    if(p<1)cursor.style.transform+=` rotate(${Math.round((1-ease(p))*(i===1?-360:360))}deg) scale(${(.15+.85*p).toFixed(3)})`;
    cursor.style.opacity=String(p===0?0:1);
    if(p===1&&!cursor.dataset.landed){cursor.dataset.landed='1';click(cursor);}
  });
  const p=clamp((elapsed-timings.open-100)/timings.emerge,0,1);
  // The keyboard leaves the portal and travels to the bottom of the same side dock.
  placeKeyboard(currentDock(),p,center);
  keyboard.style.opacity=String(p===0?0:1);
  keyboard.style.scale=String(.1+.9*p);
  if(elapsed>=travel)stage.classList.add('build-intro-closed');
  if(elapsed<travel+timings.settle)return false;
  stage.classList.remove('build-opening','build-intro-closed');
  cursors.forEach(c=>{c.style.removeProperty('opacity');c.style.removeProperty('scale');c.style.removeProperty('rotate');c.classList.remove('is-flying');});
  ['opacity','scale'].forEach(k=>keyboard.style.removeProperty(k));
  opening=false;return true;
}
// Closed disclosure panels must not participate in the build pipeline.
function isActive(el) {
  return !el.matches?.('[data-build-detail]') || el.closest('details')?.open === true;
}
function visible(el) {
  if (!isActive(el)) return false;
  const r=el.getBoundingClientRect();
  return r.bottom>0 && r.top<innerHeight;
}
function click(cursor) { cursor.querySelector('.build-click')?.animate?.([{opacity:.8,transform:'scale(.3)'},{opacity:0,transform:'scale(2)'}],{duration:230}); }
function begin(el,phase,now) {
  slots[phase]={el,start:now};
  if (phase===1) { el.classList.remove('build-pending'); el.classList.add('build-draft'); el.style.setProperty('--write-progress','0%'); click(cursors[1]); }
  if (phase===2) {
    el.classList.remove('build-draft'); el.style.removeProperty('--write-progress'); el.classList.add('build-paint'); el.style.setProperty('--draft-gray','1');
    // The swatch uses the current theme's actual accent token, not a fixed cursor color.
    cursors[2].style.setProperty('--paint-color',getComputedStyle(el).getPropertyValue('--accent').trim());
    click(cursors[2]);
  }
}
function advance(now) {
  // Work backwards so a completed stage can pass its element to the next worker immediately.
  for (let phase=2;phase>=0;phase--) {
    const task=slots[phase]; if (!task) continue;
    if (built.has(task.el.dataset.buildKey)) { slots[phase]=null; continue; }
    if (!isActive(task.el)) { slots[phase]=null; continue; }
    if (!visible(task.el)) { reveal(task.el); save(); slots[phase]=null; continue; }
    if (now-task.start<durations[phase]) continue;
    if (phase===2) { reveal(task.el); save(); slots[phase]=null; }
    else if (!slots[phase+1]) { slots[phase]=null; begin(task.el,phase+1,now); }
  }
  if (!slots[0]) {
    queue=queue.filter(el=>!built.has(el.dataset.buildKey)&&isActive(el));
    // Blocks on screen are built by the workers first, wherever the visitor has scrolled.
    const next=queue.find(visible);
    if (next) { queue=queue.filter(el=>el!==next); begin(next,0,now); }
    // Nothing left on screen: finish the rest of the page so no scrolling is needed.
    else if (queue.length) { queue.forEach(reveal); queue=[]; save(); }
  }
}
function drawFrame(now) {
  placeKeyboard();
  let paths=[];
  slots.forEach((task,i)=>{
    const cursor=cursors[i]; cursor.classList.toggle('is-idle',!task);
    if (!task) return park(cursor,i);
    const el=task.el,r=el.getBoundingClientRect(),p=clamp((now-task.start)/durations[i],0,1);
    if (i===0) {
      const radius=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0;
      const outline=traceRectangle(r,p,radius);
      paths.push(outline.path); position(cursor,outline.x,outline.y);
    } else if (i===1) {
      paths.push(traceRectangle(r,1,parseFloat(getComputedStyle(el).borderTopLeftRadius)||0).path);
      el.style.setProperty('--write-progress',`${p*100}%`);
      position(cursor,r.left+Math.min(16,r.width/4)+(document.documentElement.dir==='rtl'?1-p:p)*Math.max(0,r.width-32),clamp(r.top+18,8,innerHeight-30));
    } else {
      // Color is applied progressively while the paint cursor sweeps across the actual block.
      el.style.setProperty('--draft-gray',String(1-p));
      position(cursor,r.left+Math.min(12,r.width/4)+p*Math.max(0,r.width-24),clamp(r.top+Math.min(r.height*.5,70),8,innerHeight-30));
    }
  });
  trace.setAttribute('d',paths.join(' '));
  if (now-lastKey>85) {
    const keys=keyboard.querySelectorAll('.build-key'); keys.forEach(k=>k.classList.remove('key-down'));
    if (slots.some(Boolean)) { const i=Math.floor(now/85)%keys.length; keys[i]?.classList.add('key-down'); keys[(i+9)%keys.length]?.classList.add('key-down'); }
    lastKey=now;
  }
}
function tick(now) {
  if (!stage||ending) return;
  if(opening&&!intro(now)){frame=requestAnimationFrame(tick);return;}
  advance(now); drawFrame(now);
  // Once every block is built, the workers rest briefly at the dock, then leave.
  if(!queue.length&&slots.every(s=>!s)){doneSince??=now;if(now-doneSince>=timings.rest){finale();return;}}
  else doneSince=null;
  // Keep the cursors and keyboard docked after construction.
  frame=requestAnimationFrame(tick);
}
async function finale() {
  if (!stage||ending||finished) return;
  ending=true; cancelAnimationFrame(frame); markAll(); trace.setAttribute('d','');
  keyboard.querySelectorAll('.key-down').forEach(k=>k.classList.remove('key-down'));
  const token=generation; stage.classList.add('build-ending');
  await sleep(timings.open); if(token!==generation)return;
  const r=door.getBoundingClientRect();
  // Each worker waves, clicks once, then spirals back into the terminal on an arc.
  const cx=r.left+r.width/2, cy=r.top+r.height/2;
  cursors.forEach((c,i)=>{
    const from=c.getBoundingClientRect(), at=`translate3d(${from.left}px,${from.top}px,0)`;
    const mid={x:(from.left+cx)/2+[60,-30,80][i],y:Math.min(from.top,cy)-[120,60,160][i]};
    c.animate([
      {transform:`${at} rotate(0deg)`},
      {transform:`${at} rotate(-22deg)`,offset:.1},
      {transform:`${at} rotate(18deg)`,offset:.2},
      {transform:`${at} rotate(0deg) scale(1.15)`,offset:.28},
      {transform:`translate3d(${mid.x}px,${mid.y}px,0) rotate(-200deg) scale(.85)`,offset:.65},
      {transform:`translate3d(${cx}px,${cy}px,0) rotate(-400deg) scale(.05)`,opacity:0}
    ],{duration:timings.exit,delay:i*70,easing:'ease-in-out',fill:'forwards'});
    setTimeout(()=>click(c),i*70+170);
  });
  const k=keyboard.getBoundingClientRect();
  keyboard.animate([{transform:'translate(0,0) rotate(0) scale(1)'},{transform:`translate(${(cx-k.left-k.width/2)*.5}px,${(cy-k.top-k.height/2)*.5-50}px) rotate(-8deg) scale(.7)`,offset:.6},{transform:`translate(${cx-k.left-k.width/2}px,${cy-k.top-k.height/2}px) rotate(12deg) scale(.05)`,opacity:0}],{duration:timings.exit-80,delay:260,easing:'ease-in',fill:'forwards'});
  await sleep(timings.exit+170);if(token!==generation)return;
  stage.classList.add('build-closed');await sleep(timings.close+100);if(token!==generation)return;
  finished=true;ending=false;save();clearStage();
}
export function initializeAnimations({reset=false}={}) {
  clearStage();ending=false;introStart=null;opening=true;
  if(reset){resetStorage();built.clear();finished=false;skipped=false;}
  const allTargets=[...document.querySelectorAll('[data-reveal]')];
  const counts=new Map();
  for(const el of allTargets){const section=el.closest('section');const group=section?.id||(section?.classList.contains('hero')?'hero':el.closest('header')?'header':el.closest('footer')?'footer':'archive');const i=counts.get(group)||0;counts.set(group,i+1);el.dataset.buildKey=`${group}:${i}`;}
  targets=allTargets.filter(isActive);
  if(skipped||motion.matches||!('animate'in Element.prototype)){skip();return;}
  if(finished){markAll();return;}
  stage=createBuildStage(document.documentElement.lang);cursors=[...stage.querySelectorAll('[data-cursor]')];keyboard=stage.querySelector('.build-keyboard');door=stage.querySelector('.build-door');trace=stage.querySelector('.build-trace path');
  stage.querySelector('.build-skip').addEventListener('click',skip);
  // The whole page is queued in document order; no scrolling is needed to build it.
  queue=targets.filter(el=>!built.has(el.dataset.buildKey));
  queue.forEach(el=>el.classList.add('build-pending'));
  stage.classList.add('build-opening');
  const center=portalCenter();
  cursors.forEach(c=>{position(c,center.x,center.y);c.style.opacity='0';});
  placeKeyboard(currentDock(),0,center);keyboard.style.opacity='0';keyboard.style.scale='.1';
  frame=requestAnimationFrame(tick);
}
motion.addEventListener?.('change',()=>{if(motion.matches)skip();});
document.addEventListener('focusin',event=>{const el=event.target.closest?.('[data-reveal]');if(el&&!built.has(el.dataset.buildKey)){reveal(el);save();}});

// Native details emits toggle without bubbling; capture it at the document.
// A new panel may reopen the portal after the normal page finale.
document.addEventListener('toggle', event => {
  const details=event.target;
  if (!details.matches?.('.card-disclosure')) return;
  const el=details.querySelector('[data-build-detail]');
  if (!el?.dataset.buildKey) return;
  if (!details.open) {
    targets=targets.filter(target=>target!==el);
   
    queue=queue.filter(target=>target!==el);
    slots=slots.map(task=>task?.el===el?null:task);
    el.classList.remove('build-pending','build-draft','build-paint');
    el.style.removeProperty('--draft-gray');
    el.style.removeProperty('--write-progress');
    return;
  }
  if (built.has(el.dataset.buildKey)) return;
  const parent=details.closest('article[data-reveal]');
  if (parent&&!built.has(parent.dataset.buildKey)) { reveal(parent); save(); }
  if (skipped||motion.matches||!('animate'in Element.prototype)) {
    reveal(el); save(); return;
  }
  if (!stage||ending||finished) {
    finished=false;
    initializeAnimations();
    return;
  }
  if (!targets.includes(el)) targets.push(el);
  el.classList.add('build-pending');
  if (!queue.includes(el)) queue.push(el);
}, true);
