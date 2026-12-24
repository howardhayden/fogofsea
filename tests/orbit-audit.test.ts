import assert from "node:assert/strict";
import {test} from "node:test";
import {auditOrbit} from "../app/orbitAudit";
import {GRAVITY,type OrbitPlan} from "../app/orbitPlan";

function orb(radius:number,density:number,ringOuter=0) {
  return {radius,density,mass:4*Math.PI/3*radius**3*density,spinRate:1e-4,ringOuter,albedo:.3};
}
const primary=orb(6.2e7,1250,1.86);
function track(axis:number,eccentricity=.04,body=orb(7e5,2500)){
  const period=2*Math.PI*Math.sqrt(axis**3/(6.67430e-11*(primary.mass+body.mass)));
  return {body,axis,eccentricity,rate:2*Math.PI/period,phase:.7,inclination:-.05,node:.2,periapsis:.1};
}
function system():OrbitPlan{
  const starMass=1.989e30,starRadius=6.957e8,starLuminosity=3.828e26;
  const starTemperature=(starLuminosity/(4*Math.PI*5.670374419e-8*starRadius**2))**.25;
  const sibling=track(5.65e10,.01,orb(6e6,4500));
  sibling.rate=Math.sqrt(GRAVITY*(starMass+sibling.body.mass)/sibling.axis**3);
  const observer={...track(5e8,0,orb(4.34e6,4970)),phase:0,node:0,periapsis:0,inclination:0};
  observer.body.spinRate=observer.rate;
  return {starMass,starRadius,starLuminosity,starTemperature,starDistance:1.50e11,primary:{...primary},obliquity:.12,
    ocean:{pressure:1e5,opticalDepth:.88,internalHeat:.07},
    observer,navigator:track(1.84e9),siblings:[sibling],moons:[track(1.2e9),track(2.5e8)]};
}

test("audit accepts a frozen out-of-order system and circular orbits without modifying either",()=>{
  const p=system();
  Object.freeze(p.moons);
  Object.freeze(p.observer);
  assert.deepEqual(auditOrbit(Object.freeze(p)),[]);
  assert.deepEqual(auditOrbit({...p,moons:[],navigator:track(3e8,0)}),[]);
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
  assert.deepEqual(auditOrbit(p),["observer+moon0/spacing","ocean/migration"]);
  p.moons[0].phase+=Math.PI;
  p.moons[0].eccentricity=.2;
  assert.deepEqual(auditOrbit(p),["observer+moon0/crossing","ocean/migration"]);
});

test("a bad angle, non-finite motion or unbound trajectory fails the audit",()=>{
  const p=system();
  for(const invalid of [{node:NaN},{rate:Infinity},{rate:-1},{inclination:Math.PI},{eccentricity:1}]){
    const observer={...p.observer,...invalid};
    assert.ok(auditOrbit({...p,observer}).includes("observer/elements"));
  }
});

test("a nonrotating, eccentric or off-axis sea violates the local observer model",()=>{
  for(const change of [{phase:.2},{node:.3},{inclination:.1},{periapsis:.2},{eccentricity:.001}]){
    const p=system();
    Object.assign(p.observer,change);
    assert.ok(auditOrbit(p).includes("observer/lock"));
  }
  const p=system();
  p.observer.body.spinRate=0;
  assert.ok(auditOrbit(p).includes("observer/lock"));
});

test("the luminosity, photosphere, navigation moon and sibling planets are checked independently",()=>{
  const p=system();
  for(const property of ["starMass","starRadius","starLuminosity","starTemperature"] as const){
    assert.ok(auditOrbit({...p,[property]:p[property]*1.1}).includes("star"));
  }
  assert.ok(auditOrbit({...p,obliquity:NaN}).includes("primary/tilt"));
  assert.ok(auditOrbit({...p,siblings:[]}).includes("system/roster"));
  p.navigator.rate*=2;
  p.siblings[0].axis=p.starDistance;
  const errors=auditOrbit(p);
  for(const code of ["navigator/period","navigator/conservation","planet0/period","primary+planet0/crossing"]){
    assert.ok(errors.includes(code),code);
  }
});

test("a valid orbit alone does not qualify a freezing, overheated or airless observer",()=>{
  const p=system();
  for(const factor of [.6,1.5]){
    assert.ok(auditOrbit({...p,starDistance:p.starDistance*factor}).includes("ocean/energy"));
  }
  p.ocean.pressure=900;
  assert.ok(auditOrbit(p).includes("ocean/retention"));
  p.ocean.opticalDepth=NaN;
  assert.ok(auditOrbit(p).includes("ocean/atmosphere"));
});

test("synchronous heat screens both rocky and volatile moons, including the navigator",()=>{
  const p=system();
  p.moons=[track(2.5e8,.05)];
  p.navigator=track(3.1e8,.04,orb(7e5,1750));
  const errors=auditOrbit(p);
  assert.ok(errors.includes("moon0/heating"));
  assert.ok(errors.includes("navigator/heating"));
  p.moons[0].eccentricity=.001;
  p.navigator.eccentricity=.002;
  assert.ok(!auditOrbit(p).some(issue=>issue.endsWith("/heating")));
});
