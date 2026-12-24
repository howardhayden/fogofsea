import { planEmbarkation, type AircraftLaunch } from "./embarkation";
import type { FormationUnit } from "./formation";

export type Departure = { launch: AircraftLaunch; at: number; speed: number };
export type DeckSchedule = Map<string,Departure>;

// Retain a launch through camera/weather rebuilds and through unrelated
// roster edits. A new or reassigned aircraft joins its own ship's queue.
export function scheduleFlights(units: readonly FormationUnit[], now: number, prior?: DeckSchedule, settled=false) {
  const plan = planEmbarkation(units);
  const next: DeckSchedule = new Map();
  const free = new Map<string, number>();
  const waiting = new Map<string, number>();
  for (const [key, launch] of plan) {
    const old = prior?.get(key);
    const host = launch.hostKey;
    if (settled || old?.launch.hostKey === host) {
      const at = settled ? now-launch.duration : old!.at;
      const speed = settled ? 1 : old!.speed;
      next.set(key,{launch,at,speed});
      free.set(host, Math.max(free.get(host)??now, at+4/speed));
    } else waiting.set(host,(waiting.get(host)??0)+1);
  }
  for (const [key,launch] of plan) {
    if (next.has(key)) continue;
    const host=launch.hostKey;
    // Time-lapse large bulk additions without overlapping aircraft on deck.
    const speed=Math.max(1,((waiting.get(host)!-1)*4+launch.duration)/13);
    const at=free.get(host)??now;
    next.set(key,{launch,at,speed});
    free.set(host,at+4/speed);
  }
  return next;
}
