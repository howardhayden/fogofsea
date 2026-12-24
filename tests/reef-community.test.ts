import assert from "node:assert/strict";
import test from "node:test";
import { Vector3 } from "three";
import { marineRegions } from "../app/marineRegions";
import { getSubsurfaceLifeProfile } from "../app/viewModel";
import { planSeabed } from "../app/seabedEcology";
import { reefPosition } from "../app/seabedGarden";

test("reef terraces interlock, with distinct feeding routes and shelters on neighboring outcrops",()=>{
  for(const r of marineRegions){
    const p=getSubsurfaceLifeProfile(r.climate,r.name,3,r.id);
    const {site,homes,outcrops,residents}=planSeabed(p,74);
    if(p.key!=="reef-shelf" && p.key!=="pelagic-deep"){
      assert.equal(homes.length,0);
      assert.ok(!residents.some(m=>m.path||m.refuge));
      continue;
    }
    assert.ok(homes.length>16);
    assert.ok(outcrops.slice(1).some(o=>o.residents.some(m=>m.refuge)));
    const travelers=site.residents.filter(m=>m.path);
    assert.equal(new Set(travelers.map(m=>m.path!.points)).size,6);
    assert.equal(travelers.filter(m=>m.path!.guide).length,1);
    if(p.key==="reef-shelf"){
      const heads=site.residents.filter(m=>["staghorn","boulder","table"].includes(m.kind));
      let joined=0;
      for(const a of heads){
        if(heads.some(b=>a!==b && (b.x-a.x)**2+(b.z-a.z)**2+(b.y-a.y)**2 < (.5*(a.size+b.size))**2))joined++;
      }
      assert.ok(joined>heads.length*.78 && heads.length>500);
    }
  }
});

test("foragers emerge and retreat through physical crevices and stay above the rendered terrain",()=>{
  const v=new Vector3();
  for(const r of marineRegions.slice(0,3))for(const seed of [0,74,1243,7845]){
    const p=getSubsurfaceLifeProfile(r.climate,r.name,3,r.id);
    const {site,surface,habitat}=planSeabed(p,seed);
    for(const m of site.residents){
      if(!m.refuge && !m.path)continue;
      let nearest=Infinity,farthest=-Infinity;
      for(let i=0;i<=170;i++){
        reefPosition(m,.12*i,v);
        const floor=site.y+surface(v.x-site.x,v.z-site.z);
        assert.ok(v.y>=floor);
        if(!m.refuge)continue;
        const h=m.refuge.home;
        const depth=((v.x-h.x)*h.sin+(v.z-h.z)*h.cos)/h.size;
        nearest=Math.min(nearest,depth);
        farthest=Math.max(farthest,depth);
        if(depth<.1){
          assert.ok(Math.abs((v.x-h.x)*h.cos-(v.z-h.z)*h.sin)<h.size*.34);
          assert.ok(v.y>=floor && v.y<floor+.46*h.size);
          if(m.kind==="lobster" || m.kind==="crab")assert.ok(Math.abs(v.y-floor)<.002*h.size);
        }
      }
      if(m.refuge){
        assert.ok(nearest<-.06);
        assert.ok(farthest>(m.kind===habitat.visitor?.8:.38));
      }
    }
  }
});
