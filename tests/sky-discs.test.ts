import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createLowPolyMoon, createLowPolySun } from "../app/skyDiscs";
import { getCelestialProminence } from "../app/viewModel";

function disc(body: "moon" | "sun") {
  return getCelestialProminence({ body, viewLayer: "stars", supportedAircraftCount: 0, aboveHorizon: true });
}

function shader(node: THREE.Object3D) {
  assert.ok(node instanceof THREE.Mesh);
  assert.ok(node.material instanceof THREE.ShaderMaterial);
  return node.material;
}

test("the Sun has twelve shared corners, with starlight admitted through the outer facets only", () => {
  for (const viewLayer of ["stars", "sky", "air", "surface", "subsurface"] as const) {
    const plan = getCelestialProminence({body:"sun", viewLayer, aboveHorizon:true,
      supportedAircraftCount:0, subsurfaceTransmission:true});
    const group = createLowPolySun("dawn", plan, false, "light");
    const [halo, core] = group.children as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>[];
    const radius = core.material.uniforms.uRadius.value;
    const extent = plan.haloRadius / plan.bodyRadius;
    const rim = (mesh: typeof halo, r: number) => {
      const p = mesh.geometry.getAttribute("position");
      const points = new Set<string>();
      for (let i=0; i<p.count; i++) {
        const x = p.getX(i), y = p.getY(i);
        if (Math.abs(Math.hypot(x,y)-r)<1e-5) points.add([x,y].join(","));
        if (mesh === halo) assert.ok(Math.hypot(x,y) >= radius-1e-5);
      }
      return points;
    };
    assert.equal(rim(core,radius).size,12);
    assert.deepEqual(rim(halo,radius),rim(core,radius));
    assert.equal(rim(halo,extent*radius).size,12);
    assert.equal(halo.material.transparent,true);
    assert.equal(core.material.transparent,false);
    assert.equal(halo.material.uniforms.uExtent.value,extent);
    if (viewLayer==="stars") {
      const diameter = extent*radius / (plan.distance*Math.tan(THREE.MathUtils.degToRad(21)));
      assert.ok(diameter > .90 && diameter < .92, "the halo should nearly fill the standard chart vertically");
    }
    for (const mesh of [halo,core]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
  }
});

test("the solar surface and corona respect one presentation clock and remain behind the weather", () => {
  const day = createLowPolySun("day", disc("sun"), false);
  const dusk = createLowPolySun("dusk", disc("sun"), false);
  for (const sun of [day, dusk]) {
    const [corona, disc] = sun.children;
    assert.ok(corona.renderOrder < disc.renderOrder);
    assert.equal(shader(corona).depthWrite, false);
    assert.equal(shader(disc).depthWrite, true);
    sun.userData.clock.value = 50;
    for (const child of sun.children) {
      assert.equal(shader(child).uniforms.uClock.value, 50);
      assert.equal(shader(child).depthTest, true);
    }
  }
  assert.notEqual(shader(day.children[1]).uniforms.uTwilight.value, shader(dusk.children[1]).uniforms.uTwilight.value);
});

test("the lunar phase survives pole-on, off-axis and refracted sightlines", () => {
  const submerged = getCelestialProminence({
    body: "moon", viewLayer: "subsurface", supportedAircraftCount: 0, aboveHorizon: true, subsurfaceTransmission: true,
  });
  const sun = new THREE.Vector3(.86, -.46, .17).normalize();
  for (const ray of [new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(-.5, .69, .63).normalize()]) {
    for (const view of [disc("moon"), submerged]) {
      const moon = createLowPolyMoon(ray, sun, "dark", view, false);
      const [halo, rock] = moon.children;
      const incoming: THREE.Vector3 = shader(rock).uniforms.uSun.value;
      assert.ok(Math.abs(incoming.length() - 1) < 1e-12);
      assert.ok(Math.abs(incoming.z + ray.dot(sun)) < 1e-12);
      assert.equal(shader(halo).uniforms.uSun.value, incoming);
      if (view === submerged) assert.equal(shader(rock).uniforms.uRadius.value, submerged.bodyRadius);
    }
  }
});
