// Follow the exact outline of a DOM rectangle; progress is distance, not time per side.
export function traceRectangle(rect, progress, radius = 0) {
  const x = rect.left, y = rect.top, w = Math.max(1, rect.width), h = Math.max(1, rect.height);
  const r = Math.min(Math.max(0, radius), w / 2, h / 2);
  // Sample rounded corners so both the path and cursor share the same geometry.
  const points = [[x+r,y],[x+w-r,y]];
  for (const [cx,cy,start,end,next] of [
    [x+w-r,y+r,-90,0,[x+w,y+h-r]], [x+w-r,y+h-r,0,90,[x+r,y+h]],
    [x+r,y+h-r,90,180,[x,y+r]], [x+r,y+r,180,270,[x+r,y]]
  ]) {
    for (let i=1;i<=8;i++) { const a=(start+(end-start)*i/8)*Math.PI/180; points.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]); }
    points.push(next);
  }
  const lengths = points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));
  const total = lengths.reduce((a,b)=>a+b,0);
  let remaining = total*Math.max(0,Math.min(1,progress)), tip=points[0], path=`M ${tip[0]} ${tip[1]}`;
  for (let i=0;i<lengths.length;i++) {
    if (!lengths[i]) continue;
    const t=Math.min(1,remaining/lengths[i]);
    tip=[points[i][0]+(points[i+1][0]-points[i][0])*t,points[i][1]+(points[i+1][1]-points[i][1])*t];
    path+=` L ${tip[0]} ${tip[1]}`; remaining-=lengths[i]; if (remaining<=0) break;
  }
  return { path, x:tip[0], y:tip[1] };
}
