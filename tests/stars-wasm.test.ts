import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createStarPlacements } from "../app/viewModel";
import { createStarfield, createStarfieldPlan } from "../app/starfield";
import { StarfieldCulling } from "../app/starfieldCulling";
import { STAR_ATMOSPHERE_DEFAULTS } from "../app/starAtmosphere";
import { webEngine } from "../app/webEngine";

function pair(seed: number, count = 15_360, decorated = true) {
  const full = createStarfieldPlan({ seed, theme: "dark", placements: createStarPlacements(seed, 3072), visibleCount: 3072 });
  const plan = { ...full, stars: full.stars.slice(0, count) };
  const make = () => createStarfield(new THREE.Scene(), plan, decorated ? STAR_ATMOSPHERE_DEFAULTS : undefined).starBatches[0];
  const rust = make();
  const reference = make();
  // Match the production shader's small-quad radius. Exercise the actual
  // production culler against an independently selected portable path.
  const fallback = new StarfieldCulling(reference.mesh, .34, false);
  assert.equal(rust.culling.usesRust, count >= 512);
  assert.equal(fallback.usesRust, false);
  const attributes = (mesh: THREE.InstancedMesh) => [
    mesh.instanceMatrix, mesh.instanceColor!,
    ...["aTwinkleProfile", "aShiftProfile", "aBaseAlpha", ...(decorated ? ["aAtmosphereProfile"] : [])]
      .map(name => mesh.geometry.getAttribute(name) as THREE.InstancedBufferAttribute),
  ];
  return {
    rust: rust.culling, fallback,
    check(camera: THREE.PerspectiveCamera, advance: boolean) {
      assert.equal(rust.culling.prepare(camera), fallback.prepare(camera));
      const actual = attributes(rust.mesh);
      const expected = attributes(reference.mesh);
      for (const [i, attribute] of actual.entries()) {
        assert.equal(attribute.version, expected[i].version);
        assert.deepEqual(attribute.updateRanges, expected[i].updateRanges);
        // Compare bytes, including offscreen tails left by earlier GPU uploads.
        const bytes = (a: THREE.BufferAttribute) => new Uint8Array(a.array.buffer, a.array.byteOffset, a.array.byteLength);
        assert.deepEqual(bytes(attribute), bytes(expected[i]));
        if (advance) {
          attribute.clearUpdateRanges();
          expected[i].clearUpdateRanges();
        }
      }
    },
    dispose() {
      for (const { mesh, material } of [rust, reference]) {
        mesh.dispose(); mesh.geometry.dispose(); material.dispose();
      }
    },
  };
}

test("Rust star selection preserves all native attributes across camera changes and shared scratch reuse", () => {
  assert.ok(webEngine);
  const fields = [pair(57), pair(61, 4097, false), pair(63, 511, false)];
  const camera = new THREE.PerspectiveCamera(42, 1.6, .1, 450);
  try {
    for (let i = 0; i < 16; i++) {
      camera.rotation.set(Math.sin(i), i * .7, i * .13);
      camera.aspect = i % 3 === 0 ? .48 : 1.6;
      camera.fov = i % 2 === 0 ? 25 : 95;
      camera.far = i === 6 ? 1 : 450;
      camera.updateProjectionMatrix();
      if (i === 8) camera.projectionMatrix.elements[0] = NaN;
      // Even a zero-page grow can invalidate typed views without changing
      // addresses. The next pass must repopulate the active workspace.
      if (i === 9) (webEngine.memory as WebAssembly.Memory).grow(0);
      for (const field of fields) {
        field.check(camera, (i % 3) !== 0);
        field.check(camera, false);
      }
    }
  } finally {
    for (const field of fields) field.dispose();
  }
});

// Optional CPU-only comparison. A screen rate cannot be inferred from this.
if (process.env.FOS_BENCH_STARS === "1") test("1,000 moving cameras with both star selectors", (t) => {
  const field = pair(0xbabe);
  const camera = new THREE.PerspectiveCamera(42, 1.6, .1, 450);
  const order = [field.rust, field.fallback];
  try {
    for (let round = 0; round < 6; round++) {
      const totals = [];
      for (const selector of order) {
        const start = performance.now();
        let total = 0;
        for (let i = 0; i < 1000; i++) {
          camera.rotation.set(Math.sin(i * .009) * 1.2, i * .032, .03);
          total += selector.prepare(camera);
        }
        totals.push(total);
        t.diagnostic([round, selector.usesRust ? "Rust" : "JS", performance.now() - start, total].join(" "));
      }
      assert.equal(totals[0], totals[1]);
      order.reverse();
    }
  } finally { field.dispose(); }
});
