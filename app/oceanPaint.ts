import { plates, strokeUrl, type SkyPainting } from "./nightSkyPaint";
import { skyPaintLight } from "./skyAtmosphere";
import * as THREE from "three";
import type { ScenePaintTextures } from "./scenePaintTextures";
import type { AtmospherePlan, WaveFieldPlan } from "./environmentVisuals";
import { createOceanSpectrum } from "./oceanSpectrum";
import { vistaFor, vistaLightGLSL } from "./vistaLight";

const swatchUrl = new URL("./art/painted-swells.webp", import.meta.url).href;
const pigments = {
  day: [0x031b2f, 0x04516a, 0x29b8af, 0xd4f4f1, 0xffedbf],
  dawn: [0x0a1936, 0x174763, 0x5eb1b9, 0xd4e3e6, 0xffc887],
  dusk: [0x0f1633, 0x1d3857, 0x55899c, 0xffdcce, 0xffab66],
  night: [0x030a1b, 0x092844, 0x197483, 0x89bbd6, 0xc6e6ff],
} as const;

export type WaterLight = { direction: THREE.Vector3; brightness: number };

type WaterSky = {
  colors: readonly [number, number, number];
  atmosphere: AtmospherePlan;
  light?: WaterLight;
  painting?: SkyPainting;
  aurora?: number;
};

// PlaneGeometry's X/Y axes are east/north, with local +Z pointing up.
// Differentiate the same three Stokes components and crest lip used by
// sampleWaveField. The slopes follow the mesh clock on every rendered frame,
// independently of the occasional CPU geometry-normal refresh.
const vertexWaves = /* glsl */ `
  varying vec3 seaPoint;
  varying vec2 seaSlope;
  #ifdef SEA_SURGE
    varying float bore;
  #endif
  #ifdef SEA_SURGE
    attribute float surge;
  #endif
  uniform vec3 seaKx, seaKy, seaSpeed, seaPhase, seaAmplitude;
  uniform float seaTime, seaSteepness;
  vec2 swellSlope(vec2 p) {
    vec3 phase = p.x * seaKx + p.y * seaKy - seaSpeed * seaTime + seaPhase;
    vec3 lip = max(sin(phase), vec3(0.0));
    vec3 slope = seaAmplitude * (cos(phase) * (1.0 + 0.66 * seaSteepness * lip * lip)
      + (0.36 * seaSteepness) * cos(phase * 2.0));
    return vec2(dot(slope, seaKx), dot(slope, seaKy));
  }
`;

// Sample the broad return once per displaced grid vertex. Sea coordinates
// are east, north, up while the radiance probe uses east, up, south.
const vertexReflection = /* glsl */ `
        vec3 swellNormal=normalize(vec3(-seaSlope.x,1.,seaSlope.y));
        vec3 toSwell=vec3(seaPoint.x,seaPoint.z,-seaPoint.y)-cameraPosition;
        vec3 incident=dot(toSwell,toSwell)<1.e-10 ? vec3(0.,-1.,0.) : normalize(toSwell);
        vec3 swellRay=reflect(incident,swellNormal);
        // A trough below the horizon receives the horizon colour. The
        // actual perturbed normal gates the return at the waterline.
        vec3 horizonRay=vec3(swellRay.x,max(.001,swellRay.y),swellRay.z);
        seaVista=vistaRadiance(normalize(horizonRay));
`;

const waveReflection = /* glsl */ `
    // Keep a broad reflected image under the painted light and sparkle.
    // Break it up with the fine ripples, retaining the full Schlick term.
    float skyWeight=(.29+.23*seaClear)*(.79+.21*detail);
    #ifdef SEA_SURGE
      // A breaking bore can turn its face away from the underlying swell.
      skyWeight*=1.-.84*smoothstep(.15,1.8,bore);
    #endif
    reflected=mix(reflected,seaVista,skyWeight);
`;
const fragmentWaves = (probe:boolean) => /* glsl */ `
  varying vec3 seaPoint;
  varying vec2 seaSlope;
  #ifdef SEA_SURGE
    varying float bore;
  #endif
  uniform sampler2D seaSpectrum;
  uniform float seaTime;
  #ifdef SEA_PAINTED_NIGHT
    uniform sampler2D seaBrush;
    uniform float seaShift, seaAurora;
    uniform vec3 seaInk, seaWash, seaFoil;
    // Reflect the painted sky along the actual perturbed normal. An
    // intentionally broad mip footprint integrates tiny marks over rough
    // water. No scene recapture, second camera or reflection buffer.
    vec3 nightWater(vec3 ray) {
      float az=atan(ray.x,ray.y);
      float lat=asin(clamp(ray.z,-1.,1.));
      vec2 p=vec2(.5+az*.159154943+seaShift,.5+lat*.318309886);
      // Integrate the low atmosphere over the wave footprint.
      p+=vec2(.0048*sin(.16*seaTime+6.*p.y),-.0036*cos(az*3.+seaTime*.25));
      vec3 m=textureLod(seaBrush,p,4.3).rgb;
      vec3 high=(seaInk*(.034+m.r*.069)+seaWash*m.g*m.g*.123
                +seaFoil*m.b*m.b*.095)*(1.-smoothstep(.36,.49,abs(p.y-.5)));
      // The north mask is exactly zero behind the curtain. Don't run its
      // four animated folds there or on a night without an aurora.
      if(seaAurora==0. || ray.y<=-.12) return high;
      float sweep=sin(az*5.+seaTime*.26);
      float base=.22+.056*sweep+.035*sin(az*14.-seaTime*.4);
      float fold=ray.z-base;
      float glow=1./(1.+fold*fold*64.);
      float ripple=.61+.23*sin(19.*az+seaTime*.45)+.16*sin(51.*az+seaTime*.87);
      vec3 polar=mix(vec3(.045,.68,.39),vec3(.31,.16,.48),smoothstep(.01,.22,fold));
      return high+polar*seaAurora*glow*ripple*smoothstep(-.12,.54,ray.y);
    }
  #endif
  uniform vec2 seaWind;
  uniform vec3 seaDeep, seaBody, seaShoulder, seaCrest, seaGlint;
  uniform vec3 seaZenith, seaSky, seaHorizon;
  uniform vec4 seaLuminary;
  uniform float seaChop, seaWhitecaps, seaInvHeight, seaClear, seaWindow;

  vec3 oceanRadiance(float lightVisibility) {
    vec3 toEye = vec3(cameraPosition.x, -cameraPosition.z, cameraPosition.y) - seaPoint;
    vec3 eye = normalize(toEye);
    float range = length(toEye);
    vec2 across = vec2(-seaWind.y, seaWind.x);
    mat2 windFrame = mat2(seaWind, across);
    vec2 p = seaPoint.xy * windFrame;
    float t = seaTime * (0.58 + seaChop * 0.42);

    // A dispersive train of short waves. Sample in wind space so the crests
    // hold still under camera motion. Mip filtering removes unresolved chop
    // at low angles and as the player ascends to the air and sky layers.
    vec4 groundswell = texture2D(seaSpectrum, (p - vec2(0.74, 0.035) * t) * 0.045) - 0.5;
    vec2 bent = p + groundswell.rg * 0.21;
    mat2 turn = mat2(0.882, 0.471, -0.471, 0.882);
    vec4 waves = texture2D(seaSpectrum, (bent * turn - vec2(0.42, 0.0) * t) * 0.121 + 0.43) - 0.5;
    vec4 chop = texture2D(seaSpectrum, (bent - vec2(0.21, -0.031) * t) * 0.32 + waves.rg * 0.038) - 0.5;
    vec4 fine = texture2D(seaSpectrum, (bent * turn - vec2(0.097, 0.022) * t) * 0.857) - 0.5;
    vec2 ripple = groundswell.rg * 0.34 + turn * (waves.rg * 0.36 + fine.rg * 0.21) + chop.rg * 0.29;
    // Capillary waves resolve when the camera descends to animal height.
    // Keep these short ripples in the wind frame and off the distant water.
    float closeWater=1.-smoothstep(.29,1.52,range);
    float pearl=0.;
    if(closeWater>0.) {
      vec2 drift=vec2(.026,-.004)*t;
      vec4 small=textureLod(seaSpectrum,(p-drift)*3.8+fine.rg*.053,.65)-.5;
      vec4 tiny=textureLod(seaSpectrum,(p-drift*.63)*turn*12.7+small.rg*.027,1.24)-.5;
      ripple+=closeWater*(small.rg*.38+turn*tiny.rg*.14);
      pearl=closeWater*(.54*small.b+.22*tiny.b+.24*small.a);
    }
    vec2 slope = seaSlope + windFrame * (ripple * vec2(1.0, 0.64)) * seaChop;
    #ifdef SEA_SURGE
      vec3 face = cross(dFdx(seaPoint),dFdy(seaPoint));
      if (abs(face.z) > 1.e-8) slope = -face.xy/face.z + windFrame*ripple*.8;
    #endif
    vec3 n = normalize(vec3(-slope, 1.0));
    vec3 bounce = reflect(-eye, n);
    float height = seaPoint.z * seaInvHeight;
    #ifdef SEA_SURGE
      height = (seaPoint.z-bore)*seaInvHeight + bore*.18;
    #endif
    float detail = 1.0 - smoothstep(35.0, 165.0, range);

    // Light scatters through the thin, elevated wave shoulders. The original
    // painted swell plate contributes streaks of pigment and torn foam edges.
    float wash = 0.0, streak = 0.0;
    #ifdef USE_MAP
      vec2 plate = vec2(p.y, p.x - t * 0.39) + vec2(groundswell.b, waves.b) * 0.64;
      vec3 marks = texture2D(map, plate * vec2(0.041, 0.063)).rgb;
      wash = smoothstep(0.11, 0.46, marks.g);
      streak = smoothstep(0.24, 0.81, marks.r);
    #endif
    float lift = pearl*.88 + height * 0.57 + groundswell.b * 0.68 + waves.b * 0.38 + wash * 0.23;
    float ridge = smoothstep(0.2, 0.94, lift);
    float backLight = saturate(dot(eye.xy, -seaLuminary.xy));
    vec3 under = mix(seaDeep, seaBody, smoothstep(-0.74, 0.74, lift));
    under = mix(under, seaShoulder, ridge * (0.18 + 0.30 * backLight * seaClear));
    under *= 0.72 + 0.30 * seaClear + 0.26 * dot(n.xy, seaLuminary.xy);

    // Schlick reflection with a water/air interface, using the same color
    // anchors as the skydome. Reflected rays below the horizon meet water.
    float elevation = max(0.0, bounce.z);
    float tilt = 1.0 - saturate(dot(eye, n));
    float fresnel = 0.022 + 0.978 * tilt * tilt * tilt * tilt * tilt;
    float facing = max(0.0, dot(bounce, seaLuminary.xyz));
    vec3 reflected = mix(seaHorizon, seaSky, smoothstep(0.0, 0.28, elevation));
    reflected = mix(reflected, seaZenith, smoothstep(0.12, 0.87, elevation));${probe ? waveReflection : ""}
    reflected += seaGlint * seaLuminary.w * pow(facing, 10.0) * 0.39;
    #ifdef SEA_PAINTED_NIGHT
      // Below the horizon this term is identically zero. The painted
      // sample uses explicit LOD and doesn't need neighbouring derivatives.
      if(elevation>0.) reflected += nightWater(bounce) * seaClear * smoothstep(0.,.135,elevation);
    #endif
    reflected *= 0.65 + 0.35 * seaClear;
    float openSky = smoothstep(-0.22, 0.035, bounce.z);
    vec3 water = mix(under, reflected, fresnel * openSky);

    // A broad luminous path and bright, smaller moving facets along the
    // actual solar/lunar bearing. Broaden subpixel highlights in the distance.
    float gloss = mix(75.0, 720.0, detail * detail);
    float sparkle = pow(facing, gloss) * (0.35 + 1.95 * detail);
    water+=seaCrest*closeWater*(.038*smoothstep(.035,.29,pearl)+.16*smoothstep(.21,.36,pearl));
    water *= 0.64 + 0.36 * lightVisibility;
    water += seaGlint * seaLuminary.w * openSky * lightVisibility * (0.15 * pow(facing, 38.0) + sparkle);

    // Whitewater breaks only on compressed, raised wave faces. The curvature
    // channels break the line into streaks at three independent scales.
    float compression = 0.59 * height + 0.85 * groundswell.a + 0.79 * waves.a
      + 0.75 * chop.a + 0.55 * fine.a + streak * 0.28;
    float foam = smoothstep(0.79 - seaWhitecaps * 0.30, 0.97 - seaWhitecaps * 0.26, compression);
    foam *= smoothstep(0.0, 0.23, seaWhitecaps) * (0.55 + 0.39 * wash);
    #ifdef SEA_SURGE
      foam += smoothstep(2.15,3.5,bore+groundswell.b*.45+streak*.32)*(.46+.49*wash);
      water += vec3(.01,.105,.09)*smoothstep(.33,2.7,bore);
    #endif
    float lace = streak * (0.055 + 0.36 * seaWhitecaps) * (0.54 + 0.46 * ridge);
    water = mix(water, seaCrest, saturate((foam + lace) * detail));

    // A pixel grazing an edge can span several metres of steep wave face.
    // Blend that unresolved band toward the surrounding sky and water.
    float grazing = smoothstep(0.26, 1.4, length(fwidth(seaPoint.xy)));
    return mix(water, mix(seaBody, seaHorizon, 0.37 + 0.36 * seaClear), grazing * 0.72);
  }
`;

export function addSurfaceWaterPaint(
  material: THREE.MeshStandardMaterial, plan: WaveFieldPlan, time: keyof typeof pigments,
  sky: WaterSky, lightTheme: boolean, textures: ScenePaintTextures, onReady?: () => void,
) {
  const clock = { value: 0 };
  const seaWindow=material.userData.seaWindow={value:0};
  const [main, cross = main] = plan.components;
  const coefficients = (read: (component: typeof main) => number) =>
    new THREE.Vector3(...plan.components.map(read));
  const [deep, body, shoulder, crest, glint] = pigments[time].map(hex => new THREE.Color(hex));
  if (lightTheme) {
    deep.lerp(body, 0.12);
    body.lerp(shoulder, 0.07);
  }
  const [zenith, mid, horizon] = sky.colors.map(hex => new THREE.Color(hex));
  const sunlight = sky.light?.direction ?? new THREE.Vector3(0, 1, 0);
  const illumination = Math.sqrt(THREE.MathUtils.clamp(sky.light?.brightness ?? 0, 0, 1));
  const haze = THREE.MathUtils.smoothstep(sky.atmosphere.fog.horizonDensity, 0.006, 0.042);
  const cloud = { clear: 1, cumulus: 0.86, altocumulus: 0.78, stratocumulus: 0.54,
    stratus: 0.31, nimbostratus: 0.22, cumulonimbus: 0.14 }[sky.atmosphere.clouds.regime];
  const clarity = (1 - 0.82 * haze) * cloud;
  const brightness = illumination * clarity * (time === "night" ? 0.47 : 1);
  const spectrum = createOceanSpectrum();
  material.addEventListener("dispose", () => spectrum.dispose());
  material.forceSinglePass = true;
  const night=time==="night" && clarity>.3;
  const brush={value:null as THREE.Texture|null};
  if(night && typeof document!=="undefined") {
    textures.bind(strokeUrl,material,texture=>{texture.wrapS=THREE.RepeatWrapping;},texture=>{
      brush.value=texture;
      onReady?.();
    });
  }
  material.customProgramCacheKey = () => (night ? "ocean-reflected-sky-v2" : "wind-driven-ocean-v1")
    + (vistaFor(material) ? "-vista" : "");
  material.onBeforeCompile = shader => {
    const probe=vistaFor(material);
    const varying=probe ? "\nvarying vec3 seaVista;\n" : "";
    if(probe)shader.uniforms.vistaProbe={value:probe};
    if(night) {
      const [ink,wash,foil,shift]=plates[sky.painting??"tide"];
      // Bake the painted sky's lighting into the reflection swatches once.
      // The separate aurora and moon glints keep their own intensities.
      const { key, fill } = skyPaintLight(lightTheme ? "light" : "dark", time);
      const reflected = (hex: number) => new THREE.Color(hex).multiply(key).add(fill);
      shader.defines={...shader.defines, SEA_PAINTED_NIGHT:1};
      Object.assign(shader.uniforms,{
        seaBrush:brush,seaShift:{value:shift},seaAurora:{value:sky.aurora??0},
        seaInk:{value:reflected(ink)},seaWash:{value:reflected(wash)},seaFoil:{value:reflected(foil)},
      });
    }
    Object.assign(shader.uniforms, {
      seaTime: clock, seaWindow,
      seaSpectrum: { value: spectrum },
      seaKx: { value: coefficients(w => w.directionX * w.frequency) },
      seaKy: { value: coefficients(w => w.directionY * w.frequency) },
      seaSpeed: { value: coefficients(w => w.angularSpeed) },
      seaPhase: { value: coefficients(w => w.phase) },
      seaAmplitude: { value: coefficients(w => w.amplitude) },
      seaSteepness: { value: main.steepness },
      seaWind: { value: new THREE.Vector2(cross.directionX, cross.directionY) },
      seaClear: { value: clarity },
      seaChop: { value: 0.54 + main.steepness * 0.85 + plan.whitecapFraction * 0.26 },
      seaWhitecaps: { value: plan.whitecapFraction },
      seaInvHeight: { value: 2 / Math.max(0.16, plan.peakToTrough) },
      seaDeep: { value: deep }, seaBody: { value: body }, seaShoulder: { value: shoulder },
      seaCrest: { value: crest }, seaGlint: { value: glint },
      seaSky: { value: mid }, seaZenith: { value: zenith }, seaHorizon: { value: horizon },
      seaLuminary: { value: new THREE.Vector4(sunlight.x, -sunlight.z, sunlight.y, brightness) },
    });
    shader.vertexShader = shader.vertexShader.replace("#include <common>",
      "#include <common>\n" + vertexWaves + varying + (probe ? vistaLightGLSL : ""))
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        seaPoint = transformed;
        #ifdef SEA_SURGE
          bore = surge;
        #endif
        seaSlope = swellSlope(position.xy) * (1.0 - smoothstep(34.0, 86.0, length(position.xy)));${probe ? vertexReflection : ""}
      `);
    shader.fragmentShader = shader.fragmentShader.replace("#include <map_pars_fragment>",
      "#include <map_pars_fragment>\n" + varying + fragmentWaves(!!probe))
      .replace("#include <map_fragment>", "")
      .replace("#include <shadowmap_pars_fragment>", "#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>")
      .replace("#include <opaque_fragment>", "outgoingLight = oceanRadiance(getShadowMask());\n diffuseColor.a *= 1.-.58*seaWindow*(1.-smoothstep(.62,2.6,length(vViewPosition)));\n#include <opaque_fragment>")
      .replace("#include <fog_fragment>", `#include <fog_fragment>
        #ifdef USE_FOG
          // Match the canopy's horizon haze before the outer mesh ends.
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(70.0, 168.0, length(seaPoint.xy)));
        #endif
      `);
  };
  if (typeof document !== "undefined") {
    textures.bind(swatchUrl, material, texture => {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.anisotropy = 4;
    }, texture => {
      material.map = texture;
      material.needsUpdate = true;
      onReady?.();
    });
  }
  return clock;
}
