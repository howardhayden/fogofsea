import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import {createAtmospherePlan, createWaveFieldPlan} from "../app/environmentVisuals";
import {streamOceanHeights} from "../app/oceanMotion";
import {addSurfaceWaterPaint} from "../app/oceanPaint";
import {ScenePaintTextures} from "../app/scenePaintTextures";
import {finishVessel, vesselGlowDepth} from "../app/vesselFinish";
import {bindVista} from "../app/vistaLight";

function compile(material:THREE.Material,source=THREE.ShaderLib.standard){
  const shader={...source,uniforms:{},defines:{}} as unknown as Parameters<THREE.Material["onBeforeCompile"]>[0];
  material.onBeforeCompile(shader,{} as THREE.WebGLRenderer);
  return shader;
}

test("all hulls and aircraft use the same linear probe in the opaque finish only",()=>{
  const probe=new THREE.Texture();
  for(const family of ["SHIP","AIR","SUB"]){
    const mat=new THREE.MeshStandardMaterial();
    finishVessel(mat,false,family==="SUB",family==="SHIP"?
      {length:4,beam:.8,deckY:.2,bridgeX:0,bridgeZ:0,id:18}:undefined);
    const direct=mat.customProgramCacheKey();
    assert.doesNotMatch(compile(mat).fragmentShader,/vistaProbe|vistaRadiance/);
    bindVista(mat,probe);
    const shader=compile(mat);
    assert.notEqual(mat.customProgramCacheKey(),direct);
    assert.equal(shader.uniforms.vistaProbe.value,probe);
    assert.doesNotMatch(shader.vertexShader,/vistaProbe/);
    const fragment=shader.fragmentShader;
    assert.match(fragment,/vistaRadiance\(vec3\(east,abs\(reflectedY\),south\)\)/);
    assert.match(fragment,/if \(opening>0\. && windowLight>0\.\) \{[^}]*vistaRadiance\(airRay\)[^}]*\.43\*opening\);/);
    assert.ok(fragment.lastIndexOf("vistaRadiance(")<fragment.indexOf("#include <opaque_fragment>"));
    const depth=compile(vesselGlowDepth(mat)!,THREE.ShaderLib.depth);
    assert.doesNotMatch(depth.fragmentShader+depth.vertexShader,/vistaProbe/);
    mat.dispose();
  }
  probe.dispose();
});

test("the ocean samples the shared sky once per displaced vertex and preserves ripple and Fresnel shading",()=>{
  const weather={seed:19,regionId:"equatorial-convergence",climate:"ocean",season:"summer",time:"night",
    clouds:"clear",precipitation:"none",storming:false,seaState:2,visibility:15,windSpeed:8,windHeading:40} as const;
  const atmosphere=createAtmospherePlan({...weather,lightningCapable:false});
  const plan=createWaveFieldPlan({...weather,currentSpeed:1,currentHeading:20,waveHeading:22});
  const material=new THREE.MeshStandardMaterial(),probe=new THREE.Texture();
  const grid=new THREE.PlaneGeometry(12,12,20,20),water=new THREE.Mesh(grid,material);
  const textures=new ScenePaintTextures();
  addSurfaceWaterPaint(material,plan,"night",{colors:[0,0,0],atmosphere},false,textures);
  const direct=material.customProgramCacheKey();
  assert.doesNotMatch(compile(material).vertexShader,/vistaProbe|seaVista/);
  bindVista(material,probe);
  assert.notEqual(material.customProgramCacheKey(),direct);
  streamOceanHeights(water,plan,new THREE.Color(),false);
  const shader=compile(material);
  assert.equal(shader.uniforms.vistaProbe.value,probe);
  const vertex=shader.vertexShader.slice(shader.vertexShader.indexOf("void main()"));
  assert.match(vertex,/transformed.z=seaElevation;[\s\S]*seaPoint = transformed;[\s\S]*seaSlope = swellSlope[\s\S]*seaVista=vistaRadiance/);
  assert.equal(vertex.match(/vistaRadiance\(/g)?.length,1);
  assert.match(vertex,/vec3\(seaPoint.x,seaPoint.z,-seaPoint.y\)-cameraPosition/);
  assert.doesNotMatch(shader.fragmentShader,/vistaProbe|vistaRadiance/);
  assert.match(shader.fragmentShader,/mix\(reflected,seaVista,skyWeight\)[\s\S]*nightWater\(bounce\)[\s\S]*fresnel \* openSky/);
  assert.equal(shader.uniforms.seaAurora.value,0);
  assert.match(shader.fragmentShader,/if\(elevation>0\.\) reflected \+= nightWater\(bounce\).*smoothstep\(0\.,\.135,elevation\)/);
  // A north-facing ray still gets all four time-varying folds. Southward
  // rays retain the painted reflection even where the aurora mask vanishes.
  const polar=new THREE.MeshStandardMaterial();
  addSurfaceWaterPaint(polar,plan,"night",{colors:[0,0,0],atmosphere,aurora:.7},false,textures);
  const lit=compile(polar);
  assert.equal(lit.uniforms.seaAurora.value,.7);
  const night=lit.fragmentShader.split("vec3 nightWater(vec3 ray) {")[1].split("}")[0];
  assert.match(night,/textureLod\(seaBrush[\s\S]*if\(seaAurora==0\. \|\| ray.y<=-\.12\) return high;[\s\S]*high\+polar\*seaAurora.*smoothstep\(-\.12,\.54,ray.y\)/);
  assert.equal(night.split("return high;")[1].match(/sin\(/g)?.length,4);
  polar.dispose();
  assert.doesNotMatch(compile(water.customDepthMaterial!,THREE.ShaderLib.depth).vertexShader,/vistaProbe/);
  grid.dispose();material.dispose();textures.dispose();probe.dispose();
});
