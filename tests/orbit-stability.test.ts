import assert from "node:assert/strict";
import {test} from "node:test";
import {auditOrbit} from "../app/orbitAudit";
import {oceanConditions} from "../app/oceanClimate";
import {orbitPlan} from "../app/orbitPlan";
import {orbitStability} from "../app/orbitStability";

test("seed replay retains one entire architecture across independent engine checks",()=>{
  const systems=new Set<string>(),rosters=new Set<number>(),extras=new Set<number>();
  let locked=0,giants=0;
  for(let i=0;i<512;i++){
    const plan=orbitPlan(i,i/512);
    assert.deepEqual(auditOrbit(plan),[]);
    assert.deepEqual(orbitPlan(i,i/512),plan);
    const {primary,starMass,navigator,observer,siblings,moons}=plan;
    if(primary.radius<3e7){
      locked++;
      assert.equal(primary.spinRate,observer.rate);
      const broken={...plan,primary:{...primary,spinRate:primary.spinRate*2}};
      assert.ok(auditOrbit(broken).includes("ocean/darwin"));
    }else giants++;
    systems.add([primary.radius,starMass,navigator.axis,observer.axis].join("/"));
    rosters.add(siblings.length);
    extras.add(moons.length);
    const climate=oceanConditions(plan);
    assert.ok(climate.minimum>=276 && climate.maximum<=309 && climate.maximum>climate.minimum);
    assert.ok(climate.jeans>=36 && climate.hot<272);
    assert.ok(climate.thermal>0 && climate.reflected>0 && climate.eclipse>0 && climate.tidal>0 && climate.tidal<1);
  }
  assert.ok(locked>0&&giants>0);
  assert.equal(systems.size,512);
  assert.deepEqual([...rosters].sort(),[1,2,3,4,5]);
  assert.deepEqual([...extras].sort(),[0,1,2]);
  assert.throws(()=>orbitPlan(NaN,.5),RangeError);
});

test("independent Cartesian integration rejects colliding satellites and overlapping planets",()=>{
  const p=orbitPlan(113,.5);
  const copy=structuredClone(p);
  const collision={...p,navigator:p.observer};
  assert.ok(orbitStability(collision).includes("satellites/perturbation"));
  const other={...p.siblings[0],axis:p.starDistance,phase:0,node:0,periapsis:0,inclination:0,eccentricity:0};
  assert.ok(orbitStability({...p,siblings:[other]}).includes("planets/perturbation"));
  assert.throws(()=>orbitStability(p,0),RangeError);
  assert.deepEqual(p,copy);
});

test("longer perturbation runs stay bound on both orbital timescales including former reflex failures",()=>{
  for(const seed of [75,100,117,131,243,280,358]){
    assert.deepEqual(orbitStability(orbitPlan(seed,seed/10000),1024),[],String(seed));
  }
  for(let i=0;i<64;i++){
    assert.deepEqual(orbitStability(orbitPlan(i,i/64),128),[],String(i));
  }
});
