import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { attachDreamEmission, createDreamEmissionProfile, dreamSourceVisible } from "../app/dreamEmission";
import { createFormationEffects, updateFormationEffects } from "../app/formationEffects";
import { createSurfaceHull, createSternWake, fitWakeToWater, createAirframe } from "../app/maritimeArt";
import { createSeaLife, updateSeaLife } from "../app/seaLifeBehavior";
import { WakeSurface, wakeSurfaces } from "../app/vesselWash";
import { createWildlifeAvatar } from "../app/wildlifeAvatar";
import { createWildlifePlan, wildlifeForView } from "../app/wildlife";

function prepare(scene: THREE.Scene, camera: THREE.PerspectiveCamera, shadows?: boolean) {
  scene.updateMatrixWorld();
  camera.updateMatrixWorld();
  // WebGLRenderer invokes this after scene transforms but before culling.
  scene.onBeforeRender({shadowMap: {enabled: shadows}} as THREE.WebGLRenderer, scene, camera, {} as THREE.BufferGeometry, {} as THREE.Material, {} as THREE.Group);
}

function assertPrefix(attribute: THREE.BufferAttribute | THREE.InterleavedBufferAttribute | THREE.InterleavedBuffer, components: number) {
  assert.ok(attribute instanceof THREE.BufferAttribute || attribute instanceof THREE.InterleavedBuffer);
  assert.ok(components < attribute.array.length);
  assert.deepEqual(attribute.updateRanges, components ? [{start: 0, count: components}] : []);
}

test("a shadow-only hull is absent from both eye passes and returns for the light camera", () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.z = 10;
  const members = [-45, 1, 2].map((x, i) => {
    const group = new THREE.Group();
    group.visible = i !== 2;
    const type = "multirole-frigate";
    const hull = createSurfaceHull(false, false, 0x8a9fa5, false, type, scene);
    hull.castShadow = true;
    group.position.x = x;
    group.add(hull);
    scene.add(group);
    return {group, type, key: String(i), domain: "surface" as const};
  });
  const effects = createFormationEffects(scene, members);
  prepare(scene, camera, false);
  const batch = scene.getObjectByName("formation-instances-hull-and-wheelhouse") as THREE.InstancedMesh;
  assert.equal(batch.count, 1);
  assert.equal(batch.instanceMatrix.array[12], 1);
  assertPrefix(batch.instanceMatrix, 16);
  prepare(scene, camera, true);
  assert.equal(batch.count, 1);
  assertPrefix(batch.instanceMatrix, 32);
  const args = [{} as THREE.WebGLRenderer, scene, camera, camera, batch.geometry, new THREE.MeshDepthMaterial(), new THREE.Group()] as const;
  batch.onBeforeShadow(...args);
  assert.equal(batch.count, 2);
  assert.equal(batch.instanceMatrix.array[28], -45);
  batch.onAfterShadow(...args);
  assert.equal(batch.count, 1);
  camera.position.x = 30;
  prepare(scene, camera, true);
  assert.ok(batch.visible);
  assert.equal(batch.count, 0);
  assertPrefix(batch.instanceMatrix, 32);
  batch.onBeforeShadow(...args);
  assert.equal(batch.count, 2);
  batch.onAfterShadow(...args);
  prepare(scene, camera, false);
  assert.equal(batch.visible, false);
  assertPrefix(batch.instanceMatrix, 0);
  effects.dispose();
});

test("an offscreen hull casts into the current sun map only when it intersects that map", () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, .1, 90);
  camera.position.z = 6;
  const sun = new THREE.DirectionalLight(0xffffff);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {left:-3,right:3,top:3,bottom:-3,near:1,far:50});
  sun.shadow.camera.updateProjectionMatrix();
  sun.position.set(12,0,20);
  sun.target.position.set(12,0,0);
  scene.add(sun,sun.target);
  const type = "multirole-frigate";
  const members = [0,12,24].map((x,i) => {
    const group = new THREE.Group();
    const hull = createSurfaceHull(false,false,0x8a9fa5,false,type,scene);
    hull.castShadow=true;
    group.add(hull);
    group.position.x=x;
    scene.add(group);
    return {group,type,key:String(i),domain:"surface" as const};
  });
  const effects=createFormationEffects(scene,members);
  const batch=scene.getObjectByName("formation-instances-hull-and-wheelhouse") as THREE.InstancedMesh;
  const args=[{} as THREE.WebGLRenderer,scene,camera,sun.shadow.camera,batch.geometry,new THREE.MeshDepthMaterial(),new THREE.Group()] as const;
  for(const x of [12,24]) {
    sun.position.x=sun.target.position.x=x;
    effects.batches.invalidate();
    prepare(scene,camera,true);
    assert.equal(batch.count,1);
    assertPrefix(batch.instanceMatrix,32);
    batch.onBeforeShadow(...args);
    assert.equal(batch.count,2);
    assert.equal(batch.instanceMatrix.array[28],x);
    batch.onAfterShadow(...args);
    assert.equal(batch.count,1);
  }
  effects.dispose();
});

test("ring ranges replace unconsumed writes and reuse their descriptor after upload", () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 10;
  const units = [0, 1, 2].map(i => {
    const group = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1), new THREE.MeshBasicMaterial());
    group.add(ring);
    group.userData.ring = ring;
    scene.add(group);
    return {group, key: String(i), type: "air-independent-submarine", domain: "subsurface" as const};
  });
  const runtime = createFormationEffects(scene, units);
  const batch = scene.getObjectByName("formation-rings") as THREE.InstancedMesh;
  const alpha = batch.geometry.getAttribute("ringAlpha") as THREE.InstancedBufferAttribute;
  const frame = (count: number) => {
    units.forEach(({group}, i) => { group.visible = i < count; });
    runtime.batches.invalidate();
    prepare(scene, camera);
  };
  frame(2);
  const first = alpha.updateRanges[0];
  assertPrefix(alpha, 2);
  for (let i = 0; i < 12; i++) frame(i % 2 ? 1 : 2);
  assertPrefix(batch.instanceMatrix, 16);
  assertPrefix(alpha, 1);
  alpha.clearUpdateRanges();
  frame(2);
  assert.equal(alpha.updateRanges[0], first);
  assertPrefix(alpha, 2);
  frame(3);
  assert.deepEqual(alpha.updateRanges, [], "full buffers use direct uploads");
  const version = alpha.version;
  frame(0);
  assert.equal(alpha.version, version);
  runtime.dispose();
});

test("wake texture follows the shared elevation buffer, its version and replacement", () => {
  const water = new THREE.PlaneGeometry(30, 20, 3, 2);
  const surface = new WakeSurface();
  const elevations = new THREE.BufferAttribute(new Float32Array(12), 1);
  water.setAttribute("seaElevation", elevations);
  surface.fit(water);
  const texture = surface.heights.value!;
  assert.equal(texture.image.data, elevations.array);
  assert.equal(texture.version, 1);
  water.getAttribute("position").needsUpdate = true;
  surface.fit(water);
  assert.equal(texture.version, 1);
  elevations.setX(2, 0.625);
  elevations.needsUpdate = true;
  surface.fit(water);
  surface.fit(water);
  assert.equal(texture.version, 2);
  const replacement = elevations.clone();
  water.setAttribute("seaElevation", replacement);
  surface.fit(water);
  assert.equal(surface.heights.value!.image.data, replacement.array);
  surface.dispose();
});

test("mixed fleets share one water grid and moving strips preserve separate color, opacity and topology", () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 2, 0.1, 100);
  camera.position.z = 20;
  const units = Array.from({length: 8}, (_, i) => {
    const group = new THREE.Group();
    const wake = createSternWake(i % 2 ? 1 : 1.6, false);
    group.position.set(i - 4, 0, -i);
    group.userData.wake = wake;
    group.add(wake);
    scene.add(group);
    return {group, wake, type: i % 2 ? "multirole-frigate" : "fleet-aviation-ship", domain: "surface" as const, key: String(i)};
  });
  const effects = createFormationEffects(scene, units);
  assert.ok(wakeSurfaces.has(units[0].wake));
  assert.equal(wakeSurfaces.get(units[0].wake), wakeSurfaces.get(units[1].wake));
  const moving = new Map(units.map(unit => [unit.key, {moving: true, motionStrength: 1}]));
  updateFormationEffects(effects, 0, false, moving);
  for (const {group} of units) group.position.x += 0.2;
  updateFormationEffects(effects, 0.15, false, moving);
  prepare(scene, camera);
  const batch = scene.getObjectByName("formation-travel-strips") as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  assert.ok(batch.visible && batch.material.forceSinglePass && batch.material.fog && !batch.material.depthWrite);
  assert.equal(batch.geometry.drawRange.count, 48);
  const colors = batch.geometry.getAttribute("color") as THREE.BufferAttribute;
  const positions = batch.geometry.getAttribute("position") as THREE.InterleavedBufferAttribute;
  const fades = batch.geometry.getAttribute("trailOpacity") as THREE.InterleavedBufferAttribute;
  assert.equal(positions.data, fades.data);
  assertPrefix(positions.data, 32 * 4);
  assert.equal(colors.version,0,"a uniform formation retains its paint in the initial buffer");
  assertPrefix(batch.geometry.index!, 48);
  for (let i = 0; i < units.length; i++) {
    const source = effects.units[7-i].trail!;
    assert.equal(source.layers.mask, 0);
    for(let j=0;j<4;j++) {
      const slot=i*4+j;
      assert.equal(fades.getX(slot), Math.fround(source.material.opacity));
      assert.equal(colors.getX(slot), Math.fround(source.material.color.r));
      assert.equal(colors.getY(slot), Math.fround(source.material.color.g));
      assert.equal(colors.getZ(slot), Math.fround(source.material.color.b));
      const point=source.geometry.getAttribute("position");
      assert.equal(positions.getX(slot),point.getX(j));
      assert.equal(positions.getY(slot),point.getY(j));
      assert.equal(positions.getZ(slot),point.getZ(j));
    }
    const indices = batch.geometry.index!.array.slice(i*6, i*6+6);
    assert.ok(indices.every(v => v >= i*4 && v < i*4 + 4));
  }
  const indexVersion=batch.geometry.index!.version;
  updateFormationEffects(effects,.155,false,moving);
  prepare(scene,camera);
  assert.equal(batch.geometry.index!.version,indexVersion,"wave and opacity changes do not alter strip topology");
  assert.equal(colors.version,0,"a changing fade alone does not upload the tint");
  effects.units[0].trail!.material.color.setHex(0x8244ab);
  units[3].group.visible = false;
  updateFormationEffects(effects, 0.16, false, moving);
  prepare(scene, camera);
  assert.equal(batch.geometry.drawRange.count, 42);
  assertPrefix(positions.data, 28 * 4);
  assertPrefix(colors, 28 * 3);
  assert.equal(colors.getX(27),Math.fround(effects.units[0].trail!.material.color.r));
  assertPrefix(batch.geometry.index!, 42);
  updateFormationEffects(effects, 0.17, true, moving);
  prepare(scene, camera);
  assert.equal(batch.visible, false);
  assertPrefix(positions.data, 0);
  assertPrefix(colors, 0);
  assertPrefix(batch.geometry.index!, 0);
  effects.dispose();
  assert.ok(effects.units.every(unit => unit.trail!.layers.mask === 1));
  assert.equal(batch.parent, null);
});

test("model prototypes are isolated by scene, livery and pose", () => {
  const scene = new THREE.Scene();
  const model = (owner: THREE.Scene, night = false) => createAirframe("deck-multirole-aircraft", false, 0x91b6af, night, owner);
  const first = model(scene);
  first.scale.setScalar(0.78);
  const second = model(scene);
  assert.equal(first.geometry, second.geometry);
  assert.equal(first.material, second.material);
  assert.equal(second.scale.x, 1);
  assert.notEqual(second.material, model(scene, true).material);
  assert.notEqual(second.geometry, model(new THREE.Scene()).geometry);
});

test("a crowded formation reuses draws across color and depth while preserving glow, light sectors and per-unit visibility", () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 2, 0.1, 100);
  camera.position.z = 14;
  const previous = scene.onBeforeRender;
  const members = Array.from({ length: 16 }, (_, i) => {
    const type = "multirole-frigate";
    const group = new THREE.Group();
    const hull = createSurfaceHull(false, false, 0x8a9fa5, true, type, scene);
    hull.castShadow = hull.receiveShadow = true;
    const wake = createSternWake(1, true);
    group.add(hull, wake);
    group.userData.wake = wake;
    group.position.set(i - 8, 0.16, 0);
    group.rotation.y = i * 0.21;
    group.scale.setScalar(0.47);
    scene.add(group);
    attachDreamEmission(group, createDreamEmissionProfile(i, "night", "ship"));
    return { key: String(i), type, group, hull, wake, domain: "surface" as const };
  });
  const water = new THREE.PlaneGeometry(60, 60, 8, 8);
  const runtime = createFormationEffects(scene, members, { navigationLights: true });
  const samples = new Map(members.map((u) => [u.key, { moving: false, motionStrength: 0 }]));
  const frame = (elapsed: number) => {
    updateFormationEffects(runtime, elapsed, false, samples);
    for (const member of members) fitWakeToWater(member.wake, water);
    prepare(scene, camera);
  };
  frame(2);
  const ship = scene.getObjectByName("formation-instances-hull-and-wheelhouse") as THREE.InstancedMesh;
  const wash = scene.getObjectByName("formation-wash") as THREE.InstancedMesh;
  const lamps = scene.children.find(
    (o) => o instanceof THREE.Points && o.geometry instanceof THREE.InstancedBufferGeometry,
  ) as THREE.Points<THREE.InstancedBufferGeometry>;
  assert.ok(ship && wash && lamps);
  assert.ok(ship.castShadow && ship.receiveShadow);
  assert.equal(ship.count, 16);
  assert.equal(wash.count, 16);
  assert.equal(lamps.geometry.instanceCount, 16);
  const surface = wakeSurfaces.get(members[0].wake)!;
  const texture = surface.heights.value!;
  assert.equal(texture.version, 1);
  const matrix = new THREE.Matrix4();
  for (const [i, member] of members.entries()) {
    assert.ok(dreamSourceVisible(member.hull));
    assert.equal(member.hull.layers.mask, 0);
    assert.equal(member.group.userData.dreamEmission.parts[0].mesh, member.hull);
    ship.getMatrixAt(i, matrix);
    assert.deepEqual(matrix.elements, member.hull.matrixWorld.elements.map(Math.fround));
    const axes = lamps.geometry.getAttribute("lampFrame").array;
    assert.deepEqual([...axes.slice(i * 16, i * 16 + 16)], matrix.elements);
  }
  const version = ship.instanceMatrix.version;
  prepare(scene, camera);
  assert.equal(ship.instanceMatrix.version, version);
  const steady=[ship.instanceMatrix,wash.instanceMatrix,wash.instanceColor!,
    wash.geometry.getAttribute("washPower"),lamps.geometry.getAttribute("lampFrame")] as THREE.BufferAttribute[];
  const versions=steady.map(stream=>stream.version);
  const stream=wash.geometry.getAttribute("stream") as THREE.BufferAttribute;
  const flowVersion=stream.version;
  frame(2.2);
  assert.deepEqual(steady.map(stream=>stream.version),versions,"stable per-instance data should stay resident while clocks advance");
  assert.ok(stream.version>flowVersion,"the wake clock still advances");
  members[10].group.position.y+=.14;
  frame(2.5);
  assert.equal(ship.instanceMatrix.version,version+1);
  assert.equal(ship.instanceMatrix.array[10*16+13],Math.fround(members[10].group.position.y));
  assert.equal(wash.instanceColor!.version,versions[2]);
  members[0].group.visible = false;
  members[1].group.position.x = 200;
  members[15].group.visible = false;
  const positions = water.getAttribute("position");
  positions.setZ(10, 0.625);
  positions.needsUpdate = true;
  frame(3);
  assert.equal(ship.count, 14, "an offscreen shadow caster stays in the shadow pass");
  assert.equal(wash.count, 13);
  assert.equal(lamps.geometry.instanceCount, 13);
  assertPrefix(ship.instanceMatrix, 14 * 16);
  assertPrefix(wash.instanceMatrix, 13 * 16);
  assertPrefix(wash.instanceColor!, 13 * 3);
  assertPrefix(wash.geometry.getAttribute("stream"), 13 * 4);
  assertPrefix(wash.geometry.getAttribute("washPower"), 13);
  assertPrefix(lamps.geometry.getAttribute("lampFrame"), 13 * 16);
  assert.equal(texture.version, 2, "one height upload per changed sea mesh");
  assert.equal((texture.image.data as Float32Array)[10], 0.625);
  assert.equal(members[0].hull.material.userData.causticClock.value, 3);
  runtime.dispose();
  assert.equal(scene.onBeforeRender, previous);
  assert.equal(members[0].hull.layers.mask, 1);
  assert.equal(wakeSurfaces.get(members[0].wake), undefined);
  assert.equal(surface.heights.value, null);
  assert.equal(ship.parent, null);
});

test("school joints stay individually animated in four instanced draws with outward-facing fins", () => {
  const scene = new THREE.Scene();
  const school = createSeaLife({ key: "reef-shelf", schoolCount: 32, solitaryCount: 0, seabedY: -8, depthLabel: "shelf" }, 13, 0x7da8aa);
  scene.add(...school);
  const camera = new THREE.PerspectiveCamera(55, 2, 0.01, 100);
  camera.position.z = 30;
  const runtime = createFormationEffects(scene, []);
  updateSeaLife(school, 4, false);
  prepare(scene, camera);
  const batches = scene.children.filter((o) => o instanceof THREE.InstancedMesh);
  assert.equal(batches.length, 4);
  for (const batch of batches) {
    assert.equal(batch.count, 32);
    const matrix = new THREE.Matrix4();
    batch.getMatrixAt(0, matrix);
    assert.ok(matrix.determinant() > 0);
  }
  runtime.dispose();
});

test("wildlife shares painted geometry but retains independent animated joints and raycast boxes", () => {
  const scene = new THREE.Scene();
  const plan = createWildlifePlan({
    seed: 719,
    regionId: "austral-research-corridor",
    climate: "antarctic",
    season: "summer",
    time: "day",
    clouds: "clear",
    precipitation: "none",
    storming: false,
    windSpeed: 9,
    seaState: 2,
    visibility: 11,
  });
  const penguin = wildlifeForView(plan, "surface").find((member) => member.kind === "penguin")!;
  const first = createWildlifeAvatar(penguin, "dark", scene);
  const second = createWildlifeAvatar(penguin, "dark", scene);
  assert.notEqual(first.userData.rig.torso, second.userData.rig.torso);
  assert.equal(first.userData.contactGeometry[0].mesh.geometry, second.userData.contactGeometry[0].mesh.geometry);
  first.userData.rig.head.rotation.x = 0.28;
  assert.equal(Math.abs(second.userData.rig.head.rotation.x), 0);
  first.position.set(0, 0, 0);
  first.updateMatrixWorld();
  const target = first.getObjectByName("wildlife-hit-target")!;
  const ray = new THREE.Raycaster(new THREE.Vector3(0, 0, 4), new THREE.Vector3(0, 0, -1));
  assert.ok(ray.intersectObject(target).length > 0);
});
