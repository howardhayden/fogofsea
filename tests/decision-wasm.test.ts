import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import test from "node:test";
import {
  activateMatrixForDifficulty, createScenarioMatrix, estimateResolutionMatrix, isResolutionMatrix,
  type ResolutionMatrixInput,
} from "../app/scenarioMatrix";
import { webEngine } from "../app/webEngine";

// Captured with the original TypeScript resolver from 1b8ca59. This includes
// all intermediate f64 values and the serialized field order, not only wins.
test("Rust replays 1,728 web resolutions across all difficulties byte for byte", () => {
  assert.equal(typeof webEngine?.decision_resolve, "function");
  const digest = createHash("sha256");
  const scales = new Set<string>();
  const draws = new Set<number>();
  for (let id = 1; id <= 96; id++) {
    const source = createScenarioMatrix({
      exerciseId: id, climate: "ocean", regionId: "pelagic-island-arc", season: "autumn",
      adversaryCount: id % 4,
    });
    scales.add(source.forceScale);
    for (const difficulty of ["guided", "standard", "challenge"] as const) {
      const matrix = activateMatrixForDifficulty(source, difficulty);
      for (let turn = 1; turn <= 6; turn++) {
        const k = id * 6 + turn;
        const input: ResolutionMatrixInput = {
          turn,
          contactQuality: (k * 17) % 101,
          taskFit: (k % 100) + 0.5,
          environmentFit: 100 - (k % 101),
          coordinationFit: (k % 7) / 6 * 100,
          sustainment: turn % 2 === 0 ? 100 : 0,
          componentWeights: turn === 1 ? undefined : {
            contact: Number.EPSILON,
            task: 100,
            environment: k / 7,
            coordination: 1 / k,
            sustainment: 3.14,
          },
        };
        const result = estimateResolutionMatrix(matrix, input);
        assert.ok(isResolutionMatrix(result));
        draws.add(result.ultimate.draw);
        digest.update(JSON.stringify(result));
      }
    }
  }
  assert.equal(scales.size, 5);
  assert.equal(draws.size, 100);
  assert.equal(digest.digest("hex"), "e12a7327b9d692bc0f690abfdf0eaf43315defd9d494442fc7d13cb96090bfa0");
});

test("the Rust matrix preserves the original decimal threshold around percentage ties", () => {
  const matrix = activateMatrixForDifficulty({
    ...createScenarioMatrix({ exerciseId: 7, climate: "arctic", regionId: "ice-edge", season: "winter" }),
    forceScale: "medium",
  }, "standard");
  for (const delta of [-5.1e-11, -5e-11, -4.9e-11, -1e-14, 0, 1e-14, 4.9e-11]) {
    // Average 42 and 43 with a controlled offset, then check both outer bins
    // against the independent decimal-based verifier used on saved reports.
    const result = estimateResolutionMatrix(matrix, {
      turn: 3, contactQuality: 42, taskFit: 42, environmentFit: 43, coordinationFit: 43, sustainment: 43,
      componentWeights: {
        contact: 0.25 - delta, task: 0.25, environment: 0.25 + delta, coordination: 0.125, sustainment: 0.125,
      },
    });
    assert.ok(isResolutionMatrix(result));
    if (delta < -5e-11) assert.equal(result.ultimate.committedChance, 42);
    if (delta > -5e-11) assert.equal(result.ultimate.committedChance, 43);
  }
});

test("invalid ABI inputs cannot produce a fresh result or alter earlier history", () => {
  const kernel = webEngine?.decision_resolve;
  assert.equal(typeof kernel, "function");
  if (typeof kernel !== "function") throw new Error("Missing decision kernel");
  const matrix = activateMatrixForDifficulty(createScenarioMatrix({
    exerciseId: 411, climate: "arctic", regionId: "ice-edge", season: "winter",
  }), "challenge");
  const input = { turn: 1, contactQuality: 45, taskFit: 55, environmentFit: 65, coordinationFit: 75, sustainment: 85 };
  const slot = kernel(12, 34, 56, 78, 90, 1, 1, 2, 3, 4, 0, 0, 55);
  assert.ok(slot > 0);
  // A working but unused export must not satisfy the integration check.
  const output = new Float64Array(webEngine!.memory.buffer, slot, 55);
  output.fill(NaN);
  const report = estimateResolutionMatrix(matrix, input);
  assert.ok(output.every(Number.isFinite));
  assert.equal(output[50], report.ultimate.committedChance);
  const first = structuredClone(report);
  for (const w of [0, NaN, Infinity, Number.MIN_VALUE, 100.1]) {
    assert.equal(kernel(12, 34, 56, 78, 90, 1, w, 2, 3, 4, 0, 0, 55), 0);
  }
  for (const draw of [0, -1, 1.75, 101, NaN]) {
    assert.equal(kernel(12, 34, 56, 78, 90, 1, 1, 2, 3, 4, 0, 0, draw), 0);
  }
  // Another subsystem can grow the shared memory and detach cached views.
  webEngine!.memory.grow(0);
  assert.notDeepEqual(estimateResolutionMatrix(matrix, { ...input, turn: 2, taskFit: 95 }), first);
  assert.deepEqual(report, first);
  assert.deepEqual(estimateResolutionMatrix(matrix, input), first);
});

test("a browser without Wasm produces the same six weighted reports", () => {
  const matrix = activateMatrixForDifficulty(createScenarioMatrix({
    exerciseId: 308, climate: "ocean", regionId: "pelagic-island-arc", season: "autumn",
  }), "standard");
  const inputs = Array.from({ length: 6 }, (_, i) => ({
    turn: i + 1, contactQuality: 12 + i, taskFit: 82, environmentFit: 57.5, coordinationFit: 23, sustainment: 65,
    componentWeights: { contact: 1 + i, task: 2, environment: 3, coordination: 4, sustainment: 5 },
  }));
  const portable = execFileSync(process.execPath, [
    "--import", "tsx", "--input-type=module", "-e",
    'import { readFileSync } from "node:fs";' +
    'globalThis.WebAssembly = undefined;' +
    'const { estimateResolutionMatrix } = await import("./app/scenarioMatrix.ts");' +
    'const {matrix, inputs} = JSON.parse(readFileSync(0, "utf8"));' +
    'process.stdout.write(JSON.stringify(inputs.map(input => estimateResolutionMatrix(matrix, input))));',
  ], {
    cwd: new URL("../", import.meta.url), timeout: 10_000,
    input: JSON.stringify({ matrix, inputs }), encoding: "utf8",
  });
  assert.equal(JSON.stringify(inputs.map((input) => estimateResolutionMatrix(matrix, input))), portable);
});
