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

test("voyage 6348 rejects a near 3:2 resonance before the inner moon reaches its Roche limit",()=>{
  // Preserve the actual pre-fix draw from 9fa4484 independent of changes
  // to entropy, generator ordering or the number of candidate attempts.
  const rejected={
    starMass:2.1653362458777246e+30,starDistance:178606968733.56393,starRadius:716701997.1224438,
    starLuminosity:5.288037902013086e+26,starTemperature:6165.225021716312,obliquity:0.10149286188650877,
    ocean:{pressure:115593.74004183337,opticalDepth:1.02544401135272,internalHeat:0.14556661945255472},
    primary:{radius:14958004.69389651,density:7024.752924628556,mass:9.847832623793239e+25,
      spinRate:0.00002713357564029608,ringOuter:1.6320008718315513,albedo:0.3742599925631657},
    observer:{
      axis:208178015.08454648,rate:0.00002713357564029608,
      body:{radius:3696588.811138645,density:4925.879864231683,mass:1.0422594920593327e+24,
        spinRate:0.00002713357564029608,ringOuter:0,albedo:0.3121842762120068},
      eccentricity:0,phase:0,inclination:0,
      node:0,periapsis:0,
    },
    navigator:{
      axis:50253894.81035514,rate:0.00022757456521211986,
      body:{radius:537767.4167764311,density:3564.4920634804294,mass:2.3220401029100434e+21,
        spinRate:0.00022757456521211986,ringOuter:0,albedo:0.1748460567649454},
      eccentricity:0.0046448108081222255,phase:1.6907284589981706,inclination:0.02433877951046452,
      node:4.703293123380021,periapsis:4.391818407493589,
    },
    moons:[{
      axis:65426444.918993935,rate:0.00015320012227854318,
      body:{radius:857851.1260639403,density:2727.7557885972783,mass:7.213231530622194e+21,
        spinRate:0.00015320012227854318,ringOuter:0,albedo:0.35984420086257163},
      eccentricity:0.02932598670696414,phase:5.264718622468425,inclination:0.08575619195494802,
      node:5.69051463990737,periapsis:6.048956737179474,
    }],
    siblings:[{
      axis:120494795527.0885,rate:2.874174974156102e-7,
      body:{radius:3531523.1177490205,density:5540.47516616527,mass:1.0221668272018576e+24,
        spinRate:0.00009795395837033282,ringOuter:0,albedo:0.21111904256511482},
      eccentricity:0.015914691498607907,phase:4.968122254507761,inclination:0.010430431706365198,
      node:3.0692858677333583,periapsis:4.9641438853641455,
    },{
      axis:309140207348.10767,rate:6.994112759269836e-8,
      body:{radius:5340000.916481949,density:5251.227572907228,mass:3.3494495730830715e+24,
        spinRate:0.00003208284724485044,ringOuter:0,albedo:0.2712097675306723},
      eccentricity:0.004547557978846068,phase:3.0454375352002976,inclination:0.05748252064967528,
      node:5.504255858852942,periapsis:1.0840390515377272,
    }],
  };
  // This draw passed the short numerical screen. The longer integration
  // reaches the radial guard, so both analytic filters must catch it.
  assert.deepEqual(orbitStability(rejected),[]);
  assert.ok(orbitStability(rejected,1024).includes("satellites/perturbation"));
  const issues=auditOrbit(rejected);
  assert.ok(issues.includes("navigator/roche-margin"));
  assert.ok(issues.includes("moon0+navigator/resonance"));
  const accepted=orbitPlan(558028837,.2363695038948208);
  assert.notDeepEqual(accepted,rejected);
  assert.deepEqual(auditOrbit(accepted),[]);
  assert.deepEqual(orbitStability(accepted,1024),[]);
});
