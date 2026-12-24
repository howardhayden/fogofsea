import type { FormationUnit } from "./formation";
import type { FramePose } from "./framePose";
import { classIds, type Race } from "./liveSea";

export type LiveFleet = { current: { state: Race; paintFallback?: () => void } };

const channelSpacing = 4.65;
const innerTrack = 1.8;
const trackSpacing = 2.55;

// The race is ordered by team, then vessel class. The formation is ordered
// by ship type, with an ordinal for each copy. Never use DOM order as a seat.
export function livePose(state: Race, unit: FormationUnit, out: FramePose) {
  const index = classIds.findIndex(id => id === unit.type);
  if (index < 0 || unit.ordinal < 0 || unit.ordinal > 1) return false;
  const boat = state.boats[unit.ordinal * classIds.length + index];
  if (!boat) return false;
  const side = unit.ordinal === 0 ? -1 : 1;
  out.position[0] = side * (innerTrack + trackSpacing * index);
  out.position[1] = 0;
  out.position[2] = (boat.position - 1) * channelSpacing;
  out.heading = (side < 0 ? 0 : Math.PI) + side * Math.sign(boat.lane - boat.position) * 1.12;
  out.visualScale = .74;
  return true;
}

// Keep the original pitch. Fit all six tracks in the unobstructed part of
// the full-size canvas, allowing space for a turning hull and team pennant.
export function fleetDistance(focalPixels: number, width: number, height: number) {
  const radius = Math.hypot(12, 21);
  const nearest = channelSpacing * 21 / radius;
  const halfWidth = innerTrack + 2 * trackSpacing + 1.4;
  const halfHeight = channelSpacing * 12 / radius + 1.4;
  return Math.max(radius, nearest + focalPixels * Math.max(
    2 * halfWidth / Math.max(1, width), 2 * halfHeight / Math.max(32, height - 6),
  ));
}
