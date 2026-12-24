import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import * as THREE from "three";
import { canopyClock } from "../app/skyWatercolor";
import { veilSky } from "../app/skyVeils";
import { addFormations, cloudPlanes, formationGeometry, formationRadius, skySources } from "../app/skyFormations";
import type { StarfieldStar } from "../app/starfield";
import { stellarIrradiance, nightSkyPaintStrength, paintNightCanopy, skyLightUrl, strokeUrl } from "../app/nightSkyPaint";
import { ScenePaintTextures } from "../app/scenePaintTextures";

test("the star chart retains its painting independently of the visible stellar population", () => {
  for(const time of ["night","dawn","day","dusk"]) {
    assert.equal(nightSkyPaintStrength(time,"stars",0,.056,"cumulonimbus"),1);
    assert.equal(nightSkyPaintStrength(time,"subsurface",16,.004,"clear"),0);
  }
  const paints=skySources.map(url=>readFileSync(new URL(url)));
  for(const paint of paints) assert.equal(paint.readUInt16BE(0),0xffd8);
  assert.equal(paints.length,2);
  for(const [i,paint] of paints.entries())for(const other of paints.slice(i+1)) assert.ok(!paint.equals(other));
  assert.ok(paints.reduce((n,paint)=>n+paint.byteLength,0)<2_500_000);
});

test("switching from sunlit air to Stars shares the cloud atlases and waits for complete colour layers", () => {
  const requests = new Map<string,()=>void>();
  const textures = new ScenePaintTextures({
    load(url,ready) {
      const texture=new THREE.Texture();
      assert.ok(!requests.has(url));
      requests.set(url,()=>ready?.(texture));
      return texture;
    }
  });
  const old=Object.getOwnPropertyDescriptor(globalThis,"document");
  Object.defineProperty(globalThis,"document",{configurable:true,value:{}});
  const day=new THREE.MeshBasicMaterial(),stars=new THREE.MeshBasicMaterial();
  const next=new THREE.MeshBasicMaterial();
  const canopy=new THREE.Mesh(new THREE.IcosahedronGeometry(1),stars);
  canopy.renderOrder=-30;
  const sun=new THREE.Vector3(.9,.12,-.28).normalize();
  let daylight=0,frames=0;
  const wind={driftX:.03,driftZ:.02};
  try {
    paintNightCanopy(day,0,false,.68,textures,()=>daylight++,"tide",[],"day",wind,"wash",false,undefined,true);
    assert.deepEqual([...requests.keys()],[strokeUrl,...skySources]);
    requests.get(strokeUrl)!();
    for(const url of skySources)requests.get(url)!();
    assert.equal(daylight,1);
    day.dispose();
    paintNightCanopy(stars,1,false,1,textures,()=>frames++,"tide",[],"night",wind,"wash",false,sun,false,500,canopy);
    assert.equal(requests.size,4);
    const air=canopy.children[0] as THREE.Mesh<THREE.InstancedBufferGeometry,THREE.ShaderMaterial>;
    assert.equal(air.visible,false);
    assert.equal(air.renderOrder,-28.5);
    assert.equal(air.material.depthWrite,false);
    assert.equal(air.material.uniforms.skyClock,stars.userData.skyClock);
    const clock=stars.userData.skyClock;
    clock.value=7;
    assert.equal(air.material.uniforms.skySwell.value,clock.swell);
    assert.ok(clock.swell.length()>0);
    assert.ok(sun.distanceTo(air.material.uniforms.skySun.value)<1e-6);
    requests.get(skyLightUrl)!();
    assert.equal(frames,1);
    assert.equal(air.visible,true);
    let disposed=0;
    air.geometry.addEventListener("dispose",()=>disposed++);
    air.material.addEventListener("dispose",()=>disposed++);
    stars.dispose();
    assert.equal(disposed,2);
    assert.equal(canopy.children.length,0);
    paintNightCanopy(next,1,false,1,textures,()=>{},"iris",[],"night",wind,"veils");
    assert.equal(requests.size,4);
    assert.notEqual(next.customProgramCacheKey(),stars.customProgramCacheKey());
    assert.notEqual(day.customProgramCacheKey(),stars.customProgramCacheKey());
  } finally {
    next.dispose();
    canopy.geometry.dispose();
    textures.dispose();
    if(old) Object.defineProperty(globalThis,"document",old);
    else Reflect.deleteProperty(globalThis,"document");
  }
});

test("cloud envelopes include simultaneous extrema of gusts and surface relief",()=>{
  for(const relief of [.69,.92,1.29])for(const reach of [.45,1,1.65]){
    // Check every patch corner at maximum tip, eddy, lean and curl. The
    // radial relief is greatest in the middle, so bound it independently.
    const body=.48*(.72+.25+.29)*relief;
    const x=.5*(.96+.21)+.5*(.14+.12*.5)+.037+.019+reach*(.5*(.026+.019)+.5*.015+.5*.029);
    const y=.5*(.90+.15)+.074*body+.034+.027+reach*(.5*(.043+.018)+.5*.018+.5*.063);
    const z=.165*(body+reach*.5*(.10+.05));
    for(const [width,height] of [[1.8,1.1],[.4,.32],[.75,.63]])
      assert.ok(Math.hypot(width*x,height*y,z)<formationRadius(width,height,reach,relief));
  }
});

test("veil contour rejection stays outside every possible feather, trail and fine stroke",()=>{
  const cut=/contour < ([-.\d]+) \|\| contour > ([.\d]+)\*body\+([.\d]+)/.exec(veilSky);
  assert.ok(cut);
  const [,below,slope,above]=cut.map(Number);
  // These expressions are affine in every colour component. Extremes
  // occur at corners of the RGB cube, including after mip filtering.
  for(let corner=0;corner<64;corner++){
    const channel=(i:number)=>(corner>>i)&1;
    const offset=.029*(channel(0)-.45)+.014*channel(1)+.012*channel(2);
    const body=.30*channel(3);
    const thick=body+.04*channel(4)+.057*channel(5);
    assert.ok(below+offset < -.014);
    assert.ok(slope*body+above+offset > .72*thick+.006);
  }
});

test("clip planes retain every cloud sphere reaching a strip for off-axis and rotated lenses",()=>{
  const planes=Array.from({length:4},()=>new THREE.Vector4());
  const chart=formationGeometry(714,"dawn",false);
  const guide=chart.getAttribute("guide"),bounds=chart.getAttribute("cloudRadius");
  const strip=new THREE.WebGLRenderTarget(4762,300);
  const camera=new THREE.PerspectiveCamera(52,1.6,.001,3000);
  const clip=new THREE.Matrix4(),base=new THREE.Vector4(),ray=new THREE.Vector4();
  const centre=new THREE.Vector3(),eye=new THREE.Vector3(),offset=new THREE.Vector3();
  let kept=0,skipped=0,covered=0;
  for(let face=0;face<4;face++){
    camera.setViewOffset(3840,2400,124,-52,3840,2400);
    camera.position.set(11,27,55);
    camera.rotation.set(.48*face,-1.4*face,.2,"YXZ");
    camera.updateMatrixWorld();
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
      .multiply(new THREE.Matrix4().makeTranslation(11.05,27.06,54.7));
    for(let k=-1;k<9;k++){
      strip.viewport.set(0,-k*300,4762,2700);
      cloudPlanes(planes,clip,k<0?null:strip);
      for(let i=0;i<chart.instanceCount;i++){
        eye.copy(camera.position).multiplyScalar(guide.getW(i));
        centre.fromBufferAttribute(guide,i).addScaledVector(eye,-1/Math.sqrt(1+6*eye.lengthSq()));
        base.set(centre.x,centre.y,centre.z,1);
        const radius=bounds.getX(i);
        const absent=planes.some(p=>p.dot(base)<-radius);
        if(absent)skipped++;else kept++;
        for(let j=0;j<24;j++){
          const shift=j===0?0:radius;
          offset.set(Math.sin(j*2.4),j/12-1,Math.cos(j*2.4)).normalize()
            .multiplyScalar(shift).add(centre).setLength(302);
          ray.set(offset.x,offset.y,offset.z,1).applyMatrix4(clip);
          if(Math.abs(ray.x)>ray.w || Math.abs(ray.y)>ray.w)continue;
          const y=(ray.y/ray.w+1)*1350;
          if(k>=0 && (y<k*300 || y>(k+1)*300))continue;
          covered++;
          assert.equal(absent,false);
        }
      }
    }
  }
  assert.ok(covered>100 && kept>0 && skipped>kept);
  strip.dispose();
  chart.dispose();
});

test("chart strip submissions preserve instance bytes, order, full-view geometry and buffer lifetime",()=>{
  const parent=new THREE.MeshBasicMaterial(),dome=new THREE.Mesh(new THREE.BufferGeometry(),parent);
  const marks=addFormations(dome,parent,714,"night",false,{nightPaintExposure:{value:1}});
  const full=marks.geometry;
  const camera=new THREE.PerspectiveCamera(52,1.6,.001,3000);
  const strip=new THREE.WebGLRenderTarget(4762,300);
  const select=parent.userData.selectCloudStrip;
  let stream:THREE.InstancedBufferGeometry|undefined,disposed=0;
  const names=["guide","shape","source","cycle"];
  for(const step of [0,1,5,8,4,0]){
    strip.viewport.set(0,-step*300,4762,2700);
    camera.rotation.set(.021*step,.53*step,.24,"YXZ");
    camera.updateMatrixWorld();
    const restore=select(camera,strip);
    const draw=marks.geometry;
    if(!stream){
      stream=draw;
      stream.addEventListener("dispose",()=>disposed++);
    }
    assert.equal(draw,stream);
    assert.equal(draw.index,full.index);
    assert.ok(draw.instanceCount>0 && draw.instanceCount<full.instanceCount);
    let src=0;
    for(let k=0;k<draw.instanceCount;k++){
      while(src<full.instanceCount && full.getAttribute("guide").getX(src)!==draw.getAttribute("guide").getX(k))src++;
      assert.ok(src<full.instanceCount);
      for(const name of names)for(const component of ["getX","getY","getZ","getW"] as const)
        assert.equal(draw.getAttribute(name)[component](k),full.getAttribute(name)[component](src));
      src++;
    }
    const data=(draw.getAttribute("guide") as THREE.InterleavedBufferAttribute).data;
    const version=data.version;
    restore();
    assert.equal(marks.geometry,full);
    select(camera,strip)();
    assert.equal(data.version,version);
    assert.equal(marks.geometry,full);
  }
  parent.dispose();
  assert.equal(disposed,1);
  assert.equal(parent.userData.selectCloudStrip,undefined);
  strip.dispose();
  dome.geometry.dispose();
});

test("fresh and time-specific formations share paths across camera changes",()=>{
  const make=(seed:number,time:string,deck=false)=>formationGeometry(seed,time,deck);
  const layer=make(750,"dawn"), deck=make(750,"dawn",true), again=make(750,"dawn");
  const other=[make(751,"dawn"),...["day","dusk","night"].map(t=>make(750,t))];
  try {
    const n=layer.instanceCount;
    assert.equal(n,212);
    assert.equal(deck.instanceCount,n);
    for(const key of ["guide","shape","source","cycle"]){
      const data=layer.getAttribute(key).array;
      assert.equal(data.length,n*4);
      assert.ok(data.every(Number.isFinite));
      assert.deepEqual(data,again.getAttribute(key).array);
      assert.deepEqual(data,deck.getAttribute(key).array);
      for(const changed of other)assert.notDeepEqual(data,changed.getAttribute(key).array);
    }
    const tile=layer.getAttribute("source"), cycle=layer.getAttribute("cycle");
    const cells=new Set<number>(),periods=new Set<number>(),phases=new Set<number>();
    for(let i=0;i<n;i++) {
      cells.add(tile.getX(i));
      periods.add(cycle.getX(i));
      phases.add(cycle.getY(i));
      assert.ok(cycle.getX(i)>0 && cycle.getY(i)>=0 && cycle.getY(i)<1);
      assert.ok(Math.max(Math.abs(tile.getZ(i)),Math.abs(tile.getW(i)))+.5*tile.getY(i)<=.5);
    }
    assert.equal(cells.size,8);
    assert.ok(periods.size>.98*n && phases.size>.98*n);
  } finally {
    for(const g of [layer,deck,again,...other])g.dispose();
  }
});

test("one weather pass preserves every atmospheric source, gesture, transform and blend",()=>{
  for (const [deck,exposure] of [[true,.68],[false,.32],[false,1]] as const) {
    const parent=new THREE.MeshBasicMaterial(), dome=new THREE.Mesh(new THREE.BufferGeometry(),parent);
    const whole=formationGeometry(418,"dusk",deck);
    const pass=addFormations(dome,parent,418,"dusk",deck,{nightPaintExposure:{value:exposure}});
    assert.equal(pass.children.length,0);
    assert.equal(dome.children.length,1);
    assert.equal(pass.material.uniforms.nightPaintExposure.value,exposure);
    assert.equal(pass.renderOrder,dome.renderOrder+(deck?1:1.5));
    assert.deepEqual(pass.geometry.index?.array,whole.index?.array);
    assert.deepEqual(pass.geometry.getAttribute("position").array,whole.getAttribute("position").array);
    assert.equal(pass.geometry.instanceCount,whole.instanceCount);
    for(const key of ["guide","shape","source","cycle"]) {
      const values=pass.geometry.getAttribute(key).array;
      assert.deepEqual(values,whole.getAttribute(key).array);
      if(key==="source")for(let j=0;j<values.length;j+=4)assert.ok(values[j]>=0 && values[j]<8);
    }
    let disposals=0;
    pass.material.addEventListener("dispose",()=>disposals++);
    pass.geometry.addEventListener("dispose",()=>disposals++);
    parent.dispose();
    assert.equal(disposals,2);
    assert.equal(dome.children.length,0);
    whole.dispose();
    dome.geometry.dispose();
  }
});

test("local colour follows neighbouring stars without changing the light map or assigning colours by depth",()=>{
  const star:StarfieldStar={x:0,y:0,z:-100,scale:.7,colorIndex:0,depth:"near",motion:"still",
    rotation:0,population:"nebula",prominence:"ambient",brightness:.8,twinkleBand:1};
  const stars=[star,{...star,x:90,colorIndex:12},{...star,x:-90,colorIndex:15},
    {...star,y:70,colorIndex:14}];
  const mono=stellarIrradiance(stars);
  const colour=stellarIrradiance(stars,true);
  const distant=stellarIrradiance(stars.map(s=>({...s,depth:"far",x:s.x*2,y:s.y*2,z:s.z*2})),true);
  const neutral=stellarIrradiance([star],true);
  try {
    const spectrum=colour.image.data;
    assert.ok(spectrum instanceof Uint8Array);
    assert.equal(spectrum.byteLength,128*1024);
    assert.deepEqual(spectrum.filter((_,i)=>i%4===0),mono.image.data);
    assert.deepEqual(distant.image.data,spectrum);
    for(const channel of [1,2,3]) assert.ok(spectrum.some((v,i)=>i%4===channel && v>0));
    const white=neutral.image.data;
    assert.ok(white instanceof Uint8Array);
    assert.ok(white.every((v,i)=>i%4===0 || v===0));
  }finally{
    for(const map of [mono,colour,distant,neutral])map.dispose();
  }
});

test("a long voyage keeps each sky swell bounded and the four phases independent",()=>{
  const clock=canopyClock(), uniform=clock.swell;
  const positive=new Set<number>(),negative=new Set<number>();
  const reversals=[0,0,0,0];
  let previous=[0,0,0,0];
  for(let t=0;t<=120;t+=.25) {
    clock.value=t;
    assert.equal(clock.swell,uniform);
    const samples=uniform.toArray();
    samples.forEach((v,i)=>{
      assert.ok(Math.abs(v)<=1 && Math.abs(v-previous[i])<.08);
      if(v>.95)positive.add(i);
      if(v<-.95)negative.add(i);
      if(v*previous[i]<0)reversals[i]++;
    });
    previous=samples;
  }
  assert.equal(positive.size,4);
  assert.equal(negative.size,4);
  assert.equal(new Set(reversals).size,4);
  for(const t of [121,3600,86400,604800]) {
    clock.value=t;
    assert.ok(uniform.toArray().every(v=>Math.abs(v)<=1));
  }
  clock.value=0;
  assert.deepEqual(uniform.toArray(),[0,0,0,0]);
});
