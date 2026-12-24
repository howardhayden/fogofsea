import assert from "node:assert/strict";
import test from "node:test";
import { Vector3 } from "three";
import { sculptCoral } from "../app/benthicCorals";

const kinds = ["staghorn","table","boulder","fan","sponge","vase","whip","soft"] as const;

test("each colony has a normalized anchored form, complete flat shading and a bounded distant silhouette", () => {
  for (const kind of kinds) for (const detail of [true,false]) {
    const geometry = sculptCoral(kind,40578,detail);
    const { position, normal, color, flex } = geometry.attributes;
    assert.equal(position.count % 3,0);
    assert.ok(position.count / 3 <= (detail ? 1500 : 130), kind);
    assert.equal(normal.count,position.count);
    assert.equal(color.count,position.count);
    assert.equal(flex.count,position.count);
    assert.equal(geometry.boundingBox!.min.y,0);
    const span = geometry.boundingBox!.getSize(new Vector3());
    assert.ok(span.x > 0 && span.y > 0 && span.z > 0,kind);
    assert.ok(Math.abs(Math.max(span.x,span.y,span.z)-1) < 1e-6,kind);
    assert.ok(color.array.every(n => n >= 0 && n <= 1),kind);
    const n = new Vector3();
    for (let i=0; i<position.count; i++) {
      n.fromBufferAttribute(normal,i);
      assert.ok(Math.abs(n.lengthSq()-1)<1e-5,kind);
      const t = flex.getX(i);
      assert.ok(t >= 0 && t <= 1);
      if (position.getY(i)===0) assert.equal(t,0);
    }
    if (["staghorn","table","boulder","vase"].includes(kind)) assert.ok(flex.array.every(x=>x===0));
    else assert.ok(flex.array.some(x=>x>0));
    geometry.dispose();
  }
});

test("each colony recurs on the same ground, with distinct growth on another seed", () => {
  for (const kind of kinds) {
    const a = sculptCoral(kind,1602,true);
    const b = sculptCoral(kind,1602,true);
    const c = sculptCoral(kind,1603,true);
    for (const key of ["position","color","normal","flex"]) {
      assert.deepEqual(a.attributes[key].array,b.attributes[key].array,kind);
    }
    assert.notDeepEqual(a.attributes.position.array,c.attributes.position.array,kind);
    a.dispose();b.dispose();c.dispose();
  }
});

test("reef builders retain shelter height, spread and sunlit tissue when the camera changes detail",()=>{
  for (const kind of ["staghorn","table","boulder"] as const) for(const seed of [3,127,881,12345,797761]) {
    const far=sculptCoral(kind,seed,false), near=sculptCoral(kind,seed,true);
    assert.equal(far.boundingBox!.max.y,near.boundingBox!.max.y,kind);
    for(const g of [far,near]){
      const span=g.boundingBox!.getSize(new Vector3());
      assert.ok(Math.abs(Math.max(span.x,span.z)-1)<1e-6,kind);
      const {position,color}=g.attributes;
      let shade=0,light=0;
      for(let i=0;i<position.count;i++){
        const pigment=color.getX(i)+color.getY(i)+color.getZ(i);
        if(position.getY(i)===0)shade=Math.max(shade,pigment);
        if(position.getY(i)>.6*span.y)light=Math.max(light,pigment);
      }
      assert.ok(light>shade*2,kind);
      g.dispose();
    }
  }
});
