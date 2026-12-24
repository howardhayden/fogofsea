import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { getCelestialState } from "../app/celestial";
import { createContactVisualizationPlan } from "../app/contactVisualization";
import { createAtmospherePlan,createAuroraPlan,createSubsurfaceOpticsPlan,createWaveFieldPlan } from "../app/environmentVisuals";
import { OpticalCache } from "../app/opticalCache";
import { opticalPlan, type OpticalSettings } from "../app/opticalScenes";
import { ScenePaintTextures } from "../app/scenePaintTextures";
import { createStarfieldPlan } from "../app/starfield";
import { getSubsurfaceLifeProfile } from "../app/viewModel";
import type { ViewTransfer } from "../app/viewTransfer";
import { createWildlifePlan } from "../app/wildlife";

function settings():OpticalSettings {
  const weather={seed:19,regionId:"equatorial-convergence",climate:"ocean",season:"summer",time:"day",
    clouds:"clear",precipitation:"none",storming:false,seaState:2,visibility:15,windSpeed:8,windHeading:40} as const;
  const celestial=getCelestialState("2026-06-20","day",0,0);
  const subsurfaceOptics=createSubsurfaceOpticsPlan({...weather,body:"sun",bodyAboveHorizon:true,
    bodyAltitude:celestial.sun.altitude,moonIllumination:celestial.moon.illumination});
  return {...weather,subsurfaceOptics,celestial,region:"Open sea",exerciseId:2,theme:"dark",currentSpeed:1,
    atmospherePlan:createAtmospherePlan({...weather,lightningCapable:false}),
    wavePlan:createWaveFieldPlan({...weather,currentSpeed:1,currentHeading:20,waveHeading:22}),
    auroraPlan:createAuroraPlan({...weather,latitude:0}),
    contactPlan:createContactVisualizationPlan(19,{surface:false,air:false,subsurface:false},[]),
    lifeProfile:getSubsurfaceLifeProfile("ocean","Open sea",2,weather.regionId),
    wildlifePlan:createWildlifePlan(weather),sight:{...weather,subsurfaceOptics,maximumVisible:0},
    starfieldSeed:3,completeStarfieldPlan:createStarfieldPlan({seed:3,theme:"dark",placements:[],visibleCount:0}),
    displayedFleet:{},displayedAirWing:{},aircraftCount:0,live:false,trials:false,
    extreme:null,result:null,reducedMotion:false};
}

test("revisiting a view reuses its world, a new weather or contact revision retires the original after one draw",()=>{
  const cache=new OpticalCache();
  const textures=new ScenePaintTextures();
  const first=settings();
  const open=(s:OpticalSettings)=>cache.activate(s,"stars",textures,opticalPlan(s,"stars"));
  const a=open(first);
  let released=0;
  a.skyCanopy!.geometry.addEventListener("dispose",()=>released++);
  assert.equal(open(first),a);
  const second={...first,skySeed:876};
  const b=open(second);
  assert.notEqual(b,a);
  assert.equal(released,0);
  b.skyCanopy!.geometry.addEventListener("dispose",()=>released++);
  cache.presented();
  cache.presented();
  assert.equal(released,1);
  assert.equal(open(second),b);
  cache.dispose();
  cache.dispose();
  assert.equal(released,2);
  textures.dispose();
});

test("unused paint uploads stop between textures, before the next request",()=>{
  const seen:THREE.Texture[]=[];
  const renderer={initTexture(texture:THREE.Texture){seen.push(texture);}} as THREE.WebGLRenderer;
  const callbacks:(()=>void)[]=[];
  const textures=new ScenePaintTextures({load(_url,notify) {
    const tex=new THREE.Texture();
    callbacks.push(()=>notify?.(tex));
    return tex;
  }});
  const material=new THREE.MeshBasicMaterial();
  for(const name of ["dust","cloud","unloaded"]) textures.bind(name,material,()=>{},()=>{});
  callbacks[0]();
  callbacks[1]();
  const step=textures.upload(renderer);
  assert.equal(step.next().done,false);
  assert.equal(seen.length,1);
  textures.dispose();
  assert.equal(step.next().done,true);
  assert.equal(seen.length,1);
  material.dispose();
});

test("a selected camera resumes a pending link without polling twice on one tick or recompiling",()=>{
  const cache=new OpticalCache();
  const textures=new ScenePaintTextures();
  const first=settings(),camera=new THREE.Camera();
  cache.activate(first,"stars",textures,opticalPlan(first,"stars"));
  let links=0,polls=0,uniforms=0,locations=0,ready=false;
  const programs:unknown[]=[];
  const renderer={
    info:{programs}, shadowMap:{enabled:true},
    compile(){
      links++;
      programs.push({program:{},getUniforms(){uniforms++;},getAttributes(){locations++;}});
    },
    getContext:()=>({
      getExtension:(name:string)=>name==="KHR_parallel_shader_compile"?{COMPLETION_STATUS_KHR:0x91b1}:null,
      getProgramParameter(_program:unknown,param:number){
        assert.equal(param,0x91b1);
        polls++;
        return ready;
      },
    }),
  } as unknown as THREE.WebGLRenderer;
  assert.equal(cache.select({...first},"sky",renderer,camera,textures),null);
  const work=cache.select(first,"sky",renderer,camera,textures)!;
  // The CPU phase may need additional slices on slower hosts.
  for (let tick=0;tick<1000 && !polls;tick++) assert.equal(work(),false);
  assert.equal(renderer.shadowMap.enabled,true);
  assert.deepEqual([links,polls,uniforms,locations],[1,1,0,0]);
  const resumed=cache.select(first,"sky",renderer,camera,textures)!;
  assert.equal(resumed(),false);
  assert.deepEqual([links,polls,uniforms,locations],[1,2,0,0]);
  ready=true;
  for(let tick=0;tick<1000 && !resumed();tick++) { /* finish uploads */ }
  assert.deepEqual([links,polls,uniforms,locations],[1,3,1,1]);
  assert.equal(cache.select(first,"sky",renderer,camera,textures),null);
  cache.dispose();
  textures.dispose();
});

test("a discarded selection cannot resurrect resources after the next revision",()=>{
  const cache=new OpticalCache(),textures=new ScenePaintTextures(),first=settings();
  cache.activate(first,"stars",textures,opticalPlan(first,"stars"));
  const work=cache.select(first,"sky",{} as THREE.WebGLRenderer,new THREE.Camera(),textures)!;
  const next={...first,skySeed:47};
  const replacement=cache.activate(next,"stars",textures,opticalPlan(next,"stars"));
  assert.equal(work(),true);
  assert.equal(cache.current(first),false);
  assert.equal(cache.current(next),true);
  assert.equal(cache.activate(next,"stars",textures,opticalPlan(next,"stars")),replacement);
  cache.dispose();
  textures.dispose();
});

test("a live wipe holds speculative jobs but never waits to reverse to a cached camera",t=>{
  const cache=new OpticalCache(),textures=new ScenePaintTextures(),first=settings();
  const camera=new THREE.Camera(),programs:unknown[]=[];
  cache.activate(first,"stars",textures,opticalPlan(first,"stars"));
  const tasks=new Map<number,()=>void>();
  let id=0,timers=0,preparations=0,active=true;
  function schedule(task:()=>void){tasks.set(++id,task);return id;}
  function step(){
    assert.equal(tasks.size,1);
    const [key,task]=tasks.entries().next().value!;
    tasks.delete(key);
    task();
  }
  const window={
    setTimeout(task:()=>void){timers++;return schedule(task);},
    clearTimeout:(key:number)=>tasks.delete(key),
  };
  const host={window,document:{hidden:false},requestAnimationFrame:schedule,cancelAnimationFrame:window.clearTimeout};
  for(const [key,value] of Object.entries(host)){
    const old=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else Reflect.deleteProperty(globalThis,key);});
  }
  const renderer={info:{programs},getContext:()=>({isContextLost:()=>false})} as unknown as THREE.WebGLRenderer;
  const transfer={
    get active(){return active;},
    prepare(){preparations++;programs.push({});}, // The link itself yields until the next frame.
  } as unknown as ViewTransfer;
  cache.prepare(renderer,camera,textures,transfer);
  step();
  for(let i=0;i<8;i++)step();
  assert.deepEqual([timers,preparations,tasks.size],[1,0,1]);
  assert.equal(cache.select(first,"stars",renderer,camera,textures),null);
  assert.equal(tasks.size,0);
  cache.prepare(renderer,camera,textures,transfer);
  step();
  step();
  active=false;
  step();
  assert.deepEqual([timers,preparations,tasks.size],[2,1,1]);
  cache.dispose();
  assert.equal(tasks.size,0);
  textures.dispose();
});

test("a dormant fleet links the crew material without drawing or advancing the watch",()=>{
  const cache=new OpticalCache(),textures=new ScenePaintTextures(),first=settings();
  first.displayedFleet={"multirole-frigate":3};
  const stars=cache.activate(first,"stars",textures,opticalPlan(first,"stars"));
  assert.equal(stars.watch.count,0);
  const camera=new THREE.PerspectiveCamera();
  let links=0,released=0;
  const renderer={
    info:{programs:[]},shadowMap:{enabled:false},
    compile(scene:THREE.Scene){
      const crew=scene.children.filter((m):m is THREE.InstancedMesh=>
        m instanceof THREE.InstancedMesh && m.material.name==="deck-watch");
      assert.ok(crew.length>0);
      assert.ok(crew.every(m=>m.name.endsWith("-distant") && !m.visible && m.count===0));
      assert.ok(crew.every(m=>m.material===crew[0].material));
      (crew[0].material as THREE.Material).addEventListener("dispose",()=>released++);
      links++;
    },
  } as unknown as THREE.WebGLRenderer;
  const work=cache.select(first,"sky",renderer,camera,textures)!;
  for(let tick=0;tick<1000 && !work();tick++) { /* resume dormant jobs */ }
  assert.equal(links,1);
  const sky=cache.activate(first,"sky",textures,opticalPlan(first,"sky"));
  assert.ok(sky.watch.count>0);
  assert.ok(sky.watch.subjects.every(s=>!s.visible));
  assert.equal(released,0);
  cache.dispose();
  assert.equal(released,1);
  textures.dispose();
});
