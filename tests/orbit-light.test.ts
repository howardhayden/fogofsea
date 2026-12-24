import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import {plates} from "../app/nightSkyPaint";
import {stellarLight,uncovered} from "../app/orbitRadiance";
import {orbitalMotion} from "../app/orbitalMotion";
import {sightline} from "../app/orbitalView";
import {observeSystem,systemChart} from "../app/skySystem";
import {createVistaOccluder,createVistaSystem} from "../app/vistaBody";
import {makeVista,vistaArchitecture,type VistaSettings} from "../app/vistaLight";
import {canopyClock} from "../app/skyWatercolor";

const settings:VistaSettings={region:"ocean",chartSeed:561,skySeed:123,time:"day",
  theme:"light",fog:.004,pigments:plates.iris,sun:new THREE.Vector3(),moon:new THREE.Vector3()};

function rig(ringed:boolean){
  for(let seed=0;seed<384;seed++){
    const chart=systemChart(settings.chartSeed,seed);
    const {primary,moons,observer}=chart.plan;
    const locked=primary.spinRate===observer.rate;
    if(ringed?(!primary.ringOuter||!moons.length||locked):!locked)continue;
    const observation=observeSystem(chart,"2026-05-06","day",39,121);
    const system=vistaArchitecture({...settings,observation,skySeed:seed});
    const clock=canopyClock();
    const bodies=createVistaSystem(system.worlds,system.frame.sunAt(new THREE.Vector3(),0),1,clock,false);
    const masks=bodies.map(createVistaOccluder);
    const materials=bodies.map(body=>(body.getObjectByName("mineral-globe") as
      THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material.uniforms);
    return {system,bodies,materials,masks};
  }
  throw Error("Expected a compatible sky in the seed sweep");
}

test("the stellar occlusion integral handles empty, annular, total and grazing eclipses",()=>{
  assert.equal(uncovered(1,1,2),1);
  assert.equal(uncovered(1,1,0),0);
  assert.equal(uncovered(1,.25,0),.9375);
  assert.ok(Math.abs(uncovered(1,1,1)-(1/3+Math.sqrt(3)/(2*Math.PI)))<1e-10);
  let last=0;
  for(let i=0;i<256;i++){
    const current=uncovered(1,1.5,i/100);
    assert.ok(current>=last&&current<=1);
    last=current;
  }
});

test("synchronous primaries point along the orbit normal while giant equators keep their inertial tilt",()=>{
  for(const giant of [false,true]){
    const {system,bodies,masks,materials}=rig(giant);
    const {frame,plan}=system;
    const seek=orbitalMotion(system,bodies,masks);
    for(const seconds of [0,frame.solarPeriod*.21,1e6,-2e6,0]){
      seek(seconds);
      for(let i=0;i<bodies.length;i++){
        const orbit=i?plan.moons[i-1]:null;
        const world=system.worlds[i],body=bodies[i];
        const actual=new THREE.Vector3(0,1,0).applyQuaternion(body.quaternion);
        const angle=orbit?.inclination??world.inclination!;
        const a=(orbit?.node??world.node!)-plan.observer.rate*(frame.epoch+seconds);
        const expected=frame.y.clone().multiplyScalar(Math.cos(angle))
          .addScaledVector(frame.x,Math.sin(angle)*Math.sin(a)).addScaledVector(frame.z,Math.sin(angle)*Math.cos(a));
        assert.ok(expected.distanceTo(actual)<1e-8);
        if(!orbit)assert.ok(giant?actual.distanceTo(frame.y)>.04:actual.distanceTo(frame.y)<1e-9);
        const centre=orbit?sightline(new THREE.Vector3(),frame,orbit,seconds):
          world.direction.clone().multiplyScalar(system.views[0].distance);
        const length=frame.starVector(new THREE.Vector3(),seconds).sub(centre).length();
        const slope=Math.tan(Math.asin(plan.starRadius/length));
        assert.ok(Math.abs(materials[i].stellarSlope.value-slope)<1e-12);
        assert.ok(body.quaternion.equals(masks[i].quaternion));
      }
    }
  }
});

test("ocean, navigation moon and inclined ring shadows use their caster centres in receiver units",()=>{
  const {system,bodies,masks,materials}=rig(true);
  const {plan,frame,views}=system;
  const primary=views[0].direction.clone().multiplyScalar(views[0].distance);
  const extra=views[1].direction.clone().multiplyScalar(views[1].distance);
  const sea=new THREE.Vector3(0,-plan.observer.body.radius,0);
  const moon=sightline(new THREE.Vector3(),frame,plan.navigator,0);
  const star=new THREE.Vector3();
  const forced={...system,frame:{...frame,starVector:(out:THREE.Vector3)=>out.copy(star)}};
  const seek=orbitalMotion(forced,bodies,masks);
  for(const [caster,radius,key] of [[moon,plan.navigator.body.radius,"lunarShade"],[sea,plan.observer.body.radius,"oceanShade"]] as const){
    const delta=caster.clone().sub(primary);
    const axis=delta.clone().normalize();
    star.copy(primary).addScaledVector(axis,plan.starDistance);
    seek(0);
    const v=materials[0][key].value;
    const recovered=new THREE.Vector3(v.x,v.y,v.z).multiplyScalar(plan.primary.radius).applyQuaternion(bodies[0].quaternion);
    assert.ok(recovered.distanceTo(delta)<1e-5);
    assert.ok(Math.abs(v.w-radius/plan.primary.radius)<1e-10);
    star.copy(primary).addScaledVector(axis,-plan.starDistance);
    seek(0);
    assert.equal(v.w,0);
  }
  const axis=primary.clone().sub(extra).normalize();
  star.copy(extra).addScaledVector(axis,plan.starDistance);
  seek(0);
  const belt=materials[1].beltPole.value;
  assert.equal(belt.w,plan.primary.ringOuter);
  assert.equal(materials[1].externalProfile.value,materials[0].ringProfile.value);
  const pole=new THREE.Vector3(belt.x,belt.y,belt.z).applyQuaternion(bodies[1].quaternion);
  assert.ok(pole.distanceTo(new THREE.Vector3(0,1,0).applyQuaternion(bodies[0].quaternion))<1e-10);
  star.copy(extra).addScaledVector(axis,-plan.starDistance);
  seek(0);
  assert.equal(belt.w,0);
});

test("reflection lobes track the star and moons, reuse one texture and seek reproducibly",()=>{
  const chart=systemChart(settings.chartSeed,settings.skySeed);
  const observation=observeSystem(chart,"2026-02-10","day",25,-63);
  const {frame,probe,seekLight}=makeVista({...settings,observation});
  const data=probe.image.data as Uint16Array;
  const initial=data.slice(),version=probe.version;
  function peak(){
    const {width,height}=probe.image;
    let at=0;
    for(let k=4;k<data.length;k+=4)if(data[k]>data[at])at=k;
    const pixel=at/4,az=((pixel%width+.5)/width-.5)*2*Math.PI;
    const alt=((Math.floor(pixel/width)+.5)/height-.5)*Math.PI;
    return new THREE.Vector3(Math.cos(alt)*Math.sin(az),Math.sin(alt),-Math.cos(alt)*Math.cos(az));
  }
  seekLight(0);seekLight(.00001);
  assert.equal(probe.version,version);
  for(const at of [0,-.09*frame.solarPeriod,.1*frame.solarPeriod]){
    seekLight(at);
    assert.ok(peak().dot(frame.sunAt(new THREE.Vector3(),at))>.998);
    assert.equal(probe.image.data,data);
    if(at!==0)assert.notDeepEqual(initial,data);
  }
  const rendered=probe.version;
  seekLight(.1*frame.solarPeriod);
  assert.equal(probe.version,rendered);
  seekLight(0);
  assert.deepEqual(initial,data);
  probe.dispose();
});

test("stellar tint and inverse-square illumination share the generated star",()=>{
  const star={starTemperature:5772,starLuminosity:3.828e26,starDistance:149597870700};
  const reference=stellarLight(star);
  assert.ok(Math.abs(reference.g-1)<.001&&reference.r===reference.b);
  const cool=stellarLight({...star,starTemperature:5100});
  const hot=stellarLight({...star,starTemperature:6500});
  assert.ok(cool.r>cool.b&&hot.r<hot.b);
  assert.equal(stellarLight({...star,starDistance:2*star.starDistance}).g,reference.g/4);
});
