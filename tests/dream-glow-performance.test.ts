import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as THREE from "three";
import { DreamGlowRenderer, setGlowCaptureView } from "../app/dreamGlowRenderer";
import { DREAM_GLOW_MODEL, DREAM_GLOW_TAPS } from "../app/dreamGlowMath";
import { attachDreamEmission, createDreamEmissionProfile, detachDreamEmission } from "../app/dreamEmission";
import { advanceRenderDeadline } from "../app/visualPerformance";

test("a cropped glow source lands on its original ship with off-axis framing and fractional DPR", () => {
  const camera = new THREE.PerspectiveCamera(51, 800 / 600, 0.1, 200);
  camera.position.set(0, 3, 10);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const buffer = new THREE.Vector2(1000, 750);
  const rect = new THREE.Vector4(170, 210, 190, 160);
  const crop = new THREE.PerspectiveCamera();
  for (const offset of [0, 120, -65]) {
    camera.setViewOffset(800, 600, offset, 16, 800, 600);
    setGlowCaptureView(crop, camera, buffer, rect);
    for (const corner of [new THREE.Vector3(-1, 0.3, 0), new THREE.Vector3(1, 0.08, 0.25)]) {
      const full = corner.clone().project(camera);
      const part = corner.clone().project(crop);
      assert.ok(Math.abs((full.x + 1) * buffer.x / 2 - (rect.x + (part.x + 1) * rect.z / 2)) < 1e-8);
      assert.ok(Math.abs((full.y + 1) * buffer.y / 2 - (rect.y + (part.y + 1) * rect.w / 2)) < 1e-8);
    }
  }
});

// No GL is needed to verify retained-resource ownership and disposal here. The
// focused browser fixture separately exercises live shader compilation plus
// core and outside-support framebuffer identity, not actual-scene equivalence.
function stubRenderer(): THREE.WebGLRenderer {
  return { extensions: { has: () => true }, capabilities: { maxSamples: 4 },
    getContext: () => ({ getContextAttributes: () => ({ alpha: true }) }),
  } as unknown as THREE.WebGLRenderer;
}

function renderPathStub(render: (scene: THREE.Scene, camera: THREE.Camera) => void): THREE.WebGLRenderer {
  let target: THREE.WebGLRenderTarget | null = null;
  const viewport = new THREE.Vector4(0, 0, 96, 64);
  const scissor = viewport.clone();
  const clearColor = new THREE.Color(0x102030);
  let clearAlpha = 1;
  let scissorTest = false;
  return {
    extensions: { has: () => true },
    capabilities: { maxSamples: 4, maxTextureSize: 4096 },
    outputColorSpace: THREE.SRGBColorSpace,
    autoClear: true,
    toneMapping: THREE.NoToneMapping,
    getContext: () => ({ getContextAttributes: () => ({ alpha: true }), getError: () => 0, NO_ERROR: 0 }),
    getDrawingBufferSize: (value: THREE.Vector2) => value.set(96, 64),
    getRenderTarget: () => target,
    setRenderTarget: (value: THREE.WebGLRenderTarget | null) => { target = value; },
    getViewport: (value: THREE.Vector4) => value.copy(viewport),
    setViewport: (value: THREE.Vector4) => { viewport.copy(value); },
    getScissor: (value: THREE.Vector4) => value.copy(scissor),
    setScissor: (value: THREE.Vector4) => { scissor.copy(value); },
    getScissorTest: () => scissorTest,
    setScissorTest: (value: boolean) => { scissorTest = value; },
    getClearColor: (value: THREE.Color) => value.copy(clearColor),
    setClearColor: (value: THREE.ColorRepresentation, alpha?: number) => {
      clearColor.set(value);
      if (alpha !== undefined) clearAlpha = alpha;
    },
    getClearAlpha: () => clearAlpha,
    clear: () => {},
    render,
  } as unknown as THREE.WebGLRenderer;
}

function addEmptyGlowSubject(renderer: DreamGlowRenderer) {
  Reflect.get(renderer, "subjects").push({
    root: new THREE.Group(),
    runtime: {},
    scene: new THREE.Scene(),
    parts: [],
    captureRect: new THREE.Vector4(),
    sourceBounds: new THREE.Vector4(),
  });
}

test("PERF-GLOW-01: scene replacement retains GPU-target and full-screen-material ownership", () => {
  const renderer = new DreamGlowRenderer(stubRenderer(), []);
  const retained = ["base", "emission", "accumulation", "glowMaterial", "compositeMaterial"];
  const resources = retained.map((key) => Reflect.get(renderer, key));
  const disposal = resources.map(() => 0);
  resources.forEach((resource, index) => resource.addEventListener("dispose", () => { disposal[index]++; }));
  for (let i = 0; i < 25; i++) {
    const group = new THREE.Group();
    const geometry = new THREE.BoxGeometry(1, 0.2, 3);
    const material = new THREE.MeshStandardMaterial({ color: 0x538781, metalness: 0.4, roughness: 0.3 });
    group.add(new THREE.Mesh(geometry, material));
    attachDreamEmission(group, createDreamEmissionProfile(i, "night", "ship"));
    renderer.setSubjects([group]);
    assert.equal(Reflect.get(renderer, "subjects").length, 1);
    renderer.clearSubjects();
    assert.equal(Reflect.get(renderer, "subjects").length, 0);
    resources.forEach((resource, index) => assert.equal(Reflect.get(renderer, retained[index]), resource));
    assert.deepEqual(disposal, [0, 0, 0, 0, 0]);
    detachDreamEmission(group); geometry.dispose(); material.dispose();
  }
  renderer.dispose(); renderer.dispose();
  assert.deepEqual(disposal, [1, 1, 1, 1, 1]);
  assert.throws(() => renderer.setSubjects([]), /disposed/);
});

test("PERF-GLOW-01A: the depth-only scene target does not resolve unused half-float color", () => {
  const renderer = new DreamGlowRenderer(stubRenderer(), []);
  assert.equal(Reflect.get(renderer, "base").texture.type, THREE.UnsignedByteType);
  assert.equal(Reflect.get(renderer, "emission").texture.type, THREE.HalfFloatType);
  assert.equal(Reflect.get(renderer, "accumulation").texture.type, THREE.HalfFloatType);
  renderer.dispose();
});

for (const hz of [60, 90, 120]) test(`PERF-GLOW-02: quantized ${hz} Hz callbacks retain a 30 Hz render phase`, () => {
  const frames: number[] = []; let next = 0;
  for (let i = 1; i <= hz * 20; i++) {
    const timestamp = Math.round(i * 1000 / hz);
    if (timestamp + 1 < next) continue;
    next = advanceRenderDeadline(next, Math.max(timestamp, next), 30);
    frames.push(timestamp);
  }
  assert.ok(Math.abs(frames.length - 600) <= 1);
  assert.ok(Math.max(...frames.slice(1).map((t, i) => t - frames[i])) <= 35);
});

test("PERF-GLOW-03: a stalled/background frame skips missed deadlines, not a burst of catch-up draws", () => {
  const next = advanceRenderDeadline(100, 10000, 30);
  assert.ok(next > 10000 && next <= 10000 + 1000 / 30 + 1e-9);
});

test("PERF-GLOW-06: non-depth-writing stars skip only the discarded depth pass", () => {
  const renderer = readFileSync(new URL("../app/dreamGlowRenderer.ts", import.meta.url), "utf8");
  const battlefield = readFileSync(new URL("../app/Battlefield.tsx", import.meta.url), "utf8");
  const depthTarget = renderer.indexOf("renderer.setRenderTarget(this.base)");
  const hideStars = renderer.indexOf("nonDepthWritingStars.visible = false", depthTarget);
  const depthRender = renderer.indexOf("renderer.render(scene, camera)", hideStars);
  const restoreStars = renderer.indexOf("nonDepthWritingStars.visible = starsVisible", depthRender);
  const displayRender = renderer.indexOf("renderer.render(scene, camera)", restoreStars);
  assert.ok(depthTarget >= 0 && depthTarget < hideStars);
  assert.ok(hideStars < depthRender && depthRender < restoreStars && restoreStars < displayRender);
  assert.match(renderer.slice(depthTarget, restoreStars + 80), /try[\s\S]*finally/);
  assert.match(battlefield, /const direct=\(\)=>dreamGlow\.render\(scene, camera, starfield\?\.root\);/);
  assert.match(battlefield, /chartPaint\(renderer,skyCanopy,scene,camera,direct,navigation\.forecastSky\)/);
  assert.match(battlefield, /prepareStarfieldForCamera\(starfield, camera\);\s*if\(paint\)paint\.draw\(navigation\.orbitRadius,transfer\.startsAtBottom\);else direct\(\);/);
});

test("PERF-GLOW-06A: the depth pass restores the exact prior star visibility before display rendering", () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera();
  const stars = new THREE.Group();
  scene.add(stars);
  const visibility: boolean[] = [];
  const renderer = new DreamGlowRenderer(renderPathStub((renderedScene) => {
    if (renderedScene === scene) visibility.push(stars.visible);
  }), []);
  addEmptyGlowSubject(renderer);
  renderer.render(scene, camera, stars);
  assert.deepEqual(visibility, [false, true]);
  assert.equal(stars.visible, true);
  renderer.dispose();

  stars.visible = false;
  const failing = new DreamGlowRenderer(renderPathStub(() => { throw new Error("depth render failed"); }), []);
  addEmptyGlowSubject(failing);
  assert.throws(() => failing.render(scene, camera, stars), /depth render failed/);
  assert.equal(stars.visible, false);
  failing.dispose();
});

test("the glow depth target clears without erasing the painted sky beneath the display pass",()=>{
  const scene=new THREE.Scene(), clears:boolean[]=[];
  const gpu=renderPathStub(pass=>{if(pass===scene)clears.push(gpu.autoClear);});
  gpu.autoClear=false;
  const glow=new DreamGlowRenderer(gpu,[]);
  addEmptyGlowSubject(glow);
  glow.render(scene,new THREE.PerspectiveCamera(),new THREE.Group());
  assert.deepEqual(clears,[true,false]);
  assert.equal(gpu.autoClear,false);
  glow.dispose();
});

function resolvedFleet() {
  const scene=new THREE.Scene(),stars=new THREE.Group(),group=new THREE.Group();
  const geometry=new THREE.BoxGeometry(),material=new THREE.MeshStandardMaterial();
  group.add(new THREE.Mesh(geometry,material));
  scene.add(stars,group);
  scene.matrixWorldAutoUpdate=false;
  scene.updateMatrixWorld();
  const camera=new THREE.PerspectiveCamera(50,1.5,.1,100);
  camera.position.z=10;
  camera.updateMatrixWorld();
  attachDreamEmission(group,createDreamEmissionProfile(3,"night","ship"));
  const events:string[]=[];
  const native=renderPathStub(s=>{
    if(s===scene)events.push(stars.visible?"display":"depth");
  });
  native.autoClear=false;
  native.copyFramebufferToTexture=()=>{events.push("copy");};
  const context={
    SAMPLES:1,DEPTH_BITS:2,READ_FRAMEBUFFER:3,COLOR_BUFFER_BIT:4,DEPTH_BUFFER_BIT:8,NEAREST:16,NO_ERROR:0,
    getContextAttributes:()=>({alpha:true}),samples:4,depth:24,error:0,queries:0,checks:0,
    getParameter(param:number){
      assert.equal(native.getRenderTarget(),null);
      this.queries++;
      return param===this.SAMPLES?this.samples:this.depth;
    },
    getError(){const error=this.error;this.error=0;this.checks++;return error;},
    bindFramebuffer(which:number,target:unknown){
      assert.equal(which,this.READ_FRAMEBUFFER);
      assert.equal(target,null);
    },
    blitFramebuffer(...args:number[]){
      const target=native.getRenderTarget()!;
      assert.equal(target.samples,0);
      assert.ok(target.scissorTest);
      const {x,y,z,w}=target.scissor;
      assert.ok(x>0 && y>0 && x+z<96 && y+w<64);
      assert.deepEqual(args,[x,y,x+z,y+w,x,y,x+z,y+w,this.COLOR_BUFFER_BIT|this.DEPTH_BUFFER_BIT,this.NEAREST]);
      events.push("resolve");
    },
  };
  native.getContext=()=>context as unknown as WebGL2RenderingContext;
  const pipeline=new DreamGlowRenderer(native,[group]);
  const draw=()=>{
    events.length=0;
    pipeline.render(scene,camera,stars);
    assert.equal(pipeline.renderedSubjects,1);
    assert.equal(pipeline.status,"sampled-radial-native-color");
    assert.equal(native.autoClear,false);
    assert.equal(native.getRenderTarget(),null);
    assert.equal(stars.visible,true);
    return events;
  };
  return {context,pipeline,draw,dispose(){
    pipeline.dispose();detachDreamEmission(group);geometry.dispose();material.dispose();
  }};
}

test("matching MSAA resolves display color and actual depth in one crop with no steady-state queries",()=>{
  const {draw,pipeline,context,dispose}=resolvedFleet();
  try {
    for(let frame=0;frame<3;frame++)assert.deepEqual(draw(),["display","resolve"]);
    assert.equal(context.queries,2);
    assert.equal(context.checks,1);
    const uniforms=Reflect.get(pipeline,"compositeMaterial").uniforms;
    assert.equal(uniforms.uBase.value,Reflect.get(pipeline,"base").texture);
    assert.deepEqual(uniforms.uBaseOrigin.value.toArray(),[0,0]);
    pipeline.handleContextRestored();
    context.samples=2;
    assert.deepEqual(draw(),["depth","display","copy"]);
    assert.equal(Reflect.get(pipeline,"base").samples,4);
    assert.equal(uniforms.uBase.value,Reflect.get(pipeline,"displayBase"));
  } finally {dispose();}
});

test("failed hardware resolve retains all lights the same frame and retries only on context restore",()=>{
  const {draw,pipeline,context,dispose}=resolvedFleet();
  try {
    context.error=0x0502;
    assert.deepEqual(draw(),["display","resolve","depth","copy"]);
    assert.deepEqual(draw(),["depth","display","copy"]);
    pipeline.handleContextRestored();
    context.depth=16;
    assert.deepEqual(draw(),["depth","display","copy"]);
    pipeline.handleContextRestored();
    context.depth=24;
    assert.deepEqual(draw(),["display","resolve"]);
  } finally {dispose();}
});

test("PERF-GLOW-07: covered fallbacks return on context loss and steady frames avoid unchanged dataset writes", () => {
  const battlefield = readFileSync(new URL("../app/Battlefield.tsx", import.meta.url), "utf8");
  assert.match(battlefield, /function setDatasetIfChanged[\s\S]*element\.dataset\[key\] !== value/);
  assert.match(battlefield, /let contextLost = renderer\.getContext\(\)\.isContextLost\(\);[\s\S]*markContextUnavailable[\s\S]*"webgl", "unavailable"[\s\S]*delete container\.dataset\.renderedLayer/);
  assert.match(battlefield, /onWebGLContextRestored[\s\S]*contextLost = false[\s\S]*"webgl", "initializing"[\s\S]*renderAfterContextRestore\(\)/);
  assert.match(battlefield, /if \(contextLost\) \{ lastPresentationFrame = null; return; \}[\s\S]*renderer\.getContext\(\)\.isContextLost\(\)[\s\S]*markContextUnavailable\(\)[\s\S]*if \(document\.hidden \|\| !container\.clientWidth \|\| !container\.clientHeight\) \{ lastPresentationFrame = null; return; \}/);
  assert.match(battlefield, /trackRestoredContext[\s\S]*rendererContextGeneration\.current \+= 1/);
  assert.match(battlefield, /syncDreamGlowContext[\s\S]*handleContextRestored\(\)[\s\S]*dreamGlowContextGeneration\.current = rendererContextGeneration\.current/);
  assert.match(battlefield, /renderAfterContextRestore = \(\) => \{\s*paint\?\.dispose\(\);\s*syncDreamGlowContext\(\);\s*syncClock\(\);/);
  assert.match(battlefield, /function syncClock\(\)[\s\S]*contextLost\) clock\.stop\(\);\s*else if \(still\) renderReducedFrame\(\);\s*else clock\.start\(\);/);
  const displayRender = battlefield.indexOf("drawScene();", battlefield.indexOf("const renderFrame ="));
  const restoredReady = battlefield.indexOf('setDatasetIfChanged(container, "webgl", "ready")', displayRender);
  assert.ok(displayRender >= 0 && restoredReady > displayRender, "the restored canvas becomes ready only after a completed frame");
  for (const key of ["fogDensity", "dreamGlowProfile", "dreamGlowSources", "renderedLayer", "renderedTheme"]) {
    assert.match(battlefield, new RegExp(`setDatasetIfChanged\\(container, "${key}"`));
  }
});

test("PERF-GLOW-08: context restoration clears only transient framebuffer-copy failures", () => {
  const renderer = new DreamGlowRenderer(stubRenderer(), []);
  Reflect.set(renderer, "displayCopyVerified", true);
  Reflect.set(renderer, "displayCopyFailed", true);
  renderer.handleContextRestored();
  assert.equal(Reflect.get(renderer, "displayCopyVerified"), false);
  assert.equal(Reflect.get(renderer, "displayCopyFailed"), false);
  assert.equal(renderer.status, "off");
  renderer.dispose();
});

test("PERF-GLOW-09: early rejection bounds enclose all transformed native source vertices", () => {
  const nativeRenderer = stubRenderer();
  nativeRenderer.capabilities.maxTextureSize = 4096;
  const group = new THREE.Group();
  const hull = new THREE.BoxGeometry(3.2, 0.3, 0.55);
  const wing = new THREE.BoxGeometry(0.45, 0.06, 2.3);
  const material = new THREE.MeshStandardMaterial({ color: 0x70b3ae });
  group.add(new THREE.Mesh(hull, material));
  const articulated = new THREE.Mesh(wing, material);
  articulated.position.set(-0.1, 0.2, 0);
  group.add(articulated);
  attachDreamEmission(group, createDreamEmissionProfile(41, "night", "aircraft"));
  const pipeline = new DreamGlowRenderer(nativeRenderer, [group]);
  Reflect.get(pipeline, "fullSize").set(640, 480);
  const subject = Reflect.get(pipeline, "subjects")[0];
  const prepare = Reflect.get(pipeline, "prepareSubject").bind(pipeline);
  const camera = new THREE.PerspectiveCamera(42, 4 / 3, 0.1, 100);
  for (const distance of [4.5, 10]) for (const yaw of [0, 0.8, 1.6]) {
    camera.position.set(0, distance * 0.3, distance);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    group.position.x = 0.3;
    group.rotation.y = yaw;
    articulated.rotation.x = yaw * 0.2;
    group.updateMatrixWorld(true);
    assert.ok(prepare(subject, camera) > 0);
    assert.ok(subject.nearestDepth > camera.near);
    for (const mesh of [group.children[0] as THREE.Mesh, articulated]) {
      const positions = mesh.geometry.getAttribute("position");
      for (let i = 0; i < positions.count; i++) {
        const vertex = new THREE.Vector3().fromBufferAttribute(positions, i)
          .applyMatrix4(mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
        assert.ok(-vertex.z >= subject.nearestDepth - 1e-9, "no emitted source may be closer than the conservative depth bound");
        vertex.applyMatrix4(camera.projectionMatrix);
        const x = (vertex.x * 0.5 + 0.5) * 640;
        const y = (vertex.y * 0.5 + 0.5) * 480;
        assert.ok(x >= subject.sourceBounds.x + 1 && x <= subject.sourceBounds.z - 1);
        assert.ok(y >= subject.sourceBounds.y + 1 && y <= subject.sourceBounds.w - 1);
        const d=subject.slopes;
        assert.ok(x+y>=d.x+2 && x+y<=d.z-2);
        assert.ok(x-y>=d.y+2 && x-y<=d.w-2);
      }
    }
  }
  pipeline.dispose(); detachDreamEmission(group);
  hull.dispose(); wing.dispose(); material.dispose();
});

test("PERF-GLOW-10: replacing scenes reuses capture programs and releases prior source texture references", () => {
  const nativeRenderer = stubRenderer();
  const pipeline = new DreamGlowRenderer(nativeRenderer, []);
  const geometry = new THREE.BoxGeometry(1, 0.2, 3);
  const texture = new THREE.Texture();
  const alphaMap = new THREE.Texture();
  const firstMaterial = new THREE.MeshBasicMaterial({
    color: 0x538781, map: texture, alphaMap, alphaTest: 0.25,
    opacity: 0.8, vertexColors: true, side: THREE.DoubleSide, fog: false,
  });
  const nextMaterial = new THREE.MeshBasicMaterial({ color: 0x8276ac, opacity: 0.6 });
  const makeGroup = (material: THREE.MeshBasicMaterial, count: number) => {
    const group = new THREE.Group();
    for (let i = 0; i < count; i++) group.add(new THREE.Mesh(geometry, material));
    attachDreamEmission(group, createDreamEmissionProfile(count, "night", "ship"));
    return group;
  };
  const first = makeGroup(firstMaterial, 3);
  const next = makeGroup(nextMaterial, 1);
  pipeline.setSubjects([first]);
  const materials = Reflect.get(pipeline, "subjects")[0].parts.map((part: { material: THREE.MeshBasicMaterial }) => part.material) as THREE.MeshBasicMaterial[];
  const disposal = materials.map(() => 0);
  materials.forEach((material, index) => material.addEventListener("dispose", () => { disposal[index]++; }));
  const uniforms = { map: { value: texture as THREE.Texture | null }, alphaMap: { value: alphaMap as THREE.Texture | null } };
  materials[0].onBeforeCompile({
    uniforms, fragmentShader: "#include <common>\n#include <fog_fragment>\n#include <opaque_fragment>",
  } as unknown as Parameters<THREE.Material["onBeforeCompile"]>[0], nativeRenderer);
  for (let i = 0; i < 20; i++) {
    pipeline.setSubjects([next]);
    const replacement = Reflect.get(pipeline, "subjects")[0].parts[0].material as THREE.MeshBasicMaterial;
    assert.equal(replacement, materials[0], "capture material keeps its renderer-owned program cache");
    assert.equal(replacement.color.getHex(), nextMaterial.color.getHex());
    assert.equal(replacement.opacity, nextMaterial.opacity);
    assert.equal(replacement.map, null);
    assert.equal(replacement.alphaMap, null);
    assert.equal(replacement.alphaTest, 0);
    assert.equal(replacement.vertexColors, false);
    assert.equal(replacement.side, THREE.FrontSide);
    assert.equal(replacement.fog, true);
    assert.equal(uniforms.map.value, null);
    assert.equal(uniforms.alphaMap.value, null);
    pipeline.setSubjects([first]);
    const restored = Reflect.get(pipeline, "subjects")[0].parts;
    assert.deepEqual(restored.map((part: { material: THREE.MeshBasicMaterial }) => part.material), materials);
    assert.equal(materials[0].map, texture);
    assert.equal(materials[0].alphaMap, alphaMap);
    assert.equal(materials[0].alphaTest, 0.25);
    assert.equal(materials[0].vertexColors, true);
    assert.equal(materials[0].side, THREE.DoubleSide);
    assert.equal(materials[0].fog, false);
    assert.equal(Reflect.get(pipeline, "captureMaterials").length, 3, "pool is bounded by the peak simultaneous source count");
  }
  pipeline.clearSubjects();
  assert.deepEqual(disposal, [0, 0, 0]);
  assert.ok(materials.every((material) => material.map === null && material.alphaMap === null));
  pipeline.dispose(); pipeline.dispose();
  assert.deepEqual(disposal, [1, 1, 1]);
  assert.equal(first.children.length, 3);
  assert.equal(firstMaterial.map, texture, "capture cleanup does not change native source materials");
  detachDreamEmission(first); detachDreamEmission(next);
  geometry.dispose(); firstMaterial.dispose(); nextMaterial.dispose(); texture.dispose(); alphaMap.dispose();
});

test("PERF-GLOW-11: projecting an oblique hull limits convolution without shrinking the capture", () => {
  const native = stubRenderer();
  native.capabilities.maxTextureSize = 4096;
  const group = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(6, .35, .56), new THREE.MeshStandardMaterial());
  group.add(hull);
  group.rotation.y = Math.PI / 4;
  attachDreamEmission(group, createDreamEmissionProfile(1, "dusk", "submarine"));
  const pipeline = new DreamGlowRenderer(native, [group]);
  Reflect.get(pipeline, "fullSize").set(960, 640);
  const camera = new THREE.PerspectiveCamera(42, 1.5, .1, 100);
  camera.position.set(9, 3, 9);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  group.updateMatrixWorld(true);
  const subject = Reflect.get(pipeline, "subjects")[0];
  assert.ok(Reflect.get(pipeline, "prepareSubject").call(pipeline, subject, camera) > 0);
  const bounds = subject.sourceBounds, rect = subject.captureRect;
  assert.ok(bounds.x >= rect.x && bounds.y >= rect.y && bounds.z <= rect.x + rect.z && bounds.w <= rect.y + rect.w);
  assert.ok(bounds.w - bounds.y < rect.w * .55);
  pipeline.dispose();
  detachDreamEmission(group);
  hull.geometry.dispose();
  hull.material.dispose();
});

test("PERF-GLOW-12: streamed water alone uses custom depth and restores both display materials", () => {
  const scene = new THREE.Scene();
  const water = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshStandardMaterial());
  const ordinary = water.clone();
  water.name = "low-poly-water";
  const depth = new THREE.MeshDepthMaterial({ colorWrite: false });
  water.customDepthMaterial = ordinary.customDepthMaterial = depth;
  const original = water.material;
  scene.add(water, ordinary);
  let passes = 0;
  const pipeline = new DreamGlowRenderer(renderPathStub((passScene) => {
    if (passScene !== scene) return;
    if (passes++ === 0) {
      assert.equal(water.material, depth);
      assert.notEqual(ordinary.material, depth);
    } else {
      assert.equal(water.material, original);
      assert.equal(ordinary.material, original);
    }
  }), []);
  addEmptyGlowSubject(pipeline);
  pipeline.render(scene, new THREE.PerspectiveCamera());
  assert.equal(passes, 2);
  pipeline.dispose();
  depth.dispose();
  water.geometry.dispose();
  original.dispose();
});

test("Shared light tiles retain every repeated subject and retire their instance buffers on scene changes",()=>{
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(48,1.5,.1,100);
  camera.position.z=10;
  camera.updateMatrixWorld();
  const geometry=new THREE.BoxGeometry(.8,.8,.8);
  const material=new THREE.MeshStandardMaterial({color:0xe6c2ba});
  const fleet=Array.from({length:12},(_,i)=>{
    const root=new THREE.Group();
    root.add(new THREE.Mesh(geometry,material));
    root.position.set((i%4-1.5)*1.2,Math.floor(i/4)-1,0);
    scene.add(root);
    attachDreamEmission(root,createDreamEmissionProfile(i,"night","ship"));
    return root;
  });
  const native=renderPathStub(s=>s.updateMatrixWorld());
  native.copyFramebufferToTexture=()=>{};
  const pipeline=new DreamGlowRenderer(native,fleet);
  const [batch]=Reflect.get(pipeline,"batches") as THREE.InstancedMesh[];
  assert.equal(Reflect.get(pipeline,"captureMaterials").length,1);
  assert.deepEqual(Reflect.get(pipeline,"captureScene").children,[batch]);
  for (const subject of Reflect.get(pipeline,"subjects")) {
    assert.equal(subject.scene,undefined);
    assert.equal(subject.parts[0].batch,batch);
    assert.equal(subject.parts[0].proxy,undefined);
  }
  let disposed=0;
  batch.addEventListener("dispose",()=>disposed++);
  for(let turn=0;turn<3;turn++){
    fleet[0].rotation.y=turn*.2;
    if(turn===2)material.color.setRGB(.23,.3,.1);
    pipeline.render(scene,camera);
    assert.equal(pipeline.renderedSubjects,12);
    assert.equal(Reflect.get(pipeline,"sourceTargets").length,1);
    assert.equal(batch.count,12);
    assert.equal(batch.instanceColor!.version,turn===2?2:1);
    assert.equal(batch.instanceColor!.getX(0),Math.fround(material.color.r));
    assert.equal(Reflect.get(pipeline,"quads").instanceCount,12);
  }
  pipeline.clearSubjects();
  pipeline.dispose();
  assert.equal(disposed,1);
  assert.equal(scene.children.length,12);
  geometry.dispose();material.dispose();
});

test("a prepared frame skips the glow depth pass only while the entire halo is offscreen", () => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1.5, .1, 100);
  const group = new THREE.Group();
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial());
  group.add(mesh);
  scene.add(group);
  group.position.set(100, 0, -8);
  attachDreamEmission(group, createDreamEmissionProfile(34, "night", "ship"));
  scene.matrixWorldAutoUpdate = false;
  scene.updateMatrixWorld();
  camera.updateMatrixWorld();
  let passes = 0;
  const native = renderPathStub(s => { if (s === scene) passes++; });
  native.copyFramebufferToTexture = () => {};
  const pipeline = new DreamGlowRenderer(native, [group]);
  pipeline.render(scene, camera);
  assert.equal(passes, 1);
  assert.equal(pipeline.renderedSubjects, 0);
  group.position.x = 0;
  scene.updateMatrixWorld();
  pipeline.render(scene, camera);
  assert.equal(passes, 3);
  assert.equal(pipeline.renderedSubjects, 1);
  pipeline.dispose();
  detachDreamEmission(group);
  mesh.geometry.dispose();
  mesh.material.dispose();
});

test("fleet lighting limits the display copy to whole physical pixels enclosing every halo",()=>{
  const scene=new THREE.Scene();
  scene.matrixWorldAutoUpdate=false;
  const width=1347,height=819,ratio=1.8;
  const camera=new THREE.PerspectiveCamera(48,width/height,.1,100);
  camera.position.z=8;
  camera.updateMatrixWorld();
  const geometry=new THREE.BoxGeometry(.36,.28,.63);
  const material=new THREE.MeshStandardMaterial({color:0x58b9ff});
  const roots=[new THREE.Group(),new THREE.Group()];
  for(const [i,group] of roots.entries()){
    group.add(new THREE.Mesh(geometry,material));
    scene.add(group);
    attachDreamEmission(group,createDreamEmissionProfile(i,"night","ship"));
  }
  const previous=new THREE.Vector4(11,17,60,31),cut=new THREE.Vector4(),copy=new THREE.Vector4();
  const native=renderPathStub(s=>{
    if(s===Reflect.get(pipeline,"screenScene")){
      assert.equal(native.getScissorTest(),true);
      native.getScissor(cut).multiplyScalar(ratio).round();
    }
  });
  native.getPixelRatio=()=>ratio;
  native.setScissor(previous);
  native.getDrawingBufferSize=v=>v.set(width,height);
  native.copyFramebufferToTexture=(texture,position)=>{
    copy.set(position!.x,position!.y,texture.image.width,texture.image.height);
  };
  const pipeline=new DreamGlowRenderer(native,roots);
  const select=native.setRenderTarget.bind(native);
  let accumulationPasses=0;
  native.setRenderTarget=target=>{
    if(target===Reflect.get(pipeline,"accumulation"))accumulationPasses++;
    select(target);
  };
  for(const offset of [-5.7,-1,2.25,5.7]){
    roots[0].position.set(offset-.1,.3,0);
    roots[1].position.set(offset+.1,-.1,0);
    scene.updateMatrixWorld();
    accumulationPasses=0;
    pipeline.render(scene,camera);
    assert.equal(pipeline.renderedSubjects,2);
    assert.equal(accumulationPasses,1);
    assert.ok(copy.z*copy.w<width*height*.2);
    assert.ok(copy.x>=0 && copy.y>=0 && copy.x+copy.z<=width && copy.y+copy.w<=height);
    assert.ok(copy.x<=cut.x && copy.y<=cut.y && copy.x+copy.z>=cut.x+cut.z && copy.y+copy.w>=cut.y+cut.w);
    for(const subject of Reflect.get(pipeline,"subjects")){
      const b=subject.sourceBounds;
      const pad=DREAM_GLOW_MODEL.supportSigmas*DREAM_GLOW_MODEL.sigmaRatios[2]*subject.reference;
      assert.ok(cut.x<=Math.max(0,Math.floor(b.x-pad)) && cut.y<=Math.max(0,Math.floor(b.y-pad)));
      assert.ok(cut.x+cut.z>=Math.min(width,Math.ceil(b.z+pad)) && cut.y+cut.w>=Math.min(height,Math.ceil(b.w+pad)));
    }
    assert.deepEqual(native.getScissor(new THREE.Vector4()),previous);
    assert.equal(native.getScissorTest(),false);
  }
  pipeline.dispose();
  geometry.dispose();material.dispose();
});

// Exercise the actual upload layout, including the zero-weighted
// duplicate lanes, so any future row packing is tested against its masks.
function readGlowLanes(){
  const pipeline=new DreamGlowRenderer(stubRenderer(),[]);
  const {uTapX,uTapY,uTapW}=(Reflect.get(pipeline,"glowMaterial") as THREE.ShaderMaterial).uniforms;
  pipeline.dispose();
  assert.equal(uTapX.value.length,uTapW.value.length);
  assert.equal(uTapX.value.length,4*uTapY.value.length);
  return Array.from(uTapX.value as Float32Array,(x,i)=>({
    x,y:uTapY.value[Math.floor(i/4)] as number,weight:uTapW.value[i] as number,
  }));
}
const lanes=readGlowLanes();

test("glow row clipping preserves every in-bounds tap, even across padded groups and tiny emitters", () => {
  const renderer = new DreamGlowRenderer(stubRenderer(), []);
  const shader = (Reflect.get(renderer, "glowMaterial") as THREE.ShaderMaterial).fragmentShader;
  renderer.dispose();
  const first = /const int firstGroup\[12\] = int\[12\]\(([\d,]+)\)/.exec(shader);
  assert.ok(first);
  const offsets = first[1].split(",").map(v=>4*Number(v));
  assert.equal(offsets.at(-1), lanes.length);
  for (let row = 0; row < 11; row++) {
    const taps = lanes.slice(offsets[row], offsets[row+1]);
    assert.ok(taps.length && taps.every(tap => tap.y === (row - 5) / 2));
  }
  const f = Math.fround;
  const clamp = (v: number) => Math.min(11, Math.max(0, v));
  let skipped = 0;
  for (const radius of [1e-8, .0001, .014, .31, 1, 4.365, 11, 24.1, 320]) {
    for (const y of [.5, 395.5, 4082.5]) for (const origin of [-7, 167, 3669]) {
      for (let row = -6; row <= 6; row++) for (const offset of [-.51, -.5, -.49, 0, .49, .5, .51]) {
        const low = f(y + radius * row / 2 + offset);
        const high = f(low + 5.2);
        const r = Math.max(f(radius), .001);
        const bottom = clamp(5 + Math.ceil((low-y-.5)*2/r));
        const top = clamp(6 + Math.floor((high-y+.5)*2/r));
        const begin = offsets[bottom];
        const end = offsets[top];
        for (let i = 0; i < lanes.length; i++) {
          if (i >= begin && Math.floor(i/4)*4 < end) continue;
          const uv = f((y-origin)/2048 + f(lanes[i].y * f(radius/2048)));
          const hit = f(origin + uv*2048);
          assert.ok(hit < low || hit > high);
          skipped++;
        }
      }
    }
  }
  assert.ok(skipped > 100_000);
});

test("clear-depth glow samples preserve every color tap while omitting only the redundant depth reads",()=>{
  const renderer=new DreamGlowRenderer(stubRenderer(),[]);
  const shader=(Reflect.get(renderer,"glowMaterial") as THREE.ShaderMaterial).fragmentShader;
  renderer.dispose();
  const branches = /if\(destinationDepth>=1\.\)\s*\{([\s\S]*?)\}\s*else\s*\{([\s\S]*?)\}\s*\}\s*gl_FragColor/.exec(shader);
  assert.ok(branches);
  const [,sky,opaque]=branches;
  assert.doesNotMatch(sky,/uSourceDepth|blocked\(/);
  assert.equal(opaque.match(/textureLod\(uSourceDepth/g)?.length,4);
  assert.equal(sky.match(/textureLod\(uEmission/g)?.length,4);
  // Both paths cover the same groups, bounds and weights.
  assert.equal(sky.replace(/\s+/g,""),opaque
    .replace(/float z\d=textureLod\(uSourceDepth,uv\d,0\.\)\.r;/g,"")
    .replace(/&& !blocked\(z\d,destinationDepth,uNearFar\)/g,"").replace(/\s+/g,""));
});

test("horizontal glow masks skip only groups with every tap outside the projected bounds",()=>{
  const renderer=new DreamGlowRenderer(stubRenderer(),[]);
  const shader=(Reflect.get(renderer,"glowMaterial") as THREE.ShaderMaterial).fragmentShader;
  renderer.dispose();
  const left=/fromLeft\[12\] = int\[12\]\(([\d,]+)\)/.exec(shader);
  const right=/fromRight\[12\] = int\[12\]\(([\d,]+)\)/.exec(shader);
  assert.ok(left && right);
  assert.ok(lanes.length/4<=31, "complete groups must fit in a signed GLSL int");
  const fromLeft=left[1].split(",").map(Number),fromRight=right[1].split(",").map(Number);
  const f=Math.fround;
  const clamp=(n:number)=>Math.min(11,Math.max(0,n));
  let skipped=0;
  for(const radius of [1e-8,.0001,.11,.88,1.42,7.62,28,163,471]){
    for(const x of [.5,378.5,844.5,2920.5,4920.5])for(const origin of [-430,24,2180,3931]){
      for(let column=-6;column<=6;column++)for(const edge of [-.51,-.5,-.49,0,.49,.5,.51]){
        const lo=f(x+column*radius*.5+edge),hi=f(lo+17.2),r=Math.max(.001,f(radius));
        const first=clamp(5+Math.ceil(f((lo-x-.5)*2/r)));
        const last=clamp(6+Math.floor(f((hi-x+.5)*2/r)));
        const mask=fromLeft[first]&fromRight[last];
        for(let i=0;i<lanes.length;i++){
          if(mask & (1<<Math.floor(i/4)))continue;
          const uv=f((x-origin)/2048+f(lanes[i].x*f(radius/2048)));
          const q=f(origin+uv*2048);
          assert.ok(q<lo || q>hi);
          skipped++;
        }
      }
    }
  }
  assert.ok(skipped>100_000);
});


test("diagonal glow masks preserve every tap that can reach a rotated hull on either bearing",()=>{
  const renderer=new DreamGlowRenderer(stubRenderer(),[]);
  const shader=(Reflect.get(renderer,"glowMaterial") as THREE.ShaderMaterial).fragmentShader;
  renderer.dispose();
  const get=(name:string)=>{
    const mask=new RegExp(name+String.raw`\[18\] = int\[18\]\(([\d,]+)\)`).exec(shader);
    assert.ok(mask);
    return mask[1].split(",").map(Number);
  };
  const f=Math.fround;
  const clamp=(v:number)=>Math.min(17,Math.max(0,v));
  let skipped=0;
  for(const sign of [1,-1]){
    const lower=get(sign===1 ? "riseLo" : "fallLo"),upper=get(sign===1 ? "riseHi" : "fallHi");
    for(const radius of [1e-8,.0001,.12,1.28,7.62,28,163,471]){
      for(const x of [.5,458.5,5100.5])for(const y of [.5,754.5,3023.5]){
        const center=x+sign*y, r=Math.max(.001,f(radius));
        for(let step=-9;step<=9;step++)for(const edge of [-1.01,-1,-.99,0,.99,1,1.01]){
          const lo=f(center+step*radius*.5+edge),hi=f(lo+11.7);
          const first=clamp(8+Math.ceil(f((lo-center-1)*2/r)));
          const last=clamp(9+Math.floor(f((hi-center+1)*2/r)));
          const mask=lower[first]&upper[last];
          const outside=Math.max(lo-center,center-hi)>f(1.41422*f(3*radius))+.5;
          for(const [i,tap] of lanes.entries()){
            if(!outside && (mask & (1<<Math.floor(i/4))))continue;
            const sx=f((x-360)/2048+f(tap.x*f(radius/2048)))*2048+360;
            const sy=f((y+260)/1024+f(tap.y*f(radius/1024)))*1024-260;
            const hit=sx+sign*sy;
            assert.ok(hit<lo || hit>hi);
            skipped++;
          }
        }
      }
    }
  }
  assert.ok(skipped>100_000);
});

test("the sparse glow mask covers both bilinear texels of every tap, including cell boundaries",()=>{
  // Check a single axis. The Cartesian product of the three X and three Y
  // corner reads covers the corresponding two-dimensional neighbourhood.
  const f=Math.fround;
  const offsets=[...new Set(DREAM_GLOW_TAPS.flatMap(t=>[t.x,t.y]))];
  const extent=Math.max(...offsets.map(Math.abs));
  for(const width of [16,128,512]){
    for(const level of [0,1,2,3,4]){
      const step=2**level;
      const boundary=(5*step-1.02)/(2*extent);
      for(const radius of [.00001,.3,boundary-.0001,boundary,boundary+.0001]){
        const reach=f(extent*f(radius));
        const cell=2**Math.max(0,Math.ceil(Math.log2((2*reach+1.02)/5)));
        if(cell>16)continue;
        for(let center=-step+.5;center<=width+step;center++){
          const first=Math.floor((center-reach-.51)/cell)*cell;
          const clamp=(x:number)=>Math.max(0,Math.min(width-1,x));
          for(const tap of offsets){
            const x=f(center/width+f(tap*f(radius/width)))*width-.5;
            for(const pixel of [Math.floor(x),Math.ceil(x)]){
              assert.ok(clamp(pixel)>=clamp(first) && clamp(pixel)<=clamp(first+6*cell-1));
            }
          }
        }
      }
    }
  }
});

test("faint or textured source parts retain full glow sampling and larger pages omit the mask",()=>{
  const native=stubRenderer();
  native.capabilities.maxTextureSize=4096;
  const camera=new THREE.PerspectiveCamera(48,1.5,.1,100);
  camera.position.z=9;
  camera.updateMatrixWorld();
  const group=new THREE.Group();
  const material=new THREE.MeshBasicMaterial({color:0x4167a2});
  const geometry=new THREE.BoxGeometry();
  group.add(new THREE.Mesh(geometry,material));
  attachDreamEmission(group,createDreamEmissionProfile(42,"night","ship"));
  const pipeline=new DreamGlowRenderer(native,[group]);
  Reflect.get(pipeline,"fullSize").set(1280,800);
  const subject=Reflect.get(pipeline,"subjects")[0];
  const prepare=Reflect.get(pipeline,"prepareSubject").bind(pipeline);
  const target=Reflect.get(pipeline,"acquireSourceTarget").bind(pipeline);
  assert.equal(target(512,256).target.texture.generateMipmaps,true);
  assert.equal(target(1024,256).target.texture.generateMipmaps,false);
  assert.ok(prepare(subject,camera)>0);
  assert.equal(subject.maskLimit,4);
  material.opacity=.001;
  assert.ok(prepare(subject,camera)>0);
  assert.equal(subject.maskLimit,-1);
  material.opacity=1;
  material.map=new THREE.Texture();
  assert.ok(prepare(subject,camera)>0);
  assert.equal(subject.maskLimit,-1);
  material.map.dispose();
  geometry.dispose();
  material.dispose();
  pipeline.dispose();
  detachDreamEmission(group);
});

test("clamped glow taps land on clear atlas borders even when the next tile is bright",()=>{
  const pipeline=new DreamGlowRenderer(stubRenderer(),[]);
  const shader=(Reflect.get(pipeline,"glowMaterial") as THREE.ShaderMaterial).fragmentShader;
  pipeline.dispose();
  assert.match(shader,/clamp\(centerUv.x\+uTapX\[k\]\*sigma.x,uvMin.x,uvMax.x\)/);
  assert.match(shader,/clamp\(centerUv.y\+uTapY\[k\]\*sigma.y,uvMin.y,uvMax.y\)/);
  // Check the X or Y component independently. A sample touching an
  // emitter must be inside on both axes. Two clear pixels surround
  // every projected extent, including the outermost MSAA sample.
  const f=Math.fround;
  let rejected=0,contributing=0;
  for(const width of [16,64,256,512,1024,2048])for(const start of [0,3,width-14]){
    for(const origin of [-439,0,803,8511])for(const fraction of [0,.01,.499,.5,.501,.99]){
      const lo=f(origin+start+fraction),hi=f(origin+start+11+fraction);
      const left=f((lo-origin)/width),right=f((hi-origin)/width);
      for(const delta of [-53.001,-.01,0,.05,1.35,1.51,2,3.25,8,9.5,10.999,11,11.001,29]){
        const uv=f((lo-origin+delta)/width);
        const q=f(origin+f(uv*width));
        const read=Math.min(right,Math.max(left,uv));
        const centre=read*width-.5;
        for(const i of [Math.floor(centre),Math.ceil(centre)]){
          const pixel=Math.max(0,Math.min(width-1,i));
          // Projected geometry covers some of this physical pixel.
          if(pixel+origin+1>=lo+2 && pixel+origin<=hi-2){
            assert.ok(q>=lo && q<=hi);
            assert.equal(read,uv);
            contributing++;
          }else if(q<lo || q>hi){
            // An adjacent tile also has a guard on its side.
            assert.ok(pixel>=start-1 && pixel<=start+12);
            rejected++;
          }
        }
      }
    }
  }
  assert.ok(contributing>1000 && rejected>1000);
});

for(const size of [3,5])test(`an occupied ${size}x${size} glow corner enables all four-tap groups that could sample it`,()=>{
  const renderer=new DreamGlowRenderer(stubRenderer(),[]);
  const shader=(Reflect.get(renderer,"glowMaterial") as THREE.ShaderMaterial).fragmentShader;
  renderer.dispose();
  const table=(name:string)=>{
    const found=new RegExp(name+String.raw`\[12\] = int\[12\]\(([\d,-]+)\)`).exec(shader);
    assert.ok(found);
    return found[1].split(",").map(Number);
  };
  const from=[table("left"),table("above")],to=[table("right"),table("below")];
  const f=Math.fround;
  const clamp=(v:number)=>Math.min(11,Math.max(0,v));
  let skipped=0;
  for(let level=0;level<=4;level++){
    const edge=((2*size-1)*2**level-1.02)/5;
    for(const r of [.00001,.21,.45,1,1.52,edge-.0001,edge+.0001]){
      const radius=f(r),reach=f(radius*2.5);
      const cell=2**Math.max(0,Math.ceil(Math.log2((2*reach+1.02)/(2*size-1))));
      if(cell>16)continue;
      const unit=f(2/Math.max(.001,radius));
      for(const width of [256,512])for(let axis=0;axis<2;axis++)for(let phase=0;phase<2*cell;phase++){
        const center=width*.5+.5+phase;
        const first=Math.floor((center-reach-.51)/cell)*cell;
        const seam=(i:number)=>first+(i+1)*2*cell-center;
        const lower=(v:number)=>from[axis][clamp(Math.ceil(f(f(v-.51)*unit))+5)];
        const upper=(v:number)=>to[axis][clamp(Math.floor(f(f(v+.51)*unit))+6)];
        const masks=Array.from({length:size},(_,i)=>
          (i===0?-1:lower(seam(i-1))) & (i===size-1?-1:upper(seam(i))));
        for(let i=0;i<lanes.length;i++){
          const offset=axis?lanes[i].y:lanes[i].x;
          const sample=f(center/width+f(offset*f(radius/width)))*width-.5;
          for(const tx of [Math.floor(sample),Math.ceil(sample)]){
            const pair=Math.floor((tx-first)/(2*cell));
            assert.ok(masks[pair] & (1<<Math.floor(i/4)));
          }
          for(const mask of masks)if(!(mask & (1<<Math.floor(i/4))))skipped++;
        }
      }
    }
  }
  assert.ok(skipped>10_000);
});

test("the sparse group walk preserves the order of all included taps across row boundaries",()=>{
  const renderer=new DreamGlowRenderer(stubRenderer(),[]);
  const shader=(Reflect.get(renderer,"glowMaterial") as THREE.ShaderMaterial).fragmentShader;
  renderer.dispose();
  assert.match(shader,/floatBitsToInt\(float\(hits & -hits\)\)>>23/);
  const f=new Float32Array(1),i=new Int32Array(f.buffer);
  const masks=[0,1,1<<30,0x55555555,0x66666666,0x7fffffff];
  for(let begin=0;begin<=lanes.length;begin+=4)for(let end=begin;end<=lanes.length;end+=4)for(const mask of masks){
    const expected:number[]=[],actual:number[]=[];
    for(let tap=begin;tap<end;tap+=4)if(mask&(1<<(tap/4)))expected.push(tap);
    const groups=mask & (-1<<(begin/4)) & (2**(end/4)-1);
    for(let hits=groups;hits!==0;hits&=hits-1){
      f[0]=hits & -hits;
      actual.push(4*((i[0]>>23)-127));
    }
    assert.deepEqual(actual,expected);
  }
});

test("glow groups upload the original offsets and weights in exact scalar order",()=>{
  const renderer=new DreamGlowRenderer(stubRenderer(),[]);
  const shader=Reflect.get(renderer,"glowMaterial") as THREE.ShaderMaterial;
  renderer.dispose();
  assert.equal(lanes.length,124);
  let active=0;
  for(const [i,tap] of lanes.entries()){
    if(tap.weight===0) {
      assert.ok(i%4>0);
      assert.deepEqual(tap,{...lanes[i-1],weight:0});
      continue;
    }
    const {x,y,weight}=DREAM_GLOW_TAPS[active++];
    assert.deepEqual([tap.x,tap.y,tap.weight],[x,y,weight].map(Math.fround));
  }
  assert.equal(active,DREAM_GLOW_TAPS.length);
  for(const [axis,name] of [["x","X"],["y","Y"]]){
    assert.ok(shader.fragmentShader.includes(`clamp(centerUv.${axis}+uTap${name}[k]*sigma.${axis},uvMin.${axis},uvMax.${axis})`));
  }
});

test("a tile shares sparse footprint data across all its pixels",()=>{
  const renderer=new DreamGlowRenderer(stubRenderer(),[]);
  const shader=Reflect.get(renderer,"glowMaterial") as THREE.ShaderMaterial;
  renderer.dispose();
  const extent=Math.max(...DREAM_GLOW_TAPS.map(t=>Math.max(Math.abs(t.x),Math.abs(t.y))));
  const stride=1/(DREAM_GLOW_TAPS[1].x-DREAM_GLOW_TAPS[0].x);
  assert.ok(shader.vertexShader.includes(`uMip = max(ceil(log2((${2*extent}.*uRadius+1.02)/5.))`));
  assert.ok(shader.vertexShader.includes(`uUnit = ${stride}. / max(uRadius,vec3(.001))`));
  assert.match(shader.vertexShader,/uClamp = \(tileBounds-tileData.xyxy\)\/uSourceSize.xyxy/);
  assert.doesNotMatch(shader.fragmentShader,/log2\(/);
});

test("the wider glow grid only pays for additional reads when cells halve",()=>{
  const renderer=new DreamGlowRenderer(stubRenderer(),[]);
  const material=Reflect.get(renderer,"glowMaterial") as THREE.ShaderMaterial;
  renderer.dispose();
  const v=material.vertexShader, f=material.fragmentShader;
  assert.match(v,/vec3 fine = max\(ceil\(log2\(\(5\.\*uRadius\+1\.02\)\/9\.\)\)/);
  assert.match(v,/uWide = uMip - fine;\s*uMip = fine;/);
  const paths=/if\(wide>0\.\) \{([\s\S]+?)\} else \{([\s\S]+?)\}\s*return groups==0;/.exec(f);
  assert.ok(paths);
  for(const size of [3,5]) {
    const section: string=paths[size===5 ? 1 : 2];
    const corners: RegExpMatchArray[]=[...section.matchAll(/y(\d) & \(\(x/g)];
    assert.equal(corners.length,size);
    assert.equal(section.match(/textureLod\(uEmission,/g)?.length,size*size);
    for(let axis=0;axis<size;axis++) {
      assert.equal(section.match(new RegExp("x"+axis+" & -int","g"))?.length,size);
      assert.equal(corners[axis][1],String(axis));
    }
  }
  let tighter=0, unchanged=0;
  for(let i=1;i<=8192;i++){
    const radius=i/256;
    const width=5*radius+1.02;
    const old=Math.max(0,Math.ceil(Math.log2(width/5)));
    const fine=Math.max(0,Math.ceil(Math.log2(width/9)));
    const wide=old>fine;
    assert.equal(old-fine,wide?1:0);
    const pairs=wide?5:3;
    const cell=2**fine;
    if(fine>4)continue;
    assert.ok(width<=(2*pairs-1)*cell);
    if(wide)tighter++;else unchanged++;
  }
  assert.ok(tighter>1000 && unchanged>100);
});
