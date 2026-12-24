import type { Vector3 } from "three";
import type { Refuge } from "./reefCommunity";
import type { Occupant } from "./seabedEcology";

// Paths run in local coordinates relative to the actual mouth of a crevice.
const smooth=(p:number)=>p*p*(3-2*p);
function inShelter(r:Refuge,x:number,y:number,z:number,v:Vector3){
  const c=r.home;
  const u=c.x+(c.cos*x+c.sin*z)*c.size,w=c.z+(c.cos*z-c.sin*x)*c.size;
  return v.set(u,c.floor(u,w)+y*c.size,w);
}

export function creep(m:Occupant,r:Refuge,t:number,v:Vector3) {
  const angle=t*.57+m.phase;
  const p=(1+r.offset+t/r.period+.048*Math.sin(angle))%1;
  const exposed=smooth(Math.max(0,Math.min(1,p/.30,(.79-p)/.123)));
  const step=Math.sin(2.1*t+m.phase);
  const z=-.284+(.31+r.reach)*exposed+.014*step;
  const x=(.035+.092*exposed)*Math.sin(angle*1.34)+.023*r.side;
  const hop=m.kind==="shrimp"?.046+.051*Math.pow(Math.max(0,step),6):.001;
  return inShelter(r,x,hop,z,v);
}

export function forage(m:Occupant,r:Refuge,t:number,v:Vector3,pose?:{pitch:number}) {
  const wobble=.52*t+m.phase;
  const p=(1+r.offset+t/r.period+.042*Math.sin(wobble))%1;
  const k=p<.5?4.2:-8.2;
  const u=Math.max(0,Math.min(1,(p<.5?p:p-.825)*k));
  const f=smooth(u);
  const df=6*u*(1-u)*k*(1/r.period+.02184*Math.cos(wobble));
  const a=t*1.93+m.phase, b=t*1.34+r.offset*2*Math.PI;
  const bank=f*f;
  const x=.102*Math.sin(a)+bank*(r.side+.275*Math.sin(b));
  const z=-.19+r.reach*f+.067*Math.cos(a)+.126*Math.cos(b)*bank;
  const y=.302+.027*Math.sin(a)+bank*(r.lift+.127*Math.cos(b));
  inShelter(r,x,y,z,v);
  // Keep the belly clear on the sloping sand outside the colony.
  if(z>.52){
    const limit=r.home.floor(v.x,v.z)+m.size*.51;
    const clearance=v.y-limit;
    const blend=m.size*.48;
    if(clearance<blend)v.y=clearance<=-blend?limit:limit+(clearance+blend)**2/(4*blend);
  }
  // Local +X is the snout. Align to the analytic tangent, including the
  // steep part of a dart. Tracking and selection reuse the same clock.
  const dx=.19686*Math.cos(a)+2*f*df*(r.side+.275*Math.sin(b))+.3685*bank*Math.cos(b);
  const dz=r.reach*df-.12931*Math.sin(a)+.252*f*df*Math.cos(b)-.16884*bank*Math.sin(b);
  const dy=.05211*Math.cos(a)+2*f*df*(r.lift+.127*Math.cos(b))-.17018*bank*Math.sin(b);
  if(pose)pose.pitch=Math.max(-.62,Math.min(.62,Math.atan2(dy,Math.hypot(dx,dz))));
  return r.home.yaw+Math.atan2(-dz,dx);
}
