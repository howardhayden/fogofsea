import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createPackIce, PACK_ICE_LIMITS } from "../app/polarIce";
import { convectiveDeck } from "../app/convectiveDeck";
import { nightSkyExposure } from "../app/nightSkyPaint";
import { daylightCanopyColor, skyCanopyColors } from "../app/skyAtmosphere";

const sun = new THREE.Vector3(1, .08, 0).normalize();

test("the complete ice field fits one indexed draw with closed, finite surfaces", () => {
  const mesh = createPackIce(731, 99, sun, true);
  const { geometry, material } = mesh;
  assert.equal(mesh.children.length, 0);
  assert.equal(geometry.groups.length, 0);
  const positions = geometry.getAttribute("position");
  const surface = geometry.getAttribute("aSurface");
  const indices = geometry.getIndex();
  assert.ok(indices);
  assert.ok(positions.count > 0 && positions.count <= PACK_ICE_LIMITS.vertices);
  assert.ok(indices.count / 3 <= PACK_ICE_LIMITS.triangles);
  assert.equal(surface.count, positions.count);
  assert.ok(surface.array.every(value => value >= 0 && value <= 1));
  assert.ok(positions.array.every(Number.isFinite));
  for (let i = 0; i < positions.count; ++i) {
    assert.ok(Math.hypot(positions.getX(i), positions.getZ(i)) > 20, "keep the local water clear");
  }
  const edges = new Map<number, number>();
  for (let i = 0; i < indices.count; i += 3) {
    for (let j = 0; j < 3; ++j) {
      const a = indices.getX(i + j), b = indices.getX(i + (j + 1) % 3);
      assert.ok(a < positions.count && b < positions.count && a !== b);
      const key = Math.min(a, b) * positions.count + Math.max(a, b);
      edges.set(key, (edges.get(key) ?? 0) + 1);
    }
  }
  assert.ok([...edges.values()].every(count => count === 2), "no open seams");
  geometry.dispose();
  material.dispose();
});

test("the arch has an opening through the ice between two walls and a roof", () => {
  const mesh = createPackIce(731, 1, sun, false);
  const hit = (bearing: number, y: number) => {
    const ray = new THREE.Raycaster(new THREE.Vector3(0,y,0),
      new THREE.Vector3(Math.sin(bearing),0,-Math.cos(bearing)), 30, 55);
    return ray.intersectObject(mesh).length > 0;
  };
  assert.ok(hit(-1.21, .6) && hit(-1.01, .6));
  assert.equal(hit(-1.12, .6), false);
  assert.ok(hit(-1.12, 3.3));
  mesh.geometry.dispose();
  mesh.material.dispose();
});

test("changing the light preserves the seeded ice and keeps the ephemeris unchanged", () => {
  const original = sun.clone();
  const day = createPackIce(42, 5, sun, false);
  const night = createPackIce(42, 5, sun, true);
  assert.deepEqual(original, sun);
  assert.deepEqual(day.geometry.getAttribute("position").array, night.geometry.getAttribute("position").array);
  assert.notDeepEqual(day.material.uniforms.uWhite.value, night.material.uniforms.uWhite.value);
  for (const mesh of [day, night]) {
    mesh.geometry.dispose();
    mesh.material.dispose();
  }
});

test("the weather volume reuses its CPU field across scenes with independent GPU lifetimes", () => {
  const first = convectiveDeck(), second = convectiveDeck();
  assert.notEqual(first, second);
  assert.equal(first.image.data, second.image.data);
  first.dispose();
  assert.equal(second.format, THREE.RGFormat);
  const pixels = second.image.data;
  assert.ok(pixels instanceof Uint8Array && pixels.byteLength < 1024 * 1024);
  assert.ok(pixels.some(v => v > 224) && pixels.some(v => v < 24));
  second.dispose();
});

test("a pink twilight belt sits above Earth's shadow and aurorae retain the night panorama", () => {
  const anchors = skyCanopyColors([0x211f40,0x594d74,0x966f80], "dark", "dusk", .004);
  const paint = daylightCanopyColor("dark", "dusk", .004, anchors, sun);
  const shadow = paint(new THREE.Color(), -1, 0, 0);
  const belt = paint(new THREE.Color(), -Math.sqrt(1-.135**2), .135, 0);
  assert.ok(shadow.b > shadow.r && belt.r > shadow.r * 2);
  assert.ok(nightSkyExposure("sky", true) > 0);
  assert.ok(nightSkyExposure("sky", true) < nightSkyExposure("sky", false));
  assert.equal(nightSkyExposure("stars", true), 1);
});
