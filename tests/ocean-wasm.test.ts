import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import * as THREE from "three";
import { createWaveFieldPlan, sampleWaveField } from "../app/environmentVisuals";
import { oceanMotion, refreshWaveNormals } from "../app/oceanMotion";
import { createOceanSpectrum, stageOceanSpectrum } from "../app/oceanSpectrum";
import { webEngine } from "../app/webEngine";

function surface(segments: number, seaState: number, surge: boolean) {
  const plan = createWaveFieldPlan({
    seed: 21 + seaState, seaState, storming: seaState > 4, climate: "ocean", precipitation: "none",
    waveHeading: 203, windHeading: 30, windSpeed: 47, currentHeading: 90, currentSpeed: 3.2,
  });
  const make = (rust: boolean) => {
    const g = new THREE.PlaneGeometry(85, 85, segments, segments);
    const p = g.attributes.position;
    const detail = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      if (Math.abs(x) > 32) p.setX(i, x * 3);
      detail[i] = Math.min(1, (42.5 - Math.abs(x)) / 6);
    }
    g.setAttribute("waveDetail", new THREE.BufferAttribute(detail, 1));
    g.setAttribute("seaElevation", new THREE.BufferAttribute(new Float32Array(p.count), 1));
    if (surge) {
      g.setAttribute("surge", new THREE.BufferAttribute(new Float32Array(p.count), 1));
      g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(3 * p.count), 3));
    }
    return { g, move: oceanMotion(g, plan, new THREE.Color(0x4499aa), surge, rust) };
  };
  const wasm = make(true), js = make(false);
  return (t: number) => {
    wasm.move(t, t % 24);
    js.move(t, t % 24);
    refreshWaveNormals(wasm.g);
    js.g.computeVertexNormals();
    for (const key of Object.keys(js.g.attributes)) {
      const a = wasm.g.attributes[key], b = js.g.attributes[key];
      assert.deepEqual(a.array, b.array, key);
      assert.notEqual(a.array.buffer, webEngine?.memory.buffer);
    }
    if (!surge) {
      const p = wasm.g.attributes.position;
      const i = Math.floor(p.count / 2);
      assert.ok(Math.abs(sampleWaveField(plan, p.getX(i), p.getY(i), t) - p.getZ(i)) < 1e-7);
    }
  };
}

test("water displacement, surface color and area-weighted normals survive cache reuse and memory growth", () => {
  assert.ok(webEngine);
  const scenes = [surface(60, 7, false), surface(30, 0, false), surface(60, 9, true),
    surface(30, 2, true), surface(22, 5, false), surface(64, 6, true)];
  for (const draw of scenes) draw(0);
  // grow(0) still detaches old non-shared memory views.
  webEngine.memory.grow(0);
  for (const t of [0.1, 8, 11, 18.7, 390.35, 9800]) for (const draw of scenes) draw(t);
});

test("the Rust wind spectrum resumes across overlapping preparations and reproduces the original tile", () => {
  assert.ok(webEngine);
  const pending = stageOceanSpectrum();
  assert.equal(pending.next().done, false);
  const synchronous = createOceanSpectrum();
  let resumed = pending.next();
  while (!resumed.done) resumed = pending.next();
  const pixels = synchronous.image.data;
  assert.ok(pixels instanceof Uint8Array);
  assert.equal(resumed.value.image.data, pixels);
  assert.notEqual(pixels.buffer, webEngine.memory.buffer);
  // Pre-port 256 x 256 tile with 64 harmonics, including the original
  // Float32 accumulation order and 8-bit normalization of each channel.
  assert.equal(createHash("sha256").update(pixels).digest("hex"),
    "59bd06564e2d62969c1a0d9fcce0d1ad1b42d107a135fd496e5941d3f8ef61df");
  synchronous.dispose();
  resumed.value.dispose();
});

test("the ocean ABI rejects invalid dimensions and out-of-range triangle indices", () => {
  assert.ok(webEngine);
  const api = webEngine as unknown as Record<string, (...args: number[]) => number>;
  assert.equal(api.ocean_buffer(8, 0), 0);
  assert.equal(api.ocean_begin(4, 8), 0);
  assert.equal(api.ocean_begin(3, 4097), 0);
  assert.equal(api.ocean_begin(0, -1), 0);
  assert.equal(api.ocean_normals(4097, 3), 0);
  assert.equal(api.ocean_normals(1, 2), 0);
  const index = new Uint32Array(webEngine.memory.buffer, api.ocean_buffer(5, 0), 3);
  index.set([0, 1, 3]);
  assert.equal(api.ocean_normals(3, 3), 0);
});
