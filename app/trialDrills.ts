import { framePose, type Coordinates } from "./framePose";
import type { FormationDomain, FormationMotionState, FormationSample, FormationTransition, FormationUnit } from "./formation";
import { FORMATION_GROUP_ADVANCE, formationMotionProfile } from "./propulsion";

/** Five performers in a moving reference frame, for Sea trials only. */
export const TRIAL_DRILLS = {
  solo: "Solo", chevron: "Chevron", fan: "Fan break", wave: "Rolling wave", wheel: "Pinwheel",
} as const;
export type TrialDrill = keyof typeof TRIAL_DRILLS;
export type EnsembleDrill = Exclude<TrialDrill, "solo">;
const lanes = [0, -1, 1, -2, 2];
const tau = 2 * Math.PI;
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));
const ease = (t: number) => t * t * (3 - 2 * t);

type Weights = readonly [number, number, number, number];
const shapes: Record<EnsembleDrill, Weights> = {
  chevron: [1, 0, 0, 0], fan: [0, 1, 0, 0], wave: [0, 0, 1, 0], wheel: [0, 0, 0, 1],
};
export type DrillCue = {
  from: Weights;
  turn: number;
  rate: number;
};

export function drillPeriod(domain: FormationDomain) {
  return domain === "air" ? 10 : domain === "surface" ? 18 : 15;
}

function drillShape() {
  return { weights:[0,0,0,0] as [number,number,number,number], turn:0 };
}

export function drillScratch() {
  return { shape:drillShape(), before:[0,0,0] as Coordinates, after:[0,0,0] as Coordinates };
}

// Retain only four coefficients and the current spin when a change is
// interrupted. No growing chain of paths or per-frame numerical integration.
function shapeAt(route: FormationTransition, t: number, out=drillShape()) {
  const target = shapes[route.target.drill!];
  const rate = tau / drillPeriod(route.target.domain);
  const age = t - route.startedAt;
  const cue = route.cue;
  if (!cue || age >= route.duration) {
    for(let i=0;i<4;i++)out.weights[i]=target[i];
    out.turn=target[3]*age*rate;
  } else {
    const f=ease(Math.max(0,age/route.duration));
    for(let i=0;i<4;i++)out.weights[i]=cue.from[i]+(target[i]-cue.from[i])*f;
    out.turn=(cue.turn+cue.rate*age)*(1-f)+target[3]*age*rate*f;
  }
  return out;
}

const step = 1 / 120;
function makeCue(route: FormationTransition, t: number): DrillCue {
  const { weights, turn } = shapeAt(route, t);
  const rate = (shapeAt(route, t + step).turn - turn) / step;
  return { from: weights, turn: Math.atan2(Math.sin(turn), Math.cos(turn)), rate };
}

function positionAt(route: FormationTransition, t: number, out:Coordinates, shape:ReturnType<typeof drillShape>) {
  const { target } = route;
  const lane = lanes[target.ordinal];
  const rank = Math.abs(lane);
  const { weights: [vee, fan, wave, wheel], turn } = shapeAt(route, t, shape);
  const phase = (t - route.patrolOrigin!) * tau / drillPeriod(target.domain);
  const breakOut = (1 + Math.sin(phase)) * 0.5;
  const cascade = phase - lane * 1.13;

  // In the unturned frame each consecutive lane is separated by at least
  // 2.12 envelope radii, even during a rapid series of changes. The five
  // pentagon vertices are sorted by Z before turning the entire formation.
  const edge = rank === 2 ? 1 : 2;
  const spoke = Math.sign(lane) * edge * tau / 5;
  const x = vee * (1 - rank) * (2.35 + 0.7 * Math.sin(phase))
    + fan * (1 - rank) * (3.2 - 4.65 * breakOut)
    + wave * 2.55 * Math.sin(cascade)
    + wheel * 5.9 * Math.cos(spoke);
  const z = lane * (vee * 2.2 + fan * (2.16 + breakOut * 0.91) + wave * 2.2)
    + wheel * 5.9 * Math.sin(spoke);
  const yaw = turn + (vee * .32 + wave * .12) * Math.sin(phase) + fan * .09 * Math.cos(phase);
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const r = target.clearanceRadius;
  const height = vee * .56 * Math.cos(phase - rank * .92)
    + fan * .45 * (rank - 1) * Math.cos(phase)
    + wave * Math.cos(cascade)
    + wheel * .74 * Math.sin(turn + spoke * 2);
  const y = target.domain === "air" ? 5.8 + 1.18 * height
    : target.domain === "subsurface" ? -3.96 + .74 * height : .16;
  out[0]=r * (x * c - z * s + .48 * (1 - wheel) * Math.cos(phase));
  out[1]=y;
  out[2]=r * (x * s + z * c + .66 * (1 - wheel) * Math.sin(phase));
  return out;
}

export function sampleTrialDrill(route: FormationTransition, t: number,
    pose=framePose(), scratch=drillScratch()): FormationSample {
  const { target } = route;
  const before = positionAt(route, t - step, scratch.before, scratch.shape);
  const after = positionAt(route, t + step, scratch.after, scratch.shape);
  const p = positionAt(route, t, pose.position, scratch.shape);
  // Differentiate the same curve that supplies the position. Flight attitude
  // stays consistent across dropped frames, view changes and quick retargets.
  const vx = (after[0] - before[0]) / (2 * step);
  const vy = (after[1] - before[1]) / (2 * step);
  const vz = (after[2] - before[2]) / (2 * step);
  const ax = (after[0] + before[0] - 2 * p[0]) / (step * step);
  const az = (after[2] + before[2] - 2 * p[2]) / (step * step);
  const profile = formationMotionProfile(target.type);
  const airborne = target.domain === "air";
  const speed = Math.hypot(vx, vy, vz);
  const advance = (airborne ? 6.1 : FORMATION_GROUP_ADVANCE) * (1 - scratch.shape.weights[3]);
  const forward = vx + advance;
  const horizontal = Math.max(.01, Math.hypot(forward, vz));
  const lateral = (forward * az - vz * ax) / horizontal;
  const rotorTilt = profile.handling === "rotary" ? (ax * forward + az * vz) / horizontal * .034 : 0;
  pose.velocity[0]=vx;
  pose.velocity[1]=vy;
  pose.velocity[2]=vz;
  pose.heading=Math.atan2(-vz,forward);
  pose.bank=airborne ? clamp(Math.atan2(lateral,4.1),profile.maxBank) : 0;
  pose.pitch=clamp(Math.atan2(vy,horizontal)-rotorTilt,airborne?.24:.14);
  pose.visualScale=target.visualScale;
  pose.speed=speed;
  pose.moving=true;
  pose.advance=advance;
  pose.motionStrength=Math.min(1,speed/profile.relativeSpeed);
  return pose;
}

function makeRoute(target: FormationUnit, now: number, frozen: boolean, prior?: FormationTransition): FormationTransition {
  const cue = prior?.target.drill && !prior.frozen && !frozen ? makeCue(prior, now) : undefined;
  return {
    target, frozen, startedAt: now, duration: cue ? 2.5 + Math.abs(cue.turn) * .65 : 0,
    bend: [0, 0, 0], cue, patrolOrigin: cue ? prior!.patrolOrigin : now,
    from: { position: target.position, velocity: [0, 0, 0], heading: target.heading, bank: 0, pitch: 0,
      visualScale: target.visualScale, speed: 0, moving: false, motionStrength: 0 },
  };
}

export function createTrialDrill(solo: FormationUnit[], drill: EnsembleDrill): FormationUnit[] {
  if (new Set(solo.map(unit => unit.domain)).size !== solo.length) {
    throw new RangeError("Choose one performer per domain for a Sea trials drill.");
  }
  return solo.flatMap(unit => lanes.map((_, ordinal) => {
    const clearanceRadius = Math.min(1.48, unit.clearanceRadius);
    const target: FormationUnit = {
      ...unit, ordinal, drill, key: `${unit.domain}:${unit.type}:${ordinal}`,
      clearanceRadius, visualScale: unit.visualScale * clearanceRadius / unit.clearanceRadius,
    };
    const pose = sampleTrialDrill(makeRoute(target, 0, false), 0);
    target.position = pose.position;
    target.heading = pose.heading;
    return target;
  }));
}

export function rehearseTrialDrill(previous: FormationMotionState | undefined, units: readonly FormationUnit[], now: number, frozen: boolean) {
  const next: FormationMotionState = new Map();
  for (const target of units) {
    const prior = previous?.get(target.key);
    const unchanged = prior && prior.target.drill === target.drill && prior.frozen === frozen;
    next.set(target.key, unchanged ? prior : makeRoute(target, now, frozen, prior));
  }
  return next;
}
