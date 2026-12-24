import type {OrbitPlan} from "./orbitPlan";

// SI throughout. Reconstruct the dynamics independently of the generator.
// The Roche and mutual Hill formulae follow https://doi.org/10.1093/mnras/stac2172
// The two spacing margins are conservative filters for this game. They
// cannot establish long-term stability under many-body perturbations.
const G=6.67430e-11;
const iceDensity=600;
const positive=(x:number)=>Number.isFinite(x)&&x>0;
const agrees=(x:number,y:number)=>Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=1e-8*Math.abs(y);

function checkBody(body:OrbitPlan["primary"],id:string,issues:string[]){
  const {radius,density,mass,spinRate,ringOuter}=body;
  if(!positive(radius)||!positive(density)||!positive(mass)){
    issues.push(id+"/body");
    return;
  }
  if(!agrees(mass/(4*Math.PI*radius**3/3),density))issues.push(id+"/mass");
  if(!(spinRate**2*radius**3<G*mass))issues.push(id+"/spin");
  if(ringOuter!==0 && !(ringOuter>1 && ringOuter<=2.44*Math.cbrt(density/iceDensity)))issues.push(id+"/ring");
}

/** Return all violations for a proposed system without changing the tracks. */
export function auditOrbit(plan:OrbitPlan):string[]{
  const {starDistance,starMass,primary,observer,moons}=plan;
  const issues:string[]=[];
  checkBody(primary,"primary",issues);
  if(!positive(starMass)||!positive(starDistance)||starMass<=primary.mass)issues.push("star");
  const limit=.35*starDistance*Math.cbrt(primary.mass/(3*starMass));
  const inner=primary.radius*Math.max(1,primary.ringOuter);
  if(!positive(limit)||inner>=limit)issues.push("primary/hill");
  const tracks=[observer,...moons];
  const id=(i:number)=>i===0?"observer":"moon"+(i-1);
  for(const [i,track] of tracks.entries()){
    const name=id(i);
    const {axis:a,eccentricity:e,rate,phase,inclination,node,periapsis,body}=track;
    checkBody(body,name,issues);
    if(body.mass>=primary.mass)issues.push(name+"/hierarchy");
    if(!(positive(a)&&e>=0&&e<1&&positive(rate)&&Math.abs(inclination)<Math.PI/2&&
        Number.isFinite(phase)&&Number.isFinite(node)&&Number.isFinite(periapsis))){
      issues.push(name+"/elements");
      continue;
    }
    const near=a*(1-e),far=a*(1+e);
    const radius=body.radius*Math.max(1,body.ringOuter);
    if(near<=inner+radius)issues.push(name+"/contact");
    if(near<2.44*body.radius*Math.cbrt(primary.mass/body.mass))issues.push(name+"/roche");
    if(far>limit)issues.push(name+"/hill");
    if(body.ringOuter && radius>.35*near*Math.cbrt(body.mass/(3*primary.mass)))issues.push(name+"/ring-hill");

    const mu=G*(primary.mass+body.mass);
    if(!agrees(rate**2*a**3,mu))issues.push(name+"/period");
    // At an apsis the velocity is purely tangential. Reconstruct it from
    // the derivative of the eccentric anomaly using the supplied rate.
    const transverse=rate*a*Math.sqrt(1-e*e);
    const periSpeed=transverse/(1-e),apoSpeed=transverse/(1+e);
    const energy=-mu/(2*a),momentum=Math.sqrt(mu*a*(1-e*e));
    if(!agrees(.5*periSpeed**2-mu/near,energy)||!agrees(.5*apoSpeed**2-mu/far,energy)
      ||!agrees(near*periSpeed,momentum)||!agrees(far*apoSpeed,momentum))issues.push(name+"/conservation");

    // Compare every pair, including the observer, independent of input
    // order. Opposite phases at the current instant cannot excuse a crossing.
    for(let j=0;j<i;j++){
      const other=tracks[j],b=other.axis;
      const gap=a>b ? near-b*(1+other.eccentricity) : b*(1-other.eccentricity)-far;
      const mutual=.5*(a+b)*Math.cbrt((body.mass+other.body.mass)/(3*primary.mass));
      const otherRadius=other.body.radius*Math.max(1,other.body.ringOuter);
      if(gap<=radius+otherRadius)issues.push(id(j)+"+"+name+"/crossing");
      else if(gap<5*mutual)issues.push(id(j)+"+"+name+"/spacing");
    }
  }
  return issues;
}
