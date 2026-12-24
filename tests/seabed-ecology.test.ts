import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { marineRegions } from "../app/marineRegions";
import { getSubsurfaceLifeProfile } from "../app/viewModel";
import { channelDistance, planSeabed, seabedLife, type Resident } from "../app/seabedEcology";
import { createSeabed, reefPosition } from "../app/seabedGarden";
import { WILDLIFE_UNITS_PER_METRE } from "../app/wildlifeScale";

test("all regional habitats supply dense local communities and accessible specimens at biological scale",()=>{
  const seen=new Set<Resident>(), sites=new Set<string>();
  for(const r of marineRegions) {
    const p=getSubsurfaceLifeProfile(r.climate,r.name,3,r.id);
    const garden=planSeabed(p,1234);
    const {residents,habitat,kinds,specimens,outcrops}=garden;
    assert.equal(garden.id,r.id);
    sites.add(habitat.name);
    assert.ok(residents.filter(m=>!m.stand).length>5000);
    assert.ok(residents.every((m,i)=>m.id===i && kinds.includes(m.kind) && m.size>0 && Number.isFinite(m.x+m.y+m.z+m.size) && m.y<0));
    if(p.seabedY===null)assert.ok(outcrops.every(o=>channelDistance(o.x,o.z)>=4.2));
    for(const kind of kinds){
      const m=specimens.get(kind)!;
      assert.equal(residents[m.id].kind,kind);
      assert.equal(m.stand,false);
      if(kind!==habitat.visitor)assert.equal(m.size,seabedLife[kind][1]*WILDLIFE_UNITS_PER_METRE);
      seen.add(kind);
    }
    const has=(kind:Resident)=>kinds.includes(kind);
    assert.equal(has("kelp"),p.key==="polar-shelf");
    assert.equal(has("staghorn"),p.key==="reef-shelf");
    assert.equal(has("grass"),r.id==="temperate-strait");
    assert.equal(has("table"),r.id==="western-tropical-passage");
    if(has("notothen")||p.seabedY===null)assert.ok(!["red","kelp","wrack","grass","sugar","halimeda"].some(k=>has(k as Resident)));
  }
  assert.equal(sites.size,8);
  assert.deepEqual([...seen].sort(),Object.keys(seabedLife).sort());
});

test("seafloor selection follows moving animals, keeps holdfasts fixed and stays within the instance buffers",()=>{
  const r=marineRegions.find(r=>r.id==="western-tropical-passage")!;
  const p=getSubsurfaceLifeProfile(r.climate,r.name,3,r.id);
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(42,1.6,.0002,450);
  const waves=new THREE.Texture();
  const bed=createSeabed(scene,p,627,{
    seconds:{value:0}, waves:{value:waves}, beam:{value:new THREE.Vector4()},
    midWater:{value:new THREE.Color()},upperWater:{value:new THREE.Color()},deepWater:{value:new THREE.Color()}
  },1,1);
  assert.equal(bed.choice(-1).label,"Table reef");
  const group=bed.specimen("shoal");
  assert.equal(bed.choice(group).label,"Reef shoal");
  const centre=bed.track(group,0)!.point.clone();
  assert.ok(centre.distanceTo(bed.track(group,2)!.point)>.001);
  for(const kind of ["damsel","crab","anemone","table"] as const) {
    const id=bed.specimen(kind);
    assert.equal(bed.choice(id).species,kind);
    const m=bed.residents[id];
    const pos=(t:number)=>reefPosition(m,t,new THREE.Vector3());
    assert.equal(pos(0).equals(pos(2)),kind==="table" || kind==="anemone");
    for(const t of [0,2,12]) {
      const aim=bed.track(id,t)!;
      camera.position.setFromSphericalCoords(aim.distance,aim.phi,aim.theta).add(aim.point);
      camera.lookAt(aim.point);
      bed.update(camera,t,id);
      const rendered=bed.draws.find(d=>d.mesh.name==="seafloor-"+kind+"-near")!.mesh;
      assert.ok(rendered.visible && rendered.count>0);
      for(const {mesh,colors} of bed.draws)assert.ok(mesh.count<=mesh.instanceMatrix.count && mesh.count<=colors.count);
      let tracked=false;
      bed.pick((index,position)=>{
        if(index===id)tracked=position.x===aim.point.x && position.z===aim.point.z;
      });
      assert.ok(tracked,kind);
    }
  }
  waves.dispose();
});
