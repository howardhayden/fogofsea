import * as THREE from "three";
import { whistlePhrase, type WhistleId } from "./navigationAudio";

// Fictional, power-driven surface fleet, all over 50 m and underway.
// The COLREG sectors are horizontal angles, measured from the bow.
// https://www.navcen.uscg.gov/navigation-rules-amalgamated (20, 21, 23, 34)
// COLREG Annex I, Positioning and Technical Details of Lights and Shapes
// Civil aircraft and rotorcraft use 14 CFR 25/29.1385, .1387 and .1401.
// This scene does not model photometric certification or nautical ranges.
type Point = [number, number, number];
type Lamp = { point: Point; kind: "port" | "starboard" | "masthead" | "aft" | "beacon" | "maneuver" };
export type SignalPlan = { flying: boolean; lamps: Lamp[] };

export function shipSignals(length: number, beam: number, h: number, carrier: boolean): SignalPlan {
  const fore = length * 0.3,
    after = -length * 0.235;
  const breadth = carrier ? 0.619 : beam * 0.504;
  return {
    flying: false,
    lamps: [
      { kind: "port", point: [-0.058, h + 0.123, -breadth] },
      { kind: "starboard", point: [-0.058, h + 0.123, breadth] },
      { kind: "masthead", point: [fore, h + 0.388, 0] },
      { kind: "masthead", point: [after, h + 0.766, 0] },
      { kind: "aft", point: [carrier ? -2.118 : -length * 0.48, h + 0.084, 0] },
      { kind: "maneuver", point: [after - 0.018, h + 0.893, 0] },
    ],
  };
}

export function aircraftSignals(rotor: boolean, survey: boolean): SignalPlan {
  const tip = (s: number): Point => (rotor ? [0.253, 0.015, s * 0.226] : [survey ? -0.205 : -0.357, 0.148, s * (survey ? 0.895 : 0.789)]);
  return {
    flying: true,
    lamps: [
      { kind: "port", point: tip(-1) },
      { kind: "starboard", point: tip(1) },
      { kind: "aft", point: rotor ? [-1.071, 0.317, 0] : [-0.767, 0.05, 0] },
      { kind: "beacon", point: rotor ? [-1.027, 0.388, 0] : [-0.18, 0.17, 0] },
      { kind: "beacon", point: rotor ? [0.06, -0.178, 0] : [-0.068, -0.11, 0] },
    ],
  };
}

const palette = { port: 0xff2013, starboard: 0x00ff66, masthead: 0xfffbf1, aft: 0xfffbf1, beacon: 0xff1813, maneuver: 0xffffff };

// One tightly bounded point batch per rigid body. The same world transform
// that orients the visible aircraft or hull defines the observation bearing.
// Both bow sectors include zero. The stern arc begins behind the abeam cut.
export function positionLights(plan: SignalPlan, underway: boolean, capacity = 1) {
  const attributes: number[] = [],
    positions: number[] = [],
    colors: number[] = [];
  const threshold = THREE.MathUtils.degToRad(plan.flying ? 110 : 112.5);
  for (const { kind, point } of plan.lamps) {
    const start = kind === "port" ? -threshold : kind === "starboard" ? 0 : kind === "masthead" ? -threshold : -Math.PI;
    const end = kind === "port" ? 0 : kind === "starboard" || kind === "masthead" ? threshold : Math.PI;
    positions.push(...point);
    const color = new THREE.Color(palette[kind]);
    colors.push(color.r, color.g, color.b);
    attributes.push(start, end, kind === "aft" ? threshold : 0, kind === "beacon" ? 1 : kind === "maneuver" ? 2 : 0);
  }
  const geometry = capacity > 1 ? new THREE.InstancedBufferGeometry() : new THREE.BufferGeometry();
  const transforms =
    capacity > 1 ? new THREE.InstancedBufferAttribute(new Float32Array(capacity * 16), 16).setUsage(THREE.DynamicDrawUsage) : undefined;
  if (transforms) geometry.setAttribute("lampFrame", transforms);
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute("sector", new THREE.Float32BufferAttribute(attributes, 4));
  const beacon = { value: 1 },
    maneuver = { value: 0 };
  const material = new THREE.PointsMaterial({ transparent: true, vertexColors: true, depthWrite: false, size: 0.39, fog: true });
  material.customProgramCacheKey = () => (transforms ? "lamp-formation-v2" : "civilian-position-lamps-v2");
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { beacon, maneuver, steady: { value: underway || plan.flying ? 1 : 0 } });
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        ${transforms ? "attribute mat4 lampFrame;" : ""}
        attribute vec4 sector;
        varying float lampPower;
        uniform float beacon, maneuver, steady;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        ${transforms ? "transformed=(lampFrame*vec4(transformed,1.)).xyz;" : "mat4 lampFrame=modelMatrix;"}`,
      )
      .replace(
        "#include <fog_vertex>",
        `#include <fog_vertex>
        vec3 towardEye=cameraPosition-lampFrame[3].xyz;
        float angle=atan(dot(towardEye,lampFrame[2].xyz),dot(towardEye,lampFrame[0].xyz));
        float inside=step(sector.x-.00001,angle)*step(angle,sector.y+.00001);
        if (sector.z>0.) inside=abs(angle)>sector.z?1.:0.;
        lampPower=inside*(sector.w==2.?maneuver:sector.w==1.?beacon:steady);
        gl_PointSize=clamp(gl_PointSize*length(lampFrame[0].xyz),10.,41.);
        if (lampPower<.002) gl_Position=vec4(2.,2.,2.,1.);`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying float lampPower;`,
      )
      .replace(
        "#include <opaque_fragment>",
        `
        float r=length(gl_PointCoord-.5)*2.;
        float center=1.-smoothstep(.085,.207,r);
        float bloom=.79*exp(-r*4.)*(1.-smoothstep(.71,1.,r));
        diffuseColor.a=lampPower*clamp(center+bloom,0.,1.);
        if(diffuseColor.a<.003) discard;
        outgoingLight*=1.6;
        #include <opaque_fragment>`,
      );
  };
  const lights = new THREE.Points(geometry, material);
  lights.name = plan.flying ? "aircraft-position-lights" : "underway-position-lights";
  lights.renderOrder = 6;
  lights.userData.dreamEmissionExcluded = true;
  return { lights, beacon, maneuver, plan, underway, transforms };
}

export function demonstrationLight(
  target: EventTarget | undefined = typeof window === "undefined" ? undefined : window,
  clock = () => performance.now() / 1000,
) {
  let start = -Infinity,
    sequence: ReturnType<typeof whistlePhrase> = [];
  function receive(event: Event) {
    const detail = (event as CustomEvent<{ id: WhistleId | null; reason: string }>).detail;
    const id = detail?.id;
    if (detail?.reason !== "playing" || (id !== "starboard" && id !== "port" && id !== "astern" && id !== "doubt")) {
      sequence = [];
      return;
    }
    start = clock() + 0.04;
    sequence = whistlePhrase(id);
  }
  target?.addEventListener("sea-whistle-state", receive);
  return {
    active() {
      if (!sequence.length) return false;
      const t = clock() - start;
      for (const segment of sequence) if (t >= segment.start && t < segment.start + segment.length) return true;
      return false;
    },
    dispose() {
      sequence = [];
      target?.removeEventListener("sea-whistle-state", receive);
    },
  };
}
