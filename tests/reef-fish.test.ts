import assert from "node:assert/strict";
import test from "node:test";
import { sculptReefFish, type ReefFish } from "../app/reefFish";

const species:ReefFish[]=["damsel","anthias","wrasse","arcticCod","notothen"];

test("close and distant reef fish share a centered metre reference and a rigid front half",()=>{
  for(const kind of species) for(const detail of [true,false]) for(const seed of [1,971,0xffffffff]){
    const fish=sculptReefFish(kind,seed,detail);
    const {min,max}=fish.boundingBox!;
    assert.ok(Math.abs(min.x+.5)+Math.abs(max.x-.5)+Math.abs(min.y+max.y)+Math.abs(min.z+max.z)<.00001,kind);
    const {position,color,normal,flex}=fish.attributes;
    const faces=position.count/3;
    assert.ok(detail ? faces>=500 && faces<=1200 : faces>=90 && faces<=130,kind);
    assert.equal(color.count,position.count);
    assert.equal(flex.count,position.count);
    assert.ok(color.array.every(x=>x>=0 && x<=1),kind);
    assert.ok(flex.array.every(x=>x>=0 && x<=1),kind);
    for(let i=0;i<position.count;i++){
      const x=position.getX(i);
      if(x>=0)assert.equal(flex.getX(i),0);
      if(x<=-.49999)assert.ok(flex.getX(i)>.9999);
      if(i%3===0)assert.ok(Math.abs(Math.hypot(normal.getX(i),normal.getY(i),normal.getZ(i))-1)<.00001,kind);
    }
    fish.dispose();
  }
});

test("damselfish are deep-bodied and notothens spread their pectorals wider than cod",()=>{
  const sizes=species.map(kind=>{
    const geo=sculptReefFish(kind,716,true);
    const {max}=geo.boundingBox!;
    geo.dispose();
    return max;
  });
  const [damsel,,wrasse,cod,notothen]=sizes;
  assert.ok(damsel.y>wrasse.y*1.5);
  assert.ok(notothen.z>cod.z*1.4);
});
