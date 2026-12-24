/** Use the uncompressed frigate as a common yardstick. Crowding a fleet
 * or changing camera zoom never resizes wildlife already in the water. */
export const WILDLIFE_UNITS_PER_METRE = 2.86 / 148;

// The reference measurement is upright height for penguins, wingspan for
// birds and rays, and nose-to-tail length otherwise. The third number is
// that same dimension on the neutral, articulated mesh. Frame radii include
// the moving extremities, but exclude effects and interaction volumes.
export const wildlifeSizes = {
  //        minimum m, maximum m, model span, model radius, centre X
  penguin:  [0.89, 1.19, 1.420, 1.09,  0],
  seal:     [1.77, 2.58, 2.287, 1.31, -0.05],
  whale:    [12.2, 16.1, 3.492, 1.98, -0.19],
  dolphin:  [2.31, 3.15, 2.613, 1.48, -0.24],
  shark:    [2.45, 3.85, 2.601, 1.46, -0.29],
  seabird:  [1.72, 2.52, 2.410, 1.36,  0],
  shorebird:[0.61, 0.93, 2.410, 1.36,  0],
  turtle:   [1.07, 1.49, 1.982, 1.28,  0],
  manta:    [3.61, 5.96, 3.422, 1.94, -0.22],
  orca:     [5.43, 7.81, 2.478, 1.47, -0.29],
  fish:     [0.37, 0.58, 1.052, 0.59, -0.09],
  ray:      [1.46, 2.31, 1.706, 0.93, -0.11],
  solitary: [0.83, 1.21, 1.052, 0.59, -0.09],
} as const;

export function wildlifeScale(kind: keyof typeof wildlifeSizes, variation: number) {
  const [small, large, span] = wildlifeSizes[kind];
  return ((small + (large - small) * variation) * WILDLIFE_UNITS_PER_METRE) / span;
}
