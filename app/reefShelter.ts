import { finishStage } from "./finishStage";
import type { Occupant, Outcrop } from "./seabedEcology";

// A usable space between the holdfasts of two *existing* colonies. There
// is no corresponding mesh: either flank can be a plate, a branching head
// or an encrusted lobe. The growth on the two sides need not meet overhead.
export type Crevice = {
  x:number; y:number; z:number; size:number; yaw:number;
  sin:number; cos:number;
  left:Occupant; right:Occupant;
  floor:(x:number,z:number)=>number;
};

function footprint(m:Occupant) {
  switch(m.kind){
    case "boulder": return .43*m.size;
    case "staghorn": return .235*m.size;
    case "table": return .162*m.size;
    case "fan": case "whip": return .14*m.size;
    default: return .32*m.size;
  }
}

// Look for a narrow waist with shade on the inside and an escape into
// clear water on the outside. This runs once after settlement. It never
// moves, excavates, masks or inserts a coral to make a space fit.
export function interstices(...args:Parameters<typeof stageInterstices>) {
  return finishStage(stageInterstices(...args));
}

export function* stageInterstices(ledge:Outcrop, floor:Crevice["floor"],limit:number, nursery:boolean) {
  if(limit<=0)return [];
  const roots:Occupant[]=[];
  for(const m of ledge.residents) {
    if(m.y>floor(m.x,m.z)+m.size*.19 || m.size<.006)continue;
    roots.push(m);
  }
  const radii=new Float32Array(roots.length);
  const bases:number[]=[];
  for(let i=0;i<roots.length;i++) {
    const m=roots[i];
    radii[i]=footprint(m);
    if(m.size>=.012 && !m.stand && !m.lookout && (!nursery || m.z>ledge.z-.135))bases.push(i);
  }
  const candidates:(Crevice & {score:number})[]=[];
  // Only test neighbors that can obstruct a route. These small local
  // lists are scratch storage for placement, never retained per colony.
  const neighbors=new Uint32Array(roots.length);
  for(let ia=0;ia<bases.length;ia++) {
    if(nursery && (ia & 15)===0)yield;
    const i=bases[ia],a=roots[i];
    let count=0;
    for(let k=0;k<roots.length;k++){
      const r=roots[k],limit=.116+radii[k];
      if(Math.abs(r.x-a.x)<limit && Math.abs(r.z-a.z)<limit)neighbors[count++]=k;
    }
    for(let ib=ia+1;ib<bases.length;ib++) {
      const j=bases[ib],b=roots[j];
      const dx=b.x-a.x,dz=b.z-a.z,rr=dx*dx+dz*dz;
      if(rr>.073*.073)continue;
      const d=Math.sqrt(rr);
      const gap=d-radii[i]-radii[j];
      if(gap<.0047 || gap>Math.min(.032,1.1*Math.max(a.size,b.size)))continue;
      const s=(radii[i]+.5*gap)/d;
      const x=a.x+dx*s,z=a.z+dz*s;
      const size=Math.min(.027,gap);
      // Test both normals. A colony in the shallows often has a free
      // channel on just one side. A second colony can shade the other.
      for(let dir=-1;dir<=1;dir+=2) {
        const cos=dir*dx/d,sin=-dir*dz/d;
        let clear=true,shade=0;
        for(let n=0;n<count;n++){
          const k=neighbors[n];
          if(k===i||k===j)continue;
          const c=roots[k],rx=c.x-x,rz=c.z-z;
          const r=radii[k]+.34*size;
          if(Math.abs(rx)>r+size*1.64 || Math.abs(rz)>r+size*1.64)continue;
          const along=rx*sin+rz*cos;
          const cross=rx*cos-rz*sin;
          const edge=along-Math.max(-.36*size,Math.min(along,1.08*size));
          if(edge*edge+cross*cross<r*r){clear=false;break;}
          if(along<0 && Math.abs(cross)<r+.37*size)shade=1;
        }
        if(!clear)continue;
        const score=shade*.51+cos*.65+(nursery?2.3*(z-ledge.z):0)
          +.11*Math.min(3,(a.size+b.size)*.5/size);
        candidates.push({x,z,y:floor(x,z),size,sin,cos,yaw:Math.atan2(sin,cos),
          left:dir===1?a:b,right:dir===1?b:a,floor,score});
      }
    }
  }
  candidates.sort((a,b)=>b.score-a.score);
  const homes:Crevice[]=[];
  // Match claws and carapace to the space instead of putting every
  // resident in the widest channel. Keep a clear view in from the sea.
  if(nursery)for(const width of (roots.some(r=>r.kind==="boulder")?[.021,.009,.007]:[.009,.007])){
    let best=-Infinity,choice:Crevice|undefined;
    for(const c of candidates){
      if(homes.some(h=>(h.x-c.x)**2+(h.z-c.z)**2<.00084))continue;
      const score=c.score-2.4*Math.abs(Math.log(c.size/width));
      if(score>best){choice=c;best=score;}
    }
    if(choice)homes.push(choice);
    if(homes.length===limit)return homes;
  }
  for(const c of candidates){
    if(homes.some(h=>(h.x-c.x)**2+(h.z-c.z)**2<Math.max(.021,(h.size+c.size)*.8)**2))continue;
    homes.push(c);
    if(homes.length===limit)break;
  }
  return homes;
}
