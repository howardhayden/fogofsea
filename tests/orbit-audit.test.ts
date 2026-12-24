import assert from "node:assert/strict";
import {test} from "node:test";
import {auditOrbit} from "../app/orbitAudit";
import type {OrbitPlan} from "../app/orbitPlan";

function orb(radius:number,density:number,ringOuter=0) {
  return {radius,density,mass:4*Math.PI/3*radius**3*density,spinRate:1e-4,ringOuter};
}
const primary=orb(6.2e7,1250,1.86);
function track(axis:number,eccentricity=.04,body=orb(7e5,2500)){
  const period=2*Math.PI*Math.sqrt(axis**3/(6.67430e-11*(primary.mass+body.mass)));
  return {body,axis,eccentricity,rate:2*Math.PI/period,phase:.7,inclination:-.05,node:.2,periapsis:.1};
}
function system():OrbitPlan{
  return {starMass:1.989e30,starDistance:6e11,primary:{...primary},
    observer:track(5e8,.04,orb(1.6e6,3000)),moons:[track(1.2e9),track(2.5e8)]};
}

test("audit accepts a frozen out-of-order system and circular orbits without modifying either",()=>{
  const p=system();
  Object.freeze(p.moons);
  Object.freeze(p.observer);
  assert.deepEqual(auditOrbit(Object.freeze(p)),[]);
  assert.deepEqual(auditOrbit({...p,moons:[],observer:track(3e8,0)}),[]);
});

test("independent mass, breakup, period and conservation checks catch inconsistent inputs",()=>{
  const p=system();
  p.primary.mass*=1.1;
  p.observer.body.spinRate=.01;
  p.moons[0].rate*=1.2;
  const issues=auditOrbit(p);
  for(const code of ["primary/mass","observer/spin","moon0/period","moon0/conservation"])
    assert.ok(issues.includes(code),code);
});

test("the stellar Hill limit applies at apoapsis and tidal disruption at periapsis",()=>{
  const p=system();
  const hill=p.starDistance*Math.cbrt(primary.mass/(3*p.starMass));
  p.moons=[track(.34*hill,.05),track(1.8e8,.09,orb(6e5,900))];
  assert.deepEqual(auditOrbit(p),["moon0/hill","moon1/roche"]);
  p.primary.ringOuter=3.3;
  assert.ok(auditOrbit(p).includes("primary/ring"));
  assert.ok(auditOrbit(p).includes("moon1/contact"));
});

test("mutual Hill spacing includes the observing satellite and distinguishes an actual crossing",()=>{
  const p=system();
  p.moons=[track(p.observer.axis*1.16)];
  assert.deepEqual(auditOrbit(p),["observer+moon0/spacing"]);
  p.moons[0].phase+=Math.PI;
  p.moons[0].eccentricity=.2;
  assert.deepEqual(auditOrbit(p),["observer+moon0/crossing"]);
});

test("a bad angle, non-finite motion or unbound trajectory fails the audit",()=>{
  const p=system();
  for(const invalid of [{node:NaN},{rate:Infinity},{rate:-1},{inclination:Math.PI},{eccentricity:1}]){
    const observer={...p.observer,...invalid};
    assert.ok(auditOrbit({...p,observer}).includes("observer/elements"));
  }
});
