import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import {GRAVITY,orbitPlan} from "../app/orbitPlan";
import {planetProfile,surfaceConditions,terrainFor} from "../app/planetProfile";
import {createVistaBody,createVistaOccluder} from "../app/vistaBody";
import {seededRandom} from "../app/viewModel";

test("sibling worlds share starlight while local gravity, eccentricity and heating change their surfaces",()=>{
  const system=orbitPlan(42,.45);
  const moon=system.moons[0]??system.observer;
  const withOrbit=(eccentricity:number)=>({...system,moons:[{...moon,eccentricity}]});
  const host=surfaceConditions(system,0);
  const circular=surfaceConditions(withOrbit(0),1);
  const mild=surfaceConditions(withOrbit(.015),1);
  const strong=surfaceConditions(withOrbit(.03),1);
  const ratio=((1-moon.body.albedo)/(1-system.primary.albedo))**.25;
  assert.ok(Math.abs(circular.equilibrium/host.equilibrium-ratio)<1e-12);
  assert.equal(circular.temperature,circular.equilibrium);
  assert.equal(host.temperature,host.equilibrium);
  assert.equal(circular.tidalFlux,0);
  assert.equal(strong.tidalFlux,4*mild.tidalFlux);
  assert.ok(strong.temperature>mild.temperature && mild.temperature>circular.temperature);
  assert.equal(strong.gravity,GRAVITY*moon.body.mass/moon.body.radius**2);
  const far=surfaceConditions({...system,starDistance:system.starDistance*4},0);
  assert.equal(far.temperature,host.temperature*.5);
  const dormant=planetProfile(83,"frost",withOrbit(0),1);
  const awake=planetProfile(83,"frost",withOrbit(.03),1);
  assert.deepEqual(awake.plates,dormant.plates);
  assert.ok(awake.geology.z>dormant.geology.z);
  assert.ok(awake.climate.y<=dormant.climate.y);
});

test("each orbit generates a repeatable spherical geography with independent storms and mineral colours",()=>{
  const charts=new Set<string>(),vortices=new Set<string>(),pigments=new Set<number>();
  let count=0;
  for(let seed=0;seed<256;seed++){
    const plan=orbitPlan(seed,.23);
    for(let i=0;i<=plan.moons.length;i++){
      const key=seed*3+i;
      const terrain=terrainFor(plan,i,seededRandom(key));
      const profile=planetProfile(key,terrain,plan,i);
      assert.deepEqual(planetProfile(key,terrain,plan,i),profile);
      const {plates,stormA,stormB,climate,geology,winds}=profile;
      for(let j=0;j<16;j+=4){
        const [x,y,z,bias]=plates.elements.slice(j,j+4);
        assert.ok(Math.abs(Math.hypot(x,y,z)-1)<1e-12);
        assert.ok(Math.abs(bias)<=.19);
      }
      for(const storm of [stormA,stormB]){
        assert.ok(Math.abs(Math.hypot(storm.x,storm.y,storm.z)-1)<1e-12);
        assert.ok(storm.w>0);
      }
      assert.ok(stormA.y*stormB.y<0);
      assert.ok(climate.toArray().every(n=>n>=0 && n<=1));
      assert.equal(climate.w===0,terrain==="basalt");
      assert.ok(geology.toArray().every(n=>n>0 && Number.isFinite(n)));
      assert.ok(winds.toArray().every(Number.isFinite));
      charts.add(plates.elements.join());
      vortices.add(stormA.toArray().join());
      pigments.add(profile.tint);
      count++;
    }
  }
  assert.equal(charts.size,count);
  assert.equal(vortices.size,count);
  assert.ok(pigments.size>count*.90);
});

test("the orbit profile reaches the existing globe draw and shares the exact star mask",()=>{
  const seed=13,plan=orbitPlan(seed,.72),terrain=terrainFor(plan,0,seededRandom(seed));
  const profile=planetProfile(seed,terrain,plan,0);
  const world={terrain,profile,ringed:true,angularRadius:.18};
  const body=createVistaBody(new THREE.Vector3(0,0,-1),new THREE.Vector3(0,1,0),
    new THREE.Color(profile.tint),seed,1,{value:0},false,world);
  type Mesh=THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>;
  const globe=body.getObjectByName("mineral-globe") as Mesh;
  const mask=createVistaOccluder(body).getObjectByName("mineral-globe-eclipse") as Mesh;
  assert.equal(globe.geometry,mask.geometry);
  assert.equal(body.children.length,3);
  for(const field of ["plates","climate","geology","winds","stormA","stormB","mineral"] as const){
    assert.equal(globe.material.uniforms[field].value,profile[field]);
  }
  assert.equal(globe.material.uniforms.lowColor.value,profile.low);
  assert.equal(globe.material.uniforms.highColor.value,profile.high);
});
