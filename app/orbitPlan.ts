import {seededRandom,stableSeed} from "./viewModel";
import {auditOrbit} from "./orbitAudit";

// SI throughout. Ring radii alone are ratios, relative to the equator.
export const GRAVITY=6.67430e-11;
export type Orb={radius:number;density:number;mass:number;spinRate:number;ringOuter:number};
export type Track={
  body:Orb;axis:number;eccentricity:number;rate:number;phase:number;
  inclination:number;node:number;periapsis:number;
};
export type OrbitPlan={starMass:number;starDistance:number;primary:Orb;observer:Track;moons:Track[]};

const tau=2*Math.PI;
function sphere(radius:number,density:number,spinRate:number,ringOuter=0):Orb{
  return {radius,density,mass:4*Math.PI/3*density*radius**3,spinRate,ringOuter};
}
function satellite(parent:Orb,body:Orb,axis:number,random:()=>number,observer=false):Track{
  const rate=Math.sqrt(GRAVITY*(parent.mass+body.mass)/axis**3);
  body.spinRate=rate;
  return {axis,rate,body,eccentricity:observer?0:.004+.064*random(),
    phase:observer?0:random()*tau,inclination:observer?0:random()*.28,
    node:observer?0:random()*tau,periapsis:observer?0:random()*tau};
}

// The ocean is on the near side of a synchronously rotating satellite.
// Generate a host and a set of non-crossing tracks before choosing an eye.
// Pigments and the galaxy family never select a particular set of moons.
export function orbitPlan(seed:number,depth:number):OrbitPlan{
  const system=seededRandom(stableSeed(seed,"architecture"));
  const count=Math.floor(system()*3);
  const giant=system()<.47;
  for(let attempt=0;attempt<32;attempt++){
    const random=seededRandom(stableSeed(seed,"assembly",attempt));
    const rock=9200000+6200000*random();
    const radius=giant?39000000+39500000*random():rock;
    const density=giant?930+1320*random():3470+2370*random();
    const period=(giant?8+11*random():14+41*random())*3600;
    const spin=(random()<.08?-1:1)*tau/period;
    const primary=sphere(radius,density,spin,random()<(giant?.69:.30)?1.50+.44*random():0);
    const starMass=(.79+random()*.52)*1.98847e30;
    const starDistance=(.96+random()*.65)*149597870700;
    const sea=sphere(radius*(giant?.039+.032*random():.074+.036*random()),2350+1470*random(),0);
    const observer=satellite(primary,sea,radius*(5.05+2.75*random()+1.38*(1-depth)),random,true);
    const moons:Track[]=[];
    // Sample both sides of the observer. Adjacent pairs must still pass
    // the independent audit with their actual masses and eccentricities.
    for(let i=0;i<count;i++){
      const dense=random()>.32;
      const size=radius*(giant?.023+.056*random():.035+.088*random());
      const body=sphere(size,dense?2600+1350*random():1200+740*random(),0);
      const inside=i===0 && random()<.69;
      const outer=moons.length?Math.max(moons[0].axis,observer.axis):observer.axis;
      const axis=inside?observer.axis*(.46+.23*random()):outer*(1.52+.58*random());
      moons.push(satellite(primary,body,axis,random));
    }
    const candidate={starMass,starDistance,primary,observer,moons};
    if(!auditOrbit(candidate).length)return candidate;
  }
  // A tightly constrained draw can exhaust its budget. Keep one tested
  // isolated pair, with no partly rejected tracks or unchecked rings.
  const primary=sphere(17500000,4110,tau/90000);
  const observer=satellite(primary,sphere(1390000,2960,0),primary.radius*7,system,true);
  const fallback={starMass:1.98847e30,starDistance:1.90e11,primary,observer,moons:[]};
  if(auditOrbit(fallback).length)throw Error("Invalid isolated orbit");
  return fallback;
}
