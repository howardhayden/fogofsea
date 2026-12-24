import assert from "node:assert/strict";
import {test} from "node:test";
import * as THREE from "three";
import {acquireVista,bindVista,makeVista,vistaWorlds,vistaFor,type VistaSettings} from "../app/vistaLight";
import {plates} from "../app/nightSkyPaint";

const day:VistaSettings={
  region:"ocean",chartSeed:736235,skySeed:87,time:"day",theme:"light",fog:.004,pigments:plates.iris,
  sun:new THREE.Vector3(-.6,.8,0),moon:new THREE.Vector3(0,-1,0),
};

test("the linear environment preserves highlights and points the beam at the light source",()=>{
  const {probe,direction}=makeVista(day);
  assert.equal(probe.type,THREE.HalfFloatType);
  assert.equal(probe.wrapS,THREE.RepeatWrapping);
  assert.equal(probe.minFilter,THREE.LinearFilter);
  assert.ok(Math.abs(direction.length()-1)<1e-6);
  assert.ok(Math.max(direction.dot(day.sun),direction.dot(day.moon))<.918);
  const {width,height,data}=probe.image;
  assert.ok(data instanceof Uint16Array);
  let peak=0,at=0;
  for(let i=0;i<data.length;i++){
    const value=THREE.DataUtils.fromHalfFloat(data[i]);
    assert.ok(Number.isFinite(value)&&value>=0);
    if(i%4===3)assert.equal(value,1);
    if(i%4===0&&value>peak){peak=value;at=i/4;}
  }
  assert.ok(peak>1);
  const az=((at%width+.5)/width-.5)*2*Math.PI;
  const alt=((Math.floor(at/width)+.5)/height-.5)*Math.PI;
  const ray=new THREE.Vector3(Math.cos(alt)*Math.sin(az),Math.sin(alt),-Math.cos(alt)*Math.cos(az));
  assert.ok(ray.dot(day.sun)>.998);
  const dusk=makeVista({...day,time:"dusk",theme:"dark",pigments:plates.ember});
  assert.deepEqual(dusk.direction,direction);
  assert.notDeepEqual(probe.image.data,dusk.probe.image.data);
  probe.dispose();
  dusk.probe.dispose();
});

test("a voyage shares the map between cameras until its last user releases it",()=>{
  const owner={},a=new THREE.MeshBasicMaterial(),b=new THREE.MeshBasicMaterial();
  const first=acquireVista(owner,day,a);
  assert.equal(acquireVista(owner,{...day,sun:day.sun.clone()},b),first);
  bindVista(b,first.probe);
  assert.equal(vistaFor(b),first.probe);
  const weather=acquireVista(owner,{...day,fog:.03},b);
  assert.notEqual(weather.probe,first.probe);
  let released=0;
  first.probe.addEventListener("dispose",()=>released++);
  weather.probe.addEventListener("dispose",()=>released++);
  a.dispose();
  a.dispose();
  assert.equal(released,0);
  b.dispose();
  assert.equal(released,2);
  assert.notEqual(acquireVista(owner,day,a),first);
  a.dispose();
});

test("changing skies varies worlds and orbits without eclipsing navigational lights or other worlds",()=>{
  const main=new Set<string>(),sizes=new Set<number>(),locations=new Set<string>();
  for(let skySeed=1;skySeed<=256;skySeed++){
    // Move both lights through the favoured northern bearings.
    const sun=new THREE.Vector3(Math.sin(skySeed)*.4,.05+.31*Math.cos(skySeed),-1).normalize();
    const moon=new THREE.Vector3(-sun.x,.25*Math.sin(skySeed*.7),-1).normalize();
    const settings={...day,skySeed,sun,moon};
    const worlds=vistaWorlds(settings);
    const dark=vistaWorlds({...settings,theme:"dark",fog:.025,pigments:plates.ember});
    main.add(worlds[0].terrain);
    sizes.add(worlds.length);
    locations.add(worlds[0].direction.toArray().join(","));
    assert.ok(worlds.length>=1 && worlds.length<=3);
    assert.equal(worlds.length,dark.length);
    for(const [i,world] of worlds.entries()){
      assert.equal(world.terrain,dark[i].terrain);
      assert.equal(world.ringed,dark[i].ringed);
      assert.equal(world.angularRadius,dark[i].angularRadius);
      assert.deepEqual(world.direction,dark[i].direction);
      assert.ok(Math.abs(world.direction.length()-1)<1e-7);
      assert.ok(world.direction.angleTo(sun)>world.extent+.18);
      assert.ok(world.direction.angleTo(moon)>world.extent+.18);
      for(const other of worlds.slice(0,i)){
        assert.ok(world.direction.angleTo(other.direction)>world.extent+other.extent+.038);
      }
    }
  }
  assert.equal(main.size,6);
  assert.deepEqual([...sizes].sort(),[1,2,3]);
  assert.ok(locations.size>250);
});

test("the sea's night reflection follows the same integrated galactic dust as the sky",async()=>{
  const {projectDisc,spiralDisc}=await import("../app/spiralDisc");
  const {vistaDesign}=await import("../app/vistaDesign");
  const settings={...day,time:"night" as const};
  const profile=spiralDisc(vistaDesign(day.chartSeed,day.skySeed));
  const columns=projectDisc(profile),field={profile,columns,users:1};
  const hazy=makeVista(settings,field),same=makeVista(settings);
  assert.deepEqual(hazy.probe.image.data,same.probe.image.data);
  const data=columns.image.data as Uint16Array;
  for(let i=2;i<data.length;i+=4)data[i]=0;
  const clear=makeVista(settings,field);
  assert.notDeepEqual(hazy.probe.image.data,clear.probe.image.data);
  for(const probe of [hazy.probe,same.probe,clear.probe,columns])probe.dispose();
});
