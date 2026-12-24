import * as THREE from "three";
import { wildlifeScale, wildlifeSizes, WILDLIFE_UNITS_PER_METRE } from "./wildlifeScale";
import { wildlifeSurface } from "./wildlifeArt";
import { articulateShoals, makeShoalDraw, packShoal, sculptFish } from "./shoalArt";
import { seededRandom, type SubsurfaceLifeProfile } from "./viewModel";

export type SeaLifePhase = "cruise" | "turn" | "regroup" | "forage";

type Draw = ReturnType<typeof makeShoalDraw>;
type SeaLifeRig = { draw: Draw; index: number } | {
  tail: THREE.Group;
  leftFin: THREE.Group;
  rightFin: THREE.Group;
};

type SeaLifeRoute = {
  frame: SeaLifeFrame;
  anchorSlot: number;
  depthFloor: number;
  x: number;
  y: number;
  z: number;
  radius: number;
  eccentricity: number;
  speed: number;
  clockOffset: number;
  headingOffset: number;
  dive: number;
  waveHeight: number;
  scullHeight: number;
};

type SeaLifeMember = {
  route: SeaLifeRoute;
  rig: SeaLifeRig;
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  lastTime: number;
  lastGreeting: number;
  phase: number;
  row: number;
};

const CYCLE_SECONDS = 32;
const TAU = Math.PI * 2;

function windowStrength(time: number, start: number, end: number) {
  if (time <= start || time >= end) return 0;
  return Math.sin(((time - start) / (end - start)) * Math.PI) ** 2;
}

function windowRate(time: number, start: number, end: number) {
  if (time <= start || time >= end) return 0;
  return (Math.PI / (end - start)) * Math.sin(((time - start) / (end - start)) * TAU);
}

/** Integral of the smooth speed window; complete cycles remain continuous. */
function windowTravel(time: number, start: number, end: number) {
  const u = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return (end - start) * (u / 2 - Math.sin(TAU * u) / (TAU * 2));
}

function seaLifeCounts(profile: SubsurfaceLifeProfile) {
  const legacy = profile.schoolSize === undefined;
  const size = Math.max(1, Math.min(48, Math.floor(profile.schoolSize ?? 10)));
  const schoolCount = Math.max(0, Math.min(legacy ? 48 : 384, Math.floor(profile.schoolCount)));
  const solitaryCount = Math.max(0, Math.min(legacy ? 8 : 16, Math.floor(profile.solitaryCount)));
  return { schoolCount, solitaryCount, size, groups: Math.ceil(schoolCount / size) };
}

export function seaLifeMembers(profile: SubsurfaceLifeProfile) {
  const { schoolCount, solitaryCount, groups, size } = seaLifeCounts(profile);
  const rays = profile.schoolSize === undefined || Boolean(profile.rayLabel);
  return Array.from({ length: schoolCount + solitaryCount }, (_, index) => {
    const school = index < schoolCount;
    const solitary = index - schoolCount;
    const routeIndex = school ? Math.floor(index / size) : groups + solitary;
    const memberIndex = school ? index % size : 0;
    const groupId = school ? `fish-school-${routeIndex}` : `foraging-individual-${solitary}`;
    return { groupId, memberIndex, routeIndex, school,
      kind: !school && rays && solitary % 3 === 0 ? "ray" : "fish", medium: "subsurface" } as const;
  });
}

function createSeaLifeFrame() {
  return {
    time: NaN, clock: 0, travel: 0, headingRate: 0, cosine: 0, sine: 0,
    x: 0, z: 0, dx: 0, dz: 0, spread: 0, spreadRate: 0,
    regroupRate: 0, forageRate: 0, turnRate: 0, surgeRate: 0,
    regroup: 0, forage: 0, turn: 0, surge: 0, phase: "cruise" as SeaLifePhase,
  };
}
type SeaLifeFrame = ReturnType<typeof createSeaLifeFrame>;

function jointRig(creature: THREE.Group, model: ReturnType<typeof sculptFish>, appearance: THREE.Material): SeaLifeRig {
  const body = new THREE.Mesh(model.body, appearance);
  body.name = "sea-life-body";
  creature.add(body);

  const tail = new THREE.Group();
  tail.name = "sea-life-tail-joint";
  tail.position.x = -0.36;
  const tailMesh = new THREE.Mesh(model.tail, appearance);
  tail.add(tailMesh);
  const leftFin = new THREE.Group();
  const rightFin = new THREE.Group();
  leftFin.name = "sea-life-left-fin-joint";
  rightFin.name = "sea-life-right-fin-joint";
  leftFin.position.z = model.hinge;
  rightFin.position.z = -leftFin.position.z;
  leftFin.add(new THREE.Mesh(model.fin, appearance));
  const rightMesh = new THREE.Mesh(model.right, appearance);
  rightFin.add(rightMesh);
  creature.add(tail, leftFin, rightFin);
  // Four immutable local meshes. Only their parent joints need fresh
  // local transforms for the color, shadow and emission passes.
  body.matrixAutoUpdate = tailMesh.matrixAutoUpdate = leftFin.children[0].matrixAutoUpdate = rightMesh.matrixAutoUpdate = false;
  return { tail, leftFin, rightFin };
}

function physicalScale(profile: SubsurfaceLifeProfile, ray: boolean, school: boolean, variation: number) {
  if (ray) return wildlifeScale("ray", variation);
  if (school && profile.fishLength) return profile.fishLength * (.85 + .30 * variation) * WILDLIFE_UNITS_PER_METRE / wildlifeSizes.fish[2];
  if (!school && profile.solitaryLabel === "Icefish") return (.45 + .20 * variation) * WILDLIFE_UNITS_PER_METRE / wildlifeSizes.solitary[2];
  if (!school && profile.solitaryLabel === "Sea bass") return (.60 + .25 * variation) * WILDLIFE_UNITS_PER_METRE / wildlifeSizes.solitary[2];
  return wildlifeScale(school ? "fish" : "solitary", variation);
}

// Fixed world-space encounters along and across the initial Depths sightline.
// Some are only a metre or two across. Placing them at several ranges lets
// the nearest fish read clearly without changing size as the observer moves.
const corridors = [
  [.355, -.015, .033], [.68, .077, -.103], [1.45, -.17, .21], [3.78, .51, -.63],
  [7.2, -.29, -.26], [9.5, 1.5, .88], [11.6, -2.3, -.73], [14.5, .83, 1.2],
  [16.8, -3.3, .56], [18.1, 3.21, -.19],
];

/** Scene clients render each school as a single skinned, instanced surface.
 * The returned groups stay independent for tracking and pointer interaction.
 * Without a scene, callers receive conventional articulated mesh hierarchies. */
export function createSeaLife(profile: SubsurfaceLifeProfile, seed: number, color: number, scene?: THREE.Scene): THREE.Group[] {
  const random = seededRandom(seed);
  const creatures: THREE.Group[] = [];
  const appearance = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.81), vertexColors: true,
  });
  wildlifeSurface(appearance);
  if (scene) articulateShoals(appearance);
  const routes: SeaLifeRoute[] = [];
  const { groups, solitaryCount, schoolCount, size } = seaLifeCounts(profile);
  const legacy = profile.schoolSize === undefined;
  const night = profile.light === "night" ? 1 : profile.light === "dawn" || profile.light === "dusk" ? .5 : 0;
  const deep = profile.key === "polar-trench" || profile.key === "pelagic-deep";
  for (let index = 0; index < groups + solitaryCount; index++) {
    const school = index < groups;
    const individual = index - groups;
    const angle = (individual / Math.max(1, solitaryCount)) * TAU + 0.4;
    const [range, across, lift] = corridors[index % corridors.length];
    const radius = !school ? .68 + random() * .24 : legacy ? .55 + random() * .16 : .077 + .024 * index + random() * .024;
    const cruisingSpeed = legacy ? (school ? .139 : .136) : !school ? .076 : (.011 + random() * .007) / radius;
    // At dusk the deeper scattering layer rises into midwater. A few
    // near-field groups stay visible above the main aggregation by day.
    const migration = !legacy && deep && index >= 3 ? (1 - night) * (profile.fishLabel === "Lanternfish" ? 3.2 : 1.25) : 0;
    const depth = school ? legacy ? -2.1 - index * .52 : -2.5 - range * .12 + lift - migration : -2.8 - random() * 1.3 - migration;
    routes.push({
      frame: createSeaLifeFrame(),
      anchorSlot: school && index < 3 && !legacy ? index : -1,
      depthFloor: (profile.seabedY ?? -12) + 1.1,
      x: !school ? Math.cos(angle) * 10 : legacy ? (index % 2 === 0 ? -4.2 : 4.2) : 9.5 - .671 * range + .741 * across,
      y: Math.max((profile.seabedY ?? -12) + 1.1, depth),
      z: !school ? Math.sin(angle) * 10 : legacy ? (Math.floor(index / 2) - .5) * 7 : 10.5 - .741 * range - .671 * across,
      radius,
      eccentricity: legacy ? .58 + random() * .2 : (index < 2 ? .86 : .67) + random() * .12,
      speed: cruisingSpeed,
      clockOffset: random() * CYCLE_SECONDS,
      headingOffset: random() * TAU,
      dive: legacy ? .32 : school ? .019 + radius * .061 : .103,
      waveHeight: legacy || !school ? .012 : .004,
      scullHeight: legacy || !school ? .003 : .0011,
    });
  }
  const members = seaLifeMembers(profile);
  const models = new Map<string, ReturnType<typeof sculptFish>>();
  const packed = new Map<string, THREE.BufferGeometry>();
  const batches = new Map<string, Draw>();
  const rayCount = members.reduce((n, m) => n + Number(m.kind === "ray"), 0);
  for (const { kind, school, memberIndex, routeIndex, groupId } of members) {
    const route = routes[routeIndex];
    const ray = kind === "ray";
    const length = physicalScale(profile, ray, school, random());
    const creature = new THREE.Group();
    creature.name = ray ? "environmental-sea-ray" : "environmental-school-fish";
    creature.scale.setScalar(length);
    const label = ray ? profile.rayLabel : school ? profile.fishLabel : profile.solitaryLabel;
    const type = label || kind;
    const model = models.get(type) ?? sculptFish(label, ray);
    models.set(type, model);
    let rig: SeaLifeRig;
    if (scene) {
      const key = school ? groupId : kind;
      let draw = batches.get(key);
      if (!draw) {
        const geometry = packed.get(type) ?? packShoal(model, label);
        packed.set(type, geometry);
        const count = school ? Math.min(size, schoolCount - routeIndex * size) : ray ? rayCount : solitaryCount - rayCount;
        draw = makeShoalDraw(scene, geometry, appearance, count, key, school);
        batches.set(key, draw);
      }
      rig = { draw, index: draw.next++ };
    } else rig = jointRig(creature, model, appearance);
    // Stagger slots in three dimensions. Alternate a tapered spindle, a
    // shoal with long trailing flanks, and a broader feeding fan.
    const shape = routeIndex % 3;
    const columns = legacy ? 3 : shape === 1 ? 4 : 6;
    const row = Math.floor(memberIndex / columns);
    const column = memberIndex % columns - (columns - 1) / 2;
    const progress = row / Math.max(1, Math.ceil(size / columns) - 1);
    const taper = shape === 0 ? .54 + .60 * Math.sin(progress * Math.PI) : shape === 1 ? .89 : .65 + .68 * progress;
    const spacing = (profile.fishLength ?? .27) * WILDLIFE_UNITS_PER_METRE;
    const forward = ((Math.ceil(size / columns) - 1) * .5 - row) * 2.87 - (shape === 1 ? Math.abs(column) : 0) - (legacy ? 0 : random() * .71);
    const lateral = legacy ? 0 : (column + (row % 2) * .38 + (random() - .5) * .29) * 2.5 * taper;
    const rise = legacy ? 0 : (random() - .5) * (shape === 1 ? 3 : 5) + .73 * Math.sin(row);
    const state: SeaLifeMember = {
      route, rig, row,
      offsetX: !school ? 0 : legacy ? -row * .021 : forward * spacing,
      offsetZ: !school ? 0 : legacy ? column * .015 : lateral * spacing,
      offsetY: school && !legacy ? rise * spacing : 0,
      phase: random() * TAU,
      lastTime: NaN, lastGreeting: NaN,
    };
    if ("draw" in rig && school) {
      rig.draw.longest = Math.max(rig.draw.longest, length * wildlifeSizes.fish[2]);
      const bounds = rig.draw.bounds;
      bounds.radius = Math.max(bounds.radius, Math.hypot(state.offsetX, state.offsetZ) + Math.abs(state.offsetY) + .065);
    }
    creature.userData.seaLife = state;
    creature.userData.wildlifeTime = appearance.userData.wildlifeTime;
    creature.userData.environmentalWildlife = true;
    creature.userData.groupId = groupId;
    creature.userData.memberId = `${groupId}-${memberIndex}`;
    creature.userData.memberIndex = memberIndex;
    creature.userData.kind = kind;
    creature.userData.species = label;
    creature.userData.medium = "subsurface";
    creature.userData.reactionStartedAt = Number.NEGATIVE_INFINITY;
    creature.userData.schoolMember = school;
    creature.userData.baseX = route.x;
    creature.userData.baseY = route.y;
    creature.userData.baseZ = route.z;
    creature.userData.radius = route.radius + Math.hypot(state.offsetX, state.offsetZ);
    creatures.push(creature);
  }
  // Scene cleanup owns every attached mesh and its material.
  if (creatures.length === 0) appearance.dispose();
  updateSeaLife(creatures, 0, true);
  return creatures;
}

/** Establish the three foreground routes once, before the first Depths
 * frame. After this, an observer can leave them behind or return to them.
 * The outer schools, feeding grounds and deep scattering layer never move. */
export function anchorSeaLife(creatures: readonly THREE.Group[], eye: THREE.Vector3, target: THREE.Vector3) {
  const dx = target.x - eye.x, dy = target.y - eye.y, dz = target.z - eye.z;
  const horizontal = Math.hypot(dx, dz);
  const distance = Math.hypot(horizontal, dy);
  if (!creatures.length || !(horizontal > .00001) || !Number.isFinite(distance)) return;
  const rightX = -dz / horizontal, rightZ = dx / horizontal;
  const sideScale = THREE.MathUtils.clamp(distance / 9, .77, 1.48);
  const first = creatures[0].userData;
  const frozen = first.motionState === "active-pose-frozen";
  const previousTime = (first.seaLife as SeaLifeMember).lastTime;
  let changed = false;
  for (const creature of creatures) {
    const state = creature.userData.seaLife as SeaLifeMember;
    const { route, rig } = state;
    if (route.anchorSlot < 0) continue;
    const [range, across, lift] = corridors[route.anchorSlot];
    const side = across * sideScale;
    route.x = eye.x + dx * range / distance + rightX * side;
    route.z = eye.z + dz * range / distance + rightZ * side;
    route.y = THREE.MathUtils.clamp(eye.y + dy * range / distance + lift, route.depthFloor, -1.26);
    route.frame.time = NaN;
    creature.userData.baseX = route.x;
    creature.userData.baseY = route.y;
    creature.userData.baseZ = route.z;
    state.lastTime = NaN;
    if ("draw" in rig) rig.draw.updated = NaN;
    changed = true;
  }
  if (!changed) return;
  for (const creature of creatures) (creature.userData.seaLife as SeaLifeMember).route.anchorSlot = -1;
  updateSeaLife(creatures, previousTime, frozen);
}

// Schools share a centre line, velocity, dive and turn clock. Cache those
// per route at the requested instant, even when sampled out of order.
function sampleSeaLifeRoute(route: SeaLifeRoute, time: number, ray: boolean) {
  const frame = route.frame;
  if (frame.time === time) return frame;
  const clock = time + route.clockOffset;
  const cycle = clock % CYCLE_SECONDS;
  const turns = Math.floor(clock / CYCLE_SECONDS);
  const regroup = windowStrength(cycle, 19, 25);
  const forage = windowStrength(cycle, 25, 32);
  // Shared speed increases during the turn, contracts the school during
  // regrouping, then slows to dip/feed before the next cruising phase.
  const turn = windowStrength(cycle, 14, 19);
  const surge = windowStrength(cycle, 1, 13);
  // The school dashes, coasts and dashes again before the long turn.
  // Use a bounded displacement so both velocity and distance match at
  // the ends of the window, even when an entire cycle is skipped.
  const tempo = ray ? 1.38 : 2.44;
  const dash = clock * tempo;
  const surgeRate = windowRate(cycle, 1, 13);
  const advance = surge * Math.sin(dash) * (0.48 / tempo);
  const acceleration = 0.48 * (surge * Math.cos(dash) + (surgeRate * Math.sin(dash)) / tempo);
  const travel =
    turns * 35.7 +
    cycle +
    2.1 * windowTravel(cycle, 14, 19) +
    0.3 * windowTravel(cycle, 19, 25) -
    0.7 * windowTravel(cycle, 25, 32) +
    advance;
  const angle = route.headingOffset + route.speed * travel;
  const dx = -Math.sin(angle);
  const dz = Math.cos(angle) * route.eccentricity;
  const inverseLength = 1 / Math.sqrt(dx * dx + dz * dz);
  const cosine = dx * inverseLength;
  const sine = -dz * inverseLength;
  const spread = 1 - regroup * 0.4;
  // Tighten across the school, keeping its fore/aft spacing. Compressing
  // and then expanding the trailing rows can make them swim backwards.
  const regroupRate = windowRate(cycle, 19, 25);
  const angleRate = route.speed * (1 + 2.1 * turn + 0.3 * regroup - 0.7 * forage + acceleration);
  const headingRate = (-route.eccentricity * angleRate) / (dx * dx + dz * dz);
  frame.time = time;
  frame.clock = clock;
  frame.travel = travel;
  frame.headingRate = headingRate;
  frame.cosine = cosine;
  frame.sine = sine;
  frame.x = route.x + Math.cos(angle) * route.radius;
  frame.z = route.z + Math.sin(angle) * route.radius * route.eccentricity;
  frame.dx = dx * route.radius * angleRate;
  frame.dz = dz * route.radius * angleRate;
  frame.spread = spread;
  frame.spreadRate = -.4 * regroupRate;
  frame.regroupRate = regroupRate;
  frame.forageRate = windowRate(cycle, 25, 32);
  frame.turnRate = windowRate(cycle, 14, 19);
  frame.surgeRate = surgeRate;
  frame.regroup = regroup;
  frame.forage = forage;
  frame.turn = turn;
  frame.surge = surge;
  frame.phase = cycle < 14 ? "cruise" : cycle < 19 ? "turn" : cycle < 25 ? "regroup" : "forage";
  return frame;
}

/** Analytic group motion, without timers, integration drift, or frame-local
 * object allocations. Reduced motion always returns the same articulated pose. */
export function updateSeaLife(creatures: readonly THREE.Group[], elapsed: number, reducedMotion: boolean) {
  const time = reducedMotion || !Number.isFinite(elapsed) ? 0 : Math.max(0, elapsed);
  for (let index = 0; index < creatures.length; index++) {
    const creature = creatures[index];
    const state = creature.userData.seaLife as SeaLifeMember;
    const { route, rig } = state;
    const progress = (elapsed - creature.userData.reactionStartedAt) / 1.8;
    const greeting = progress >= 0 && progress <= 1 ? (reducedMotion ? 1 : Math.sin(progress * Math.PI)) : 0;
    creature.userData.motionState = reducedMotion ? "active-pose-frozen" : "coordinated-route-active";
    if (state.lastTime === time && state.lastGreeting === greeting) continue;
    const ray = creature.userData.kind === "ray";
    creature.userData.wildlifeTime.value = time;
    const frame = sampleSeaLifeRoute(route, time, ray);
    const { clock, travel, headingRate, cosine, sine, spread, spreadRate, turn, regroup, forage, surge } = frame;
    const offsetX = cosine * state.offsetX + sine * state.offsetZ * spread;
    const offsetZ = -sine * state.offsetX + cosine * state.offsetZ * spread;
    // Each rotated slot has its own velocity: the leader tangent alone is
    // incorrect in a turn. Include both rotation and changing school width.
    const velocityX = frame.dx + headingRate * offsetZ + sine * state.offsetZ * spreadRate;
    const velocityZ = frame.dz - headingRate * offsetX + cosine * state.offsetZ * spreadRate;
    // A rolling wave passes down the school. The outer flank climbs
    // during the bank, then the rows level out and dive together to feed.
    const oscillation = clock * 1.44 - state.row * 0.78;
    const scull = time * 1.64 + state.phase;
    const wave = ray ? .031 : route.waveHeight;
    const swing = ray ? .011 : route.scullHeight;
    const heave = wave * surge * Math.sin(oscillation) + 0.48 * state.offsetZ * turn;
    const individual = swing * (1.2 - regroup - forage);
    creature.position.set(
      frame.x + offsetX,
      route.y - forage * route.dive + state.offsetY * spread + Math.sin(scull) * individual + heave,
      frame.z + offsetZ,
    );
    // Differentiate the same vertical path to pitch into the ascent too.
    const velocityY = -route.dive * frame.forageRate + state.offsetY * spreadRate
      + 1.64 * Math.cos(scull) * individual - swing * (frame.regroupRate + frame.forageRate) * Math.sin(scull)
      + wave * (frame.surgeRate * Math.sin(oscillation) + 1.44 * surge * Math.cos(oscillation))
      + .48 * state.offsetZ * frame.turnRate;
    const pitch = Math.atan2(velocityY, Math.sqrt(velocityX * velocityX + velocityZ * velocityZ));
    // Use the same integrated speed as the route, without snapping the
    // tail phase to zero when the shared turn finishes.
    const beat = time * (ray ? 1.31 : 5.18) + travel * (ray ? 1.04 : 3.1) + state.phase + 0.47 * Math.sin(scull);
    const stroke = Math.sin(beat);
    const trailing = Math.sin(beat - 0.93);
    const yaw = trailing * (ray ? 0.23 : 0.51 + 0.18 * turn + 0.16 * Math.cos(scull));
    const lift = ray ? trailing * 0.15 : 0.028 * stroke;
    const steer = 0.094 * Math.cos(scull);
    const sweep = stroke * (ray ? 0.63 : 0.27) + greeting * 0.26;
    const trail = trailing * (ray ? 0.28 : 0.14);
    // Roll into the school turn without changing the heading tangent.
    const roll = greeting * 0.52 + Math.atan(headingRate * 0.56) + (ray ? 0.31 : 0.12) * Math.sin(scull) + 0.05 * trailing;
    creature.rotation.set(roll, Math.atan2(-velocityZ, velocityX), pitch, "YZX");
    creature.userData.behaviorPhase = frame.phase;
    if ("draw" in rig) {
      const { draw, index: slot } = rig;
      creature.updateMatrix();
      draw.mesh.setMatrixAt(slot, creature.matrix);
      const buffer = draw.angles.array;
      const start = slot * 5;
      buffer[start] = sweep;
      buffer[start + 1] = steer;
      buffer[start + 2] = trail;
      buffer[start + 3] = yaw;
      buffer[start + 4] = lift;
      if (draw.updated !== time || state.lastTime === time) {
        draw.updated = time;
        draw.angles.needsUpdate = true;
        draw.mesh.instanceMatrix.needsUpdate = true;
        if (draw.school) draw.bounds.center.set(frame.x, route.y - forage * route.dive, frame.z);
      }
    } else {
      rig.tail.rotation.set(0, yaw, lift);
      rig.leftFin.rotation.set(sweep + steer, 0, trail);
      rig.rightFin.rotation.set(-sweep + steer, 0, trail);
    }
    state.lastTime = time;
    state.lastGreeting = greeting;
  }
}
