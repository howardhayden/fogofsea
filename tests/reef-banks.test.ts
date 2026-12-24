import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { marineRegions } from "../app/marineRegions";
import { addReefBanks } from "../app/reefBanks";
import { planSeabed } from "../app/seabedEcology";
import { getSubsurfaceLifeProfile } from "../app/viewModel";

test("tropical bank growth is anchored once per outer ledge and leaves the inspection site free",()=>{
  const material=new THREE.ShaderMaterial();
  for(const r of marineRegions) {
    const p=getSubsurfaceLifeProfile(r.climate,r.name,3,r.id);
    const garden=planSeabed(p,432);
    const scene=new THREE.Scene();
    const banks=addReefBanks(scene,garden,material,361);
    if(p.key!=="reef-shelf"){
      assert.equal(scene.children.length,0);
      assert.equal(banks.length,0);
      continue;
    }
    const matrix=new THREE.Matrix4(),scale=new THREE.Vector3();
    const anchors=new Set(garden.outcrops.slice(1).map(o=>{
      matrix.makeRotationY(o.angle).scale(scale.set(o.rx,o.rise,o.rz)).setPosition(o.x,o.y,o.z);
      return matrix.elements.map(Math.fround).join(",");
    }));
    assert.ok(banks.length<=3);
    for(const bank of banks) {
      assert.equal(bank.parent,scene);
      assert.equal(bank.material,material);
      assert.ok(bank.instanceColor!.array.every(v=>v>0 && v<=1));
      for(let i=0;i<bank.count;i++){
        bank.getMatrixAt(i,matrix);
        assert.ok(anchors.delete(matrix.elements.join(",")));
      }
      bank.dispose();
      bank.geometry.dispose();
    }
    assert.equal(anchors.size,0);
  }
  material.dispose();
});

test("the scalloped shelves stay within the culling envelope, with an open central terrace",()=>{
  const r=marineRegions.find(r=>r.id==="western-tropical-passage")!;
  const garden=planSeabed(getSubsurfaceLifeProfile(r.climate,r.name,3,r.id),74);
  const material=new THREE.ShaderMaterial();
  const build=(seed:number)=>addReefBanks(new THREE.Scene(),garden,material,seed);
  const a=build(75),b=build(75),c=build(76);
  for(const [i,bank] of a.entries()){
    const {position,color,normal}=bank.geometry.attributes;
    assert.ok(position.count/3<=220);
    assert.equal(color.count,position.count);
    assert.ok(color.array.every(v=>v>0 && v<=1));
    assert.deepEqual(position.array,b[i].geometry.attributes.position.array);
    assert.notDeepEqual(position.array,c[i].geometry.attributes.position.array);
    assert.deepEqual(bank.instanceMatrix.array,b[i].instanceMatrix.array);
    const point=new THREE.Vector3();
    for(let j=0;j<position.count;j++) {
      assert.ok(Math.abs(point.fromBufferAttribute(normal,j).lengthSq()-1)<1e-5);
      point.fromBufferAttribute(position,j);
      assert.ok(point.length()<2.9);
      if(point.y>=0)assert.ok(Math.hypot(point.x,point.z)>.75);
    }
  }
  for(const bank of [...a,...b,...c]){
    bank.dispose();
    bank.geometry.dispose();
  }
  material.dispose();
});
