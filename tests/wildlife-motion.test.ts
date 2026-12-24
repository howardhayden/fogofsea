import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createWaveFieldPlan } from "../app/environmentVisuals";
import { createWildlifePlan, wildlifeForView, wildlifeName } from "../app/wildlife";
import { sculpt } from "../app/wildlifeArt";
import { createWildlifeAvatar, updateWildlifeAvatars } from "../app/wildlifeAvatar";
import { createPenguinDrillSample, PENGUIN_DRILL_SECONDS, samplePenguinDrill } from "../app/wildlifeBehavior";

const summer = {
  seed: 719,
  season: "summer",
  time: "day",
  clouds: "clear",
  precipitation: "none",
  storming: false,
  windSpeed: 9,
  seaState: 2,
  visibility: 11,
} as const;
const tropical = createWildlifePlan({ ...summer, climate: "ocean", regionId: "pelagic-island-arc" });
const polar = createWildlifePlan({ ...summer, climate: "antarctic", regionId: "austral-research-corridor" });
const wave = createWaveFieldPlan({ ...summer, climate: "ocean", windHeading: 90, currentHeading: 74, currentSpeed: 1, waveHeading: 82 });

test("warm and polar animals have distinct articulated motion and reproducible reduced poses", () => {
  const warm = wildlifeForView(tropical, "subsurface");
  const cold = wildlifeForView(polar, "subsurface");
  assert.ok(!cold.some((m) => m.kind === "turtle" || m.kind === "manta"));
  assert.ok(!warm.some((m) => m.kind === "orca"));
  assert.ok(!wildlifeForView(tropical, "surface").some((m) => m.kind === "manta"));
  for (const kind of ["orca", "manta", "turtle"] as const) {
    const member = [...warm, ...cold].find((m) => m.kind === kind)!;
    assert.ok(member && wildlifeName(kind));
    const animal = createWildlifeAvatar(member, "dark");
    const pose = (t: number, freeze: boolean) => {
      updateWildlifeAvatars([animal], wave, t, freeze);
      assert.ok(animal.position.y < 0);
      return [animal.position.toArray(), animal.userData.rig.leftFlipper.quaternion.toArray()];
    };
    assert.notDeepEqual(pose(0, false)[1], pose(1.1, false)[1]);
    assert.deepEqual(pose(2, true), pose(300, true));
  }
});

test("wing, flipper and fluke sections all have outward-facing top surfaces", () => {
  for (const side of [-1, 1]) {
    const wing = sculpt();
    wing.skin(
      "z",
      [
        [0, 0, 0, 1, 0.3],
        [side, 0, 0, 1, 0.3],
      ],
      0xffffff,
      16,
    );
    const shape = wing.geometry();
    assert.ok(shape.attributes.normal.getY(4) > 0.6);
    shape.dispose();
  }
});

test("all six formations leave room between penguins in transitions and during staggered salutes", () => {
  const members = wildlifeForView(polar, "surface").filter((m) => m.kind === "penguin" && !m.restingPose);
  const poses = members.map(() => createPenguinDrillSample());
  const formations = new Set<string>();
  let waveSalute = false;
  for (let t = 0; t < PENGUIN_DRILL_SECONDS * 3; t += 0.125) {
    for (let i = 0; i < members.length; i++) {
      const member = members[i];
      assert.equal(member.drillCount, members.length);
      assert.equal(member.drillIndex, i);
      const p = samplePenguinDrill(poses[i], member.groupSeed, i, members.length, t);
      formations.add(p.formation);
      if (p.display > 0.8 && poses[0].display < 0.1) waveSalute = true;
      for (let j = 0; j < i; j++) assert.ok(Math.hypot(poses[j].x - p.x, poses[j].z - p.z) > 0.3);
    }
  }
  assert.deepEqual([...formations].sort(), ["chevron", "circle", "crescent", "diamond", "echelon", "files"]);
  assert.ok(waveSalute);
});

test("blows and water crossings use one persistent spray buffer per animal and pause in reduced motion", () => {
  const winter = createWildlifePlan({ ...summer, season: "winter", climate: "ocean", regionId: "pelagic-island-arc" });
  for (const kind of ["whale", "dolphin", "orca"] as const) {
    const member = wildlifeForView(kind === "orca" ? polar : winter, "surface").find((m) => m.kind === kind)!;
    const animal = createWildlifeAvatar(member, "dark");
    const spray = animal.getObjectByName("wildlife-breath-and-spray") as THREE.Points;
    const data = spray.geometry.attributes.position;
    let visible = 0;
    for (let i = 0; i < 150; i++) {
      updateWildlifeAvatars([animal], wave, i * 0.1, false);
      if (spray.visible) visible++;
      assert.equal(spray.geometry.attributes.position, data);
    }
    assert.ok(visible > 0 && visible < 150);
    updateWildlifeAvatars([animal], wave, 20, true);
    assert.equal(spray.visible, false);
  }
});

test("the painted eyes move with each rig and the articulated pigments use a single surface on both sides of the ice", () => {
  const plans = [...wildlifeForView(tropical, "subsurface"), ...wildlifeForView(polar, "surface"), ...wildlifeForView(polar, "subsurface")];
  for (const member of plans.filter((m) => m.memberIndex === 0)) {
    const animal = createWildlifeAvatar(member, "dark");
    const coat = animal.userData.contactGeometry[0].mesh.material;
    assert.equal(coat.flatShading, true);
    assert.equal(coat.metalness, 0);
    assert.equal(coat.roughness, 1);
    let moving = 0;
    animal.userData.rig.modelRoot.traverse((child: THREE.Object3D) => {
      if (!(child instanceof THREE.Mesh)) return;
      assert.equal(child.material, coat);
      const geometry = child.geometry as THREE.BufferGeometry;
      const folds = geometry.getAttribute("eyeFold");
      assert.equal(folds.count, geometry.getAttribute("position").count);
      for (let i = 0; i < folds.count; i++) {
        assert.ok(Number.isFinite(folds.getX(i)));
        if (folds.getX(i) !== 0) moving++;
      }
    });
    assert.ok(moving > 0, member.kind);
    updateWildlifeAvatars([animal], wave, 103, true);
    assert.equal(coat.userData.wildlifeTime.value, 0);
  }
});

test("every free-swimming or flying species travels and gestures even when followed from a fixed distance", () => {
  const plans = [polar, tropical].flatMap((plan) => [...wildlifeForView(plan, "subsurface"), ...wildlifeForView(plan, "surface")]);
  const representatives = new Map(plans.filter((plan) => plan.medium !== "ice").map((plan) => [plan.kind + "-" + plan.medium, plan]));
  assert.equal(new Set([...representatives.values()].map((plan) => plan.kind)).size, 10);
  for (const [name, member] of representatives) {
    const animal = createWildlifeAvatar(member, "dark");
    const joints: THREE.Group[] = [];
    animal.traverse((node) => {
      if (node instanceof THREE.Group && node.name.startsWith("wildlife-joint-") && node.name !== "wildlife-joint-modelRoot")
        joints.push(node);
    });
    const pose = (t: number, reduced: boolean) => {
      updateWildlifeAvatars([animal], wave, t, reduced);
      return [animal.position.toArray(), animal.quaternion.toArray(), ...joints.map((joint) => joint.quaternion.toArray())];
    };
    const replay = pose(17.633, false);
    const frozen = pose(0, true);
    for (let start = 0; start < 18; start += 3) {
      updateWildlifeAvatars([animal], wave, start, false);
      const from = animal.position.clone();
      const initial = joints.map((joint) => joint.quaternion.clone());
      const ranges = joints.map(() => 0);
      for (let i = 1; i <= 30; i++) {
        updateWildlifeAvatars([animal], wave, start + i / 10, false);
        joints.forEach((joint, index) => {
          ranges[index] = Math.max(ranges[index], joint.quaternion.angleTo(initial[index]));
        });
      }
      assert.ok(Math.hypot(animal.position.x - from.x, animal.position.z - from.z) > 0.1, name + " stalled");
      assert.ok(ranges.filter((angle) => angle > 0.15).length >= 2, name + " lacks individual articulation");
    }
    assert.deepEqual(pose(17.633, false), replay, name + " must be independent of frame order");
    assert.deepEqual(pose(500, true), frozen, name + " must settle into its original reduced pose");
  }
});

test("swimming habits stay continuous through changes in pace and a full depth cycle", () => {
  for (const plan of [polar, tropical]) {
    const animals = wildlifeForView(plan, "subsurface").map((member) => createWildlifeAvatar(member, "light"));
    for (let t = 0.5; t < 65; t += 0.375) {
      updateWildlifeAvatars(animals, wave, t, false);
      const previous = animals.map((animal) => animal.position.clone());
      updateWildlifeAvatars(animals, wave, t + 0.001, false);
      animals.forEach((animal, i) => {
        const delta = animal.position.clone().sub(previous[i]);
        assert.ok(animal.position.y < 0 && delta.length() < 0.002);
        const forward = new THREE.Vector3(1, 0, 0).applyQuaternion(animal.quaternion);
        assert.ok(delta.setY(0).normalize().dot(forward) > 0.999, animal.name + " must follow its own tangent");
      });
    }
  }
});

test("seals on ice take independent strides and look about while resting penguins stay tucked", () => {
  const members = wildlifeForView(polar, "surface");
  const seals = members.filter((member) => member.kind === "seal" && member.medium === "ice");
  const sleeper = members.find((member) => member.kind === "penguin" && member.restingPose);
  assert.ok(sleeper && seals.length >= 2);
  const animals = [sleeper, ...seals].map((member) => {
    const animal = createWildlifeAvatar(member, "dark");
    animal.userData.support = { id: member.groupId, x: member.groupX, z: member.groupZ, radius: 2.7, topY: 0.16 };
    return animal;
  });
  updateWildlifeAvatars(animals, wave, 0, false);
  const sleepingHead = animals[0].userData.rig.head.quaternion.clone();
  const tucked = animals[0].userData.rig.leftFlipper.quaternion.clone();
  const startSpacing = animals[1].position.distanceTo(animals[2].position);
  let movement = 0;
  const glance = animals.map(() => 0);
  for (let i = 1; i <= 72; i++) {
    updateWildlifeAvatars(animals, wave, i / 12, false);
    movement = Math.max(movement, Math.abs(animals[1].position.distanceTo(animals[2].position) - startSpacing));
    assert.deepEqual(animals[0].userData.rig.head.quaternion.toArray(), sleepingHead.toArray());
    assert.deepEqual(animals[0].userData.rig.leftFlipper.quaternion.toArray(), tucked.toArray());
    animals.forEach((animal, index) => {
      glance[index] = Math.max(glance[index], Math.abs(animal.userData.rig.head.rotation.y));
    });
  }
  assert.ok(movement > 0.015);
  assert.ok(glance.slice(1).every((angle) => angle > 0.35));
});
