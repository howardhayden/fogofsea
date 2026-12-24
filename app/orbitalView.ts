import {Vector3} from "three";
import type {OrbitPlan,Track} from "./orbitPlan";
import {seededRandom,stableSeed} from "./viewModel";

const tau=2*Math.PI;
export function eccentricAnomaly(mean:number,e:number){
  // Most moons have low eccentricity. Keep the root bracketed for the
  // comet's much longer ellipse near perihelion.
  const m=mean%tau;
  let lo=m-e,hi=m+e,x=m;
  for(let i=0;i<12;i++){
    const f=x-e*Math.sin(x)-m;
    if(Math.abs(f)<1e-13)break;
    if(f>0)hi=x;else lo=x;
    const step=x-f/(1-e*Math.cos(x));
    x=step<lo||step>hi?(lo+hi)*.5:step;
  }
  return x;
}

// X is outward along the observer's radius. Y is the angular momentum
// axis. Account for the ocean moon's synchronous rotation in the node.
// Sample from absolute presentation time so revisiting a lens never
// doubles a step, rewinds a satellite, or accrues integrator drift.
export function orbitPosition(out:Vector3,t:Track,seconds:number,observerRate=0){
  const e=t.eccentricity,E=eccentricAnomaly(t.phase+t.rate*seconds,e);
  const x=t.axis*(Math.cos(E)-e),y=t.axis*Math.sqrt(1-e*e)*Math.sin(E);
  const c=Math.cos(t.periapsis),s=Math.sin(t.periapsis);
  const u=x*c-y*s,v=x*s+y*c;
  const a=t.node-observerRate*seconds,ca=Math.cos(a),sa=Math.sin(a);
  const w=v*Math.cos(t.inclination);
  return out.set(u*ca-w*sa,v*Math.sin(t.inclination),-u*sa-w*ca);
}

export interface OrbitFrame {
  x:Vector3;y:Vector3;z:Vector3;
  observer:Track;
}
export interface Projection {
  direction:Vector3;distance:number;angularRadius:number;extent:number;
}

export function sightline(out:Vector3,frame:OrbitFrame,t:Track,seconds:number){
  const {x,y,z,observer}=frame;
  orbitPosition(out,t,seconds,observer.rate);
  const a=out.x-observer.axis,b=out.y,c=out.z;
  out.copy(x).multiplyScalar(a).addScaledVector(y,b).addScaledVector(z,c);
  out.y-=observer.body.radius;
  return out;
}

function projection(ray:Vector3,radius:number,extentScale:number):Projection{
  const distance=ray.length();
  return {direction:ray.divideScalar(distance),distance,angularRadius:Math.asin(radius/distance),
    extent:Math.asin(extentScale*radius/distance)};
}

function frameFor(primary:Vector3,observer:Track,twist:number):OrbitFrame{
  const sea=observer.body.radius;
  const range=Math.sqrt(observer.axis**2-sea**2*(1-primary.y**2))-primary.y*sea;
  const x=primary.clone().multiplyScalar(-range);
  x.y-=sea;
  x.normalize();
  const z=x.clone().cross(new Vector3(0,1,0)).normalize().applyAxisAngle(x,twist);
  return {x,y:z.clone().cross(x),z,observer};
}

function clear(p:Projection,sun:Vector3,moon:Vector3){
  const limit=Math.cos(Math.max(.42,p.extent+.18));
  return p.direction.y>Math.sin(p.extent+.008) && p.direction.dot(sun)<limit && p.direction.dot(moon)<limit;
}

// Search only orientations and starting phases. The camera cannot push
// moons to a new radius or enlarge them to fill a convenient gap.
export function arrangeOrbits(plan:OrbitPlan,seed:number,depth:number,sun:Vector3,moon:Vector3){
  const {primary,observer}=plan;
  const moons=plan.moons.map(t=>({...t}));
  const random=seededRandom(stableSeed(seed,"sightlines"));
  const scale=primary.ringOuter||1.134;
  const floor=Math.asin(scale*primary.radius/(observer.axis-observer.body.radius))+.016;
  const first=random()<.5?-1:1;
  let selected:Projection|undefined;
  // The first few draws favour a navigable bearing near the opening view.
  // The low-altitude sweep has ample unobscured sky even at conjunction.
  for(let k=0;k<56;k++){
    const az=k<8?first*(k%2?-1:1)*(.035+random()*.31):k*2.39996323;
    const h=floor+(k<8?.013+.08*random()+depth*.031:.08*random());
    const d=new Vector3(Math.sin(az)*Math.cos(h),Math.sin(h),-Math.cos(az)*Math.cos(h));
    const f=frameFor(d,observer,0);
    const ray=f.x.clone().multiplyScalar(-observer.axis);
    ray.y-=observer.body.radius;
    const host=projection(ray,primary.radius,scale);
    if(clear(host,sun,moon)){selected=host;break;}
  }
  if(!selected)throw Error("No horizon bearing for primary");
  let best:Projection[]=[selected];
  let basis=frameFor(selected.direction,observer,0);
  let phases:number[]=[];
  for(let k=0;k<14 && best.length<=moons.length;k++){
    const frame=frameFor(selected.direction,observer,(random()-.5)*2.36);
    const visible:Projection[]=[selected];
    for(let i=0;i<moons.length;i++){
      const t=moons[i];
      const anchor=random()*tau;
      let chosen:Projection|undefined;
      for(let j=0;j<34;j++){
        t.phase=(anchor+2.39996323*j)%tau;
        const ray=sightline(new Vector3(),frame,t,0);
        const p=projection(ray,t.body.radius,1.134);
        if(!clear(p,sun,moon)||visible.some(b=>p.direction.dot(b.direction)>=Math.cos(b.extent+p.extent+.045)))continue;
        // Some systems have a nearby pair, others span the sky.
        if(i===0 && j<13 && k%2===0 && p.direction.dot(selected.direction)<.84)continue;
        // Check the next quarter hour too. The Moon and the Sun are
        // navigation references. Conjunctions between satellites are
        // allowed once the scene opens, and use true depth ordering.
        let screened=true;
        for(let seconds=300;seconds<=900;seconds+=300){
          const future=sightline(new Vector3(),frame,t,seconds);
          if(!clear(projection(future,t.body.radius,1.134),sun,moon)){
            screened=false;
            break;
          }
        }
        if(!screened)continue;
        chosen=p;
        break;
      }
      if(!chosen)break;
      visible.push(chosen);
    }
    if(visible.length>best.length){
      best=visible;basis=frame;phases=moons.map(m=>m.phase);
    }
  }
  // Keep the accepted tracks and the visible roster in lockstep. A
  // rejected track can be removed without changing any two-body solution.
  const tracks=moons.slice(0,best.length-1).map((m,i)=>({...m,phase:phases[i]}));
  return {plan:{...plan,moons:tracks},frame:basis,views:best};
}
