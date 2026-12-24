import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { AIRCRAFT, PLATFORMS } from "../app/catalog";
import { createFormationEffects, updateFormationEffects } from "../app/formationEffects";
import { createAirframe, createSubmersibleHull, createSurfaceHull } from "../app/maritimeArt";
import { demonstrationLight, positionLights, type SignalPlan } from "../app/navigationLights";
import { whistlePitches, type WhistleId } from "../app/navigationAudio";

function sectors(plan: SignalPlan) {
  const { lights } = positionLights(plan, true);
  const sector = lights.geometry.getAttribute("sector");
  const colors = lights.geometry.getAttribute("color");
  const positions = lights.geometry.getAttribute("position");
  assert.equal(positions.count, plan.lamps.length);
  assert.equal(lights.material.depthWrite, false);
  assert.ok(lights.material.depthTest && lights.material.fog);
  assert.ok(colors.getX(0) > colors.getY(0) && colors.getY(1) > colors.getX(1));
  assert.ok(positions.getZ(0) < 0 && positions.getZ(1) > 0);
  const visible = (degrees: number) => {
    const theta = (degrees * Math.PI) / 180;
    return plan.lamps
      .filter(
        (_, i) =>
          sector.getW(i) === 0 &&
          theta >= sector.getX(i) - 1e-6 &&
          theta <= sector.getY(i) + 1e-6 &&
          (!sector.getZ(i) || Math.abs(theta) > sector.getZ(i) + 1e-6),
      )
      .map((lamp) => lamp.kind);
  };
  lights.geometry.dispose();
  lights.material.dispose();
  return visible;
}

test("each underway surface class has steady directional lights with two ordered mastheads", () => {
  for (const { id } of PLATFORMS) {
    if (id.includes("submarine")) {
      const model = createSubmersibleHull(id.startsWith("long"), true);
      assert.equal(model.userData.navigationPlan, undefined);
      assert.ok(!Object.hasOwn(whistlePitches, id));
      continue;
    }
    const model = createSurfaceHull(id.includes("aviation"), /support|tender/.test(id), 0x8a9fa5, true, id);
    assert.ok(Object.hasOwn(whistlePitches, id));
    assert.ok(model.geometry.getAttribute("position").count <= 1536);
    const plan = model.userData.navigationPlan as SignalPlan;
    assert.ok(!plan.flying);
    const [fore, aft] = plan.lamps.filter((l) => l.kind === "masthead");
    assert.ok(fore.point[0] > aft.point[0] && fore.point[1] < aft.point[1]);
    assert.equal(fore.point[2], 0);
    assert.equal(aft.point[2], 0);
    const visible = sectors(plan);
    assert.deepEqual(visible(0), ["port", "starboard", "masthead", "masthead"]);
    assert.deepEqual(visible(-112.49), ["port", "masthead", "masthead"]);
    assert.deepEqual(visible(112.49), ["starboard", "masthead", "masthead"]);
    for (const bearing of [112.51, -112.51, 180, -180]) assert.deepEqual(visible(bearing), ["aft"]);
    model.geometry.dispose();
    model.material.dispose();
  }
});

test("aircraft and rotorcraft share 110-degree side and 140-degree tail sectors", () => {
  for (const { id, kind } of AIRCRAFT) {
    const frame = createAirframe(id, kind === "rotary" || kind === "uncrewed-vertical", 0x91b6af, true);
    const plan = frame.userData.navigationPlan as SignalPlan;
    assert.ok(plan.flying);
    const visible = sectors(plan);
    assert.deepEqual(visible(-109.99), ["port"]);
    assert.deepEqual(visible(109.99), ["starboard"]);
    assert.deepEqual(visible(0), ["port", "starboard"]);
    assert.deepEqual(visible(110.01), ["aft"]);
    assert.deepEqual(visible(-110.01), ["aft"]);
    assert.ok(plan.lamps.some((l) => l.kind === "beacon"));
    frame.geometry.dispose();
    frame.material.dispose();
  }
});

test("an aircraft beacon flashes once a second and holds still in reduced motion", () => {
  const group = new THREE.Group();
  group.add(createAirframe("maritime-mission-helicopter", true, 0xaaccdd, true));
  const unit = { group, key: "a", type: "maritime-mission-helicopter", domain: "air" as const };
  const scene = new THREE.Scene();
  scene.add(group);
  const effects = createFormationEffects(scene, [unit], { navigationLights: true });
  const light = effects.units[0].navigation!;
  const samples = new Map([[unit.key, { moving: true, motionStrength: 1 }]]);
  for (const t of [0, 0.5, 1, 1.5]) {
    updateFormationEffects(effects, t, false, samples);
    assert.equal(light.beacon.value, Number(Number.isInteger(t)));
    assert.ok(light.lights.visible);
    updateFormationEffects(effects, t, true, samples);
    assert.equal(light.beacon.value, 1);
  }
  group.visible = false;
  updateFormationEffects(effects, 2, false, samples);
  assert.equal(light.lights.visible, false);
  effects.dispose();
});

test("maneuver flashes follow the four short whistle patterns and ignore fog demonstrations", () => {
  const target = new EventTarget();
  let now = 0;
  const light = demonstrationLight(target, () => now);
  function fire(id: WhistleId | null, reason = "playing") {
    target.dispatchEvent(new CustomEvent("sea-whistle-state", { detail: { id, reason } }));
  }
  for (const [id, count] of [
    ["starboard", 1],
    ["port", 2],
    ["astern", 3],
    ["doubt", 5],
    ["making-way", 0],
    ["stopped", 0],
  ] as const) {
    now = 0;
    fire(id);
    let lit = false,
      flashes = 0;
    for (let t = 0; t <= 140; t++) {
      now = t * 0.05;
      if (light.active() && !lit) flashes++;
      lit = light.active();
    }
    assert.equal(flashes, count, id);
  }
  fire("port");
  now += 0.1;
  assert.ok(light.active());
  fire(null, "ended");
  assert.ok(!light.active());
  light.dispose();
  fire("starboard");
  now += 0.1;
  assert.ok(!light.active());
});
