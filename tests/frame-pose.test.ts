import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createFormationPlan, reconcileFormationMotion, sampleFormationMotion, createFormationSampler } from "../app/formation";
import { planEmbarkation, sampleTakeoff } from "../app/embarkation";

const fleet = { "fleet-aviation-ship": 1, "long-endurance-submarine": 1 };
const wing = { "deck-multirole-aircraft": 1 };

test("frame storage survives drill changes and local heave without modifying retained routes", () => {
  const initial = reconcileFormationMotion(undefined, createFormationPlan(fleet, wing, "wave"), 0);
  const next = reconcileFormationMotion(initial, createFormationPlan(fleet, wing, "wheel"), 3.2);
  for (const route of next.values()) {
    const sample = createFormationSampler(route);
    const first = sample(3.2, false);
    const { position, velocity } = first;
    for (const reduced of [false, true, false]) {
      for (const t of [3.2, 4, 6.4, 12, 100]) {
        const expected = structuredClone(sampleFormationMotion(route, t, reduced));
        const actual = sample(t, reduced, .12);
        assert.equal(first, actual);
        assert.equal(position, actual.position);
        assert.equal(velocity, actual.velocity);
        const [x,y,z] = expected.position;
        assert.deepEqual(actual, { advance: undefined, ...expected, position: [x,y+.12,z] });
        actual.position[0] = actual.velocity[0] = 999;
        assert.deepEqual(sampleFormationMotion(route, t, reduced), expected);
      }
    }
  }
});

test("in-place takeoff matches independent samples through deck departure and handover", () => {
  const plan = createFormationPlan(fleet, wing);
  const [launch] = planEmbarkation(plan).values();
  assert.ok(launch);
  const routes = reconcileFormationMotion(undefined, plan, 0);
  const route = routes.get(launch.aircraftKey)!;
  const sample = createFormationSampler(route);
  const host = new THREE.Group();
  host.rotation.y = .3;
  host.position.set(3, 2, -6);
  for (const fraction of [0, .25, .6, .92, 1, 2]) {
    const t = launch.start + launch.duration * fraction;
    const expected = sampleTakeoff(launch, host, sampleFormationMotion(route, t), t);
    assert.ok(expected);
    const flight = sample(t, false);
    const actual = sampleTakeoff(launch, host, flight, t, undefined, 1, flight);
    assert.equal(actual, flight);
    assert.deepEqual(actual, {advance: undefined, ...expected});
  }
});
