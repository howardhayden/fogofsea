import assert from "node:assert/strict";
import test from "node:test";
import { sculptBenthicAnimal, type BenthicAnimal } from "../app/benthicAnimals";

const animals:BenthicAnimal[]=["crab","lobster","shrimp","anemone","star","brittle","cucumber","urchin"];

test("every seabed animal keeps its unit footprint, ground contact and animation weights across both detail tiers",()=>{
  for(const kind of animals) for(const seed of [0,1,13,349,0xffffffff]) for(const detail of [false,true]){
    const geometry=sculptBenthicAnimal(kind,seed,detail);
    const {min,max}=geometry.boundingBox!;
    assert.ok(Math.abs(Math.max(max.x-min.x,max.z-min.z)-1)<1e-6,kind);
    assert.ok(Math.abs(max.x+min.x)+Math.abs(max.z+min.z)+Math.abs(min.y)<1e-6,kind);
    const {position,normal,color,flex}=geometry.attributes;
    assert.equal(position.count%3,0);
    const triangles=position.count/3;
    assert.ok(detail ? triangles>=400 && triangles<=1800 : triangles<=140,kind);
    assert.equal(normal.count,position.count);
    assert.equal(color.count,position.count);
    assert.equal(flex.count,position.count);
    assert.equal(flex.itemSize,1);
    assert.ok(flex.array.every(v=>v>=0 && v<=1) && flex.array.some(v=>v>0),kind);
    assert.ok(color.array.every(c=>c>=0 && c<=1),kind);
    assert.ok(position.array.every(Number.isFinite),kind);
    for(let i=0;i<position.count;i+=3) {
      const length=Math.hypot(normal.getX(i),normal.getY(i),normal.getZ(i));
      assert.ok(Math.abs(length-1)<1e-5,kind);
    }
    geometry.dispose();
  }
});

test("benthic paint and silhouettes survive a rebuild and distinguish all eight animals",()=>{
  const profiles=new Set<string>();
  for(const kind of animals) {
    const a=sculptBenthicAnimal(kind,73,true),b=sculptBenthicAnimal(kind,73,true);
    for(const channel of ["position","color","normal","flex"])assert.deepEqual(a.attributes[channel].array,b.attributes[channel].array);
    const vertices=a.attributes.position;
    const outline=Array.from({length:16},(_,i)=>{
      const dx=Math.cos(i*Math.PI/8), dz=Math.sin(i*Math.PI/8);
      let extent=0;
      for(let j=0;j<vertices.count;j++)extent=Math.max(extent,dx*vertices.getX(j)+dz*vertices.getZ(j));
      return Math.round(extent*100);
    });
    profiles.add(outline.join(","));
    a.dispose();
    b.dispose();
  }
  assert.equal(profiles.size,animals.length);
});
