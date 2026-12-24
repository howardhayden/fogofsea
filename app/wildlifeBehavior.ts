/** Decorative group choreography. No random draws, timers, or allocations
 * occur while sampling a frame; elapsed presentation time is the only clock. */
export type PenguinRoutine =
  | "form-ranks"
  | "march"
  | "left-face"
  | "right-face"
  | "about-face"
  | "inspection"
  | "salute"
  | "disperse"
  | "forage"
  | "rest";

const PROGRAM: readonly { routine: PenguinRoutine; seconds: number }[] = [
  { routine: "form-ranks", seconds: 6 },
  { routine: "march", seconds: 7 },
  { routine: "left-face", seconds: 3 },
  { routine: "inspection", seconds: 5 },
  { routine: "right-face", seconds: 3 },
  { routine: "march", seconds: 7 },
  { routine: "about-face", seconds: 4 },
  { routine: "salute", seconds: 5 },
  { routine: "disperse", seconds: 6 },
  { routine: "forage", seconds: 8 },
  { routine: "rest", seconds: 5 },
];

export const PENGUIN_DRILL_SECONDS = PROGRAM.reduce((total, phase) => total + phase.seconds, 0);

export type PenguinFormation = "files" | "chevron" | "diamond" | "circle" | "crescent" | "echelon";
type DrillTarget = { x: number; z: number; heading: number; formation: PenguinFormation };
export type PenguinDrillSample = DrillTarget & {
  routine: PenguinRoutine;
  cycle: number;
  gait: number;
  stride: number;
  bow: number;
  display: number;
  salute: number;
  forage: number;
  from: DrillTarget;
  to: DrillTarget;
};

export function createPenguinDrillSample(): PenguinDrillSample {
  return {
    x: 0,
    z: 0,
    heading: 0,
    formation: "files",
    routine: "form-ranks",
    cycle: 0,
    gait: 0,
    stride: 0,
    bow: 0,
    display: 0,
    salute: 0,
    forage: 0,
    from: { x: 0, z: 0, heading: 0, formation: "files" },
    to: { x: 0, z: 0, heading: 0, formation: "files" },
  };
}

function smooth(value: number) {
  return value * value * value * (value * (value * 6 - 15) + 10);
}

function target(out: DrillTarget, phase: number, cycle: number, seed: number, index: number, count: number) {
  const variant = (((cycle + seed) % 3) + 3) % 3;
  const side = index % 2 ? 1 : -1;
  const rank = Math.floor(index / 2);
  const rows = Math.ceil(count / 2);
  const along = (rows - 1) * 0.5 - rank;
  // Each file unfolds into its own half of the wheel. The order along
  // either side never reverses, including when the last rank is unpaired.
  const angle = (side * (rank + 0.5) * Math.PI) / rows;
  const direction = seed % 2 ? 1 : -1;
  const facing = direction > 0 ? 0 : Math.PI;
  const routine = PROGRAM[phase].routine;
  const extent = 0.48 + 0.095 * rows;
  let x = along * 0.38,
    z = side * 0.245;
  out.heading = facing;
  if (phase === 0) {
    out.formation = variant === 1 ? "echelon" : "files";
    x += variant === 1 ? 0.27 * side : -0.32;
    z += side * (variant === 2 ? 0.24 : 0);
  } else if (phase < 5) {
    out.formation = variant === 2 ? "diamond" : "chevron";
    x += 0.32;
    z = side * (0.205 + 0.154 * (variant === 2 ? Math.min(rank, rows - rank - 1) * 1.65 : variant === 0 ? rank : rows - 1 - rank));
    if (routine === "left-face" || routine === "inspection") out.heading += Math.PI * 0.5;
    if (routine === "inspection") out.heading = facing + side * Math.PI * 0.5;
  } else if (phase < 8) {
    out.formation = "circle";
    x = Math.cos(angle) * extent;
    z = Math.sin(angle) * extent;
    out.heading = facing - angle + (phase === 5 ? 0 : Math.PI);
  } else {
    out.formation = "crescent";
    // A broad open arc for the feeding party, facing out toward the sea.
    const arc = angle * 0.77;
    x = Math.cos(arc) * (extent + 0.17) - 0.33;
    z = Math.sin(arc) * (extent + 0.17);
    out.heading = facing - arc;
  }
  out.x = direction * x;
  out.z = direction * z;
}

/** Members share commands and travel together, with alternate files/rows and
 * march directions on successive cycles. Every phase boundary is continuous,
 * including the final dispersed rest joining the next set of ranks. */
export function samplePenguinDrill(out: PenguinDrillSample, seed: number, index: number, count: number, elapsed: number) {
  const time = Math.max(0, Number.isFinite(elapsed) ? elapsed : 0);
  const cycle = Math.floor(time / PENGUIN_DRILL_SECONDS);
  let local = time % PENGUIN_DRILL_SECONDS;
  let phase = 0;
  while (phase < PROGRAM.length - 1 && local >= PROGRAM[phase].seconds) {
    local -= PROGRAM[phase].seconds;
    phase += 1;
  }
  const seconds = PROGRAM[phase].seconds;
  const progress = local / seconds;
  target(out.from, phase === 0 ? PROGRAM.length - 1 : phase - 1, phase === 0 ? cycle - 1 : cycle, seed, index, count);
  target(out.to, phase, cycle, seed, index, count);
  const dx = out.to.x - out.from.x;
  const dz = out.to.z - out.from.z;
  const distance = Math.sqrt(dx * dx + dz * dz);
  const traveling = distance > 1e-6;
  // Turn in place, walk forward, then dress the ranks at the destination.
  // Blending heading throughout a march would make the squad walk backwards
  // during the first half of an about-turn or a return leg.
  const walkProgress = traveling ? Math.max(0, Math.min(1, (progress - 0.21) / 0.58)) : progress;
  const blend = smooth(walkProgress);
  out.x = out.from.x + dx * blend;
  out.z = out.from.z + dz * blend;
  const travelHeading = traveling ? Math.atan2(-dz, dx) : out.to.heading;
  const fromHeading = progress > 0.79 && traveling ? travelHeading : out.from.heading;
  const toHeading = progress > 0.79 && traveling ? out.to.heading : travelHeading;
  const turnProgress = traveling ? (progress > 0.79 ? (progress - 0.79) / 0.21 : Math.min(1, progress / 0.21)) : progress;
  const headingDelta = Math.atan2(Math.sin(toHeading - fromHeading), Math.cos(toHeading - fromHeading));
  out.heading = fromHeading + headingDelta * smooth(turnProgress);
  out.routine = PROGRAM[phase].routine;
  out.cycle = cycle;
  const velocity = (30 * walkProgress * walkProgress * (walkProgress - 1) * (walkProgress - 1)) / (seconds * 0.58);
  out.gait = Math.min(1, distance * velocity * 4);
  out.formation = out.to.formation;
  // A footfall travels a fixed distance. Opposite files step together,
  // then the inspection and salute travel from front to rear.
  out.stride = (blend * distance * Math.PI) / 0.095 + (index % 2) * Math.PI;
  const lag = Math.floor(index / 2) / Math.max(1, Math.ceil(count / 2) - 1);
  const cue = Math.min(1, Math.max(0, (progress - lag * 0.46) / 0.54));
  const envelope = Math.sin(cue * Math.PI) ** 2;
  out.bow = out.routine === "inspection" ? envelope : 0;
  out.display = out.routine === "salute" ? envelope : 0;
  out.salute = out.routine === "salute" || out.routine === "inspection" ? envelope : 0;
  out.forage = out.routine === "forage" ? envelope : 0;
  return out;
}
