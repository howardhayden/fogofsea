import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createAirframe, createRotor, createSubmersibleHull, createSurfaceHull } from "../app/maritimeArt";

test("fleet models retain a single opaque painted mesh per rigid body", () => {
  const hull = 0x8a9fa5;
  const airframe = 0x91b6af;
  const models = [
    createSurfaceHull(true, false, hull, false), createSurfaceHull(false, true, hull, false),
    createSurfaceHull(false, false, hull, true), createSubmersibleHull(false, false),
    createSubmersibleHull(true, true), createAirframe("deck-multirole-aircraft", false, airframe, false),
    createAirframe("fixed-wing-surveillance-aircraft", false, airframe, true),
    createAirframe("maritime-mission-helicopter", true, airframe, false), createRotor(),
  ];
  for (const model of models) {
    const { geometry, material } = model;
    assert.equal(geometry.groups.length, 0, model.name);
    assert.equal(model.children.length, 0, model.name);
    assert.ok(material instanceof THREE.MeshStandardMaterial && material.vertexColors && !material.transparent, model.name);
    const positions = geometry.getAttribute("position");
    const colors = geometry.getAttribute("color");
    assert.equal(positions.count, colors.count, model.name);
    assert.ok(positions.count / 3 <= 512, model.name);
    assert.ok(positions.array.every(Number.isFinite) && colors.array.every(Number.isFinite), model.name);
    geometry.computeBoundingSphere();
    assert.ok(geometry.boundingSphere && geometry.boundingSphere.radius > 0, model.name);
    geometry.dispose();
    material.dispose();
  }
});
