import assert from "node:assert/strict";
import { test } from "node:test";
import * as THREE from "three";
import { createWaveFieldPlan, sampleWaveField, sampleWaveSlope } from "../app/environmentVisuals";
import { addUnderwaterRipples } from "../app/maritimeArt";
import { createHullProbe, refreshWaveNormals, streamOceanHeights, surgeAt, tiltHull } from "../app/oceanMotion";
import { finishVessel, vesselGlowDepth } from "../app/vesselFinish";
import { WakeSurface } from "../app/vesselWash";

const planFor = (seaState: number) => createWaveFieldPlan({
  seed: 151, seaState, storming: seaState > 4, climate: "ocean", precipitation: "none",
  waveHeading: 286, windHeading: 77, windSpeed: 42, currentHeading: 193, currentSpeed: 3.2,
});

test("streamed surface normals preserve every shadow sample on steep, flat and stretched grid cells",()=>{
  const grid=new THREE.PlaneGeometry(85,85,60,60);
  const p=grid.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i);
    if(Math.abs(x)>32)p.setX(i,x*4);
    if(Math.abs(y)>32)p.setY(i,y*4);
  }
  for(const strength of [0,.15,1,3.3]){
    for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(i*3.7)*strength);
    grid.computeVertexNormals();
    const original=grid.attributes.normal.array.slice();
    refreshWaveNormals(grid);
    assert.deepEqual(grid.attributes.normal.array,original);
  }
  grid.dispose();
});

test("single-pass hull sampling matches all three independent water samples, including the bore", () => {
  for (const state of [0, 3, 6, 9]) {
    const plan = planFor(state);
    const sample = createHullProbe(plan);
    for (const t of [0, 3.8, 56.42, 9827]) for (const surge of [undefined, 0, 8.4, 11, 16.7]) {
      for (let i = -20; i <= 20; i++) {
        const x = i * .64, y = Math.cos(i) * 10;
        const actual = sample(x, y, t, surge);
        const rise = (a: number, b: number) => surge === undefined ? 0 : surgeAt(a, b, surge);
        const slope = sampleWaveSlope(plan, x, y, t);
        assert.ok(Math.abs(actual.height - sampleWaveField(plan, x, y, t) - rise(x, y)) < 1e-9);
        assert.ok(Math.abs(actual.x - slope.x - (rise(x + .22, y) - rise(x, y)) / .22) < 1e-9);
        assert.ok(Math.abs(actual.y - slope.y - (rise(x, y + .22) - rise(x, y)) / .22) < 1e-9);
      }
    }
  }
});

test("a wave climbing east pitches an eastbound bow up and rolls a northbound hull toward the west", () => {
  for (const yaw of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
    const pose = new THREE.Euler(0, yaw, 0, "YZX");
    tiltHull(pose, {x: .4, y: 0});
    const bow = new THREE.Vector3(1, 0, 0).applyEuler(pose);
    const beam = new THREE.Vector3(0, 0, 1).applyEuler(pose);
    assert.ok(Math.abs(bow.y - Math.cos(yaw) * Math.sin(.38 * Math.atan(.4))) < 1e-10);
    assert.ok(Math.abs(beam.y - Math.sin(yaw) * Math.sin(.32 * Math.atan(.4))) < 1e-10);
  }
});

function compile(material: THREE.Material, source = THREE.ShaderLib.standard) {
  const shader = { ...source, uniforms: {}, defines: {} } as unknown as Parameters<THREE.Material["onBeforeCompile"]>[0];
  material.onBeforeCompile(shader, {} as THREE.WebGLRenderer);
  return shader;
}

test("water, glow depth, CPU picking and the wake texture share the same displaced surface", () => {
  const plan = planFor(7);
  for (const underwater of [false, true]) for (const surge of [false, true]) {
    const g = new THREE.PlaneGeometry(12, 12, 20, 20);
    const p = g.attributes.position as THREE.BufferAttribute;
    const color = new THREE.Float32BufferAttribute(new Float32Array(p.count * 3), 3);
    g.setAttribute("color", color);
    if (surge) g.setAttribute("surge", new THREE.Float32BufferAttribute(new Float32Array(p.count), 1));
    const mat = new THREE.MeshStandardMaterial({vertexColors: true, depthWrite: !underwater});
    if (underwater) addUnderwaterRipples(mat, plan);
    const mesh = new THREE.Mesh(g, mat);
    const update = streamOceanHeights(mesh, plan, new THREE.Color(0x4488aa), underwater);
    const water = new WakeSurface();
    const height = g.attributes.seaElevation as THREE.BufferAttribute;
    const shader = compile(mat);
    assert.match(shader.vertexShader, /transformed.z=seaElevation/);
    if (underwater) assert.match(shader.vertexShader, /transformed.z=seaElevation;\s*swellPosition = transformed/);
    assert.equal(Boolean(shader.uniforms.oceanBase), underwater && !surge);
    let disposed = false;
    if (!underwater) {
      const depth = mesh.customDepthMaterial!;
      assert.match(compile(depth, THREE.ShaderLib.depth).vertexShader, /transformed.z=seaElevation/);
      depth.addEventListener("dispose", () => { disposed = true; });
    }
    for (const t of [0, 8, 11, 16]) {
      update(t, t);
      water.fit(g);
      const texture = water.heights.value!;
      assert.equal(texture.image.data, height.array);
      const v = texture.version;
      water.fit(g);
      assert.equal(texture.version, v);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i);
        const reference = sampleWaveField(plan, x, y, t) + (surge ? surgeAt(x, y, t) : 0);
        assert.equal(height.getX(i), p.getZ(i));
        assert.ok(Math.abs(p.getZ(i) - reference) < 3e-7);
      }
    }
    assert.equal(p.version, 0);
    assert.equal(height.version, 4);
    assert.equal(color.version, underwater && surge ? 4 : 0);
    water.dispose();
    mat.dispose();
    assert.equal(disposed, !underwater);
    g.dispose();
  }
});

test("paint programs specialize by family and retain local sky and time uniforms", () => {
  const keys = new Set<string>();
  for (const family of ["SHIP", "SUB", "AIR"]) {
    const mat = new THREE.MeshStandardMaterial();
    const sky = mat.userData.marineSky = new THREE.Color(0xe6c3b1);
    finishVessel(mat, false, family === "SUB", family === "SHIP"
      ? { length: 4, beam: .8, deckY: .2, bridgeX: .1, bridgeZ: 0, id: 35 } : undefined);
    const shader = compile(mat);
    assert.deepEqual(shader.defines, {["MARINE_" + family]: 1});
    assert.equal(shader.uniforms.marineSky.value, sky);
    assert.equal(shader.uniforms.marineTime, mat.userData.causticClock);
    // Reflections must be evaluated in the regular opaque pass, before
    // fog and colour conversion, without adding a scene texture per ship.
    const fragment = shader.fragmentShader;
    const base = THREE.ShaderLib.standard.fragmentShader;
    assert.deepEqual(fragment.match(/uniform\s+sampler\w+\s+\w+/g), base.match(/uniform\s+sampler\w+\s+\w+/g));
    const reflection = fragment.indexOf("reflect(");
    const opaque = fragment.indexOf("#include <opaque_fragment>");
    assert.ok(reflection > fragment.indexOf("void main()") && reflection < opaque);
    assert.ok(fragment.indexOf("#include <fog_fragment>") > opaque);
    const coat=fragment.indexOf("outgoingLight=crystalCoat(");
    assert.ok(coat>reflection && coat<opaque);
    assert.ok(coat<fragment.indexOf("vec2 numerals="));
    assert.ok(coat<fragment.indexOf("vec3 emblem="));
    assert.match(fragment,/dot\(directionalLights\[0\]\.direction,reflected\)/);
    assert.match(fragment,/fwidth\(reflectedY.*cut\)/);
    assert.equal(mat.transparent,false);
    assert.equal(mat.depthWrite,true);
    assert.match(fragment.slice(0, reflection), /fwidth\(/);
    keys.add(mat.customProgramCacheKey());
    const depth = vesselGlowDepth(mat)!;
    assert.equal(vesselGlowDepth(mat), depth);
    assert.equal(depth.colorWrite, false);
    const depthShader = compile(depth, THREE.ShaderLib.depth);
    if (family !== "SUB") {
      assert.equal(depthShader.uniforms.marineTime, shader.uniforms.marineTime);
      assert.equal(depthShader.uniforms.bridge, shader.uniforms.bridge);
      assert.deepEqual(depthShader.defines, shader.defines);
      assert.match(depthShader.vertexShader, /finishId/);
    }
    assert.doesNotMatch(depthShader.fragmentShader, /finishKind|crystalCoat/);
    let disposed = false;
    depth.addEventListener("dispose", () => { disposed = true; });
    mat.dispose();
    assert.ok(disposed);
  }
  assert.equal(keys.size, 3);
});
