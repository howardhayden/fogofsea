import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { closeOrbit, SubjectPicker } from "../app/subjectFocus";

test("A tap selects a tiny sailor without enlarging the model or selecting its whole company",()=>{
  const picker=new SubjectPicker<string>();
  const eye=new THREE.PerspectiveCamera(45,1,.005,100);
  const point=new THREE.Vector3(0,0,-10);
  picker.begin(eye,215,200,400,400,true);
  picker.consider("crew",point,.01);
  picker.consider("company",point,.8,true);
  picker.consider("behind",point.clone().negate(),.5);
  assert.equal(picker.hit,"crew");
  picker.begin(eye,216,200,400,400,false);
  picker.consider("crew",point,.01);
  assert.equal(picker.hit,null);
  picker.consider("company",point,.8,true);
  assert.equal(picker.hit,"company");
  assert.deepEqual(point.toArray(),[0,0,-10]);
});

test("Off-centre portrait and wide plots favour the nearer of two coincident subjects",()=>{
  for(const [width,height] of [[390,844],[1400,880]]) {
    const camera=new THREE.PerspectiveCamera(52,width/height,.05,150);
    camera.setViewOffset(width,height,-width*.1,0,width,height);
    camera.position.set(0,1,5);
    camera.updateMatrixWorld();
    const p=new THREE.Vector3(0,1,0);
    const uv=p.clone().project(camera);
    const picker=new SubjectPicker<string>();
    picker.begin(camera,width*.5*(1+uv.x),height*.5*(1-uv.y),width,height,true);
    picker.consider("fish",p,.005);
    picker.consider("distant",p.clone().setZ(-20),.005);
    picker.consider("behind",p.clone().setZ(8),.1);
    assert.equal(picker.hit,"fish");
  }
});

test("Macro near planes leave room for the orbit of a small fish through a full-size aircraft",()=>{
  for(const distance of [.009,.032,.11,2,14]){
    const {minimum,near}=closeOrbit(distance);
    assert.ok(near>0 && near<minimum*.2 && minimum<distance);
  }
});
