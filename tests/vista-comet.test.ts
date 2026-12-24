import assert from "node:assert/strict";
import {test} from "node:test";
import * as THREE from "three";
import {orbitPlan,GRAVITY} from "../app/orbitPlan";
import {createComet,createCometMask,createCometMotion,planComet} from "../app/vistaComet";

const sun=new THREE.Vector3(.3,-.6,.7).normalize();
const moon=new THREE.Vector3(-.2,.3,.1).normalize();
const worlds=[{direction:new THREE.Vector3(.15,.13,-1).normalize(),extent:.3}];

test("occasional exterior comets preserve orbital energy, safe periapsis and illumination",()=>{
  let count=0;
  for(let seed=0;seed<1024;seed++){
    const p=orbitPlan(seed,.4);
    const c=planComet(p,seed,sun,moon,worlds);
    assert.deepEqual(planComet(p,seed,sun,moon,worlds),c);
    if(!c)continue;
    count++;
    const {position,direction,velocity,ion,trail,extent}=c;
    const hill=p.starDistance*Math.cbrt(p.primary.mass/(3*p.starMass));
    const mu=GRAVITY*p.starMass;
    const inverseAxis=2/position.length()-velocity.lengthSq()/mu;
    const momentum2=position.clone().cross(velocity).lengthSq();
    const e=Math.sqrt(1-momentum2*inverseAxis/mu);
    assert.ok(inverseAxis>0&&Math.abs(e-c.eccentricity)<1e-10);
    assert.ok((1-e)/inverseAxis>p.starDistance+5*hill);
    assert.ok(position.clone().addScaledVector(sun,p.starDistance).normalize().distanceTo(direction)<1e-10);
    assert.ok(ion.distanceTo(sun.clone().negate().projectOnPlane(direction).normalize())<1e-10);
    assert.ok(trail.distanceTo(velocity.clone().negate().projectOnPlane(direction).normalize())<1e-10);
    assert.ok(Math.abs(ion.dot(trail))<.94);
    assert.ok(direction.angleTo(sun)>extent+.42 && direction.angleTo(moon)>extent+.42);
    assert.ok(direction.angleTo(worlds[0].direction)>extent+worlds[0].extent);
    assert.ok(direction.y>Math.sin(extent));
  }
  assert.ok(count>=307&&count<=410);
});

test("the compositor has one batched mesh inside its angular envelope and uses the shared clock",()=>{
  const p=orbitPlan(0,.4);
  const c=planComet(p,0,sun,moon,worlds);
  assert.ok(c);
  const clock={value:15};
  const mesh=createComet(c,1,clock);
  mesh.updateMatrixWorld();
  const material=mesh.material as THREE.ShaderMaterial;
  assert.equal(material.uniforms.clock,clock);
  assert.equal(material.depthWrite,false);
  assert.equal(mesh.renderOrder,-28.99);
  assert.equal(mesh.children.length,0);
  assert.equal(mesh.geometry.groups.length,0);
  const position=mesh.geometry.getAttribute("position");
  const trace=mesh.geometry.getAttribute("trace");
  const parts=new Set<number>();
  for(let i=0;i<position.count;i++){
    const ray=new THREE.Vector3().fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld).normalize();
    assert.ok(ray.angleTo(c.direction)<c.extent);
    parts.add(trace.getZ(i));
  }
  assert.deepEqual(parts,new Set([0,1,2,3]));
  mesh.geometry.dispose();
  material.dispose();
});

test("an obstructed or invalid sightline can never force a comet into view",()=>{
  const p=orbitPlan(0,.4);
  assert.equal(planComet(p,0,new THREE.Vector3(),moon,worlds),null);
  assert.equal(planComet(p,0,sun,moon,[{direction:moon,extent:Math.PI-.3}]),null);
});

test("comet motion follows the host frame, keeps its anti-solar tail and seeks mask and head together",()=>{
  const orbit=orbitPlan(0,.4);
  const c=planComet(orbit,0,sun,moon,worlds);
  assert.ok(c);
  const mesh=createComet(c,1,{value:0});
  const mask=createCometMask(mesh);
  const material=mask.material as THREE.ShaderMaterial;
  assert.equal(mask.geometry,mesh.geometry);
  assert.equal(mask.renderOrder,-28.4);
  assert.equal(material.colorWrite,false);
  assert.ok(material.depthTest && material.depthWrite);
  const trace=mesh.geometry.getAttribute("trace");
  const index=mesh.geometry.getIndex()!;
  let solid=0;
  for(let k=0;k<index.count;k+=3){
    const count=[k,k+1,k+2].filter(i=>trace.getZ(index.getX(i))>2.5).length;
    assert.ok(count===0||count===3);
    if(count===3)solid++;
  }
  assert.equal(solid,7);
  const seek=createCometMotion(c,orbit,sun,mesh,mask);
  const a=c.periapsis/(1-c.eccentricity),R=orbit.starDistance;
  const year=2*Math.PI*Math.sqrt(a**3/(GRAVITY*orbit.starMass));
  const pole=new THREE.Vector3(0,1,0).projectOnPlane(sun).normalize();
  const turn=-year*Math.sqrt(GRAVITY*(orbit.starMass+orbit.primary.mass)/R**3);
  const next=c.position.clone().applyAxisAngle(pole,turn).addScaledVector(sun,R).normalize();
  const bend=(mesh.material as THREE.ShaderMaterial).uniforms.bend.value as THREE.Vector2;
  for(const seconds of [0,year,60,year/2,-year,0]){
    seek(seconds);
    const ray=mesh.position.clone().normalize();
    assert.ok(ray.distanceTo(new THREE.Vector3(0,0,-1).applyQuaternion(mesh.quaternion))<1e-9);
    assert.ok(new THREE.Vector3(1,0,0).applyQuaternion(mesh.quaternion)
      .distanceTo(sun.clone().negate().projectOnPlane(ray).normalize())<1e-9);
    assert.deepEqual(mesh.position,mask.position);
    assert.ok(mesh.quaternion.equals(mask.quaternion));
    assert.deepEqual(mesh.scale,mask.scale);
    if(seconds===0){
      assert.ok(ray.distanceTo(c.direction)<1e-9);
      assert.ok(bend.length()<1e-9);
    }else if(seconds===year)assert.ok(ray.distanceTo(next)<1e-9);
    else assert.ok(ray.distanceTo(c.direction)>1e-7);
  }
  mesh.geometry.dispose();
  (mesh.material as THREE.Material).dispose();
  material.dispose();
});

test("a collinear polar conjunction still gives a finite orthonormal display basis",()=>{
  const p=orbitPlan(0,.4);
  const c=planComet(p,0,sun,moon,worlds);
  assert.ok(c);
  const light=new THREE.Vector3(0,1,0);
  const v=Math.sqrt(GRAVITY*p.starMass*(1+c.eccentricity)/c.periapsis);
  c.direction.copy(light).negate();
  c.ion.set(0,0,1);
  c.trail.set(-1,0,0);
  c.position.copy(c.direction).multiplyScalar(c.periapsis);
  c.velocity.set(v,0,0);
  const comet=createComet(c,1,{value:0});
  const seek=createCometMotion(c,p,light,comet);
  for(const seconds of [0,1e-6,-1e-6,1000]){
    seek(seconds);
    assert.ok(Math.abs(comet.quaternion.length()-1)<1e-9);
    assert.ok(Math.abs(comet.position.length()-250)<1e-9);
  }
  comet.geometry.dispose();
  (comet.material as THREE.Material).dispose();
});
