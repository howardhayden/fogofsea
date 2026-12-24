import {Matrix3,Vector3} from "three";
import {GRAVITY,type OrbitPlan,type Track} from "./orbitPlan";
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
  epoch?:number;
  sunAt?:(out:Vector3,seconds:number)=>Vector3;
  moonAt?:(out:Vector3,seconds:number)=>Vector3;
  inertialAt?:(out:Vector3,source:Vector3,seconds:number)=>Vector3;
}
export interface Projection {
  direction:Vector3;distance:number;angularRadius:number;extent:number;
}

export function sightline(out:Vector3,frame:OrbitFrame,t:Track,seconds:number){
  const {x,y,z,observer}=frame;
  orbitPosition(out,t,(frame.epoch??0)+seconds,observer.rate);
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

export type SurfaceSite={latitude:number;longitude:number;day:number;hour:number};
export type SkyFrame=Required<OrbitFrame> & {
  skyRotation:Matrix3;
  solarPeriod:number;
  stellarRate:number;
  starVector:(out:Vector3,seconds:number)=>Vector3;
};

// Fixed to the ocean world's meridian. In local coordinates +X is east,
// +Y up and -Z north. Latitude and longitude belong to the observer,
// and the subplanetary longitude belongs to the system, never the camera.
// The host's stellar orbit and the moons' reference plane share a node
// at the epoch. The invariable plane can be tilted relative to the equator.
export function surfaceFrame(plan:OrbitPlan,seed:number,site:SurfaceSite):SkyFrame {
  const random=seededRandom(stableSeed(seed,"pole"));
  const tilt=plan.obliquity,c=Math.cos(tilt),s=Math.sin(tilt);
  const meridian=random()*tau+site.longitude*tau/360;
  const phi=site.latitude*tau/360;
  const {observer,starDistance}=plan;
  const y=new Vector3(0,Math.sin(phi),-Math.cos(phi));
  const x=new Vector3(0,Math.cos(phi),Math.sin(phi)).applyAxisAngle(y,-meridian);
  const z=x.clone().cross(y);
  const stellarRate=Math.sqrt(GRAVITY*(plan.starMass+plan.primary.mass)/starDistance**3);
  const solarRate=observer.rate-stellarRate;
  const solarPeriod=tau/solarRate;
  // Calendar dates count local solar days. Solve the apparent hour angle
  // including obliquity instead of imposing a 24-hour rotation period.
  const target=tau*(site.day+site.hour/24)-meridian;
  let epoch=target/solarRate;
  for(let k=0;k<6;k++){
    const a=stellarRate*epoch;
    const theta=observer.rate*epoch;
    const q=observer.axis/starDistance;
    const apparent=Math.atan2(c*Math.sin(a)+q*Math.sin(theta),Math.cos(a)+q*Math.cos(theta));
    const offset=Math.atan2(Math.sin(apparent-a),Math.cos(apparent-a));
    epoch=(target+offset)/solarRate;
  }
  const inertialAt=(out:Vector3,source:Vector3,seconds:number)=>{
    const a=observer.rate*(epoch+seconds),cos=Math.cos(a),sin=Math.sin(a);
    const radial=source.x,normal=c*source.y-s*source.z,tangent=s*source.y+c*source.z;
    return out.copy(x).multiplyScalar(cos*radial-sin*tangent)
      .addScaledVector(y,normal).addScaledVector(z,sin*radial+cos*tangent);
  };
  const starVector=(out:Vector3,seconds:number)=>{
    const a=stellarRate*(epoch+seconds);
    out.set(-Math.cos(a)*starDistance,0,Math.sin(a)*starDistance);
    inertialAt(out,out,seconds).addScaledVector(x,-observer.axis);
    out.y-=observer.body.radius;
    return out;
  };
  const frame:SkyFrame={x,y,z,epoch,observer,stellarRate,solarPeriod,inertialAt,starVector,
    sunAt:(out,seconds)=>starVector(out,seconds).normalize(),
    moonAt:(out,seconds)=>sightline(out,frame,plan.navigator,seconds).normalize(),
    skyRotation:new Matrix3()};
  const basis=frame.skyRotation.elements;
  const ray=new Vector3();
  for(let i=0;i<3;i++){
    ray.set(0,0,0).setComponent(i,1);
    inertialAt(ray,ray,0).toArray(basis,i*3);
  }
  return frame;
}

export function planetRay(out:Vector3,frame:SkyFrame,track:Track,seconds:number){
  orbitPosition(out,track,frame.epoch+seconds);
  frame.inertialAt(out,out,seconds);
  return out.add(frame.starVector(planetOffset,seconds));
}
const planetOffset=new Vector3();

export function projectOrbits(plan:OrbitPlan,frame:SkyFrame){
  const centre=frame.x.clone().multiplyScalar(-plan.observer.axis);
  centre.y-=plan.observer.body.radius;
  const views=[projection(centre,plan.primary.radius,plan.primary.ringOuter||1.134)];
  for(const track of plan.moons){
    views.push(projection(sightline(new Vector3(),frame,track,0),track.body.radius,1.134));
  }
  return {plan,frame,views};
}

// Comparison tools that have no geodetic site still need a repeatable
// observer. Sample uniformly in area, with no bearing or visibility filter.
export function arrangeOrbits(plan:OrbitPlan,seed:number){
  const random=seededRandom(stableSeed(seed,"site"));
  const frame=surfaceFrame(plan,seed,{latitude:Math.asin(2*random()-1)*360/tau,
    longitude:360*random()-180,day:0,hour:12});
  return projectOrbits(plan,frame);
}
