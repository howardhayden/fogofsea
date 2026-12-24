import test from "node:test";
import assert from "node:assert/strict";
import { sculptPlant } from "../app/benthicPlants";

const kinds = ["kelp", "sugar", "grass", "wrack", "red", "halimeda"] as const;

test("plant stands keep their scale, substrate and sway through both geometry levels", () => {
  for (const kind of kinds) for (const seed of [0, 71, 595, 75813]) {
    const close = sculptPlant(kind, seed, true);
    const far = sculptPlant(kind, seed, false);
    for (const geometry of [close, far]) {
      const { position, normal, color, flex } = geometry.attributes;
      assert.equal(position.count % 3, 0);
      assert.equal(position.count, normal.count);
      assert.equal(position.count, color.count);
      assert.equal(position.count, flex.count);
      geometry.computeBoundingBox();
      assert.equal(geometry.boundingBox!.min.y, 0);
      assert.equal(geometry.boundingBox!.max.y, 1);
      assert.ok(geometry.boundingSphere!.radius < 1.5);
      for (let i = 0; i < position.count; i++) {
        const normalLength = Math.hypot(normal.getX(i), normal.getY(i), normal.getZ(i));
        assert.ok(Math.abs(1 - normalLength) < .000001, kind);
        // Root and tip deformation remain identical at a given height.
        assert.ok(Math.abs(position.getY(i) ** 1.5 - flex.getX(i)) < .000001, kind);
      }
      assert.ok(color.array.every(value => value >= 0 && value <= 1), kind);
    }
    assert.ok(close.attributes.position.count <= 900 * 3);
    assert.ok(far.attributes.position.count <= 90 * 3);
    assert.ok(close.attributes.position.count > 3 * far.attributes.position.count);
    close.dispose();
    far.dispose();
  }
});

test("frond shapes and palettes are stable for a location and vary between neighbouring stands", () => {
  for (const kind of kinds) {
    const first = sculptPlant(kind, 592, true);
    const repeat = sculptPlant(kind, 592, true);
    const next = sculptPlant(kind, 591, true);
    for (const field of ["position", "color"]) {
      assert.deepEqual(first.attributes[field].array, repeat.attributes[field].array);
      assert.notDeepEqual(first.attributes[field].array, next.attributes[field].array);
    }
    first.dispose();
    repeat.dispose();
    next.dispose();
  }
});
