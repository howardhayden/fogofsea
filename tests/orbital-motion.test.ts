import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import {auditOrbit} from "../app/orbitAudit";
import {GRAVITY,orbitPlan} from "../app/orbitPlan";
import {arrangeOrbits,eccentricAnomaly,orbitPosition,sightline} from "../app/orbitalView";
import {orbitalMotion} from "../app/orbitalMotion";
import {vistaArchitecture,type VistaSettings} from "../app/vistaLight";
import {createVistaOccluder,createVistaSystem} from "../app/vistaBody";
import {plates} from "../app/nightSkyPaint";
import {canopyClock} from "../app/skyWatercolor";

const sky:VistaSettings={
  region:"North Passage",chartSeed:956300646,skySeed:1587620551,
  time:"night",theme:"dark",pigments:plates.iris,fog:.003,
  sun:new THREE.Vector3(-.25,-.9,-.15).normalize(),moon:new THREE.Vector3(1,.2,.1).normalize(),
};

test("satellites sweep equal areas per second, repeat their orbit and remain within the audited envelope",()=>{
  for(const e of [0,.07,.53,.91,.92])for(let step=-180;step<=180;step++){
    const mean=step*.71,E=eccentricAnomaly(mean,e);
    assert.ok(Math.abs(E-e*Math.sin(E)-mean%(2*Math.PI))<1e-10);
  }
  const r=new THREE.Vector3(),v=new THREE.Vector3(),past=new THREE.Vector3();
  for(let seed=0;seed<256;seed++){
    const p=orbitPlan(seed,.45);
    assert.deepEqual(auditOrbit(p),[]);
    for(const t of [p.observer,...p.moons]){
      const mu=GRAVITY*(p.primary.mass+t.body.mass);
      const h=Math.sqrt(mu*t.axis*(1-t.eccentricity**2));
      const period=2*Math.PI/t.rate;
      for(let i=0;i<12;i++){
        const at=period*i/12;
        orbitPosition(r,t,at);
        assert.ok(Math.abs(r.length()/t.axis-1)<=t.eccentricity+1e-10);
        assert.ok(orbitPosition(v,t,at+period).distanceTo(r)<t.axis*1e-11);
        const dt=period*1e-6;
        orbitPosition(v,t,at+dt).sub(orbitPosition(past,t,at-dt)).divideScalar(2*dt);
        assert.ok(Math.abs(v.cross(r).length()/h-1)<1e-8);
      }
    }
  }
});

test("projection preserves all accepted masses and tracks, even at conjunction",()=>{
  const ray=new THREE.Vector3();
  const roster=new Set<number>();
  for(let id=0;id<1024;id++){
    const p=orbitPlan(id,id/1024);
    const copy=structuredClone(p);
    const {views,frame,plan}=arrangeOrbits(p,id);
    assert.deepEqual(p,copy);
    assert.deepEqual(plan,copy);
    assert.deepEqual(auditOrbit(plan),[]);
    assert.equal(plan.moons.length+1,views.length);
    roster.add(views.length);
    assert.ok(Math.abs(frame.x.dot(ray.crossVectors(frame.y,frame.z))-1)<1e-10);
    const d=ray.copy(frame.x).multiplyScalar(-plan.observer.axis);
    d.y-=plan.observer.body.radius;
    assert.ok(d.distanceTo(views[0].direction.clone().multiplyScalar(views[0].distance))<1e-5);
    for(const [i,m] of plan.moons.entries()){
      assert.equal(m.axis,p.moons[i].axis);
      assert.equal(m.body.mass,p.moons[i].body.mass);
      const projected=views[i+1];
      assert.ok(Math.abs(sightline(ray,frame,m,0).length()*Math.sin(projected.angularRadius)-m.body.radius)<1e-6);
      assert.ok(ray.normalize().distanceTo(projected.direction)<1e-12);
      for(const t of [0,300,600,900]){
        sightline(ray,frame,m,t);
        ray.y+=plan.observer.body.radius;
        ray.addScaledVector(frame.x,plan.observer.axis);
        assert.ok(Math.abs(ray.length()/m.axis-1)<=m.eccentricity+1e-9);
      }
    }
  }
  assert.equal(roster.size,3);
});

test("the painted future, live stars and returned camera seek the same eclipses without advancing each other",()=>{
  let system=vistaArchitecture(sky);
  for(let seed=1;seed<128&&!system.plan.moons.length;seed++)system=vistaArchitecture({...sky,skySeed:seed});
  assert.ok(system.plan.moons.length);
  const clock=canopyClock(), bodies=createVistaSystem(system.worlds,sky.sun,1,clock,false);
  const masks=bodies.map(createVistaOccluder);
  clock.sampleOrbit=orbitalMotion(system,bodies,masks);
  const body=bodies[1],uniforms=(body.getObjectByName("mineral-globe") as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material.uniforms;
  const initial=body.position.clone();
  const at=2*Math.PI/system.plan.moons[0].rate/5;
  clock.value=at;
  assert.ok(initial.distanceTo(body.position)>.1);
  const projected=body.position.clone();
  for(const t of [at+.13,120,50000,0,at]){
    clock.value=t;
    const ray=sightline(new THREE.Vector3(),system.frame,system.plan.moons[0],t);
    assert.ok(Math.abs(body.scale.x/250-system.plan.moons[0].body.radius/ray.length())<1e-12);
    const expectedLight=system.frame.starVector(new THREE.Vector3(),t).sub(ray).normalize();
    assert.ok(ray.normalize().distanceTo(body.position.clone().normalize())<1e-12);
    assert.ok(uniforms.sunward.value.clone().applyQuaternion(body.quaternion).distanceTo(expectedLight)<1e-10);
    assert.ok(uniforms.observer.value.clone().applyQuaternion(body.quaternion).multiplyScalar(-body.scale.x).distanceTo(body.position)<1e-8);
    for(const [i,b] of bodies.entries()){
      assert.deepEqual(masks[i].position,b.position);
      assert.deepEqual(masks[i].quaternion.toArray(),b.quaternion.toArray());
      assert.deepEqual(masks[i].scale,b.scale);
    }
  }
  assert.ok(body.position.equals(projected));
  const host=system.views[0],other=system.views[1];
  const axis=other.direction.clone().multiplyScalar(other.distance).addScaledVector(host.direction,-host.distance).normalize();
  const target=(bodies[0].getObjectByName("mineral-globe") as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material;
  const stub={...system,frame:{...system.frame,starVector:(out:THREE.Vector3)=>
    out.copy(axis).multiplyScalar(system.plan.starDistance).addScaledVector(host.direction,host.distance)}};
  const seek=orbitalMotion(stub,bodies,masks);
  seek(0);
  assert.ok(target.uniforms.eclipseA.value.w>0);
  axis.negate();seek(0);
  assert.equal(target.uniforms.eclipseA.value.w,0);
});
