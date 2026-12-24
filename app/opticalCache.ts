import { Scene, type Camera, type WebGLRenderer } from "three";
import { stageOptics, releaseGraphics, type OpticalSettings, type opticalPlan } from "./opticalScenes";
import { finishStage } from "./finishStage";
import { preparePaint, primePaint, transferPaint } from "./chartPaint";
import type { ViewTransfer } from "./viewTransfer";
import type { ScenePaintTextures } from "./scenePaintTextures";

type Layer = Parameters<typeof stageOptics>[1];
type Creation = ReturnType<typeof stageOptics>;
type Assets = Creation extends Generator<void,infer Result> ? Result : never;
type Work = {scene:Scene, stage:Creation};
type Steps = Generator<void|"linking">;

// Never poll a GPU job in a busy loop. An unfinished parallel link waits
// for the next display tick even if there is still CPU time to spare.
function advance(work:Steps, budget:number) {
  const deadline=performance.now()+budget;
  do {
    const result=work.next();
    if (result.done) return true;
    if (result.value==="linking") return false;
  } while (performance.now()<deadline);
  return false;
}

// Link programs for a dormant environment without ever drawing it. Three
// normally queries attribute and uniform locations lazily on first draw.
// Resolve new programs individually so a switch doesn't wait for the whole
// set. No drawing buffer, viewport, render target or camera pose changes.
function* preparePrograms(renderer:WebGLRenderer, compile:()=>void|Steps):Steps {
  const before = renderer.info.programs?.length ?? 0;
  const stages=compile();
  if (stages) yield* stages;
  const programs=renderer.info.programs?.slice(before) ?? [];
  if (!programs.length) return;
  yield "linking";
  const gl=renderer.getContext();
  const extension=gl.getExtension("KHR_parallel_shader_compile");
  const timeout=performance.now()+250;
  for (const program of programs) {
    if (!program.program) continue;
    while (extension && performance.now()<timeout &&
      !gl.getProgramParameter(program.program,extension.COMPLETION_STATUS_KHR)) yield "linking";
    program.getUniforms();
    program.getAttributes();
    yield;
  }
}

// A single settings revision owns at most four optical environments. Air
// shares Surface. Dormant environments never animate or receive input.
// Replacing the revision drops every disclosed contact and pending job.
export class OpticalCache {
  private settings?:OpticalSettings;
  private readonly entries = new Map<Layer,Assets>();
  private readonly pending = new Map<Layer,Work>();
  private readonly preparing = new Map<Layer,Steps>();
  private previous?:Assets;
  private timer?:number;
  private frame?:number;
  current(settings:OpticalSettings) { return this.settings===settings; }

  contextLost() {
    this.pause();
    // Completed CPU scenes survive restoration. A half-finished link on
    // the old context must never be resumed against the restored one.
    for(const layer of this.entries.keys()) this.preparing.delete(layer);
  }

  activate(settings:OpticalSettings, layer:Layer,textures:ScenePaintTextures,plan:ReturnType<typeof opticalPlan>) {
    this.pause();
    if (this.settings !== settings) {
      // Keep at most one previous environment until Three can reuse its
      // linked programs. It has no input handlers and can never draw again.
      const previous=this.entries.get(layer);
      this.entries.delete(layer);
      this.dispose();
      this.previous=previous;
      this.settings = settings;
    }
    this.preparing.delete(layer);
    const cached = this.entries.get(layer);
    if (cached) return cached;
    const work = this.pending.get(layer);
    const assets = finishStage(work?.stage ?? stageOptics(settings,layer,textures,new Scene(),plan));
    if (this.previous?.skyCanopy && assets.skyCanopy?.material.userData.paintable && !settings.reducedMotion)
      transferPaint(this.previous.skyCanopy,assets.skyCanopy);
    this.pending.delete(layer);
    this.entries.set(layer,assets);
    return assets;
  }

  private *prepareLayer(settings:OpticalSettings,layer:Layer,renderer:WebGLRenderer,camera:Camera,textures:ScenePaintTextures):Steps {
    const scene=new Scene();
    const work={scene,stage:stageOptics(settings,layer,textures,scene)};
    this.pending.set(layer,work);
    const assets = yield* work.stage;
    this.pending.delete(layer);
    this.entries.set(layer,assets);
    yield;
    yield* assets.watch.prepare();
    yield* preparePrograms(renderer,()=>{
      const shadow=renderer.shadowMap.enabled;
      renderer.shadowMap.enabled=assets.shadows;
      try { renderer.compile(assets.scene,camera); }
      finally { renderer.shadowMap.enabled=shadow; }
    });
    if(layer==="stars" || layer==="sky") yield* textures.upload(renderer);
    const canopy=assets.skyCanopy;
    if(canopy && canopy.material.userData.paintable && !settings.reducedMotion && typeof window!=="undefined") {
      yield* preparePrograms(renderer,()=>preparePaint(renderer,camera,canopy,layer!=="stars"));
      yield;
      primePaint(renderer,camera,canopy);
    }
    this.preparing.delete(layer);
  }

  private task(settings:OpticalSettings,layer:Layer,renderer:WebGLRenderer,camera:Camera,textures:ScenePaintTextures) {
    const ongoing=this.preparing.get(layer);
    if (ongoing) return ongoing;
    if (this.entries.has(layer)) return null;
    const work=this.prepareLayer(settings,layer,renderer,camera,textures);
    this.preparing.set(layer,work);
    return work;
  }

  // Promotion never discards partially built geometry or pending links.
  // The outgoing frame may cover only a switch within the same disclosure.
  select(settings:OpticalSettings,layer:Layer,renderer:WebGLRenderer,camera:Camera,textures:ScenePaintTextures) {
    if (this.settings!==settings) return null;
    this.pause();
    const work=this.task(settings,layer,renderer,camera,textures);
    return work ? ()=>this.preparing.get(layer)!==work || advance(work,5) : null;
  }

  private *prepareViews(settings:OpticalSettings,renderer:WebGLRenderer,camera:Camera,textures:ScenePaintTextures,transfer:ViewTransfer):Steps {
    yield* preparePrograms(renderer,()=>transfer.prepare(renderer));
    for(const layer of ["stars","sky","subsurface","surface"] as const) {
      const work=this.task(settings,layer,renderer,camera,textures);
      if(work) yield* work;
    }
  }

  prepare(renderer:WebGLRenderer,camera:Camera,textures:ScenePaintTextures,transfer:ViewTransfer) {
    this.pause();
    const settings=this.settings;
    if (!settings || (this.entries.size===4 && !this.preparing.size)) return;
    const work=this.prepareViews(settings,renderer,camera,textures,transfer);
    const step = () => {
      this.frame=undefined;
      if (document.hidden || renderer.getContext().isContextLost()) return;
      // A dormant view can block a visible wipe on a shader query or
      // texture allocation. Resume on the first clear frame. A new camera
      // choice still promotes its own work immediately through select().
      if(transfer.active || !advance(work,settings.live?1.5:3)) this.frame=requestAnimationFrame(step);
    };
    // Let a burst of weather / roster changes settle before speculating.
    this.timer=window.setTimeout(()=>{
      this.timer=undefined;
      this.frame=requestAnimationFrame(step);
    },50);
  }

  pause() {
    if(this.timer!==undefined) window.clearTimeout(this.timer);
    if(this.frame!==undefined) cancelAnimationFrame(this.frame);
    this.timer=this.frame=undefined;
  }
  presented() {
    this.previous?.dispose();
    this.previous=undefined;
  }

  dispose() {
    this.pause();
    this.presented();
    for(const assets of this.entries.values()) assets.dispose();
    this.entries.clear();
    for(const {scene} of this.pending.values()) releaseGraphics(scene);
    this.pending.clear();
    this.preparing.clear();
    this.settings=undefined;
  }
}
