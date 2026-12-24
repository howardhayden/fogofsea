import assert from "node:assert/strict";
import test from "node:test";
import { InstancedMesh, PerspectiveCamera, Scene } from "three";
import { sculptCoral } from "../app/benthicCorals";
import { interstices } from "../app/reefShelter";
import { marineRegions } from "../app/marineRegions";
import { getSubsurfaceLifeProfile } from "../app/viewModel";
import { planSeabed, type Occupant, type Outcrop } from "../app/seabedEcology";
import { createSeabed } from "../app/seabedGarden";
import type { SubseaLight } from "../app/reefLight";

test("indexed reef meshes retain all triangles and pigments at both viewing distances",()=>{
  for(const kind of ["boulder","staghorn","table","vase","sponge"] as const)for(const close of [true,false]){
    const original=sculptCoral(kind,646,close);
    const shared=sculptCoral(kind,646,close,true);
    const ids=shared.index!;
    for(const name of ["position","color"]){
      const from=original.attributes[name],to=shared.attributes[name];
      assert.equal(from.count,ids.count);
      assert.ok(to.count<.35*from.count);
      for(let i=0;i<ids.count;i++){
        const j=ids.getX(i);
        assert.equal(from.getX(i),to.getX(j));
        assert.equal(from.getY(i),to.getY(j));
        assert.equal(from.getZ(i),to.getZ(j));
      }
    }
    shared.dispose();
    original.dispose();
  }
});

test("a crevice is discovered between existing colonies and vanishes if either flank is missing",()=>{
  const head=(x:number,id:number):Occupant=>({x,y:0,z:0,id,size:.022,heading:0,phase:0,
    tint:.5,kind:"boulder",stand:false});
  const a=head(-.015,0),b=head(.015,1);
  const ledge:Outcrop={x:0,y:0,z:0,rx:1,rz:1,rise:1,angle:0,residents:[a,b]};
  const before=structuredClone(ledge);
  const gaps=()=>interstices(ledge,()=>0,1,true);
  const [gap]=gaps();
  assert.equal(gap.left,a);
  assert.equal(gap.right,b);
  assert.ok(Math.abs(gap.x)<1e-7 && gap.z===0);
  assert.ok(Math.abs(gap.size-(.03-2*.43*.022))<1e-7);
  assert.deepEqual(ledge,before);
  ledge.residents.pop();
  assert.equal(gaps().length,0);
  ledge.residents.push(b,head(0,2));
  assert.equal(gaps().length,0);
});

test("all three reef regions have repeatable inhabited spaces bounded by living neighbors",()=>{
  for(const r of marineRegions.slice(0,3)){
    const p=getSubsurfaceLifeProfile(r.climate,r.name,3,r.id);
    const sample=()=>{
      const {site}=planSeabed(p,1243);
      const used=new Set(site.residents.map(m=>m.refuge?.home));
      used.delete(undefined);
      assert.ok(used.size>=16 && used.size<=22);
      return [...used].map(h=>{
        const {left,right,x,y,z,cos,sin,size,floor}=h!;
        assert.ok(site.residents.includes(left) && site.residents.includes(right));
        assert.ok((left.x-x)*cos-(left.z-z)*sin<0);
        assert.ok((right.x-x)*cos-(right.z-z)*sin>0);
        assert.equal(y,floor(x,z));
        assert.ok(size>=.0047 && size<=.027);
        return [left.id,right.id,x,y,z,size];
      });
    };
    assert.deepEqual(sample(),sample());
  }
});

test("stationary reefs reuse buffers while animals move and a returning camera restores every slot",()=>{
  const r=marineRegions[0];
  const p=getSubsurfaceLifeProfile(r.climate,r.name,3,r.id);
  const scene=new Scene();
  const bed=createSeabed(scene,p,1243,{} as SubseaLight,1,1);
  const camera=new PerspectiveCamera(42,1.6,.0001,450);
  const aim=bed.track(-1,0)!;
  camera.position.setFromSphericalCoords(aim.distance,aim.phi,aim.theta).add(aim.point);
  camera.lookAt(aim.point);
  const pose=camera.position.clone();
  const fixed=scene.getObjectByName("seafloor-staghorn-far") as InstancedMesh;
  const fish=scene.getObjectByName("seafloor-damsel-far") as InstancedMesh;
  bed.update(camera,0);
  const version=fixed.instanceMatrix.version,moving=fish.instanceMatrix.version,count=fixed.count;
  assert.ok(count>0 && fish.count>0);
  const before=fixed.instanceMatrix.array.slice(0,count*16);
  bed.update(camera,1);
  assert.equal(fixed.instanceMatrix.version,version);
  assert.ok(fish.instanceMatrix.version>moving);
  camera.position.x+=.18;
  bed.update(camera,2);
  assert.ok(fixed.instanceMatrix.version>version);
  camera.position.copy(pose);
  bed.update(camera,3);
  assert.equal(fixed.count,count);
  assert.deepEqual(fixed.instanceMatrix.array.slice(0,count*16),before);
});
