import assert from "node:assert/strict";
import { test } from "node:test";
import * as THREE from "three";
import { fleetTransforms, frameGain, idleResource, prepareSceneTransforms } from "../app/sceneLifetime";

test("reusing a portrait cancels retirement, leaving it releases storage once", t => {
  t.mock.timers.enable({apis: ["setTimeout"]});
  let allocations = 0, disposals = 0;
  const lens = idleResource(() => ({id: ++allocations, dispose() { ++disposals; }}), 2500);
  lens.idle();
  assert.equal(allocations, 0);
  const first = lens.acquire();
  lens.idle();
  t.mock.timers.tick(2400);
  assert.equal(lens.acquire(), first);
  t.mock.timers.tick(2500);
  assert.equal(disposals, 0);
  lens.idle();
  t.mock.timers.tick(2000);
  lens.idle();
  t.mock.timers.tick(500);
  assert.equal(disposals, 1);
  assert.notEqual(lens.acquire(), first);
  lens.idle();
  lens.dispose();
  lens.dispose();
  t.mock.timers.tick(5000);
  assert.equal(disposals, 2);
  assert.equal(lens.acquire().id, 3);
  lens.dispose();
});

test("depth and color share world matrices, including animated rigs and manual transforms", () => {
  const scene = new THREE.Scene(), reference = new THREE.Scene();
  const ship = new THREE.Group(), deck = new THREE.Object3D();
  deck.matrixAutoUpdate = false;
  deck.matrix.makeTranslation(3, 1, .4);
  ship.add(deck);
  scene.add(ship);
  reference.add(ship.clone());
  let updates = 0;
  const update = ship.updateMatrixWorld.bind(ship);
  ship.updateMatrixWorld = force => { updates++; update(force); };
  for (let i = 0; i < 12; i++) {
    scene.position.y = reference.position.y = i * .3;
    ship.rotation.z = reference.children[0].rotation.z = i * .1;
    prepareSceneTransforms(scene);
    for (let pass = 0; pass < 2; pass++) {
      // Use the same update condition as Three.WebGLRenderer.render.
      if (scene.matrixWorldAutoUpdate) scene.updateMatrixWorld();
      reference.updateMatrixWorld();
      assert.deepEqual(deck.matrixWorld.elements, reference.children[0].children[0].matrixWorld.elements);
    }
    assert.equal(updates, i + 1);
    assert.equal(deck.matrixAutoUpdate, false);
  }
});

test("published fleet transforms match Three for heave, moving rotors and scaled hulls",()=>{
  const scene=new THREE.Scene(),reference=new THREE.Scene();
  const ship=new THREE.Group(),hull=new THREE.Mesh(),rotor=new THREE.Mesh(),drone=new THREE.Mesh();
  for(const part of [hull,rotor,drone])part.geometry.userData.fleetPart=true;
  drone.scale.setScalar(.78);
  rotor.position.y=.24;
  ship.add(hull,rotor,drone);
  scene.add(ship);
  const twin=ship.clone();
  reference.add(twin);
  ship.userData.rotor=rotor;
  const published=fleetTransforms(scene,[ship]);
  for(let i=0;i<20;i++){
    scene.rotation.y=reference.rotation.y=i*.1;
    published.begin();
    ship.position.set(i/3,Math.sin(i)*.08,7);
    ship.rotation.set(.03,i*.3,-.06,"YZX");
    ship.scale.setScalar(1/(1+i*.02));
    twin.position.copy(ship.position);
    twin.quaternion.copy(ship.quaternion);
    twin.scale.copy(ship.scale);
    rotor.rotation.y=twin.children[1].rotation.y=i*1.5;
    published.publish(ship);
    ship.updateWorldMatrix(true,false);
    reference.updateMatrixWorld();
    assert.deepEqual(ship.matrixWorld.elements,twin.matrixWorld.elements);
    prepareSceneTransforms(scene);
    for(let k=0;k<3;k++)assert.deepEqual(ship.children[k].matrixWorld.elements,twin.children[k].matrixWorld.elements);
  }
});

test("vessel heading, position and orbit damping preserve elapsed time through 240 Hz", () => {
  for (const gain of [.16, .18, .34]) {
    const expected = (1 - gain) ** 30;
    for (const hz of [30, 60, 90, 120, 144, 240]) {
      let remaining = 1;
      for (let i = 0; i < hz / 2; i++) remaining *= 1 - frameGain(gain, 1 / hz);
      assert.ok(Math.abs(remaining - expected) < 1e-12);
    }
    assert.equal(frameGain(gain, 0), 0);
    const jitter = [.007, .014, .004, .075].reduce((remaining, dt) => remaining * (1 - frameGain(gain, dt)), 1);
    assert.ok(Math.abs(jitter - (1 - gain) ** 6) < 1e-12);
  }
});
