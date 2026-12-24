import * as THREE from "three";
import {GRAVITY,type OrbitPlan} from "./orbitPlan";
import {seededRandom,stableSeed} from "./viewModel";
import type {Terrain} from "./vistaLight";

const tau=2*Math.PI;
const unit=(x:number)=>Math.min(1,Math.max(0,x));

// Earth-albedo equilibrium at the host orbit, using L ~ M^4 over this
// generator's small range of stellar masses. The satellite calculation
// uses the synchronous, low-eccentricity dissipation law, spread across
// its surface (W/m²). The unknown k2/Q is held at .003 for comparison.
export function surfaceConditions(plan:OrbitPlan,index:number){
  const track=index ? plan.moons[index-1] : undefined;
  const body=track?.body??plan.primary;
  const gravity=GRAVITY*body.mass/body.radius**2;
  const equilibrium=255*(plan.starMass/1.98847e30)*Math.sqrt(149597870700/plan.starDistance);
  const tidalFlux=track ? 10.5*.003*GRAVITY*plan.primary.mass**2*body.radius**3*
    track.rate*track.eccentricity**2/(4*Math.PI*track.axis**6) : 0;
  // Add the absorbed stellar and tidal powers before converting back to
  // effective temperature. These are long-term proxies, not a forecast.
  const temperature=(equilibrium**4+tidalFlux/5.670374419e-8)**.25;
  // Escape energy relative to molecular thermal energy, scaled to Earth.
  const retention=unit((gravity*body.radius/6.25e7)*(255/temperature)*2);
  return {body,gravity,equilibrium,temperature,tidalFlux,retention};
}

// Select the broad surface material before growing local features. A moon
// with a volatile-rich interior can have an active or frozen outer shell.
export function terrainFor(plan:OrbitPlan,index:number,random:()=>number):Terrain{
  const {body,temperature,tidalFlux,retention}=surfaceConditions(plan,index);
  const draw=random();
  if(body.radius>30000000)return draw<unit(.5+(temperature-230)/230)?"agate":"jet";
  if(index){
    if(tidalFlux>1.4 && (body.density>2000 || temperature>330))return "caldera";
    if(body.density<2000 && temperature<270)return "frost";
    if(retention<.14)return "basalt";
    return draw<unit(tidalFlux*.5)?"caldera":draw<.65?"basalt":"ochre";
  }
  // A range of greenhouse offsets and volatile inventories lets two
  // similarly irradiated planets take different evolutionary paths.
  const warmth=temperature+retention*(18+52*random());
  if(draw<.12+.20*unit((warmth-298)/50))return "caldera";
  if(warmth<254)return "frost";
  if(warmth>340 || draw>.72)return "ochre";
  return "ocean";
}

function pigment(hue:number,saturation:number,lightness:number){
  return new THREE.Color().setHSL(hue/360,saturation,lightness,THREE.SRGBColorSpace);
}

// Inherit a common mineral inventory at formation. Density and weathering
// change its expression on each world, even between two nearby siblings.
function palette(terrain:Terrain,iron:number,volatile:number,warm:number,random:()=>number){
  const oxide=9+42*(1-iron)+16*(random()-.5);
  const brine=166+50*volatile+22*(random()-.5);
  const dark=206+54*random();
  const grade=.44+.28*random();
  if(terrain==="agate" || terrain==="jet"){
    // Keep a coherent chromophore through the shadow and high cloud.
    // The contrasting condensate shows only in the storm walls and veins.
    const amber=random()<.18*iron+.53*warm+(terrain==="jet"?-.05:.28);
    const hue=amber ? oxide-45+64*random() : brine-48+117*random();
    const shear=amber?1:-1;
    return {tint:pigment(hue,.72+.21*random(),grade).getHex(),
      low:pigment(hue-21*shear,.62+.21*random(),.27+.12*random()),
      high:pigment(hue+26*shear,.74,.72+.17*random()),
      mineral:pigment(amber?brine:oxide,.85,.64)};
  }
  const shore=pigment(oxide+10,.69,.72);
  const crown=pigment(brine,.73,.91);
  const shale=pigment(dark,.38,.23);
  if(terrain==="ocean")return {
    tint:pigment(brine,.66+.21*random(),.21+.42*grade).getHex(),low:pigment(brine+22,.79,.25),
    high:pigment(75+76*volatile,.35+.19*random(),grade*.78),mineral:shore,
  };
  if(terrain==="frost")return {
    tint:pigment(brine+20,.63+.17*random(),.31+.54*grade).getHex(),low:pigment(brine+38,.63,.33),high:crown,
    mineral:pigment(oxide,.49,.64).lerp(pigment(brine-10,.73,.64),volatile),
  };
  if(terrain==="basalt")return {
    tint:pigment(oxide-12,.09+.23*random(),grade).getHex(),low:shale,high:pigment(oxide,.21,grade+.12),
    mineral:pigment(dark,.29,.71),
  };
  return {tint:pigment(oxide,.63,grade).getHex(),
    low:shale.lerp(pigment(oxide-9,.55,.32),terrain==="ochre"?.77:.18),
    high:shore,mineral:pigment(oxide+9,.79,.83)};
}

// Each column is a point on the unit globe, with an independent uplift
// bias. The two greatest dot products at a sample locate its nearest
// plates and their shared fault. The extra rotation de-correlates the
// distribution from the spin poles without duplicating the sphere mesh.
function provinces(random:()=>number){
  const rotation=new THREE.Quaternion().setFromEuler(new THREE.Euler(
    tau*random(),Math.asin(2*random()-1),tau*random(),"YXZ"));
  const plates=new THREE.Matrix4();
  for(let i=0;i<4;i++){
    const y=(i+.17+.66*random())*.5-1;
    const r=Math.sqrt(1-y*y),angle=i*2.39996323+.96*(random()-.5);
    const point=new THREE.Vector3(Math.cos(angle)*r,y,Math.sin(angle)*r).applyQuaternion(rotation);
    point.toArray(plates.elements,4*i);
    plates.elements[4*i+3]=.38*(random()-.5);
  }
  return plates;
}

function vortex(random:()=>number,side:number,scale:number){
  const y=side*(.09+.54*random());
  const radius=Math.sqrt(1-y*y),longitude=random()*tau;
  const width=scale*(.18+.22*random());
  return new THREE.Vector4(radius*Math.cos(longitude),y,radius*Math.sin(longitude),1/(width*width));
}

// Built once from the accepted orbit. All per-fragment inputs are small,
// immutable uniforms. A standalone globe can also use a temperate profile.
export function planetProfile(seed:number,terrain:Terrain,plan?:OrbitPlan,index=0){
  const conditions=plan ? surfaceConditions(plan,index) : undefined;
  const {temperature=255,gravity=9.81,retention=1,tidalFlux=0,body}=conditions??{};
  const family=seededRandom(stableSeed("nebular-minerals",plan?.primary.mass??seed));
  const random=seededRandom(stableSeed(seed,"surface"));
  const iron=unit(.63*family()+.37*unit(((body?.density??3500)-1250)/4250));
  const warm=unit((temperature-160)/170);
  const volatile=unit(.44*family()+.34*(1-warm)+.22*random());
  const colors=palette(terrain,iron,volatile,warm,seededRandom(stableSeed(seed,"pigment")));
  const heating=tidalFlux/(.7+tidalFlux);
  const activity=unit(.15+.49*random()+.49*heating+(terrain==="caldera"?.31:0));
  const ice=unit((251-temperature)/85+.27*(volatile-.5)-.32*heating);
  const sea=.44+.15*volatile+.09*(random()-.5);
  const clouds=unit(.23+.44*retention+.32*volatile+.29*(random()-.5));
  const air=terrain==="basalt"?0:unit(.11+.74*Math.sqrt(retention)+.15*volatile);
  // The jet count scales as the square root of equatorial speed over
  // characteristic wind speed (Rhines scaling). Fast rotation favours
  // narrower bands. Weather drifts relative to the rotating surface.
  const radius=body?.radius??6371000;
  const spin=body?.spinRate??.0001;
  const windSpeed=(38+156*random())*(.78+.5*warm);
  const jets=THREE.MathUtils.clamp(.148*Math.sqrt(radius*Math.abs(spin)/windSpeed),.56,1.86);
  const drift=Math.sign(spin)*windSpeed/radius;
  const scale=1/Math.sqrt(jets);
  const side=random()<.5?1:-1;
  return {...colors,
    plates:provinces(random),
    climate:new THREE.Vector4(sea,ice,clouds,air),
    // Basin frequency, ridge uplift, extent of crustal faulting, erosion.
    geology:new THREE.Vector4(1.7+3.5*random(),.14+.25*random()/(1+gravity/22),activity,.33+.59*random()),
    winds:new THREE.Vector4(jets,drift,.49+.91*random(),.18+.64*random()),
    stormA:vortex(random,side,scale),stormB:vortex(random,-side,scale*.78),
  };
}
export type PlanetProfile=ReturnType<typeof planetProfile>;
