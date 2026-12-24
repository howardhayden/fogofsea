import * as THREE from "three";
import type {WaveFieldPlan} from "./environmentVisuals";
import { webEngine } from "./webEngine";

interface OceanKernel {
  memory: WebAssembly.Memory;
  ocean_buffer(kind: number, slot: number): number;
  ocean_begin(slot: number, count: number): number;
  ocean_wave(slot: number, dx: number, dy: number, frequency: number, phase: number,
             speed: number, steepness: number, amplitude: number): number;
  ocean_step(slot: number, elapsed: number, surge: number, flags: number, inv: number,
             r: number, g: number, b: number): number;
  ocean_normals(count: number, indices: number): number;
}

const kernel = webEngine as unknown as OceanKernel | null;
const maxPoints = 4096;
const owners: (symbol | undefined)[] = new Array(4);
let nextSlot = 0;


// u points in the direction the bore travels. A wide drawdown precedes the
// steep front, followed by a smaller return wave. Time and distance are
// compressed for Sea trials. Each 24 s cycle joins at still water.
export function surgeTime(seconds:number) {
  return ((seconds%24)+24)%24;
}
export function surgeCoordinate(x:number,y:number) { return .8*x-.6*y; }
export function surgeProfile(distance:number,t:number) {
  const u = distance - (t-11)*2.8;
  const envelope=Math.min(1,t/2,(24-t)/2);
  const bell=(d:number,w:number)=>Math.exp(-d*d/(w*w));
  return envelope*envelope*(3.3*bell(u,u>0?3.6:7.5)-.74*bell(u-6.1,5.1)
    -.52*bell(u+11,4.5)+1.32*bell(u+16,5.2));
}
export const surgeAt=(x:number,y:number,t:number)=>surgeProfile(surgeCoordinate(x,y),t);

// A wave component has the same phase offset at every forward difference.
// Evaluate the full crest profile at all three points with one sin/cos pair.
// The returned sample is scratch storage for the current hull only.
export function createHullProbe(plan: WaveFieldPlan) {
  const step = .22;
  const offsets = plan.components.map(c => {
    const x = step * c.directionX * c.frequency, y = step * c.directionY * c.frequency;
    return {c, sx: Math.sin(x), cx: Math.cos(x), sy: Math.sin(y), cy: Math.cos(y)};
  });
  const sample = {height: 0, x: 0, y: 0};
  return (x: number, y: number, time: number, surge?: number) => {
    let center = 0, east = 0, north = 0;
    for (const {c,sx,cx,sy,cy} of offsets) {
      const phase = (x*c.directionX + y*c.directionY)*c.frequency - time*c.angularSpeed + c.phase;
      const a = Math.sin(phase), b = Math.cos(phase);
      center += crest(a, b, c.steepness, c.amplitude);
      east += crest(a*cx+b*sx, b*cx-a*sx, c.steepness, c.amplitude);
      north += crest(a*cy+b*sy, b*cy-a*sy, c.steepness, c.amplitude);
    }
    if (surge !== undefined) {
      center += surgeAt(x, y, surge);
      east += surgeAt(x+step, y, surge);
      north += surgeAt(x, y+step, surge);
    }
    sample.height = center;
    sample.x = (east-center)/step;
    sample.y = (north-center)/step;
    return sample;
  };
}

export function crest(sin: number, cos: number, steep: number, amplitude: number) {
  const lip = Math.max(0, sin);
  return amplitude*(sin+.36*steep*sin*cos+.22*steep*(lip*lip*lip-.1875));
}

// The model's bow is local +X, the water plane's north is world -Z.
// Rotate the water gradient into the hull frame before applying the roll.
export function tiltHull(pose: THREE.Euler, slope: {x: number, y: number}) {
  const yaw = pose.y, c = Math.cos(yaw), s = Math.sin(yaw);
  const pitch = Math.atan(slope.x*c+slope.y*s)*.38;
  const roll = Math.atan(slope.y*c-slope.x*s)*.32;
  pose.set(pose.x+roll, yaw, pose.z+pitch, "YZX");
}

let normalViews: { faces: Uint32Array; vertices: Float32Array; out: Float32Array } | undefined;

// Daylight shadows use the area-weighted normals of the actual displaced
// triangles. Preserve index order and Float32 accumulation at every corner.
// This hot pass has no temporary vectors, nor a scratch buffer per refresh.
export function refreshWaveNormals(grid:THREE.PlaneGeometry, useRust = true) {
  const index=grid.index!.array, p=grid.attributes.position.array;
  const normal=grid.attributes.normal;
  const dst=normal.array;
  if (useRust && kernel && p instanceof Float32Array && dst instanceof Float32Array &&
      p.length <= 3 * maxPoints && dst.length === p.length && index.length <= 6 * maxPoints) {
    const mem = kernel.memory.buffer;
    if (!normalViews || normalViews.vertices.buffer !== mem ||
        normalViews.vertices.length !== p.length || normalViews.faces.length !== index.length) {
      normalViews = {
        faces: new Uint32Array(mem, kernel.ocean_buffer(5, 0), index.length),
        vertices: new Float32Array(mem, kernel.ocean_buffer(6, 0), p.length),
        out: new Float32Array(mem, kernel.ocean_buffer(7, 0), dst.length),
      };
    }
    normalViews.faces.set(index);
    normalViews.vertices.set(p);
    if (kernel.ocean_normals(p.length / 3, index.length)) {
      dst.set(normalViews.out);
      normal.needsUpdate = true;
      return;
    }
  }
  dst.fill(0);
  for(let i=0;i<index.length;i+=3){
    const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3;
    const cx=p[c]-p[b], cy=p[c+1]-p[b+1], cz=p[c+2]-p[b+2];
    const ax=p[a]-p[b], ay=p[a+1]-p[b+1], az=p[a+2]-p[b+2];
    const x=cy*az-cz*ay,y=cz*ax-cx*az,z=cx*ay-cy*ax;
    dst[a]+=x;dst[a+1]+=y;dst[a+2]+=z;
    dst[b]+=x;dst[b+1]+=y;dst[b+2]+=z;
    dst[c]+=x;dst[c+1]+=y;dst[c+2]+=z;
  }
  for(let i=0;i<dst.length;i+=3){
    const x=dst[i],y=dst[i+1],z=dst[i+2];
    const inv=1/(Math.sqrt(x*x+y*y+z*z)||1);
    dst[i]=x*inv;dst[i+1]=y*inv;dst[i+2]=z*inv;
  }
  normal.needsUpdate=true;
}

// The grid is stationary in X/Y. Stream the displaced height once, shared
// by the colour shader, the glow depth pass and the instanced wake sampler.
// CPU intersections still read the same float from the full position array.
export function streamOceanHeights(
  water: THREE.Mesh<THREE.PlaneGeometry,THREE.MeshStandardMaterial>,
  plan: WaveFieldPlan, base: THREE.Color, underwater: boolean,
) {
  const geometry=water.geometry;
  const p=geometry.getAttribute("position");
  const heights=new THREE.BufferAttribute(new Float32Array(p.count),1).setUsage(THREE.DynamicDrawUsage);
  for (let i=0;i<p.count;i++) heights.setX(i,p.getZ(i));
  geometry.setAttribute("seaElevation",heights);
  const displace=(vertex:string)=>"attribute float seaElevation;\n"+vertex.replace(
    "#include <begin_vertex>","#include <begin_vertex>\ntransformed.z=seaElevation;",
  );
  const material=water.material;
  const compile=material.onBeforeCompile;
  const key=material.customProgramCacheKey();
  // The surge's separate wave height remains authoritative for its tint.
  const vertexTint=underwater && !geometry.hasAttribute("surge");
  material.customProgramCacheKey=()=>key+(vertexTint?"-wave-tint":"-wave-height");
  material.onBeforeCompile=(shader,renderer)=>{
    compile.call(material,shader,renderer);
    shader.vertexShader=displace(shader.vertexShader);
    if(vertexTint) {
      shader.uniforms.oceanBase={value:base};
      shader.uniforms.inverseAmplitude={value:1/Math.max(.08,plan.peakToTrough*.5)};
      shader.vertexShader="uniform vec3 oceanBase; uniform float inverseAmplitude;\n"+shader.vertexShader.replace(
        "#include <color_vertex>",`
        float ratio=clamp(seaElevation*inverseAmplitude,-1.,1.);
        float cap=max(0.,ratio-.2);
        float shine=max(0.,ratio+.3)*.085+cap*cap*.25;
        vColor=oceanBase*(1.+min(0.,ratio)*.26)+shine*vec3(.53,.77,.87);
        `,
      );
    }
  };
  if(material.depthWrite) {
    const depth=new THREE.MeshDepthMaterial({side:material.side,colorWrite:false});
    depth.customProgramCacheKey=()=>"displaced-water-depth";
    depth.onBeforeCompile=shader=>{shader.vertexShader=displace(shader.vertexShader);};
    water.customDepthMaterial=depth;
    material.addEventListener("dispose",()=>depth.dispose());
  }
  return oceanMotion(geometry,plan,base,underwater && !vertexTint);
}

// Cache the spatial phase on the fixed tessellation. Each wave needs one
// sin/cos pair per frame, independent of the number of vertices. Keep the
// displaced triangle mesh on the CPU for wake intersection and picking.
export function oceanMotion(geometry:THREE.PlaneGeometry, plan:WaveFieldPlan, base:THREE.Color, useColor:boolean, useRust = true) {
  const p=geometry.getAttribute("position"), colors=geometry.getAttribute("color");
  const detail=geometry.getAttribute("waveDetail")?.array;
  const wave=geometry.getAttribute("surge");
  const elevation=geometry.getAttribute("seaElevation");
  if (useRust && kernel && p.count > 0 && p.count <= maxPoints && plan.components.length <= 3 &&
      p.array instanceof Float32Array && p.array.length === p.count * 3 &&
      (!useColor || colors?.array.length === p.count * 3)) {
    const engine = kernel;
    const slot = nextSlot++ % owners.length;
    const owner = Symbol();
    const flags = (wave ? 1 : 0) | (useColor ? 2 : 0);
    const inv = 1 / Math.max(.08, plan.peakToTrough * .5);
    function views() {
      const mem = engine.memory.buffer;
      const field = (id: number, stride = 1) =>
        new Float32Array(mem, engine.ocean_buffer(id, slot), stride * p.count);
      return {
        position: field(0, 3), detail: field(1),
        elevation: elevation ? field(2) : null,
        rise: wave ? field(3) : null,
        tint: useColor ? field(4, 3) : null,
      };
    }
    let buffers = views();
    // Cached scenes may outlive a fixed slot. Rebuild only the replaced
    // spatial phase. A slot retains no renderer, mesh, or scene references.
    function prepare() {
      buffers.position.set(p.array);
      if (detail) buffers.detail.set(detail);
      else buffers.detail.fill(1);
      if (!engine.ocean_begin(slot, p.count)) throw new Error("Invalid ocean grid");
      for (const c of plan.components) {
        if (!engine.ocean_wave(slot, c.directionX, c.directionY, c.frequency, c.phase,
          c.angularSpeed, c.steepness, c.amplitude)) throw new Error("Invalid wave count");
      }
      owners[slot] = owner;
    }
    prepare();
    return (elapsed: number, rise: number) => {
      if (buffers.position.buffer !== engine.memory.buffer) buffers = views();
      if (owners[slot] !== owner) prepare();
      if (!engine.ocean_step(slot, elapsed, rise, flags, inv, base.r, base.g, base.b)) {
        throw new Error("Ocean grid was not prepared");
      }
      // Never retain a linear-memory view on a renderer attribute. A
      // WebAssembly memory growth can invalidate such views between frames.
      p.array.set(buffers.position);
      if (buffers.elevation) {
        elevation.array.set(buffers.elevation);
        elevation.needsUpdate = true;
      } else p.needsUpdate = true;
      if (buffers.rise) {
        wave.array.set(buffers.rise);
        wave.needsUpdate = true;
      }
      if (buffers.tint) {
        colors.array.set(buffers.tint);
        colors.needsUpdate = true;
      }
    };
  }
  // Whole-plan fallback for a browser that cannot run WebAssembly or for
  // a custom grid beyond the bounded workspace.
  const heights=new Float64Array(p.count);
  const distances=wave ? Float32Array.from(heights,(_,i)=>surgeCoordinate(p.getX(i),p.getY(i))) : null;
  const phases=plan.components.map(c=>{
    const sin=new Float64Array(p.count),cos=new Float64Array(p.count);
    for(let i=0;i<p.count;i++) {
      const phase=(p.getX(i)*c.directionX+p.getY(i)*c.directionY)*c.frequency+c.phase;
      sin[i]=Math.sin(phase); cos[i]=Math.cos(phase);
    }
    return {c,sin,cos};
  });
  const inv=1/Math.max(.08,plan.peakToTrough*.5);
  return (elapsed:number, surge:number)=>{
    heights.fill(0);
    for(const {c,sin,cos} of phases) {
      const a=Math.cos(c.angularSpeed*elapsed), b=Math.sin(c.angularSpeed*elapsed);
      const steep=c.steepness;
      for(let i=0;i<heights.length;i++) {
        const s=sin[i]*a-cos[i]*b;
        heights[i]+=crest(s,cos[i]*a+sin[i]*b,steep,c.amplitude);
      }
    }
    for(let i=0;i<p.count;i++) {
      const fade=detail?.[i]??1, h=heights[i]*fade;
      const extra=distances ? surgeProfile(distances[i],surge)*fade : 0;
      if(wave) wave.setX(i,extra);
      p.setZ(i,h+extra);
      if(elevation) elevation.setX(i,h+extra);
      if(!useColor) continue;
      const r=Math.min(1,Math.max(-1,h*inv)), cap=Math.max(0,r-.2);
      const shine=Math.max(0,r+.3)*.085+cap*cap*.25, shade=1+Math.min(0,r)*.26;
      colors.setXYZ(i,base.r*shade+shine*.53,base.g*shade+shine*.77,base.b*shade+shine*.87);
    }
    if(elevation) elevation.needsUpdate=true;
    else p.needsUpdate=true;
    if(wave) wave.needsUpdate=true;
    if(useColor) colors.needsUpdate=true;
  };
}
