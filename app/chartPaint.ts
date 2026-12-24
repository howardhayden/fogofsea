import * as THREE from "three";

// Only the sky canopy is distant. Stars, discs and their halos remain in
// the live MSAA pass, with precisely the eye, clock and derivatives of the
// current display frame. The sky renders its original geometry, pigment,
// optical depth and lighting in short strips ahead of the display clock.
const vertex = /* glsl */`
 varying vec2 coord;
 void main(){
   coord=.5+.5*position.xy;
   gl_Position=vec4(position.xy,-1.,1.);
 }`;
// An NDC ray is linear before perspective division. Transform the three
// corners once and interpolate homogeneous coordinates across the display.
const projectVertex = /* glsl */`
 uniform mat3 toPast,toFuture;
 varying vec3 p,f;
 void main() {
   vec3 ray=vec3(position.xy,1.);
   p=toPast*ray;
   f=toFuture*ray;
   gl_Position=vec4(position.xy,-1.,1.);
 }`;
const paintFragment = /* glsl */`
 uniform sampler2D past,future;
 uniform vec2 inset,rows;
 uniform float fraction;
 varying vec3 p,f;
 void main() {
   vec2 a=.5+.5*p.xy/max(.0001,p.z);
   vec2 b=.5+.5*f.xy/max(.0001,f.z);
   vec2 d=.5-abs(a-.5)-inset;
   vec2 e=.5-abs(b-.5)-inset;
   float oldEdge=min(p.z,min(d.x,d.y));
   float newEdge=min(f.z,min(e.x,e.y));
   // The first chart can still be in progress. Neither bilinear tap may
   // depend on a recycled row, even during a near-vertical camera tilt.
   if(max(oldEdge,newEdge)<0. || (rows.y<2. && (b.y<rows.x || b.y>rows.y))) discard;
   float t=mix(1.,fraction,smoothstep(0.,.009,oldEdge))*smoothstep(0.,.009,newEdge);
   if(oldEdge<0.) t=1.;
   gl_FragColor=vec4(mix(texture2D(past,a).rgb,texture2D(future,b).rgb,t),1.);
 }`;

// Avoid discard and all per-sample coverage work in the common case.
// An exact edge pass is still used whenever a single tap can reach a seam.
const fullFragment=/* glsl */`
 uniform sampler2D past,future;
 uniform float fraction;
 varying vec3 p,f;
 void main() {
   // A uniform endpoint skips the unused page, including the entire
   // first interval and any camera lead beyond the second sample.
   vec3 x=textureLod(past,.5+.5*p.xy/p.z,0.).rgb;
   if(fraction>0.) x=mix(x,textureLod(future,.5+.5*f.xy/f.z,0.).rgb,fraction);
   gl_FragColor=vec4(x,1.);
 }`;

function page(width:number, height:number) {
  const target=new THREE.WebGLRenderTarget(width,height,{depthBuffer:false,generateMipmaps:false});
  return {target,eye:new THREE.PerspectiveCamera(),time:0};
}
type Page=ReturnType<typeof page>;

// Map a current NDC ray directly to source NDC. There is no accumulated
// resampling of previous frames. Four homogeneous corner tests suffice
// since each clip plane is linear in the destination coordinates.
export function chartProjection(result:THREE.Matrix3, view:THREE.PerspectiveCamera,
  source:THREE.PerspectiveCamera, marginX:number, marginY:number) {
  const a=view.projectionMatrix.elements,b=source.projectionMatrix.elements;
  const r=view.matrixWorld.elements,s=source.matrixWorld.elements;
  function dot(i:number,j:number) {return s[i]*r[j]+s[i+1]*r[j+1]+s[i+2]*r[j+2];}
  const x=b[0]*marginX, y=b[5]*marginY;
  // Both canopies are centred on their eyes. The air pass already
  // models translation. Moving the whole image a second time would
  // separate the painted limb from its live depth silhouette in a turn.
  result.set(
    x*dot(0,0)/a[0],x*dot(0,4)/a[5],-x*dot(0,8),
    y*dot(4,0)/a[0],y*dot(4,4)/a[5],-y*dot(4,8),
    -dot(8,0)/a[0],-dot(8,4)/a[5],dot(8,8)
  );
  // The roster can shift the lens while a view is still centering.
  const e=result.elements;
  for(let row=0;row<3;row++)e[row+6]+=e[row]*a[8]+e[row+3]*a[9];
  for(let col=0;col<9;col+=3){
    e[col]-=e[col+2]*b[8]*marginX;
    e[col+1]-=e[col+2]*b[9]*marginY;
  }
  return result;
}

// Both lower bounds are in normalized device coordinates. During the
// climb into Stars, only the top of the display and page are available.
export function coversChart(matrix:THREE.Matrix3,inset:THREE.Vector2,displayBottom=-1,pageBottom=-1,displayTop=1,pageTop=1,left=-1,right=1) {
  const e=matrix.elements;
  for(let i=0;i<4;i++){
    const x=i&1?right:left,y=i&2?displayTop:displayBottom;
    const z=e[2]*x+e[5]*y+e[8];
    const v=e[1]*x+e[4]*y+e[7];
    if(z<=0 || Math.abs(e[0]*x+e[3]*y+e[6])>z*(1-2*inset.x)
      || v>z*(pageTop-2*inset.y) || v<z*(pageBottom+2*inset.y))return false;
  }
  return true;
}

// The exposed area is outside at least one of the four sides of each
// chart. In homogeneous coordinates those tests are linear in the live
// screen. Clip its four corners against all sixteen pairs of half-planes.
// A rectangle cut twice has at most six vertices. Reuse the scratch space
// across all cameras, including masks rendered during a transition.
const aperture=new Float64Array(8),firstCut=new Float64Array(10),secondCut=new Float64Array(12);
function outsideChart(src:Float64Array,count:number,out:Float64Array,matrix:THREE.Matrix3,
  side:number,inset:THREE.Vector2,low:number,high:number){
  const m=matrix.elements;
  const row=side>>1,sign=(side&1)?1:-1;
  const limit=row===0?1-2*inset.x:((side&1)?high:-low)-2*inset.y;
  const u=sign*m[row]-limit*m[2],v=sign*m[3+row]-limit*m[5];
  // Keep a narrow rounding margin for the float uniforms and interpolants.
  const c=sign*m[6+row]-limit*m[8]+1e-6;
  let x=src[count-2],y=src[count-1],d=x*u+y*v+c,index=0;
  for(let i=0;i<count;i+=2){
    const nx=src[i],ny=src[i+1],nd=nx*u+ny*v+c;
    if((nd>=0)!==(d>=0)){
      const t=d/(d-nd);
      out[index++]=x+t*(nx-x);
      out[index++]=y+t*(ny-y);
    }
    if(nd>=0){out[index++]=nx;out[index++]=ny;}
    x=nx;y=ny;d=nd;
  }
  return index;
}

export function missingPaint(out:THREE.Vector4,a:THREE.Matrix3,b:THREE.Matrix3,inset:THREE.Vector2,w:number,h:number,bottom=0,top=h,pageBottom=-1,pageTop=1) {
  if(bottom>=top)return false;
  aperture[0]=aperture[6]=-1;
  aperture[2]=aperture[4]=1;
  aperture[1]=aperture[3]=2*bottom/h-1;
  aperture[5]=aperture[7]=2*top/h-1;
  let x0=1,x1=-1,y0=1,y1=-1;
  for(let side=0;side<4;side++){
    const count=outsideChart(aperture,8,firstCut,a,side,inset,pageBottom,pageTop);
    if(!count)continue;
    for(let other=0;other<4;other++){
      const end=outsideChart(firstCut,count,secondCut,b,other,inset,pageBottom,pageTop);
      for(let i=0;i<end;i+=2){
        const x=secondCut[i],y=secondCut[i+1];
        x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
      }
    }
  }
  if(x0>x1)return false;
  const x=Math.max(0,Math.floor((.5+.5*x0)*w)-2),y=Math.max(bottom,Math.floor((.5+.5*y0)*h)-2);
  out.set(x,y,Math.min(w,Math.ceil((.5+.5*x1)*w)+2)-x,Math.min(top,Math.ceil((.5+.5*y1)*h)+2)-y);
  return true;
}

type SkyForecast=(eye:THREE.PerspectiveCamera,seconds:number)=>boolean;
type Canopy = THREE.Mesh<THREE.BufferGeometry,THREE.MeshBasicMaterial>;
class PaintRun {
  private past:Page;
  private future:Page;
  private work:Page;
  private readonly strips:number;
  private readonly wide:number;
  private readonly tall:number;
  private readonly strip:THREE.WebGLRenderTarget;
  private readonly geometry=new THREE.BufferGeometry().setAttribute("position",
    new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  private readonly blit:THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>;
  private readonly uniforms={
    past:{value:null as THREE.Texture|null},future:{value:null as THREE.Texture|null},
    toPast:{value:new THREE.Matrix3()},toFuture:{value:new THREE.Matrix3()},
    fraction:{value:0},inset:{value:new THREE.Vector2()},rows:{value:new THREE.Vector2(0,1)},
  };
  private readonly image=new THREE.Mesh(this.geometry,new THREE.ShaderMaterial({
    uniforms:this.uniforms,vertexShader:projectVertex,fragmentShader:paintFragment,
    depthTest:false,depthWrite:false,toneMapped:false,
  }));
  private readonly full=new THREE.Mesh(this.geometry,new THREE.ShaderMaterial({
    uniforms:this.uniforms,vertexShader:projectVertex,fragmentShader:fullFragment,
    depthTest:false,depthWrite:false,toneMapped:false,
  }));
  private readonly area=new THREE.Vector4();
  private readonly fillEye=new THREE.PerspectiveCamera();
  private readonly screen=new THREE.Camera();
  private readonly safe=new THREE.Vector2();
  private readonly save=new THREE.Vector3();
  private readonly reveal=new THREE.Vector4();
  private fromBottom=false;
  private index=0;
  private pages=0;
  private previousTime=0;
  private following=false;
  private stride=0;
  private interval=1/120;
  private readonly direction=new THREE.Vector3();
  private readonly displacement=new THREE.Vector3();
  private readonly previousView=new THREE.Quaternion();
  private readonly turn=new THREE.Quaternion();
  private readonly bearing=new THREE.Vector3();

  constructor(readonly width:number,readonly height:number,public canopy:Canopy, samples:number) {
    this.strips=width*height>6_000_000?9:5;
    this.wide=width+2*Math.ceil(width*.12);
    const dy=Math.ceil((height+2*Math.ceil(height*.062))/(2*this.strips))*2;
    this.tall=dy*this.strips;
    this.past=page(this.wide,this.tall);
    this.future=page(this.wide,this.tall);
    this.work=page(this.wide,this.tall);
    this.uniforms.inset.value.set(.5/this.wide,.5/this.tall);
    this.safe.copy(this.uniforms.inset.value).addScalar(.0091);
    this.strip=new THREE.WebGLRenderTarget(this.wide,dy,{samples,depthBuffer:false,generateMipmaps:false});
    this.blit=new THREE.Mesh(this.geometry,new THREE.ShaderMaterial({
      vertexShader:vertex,depthTest:false,depthWrite:false,toneMapped:false,
      uniforms:{strip:{value:this.strip.texture}},
      fragmentShader:"uniform sampler2D strip; varying vec2 coord; void main(){gl_FragColor=texture2D(strip,coord);}",
    }));
    this.full.frustumCulled=this.blit.frustumCulled=this.image.frustumCulled=false;
  }

  *warm(renderer:THREE.WebGLRenderer,camera:THREE.Camera) {
    for(const target of [this.strip,this.work.target,this.future.target,this.past.target]){
      renderer.initRenderTarget(target);
      // Split large allocations across two compositing opportunities.
      // A small chart can take the remaining scheduler budget immediately.
      if(target===this.work.target && this.width*this.height>6_000_000) yield "linking" as const;
      else yield;
    }
    // Offscreen and display programs differ in Three. Link both before
    // arrival and keep the two small compositing materials with this sky.
    try {
      renderer.setRenderTarget(this.strip);
      renderer.compile(this.canopy,camera);
      renderer.setRenderTarget(this.work.target);
      renderer.compile(this.blit,this.screen);
    } finally {renderer.setRenderTarget(null);}
    // A quick turn can expose the canopy directly on the display.
    // It renders alone there, without the scene's lighting/fog defines.
    // Submit that exact program set before the compiler readiness check.
    renderer.compile(this.canopy,camera);
    renderer.compile(this.image,this.screen);
    renderer.compile(this.full,this.screen);
    yield;
  }

  // Prime only the real offscreen strip and its copy. Drawing stars or
  // the two display composites here would synchronously compile four
  // linear-output variants that the visible frame never uses. An empty
  // clear touches the remaining allocations without reading any program.
  prime(renderer:THREE.WebGLRenderer,camera:THREE.PerspectiveCamera){
    const {strip,work,canopy}=this;
    const time=canopy.material.userData.skyClock.value;
    strip.scissor.set(0,0,8,8);
    strip.scissorTest=true;
    work.target.scissor.set(0,this.tall-strip.height,8,8);
    work.target.scissorTest=true;
    try {
      this.advance(renderer,camera,time,0);
      for(const {target} of [this.past,this.future]){
        renderer.setRenderTarget(target);
        renderer.clear(true,false,false);
      }
    } finally {
      renderer.setRenderTarget(null);
      strip.scissorTest=work.target.scissorTest=false;
      this.restart();
    }
  }

  restart(){
    this.pages=this.index=this.previousTime=0;
  }

  private advance(renderer:THREE.WebGLRenderer,view:THREE.PerspectiveCamera,now:number,radius:number,forecast?:SkyForecast){
    const {work,canopy,strip}=this;
    const clock=canopy.material.userData.skyClock;
    const eye=work.eye;
    if(this.index===0){
      eye.copy(view,false);
      // Centre the angular margin over the interval this page will cover.
      // During a preset turn the true flight is available, including both
      // acceleration and braking. Manual turns retain angular prediction.
      // The first page must last until the second is complete. Bisect
      // the angle actually travelled, since the flight starts at rest.
      const ahead=(this.pages?this.strips*1.46-.5:2*this.strips-2)*this.interval;
      const guided=forecast?.(eye,ahead)===true;
      if(guided && !this.pages){
        eye.quaternion.slerp(view.quaternion,.5);
        eye.position.lerp(view.position,.5);
      }else if(!guided && this.pages && !this.following){
        // Aim the extra margin ahead during continuous rotation. An input
        // reversal can invalidate coverage but never changes the live lens.
        this.turn.copy(this.previousView).invert().multiply(view.quaternion);
        if(this.turn.w<0)this.turn.set(-this.turn.x,-this.turn.y,-this.turn.z,-this.turn.w);
        const angle=2*Math.acos(Math.min(1,this.turn.w));
        if(angle>1e-6 && angle<1.25){
          this.bearing.set(this.turn.x,this.turn.y,this.turn.z).normalize();
          // The new chart covers the leading side until the chart after
          // it arrives. Smooth uneven pointer and key deltas, then bias
          // the prediction toward the end of that interval. Only future
          // canvas placement changes, never the displayed camera.
          this.stride=this.stride>.48*angle && this.stride<2.1*angle ? .8*angle+.2*this.stride : angle;
          this.turn.setFromAxisAngle(this.bearing,Math.min(1.25,this.stride*1.66));
          eye.quaternion.multiply(this.turn);
          // Move along the orbit as well. Rotation alone would drag the
          // low air across the distant dust whenever the helm turned.
          this.direction.set(0,0,radius).applyQuaternion(eye.quaternion);
          this.displacement.set(0,0,radius).applyQuaternion(view.quaternion);
          eye.position.add(this.direction.sub(this.displacement));
        }else this.stride=0;
      }else this.stride=0;
      this.following=guided;
      this.previousView.copy(view.quaternion);
      eye.updateMatrixWorld();
      work.time=now+(this.strips*(this.pages?2:1)-1)*this.interval;
    }
    const auto=renderer.autoClear;
    this.save.copy(canopy.position);
    // The climb reveals the top edge first. Finish that edge before
    // spending time on the rows still covered by the outgoing view.
    const y=this.fromBottom?this.index*strip.height:this.tall-strip.height*(this.index+1);
    try {
      clock.value=work.time;
      canopy.position.copy(eye.position);
      canopy.updateMatrixWorld(true);
      // The viewport clips to the actual lens, so extend the projection
      // symmetrically, preserving exactly the focal length in pixels.
      strip.viewport.set(0,-y,this.wide,this.tall);
      const p=eye.projectionMatrix.elements;
      const sx=p[0],sy=p[5],ox=p[8],oy=p[9];
      p[0]*=this.width/this.wide;p[8]*=this.width/this.wide;
      p[5]*=this.height/this.tall;p[9]*=this.height/this.tall;
      try{
        renderer.setRenderTarget(strip);
        renderer.autoClear=true;
        const restore=canopy.material.userData.selectCloudStrip?.(eye,strip);
        try{renderer.render(canopy,eye);}
        finally{restore?.();}
      } finally {
        p[0]=sx;p[5]=sy;p[8]=ox;p[9]=oy;
      }
      work.target.viewport.set(0,y,this.wide,strip.height);
      renderer.setRenderTarget(work.target);
      // At the start of a page the other rows are still invalid. Clear
      // once so tile GPUs needn't load the recycled colour attachment.
      renderer.autoClear=this.index===0;
      renderer.render(this.blit,this.screen);
    } finally {
      clock.value=now;
      canopy.position.copy(this.save);
      canopy.updateMatrixWorld(true);
      renderer.autoClear=auto;
      renderer.setRenderTarget(null);
    }
    if(++this.index===this.strips){
      const recycle=this.past;
      this.past=this.future;
      this.future=work;
      this.work=recycle;
      this.pages=Math.min(this.pages+1,2);
      this.index=0;
    }
  }

  draw(renderer:THREE.WebGLRenderer,view:THREE.PerspectiveCamera,radius:number,foreground:()=>void,bottomFirst:boolean,forecast?:SkyForecast) {
    const {canopy,uniforms}=this;
    const now=canopy.material.userData.skyClock.value;
    const dt=now-this.previousTime;
    if(dt>.15 || dt<0){this.pages=0;this.index=0;}
    if(dt>0&&dt<.05)this.interval+=.16*(dt-this.interval);
    this.previousTime=now;
    if(!this.pages&&!this.index)this.fromBottom=bottomFirst;
    if(dt!==0)this.advance(renderer,view,now,radius,forecast);
    view.updateMatrixWorld();
    // Only rays inside the current wipe can require fresh paint.
    const wiping=renderer.getScissorTest();
    let bottom=0,top=this.height;
    if(wiping){
      const scale=renderer.getPixelRatio();
      renderer.getScissor(this.reveal);
      bottom=Math.max(0,Math.floor(this.reveal.y*scale));
      top=Math.min(top,Math.ceil((this.reveal.y+this.reveal.w)*scale)+1);
    }
    const lo=2*bottom/this.height-1,hi=2*top/this.height-1;
    if(!this.pages&&!this.index)return foreground();
    const done=this.pages?2:2*this.index/this.strips;
    const pageBottom=this.fromBottom?-1:1-done,pageTop=this.fromBottom?done-1:1;
    const inset=uniforms.inset.value;
    if(this.pages)uniforms.rows.value.set(0,2);
    else uniforms.rows.value.set(.5+.5*pageBottom+inset.y,.5+.5*pageTop-inset.y);
    const last=this.pages?this.future:this.work,first=this.pages<2?last:this.past;
    const t=THREE.MathUtils.clamp((now-first.time)/Math.max(.001,last.time-first.time),0,1);
    uniforms.past.value=first.target.texture;
    uniforms.future.value=last.target.texture;
    // At rest, interpolate in time. During a slew, also account for the
    // actual eye along the chord so that weather parallax follows input.
    this.direction.subVectors(last.eye.position,first.eye.position);
    const span=this.direction.lengthSq();
    const along=this.displacement.subVectors(view.position,first.eye.position).dot(this.direction);
    uniforms.fraction.value=span>.0001 ? THREE.MathUtils.lerp(t,
      THREE.MathUtils.clamp(along/span,0,1),THREE.MathUtils.smoothstep(span,.0001,.16)) : t;
    const a=chartProjection(uniforms.toPast.value,view,first.eye,this.width/this.wide,this.height/this.tall);
    const b=chartProjection(uniforms.toFuture.value,view,last.eye,this.width/this.wide,this.height/this.tall);
    // No edge taper, coverage test or fragment discard in the interior.
    // At an endpoint only the chosen page has to cover the fade
    // region. In the shader its weight there is identically one,
    // independent of the far page (even if that page misses entirely).
    const fraction=uniforms.fraction.value;
    const interior=(fraction===1||coversChart(a,this.safe,lo,pageBottom,hi,pageTop))
      &&(fraction===0||coversChart(b,this.safe,lo,pageBottom,hi,pageTop));
    if(interior&&uniforms.fraction.value===1){
      uniforms.past.value=uniforms.future.value;
      a.copy(b);
      uniforms.fraction.value=0;
    }
    const fill=!interior&&!coversChart(a,inset,lo,pageBottom,hi,pageTop)&&!coversChart(b,inset,lo,pageBottom,hi,pageTop)
      && missingPaint(this.area,a,b,inset,this.width,this.height,bottom,top,pageBottom,pageTop);
    const auto=renderer.autoClear;
    // No sampling beyond the edge of a page. Fast turns reveal rays which
    // need fresh sky shading. Depth masks the already covered area.
    try {
      this.image.material.depthWrite=this.image.material.depthTest=fill;
      renderer.autoClear=true;
      renderer.render(interior?this.full:this.image,this.screen);
      renderer.autoClear=false;
      if(fill){
        canopy.traverse(depthOn);
        const clip=this.area.z<this.width || this.area.w<top-bottom;
        if(clip){
          if(!wiping)renderer.getScissor(this.reveal);
          renderer.setScissor(this.area.multiplyScalar(1/renderer.getPixelRatio()));
          if(!wiping)renderer.setScissorTest(true);
        }
        // While the first page is still growing, evaluate every uncovered
        // row at the same instant and observer position as the cached rows.
        // Only the orientation and lens come from the current display.
        const clock=canopy.material.userData.skyClock;
        if(!this.pages)this.save.copy(canopy.position);
        try {
          if(!this.pages){
            this.fillEye.copy(view,false);
            this.fillEye.position.copy(last.eye.position);
            clock.value=last.time;
            canopy.position.copy(last.eye.position);
            canopy.updateMatrixWorld(true);
          }
          renderer.render(canopy,this.pages?view:this.fillEye);
        } finally {
          if(!this.pages){
            clock.value=now;
            canopy.position.copy(this.save);
            canopy.updateMatrixWorld(true);
          }
          if(clip){
            if(!wiping)renderer.setScissorTest(false);
            renderer.setScissor(this.reveal);
          }
        }
        renderer.clearDepth();
      }
      canopy.visible=false;
      foreground();
    } finally {
      if(fill)canopy.traverse(depthOff);
      canopy.visible=true;
      renderer.autoClear=auto;
    }
  }
  dispose(){
    this.past.target.dispose();this.future.target.dispose();this.work.target.dispose();
    this.strip.dispose();this.geometry.dispose();this.image.material.dispose();this.full.material.dispose();this.blit.material.dispose();
  }
}
function depthOn(o:THREE.Object3D){if(o instanceof THREE.Mesh)o.material.depthTest=true;}
function depthOff(o:THREE.Object3D){if(o instanceof THREE.Mesh)o.material.depthTest=false;}

const prepared=new WeakMap<Canopy,PaintRun>();
function getRun(renderer:THREE.WebGLRenderer,canopy:Canopy,w:number,h:number){
  let run=prepared.get(canopy);
  if(run && (run.width!==w||run.height!==h)){
    run.dispose();
    prepared.delete(canopy);
    run=undefined;
  }
  if(!run){
    const samples=Math.min(4,renderer.capabilities.maxSamples);
    run=new PaintRun(w,h,canopy,samples);
    prepared.set(canopy,run);
  }
  return run;
}
function release(canopy:Canopy){
  prepared.get(canopy)?.dispose();
  prepared.delete(canopy);
}
function usable(renderer:THREE.WebGLRenderer,w:number,h:number){
  return w*h>=1_200_000 && w*h<=12_000_000 && Math.max(w,h)*1.36<=renderer.capabilities.maxTextureSize;
}
const bound=new WeakSet<Canopy>();
function bind(canopy:Canopy){
  if(bound.has(canopy))return;
  bound.add(canopy);
  canopy.material.addEventListener("dispose",()=>release(canopy));
}
// The old camera has already stopped. Move the allocations, never the
// image history. The next draw checks the live dimensions before use.
export function transferPaint(previous:Canopy, next:Canopy) {
  const run=prepared.get(previous);
  if(!run || prepared.has(next))return;
  prepared.delete(previous);
  run.restart();
  run.canopy=next;
  bind(next);
  prepared.set(next,run);
}

export function displayScale(width:number,height:number,chart:boolean) {
  const scale=window.devicePixelRatio || 1;
  if(chart)return scale;
  const budget=window.matchMedia("(pointer: coarse)").matches?2_450_000:4_400_000;
  return Math.min(scale,2.6,Math.sqrt(budget/Math.max(1,width*height)));
}

export function* preparePaint(renderer:THREE.WebGLRenderer,camera:THREE.Camera,canopy:Canopy,sky=false) {
  const size=renderer.getSize(new THREE.Vector2());
  const scale=displayScale(size.x,size.y,!sky);
  const w=Math.floor(size.x*scale),h=Math.floor(size.y*scale);
  if(!usable(renderer,w,h))return;
  bind(canopy);
  yield* getRun(renderer,canopy,w,h).warm(renderer,camera);
}

export function primePaint(renderer:THREE.WebGLRenderer,camera:THREE.Camera,canopy:Canopy) {
  if(camera instanceof THREE.PerspectiveCamera)prepared.get(canopy)?.prime(renderer,camera);
}

export function chartPaint(renderer:THREE.WebGLRenderer,canopy:Canopy,scene:THREE.Scene,
  camera:THREE.PerspectiveCamera,draw:()=>void,forecast?:SkyForecast){
  let run:PaintRun|undefined;
  const size=new THREE.Vector2();
  bind(canopy);
  function dispose(){run?.restart();run=undefined;}
  function foreground(){
    const background=scene.background;
    scene.background=null;
    try{draw();}finally{scene.background=background;}
  }
  return {
    draw(radius:number,bottomFirst=false){
      const {x:w,y:h}=renderer.getDrawingBufferSize(size);
      // A prewarmed page also owns its buffers before the first view.
      // Release them on resize even when the new size uses direct draws.
      run??=prepared.get(canopy);
      if(run&&(w!==run.width||h!==run.height)){
        dispose();
        release(canopy);
      }
      if(!canopy.children[0]?.visible||!usable(renderer,w,h))return draw();
      run??=getRun(renderer,canopy,w,h);
      run.draw(renderer,camera,radius,foreground,bottomFirst,forecast);
    },dispose
  };
}
