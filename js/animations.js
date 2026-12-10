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
export const timings = { draw: 380, write: 300, paint: 340, exit: 640, close: 440, open: 520, emerge: 420, settle: 320, rest: 900 };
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
  // Panels opened only so the build could reach them go back to their collapsed state.
  document.querySelectorAll?.('details[data-build-opened]').forEach(d=>{if(d.dataset) delete d.dataset.buildOpened; d.open=false;});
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
  // Glide back at a human speed instead of snapping a big fraction of the distance at once.
  const dx=to.x-from.x, dy=to.y-from.y, dist=Math.hypot(dx,dy);
  const step=Math.min(26,Math.max(dist*.18,1.5));
  if (dist<=step) return position(cursor,to.x,to.y);
  position(cursor,from.x+dx/dist*step,from.y+dy/dist*step);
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
// Each worker comes in from its own screen edge: Draw from the left, Write from the top,
// Paint from the right; the keyboard rises from the bottom. They leave the same way.
function edgePoint(i) {
  const w=innerWidth, h=innerHeight;
  return [{x:-60,y:h*.32},{x:w*.5,y:-60},{x:w+60,y:h*.62},{x:w*.5,y:h+60}][i];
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
  const elapsed=now-introStart;
  const travel=timings.open+timings.emerge+120;
  cursors.forEach((cursor,i)=>{
    const to=destination(i), p=clamp((elapsed-timings.open-i*55)/timings.emerge,0,1);
    // Each worker glides in from its edge on a gentle arc.
    const at=launchArc(edgePoint(i),to,p,i);
    cursor.classList.add('is-idle');cursor.classList.toggle('is-compact',to.compact);
    cursor.classList.toggle('is-flying',p>0&&p<1);
    position(cursor,at.x,at.y);
    // Rotation and scale go after the translate so they turn the cursor, not its path.
    if(p<1)cursor.style.transform+=` rotate(${Math.round((1-ease(p))*[-25,20,25][i])}deg)`;
    cursor.style.opacity=String(p===0?0:1);
    if(p===1&&!cursor.dataset.landed){cursor.dataset.landed='1';click(cursor);}
  });
  const p=clamp((elapsed-timings.open-100)/timings.emerge,0,1);
  // The keyboard rises from the bottom edge to the bottom of the side dock.
  placeKeyboard(currentDock(),p,edgePoint(3));
  keyboard.style.opacity=String(p===0?0:1);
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
// Live code editor and design-tool selection: they show what each block is made of while it is built.
let editorCode=null, selectBox=null, selectLabel='', lines=[], lastCode='', openChain=[];
const escapeCode=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function describe(el) {
  const tag=(el.tagName||'div').toLowerCase();
  const cls=typeof el.className==='string'?el.className.split(/\s+/).find(c=>c&&!c.startsWith('build-')&&!c.startsWith('sr')):'';
  return {tag,cls:cls||''};
}
// The editor grows a DOM tree: landmark ancestors open once, each built block becomes a node
// under them, its text fills in when it is written, and closing tags appear when the build moves on.
const TYPE_MS=9, LANDMARKS=/^(header|main|section|footer|article|ul|ol|details|nav)$/;
function openTag(el) {
  const {tag,cls}=describe(el), id=el.id?` id="${el.id}"`:'';
  return `<${tag}${id}${!id&&cls?` class="${cls}"`:''}>`;
}
function chainOf(el) {
  const chain=[];
  for (let node=el.parentElement; node&&node.tagName&&node.tagName!=='BODY'; node=node.parentElement)
    if (LANDMARKS.test(node.tagName.toLowerCase())) chain.unshift(node);
  return chain;
}
function setText(line,text,now) {
  // Keep what is already typed and continue typing from there.
  const shown=Math.min(line.text.length,Math.floor((now-line.start)/TYPE_MS));
  line.start=now-shown*TYPE_MS; line.text=text;
}
function addLine(depth,text,kind,now) {
  const line={depth,text,kind,start:now}; lines.push(line);
  if (lines.length>40) lines.shift();
  return line;
}
function treeNode(el,now) {
  const chain=chainOf(el);
  while (openChain.length&&!chain.includes(openChain.at(-1))) {
    const closed=openChain.pop(); addLine(openChain.length,`</${describe(closed).tag}>`,'close',now);
  }
  chain.forEach((node,depth)=>{ if (!openChain.includes(node)) { openChain.push(node); addLine(depth,openTag(node),'open',now); } });
  return addLine(chain.length,openTag(el),'node',now);
}
// Minimal HTML syntax colouring for the typed (possibly partial) line, like a code editor.
function highlight(src) {
  const tok=(c,v)=>v?`<b class="k-${c}">${escapeCode(v)}</b>`:'';
  let out='', i=0, inTag=false;
  while (i<src.length) {
    const rest=src.slice(i);
    if (!inTag&&src[i]==='<') { const open=rest.match(/^<\/?/)[0], name=rest.slice(open.length).match(/^[\w-]*/)[0]; out+=tok('p',open)+tok('t',name); i+=open.length+name.length; inTag=true; continue; }
    if (inTag) {
      if (src[i]==='>') { out+=tok('p','>'); i++; inTag=false; continue; }
      if (src[i]==='"') { const v=rest.match(/^"[^"]*"?/)[0]; out+=tok('s',v); i+=v.length; continue; }
      if (src[i]==='=') { out+=tok('p','='); i++; continue; }
      const a=rest.match(/^[^\s="<>]+/); if (a) { out+=tok('a',a[0]); i+=a[0].length; continue; }
      out+=escapeCode(src[i]); i++; continue;
    }
    const text=rest.match(/^[^<]+/)[0]; out+=tok('x',text); i+=text.length;
  }
  return out;
}
function visibleLines() { return matchMedia?.('(max-width: 700px)').matches?5:7; }
function renderEditor(now) {
  if (!editorCode) return;
  const shown=lines.slice(-visibleLines());
  // Only the most recently started line types; the others show in full, so there is one caret.
  const active=shown.reduce((a,l)=>l.start>(a?.start??-Infinity)?l:a,null);
  const html=shown.map((l,i)=>{
    const n=l===active?Math.min(l.text.length,Math.floor((now-l.start)/TYPE_MS)):l.text.length, typing=n<l.text.length;
    return `<span class="ln ${l.kind}${l.done?' done':''}">${'  '.repeat(l.depth)}${/^(open|close|node)$/.test(l.kind)?highlight(l.text.slice(0,n)):escapeCode(l.text.slice(0,n))}${l===active?'<i class="caret"></i>':''}</span>`;
  }).join('');
  if (html!==lastCode) { editorCode.innerHTML=html; lastCode=html; }
  // In the editor only the text caret moves with the typing.
}
function renderSelect(task) {
  if (!selectBox) return;
  selectBox.classList.toggle('is-on',!!task);
  if (!task) return;
  const r=task.el.getBoundingClientRect(), {tag,cls}=describe(task.el);
  Object.assign(selectBox.style,{left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`});
  const label=`${tag}${cls?'.'+cls:''}  ${Math.round(r.width)} × ${Math.round(r.height)}`;
  if (label!==selectLabel) { selectBox.querySelector('b').textContent=label; selectLabel=label; }
}
function click(cursor) {
  cursor.querySelector('.build-click')?.animate?.([{opacity:.8,transform:'scale(.3)'},{opacity:0,transform:'scale(2)'}],{duration:230});
  // A real click briefly presses the pointer down.
  cursor.classList.add('is-pressing'); setTimeout(()=>cursor.classList.remove('is-pressing'),120);
}
// Human-like motion helpers: eased travel on a slight curve, and slowing into corners.
const smooth=t=>t*t*(3-2*t);
const APPROACH=.24;
function reach(from,to,t,bend) {
  const e=smooth(t), dx=to.x-from.x, dy=to.y-from.y, len=Math.hypot(dx,dy)||1, off=Math.sin(Math.PI*e)*Math.min(bend,len*.25);
  return {x:from.x+dx*e-dy/len*off, y:from.y+dy*e+dx/len*off};
}
function cornerEase(r,p) {
  const per=2*(r.width+r.height)||1, stops=[0,r.width/per,(r.width+r.height)/per,(2*r.width+r.height)/per,1];
  for (let k=0;k<4;k++) if (p<=stops[k+1]) { const a=stops[k],b=stops[k+1]; return a+(b-a)*smooth(b>a?(p-a)/(b-a):1); }
  return 1;
}
function begin(el,phase,now) {
  // Bigger blocks take longer, so the hand keeps a believable speed.
  const box=el.getBoundingClientRect?.()||{width:0,height:0}, size=phase===0?box.width+box.height:box.width;
  const dur=durations[phase]*clamp(Math.sqrt((size||0)/900),1,1.35);
  slots[phase]={el,start:now,dur,from:positions.get(cursors[phase])||null,clicked:false};
  const {tag,cls}=describe(el);
  if (phase===0) el.__treeLine=treeNode(el,now);
  const line=el.__treeLine;
  if (line&&phase===1) { const words=(el.textContent||'').replace(/\s+/g,' ').trim(); setText(line,`${openTag(el)}${words.slice(0,28)}${words.length>28?'…':''}</${tag}>`,now); }
  if (line&&phase===2) line.done=true;
  if (phase===1) { el.classList.remove('build-pending'); el.classList.add('build-draft'); el.style.setProperty('--write-progress','0%'); }
  if (phase===2) {
    el.classList.remove('build-draft'); el.style.removeProperty('--write-progress'); el.classList.add('build-paint'); el.style.setProperty('--draft-gray','1');
    // The swatch uses the current theme's actual accent token, not a fixed cursor color.
    cursors[2].style.setProperty('--paint-color',getComputedStyle(el).getPropertyValue('--accent').trim());
  }
}
function advance(now) {
  // Work backwards so a completed stage can pass its element to the next worker immediately.
  for (let phase=2;phase>=0;phase--) {
    const task=slots[phase]; if (!task) continue;
    if (built.has(task.el.dataset.buildKey)) { slots[phase]=null; continue; }
    if (!isActive(task.el)) { slots[phase]=null; continue; }
    if (!visible(task.el)) { reveal(task.el); save(); slots[phase]=null; continue; }
    if (now-task.start<(task.dur||durations[phase])) continue;
    if (phase===2) {
      // The finished block settles into place, like a component dropped into the layout.
      task.el.animate?.([{transform:'translateY(5px) scale(.992)'},{transform:'none'}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});
      reveal(task.el); save(); slots[phase]=null;
    }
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
    const el=task.el,r=el.getBoundingClientRect(),raw=clamp((now-task.start)/(task.dur||durations[i]),0,1);
    // The first part of each job is the hand travelling to the block; the rest is the work itself.
    const p=clamp((raw-APPROACH)/(1-APPROACH),0,1), radius=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0;
    let at;
    if (i===0) {
      const outline=traceRectangle(r,cornerEase(r,p),radius);
      if (p>0) paths.push(outline.path);
      at=outline;
    } else if (i===1) {
      paths.push(traceRectangle(r,1,radius).path);
      el.style.setProperty('--write-progress',`${p*100}%`);
      const e=smooth(p), across=document.documentElement.dir==='rtl'?1-e:e;
      at={x:r.left+Math.min(16,r.width/4)+across*Math.max(0,r.width-32),y:clamp(r.top+18+Math.sin(p*Math.PI*6)*1.5,8,innerHeight-30)};
    } else {
      // Color is applied progressively while the brush sweeps over the block in back-and-forth strokes.
      el.style.setProperty('--draft-gray',String(1-p));
      const strokes=3, k=p*strokes, local=k-Math.floor(k), down=Math.floor(k)%2===0?local:1-local;
      const top=clamp(r.top+14,8,innerHeight-30), bottom=clamp(r.bottom-14,top,innerHeight-30);
      at={x:r.left+Math.min(12,r.width/4)+p*Math.max(0,r.width-24),y:top+smooth(down)*(bottom-top)};
    }
    if (raw<APPROACH&&task.from) at=reach(task.from,i===0?traceRectangle(r,0,radius):at,raw/APPROACH,40);
    else if (!task.clicked) { task.clicked=true; click(cursor); }
    position(cursor,at.x,at.y);
  });
  trace.setAttribute('d',paths.join(' '));
  renderSelect(slots[0]); renderEditor(now);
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
  // Close the open tags and report success in the editor before it slides away.
  if (editorCode) { while (openChain.length) { const n=openChain.pop(); lines.push({depth:openChain.length,text:`</${describe(n).tag}>`,kind:'close',start:-1e9}); }
    lines.push({depth:0,text:'✓ build complete',kind:'ok',start:-1e9}); renderEditor(performance.now?.()??1e12); }
  const token=generation; stage.classList.add('build-ending');
  await sleep(timings.open); if(token!==generation)return;
  // Each worker waves, clicks once, then glides out through the edge it came in from.
  cursors.forEach((c,i)=>{
    const from=c.getBoundingClientRect(), at=`translate3d(${from.left}px,${from.top}px,0)`, out=edgePoint(i);
    const mid={x:(from.left+out.x)/2,y:Math.min(from.top,out.y)-[60,20,60][i]};
    c.animate([
      {transform:`${at} rotate(0deg)`},
      {transform:`${at} rotate(-22deg)`,offset:.1},
      {transform:`${at} rotate(18deg)`,offset:.2},
      {transform:`${at} rotate(0deg) scale(1.1)`,offset:.28},
      {transform:`translate3d(${mid.x}px,${mid.y}px,0) rotate(${[-20,0,20][i]}deg)`,offset:.65},
      {transform:`translate3d(${out.x}px,${out.y}px,0) rotate(${[-30,0,30][i]}deg)`}
    ],{duration:timings.exit,delay:i*70,easing:'ease-in-out',fill:'forwards'});
    setTimeout(()=>click(c),i*70+170);
  });
  const k=keyboard.getBoundingClientRect();
  keyboard.animate([{transform:'translate(0,0)'},{transform:`translate(0,${innerHeight-k.top+40}px)`}],{duration:timings.exit-80,delay:260,easing:'ease-in',fill:'forwards'});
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
  if(skipped||motion.matches||!('animate'in Element.prototype)){targets=allTargets.filter(isActive);skip();return;}
  if(finished){targets=allTargets.filter(isActive);markAll();return;}
  // The first build covers everything, including the collapsed project details.
  document.querySelectorAll?.('details.card-disclosure:not([open])').forEach(d=>{d.dataset.buildOpened='';d.open=true;});
  targets=allTargets.filter(isActive);
  stage=createBuildStage(document.documentElement.lang);cursors=[...stage.querySelectorAll('[data-cursor]')];keyboard=stage.querySelector('.build-keyboard');door=stage.querySelector('.build-door');trace=stage.querySelector('.build-trace path');
  stage.querySelector('.build-skip').addEventListener('click',skip);
  editorCode=stage.querySelector('.build-editor-code')||null; selectBox=stage.querySelector('.build-select')||null; lines=[{depth:0,text:'$ npm run build',kind:'cmd',start:-1e9}]; openChain=[]; lastCode=''; selectLabel='';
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
