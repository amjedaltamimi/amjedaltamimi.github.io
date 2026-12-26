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
export const timings = { draw: 190, write: 150, paint: 160, exit: 420, close: 120, open: 60, emerge: 260, settle: 30, rest: 480 };
const durations = [timings.draw,timings.write,timings.paint];
// Nobody waits longer than this for the page: a slow device shows whatever is left at once.
export const BUILD_LIMIT = 3200;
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
// Hand physics for free travel: the pointer is a small mass on a damped spring, so it speeds up,
// carries momentum, slows into the target with a slight settle, and never teleports.
const velocities=new WeakMap();
const SPRING={w:19,z:.86}, MAX_SPEED=1800;
function park(cursor,i,dt=1/60) {
  const to=destination(i), from=positions.get(cursor)||to;
  cursor.classList.toggle('is-compact',to.compact);
  const v=velocities.get(cursor)||{x:0,y:0}, {w,z}=SPRING;
  v.x+=(w*w*(to.x-from.x)-2*z*w*v.x)*dt; v.y+=(w*w*(to.y-from.y)-2*z*w*v.y)*dt;
  const speed=Math.hypot(v.x,v.y); if (speed>MAX_SPEED) { v.x*=MAX_SPEED/speed; v.y*=MAX_SPEED/speed; }
  let x=from.x+v.x*dt, y=from.y+v.y*dt;
  // At rest it sits exactly on the dock point.
  if (Math.hypot(to.x-x,to.y-y)<.4&&Math.hypot(v.x,v.y)<8) { x=to.x; y=to.y; v.x=v.y=0; }
  velocities.set(cursor,v); position(cursor,x,y);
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
const ease=p=>p*p*p*(10-15*p+6*p*p);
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
  const travel=timings.open+timings.emerge+110;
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
const TYPE_MS=4, LANDMARKS=/^(header|main|section|footer|article|ul|ol|details|nav)$/, VOID=/^(img|br|hr|input|meta|link|source)$/;
const ATTRS=['id','class','href','src','alt','role','type','aria-label','aria-labelledby','lang','dir','download'];
const clip=(v,n)=>v.length>n?v.slice(0,n-1)+'…':v;
let lineNo=0, typeEnd=0;
// The element's real attributes, minus the build's own classes, as they would appear in the file.
function attrsOf(el) {
  const out=[];
  for (const name of ATTRS) {
    let v=el.getAttribute?.(name); if (v==null) continue;
    if (name==='class') { v=v.split(/\s+/).filter(c=>c&&!/^(build-|sr|is-|js-)/.test(c)).join(' '); if (!v) continue; }
    out.push(v===''?name:`${name}="${clip(v,34)}"`); if (out.length===3) break;
  }
  return out.length?' '+out.join(' '):'';
}
function openTag(el) { return `<${describe(el).tag}${attrsOf(el)}>`; }
const textOf=(el,n)=>clip((el.textContent||'').replace(/\s+/g,' ').trim(),n);
function inlineLine(el) { const {tag}=describe(el); return VOID.test(tag)?openTag(el):`${openTag(el)}${textOf(el,40)}</${tag}>`; }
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
  // Lines are typed one after another; if typing falls far behind the hands, it catches up.
  const start=Math.max(now,Math.min(typeEnd,now+250));
  const line={depth:depth+1,text,kind,start,no:++lineNo}; lines.push(line);
  typeEnd=start+text.length*TYPE_MS;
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
  const shown=lines.filter(l=>l.start<=now).slice(-visibleLines());
  // Only the most recently started line types; the others show in full, so there is one caret.
  const active=shown.reduce((a,l)=>l.start>(a?.start??-Infinity)?l:a,null);
  const html=shown.map((l,i)=>{
    const n=l===active?Math.min(l.text.length,Math.floor((now-l.start)/TYPE_MS)):l.text.length, typing=n<l.text.length;
    return `<span class="ln ${l.kind}${l.done?' done':''}"><em class="gutter">${l.no??''}</em>${'  '.repeat(l.depth)}${highlight(l.text.slice(0,n))}${l===active?'<i class="caret"></i>':''}</span>`;
  }).join('');
  if (html!==lastCode) { editorCode.innerHTML=html; lastCode=html; }
  // In the editor only the text caret moves with the typing.
}
function renderSelect(task) {
  if (!selectBox) return;
  selectBox.classList.toggle('is-on',!!task);
  if (!task) return;
  const r=boxOf(task.els), {tag,cls}=describe(task.els.length>1?task.el.parentElement:task.el);
  Object.assign(selectBox.style,{left:`${r.left}px`,top:`${r.top}px`,width:`${r.width}px`,height:`${r.height}px`});
  const label=`${tag}${cls?'.'+cls:''}  ${Math.round(r.width)} × ${Math.round(r.height)}`;
  if (label!==selectLabel) { selectBox.querySelector('b').textContent=label; selectLabel=label; }
}
function click(cursor) {
  cursor.querySelector('.build-click')?.animate?.([{opacity:.8,transform:'scale(.3)'},{opacity:0,transform:'scale(2)'}],{duration:230});
  // A real click briefly presses the pointer down.
  cursor.classList.add('is-pressing'); setTimeout(()=>cursor.classList.remove('is-pressing'),120);
}
// Human-like motion helpers. Reaching follows the minimum-jerk profile measured in human arm
// movements (bell-shaped speed), on a slight curve; long reaches overshoot a little and then make
// a small corrective movement, as people do when aiming a mouse.
const smooth=t=>t*t*(3-2*t);
const minJerk=t=>t*t*t*(10-15*t+6*t*t);
const APPROACH=.24;
function reach(from,to,t,bend) {
  const dx=to.x-from.x, dy=to.y-from.y, len=Math.hypot(dx,dy)||1, ux=dx/len, uy=dy/len;
  const over=Math.min(len*.045,9), split=over>1.5?.78:1;
  if (t<split) {
    const e=minJerk(t/split), off=Math.sin(Math.PI*e)*Math.min(bend,len*.2);
    const end={x:to.x+ux*over*(split<1), y:to.y+uy*over*(split<1)};
    return {x:from.x+(end.x-from.x)*e-uy*off, y:from.y+(end.y-from.y)*e+ux*off};
  }
  const e=minJerk((t-split)/(1-split));
  return {x:to.x+ux*over*(1-e), y:to.y+uy*over*(1-e)};
}
// The pointer leans a few degrees into fast sideways moves and straightens when it stops.
const leans=new WeakMap();
function lean(cursor,prev,dt) {
  const at=positions.get(cursor); if (!prev||!at) return;
  const vx=(at.x-prev.x)/dt, target=clamp(vx/320,-7,7);
  const angle=(leans.get(cursor)||0)*.8+target*.2; leans.set(cursor,Math.abs(angle)<.05?0:angle);
  if (Math.abs(angle)>=.5) cursor.style.transform+=` rotate(${angle.toFixed(1)}deg)`;
}
let lastFrame=null;
// Where each worker's hand is at work progress p (0..1) on a block's rectangle r.
// Draw: press on one corner and drag to the opposite one, the box growing behind the pointer.
function workPoint(i,r,p,radius=0) {
  const left=r.left||0, top=r.top||0, w=r.width||0, h=r.height||0, rtl=document.documentElement.dir==='rtl';
  if (i===0) {
    const s={x:rtl?left+w:left,y:top}, e={x:rtl?left:left+w,y:top+h}, k=minJerk(p);
    const dx=e.x-s.x, dy=e.y-s.y, len=Math.hypot(dx,dy)||1, bow=Math.sin(Math.PI*k)*Math.min(14,len*.02);
    const at={x:s.x+dx*k-dy/len*bow, y:s.y+dy*k+dx/len*bow};
    const box={left:Math.min(s.x,at.x),top:Math.min(s.y,at.y),width:Math.max(1,Math.abs(at.x-s.x)),height:Math.max(1,Math.abs(at.y-s.y))};
    return {at, path:p>0?traceRectangle(box,1,Math.min(radius,box.width/2,box.height/2)).path:''};
  }
  if (i===1) {
    const e=smooth(p), across=rtl?1-e:e;
    return {at:{x:left+Math.min(16,w/4)+across*Math.max(0,w-32),y:clamp(top+18+Math.sin(p*Math.PI*6)*1.5,8,innerHeight-30)}};
  }
  // Paint: back-and-forth strokes while sweeping across the block.
  const strokes=3, k=p*strokes, local=k-Math.floor(k), down=Math.floor(k)%2===0?local:1-local;
  const t=clamp(top+14,8,innerHeight-30), b=clamp(top+h-14,t,innerHeight-30);
  return {at:{x:left+Math.min(12,w/4)+p*Math.max(0,w-24),y:t+smooth(down)*(b-t)}};
}
// Neighbouring blocks inside one container are built as a single piece: one box is drawn around
// them, then they are written and painted together. Fewer trips, at the same hand speed.
function boxOf(els) {
  if (els.length===1) return els[0].getBoundingClientRect();
  const rs=els.map(el=>el.getBoundingClientRect());
  const left=Math.min(...rs.map(r=>r.left)), top=Math.min(...rs.map(r=>r.top)), right=Math.max(...rs.map(r=>r.right)), bottom=Math.max(...rs.map(r=>r.bottom));
  return {left,top,right,bottom,width:right-left,height:bottom-top};
}
function batchFrom(first) {
  const els=[first];
  if (!first.parentElement) return els;
  for (const el of queue.slice(queue.indexOf(first)+1)) {
    if (els.length===4||el.parentElement!==first.parentElement||!visible(el)) break;
    if (boxOf([...els,el]).height>innerHeight*.6) break;
    els.push(el);
  }
  return els;
}
function begin(els,phase,now) {
  const el=els[0], box=boxOf(els), from=positions.get(cursors[phase])||null;
  // Fitts's law: aimed mouse movements take longer with the log of the distance to the target.
  const start=workPoint(phase,box,0).at, dist=from?Math.hypot(start.x-from.x,start.y-from.y):0;
  const appr=from&&dist>2?clamp(40+28*Math.log2(dist/30+1),60,190):0;
  // Bigger blocks take longer to work on, so the hand keeps a believable speed.
  const scale=phase===0?clamp(Math.sqrt(Math.hypot(box.width||0,box.height||0)/700),.6,1.4):clamp(Math.sqrt((box.width||0)/900),.6,1.3);
  const work=durations[phase]*(1-APPROACH)*scale;
  const radius=els.length>1?10:parseFloat(getComputedStyle(el).borderTopLeftRadius)||0;
  slots[phase]={el,els,radius,start:now,appr,work,dur:appr+work,from,clicked:false};
  els.forEach(item=>prepare(item,phase,now));
}
// Move one block into the given phase, and show that step in the editor.
function prepare(el,phase,now) {
  const {tag}=describe(el);
  if (phase===0) el.__treeLine=treeNode(el,now);
  const line=el.__treeLine;
  if (line&&phase===1) {
    // A leaf gets its text inline; a container types its first real children, then closes.
    const kids=[...(el.children||[])].filter(k=>!k.matches?.('details,[data-reveal]'));
    if (!kids.length) setText(line,inlineLine(el),now);
    else { kids.slice(0,3).forEach(k=>addLine(line.depth,inlineLine(k),'node',now)); if (LANDMARKS.test(tag)&&el.querySelector?.('[data-reveal]')) openChain.push(el);
      else if (!VOID.test(tag)) addLine(line.depth-1,`</${tag}>`,'close',now); }
  }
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
    // Blocks finished another way (keyboard focus, a closed panel, scrolled away) leave the batch.
    task.els=task.els.filter(el=>{
      if (built.has(el.dataset.buildKey)||!isActive(el)) return false;
      if (visible(el)) return true;
      reveal(el); save(); return false;
    });
    if (!task.els.length) { slots[phase]=null; continue; }
    task.el=task.els[0];
    if (now-task.start<(task.dur||durations[phase])) continue;
    if (phase===2) {
      // The finished block settles into place, like a component dropped into the layout.
      task.els.forEach(el=>{
        el.animate?.([{transform:'translateY(5px) scale(.992)'},{transform:'none'}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'});
        reveal(el);
      });
      save(); slots[phase]=null;
    }
    else if (!slots[phase+1]) { slots[phase]=null; begin(task.els,phase+1,now); }
  }
  if (!slots[0]) {
    queue=queue.filter(el=>!built.has(el.dataset.buildKey)&&isActive(el));
    // Blocks on screen are built by the workers first, wherever the visitor has scrolled.
    const next=queue.find(visible);
    if (next) { const els=batchFrom(next); queue=queue.filter(el=>!els.includes(el)); begin(els,0,now); }
    // Nothing left on screen: finish the rest of the page so no scrolling is needed.
    else if (queue.length) { queue.forEach(reveal); queue=[]; save(); }
  }
}
function drawFrame(now) {
  placeKeyboard();
  const dt=clamp((now-(lastFrame??now-16))/1000,.001,.034); lastFrame=now;
  let paths=[];
  slots.forEach((task,i)=>{
    const cursor=cursors[i], prev={...positions.get(cursor)}; cursor.classList.toggle('is-idle',!task);
    if (!task) { park(cursor,i,dt); return lean(cursor,prev,dt); }
    const {els,radius}=task,r=boxOf(els),t=now-task.start;
    // First the hand travels to the block (Fitts timing), then it does the work itself.
    const p=clamp((t-task.appr)/task.work,0,1);
    let {at,path}=workPoint(i,r,p,radius);
    if (path) paths.push(path);
    if (i===1) { paths.push(traceRectangle(r,1,radius).path); els.forEach(el=>el.style.setProperty('--write-progress',`${p*100}%`)); }
    // Color is applied progressively while the brush sweeps over the block.
    if (i===2) els.forEach(el=>el.style.setProperty('--draft-gray',String(1-p)));
    if (t<task.appr&&task.from) at=reach(task.from,workPoint(i,r,0,radius).at,t/task.appr,40);
    else if (!task.clicked) { task.clicked=true; click(cursor); }
    position(cursor,at.x,at.y); lean(cursor,prev,dt);
    // Work motion is scripted; hand the measured speed to the spring so leaving the job is continuous.
    velocities.set(cursor,{x:(at.x-(prev.x??at.x))/dt,y:(at.y-(prev.y??at.y))/dt});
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
  if (now-introStart>BUILD_LIMIT) { slots.forEach(task=>task?.els.forEach(reveal)); slots=[null,null,null]; queue.forEach(reveal); queue=[]; save(); }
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
  if (editorCode) { typeEnd=0; while (openChain.length) { const n=openChain.pop(); addLine(openChain.length,`</${describe(n).tag}>`,'close',-1e9); }
    addLine(-1,'</body>','close',-1e9); addLine(-1,'</html>','close',-1e9); renderEditor(performance.now?.()??1e12); }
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
  keyboard.animate([{transform:'translate(0,0)'},{transform:`translate(0,${innerHeight-k.top+40}px)`}],{duration:timings.exit-120,delay:120,easing:'ease-in',fill:'forwards'});
  await sleep(timings.exit+170);if(token!==generation)return;
  stage.classList.add('build-closed');await sleep(timings.close+100);if(token!==generation)return;
  finished=true;ending=false;save();clearStage();
}
// The head script hides blocks before first paint; once the build owns them, lift that cover.
const liftBoot=()=>document.documentElement.classList?.remove('build-boot');
export function initializeAnimations({reset=false}={}) {
  try { return setup(reset); } finally { liftBoot(); }
}
function setup(reset) {
  clearStage(); lastFrame=null;ending=false;introStart=null;opening=true;
  if(reset){resetStorage();built.clear();finished=false;skipped=false;}
  const allTargets=[...document.querySelectorAll('[data-reveal]')];
  const counts=new Map();
  for(const el of allTargets){const section=el.closest('section');const group=section?.id||(section?.classList.contains('hero')?'hero':el.closest('header')?'header':el.closest('footer')?'footer':'archive');const i=counts.get(group)||0;counts.set(group,i+1);el.dataset.buildKey=`${group}:${i}`;}
  if(skipped||motion.matches||!('animate'in Element.prototype)){targets=allTargets.filter(isActive);skip();return;}
  // The cover was already lifted because the connection is slow: keep the page that is showing.
  if(document.documentElement.dataset?.buildLate!=null){delete document.documentElement.dataset.buildLate;finished=true;}
  if(finished){targets=allTargets.filter(isActive);markAll();return;}
  // The first build covers everything, including the collapsed project details.
  document.querySelectorAll?.('details.card-disclosure:not([open])').forEach(d=>{d.dataset.buildOpened='';d.open=true;});
  targets=allTargets.filter(isActive);
  stage=createBuildStage(document.documentElement.lang);cursors=[...stage.querySelectorAll('[data-cursor]')];keyboard=stage.querySelector('.build-keyboard');door=stage.querySelector('.build-door');trace=stage.querySelector('.build-trace path');
  stage.querySelector('.build-skip').addEventListener('click',skip);
  editorCode=stage.querySelector('.build-editor-code')||null; selectBox=stage.querySelector('.build-select')||null; lineNo=0; typeEnd=0; lines=[]; const lang=document.documentElement.lang||'en'; addLine(-1,'<!DOCTYPE html>','open',-1e9); addLine(-1,`<html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}">`,'open',-1e9); addLine(-1,'<body>','open',-1e9); openChain=[]; lastCode=''; selectLabel='';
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
// Keyboard focus reveals its block at once; focus restored after a mouse click does not.
document.addEventListener('focusin',event=>{if(event.target.matches?.(':focus-visible')===false)return;const el=event.target.closest?.('[data-reveal]');if(el&&!built.has(el.dataset.buildKey)){reveal(el);save();}});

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
    slots.forEach(task=>{if(task)task.els=task.els.filter(item=>item!==el);});
    slots=slots.map(task=>task?.els.length?task:null);
    slots.forEach(task=>{if(task)task.el=task.els[0];});
    el.classList.remove('build-pending','build-draft','build-paint');
    el.style.removeProperty('--draft-gray');
    el.style.removeProperty('--write-progress');
    return;
  }
  if (built.has(el.dataset.buildKey)) return;
  // Panels the build opened itself are already queued; only a visitor's click needs this path.
  if (details.dataset.buildOpened!=null&&stage&&!ending) return;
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
