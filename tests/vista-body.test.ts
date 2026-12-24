import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createVistaBody,createVistaOccluder,createVistaSystem } from "../app/vistaBody";

type Mesh=THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>;

test("the vista shares the live sky clock, draws in atmosphere order and leaves the star pass untouched",()=>{
  const clock={value:13},bearing=new THREE.Vector3(-2,1,-1),sun=new THREE.Vector3(1,1,-2);
  const tint=new THREE.Color(0x69aec1);
  const body=createVistaBody(bearing,sun,tint,227,.73,clock);
  const meshes=body.children as Mesh[];
  assert.equal(body.renderOrder,0);
  assert.deepEqual(meshes.map(m=>m.renderOrder),[-28.86,-28.85,-28.84]);
  assert.equal(meshes[0].material,meshes[2].material);
  let triangles=0;
  clock.value=14;
  for(const {geometry,material} of meshes){
    assert.equal(material.uniforms.bodyClock,clock);
    assert.equal(material.uniforms.visibility.value,.73);
    assert.equal(material.uniforms.dye.value.getHex(),tint.getHex());
    assert.equal(material.depthWrite,false);
    assert.equal(material.depthTest,false);
    assert.equal(material.transparent,false);
    assert.equal(material.blending,THREE.CustomBlending);
    assert.equal(material.toneMapped,false);
    assert.ok(Object.values(material.uniforms).every(u=>!(u.value instanceof THREE.Texture)));
    triangles+=(geometry.index?.count??geometry.getAttribute("position").count)/3;
  }
  assert.ok(triangles<2400);
  assert.deepEqual(bearing.toArray(),[-2,1,-1]);
  assert.deepEqual(sun.toArray(),[1,1,-2]);
});

test("live depth uses the painted limb and leaves the atmosphere and ring gaps open",()=>{
  const body=createVistaBody(new THREE.Vector3(1,.2,.4),new THREE.Vector3(-1,.5,-1),new THREE.Color(0x8833aa),67,1,{value:0});
  const mask=createVistaOccluder(body);
  assert.deepEqual(mask.position,body.position);
  assert.deepEqual(mask.scale,body.scale);
  assert.ok(mask.quaternion.equals(body.quaternion));
  assert.equal(mask.children.length,3);
  mask.children.forEach((child,i)=>{
    const {geometry,material}=child as Mesh;
    assert.equal(geometry,(body.children[i] as Mesh).geometry);
    assert.ok(material.depthWrite && material.depthTest && !material.colorWrite);
    assert.equal(material.alphaToCoverage,i!==1);
    if(i!==1)assert.match(material.fragmentShader,/if\(lane.y>.5\)discard;[\s\S]*dust\(lane.x\)/);
  });
});

test("the tilted equator and incident sun remain in the same frame at all sky bearings",()=>{
  const solar=new THREE.Vector3(.63,-.47,.27).normalize(),tint=new THREE.Color(0xdda889);
  for(const axis of [new THREE.Vector3(0,1,0),new THREE.Vector3(0,-1,0),new THREE.Vector3(-.8,.1,.6)]){
    const body=createVistaBody(axis,solar,tint,199,1,{value:0});
    const repeat=createVistaBody(axis,solar,tint,199,1,{value:98});
    const other=createVistaBody(axis,solar,tint,200,1,{value:0});
    assert.ok(body.quaternion.equals(repeat.quaternion));
    assert.ok(!body.quaternion.equals(other.quaternion));
    assert.ok(Math.abs(body.position.length()-250)<1e-8);
    assert.ok(body.position.clone().normalize().distanceTo(axis.clone().normalize())<1e-8);
    const radius=THREE.MathUtils.radToDeg(Math.asin(body.scale.x/body.position.length()));
    assert.ok(radius>=7 && radius<=10);
    body.updateMatrixWorld();
    const [back,globe,front]=body.children as Mesh[];
    const uniforms=globe.material.uniforms,eye=uniforms.observer.value as THREE.Vector3;
    assert.ok(body.localToWorld(eye.clone()).length()<1e-8);
    assert.ok(uniforms.sunward.value.clone().applyQuaternion(body.quaternion).distanceTo(solar)<1e-8);
    assert.ok(eye.y>0 && eye.z>0);
    for(const ring of [back,front]){
      const position=ring.geometry.getAttribute("position");
      const uv=ring.geometry.getAttribute("uv");
      for(let i=0;i<position.count;i++){
        const p=new THREE.Vector3().fromBufferAttribute(position,i);
        if(uv.getY(i)===1){
          // The tangent disc is perpendicular to the actual sightline.
          assert.ok(Math.abs(p.dot(eye)-1)<1e-5);
        }else{
          assert.equal(p.y,0);
          assert.ok(Math.abs(p.length()-uv.getX(i))<1e-6);
          assert.ok(p.dot(eye)*(ring===front?1:-1)>-1e-6);
        }
      }
    }
  }
});

test("a single scene shares globe buffers while unringed worlds cast no belt shadow or ring mask",()=>{
  const worlds=(["frost","caldera","ocean"] as const).map((terrain,i)=>({
    direction:new THREE.Vector3(i,.3,-1).normalize(),terrain,ringed:i===1,
    angularRadius:.05+i*.035,extent:.15,dye:new THREE.Color(0xeef4f9),seed:18+i,
  }));
  const clock={value:32},sun=new THREE.Vector3(.7,.2,-.8).normalize();
  const bodies=createVistaSystem(worlds,sun,1,clock,false);
  const first=bodies[0].getObjectByName("mineral-globe") as Mesh;
  const surfaces=new Set<number>();
  for(const [i,body] of bodies.entries()){
    const world=worlds[i],globe=body.getObjectByName("mineral-globe") as Mesh;
    const mask=createVistaOccluder(body);
    const depth=mask.getObjectByName("mineral-globe-eclipse") as Mesh;
    assert.equal(first.geometry,globe.geometry);
    assert.equal(depth.geometry,globe.geometry);
    assert.equal(mask.children.length,world.ringed?3:1);
    assert.equal(body.children.length,world.ringed?3:2);
    assert.equal(globe.material.uniforms.hasBelt.value,world.ringed);
    assert.equal(globe.material.uniforms.bodyClock,clock);
    assert.equal(globe.material.fragmentShader,first.material.fragmentShader);
    assert.ok(Math.abs(Math.asin(body.scale.x/body.position.length())-world.angularRadius)<1e-7);
    surfaces.add(globe.material.uniforms.surfaceKind.value);
  }
  assert.equal(surfaces.size,3);
  const separate=createVistaSystem(worlds,sun,1,clock,false);
  assert.notEqual((separate[0].getObjectByName("mineral-globe") as Mesh).geometry,first.geometry);
});

test("the computed equator, spin and permitted ring span drive the colour, shadow and depth passes",()=>{
  const sun=new THREE.Vector3(.6,-.1,.2).normalize();
  for(const outer of [1.5,1.71,1.94]){
    const plan={terrain:"jet" as const,ringed:true,angularRadius:.11,
      spinRate:-.005,ringRate:.018,ringOuter:outer,axialTilt:.43,roll:-.66};
    const body=createVistaBody(new THREE.Vector3(0,0,-1),sun,new THREE.Color(),22,1,{value:9},false,plan);
    const mask=createVistaOccluder(body);
    const [back,globe,front]=body.children as Mesh[];
    const expected=new THREE.Group().rotateZ(plan.roll).rotateX(plan.axialTilt);
    assert.ok(body.quaternion.angleTo(expected.quaternion)<1e-7);
    const {ringProfile,spinRate,ringRate}=globe.material.uniforms;
    assert.equal(spinRate.value,plan.spinRate);
    assert.equal(ringRate.value,plan.ringRate);
    const {eclipseA,eclipseB}=globe.material.uniforms;
    assert.notEqual(eclipseA.value,eclipseB.value);
    for(const eclipse of [eclipseA,eclipseB]){
      assert.deepEqual(eclipse.value.toArray(),[0,0,0,0]);
    }
    eclipseA.value.set(1,-.2,3,.06);
    eclipseB.value.set(.4,.3,6,.09);
    const {x,y,z,w}=ringProfile.value as THREE.Vector4;
    assert.ok(Math.abs(1.17+(outer-1.17)*x-1.94)<1e-7);
    assert.ok(y-z>1.35 && y+z<1.79 && Math.abs(w-y)>z && w>1.35 && w<1.79);
    for(const lane of [back,front]){
      const shadow=mask.getObjectByName(lane.name+"-eclipse") as Mesh;
      assert.equal(lane.material.uniforms.ringProfile,ringProfile);
      assert.equal(lane.material.uniforms.eclipseA,eclipseA);
      assert.equal(lane.material.uniforms.eclipseB,eclipseB);
      assert.equal(shadow.material.uniforms.ringProfile,ringProfile);
      assert.equal(shadow.geometry,lane.geometry);
      const coords=lane.geometry.getAttribute("uv"),vertices=lane.geometry.getAttribute("position");
      let radius=0;
      for(let i=0;i<coords.count;i++){
        if(coords.getY(i)===1)continue;
        const r=new THREE.Vector3().fromBufferAttribute(vertices,i).length();
        assert.ok(Math.abs(r-coords.getX(i))<1e-6);
        radius=Math.max(radius,r);
      }
      assert.ok(Math.abs(radius-outer)<1e-6);
    }
  }
});

test("airless moons have repeatable spherical impact fields, no gas annulus and the exact live silhouette",()=>{
  const plan={terrain:"basalt" as const,ringed:false,angularRadius:.018,axialTilt:.21,roll:.24,spinRate:0};
  const create=(seed:number,clock:number)=>createVistaBody(new THREE.Vector3(-1,.8,-1),
    new THREE.Vector3(.6,.5,.1),new THREE.Color(),seed,.9,{value:clock},false,plan);
  const body=create(92,0),mask=createVistaOccluder(body);
  assert.equal(body.children.length,1);
  assert.equal(mask.children.length,1);
  const solid=body.children[0] as Mesh;
  assert.equal(solid.name,"mineral-globe");
  assert.equal(solid.geometry,(mask.children[0] as Mesh).geometry);
  assert.equal(solid.material.uniforms.spinRate.value,0);
  function field(group:THREE.Group){
    return (group.children[0] as Mesh).material.uniforms.impacts.value as Float32Array;
  }
  const data=field(body);
  assert.deepEqual(data,field(create(92,55)));
  assert.notDeepEqual(data,field(create(93,55)));
  assert.ok(data.length>=32);
  for(let i=0;i<data.length;i+=4){
    assert.ok(Math.abs(Math.hypot(data[i],data[i+1],data[i+2])-1)<1e-6);
    assert.ok(1/data[i+3]>.07 && 1/data[i+3]<.40);
  }
});
