import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import * as THREE from "three";
import { sailorGeometry, sailorMaterial, sailorDepth, type SailorRole, type SailorWeather, type SailorTool } from "../app/sailorArt";
import { prepareSailorPaint, sailorPaint } from "../app/sailorPaint";

const roles: SailorRole[] = ["captain","lookout","signal","engineer","deckhand","medic"];

test("an interrupted brush print resumes exactly once and keeps the original pigment bytes",()=>{
  const pending=prepareSailorPaint();
  for(let i=0;i<5;i++) assert.equal(pending.next().done,false);
  const live=sailorPaint();
  const finished=pending.next();
  assert.equal(finished.done,true);
  assert.equal(finished.value,live.image.data);
  const next=sailorPaint();
  assert.notEqual(live,next);
  assert.equal(next.image.data,live.image.data);
  assert.equal(createHash("sha256").update(live.image.data as Uint8Array).digest("hex"),
    "166bc0f67060733315e3defa5ec2622adcf73618b963ef1968788e3529b79939");
  live.dispose();
  next.dispose();
});

test("both sailor sizes keep their feet on the deck, the same joints and a single indexed draw", () => {
  const names = new Set<string>();
  for (const [id,role] of roles.entries()) {
    const detailed = sailorGeometry(role), far = sailorGeometry(role, true);
    names.add(detailed.name);
    assert.equal(detailed.name, far.name);
    assert.ok(far.index!.count / 3 <= 250);
    assert.ok(detailed.index!.count / 3 < 3200);
    assert.ok(detailed.index!.count > far.index!.count);
    const skeletons = [];
    for (const g of [detailed, far]) {
      assert.equal(g.groups.length, 0);
      assert.equal(g.boundingBox!.min.y, 0);
      assert.equal(g.boundingBox!.max.y, 1);
      const {position, normal, color, sailorPiece} = g.attributes;
      assert.equal(sailorPiece.count, position.count);
      assert.equal(color.count, position.count);
      assert.equal(normal.count, position.count);
      const jointIds = new Set<number>();
      const point = new THREE.Vector3();
      for (let i = 0; i < position.count; i++) {
        assert.equal(sailorPiece.getZ(i), id);
        jointIds.add(sailorPiece.getX(i));
        assert.ok(g.boundingSphere!.containsPoint(point.fromBufferAttribute(position, i)));
        assert.ok(Math.abs(point.fromBufferAttribute(normal, i).length() - 1) < .00001);
      }
      skeletons.push(jointIds);
      const tri = new THREE.Triangle();
      for (let i = 0; i < g.index!.count; i+=3) {
        const a = g.index!.getX(i), b = g.index!.getX(i+1), c = g.index!.getX(i+2);
        tri.a.fromBufferAttribute(position,a);
        tri.b.fromBufferAttribute(position,b);
        tri.c.fromBufferAttribute(position,c);
        assert.ok(tri.getArea() > 0);
        // Interpolating between joints or paint ids would tear the surface.
        for (const k of [b,c]) {
          assert.equal(sailorPiece.getX(k),sailorPiece.getX(a));
          assert.equal(sailorPiece.getY(k),sailorPiece.getY(a));
        }
      }
      g.dispose();
    }
    assert.deepEqual(skeletons[0],skeletons[1]);
  }
  assert.equal(names.size, roles.length);
});

test("the shadow tracks the same gestures and clock as the painted watch, with isolated scene lifetimes", () => {
  function compile(material: THREE.Material, source: typeof THREE.ShaderLib.lambert) {
    const shader = {...source, uniforms: {}} as unknown as Parameters<THREE.Material["onBeforeCompile"]>[0];
    material.onBeforeCompile(shader,{} as THREE.WebGLRenderer);
    return shader;
  }
  const clock={value:0}, next={value:5};
  const paint=sailorMaterial(clock), shadow=sailorDepth(paint), other=sailorMaterial(next);
  assert.equal(sailorDepth(paint), shadow);
  assert.notEqual(sailorDepth(other),shadow);
  assert.equal(shadow.depthPacking, THREE.RGBADepthPacking);
  const lit=compile(paint,THREE.ShaderLib.lambert);
  const depth=compile(shadow,THREE.ShaderLib.depth);
  assert.equal(lit.uniforms.watchClock,clock);
  assert.equal(depth.uniforms.watchClock,clock);
  assert.equal(compile(other,THREE.ShaderLib.lambert).uniforms.watchClock,next);
  for (const shader of [lit,depth]) {
    assert.match(shader.vertexShader,/mat4 watchFrame=instanceMatrix/);
    for(let axis=0;axis<3;axis++)assert.ok(shader.vertexShader.includes(`watchFrame[${axis}].w=affineRow.${'xyz'[axis]}`));
    assert.match(shader.vertexShader,/#define instanceMatrix watchFrame/);
    assert.match(shader.vertexShader,/attribute vec4 crewEmotion/);
    assert.match(shader.vertexShader,/attribute vec4 crewAction/);
    assert.match(shader.vertexShader,/attribute vec3 sailorForm/);
  }
  assert.match(lit.vertexShader,/sailorFur\(vColor.rgb\)/);
  assert.match(lit.vertexShader,/sailorPose\(sailorPoint,objectNormal\);/);
  assert.match(depth.vertexShader,/sailorPose\(transformed,sailorNormal\);/);
  assert.match(lit.fragmentShader,/sailorDye\(diffuseColor.rgb,sailorGlint\)/);
  assert.doesNotMatch(depth.fragmentShader,/sailorDye|crystalCoat/);
  const coat=lit.fragmentShader.indexOf("vec3 glazed=crystalCoat(");
  assert.ok(coat>lit.fragmentShader.indexOf("sailorDye(diffuseColor.rgb,sailorGlint)"));
  assert.ok(coat<lit.fragmentShader.indexOf("outgoingLight+=sailorGlint"));
  assert.equal(lit.fragmentShader.match(/uniform sampler2D/g)?.length,1);
  assert.equal(paint.transparent,false);
  let releases=0;
  shadow.addEventListener("dispose",()=>{releases++;});
  paint.dispose();
  paint.dispose();
  assert.equal(releases,1);
  other.dispose();
});

test("each animal can wear every duty kit in every weather at both viewing distances", () => {
  const gear:Partial<Record<SailorRole,SailorTool[]>>={
    engineer:["lantern","clipboard"], deckhand:["rope","supplies"], signal:["flags"],
  };
  const weather:SailorWeather[]=["fair","rain","cold","storm","heat"];
  for(const [id,role] of roles.entries()) {
    const names=new Set<string>();
    for(let animal=0;animal<6;animal++) {
      for(const tool of [undefined,...gear[role]??[]]) {
        for(const [forecast,kit] of weather.entries()) for(const small of [false,true]) {
          const g=sailorGeometry(role,small,animal,kit,tool);
          const {position,normal,sailorForm,sailorPiece}=g.attributes;
          assert.equal(g.boundingBox!.min.y,0);
          assert.equal(g.boundingBox!.max.y,1);
          assert.equal(sailorForm.count,position.count);
          assert.equal(sailorForm.getX(0),animal);
          assert.equal(sailorForm.getY(0),forecast);
          assert.equal(sailorPiece.getZ(0),id);
          assert.ok(g.index!.count/3<=(small?250:3200));
          assert.equal(g.groups.length,0);
          let shell=false, boots=false, shortest=1;
          for(let i=0;i<position.count;i++) {
            const joint=sailorPiece.getX(i), finish=sailorPiece.getY(i);
            // Boots return before the facial and flutter poses. No kit
            // may attach an eye, scarf or flag to the stride-only joints.
            if(joint===2 || joint===3) {
              assert.ok(finish!==1 && finish!==11 && finish!==12 && finish!==15 && finish!==28);
            }
            shell||=finish===17;
            boots||=finish===19;
            const x=normal.getX(i), y=normal.getY(i), z=normal.getZ(i);
            shortest=Math.min(shortest,x*x+y*y+z*z);
          }
          // Only face and eye vertices carry blink and glance. Interpolating
          // them with other finishes would change a sailor's expression.
          const ids=g.index!.array;
          for(let i=0;i<ids.length;i+=3) {
            const kind=sailorPiece.getY(ids[i]);
            assert.equal(sailorPiece.getY(ids[i+1]),kind);
            assert.equal(sailorPiece.getY(ids[i+2]),kind);
          }
          assert.ok(shortest>.9999,"no collapsed or cancelling faces");
          assert.equal(shell,!small && kit!=="fair");
          assert.equal(boots,kit==="cold" || kit==="rain" || kit==="storm");
          names.add(g.name);
          g.dispose();
        }
      }
    }
    assert.equal(names.size,6);
  }
});
