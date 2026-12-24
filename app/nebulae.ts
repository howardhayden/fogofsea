import { Matrix3, Vector3 } from "three";
import { galacticFrame } from "./galacticLight";
import { auditCloud, auditComplexes } from "./nebulaAudit";
import { seededRandom, stableSeed } from "./viewModel";

// Parsecs, solar masses, Myr and km/s. A cloud is a short-lived snapshot
// of a star-forming region. Its mass and photon budgets are physical. The
// fractal substructure and the camera's exposure are artist-directed.
const pc=3.085677581491367e16, solar=1.98847e30, year=31557600;
const G=6.67430e-11*solar/pc/1e6;
const tau=2*Math.PI;
export const cloudLimits={minimum:12,maximum:30};
export type Knot={centre:Vector3;radius:number;mass:number};
export type Cloud={
  centre:Vector3; radius:number; mass:number; temperature:number; dispersion:number;
  age:number; efficiency:number; freeFall:number; stars:number; gas:number;
  sourceMass:number; luminosity:number; photons:number; ionRadius:number;
  dustRatio:number; opacity:number; knots:Knot[]; tracers:number;
};

function randomDirection(draw:()=>number) {
  const z=2*draw()-1,a=tau*draw(),r=Math.sqrt(1-z*z);
  return new Vector3(r*Math.cos(a),r*Math.sin(a),z);
}

// Place dense knots along a branching spine instead of projecting smooth
// uniform spots. The remaining gas is a diffuse envelope. These knots
// partition mass, not volume, and can overlap in three dimensions.
function filament(centre:Vector3,radius:number,gas:number,draw:()=>number){
  const knots:Knot[]=[];
  const spine=randomDirection(draw);
  const n=6+Math.floor(10*draw());
  const dense=gas*(.17+.27*draw());
  let sum=0;
  for(let i=0;i<n;i++){
    const r=radius*(.10+.17*draw());
    const offset=randomDirection(draw).multiplyScalar(radius*(.07+.21*draw()));
    offset.addScaledVector(spine,radius*1.45*(i/(n-1)-.5));
    offset.clampLength(0,radius-r);
    const weight=r**3*(.36+draw());
    knots.push({centre:offset.add(centre),radius:r,mass:weight});
    sum+=weight;
  }
  for(const k of knots)k.mass*=dense/sum;
  return knots;
}

function assemble(centre:Vector3,radius:number,draw:()=>number):Cloud{
  const mass=Math.PI*radius**2*(40+116*draw());
  const temperature=9+17*draw();
  const dispersion=(.39+.60*draw())*Math.sqrt(radius);
  const virial=5*radius*(dispersion**2+1.380649e-29*temperature/(2.33*1.6735575e-27))/(G*mass);
  const freeFall=Math.PI*Math.sqrt(radius**3/(8*G*mass))*pc/(1e9*year);
  // Approximate conversion of a turbulent cloud's gas reservoir per
  // free-fall time. See https://arxiv.org/abs/astro-ph/0505177 and
  // https://arxiv.org/abs/1908.04306. This is a stochastic closure.
  const efficiency=(.006+.024*draw())*Math.exp(-.8*virial);
  const age=.25+2.57*draw();
  const stars=-mass*Math.expm1(-efficiency*age/freeFall);
  const gas=mass-stars;
  // Sample one dominant young source within the available stellar mass.
  // Integrate a blackbody's high-energy tail above the H ionization edge.
  const sourceMass=Math.min(stars*.37,1.2+(4+Math.sqrt(stars))*draw()**.72,46);
  const luminosity=Math.min(sourceMass**3.5,20**1.5*sourceMass**2)*3.828e26;
  const effective=(luminosity/(4*Math.PI*5.670374419e-8*(6.957e8*sourceMass**.65)**2))**.25;
  const kT=1.380649e-23*effective,edge=2.17896e-18/kT;
  let tail=0;
  for(let n=1;n<=4;n++)tail+=Math.exp(-n*edge)*(edge**2+2*edge/n+2/(n*n))/n;
  const photons=luminosity*15/Math.PI**4*tail/kT;
  // Case B at 10,000 K. A density-bounded source can leak excess UV.
  // https://pages.astro.umd.edu/~diemer/erebos/teaching/astr670/notes_ism.pdf §6
  const volume=4*Math.PI/3*(radius*pc)**3;
  const hydrogen=gas*solar/(volume*1.4*1.6735575e-27);
  const ionRadius=Math.min(radius,Math.cbrt(3*photons/(4*Math.PI*2.6e-19*hydrogen**2))/pc);
  const dustRatio=.004+.01*draw();
  // Effective visual absorption area per kilogram of gas and dust.
  const opacity=20*(dustRatio/.01)*solar/(pc*pc);
  const knots=filament(centre,radius,gas,draw);
  // One point can stand in for an unresolved group. Avoid confetti when
  // a large association occupies less than a few angular pixels.
  const tracers=Math.max(1,Math.floor(Math.min(32,Math.sqrt(stars)*2,3+radius*151/centre.length())));
  return {centre,radius,mass,temperature,dispersion,age,efficiency,freeFall,stars,gas,
    sourceMass,luminosity,photons,ionRadius,dustRatio,opacity,knots,tracers};
}

export function molecularClouds(chartSeed:number,skySeed=chartSeed,rotation?:Matrix3){
  const draw=seededRandom(stableSeed(chartSeed,skySeed,"local-arm"));
  const count=cloudLimits.minimum+Math.floor(draw()*(cloudLimits.maximum-cloudLimits.minimum+1));
  const local=galacticFrame(chartSeed,skySeed,rotation).basis.transpose();
  const clouds:Cloud[]=[];
  for(let attempt=0;clouds.length<count && attempt<count*24;attempt++){
    const radius=8+27*draw(),distance=120*6.4**draw(),az=tau*draw();
    const z=(draw()+draw()+draw()-1.5)*63;
    const centre=new Vector3(distance*Math.sin(az),z,-distance*Math.cos(az)).applyMatrix3(local);
    if(clouds.some(c=>centre.distanceToSquared(c.centre)<(radius+c.radius)**2))continue;
    const candidate=assemble(centre,radius,draw);
    if(!auditCloud(candidate).length)clouds.push(candidate);
  }
  const issues=auditComplexes(clouds,local.transpose());
  if(clouds.length!==count||issues.length)throw Error("Invalid molecular population "+issues.join(","));
  return clouds;
}

// Optical depth along a *finite* sightline. A foreground star is not
// obscured by a cloud behind it. Each clump and its envelope are integrated
// separately. A conservative cone rejection skips the vast majority.
export function dustColumns(clouds:readonly Cloud[]){
  return clouds.map(c=>{
    const diffuse=c.gas-c.knots.reduce((s,k)=>s+k.mass,0);
    const shells=[{centre:c.centre,radius:c.radius,mass:diffuse},...c.knots].map(k=>({
      centre:k.centre,offset:k.centre.lengthSq()-k.radius**2,
      extinction:c.opacity*k.mass/(4*Math.PI/3*k.radius**3),
    }));
    return {shells,centre:c.centre,cutoff:Math.sqrt(shells[0].offset)};
  });
}
export function opticalDepth(columns:ReturnType<typeof dustColumns>,ray:Vector3,distance:number){
  let depth=0;
  for(let i=0;i<columns.length;i++){
    const c=columns[i];
    if(ray.dot(c.centre)<c.cutoff)continue;
    for(let j=0;j<c.shells.length;j++){
      const k=c.shells[j],a=ray.dot(k.centre),d=a*a-k.offset;
      if(d<=0)continue;
      const h=Math.sqrt(d);
      depth+=k.extinction*Math.max(0,Math.min(a+h,distance)-(a-h));
    }
  }
  return depth;
}
