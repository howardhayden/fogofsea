import type { Matrix3 } from "three";
import type { Cloud } from "./nebulae";

// Verify the producer's astrophysical budgets in SI. Use density, energies,
// absorbed luminosity and recombination volume rather than its random draws.
const parsec=3.085677581491367e16,solarMass=1.98847e30,hydrogenMass=1.6735575e-27;
const same=(a:number,b:number)=>Math.abs(a-b)<=1e-7*Math.abs(b);
const inside=(n:number,a:number,b:number)=>n>=a&&n<=b;
export function auditCloud(c:Cloud){
  const issues:string[]=[];
  const r=c.radius*parsec,m=c.mass*solarMass;
  const v=4*Math.PI/3*r**3;
  if(!(r>0&&m>0&&isFinite(v)&&isFinite(m)&&c.centre.length()>c.radius&&Number.isFinite(c.centre.length())
    &&inside(c.temperature,7,35)&&c.dispersion>0))issues.push("body");
  const thermal=1.380649e-23*c.temperature/(2.33*hydrogenMass);
  const kinetic=1.5*m*((1000*c.dispersion)**2+thermal),binding=.6*6.67430e-11*m*m/r;
  if(!inside(2*kinetic/binding,.55,1.9))issues.push("virial");
  const tff=Math.sqrt(3*Math.PI/(32*6.67430e-11*(m/v)));
  if(!same(c.freeFall*31557600e6,tff))issues.push("collapse");
  if(!(c.stars>0&&c.gas>0&&same(c.gas+c.stars,c.mass)&&inside(c.age,.1,3)
    &&inside(c.efficiency,.001,.025)&&same(Math.log(c.mass/c.gas)*c.freeFall,c.age*c.efficiency)
    &&c.sourceMass>0&&c.sourceMass<=c.stars&&c.luminosity>0&&Number.isFinite(c.luminosity)
    &&c.luminosity<1.4e31*c.sourceMass&&c.luminosity*c.age*31557600e6<.0007*c.sourceMass*solarMass*299792458**2))
    issues.push("stars");
  const density=c.gas*solarMass/(1.4*hydrogenMass*v);
  const recombinations=2.6e-19*density*density*4*Math.PI/3*(c.ionRadius*parsec)**3;
  if(!(c.photons>=0&&c.photons*2.17896e-18<=c.luminosity&&inside(c.ionRadius,0,c.radius)
    &&same(recombinations,Math.min(c.photons,2.6e-19*density*density*v))))issues.push("ionization");
  if(!(inside(c.dustRatio,.002,.02)&&same(c.opacity*parsec**2/solarMass,2000*c.dustRatio)))issues.push("dust");
  let dense=0;
  for(const knot of c.knots){
    if(!(knot.radius>0&&knot.mass>0&&knot.centre.distanceTo(c.centre)+knot.radius<=c.radius+1e-9))issues.push("knot");
    dense+=knot.mass;
  }
  if(!(dense>0&&dense<c.gas&&Number.isInteger(c.tracers)&&inside(c.tracers,1,32)))issues.push("population");
  return issues;
}

export function auditComplexes(clouds:readonly Cloud[],worldToDisc:Matrix3){
  const issues:string[]=[];
  if(!clouds.length||!same(worldToDisc.determinant(),1))issues.push("frame");
  for(let i=0;i<clouds.length;i++){
    const c=clouds[i];
    if(!(Math.abs(c.centre.clone().applyMatrix3(worldToDisc).y)<=100))issues.push("off-plane");
    for(let j=0;j<i;j++){
      const other=clouds[j];
      if(c.centre.distanceTo(other.centre)<c.radius+other.radius)issues.push("overlap");
    }
  }
  return issues;
}
