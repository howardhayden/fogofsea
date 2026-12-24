import assert from "node:assert/strict";
import {test} from "node:test";
import {
  BufferGeometry,Matrix3,Mesh,MeshBasicMaterial,PerspectiveCamera,Scene,Vector2,Vector3,Vector4,
  type WebGLRenderTarget,type WebGLRenderer,
} from "three";
import {chartPaint,chartProjection,coversChart,missingPaint,preparePaint,primePaint,transferPaint} from "../app/chartPaint";

function camera(angle=0){
  const eye=new PerspectiveCamera(42,1.6,.1,450);
  eye.rotation.set(.05,angle,.02,"YXZ");
  eye.updateMatrixWorld();
  return eye;
}

test("a fixed eye maps the active image to the same pixel centres inside the guard band",()=>{
  const view=camera(.75),other=view.clone();
  const transform=chartProjection(new Matrix3(),view,other,1/1.32,1/1.16);
  assert.ok(coversChart(transform,new Vector2(.5/3379,.5/1856)));
  for(const x of [-1,-.8,.25,.9,1])for(const y of [-1,-.2,.1,.9,1]){
    const v=new Vector3(x,y,1).applyMatrix3(transform);
    assert.ok(Math.abs(v.x/v.z*1.32-x)<1e-10);
    assert.ok(Math.abs(v.y/v.z*1.16-y)<1e-10);
  }
});

test("directional projection follows the current camera at the wrap and near the poles",()=>{
  const view=camera(),other=camera();
  view.setViewOffset(1600,1000,120,30,1600,1000);
  other.setViewOffset(1600,1000,-32,20,1600,1000);
  const result=new Matrix3();
  for(const yaw of [-3.14,0,.5,3.14]){
    for(const pitch of [-1.48,0,1.48]){
      view.rotation.set(pitch,yaw,.1,"YXZ");
      other.rotation.set(pitch+.02,yaw+.06,.04,"YXZ");
      view.updateMatrixWorld();other.updateMatrixWorld();
      chartProjection(result,view,other,.8,.9);
      for(const x of [-1,0,1])for(const y of [-1,0,1]){
        const p=new Vector3(x,y,.4).unproject(view).project(other);
        const q=new Vector3(x,y,1).applyMatrix3(result);
        assert.ok(Math.abs(p.x*.8-q.x/q.z)<1e-8);
        assert.ok(Math.abs(p.y*.9-q.y/q.z)<1e-8);
      }
    }
  }
});

test("side, rear and just-uncovered rays require a fresh sky draw",()=>{
  const view=camera(),inset=new Vector2(.5/3840,.5/2400);
  for (const angle of [Math.PI,Math.PI/2,.51,-.51]){
    assert.equal(coversChart(chartProjection(new Matrix3(),view,camera(angle),.8,.9),inset),false);
  }
  assert.equal(coversChart(new Matrix3(),inset),false);
  assert.equal(coversChart(new Matrix3().set(.8,0,0,0,.8,0,0,0,1),inset),true);
});

test("a partial page is visible only above the completed rows with room for bilinear filtering",()=>{
  const inset=new Vector2(.5/4096,.5/2808);
  const lens=new Matrix3().set(.75,0,0,0,.85,0,0,0,1);
  assert.equal(coversChart(lens,inset,.70,.59),true);
  assert.equal(coversChart(lens,inset,-1,-1,-.70,-.59),true);
  assert.equal(coversChart(lens,inset,-1,-1,-.70,-.595),false);
  assert.equal(coversChart(lens,inset,.70,.595),false);
  assert.equal(coversChart(lens,inset,.68,.59),false);
  lens.elements[1]=.01;
  assert.equal(coversChart(lens,inset,.70,.59),false);
});

test("two partial skies can cover a turn together and a narrow reveal stays bounded",()=>{
  const a=new Matrix3().set(.9,0,.22,0,.9,0,0,0,1);
  const b=new Matrix3().set(.9,0,-.22,0,.9,0,0,0,1);
  const w=3841,h=2401,inset=new Vector2(.5/w,.5/h),rect=new Vector4();
  assert.equal(coversChart(a,inset),false);
  assert.equal(coversChart(b,inset),false);
  assert.equal(missingPaint(rect,a,b,inset,w,h),false);
  assert.equal(missingPaint(rect,a,a,inset,w,h),true);
  assert.ok(rect.x>w*.8 && rect.x+rect.z===w && rect.y===0 && rect.w===h);
  const up=new Matrix3().set(.9,0,0,0,.9,.22,0,0,1);
  assert.equal(missingPaint(rect,up,up,inset,w,h,0,1800),false);
  assert.equal(missingPaint(rect,up,up,inset,w,h,2200,h),true);
  assert.ok(rect.y>=2200 && rect.y+rect.w===h);
  const view=camera(.5);
  for(const angle of [.2,.4,.45,.8,2.5]){
    const eye=camera(angle);
    eye.rotateZ(.27);eye.updateMatrixWorld();
    chartProjection(b,view,eye,.82,.88);
    const fill=missingPaint(rect,a,b,inset,w,h);
    for(let y=0;y<h;y+=37)for(let x=0;x<w;x+=23){
      const u=(x+.5)*2/w-1,v=(y+.5)*2/h-1;
      if(coversChart(a,inset,v,-1,v,1,u,u)||coversChart(b,inset,v,-1,v,1,u,u))continue;
      assert.ok(fill && x>=rect.x && x<rect.x+rect.z && y>=rect.y && y<rect.y+rect.w);
    }
  }
});

test("sky preparation links the real targets and never draws a display shader into a linear page",t=>{
  const old=Object.getOwnPropertyDescriptor(globalThis,"window");
  Object.defineProperty(globalThis,"window",{value:{devicePixelRatio:3},configurable:true});
  t.after(()=>{
    if(old)Object.defineProperty(globalThis,"window",old);
    else Reflect.deleteProperty(globalThis,"window");
  });
  const canopy=new Mesh(new BufferGeometry(),new MeshBasicMaterial());
  const clock=canopy.material.userData.skyClock={value:3};
  const targets:WebGLRenderTarget[]=[],display=new Set<object>(),offscreen=new Set<object>();
  let target:WebGLRenderTarget|null=null;
  const touched=new Set<WebGLRenderTarget>();
  let draws=0, fail=false;
  const renderer={
    autoClear:true,capabilities:{maxTextureSize:16384,maxSamples:4},
    getSize:(o:Vector2)=>o.set(1280,800),
    initRenderTarget(t:WebGLRenderTarget){targets.push(t);},
    setRenderTarget(t:WebGLRenderTarget|null){target=t;},
    compile(mesh:object){(target?offscreen:display).add(mesh);},
    render(mesh:object){
      assert.ok(target && offscreen.has(mesh));
      assert.ok(target.scissorTest);
      assert.equal(target.scissor.z,8);
      touched.add(target);
      draws++;
    },
    clear(colour:boolean,depth:boolean,stencil:boolean){
      assert.ok(target && colour && !depth && !stencil);
      if(fail)throw Error("allocation");
      touched.add(target);
    },
  };
  const gpu=renderer as unknown as WebGLRenderer;
  const eye=camera();
  Array.from(preparePaint(gpu,eye,canopy));
  assert.ok(offscreen.has(canopy) && display.has(canopy));
  assert.equal(display.size,3);
  assert.equal(offscreen.size,2);
  assert.equal(target,null);
  primePaint(gpu,eye,canopy);
  assert.equal(draws,2);
  assert.equal(touched.size,4);
  assert.equal(clock.value,3);
  fail=true;
  assert.throws(()=>primePaint(gpu,eye,canopy),/allocation/);
  assert.equal(target,null);
  assert.ok(targets.every(t=>!t.scissorTest));
  assert.equal(renderer.autoClear,true);
  canopy.material.dispose();
  canopy.geometry.dispose();
});

test("resizing out of the chart range frees even a prewarmed sky before the first draw",t=>{
  const previous=Object.getOwnPropertyDescriptor(globalThis,"window");
  Object.defineProperty(globalThis,"window",{value:{devicePixelRatio:3},configurable:true});
  t.after(()=>{
    if(previous)Object.defineProperty(globalThis,"window",previous);
    else Reflect.deleteProperty(globalThis,"window");
  });
  const canopy=new Mesh(new BufferGeometry(),new MeshBasicMaterial());
  canopy.add(new Mesh());
  let allocated=0,freed=0,direct=0;
  const renderer={
    capabilities:{maxTextureSize:16384,maxSamples:4},
    getSize:(out:Vector2)=>out.set(1280,800),
    getDrawingBufferSize:(out:Vector2)=>out.set(810,540),
    initRenderTarget(target:WebGLRenderTarget){
      allocated++;
      target.addEventListener("dispose",()=>freed++);
    },
    compile(){},setRenderTarget(){},
  } as unknown as WebGLRenderer;
  const view=camera();
  Array.from(preparePaint(renderer,view,canopy));
  assert.equal(allocated,4);
  const paint=chartPaint(renderer,canopy,new Scene(),view,()=>direct++);
  paint.draw(1);
  assert.deepEqual([direct,freed],[1,4]);
  paint.dispose();
  canopy.material.dispose();
  assert.equal(freed,4);
});

function scissors(){
  let enabled=false;
  const current=new Vector4(0,0,1280,800);
  return {
    getScissorTest:()=>enabled,setScissorTest:(value:boolean)=>{enabled=value;},
    getScissor:(r:Vector4)=>r.copy(current),setScissor:(r:Vector4)=>{current.copy(r);},
    getPixelRatio:()=>2,clearDepth(){},
  };
}

test("the first chart fills every unpainted row while reusing the exposed edge in either direction",()=>{
  const w=3840,h=2400;
  const rect=new Vector4(),inset=new Vector2(.5/w,.5/h);
  const transform=new Matrix3().set(.81,0,0,0,.88,0,0,0,1);
  for(const rising of [true,false]){
    for(let i=1;i<9;i++){
      const lo=rising?1-2*i/9:-1,hi=rising?1:-1+2*i/9;
      assert.ok(missingPaint(rect,transform,transform,inset,w,h,0,h,lo,hi));
      assert.ok(rect.w < h || i===1);
      for(let y=0;y<h;y++){
        const sample=.88*(2*(y+.5)/h-1);
        if(sample>=lo+2*inset.y && sample<=hi-2*inset.y)continue;
        assert.ok(y>=rect.y && y<rect.y+rect.w);
      }
    }
  }
});

test("a weather revision reuses all four targets but never samples the old paint",()=>{
  const scene=new Scene(),view=camera();
  function sky(){
    const mesh=new Mesh(new BufferGeometry(),new MeshBasicMaterial());
    mesh.add(new Mesh());
    mesh.material.userData.skyClock={value:0};
    return mesh;
  }
  const old=sky(),fresh=sky();
  const targets=new Set<WebGLRenderTarget>();
  let freed=0;
  const gpu={
    autoClear:true,capabilities:{maxSamples:4,maxTextureSize:8192},
    getDrawingBufferSize:(out:Vector2)=>out.set(2560,1600),
    setRenderTarget(target:WebGLRenderTarget|null){
      if(!target||targets.has(target))return;
      targets.add(target);
      target.addEventListener("dispose",()=>freed++);
    },
    ...scissors(),render(){},
  } as unknown as WebGLRenderer;
  function frames(mesh:ReturnType<typeof sky>){
    let cached=0;
    const paint=chartPaint(gpu,mesh,scene,view,()=>{if(!mesh.visible)cached++;});
    for(let k=1;k<=17;k++){
      mesh.material.userData.skyClock.value=k/120;
      paint.draw(1);
    }
    paint.dispose();
    return cached;
  }
  assert.equal(frames(old),17);
  transferPaint(old,fresh);
  old.material.dispose();
  assert.equal(freed,0);
  assert.equal(frames(fresh),17);
  assert.equal(targets.size,4);
  fresh.material.dispose();
  assert.equal(freed,4);
});

test("the live chart draws once per frame and restores the canopy and renderer even on failure",()=>{
  const scene=new Scene(),view=camera();
  const canopy=new Mesh(new BufferGeometry(),new MeshBasicMaterial({depthTest:false}));
  canopy.add(new Mesh());
  scene.add(canopy);
  const clock={value:0};
  canopy.material.userData.skyClock=clock;
  let draws=0,projected=0,fail=false;
  let target:WebGLRenderTarget|null=null;
  const renderer={
    autoClear:true,capabilities:{maxSamples:4,maxTextureSize:8192},
    getDrawingBufferSize:(out:Vector2)=>out.set(2560,1600),
    setRenderTarget:(value:WebGLRenderTarget|null)=>{target=value;},
    ...scissors(),render(){},
  };
  const paint=chartPaint(renderer as unknown as WebGLRenderer,canopy,scene,view,()=>{
    assert.equal(target,null);
    draws++;
    if(!canopy.visible)projected++;
    if(fail)throw Error("foreground failed");
  });
  for(let i=1;i<=12;i++){
    clock.value=i/120;
    paint.draw(1);
    assert.equal(clock.value,i/120);
  }
  assert.deepEqual([draws,projected],[12,12]);
  fail=true;
  assert.throws(()=>paint.draw(1),/foreground failed/);
  assert.equal(renderer.autoClear,true);
  assert.equal(canopy.visible,true);
  paint.dispose();
  fail=false;
  clock.value=13/120;
  paint.draw(1);
  assert.deepEqual([draws,projected],[14,14]);
  paint.dispose();
  canopy.material.dispose();
});

test("a guided climb bisects the angular travel until the second page is ready without moving the live eye",()=>{
  const view=camera(0),origin=view.quaternion.clone(),scene=new Scene();
  const canopy=new Mesh(new BufferGeometry(),new MeshBasicMaterial({depthTest:false}));
  canopy.add(new Mesh());
  scene.add(canopy);
  canopy.material.userData.skyClock={value:1/120};
  const end=camera(.12),halfway=origin.clone().slerp(end.quaternion,.5);
  let seconds=0,sampled=false;
  const renderer={
    autoClear:true,capabilities:{maxSamples:4,maxTextureSize:8192},
    getDrawingBufferSize:(size:Vector2)=>size.set(3840,2400),
    setRenderTarget(){},getScissorTest:()=>true,getPixelRatio:()=>3,
    getScissor:(area:Vector4)=>area.set(0,790,1280,10),
    render(subject:Mesh,eye:PerspectiveCamera){
      if(subject!==canopy)return;
      sampled=true;
      assert.ok(eye.quaternion.angleTo(halfway)<1e-6);
      assert.equal(eye.position.x,1);
    },
  } as unknown as WebGLRenderer;
  const paint=chartPaint(renderer,canopy,scene,view,()=>{},(eye,t)=>{
    seconds=t;
    eye.position.x=2;
    eye.quaternion.copy(end.quaternion);
    return true;
  });
  paint.draw(10);
  assert.ok(sampled);
  assert.ok(Math.abs(seconds-16/120)<1e-9);
  assert.ok(view.quaternion.equals(origin));
  assert.equal(view.position.x,0);
  paint.dispose();
  canopy.material.dispose();
});

test("unfinished rows share the first strip's clock and origin and never move the live stars",()=>{
  const view=camera(),scene=new Scene();
  const canopy=new Mesh(new BufferGeometry(),new MeshBasicMaterial({depthTest:false}));
  canopy.add(new Mesh());
  scene.add(canopy);
  const clock={value:1};
  canopy.material.userData.skyClock=clock;
  let target:WebGLRenderTarget|null=null,filled=0;
  let time=0,x=0;
  const gpu={
    autoClear:true,capabilities:{maxSamples:4,maxTextureSize:8192},...scissors(),
    getDrawingBufferSize:(size:Vector2)=>size.set(3840,2400),
    setRenderTarget:(next:WebGLRenderTarget|null)=>{target=next;},
    render(subject:Mesh,eye:PerspectiveCamera){
      if(subject!==canopy)return;
      if(target){time=clock.value;x=eye.position.x;}
      else {
        assert.equal(time,clock.value);
        assert.equal(eye.position.x,x);
        assert.equal(canopy.position.x,x);
        assert.ok(eye.quaternion.equals(view.quaternion));
        filled++;
      }
    }
  };
  const paint=chartPaint(gpu as unknown as WebGLRenderer,canopy,scene,view,()=>{
    assert.equal(clock.value,1);
    assert.equal(view.position.x,0);
    assert.equal(canopy.position.x,0);
    assert.equal(gpu.getScissorTest(),false);
  },eye=>{eye.position.x=4;return true;});
  paint.draw(10);
  assert.equal(filled,1);
  assert.equal(x,2);
  assert.ok(time>1);
  paint.dispose();
  canopy.material.dispose();
});

test("a very narrow edge repaints only its own pixels plus the filter guard",()=>{
  const w=3840,h=2400,rect=new Vector4(),inset=new Vector2(.5/w,.5/h);
  const matrix=new Matrix3().set(.9,0,.101,0,.88,0,0,0,1);
  assert.equal(missingPaint(rect,matrix,matrix,inset,w,h),true);
  assert.equal(rect.x+rect.z,w);
  assert.ok(rect.z>0&&rect.z<=6);
  assert.equal(rect.y,0);
  assert.equal(rect.w,h);
});

test("the repaint bounds contain every missing pixel for tilted, offset and rear-facing lenses",()=>{
  const w=101,h=77,rect=new Vector4(),inset=new Vector2(.5/w,.5/h);
  const view=camera(.39),first=camera(),second=camera();
  const a=new Matrix3(),b=new Matrix3();
  view.setViewOffset(w,h,6,7,w,h);
  for(let k=0;k<32;k++){
    const low=k%3===0?-.38:-1,high=k%3===1?.58:1;
    const bottom=k%3===0?13:0,top=k%3===1?49:h;
    first.rotation.set(.28*Math.cos(k*.26),.41+.33*Math.sin(k),.16*Math.sin(2*k),"YXZ");
    second.rotation.set(.16*Math.sin(k),k%8===1?Math.PI:.48+.3*Math.cos(k),.11*Math.cos(k),"YXZ");
    first.updateMatrixWorld();second.updateMatrixWorld();
    chartProjection(a,view,first,.807,.89);
    chartProjection(b,view,second,.807,.89);
    const fill=missingPaint(rect,a,b,inset,w,h,bottom,top,low,high);
    for(let y=bottom;y<top;y++)for(let x=0;x<w;x++){
      const u=(x+.5)*2/w-1,v=(y+.5)*2/h-1;
      if(coversChart(a,inset,v,low,v,high,u,u)||coversChart(b,inset,v,low,v,high,u,u))continue;
      assert.ok(fill && x>=rect.x && x<rect.x+rect.z && y>=rect.y && y<rect.y+rect.w);
    }
  }
});

test("repeated short turns preserve every live draw without repeated full-sky repairs",()=>{
  const view=camera(),scene=new Scene(),clock={value:0};
  const canopy=new Mesh(new BufferGeometry(),new MeshBasicMaterial({depthTest:false}));
  canopy.material.userData.skyClock=clock;
  canopy.add(new Mesh());scene.add(canopy);
  let target:WebGLRenderTarget|null=null,fills=0,live=0;
  const gpu={
    autoClear:true,capabilities:{maxSamples:4,maxTextureSize:8192},...scissors(),
    getDrawingBufferSize:(size:Vector2)=>size.set(3840,2400),
    setRenderTarget:(next:WebGLRenderTarget|null)=>{target=next;},
    render(subject:Mesh){if(subject===canopy&&!target)fills++;}
  };
  const paint=chartPaint(gpu as unknown as WebGLRenderer,canopy,scene,view,()=>{live++;});
  for(let tick=-27;tick<180;tick++){
    if(tick===0){fills=0;live=0;}
    clock.value+=1/120;
    view.rotation.set(.03,Math.floor(Math.max(0,tick)/4)*.12,0,"YXZ");
    view.position.set(0,0,15).applyQuaternion(view.quaternion);
    const orientation=view.quaternion.clone();
    paint.draw(15);
    assert.ok(view.quaternion.equals(orientation));
  }
  assert.ok(fills>0&&fills<24);
  assert.equal(live,180);
  paint.dispose();
  canopy.material.dispose();
});
