import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { createWaveFieldPlan } from "../app/environmentVisuals";
import { createSeaLife, updateSeaLife } from "../app/seaLifeBehavior";
import { createWildlifeAvatar, triggerWildlifeAvatarReaction, updateWildlifeAvatars } from "../app/wildlifeAvatar";
import { createWildlifeFocus, wildlifeChoices } from "../app/wildlifeFocus";
import { createWildlifePlan, wildlifeForView } from "../app/wildlife";
import { wildlifeSizes } from "../app/wildlifeScale";

const polar = {
  seed: 719, regionId: "austral-research-corridor", climate: "antarctic", season: "summer",
  time: "day", clouds: "clear", precipitation: "none", storming: false, windSpeed: 9, seaState: 2, visibility: 11,
} as const;
const wave = createWaveFieldPlan({ ...polar, windHeading: 90, waveHeading: 72, currentHeading: 66, currentSpeed: 1.1 });
const profile = { key: "reef-shelf", solitaryCount: 5, schoolCount: 21, seabedY: -6.35, depthLabel: "reef edge" } as const;
const plans = [
  createWildlifePlan(polar),
  createWildlifePlan({ ...polar, regionId: "western-tropical-passage", climate: "ocean" }),
  createWildlifePlan({ ...polar, regionId: "pelagic-island-arc", climate: "ocean" }),
];

test("the neutral meshes measure in metres at the same 2.86 / 148 scale across all habitats", () => {
  const scene = new THREE.Scene();
  const members = plans.flatMap(plan => [...wildlifeForView(plan, "surface"), ...wildlifeForView(plan, "subsurface")]);
  const creatures = [...members.map(member => createWildlifeAvatar(member, "dark", scene)), ...createSeaLife(profile, 420, 0x77adbb)];
  const seen = new Set<string>();
  for (const animal of creatures) {
    const kind = (animal.userData.kind === "fish" && !animal.userData.schoolMember ? "solitary" : animal.userData.kind) as keyof typeof wildlifeSizes;
    seen.add(kind);
    const rig = animal.userData.rig?.modelRoot ?? animal;
    animal.rotation.set(0, 0, 0);
    if (animal.userData.seaLife) animal.traverse(child => child.rotation.set(0, 0, 0));
    animal.updateMatrixWorld(true);
    const span = new THREE.Box3().setFromObject(rig, true).getSize(new THREE.Vector3());
    const axis = kind === "penguin" ? "y" : ["ray", "manta", "seabird", "shorebird"].includes(kind) ? "z" : "x";
    const metres = span[axis] * 148 / 2.86;
    const [small, large] = wildlifeSizes[kind];
    assert.ok(metres >= small - 0.002 && metres <= large + 0.002, kind + " " + metres);
  }
  assert.deepEqual(seen, new Set(Object.keys(wildlifeSizes)));
});

test("each selectable school, pod and individual has a stable live frame including filtered swimming penguins", () => {
  const animals = wildlifeForView(plans[0], "subsurface");
  const scene = new THREE.Scene();
  const rigs = animals.map(member => createWildlifeAvatar(member, "dark", scene));
  const fish = createSeaLife(profile, 872, 0x6789aa);
  const all = [...rigs, ...fish];
  const choices = wildlifeChoices(animals, profile);
  const focus = createWildlifeFocus(rigs, fish);
  assert.equal(new Set(choices.map(c => c.index)).size, choices.length);
  assert.equal(choices.filter(c => !c.group).length, all.length);
  assert.equal(choices.filter(c => c.kind === "fish" && c.group).length, 2);
  assert.equal(focus.sample(-1), null);
  assert.equal(focus.sample(choices.length), null);
  assert.equal(focus.sample(Number.NaN), null);
  const penguins = animals.filter(m => m.kind === "penguin");
  penguins.forEach((m, index) => assert.equal(m.memberIndex, index));
  for (const time of [3, 14, 22.3, 29.1, 4.2]) {
    updateWildlifeAvatars(rigs, wave, time, false);
    updateSeaLife(fish, time, false);
    for (const choice of choices) {
      const frame = focus.sample(choice.index)!;
      assert.equal(frame, focus.sample(choice.index));
      assert.equal(frame.group, choice.group);
      assert.equal(frame.count, choice.count);
      assert.equal(frame.animal.userData.groupId, choice.groupId);
      assert.equal(frame.animal.userData.kind, choice.kind);
      if (!choice.group) assert.equal(frame.animal, all[choice.index]);
      else {
        let count = 0;
        all.forEach((animal, index) => {
          if (animal.userData.groupId !== choice.groupId) return;
          const member = focus.sample(index)!;
          assert.ok(member.point.distanceTo(frame.point) + member.radius <= frame.radius + 1e-9);
          count++;
        });
        assert.equal(count, choice.count);
      }
    }
  }
  const first = fish[0];
  const before = first.rotation.x;
  assert.ok(triggerWildlifeAvatarReaction(first, 3.3));
  updateSeaLife(fish, 4.2, false);
  assert.ok(first.rotation.x > before + 0.4);
});

test("sleeping penguins rest on their breasts through a breath and a full greeting", () => {
  const member = wildlifeForView(plans[0], "surface").find(m => m.kind === "penguin" && m.restingPose)!;
  const animal = createWildlifeAvatar(member, "light");
  animal.userData.support = { id: "floe", x: member.groupX, z: member.groupZ, topY: 0.16, radius: 2.6 };
  const chest = animal.getObjectByName("wildlife-part-tuxedo")!;
  const box = new THREE.Box3();
  triggerWildlifeAvatarReaction(animal, 12);
  for (const time of [0, 1.2, 3.5, 7, 10.3, 17.1, 18]) {
    updateWildlifeAvatars([animal], wave, time, false);
    animal.updateMatrixWorld(true);
    assert.ok(Math.abs(box.setFromObject(chest, true).min.y - 0.16) < 1e-7);
  }
});

test("swimmers and shared surface prints follow rendered triangles on a moving sea", () => {
  const scene = new THREE.Scene();
  const marine = wildlifeForView(plans[1], "surface").filter(m => m.medium === "surface");
  const animals = marine.map(member => createWildlifeAvatar(member, "dark", scene));
  const height = (x: number, z: number) => 1.36 + 0.07 * x + 0.04 * z;
  const shared = animals[0].userData.surfacePrint;
  for (const t of [0, 2, 4, 10.1, 16]) {
    updateWildlifeAvatars(animals, wave, t, false, height);
    for (const animal of animals) {
      const print = animal.userData.surfacePrint as THREE.Mesh;
      assert.equal(print.geometry, shared.geometry);
      assert.equal(print.material, shared.material);
      assert.equal(print.geometry.userData.fleetPart, true);
      const { x, y, z } = animal.position;
      assert.ok(Math.abs(y - height(x,z) - animal.userData.surfaceOffset) < 1e-8);
      assert.ok(Math.abs(y + print.position.y * animal.scale.y - height(x,z)) < 0.002);
    }
  }
});
