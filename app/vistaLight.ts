import * as THREE from "three";
import {GRAVITY} from "./orbitPlan";
import {planetProfile,terrainFor,type PlanetProfile} from "./planetProfile";
import {arrangeOrbits,projectOrbits,sightline} from "./orbitalView";
import {spinPole,stellarLight,uncovered} from "./orbitRadiance";
import {planComet} from "./vistaComet";
import {systemChart, type Observation} from "./skySystem";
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
  observation?:Observation;
  skyRotation?:THREE.Matrix3;
  chartSeed:number; skySeed:number; region:string; time:SkyTime; theme:"dark"|"light";
  sun:THREE.Vector3; moon:THREE.Vector3; fog:number;
  pigments:readonly [number,number,number,number,number,number,number];
};

export type Terrain="agate"|"ocean"|"caldera"|"frost"|"ochre"|"jet"|"basalt";
export interface VistaWorld {
  epoch?:number;
  beam?:THREE.Color;
  inclination?:number;
  node?:number;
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
  const {chartSeed,skySeed,pigments,observation}=s;
  const chart=observation??systemChart(chartSeed,skySeed);
  const {id}=chart;
  const {plan,frame,views}=observation?projectOrbits(chart.plan,observation.frame):arrangeOrbits(chart.plan,id);
  const issues=auditOrbit(plan);
  if(issues.length)throw Error("Invalid orbit after framing "+issues.join(","));
  // Align the nodes with the orbit normal. Tilt the equator relative to
  // that plane instead of rolling the rings independently of the moons.
  const beam=stellarLight(plan);
  const worlds=views.map(({direction,angularRadius,extent},i):VistaWorld=>{
    const key=stableSeed(id,"body",i);
    const random=seededRandom(key);
    const body=i?plan.moons[i-1].body:plan.primary;
    const terrain=terrainFor(plan,i,random);
    const profile=planetProfile(key,terrain,plan,i);
    const dye=new THREE.Color(minerals[terrain]).lerp(new THREE.Color(pigments[i?5:2]),.08+.21*random())
      .lerp(new THREE.Color(pigments[6]),random()*.13).lerp(new THREE.Color(profile.tint),.6);
    const rate=Math.sqrt(GRAVITY*body.mass/body.radius**3);
    // The double-synchronous pair shares a pole. A faster giant can
    // retain an oblique equator. Every moon follows its own track.
    const inclination=i?plan.moons[i-1].inclination:
      body.spinRate===plan.observer.rate?0:.055+.28*random();
    const node=i?plan.moons[i-1].node:random()*2*Math.PI;
    const pole=spinPole(new THREE.Vector3(),frame,inclination,node,0);
    const vertical=Math.abs(direction.y)>.9999?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0);
    const right=direction.clone().cross(vertical).normalize();
    const up=right.clone().cross(direction);
    const ascending=Math.atan2(-pole.dot(right),pole.dot(up));
    // Relative spin in the co-rotating observer frame. Icy lanes follow
    // the same gravitational parameter as the satellites at larger radii.
    return {direction,beam,epoch:frame.epoch,seed:key,terrain,profile,ringed:body.ringOuter>0,angularRadius,extent,dye,
      spinRate:body.spinRate-plan.observer.rate,ringRate:rate,ringOuter:body.ringOuter,
      inclination,node,axialTilt:Math.asin(THREE.MathUtils.clamp(-pole.dot(direction),-1,1)),roll:ascending};
  });
  const comet=planComet(plan,id,frame);
  return {plan,frame,views,worlds,comet};
}

export function vistaWorlds(s:VistaSettings){return vistaArchitecture(s).worlds;}

export function makeVista(s:VistaSettings,field?:ReturnType<typeof acquireDisc>){
  const {chartSeed,theme,time,fog,pigments}=s;
  const architecture=vistaArchitecture(s);
  const {worlds}=architecture;
  const night=time==="night",gold=time==="dawn"||time==="dusk";
  const [top,middle,horizon]=skyCanopyColors(SKY_CANOPY_COLORS[theme][time],theme,time,fog).map(c=>new THREE.Color(c));
  const system=vistaDesign(chartSeed,s.skySeed);
  const cool=new THREE.Color(system.blue).offsetHSL(system.hueShift,0,0).lerp(new THREE.Color(pigments[2]),.11);
  const warm=new THREE.Color(system.core).offsetHSL(system.hueShift,0,0).lerp(new THREE.Color(pigments[6]),.11);
  const beam=new THREE.Color(night?0xc1daff:gold?0xffbf86:0xfff5da).multiply(worlds[0].beam!);
  const {basis}=galacticFrame(chartSeed,s.skySeed,s.skyRotation);
  const disc=basis.elements;
  const transmission=1-.82*THREE.MathUtils.smoothstep(fog,.005,.055);
  const direct=transmission*(night?.62:gold?2.05:3.2);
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
  const base=new Float32Array(rays.length);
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
    sample.copy(middle).lerp(top,h).lerp(horizon,(1-h)**5);
    const ambient=y<0?.26:.91;
    const tint=power*plane/(1+old+young);
    const a=power*.05+tint*old,b=power*.05+tint*young;
    base[i]=ambient*sample.r+a*warm.r+b*cool.r;
    base[i+1]=ambient*sample.g+a*warm.g+b*cool.g;
    base[i+2]=ambient*sample.b+a*warm.b+b*cool.b;
    data[k+3]=0x3c00; // half precision 1
  }
  if(!field)paths.dispose();
  const probe=new THREE.DataTexture(data,W,H,THREE.RGBAFormat,THREE.HalfFloatType);
  probe.name="celestial-radiance";probe.wrapS=THREE.RepeatWrapping;
  probe.minFilter=probe.magFilter=THREE.LinearFilter;
  probe.generateMipmaps=false;
  const seekLight=movingLight(s,architecture,probe,base,beam,power,direct);
  return {probe,...architecture,direction:worlds[0].direction,seekLight};
}

// Integrate only the moving lobes over the immutable atmosphere and
// galactic columns. Water, hulls and aircraft keep the same texture and
// sampler binding. Seek by absolute time, even across cached cameras.
function movingLight(s:VistaSettings,architecture:ReturnType<typeof vistaArchitecture>,probe:THREE.DataTexture,
  base:Float32Array,beam:THREE.Color,power:number,direct:number){
  const {worlds,views,plan,frame}=architecture;
  const {starRadius}=plan;
  const star=new THREE.Vector3(),solar=new THREE.Vector3(),light=new THREE.Vector3();
  const ray=new THREE.Vector3(),delta=new THREE.Vector3();
  const sea=new THREE.Vector3(0,-plan.observer.body.radius,0);
  const lobes=worlds.map((w,i)=>({
    direction:w.direction.clone(),dye:w.dye.clone().multiply(w.beam!),track:i?plan.moons[i-1]:undefined,
    centre:w.direction.clone().multiplyScalar(views[i].distance),
    radius:i?plan.moons[i-1].body.radius:plan.primary.radius,
    width:0,gain:0,range:views[i].distance,
  }));
  const moon={track:plan.navigator,centre:new THREE.Vector3(),radius:plan.navigator.body.radius};
  const casters=[...lobes,moon];
  const data=probe.image.data as Uint16Array,half=THREE.DataUtils.toHalfFloat;
  // Bound the beam's motion to less than 1/256 of a probe texel.
  // No update work or texture upload on intermediate display frames.
  let speed=plan.observer.rate;
  for(const {track} of casters){
    if(!track)continue;
    const e=track.eccentricity;
    const minRange=Math.abs(track.axis-plan.observer.axis)-e*track.axis-plan.observer.body.radius;
    const v=track.axis*(track.rate*Math.sqrt((1+e)/(1-e))+plan.observer.rate*(1+e));
    speed=Math.max(speed,v/Math.max(track.body.radius,minRange));
  }
  const step=Math.min(.5,Math.PI/(H*256*speed));
  let last=NaN;
  // Approximate broad eclipse energy by the overlap of the two discs
  // in the stellar projection. Fine shadow edges are resolved per pixel.
  function coverage(centre:THREE.Vector3,r:number){
    ray.subVectors(star,centre).normalize();
    let visible=1;
    for(let j=0;j<=casters.length;j++){
      const other=j===casters.length?sea:casters[j].centre;
      if(other===centre)continue;
      delta.subVectors(other,centre);
      const along=delta.dot(ray);
      if(along<=0)continue;
      const R=j===casters.length?plan.observer.body.radius:casters[j].radius;
      const square=delta.lengthSq()-along*along;
      if(square<(r+R)**2)visible*=uncovered(r,R,Math.sqrt(Math.max(0,square)));
    }
    return visible;
  }
  function seekLight(seconds:number){
    const tick=Math.round(seconds/step);
    if(last===tick)return;
    last=tick;
    const t=tick*step;
    frame.starVector(star,t);
    solar.copy(star).normalize();
    sightline(moon.centre,frame,moon.track,t);
    for(let j=1;j<lobes.length;j++){
      const b=lobes[j];
      sightline(b.centre,frame,b.track!,t);
      b.range=b.centre.length();
      b.direction.copy(b.centre).divideScalar(b.range);
    }
    // The navigation moon also waxes, wanes and enters the host's
    // shadow. Its direction and that of its illumination are distinct.
    let gain=1;
    if(s.time==="night"){
      light.copy(moon.centre).normalize();
      const lit=.5-.5*light.dot(ray.subVectors(star,moon.centre).normalize());
      gain=lit*coverage(moon.centre,moon.radius);
    }else{
      light.copy(solar);
      const slope=starRadius/star.length();
      for(let j=0;j<casters.length;j++){
        const body=casters[j],d=body.centre.dot(solar);
        if(d<=0)continue;
        const square=body.centre.lengthSq()-d*d;
        if(square<(body.radius+slope*d)**2)gain*=uncovered(slope*d,body.radius,Math.sqrt(Math.max(0,square)));
      }
    }
    const key=direct*gain*THREE.MathUtils.smoothstep(light.y,-.18,.06)*plan.starDistance**2/star.lengthSq();
    for(let j=0;j<lobes.length;j++){
      const b=lobes[j];
      b.width=1/Math.max(.002,4*(1-Math.sqrt(1-(b.radius/b.range)**2)));
      let visible=coverage(b.centre,b.radius);
      for(let k=0;k<casters.length;k++){
        const other=casters[k];
        if(b===other)continue;
        const depth=other.centre.dot(b.direction);
        if(depth<=0||depth>=b.range)continue;
        const size=b.radius*depth/b.range;
        const square=other.centre.lengthSq()-depth*depth;
        if(square<(size+other.radius)**2)visible*=uncovered(size,other.radius,Math.sqrt(Math.max(0,square)));
      }
      const phase=.5-.5*b.direction.dot(ray.subVectors(star,b.centre).normalize());
      b.gain=power*(.28+.72*phase*visible);
    }
    for(let i=0,k=0;i<rays.length;i+=3,k+=4){
      const x=rays[i],y=rays[i+1],z=rays[i+2];
      const lobe=x*light.x+y*light.y+z*light.z;
      let red=base[i],green=base[i+1],blue=base[i+2];
      if(lobe>0){
        const p2=lobe*lobe,p4=p2*p2,p8=p4*p4,p16=p8*p8,p32=p16*p16,p64=p32*p32;
        const scatter=key*p8*(.16+.84*p64*p64*p32*p2);
        red+=scatter*beam.r;green+=scatter*beam.g;blue+=scatter*beam.b;
      }
      for(let j=0;j<lobes.length;j++){
        const b=lobes[j],d=b.direction;
        const l=1-(1-x*d.x-y*d.y-z*d.z)*b.width;
        if(l<=0)continue;
        const energy=l*l*l*b.gain;
        red+=energy*b.dye.r;green+=energy*b.dye.g;blue+=energy*b.dye.b;
      }
      data[k]=half(red);data[k+1]=half(green);data[k+2]=half(blue);
    }
    probe.needsUpdate=true;
  }
  seekLight(0);
  return seekLight;
}

type Entry={users:number;vista:ReturnType<typeof makeVista>};
const caches=new WeakMap<object,Map<string,Entry>>();
// A voyage has one environment for every camera, including the matching
// submerged view. A weather revision keeps the old map until its last draw.
export function acquireVista(owner:object,settings:VistaSettings,material:THREE.Material){
  let cache=caches.get(owner);
  if(!cache){cache=new Map();caches.set(owner,cache);}
  const s=settings;
  const key=[s.region,s.time,s.theme,s.fog,s.chartSeed,s.skySeed,s.observation?.frame.epoch,...(s.skyRotation?.elements??[]),...s.pigments,...s.sun,...s.moon].join("/");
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
