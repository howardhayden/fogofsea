import { nightSkyExposure, nightSkyPaintStrength, paintNightCanopy, plates, selectPainting, type SkyPainting, type SkyRenderer } from "./nightSkyPaint";
import * as THREE from "three";
import { addSurfaceWaterPaint, type WaterLight } from "./oceanPaint";
import { addOceanDepths, stageOceanDepths } from "./oceanDepths";
import { finishStage } from "./finishStage";
import { sculptWildlifeFloe } from "./wildlifeFloe";
import { addUnderwaterRipples, createAirframe, createRotor, createSternWake, createWhitecapGeometry, createSubmersibleHull, createSurfaceHull, updateOceanSurface } from "./maritimeArt";
import {
  seededRandom,
  stableSeed,
  type SubsurfaceLifeProfile,
  type ViewLayer,
} from "./viewModel";
import {
  type AtmospherePlan,
  type AuroraPlan,
  type CloudMassPlan,
  type CloudRegime,
  type WaveFieldPlan,
} from "./environmentVisuals";
import { createStarfield, twilightStarTransmission, type StarfieldPlan, type StarfieldRuntime } from "./starfield";
import { createAuroraEngine, type AuroraEngineRuntime } from "./auroraEngine";
import {
  attachDreamEmission,
  createDreamEmissionProfile,
  dreamEmissionVisibilityLift,
} from "./dreamEmission";
import {
  contactsForView,
  type ContactVisualizationPlan,
  type UnknownContact,
} from "./contactVisualization";
import { wildlifeForView, type VisibleWildlife, type WildlifePlan, type WildlifeSupport } from "./wildlife";
import { createSeaLife } from "./seaLifeBehavior";
import { createWildlifeAvatar } from "./wildlifeAvatar";
import { cloudVaporTexture } from "./cloudVapor";
import { createWindLayer, createHorizonMist } from "./distantWeather";
import { createPackIce } from "./polarIce";
import { SKY_CANOPY_COLORS, addSkyTexture, skyCanopyColors, twilightWarmth, daylightCanopyColor } from "./skyAtmosphere";
import type { ScenePaintTextures } from "./scenePaintTextures";
import {acquireVista,bindVista} from "./vistaLight";
import {createComet,createCometMask,createCometMotion} from "./vistaComet";
import {orbitalMotion} from "./orbitalMotion";
import {createVistaSystem,createVistaOccluder} from "./vistaBody";
import { STAR_ATMOSPHERE_DEFAULTS } from "./starAtmosphere";
import { createFormationPlan, type FormationUnit } from "./formation";

export type BattlefieldTheme = "light" | "dark";
export type BattlefieldTime = "dawn" | "day" | "dusk" | "night";
export type BattlefieldClimate = "ocean" | "arctic" | "antarctic";

export const BATTLEFIELD_PALETTES = {
  light: {
    dawn: [0xf5d9cc, 0x9eb7bd, 0x557c85],
    day: [0xdcebed, 0xa9ced2, 0x4f8b91],
    dusk: [0xeacac7, 0x9c9aaa, 0x4b6175],
    night: [0x303b52, 0x637789, 0x273b50],
  },
  dark: {
    dawn: [0x5c5059, 0xa57a70, 0x314c59],
    day: [0x667d83, 0x789da0, 0x365d64],
    dusk: [0x493e52, 0x8c6872, 0x2d4152],
    night: [0x101827, 0x344758, 0x16273a],
  },
} satisfies Record<BattlefieldTheme, Record<BattlefieldTime, readonly [number, number, number]>>;

const SUBMARINE_TYPES = ["air-independent-submarine", "long-endurance-submarine"];
const AVIATION_SHIPS = ["fleet-aviation-ship", "short-deck-aviation-ship", "expeditionary-aviation-dock", "uncrewed-aviation-ship"];
export const ROTORCRAFT = ["rotary-surveillance-aircraft", "maritime-mission-helicopter", "mine-countermeasure-rotorcraft", "shipborne-rescue-rotorcraft", "heavy-utility-rotorcraft", "uncrewed-surveillance-rotorcraft", "uncrewed-logistics-aircraft"];

/** Falling precipitation exists only in views with an atmosphere above the
 * waterline. Subsurface weather still affects the surface aperture and sea. */
export function viewLayerSupportsFallingPrecipitation(viewLayer: ViewLayer) {
  return viewLayer !== "subsurface" && viewLayer !== "stars";
}

function createShip(type: string, color: number, time: BattlefieldTime, scene: THREE.Scene) {
  const group = new THREE.Group();
  const submarine = SUBMARINE_TYPES.includes(type);
  const aviation = AVIATION_SHIPS.includes(type);
  const scale = aviation ? 1.6 : submarine ? 0.75 : 1;
  if (submarine) {
    group.add(createSubmersibleHull(type === "long-endurance-submarine", time === "night", scene));
  } else {
    const support = type === "undersea-systems-tender" || type === "autonomous-mine-support-ship";
    group.add(createSurfaceHull(aviation, support, color, time === "night", type, scene));
    const wake = createSternWake(scale, time === "night");
    group.add(wake);
    group.userData.wake = wake;
    // Surface hulls use the wake itself as their waterline marker.
    return group;
  }
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.78 * scale, 0.803 * scale, 48),
    new THREE.MeshBasicMaterial({ color: time === "night" ? 0x84a9b5 : 0xa9c9c1, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -0.24;
  group.add(ring);
  group.userData.ring = ring;
  return group;
}

function createAircraft(type: string, color: number, time: BattlefieldTime, scene: THREE.Scene) {
  const group = new THREE.Group();
  const rotorcraft = ROTORCRAFT.includes(type);
  const scale = type.includes("uncrewed") ? 0.78 : 1;
  const airframe = createAirframe(type, rotorcraft, color, time === "night", scene);
  airframe.scale.setScalar(scale);
  group.add(airframe);
  if (rotorcraft) {
    const rotor = createRotor(scene);
    rotor.scale.setScalar(scale);
    rotor.position.set(0.03 * scale, 0.32 * scale, 0);
    group.add(rotor);
    group.userData.rotor = rotor;
  }

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.42 * scale, 0.46 * scale, 32),
    new THREE.MeshBasicMaterial({ color: 0xa9d9cf, transparent: true, opacity: 0.58, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -0.25;
  group.add(ring);
  group.userData.ring = ring;
  return group;
}

/** Real polygonal support shared by each small ice detail. The exposed radius
 * is the polygon's inscribed circle, so a clamped animal cannot overhang a
 * corner even when the floe is rotated. */
export function createWildlifeIceSupports(
  scene: THREE.Scene,
  members: readonly VisibleWildlife[],
  theme: BattlefieldTheme,
): Map<string, WildlifeSupport> {
  const groups = new Map<string, VisibleWildlife[]>();
  for (const member of members) {
    if (member.medium !== "ice" || (member.kind !== "penguin" && member.kind !== "seal")) continue;
    const group = groups.get(member.groupId) ?? [];
    group.push(member);
    groups.set(member.groupId, group);
  }
  const supports = new Map<string, WildlifeSupport>();
  if (groups.size === 0) return supports;
  let index = 0;
  for (const [groupId, group] of groups) {
    const safeRadius = group[0].kind === "penguin" ? Math.max(2.6, Math.sqrt(group.length) * 0.7) : Math.max(2.1, Math.sqrt(group.length) * 0.8);
    const topRadius = safeRadius / Math.cos(Math.PI / 8);
    const angle = 0.2 * Math.PI + index / groups.size * Math.PI * 2;
    const support: WildlifeSupport = {
      id: `wildlife-floe-${groupId}`,
      x: Math.cos(angle) * 18,
      z: Math.sin(angle) * 18,
      topY: 0.16,
      radius: safeRadius,
    };
    const floe = sculptWildlifeFloe(topRadius, stableSeed(group[0].groupSeed, groupId, theme), scene);
    floe.name = support.id;
    floe.position.set(support.x, support.topY - 0.12, support.z);
    floe.rotation.y = index * 0.37;
    floe.userData.wildlifeSupport = support;
    scene.add(floe);
    supports.set(groupId, support);
    index += 1;
  }
  return supports;
}

/** @deprecated Use createWildlifeAvatar from wildlifeAvatar.ts directly. */
export function createWildlifeIndividual(plan: VisibleWildlife, theme: BattlefieldTheme) {
  return createWildlifeAvatar(plan, theme);
}

function createUnknownContact(contact: UnknownContact, theme: BattlefieldTheme) {
  const group = new THREE.Group();
  group.name = "disclosed-contact";
  const color = theme === "dark" ? 0xf0a1aa : 0xa94f5b;
  const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.78, side: THREE.DoubleSide });
  if (contact.domain === "air") {
    const body = new THREE.Mesh(new THREE.TetrahedronGeometry(0.28, 0), material);
    body.rotation.z = Math.PI / 4;
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.025, 1.05), material);
    group.add(body, wing);
  } else if (contact.domain === "surface") {
    const hull = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), material);
    hull.scale.set(1.65, 0.34, 0.58);
    group.add(hull);
  } else {
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.72, 3, 6), material);
    body.rotation.z = Math.PI / 2;
    body.scale.y = 0.55;
    group.add(body);
  }
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.58, 0.64, 24),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.43, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = contact.domain === "air" ? -0.42 : -0.3;
  group.add(ring);
  const uncertainty = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.62, 3), material);
  uncertainty.position.y = contact.domain === "air" ? 0.76 : 0.62;
  uncertainty.rotation.x = Math.PI;
  group.add(uncertainty);
  group.position.set(contact.x, contact.y, contact.z);
  group.rotation.y = contact.heading;
  group.scale.setScalar(contact.scale);
  return group;
}

export { createLowPolySun, createLowPolyMoon } from "./skyDiscs";

/** Broken, faceted surface glint. The object name and accessibility copy in
 * Battlefield explicitly identify this as a reflection rather than a body. */
export function createCelestialWaterReflection(
  body: "sun" | "moon",
  time: BattlefieldTime,
  theme: BattlefieldTheme,
  direction: THREE.Vector3,
  brightness = 1,
) {
  const group = new THREE.Group();
  group.name = `${body}-water-reflection`;
  group.userData.appearance = "water reflection";
  const visibleBrightness = Math.max(0, Math.min(1, Number.isFinite(brightness) ? brightness : 0));
  group.userData.brightness = visibleBrightness;
  if (visibleBrightness < 0.002) return group;
  const horizontal = new THREE.Vector2(direction.x, direction.z);
  if (horizontal.lengthSq() < 0.001) horizontal.set(0, -1);
  horizontal.normalize();
  const color = body === "moon"
    ? (theme === "dark" ? 0xbddcff : 0xe9f2ff)
    : time === "dawn" || time === "dusk"
      ? 0xffb6a3
      : 0xffedaf;
  const brokenCrest = createWhitecapGeometry();
  const acrossLight = Math.atan2(-horizontal.x, -horizontal.y);
  for (let index = 0; index < 9; index++) {
    const distance = 2.4 + index * 1.45 + Math.sin(index * 3.7) * 0.35;
    const lateral = Math.sin(index * 2.2) * (0.2 + index * 0.055);
    const facet = new THREE.Mesh(
      brokenCrest,
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: Math.max(0.012, 0.38 - index * 0.027) * Math.sqrt(visibleBrightness),
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    facet.rotation.set(-Math.PI / 2, 0, acrossLight + 0.09 * Math.sin(index * 1.7));
    facet.scale.set((0.56 + index * 0.18) * (0.86 + 0.19 * Math.cos(index * 2.6)), 0.85 + 0.19 * (index % 3), 1);
    facet.position.set(horizontal.x * distance - horizontal.y * lateral, 0.08, horizontal.y * distance + horizontal.x * lateral);
    facet.renderOrder = 4;
    group.add(facet);
  }
  return group;
}

export { SKY_CANOPY_COLORS };

export function createSkyCanopy(theme: BattlefieldTheme, time: BattlefieldTime, horizonDensity = 0.056,
  solarDirection = new THREE.Vector3(-.58, .74, .34).normalize()) {
  const indexed = new THREE.IcosahedronGeometry(330, time === "night" ? 3 : 20);
  const geometry = indexed.index ? indexed.toNonIndexed() : indexed;
  if (geometry !== indexed) indexed.dispose();
  const positions = geometry.getAttribute("position");
  const colors = new Float32Array(positions.count * 3);
  const anchors = skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, horizonDensity);
  const [topHex, middleHex, horizonHex] = anchors;
  const daylightColor = time === "night" ? null : daylightCanopyColor(theme, time, horizonDensity, anchors, solarDirection);
  const top = new THREE.Color(topHex);
  const middle = new THREE.Color(middleHex);
  const horizon = new THREE.Color(horizonHex);
  const color = new THREE.Color();
  for (let face = 0; face < positions.count / 3; face++) {
    const faceShade = 0.965 + ((face * 17) % 9) / 240;
    for (let corner = 0; corner < 3; corner++) {
      const index = face * 3 + corner;
      const y = positions.getY(index) / 330;
      if (daylightColor) {
        daylightColor(color, positions.getX(index) / 330, y, positions.getZ(index) / 330);
        color.multiplyScalar(.997 + .003 * faceShade);
      } else {
        // A full chart can look below the horizon. Keep the two halves
        // continuous and let the lower one pick up reflected sea light.
        color.copy(middle).lerp(y > 0 ? top : horizon, Math.abs(y));
        color.multiplyScalar(.9 + .1 * faceShade);
      }
      colors[index * 3] = color.r;
      colors[index * 3 + 1] = color.g;
      colors[index * 3 + 2] = color.b;
    }
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const canopy = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: THREE.BackSide,
      depthTest: false,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    }),
  );
  addSkyTexture(geometry, time);
  canopy.name = "faceted-pastel-sky-canopy";
  canopy.renderOrder = -30;
  canopy.frustumCulled = false;
  return canopy;
}

function precipitationMaterial(plan: AtmospherePlan, snow: boolean) {
  const fogUniforms = THREE.UniformsUtils.clone(THREE.UniformsLib.fog);
  return new THREE.ShaderMaterial({
    uniforms: {
      ...fogUniforms,
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(snow ? 0xe7f1ef : 0xb8d0d7) },
      uOpacity: { value: plan.precipitation.opacity },
      uFallSpeed: { value: plan.precipitation.fallSpeed },
      uStreakLength: { value: plan.precipitation.streakLength },
      uParticleSize: { value: plan.precipitation.particleSize },
      uDrift: { value: new THREE.Vector2(plan.precipitation.driftX, plan.precipitation.driftZ) },
      uCloudDrift: { value: new THREE.Vector2(plan.clouds.driftX, plan.clouds.driftZ) },
    },
    vertexShader: snow ? `
      #include <common>
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uFallSpeed;
      uniform float uParticleSize;
      uniform vec2 uDrift;
      uniform vec2 uCloudDrift;
      attribute float aVariation;
      attribute float aDepthScale;
      varying float vOpacity;
      attribute float aCloudBase;
      attribute float aSourceDrift;
      void main() {
        vec3 transformed = position;
        float fallSpan = aCloudBase + 1.0;
        transformed.y = mod(position.y + 1.0 - uTime * uFallSpeed, fallSpan) - 1.0;
        float fallen = aCloudBase - transformed.y;
        transformed.x = mod(position.x + uTime * uCloudDrift.x * aSourceDrift + 42.0, 84.0) - 42.0
          + fallen * uDrift.x / max(1.0, uFallSpeed)
          + sin(uTime * (1.25 + aVariation * 1.35) + aVariation * 9.0) * (0.24 + aVariation * 0.48);
        transformed.z = mod(position.z + uTime * uCloudDrift.y * aSourceDrift + 52.0, 48.0) - 52.0
          + fallen * uDrift.y / max(1.0, uFallSpeed);
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(uParticleSize * aDepthScale * (.35 + aVariation * .48)
          * clamp(22.0 / max(4.0, -mvPosition.z), .58, 1.68), 1.25, 24.0);
        vOpacity = (.61 + .39 * aVariation) * smoothstep(0.0, .65, fallen)
          * smoothstep(-.05, .35, transformed.y);
        #include <fog_vertex>
      }
    ` : `
      #include <common>
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uFallSpeed;
      uniform float uStreakLength;
      uniform vec2 uDrift;
      uniform vec2 uCloudDrift;
      attribute float aEndpoint;
      varying float vOpacity, vEnd;
      attribute float aCloudBase;
      attribute float aSourceDrift;
      void main() {
        vec3 transformed = position;
        float fallSpan = aCloudBase + 1.0;
        float travelY = mod(position.y + 1.0 - uTime * uFallSpeed, fallSpan) - 1.0;
        float fallen = aCloudBase - travelY;
        transformed.x = mod(position.x + uTime * uCloudDrift.x * aSourceDrift + 42.0, 84.0) - 42.0
          + fallen * uDrift.x / max(1.0, uFallSpeed);
        transformed.z = mod(position.z + uTime * uCloudDrift.y * aSourceDrift + 52.0, 48.0) - 52.0
          + fallen * uDrift.y / max(1.0, uFallSpeed);
        float variation = fract(position.x * 7.1 + position.z * 11.7);
        vEnd = aEndpoint;
        vOpacity = (.40 + .57 * variation) * smoothstep(0.0, .75, fallen)
          * smoothstep(0.0, .6, travelY);
        transformed += aEndpoint * vec3(uDrift.x * .06, -uStreakLength * (.135 + .25 * variation), uDrift.y * .06);
        transformed.y = max(0.0, transformed.y + travelY - position.y);
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: snow ? `
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vOpacity;
      void main() {
        vec2 point = gl_PointCoord * 2.0 - 1.0;
        float feather = exp(-dot(point, point) * 3.9);
        gl_FragColor = vec4(uColor, uOpacity * vOpacity * feather);
        #include <colorspace_fragment>
        #include <fog_fragment>
        #ifdef USE_FOG
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uColor, .34);
          gl_FragColor.a *= 1.0 - .55 * fogFactor;
        #endif
      }
    ` : `
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vOpacity, vEnd;
      void main() {
        float taper = (.32 + .68 * vEnd) * (1.0 - smoothstep(.83, 1.0, vEnd));
        gl_FragColor = vec4(uColor, uOpacity * vOpacity * taper);
        #include <colorspace_fragment>
        #include <fog_fragment>
        #ifdef USE_FOG
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uColor, .34);
          gl_FragColor.a *= 1.0 - .55 * fogFactor;
        #endif
      }
    `,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    fog: true,
  });
}

function cloudExtent(mass: CloudMassPlan, regime: CloudRegime) {
  const phase = (mass.shapeSeed % 104729) / 104729 * Math.PI * 2;
  const layered = regime === "stratus" || regime === "nimbostratus";
  return new THREE.Vector3(1.83 + .38 * Math.cos(phase), layered ? 1.20 :
    (regime === "cumulonimbus" ? 1.86 : 1.82) + .49 * Math.sin(phase), 1.41);
}

/** The shell bounds the air through which a sightline can pass. Density
 * falls away inside its edges, retaining the weather's irregular silhouette. */
export function createCloudMassGeometry(mass: CloudMassPlan, regime: CloudRegime) {
  const geometry = new THREE.IcosahedronGeometry(1, 3);
  const positions = geometry.getAttribute("position");
  const shellNormals = geometry.getAttribute("normal").clone();
  geometry.setAttribute("aShellNormal", shellNormals);
  const shade = new Float32Array(positions.count);
  const localLight = new THREE.Vector3(-.45, .78, .43).normalize();
  const face = new THREE.Vector3();
  for (let i = 0; i < positions.count; i += 3) {
    face.set(shellNormals.getX(i) + shellNormals.getX(i + 1) + shellNormals.getX(i + 2),
      shellNormals.getY(i) + shellNormals.getY(i + 1) + shellNormals.getY(i + 2),
      shellNormals.getZ(i) + shellNormals.getZ(i + 1) + shellNormals.getZ(i + 2)).normalize();
    shade.fill(.96 + .04 * face.dot(localLight), i, i + 3);
  }
  geometry.setAttribute("aFacetShade", new THREE.BufferAttribute(shade, 1));
  const extent = cloudExtent(mass, regime);
  geometry.scale(extent.x, extent.y, extent.z);
  return geometry;
}

const CLOUD_LIGHT = {
  day: [0xfffbef, 0x7397b9, 0xfffdf2],
  dawn: [0xffd6b3, 0x60658d, 0xffefcc],
  dusk: [0xffb889, 0x625788, 0xffd898],
  night: [0x687fab, 0x192540, 0x97b7d2],
} as const;

function cloudLight(regime: CloudRegime, theme: BattlefieldTheme, time: BattlefieldTime, horizonDensity: number) {
  const rain = regime === "nimbostratus" || regime === "cumulonimbus";
  const twilight = time === "dusk" || time === "dawn";
  const warmth = twilightWarmth(time, horizonDensity);
  // Light reflected into the cloud base follows the sky. Sunlit edges
  // retain more of the direct light, even over a dark cloud bank.
  const light = theme === "light";
  const [top, middle] = skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, horizonDensity);
  const skylight = new THREE.Color(top).lerp(new THREE.Color(middle), .45);
  const ambient = time === "night" ? (light ? .86 : .39) : (light ? 1.04 : .74);
  const [lit, shade, rim] = CLOUD_LIGHT[time].map((hex, index) => {
    const pigment = new THREE.Color(hex);
    if (twilight) pigment.lerp(new THREE.Color(CLOUD_LIGHT.day[index]).multiplyScalar(.62), 1 - warmth);
    const exposure = regime === "cumulonimbus" ? .34 : rain ? .57 : 1;
    pigment.lerp(skylight, index === 1 ? .32 : index === 0 ? .12 : .04);
    const direct = index === 2 && time !== "night" ? .38 : 0;
    return pigment.multiplyScalar(THREE.MathUtils.lerp(ambient, 1, direct) * exposure);
  });
  return { lit, shade, rim };
}

function createCloudMaterial(mass: CloudMassPlan, regime: CloudRegime, sun: THREE.Vector3,
  { lit, shade, rim }: ReturnType<typeof cloudLight>, detail?: THREE.Texture) {
  const extent = cloudExtent(mass, regime);
  const material = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uLit: { value: lit }, uShadow: { value: shade }, uRim: { value: rim },
      uSunDirection: { value: sun }, uExtent: { value: extent },
      uOpacity: { value: mass.opacity }, uTime: { value: 0 }, uPhase: { value: mass.phase },
      uBreathAmplitude: { value: mass.breathAmplitude }, uBreathSpeed: { value: mass.breathSpeed },
      uMorphAmplitude: { value: mass.morphAmplitude }, uMorphSpeed: { value: mass.morphSpeed },
    }]),
    vertexShader: `
      #include <common>
      #include <fog_pars_vertex>
      uniform vec3 uExtent;
      uniform vec3 uSunDirection;
      uniform float uTime, uPhase, uBreathAmplitude, uBreathSpeed, uMorphAmplitude, uMorphSpeed;
      attribute float aFacetShade;
      attribute vec3 aShellNormal;
      varying vec3 vVaporPosition, vVaporRay;
      varying float vForward;
      varying float vFacet;
      void main() {
        float breath = 1.0 + uBreathAmplitude * sin(uTime * uBreathSpeed + uPhase);
        vec3 transformed = position * vec3(breath, 1.0 / breath, breath);
        transformed += aShellNormal * uMorphAmplitude * sin(uTime * uMorphSpeed + position.x * 2.1 + uPhase);
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        vVaporPosition = position / uExtent;
        vVaporRay = (inverse(modelViewMatrix) * vec4(mvPosition.xyz, 0.0)).xyz / uExtent;
        vec3 eyeRay = normalize((modelMatrix * vec4(transformed, 1.0)).xyz - cameraPosition);
        vForward = pow(max(0.0, dot(eyeRay, uSunDirection)), 4.0);
        vFacet = .48 + .54 * aFacetShade;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <fog_pars_fragment>
      uniform highp sampler3D uVapor;
      #ifdef WIND_DETAIL
        uniform sampler2D uSheet;
        uniform float uPhase;
      #endif
      uniform vec3 uLit, uShadow, uRim;
      uniform float uOpacity;
      varying vec3 vVaporPosition, vVaporRay;
      varying float vForward;
      varying float vFacet;
      void main() {
        vec3 ray = normalize(vVaporRay);
        // Traverse the bounded ellipsoid from the camera-facing surface.
        float along = dot(vVaporPosition, ray);
        float exitDistance = -along + sqrt(max(0.0, along * along + 1.0 - dot(vVaporPosition, vVaporPosition)));
        float stepLength = exitDistance / 12.0;
        vec3 position = vVaporPosition + ray * stepLength * .5;
        // Small wind curls break up the edge without increasing the
        // number of 3-D texture samples per ray. Share the high sheet.
        float shadeDetail = 1.0;
        float fray = 0.0;
        #ifdef WIND_DETAIL
          vec3 center = vVaporPosition - ray * along;
          vec2 uv = center.xy * vec2(.68, .33) + center.z * vec2(.57, -.23) + uPhase;
          vec4 curl = texture2D(uSheet, uv);
          vec4 fine = texture2D(uSheet, uv * 3.18 + curl.rr * .089);
          vec4 edge = texture2D(uSheet, uv * 9.36 + .12 * fine.rr);
          position.xy += (curl.ra - .5) * vec2(.075, .149) + (fine.ra - .5) * vec2(.04, .068);
          fray = (edge.r - .5) * .19 + (fine.r - .5) * .266 + (curl.r - .5) * .21;
          shadeDetail += (curl.g - .5) * .14 + (fine.g - .5) * .12;
        #endif
        vec3 light = vec3(0.0);
        float transmission = 1.0;
        for (int i = 0; i < 12; i++) {
          vec4 air = texture(uVapor, position * .5 + .5);
          vec3 irradiance = air.gba / max(.01, air.r);
          float sky = smoothstep(-.42, .53, position.y + .25 * (irradiance.b - .5));
          float exposed = clamp(.008 + .31 * sky + .78 * irradiance.r + .68 * fray, 0.0, 1.0);
          vec3 pigment = mix(uShadow, uLit, exposed);
          float rim = irradiance.r * (irradiance.g * .47 + vForward * .46);
          pigment = mix(pigment, uRim, rim);
          float density = max(0.0, air.r + fray * .9 * smoothstep(.0,.08,air.r));
          float scatter = 1.0 - exp(-density * stepLength * uOpacity * 6.8);
          light += transmission * scatter * pigment;
          transmission *= 1.0 - scatter;
          if (transmission < .008) break;
          position += ray * stepLength;
        }
        float alpha = 1.0 - transmission;
        if (alpha < .008) discard;
        // Preserve the moving, tessellated shell while integrating
        // soft light all the way from the underside to its sunward face.
        vec3 paint = light / alpha;
        paint = mix(paint,uRim,.094*vForward*(1.-alpha*.68));
        gl_FragColor = vec4(paint*vFacet*shadeDetail, alpha);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,
    // Integrate one translucent bank over the next. The front of its bounding
    // shell can be entirely clear, so it cannot stand in for opaque depth.
    transparent: true, depthTest: true, depthWrite: false,
    side: THREE.FrontSide, blending: THREE.NormalBlending, fog: true, toneMapped: false,
  });
  const localSun = sun.clone().applyQuaternion(new THREE.Quaternion()
    .setFromEuler(new THREE.Euler(mass.pitch, mass.yaw, 0)).invert());
  localSun.divide(extent).divide(new THREE.Vector3(mass.scaleX, mass.scaleY, mass.scaleZ)).normalize();
  const texture = cloudVaporTexture(mass, regime, localSun);
  material.uniforms.uVapor = { value: texture };
  if (detail) {
    material.defines.WIND_DETAIL = 1;
    material.uniforms.uSheet = { value: detail };
  }
  material.addEventListener("dispose", () => texture.dispose());
  return material;
}

/** Fade the perimeter of each moving weather bank instead of revealing
 * its bounding polygon. Keep the original depth, drift and opacity clock. */
function featherWeather(material: THREE.MeshBasicMaterial, curtain = false) {
  material.onBeforeCompile = shader => {
    shader.vertexShader = "varying vec3 vShape, vRay;\n" + shader.vertexShader.replace(
      "#include <project_vertex>",
      `#include <project_vertex>
      vShape = ${curtain ? "vec3(uv * 2.0 - 1.0, 0.0)" : "position"};
      vRay = (inverse(modelViewMatrix) * vec4(mvPosition.xyz, 0.0)).xyz;`,
    );
    shader.fragmentShader = "varying vec3 vShape, vRay;\n" + shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      (curtain ? `
      vec2 fade = 1.0 - smoothstep(vec2(.04, .21), vec2(1.0), abs(vShape.xy));
      diffuseColor.a *= fade.x * fade.y * (.85 + .15 * sin(vShape.x * 38.0 + vShape.y * 2.0));`
        : `
      float thickness = abs(dot(normalize(vShape), normalize(vRay)));
      diffuseColor.a *= smoothstep(.28, .96, thickness);`) + "\n#include <opaque_fragment>",
    );
  };
  material.customProgramCacheKey = () => curtain ? "weather-veil" : "weather-volume";
}

function createAtmosphereRuntime(
  scene: THREE.Scene,
  plan: AtmospherePlan,
  theme: BattlefieldTheme,
  time: BattlefieldTime,
  viewLayer: ViewLayer,
  solarDirection: THREE.Vector3,
): AtmosphereRuntime {
  const fogBanks: THREE.Mesh[] = [];
  const cloudMasses: THREE.Mesh[] = [];
  const rainCurtains: THREE.Mesh[] = [];
  if (viewLayer === "subsurface" || viewLayer === "stars") {
    return { fogBanks, cloudLayer: null, cloudMasses, precipitation: null, rainCurtains, stormLight: null };
  }
  const random = seededRandom(stableSeed(plan.seed, "atmosphere-geometry"));

  const light = cloudLight(plan.clouds.regime, theme, time, plan.fog.horizonDensity);
  // Low-angle or nocturnal ambient fill softens the undersides. This
  // lighting direction never changes the actual ephemeris or sun disk.
  const sun = solarDirection.clone();
  sun.y = Math.max(time === "night" ? .48 : .07, sun.y);
  sun.normalize();
  const upper = createWindLayer(plan, sun, light.lit, light.shade, light.rim);
  if (upper) scene.add(upper.mesh);
  const fogGeometry = new THREE.IcosahedronGeometry(1, 2);
  plan.fog.banks.forEach((bank, index) => {
    const material = new THREE.MeshBasicMaterial({
      color: theme === "dark" ? 0x728693 : 0xd5dedb,
      transparent: true,
      opacity: bank.opacity,
      depthTest: true,
      depthWrite: false,
      fog: true,
    });
    featherWeather(material);
    const mesh = new THREE.Mesh(fogGeometry, material);
    mesh.name = `drifting-fog-bank-${index + 1}`;
    mesh.position.set(bank.x, bank.y, bank.z);
    mesh.scale.set(bank.scaleX, bank.scaleY, bank.scaleZ);
    mesh.renderOrder = -8;
    mesh.userData.baseX = bank.x;
    mesh.userData.baseY = bank.y;
    mesh.userData.baseZ = bank.z;
    mesh.userData.phase = bank.phase;
    scene.add(mesh);
    fogBanks.push(mesh);
  });

  let cloudLayer: THREE.Group | null = null;
  if (plan.clouds.masses.length > 0) {
    const layer = new THREE.Group();
    cloudLayer = layer;
    layer.name = `${plan.clouds.regime}-cloud-layer`;
    layer.frustumCulled = false;
    plan.clouds.masses.forEach((mass, index) => {
      const mesh = new THREE.Mesh(
        createCloudMassGeometry(mass, plan.clouds.regime),
        createCloudMaterial(mass, plan.clouds.regime, sun, light, upper?.sheetMap),
      );
      mesh.name = `${plan.clouds.regime}-cohesive-cloud-${index + 1}`;
      mesh.position.set(mass.x, mass.y, mass.z);
      mesh.rotation.set(mass.pitch, mass.yaw, (random() - 0.5) * 0.035);
      mesh.scale.set(mass.scaleX, mass.scaleY, mass.scaleZ);
      mesh.renderOrder = -12;
      mesh.frustumCulled = false;
      mesh.userData.baseX = mass.x;
      mesh.userData.baseY = mass.y;
      mesh.userData.baseZ = mass.z;
      mesh.userData.baseYaw = mass.yaw;
      mesh.userData.basePitch = mass.pitch;
      mesh.userData.phase = mass.phase;
      mesh.userData.driftScale = mass.driftScale;
      layer.add(mesh);
      cloudMasses.push(mesh);
    });
    scene.add(layer);
  }

  let precipitation: AtmosphereRuntime["precipitation"] = null;
  const particleCount = viewLayerSupportsFallingPrecipitation(viewLayer)
    ? plan.precipitation.particleCount
    : 0;
  if (particleCount > 0) {
    const snow = plan.precipitation.kind === "snow";
    const geometry = new THREE.BufferGeometry();
    const material = precipitationMaterial(plan, snow);
    if (snow) {
      const positions = new Float32Array(particleCount * 3);
      const variations = new Float32Array(particleCount);
      const cloudBases = new Float32Array(particleCount);
      const sourceDrifts = new Float32Array(particleCount);
      const depthScales = new Float32Array(particleCount);
      for (let index = 0; index < particleCount; index++) {
        const cell = plan.precipitation.cells[index % plan.precipitation.cells.length];
        positions[index * 3] = cell.x + (random() - 0.5) * cell.spreadX * 2;
        positions[index * 3 + 1] = random() * (cell.cloudBaseY + 1) - 1;
        positions[index * 3 + 2] = cell.z + (random() - 0.5) * cell.spreadZ * 2;
        variations[index] = random();
        // A bounded near/mid/far mix makes the snowfall read as volume. Most
        // flakes stay modest; a small foreground share becomes unmistakably
        // large without turning the whole view into opaque confetti.
        const depthDraw = random();
        depthScales[index] = depthDraw < 0.12
          ? 1.45 + random() * 0.8
          : depthDraw < 0.5
            ? 0.92 + random() * 0.48
            : 0.58 + random() * 0.38;
        cloudBases[index] = cell.cloudBaseY;
        sourceDrifts[index] = cell.driftScale;
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("aVariation", new THREE.BufferAttribute(variations, 1));
      geometry.setAttribute("aDepthScale", new THREE.BufferAttribute(depthScales, 1));
      geometry.setAttribute("aCloudBase", new THREE.BufferAttribute(cloudBases, 1));
      geometry.setAttribute("aSourceDrift", new THREE.BufferAttribute(sourceDrifts, 1));
      precipitation = { object: new THREE.Points(geometry, material), material };
    } else {
      const positions = new Float32Array(particleCount * 2 * 3);
      const endpoints = new Float32Array(particleCount * 2);
      const cloudBases = new Float32Array(particleCount * 2);
      const sourceDrifts = new Float32Array(particleCount * 2);
      for (let index = 0; index < particleCount; index++) {
        const cell = plan.precipitation.cells[index % plan.precipitation.cells.length];
        const x = cell.x + (random() - 0.5) * cell.spreadX * 2;
        const y = random() * (cell.cloudBaseY + 1) - 1;
        const z = cell.z + (random() - 0.5) * cell.spreadZ * 2;
        positions.set([x, y, z, x, y, z], index * 6);
        endpoints[index * 2 + 1] = 1;
        cloudBases[index * 2] = cell.cloudBaseY;
        cloudBases[index * 2 + 1] = cell.cloudBaseY;
        sourceDrifts[index * 2] = cell.driftScale;
        sourceDrifts[index * 2 + 1] = cell.driftScale;
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("aEndpoint", new THREE.BufferAttribute(endpoints, 1));
      geometry.setAttribute("aCloudBase", new THREE.BufferAttribute(cloudBases, 1));
      geometry.setAttribute("aSourceDrift", new THREE.BufferAttribute(sourceDrifts, 1));
      precipitation = { object: new THREE.LineSegments(geometry, material), material };
    }
    precipitation.object.name = `${plan.precipitation.presentation}-${plan.precipitation.kind}`;
    precipitation.object.renderOrder = 2;
    scene.add(precipitation.object);
  }

  const rainCurtainCount = viewLayerSupportsFallingPrecipitation(viewLayer)
    ? plan.precipitation.curtainCount
    : 0;
  for (let index = 0; index < rainCurtainCount; index++) {
    const cell = plan.precipitation.cells[index % plan.precipitation.cells.length];
    const curtain = new THREE.Mesh(
      new THREE.PlaneGeometry(cell.spreadX * (1.9 + plan.precipitation.tier * 0.08), cell.cloudBaseY + 1),
      new THREE.MeshBasicMaterial({
        color: theme === "dark" ? 0x76909e : 0xa7bec6,
        transparent: true,
        opacity: 0.035 + plan.precipitation.tier * 0.027,
        depthTest: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: true,
      }),
    );
    featherWeather(curtain.material, true);
    curtain.name = `rain-curtain-${index + 1}`;
    curtain.position.set(cell.x, (cell.cloudBaseY - 1) / 2, cell.z);
    curtain.rotation.y = Math.atan2(plan.precipitation.driftX, -plan.precipitation.driftZ || 1);
    curtain.renderOrder = -5;
    curtain.userData.baseX = curtain.position.x;
    curtain.userData.baseZ = curtain.position.z;
    curtain.userData.cloudIndex = cell.cloudIndex;
    scene.add(curtain);
    rainCurtains.push(curtain);
  }

  let stormLight: THREE.Mesh | null = null;
  if (plan.stormLight.visible) {
    stormLight = new THREE.Mesh(
      new THREE.IcosahedronGeometry(5.5, 1),
      new THREE.MeshBasicMaterial({
        color: plan.stormLight.color,
        transparent: true,
        opacity: plan.stormLight.baseOpacity,
        depthTest: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.NormalBlending,
        fog: true,
      }),
    );
    featherWeather(stormLight.material as THREE.MeshBasicMaterial);
    stormLight.name = "localized-cloud-interior-storm-light";
    stormLight.position.set(12, 10.5, -18);
    stormLight.scale.set(1.8, 0.72, 1.3);
    stormLight.renderOrder = -7;
    scene.add(stormLight);
  }

  return { fogBanks, cloudLayer, cloudMasses, precipitation, rainCurtains, stormLight, upperTime: upper?.time };
}

function wrappedOffset(value: number, minimum: number, span: number) {
  return ((value - minimum) % span + span) % span + minimum;
}

export function updateAtmosphere(runtime: AtmosphereRuntime, plan: AtmospherePlan, elapsed: number, reducedMotion: boolean) {
  const time = reducedMotion ? 0 : Math.max(0, elapsed);
  if (runtime.upperTime) runtime.upperTime.value = time;
  for (let index = 0; index < runtime.fogBanks.length; index++) {
    const bank = runtime.fogBanks[index];
    bank.position.x = wrappedOffset(bank.userData.baseX + plan.fog.driftX * time, -30, 60);
    bank.position.z = wrappedOffset(bank.userData.baseZ + plan.fog.driftZ * time, -30, 60);
    bank.position.y = bank.userData.baseY + (reducedMotion ? 0 : Math.sin(time * 0.055 + bank.userData.phase) * 0.06);
  }
  for (let index = 0; index < runtime.cloudMasses.length; index++) {
    const cloud = runtime.cloudMasses[index];
    const phase = cloud.userData.phase as number;
    const driftScale = cloud.userData.driftScale as number;
    const primary = Math.sin(time * plan.clouds.speed * 0.54 + phase);
    const secondary = Math.sin(time * plan.clouds.speed * 0.31 + phase * 1.47 + index * 0.29);
    cloud.position.x = reducedMotion
      ? cloud.userData.baseX
      : wrappedOffset(cloud.userData.baseX + plan.clouds.driftX * time * driftScale, -42, 84);
    cloud.position.z = reducedMotion
      ? cloud.userData.baseZ
      : wrappedOffset(cloud.userData.baseZ + plan.clouds.driftZ * time * driftScale, -52, 48);
    cloud.position.y = cloud.userData.baseY + (reducedMotion ? 0 : (primary * 0.68 + secondary * 0.32) * 0.16);
    cloud.rotation.y = cloud.userData.baseYaw + (reducedMotion ? 0 : primary * 0.018);
    cloud.rotation.x = cloud.userData.basePitch + (reducedMotion ? 0 : secondary * 0.009);
    if (cloud.material instanceof THREE.ShaderMaterial) cloud.material.uniforms.uTime.value = time;
  }
  if (runtime.precipitation) runtime.precipitation.material.uniforms.uTime.value = time;
  for (let index = 0; index < runtime.rainCurtains.length; index++) {
    const curtain = runtime.rainCurtains[index];
    const sourceCloud = runtime.cloudMasses[curtain.userData.cloudIndex];
    curtain.position.x = sourceCloud
      ? sourceCloud.position.x + plan.precipitation.driftX * 0.16
      : wrappedOffset(curtain.userData.baseX + plan.precipitation.driftX * time * 0.16, -24, 48);
    curtain.position.z = sourceCloud
      ? sourceCloud.position.z + plan.precipitation.driftZ * 0.16
      : wrappedOffset(curtain.userData.baseZ + plan.precipitation.driftZ * time * 0.16, -28, 48);
    if (curtain.material instanceof THREE.MeshBasicMaterial) {
      curtain.material.opacity = 0.035 + plan.precipitation.tier * 0.027
        + (reducedMotion ? 0 : Math.sin(time * 0.17 + index) * 0.008);
    }
  }
  if (runtime.stormLight?.material instanceof THREE.MeshBasicMaterial) {
    const primary = Math.sin(time / plan.stormLight.minCycleSeconds * Math.PI * 2 + plan.stormLight.phase);
    const secondary = Math.sin(time / (plan.stormLight.minCycleSeconds * 1.73) * Math.PI * 2 + plan.stormLight.phase * 0.61);
    const swell = reducedMotion ? 0 : Math.max(0, Math.min(1, 0.5 + primary * 0.36 + secondary * 0.14));
    const eased = swell * swell * (3 - 2 * swell);
    runtime.stormLight.material.opacity = plan.stormLight.baseOpacity
      + (plan.stormLight.peakOpacity - plan.stormLight.baseOpacity) * eased;
  }
}

type SceneContentsInput = {
  scene: THREE.Scene;
  colors: readonly [number, number, number];
  theme: BattlefieldTheme;
  viewLayer: ViewLayer;
  starfieldPlan: StarfieldPlan;
  contactPlan: ContactVisualizationPlan;
  wavePlan: WaveFieldPlan;
  auroraPlan: AuroraPlan;
  atmospherePlan: AtmospherePlan;
  time: BattlefieldTime;
  climate: BattlefieldClimate;
  region: string;
  exerciseId: number;
  lifeProfile: SubsurfaceLifeProfile;
  currentSpeed?:number;
  wildlifePlan: WildlifePlan;
  displayedFleet: Record<string, number>;
  displayedAirWing: Record<string, number>;
  formationPlan?: readonly FormationUnit[];
  observation?: import("./skySystem").Observation;
  solarDirection?: THREE.Vector3;
  lunarDirection?: THREE.Vector3;
  waterLight?: WaterLight;
  skySeed?: number;
  painting?: SkyPainting;
  skyRenderer?: SkyRenderer;
  paintTextures: ScenePaintTextures;
  onPaintReady?: () => void;
  result: boolean | null;
};

export type AtmosphereRuntime = {
  upperTime?: { value: number };
  fogBanks: THREE.Mesh[];
  cloudLayer: THREE.Group | null;
  cloudMasses: THREE.Mesh[];
  precipitation: { object: THREE.LineSegments | THREE.Points; material: THREE.ShaderMaterial } | null;
  rainCurtains: THREE.Mesh[];
  stormLight: THREE.Mesh | null;
};

export type SceneContents = {
  seekLight:(seconds:number)=>void;
  setAboveWaterView: (layer: "surface" | "air") => void;
  skyCanopy: ReturnType<typeof createSkyCanopy> | null;
  water: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;
  waterGeometry: THREE.PlaneGeometry;
  crestClock: { value: number };
  wavePlan: WaveFieldPlan;
  foamMesh: THREE.InstancedMesh | null;
  auroraEngine: AuroraEngineRuntime | null;
  underseaSilt: THREE.Points | null;
  seaCreatures: THREE.Group[];
  seabed:ReturnType<typeof addOceanDepths>|null;
  wildlife: THREE.Group[];
  ships: THREE.Group[];
  aircraft: THREE.Group[];
  atmosphere: AtmosphereRuntime;
  starfield: StarfieldRuntime | null;
};

/** The navigation model still exposes its exact heading/range telemetry, but
 * no Cartesian helper lines are painted over the organic sea or seabed. */
export const TACTICAL_GRID_PRESENTATION = {
  surfaceVisible: false,
  depthVisible: false,
  opacity: 0,
} as const;

export function buildSceneContents(input: SceneContentsInput): SceneContents {
  return finishStage(stageSceneContents(input));
}

// Use the same generation order for an immediate request and for preparation
// between frames. Each yield is a point where the renderer can service input.
export function* stageSceneContents(input:SceneContentsInput):Generator<void,SceneContents> {
  const {
    scene,
    colors,
    theme,
    viewLayer,
    starfieldPlan,
    contactPlan,
    wavePlan,
    auroraPlan,
    atmospherePlan,
    time,
    climate,
    region,
    exerciseId,
    lifeProfile,
    wildlifePlan,
    displayedFleet,
    displayedAirWing,
    result,
  } = input;

  const solarDirection = input.solarDirection ?? new THREE.Vector3(-.58, .74, .34).normalize();
  const painting=input.painting??selectPainting(climate,time);
  const skyCanopy = viewLayer === "subsurface" ? null : createSkyCanopy(theme, time, atmospherePlan.fog.horizonDensity, solarDirection);
  const vistaSettings={
    observation:input.observation,skyRotation:starfieldPlan.skyRotation,
    chartSeed:starfieldPlan.seed,skySeed:input.skySeed??starfieldPlan.seed,theme,time,region,
    sun:solarDirection,moon:input.lunarDirection??new THREE.Vector3(0,-1,0),
    fog:atmospherePlan.fog.horizonDensity,pigments:plates[painting],
  };
  let planets:THREE.Group[]|undefined;
  let exposure=0,sunlit=false;
  // Attach before yielding so cancellation releases the map as well.
  if(skyCanopy)scene.add(skyCanopy);
  const skyLight=skyCanopy ? acquireVista(input.paintTextures,vistaSettings,skyCanopy.material) : null;
  yield;
  if (skyCanopy && skyLight) {
    bindVista(skyCanopy.material,skyLight.probe);
    if (scene.fog) {
      const [, middle, horizon] = skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, atmospherePlan.fog.horizonDensity);
      scene.fog.color.setHex(horizon).lerp(new THREE.Color(middle), .18);
      const squall = atmospherePlan.clouds.regime === "cumulonimbus";
      if (squall) scene.fog.color.multiplyScalar(.63);
      scene.add(createHorizonMist(scene.fog.color, atmospherePlan.fog.horizonDensity));
    }
    const paint = nightSkyPaintStrength(time, viewLayer, starfieldPlan.counts.nebula, atmospherePlan.fog.horizonDensity, atmospherePlan.clouds.regime);
    const clearAir=atmospherePlan.fog.horizonDensity<.016 &&
      ["clear","cumulus","altocumulus"].includes(atmospherePlan.clouds.regime);
    sunlit=clearAir && time!=="night" && (viewLayer==="air" || viewLayer==="surface");
    // In low light the fleet and air cameras also see the full dust and
    // atmosphere shaders. Cache that distant layer while every hull,
    // wave, light, shadow and crystal remains in the live pass.
    const paintable=viewLayer==="stars"||viewLayer==="sky"||
      (viewLayer==="surface" && !sunlit && paint>0);
    paintNightCanopy(skyCanopy.material, paint, theme === "light", nightSkyExposure(viewLayer, auroraPlan.visible), input.paintTextures, input.onPaintReady,
      painting,starfieldPlan.stars,time,atmospherePlan.clouds,
      input.skyRenderer ?? (climate === "ocean" ? "depth" : "veils"), viewLayer === "sky" && clearAir,solarDirection,sunlit,
      input.skySeed ?? starfieldPlan.seed,skyCanopy,atmospherePlan.fog.horizonDensity,starfieldPlan.seed,paintable,starfieldPlan,
      {axis:skyLight.frame.y,rate:-skyLight.plan.observer.rate,sunAt:skyLight.frame.sunAt});
    skyCanopy.material.userData.paintable=paintable && skyCanopy.children.length>0;
    const chart=viewLayer==="stars";
    const visibility=1-THREE.MathUtils.smoothstep(atmospherePlan.fog.horizonDensity,.009,.038);
    exposure=chart ? 1 :
      visibility*(time==="night"?.63:time==="day"?.10:.29);
    if(exposure>.04){
      planets=createVistaSystem(skyLight.worlds,solarDirection,exposure,skyCanopy.material.userData.skyClock,sunlit);
      for(const planet of planets)skyCanopy.add(planet);
    }
  }
  yield;
  const starfield = starfieldPlan.stars.length || starfieldPlan.nebulae.length
    ? createStarfield(scene, starfieldPlan, {
      ...STAR_ATMOSPHERE_DEFAULTS,
      intensity: STAR_ATMOSPHERE_DEFAULTS.intensity * { night: 1, dusk: 0.35, dawn: 0.3, day: 0.06 }[time],
    }, twilightStarTransmission(viewLayer, time))
    : null;
  if(planets && skyLight && skyCanopy){
    const masks=starfield?.starBatches.length ? planets.map(createVistaOccluder) : [];
    if(starfield)for(const mask of masks)starfield.root.add(mask);
    const clock=skyCanopy.material.userData.skyClock;
    const seekMoons=orbitalMotion(skyLight,planets,masks);
    if(skyLight.comet){
      const comet=createComet(skyLight.comet,exposure,clock);
      if(sunlit)comet.renderOrder-=1;
      skyCanopy.add(comet);
      const head=masks.length?createCometMask(comet):undefined;
      if(head)starfield?.root.add(head);
      const seekComet=createCometMotion(skyLight.comet,skyLight.plan,skyLight.frame,comet,head);
      clock.sampleOrbit=(seconds:number)=>{seekMoons?.(seconds);seekComet(seconds);};
    }else if(seekMoons)clock.sampleOrbit=seekMoons;
  }

  yield;
  // Two samples per original interval keep steep swells in contact with a
  // close-up hull. The wake fitter reads these exact dimensions.
  // The stars layer has no visible water and never fits wakes to it.
  const segments = viewLayer === "stars" ? 1 : wavePlan.gridSegments * (viewLayer === "surface" || viewLayer === "air" ? 2 : 1);
  const waterGeometry = new THREE.PlaneGeometry(85, 85, segments, segments);
  const positions = waterGeometry.attributes.position as THREE.BufferAttribute;
  if (viewLayer === "surface" || viewLayer === "air") {
    // Keep the near wave mesh at its native resolution. Fan its outer rows
    // into the haze so an orbit never exposes a corner of the square plot.
    const halfWidth = waterGeometry.parameters.width / 2;
    const nearLimit = halfWidth * 0.8;
    const detail = new Float32Array(positions.count).fill(1);
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i), y = positions.getY(i);
      const edge = Math.max(Math.abs(x), Math.abs(y));
      if (edge <= nearLimit) continue;
      const t = (edge - nearLimit) / (halfWidth - nearLimit);
      const stretch = 1 + t * t * (240 / Math.hypot(x, y) - 1);
      positions.setXY(i, x * stretch, y * stretch);
      detail[i] = 1 - THREE.MathUtils.smoothstep(edge * stretch, nearLimit, 86);
    }
    waterGeometry.setAttribute("waveDetail", new THREE.BufferAttribute(detail, 1));
  }
  positions.setUsage(THREE.DynamicDrawUsage);
  waterGeometry.setAttribute("color", new THREE.Float32BufferAttribute(positions.count * 3, 3).setUsage(THREE.DynamicDrawUsage));
  updateOceanSurface(waterGeometry, wavePlan, new THREE.Color(colors[2]), 0);
  waterGeometry.computeVertexNormals();
  const waterMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: viewLayer === "subsurface" ? 0.46 : 0.63, metalness: 0.05, transparent: true, vertexColors: true, flatShading: viewLayer === "subsurface",
    opacity: viewLayer === "subsurface" ? 0.38 : viewLayer === "sky" ? 0.82 : 0.96,
    depthWrite: viewLayer !== "subsurface",
    side: THREE.DoubleSide,
  });
  const environment=skyLight??acquireVista(input.paintTextures,vistaSettings,waterMaterial);
  bindVista(waterMaterial,environment.probe);
  const reflectedColors = skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, atmospherePlan.fog.horizonDensity);
  const [, reflectedMid, reflectedHorizon] = reflectedColors;
  const reflectedSky = new THREE.Color(reflectedMid).lerp(new THREE.Color(reflectedHorizon), 0.54);
  const crestClock = viewLayer === "stars" ? { value: 0 } : viewLayer === "subsurface"
    ? addUnderwaterRipples(waterMaterial, wavePlan)
    : addSurfaceWaterPaint(waterMaterial, wavePlan, time, {
      colors: reflectedColors, atmosphere: atmospherePlan, light: input.waterLight,
      painting,
      aurora: auroraPlan.visible ? auroraPlan.intensity : 0,
    }, theme === "light", input.paintTextures, input.onPaintReady);
  const water = new THREE.Mesh(waterGeometry, waterMaterial);
  water.name = "low-poly-water";
  // The distant canopy uses a negative transparent render order. Drawing the
  // faceted surface afterward lets animated wave geometry soften or cover it.
  water.renderOrder = 0;
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  water.visible = viewLayer !== "stars";
  scene.add(water);

  let foamMesh: THREE.InstancedMesh | null = null;
  if (wavePlan.foamPatches.length && viewLayer !== "subsurface" && viewLayer !== "stars") {
    const foamGeometry = createWhitecapGeometry();
    const foamMaterial = new THREE.MeshBasicMaterial({
      color: reflectedSky.clone().lerp(new THREE.Color(0xe5f5e9), time === "night" ? 0.20 : 0.58),
      transparent: true,
      opacity: time === "night" ? 0.35 : 0.60,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    foamMesh = new THREE.InstancedMesh(foamGeometry, foamMaterial, wavePlan.foamPatches.length);
    foamMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    foamMesh.name = "low-poly-whitecaps";
    foamMesh.frustumCulled = false;
    foamMesh.renderOrder = 3;
    scene.add(foamMesh);
  }

  let auroraEngine: AuroraEngineRuntime | null = null;
  if (auroraPlan.visible && viewLayer !== "stars" && viewLayer !== "subsurface") {
    auroraEngine = createAuroraEngine(scene, auroraPlan);
  }

  if (atmospherePlan.stormLight.visible && viewLayer !== "subsurface" && viewLayer !== "stars") {
    // Trace a single stationary channel and a pair of short forks. The
    // surrounding storm glow keeps its original slow, non-flashing clock.
    const points = [
      [0, 10.6], [.23, 9.47], [.12, 9.42], [.62, 8.55], [.49, 8.51], [.71, 8.11],
      [.47, 7.39], [.65, 7.34], [.38, 6.76], [.19, 6.69], [-.09, 5.81],
      [-.34, 5.76], [-.5, 5.29], [-.39, 5.24], [-.73, 4.72],
    ];
    const segments: number[] = [];
    const trace = (path: number[][]) => {
      for (let i = 1; i < path.length; i++) segments.push(...path[i - 1], 0, ...path[i], 0);
    };
    trace(points);
    trace([points[5], [1.1, 7.87], [1.29, 7.35], [1.61, 7.12]]);
    trace([points[8], [0, 6.48], [-.25, 6.44], [-.69, 5.95]]);
    const path = new THREE.BufferGeometry();
    path.setAttribute("position", new THREE.Float32BufferAttribute(segments, 3));
    const bolt = new THREE.LineSegments(path,
      new THREE.LineBasicMaterial({ color: 0xf2f5ff, transparent: true, opacity: .62, depthWrite: false }));
    bolt.position.set(12, 0, -18);
    scene.add(bolt);
  }

  let underseaSilt: THREE.Points | null = null;
  let seaCreatures: THREE.Group[] = [];
  let seabed:ReturnType<typeof addOceanDepths>|null=null;
  if (viewLayer === "subsurface") {
    const siltRandom = seededRandom(stableSeed(exerciseId, region, climate, "silt"));
    yield;
    seabed=yield* stageOceanDepths({
      currentSpeed:input.currentSpeed,
      scene, water: waterMaterial, clock: crestClock, profile: lifeProfile, time, polar: climate !== "ocean",
      lightTheme: theme === "light", rockSeed: stableSeed(exerciseId, region, climate, "rocks"), light: input.waterLight,
    });

    const siltCount = 520;
    const silt = new Float32Array(siltCount * 3);
    for (let index = 0; index < siltCount; index++) {
      silt[index * 3] = (siltRandom() - 0.5) * 42;
      silt[index * 3 + 1] = -6 + siltRandom() * 5.4;
      silt[index * 3 + 2] = (siltRandom() - 0.5) * 42;
    }
    const siltGeometry = new THREE.BufferGeometry();
    siltGeometry.setAttribute("position", new THREE.BufferAttribute(silt, 3));
    const siltMaterial = new THREE.PointsMaterial({
      color: theme === "dark" ? 0x86afb0 : 0xb8d1cb, size: 0.063, transparent: true, opacity: 0.45, depthWrite: false,
    });
    siltMaterial.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
        diffuseColor.a *= 1.0 - smoothstep(0.05, 0.50, length(gl_PointCoord - 0.5));
        #include <opaque_fragment>
      `);
    };
    underseaSilt = new THREE.Points(siltGeometry, siltMaterial);
    scene.add(underseaSilt);

    const lifeColor = climate === "ocean"
      ? (theme === "dark" ? 0x7da8aa : 0xb7d0c8)
      : (theme === "dark" ? 0x91aebc : 0xc5d8d8);
    seaCreatures = createSeaLife(lifeProfile, stableSeed(exerciseId, region, climate, "fauna"), lifeColor, scene);
  }

  yield;
  const visibleWildlife = wildlifeForView(wildlifePlan, viewLayer);
  const iceSupports = createWildlifeIceSupports(scene, visibleWildlife, theme);
  if (climate !== "ocean" && viewLayer !== "subsurface" && viewLayer !== "stars") {
    scene.add(createPackIce(stableSeed(exerciseId, region, climate, "ice"),
      15 - iceSupports.size, solarDirection, time === "night"));
  }

  const wildlife = visibleWildlife.map((member) => {
    const animal = createWildlifeAvatar(member, theme, scene);
    const support = iceSupports.get(member.groupId);
    if (member.medium === "ice" && support) {
      animal.userData.support = support;
      animal.userData.baseX = support.x;
      animal.userData.baseY = support.topY;
      animal.userData.baseZ = support.z;
      animal.position.set(support.x, support.topY, support.z);
    }
    scene.add(animal);
    return animal;
  });

  // Retain the scene helpers as non-painting reference objects so internal
  // coordinate behavior and diagnostics remain available without overlaying
  // a visible graph-paper grid on the water or the submarine layer.
  const surfaceGrid = new THREE.GridHelper(64, 32, 0xffffff, 0xffffff);
  surfaceGrid.name = "non-painting-surface-grid-reference";
  surfaceGrid.position.y = 0.06;
  surfaceGrid.visible = TACTICAL_GRID_PRESENTATION.surfaceVisible;
  (surfaceGrid.material as THREE.LineBasicMaterial).transparent = true;
  (surfaceGrid.material as THREE.LineBasicMaterial).opacity = TACTICAL_GRID_PRESENTATION.opacity;
  (surfaceGrid.material as THREE.LineBasicMaterial).colorWrite = false;
  (surfaceGrid.material as THREE.LineBasicMaterial).depthWrite = false;
  scene.add(surfaceGrid);
  const depthGrid = new THREE.GridHelper(58, 29, 0xffffff, 0xffffff);
  depthGrid.name = "non-painting-depth-grid-reference";
  depthGrid.position.y = -6.18;
  depthGrid.visible = TACTICAL_GRID_PRESENTATION.depthVisible;
  (depthGrid.material as THREE.LineBasicMaterial).transparent = true;
  (depthGrid.material as THREE.LineBasicMaterial).opacity = TACTICAL_GRID_PRESENTATION.opacity;
  (depthGrid.material as THREE.LineBasicMaterial).colorWrite = false;
  (depthGrid.material as THREE.LineBasicMaterial).depthWrite = false;
  scene.add(depthGrid);

  const formation = input.formationPlan ?? createFormationPlan(displayedFleet, displayedAirWing);
  const dreamVisibilityLift = dreamEmissionVisibilityLift(
    atmospherePlan.fog.horizonDensity,
    atmospherePlan.precipitation.tier,
  );
  // One linear sky colour serves every instance of the same livery.
  // The glints follow the existing light and each surface normal at draw time.
  function illuminate(group: THREE.Group) {
    for (const part of group.children) {
      if (part instanceof THREE.Mesh && part.material instanceof THREE.MeshStandardMaterial){
        part.material.userData.marineSky = reflectedSky;
        bindVista(part.material,environment.probe);
      }
    }
  }
  const ships: THREE.Group[] = [];
  yield;
  if (viewLayer !== "stars") for(const unit of formation) {
    if (unit.domain === "air") continue;
    const { type } = unit;
    const submarine = SUBMARINE_TYPES.includes(type);
    if (viewLayer === "subsurface" && !submarine) continue;
    const ship = createShip(type, result === true ? 0x83afa6 : 0x8a9fa5, time, scene);
    illuminate(ship);
    attachDreamEmission(
      ship,
      createDreamEmissionProfile(stableSeed(exerciseId, unit.key), time, submarine ? "submarine" : "ship", dreamVisibilityLift),
    );
    ship.position.fromArray(unit.position);
    ship.rotation.y = unit.heading;
    ship.scale.setScalar(unit.visualScale);
    ship.userData.baseY = unit.position[1];
    ship.userData.formationUnit = unit;
    scene.add(ship);
    ships.push(ship);
    if (ships.length % 8 === 0) yield;
  }

  const aircraft: THREE.Group[] = [];
  if (viewLayer !== "subsurface" && viewLayer !== "stars") for(const unit of formation) {
    if (unit.domain !== "air") continue;
    const { type } = unit;
    const craft = createAircraft(type, result === true ? 0x83c2b6 : 0x91b6af, time, scene);
    illuminate(craft);
    attachDreamEmission(
      craft,
      createDreamEmissionProfile(stableSeed(exerciseId, unit.key), time, "aircraft", dreamVisibilityLift),
    );
    craft.position.fromArray(unit.position);
    craft.rotation.y = unit.heading;
    craft.scale.setScalar(unit.visualScale);
    craft.userData.baseY = unit.position[1];
    craft.userData.baseX = craft.position.x;
    craft.userData.formationUnit = unit;
    scene.add(craft);
    aircraft.push(craft);
    if (aircraft.length % 8 === 0) yield;
  }
  yield;

  // Both perspectives share the same water, formations and weather. Only
  // the markers from the current disclosed contact domain change with the view.
  const aboveWaterContacts = new Map<"surface" | "air", THREE.Group>();
  if (viewLayer === "surface" || viewLayer === "air") {
    for (const layer of ["surface", "air"] as const) {
      const estimates = contactsForView(contactPlan, layer);
      if (!estimates.length) continue;
      const markers = new THREE.Group();
      markers.name = `disclosed-${layer}-contacts`;
      markers.visible = layer === viewLayer;
      for (const estimate of estimates) markers.add(createUnknownContact(estimate, theme));
      aboveWaterContacts.set(layer, markers);
      scene.add(markers);
    }
  } else {
    contactsForView(contactPlan, viewLayer).forEach((contact) => scene.add(createUnknownContact(contact, theme)));
  }
  function setAboveWaterView(layer: "surface" | "air") {
    for (const [domain, markers] of aboveWaterContacts) markers.visible = domain === layer;
  }
  const atmosphere = createAtmosphereRuntime(scene, atmospherePlan, theme, time, viewLayer, solarDirection);

  return {
    setAboveWaterView,
    seekLight:environment.seekLight,
    skyCanopy,
    water,
    waterGeometry,
    crestClock,
    wavePlan,
    foamMesh,
    auroraEngine,
    underseaSilt,
    seabed,
    seaCreatures,
    wildlife,
    ships,
    aircraft,
    atmosphere,
    starfield,
  };
}
