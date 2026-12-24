import type { FormationSample } from "./formation";

export type Coordinates = [number, number, number];
export type FramePose = Omit<FormationSample, "position" | "velocity"> & {
  position: Coordinates;
  velocity: Coordinates;
};

/** A single presentational frame. Never store one of these in a route. */
export function framePose(): FramePose {
  return { position:[0,0,0], velocity:[0,0,0], heading:0, bank:0, pitch:0,
    visualScale:1, speed:0, moving:false, motionStrength:0 };
}
