import assert from "node:assert/strict";
import test from "node:test";
import {DirectionalLight,Group,Vector3} from "three";
import {auditProjection,observeSystem,systemChart} from "../app/skySystem";
import {horizontalVector} from "../app/celestial";
import {orbitPosition,planetRay,projectOrbits,sightline} from "../app/orbitalView";
import {navigationLight,wanderingPlanets} from "../app/planetLights";
import {createLowPolyMoon} from "../app/skyDiscs";
import {getCelestialProminence,stableSeed} from "../app/viewModel";

test("solar hours turn one observer without rebuilding its sky or choosing visible satellites",()=>{
  const ray=new Vector3(),check=new Vector3(),seen=new Set<string>();
  for(let i=0;i<256;i++){
    const chart=systemChart(i,i+81);
    const copy=structuredClone(chart);
    for(const time of ["dawn","day","dusk","night"] as const){
      const o=observeSystem(chart,"2029-05-11",time,0,41);
      const {frame,celestial:{sun,moon}}=o;
      assert.equal(chart.plan,o.plan);
      if(time==="dawn"||time==="dusk"){
        assert.ok(Math.abs(sun.altitude-1.03138)<.002);
        assert.equal(sun.azimuth<180,time==="dawn");
      }else assert.equal(sun.aboveHorizon,time==="day");
      seen.add(time+moon.aboveHorizon);
      frame.sunAt(ray,0);
      assert.ok(ray.distanceTo(check.copy(horizontalVector(sun.azimuth,sun.altitude)))<1e-9);
      const nav=sightline(ray,frame,o.plan.navigator,0);
      const light=frame.starVector(check,0).sub(nav).normalize();
      assert.ok(Math.abs((1-light.dot(nav.normalize()))/2-moon.illumination)<1e-9);
      assert.ok(nav.distanceTo(check.copy(horizontalVector(moon.azimuth,moon.altitude)))<1e-9);
      assert.equal(projectOrbits(o.plan,frame).views.length,1+copy.plan.moons.length);
    }
    assert.deepEqual(chart,copy);
  }
  assert.equal(seen.size,8);
});

test("independent observer checks reject a transposed inertial matrix and a false solar bearing",()=>{
  const o=observeSystem(systemChart(20,837),"2026-01-29","night",72,-12);
  assert.deepEqual(auditProjection(o.plan,o.frame),[]);
  assert.ok(auditProjection(o.plan,{...o.frame,skyRotation:o.frame.skyRotation.clone().transpose()}).includes("sidereal-matrix"));
  assert.ok(auditProjection(o.plan,{...o.frame,sunAt:out=>out.set(0,0,1)}).includes("solar-direction"));
});

test("the local noon solution includes parallax and sidereal motion is continuous across watches",()=>{
  const o=observeSystem(systemChart(97,81),"2027-02-28","day",0,122);
  const tomorrow=observeSystem(o,"2027-03-01","day",0,122);
  const {frame,plan}=o;
  const elapsed=tomorrow.frame.epoch-frame.epoch;
  const ray=new Vector3(),expected=new Vector3();
  assert.ok(Math.abs(elapsed/frame.solarPeriod-1)<.004);
  assert.ok(frame.sunAt(ray,elapsed).distanceTo(tomorrow.frame.sunAt(expected,0))<1e-9);
  assert.ok(frame.moonAt(ray,elapsed).distanceTo(tomorrow.frame.moonAt(expected,0))<1e-9);
  const source=new Vector3(.5,-.2,.86).normalize();
  assert.ok(frame.inertialAt(ray,source,0).applyAxisAngle(frame.y,-elapsed*plan.observer.rate)
    .distanceTo(tomorrow.frame.inertialAt(expected,source,0))<1e-9);
  for(const t of plan.siblings){
    const body=planetRay(ray,frame,t,elapsed).sub(frame.starVector(expected,elapsed));
    orbitPosition(expected,t,tomorrow.frame.epoch).applyMatrix3(tomorrow.frame.skyRotation);
    assert.ok(body.distanceTo(expected)/t.axis<1e-9);
  }
});

test("phase presets advance the local calendar and retain all masses, phases and optical directions",()=>{
  const chart=systemChart(127,9321);
  const initial=structuredClone(chart);
  const o=observeSystem(chart,"2026-01-29","night",72,-12,135);
  const replay=observeSystem(chart,o.calendarDate,"night",72,-12);
  assert.deepEqual(o.celestial,replay.celestial);
  assert.deepEqual(chart,initial);
  const sun=new Vector3(),moon=new Vector3(),ray=new Vector3();
  const disc=createLowPolyMoon(o.frame.moonAt(moon,0),o.frame.sunAt(sun,0),"dark",getCelestialProminence({
    viewLayer:"stars",body:"moon",aboveHorizon:true,supportedAircraftCount:0,
  }),false);
  const key=new DirectionalLight();
  const seek=navigationLight(o,true,disc,key,sun,moon);
  const root=new Group();
  const wander=wanderingPlanets(o,root,1);
  assert.equal(root.children.length,1);
  for(const t of [6000,0,14400,13]){
    seek(t);
    wander(t);
    assert.ok(moon.distanceTo(o.frame.moonAt(ray,t))<1e-10);
    assert.ok(sun.distanceTo(o.frame.sunAt(ray,t))<1e-10);
    assert.ok(Number.isFinite(key.intensity));
    assert.ok(key.position.clone().normalize().dot(moon)>1-1e-8);
  }
});


test("colliding decoration hashes cannot duplicate the orbital assembly",()=>{
  // These two real inputs to the original 32-bit design mixer collided.
  const first=[66484965,2767847182] as const;
  const second=[4129186286,2507188815] as const;
  assert.equal(stableSeed("firmament",...first),stableSeed("firmament",...second));
  const a=systemChart(...first), b=systemChart(...second);
  assert.notDeepEqual(a.plan.primary,b.plan.primary);
  assert.notDeepEqual(a.plan.observer,b.plan.observer);
  assert.notEqual(a.plan.starMass,b.plan.starMass);
  assert.deepEqual(a,systemChart(...first));
  assert.notDeepEqual(a.plan.primary,systemChart(first[0],second[1]).plan.primary);
});
