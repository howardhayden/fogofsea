import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createFormationPlan, reconcileFormationMotion, sampleFormationMotion, type FormationMotionState, type TrialDrill } from "../app/formation";
import { applyFormationPose, trialDrillPose } from "../app/formationScene";
import { createFormationEffects, updateFormationEffects } from "../app/formationEffects";
import { drillPeriod } from "../app/trialDrills";
import { formationMotionProfile } from "../app/propulsion";

const formations = ["chevron", "wave", "wheel", "fan"] as const;
const domains = ["surface", "subsurface", "air"] as const;
const fleet = { "fleet-aviation-ship": 1, "long-endurance-submarine": 1 };
const wing = { "deck-multirole-aircraft": 1 };
const plan = (drill: TrialDrill) => createFormationPlan(fleet, wing, drill);

function verifySpacing(state: FormationMotionState, t: number) {
  const positions = [...state.values()].map(route => {
    const pose = sampleFormationMotion(route, t);
    assert.ok([...pose.position, ...pose.velocity, pose.heading, pose.bank, pose.pitch].every(Number.isFinite));
    assert.ok(Math.abs(pose.bank) <= formationMotionProfile(route.target.type).maxBank);
    return { center: new THREE.Vector3(...pose.position), radius: route.target.clearanceRadius };
  });
  for (let a = 0; a < positions.length; a++) for (let b = a + 1; b < positions.length; b++) {
    assert.ok(positions[a].center.distanceTo(positions[b].center) > positions[a].radius + positions[b].radius);
  }
}

test("performers remain distinct through every cycle and a sequence of interrupted changes", () => {
  assert.deepEqual(plan("solo"), createFormationPlan(fleet, wing));
  assert.throws(() => createFormationPlan({ "long-endurance-submarine": 2 }, {}, "wheel"), RangeError);
  let state: FormationMotionState | undefined;
  let time = 0;
  for (const interval of [18, 1.1, .3, 5]) for (const drill of formations) {
    const next = reconcileFormationMotion(state, plan(drill), time);
    assert.equal(next.size, 15);
    if (state) for (const [key, route] of state) {
      const a = new THREE.Vector3(...sampleFormationMotion(route, time).position);
      const b = new THREE.Vector3(...sampleFormationMotion(next.get(key)!, time).position);
      assert.ok(a.distanceTo(b) < 1e-8);
    }
    state = next;
    for (let i = 0; i <= 160; i++) verifySpacing(state, time + interval * i / 160);
    time += interval;
  }
  assert.deepEqual(reconcileFormationMotion(state, plan("solo"), time), reconcileFormationMotion(undefined, plan("solo"), time));
});

test("opening frame contains all five performers across a full cycle on desktop and phones", () => {
  for (const drill of formations) {
    const state = reconcileFormationMotion(undefined, plan(drill), 4);
    for (const domain of domains) for (const aspect of [.43, 1.65, 2.2]) {
      const { target, offset } = trialDrillPose(state, domain, 4, aspect, 42);
      const camera = new THREE.PerspectiveCamera(42, aspect, .1, 450);
      camera.position.setFromSpherical(offset).add(target);
      if (domain === "subsurface") assert.ok(camera.position.y < -1);
      camera.lookAt(target);
      camera.updateMatrixWorld();
      for (const route of state.values()) if (route.target.domain === domain) {
        for (let step = 0; step < 100; step++) {
          const pose = sampleFormationMotion(route, 4 + drillPeriod(domain) * step / 100);
          const center = new THREE.Vector3(...pose.position).project(camera);
          assert.ok(Math.abs(center.x) < .9 && Math.abs(center.y) < .73 && Math.abs(center.z) < 1);
        }
      }
    }
  }
});

test("submarine depth and helicopter climb survive pose application and Reduce Motion freezes drills", () => {
  const units = createFormationPlan(fleet, { "maritime-mission-helicopter": 1 }, "wave");
  const state = reconcileFormationMotion(undefined, units, 4);
  const retained = reconcileFormationMotion(state, units, 7);
  const group = new THREE.Group();
  for (const [key, route] of state) {
    assert.equal(retained.get(key), route);
    assert.deepEqual(sampleFormationMotion(route, 4, true), sampleFormationMotion(route, 17, true));
    const sample = sampleFormationMotion(route, 7);
    applyFormationPose(group, sample);
    assert.equal(group.userData.baseY, sample.position[1]);
    assert.equal(group.rotation.y, sample.heading);
    if (route.target.domain !== "surface") assert.notEqual(group.position.y, route.target.position[1]);
  }
});

test("fixed wing drill dye is a single bounded draw and hidden whenever motion or aircraft are disabled", () => {
  const scene = new THREE.Scene();
  const aircraft = plan("wheel").filter(unit => unit.domain === "air").map(unit => {
    const group = new THREE.Group();
    group.userData.formationUnit = unit;
    return { ...unit, group };
  });
  const effects = createFormationEffects(scene, aircraft);
  const smoke = scene.getObjectByName("sea-trial-display-smoke") as THREE.Points;
  const samples = new Map(aircraft.map(unit => [unit.key, { moving: true, motionStrength: 1, advance: 4 }]));
  const position = smoke.geometry.getAttribute("position");
  for (let step = 0; step < 300; step++) updateFormationEffects(effects, step / 60, false, samples);
  assert.equal(smoke.geometry.getAttribute("position"), position);
  assert.ok(Array.from(position.array).every(Number.isFinite));
  assert.ok(smoke.visible);
  updateFormationEffects(effects, 5, true, samples);
  assert.equal(smoke.visible, false);
  aircraft.forEach(unit => { unit.group.visible = false; });
  updateFormationEffects(effects, 6, false, samples);
  assert.equal(smoke.visible, false);
  effects.dispose();
});
