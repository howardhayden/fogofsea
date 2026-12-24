import * as THREE from "three";
import { seaLifeMembers } from "./seaLifeBehavior";
import type { SubsurfaceLifeProfile } from "./viewModel";
import { wildlifeName, type VisibleWildlife, type WildlifeKind, type WildlifeMedium } from "./wildlife";
import { wildlifeSizes } from "./wildlifeScale";

type Kind = WildlifeKind | "fish" | "ray";
export type WildlifeChoice = {
  index: number;
  name: string;
  kind: Kind;
  medium: WildlifeMedium;
  groupId: string;
  group: boolean;
  count: number;
};

const collective: Record<Kind, string> = {
  penguin: "Penguin drills", seal: "Seal colony", seabird: "Seabird flight", shorebird: "Shorebird flight",
  dolphin: "Dolphin pod", whale: "Humpback pod", orca: "Orca pod", shark: "Sharks",
  turtle: "Sea turtles", manta: "Manta rays", fish: "Fish school", ray: "Rays",
};

// Shared ordering keeps the menu and the animated scene in agreement even
// when a layer filters out resting animals or the school is partly filled.
function byGroup<T>(items: readonly T[], id: (item: T) => string) {
  const groups = new Map<string, number[]>();
  items.forEach((item, index) => {
    const key = id(item);
    const group = groups.get(key);
    if (group) group.push(index);
    else groups.set(key, [index]);
  });
  return groups;
}

export function wildlifeChoices(visible: readonly VisibleWildlife[], profile?: SubsurfaceLifeProfile): WildlifeChoice[] {
  const members = profile ? [...visible, ...seaLifeMembers(profile)] : visible;
  const choices: WildlifeChoice[] = [];
  const totals = new Map<string, number>();
  let next = members.length;
  let school = 0;
  for (const [groupId, indices] of byGroup(members, member => member.groupId)) {
    const { kind, medium } = members[indices[0]];
    const count = indices.length;
    if (count > 1) {
      const label = kind === "fish" ? `${profile?.fishLabel ?? "Fish"} school ${++school}`
        : kind === "penguin" && medium !== "ice" ? "Swimming penguins"
        : kind === "seal" && medium !== "ice" ? "Swimming seals"
        : collective[kind];
      choices.push({ index: next++, name: `${label} · ${count}`, kind, medium, groupId, group: true, count });
    }
    for (const index of indices) {
      const label = kind === "fish" ? (count > 1 ? profile?.fishLabel : profile?.solitaryLabel) ?? "Fish"
        : kind === "ray" ? profile?.rayLabel ?? "Ray" : wildlifeName(kind);
      const number = (totals.get(label) ?? 0) + 1;
      totals.set(label, number);
      const rest = visible[index]?.restingPose ? " · Resting" : "";
      const name = count > 1 || kind === "fish" || kind === "ray" ? `${label} ${number}${rest}` : label;
      choices.push({ index, name, kind, medium, groupId, group: false, count: 1 });
    }
  }
  return choices;
}

// A school opens into its individual members. Direct hits still use the
// complete choice list, even when the school is folded in the native menu.
export function wildlifeMenu(choices: readonly WildlifeChoice[], selected: number) {
  const active = choices.find(choice => choice.index === selected)?.groupId;
  const schools = new Set(choices.filter(choice => choice.group && choice.kind === "fish").map(choice => choice.groupId));
  return choices.filter(choice => choice.group || choice.groupId === active || !schools.has(choice.groupId));
}

export type WildlifeFrame = {
  point: THREE.Vector3;
  radius: number;
  heading: number;
  animal: THREE.Group;
  group: boolean;
  count: number;
};

/** Scene-root animals have world positions available immediately after pose
 * sampling, before Three traverses the scene. A stable aperture for each
 * articulated animal avoids pumping on every blink, footfall or tail stroke.
 * The group frame encloses those spheres about their live centroid. */
export function createWildlifeFocus(wildlife: readonly THREE.Group[], seaCreatures: readonly THREE.Group[] = []) {
  const animals = [...wildlife, ...seaCreatures];
  const groups = [...byGroup(animals, animal => animal.userData.groupId).values()].filter(group => group.length > 1);
  const frames = animals.map((animal): WildlifeFrame => ({
    point: new THREE.Vector3(), radius: 0, heading: 0, animal, group: false, count: 1,
  }));
  const flocks = groups.map((group): WildlifeFrame => ({
    point: new THREE.Vector3(), radius: 0, heading: 0, group: true, count: group.length,
    animal: animals[group.find(index => !animals[index].userData.restingPose) ?? group[0]],
  }));
  function individual(index: number) {
    const frame = frames[index];
    const { animal, point } = frame;
    const size = wildlifeSizes[animal.userData.kind as Kind];
    point.set(size[4] * animal.scale.x, 0, 0).applyQuaternion(animal.quaternion).add(animal.position);
    frame.radius = size[3] * Math.abs(animal.scale.x);
    frame.heading = animal.rotation.y;
    return frame;
  }
  return {
    sample(index: number): WildlifeFrame | null {
      if (!Number.isInteger(index) || index < 0 || index >= frames.length + groups.length) return null;
      if (index < frames.length) return individual(index);
      const key = index - frames.length;
      const group = groups[key];
      const frame = flocks[key];
      const point = frame.point.set(0, 0, 0);
      for (let i = 0; i < group.length; i++) point.add(individual(group[i]).point);
      point.multiplyScalar(1 / group.length);
      let radius = 0;
      for (let i = 0; i < group.length; i++) {
        const member = frames[group[i]];
        radius = Math.max(radius, point.distanceTo(member.point) + member.radius);
      }
      frame.radius = radius;
      frame.heading = frame.animal.rotation.y;
      return frame;
    },
  };
}
