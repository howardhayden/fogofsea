import * as THREE from "three";
import { idleResource } from "./sceneLifetime";
import { VIEW_LAYERS, type ViewLayer } from "./viewModel";

// Three sets canvas.width before canvas.height. On a Retina camera change
// the intermediate width × old height can cost millions of multisampled
// pixels. Stage a single row for large changes, then assign the destination
// size and scale together. No draw or event-loop yield occurs in between.
export function sizeCanvas(renderer:THREE.WebGLRenderer,width:number,height:number,scale:number) {
  const canvas=renderer.domElement;
  const w=Math.floor(width*scale),h=Math.floor(height*scale);
  if(w!==canvas.width && h!==canvas.height && w*canvas.height>2_000_000)canvas.height=1;
  renderer.setDrawingBufferSize(width,height,scale);
  canvas.style.width=width+"px";
  canvas.style.height=height+"px";
}

export const aboveWater = (layer:ViewLayer) => layer==="air" || layer==="surface";

export function viewTransfer(from:ViewLayer, to:ViewLayer, gesture=false) {
  const steps=VIEW_LAYERS.indexOf(from)-VIEW_LAYERS.indexOf(to);
  if(!steps || (aboveWater(from) && aboveWater(to))) return null;
  const water=from==="subsurface" || to==="subsurface";
  const seconds=gesture ? (water ? .23 : .18) : .40+.055*Math.abs(steps)+(water ? .09 : 0);
  return {water, direction:Math.sign(steps), seconds};
}

// This pass sees display colours already in sRGB. Blending takes place on the
// display buffer, with coverage tapering across a very broad moving front.
// The waterline refracts only the small region currently crossing the lens.
const transferFragment=/* glsl */`
  varying vec2 coord;
  uniform sampler2D previousFrame;
  uniform float progress, climb, throughWater, approach;
  void main(){
    float t=progress;
    // Start with visible travel on the very first refresh. The old
    // quadratic spent several high-refresh frames within the first pixel.
    float acceleration=t*(.24+t*(1.52-.76*t));
    vec2 uv=coord;
    float along=(uv.y-.5)*climb+.5;
    float ripple=0.;
    if(throughWater>.5){
      ripple=.014*sin(9.7*uv.x+4.*t)+.006*cos(21.*uv.x-5.*t)+.002*sin(43.*uv.x+9.*t);
    }
    float spread=mix(.56,.26,throughWater);
    float front=mix(1.+spread+.03,-spread-.03,t);
    float separation=along-front+ripple;
    float coverage=1.-smoothstep(-spread,spread,separation);
    // The display blend leaves zero coverage untouched. No fragment kill.
    float crossing=4.*coverage*(1.-coverage);
    // Elevation changes move the outgoing horizon down on the climb and up
    // on the descent. Limit sampling to the image before reaching its edge.
    float shift=acceleration*mix(.19,.34,throughWater);
    uv.y+=climb*shift;
    uv=.5+(uv-.5)*(1.-.045*acceleration);
    // A cold camera can take several frames to prepare. Continue the
    // initial push toward the arriving edge without sampling off the image.
    float push=approach*(1.-smoothstep(0.,.92,t));
    uv=vec2(.5,.5+.5*climb)+(uv-vec2(.5,.5+.5*climb))*(1.-push);
    if(throughWater>.5){
      float refraction=crossing*exp(-abs(separation)*13.);
      uv+=refraction*vec2(.005*sin(10.*coord.y+21.*coord.x+7.*t),ripple+.013*climb);
    }
    // No extra exposure, halo or colour correction over the star chart.
    vec3 colour=texture2D(previousFrame,clamp(uv,0.,1.)).rgb;
    if(throughWater>.5){
      colour=mix(colour,vec3(.47,.81,.86),.18*crossing);
    }
    gl_FragColor=vec4(colour,coverage);
  }
`;

/** Keep one composited frame only during transitions between incompatible
 * optical environments. No CPU readback, second live scene or permanent
 * display-sized colour attachment. A reversal captures the in-flight frame. */
export class ViewTransfer {
  private readonly mesh:THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>;
  private readonly camera=new THREE.Camera();
  private readonly screen=new THREE.Scene();
  private readonly size=new THREE.Vector2();
  private readonly previousScissor=new THREE.Vector4();
  // Keep at most one copy, even on a mid-wipe reversal. The renderer
  // serializes sampling the old texture and overwriting it after redraw.
  private readonly snapshot=idleResource(()=>{
    const image=new THREE.FramebufferTexture(this.size.x,this.size.y);
    image.minFilter=image.magFilter=THREE.LinearFilter;
    return {image,checked:false,dispose:()=>image.dispose()};
  },3000);
  private acquireSnapshot(){
    const slot=this.snapshot.acquire();
    const {width,height}=slot.image.image;
    if(width===this.size.x && height===this.size.y)return slot;
    this.snapshot.dispose();
    return this.snapshot.acquire();
  }
  private canCapture(renderer:THREE.WebGLRenderer) {
    const {x:w,y:h}=renderer.getDrawingBufferSize(this.size);
    return w>0 && h>0 && w<=renderer.capabilities.maxTextureSize && h<=renderer.capabilities.maxTextureSize &&
      !renderer.getRenderTarget() && !renderer.getContext().isContextLost();
  }
  private copy(renderer:THREE.WebGLRenderer) {
    const slot=this.acquireSnapshot();
    const gl=renderer.getContext();
    try {
      renderer.copyFramebufferToTexture(slot.image);
      // As with the glow capture, validate the actual format and allocation
      // once per texture. getError can wait for the entire outgoing scene.
      if(gl.isContextLost() || (!slot.checked && gl.getError()!==gl.NO_ERROR))return null;
      slot.checked=true;
      return slot.image;
    } catch {
      // A failed capture must never cover the new scene with an old frame.
      return null;
    }
  }
  private readonly uniforms={
    previousFrame:{value:null as THREE.FramebufferTexture|null},
    progress:{value:0}, climb:{value:0}, throughWater:{value:0}, approach:{value:0},
  };
  private start=0;
  private duration=0;
  private capturedAt:number|null=null;
  private destination:ViewLayer|null=null;
  constructor() {
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute("position",new THREE.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0],3));
    this.mesh=new THREE.Mesh(geometry,new THREE.ShaderMaterial({
      uniforms:this.uniforms, toneMapped:false, transparent:true,
      depthTest:false, depthWrite:false,
      vertexShader:"varying vec2 coord; void main(){coord=.5+.5*position.xy; gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader:transferFragment,
    }));
    this.mesh.frustumCulled=false;
    this.screen.add(this.mesh);
  }
  prepare(renderer:THREE.WebGLRenderer) {
    renderer.compile(this.screen,this.camera);
    // A speculative copy primes the default-buffer resolve and validates
    // the texture before input. Never publish this unfiltered image.
    if(!this.active && this.canCapture(renderer)){
      if(!this.acquireSnapshot().checked && !this.copy(renderer))this.snapshot.dispose();
      else this.snapshot.idle();
    }
  }
  get active(){ return !!this.uniforms.previousFrame.value; }
  get startsAtBottom(){ return this.active && this.uniforms.climb.value<0; }

  capture(renderer:THREE.WebGLRenderer, from:ViewLayer, to:ViewLayer, gesture:boolean, elapsed:number, redraw:()=>void){
    const route=viewTransfer(from,to,gesture);
    if(!route)return;
    const requested=performance.now();
    if(!this.canCapture(renderer))return this.cancel();
    // A WebGL drawing buffer may have been discarded after presentation.
    // Redraw once on demand with the current matrices and motion clock.
    redraw();
    const texture=this.copy(renderer);
    if(!texture)return this.cancel();
    this.uniforms.previousFrame.value=texture;
    this.uniforms.progress.value=0;
    this.uniforms.approach.value=0;
    this.uniforms.climb.value=route.direction;
    this.uniforms.throughWater.value=Number(route.water);
    this.destination=to;
    this.start=elapsed;
    this.capturedAt=requested;
    this.duration=route.seconds;
  }

  // The display clock restarts when the incoming camera takes over.
  // Carry just the handoff interval into the wipe, so the first new frame
  // already moves. A suspended tab must not skip the transition.
  arrive(now:number) {
    if (this.capturedAt===null) return;
    this.start-=Math.min(1/30,Math.max(0,now-this.capturedAt)/1000);
    this.capturedAt=null;
  }

  // Continue the climb while the selected environment is being built.
  // Keep the front fully opaque until every destination pixel is available.
  push(seconds:number) {
    if (!this.active) return;
    this.uniforms.approach.value=Math.max(this.uniforms.approach.value,.066*(1-Math.exp(-seconds*2.8)));
  }
  approach(renderer:THREE.WebGLRenderer, layer:ViewLayer, elapsed:number, seconds:number) {
    this.push(seconds);
    this.draw(renderer,layer,elapsed);
  }

  private clip(renderer:THREE.WebGLRenderer, fraction:number, fromTop:boolean){
    if(fraction>=1 || renderer.getRenderTarget() || renderer.getScissorTest())return false;
    const {x:w,y:h}=renderer.getDrawingBufferSize(this.size);
    const rows=Math.min(h,Math.max(0,Math.ceil(fraction*h)+3));
    const scale=renderer.getPixelRatio();
    const y=fromTop?h-rows:0;
    renderer.getScissor(this.previousScissor);
    // Three rounds logical scissors on assignment but floors them when
    // restoring the display after a shadow map or offscreen target.
    renderer.setScissor(0,y/scale,(w+1)/scale,(rows+1)/scale);
    renderer.setScissorTest(true);
    return true;
  }
  private unclip(renderer:THREE.WebGLRenderer) {
    renderer.setScissorTest(false);
    renderer.setScissor(this.previousScissor);
  }
  blend(renderer:THREE.WebGLRenderer, layer:ViewLayer, elapsed:number, drawEnvironment:()=>void, localOnly=false) {
    this.arrive(performance.now());
    const t=Math.max(0,(elapsed-this.start)/this.duration);
    // Invert both edges of the shader's smoothstep. The water ripple can
    // expand either pass by .022 in normalized screen coordinates.
    const water=this.uniforms.throughWater.value;
    const travel=water ? 1.58 : 2.18, inset=water ? .008 : .03;
    const climbing=this.uniforms.climb.value>0;
    // Before the leading edge reaches the first texel the outgoing
    // image is fully opaque. Keep its live travel, but avoid starting
    // the first chart resolve, lens or other camera behind it.
    if (this.destination===layer && travel*t<inset-.0001) {
      this.draw(renderer,layer,elapsed);
      return;
    }
    // The lens and glow passes may borrow light from hidden rows. Only
    // direct draws can skip the fully covered part of the incoming view.
    if ((layer==="stars" || localOnly) && this.destination===layer &&
        this.clip(renderer,travel*t-inset,climbing)) {
      try { drawEnvironment(); }
      finally { this.unclip(renderer); }
    } else drawEnvironment();
    // In the second half, omit rows in which the old image is transparent.
    // This is safe even when the new scene needed full-screen convolution.
    if(t<1 && this.clip(renderer,travel*(1-t)-inset,!climbing)){
      try { this.draw(renderer,layer,elapsed); }
      finally { this.unclip(renderer); }
    } else this.draw(renderer,layer,elapsed);
  }

  // A direct gesture takes precedence over any outstanding preset movement.
  interrupt(elapsed:number) {
    if(!this.active || this.duration<=.11)return;
    const fraction=THREE.MathUtils.clamp((elapsed-this.start)/this.duration,0,1);
    this.duration=.11;
    this.start=elapsed-fraction*this.duration;
  }

  draw(renderer:THREE.WebGLRenderer, layer:ViewLayer, elapsed:number){
    if(!this.active)return;
    const t=Math.max(0,(elapsed-this.start)/this.duration);
    if(this.destination!==layer && !(aboveWater(layer) && this.destination && aboveWater(this.destination))){
      this.cancel();
      return;
    }
    if(t>=1){
      this.detach();
      this.snapshot.idle();
      return;
    }
    this.uniforms.progress.value=t;
    const auto=renderer.autoClear;
    renderer.autoClear=false;
    try{ renderer.render(this.screen,this.camera); }
    finally{ renderer.autoClear=auto; }
  }

  private detach(){
    this.uniforms.previousFrame.value=null;
    this.destination=null;
    this.capturedAt=null;
  }
  cancel(){
    this.detach();
    this.snapshot.dispose();
  }
  dispose(){
    this.cancel();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
