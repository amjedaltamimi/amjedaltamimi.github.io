import assert from 'node:assert/strict';
import { traceRectangle } from '../js/build-geometry.js';
import { dockLayout, parkingPoint, interpolate } from '../js/build-parking.js';
for (const [w,h,gutter] of [[320,568,48],[390,800,48],[768,1024,110],[1440,900,128],[844,390,110]]) {
 const bounds={left:16,right:w-gutter};
 const dock=dockLayout(w,h,bounds), [a,b,c]=dock.cursors;
 assert.ok(a.x===b.x && b.x===c.x && a.y<b.y && b.y<c.y);
 assert.ok(a.x-3>=bounds.right && dock.keyboard.x>=bounds.right);
 assert.ok(dock.keyboard.x+dock.keyboard.width<=w && dock.keyboard.y>c.y);
 assert.ok(dock.keyboard.y+dock.keyboard.height<=h);
 assert.deepEqual(interpolate(a,b,1),{x:b.x,y:b.y});
}
assert.ok(parkingPoint(0,1024,800,{left:32,right:976}).compact);
// The same outline path supplies the cursor tip and the traced stroke.
const rect={left:10,top:20,width:100,height:50};
for(const [p,x,y] of [[0,10,20],[1/3,110,20],[.5,110,70],[1,10,20]]){
 const r=traceRectangle(rect,p);assert.ok(Math.abs(r.x-x)<.001);assert.ok(Math.abs(r.y-y)<.001);
}
const rounded=traceRectangle(rect,1,10);assert.ok(Math.abs(rounded.x-20)<.001);assert.ok(Math.abs(rounded.y-20)<.001);
class E {
 constructor(){this.dataset={};this.classes=new Set();this.style={setProperty:(k,v)=>this.style[k]=v,removeProperty:k=>delete this.style[k]};this.classList={add:(...v)=>v.forEach(x=>this.classes.add(x)),remove:(...v)=>v.forEach(x=>this.classes.delete(x)),contains:x=>this.classes.has(x),toggle:(x,on)=>on?this.classes.add(x):this.classes.delete(x)};this.r={left:20,top:150,width:100,height:60,bottom:210};}
 closest(s){return s==='section'?{id:'about'}:null;}getBoundingClientRect(){return this.r;}
 animate(){return {cancel(){}};}setAttribute(k,v){this[k]=v;}addEventListener(n,f){this[n]=f;}remove(){this.removed=true;}
}
let targets=Array.from({length:4},()=>new E()),stage,reduced=false,nav='navigate',raf,now=0;const saved=new Map(),observers=[];
class IO{constructor(fn){this.fn=fn;observers.push(this);}observe(){}unobserve(){}disconnect(){}trigger(es){this.fn(es.map(target=>({target,isIntersecting:true})));}}
function mockStage(){const e=new E(),keys=Array.from({length:28},()=>new E()),keyboard=new E(),door=new E(),button=new E(),path=new E();keyboard.querySelectorAll=s=>keys;const cursors=Array.from({length:3},()=>{const c=new E();c.querySelector=()=>new E();return c;});e.querySelectorAll=()=>cursors;e.querySelector=s=>({'.build-keyboard':keyboard,'.build-door':door,'.build-skip':button,'.build-trace path':path}[s]);e.path=path;e.cursors=cursors;e.button=button;e.keyboard=keyboard;return e;}
Object.assign(globalThis,{Element:E,IntersectionObserver:IO,innerWidth:390,innerHeight:800,requestAnimationFrame:f=>(raf=f,1),cancelAnimationFrame:()=>{raf=null;},performance:{getEntriesByType:()=>[{type:nav}]},getComputedStyle:()=>({borderTopLeftRadius:'10px',getPropertyValue:()=> '#126b58'}),sessionStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)},window:{IntersectionObserver:IO,scrollY:0,matchMedia:()=>({get matches(){return reduced;},addEventListener(){}})},document:{body:{dataset:{page:'home'},append:e=>stage=e},documentElement:{lang:'en',dir:'ltr',scrollHeight:3000},createElement:mockStage,querySelectorAll:()=>targets,addEventListener(){}}});
function step(ms=20){now+=ms;const f=raf;raf=null;f?.(now);}function run(ms){for(let i=0;i<ms;i+=20)step();}
const {initializeAnimations,timings}=await import('../js/animations.js');assert.deepEqual([timings.draw,timings.write,timings.paint],[220,170,190]);initializeAnimations();assert.ok(targets.every(e=>e.classes.has('build-pending')));assert.ok(stage.classes.has('build-opening'));run(400);assert.ok(stage.classes.has('build-opening'));assert.ok(targets.every(e=>e.classes.has('build-pending')));const until=(ok,limit=1500)=>{for(let k=0;k<limit/20&&!ok();k++)step();return ok();};assert.ok(until(()=>!stage.classes.has('build-opening')));assert.ok(until(()=>stage.path.d?.includes('L')));assert.ok(until(()=>targets[0].classes.has('build-draft')));assert.ok(until(()=>targets[0].classes.has('build-paint')));assert.equal(stage.cursors[2].style['--paint-color'],'#126b58');
// Every block is built in order without any scrolling; the workers then rest at the dock.
const built=()=>targets.every(e=>!e.classes.has('build-pending')&&!e.classes.has('build-paint'));for(let k=0;k<300&&!built();k++)run(20);assert.ok(built());for(let k=0;k<100&&!stage.cursors.every(c=>c.classes.has('is-idle'));k++)run(20);assert.ok(stage.cursors.every(c=>c.classes.has('is-idle')&&c.classes.has('is-compact')));const dock=dockLayout(390,800);const docked=()=>[0,1,2].every(i=>stage.cursors[i].style.transform===`translate3d(${dock.cursors[i].x-3}px,${dock.cursors[i].y-2}px,0)`);for(let k=0;k<timings.rest/20&&!docked();k++)step();assert.ok(!stage.classes.has('build-ending'));for(let i=0;i<3;i++)assert.equal(stage.cursors[i].style.transform,`translate3d(${dock.cursors[i].x-3}px,${dock.cursors[i].y-2}px,0)`);assert.equal(stage.keyboard.style.left,`${dock.keyboard.x}px`);assert.equal(stage.keyboard.style.top,`${dock.keyboard.y}px`);
// After resting, the finale plays on its own, still without scrolling.
run(300);assert.ok(stage.classes.has('build-ending'));assert.equal(window.scrollY,0);await new Promise(r=>setTimeout(r,2000));assert.ok(stage.removed);assert.ok(JSON.parse(saved.get('portfolio-build-home')).finished);
// Language changes restart all blocks, even after a previous completed pass.
const old=stage;targets=Array.from({length:4},()=>new E());document.documentElement.lang='ar';initializeAnimations({reset:true});assert.ok(old.removed);assert.ok(targets.every(e=>e.classes.has('build-pending')));assert.ok(!saved.has('portfolio-build-home'));
// Blocks below the fold are completed after the visible ones, with no scroll, then the portal closes.
targets[3].r={left:20,top:2000,width:100,height:60,bottom:2060};run(1600);run(2400);assert.equal(window.scrollY,0);assert.ok(!targets[3].classes.has('build-pending'));run(2000);assert.ok(stage.classes.has('build-ending'));assert.ok(targets.every(e=>!e.classes.has('build-pending')));await new Promise(r=>setTimeout(r,2000));assert.ok(stage.removed);assert.ok(JSON.parse(saved.get('portfolio-build-home')).finished);
window.scrollY=0;initializeAnimations({reset:true});assert.ok(!stage.removed);stage.button.click();assert.ok(stage.removed);nav='reload';const fresh=await import('../js/animations.js?reload');fresh.initializeAnimations();assert.ok(!stage.removed);assert.ok(targets.every(e=>e.classes.has('build-pending')));stage.button.click();assert.ok(stage.removed);
reduced=true;const accessible=await import('../js/animations.js?reduce');accessible.initializeAnimations();assert.ok(targets.every(e=>!e.classes.has('build-pending')));
console.log('Passed: entrance portal, side parking, outline geometry, grayscale draft, paint swatch, full-page pipeline without scrolling, language reset, automatic finale, reload, skip and reduced motion.');
