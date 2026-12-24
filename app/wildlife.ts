import { wildlifeScale, wildlifeSizes, WILDLIFE_UNITS_PER_METRE } from "./wildlifeScale";
import type { Climate, Clouds, Precipitation, Season, TimeOfDay } from "./gameModel";
import { seededRandom, stableSeed, type ViewLayer } from "./viewModel";

export type WildlifeKind = "penguin" | "seal" | "whale" | "dolphin" | "shark" | "seabird" | "shorebird" | "turtle" | "manta" | "orca";
export type WildlifeMedium = "air" | "ice" | "surface" | "subsurface";
export type WildlifeBehavior = "gliding" | "circling" | "resting" | "commuting" | "surfacing" | "porpoising" | "swimming";
export type LandProximity = "near-land" | "coastal" | "offshore";

/** Horizontal, visible scene geometry that can actually carry an animal.
 * Radius is the safe inscribed footprint, not a polygon's corner radius. */
export type WildlifeSupport = { id: string; x: number; z: number; topY: number; radius: number };

export type WildlifeMemberPlan = {
  id: string;
  memberIndex: number;
  groupSize: number;
  drillIndex?: number;
  drillCount?: number;
  groupSeed: number;
  groupX: number;
  groupY: number;
  groupZ: number;
  routePhase: number;
  formationX: number;
  formationZ: number;
  x: number;
  y: number;
  z: number;
  depth: number;
  scale: number;
  heading: number;
  phase: number;
  speed: number;
  radius: number;
  routeEccentricity: number;
  routeDirection: -1 | 1;
  /** A deterministic rest stop on an otherwise bounded ecological route.
   * Only a minority of a multi-penguin group may receive this pose. */
  restingPose: boolean;
};

export type WildlifeGroupPlan = {
  id: string;
  kind: WildlifeKind;
  label: string;
  behavior: WildlifeBehavior;
  count: number;
  /** Number sighted from above. The rest of a swimming group stays at depth. */
  surfaceCount: number;
  members: WildlifeMemberPlan[];
};

export type WildlifePlan = {
  seed: number;
  regionId: string;
  proximityToLand: LandProximity;
  iceEdge: boolean;
  groups: WildlifeGroupPlan[];
  individualCount: number;
  description: string;
};

export type VisibleWildlife = WildlifeMemberPlan & {
  groupId: string;
  kind: WildlifeKind;
  label: string;
  medium: WildlifeMedium;
  behavior: WildlifeBehavior;
};

export const WILDLIFE_LIMITS = {
  maxGroups: 6,
  maxIndividuals: 48,
  maxBirds: 24,
  maxPenguins: 14,
  maxSeals: 8,
  maxLargeAnimals: 8,
} as const;

type WildlifeInput = {
  seed: number;
  regionId: string;
  climate: Climate;
  season: Season | string;
  time: TimeOfDay;
  clouds: Clouds;
  precipitation: Precipitation;
  storming: boolean;
  windSpeed: number;
  seaState: number;
  visibility: number;
};

type SeasonWeights = Partial<Record<Season, number>>;
type RegionalEcology = {
  climate: Climate;
  proximityToLand: LandProximity;
  iceEdge: boolean;
  candidates: ReadonlyArray<readonly [kind: WildlifeKind, capacity: number, seasons?: SeasonWeights]>;
};

// Display budgets for these fictional sectors, not measured abundances.
// Seasons are local. The whale rig is a humpback, so its tropical breeding
// grounds and high-latitude feeding grounds have opposite peak seasons.
const tropicalHumpbacks = { winter: 1, spring: 0.55, summer: 0, autumn: 0 };
const feedingHumpbacks = { winter: 0, spring: 0.45, summer: 1, autumn: 0.7 };
const northernFlight = { winter: 0.08, spring: 0.82, summer: 1, autumn: 0.52 };
const northernShore = { winter: 0, spring: 0.67, summer: 1, autumn: 0.31 };
const penguins = { winter: 0.43, spring: 0.89, summer: 1, autumn: 0.64 };
const southernFlight = { winter: 0.28, spring: 0.9, summer: 1, autumn: 0.62 };
const southernOrcas = { winter: 0.32, spring: 0.82, summer: 1, autumn: 0.74 };

const REGION_ECOLOGY: Record<string, RegionalEcology> = {
  "pelagic-island-arc": {
    climate: "ocean", proximityToLand: "coastal", iceEdge: false,
    candidates: [
      ["dolphin", 8], ["shark", 5], ["turtle", 5], ["manta", 5],
      ["whale", 4, tropicalHumpbacks], ["seabird", 12],
    ],
  },
  "western-tropical-passage": {
    climate: "ocean", proximityToLand: "coastal", iceEdge: false,
    candidates: [
      ["dolphin", 8], ["turtle", 6], ["shark", 5], ["whale", 3, tropicalHumpbacks],
      ["seabird", 12], ["shorebird", 7],
    ],
  },
  "equatorial-convergence": {
    climate: "ocean", proximityToLand: "near-land", iceEdge: false,
    candidates: [
      ["dolphin", 8], ["turtle", 5], ["shark", 4], ["manta", 6, { wet: 1, dry: 0.72 }],
      ["seabird", 10], ["shorebird", 9, { wet: 0.82, dry: 1 }],
    ],
  },
  "temperate-strait": {
    climate: "ocean", proximityToLand: "near-land", iceEdge: false,
    candidates: [
      ["dolphin", 8], ["seal", 4], ["shark", 4, { winter: 0.5, spring: 0.75 }],
      ["turtle", 4, { winter: 0, spring: 0.5, autumn: 0.75 }],
      ["seabird", 11], ["shorebird", 8, { winter: 0.42, spring: 0.88, autumn: 0.78 }],
    ],
  },
  "boreal-ice-gate": {
    climate: "arctic", proximityToLand: "near-land", iceEdge: true,
    candidates: [
      // White-beaked dolphins range into the subarctic as the ice retreats.
      ["seal", 8], ["dolphin", 7, { winter: 0, spring: 0.5, autumn: 0.62 }],
      ["orca", 5, { winter: 0.5, spring: 0.78 }], ["whale", 4, feedingHumpbacks],
      ["seabird", 10, northernFlight], ["shorebird", 6, northernShore],
    ],
  },
  "polar-archipelago": {
    climate: "arctic", proximityToLand: "near-land", iceEdge: true,
    candidates: [
      // The high Arctic closes to seasonal visitors sooner than the boreal gate.
      ["seal", 8], ["orca", 6, { winter: 0, spring: 0, autumn: 0.48 }],
      ["whale", 4, { ...feedingHumpbacks, spring: 0 }], ["seabird", 11, northernFlight],
      ["shorebird", 5, northernShore],
    ],
  },
  "southern-ice-margin": {
    climate: "antarctic", proximityToLand: "offshore", iceEdge: true,
    candidates: [
      ["penguin", 14, penguins], ["seal", 8], ["whale", 5, feedingHumpbacks],
      ["orca", 6, southernOrcas], ["seabird", 13, southernFlight],
    ],
  },
  "austral-research-corridor": {
    climate: "antarctic", proximityToLand: "near-land", iceEdge: true,
    candidates: [
      ["penguin", 14, penguins], ["seal", 8], ["whale", 4, feedingHumpbacks],
      ["orca", 5, southernOrcas], ["seabird", 12, southernFlight], ["shorebird", 4, southernFlight],
    ],
  },
};

const LABELS: Record<WildlifeKind, string> = {
  turtle: "sea turtles", manta: "manta rays", orca: "orcas",
  penguin: "penguins",
  seal: "seals",
  whale: "humpback whales",
  dolphin: "dolphins",
  shark: "sharks",
  seabird: "pelagic seabirds",
  shorebird: "coastal birds",
};

const NAMES: Record<WildlifeKind, string> = {
  turtle: "Sea turtle", manta: "Manta ray", orca: "Orca", whale: "Humpback",
  dolphin: "Dolphin", shark: "Shark", penguin: "Penguin", seal: "Seal",
  seabird: "Seabird", shorebird: "Shorebird",
};

export function wildlifeName(kind: WildlifeKind) {
  return NAMES[kind];
}

function clamp(value: number, minimum: number, maximum: number) {
  return Math.max(minimum, Math.min(maximum, Number.isFinite(value) ? value : minimum));
}

function fallbackEcology(climate: Climate): RegionalEcology {
  if (climate === "antarctic") return REGION_ECOLOGY["southern-ice-margin"];
  if (climate === "arctic") return REGION_ECOLOGY["polar-archipelago"];
  return REGION_ECOLOGY["pelagic-island-arc"];
}

function surfaceExposure(kind: WildlifeKind, input: WildlifeInput) {
  if (kind === "manta") return 0;
  const bird = kind === "seabird" || kind === "shorebird";
  if (bird && input.storming) return 0;
  const daylight = bird ? { dawn: 0.86, day: 1, dusk: 0.68, night: 0.1 }
    : kind === "penguin" ? { dawn: 0.82, day: 1, dusk: 0.76, night: 0.34 }
      : { dawn: 0.9, day: 1, dusk: 0.95, night: 0.72 };
  let factor = input.storming ? (kind === "whale" || kind === "dolphin" ? 0.44 : 0.24) : 1;
  if (input.precipitation !== "none") factor *= bird ? 0.38 : 0.78;
  factor *= { clear: 1, scattered: 0.96, broken: 0.82, overcast: bird ? 0.64 : 0.88 }[input.clouds];
  if (bird) factor *= 1 - clamp((input.windSpeed - 18) / 32, 0, 0.78);
  else factor *= 1 - clamp((input.seaState - 4) / 7, 0, 0.42);
  factor *= 0.42 + clamp(input.visibility / 11, 0, 1) * 0.58;
  // Poor visibility limits sightings at the waterline. Air-breathing
  // mammals still need to surface in rough seas and during polar night.
  const minimum = bird || kind === "penguin" ? 0 : kind === "shark" || kind === "turtle" ? 0.12 : 0.36;
  return minimum + (1 - minimum) * factor * daylight[input.time];
}

function behaviorFor(kind: WildlifeKind, random: () => number): WildlifeBehavior {
  if (kind === "seabird" || kind === "shorebird") return random() < 0.56 ? "gliding" : "circling";
  if (kind === "penguin") return "commuting";
  if (kind === "seal") return random() < 0.58 ? "commuting" : "swimming";
  if (kind === "whale" || kind === "orca" || kind === "turtle") return "surfacing";
  // Sharks are always traveling through the water. Surface-view dorsal
  // glimpses are derived from the route and greeting response, not an idle
  // "surfacing" state that can leave the animal hovering near one wave.
  if (kind === "shark") return "swimming";
  // Dolphins also remain underway. Both modes use the same continuously
  // advancing route; porpoising only adds a bounded surface arc to it.
  if (kind === "dolphin") return random() < 0.68 ? "porpoising" : "swimming";
  return "swimming";
}

// Radians per second and scene units. Give the large swimmers room for
// a full stroke before the turn. A small, slow circle can make an animal
// look parked even with the tail beating at full speed.
const circuits: Record<WildlifeKind, [speed: number, variation: number, radius: number, spread: number]> = {
  seabird: [0.166, 0.064, 1.56, 0.82], shorebird: [0.205, 0.078, 1.14, 0.64],
  whale: [0.105, 0.029, 1.34, 0.63], orca: [0.147, 0.047, 1.22, 0.51],
  shark: [0.142, 0.038, 1.03, 0.52], dolphin: [0.134, 0.026, 1.14, 0.47],
  seal: [0.163, 0.06, 0.63, 0.29], penguin: [0.199, 0.057, 0.49, 0.19],
  turtle: [0.103, 0.043, 0.66, 0.24], manta: [0.119, 0.039, 0.92, 0.36],
};

// Overlapping foraging bands in metres. Shallow coastal swimmers ride
// nearer the light, while seals and large cetaceans work deeper water.
const diveMetres = {
  turtle: [30, 50], penguin: [40, 100], seal: [65, 155], manta: [36, 105],
  shark: [65, 190], dolphin: [42, 105], whale: [75, 205], orca: [50, 165],
} as const;

function createMembers(seed: number, kind: WildlifeKind, count: number, surfaceCount: number, sector: number): WildlifeMemberPlan[] {
  const random = seededRandom(stableSeed(seed, kind, "members"));
  const groupSeed = stableSeed(seed, kind, "group-route");
  const routeRandom = seededRandom(groupSeed);
  const bird = kind === "seabird" || kind === "shorebird";
  // A common seeded rotation and a little local variation leave room for
  // an entire circuit between neighbouring grounds and keep the centre clear.
  const angle = sector + (routeRandom() - 0.5) * 0.25;
  const inshore = kind === "turtle" || kind === "seal" || kind === "penguin" || kind === "shorebird";
  const spread = (inshore ? 7 : 9.5) + routeRandom() * 3;
  const groupX = Math.cos(angle) * spread;
  const groupY = bird ? 5.5 + routeRandom() * 5 : 0.08;
  const groupZ = Math.sin(angle) * spread;
  const routePhase = routeRandom() * Math.PI * 2;
  // Turtles, rays and sharks share feeding grounds without travelling in
  // lockstep. Space them along the circuit instead of in a cetacean pod.
  const stagger = kind === "turtle" ? 0.32 : kind === "shark" ? 0.26 : kind === "manta" ? 0.28 : 0;
  const [cruise, variation, minimum, range] = circuits[kind];
  const speed = cruise + routeRandom() * variation;
  const baseRadius = minimum + routeRandom() * range;
  const routeEccentricity = 0.72 + routeRandom() * 0.14;
  // A common slot size keeps the files even across adults of different sizes.
  // Leave enough room for outstretched flippers when the pod draws together.
  const adult = wildlifeSizes[kind][1] * WILDLIFE_UNITS_PER_METRE;
  const lateralSpacing = adult * (bird ? 1.16 : kind === "turtle" ? 1.92 : kind === "manta" ? 1.51 : 1.33);
  const widestSlot = (bird ? Math.ceil((count - 1) / 2) : (Math.min(3, count) - 1) / 2) * lateralSpacing;
  // The inner parallel curve must stay outside the ellipse's smallest
  // curvature radius; otherwise a flank member stalls and reverses at turns.
  const radius = Math.max(baseRadius, widestSlot * 1.35 / (routeEccentricity * routeEccentricity));
  const routeDirection = routeRandom() < 0.5 ? -1 : 1;
  const [shallow, deep] = bird ? [0, 0] : diveMetres[kind];
  const groupDepth = (shallow + routeRandom() * (deep - shallow)) * WILDLIFE_UNITS_PER_METRE;
  const restRandom = seededRandom(stableSeed(seed, kind, "resting-waypoints"));
  const restCount = kind === "penguin" && surfaceCount > 1
    ? Math.min(surfaceCount - 1, Math.max(1, Math.floor(surfaceCount * 0.28)))
    : 0;
  const restingIndices = new Set(Array.from({ length: restCount ? surfaceCount : 0 }, (_, index) => ({ index, order: restRandom() }))
    .sort((left, right) => left.order - right.order)
    .slice(0, restCount)
    .map(({ index }) => index));
  let drillIndex = 0;
  return Array.from({ length: count }, (_, index) => {
    // One leader path carries a recognizable V flight or compact pod. Wing
    // beats and body strokes retain a small individual phase offset.
    const row = Math.ceil(index / 2);
    const side = index === 0 ? 0 : index % 2 ? -1 : 1;
    const formationX = -(bird ? row * 1.04 : Math.floor(index / 3) * 1.62) * adult;
    const formationZ = (bird ? side * row : (index % 3) - (Math.min(count, 3) - 1) / 2) * lateralSpacing;
    return {
      id: `${kind}-${index}`,
      memberIndex: index, groupSize: count, groupSeed,
      // Reserve an unbroken sequence of stations for the moving penguins.
      drillIndex: restingIndices.has(index) ? -1 : drillIndex++, drillCount: count - restCount,
      groupX, groupY, groupZ, routePhase: routePhase - routeDirection * index * stagger, formationX, formationZ,
      x: groupX + formationX,
      y: groupY,
      z: groupZ + formationZ,
      depth: groupDepth + (random() - 0.5) * (bird ? 0 : 0.36 * adult),
      scale: wildlifeScale(kind, random()),
      heading: angle,
      phase: routePhase + index * 0.38 + random() * 0.15,
      // Sharks and dolphins cross a legible span of water instead of idling
      // beside one wave. Their circuits remain deterministic, closed, and
      // habitat-bounded, with dolphins just below the shark travel envelope.
      speed, radius, routeEccentricity, routeDirection,
      restingPose: restingIndices.has(index),
    };
  });
}

export function createWildlifePlan(input: WildlifeInput): WildlifePlan {
  const region = REGION_ECOLOGY[input.regionId];
  const ecology = region?.climate === input.climate ? region : fallbackEcology(input.climate);
  const bearing = seededRandom(stableSeed(input.seed, input.regionId, "wildlife-grounds"))() * Math.PI * 2;
  const groups: WildlifeGroupPlan[] = [];
  let remaining = WILDLIFE_LIMITS.maxIndividuals;

  ecology.candidates.forEach(([kind, maximum, seasons], index) => {
    if (remaining <= 0 || groups.length >= WILDLIFE_LIMITS.maxGroups) return;
    const bird = kind === "seabird" || kind === "shorebird";
    const coastal = kind === "shorebird" && ecology.proximityToLand === "coastal" ? 0.62 : 1;
    const season = seasons?.[input.season as Season] ?? 1;
    const categoryCap = kind === "penguin" ? WILDLIFE_LIMITS.maxPenguins
      : kind === "seal" ? WILDLIFE_LIMITS.maxSeals
        : bird ? WILDLIFE_LIMITS.maxBirds : WILDLIFE_LIMITS.maxLargeAnimals;
    // Independent draws and fixed sectors keep a resident pod in place
    // when a migratory neighbour leaves, or a squall grounds the birds.
    const random = seededRandom(stableSeed(input.seed, input.regionId, kind, "wildlife-plan"));
    const draw = random();
    const attendance = kind === "turtle" || kind === "shark" || kind === "manta" ? 0.74 + random() * 0.26 : 1;
    const expected = Math.min(maximum, categoryCap) * clamp(season * coastal * attendance, 0, 1);
    const surfaceCount = Math.min(remaining, Math.floor(expected * surfaceExposure(kind, input) + draw));
    const count = bird ? surfaceCount : Math.min(remaining, Math.floor(expected + draw));
    if (!count) return;
    const shelter = input.storming || input.time === "night";
    const behavior = (kind === "seal" && (!ecology.iceEdge || shelter)) || (kind === "dolphin" && input.storming)
      ? "swimming" : behaviorFor(kind, random);
    const sector = bearing + index * Math.PI * 2 / ecology.candidates.length;
    groups.push({
      id: `${kind}-${index}`,
      kind,
      label: LABELS[kind],
      behavior,
      count, surfaceCount,
      members: createMembers(input.seed, kind, count, surfaceCount, sector),
    });
    remaining -= count;
  });

  const individualCount = groups.reduce((sum, group) => sum + group.count, 0);
  const categories = groups.map((group) => `${group.count} ${group.label}`).join(", ");
  const context = `${ecology.proximityToLand.replace("-", " ")}${ecology.iceEdge ? " at an ice edge" : ""}`;
  const description = individualCount
    ? `Across all views, the area supports ${individualCount} animals (${categories}). Their presence fits the accepted region, ${input.season} season, ${input.time}, weather, sea state, visibility, and ${context}. Wildlife is non-tactical scenery. It never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`
    : `No recognizable wildlife is visible in this view because the accepted region, ${input.season} season, ${input.time}, weather, sea state, visibility, and ${context} do not support a credible sighting. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`;
  return { seed: input.seed, regionId: input.regionId, proximityToLand: ecology.proximityToLand, iceEdge: ecology.iceEdge, groups, individualCount, description };
}

export function wildlifeForView(plan: WildlifePlan, viewLayer: ViewLayer): VisibleWildlife[] {
  if (viewLayer === "stars") return [];
  const visible: VisibleWildlife[] = [];
  const underwater = viewLayer === "subsurface";
  for (const group of plan.groups) {
    const bird = group.kind === "seabird" || group.kind === "shorebird";
    const count = underwater ? group.count : group.surfaceCount;
    if (!count || (underwater && (bird || group.behavior === "resting"))) continue;
    const swimming = group.kind === "penguin" && underwater && plan.iceEdge;
    const onIce = plan.iceEdge && (group.kind === "penguin" || group.kind === "seal")
      && (group.behavior === "commuting" || group.behavior === "resting");
    const medium = underwater ? "subsurface" : bird ? "air" : onIce ? "ice" : "surface";
    for (let index = 0; index < count; index++) {
      const member = group.members[index];
      if (swimming && member.restingPose) continue;
      const restingPose = member.restingPose && medium === "ice";
      const slot = swimming ? group.members[member.drillIndex ?? member.memberIndex] : member;
      visible.push({
        ...member,
        memberIndex: slot.memberIndex,
        groupSize: swimming ? member.drillCount ?? count : count,
        drillCount: (member.drillCount ?? group.count) - (group.count - count),
        formationX: slot.formationX, formationZ: slot.formationZ, x: slot.x, z: slot.z,
        restingPose,
        groupId: group.id,
        kind: group.kind,
        label: group.label,
        medium,
        behavior: underwater ? "swimming" : restingPose ? "resting" : group.behavior,
      });
    }
  }
  return visible;
}

export function describeWildlifeForView(plan: WildlifePlan, viewLayer: ViewLayer) {
  const visible = wildlifeForView(plan, viewLayer);
  const counts = new Map<WildlifeKind, number>();
  visible.forEach((animal) => counts.set(animal.kind, (counts.get(animal.kind) ?? 0) + 1));
  const categories = [...counts.entries()].map(([kind, count]) => `${count} ${LABELS[kind]}`).join(", ");
  const context = `${plan.proximityToLand.replace("-", " ")}${plan.iceEdge ? " at an ice edge" : ""}`;
  if (!visible.length) {
    return `No recognizable wildlife is visible in the ${viewLayer} view. The scenario's validated ecological context remains ${context}. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`;
  }
  return `${visible.length} environmental wildlife forms are visible in the ${viewLayer} view: ${categories}. The sighting fits the accepted region and ${context}. Wildlife is non-tactical scenery: it never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`;
}

export function wildlifeReactionMessage(animal: { kind: WildlifeKind | "fish" | "ray"; medium: WildlifeMedium; restingPose?: boolean }) {
  if (animal.kind === "fish") return "The fish tilts into a playful bank, flashing its fins.";
  if (animal.kind === "ray") return "The ray banks in greeting on a broad sweep of its wings.";
  if (animal.kind === "manta") return "The manta ray dips one wing and banks through a long, sweeping glide.";
  if (animal.kind === "turtle") return "The sea turtle raises its head and paddles forward with a pair of broad strokes.";
  if (animal.kind === "orca") return animal.medium === "surface"
    ? "The orca rolls onto one flank, then slips under the waves."
    : "The orca banks past on a powerful sweep of its tail.";
  if (animal.kind === "penguin") {
    if (animal.restingPose && animal.medium === "ice") {
      return "The resting penguin braces with its flippers, pushes itself upright, confusedly scratches its head with one flipper, then settles happily back down at its waypoint."
    }
    return animal.medium === "subsurface"
      ? "The penguin darts through the water, loops back, and seems delighted by the attention."
      : "The penguin gives a bright little hop and flutters its flippers on the ice."
  }
  if (animal.kind === "seal") {
    if (animal.medium === "ice") return "The seal lifts a flipper, wiggles happily, and settles back onto the ice."
    if (animal.medium === "subsurface") return "The seal rolls through the water and loops back with an easy flick of its flippers."
    return "The seal bobs above the waves and answers with a cheerful little splash."
  }
  if (animal.kind === "whale") {
    return animal.medium === "subsurface"
      ? "The whale rolls gently through the water, its tail sweeping a broad, calm arc."
      : "The whale rises into a slow, joyful roll and leaves a low faceted splash among the waves."
  }
  if (animal.kind === "dolphin") {
    return animal.medium === "subsurface"
      ? "The dolphin darts ahead, turns neatly, and loops back through a trail of bubbles."
      : "The dolphin arcs playfully over the next wave and slips back into the water."
  }
  if (animal.kind === "shark") {
    return animal.medium === "subsurface"
      ? "The shark sweeps into a smooth turn, flicks its tail, and cruises back through the blue."
      : "The shark lifts its dorsal fin through the next wave, gives a lively tail flick, and slips safely below the surface again."
  }
  if (animal.kind === "shorebird") return "The coastal bird gives an eager wing flutter and hops into a small sea breeze."
  return "The seabird banks toward the breeze, flutters brightly, and settles back into its glide."
}
