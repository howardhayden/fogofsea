import { framePose, type FramePose } from "./framePose";
import * as THREE from "three";
import { AIRCRAFT, PLATFORMS } from "./catalog";
import type { FormationPosition, FormationSample, FormationUnit } from "./formation";
import { evaluateAviationFit } from "./gameModel";
import { FIXED_WING_PATROL_RATE, formationMotionProfile } from "./propulsion";

/** Local coordinates on the painted deck. The landing circle and runway
 * markings sit just above the structural surfaces in maritimeArt.ts. */
export function flightDeck(type: string): FormationPosition | undefined {
  switch (type) {
    case "fleet-aviation-ship":
    case "short-deck-aviation-ship":
    case "uncrewed-aviation-ship": return [-1.42, .301, -.205];
    case "expeditionary-aviation-dock": return [-.71, .247, 0];
    case "undersea-systems-tender":
    case "autonomous-mine-support-ship": return [-1.40, .230, 0];
    case "stealth-littoral-corvette": return [-.93, .075, 0];
    case "area-defense-destroyer":
    case "multirole-frigate": return [-.93, .123, 0];
    default: return undefined;
  }
}

export type AircraftLaunch = {
  aircraftKey: string;
  hostKey: string;
  vertical: boolean;
  deck: FormationPosition;
  start: number;
  duration: number;
  /** Display scale on the deck and the distance to the lowest point of the model. */
  deckScale: number;
  clearance: number;
  course: number;
  waypointX: number;
  waypointZ: number;
  relativeSpeed: number;
};

const hold = 1.45, release = 3.30, interval = 4, duration = 7.25;

/** The game's aviation fit already chooses compatible *classes*. Expand
 * those exact counts across distinct hulls. Keep a cursor per class across
 * all aircraft types so two types cannot both claim the same last place.
 * Unsupported aircraft have no launch entry. */
export function planEmbarkation(units: readonly FormationUnit[]): Map<string, AircraftLaunch> {
  const plan = new Map<string, AircraftLaunch>();
  const fleet: Record<string, number> = {}, wing: Record<string, number> = {};
  const byType = new Map<string, FormationUnit[]>();
  for (const unit of units) {
    if (unit.domain === "subsurface") continue;
    const members = byType.get(unit.type) ?? [];
    members.push(unit);
    byType.set(unit.type, members);
    (unit.domain === "air" ? wing : fleet)[unit.type] = members.length;
  }
  if (!Object.keys(wing).length || !Object.keys(fleet).length) return plan;
  for (const members of byType.values()) members.sort((a, b) => a.ordinal - b.ordinal);
  const { assignmentsByAircraft } = evaluateAviationFit(PLATFORMS, AIRCRAFT, fleet, wing);
  const used = new Map<string, number>();
  for (const item of AIRCRAFT) {
    const group = byType.get(item.id);
    if (!group) continue;
    const vertical = item.kind === "rotary" || item.kind === "uncrewed-vertical";
    // Cabin skids, underslung survey engines and other airframes have
    // different low points. Uncrewed models have a smaller child transform.
    const bottom = vertical ? .228 : /surveillance|patrol|relay|refueling|support/.test(item.id) ? .157 : .100;
    const deckScale = vertical ? .236 : .224;
    const clearance = deckScale * bottom * (item.id.includes("uncrewed") ? .78 : 1);
    const { relativeSpeed } = formationMotionProfile(item.id);
    let next = 0;
    for (const [type, count] of Object.entries(assignmentsByAircraft[item.id])) {
      const hosts = byType.get(type)!;
      const deck = flightDeck(type);
      if (!deck) { next += count; continue; }
      let cursor = used.get(type) ?? 0;
      for (let i = 0; i < count; i++, cursor++) {
        const host = hosts[cursor % hosts.length], aircraft = group[next++];
        const start = Math.floor(cursor / hosts.length) * interval;
        // A nominal point beyond the bow anchors the turn. A moving
        // wave must not change the chosen side of the turn.
        const course = host.heading;
        const waypointX = host.position[0] + Math.cos(course) * 3.7 * host.visualScale;
        const waypointZ = host.position[2] - Math.sin(course) * 3.7 * host.visualScale;
        plan.set(aircraft.key, {
          aircraftKey: aircraft.key, hostKey: host.key, vertical, deck, start, duration,
          clearance, deckScale, course, waypointX, waypointZ, relativeSpeed,
        });
      }
      used.set(type, cursor);
    }
  }
  return plan;
}

const anchor = new THREE.Vector3(), tangent = new THREE.Vector3(), size = new THREE.Vector3();
const attitude = new THREE.Euler(), rotation = new THREE.Quaternion();
const shortest = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Seconds on a shared presentation clock, relative to this launch sequence.
 * Sample the host after its wave pose. A null result means the aircraft is
 * still below deck. After handover the unchanged patrol sample is returned.
 * Every value is computed from the current clock and transforms, so pause,
 * camera changes and dropped frames cannot accumulate integration errors. */
export function sampleTakeoff(
  launch: AircraftLaunch,
  host: THREE.Object3D,
  flight: FormationSample,
  elapsed: number,
  hostSample?: FormationSample,
  speedup = 1,
  output?: FramePose,
): FormationSample | null {
  const age = elapsed - launch.start;
  if (age < 0) return null;
  if (age >= launch.duration) return flight;
  if(host.matrixWorldAutoUpdate)host.updateWorldMatrix(true, false);
  host.matrixWorld.decompose(anchor, rotation, size);
  attitude.setFromQuaternion(rotation, "YZX");
  const [x, y, z] = launch.deck;
  const scale = launch.deckScale * size.x;
  const travel = release - hold;
  const u = Math.min(1, Math.max(0, (age - hold) / travel));
  const run = launch.vertical ? 0 : 1.72 - x;
  // Skids lift vertically while the rotor turns. Fixed-wing aircraft roll
  // along the marked lane and rotate gently just before leaving the bow.
  const lift = launch.vertical ? u : Math.max(0, (u - .76) / .24);
  const rise = launch.vertical ? 1.04 : .136;
  const pitch = attitude.z + (launch.vertical ? 0 : .15 * lift * lift * (3 - 2 * lift));
  anchor.set(x + run * u * u, y + launch.clearance + rise * lift * lift, z).applyMatrix4(host.matrixWorld);
  tangent.set(2 * run * u / travel, 2 * rise * lift / (travel * (launch.vertical ? 1 : .24)), 0)
    .multiply(size).applyQuaternion(rotation);

  // Join the continuously moving flight sample with a fifth-order blend.
  // The departure tangent has weight t at the start and zero position and
  // derivative at the end. The side arc and its derivative vanish at both
  // ends. Pitch, bank and model scale settle on the existing flight path.
  const span = launch.duration - release;
  const t = Math.max(0, age - release) / span, r = 1 - t;
  const blend = t * t * t * (10 + t * (-15 + 6 * t));
  // Only the launch is time-compressed. Host motion and the patrol
  // already use elapsed seconds, including their reported velocities.
  const blendRate = speedup * 30 * t * t * r * r / span;
  const lead = t * r * r * r * (1 + 3 * t) * span;
  const leadRate = speedup * r * r * (1 + 2 * t - 15 * t * t);
  const arc = 64 * t * t * t * r * r * r;
  const arcRate = speedup * 192 * t * t * r * r * (1 - 2 * t) / span;
  const [tx, ty, tz] = flight.position;
  let heading = attitude.y;
  let side = 0;
  if (t > 0) {
    if (launch.vertical || flight.advance !== undefined) {
      // Drills have a shared moving reference frame. The local velocity
      // can briefly go backwards as a performer slots into its file.
      heading += blend * shortest(flight.heading - heading);
    } else {
      // Predict the moving patrol slot at handover, so the course is
      // well-defined even if the in-frame velocity reaches zero in a turn.
      const remaining = FIXED_WING_PATROL_RATE * r * span / speedup;
      const c = Math.cos(remaining), s = Math.sin(remaining);
      const arrival = flight.heading - remaining;
      const dx = tx*c - tz*s - launch.waypointX - 1.2*Math.cos(arrival);
      const dz = tz*c + tx*s - launch.waypointZ + 1.2*Math.sin(arrival);
      const course = Math.atan2(-dz, dx);
      const depart = THREE.MathUtils.smoothstep(t, 0, .54);
      const join = THREE.MathUtils.smoothstep(t, .42, .98);
      const turn = shortest(course - launch.course);
      heading = launch.course + (1 - depart)*shortest(heading - launch.course)
        + depart * turn + join * (shortest(arrival - course) + remaining);
      side = -1.6 * Math.sin(turn);
    }
  }
  const lateralX = side * Math.sin(launch.course), lateralZ = side * Math.cos(launch.course);

  const vx = tangent.x * leadRate + (tx - anchor.x) * blendRate + lateralX * arcRate + blend * flight.velocity[0];
  const vy = tangent.y * leadRate + (ty - anchor.y) * blendRate + blend * flight.velocity[1];
  const vz = tangent.z * leadRate + (tz - anchor.z) * blendRate + lateralZ * arcRate + blend * flight.velocity[2];
  const advance = (flight.advance ?? 0) * blend;
  // All flight coordinates and derivatives have been read, so the launch
  // can safely replace the current frame in place, never a retained route.
  const pose=output??framePose();
  const {position,velocity}=pose;
  position[0]=mix(anchor.x,tx,blend)+lead*tangent.x+arc*lateralX;
  position[1]=mix(anchor.y,ty,blend)+lead*tangent.y;
  position[2]=mix(anchor.z,tz,blend)+lead*tangent.z+arc*lateralZ;
  velocity[0]=vx+(hostSample?.velocity[0]??0)*(1-blend);
  velocity[1]=vy+(hostSample?.velocity[1]??0)*(1-blend);
  velocity[2]=vz+(hostSample?.velocity[2]??0)*(1-blend);
  pose.speed=Math.hypot(velocity[0],velocity[1],velocity[2]);
  pose.heading=heading;
  pose.advance=advance;
  pose.pitch=mix(pitch,flight.pitch,blend)+(launch.vertical?-.08:.14)*arc;
  pose.bank=mix(attitude.x,flight.bank,blend)+(launch.vertical?0:.25)*arc*Math.sin(attitude.y-heading);
  pose.visualScale=mix(scale,flight.visualScale,blend);
  pose.moving=age>hold;
  pose.motionStrength=Math.min(1,pose.speed/launch.relativeSpeed);
  return pose;
}
