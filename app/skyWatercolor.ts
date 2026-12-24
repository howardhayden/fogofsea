import { Vector4 } from "three";

// Calculate the four overlapping swells once per frame for the
// underpainting and all the cloud fragments. Only vertex oscillators
// receive elapsed seconds. No texture coordinate accumulates travel.
export function canopyClock() {
  const swell=new Vector4();
  let seconds=0;
  return {
    swell,
    sampleGalaxy:undefined as ((seconds:number)=>void)|undefined,
    sampleOrbit:undefined as ((seconds:number)=>void)|undefined,
    get value(){return seconds;},
    set value(t:number){
      seconds=t;
      this.sampleOrbit?.(t);
      this.sampleGalaxy?.(t);
      swell.set(Math.sin(t*.151), Math.sin(t*.233), Math.sin(t*.317), Math.sin(t*.097));
    },
  };
}

// The atmosphere and each volume of paint use the same solar ephemeris.
// In Stars the chart can look below the horizon. The sun can illuminate
// high air at twilight but cannot light up the underside of the ocean world.
export const illumination = /* glsl */ `
  uniform vec3 skySun;
  uniform vec3 skyKey, skyFill;
  // Light the wet paper and the independent marks before compositing.
  // The thinner highlights receive less reflected color than dark ink.
  vec3 lightPigment(vec3 pigment) {
    return pigment*skyKey + skyFill*(1.-clamp(pigment,0.,1.));
  }
  uniform vec4 skySwell;
  uniform vec4 hour; // dawn, day, dusk, night
  uniform vec3 skySeed;
  // Inverse disc breadth, atmospheric depth, swell and irregularity.
  uniform vec4 skyRelief;
  uniform vec3 gasBlue,gasCool,gasWarm,gasCore,deepInk;

  // Irradiance from the chart is measured along the unwarped ray.
  // Weather changes the amount scattered, never the source direction.
  vec3 scatteredAir(vec4 light,vec3 grain,float wet) {
    vec3 incident=gasWarm*light.g+gasCool*light.b+(.37*gasWarm+.63*gasBlue)*light.a;
    float warm=smoothstep(-.32,.41,grain.r-grain.b+.25*(light.g-light.b));
    vec3 pearl=mix(skyFoil,skyGold,smoothstep(.19,.82,wet));
    vec3 tint=mix(mix(gasBlue,gasCool,grain.g),mix(gasWarm,pearl,grain.r),warm);
    return tint*(.53+.74*wet+.38*light.r)+.56*incident;
  }

  vec3 solarLight(vec3 ray) {
    float height = skySun.y;
    // Both twilight and direct light are identically zero this far
    // below the horizon. The same branch applies to every fragment.
    if (height<=-.31) return vec3(0.);
    float facing = max(0.,dot(ray,skySun));
    float direct = smoothstep(-.12,.045,height);
    float twilight = smoothstep(-.31,-.03,height)*(1.-smoothstep(.10,.56,height));
    float tangent = exp(-4.1*abs(ray.y-.07));
    float path = smoothstep(-.33,.04,ray.y);
    float bloom = pow(facing,9.) + .8*pow(facing,54.);
    float glow = .16+.84*pow(facing,2.7);
    return vec3(path*direct*(.14+.28*glow+.49*bloom),
                path*twilight*(.14+.94*glow)*(.26+.74*tangent),
                path*twilight*bloom);
  }

  vec3 sunriseColour() {
    return mix(vec3(1.,.262,.091),vec3(1.,.546,.339),hour.x);
  }
`;

// The wet paper is also a field of small moving deposits. The seed sets
// its orientation, currents and granulation independently of the cloud deck.
export const watercolorStudio = illumination + /* glsl */ `
  vec2 current(vec3 d) {
    vec3 k=skySeed*6.2831853;
    // Keep the large, seeded contours. Flex their folds by only a small
    // fraction of the angular extent, independently in both directions.
    vec3 a=sin(4.1*d.zxy+k+skySwell.xyz*vec3(.018,-.016,.021));
    vec3 b=cos(6.6*d.yzx+2.3*a+k.zxy+skySwell.zwx*vec3(-.039,.032,-.026));
    float cap=1.-smoothstep(.67,.99,abs(d.y));
    return cap*(vec2(.049,.11)*skyRelief.z*a.xy+vec2(.012,.025)*skyRelief.y*b.yz);
  }

  vec3 paintedLight(vec4 obs, vec2 uv, vec3 ray, vec3 base, float level) {
    vec3 sun=solarLight(ray);
    float wind=.016*skySwell.y+.008*skySwell.w;
    vec2 q=vec2(uv.x+skyShift-.06*wind,.46+.32*ray.y+.12*ray.z+.14*skySeed.y);
    vec2 fine=vec2(3.*q.x+.04*ray.y,.54+.42*ray.y-.27*ray.x);
    vec3 wash=textureLod(skyBrush,q,1.2+level).rgb;
    float grain=textureLod(skyLight,fine,level).r-textureLod(skyLight,fine,level+3.6).r;
    float cap=1.-smoothstep(.78,.996,abs(ray.y));
    float wet=dot(wash,vec3(.32,.42,.26));
    float ripple=cap*(.45*(wet-.5)+.36*grain);
    float tint=clamp(.41+1.34*(wash.g-wash.b)+.32*grain,0.,1.);
    vec3 dye=mix(skyGlaze,skyWash,tint)*(.088+.064*skySeed.y);
    // The four hour flags are mutually exclusive and uniform across
    // the whole dome. Only evaluate the requested pigment recipe.
    vec3 light;
    if(hour.y>.5) {
      vec3 day=mix(vec3(.32,.60,.87),vec3(.062,.205,.47),smoothstep(-.13,.62,ray.y));
      light=day*(.73+ripple)+.37*base+.67*dye;
    } else {
      vec3 water=mix(skyFoil,skyAccent,smoothstep(.29,.63,wet));
      if(hour.w>.5) light=base*(.43+ripple)+.062*skyInk+.79*dye+.043*water;
      else {
        vec3 twilight=hour.x>.5
          ? mix(vec3(.092,.21,.48),vec3(.49,.23,.39),1.-smoothstep(-.44,.36,ray.y))
          : mix(vec3(.124,.064,.30),vec3(.55,.193,.114),1.-smoothstep(-.24,.27,ray.y));
        light=.53*base+.21*water+dye + twilight*(.55+ripple);
      }
    }
    light+=vec3(.55,.76,1.)*sun.x*.36+sunriseColour()*(.67*sun.y+.37*sun.z);
    light+=.10*skyAccent*sun.y+.025*skyGold*sun.x;
    float chart=step(.99,nightPaintExposure);
    float charge=clamp(.15+.85*wet+.26*grain,.13,.94);
    vec3 scatter=scatteredAir(obs,wash,wet);
    float luminance=dot(light,vec3(.26,.6,.14));
    light=mix(light,(.16+.85*luminance)*scatter,(.28+.47*charge)*(.31+.69*chart)*cap);
    light+=.20*sun.x*vec3(.68,.86,1.)+.15*sun.y*sunriseColour();
    light*=1.-.35*hour.w;
    light+=.09*skyWash*obs.r;
    float y=dot(light,vec3(.24,.64,.12));
    light=max(vec3(.005),mix(vec3(y),light,1.09));
    return light/(1.+.47*light);
  }
`;
