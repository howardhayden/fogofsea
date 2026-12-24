import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createFormationPlan, reconcileFormationMotion } from "../app/formation";
import { createPlotCamera, createPlotNavigation, incomingOrbit, interpolateOrbit } from "../app/plotNavigation";
import { VIEW_LAYERS } from "../app/viewModel";
import { aboveWater, sizeCanvas, viewTransfer, ViewTransfer } from "../app/viewTransfer";

test("a Retina handoff allocates one full attachment at the final size, including after rotation",()=>{
  let w=2653,h=1658;
  const sizes:number[][]=[];
  const canvas={
    get width(){return w;},
    get height(){return h;},
    set width(value:number){w=value;sizes.push([w,h]);},
    set height(value:number){h=value;sizes.push([w,h]);},
    style:{width:"",height:""},
  };
  const renderer={
    domElement:canvas,
    setDrawingBufferSize(width:number,height:number,ratio:number){
      canvas.width=Math.floor(width*ratio);
      canvas.height=Math.floor(height*ratio);
    },
  } as unknown as THREE.WebGLRenderer;
  for(const [width,height,ratio] of [[1280,800,3],[1280,800,Math.sqrt(4.4e6/(1280*800))],[800,1280,3],[393,852,3]]){
    const oldWidth=w;
    sizes.length=0;
    sizeCanvas(renderer,width,height,ratio);
    const x=Math.floor(width*ratio),y=Math.floor(height*ratio);
    assert.deepEqual(sizes,[[oldWidth,1],[x,1],[x,y]]);
    assert.deepEqual([w,h],[x,y]);
    assert.deepEqual(canvas.style,{width:width+"px",height:height+"px"});
  }
  // The same width or a small intermediate image needs no staging.
  sizes.length=0;
  sizeCanvas(renderer,393,860,3);
  assert.deepEqual(sizes,[[1179,2556],[1179,2580]]);
  sizes.length=0;
  sizeCanvas(renderer,360,240,1);
  assert.deepEqual(sizes,[[360,2580],[360,240]]);
});

function pose(radius:number, phi:number, theta:number, y=0) {
  return {target:new THREE.Vector3(0,y,0), offset:new THREE.Spherical(radius,phi,theta)};
}

test("moving from one optical environment to another reverses the front, with brief gesture travel",()=>{
  for(const from of VIEW_LAYERS)for(const to of VIEW_LAYERS) {
    const route=viewTransfer(from,to);
    if(from===to || (aboveWater(from)&&aboveWater(to))) {
      assert.equal(route,null);
      continue;
    }
    const reverse=viewTransfer(to,from);
    const wheel=viewTransfer(from,to,true);
    assert.ok(route && reverse && wheel);
    assert.equal(route.direction,-reverse.direction);
    assert.equal(route.seconds,reverse.seconds);
    assert.equal(route.water,from==="subsurface"||to==="subsurface");
    assert.ok(wheel.seconds<route.seconds && route.seconds<=.75);
  }
});

test("arrivals use the destination's side of the surface and the short way across north",()=>{
  const previous=pose(.02,1.41,-3.12,1.8);
  const result=pose(1,1,1);
  for(const layer of ["surface","sky","subsurface"] as const) {
    for(const radius of [4.6,15,35]){
      const phi=layer==="sky"?2.92:1.51;
      const y=layer==="subsurface"?-4.2:layer==="sky"?1.3-radius*Math.cos(phi):.42;
      const destination=pose(radius,phi,3.12,y);
      for(const sign of [-1,1]) {
        const arrival=incomingOrbit(previous,destination,layer,sign);
        assert.ok(Math.abs(arrival.offset.theta-destination.offset.theta)<.05);
        for(let i=0;i<=80;i++){
          interpolateOrbit(arrival,destination,i/80,result);
          const eye=result.target.y+result.offset.radius*Math.cos(result.offset.phi);
          assert.ok(layer==="subsurface"?eye<=-1:eye>.18,layer+" at "+i+" eye "+eye);
        }
        assert.ok(result.target.distanceTo(destination.target)<1e-9);
        assert.ok(Math.abs(result.offset.radius-radius)<1e-9);
      }
    }
  }
});

test("a close inspection and its return cover the same magnification stops and aim points",()=>{
  const deck=pose(.018,1.3,.28,1);
  const fleet=pose(39,.52,.14,2);
  fleet.target.x=3;
  const inward=pose(1,1,1),outward=pose(1,1,1);
  for(let i=0;i<=20;i++){
    interpolateOrbit(fleet,deck,i/20,inward);
    interpolateOrbit(deck,fleet,1-i/20,outward);
    assert.ok(inward.target.distanceTo(outward.target)<1e-9);
    assert.ok(Math.abs(inward.offset.radius-outward.offset.radius)<1e-9);
    if(i===10)assert.ok(Math.abs(inward.offset.radius-Math.sqrt(39*.018))<1e-9);
  }
});

test("a reversal retains only one transient GPU image and interrupts do not restart the blend",t=>{
  t.mock.timers.enable({apis:["setTimeout"]});
  const transfer=new ViewTransfer();
  let copies=0,released=0,draws=0,redraws=0,failed=false,checks=0;
  const allocated=new Set<THREE.FramebufferTexture>();
  const samples:number[]=[];
  const renderer={
    autoClear:true, capabilities:{maxTextureSize:8192},
    getDrawingBufferSize:(out:THREE.Vector2)=>out.set(1170,2532),
    getContext:()=>({NO_ERROR:0,isContextLost:()=>false,getError:()=>{checks++;return failed?1:0;}}),
    getRenderTarget:()=>null,
    copyFramebufferToTexture:(t:THREE.FramebufferTexture)=>{
      copies++;
      if(!allocated.has(t))t.addEventListener("dispose",()=>released++);
      allocated.add(t);
      assert.deepEqual([t.image.width,t.image.height],[1170,2532]);
    },
    render:(scene:THREE.Scene)=>{
      assert.equal(renderer.autoClear,false);
      samples.push((scene.children[0] as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material.uniforms.progress.value);
      draws++;
    },
  };
  const gpu=renderer as unknown as THREE.WebGLRenderer;
  const redraw=()=>{redraws++;};
  transfer.capture(gpu,"surface","air",false,4,redraw);
  assert.deepEqual([copies,redraws],[0,0]);
  transfer.capture(gpu,"surface","stars",false,5,redraw);
  transfer.draw(gpu,"stars",5);
  transfer.arrive(performance.now()+1200);
  transfer.draw(gpu,"stars",5);
  transfer.arrive(performance.now()+2500);
  transfer.draw(gpu,"stars",5);
  assert.equal(samples[0],0);
  assert.ok(samples[1]>0 && samples[1]<.1);
  assert.equal(samples[2],samples[1],"only the initial handoff advances the wipe");
  assert.equal(renderer.autoClear,true);
  transfer.capture(gpu,"stars","subsurface",false,5.25,redraw);
  assert.deepEqual([copies,released,redraws,checks,allocated.size],[2,0,2,1,1]);
  transfer.draw(gpu,"subsurface",5.41);
  transfer.interrupt(5.41);
  transfer.draw(gpu,"subsurface",5.41);
  assert.ok(Math.abs(samples[3]-samples[4])<1e-6);
  transfer.draw(gpu,"subsurface",5.53);
  assert.deepEqual([draws,transfer.active,released],[5,false,0]);
  t.mock.timers.tick(2999);
  assert.equal(released,0);
  t.mock.timers.tick(1);
  assert.equal(released,1);
  failed=true;
  transfer.capture(gpu,"subsurface","surface",false,5.67,redraw);
  assert.equal(transfer.active,false);
  transfer.dispose();
  assert.equal(released,allocated.size);
});

test("Stars clips only rows fully covered by the outgoing image and restores render state",()=>{
  const transfer=new ViewTransfer();
  const previous=new THREE.Vector4(3,5,48,92);
  const scissor=previous.clone();
  const moves:number[]=[];
  let enabled=false;
  const gpu={
    autoClear:true, capabilities:{maxTextureSize:8192},
    getDrawingBufferSize:(out:THREE.Vector2)=>out.set(3840,2400),
    getContext:()=>({NO_ERROR:0,isContextLost:()=>false,getError:()=>0}),
    getRenderTarget:()=>null, getPixelRatio:()=>3,
    getScissorTest:()=>enabled, setScissorTest:(value:boolean)=>{enabled=value;},
    getScissor:(out:THREE.Vector4)=>out.copy(scissor),
    setScissor:(x:number|THREE.Vector4,y:number,w:number,h:number)=>{
      if(typeof x==="number")scissor.set(x,y,w,h);
      else scissor.copy(x);
    },
    copyFramebufferToTexture:()=>{},
    render:(scene:THREE.Scene)=>{
      const material=(scene.children[0] as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material;
      moves.push(material.uniforms.approach.value);
      const t=material.uniforms.progress.value;
      if(t>.65)assert.equal(enabled,true);
      if(enabled){
        const water=material.uniforms.throughWater.value;
        const spread=water?.26:.56;
        const front=(1+spread+.03)*(1-t)+(-spread-.03)*t;
        const firstHidden=(Math.floor(scissor.w*3)+.5)/2400;
        assert.ok(firstHidden-front-(water?.022:0)>=spread);
      }
    },
  } as unknown as THREE.WebGLRenderer;
  for(const source of ["surface","subsurface"] as const) {
    transfer.capture(gpu,source,"stars",false,0,()=>{});
    const count=moves.length;
    transfer.push(1/120);
    assert.equal(moves.length,count,"staging the push must not submit an extra blend");
    transfer.draw(gpu,"stars",0);
    assert.ok(moves.at(-1)!>0);
    transfer.approach(gpu,"stars",0,.008);
    assert.equal(moves.at(-1),moves.at(-2),"the first draw cannot undo a cold-camera push");
    transfer.approach(gpu,"stars",0,.016);
    assert.ok(moves.at(-1)!>moves.at(-2)! && moves.at(-2)!>0);
    transfer.arrive(0);
    const duration=viewTransfer(source,"stars")!.seconds;
    const water=source==="subsurface";
    for(let frame=0;frame<100;frame++){
      const t=frame/100;
      const before=moves.length;
      let drew=false;
      transfer.blend(gpu,"stars",duration*t,()=>{
        drew=true;
        if(t<.4)assert.equal(enabled,true);
        if(!enabled)return;
        const spread=water?.26:.56;
        const front=(1+spread+.03)*(1-t)+(-spread-.03)*t;
        const lastHiddenSample=(Math.round(scissor.y*3)-.5)/2400;
        assert.ok(lastHiddenSample-front+(water?.022:0)<=-spread);
        assert.equal(scissor.x,0);
        assert.ok(Math.floor(scissor.z*3)>=3840);
        assert.ok(Math.floor(scissor.y*3)+Math.floor(scissor.w*3)>=2400);
      });
      // The leading edge has to cross the aperture before any
      // destination can contribute, including the most extreme ripple.
      assert.equal(moves.length,before+1,"the outgoing image must move on every tick");
      assert.equal(drew,water ? 1.58*t>=.0079 : 2.18*t>=.0299);
      assert.equal(enabled,false);
      assert.deepEqual(scissor,previous);
    }
    transfer.cancel();
  }
  transfer.capture(gpu,"sky","stars",false,1,()=>{});
  assert.throws(()=>transfer.blend(gpu,"stars",1.02,()=>{throw Error("draw failed");}),/draw failed/);
  assert.equal(enabled,false);
  assert.deepEqual(scissor,previous);
  transfer.dispose();
});

test("direct Surface and Air presets preserve the last manual camera without creating a second controller", t=>{
  const observers = { ResizeObserver: class { observe() {} disconnect() {} }, cancelAnimationFrame() {} };
  for(const [key,value] of Object.entries(observers)){
    const original=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{configurable:true,value});
    t.after(()=>{
      if(original)Object.defineProperty(globalThis,key,original);
      else Reflect.deleteProperty(globalThis,key);
    });
  }
  const host=Object.assign(new EventTarget(),{
    clientWidth:900,clientHeight:580,offsetLeft:0,offsetWidth:900,
    getRootNode:()=>new EventTarget(),querySelectorAll:()=>[],
    style:{setProperty(){},removeProperty(){}},
  }) as unknown as HTMLElement;
  const camera=createPlotCamera(900,580);
  const units=createFormationPlan({"fleet-aviation-ship":1},{"deck-multirole-aircraft":1});
  const nav=createPlotNavigation({
    container:host,framingArea:host,fallback:host,camera,layer:"surface",trials:true,
    motion:reconcileFormationMotion(undefined,units,0,true),memory:{views:{}},elapsed:()=>0,
    reduced:true,onTelemetry(){},onKey(){},onLayerStep(){},onZoomLayer(){},onStillFrame(){},
  });
  const first=camera.position.clone();
  host.dispatchEvent(Object.assign(new Event("keydown"),{key:"ArrowRight"}));
  const manual=camera.position.clone();
  assert.ok(manual.distanceTo(first)>.1);
  assert.equal(nav.switchAboveWater("air"),true);
  assert.equal(nav.automaticFlight,true);
  assert.ok(camera.position.distanceTo(manual)>.1);
  assert.equal(nav.switchAboveWater("surface"),true);
  assert.equal(nav.automaticFlight,false);
  assert.ok(camera.position.distanceTo(manual)<1e-8);
  assert.equal(nav.switchAboveWater("stars"),false);
  nav.dispose();
});

test("warmed copies are unpublished and validated again on resize, cancellation or context loss",()=>{
  const transfer=new ViewTransfer();
  let width=1280,checks=0,released=0,lost=false,throwOnCopy=false;
  const images=new Set<THREE.FramebufferTexture>();
  const copies:THREE.FramebufferTexture[]=[];
  const gl={NO_ERROR:0,getError(){checks++;return 0;},isContextLost:()=>lost};
  const renderer={
    compile(){},getContext:()=>gl,getRenderTarget:()=>null,capabilities:{maxTextureSize:8192},
    getDrawingBufferSize:(out:THREE.Vector2)=>out.set(width,800),
    copyFramebufferToTexture(image:THREE.FramebufferTexture){
      if(!images.has(image))image.addEventListener("dispose",()=>released++);
      images.add(image);
      if(throwOnCopy)throw Error("copy failed");
      copies.push(image);
    },
  } as unknown as THREE.WebGLRenderer;
  const capture=()=>transfer.capture(renderer,"stars","sky",false,0,()=>{});
  transfer.prepare(renderer);
  transfer.prepare(renderer);
  assert.deepEqual([transfer.active,copies.length,checks],[false,1,1]);
  capture();
  assert.equal(transfer.active,true);
  assert.equal(copies[0],copies[1]);
  transfer.prepare(renderer);
  assert.deepEqual([copies.length,checks],[2,1]);
  width=1360;
  capture();
  assert.notEqual(copies[1],copies[2]);
  assert.deepEqual([released,checks],[1,2]);
  throwOnCopy=true;
  capture();
  assert.deepEqual([transfer.active,released],[false,2]);
  throwOnCopy=false;
  capture();
  assert.equal(checks,3);
  lost=true;
  capture();
  assert.deepEqual([transfer.active,released],[false,3]);
  transfer.dispose();
  assert.equal(images.size,released);
});

test("the descent reveals bottom rows and keeps glow and portrait input intact at fractional scale",()=>{
  const transfer=new ViewTransfer();
  const old=new THREE.Vector4(5,17,23,55);
  const rect=old.clone();
  const scale=2.07289;
  let enabled=false,fail=false;
  const gpu={
    autoClear:true,capabilities:{maxTextureSize:8192},
    getDrawingBufferSize:(out:THREE.Vector2)=>out.set(2653,1658),
    getContext:()=>({NO_ERROR:0,isContextLost:()=>false,getError:()=>0}),
    getRenderTarget:()=>null,getPixelRatio:()=>scale,
    getScissorTest:()=>enabled,setScissorTest:(active:boolean)=>{enabled=active;},
    getScissor:(out:THREE.Vector4)=>out.copy(rect),
    setScissor:(x:number|THREE.Vector4,y:number,w:number,h:number)=>{
      if(typeof x==="number")rect.set(x,y,w,h);
      else rect.copy(x);
    },
    copyFramebufferToTexture(){},
    render(scene:THREE.Scene){
      if(fail)throw Error("blend failed");
      const m=(scene.children[0] as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material;
      const t=m.uniforms.progress.value;
      if(t>.65)assert.ok(enabled);
      if(enabled)assert.ok(Math.round(scale*rect.y)/1658 <= 1-2.18*(1-t)+.03);
    }
  } as unknown as THREE.WebGLRenderer;
  transfer.capture(gpu,"stars","sky",false,0,()=>{});
  transfer.arrive(0);
  assert.ok(transfer.startsAtBottom);
  const duration=viewTransfer("stars","sky")!.seconds;
  for(const local of [true,false]){
    for(let i=0;i<100;i++){
      const t=i/100;
      transfer.blend(gpu,"sky",t*duration,()=>{
        if(!local)assert.equal(enabled,false);
        else if(t<.40)assert.equal(enabled,true);
        if(enabled){
          assert.equal(rect.y,0);
          assert.ok(Math.floor(rect.w*scale)/1658 >= 2.18*t-.03);
        }
      },local);
      assert.deepEqual(rect,old);
      assert.equal(enabled,false);
    }
  }
  fail=true;
  assert.throws(()=>transfer.blend(gpu,"sky",duration*.8,()=>{}),/blend failed/);
  assert.deepEqual(rect,old);
  assert.equal(enabled,false);
  assert.equal(gpu.autoClear,true);
  transfer.dispose();
  assert.equal(transfer.startsAtBottom,false);
});

test("every camera and gesture continues the outgoing motion until the first visible incoming ray",()=>{
  const transfer=new ViewTransfer();
  const rect=new THREE.Vector4(2,3,4,5);
  let clipped=false,oldFrames=0,environmentFrames=0;
  let progress=-1,climb=0,water=0;
  const gpu={
    autoClear:true,capabilities:{maxTextureSize:8192},
    getDrawingBufferSize:(out:THREE.Vector2)=>out.set(3840,2400),getPixelRatio:()=>3,
    getContext:()=>({NO_ERROR:0,isContextLost:()=>false,getError:()=>0}),
    getRenderTarget:()=>null,copyFramebufferToTexture(){},
    getScissor:(out:THREE.Vector4)=>out.copy(rect),setScissor(){},
    getScissorTest:()=>clipped,setScissorTest:(on:boolean)=>{clipped=on;},
    render:(scene:THREE.Scene)=>{
      oldFrames++;
      const m=(scene.children[0] as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material;
      progress=m.uniforms.progress.value;
      climb=m.uniforms.climb.value;
      water=m.uniforms.throughWater.value;
    },
  } as unknown as THREE.WebGLRenderer;
  const redraw=()=>{environmentFrames++;};
  for(const from of VIEW_LAYERS)for(const to of VIEW_LAYERS)for(const gesture of [false,true]){
    const route=viewTransfer(from,to,gesture);
    if(!route)continue;
    const spread=route.water?.26:.56;
    const rippleBound=route.water?.014+.006+.002:0;
    const travel=1+2*spread+.06;
    const edge=(.03-rippleBound)/travel;
    transfer.capture(gpu,from,to,gesture,0,redraw);
    transfer.arrive(0);
    for(const t of [0,edge/2,edge-.00005/travel,edge,edge+.0001]){
      const old=oldFrames,incoming=environmentFrames;
      transfer.blend(gpu,to,t*route.seconds,redraw);
      assert.equal(oldFrames,old+1);
      assert.equal(climb,route.direction);
      assert.equal(water,Number(route.water));
      assert.ok(Math.abs(progress-t)<1e-12);
      assert.equal(environmentFrames,incoming+Number(t>=edge-.00005/travel));
      if(environmentFrames===incoming){
        // Check the shader's most exposed edge with worst-case ripple.
        const front=(1-progress)*(1+spread+.03)+progress*(-spread-.03);
        for(const y of [0,1]){
          const along=(y-.5)*climb+.5;
          assert.ok(along-front+rippleBound < -spread);
        }
      }
      assert.equal(clipped,false);
    }
    transfer.cancel();
  }

  // A reversal recaptures the moving composite, then begins travelling
  // in the opposite direction without ever exposing the hidden scene.
  const incoming=environmentFrames;
  transfer.capture(gpu,"surface","stars",false,0,()=>{});
  transfer.arrive(0);
  transfer.capture(gpu,"stars","surface",false,.003,()=>transfer.blend(gpu,"stars",.003,redraw));
  assert.equal(climb,1);
  assert.ok(progress>0);
  transfer.arrive(0);
  transfer.blend(gpu,"surface",.004,redraw);
  assert.equal(climb,-1);
  assert.ok(progress>0);
  assert.equal(environmentFrames,incoming);
  transfer.dispose();
});
