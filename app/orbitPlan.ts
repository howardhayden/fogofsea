import {seededRandom,stableSeed} from "./viewModel";
import {skyRandom} from "./skyRandom";
import {auditOrbit} from "./orbitAudit";
import {orbitStability} from "./orbitStability";

// SI throughout. Ring radii alone are ratios, relative to the equator.
export const GRAVITY=6.67430e-11;
export type Orb={radius:number;density:number;mass:number;spinRate:number;ringOuter:number;albedo:number};
export type Track={
  body:Orb;axis:number;eccentricity:number;rate:number;phase:number;
  inclination:number;node:number;periapsis:number;
};
export type OceanClimate={
  pressure:number;opticalDepth:number;internalHeat:number;
};
export type OrbitPlan={
  starMass:number;starDistance:number;starRadius:number;starLuminosity:number;starTemperature:number;obliquity:number;
  primary:Orb;observer:Track;navigator:Track;moons:Track[];siblings:Track[];ocean:OceanClimate;
};

type Random=()=>number;
const tau=2*Math.PI;
function sphere(radius:number,density:number,hours:number,ringOuter=0):Orb{
  return {radius,density,mass:4*Math.PI/3*density*radius**3,spinRate:tau/(hours*3600),ringOuter,albedo:.3};
}

function track(parentMass:number,body:Orb,axis:number,random:Random,kind:"observer"|"moon"|"planet"):Track{
  const rate=Math.sqrt(GRAVITY*(parentMass+body.mass)/axis**3);
  if(kind!=="planet")body.spinRate=rate;
  if(kind==="observer")return {axis,rate,body,eccentricity:0,phase:0,inclination:0,node:0,periapsis:0};
  const planet=kind==="planet";
  let maxEccentricity=planet?.058:.035;
  if(!planet){
    // Invert the same synchronous heating model used for terrain.
    // Lower-density, volatile-rich satellites tolerate less persistent
    // heat in this population. Draw inside the interval to avoid a pileup
    // of identical fluxes right at the boundary.
    const allowance=body.density<2250?3:50;
    const fluxPerE2=10.5*.003*GRAVITY*parentMass**2*body.radius**3*rate/(4*Math.PI*axis**6);
    maxEccentricity=Math.min(maxEccentricity,Math.sqrt(allowance/fluxPerE2));
  }
  return {axis,rate,body,eccentricity:maxEccentricity*random()**2,phase:random()*tau,
    inclination:random()*(planet?.083:.134),node:random()*tau,periapsis:random()*tau};
}

// Build in both directions from the temperate world. Draw each next
// radial interval from the masses of its neighbours, then test the full
// set with a separate calculation that also uses their actual apsides.
function neighbours(random:Random,mass:number,R:number,primary:Orb){
  const inner=Math.floor(random()*4);
  const outer=(inner?0:1)+Math.floor(random()*(inner?3:2));
  const planets:Track[]=[];
  for(const inside of [true,false]){
    let previous=primary,axis=R;
    for(let i=0;i<(inside?inner:outer);i++){
      const rocky=inside?random()<.87:random()<.38;
      const radius=rocky?2.65e6+7.7e6*random():1.65e7+random()*(inside?1.5e7:4.5e7);
      const density=rocky?3450+2200*random()+radius*.0001:840+1140*random();
      const body=sphere(radius,density,rocky?10+52*random():9+17*random());
      const gap=.14+.22*random()+9.4*Math.cbrt((previous.mass+body.mass)/(3*mass));
      const ratio=(2+gap)/(2-gap);
      axis*=inside?1/ratio:ratio;
      if(axis<.075*R||axis>7*R)break;
      planets.push(track(mass,body,axis,random,"planet"));
      previous=body;
    }
  }
  return planets;
}

// Sample a disc in log radius, keeping room on either side of the sea.
// Placement never depends on the camera or whether a transit is in view.
function moonsAround(random:Random,primary:Orb,observer:Track,limit:number,count:number){
  const selected:Track[]=[observer],R=primary.radius;
  const min=Math.max(2.34*R,2.6*R*Math.cbrt(primary.density/3300));
  const max=Math.min(52*R,.86*limit);
  for(let i=0;i<1+count;i++){
    for(let trial=0;trial<40;trial++){
      const axis=min*(max/min)**random();
      const distance=Math.hypot(observer.axis,axis);
      const radius=Math.min(distance*(.0023+.0045*random()),(.035+.08*random())*R,5.4e6);
      const body=sphere(radius,random()<.26?1300+950*random():2700+1450*random(),24);
      if(axis<2.62*R*Math.cbrt(primary.density/body.density))continue;
      if(selected.some(t=>Math.abs(axis-t.axis)<(axis+t.axis)*
        (.034+2.8*Math.cbrt((body.mass+t.body.mass)/(3*primary.mass)))))continue;
      selected.push(track(primary.mass,body,axis,random,"moon"));
      break;
    }
    if(selected.length!==i+2)return;
  }
  return selected.slice(1);
}

function assemble(random:Random,count:number,giant:boolean,depth:number):OrbitPlan|undefined{
  // Approximate main sequence around the Sun with scatter for age and
  // composition. Photosphere, flux and angular size use the same star.
  const solar=.87+.32*random();
  const starMass=solar*1.98847e30;
  const starRadius=6.957e8*solar**.8*(.958+.084*random());
  const starLuminosity=3.828e26*solar**4*(.91+.18*random());
  const starTemperature=(starLuminosity/(4*Math.PI*5.670374419e-8*starRadius**2))**.25;
  const starDistance=Math.sqrt(starLuminosity/(4*Math.PI*(1180+302*random())));
  const pressure=76000+63000*random();
  const seaAlbedo=.217+.148*random();
  const ocean={pressure,opticalDepth:(.61+.39*random())*(pressure/1e5)**.4,
    internalHeat:.043+.105*random()};
  const planetAlbedo=.12+.46*random();

  const radius=giant?3.2e7+4.65e7*random():1.07e7+4.7e6*random();
  const density=giant?965+1210*random():5080+2060*random();
  const spin=(random()<.08?-1:1)*(giant?8+11*random():14+41*random());
  const primary=sphere(radius,density,spin,random()<(giant?.69:.30)?1.50+.44*random():0);
  const sea=sphere(3.69e6+random()*(giant?2.67e6:.67e6),4260+1340*random(),24);
  const observer=track(primary.mass,sea,radius*((giant?7.2:9.6)+4.6*random()+1.25*(1-depth)),random,"observer");
  primary.albedo=planetAlbedo;
  sea.albedo=seaAlbedo;
  // Large rocky companions settle into a mutual spin lock. The audit
  // checks that the orbit has enough angular momentum to support it.
  if(!giant)primary.spinRate=observer.rate;
  const limit=.35*starDistance*Math.cbrt(primary.mass/(3*starMass));
  const satellites=moonsAround(random,primary,observer,limit,count);
  if(!satellites)return;
  const [navigator,...moons]=satellites;
  const siblings=neighbours(random,starMass,starDistance,primary);
  for(const {body} of [...satellites,...siblings]){
    body.albedo=body.density<2100?.34+.39*random():.085+.38*random();
  }
  return {starMass,starDistance,starRadius,starLuminosity,starTemperature,ocean,primary,observer,navigator,moons,siblings,
    obliquity:(random()-.5)*.46};
}

export function orbitPlan(seed:number,depth:number,skySeed?:number):OrbitPlan{
  if(!Number.isFinite(seed)||!Number.isFinite(depth)||(skySeed!==undefined&&!Number.isFinite(skySeed)))throw RangeError("Invalid system seed or depth");
  const stream=(name:string,i:number)=>skySeed===undefined?
    seededRandom(stableSeed(seed,name,i)):skyRandom(seed,skySeed,name,i);
  for(let attempt=0;attempt<128;attempt++){
    // Resample the architecture as well as the elements when a tightly
    // packed design cannot pass. Never substitute a stock system.
    const system=stream("architecture",Math.floor(attempt/6));
    const count=Math.floor(system()*3),giant=system()<.41;
    const candidate=assemble(stream("assembly",attempt),count,giant,
      Math.max(0,Math.min(1,depth)));
    if(candidate&&!auditOrbit(candidate).length&&!orbitStability(candidate).length)return candidate;
  }
  throw Error("No admissible system for this seed");
}
