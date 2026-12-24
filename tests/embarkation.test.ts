import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { AIRCRAFT, PLATFORMS } from "../app/catalog";
import { flightDeck, planEmbarkation, sampleTakeoff } from "../app/embarkation";
import { createFormationPlan, reconcileFormationMotion, sampleFormationMotion } from "../app/formation";
import { applyFormationPose } from "../app/formationScene";
import { evaluateAviationFit } from "../app/gameModel";
import { createAirframe } from "../app/maritimeArt";

const carrier = "fleet-aviation-ship", jet = "deck-multirole-aircraft", rotor = "maritime-mission-helicopter";
const angle = (n: number) => Math.abs(Math.atan2(Math.sin(n), Math.cos(n)));

test("each aircraft departs only from a compatible platform and clears its marked deck", () => {
  for (const item of AIRCRAFT) {
    const vertical = item.kind === "rotary" || item.kind === "uncrewed-vertical";
    const model = createAirframe(item.id, vertical, 0xffffff, false);
    model.geometry.computeBoundingBox();
    const low = model.geometry.boundingBox!.min.y * (item.id.includes("uncrewed") ? .78 : 1);
    for (const platform of PLATFORMS) {
      const plan = planEmbarkation(createFormationPlan({[platform.id]: 1}, {[item.id]: 1}));
      const fits = platform.aviationCapacity > 0 && platform.aviationKinds.includes(item.kind);
      assert.equal(plan.size, Number(fits), item.id + " on " + platform.id);
      if (!fits) continue;
      const launch = plan.get("air:" + item.id + ":0")!;
      assert.equal(launch.hostKey, "surface:" + platform.id + ":0");
      assert.equal(launch.vertical, vertical);
      assert.deepEqual(launch.deck, flightDeck(platform.id));
      const gap = launch.clearance + low * launch.deckScale;
      assert.ok(gap >= 0 && gap < .001, item.id + " touches down");
    }
    model.geometry.dispose();
    model.material.dispose();
  }
  assert.equal(flightDeck("not-an-aircraft-host"), undefined);
});

test("mixed classes, deficits and independent queues exactly reproduce aviation fit", () => {
  const fleet = {[carrier]: 2, "multirole-frigate": 4, "short-deck-aviation-ship": 2, "uncrewed-aviation-ship": 1};
  const wing = Object.fromEntries(AIRCRAFT.map(item => [item.id, 18]));
  const fit = evaluateAviationFit(PLATFORMS, AIRCRAFT, fleet, wing);
  assert.ok(fit.deficit > 0);
  const units = createFormationPlan(fleet, wing);
  const launches = planEmbarkation(units);
  assert.equal(launches.size, fit.supportedAircraft);
  assert.deepEqual([...planEmbarkation([...units].reverse())], [...launches]);
  const groups = new Map(units.map(unit => [unit.key, unit]));
  const queues = new Map<string, number>();
  const assignments: Record<string, Record<string, number>> = Object.fromEntries(AIRCRAFT.map(item => [item.id, {}]));
  for (const [key, launch] of launches) {
    const host = groups.get(launch.hostKey)!, aircraft = groups.get(key)!;
    const count = queues.get(host.key) ?? 0;
    assert.equal(launch.start, 4 * count);
    assert.ok(count < PLATFORMS.find(p => p.id === host.type)!.aviationCapacity);
    queues.set(host.key, count + 1);
    const record = assignments[aircraft.type];
    record[host.type] = (record[host.type] ?? 0) + 1;
  }
  assert.deepEqual(assignments, fit.assignmentsByAircraft);
});

test("ships carry their own airframes through nested roll, heading, heave and changes of scale", () => {
  const parent = new THREE.Group(), ship = new THREE.Group();
  parent.add(ship);
  parent.position.set(2, 1, -3);
  parent.scale.setScalar(.83);
  parent.rotation.y = -.7;
  const up = new THREE.Vector3(0, 1, 0);
  for (const item of [rotor, jet]) {
    const units = createFormationPlan({[carrier]: 1}, {[item]: 2});
    const motion = reconcileFormationMotion(undefined, units, 0);
    const [first, second] = planEmbarkation(units).values();
    const flight = sampleFormationMotion(motion.get(first.aircraftKey)!, 0);
    assert.equal(sampleTakeoff(second, ship, flight, 3.995), null);
    for (const t of [0, .5, 1.44, 2.7]) {
      ship.rotation.set(.12 * Math.cos(t), -.4*t, .04*t, "YZX");
      ship.position.set(2*t, .2*Math.cos(t), -1);
      ship.scale.setScalar(1 - t * .08);
      const pose = sampleTakeoff(first, ship, flight, t)!;
      const local = ship.worldToLocal(new THREE.Vector3(...pose.position));
      const [x, y, z] = first.deck;
      const onDeck = t < 1.45;
      if (onDeck || first.vertical) assert.ok(Math.abs(local.x - x) < 1e-8);
      else assert.ok(local.x > x);
      if (onDeck || !first.vertical) assert.ok(Math.abs(local.y - y - first.clearance) < 1e-8);
      else assert.ok(local.y > y + first.clearance);
      assert.ok(Math.abs(local.z - z) < 1e-8);
      const normal = up.clone().applyEuler(new THREE.Euler(pose.bank, pose.heading, pose.pitch, "YZX"));
      assert.ok(normal.distanceTo(up.clone().transformDirection(ship.matrixWorld)) < 1e-8);
      assert.ok(Math.abs(pose.visualScale - first.deckScale * .83 * ship.scale.x) < 1e-8);
    }
    assert.equal(sampleTakeoff(first, ship, flight, first.duration), flight);
    assert.equal(sampleTakeoff(second, ship, flight, Infinity), flight);
  }
});

test("dense patrols and drill teams blend continuously into each moving slot", () => {
  const host = new THREE.Group();
  for (const drill of ["solo", "chevron", "fan", "wheel", "wave"] as const) {
    const units = createFormationPlan({[carrier]: 1}, {[jet]: drill === "solo" ? 62 : 1}, drill);
    const motion = reconcileFormationMotion(undefined, units, 0);
    const plan = planEmbarkation(units);
    if (drill !== "solo") assert.equal(new Set([...plan.values()].map(l => l.hostKey)).size, 5);
    for (const launch of plan.values()) {
      const speed = drill === "solo" ? 3.5 : 1;
      let last;
      for (let step = 0; step <= 440; step++) {
        const age = launch.start + step / 60;
        const ship = sampleFormationMotion(motion.get(launch.hostKey)!, age / speed);
        applyFormationPose(host, ship);
        const flight = sampleFormationMotion(motion.get(launch.aircraftKey)!, age / speed);
        const sample = sampleTakeoff(launch, host, flight, age, ship, speed)!;
        if (last) {
          assert.ok(angle(sample.heading - last.heading) < .075);
          assert.ok(Math.abs(sample.visualScale - last.visualScale) < .02);
          assert.ok(Math.hypot(...sample.position.map((x, i) => x - last!.position[i])) < .18);
        }
        last = sample;
      }
    }
  }
});

test("the accelerated join reports the derivative of its path and reaches the moving patrol with matching velocity", () => {
  const units = createFormationPlan({[carrier]: 1}, {[jet]: 1});
  const motion = reconcileFormationMotion(undefined, units, 0);
  const host = new THREE.Group();
  const launch = [...planEmbarkation(units).values()][0];
  applyFormationPose(host, sampleFormationMotion(motion.get(launch.hostKey)!, 0));
  for (const speed of [1, 4.5]) {
    const at = (t: number) => sampleTakeoff(launch, host,
      sampleFormationMotion(motion.get(launch.aircraftKey)!, t), t * speed, undefined, speed)!;
    const h = .000001;
    for (const phase of [1.3, 2, 3.1, 3.30, 4, 5.9, 6.8, launch.duration]) {
      const t = phase / speed;
      const a = at(t - h), b = at(t + h), p = at(t);
      for (let axis = 0; axis < 3; axis++) {
        const derivative = (b.position[axis] - a.position[axis]) / (2 * h);
        assert.ok(Math.abs(derivative - p.velocity[axis]) < .00005);
      }
    }
  }
});
