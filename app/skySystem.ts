import { Vector3 } from "three";
import { orbitPlan, type OrbitPlan } from "./orbitPlan";
import { auditOrbit } from "./orbitAudit";
import { orbitPosition, planetRay, sightline, surfaceFrame, type SkyFrame } from "./orbitalView";
import { vistaDesign } from "./vistaDesign";
import { stableSeed } from "./viewModel";
import { phaseDescriptor, type CelestialState, type CelestialTime } from "./celestial";

const rad=180/Math.PI;
const dayMs=86400000;
const origin=Date.UTC(2026,0,1);
const hours={dawn:6,day:13,dusk:18,night:23};
export interface SystemChart {id:number; plan:OrbitPlan}
export interface Observation extends SystemChart {frame:SkyFrame; celestial:CelestialState; calendarDate:string}
export function systemChart(chartSeed:number,skySeed:number):SystemChart {
  const {seed,depth}=vistaDesign(chartSeed,skySeed);
  const id=stableSeed(chartSeed,skySeed,"orbit",seed);
  return {id,plan:orbitPlan(chartSeed,depth,skySeed)};
}

function horizontal(v:Vector3){
  const altitude=Math.asin(Math.max(-1,Math.min(1,v.y)))*rad;
  return {altitude,azimuth:(360+Math.atan2(v.x,-v.z)*rad)%360,aboveHorizon:altitude>=0};
}

function lunarState(frame:SkyFrame,plan:OrbitPlan){
  const moon=sightline(new Vector3(),frame,plan.navigator,0);
  const star=frame.starVector(new Vector3(),0);
  const light=star.sub(moon).normalize();
  moon.normalize();
  const fraction=(1-light.dot(moon))*.5;
  const angle=Math.acos(Math.min(1,Math.max(-1,light.dot(moon))))*rad;
  const next=sightline(new Vector3(),frame,plan.navigator,1);
  const incoming=frame.starVector(new Vector3(),1).sub(next).normalize();
  const waxing=next.normalize().dot(incoming)<=moon.dot(light);
  const phaseAngle=waxing?angle:360-angle;
  return {...horizontal(moon),phaseAngle,illumination:fraction,waxing,...phaseDescriptor(phaseAngle)};
}

// The ephemeris must agree with both the solved orbit and the observer.
// Independent unit, handedness and parallax checks catch axis transpositions
// that a two-body energy test alone cannot see.
export function auditProjection(plan:OrbitPlan,frame:SkyFrame){
  const errors:string[]=[];
  const {x,y,z,skyRotation}=frame;
  const good=(a:number,b:number)=>Math.abs(a-b)<1e-8;
  if(![x,y,z].every(v=>good(v.lengthSq(),1))||!good(x.clone().cross(y).dot(z),1)
     ||!good(skyRotation.determinant(),1))errors.push("orientation");
  const axis=new Vector3(),local=new Vector3(),mapped=new Vector3();
  for(let col=0;col<3;col++){
    axis.set(0,0,0).setComponent(col,1);
    frame.inertialAt(local,axis,0);
    if(!(mapped.copy(axis).applyMatrix3(skyRotation).distanceTo(local)<1e-8))errors.push("sidereal-matrix");
  }
  const observer=x.clone().multiplyScalar(plan.observer.axis);
  observer.y+=plan.observer.body.radius;
  const star=frame.starVector(new Vector3(),0);
  if(!(frame.sunAt(local,0).distanceTo(mapped.copy(star).normalize())<1e-8))errors.push("solar-direction");
  for(const sibling of plan.siblings){
    const expected=orbitPosition(mapped,sibling,frame.epoch).applyMatrix3(skyRotation);
    const actual=planetRay(local,frame,sibling,0).sub(star);
    if(!(actual.distanceTo(expected)<sibling.axis*1e-8))errors.push("sibling-parallax");
  }
  if(!good(star.add(observer).length()/plan.starDistance,1))errors.push("stellar-distance");
  const nav=sightline(new Vector3(),frame,plan.navigator,0);
  if(!good(nav.clone().normalize().dot(frame.moonAt(new Vector3(),0)),1))errors.push("navigation");
  for(const track of [plan.navigator,...plan.moons]){
    const radius=sightline(nav,frame,track,0).add(observer).length()/track.axis;
    if(!(Math.abs(radius-1)<=track.eccentricity+1e-9))errors.push("satellite-distance");
  }
  return errors;
}

export function observeSystem(chart:SystemChart,date:string,time:CelestialTime,latitude:number,longitude:number,phaseTarget?:number):Observation {
  const {plan,id}=chart;
  const first=(Date.parse(date+"T00:00:00Z")-origin)/dayMs;
  let hour=hours[time];
  const site={day:first,hour,latitude,longitude};
  let frame=surfaceFrame(plan,id,site);
  if(time==="dawn"||time==="dusk"){
    // Resolve the low-sun presets on this world's actual horizon. Keep a
    // genuine polar day or night if there is no crossing at this site.
    const ray=new Vector3();
    const sign=time==="dawn"?1:-1;
    let lo=hour-6,hi=hour+6;
    const height=(at:number)=>sign*(surfaceFrame(plan,id,{...site,hour:at}).sunAt(ray,0).y-.018);
    if(height(lo)<=0 && height(hi)>=0){
      for(let i=0;i<17;i++){
        const mid=.5*(lo+hi);
        if(height(mid)<0)lo=mid;
        else hi=mid;
      }
      hour=.5*(lo+hi);
      frame=surfaceFrame(plan,id,{...site,hour});
    }
  }
  let moon=lunarState(frame,plan);
  let day=first;
  // Sea Trials can visit another night. Select the nearest observable
  // phase across this calendar, never move a satellite to force a phase.
  if(phaseTarget!==undefined && time==="night"){
    let best=Infinity;
    for(let i=0;i<120;i++){
      const f=i?surfaceFrame(plan,id,{...site,day:first+i}):frame;
      const m=i?lunarState(f,plan):moon;
      const separation=Math.abs((m.phaseAngle-phaseTarget+540)%360-180);
      const score=separation+Math.max(0,3-m.altitude)*.8+(m.aboveHorizon?0:35)+i*.025;
      if(score<best){best=score;frame=f;moon=m;day=first+i;}
      if(best<1)break;
    }
  }
  const errors=[...auditOrbit(plan),...auditProjection(plan,frame)];
  if(errors.length)throw Error("Inconsistent sky "+errors.join(", "));
  const instant=new Date(origin+day*dayMs);
  const calendarDate=instant.toISOString().slice(0,10);
  const minutes=Math.round(hour*60)%1440;
  const clock=String(Math.floor(minutes/60)).padStart(2,"0")+":"+String(minutes%60).padStart(2,"0");
  const celestial:CelestialState={date:instant,observer:{latitude,longitude},sun:horizontal(frame.sunAt(new Vector3(),0)),moon,
    localTimeLabel:calendarDate+" · "+clock+" local solar time",clock};
  return {...chart,calendarDate,frame,celestial};
}
