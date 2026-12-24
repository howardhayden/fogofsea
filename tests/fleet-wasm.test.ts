import assert from "node:assert/strict";
import test from "node:test";
import { AIRCRAFT, PLATFORMS } from "../app/catalog";
import { createFormationPlan, fitPortableFormationClearance, type FormationUnit } from "../app/formation";
import { tryFleetClearance } from "../app/fleetClearance";
import { webEngine } from "../app/webEngine";

function roster(count: number) {
  const fleet = Object.fromEntries(PLATFORMS.map(u => [u.id, count]));
  const wing = Object.fromEntries(AIRCRAFT.map(u => [u.id, count]));
  const uncrewed = new Set(AIRCRAFT.filter(u => u.kind.startsWith("uncrewed")).map(u => u.id));
  // Reconstruct original envelopes directly. Dividing a fitted radius by its
  // visual scale can round differently from the original input.
  return createFormationPlan(fleet, wing).map(u => ({
    ...u, visualScale: 1,
    clearanceRadius: u.role === "aviation-core" ? 2.6 : u.domain === "subsurface" ? 1.3
      : u.domain === "surface" ? 1.7 : uncrewed.has(u.type) ? 0.88 : 1.1,
  }));
}

function compare(actual: FormationUnit[]) {
  const expected = actual.map(u => ({ ...u }));
  fitPortableFormationClearance(expected);
  assert.equal(tryFleetClearance(actual), true);
  assert.deepEqual(actual, expected);
}

test("large mixed formations match portable clearance exactly through scratch reuse and memory growth", () => {
  assert.ok(webEngine && typeof webEngine.fleet_clearance === "function");
  for (const count of [3, 99, 6, 23]) {
    const units = roster(count);
    compare(units);
    const visited = webEngine.fleet_clearance(units.length);
    assert.ok(visited >= units.length && visited < 100 * units.length);
    if (count === 99) webEngine.memory.grow(0);
  }
});

test("clearance keeps true and near ties, including different radii and coincident centers", () => {
  const units = roster(3).slice(0, 65);
  const center = units[0];
  center.position = [0, 0, 0];
  center.clearanceRadius = 1;
  for (let i = 1; i <= 3; i++) {
    units[i].clearanceRadius = i;
    units[i].position = [0, 0, 0];
  }
  units[1].position = [1 + Number.EPSILON, 0, 0];
  units[2].position = [0, -1.5, 0];
  units[3].position = [0, 0, 2];
  units[4].position = units[5].position = [11, 2, 1];
  compare(units);
  assert.equal(center.visualScale, 1.5 / (3 * 1.08));
  assert.equal(units[4].visualScale, 0);
  assert.equal(units[5].visualScale, 0);
});

test("short rosters, tie overflow and invalid kernel inputs leave all scales intact for fallback", () => {
  assert.ok(webEngine && typeof webEngine.fleet_clearance === "function" && typeof webEngine.fleet_capacity === "function");
  const units = roster(3);
  assert.equal(tryFleetClearance(units.slice(0, 64)), false);
  assert.equal(webEngine.fleet_clearance(-1), 0);
  assert.equal(webEngine.fleet_clearance(webEngine.fleet_capacity() + 1), 0);
  units.at(-1)!.position = [NaN, 1, 1];
  assert.equal(tryFleetClearance(units), false);
  for (const unit of units.slice(-14)) unit.position = [14, 4, -9];
  assert.equal(tryFleetClearance(units), false);
  assert.ok(units.every(u => u.visualScale === 1));
  fitPortableFormationClearance(units);
  assert.ok(units.slice(-14).every(u => u.visualScale === 0));
});

// Optional like-for-like CPU benchmark, including the Wasm data transfer
// and final browser math. No host-dependent timing gate or displayed FPS claim.
if (process.env.FOS_BENCH_FLEET === "1") test("mixed fleet clearance timings", t => {
  for (const count of [3, 24, 99]) {
    const units = roster(count);
    const iterations = Math.ceil(40_000 / units.length);
    const order: Array<(units: FormationUnit[]) => boolean | void> = [tryFleetClearance, fitPortableFormationClearance];
    const timings = new Map(order.map(path => [path, [] as number[]]));
    for (let round = 0; round < 8; round++) {
      for (const path of order) {
        const start = performance.now();
        for (let i = 0; i < iterations; i++) {
          for (const unit of units) unit.visualScale = 1;
          if (path(units) === false) throw new Error("unexpected fallback");
        }
        if (round) timings.get(path)!.push((performance.now() - start) / iterations);
      }
      order.reverse();
    }
    for (const [path, samples] of timings) {
      const median = samples.sort((a, b) => a - b)[3];
      t.diagnostic([units.length, path.name, median.toFixed(4), "ms per plan"].join(" "));
    }
  }
});
