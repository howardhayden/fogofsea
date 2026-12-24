import assert from "node:assert/strict";
import {test} from "node:test";
import * as THREE from "three";
import {orbitPlan,GRAVITY} from "../app/orbitPlan";
import {surfaceFrame} from "../app/orbitalView";
import {auditComet,createComet,createCometMask,createCometMotion,planComet} from "../app/vistaComet";

const site={latitude:9,longitude:-134,day:12,hour:23};

test("comets stay in empty orbital bands and obey energy, momentum and illumination",()=>{
  let count=0,inner=0,outer=0;
  const directions=new Set<number>();
  for(let seed=0;seed<1024;seed++){
    const p=orbitPlan(seed,.4),frame=surfaceFrame(p,seed,site);
    const c=planComet(p,seed,frame);
    assert.deepEqual(planComet(p,seed,frame),c);
    if(!c)continue;
    count++;
    assert.deepEqual(auditComet(p,c),[]);
    const {position,direction,velocity,ion,trail}=c;
    const mu=GRAVITY*p.starMass;
    const inverseAxis=2/position.length()-velocity.lengthSq()/mu;
    const momentum2=position.clone().cross(velocity).lengthSq();
    const e=Math.sqrt(1-momentum2*inverseAxis/mu);
    assert.ok(inverseAxis>0&&Math.abs(e-c.eccentricity)<1e-10);
    const q=(1-e)/inverseAxis,Q=(1+e)/inverseAxis;
    for(const t of [{axis:p.starDistance,eccentricity:0,body:p.primary},...p.siblings]){
      const hill=t.axis*Math.cbrt(t.body.mass/(3*p.starMass));
      assert.ok(Q<t.axis*(1-t.eccentricity)-5*hill||q>t.axis*(1+t.eccentricity)+5*hill);
    }
    if(Q<p.starDistance)inner++;
    if(q>p.starDistance)outer++;
    const star=frame.starVector(new THREE.Vector3(),0);
    const projected=frame.inertialAt(new THREE.Vector3(),position,0).add(star).normalize();
    const motion=frame.inertialAt(new THREE.Vector3(),velocity,0);
    assert.ok(projected.distanceTo(direction)<1e-10);
    assert.ok(ion.distanceTo(star.negate().projectOnPlane(direction).normalize())<1e-9);
    assert.ok(trail.distanceTo(motion.negate().projectOnPlane(direction).normalize())<1e-10);
    assert.ok(c.activity>0&&c.activity<=1&&c.length>=0&&c.length<=.195);
    directions.add((direction.x<0?1:0)+(direction.y<0?2:0)+(direction.z<0?4:0));
  }
  assert.ok(count>=307&&count<=410&&inner>100&&outer>20);
  assert.equal(directions.size,8);
});

test("the comet audit rejects a false state vector, nonorthogonal basis and crossing planet",()=>{
  const p=orbitPlan(0,.4);
  const c=planComet(p,0,surfaceFrame(p,0,site));
  assert.ok(c);
  assert.ok(auditComet(p,{...c,velocity:c.velocity.clone().multiplyScalar(2)}).includes("ellipse"));
  assert.ok(auditComet(p,{...c,peri:c.quad}).includes("basis"));
  const overlap={...p.siblings[0],axis:c.periapsis};
  assert.ok(auditComet({...p,siblings:[overlap]},c).includes("sibling"));
});

test("a single batched mesh retains the shared clock and projected envelope",()=>{
  const p=orbitPlan(0,.4);
  const c=planComet(p,0,surfaceFrame(p,0,site));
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
    const scale=trace.getZ(i)<1.5?material.uniforms.plumeScale:material.uniforms.headScale;
    const ray=new THREE.Vector3().fromBufferAttribute(position,i).multiplyScalar(scale.value).applyMatrix4(mesh.matrixWorld).normalize();
    assert.ok(ray.angleTo(c.direction)<c.extent);
    parts.add(trace.getZ(i));
  }
  assert.deepEqual(parts,new Set([0,1,2,3]));
  mesh.geometry.dispose();
  material.dispose();
});

test("live motion, new dates and revisited cameras agree on the same ellipse, tails and mask",()=>{
  const orbit=orbitPlan(0,.4),frame=surfaceFrame(orbit,0,site);
  const c=planComet(orbit,0,frame);
  assert.ok(c);
  const mesh=createComet(c,1,{value:0});
  const mask=createCometMask(mesh);
  const material=mask.material as THREE.ShaderMaterial;
  assert.equal(mask.geometry,mesh.geometry);
  assert.equal(mask.renderOrder,-28.4);
  assert.equal(material.colorWrite,false);
  assert.ok(material.depthTest && material.depthWrite);
  assert.equal(material.uniforms.headScale,(mesh.material as THREE.ShaderMaterial).uniforms.headScale);
  const trace=mesh.geometry.getAttribute("trace");
  const index=mesh.geometry.getIndex()!;
  let solid=0;
  for(let k=0;k<index.count;k+=3){
    const count=[k,k+1,k+2].filter(i=>trace.getZ(index.getX(i))>2.5).length;
    assert.ok(count===0||count===3);
    if(count===3)solid++;
  }
  assert.equal(solid,7);
  const seek=createCometMotion(c,orbit,frame,mesh,mask);
  for(const day of [0,12,900,42,-255,12]){
    const then=surfaceFrame(orbit,0,{...site,day});
    const next=planComet(orbit,0,then);
    assert.ok(next);
    assert.deepEqual([c.peri,c.quad,c.eccentricity,c.periapsis],[next.peri,next.quad,next.eccentricity,next.periapsis]);
    const seconds=then.epoch-frame.epoch;
    seek(seconds);
    const ray=mesh.position.clone().normalize();
    assert.ok(ray.distanceTo(new THREE.Vector3(0,0,-1).applyQuaternion(mesh.quaternion))<1e-9);
    assert.ok(ray.distanceTo(next.direction)<1e-9);
    assert.ok(new THREE.Vector3(1,0,0).applyQuaternion(mesh.quaternion).distanceTo(next.ion)<1e-9);
    assert.deepEqual(mesh.position,mask.position);
    assert.ok(mesh.quaternion.equals(mask.quaternion));
    assert.deepEqual(mesh.scale,mask.scale);
    const uniforms=(mesh.material as THREE.ShaderMaterial).uniforms;
    assert.ok(Math.abs(uniforms.plumeScale.value*.195-next.length)<1e-10);
    assert.ok(Math.abs(uniforms.activity.value-next.activity)<1e-10);
    if(day===site.day)assert.ok(uniforms.bend.value.length()<1e-9);
  }
  mesh.geometry.dispose();
  (mesh.material as THREE.Material).dispose();
  material.dispose();
});

test("a collinear conjunction still gives a finite orthonormal display basis",()=>{
  const p=orbitPlan(0,.4);
  const frame=surfaceFrame(p,0,site);
  const c=planComet(p,0,frame);
  assert.ok(c);
  const star=frame.inertialAt(new THREE.Vector3(),c.position,0);
  const aligned={...frame,starVector:(out:THREE.Vector3)=>out.copy(star)};
  const comet=createComet(c,1,{value:0});
  const seek=createCometMotion(c,p,aligned,comet);
  for(const seconds of [0,1e-6,-1e-6,1000]){
    seek(seconds);
    assert.ok(Math.abs(comet.quaternion.length()-1)<1e-9);
    assert.ok(Math.abs(comet.position.length()-250)<1e-9);
  }
  comet.geometry.dispose();
  (comet.material as THREE.Material).dispose();
});
