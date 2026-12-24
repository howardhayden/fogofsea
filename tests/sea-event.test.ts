import {test} from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import {createWaveFieldPlan,sampleWaveField} from "../app/environmentVisuals";
import {oceanMotion,surgeAt,surgeTime} from "../app/oceanMotion";

test("cached wave phases match the physical sampling function to single precision",()=>{
  const g=new THREE.PlaneGeometry(85,85,60,60);
  const p=g.getAttribute("position");
  g.setAttribute("color",new THREE.BufferAttribute(new Float32Array(p.count*3),3));
  for(const seaState of [0,3,6,9]){
    const plan=createWaveFieldPlan({seed:49,seaState,storming:seaState>4,climate:"ocean",precipitation:"none",
      waveHeading:203,windHeading:30,windSpeed:47,currentHeading:90,currentSpeed:3.2});
    const update=oceanMotion(g,plan,new THREE.Color(0x558899),true);
    for(const t of [0,.1,3,18.7,59,390.35,9800]){
      update(t,0);
      for(let i=0;i<p.count;i++) assert.ok(Math.abs(sampleWaveField(plan,p.getX(i),p.getY(i),t)-p.getZ(i))<1e-7);
    }
  }
  g.dispose();
});

test("the coastal surge has a drawdown, arrival, secondary wave and a continuous loop",()=>{
  assert.ok(surgeAt(0,0,8.4)<-.4);
  assert.ok(surgeAt(0,0,11)>3);
  assert.ok(surgeAt(0,0,16.8)>1);
  for(let x=-12;x<=12;x++){
    assert.ok(Math.abs(surgeAt(x,0,23.999)-surgeAt(x,0,.001))<.0001);
    assert.equal(surgeAt(x,0,surgeTime(11)),surgeAt(x,0,surgeTime(35)));
  }
});
