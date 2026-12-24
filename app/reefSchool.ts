import { finishStage } from "./finishStage";
import type { Vector3 } from "three";
import type { Occupant, Outcrop } from "./seabedEcology";

export type ReefPath = {points:Float64Array; guide:boolean; speed:number; offset:number; lane:number; drift:number};
const tau=Math.PI*2, samples=96;

// Cache the highest living surface under the feeding routes once, while
// settling the reef. This includes growth on the lip of each grotto.
export function feedingTracks(...args:Parameters<typeof stageFeedingTracks>){
  return finishStage(stageFeedingTracks(...args));
}

export function* stageFeedingTracks(site:Outcrop,surface:(x:number,z:number)=>number){
  const routes:Float64Array[]=[];
  for(const [cx,cz,rx,rz,twist] of [
    [.006,.149,.079,.037,.022],[-.038,.099,.074,.049,-.018],
    [.075,.108,.063,.046,.033],[.013,.027,.065,.089,.024],
    [-.142,.118,.049,.08,-.028],[.177,.085,.034,.082,.025],
  ]) {
    yield;
    // Eliminate colonies outside this route's maximum excursion before
    // testing its individual points. Retain the original colony order.
    const nearby=site.residents.filter(m=>{
      const r=.009+.52*m.size;
      return !m.refuge && Math.abs(m.x-site.x-cx)<=rx+.012+r
        && Math.abs(m.z-site.z-cz)<=rz+Math.abs(twist)+.001+r;
    });
    const points=new Float64Array(samples*3);
    for(let i=0;i<samples;i++) {
      if(i===samples/2)yield;
      const a=i*tau/samples;
      const x=cx+rx*Math.cos(a)+.011*Math.sin(a*3);
      const z=cz+rz*Math.sin(a)+twist*Math.cos(a);
      let y=site.y+surface(x,z);
      for(const m of nearby) {
        const dx=m.x-site.x-x,dz=m.z-site.z-z;
        const r=.009+.52*m.size;
        if(dx*dx+dz*dz>r*r)continue;
        const top=m.kind==="table"?.55:m.kind==="boulder"?.66:m.kind==="staghorn"?.82:1;
        y=Math.max(y,m.y+m.size*top);
      }
      points[3*i]=site.x+x;
      points[3*i+1]=y+.009;
      points[3*i+2]=site.z+z;
    }
    // Start climbing before a shoulder. Project its envelope both ways
    // along the track so a dart never runs straight up a rock face.
    for(const dir of [-1,1])for(let i=0;i<samples*2;i++){
      const a=3*((samples*2+dir*i)%samples),b=(a+samples*3-3*dir)%(samples*3);
      const gap=Math.hypot(points[a]-points[b],points[a+2]-points[b+2]);
      points[a+1]=Math.max(points[a+1],points[b+1]-.78*gap);
    }
    routes.push(points);
  }
  return routes;
}

// Catmull–Rom position and tangent. No per-fish temporaries in the frame loop.
function coordinate(p:Float64Array,i:number,u:number,tangent=false) {
  const a=p[(i+p.length-3)%p.length],b=p[i],c=p[(i+3)%p.length],d=p[(i+6)%p.length];
  const q=c-a,r=2*a-5*b+4*c-d,s=3*(b-c)+d-a;
  return tangent?.5*(q+u*(2*r+3*s*u)):b+.5*u*(q+u*(r+u*s));
}
export function schooling(m:Occupant,path:ReefPath,t:number,v:Vector3,pose?:{pitch:number}) {
  const {points,speed,offset,lane,drift}=path;
  // A pulse travels down the shoal. Neighbors accelerate in succession.
  const a=t*speed+offset;
  const phase=(a+.157*Math.sin(4*a)+.048*Math.sin(7*a)+.015*Math.sin(m.phase+t*1.7))/tau;
  const cursor=(phase-Math.floor(phase))*samples;
  const i=3*Math.floor(cursor),u=cursor-Math.floor(cursor);
  const dx=coordinate(points,i,u,true),dy=coordinate(points,i+1,u,true),dz=coordinate(points,i+2,u,true);
  const length=Math.max(.00001,Math.hypot(dx,dz));
  const shift=lane+.001*Math.sin(2.35*t+m.phase);
  v.set(coordinate(points,i,u)+shift*dz/length,
        coordinate(points,i+1,u)+drift+.0019*Math.sin(m.phase+t*2),
        coordinate(points,i+2,u)-shift*dx/length);
  if(pose)pose.pitch=Math.atan2(dy,length)*Math.sign(speed);
  return Math.atan2(-dz*speed,dx*speed);
}
