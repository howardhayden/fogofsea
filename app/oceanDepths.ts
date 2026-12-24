import { finishStage } from "./finishStage";
import * as THREE from "three";
import type { EnvironmentTime } from "./environmentVisuals";
import type { WaterLight } from "./oceanPaint";
import { stageOceanSpectrum } from "./oceanSpectrum";
import type { SubsurfaceLifeProfile } from "./viewModel";
import { bedLevel, bedSegments, bedWidth, bottomHabitat } from "./seabedEcology";
import { stageSeabed } from "./seabedGarden";

type OceanColumn = {
  scene: THREE.Scene;
  water: THREE.MeshStandardMaterial;
  clock: { value: number };
  profile: SubsurfaceLifeProfile;
  time: EnvironmentTime;
  polar: boolean;
  lightTheme: boolean;
  rockSeed: number;
  currentSpeed?: number;
  light?: WaterLight;
};

const opticalUniforms = /* glsl */ `
  uniform sampler2D waves;
  uniform float seconds;
  uniform vec3 upperWater, midWater, deepWater;
  uniform vec4 beam;
`;

// Sample along the angular fan perpendicular to the *refracted* light.
// Every ray heading back to the same shaft samples the same moving band,
// regardless of the player's field of view, display shape or camera roll.
const columnShader = /* glsl */ `
  ${opticalUniforms}
  varying vec3 sight;
  void main() {
    vec3 ray = normalize(sight);
    float up = smoothstep(-0.05, 0.62, ray.y);
    vec3 scatter = mix(deepWater, midWater, smoothstep(-0.56, 0.0, ray.y));
    scatter = mix(scatter, upperWater, up);
    vec3 side = normalize(cross(vec3(1.0, 0.0, 0.0), beam.xyz));
    vec3 crossBeam = cross(side, beam.xyz);
    vec2 fan = vec2(dot(side, ray), dot(crossBeam, ray));
    fan /= max(length(fan), 0.04);
    vec2 drift = cameraPosition.xz * 0.005 + seconds * vec2(0.003, -0.002);
    float light = max(0.0, dot(ray, beam.xyz));
    vec4 shafts = texture2D(waves, fan * 0.46 + drift);
    float flicker = texture2D(waves, fan * 1.89 - drift * 0.83).b;
    float strength = smoothstep(0.31, 0.86, shafts.b * 0.7 + flicker * 0.3);
    float fanLight = (0.12 + light * light) * (0.21 + strength * 0.79);
    scatter += upperWater * beam.w * smoothstep(-0.29, 0.26, ray.y) * fanLight;
    gl_FragColor = vec4(scatter, 1.0);
    #include <colorspace_fragment>
  }
`;

// Accumulate the same area-weighted face normals in the same index order
// as computeVertexNormals. The 184 × 184 shelf needs over 67,000 faces.
// Split the pass into strips so an incoming view need not wait for them all.
function* stageShelfNormals(bed:THREE.PlaneGeometry) {
  const index=bed.index!.array;
  const position=bed.getAttribute("position").array;
  const normal=bed.getAttribute("normal");
  const n=normal.array;
  n.fill(0);
  for(let i=0;i<index.length;i+=3) {
    if(i%12288===0)yield;
    const a=3*index[i],b=3*index[i+1],c=3*index[i+2];
    const x=position[c]-position[b],y=position[c+1]-position[b+1],z=position[c+2]-position[b+2];
    const u=position[a]-position[b],v=position[a+1]-position[b+1],w=position[a+2]-position[b+2];
    const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
    n[a]+=nx; n[a+1]+=ny; n[a+2]+=nz;
    n[b]+=nx; n[b+1]+=ny; n[b+2]+=nz;
    n[c]+=nx; n[c+1]+=ny; n[c+2]+=nz;
  }
  yield;
  bed.normalizeNormals();
  normal.needsUpdate=true;
}

/** Depth-sensitive scattered light, rippling water overhead and a projected
 * caustic pattern on shelf terrain. The existing wave clock drives all three.
 * Only a transmitted celestial sightline can create shafts and caustics. */
export function addOceanDepths(...args:Parameters<typeof stageOceanDepths>) {
  return finishStage(stageOceanDepths(...args));
}

export function* stageOceanDepths({
  scene, water, clock, profile, time, polar, lightTheme, rockSeed, currentSpeed=1, light,
}: OceanColumn) {
  const brightness = { day: 1, dawn: 0.68, dusk: 0.51, night: 0.18 }[time] * (lightTheme ? 1.22 : 1);
  const waterColor = (ocean: number, ice: number) => new THREE.Color(polar ? ice : ocean).multiplyScalar(brightness);
  const direction = light?.direction ?? new THREE.Vector3(0, 1, 0);
  const energy = THREE.MathUtils.clamp(light?.brightness ?? 0, 0, 1);
  const spectrum = yield* stageOceanSpectrum();
  // One texture serves the entire subsurface view. Its lifetime follows the
  // water material, including mid-transition cleanup and context restoration.
  water.addEventListener("dispose", () => spectrum.dispose());
  const uniforms = {
    waves: { value: spectrum },
    seconds: clock,
    upperWater: { value: waterColor(0x4bc9c3, 0x81c8dc) },
    midWater: { value: waterColor(0x075066, 0x0d4261) },
    deepWater: { value: waterColor(0x020e24, 0x040f21) },
    beam: { value: new THREE.Vector4(direction.x, direction.y, direction.z, energy) },
  };
  if (scene.fog) scene.fog.color.copy(uniforms.midWater.value);

  const column = new THREE.Mesh(new THREE.IcosahedronGeometry(280, 2), new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `
      varying vec3 sight;
      void main() {
        sight = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }
    `,
    fragmentShader: columnShader,
  }));
  column.name = "underwater-scattering";
  column.renderOrder = -30;
  column.frustumCulled = false;
  scene.add(column);

  const addRipples = water.onBeforeCompile;
  water.forceSinglePass = true;
  water.customProgramCacheKey = () => "subsurface-light";
  water.onBeforeCompile = (shader, renderer) => {
    addRipples.call(water, shader, renderer);
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = opticalUniforms + shader.fragmentShader
      .replace("#include <opaque_fragment>", `
        vec2 point = swellPosition.xy;
        vec4 ridges = texture2D(waves, point * 0.065 - 0.014 * seconds * waveDirection);
        vec4 wavelets = texture2D(waves, point * 0.225 + 0.18 * ridges.rg - 0.021 * seconds * waveDirection);
        float sunlight = smoothstep(0.42, 0.82, ridges.b * 0.63 + wavelets.b * 0.37);
        outgoingLight = outgoingLight * 0.26 + mix(midWater, upperWater, 0.15 + sunlight * (0.43 + 0.66 * beam.w));
        diffuseColor.a *= (1.0 - smoothstep(9.0, 27.0, length(vViewPosition))) * (0.74 + 0.42 * sunlight);
        #include <opaque_fragment>
      `);
  };

  yield;
  const bed = new THREE.PlaneGeometry(bedWidth,bedWidth,bedSegments,bedSegments);
  yield;
  bed.rotateX(-Math.PI / 2);
  const vertices = bed.getAttribute("position");
  for (let i = 0; i < vertices.count; i++) {
    if ((i & 2047) === 0) yield;
    vertices.setY(i, bedLevel(profile,vertices.getX(i), vertices.getZ(i)));
  }
  yield* stageShelfNormals(bed);
  const sand = new THREE.MeshBasicMaterial({ color: new THREE.Color(bottomHabitat(profile).habitat.sand).multiplyScalar(.57*brightness), transparent: true });
  sand.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = "varying vec3 seafloor; varying float shoreTilt;\n" + shader.vertexShader
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        seafloor = (modelMatrix * vec4(position, 1.0)).xyz;
        shoreTilt = dot(normal, vec3(-0.65, 0.62, -0.44));
      `);
    shader.fragmentShader = opticalUniforms + "varying vec3 seafloor; varying float shoreTilt;\n" + shader.fragmentShader
      .replace("#include <opaque_fragment>", `
        vec2 p = seafloor.xz;
        float grit = texture2D(waves, p * 0.72).b;
        float sandWave = p.x * 12.4 + p.y * 4.9 + 2.65 * sin(p.y * 1.8 + p.x * 0.4) + 1.5 * sin(p.x * 1.4);
        float ridges = cos(sandWave) * (1.0 - smoothstep(0.4, 2.7, fwidth(sandWave)));
        vec2 source = p - beam.xz * seafloor.y / max(beam.y, 0.55);
        vec4 bend = texture2D(waves, source * 0.043 + seconds * vec2(-0.009, 0.003));
        vec4 crossing = texture2D(waves, source * 0.073 + 0.073 * bend.rg + seconds * vec2(0.005, 0.011));
        vec2 focus = abs(vec2(bend.b, crossing.b) - 0.52 + vec2(crossing.g, bend.r) * 0.09);
        float caustic = 1.0 - smoothstep(0.0, 0.042, min(focus.x, focus.y));
        float shale = texture2D(waves,p*.136).g;
        float shell = texture2D(waves,p*8.4).b;
        float channel = smoothstep(.39,.68,.61*shale+.30*grit+.19*shell);
        outgoingLight *= .22+.30*grit+.48*shoreTilt+.063*ridges+.14*shell;
        outgoingLight *= mix(vec3(.67,.81,.86),vec3(1.27,1.10,.94),channel);
        outgoingLight *= exp(-.13*max(0.,-seafloor.y-6.3));
        outgoingLight += upperWater * beam.w * (0.065 * bend.b + 0.31 * caustic * caustic * crossing.a);
        diffuseColor.a *= 1.0 - smoothstep(11.0, 30.0, length(seafloor - cameraPosition));
        #include <opaque_fragment>
      `);
  };
  sand.customProgramCacheKey = () => "rippled-seabed";
  const shelf = new THREE.Mesh(bed, sand);
  shelf.renderOrder = -15;
  shelf.name = "sand-and-caustics";
  scene.add(shelf);

  yield;
  return yield* stageSeabed(scene,profile,rockSeed,uniforms,brightness,currentSpeed);
}
