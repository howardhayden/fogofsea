import { webEngine } from "./webEngine";

// Shared screen, shared 10 Hz simulation. One watch lasts 30 seconds.
export type Seat = 0 | 1;
export type Lane = 0 | 1 | 2;
export const watchTicks = 300;
export const finalTick = watchTicks * 6;
export const tickMs = 100;
const countdownMs = 3000;
export const routes = ["North", "Central", "South"] as const;
export const classNames = ["Corvette", "Frigate", "Tender"] as const;
export const classIds = ["stealth-littoral-corvette", "multirole-frigate", "undersea-systems-tender"] as const;
export const fleet = Object.fromEntries(classIds.map(id => [id, 2]));

export type Boat = { lane: Lane; position: number };
export type Race = { tick: number; seed: number; boats: Boat[]; points: number[] };
export const initialRace = (seed: number): Race => ({
  tick: 0, seed, points: [0, 0],
  boats: Array.from({ length: 6 }, (_, i) => ({ lane: (i % 3) as Lane, position: i % 3 })),
});

export function priority(s: Race) {
  const watch = Math.min(5, Math.floor(s.tick / watchTicks));
  return (s.seed % 3 + watch * (1 + ((s.seed >>> 3) % 2))) % 3;
}

export function control(s: Race, lane: number) {
  return s.boats.reduce((power, boat, i) =>
    power + (boat.position === lane && boat.lane === lane ? (i < 3 ? 1 : -1) : 0), 0);
}

export function setRoute(s: Race, side: Seat, ship: Lane, lane: Lane) {
  if (s.tick < finalTick) s.boats[side * 3 + ship].lane = lane;
}

type RaceKernel = {
  memory: WebAssembly.Memory;
  race_advance(seed: number, tick: number, end: number, blue: number, gold: number, orders: number,
    p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): number;
  race_score(points: number): number;
};
const kernel = webEngine as unknown as RaceKernel | null;
let output: Float64Array | undefined;
const speed = [1 / 34, 1 / 48, 1 / 62];

export function advance(s: Race, target: number) {
  const end = Math.min(finalTick, Math.floor(target));
  if (!(end > s.tick)) return;
  const boats = s.boats;
  if (kernel) {
    // Two bits per order. A whole missed interval can be settled in one call.
    let orders = 0;
    for (let i = 0; i < 6; i++) orders |= boats[i].lane << (2 * i);
    const slot = kernel.race_advance(s.seed, s.tick, end, s.points[0], s.points[1], orders,
      boats[0].position, boats[1].position, boats[2].position,
      boats[3].position, boats[4].position, boats[5].position);
    if (!slot) throw new RangeError("Invalid fleet match state");
    if (output?.buffer !== kernel.memory.buffer || output.byteOffset !== slot)
      output = new Float64Array(kernel.memory.buffer, slot, 8);
    s.points[0] = output[0];
    s.points[1] = output[1];
    for (let i = 0; i < 6; i++) boats[i].position = output[2 + i];
    s.tick = end;
    return;
  }

  // Browsers with WebAssembly disabled still run the same fixed-tick rules.
  while (s.tick < end) {
    for (let i = 0; i < 6; i++) {
      const boat = boats[i];
      const delta = boat.lane - boat.position;
      const step = speed[i % 3];
      boat.position = Math.abs(delta) <= step + 1e-12 ? boat.lane : boat.position + Math.sign(delta) * step;
    }
    for (let i = 0; i < 3; i++) {
      const margin = control(s, i);
      if (margin) s.points[margin > 0 ? 0 : 1] += i === priority(s) ? 2 : 1;
    }
    s.tick++;
  }
}

export function finalScore(s: Race, seat: Seat) {
  return kernel ? kernel.race_score(s.points[seat]) : Math.round(100 * s.points[seat] / (4 * finalTick));
}

export type Frame = { state: Race; countdown: number; phase: "ready" | "countdown" | "active" | "ended" };

export class SharedClock {
  private readonly start: number;
  private frame: Frame;

  constructor(seed: number, now: number) {
    this.start = now + countdownMs;
    this.frame = { state: initialRace(seed), countdown: 3, phase: "countdown" };
  }

  // Orders are effective on the next tick. Settle elapsed ticks first, even
  // when browser throttling delayed the last paint or several watch changes.
  sample(now: number): Frame {
    const { state, countdown } = this.frame;
    if (state.tick === finalTick || !Number.isFinite(now)) return this.frame;
    const remaining = Math.max(0, Math.ceil((this.start - now) / 1000));
    if (remaining > 0) {
      if (remaining < countdown) this.frame = { ...this.frame, countdown: remaining };
      return this.frame;
    }
    const target = Math.min(finalTick, Math.floor((now - this.start) / tickMs));
    if (target > state.tick) {
      const next = { ...state, points: [...state.points], boats: state.boats.map(b => ({ ...b })) };
      advance(next, target);
      this.frame = { state: next, countdown: 0, phase: target === finalTick ? "ended" : "active" };
    } else if (countdown) {
      this.frame = { state, countdown: 0, phase: "active" };
    }
    return this.frame;
  }

  command(side: Seat, ship: Lane, lane: Lane, now: number): Frame {
    const frame = this.sample(now);
    if (frame.phase !== "active") return frame;
    const index = side * 3 + ship;
    const boat = frame.state.boats[index];
    if (boat.lane === lane) return frame;
    const boats = [...frame.state.boats];
    boats[index] = { ...boat, lane };
    this.frame = { ...frame, state: { ...frame.state, boats } };
    return this.frame;
  }
}
