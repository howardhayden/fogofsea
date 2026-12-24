import type {OrbitPlan} from "./orbitPlan";

const G=6.67430e-11,sigma=5.670374419e-8;

// Orbit-averaged energy terms after Heller & Barnes 2013
// (https://doi.org/10.1089/ast.2012.0859). A grey atmosphere and a
// nitrogen Jeans parameter screen for a plausible ocean. They cannot
// establish the presence of life or replace an evolving climate model.
export function oceanConditions(plan:OrbitPlan){
  const {starLuminosity:L,starDistance:R,observer:t,primary}=plan;
  const {pressure,opticalDepth,internalHeat}=plan.ocean;
  const albedo=t.body.albedo,planetAlbedo=primary.albedo;
  const {body,axis:a}=t;
  const ratio=primary.radius/a;
  const sunlight=L/(4*Math.PI*R**2);
  const eclipse=Math.asin(ratio)/Math.PI;
  const irradiation=(distance:number)=>L*(1-albedo)/(16*Math.PI*distance**2);
  // Spherical, isotropic planetshine. The atmosphere absorbs longwave
  // radiation while shortwave reflection also incurs the moon's albedo.
  const reflected=planetAlbedo*(1-albedo)*sunlight*ratio**2/16;
  const thermal=(1-planetAlbedo)*sunlight*ratio**2/16;
  // A nominally circular orbit still feels stellar and neighbouring
  // tides. Test sensitivity to a fractional velocity kick over the
  // shorter dynamical time, using differential acceleration at
  // conjunction. This is a perturbation estimate, not an ephemeris.
  let kick=2*plan.starMass/primary.mass*(a/(R-a))**3;
  for(const moon of [plan.navigator,...plan.moons]){
    const d=moon.axis*(moon.axis>a?1-moon.eccentricity:1+moon.eccentricity);
    const direct=(a/(d-a))**2,indirect=(a/d)**2;
    const differential=d>a?direct-indirect:direct+indirect;
    kick+=moon.body.mass/primary.mass*differential*Math.min(1,t.rate/moon.rate);
  }
  const dissipation=10.5*.003*G*primary.mass**2*body.radius**3*t.rate/(4*Math.PI*a**6);
  const tidal=dissipation*(t.eccentricity**2+kick**2);
  const other=reflected+thermal+tidal+internalHeat;
  // Do not depend on additional perturbation heating to keep water liquid.
  const cool=irradiation(R+a)*(1-eclipse)+other-tidal,hot=irradiation(R-a)+other;
  const surface=(flux:number)=>(flux*(1+.75*opticalDepth)/sigma)**.25;
  const gravity=G*body.mass/body.radius**2;
  const exobase=1100*Math.sqrt(sunlight/1361);
  const jeans=gravity*body.radius*4.652e-26/(1.380649e-23*exobase);
  return {sunlight,pressure,gravity,jeans,reflected,thermal,tidal,eclipse,cool,hot,
    minimum:surface(cool),maximum:surface(hot)};
}

export function auditClimate(plan:OrbitPlan,issues:string[]){
  const {ocean}=plan,albedo=plan.observer.body.albedo;
  if(!ocean || !(albedo>=.1&&albedo<=.6
    &&ocean.opticalDepth>.25&&ocean.opticalDepth<1.8&&ocean.internalHeat>=0&&ocean.internalHeat<1)){
    issues.push("ocean/atmosphere");return;
  }
  const {pressure,gravity,jeans,tidal,hot,minimum,maximum}=oceanConditions(plan);
  if(!(gravity>=3.5&&gravity<=16&&jeans>=36&&pressure>=65000&&pressure<=175000))issues.push("ocean/retention");
  // These are conservative game limits for a temperate sea, including
  // permanent open water and margin below a runaway greenhouse.
  if(!(tidal<1&&minimum>=276&&maximum<=309&&hot<272))issues.push("ocean/energy");
}
