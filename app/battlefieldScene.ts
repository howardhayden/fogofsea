import * as THREE from "three";
import { addCrestDetail, colorIceFaces, createAirframe, createRotor, createSternWake, createWhitecapGeometry, createSubmersibleHull, createSurfaceHull, updateOceanSurface } from "./maritimeArt";
import {
  seededRandom,
  stableSeed,
  type CelestialProminence,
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
import { createStarfield, type StarfieldPlan, type StarfieldRuntime } from "./starfield";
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
import { addSkyTexture, skyCanopyColors } from "./skyAtmosphere";
import { nightSkyPaintStrength, paintNightCanopy } from "./nightSkyPaint";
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

function createShip(type: string, color: number, time: BattlefieldTime) {
  const group = new THREE.Group();
  const submarine = SUBMARINE_TYPES.includes(type);
  const aviation = AVIATION_SHIPS.includes(type);
  const scale = aviation ? 1.6 : submarine ? 0.75 : 1;
  if (submarine) {
    group.add(createSubmersibleHull(type === "long-endurance-submarine", time === "night"));
  } else {
    const support = type === "undersea-systems-tender" || type === "autonomous-mine-support-ship";
    group.add(createSurfaceHull(aviation, support, color, time === "night"));
    const wake = createSternWake(scale, time === "night");
    group.add(wake);
    group.userData.wake = wake;
  }
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.78 * scale, 0.803 * scale, 48),
    new THREE.MeshBasicMaterial({ color: time === "night" ? 0x84a9b5 : 0xa9c9c1, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = submarine ? -0.24 : 0.05;
  group.add(ring);
  group.userData.ring = ring;
  return group;
}

function createAircraft(type: string, color: number, time: BattlefieldTime) {
  const group = new THREE.Group();
  const rotorcraft = ROTORCRAFT.includes(type);
  const scale = type.includes("uncrewed") ? 0.78 : 1;
  const airframe = createAirframe(type, rotorcraft, color, time === "night");
  airframe.scale.setScalar(scale);
  group.add(airframe);
  if (rotorcraft) {
    const rotor = createRotor();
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
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, flatShading: true });
  let index = 0;
  for (const [groupId, group] of groups) {
    const safeRadius = group[0].kind === "penguin" ? Math.max(2.6, Math.sqrt(group.length) * 0.7) : Math.max(2.1, Math.sqrt(group.length) * 0.8);
    const topRadius = safeRadius / Math.cos(Math.PI / 8);
    const angle = 0.2 * Math.PI + index / groups.size * Math.PI * 2;
    const support: WildlifeSupport = {
      id: `wildlife-floe-${groupId}`,
      x: Math.cos(angle) * 10,
      z: Math.sin(angle) * 10,
      topY: 0.16,
      radius: safeRadius,
    };
    const floe = new THREE.Mesh(colorIceFaces(new THREE.CylinderGeometry(topRadius, topRadius * 1.04, 0.24, 8), theme === "dark"), material);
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

function moonMaterial(
  illuminationDirection: THREE.Vector3,
  theme: BattlefieldTheme,
  alwaysOnTop: boolean,
  haloOpacity = 0,
) {
  const halo = haloOpacity > 0;
  return new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uSunDirection: { value: illuminationDirection.clone().normalize() },
      uLightColor: { value: new THREE.Color(theme === "dark" ? 0xe7eef0 : 0xf5f1dc) },
      uOpacity: { value: halo ? haloOpacity : 1 },
      uHalo: { value: halo ? 1 : 0 },
    }]),
    name: halo ? "moon-illuminated-halo-material" : "moon-illuminated-facets-material",
    transparent: halo,
    depthTest: !alwaysOnTop,
    depthWrite: !halo && !alwaysOnTop,
    side: THREE.FrontSide,
    blending: halo ? THREE.AdditiveBlending : THREE.NormalBlending,
    fog: true,
    vertexShader: `
      #include <fog_pars_vertex>
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;
      void main() {
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `
      #include <fog_pars_fragment>
      uniform vec3 uSunDirection;
      uniform vec3 uLightColor;
      uniform float uOpacity;
      uniform float uHalo;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPosition;
      void main() {
        float lightFacing = dot(normalize(vWorldNormal), normalize(uSunDirection));
        // The unilluminated lunar surface is absent, never painted as a dark
        // disk. Non-indexed face normals keep the terminator crystalline.
        if (lightFacing <= 0.0) discard;
        float facetLight = 0.76 + 0.24 * sqrt(lightFacing);
        float alpha = uOpacity;
        if (uHalo > 0.5) {
          vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
          float rim = 1.0 - max(0.0, dot(normalize(vWorldNormal), viewDirection));
          float outerAura = smoothstep(0.16, 0.82, rim);
          float terminatorAura = (1.0 - smoothstep(0.0, 0.18, lightFacing)) * 0.34;
          alpha *= max(outerAura, terminatorAura);
          if (alpha < 0.004) discard;
        }
        gl_FragColor = vec4(uLightColor * facetLight, alpha);
        #include <fog_fragment>
      }
    `,
  });
}

function lowPolyBodyGeometry(radius: number) {
  const source = new THREE.IcosahedronGeometry(radius, 1);
  const geometry = source.index ? source.toNonIndexed() : source;
  if (geometry !== source) source.dispose();
  geometry.computeVertexNormals();
  return geometry;
}

function createCelestialHalo(color: number, prominence: CelestialProminence, alwaysOnTop: boolean) {
  const halo = new THREE.Mesh(
    lowPolyBodyGeometry(prominence.haloRadius),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: prominence.haloOpacity,
      depthTest: !alwaysOnTop,
      depthWrite: false,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  halo.renderOrder = alwaysOnTop ? 19 : 0;
  return halo;
}

export function createLowPolySun(time: BattlefieldTime, prominence: CelestialProminence, alwaysOnTop: boolean) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    lowPolyBodyGeometry(prominence.bodyRadius),
    new THREE.MeshStandardMaterial({
      color: time === "day" ? 0xffefb8 : 0xffbf9d,
      emissive: time === "day" ? 0xffd979 : 0xff9e80,
      emissiveIntensity: 1.65,
      flatShading: true,
      roughness: 0.82,
      depthTest: !alwaysOnTop,
      depthWrite: !alwaysOnTop,
      fog: false,
    }),
  );
  body.renderOrder = alwaysOnTop ? 20 : 0;
  group.add(createCelestialHalo(time === "day" ? 0xffe3a8 : 0xffadba, prominence, alwaysOnTop), body);
  return group;
}

export function createLowPolyMoon(
  cameraToMoonDirection: THREE.Vector3,
  sunDirection: THREE.Vector3,
  theme: BattlefieldTheme,
  prominence: CelestialProminence,
  alwaysOnTop: boolean,
) {
  const group = new THREE.Group();
  group.name = "moon-illuminated-phase";
  group.userData.phaseRendering = "illuminated-facets-only";
  // Geometry is centered near the observer, so the astronomical geocentric sun
  // direction cannot be used directly as a world-space surface-light vector.
  // Derive the local direction from the moon's sightline and phase separation:
  // full moon faces the observer; new moon faces away. This prevents the old
  // sign error from leaving only an apparent dark silhouette in WebGL.
  const moonSightline = cameraToMoonDirection.clone().normalize();
  const projectedSun = sunDirection.clone().normalize();
  const illuminatedTowardObserver = -Math.max(-1, Math.min(1, moonSightline.dot(projectedSun)));
  const tangent = projectedSun.addScaledVector(moonSightline, -moonSightline.dot(projectedSun));
  if (tangent.lengthSq() > 1e-8) tangent.normalize();
  const tangentStrength = Math.sqrt(Math.max(0, 1 - illuminatedTowardObserver * illuminatedTowardObserver));
  const illuminationDirection = tangent.multiplyScalar(tangentStrength)
    .addScaledVector(moonSightline, -illuminatedTowardObserver)
    .normalize();
  group.userData.illuminationDirection = illuminationDirection.clone();
  group.userData.illuminatedTowardObserver = illuminatedTowardObserver;
  const body = new THREE.Mesh(lowPolyBodyGeometry(prominence.bodyRadius), moonMaterial(illuminationDirection, theme, alwaysOnTop));
  body.name = "moon-illuminated-facets";
  body.renderOrder = alwaysOnTop ? 20 : 0;
  const halo = new THREE.Mesh(
    lowPolyBodyGeometry(prominence.haloRadius),
    moonMaterial(illuminationDirection, theme, alwaysOnTop, prominence.haloOpacity),
  );
  halo.name = "moon-illuminated-halo";
  // Render the aura before cloud/fog volumes so weather still interrupts it.
  halo.renderOrder = alwaysOnTop ? 19 : -18;
  group.add(halo, body);
  return group;
}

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
  for (let index = 0; index < 9; index++) {
    const distance = 2.4 + index * 1.45;
    const facet = new THREE.Mesh(
      new THREE.CircleGeometry(0.32 + index * 0.075, 5),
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
    facet.rotation.x = -Math.PI / 2;
    facet.scale.set(1 + index * 0.2, 0.28 + (index % 3) * 0.08, 1);
    facet.position.set(horizontal.x * distance + Math.sin(index * 2.2) * 0.48, 0.08, horizontal.y * distance);
    facet.renderOrder = 4;
    group.add(facet);
  }
  return group;
}

export const SKY_CANOPY_COLORS = {
  light: {
    dawn: [0x71819b, 0xc09faa, 0xf0c7a9],
    day: [0x89b9c2, 0xb9d7d3, 0xe6ddc5],
    dusk: [0x676686, 0xb28a9e, 0xe5b59f],
    night: [0x444d73, 0x626f92, 0x7d919c],
  },
  dark: {
    dawn: [0x34304f, 0x765e73, 0xaa756f],
    day: [0x456f7a, 0x789ea7, 0xa8c4c1],
    dusk: [0x292746, 0x604d6c, 0x9b6975],
    night: [0x222743, 0x373d63, 0x4d6570],
  },
} satisfies Record<BattlefieldTheme, Record<BattlefieldTime, readonly [number, number, number]>>;

export function createSkyCanopy(theme: BattlefieldTheme, time: BattlefieldTime, horizonDensity = 0.056) {
  const indexed = new THREE.IcosahedronGeometry(330, 3);
  const geometry = indexed.index ? indexed.toNonIndexed() : indexed;
  if (geometry !== indexed) indexed.dispose();
  const positions = geometry.getAttribute("position");
  const colors = new Float32Array(positions.count * 3);
  const [topHex, middleHex, horizonHex] = skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, horizonDensity);
  const top = new THREE.Color(topHex);
  const middle = new THREE.Color(middleHex);
  const horizon = new THREE.Color(horizonHex);
  const color = new THREE.Color();
  for (let face = 0; face < positions.count / 3; face++) {
    const faceShade = 0.965 + ((face * 17) % 9) / 240;
    for (let corner = 0; corner < 3; corner++) {
      const index = face * 3 + corner;
      const normalizedY = Math.max(0, Math.min(1, positions.getY(index) / 330 * 0.5 + 0.5));
      if (normalizedY < 0.5) color.copy(horizon).lerp(middle, normalizedY * 2);
      else color.copy(middle).lerp(top, (normalizedY - 0.5) * 2);
      color.multiplyScalar(faceShade);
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
        gl_PointSize = uParticleSize * aDepthScale * (0.68 + aVariation * 0.92)
          * clamp(36.0 / max(4.0, -mvPosition.z), 0.72, 2.8);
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
        transformed += aEndpoint * vec3(uDrift.x * 0.055, -uStreakLength, uDrift.y * 0.055);
        transformed.y += travelY - position.y;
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
      void main() {
        vec2 point = gl_PointCoord * 2.0 - 1.0;
        float diamond = abs(point.x) + abs(point.y);
        if (diamond > 1.0) discard;
        float feather = 1.0 - smoothstep(0.62, 1.0, diamond);
        gl_FragColor = vec4(uColor, uOpacity * (0.68 + feather * 0.32));
        #include <fog_fragment>
      }
    ` : `
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
        #include <fog_fragment>
      }
    `,
    transparent: true,
    depthTest: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    fog: true,
  });
}

function cloudFacetColor(theme: BattlefieldTheme, regime: CloudRegime, time: BattlefieldTime) {
  const timeColor = {
    dawn: theme === "dark" ? 0xf0d2c9 : 0xffe4d8,
    day: theme === "dark" ? 0xdde9e8 : 0xf2f7f3,
    dusk: theme === "dark" ? 0xe2c8d8 : 0xf3dae6,
    night: theme === "dark" ? 0x9db5cf : 0xc8d6e3,
  }[time];
  const color = new THREE.Color(timeColor);
  if (regime === "nimbostratus" || regime === "cumulonimbus") color.multiplyScalar(theme === "dark" ? 0.7 : 0.8);
  else if (regime === "stratus") color.multiplyScalar(theme === "dark" ? 0.82 : 0.9);
  else if (regime === "stratocumulus") color.multiplyScalar(theme === "dark" ? 0.94 : 0.98);
  return color;
}

/** A rolling cloud bank with wind-torn skirts. The crown and thin fading
 * scud share a single geometry and material, including over stormy water. */
export function createCloudMassGeometry(mass: CloudMassPlan, regime: CloudRegime) {
  const core = new THREE.IcosahedronGeometry(1, 3);
  const corePoints = core.getAttribute("position");
  const phase = (mass.shapeSeed % 104729) / 104729 * Math.PI * 2;
  const layered = regime === "stratus" || regime === "nimbostratus";
  const tower = regime === "cumulonimbus";
  const shoulder = 0.25 + 0.20 * Math.sin(phase);
  const width = 0.97 + 0.23 * Math.cos(phase * 2.3);
  const relief = 1.04 + 0.46 * Math.sin(phase * 2.89);
  const wind = Math.sin(phase) > 0 ? 1 : -1;
  const direction = new THREE.Vector3();
  // Several rolling crowns share a shallow, continuous base. Asymmetric
  // shoulders and a downwind overhang distinguish towers from low layers.
  for (let i = 0; i < corePoints.count; i++) {
    direction.fromBufferAttribute(corePoints, i).normalize();
    const { x, y, z } = direction;
    const upper = Math.max(0, y);
    const swell = Math.sin(x * Math.max(2, mass.lobes) + 1.7 * z + phase) * Math.cos(2.6 * z - phase);
    const flank = 1 + swell * (layered ? 0.028 : 0.074);
    const crestX = x + z * 0.24;
    const crown = Math.exp(-13 * (crestX + shoulder) ** 2 - 1.8 * (z + 0.14) ** 2);
    const sideCrown = Math.exp(-17 * (crestX - 0.39) ** 2 - 2.1 * (z - 0.22) ** 2);
    const farCrown = Math.exp(-21 * (crestX + 0.81) ** 2 - 1.3 * z * z);
    const top = layered ? 0.35 + 0.32 * crown + 0.21 * sideCrown + 0.09 * swell
      : (tower ? 0.76 : 0.45) + (tower ? 1.13 : 0.91) * crown + 0.63 * sideCrown + 0.44 * farCrown + 0.11 * swell;
    const underfold = Math.exp(-9 * (x + 0.31 * Math.sin(phase)) ** 2 - 1.6 * (z - 0.4) ** 2);
    const edge = 0.11 * Math.sin(4.6 * x + phase + 1.75 * z) + 0.06 * (x - z);
    const height = y >= 0 ? y * top + edge * (1 - y)
      : y * ((layered ? 0.16 : 0.20) + 0.43 * underfold + 0.11 * swell) + edge;
    const anvil = tower ? Math.exp(-(((y - 0.66) / 0.27) ** 2)) : 0;
    corePoints.setXYZ(i, width * (x * flank * (1 + 0.30 * anvil) + wind * upper * upper * (tower ? 0.35 : 0.18)),
      relief * height, z * flank * (1 + 0.15 * anvil));
  }
  const vertices = Array.from(corePoints.array);
  const opacity = Array<number>(corePoints.count).fill(1);
  core.dispose();
  const fringe = new THREE.IcosahedronGeometry(1, 1);
  const fringePoints = fringe.getAttribute("position");
  const skirts = layered || tower || Math.sin(phase * 2.4) > 0 ? 2 : 1;
  for (let skirt = 0; skirt < skirts; skirt++) {
    for (let i = 0; i < fringePoints.count; i++) {
      direction.fromBufferAttribute(fringePoints, i);
      const { x, y, z } = direction;
      const u = (x + 1) / 2;
      const fold = Math.sin(u * 4.7 + phase + skirt);
      const lower = -0.12 - Math.sin(Math.PI * u) * (skirt ? 0.30 : 0.24) - u * (0.18 + 0.12 * Math.sin(phase));
      vertices.push(
        width * wind * (skirt ? 0.57 - u * 1.81 : -0.46 + u * 1.80),
        relief * (lower + 0.07 * fold + y * (0.16 - 0.08 * u)),
        (skirt ? -0.47 : 0.48) + 0.18 * fold + z * (0.29 - 0.13 * u),
      );
      opacity.push(0.84 - 0.80 * THREE.MathUtils.smoothstep(u, 0.24, 1));
    }
  }
  fringe.dispose();
  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.Float32BufferAttribute(vertices, 3);
  geometry.setAttribute("position", positions);
  geometry.setAttribute("aMassOpacity", new THREE.Float32BufferAttribute(opacity, 1));
  geometry.computeVertexNormals();
  // The source is a non-indexed shell: average the incident facets only for
  // the cloud's soft light, retaining their true plane normals for the edges.
  const atPosition = new Map<string, THREE.Vector3>();
  const keys: string[] = [];
  const facetShade = new Float32Array(positions.count);
  const normal = new THREE.Vector3();
  const sunward = new THREE.Vector3(-0.45, 0.78, 0.43).normalize();
  const normals = geometry.getAttribute("normal");
  for (let i = 0; i < positions.count; i += 3) {
    normal.fromBufferAttribute(normals, i);
    // A coherent plane of light across adjacent facets, with only a small
    // tonal step at each edge. Random per-triangle contrast looks like stone.
    const shade = 0.93 + 0.07 * normal.dot(sunward);
    facetShade.fill(shade, i, i + 3);
    for (let vertex = i; vertex < i + 3; vertex++) {
      const key = [positions.getX(vertex), positions.getY(vertex), positions.getZ(vertex)]
        .map(value => Math.round(value * 10000)).join(",");
      keys.push(key);
      const average = atPosition.get(key);
      if (average) average.add(normal);
      else atPosition.set(key, normal.clone());
    }
  }
  for (const normal of atPosition.values()) normal.normalize();
  const shellNormals = new Float32Array(positions.count * 3);
  keys.forEach((key, i) => atPosition.get(key)!.toArray(shellNormals, i * 3));
  geometry.setAttribute("aShellNormal", new THREE.BufferAttribute(shellNormals, 3));
  geometry.setAttribute("aFacetShade", new THREE.BufferAttribute(facetShade, 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

function createCloudMaterial(mass: CloudMassPlan, regime: CloudRegime, theme: BattlefieldTheme, time: BattlefieldTime) {
  const shadow = new THREE.Color(time === "night" ? 0x647c97 : time === "dusk" ? 0xae8d9f : time === "dawn" ? 0xa69aa6 : 0x9fb2bd);
  if (regime === "nimbostratus" || regime === "cumulonimbus") shadow.multiplyScalar(0.77);
  return new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uColor: { value: cloudFacetColor(theme, regime, time) },
        uShadow: { value: shadow },
        uOpacity: { value: mass.opacity },
        uTime: { value: 0 },
        uPhase: { value: mass.phase },
        uBreathAmplitude: { value: mass.breathAmplitude },
        uBreathSpeed: { value: mass.breathSpeed },
        uMorphAmplitude: { value: mass.morphAmplitude },
        uMorphSpeed: { value: mass.morphSpeed },
      },
    ]),
    vertexShader: `
      #include <common>
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uPhase;
      uniform float uBreathAmplitude;
      uniform float uBreathSpeed;
      uniform float uMorphAmplitude;
      uniform float uMorphSpeed;
      attribute float aFacetShade;
      attribute vec3 aShellNormal;
      attribute float aMassOpacity;
      varying float vMassOpacity;
      varying float vFacetShade;
      varying float vBodyLight;
      void main() {
        float breathA = sin(uTime * uBreathSpeed + uPhase);
        float breathB = sin(uTime * uBreathSpeed * 0.61 + uPhase * 1.73);
        float morphA = sin(uTime * uMorphSpeed + position.x * 2.1 + position.z * 1.7 + uPhase);
        float morphB = sin(uTime * uMorphSpeed * 0.67 - position.x * 1.3 + position.y * 2.6 + uPhase * 0.47);
        vec3 transformed = position;
        vec3 radial = normalize(position + vec3(0.0001));
        transformed += radial * uMorphAmplitude * (morphA * 0.68 + morphB * 0.32);
        transformed.xz *= 1.0 + uBreathAmplitude * (breathA * 0.72 + breathB * 0.28);
        transformed.y *= 1.0 + uBreathAmplitude * (breathB * 0.74 - breathA * 0.22);
        vFacetShade = aFacetShade;
        vec3 surfaceNormal = normalize(normalMatrix * mix(aShellNormal, normal, 0.11));
        vec3 worldNormal = inverseTransformDirection(surfaceNormal, viewMatrix);
        float sunward = dot(worldNormal, normalize(vec3(-0.58, 0.74, 0.34)));
        vBodyLight = 0.17 + smoothstep(-0.67, 0.83, sunward) * 0.67
          + smoothstep(-0.20, 0.82, position.y) * 0.16;
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        // A sightline grazing a bank passes through a thinner column of cloud.
        float thickness = max(0.0, dot(surfaceNormal, normalize(-mvPosition.xyz)));
        vMassOpacity = aMassOpacity * (0.28 + 0.72 * smoothstep(0.0, 0.64, thickness));
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform vec3 uShadow;
      uniform float uOpacity;
      varying float vMassOpacity;
      varying float vFacetShade;
      varying float vBodyLight;
      void main() {
        vec3 body = mix(uShadow, uColor, vBodyLight) * vFacetShade;
        gl_FragColor = vec4(body, uOpacity * vMassOpacity * (0.94 + 0.06 * vBodyLight));
        #include <fog_fragment>
      }
    `,
    transparent: true,
    depthTest: true,
    // Atmospheric bodies must interrupt stars and aurora instead of behaving
    // like decorative overlays. A cohesive shell can safely own its depth.
    depthWrite: true,
    side: THREE.FrontSide,
    blending: THREE.NormalBlending,
    fog: true,
    toneMapped: false,
  });
}

function createAtmosphereRuntime(
  scene: THREE.Scene,
  plan: AtmospherePlan,
  theme: BattlefieldTheme,
  time: BattlefieldTime,
  viewLayer: ViewLayer,
): AtmosphereRuntime {
  const fogBanks: THREE.Mesh[] = [];
  const cloudMasses: THREE.Mesh[] = [];
  const rainCurtains: THREE.Mesh[] = [];
  if (viewLayer === "subsurface") {
    return { fogBanks, cloudLayer: null, cloudMasses, precipitation: null, rainCurtains, stormLight: null };
  }
  const random = seededRandom(stableSeed(plan.seed, "atmosphere-geometry"));

  const fogGeometry = new THREE.IcosahedronGeometry(1, 1);
  plan.fog.banks.forEach((bank, index) => {
    const material = new THREE.MeshBasicMaterial({
      color: theme === "dark" ? 0x728693 : 0xd5dedb,
      transparent: true,
      opacity: bank.opacity,
      depthTest: true,
      depthWrite: false,
      fog: true,
    });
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
        createCloudMaterial(mass, plan.clouds.regime, theme, time),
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
    stormLight.name = "localized-cloud-interior-storm-light";
    stormLight.position.set(12, 10.5, -18);
    stormLight.scale.set(1.8, 0.72, 1.3);
    stormLight.renderOrder = -7;
    scene.add(stormLight);
  }

  return { fogBanks, cloudLayer, cloudMasses, precipitation, rainCurtains, stormLight };
}

function wrappedOffset(value: number, minimum: number, span: number) {
  return ((value - minimum) % span + span) % span + minimum;
}

export function updateAtmosphere(runtime: AtmosphereRuntime, plan: AtmospherePlan, elapsed: number, reducedMotion: boolean) {
  const time = reducedMotion ? 0 : Math.max(0, elapsed);
  runtime.fogBanks.forEach((bank) => {
    bank.position.x = wrappedOffset(bank.userData.baseX + plan.fog.driftX * time, -30, 60);
    bank.position.z = wrappedOffset(bank.userData.baseZ + plan.fog.driftZ * time, -30, 60);
    bank.position.y = bank.userData.baseY + (reducedMotion ? 0 : Math.sin(time * 0.055 + bank.userData.phase) * 0.06);
  });
  runtime.cloudMasses.forEach((cloud, index) => {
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
  });
  if (runtime.precipitation) runtime.precipitation.material.uniforms.uTime.value = time;
  runtime.rainCurtains.forEach((curtain, index) => {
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
  });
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
  wildlifePlan: WildlifePlan;
  displayedFleet: Record<string, number>;
  displayedAirWing: Record<string, number>;
  formationPlan?: readonly FormationUnit[];
  onSkyPaintReady?: () => void;
  result: boolean | null;
};

export type AtmosphereRuntime = {
  fogBanks: THREE.Mesh[];
  cloudLayer: THREE.Group | null;
  cloudMasses: THREE.Mesh[];
  precipitation: { object: THREE.LineSegments | THREE.Points; material: THREE.ShaderMaterial } | null;
  rainCurtains: THREE.Mesh[];
  stormLight: THREE.Mesh | null;
};

export type SceneContents = {
  setAboveWaterView: (layer: "surface" | "air") => void;
  skyCanopy: THREE.Mesh | null;
  water: THREE.Mesh;
  waterGeometry: THREE.PlaneGeometry;
  crestClock: { value: number };
  wavePlan: WaveFieldPlan;
  foamMesh: THREE.InstancedMesh | null;
  auroraEngine: AuroraEngineRuntime | null;
  underseaSilt: THREE.Points | null;
  seaCreatures: THREE.Group[];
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

  const skyCanopy = viewLayer === "subsurface" ? null : createSkyCanopy(theme, time, atmospherePlan.fog.horizonDensity);
  if (skyCanopy) {
    const paint = nightSkyPaintStrength(time, viewLayer, starfieldPlan.nebulae.length, atmospherePlan.fog.horizonDensity, atmospherePlan.clouds.regime);
    paintNightCanopy(skyCanopy.material, paint, theme === "light", input.onSkyPaintReady);
    scene.add(skyCanopy);
  }
  const starfield = starfieldPlan.stars.length || starfieldPlan.nebulae.length
    ? createStarfield(scene, starfieldPlan, {
      ...STAR_ATMOSPHERE_DEFAULTS,
      intensity: STAR_ATMOSPHERE_DEFAULTS.intensity * { night: 1, dusk: 0.35, dawn: 0.3, day: 0.06 }[time],
    })
    : null;

  const waterGeometry = new THREE.PlaneGeometry(85, 85, wavePlan.gridSegments, wavePlan.gridSegments);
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
  const [, reflectedMid, reflectedHorizon] = skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, atmospherePlan.fog.horizonDensity);
  const reflectedSky = new THREE.Color(reflectedMid).lerp(new THREE.Color(reflectedHorizon), 0.54);
  const crestClock = addCrestDetail(waterMaterial, wavePlan, viewLayer === "subsurface" ? undefined : reflectedSky);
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
    const lightningBody = new THREE.TetrahedronGeometry(0.55, 0);
    const lightningEdges = new THREE.EdgesGeometry(lightningBody);
    lightningBody.dispose();
    const bolt = new THREE.LineSegments(
      lightningEdges,
      new THREE.LineBasicMaterial({ color: theme === "dark" ? 0xc9bfd8 : 0x807794, transparent: true, opacity: 0.72 }),
    );
    bolt.scale.set(0.45, 5.6, 0.45);
    bolt.position.set(12, 9, -18);
    bolt.rotation.z = 0.18;
    scene.add(bolt);
  }

  let underseaSilt: THREE.Points | null = null;
  let seaCreatures: THREE.Group[] = [];
  if (viewLayer === "subsurface") {
    const siltRandom = seededRandom(stableSeed(exerciseId, region, climate, "silt"));
    const rockRandom = seededRandom(stableSeed(exerciseId, region, climate, "rocks"));
    if (lifeProfile.seabedY !== null) {
      const seabed = new THREE.Mesh(
        new THREE.PlaneGeometry(90, 90, 16, 16),
        new THREE.MeshStandardMaterial({ color: theme === "dark" ? 0x142b32 : 0x41666a, roughness: 0.98, metalness: 0 }),
      );
      seabed.rotation.x = -Math.PI / 2;
      seabed.position.y = lifeProfile.seabedY;
      seabed.receiveShadow = true;
      scene.add(seabed);
    }

    const siltCount = 520;
    const silt = new Float32Array(siltCount * 3);
    for (let index = 0; index < siltCount; index++) {
      silt[index * 3] = (siltRandom() - 0.5) * 42;
      silt[index * 3 + 1] = -6 + siltRandom() * 5.4;
      silt[index * 3 + 2] = (siltRandom() - 0.5) * 42;
    }
    const siltGeometry = new THREE.BufferGeometry();
    siltGeometry.setAttribute("position", new THREE.BufferAttribute(silt, 3));
    underseaSilt = new THREE.Points(
      siltGeometry,
      new THREE.PointsMaterial({ color: theme === "dark" ? 0x86afb0 : 0xb8d1cb, size: 0.035, transparent: true, opacity: 0.38 }),
    );
    scene.add(underseaSilt);

    const rockMaterial = new THREE.MeshStandardMaterial({ color: theme === "dark" ? 0x233b40 : 0x587678, roughness: 1, flatShading: true });
    for (let index = 0; index < (lifeProfile.seabedY === null ? 5 : 18); index++) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.35 + rockRandom() * 0.48, 0), rockMaterial);
      const angle = (index / 18) * Math.PI * 2;
      const radius = 5 + (index % 6) * 2.1;
      rock.position.set(Math.cos(angle) * radius, lifeProfile.seabedY === null ? -9 - rockRandom() * 3 : lifeProfile.seabedY + 0.25, Math.sin(angle) * radius);
      rock.scale.y = 0.38 + rockRandom() * 0.2;
      scene.add(rock);
    }

    const lifeColor = climate === "ocean"
      ? (theme === "dark" ? 0x7da8aa : 0xb7d0c8)
      : (theme === "dark" ? 0x91aebc : 0xc5d8d8);
    seaCreatures = createSeaLife(lifeProfile, stableSeed(exerciseId, region, climate, "fauna"), lifeColor);
    scene.add(...seaCreatures);
  }

  const visibleWildlife = wildlifeForView(wildlifePlan, viewLayer);
  const iceSupports = createWildlifeIceSupports(scene, visibleWildlife, theme);
  if (climate !== "ocean" && viewLayer !== "subsurface" && viewLayer !== "stars") {
    const iceRandom = seededRandom(stableSeed(exerciseId, region, climate, "ice"));
    const iceMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, flatShading: true });
    for (let index = 0; index < 15 - iceSupports.size; index++) {
      const size = 0.8 + iceRandom() * 1.7;
      const thickness = 0.21 + size * 0.13;
      const ice = new THREE.Mesh(colorIceFaces(new THREE.CylinderGeometry(size, size * (0.86 + iceRandom() * 0.12), thickness, 7), theme === "dark"), iceMaterial);
      ice.scale.z = 0.62 + 0.10 * (index % 4);
      const angle = (index / 15) * Math.PI * 2;
      // Unoccupied scenery is outside the shared animal supports, never
      // substituted for a support that the animation merely claims exists.
      const radius = 16 + (index % 3) * 2.2;
      ice.position.set(Math.cos(angle) * radius, thickness * 0.17, Math.sin(angle) * radius);
      ice.rotation.y = iceRandom() * Math.PI;
      scene.add(ice);
    }
  }

  const wildlife = visibleWildlife.map((member) => {
    const animal = createWildlifeAvatar(member, theme);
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
  const ships: THREE.Group[] = [];
  formation.filter((unit) => unit.domain !== "air").forEach((unit) => {
    const { type } = unit;
    if (viewLayer === "stars") return;
    const submarine = SUBMARINE_TYPES.includes(type);
    if (viewLayer === "subsurface" && !submarine) return;
    const ship = createShip(type, result === true ? 0x83afa6 : 0x8a9fa5, time);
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
  });

  const aircraft: THREE.Group[] = [];
  if (viewLayer !== "subsurface" && viewLayer !== "stars") formation.filter((unit) => unit.domain === "air").forEach((unit) => {
    const { type } = unit;
    const craft = createAircraft(type, result === true ? 0x83c2b6 : 0x91b6af, time);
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
  });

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
  const atmosphere = createAtmosphereRuntime(scene, atmospherePlan, theme, time, viewLayer);

  return {
    setAboveWaterView,
    skyCanopy,
    water,
    waterGeometry,
    crestClock,
    wavePlan,
    foamMesh,
    auroraEngine,
    underseaSilt,
    seaCreatures,
    wildlife,
    ships,
    aircraft,
    atmosphere,
    starfield,
  };
}
