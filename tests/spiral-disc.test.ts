import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { projectDisc, spiralDisc } from "../app/spiralDisc";
import { vistaDesign } from "../app/vistaDesign";
import { ScenePaintTextures } from "../app/scenePaintTextures";
import { paintNightCanopy } from "../app/nightSkyPaint";

test("spiral projections preserve distance order and total old starlight through the core",()=>{
  const angles=new Set<number>(),arms=new Set<number>();
  for(let i=0;i<32;i++){
    const design=vistaDesign(485,i);
    const disc=spiralDisc(design);
    assert.deepEqual(disc,spiralDisc(design));
    assert.ok(disc.scaleHeight>0 && disc.observer>0 && disc.opticalDepth>0);
    angles.add(disc.pitch);
    arms.add(disc.arms);
    const projection=projectDisc(disc);
    const {width,height,data}=projection.image;
    assert.ok(data instanceof Uint16Array);
    assert.equal(data.byteLength,8192);
    assert.equal(projection.wrapS,THREE.RepeatWrapping);
    assert.equal(projection.magFilter,THREE.LinearFilter);
    assert.equal(projection.generateMipmaps,false);
    const sum=(i:number)=>{
      let previous=0,light=0;
      for(let j=0;j<height;j++){
        const k=(j*width+i)*4;
        const [old,young,dust,distance]=[0,1,2,3].map((n):number=>THREE.DataUtils.fromHalfFloat(data[k+n]));
        assert.ok([old,young,dust,distance].every(v=>v>=0 && Number.isFinite(v)));
        if(distance===0)assert.equal(old+young+dust,0);
        else {
          assert.ok(distance>previous);
          assert.equal(distance<disc.observer,j<2);
          previous=distance;
        }
        light+=old;
      }
      return light;
    };
    const total=Array.from({length:width},(_,i)=>sum(i));
    // Central sightline integrates an exponential from the observer to
    // zero, then from zero to the edge. Allow for the final taper, finite
    // pixel width and half precision of the tabulated projection.
    const expected=2-Math.exp(-disc.observer)-Math.exp(-4.5);
    assert.ok(Math.abs(total[0]-expected)<.025);
    assert.ok(total[0]>7*total[width/2]);
    assert.equal(total[0],total[width-1]);
    projection.dispose();
  }
  assert.deepEqual(arms,new Set([2,3,4]));
  assert.equal(angles.size,32);
});

test("optical depth changes the absorbing column without changing the light sources",()=>{
  const disc=spiralDisc(vistaDesign(172,71));
  const a=projectDisc(disc),b=projectDisc({...disc,opticalDepth:disc.opticalDepth*2});
  const original=a.image.data;
  assert.ok(original instanceof Uint16Array && b.image.data instanceof Uint16Array);
  for(let i=0;i<original.length;i++){
    const x=THREE.DataUtils.fromHalfFloat(original[i]),y=THREE.DataUtils.fromHalfFloat(b.image.data[i]);
    if(i%4===2)assert.ok(Math.abs(y-2*x)<1e-6);
    else assert.equal(x,y);
  }
  a.dispose();b.dispose();
});

test("the painted fleet shares disc and shaders with Stars, independent of theme, motion and weather",()=>{
  const textures=new ScenePaintTextures({load:()=>new THREE.Texture()});
  const previous=Object.getOwnPropertyDescriptor(globalThis,"document");
  Object.defineProperty(globalThis,"document",{configurable:true,value:{}});
  const materials:THREE.MeshBasicMaterial[]=[];
  const build=(seed:number,chart:boolean)=>{
    const material=new THREE.MeshBasicMaterial();
    materials.push(material);
    const canopy=new THREE.Mesh(new THREE.BufferGeometry(),material);
    paintNightCanopy(material,1,chart,chart?1:.68,textures,undefined,"tide",[],"night",
      {driftX:chart?.03:.21,driftZ:.06},"depth",false,undefined,false,seed,canopy,.004,752,true);
    const shader={uniforms:{},fragmentShader:"#include <color_fragment>",vertexShader:"#include <begin_vertex>"} as
      Parameters<typeof material.onBeforeCompile>[0];
    material.onBeforeCompile(shader,{} as THREE.WebGLRenderer);
    const air=(canopy.children[0] as THREE.Mesh<THREE.InstancedBufferGeometry,THREE.ShaderMaterial>).material;
    canopy.geometry.dispose();
    return {material,shader,air,disc:shader.uniforms.discColumns.value as THREE.DataTexture};
  };
  try {
    const fleet=build(91,false),chart=build(91,true),other=build(92,true);
    assert.equal(chart.disc,fleet.disc);
    assert.notEqual(chart.disc,other.disc);
    assert.notDeepEqual(chart.disc.image.data,other.disc.image.data);
    assert.equal(chart.material.customProgramCacheKey(),fleet.material.customProgramCacheKey());
    assert.equal(chart.shader.fragmentShader,fleet.shader.fragmentShader);
    assert.equal(chart.air.fragmentShader,fleet.air.fragmentShader);
    assert.deepEqual(chart.shader.uniforms.galacticBasis.value,fleet.shader.uniforms.galacticBasis.value);
    assert.notDeepEqual(chart.shader.uniforms.skyKey.value,fleet.shader.uniforms.skyKey.value);
    const bytes=chart.disc.image.data;
    assert.ok(bytes instanceof Uint16Array);
    const profile=bytes.slice();
    chart.material.userData.skyClock.value=1098;
    assert.deepEqual(chart.disc.image.data,profile);
    let releases=0;
    chart.disc.addEventListener("dispose",()=>releases++);
    fleet.material.dispose();
    assert.equal(releases,0);
    chart.material.dispose();
    assert.equal(releases,1);
  } finally {
    for(const material of materials)material.dispose();
    textures.dispose();
    if(previous) Object.defineProperty(globalThis,"document",previous);
    else Reflect.deleteProperty(globalThis,"document");
  }
});
