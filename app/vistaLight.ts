import * as THREE from "three";
import {GRAVITY,orbitPlan} from "./orbitPlan";
import {planetProfile,terrainFor,type PlanetProfile} from "./planetProfile";
import {arrangeOrbits} from "./orbitalView";
import {planComet} from "./vistaComet";
import {auditOrbit} from "./orbitAudit";
import {vistaDesign} from "./vistaDesign";
import {galacticFrame} from "./galacticLight";
import {acquireDisc,projectDisc,spiralDisc} from "./spiralDisc";
import {SKY_CANOPY_COLORS, skyCanopyColors, type SkyTime} from "./skyAtmosphere";
import {seededRandom, stableSeed} from "./viewModel";

// An equirectangular, linear-light environment. The artwork supplies the
// large-scale bounce. Glints, ripples and brush fibres remain in their
// original full-resolution materials. U runs from south through west to
// north at .5, V from nadir to zenith.
export const vistaLightGLSL=/* glsl */`
  uniform highp sampler2D vistaProbe;
  vec3 vistaRadiance(vec3 ray){
    vec2 uv=vec2(.5+.159154943*atan(ray.x,-ray.z+1e-7),.5+.318309886*asin(clamp(ray.y,-1.,1.)));
    return textureLod(vistaProbe,uv,0.).rgb;
  }
`;
const bindings=new WeakMap<THREE.Material,THREE.Texture>();
export function bindVista(material:THREE.Material,probe:THREE.Texture){bindings.set(material,probe);}
export function vistaFor(material:THREE.Material){return bindings.get(material);}

const W=96,H=48;
// Unit rays are independent of voyage and time. Allocate once, never in
// camera motion or the render loop.
const rays=new Float32Array(W*H*3);
for(let y=0;y<H;y++){
  const el=Math.PI*((y+.5)/H-.5),r=Math.cos(el);
  for(let x=0;x<W;x++){
    const az=2*Math.PI*((x+.5)/W-.5),i=3*(y*W+x);
    rays[i]=r*Math.sin(az);rays[i+1]=Math.sin(el);rays[i+2]=-r*Math.cos(az);
  }
}

export type VistaSettings={
  chartSeed:number; skySeed:number; region:string; time:SkyTime; theme:"dark"|"light";
  sun:THREE.Vector3; moon:THREE.Vector3; fog:number;
  pigments:readonly [number,number,number,number,number,number,number];
};

export type Terrain="agate"|"ocean"|"caldera"|"frost"|"ochre"|"jet"|"basalt";
export interface VistaWorld {
  direction:THREE.Vector3;
  seed:number;
  terrain:Terrain;
  profile?:PlanetProfile;
  ringed:boolean;
  angularRadius:number;
  extent:number;
  dye:THREE.Color;
  spinRate?:number;
  ringRate?:number;
  axialTilt?:number;
  roll?:number;
  ringOuter?:number;
}
const minerals:Record<Terrain,number>={
  agate:0xaa84e3,ocean:0x168eac,caldera:0xb15755,basalt:0x95888f,
  frost:0x83cfe1,ochre:0xe99958,jet:0x4b62cc,
};

export function vistaArchitecture(s:VistaSettings){
  const {chartSeed,skySeed,region,sun,moon,pigments}=s;
  const {seed,depth}=vistaDesign(chartSeed,skySeed);
  const id=stableSeed(seed,region,"orbit");
  const {plan,frame,views}=arrangeOrbits(orbitPlan(id,depth),id,depth,sun,moon);
  const issues=auditOrbit(plan);
  if(issues.length)throw Error("Invalid orbit after framing "+issues.join(","));
  // Align the nodes with the orbit normal. Tilt the equator relative to
  // that plane instead of rolling the rings independently of the moons.
  const pole=frame.y;
  const worlds=views.map(({direction,angularRadius,extent},i):VistaWorld=>{
    const key=stableSeed(id,"body",i);
    const random=seededRandom(key);
    const body=i?plan.moons[i-1].body:plan.primary;
    const terrain=terrainFor(plan,i,random);
    const profile=planetProfile(key,terrain,plan,i);
    const dye=new THREE.Color(minerals[terrain]).lerp(new THREE.Color(pigments[i?5:2]),.08+.21*random())
      .lerp(new THREE.Color(pigments[6]),random()*.13).lerp(new THREE.Color(profile.tint),.6);
    const rate=Math.sqrt(GRAVITY*body.mass/body.radius**3);
    const right=direction.clone().cross(new THREE.Vector3(0,1,0)).normalize();
    const up=right.clone().cross(direction);
    const ascending=Math.atan2(-pole.dot(right),pole.dot(up));
    // Relative spin in the co-rotating observer frame. Icy lanes follow
    // the same gravitational parameter as the satellites at larger radii.
    return {direction,seed:key,terrain,profile,ringed:body.ringOuter>0,angularRadius,extent,dye,
      spinRate:body.spinRate-plan.observer.rate,ringRate:rate,ringOuter:body.ringOuter,
      axialTilt:.09+.54*random(),roll:ascending+.34*(random()-.5)};
  });
  const comet=planComet(plan,id,sun,moon,worlds);
  return {plan,frame,views,worlds,comet};
}

export function vistaWorlds(s:VistaSettings){return vistaArchitecture(s).worlds;}

export function makeVista(s:VistaSettings,field?:ReturnType<typeof acquireDisc>){
  const {sun,moon,chartSeed,theme,time,fog,pigments}=s;
  const architecture=vistaArchitecture(s);
  const {worlds}=architecture;
  const night=time==="night",gold=time==="dawn"||time==="dusk";
  const bounce=worlds.map(w=>({
    direction:w.direction, dye:w.dye,
    width:1/Math.max(.002,4*(1-Math.cos(w.angularRadius))),
    gain:.28+.72*Math.max(0,-w.direction.dot(sun)),
  }));
  const [top,middle,horizon]=skyCanopyColors(SKY_CANOPY_COLORS[theme][time],theme,time,fog).map(c=>new THREE.Color(c));
  const system=vistaDesign(chartSeed,s.skySeed);
  const cool=new THREE.Color(system.blue).offsetHSL(system.hueShift,0,0).lerp(new THREE.Color(pigments[2]),.11);
  const warm=new THREE.Color(system.core).offsetHSL(system.hueShift,0,0).lerp(new THREE.Color(pigments[6]),.11);
  const beam=new THREE.Color(night?0xc1daff:gold?0xffbf86:0xfff5da);
  const {basis}=galacticFrame(chartSeed,s.skySeed);
  const disc=basis.elements;
  const light=night?moon:sun;
  const transmission=1-.82*THREE.MathUtils.smoothstep(fog,.005,.055);
  const direct=transmission*(night?.62:gold?2.05:3.2)*THREE.MathUtils.smoothstep(light.y,-.18,.06);
  // The broad reflection uses the same observer and foreground dust
  // columns as the chart. Reconstruct the low-frequency, untextured
  // light once per voyage, before the water and metal sample the probe.
  const profile=field?.profile??spiralDisc(system);
  const paths=field?.columns??projectDisc(profile);
  const {width:bins,height:shells}=paths.image;
  const lightPaths=paths.image.data as Uint16Array;
  const scalar=THREE.DataUtils.fromHalfFloat;
  const power=(theme==="light"?1.12:.97)*(night?.135:gold?.20:.12)*transmission;
  const data=new Uint16Array(W*H*4);
  const sample=new THREE.Color();
  const half=THREE.DataUtils.toHalfFloat;
  for(let i=0,k=0;i<rays.length;i+=3,k+=4){
    const x=rays[i],y=rays[i+1],z=rays[i+2],h=Math.abs(y);
    const lat=x*disc[1]+y*disc[4]+z*disc[7];
    const along=x*disc[0]+y*disc[3]+z*disc[6];
    const centre=-(x*disc[2]+y*disc[5]+z*disc[8]);
    let old=0,young=0;
    const plane=1-THREE.MathUtils.smoothstep(Math.abs(lat)/system.thickness,.27,.63);
    if(plane>0){
      const az=Math.atan2(along,centre)/(2*Math.PI);
      const column=Math.floor((az-Math.floor(az))*bins)%bins;
      const secant=1/Math.sqrt(1-lat*lat),slope=Math.abs(lat)*secant/profile.scaleHeight;
      for(let shell=shells-1;shell>=0;shell--){
        const start=4*(shell*bins+column);
        const h=slope*scalar(lightPaths[start+3]);
        const thin=Math.exp(-.685*h);
        const optical=secant*scalar(lightPaths[start+2])*thin*thin;
        if(shell===1)old+=Math.max(0,centre)*Math.exp(-8.4*Math.hypot(along,1.38*lat))*2;
        const red=Math.exp(-.51*optical),blue=Math.exp(-1.18*optical);
        old=red*(red*old+.36*secant*scalar(lightPaths[start])*Math.exp(-.53*h));
        young=blue*(blue*young+.74*secant*scalar(lightPaths[start+1])*thin);
      }
    }
    const lobe=Math.max(0,x*light.x+y*light.y+z*light.z);
    // The probe stores only broad bounce. Angular width and solar phase
    // come from each actual world, including the distant companions.
    let red=0,green=0,blue=0;
    for(let j=0;j<bounce.length;j++){
      const {direction:d,dye,width,gain}=bounce[j];
      const l=1-(1-x*d.x-y*d.y-z*d.z)*width;
      if(l<=0)continue;
      const energy=power*l*l*l*gain;
      red+=energy*dye.r;green+=energy*dye.g;blue+=energy*dye.b;
    }
    sample.copy(middle).lerp(top,h).lerp(horizon,(1-h)**5);
    const ambient=y<0?.26:.91;
    const scatter=direct*(.16*lobe**8+.84*lobe**170);
    const tint=power*plane/(1+old+young);
    const a=power*.05+tint*old,b=power*.05+tint*young;
    data[k]=half(ambient*sample.r+scatter*beam.r+a*warm.r+b*cool.r+red);
    data[k+1]=half(ambient*sample.g+scatter*beam.g+a*warm.g+b*cool.g+green);
    data[k+2]=half(ambient*sample.b+scatter*beam.b+a*warm.b+b*cool.b+blue);
    data[k+3]=half(1);
  }
  if(!field)paths.dispose();
  const probe=new THREE.DataTexture(data,W,H,THREE.RGBAFormat,THREE.HalfFloatType);
  probe.name="celestial-radiance";probe.wrapS=THREE.RepeatWrapping;
  probe.minFilter=probe.magFilter=THREE.LinearFilter;
  probe.generateMipmaps=false;probe.needsUpdate=true;
  return {probe,...architecture,direction:worlds[0].direction};
}

type Entry={users:number;vista:ReturnType<typeof makeVista>};
const caches=new WeakMap<object,Map<string,Entry>>();
// A voyage has one environment for every camera, including the matching
// submerged view. A weather revision keeps the old map until its last draw.
export function acquireVista(owner:object,settings:VistaSettings,material:THREE.Material){
  let cache=caches.get(owner);
  if(!cache){cache=new Map();caches.set(owner,cache);}
  const s=settings;
  const key=[s.region,s.time,s.theme,s.fog,s.chartSeed,s.skySeed,...s.pigments,...s.sun,...s.moon].join("/");
  let entry=cache.get(key);
  if(!entry){
    const field=acquireDisc(owner,vistaDesign(s.chartSeed,s.skySeed),material);
    entry={users:0,vista:makeVista(s,field)};
    cache.set(key,entry);
  }
  entry.users++;
  function dispose(){
    material.removeEventListener("dispose",dispose);
    if(--entry!.users===0){
      entry!.vista.probe.dispose();cache!.delete(key);
    }
  }
  material.addEventListener("dispose",dispose);
  return entry.vista;
}
