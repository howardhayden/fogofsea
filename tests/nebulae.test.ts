import assert from "node:assert/strict";
import test from "node:test";
import { BufferGeometry, Matrix3, Matrix4, Mesh, MeshBasicMaterial, Texture, Vector3, type WebGLRenderer } from "three";
import { galacticFrame } from "../app/galacticLight";
import { auditCloud,auditComplexes } from "../app/nebulaAudit";
import { cloudLimits,dustColumns,molecularClouds,opticalDepth } from "../app/nebulae";
import { paintNightCanopy,stellarIrradiance } from "../app/nightSkyPaint";
import { ScenePaintTextures } from "../app/scenePaintTextures";
import { createStarfieldPlan } from "../app/starfield";
import { createStarPlacements } from "../app/viewModel";

test("independent charts vary the population and conserve mass, photons and placement",()=>{
  const counts=new Set<number>(),firstClouds=new Set<string>(),clumps=new Set<number>();
  for(let chart=0;chart<256;chart++){
    const clouds=molecularClouds(chart);
    const basis=galacticFrame(chart,chart).basis;
    assert.deepEqual(auditComplexes(clouds,basis),[]);
    counts.add(clouds.length);
    firstClouds.add(clouds[0].centre.toArray().join(","));
    for(const cloud of clouds){
      assert.deepEqual(auditCloud(cloud),[]);
      clumps.add(cloud.knots.length);
      assert.ok(cloud.stars+cloud.gas-cloud.mass<1e-7);
      assert.ok(cloud.ionRadius<=cloud.radius&&cloud.photons*2.17896e-18<=cloud.luminosity);
    }
  }
  assert.deepEqual(molecularClouds(91),molecularClouds(91));
  assert.equal(firstClouds.size,256);
  assert.equal(counts.size,cloudLimits.maximum-cloudLimits.minimum+1);
  assert.ok(clumps.size>=8);
});

test("the validator rejects broken formation and radiation budgets independently",()=>{
  const clouds=molecularClouds(123);
  const c=clouds[0],basis=galacticFrame(123,123).basis;
  assert.ok(auditCloud({...c,dispersion:c.dispersion*10}).includes("virial"));
  assert.ok(auditCloud({...c,freeFall:c.freeFall/3}).includes("collapse"));
  assert.ok(auditCloud({...c,stars:c.mass}).includes("stars"));
  assert.ok(auditCloud({...c,sourceMass:2*c.stars}).includes("stars"));
  assert.ok(auditCloud({...c,ionRadius:1.5*c.radius}).includes("ionization"));
  assert.ok(auditCloud({...c,photons:c.luminosity*1e22}).includes("ionization"));
  assert.ok(auditCloud({...c,opacity:Infinity}).includes("dust"));
  assert.ok(auditCloud({...c,knots:[{...c.knots[0],radius:2*c.radius}]}).includes("knot"));
  assert.ok(auditCloud({...c,knots:[{...c.knots[0],mass:c.mass}]}).includes("population"));
  assert.ok(auditComplexes([c,c],basis).includes("overlap"));
  const far=new Vector3(0,200,0).applyMatrix3(basis.clone().transpose());
  assert.ok(auditComplexes([{...c,centre:far}],basis).includes("off-plane"));
});

test("foreground light survives a finite dusty sightline and embedded sources see the front column only",()=>{
  const c=molecularClouds(433)[0];
  const columns=dustColumns([c]);
  const ray=c.centre.clone().normalize();
  const range=c.centre.length();
  assert.equal(opticalDepth(columns,ray,range-c.radius-.01),0);
  const inside=opticalDepth(columns,ray,range);
  const behind=opticalDepth(columns,ray,range+c.radius+.01);
  assert.ok(inside>0&&behind>inside);
  assert.equal(opticalDepth(columns,ray,range*2),behind);
  assert.equal(opticalDepth(columns,ray.negate(),range*2),0);
});

test("observer rotation preserves all 15,360 positions relative to the disc and their cloud",()=>{
  const base={seed:79,skySeed:92,theme:"dark" as const,placements:createStarPlacements(79,3072),visibleCount:3072};
  const axis=new Vector3(.3,.9,-.2).normalize();
  const skyRotation=new Matrix3().setFromMatrix4(new Matrix4().makeRotationAxis(axis,1.72));
  const a=createStarfieldPlan(base),b=createStarfieldPlan({...base,skyRotation});
  const local=galacticFrame(base.seed,base.skySeed,skyRotation).basis;
  assert.deepEqual(auditComplexes(b.nebulae.map(n=>n.cloud),local),[]);
  const p=new Vector3(),q=new Vector3();
  for(let i=0;i<a.stars.length;i++){
    p.copy(a.stars[i]).applyMatrix3(skyRotation);q.copy(b.stars[i]);
    assert.ok(p.distanceToSquared(q)<1e-18);
    assert.equal(a.stars[i].brightness,b.stars[i].brightness);
  }
  b.nebulae.forEach(({cloud:c},i)=>{
    const old=a.nebulae[i].cloud;
    assert.deepEqual(c.centre,old.centre.clone().applyMatrix3(skyRotation));
    c.knots.forEach((k,j)=>assert.deepEqual(k.centre,old.knots[j].centre.clone().applyMatrix3(skyRotation)));
  });
  const plain=stellarIrradiance(b.stars,true),mixed=stellarIrradiance(b.stars,true,false,b.nebulae);
  assert.notDeepEqual(plain.image.data,mixed.image.data);
  assert.equal(plain.image.data.byteLength,mixed.image.data.byteLength);
  plain.dispose();mixed.dispose();
});

test("seeking sidereal time keeps the dust, companion, illumination and inertial map co-registered without uploads",()=>{
  const textures=new ScenePaintTextures({load:()=>new Texture()});
  const previous=Object.getOwnPropertyDescriptor(globalThis,"document");
  Object.defineProperty(globalThis,"document",{configurable:true,value:{}});
  const material=new MeshBasicMaterial(),canopy=new Mesh(new BufferGeometry(),material);
  try{
    const axis=new Vector3(.5,.5,-.2).normalize(),rate=-.00004;
    const sunAt=(out:Vector3,t:number)=>out.set(1,0,0).applyAxisAngle(axis,rate*t);
    paintNightCanopy(material,1,false,1,textures,undefined,"tide",[],"night",
      {driftX:.05,driftZ:.2},"depth",false,undefined,false,20,canopy,.004,1,true,undefined,{axis,rate,sunAt});
    const shader={uniforms:{},fragmentShader:"#include <color_fragment>",vertexShader:"#include <begin_vertex>"} as
      Parameters<typeof material.onBeforeCompile>[0];
    material.onBeforeCompile(shader,{} as WebGLRenderer);
    const uniforms=shader.uniforms;
    const map=uniforms.skyDensity.value as Texture,revision=map.version;
    const start=galacticFrame(1,20);
    const ray0=new Vector3(.23,.31,-.96).normalize();
    for(const seconds of [0,1,95,25678.45,643,0]){
      material.userData.skyClock.value=seconds;
      const ray=ray0.clone().applyAxisAngle(axis,rate*seconds);
      assert.ok(ray.clone().applyMatrix3(uniforms.chartFromHorizon.value).distanceTo(ray0)<1e-9);
      assert.ok(ray.clone().applyMatrix3(uniforms.galacticBasis.value).distanceTo(ray0.clone().applyMatrix3(start.basis))<1e-9);
      assert.ok(ray.clone().applyMatrix3(uniforms.companionBasis.value).distanceTo(ray0.clone().applyMatrix3(start.satellite))<1e-9);
      assert.deepEqual(uniforms.skySun.value,sunAt(new Vector3(),seconds));
      assert.equal(uniforms.skyDensity.value,map);
      assert.equal(map.version,revision);
    }
  }finally{
    material.dispose();canopy.geometry.dispose();textures.dispose();
    if(previous)Object.defineProperty(globalThis,"document",previous);
    else Reflect.deleteProperty(globalThis,"document");
  }
});
