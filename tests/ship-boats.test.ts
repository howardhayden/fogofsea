import assert from "node:assert/strict";
import { test } from "node:test";
import * as THREE from "three";
import { createDeckWatch } from "../app/deckWatch";
import { createFormationPlan } from "../app/formation";
import { boatName, boatSurfaceHeight, createShipBoats } from "../app/shipBoats";

function fixture(fleet: Record<string,number>) {
  const scene=new THREE.Scene();
  const ships=createFormationPlan(fleet,{}).map(unit=>{
    const ship=new THREE.Group();
    ship.userData.formationUnit=unit;
    ship.position.fromArray(unit.position);
    ship.scale.setScalar(unit.visualScale);
    ship.rotation.set(.01,unit.heading,.04,"YZX");
    scene.add(ship);
    return ship;
  });
  const batches=()=>scene.children.filter((m):m is THREE.InstancedMesh=>m instanceof THREE.InstancedMesh);
  const batch=(name:string)=>batches().find(m=>m.name==="ship-boat-"+name)!;
  return {scene,ships,batch,batches};
}

function instance(mesh:THREE.InstancedMesh,i=0) {
  const matrix=new THREE.Matrix4();
  mesh.getMatrixAt(i,matrix);
  return matrix;
}

test("embarked equipment belongs to surface hulls and leaves independent submarines alone",()=>{
  const {scene,ships,batches}=fixture({"air-independent-submarine":3,"long-endurance-submarine":2});
  const boats=createShipBoats(scene,ships,()=>0);
  boats.update(4,4,false);
  assert.equal(boats.focus(),null);
  assert.equal(batches().length,0);
  assert.equal(boatName("multirole-frigate"),"Ship’s boat");
  assert.equal(boatName("undersea-systems-tender"),"Inspection sub");
  assert.equal(boatName("expeditionary-aviation-dock"),"Landing craft");
  assert.equal(boatName("autonomous-mine-support-ship"),"Survey launch");
});

test("low-poly boats batch by design with a shared davit and foam draw",()=>{
  const {scene,ships,batch,batches}=fixture({
    "undersea-systems-tender":2,"expeditionary-aviation-dock":3,"autonomous-mine-support-ship":4,
    "multirole-frigate":18,"fleet-aviation-ship":3,"long-endurance-submarine":5,
  });
  let probes=0;
  const boats=createShipBoats(scene,ships,()=>{probes++;return 0;});
  assert.equal(probes,0);
  assert.equal(batches().length,7);
  assert.equal(batch("bubbles").visible,false);
  assert.equal(batch("wash").visible,false);
  assert.equal(batch("davits").count,4*30);
  for (const [name,count] of Object.entries({inspection:2,landing:3,survey:4,rescue:21})) {
    const group=batch(name);
    assert.equal(group.count,count);
    assert.equal(group.userData.dreamEmissionExcluded,true);
    assert.ok(group.geometry.index!.count/3<500);
    assert.ok((group.material as THREE.MeshStandardMaterial).flatShading);
    assert.equal(group.geometry.attributes.color.count,group.geometry.attributes.position.count);
    assert.ok(group.geometry.attributes.normal.array.every(Number.isFinite));
  }
  boats.update(5,5,false);
  assert.equal(batch("wash").count,30);
  assert.equal(probes,30*3);
  boats.update(21,21,false);
  assert.equal(batch("wash").visible,false);
  assert.equal(probes,30*3);
});

test("both repeated hosts recover the same boats into their own transformed side galleries",()=>{
  const {scene,ships,batch}=fixture({"multirole-frigate":2});
  ships[0].position.set(3,.21,-4);
  ships[1].position.set(-5,.26,2);
  ships[0].rotation.set(.03,-1.2,.12,"YZX");
  ships[1].rotation.set(-.07,2,-.04,"YZX");
  ships[0].scale.setScalar(.63);
  const boats=createShipBoats(scene,ships,()=>0);
  const saved=ships.map((host,i)=>{
    const world=new THREE.Vector3().setFromMatrixPosition(instance(batch("rescue"),i));
    const local=host.worldToLocal(world.clone());
    assert.ok(Math.abs(local.x+.54)<1e-5);
    assert.ok(local.z>.335 && local.z<.41);
    assert.ok(local.y>-.035 && local.y<.07);
    return instance(batch("rescue"),i);
  });
  boats.update(.23,.23,false);
  assert.ok(!instance(batch("rescue")).equals(saved[0]));
  assert.ok(instance(batch("rescue"),1).equals(saved[1]));
  boats.update(17.2,17.2,false);
  for (let i=0;i<ships.length;i++) assert.ok(instance(batch("rescue"),i).equals(saved[i]));
  ships[0].position.x+=2;
  boats.update(18,null,false);
  assert.ok(Math.abs(boats.focus()!.x-saved[0].elements[12]-2)<1e-5);
  for (const ship of ships) ship.visible=false;
  boats.update(19,null,false);
  assert.equal(boats.focus(),null);
  assert.equal(batch("davits").visible,false);
});

test("a landing craft traces a continuous heading and follows the animated water through recovery",()=>{
  const {scene,ships,batch}=fixture({"expeditionary-aviation-dock":1});
  const sea=(x:number,z:number,t:number)=>.08*Math.sin(x+z+.41*t);
  const boats=createShipBoats(scene,ships,sea);
  const forward=new THREE.Vector3(1,0,0);
  const rest=boats.focus()!.clone();
  let last=rest.clone(), direction=forward.clone().transformDirection(instance(batch("landing")));
  let farthest=0;
  for (let i=1;i<=960;i++) {
    const t=i/60;
    boats.update(t,t,false);
    const p=boats.focus()!;
    farthest=Math.max(farthest,p.distanceTo(rest));
    assert.ok(p.distanceTo(last)<.04);
    const next=forward.clone().transformDirection(instance(batch("landing")));
    assert.ok(next.dot(direction)>.99);
    if (t>=2.5 && t<=13.5) assert.ok(Math.abs(p.y-sea(p.x,p.z,t))<1e-7);
    last=p.clone();
    direction=next;
  }
  assert.ok(farthest>1.3);
  assert.ok(boats.focus()!.distanceTo(rest)<1e-7);
});

test("inspection pod dives and recovers, with a steady deployed pose for reduced motion",()=>{
  const {scene,ships,batch}=fixture({"undersea-systems-tender":1});
  const boats=createShipBoats(scene,ships,(_,__,time)=>.001*time);
  boats.update(8,8,false);
  assert.ok(boats.focus()!.y<-.22);
  assert.equal(batch("wash").count,0);
  const bubbles=new THREE.Vector3().setFromMatrixPosition(instance(batch("bubbles")));
  assert.equal(batch("bubbles").count,1);
  assert.ok(Math.abs(bubbles.x-boats.focus()!.x)<1e-6);
  assert.ok(Math.abs(bubbles.z-boats.focus()!.z)<1e-6);
  assert.ok(Math.abs(bubbles.y-.020)<1e-6);
  boats.update(12,12,false);
  assert.ok(Math.abs(boats.focus()!.y-.012)<1e-7);
  assert.equal(batch("bubbles").visible,false);
  boats.update(36,0,true);
  const still=instance(batch("inspection"));
  assert.equal(boats.focus()!.y,0);
  boats.update(97,16,true);
  assert.ok(instance(batch("inspection")).equals(still));
  boats.update(97,null,true);
  assert.ok(!instance(batch("inspection")).equals(still));
});

test("both triangles of each displaced water cell supply the actual launch height",()=>{
  const sea=new THREE.PlaneGeometry(2,2,1,1);
  const p=sea.getAttribute("position");
  const height=boatSurfaceHeight(sea);
  p.setZ(0,1);p.setZ(1,3);p.setZ(2,5);p.setZ(3,10);
  assert.equal(height(-.5,-.5),2.5);
  assert.equal(height(.5,.5),7);
  assert.equal(height(0,0),4);
  p.setZ(3,8);
  assert.equal(height(.5,.5),6);
  assert.equal(height(1,1),8);
  sea.dispose();
});

test("bow, stern and both sides stay tangent to a sloping sea through a full turn",()=>{
  const {scene,ships,batch}=fixture({"multirole-frigate":1});
  const water=(x:number,z:number)=>.14*x-.16*z+.075;
  const boats=createShipBoats(scene,ships,water);
  for (let i=0; i<=22; i++) {
    const t=2.5+i*.5;
    boats.update(t,t,false);
    const m=instance(batch("rescue"));
    for (const [dx,dz] of [[.48,0],[-.42,0],[0,-.18],[0,.18]]) {
      const point=new THREE.Vector3(dx,0,dz).applyMatrix4(m);
      assert.ok(Math.abs(point.y-water(point.x,point.z))<1e-6);
    }
  }
});

test("visibility compacts the instance upload without losing the focus or reusing stale ranges",()=>{
  const {scene,ships,batch,batches}=fixture({"multirole-frigate":72});
  ships.forEach((s,i)=>{s.position.set(i===71?0:100,.16,0);s.scale.setScalar(1);});
  const boats=createShipBoats(scene,ships,()=>0);
  const camera=new THREE.PerspectiveCamera(50,1,.05,30);
  camera.position.z=6;
  camera.updateMatrixWorld();
  for (let i=0;i<2;i++) {
    boats.update(i,null,false);
    const last=instance(batch("rescue"),71);
    boats.cull(camera);
    assert.equal(batch("rescue").count,1);
    assert.equal(batch("davits").count,4);
    assert.ok(instance(batch("rescue")).equals(last));
    assert.deepEqual(batch("rescue").instanceMatrix.updateRanges,[{start:0,count:16}]);
    assert.deepEqual(batch("davits").instanceMatrix.updateRanges,[{start:0,count:64}]);
    assert.ok(boats.focus()!.x>90);
    assert.equal(boats.subjects.filter(s=>s.visible).length,1);
    assert.equal(boats.subjects[71].visible,true);
    assert.ok(boats.track(boats.subjects[0].id)!.point.x>90);
  }
  camera.position.x=50;
  camera.updateMatrixWorld();
  boats.update(3,null,false);boats.cull(camera);
  assert.ok(batches().every(mesh=>!mesh.visible && !mesh.instanceMatrix.updateRanges.length));
  camera.position.x=100;
  camera.updateMatrixWorld();
  boats.update(5,5,false);boats.cull(camera);
  assert.equal(batch("rescue").count,71);
  assert.equal(batch("wash").count,71);
  assert.equal(boats.subjects[71].visible,false);
  assert.equal(boats.subjects.filter(s=>s.visible).length,71);
});

test("stowed, deployed and recovering riders stay on clear deck boards in the same boat frame as the camera",()=>{
  const {scene,ships,batch}=fixture({
    "multirole-frigate":2,"expeditionary-aviation-dock":1,
    "autonomous-mine-support-ship":1,"undersea-systems-tender":1,
  });
  const boats=createShipBoats(scene,ships,(x,z,t)=>.03*Math.sin(x+t)-.09*z);
  const watch=createDeckWatch(scene,ships,boats);
  const riders=watch.subjects.filter(subject=>subject.aboard);
  assert.equal(riders.length,6);
  assert.equal(boats.subjects.length,5);
  assert.equal(new Set(riders.map(r=>r.id)).size,6);
  const camera=new THREE.PerspectiveCamera(50,1.7,.001,100);
  camera.position.set(0,5,23);
  camera.lookAt(0,0,0);
  camera.updateMatrixWorld();
  const poses=new Map<string, THREE.Vector3>();
  for(const t of [0,1.4,3.7,6,8,12,15.75,18]) {
    boats.update(t,t,false);
    boats.cull(camera);
    watch.update(camera,60_000,t,new Map());
    for(const rider of riders) {
      const boat=boats.track(rider.unit.key+"/boat")!;
      assert.ok(boat.visible && rider.visible);
      assert.ok(boat.kind==="rescue" || boat.kind==="landing");
      assert.ok(rider.id===boat.id+"/"+rider.role);
      const aim=watch.track(rider.id,t)!;
      assert.ok(aim.point.distanceTo(rider.point)<1e-7);
      const local=rider.point.clone().applyMatrix4(boat.matrix.clone().invert());
      local.y-=.5*rider.height/boat.height;
      if(t===0) poses.set(rider.id,local);
      assert.ok(local.distanceTo(poses.get(rider.id)!)<1e-7);
      const hull=new THREE.Mesh(batch(boat.kind).geometry);
      const ray=new THREE.Raycaster(new THREE.Vector3(local.x,1,local.z),new THREE.Vector3(0,-1,0));
      const floor=ray.intersectObject(hull)[0]?.point;
      assert.ok(floor && local.y-floor.y>0 && local.y-floor.y<.0005,rider.id+" must stand on a clear board");
      const draws=scene.children.filter((draw):draw is THREE.InstancedMesh=>
        draw instanceof THREE.InstancedMesh && draw.name==="watch-"+rider.role);
      let found=false;
      for(const draw of draws) for(let i=0;i<draw.count;i++) {
        const m=instance(draw,i);
        const rendered=new THREE.Vector3(0,.5,0).applyMatrix4(m);
        if(rendered.distanceTo(rider.point)>1e-6) continue;
        const up=new THREE.Vector3(0,1,0);
        assert.ok(up.clone().transformDirection(boat.matrix).dot(up.transformDirection(m))>.99999);
        found=true;
      }
      assert.ok(found,rider.id+" missing from shared batch");
    }
  }
  const crewed=boats.subjects.filter(s=>s.kind==="rescue");
  const ship=ships.find(ship=>ship.userData.formationUnit===crewed[0].unit)!;
  ship.visible=false;
  boats.update(20,null,false);boats.cull(camera);watch.update(camera,900,20,new Map());
  assert.equal(boats.track(crewed[0].id),null);
  assert.equal(watch.track(crewed[0].id+"/medic",20),null);
  assert.ok(boats.track(crewed[1].id)!.visible);
  assert.ok(watch.track(crewed[1].id+"/medic",20)!.visible);
});

test("all carried hulls share the opaque crystal finish and leave wake and gear alone",()=>{
  const {scene,ships,batch}=fixture({"undersea-systems-tender":1,
    "expeditionary-aviation-dock":1,"autonomous-mine-support-ship":1,"multirole-frigate":1});
  createShipBoats(scene,ships,()=>0);
  const hull=batch("landing").material;
  assert.ok(hull instanceof THREE.MeshStandardMaterial);
  assert.equal(hull.transparent,false);
  assert.equal(hull.depthWrite,true);
  for(const design of ["inspection","rescue","survey"])assert.equal(batch(design).material,hull);
  for(const other of ["davits","wash","bubbles"])assert.notEqual(batch(other).material,hull);
  const shader={...THREE.ShaderLib.standard,uniforms:{}} as unknown as Parameters<THREE.Material["onBeforeCompile"]>[0];
  hull.onBeforeCompile(shader,{} as THREE.WebGLRenderer);
  assert.match(shader.vertexShader,/boatPoint=position/);
  assert.match(shader.fragmentShader,/crystalCoat\(outgoingLight,[\s\S]*#include <opaque_fragment>/);
  assert.deepEqual(shader.uniforms,{});
});
