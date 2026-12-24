import type {Orb,OrbitPlan,Track} from "./orbitPlan";
import {auditClimate} from "./oceanClimate";

// SI throughout. Reconstruct the dynamics independently of the generator.
// Roche and mutual Hill criteria follow https://doi.org/10.1093/mnras/stac2172
// Spacing margins are game filters. orbitStability separately checks
// perturbations over finite intervals before accepting a system.
const G=6.67430e-11;
const positive=(x:number)=>Number.isFinite(x)&&x>0;
const agrees=(x:number,y:number)=>Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=1e-8*Math.abs(y);

function checkBody(body:Orb,id:string,issues:string[]){
  const {radius,density,mass,spinRate,ringOuter}=body;
  if(!positive(radius)||!positive(density)||!positive(mass)){
    issues.push(id+"/body");
    return;
  }
  if(!(body.albedo>0&&body.albedo<1))issues.push(id+"/albedo");
  if(!agrees(mass/(4*Math.PI*radius**3/3),density))issues.push(id+"/mass");
  if(!(spinRate**2*radius**3<G*mass))issues.push(id+"/spin");
  // Porous aggregates, kept above the shaded inner ring and below
  // the fluid Roche radius. The render supports rings on the host only.
  if(ringOuter!==0&&!(id==="primary"&&ringOuter>=1.50&&ringOuter<=Math.min(1.94,2.44*Math.cbrt(density/1500)))){
    issues.push(id+"/ring");
  }
}

// A short symplectic screen can miss slow growth when conjunctions
// repeatedly occur at nearly the same longitude. Skip the 1.5% bands
// around low-order mean-motion ratios, including 3:2 and 2:1. This
// conservative game rule excludes some stable resonance islands too.
function nearCommensurability(a:number,b:number){
  const ratio=Math.max(a,b)/Math.min(a,b);
  if(ratio>3.05)return false;
  for(let q=1;q<=5;q++){
    const p=Math.round(q*ratio);
    if(p>q&&p<=q+2&&Math.abs(q*ratio-p)<.015*p)return true;
  }
  return false;
}

function checkSystem(tracks:Track[],names:string[],mass:number,inner:number,limit:number,kind:"moons"|"planets",issues:string[]){
  const margin=kind==="moons"?5:9;
  for(const [i,track] of tracks.entries()){
    const name=names[i];
    const {axis:a,eccentricity:e,rate,phase,inclination,node,periapsis,body}=track;
    checkBody(body,name,issues);
    if(body.mass>=mass)issues.push(name+"/hierarchy");
    if(!(positive(a)&&e>=0&&e<1&&positive(rate)&&Math.abs(inclination)<Math.PI/2&&
        Number.isFinite(phase)&&Number.isFinite(node)&&Number.isFinite(periapsis))){
      issues.push(name+"/elements");
      continue;
    }
    const near=a*(1-e),far=a*(1+e);
    const radius=body.radius*Math.max(1,body.ringOuter);
    if(near<=inner+radius)issues.push(name+"/contact");
    const roche=2.44*body.radius*Math.cbrt(mass/body.mass);
    if(near<roche)issues.push(name+"/roche");
    // Leave additional radial room for eccentricity growth well beyond
    // the short integration window. Never relax the disruption test.
    else if(near<1.12*roche)issues.push(name+"/roche-margin");
    else if(kind==="moons"){
      // Reconstruct synchronous heat per unit area from mean motion
      // and reduced mass, independently of the generator's axis law.
      // These flux limits select mature moons, not universal bounds.
      const fraction=mass/(mass+body.mass);
      const flux=21*.003/(8*Math.PI*G)*rate**5*body.radius**3*(fraction*e)**2;
      if(!(flux<=(body.density<2250?3:50)))issues.push(name+"/heating");
    }
    if(far>limit)issues.push(name+"/hill");
    if(body.ringOuter && radius>.35*near*Math.cbrt(body.mass/(3*mass)))issues.push(name+"/ring-hill");
    const mu=G*(mass+body.mass);
    if(!agrees(rate**2*a**3,mu))issues.push(name+"/period");
    const transverse=rate*a*Math.sqrt(1-e*e);
    const periSpeed=transverse/(1-e),apoSpeed=transverse/(1+e);
    const energy=-mu/(2*a),momentum=Math.sqrt(mu*a*(1-e*e));
    if(!agrees(.5*periSpeed**2-mu/near,energy)||!agrees(.5*apoSpeed**2-mu/far,energy)
      ||!agrees(near*periSpeed,momentum)||!agrees(far*apoSpeed,momentum))issues.push(name+"/conservation");
    for(let j=0;j<i;j++){
      const other=tracks[j],b=other.axis;
      const gap=a>b ? near-b*(1+other.eccentricity) : b*(1-other.eccentricity)-far;
      const mutual=.5*(a+b)*Math.cbrt((body.mass+other.body.mass)/(3*mass));
      const otherRadius=other.body.radius*Math.max(1,other.body.ringOuter);
      if(gap<=radius+otherRadius)issues.push(names[j]+"+"+name+"/crossing");
      else if(gap<margin*mutual)issues.push(names[j]+"+"+name+"/spacing");
      else if(nearCommensurability(rate,other.rate))issues.push(names[j]+"+"+name+"/resonance");
    }
  }
}

/** Recheck the supplied architecture without changing it or using the seed. */
export function auditOrbit(plan:OrbitPlan):string[]{
  const {starDistance,starMass,starRadius,starTemperature,starLuminosity,primary,observer,moons,navigator,siblings}=plan;
  const issues:string[]=[];
  const solar=starMass/1.98847e30;
  if(!(solar>=.8&&solar<=1.25&&positive(starDistance)&&starMass>primary.mass&&positive(starRadius)
    &&starTemperature>=4600&&starTemperature<=7100
    &&agrees(4*Math.PI*starRadius**2*5.670374419e-8*starTemperature**4,starLuminosity)
    &&Math.abs(starLuminosity/(3.828e26*solar**4)-1)<.15&&Math.abs(starRadius/(6.957e8*solar**.8)-1)<.1))
    issues.push("star");
  if(!(Math.abs(plan.obliquity)<=.25))issues.push("primary/tilt");
  const limit=.35*starDistance*Math.cbrt(primary.mass/(3*starMass));
  const inner=primary.radius*Math.max(1,primary.ringOuter);
  if(!positive(limit)||inner>=limit)issues.push("primary/hill");
  if(!navigator||!Array.isArray(siblings)||!siblings.length||siblings.length>8||moons.length>2){
    issues.push("system/roster");return issues;
  }
  if(observer.eccentricity!==0||observer.phase!==0||observer.node!==0||observer.inclination!==0
    ||observer.periapsis!==0||!agrees(observer.body.spinRate,observer.rate))issues.push("observer/lock");
  const satellites=[observer,...moons,navigator];
  checkSystem(satellites,["observer",...moons.map((_,i)=>"moon"+i),"navigator"],primary.mass,inner,limit,"moons",issues);
  // A massive inner moon displaces the planet from the local barycentre.
  // Keep that reflex speed below 3% of each exterior satellite speed so
  // a choice of relative phase cannot invalidate the Kepler approximation.
  for(const outer of satellites){
    let reflex=0;
    for(const t of satellites)if(t.axis<outer.axis){
      reflex+=t.body.mass/(primary.mass+t.body.mass)*t.rate*t.axis;
    }
    if(reflex>.03*outer.axis*outer.rate)issues.push("satellites/reflex");
  }
  const rate=Math.sqrt(G*(starMass+primary.mass)/starDistance**3);
  const planet={body:primary,axis:starDistance,rate,eccentricity:0,phase:0,inclination:0,node:0,periapsis:0};
  checkSystem([planet,...siblings],["primary",...siblings.map((_,i)=>"planet"+i)],starMass,starRadius,Infinity,"planets",issues);
  auditClimate(plan,issues);
  checkTides(plan,limit,issues);
  return issues;
}

// Check the ocean pair on a longer timescale than the N-body screen.
// For a locked pair, Darwin's stable branch needs orbital angular
// momentum above 3 times total spin (https://arxiv.org/abs/2003.10288).
// For a giant, integrate the constant-Q circular migration law up to
// the nearest radial barrier (https://arxiv.org/abs/astro-ph/0205035).
// These isolated two-body estimates do not model evolving resonances.
function checkTides(plan:OrbitPlan,limit:number,issues:string[]){
  const {primary:p,observer:o}=plan;
  const m=o.body.mass,M=p.mass,a=o.axis;
  if(p.radius<3e7){
    const inertia=.33*(M*p.radius**2+m*o.body.radius**2);
    if(!agrees(p.spinRate,o.rate)||!(m*M/(m+M)*a*a>3*inertia))issues.push("ocean/darwin");
    return;
  }
  const outward=p.spinRate>o.rate;
  let edge=outward?limit:Math.max(p.radius*Math.max(1,p.ringOuter)+o.body.radius,
    2.44*o.body.radius*Math.cbrt(M/m));
  for(const t of [plan.navigator,...plan.moons]){
    // Solve for a four-mutual-Hill-radius buffer at the future
    // semimajor axis, ahead of contact with a neighbouring satellite.
    const k=2*Math.cbrt((m+t.body.mass)/(3*M));
    if(outward&&t.axis>a)edge=Math.min(edge,t.axis*(1-t.eccentricity-k)/(1+k));
    if(!outward&&t.axis<a)edge=Math.max(edge,t.axis*(1+t.eccentricity+k)/(1-k));
  }
  const Q=1e5,k2=.3;
  const span=(outward?1:-1)*(edge**6.5-a**6.5);
  const duration=2/13*span*Q*Math.sqrt(M/G)/(3*k2*m*p.radius**5);
  if(!(duration>=1e9*31557600))issues.push("ocean/migration");
}
