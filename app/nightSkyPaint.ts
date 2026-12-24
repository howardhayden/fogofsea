import {vistaFor,vistaLightGLSL} from "./vistaLight";
import { vistaDesign } from "./vistaDesign";
import { acquireDisc } from "./spiralDisc";
import { galacticFrame, galacticLight } from "./galacticLight";
import { addFormations, skySources } from "./skyFormations";
import { seededRandom, stableSeed } from "./viewModel";
import { canopyClock, watercolorStudio } from "./skyWatercolor";
import { skyPaintLight, type SkyTime } from "./skyAtmosphere";
import { depthSky } from "./skyDepth";
import { veilSky } from "./skyVeils";
import * as THREE from "three";
import type { CloudRegime } from "./environmentVisuals";
import type { ScenePaintTextures } from "./scenePaintTextures";
import { starfieldNativeColor, type StarfieldPlan, type StarfieldStar } from "./starfield";
import type { ViewLayer } from "./viewModel";

export const nightPanoramaUrl = new URL("./art/sky-fallback.png", import.meta.url).href;

/** In air the polar curtains remain the brightest light. The dedicated star
 * view sees the full painted background even when the aurora is active below. */
export function nightSkyExposure(layer: ViewLayer, auroraVisible: boolean) {
  return layer === "stars" ? 1 : auroraVisible ? .32 : .68;
}

/** Only admitted celestial dust is painted. The underwater sightline stays clear. */
export function nightSkyPaintStrength(
  time: string, layer: ViewLayer, visibleFields: number, horizonDensity: number, clouds: CloudRegime = "clear",
) {
  // Stars is the dedicated celestial chart in every time-of-day preset.
  if (layer === "stars") return 1;
  if (!visibleFields || layer === "subsurface" || time === "day") return 0;
  const darkness = time === "night" ? 1 : time === "dusk" ? 0.13 : 0.08;
  const transmission = 1 - THREE.MathUtils.smoothstep(horizonDensity, 0.009, 0.034);
  const openness = { clear: 1, cumulus: .66, altocumulus: .66, stratocumulus: .22,
    stratus: 0, nimbostratus: 0, cumulonimbus: 0 }[clouds];
  return darkness * transmission * openness;
}

export const SKY_RENDERERS = {
  wash: "Watercolor",
  depth: "Deep light",
  veils: "High clouds",
} as const;
export type SkyRenderer = keyof typeof SKY_RENDERERS;

export const SKY_PAINTINGS = {
  tide: "Peacock tide",
  ember: "Ember sails",
  iris: "Iris bloom",
  reef: "Coral reef",
  orchid: "Orchid dusk",
  monsoon: "Monsoon",
  citron: "Citron sun",
  lagoon: "Blue lagoon",
} as const;
export type SkyPainting = keyof typeof SKY_PAINTINGS;

export const skyLightUrl = new URL("./art/sky-light.png", import.meta.url).href;
export const strokeUrl = new URL("./art/firmament.png", import.meta.url).href;
// Shadow, two fields of light, longitude offset, two glazes and a highlight.
// Water takes the first four values, integrating the reflected light over
// a wider footprint than the sky. Only pigment moves between the stars.
export const plates = {
  tide:    [0x113a9d,0x19efc3,0x9251fd,     0,0x009ce3,0xff6895,0xffdb85],
  ember:   [0x381967,0xf0407b,0xff9e2e,  .335,0xc43e38,0x5367ef,0xffeb94],
  iris:    [0x122bb3,0xc3acff,0x4884fc, -.312,0x6346dd,0xfa84c4,0x79ffef],
  reef:    [0x151768,0xff6458,0x00cabb,  .163,0xb2238c,0xffcf4a,0xffb794],
  orchid:  [0x311478,0xfa49af,0x7246ff, -.183,0x9931d4,0x31c5ed,0xffb173],
  monsoon: [0x122253,0x4f72e8,0x52d4b8,  .455,0x184a93,0xab8ef3,0xdefe95],
  citron:  [0x183353,0xffb62e,0x8ae65c, -.427,0x19896a,0xef5e4d,0xfff4ac],
  lagoon:  [0x091d62,0x3c91ff,0x00dfbd,  .071,0x1151cc,0xad53eb,0xff9994],
} as const satisfies Record<SkyPainting, readonly [number,number,number,number,number,number,number]>;

export function selectPainting(climate: string, time: string): SkyPainting {
  if (time === "dawn") return "reef";
  if (time === "dusk") return "ember";
  return climate === "ocean" ? "iris" : "tide";
}

// Local gas is closer than the extended galactic disc. Project the same
// knots the stars inhabit into the existing irradiance map. Quadratic
// falloff softens a knot's limb. Retain integrated energy for sub-pixel
// sources and wrap longitude, including a kernel crossing either pole.
function localLight(data:Uint8Array,w:number,h:number,nebulae:StarfieldPlan["nebulae"]) {
  const unit=h/Math.PI;
  const add=(v:THREE.Vector3,radius:number,warm:number,blue:number,dust:number)=>{
    const angular=unit*Math.asin(radius/v.length());
    const size=Math.max(1.12,angular);
    const intensity=(angular/size)**2;
    const cx=(.5+Math.atan2(v.x,-v.z)/(2*Math.PI))*w-.5;
    const cy=(.5+Math.atan2(v.y,Math.hypot(v.x,v.z))/Math.PI)*h-.5;
    const cos=Math.cos((cy+.5-h/2)/unit);
    const width=Math.min(w*.5,size/Math.max(.001,cos));
    for(let j=Math.ceil(cy-size);j<=cy+size;j++){
      const reflected=j<0||j>=h;
      const row=j<0?-1-j:j>=h?2*h-j-1:j;
      for(let i=Math.ceil(cx-width);i<cx+width;i++){
        const r2=(((i-cx)*cos)**2+(j-cy)**2)/(size*size);
        if(r2>=1)continue;
        const path=(1-r2)**2*intensity;
        const k=(row*w+((i+(reflected?w/2:0))&(w-1)))*4;
        const transmission=1/(1+dust*path);
        const emission=path*255*Math.sqrt(transmission);
        data[k]=Math.min(255,Math.round(data[k]*transmission+emission*(warm+blue)));
        data[k+1]=Math.min(255,Math.round(data[k+1]*transmission+emission*warm));
        data[k+2]=Math.min(255,Math.round(data[k+2]*transmission+emission*blue));
        data[k+3]=Math.round(data[k+3]*transmission);
      }
    }
  };
  for(const {cloud:c} of nebulae){
    // Integrated recombination cannot exceed the ionizing flux absorbed
    // within the cloud. Only scattered light contributes away from it.
    const luminous=c.luminosity/3.828e26;
    for(const knot of c.knots){
      const depth=knot.mass*c.opacity/(Math.PI*knot.radius**2);
      const incident=luminous/(knot.radius**2+knot.centre.distanceToSquared(c.centre));
      const reflection=.72*(1-Math.exp(-depth))*incident/(incident+22);
      add(knot.centre,knot.radius,0,reflection,depth);
    }
    const density=c.gas/(4*Math.PI/3*c.radius**3);
    const recombination=density*density*c.ionRadius;
    add(c.centre,c.ionRadius,1.65*recombination/(recombination+13),0,0);
  }
}

// Integrate only light from the admitted nebular population. Splat each
// source bilinearly in longitude and latitude so that the distribution
// crosses the meridian smoothly. R stores total flux. The spectral option
// packs the warm, cool and violet excess of the chart into the other three
// channels. A neutral star contributes to flux only. No frame readback.
export function stellarIrradiance(stars: readonly StarfieldStar[], spectrum=false, lightTheme=false, nebulae?: StarfieldPlan["nebulae"]) {
  const width=256, height=128, channels=spectrum?4:1;
  const data=new Uint8Array(width*height*channels);
  for(const {x,y,z,brightness,population,colorIndex} of stars) {
    if(population!=="nebula" || brightness<=0) continue;
    const horizontal=Math.hypot(x,z);
    if(horizontal===0 && y===0) continue;
    const u=(.5+Math.atan2(x,-z)/(2*Math.PI))*width-.5;
    const v=(.5+Math.atan2(y,horizontal)/Math.PI)*height-.5;
    const i=Math.floor(u),j=Math.floor(v);
    const rgb=spectrum ? starfieldNativeColor(lightTheme?"light":"dark",colorIndex) : 0;
    const red=rgb>>16, green=(rgb>>8)&255, blue=rgb&255;
    const warm=Math.min(1,Math.max(0,red-blue)/48);
    const cool=Math.min(1,Math.max(0,Math.max(green,blue)-red)/48);
    const violet=Math.min(1,Math.max(0,Math.min(red,blue)-green)/38);
    // Compensate for the declining solid angle of a texel towards a pole.
    const energy=brightness*173/Math.max(.32,horizontal/Math.hypot(horizontal,y));
    for(let row=0;row<2;row++) for(let col=0;col<2;col++) {
      const k=channels*(THREE.MathUtils.clamp(j+row,0,height-1)*width+((i+col)&(width-1)));
      const flux=(1-Math.abs(i+col-u))*(1-Math.abs(j+row-v))*energy;
      data[k]=Math.min(255,data[k]+Math.round(flux));
      if(spectrum){
        data[k+1]=Math.min(255,data[k+1]+Math.round(flux*warm));
        data[k+2]=Math.min(255,data[k+2]+Math.round(flux*cool));
        data[k+3]=Math.min(255,data[k+3]+Math.round(flux*violet));
      }
    }
  }
  if(spectrum&&nebulae)localLight(data,width,height,nebulae);
  const texture=new THREE.DataTexture(data,width,height,spectrum?THREE.RGBAFormat:THREE.RedFormat);
  texture.wrapS=THREE.RepeatWrapping;
  texture.magFilter=THREE.LinearFilter;
  texture.minFilter=THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps=true;
  texture.needsUpdate=true;
  return texture;
}

const studio=/* glsl */ `
  varying vec3 celestialRay, chartRay;
  uniform sampler2D skyBrush, skyLight, skyDensity;
  uniform vec2 skyWind;
  uniform vec3 skyInk, skyWash, skyFoil, skyGlaze, skyAccent, skyGold;
  uniform float skyShift, nightPaintStrength, nightPaintExposure, skyApplied, skyTransmission;
`;
const washSky=/* glsl */ `
  // A wet edge catches pigment as water leaves the wash. The transitions
  // sit inside one another, so a gap in one reveals several thinner colours.
  vec3 glaze(vec3 base, vec3 pigment, float field, float load) {
    float fill=smoothstep(-.31,.32,field);
    float pool=1.-smoothstep(.0,.09,abs(field+.038));
    vec3 stained=mix(base,pigment,load*(.86*fill+.14*smoothstep(-.084,.012,field)));
    return stained*(1.-.104*pool*load);
  }
  vec3 atmosphere(vec2 p, vec3 look,float irradiance) {
    float cap=1.-smoothstep(.65,.999,abs(look.y));
    float chart=step(.99,nightPaintExposure);
    float polar=1.-step(.5,nightPaintExposure);
    if(cap<=0.) return (skyInk*.57+skyGlaze*.20)*(1.-.24*polar);
    float speed=length(skyWind);
    vec2 flow=skyWind/max(speed,.00001);
    mat2 basis=mat2(flow.x,-flow.y,flow.y,flow.x);
    vec2 eye=basis*cameraPosition.xz;
    vec2 bearing=basis*look.xz;
    float a=6.28318531*(p.x+skyShift);
    float h=look.y-(1.-chart)*.32;
    // The ridges retain their longitude. Swells at different scales
    // open and close the spaces between them without sliding the paper.
    float lift=.55*sin(2.*a+.048*skySwell.w)+.43*cos(3.*a-.058*skySwell.x);
    vec2 offset=vec2(p.x+skyShift,.5+.32*h);
    vec2 high=offset+vec2(-.0008*skySwell.x,.038*lift)+.007*bearing+.00018*eye/skyRelief.y;
    vec2 mid=offset+vec2(.342-.0012*skySwell.y,.18*h+.023*skyRelief.z*sin(4.*a+.115*skySwell.y))+.022*bearing+.00044*eye;
    vec2 low=offset+vec2(.713+.0015*skySwell.w,.31*h+.036*skyRelief.y*cos(4.*a-.084*skySwell.z))+.046*bearing+.00091*eye*skyRelief.y;
    float farWash=textureLod(skyLight,high,.68).r;
    float middle=textureLod(skyLight,mid,1.06).r;
    float closeWash=textureLod(skyLight,low,1.39).r;
    vec3 tip=textureLod(skyBrush,high+vec2(.018,.016),1.2).rgb;
    vec3 fine=textureLod(skyBrush,mid,1.04).rgb;
    float gleam=irradiance;
    float shaft=.5+.5*cos(3.*a-.082*skySwell.y+farWash*.56);
    float coast=h+.28*(farWash-.5)+.19*(middle-.5)+.093*skyRelief.z*lift;
    float shore=h+.21*(middle-.5)+.21*(closeWash-.5)-.12*skyRelief.y*lift;
    // Mix in reflected colour space. Translucent washes share their
    // neighbours' colours between the wet edges. Preserve the paper white.
    vec3 base=mix(sqrt(skyInk),sqrt(skyGlaze),.31+.27*tip.g);
    vec3 paper=mix(base,vec3(.82,.81,1.),.14+.14*farWash);
    vec3 colour=glaze(paper,sqrt(skyFoil),.23-coast+.20*tip.b,.78);
    colour=glaze(colour,sqrt(skyWash),.18-abs(coast-.09)*1.59+.39*(fine.g-.36)+.21*(shaft-.4),.78);
    colour=glaze(colour,sqrt(skyAccent),-.02-shore+.26*(fine.b-.28),.92);
    colour=glaze(colour,sqrt(skyGold),-.23-shore+.11*shaft+.12*(middle-.5),.82);
    float lateLight=smoothstep(-.23,.26,.17-abs(.12+coast)+.31*(middle-.5));
    colour=mix(colour,vec3(1.,.96,.97),.26*lateLight+.10*gleam+.07*tip.r);
    // Water settles into the paper fibres. Short strokes set the scale of
    // this final wash while its movement follows the distant pigment.
    vec2 grain=vec2(2.*high.x+.12,.5+1.85*(high.y-.5));
    // The dry brush catches just the tips of the distant ridges.
    vec2 fibres=grain+vec2(.14*h+.009*lift,.08*(tip.r-tip.g));
    float grainLoad=textureLod(skyLight,fibres,.35).r;
    vec2 tail=vec2(3.*low.x-.0013*skySwell.y,.5+2.33*(low.y-.5)+.12*(middle-farWash));
    vec3 bloom=textureLod(skyBrush,tail,1.18).rgb;
    float edge=1.-smoothstep(.015,.16,abs(fine.g+.36*bloom.g-.56));
    float wet=.52*bloom.r+.27*tip.g+.21*grainLoad;
    vec3 thin=mix(sqrt(skyWash),sqrt(skyGold),smoothstep(.35,.69,wet));
    colour=mix(colour,thin,edge*(.07+.18*smoothstep(.28,.61,wet)));
    colour+=.076*(bloom-bloom.gbr);
    float pooling=1.-smoothstep(.008,.074,abs(middle+.17*grainLoad-.46));
    colour=mix(colour,sqrt(skyGlaze),.105*pooling);
    float stain=.902+.15*farWash+.085*(fine.r-.48)+.11*(closeWash-.5)+.148*(grainLoad-.5)+.087*(bloom.r-.5);
    colour*=stain;
    return mix(skyInk*.57+skyGlaze*.20,colour*colour,cap)*(1.-.24*polar);
  }

`;

/** The canopy evaluates the distant disc and scattered light together.
 * A single following pass carries wind-driven cloud relief. */
export function paintNightCanopy(
  material: THREE.MeshBasicMaterial, strength: number, lightTheme: boolean, exposure: number, textures: ScenePaintTextures,
  onReady: (() => void) | undefined, painting: SkyPainting, stars: readonly StarfieldStar[], time: SkyTime, wind: {driftX:number; driftZ:number},
  renderer: SkyRenderer = "wash", skyPreview=false, solarDirection?: THREE.Vector3, sunlit=false, skySeed=0, canopy?: THREE.Mesh,
  horizonDensity = .004, chartSeed = skySeed, paintedLayer = false, plan?:StarfieldPlan,
  spin?:{axis:THREE.Vector3;rate:number;sunAt:(out:THREE.Vector3,seconds:number)=>THREE.Vector3},
) {
  const clock=canopyClock();
  material.userData.skyClock=clock;
  const chart=exposure===1;
  const encodeDisplay=chart || paintedLayer;
  const daylight=skyPreview && !chart && time!=="night";
  if(typeof document==="undefined" || (!daylight && !strength && !sunlit)) return;
  const [ink,wash,foil,origin,glaze,accent,gold]=plates[painting];
  const seed=stableSeed(skySeed,painting,time,renderer);
  const random=seededRandom(seed);
  const noise=new THREE.Vector3(random(),random(),random());
  const brush={value:null as THREE.Texture|null},light={value:null as THREE.Texture|null};
  const maps=skySources.map(()=>({value:null as THREE.Texture|null}));
  const density=sunlit ? null : stellarIrradiance(stars,true,lightTheme,plan?.nebulae);
  if(density)material.addEventListener("dispose",()=>density.dispose());
  const applied={value:0};
  const hour=new THREE.Vector4(+(time==="dawn"),+(time==="day"),+(time==="dusk"),+(time==="night"));
  const direction=solarDirection?.clone().normalize() ?? new THREE.Vector3(-.58,.74,.34).normalize();
  const weight={wash:.95,depth:.58,veils:1.19}[renderer];
  const lighting=skyPaintLight(lightTheme ? "light" : "dark",time,horizonDensity,chart);
  const system=vistaDesign(chartSeed,skySeed);
  const disc=galacticFrame(chartSeed,skySeed,plan?.skyRotation);
  // Each lens seeks the same instant. Invert the observer rotation to
  // sample its immutable star map, and compose the two disc bases here
  // once per seek. No resampling, incremental drift or uniform allocation.
  const chartFromHorizon=new THREE.Matrix3();
  if(spin){
    const spinMatrix=new THREE.Matrix4(),basis=disc.basis.clone(),satellite=disc.satellite.clone();
    clock.sampleGalaxy=seconds=>{
      chartFromHorizon.setFromMatrix4(spinMatrix.makeRotationAxis(spin.axis,-seconds*spin.rate));
      disc.basis.multiplyMatrices(basis,chartFromHorizon);
      disc.satellite.multiplyMatrices(satellite,chartFromHorizon);
      spin.sunAt(direction,seconds);
    };
    clock.sampleGalaxy(0);
  }
  const {depth,separation,thickness}=system;
  const emission=(colour:number,pigment:number,energy:number)=>
    new THREE.Color(colour).offsetHSL(system.hueShift,0,0).lerp(new THREE.Color(pigment),.11).multiplyScalar(energy);
  // Tune the medium once per sky, leaving all changing noise, incident
  // light and grain to the existing shaders. No shader variants per family.
  const broad=.69+.60*depth;
  const structure=seededRandom(stableSeed(system.seed,"satellite"));
  const {scale,ratio,arms,bar,family}=system.companion;
  const relief=new THREE.Vector4(1/thickness,separation,broad,.67+.77*structure());
  const shared={
    skyRelief:{value:relief},
    orbitShape:{value:new THREE.Vector4(1/scale,1/(scale*ratio),system.winding,arms)},
    companionProfile:{value:new THREE.Vector3(family,bar,1/Math.sqrt(ratio))},
    gasBlue:{value:emission(system.blue,foil,1.11)},gasCool:{value:emission(system.cool,wash,1.17)},
    gasWarm:{value:emission(system.warm,accent,1.21)},gasCore:{value:emission(system.core,gold,1.08)},
    deepInk:{value:new THREE.Color(system.ink).offsetHSL(system.hueShift,0,0).multiplyScalar(.98)},
    chartFromHorizon:{value:chartFromHorizon},galacticBasis:{value:disc.basis},companionBasis:{value:disc.satellite},discPhase:{value:disc.phase},
    skyKey:{value:lighting.key},skyFill:{value:lighting.fill},
    skyWind:{value:new THREE.Vector2(wind.driftX,wind.driftZ)},skyClock:clock,skySwell:{value:clock.swell},skyBrush:brush,
    skySeed:{value:noise},skySun:{value:direction},hour:{value:hour},
    skyInk:{value:new THREE.Color(ink).lerp(new THREE.Color(system.ink),.33)},skyWash:{value:new THREE.Color(wash)},skyFoil:{value:new THREE.Color(foil)},
    skyGlaze:{value:new THREE.Color(glaze)},skyAccent:{value:new THREE.Color(accent)},skyGold:{value:new THREE.Color(gold)},
    nightPaintExposure:{value:exposure},
    nightPaintStrength:{value:sunlit ? .62 : chart ? 1 : daylight ? (time==="day"?.38:.45) : strength*(lightTheme ? .79 : .94)},
  };
  if(!sunlit) {
    const probe=vistaFor(material);
    const field=chart || time==="night" ? acquireDisc(textures,system,material) : null;
    material.onBeforeCompile = shader => {
      if(probe)shader.uniforms.vistaProbe={value:probe};
      Object.assign(shader.uniforms,shared,{
        discColumns:{value:field?.columns??null},discHeight:{value:field?.profile.scaleHeight??1},
        skyTransmission:{value:chart ? lighting.transmission : 0},
        skyShift:{value:origin+noise.x},skyLight:light,skyApplied:applied,skyDensity:{value:density},
      });
      shader.vertexShader='uniform mat3 chartFromHorizon; varying vec3 celestialRay, chartRay;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\n celestialRay = position; chartRay = chartFromHorizon*position;',
      );
      const engine=({wash:washSky,depth:depthSky,veils:veilSky})[renderer];
      shader.fragmentShader=studio+watercolorStudio+galacticLight+engine+(probe?vistaLightGLSL:"")+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float inverseLength=inversesqrt(dot(celestialRay,celestialRay));
        vec3 look=celestialRay*inverseLength;
        float footprint=max(length(dFdx(look)),length(dFdy(look)));
        float level=clamp(log2(max(1.,950.*footprint)),0.,2.65);
        // Atmospheric paint contributes nothing below the start of its
        // altitude smoothstep. The chart still paints the full sphere.
        if(skyApplied>.5 && (nightPaintExposure>.99 || look.y>.002)) {
          float lon=atan(look.x,-look.z);
          float lat=asin(clamp(look.y,-1.,1.));
          vec2 starUV=vec2(.5+lon*.159154943,.5+lat*.318309886);
          vec2 angular=starUV+current(look);
          // The atmosphere and the local radiance probe are horizon-fixed.
          // Only incident starlight follows the sidereal rotation.
          vec3 sidereal=chartRay*inverseLength;
          vec2 chartUV=vec2(.5+atan(sidereal.x,-sidereal.z)*.159154943,
                            .5+asin(clamp(sidereal.y,-1.,1.))*.318309886);
          vec4 flux=textureLod(skyDensity,chartUV,2.27);
          vec3 sky=paintedLight(flux,angular,look,atmosphere(angular,look,flux.r),level);
          sky=deepSky(sky,look,flux,level);
          ${probe?`
          // Low-frequency radiance is the same light reflected by water
          // and enamel. Keep detail and time-varying pigment independent.
          vec3 radiance=textureLod(vistaProbe,starUV,0.).rgb;
          float peak=max(radiance.r,max(radiance.g,radiance.b));
          vec3 lightField=radiance/(1.+.77*peak);
          sky+=lightField*(.085+.15*hour.w+.055*flux.r);
          `:""}
          float altitude=nightPaintExposure>.99?1.:smoothstep(.002,.158,look.y);
          float load=nightPaintStrength*altitude*(1.-skyTransmission);
          diffuseColor.rgb=mix(diffuseColor.rgb,lightPigment(sky)*nightPaintExposure,load);
        }
      `);
      if(encodeDisplay) shader.fragmentShader=shader.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);");
    };
    // A cached deck and Stars use the same display transfer. Exposure is
    // a uniform, so both views can reuse one compiled program.
    material.customProgramCacheKey=()=>"sky-"+renderer+(encodeDisplay?"-display":"")+(probe?"-vista":"");
  }
  const marks=canopy && addFormations(canopy,material,seed,time,sunlit,{
    ...shared,skyDensity:{value:density},fromDeck:{value:+sunlit},pigmentWeight:{value:weight},
    cloudMap:maps[0],cirrusMap:maps[1],
  },encodeDisplay,system);
  if(marks) marks.visible=false;
  // The disc can render as soon as the two shared brushes are ready.
  // Neither the atmosphere nor the stars wait for a separate dust atlas.
  const ready=()=>{
    if(!brush.value || (!sunlit && !light.value))return;
    const complete=maps.every(map=>map.value);
    const next=complete ? 2 : sunlit ? 0 : 1;
    if(applied.value===next)return;
    applied.value=next;
    if(marks)marks.visible=complete;
    onReady?.();
  };
  for(const [url,uniform] of [[strokeUrl,brush],[skyLightUrl,light]] as const){
    if(sunlit && url===skyLightUrl)continue;
    textures.bind(url,material,texture=>{texture.wrapS=THREE.RepeatWrapping;},texture=>{
      uniform.value=texture;
      ready();
    });
  }
  skySources.forEach((url,index)=>{
    textures.bind(url,material,()=>{},texture=>{
      maps[index].value=texture;
      ready();
    });
  });
}

export function nightSkyCrop(heading: number, elevation: number) {
  const bearing = (heading % 360 + 360) % 360;
  const u = (1.25 - bearing / 360) % 1;
  const center = u < .5 ? u + 1 : u;
  return `translate(${-50 * center}%, ${-50 + elevation / 1.8}%)`;
}
