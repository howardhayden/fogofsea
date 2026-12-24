import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { finishStage } from "../app/finishStage";
import { marineRegions } from "../app/marineRegions";
import { stageOceanDepths } from "../app/oceanDepths";
import { planSeabed, stageGarden } from "../app/seabedEcology";
import { getSubsurfaceLifeProfile } from "../app/viewModel";

const region=marineRegions.find(r=>r.id==="pelagic-island-arc")!;
const profile=getSubsurfaceLifeProfile(region.climate,region.name,3,region.id);

test("resuming a suspended reef after another seed preserves placement and feeding tracks",()=>{
  const seed=527;
  const survey=stageGarden(profile,seed);
  const other=stageGarden(profile,seed+1);
  // Share the main thread while the two surveys are interleaved.
  for(let i=0;i<32;i++){
    assert.deepEqual(survey.next(),{done:false,value:undefined});
    assert.deepEqual(other.next(),{done:false,value:undefined});
  }
  finishStage(other);
  const staged=finishStage(survey);
  const direct=planSeabed(profile,seed);
  assert.equal(staged.residents.length,direct.residents.length);
  assert.deepEqual([...staged.specimens].map(([k,m])=>[k,m.id]),[...direct.specimens].map(([k,m])=>[k,m.id]));
  for(const m of staged.residents){
    const reference=direct.residents[m.id];
    assert.equal(m.x,reference.x);
    assert.equal(m.y,reference.y);
    assert.equal(m.z,reference.z);
    assert.equal(m.kind,reference.kind);
    if(reference.path)assert.deepEqual(m.path,reference.path);
  }
});

test("staged depth preparation keeps the shelf normals identical to the Three.js indexed mesh",()=>{
  const scene=new THREE.Scene();
  const work=stageOceanDepths({scene,water:new THREE.MeshStandardMaterial(),clock:{value:0},
    profile,time:"day",polar:false,lightTheme:true,rockSeed:527});
  assert.equal(scene.children.length,0);
  const bed=finishStage(work);
  const shelf=scene.getObjectByName("sand-and-caustics");
  assert.ok(shelf instanceof THREE.Mesh);
  const expected=shelf.geometry.clone();
  expected.computeVertexNormals();
  assert.deepEqual(shelf.geometry.getAttribute("normal").array,expected.getAttribute("normal").array);
  const names=bed.draws.map(d=>d.mesh.name);
  assert.ok(names.length>0);
  for(let i=0;i<names.length;i+=2){
    assert.equal(names[i+1],names[i].replace(/-far$/,"-near"));
  }
});
