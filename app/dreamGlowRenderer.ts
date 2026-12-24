import * as THREE from "three";
import { vesselGlowDepth } from "./vesselFinish";
import {
  DREAM_GLOW_MODEL,
  DREAM_GLOW_TAPS,
  glowHullScratch,
  projectedConvexHullArea,
  projectedGlowReference,
  viewConditionedGlowReference,
} from "./dreamGlowMath";
import {
  DREAM_EMISSION_LIMITS, dreamSourceVisible,
  type DreamEmissionRuntime, type DreamSourcePart,
} from "./dreamEmission";

/** A glow tile is a crop of the displayed projection. The full scene may
 * already use an off-axis viewport to center ships beside the roster. */
export function setGlowCaptureView(cropCamera: THREE.PerspectiveCamera, camera: THREE.PerspectiveCamera,
  buffer: THREE.Vector2, rect: THREE.Vector4) {
  cropCamera.copy(camera, false);
  const parent = camera.view?.enabled ? camera.view : null;
  const scaleX = (parent?.width ?? buffer.x) / buffer.x;
  const scaleY = (parent?.height ?? buffer.y) / buffer.y;
  cropCamera.setViewOffset(parent?.fullWidth ?? buffer.x, parent?.fullHeight ?? buffer.y,
    (parent?.offsetX ?? 0) + rect.x * scaleX,
    (parent?.offsetY ?? 0) + (buffer.y - rect.y - rect.w) * scaleY,
    rect.z * scaleX, rect.w * scaleY);
}

const FULLSCREEN_VERTEX = `
  varying vec2 vUv;
  void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;
const DEPTH_FUNCTION = `
  float viewDepth(float d, vec2 nearFar) {
    return nearFar.x * nearFar.y / (nearFar.y - d * (nearFar.y - nearFar.x));
  }
  bool blocked(float source, float destination, vec2 nearFar) {
    float z = viewDepth(source, nearFar);
    return z > viewDepth(destination, nearFar) + max(0.0001, z * 0.00001);
  }
`;
const CAPTURE_DECLARATIONS = `
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  flat varying vec3 vTile;
  uniform vec2 uNearFar;
  ${DEPTH_FUNCTION}
`;
const CAPTURE_FOG = `
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      float transmission = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
    #else
      float transmission = 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
    #endif
    gl_FragColor.rgb *= transmission;
  #endif
`;
const CAPTURE_OUTPUT = `
  vec2 fullUv = (vTile.xy + gl_FragCoord.xy) / uFullSize;
  if (any(lessThan(fullUv, vec2(0.0))) || any(greaterThan(fullUv, vec2(1.0)))) discard;
  if (blocked(gl_FragCoord.z, texture2D(uSceneDepth, fullUv).r, uNearFar)) discard;
  // RGB with zero coverage is zero BEFORE convolution. Preserve native hues.
  gl_FragColor.a *= vTile.z;
  gl_FragColor.rgb *= gl_FragColor.a;
`;

// Each instance draws the exact former physical-pixel scissor rectangle.
// Its source lives at an integer translation within the shared MSAA atlas.
const PAGE_CAPACITY = 128;
const TILE_VARYINGS = `
  flat varying vec4 uSourceBounds;
  flat varying vec4 uSlopes;
  flat varying vec2 uCaptureRect;
  flat varying float uReference;
  flat varying vec3 uRadius, uMip, uUnit, uWide;
  flat varying float uGain;
  flat varying float uSourceNear;
  flat varying vec4 uClamp;
`;
// The radial kernel is stored in ascending, equally spaced rows. Build
// the row offsets once, with one sentinel for the end of the last row.
const rowStarts = DREAM_GLOW_TAPS.flatMap((tap,i) =>
  i === 0 || tap.y !== DREAM_GLOW_TAPS[i-1].y ? [i] : []);
// Bound both axes of the sampled kernel, including its end rows.
const extent = Math.max(...DREAM_GLOW_TAPS.map(tap => Math.max(Math.abs(tap.x), Math.abs(tap.y))));
const rowCount = rowStarts.length;
const rowStride = 1 / (DREAM_GLOW_TAPS[rowStarts[1]].y - DREAM_GLOW_TAPS[0].y);
const zeroRow = -DREAM_GLOW_TAPS[0].y * rowStride;

const TILE_VERTEX = `
  attribute vec4 tileBounds;
  attribute vec4 tileData;
  attribute vec4 tileSlopes;
  attribute vec3 tileLight;
  uniform vec2 uSourceSize;
  uniform vec3 uSigmaRatios;
  uniform vec2 uFullSize;
  ${TILE_VARYINGS}
  void main() {
    uSourceBounds = tileBounds;
    uSlopes=tileSlopes;
    uCaptureRect = tileData.xy;
    // The three radii, sparse levels, and valid texture rectangle
    // belong to the emitter. Their values are constant over this tile.
    uReference = tileLight.x;
    uRadius = uReference * uSigmaRatios;
    uUnit = ${rowStride}. / max(uRadius,vec3(.001));
    uMip = max(ceil(log2((${2*extent}.*uRadius+1.02)/5.)),vec3(0.));
    // Spend extra occupancy reads only if they halve the cell size.
    // Nine cell widths plus both partial ends fit in five pairs.
    vec3 fine = max(ceil(log2((${2*extent}.*uRadius+1.02)/9.)),vec3(0.));
    uWide = uMip - fine;
    uMip = fine;
    float last=min(tileData.w,log2(min(uSourceSize.x,uSourceSize.y)));
    uMip = mix(vec3(-1.),uMip,lessThanEqual(uMip,vec3(last)));
    uClamp = (tileBounds-tileData.xyxy)/uSourceSize.xyxy;
    uGain = tileLight.y;
    uSourceNear = tileLight.z;
    vec2 low = floor(tileBounds.xy - tileData.z);
    vec2 high = ceil(tileBounds.zw + tileData.z);
    vec2 pixel = mix(low, high, position.xy);
    gl_Position = vec4(pixel * (2.0 / uFullSize) - 1.0, 0.0, 1.0);
  }
`;

// Queue four independent color/depth pairs before consuming the results.
// A scalar texture fetch followed immediately by a dependent branch kept
// the next tap waiting on memory on large overlapping formations. Preserve
// accumulation order, finite support and occlusion. The four lanes of
// each group share one Y coordinate and can be ignored as a single row.
const fetchWidth=4;
function tapGroup(depth:boolean) {
  let sum="";
  let reads=`
      vec4 xx=clamp(centerUv.x+uTapX[k]*sigma.x,uvMin.x,uvMax.x);
      float yy=clamp(centerUv.y+uTapY[k]*sigma.y,uvMin.y,uvMax.y);
      vec4 ww=uTapW[k]*uWeights[scaleIndex];`;
  for(let i=0;i<fetchWidth;i++){
    reads+=`
      vec2 uv${i}=vec2(xx[${i}],yy);
      vec4 src${i}=textureLod(uEmission,uv${i},0.);`;
    if(depth)reads+=`
      float z${i}=textureLod(uSourceDepth,uv${i},0.).r;`;
    sum+=`
      {
        bool lit=src${i}.a>0. ${depth ? `&& !blocked(z${i},destinationDepth,uNearFar)` : ""};
        spread+=lit?src${i}.rgb*ww[${i}]:vec3(0.);
      }`;
  }
  return reads+sum;
}
// Never wrap a group from the right edge of one scan line back to
// the left edge of the next. Each four-lane load now covers only one
// short horizontal interval, including both tip rows. Groups remain
// in the original radial quadrature order. Pad missing lanes with a
// duplicate coordinate carrying exactly zero weight.
const groupRows:number[]=[];
const completeTaps: {x:number;y:number;weight:number}[]=[];
rowStarts.forEach((first,row)=>{
  groupRows.push(completeTaps.length/fetchWidth);
  const end=rowStarts[row+1]??DREAM_GLOW_TAPS.length;
  const length=end-first,n=Math.ceil(length/fetchWidth);
  for(let k=0;k<n;k++){
    const a=first+Math.round(length*k/n);
    const b=first+Math.round(length*(k+1)/n);
    for(let i=a;i<a+fetchWidth;i++){
      completeTaps.push(i<b?DREAM_GLOW_TAPS[i]:{...DREAM_GLOW_TAPS[b-1],weight:0});
    }
  }
});
const full=completeTaps.length;
const groupCount=full/fetchWidth;
const belowRows=groupRows.map(i=>(1<<i)-1).concat(2**groupCount-1);
function sampleRows(depth:boolean) {
  return `
      // Walk only groups that survive all support tests. Isolating the
      // lowest bit produces an exact power of two. The float exponent
      // gives its index in GLSL ES 3.00 without a search or logarithm.
      for(int hits=columns;hits!=0;hits&=hits-1){
        int k=(floatBitsToInt(float(hits & -hits))>>23)-127;
        ${tapGroup(depth)}
      }`;
}
// A bit describes four samples on a shared row.
// A zero in either mask proves that every sample lies outside the tile.
// Project on x, x+y and x-y. Thin hulls at oblique bearings can occupy
// only a small fraction of their axis-aligned rectangle. The diagonal
// lattice has a wider range than a row, but uses the very same spacing.
const diagonalExtent=Math.max(...DREAM_GLOW_TAPS.map(tap=>
  (Math.abs(tap.x)+Math.abs(tap.y))*rowStride));
const diagonalCount=2*diagonalExtent+1;
function groupMasks(axis:-1|0|1, lower:boolean) {
  const count=axis===0 ? rowCount : diagonalCount;
  const zero=axis===0 ? zeroRow : diagonalExtent;
  return Array.from({length:count+1},(_,edge)=>{
    let mask=0;
    for(let i=0;i<full;i++){
      const tap=completeTaps[i];
      const projected=(tap.x+axis*tap.y)*rowStride+zero;
      if(lower ? projected>=edge : projected<edge) mask |= 1 << Math.floor(i/fetchWidth);
    }
    return mask;
  });
}
// Upload one common row coordinate per group, with four horizontal
// offsets and four matching weights. These arrays are camera-independent.
const offsetsX=Float32Array.from(completeTaps,tap=>tap.x);
const offsetsY=Float32Array.from({length:groupCount},(_,k)=>completeTaps[k*fetchWidth].y);
const weights=Float32Array.from(completeTaps,tap=>tap.weight);

// Generate straight-line 3x3 and 5x5 occupancy tests. Coarse levels
// merge distant parts of narrow or oblique hulls. A finer grid permits
// rejecting whole rows of empty taps before any depth/color fetches.
// Both paths keep the same bilinear margins and 31-bit group numbering.
function occupancyGrid(size:3|5) {
  const index=Array.from({length:size},(_,i)=>i);
  const coord=(i:number)=>i===0 ? "a" : "a+"+(2*i)+".*stepUv";
  const rows=index.map(y=>index.map(x=>`textureLod(uEmission,vec2((${coord(x)}).x,(${coord(y)}).y),level).a`));
  const cuts=size-1;
  function axis(name:string,lo:string,hi:string,component:string) {
    return index.map(i=>{
      const low=i>0 ? `${lo}[lower${component}[${i-1}]]` : "";
      const high=i<cuts ? `${hi}[upper${component}[${i}]]` : "";
      return `int ${name}${i}=${[low,high].filter(Boolean).join("&")};`;
    }).join("\n    ");
  }
  const offsets=index.slice(0,-1).map(i=>2*i+".").join(",");
  return `
    vec${cuts} offsets=vec${cuts}(${offsets})*cell;
    vec${cuts} xs=seam.x+offsets,ys=seam.y+offsets;
    ivec${cuts} lowerX=ivec${cuts}(clamp(ceil((xs-.51)*unit)+${zeroRow}.,0.,${rowCount}.));
    ivec${cuts} upperX=ivec${cuts}(clamp(floor((xs+.51)*unit)+${zeroRow+1}.,0.,${rowCount}.));
    ivec${cuts} lowerY=ivec${cuts}(clamp(ceil((ys-.51)*unit)+${zeroRow}.,0.,${rowCount}.));
    ivec${cuts} upperY=ivec${cuts}(clamp(floor((ys+.51)*unit)+${zeroRow+1}.,0.,${rowCount}.));
    ${axis("x","left","right","X")}
    ${axis("y","above","below","Y")}
    groups=${rows.map((row,y)=>`(y${y} & (${row.map((tex,x)=>`(x${x} & -int(${tex}>0.))`).join("|")}))`).join("\n           |")};
  `;
}

const GLOW_FRAGMENT = `
  precision highp float;
  uniform sampler2D uEmission;
  uniform sampler2D uSourceDepth;
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  uniform vec2 uSourceSize;
  uniform vec2 uNearFar;
  ${TILE_VARYINGS}
  uniform vec3 uSigmaRatios;
  uniform vec3 uWeights;
  uniform vec4 uTapX[${groupCount}];
  uniform float uTapY[${groupCount}];
  uniform vec4 uTapW[${groupCount}];
  ${DEPTH_FUNCTION}
  vec4 sourceAt(vec2 uv) {
    // The padded source bounds are wholly inside the capture crop, so the
    // following test also rejects every sample outside its valid viewport.
    // These bounds enclose every source part with a two-pixel raster/filter
    // margin. Outside them the capture is exactly clear; avoid a texture read
    // for each of the 327 taps as the projected halo grows during close zoom.
    vec2 sourcePixel = uCaptureRect.xy + uv * uSourceSize;
    if (any(lessThan(sourcePixel, uSourceBounds.xy)) ||
        any(greaterThan(sourcePixel, uSourceBounds.zw))) return vec4(0.0);
    return textureLod(uEmission, uv, 0.);
  }

  // A bilinear read at the shared corner of four cells covers the whole
  // 2x2 block. Nine reads cover 6x6 cells, 25 cover 10x10. One cell
  // of slack accounts for the starting position inside the first cell.
  // This mask can only skip empty regions. All visible light is accumulated
  // from the original level-zero color and depth textures, in tap order.
  bool emptyFootprint(float reach,float level,float unit,float wide,out int groups) {
    groups=-1;
    // Include both bilinear half-texels plus a guard against coordinate
    // rounding. All atlas dimensions and cell widths are powers of two.
    if (level < 0.) return false;
    float cell = float(1 << int(level));
    vec2 lo = gl_FragCoord.xy - uCaptureRect - reach - 0.51;
    vec2 corner = (floor(lo/cell)+1.0)*cell;
    vec2 a = corner/uSourceSize, stepUv=cell/uSourceSize;
    const int left[${rowCount+1}] = int[${rowCount+1}](${groupMasks(0,true).join(",")});
    const int right[${rowCount+1}] = int[${rowCount+1}](${groupMasks(0,false).join(",")});
    // Horizontal groups cannot cross a row boundary. The sentinels
    // at either end handle cuts outside the disk.
    const int below[${rowCount+1}] = int[${rowCount+1}](${belowRows.join(",")});
    const int above[${rowCount+1}] = int[${rowCount+1}](${groupRows.map(i=>-1<<i).concat(0).join(",")});
    vec2 seam=corner+cell-(gl_FragCoord.xy-uCaptureRect);
    if(wide>0.) {
      ${occupancyGrid(5)}
    } else {
      ${occupancyGrid(3)}
    }
    return groups==0;
  }
  void main() {
    vec2 fullUv = gl_FragCoord.xy / uFullSize;
    vec2 centerUv = (gl_FragCoord.xy - uCaptureRect.xy) / uSourceSize;
    float destinationDepth = texture2D(uSceneDepth, fullUv).r;
    float coverage = sourceAt(centerUv).a;
    // The final composite discards every halo contribution at an opaque core.
    // Preserve that mask but do not evaluate 327 samples that cannot be shown.
    // If even the nearest conservative source bound lies behind this scene
    // pixel, every tap would fail the unchanged depth test. A generous margin
    // accounts for projected-depth storage and floating-point interpolation.
    float nearestSource = max(uNearFar.x, uSourceNear - max(0.001, uSourceNear * 0.0001));
    bool entirelyBlocked = nearestSource > viewDepth(destinationDepth, uNearFar)
      + max(0.0001, nearestSource * 0.00001);
    if (coverage >= 1.0 || entirelyBlocked) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, coverage);
      return;
    }
    // Every captured mesh is inside its own two-pixel clear border.
    // A clamped lookup on that border has zero coverage, including both
    // bilinear neighbours. Avoid recomputing four projected comparisons
    // and a pixel-space transform for every individual tap.
    vec2 uvMin=uClamp.xy,uvMax=uClamp.zw;
    vec3 spread = vec3(0.0);
    vec2 boundsDistance = max(max(uSourceBounds.xy - gl_FragCoord.xy,
      gl_FragCoord.xy - uSourceBounds.zw), vec2(0.0));
    float boundsDistanceSquared = dot(boundsDistance, boundsDistance);
    vec2 diag=gl_FragCoord.xx+gl_FragCoord.yy*vec2(1.,-1.);
    vec2 gaps=max(uSlopes.xy-diag,diag-uSlopes.zw);
    float diagDistance=max(gaps.x,gaps.y);
    for (int scaleIndex = 0; scaleIndex < 3; scaleIndex++) {
      float radius = uRadius[scaleIndex];
      // A conservative projected source rectangle plus the exact finite
      // kernel support. The two-pixel source margin includes raster/filter edges.
      float support = 3.0 * radius;
      // The kernel support is radial, including near the rectangle corners.
      // Do not run its samples where even the closest source bound is farther
      // away than that support. The kernel itself and its weights are unchanged.
      // The two diagonal axes are unnormalized. Round sqrt(2) up.
      if (boundsDistanceSquared > support * support || diagDistance>1.41422*support+.5) continue;
      float reach = ${extent.toFixed(1)} * radius;
      int groups;
      if (max(boundsDistance.x, boundsDistance.y) > reach + 0.5 || emptyFootprint(reach,uMip[scaleIndex],uUnit[scaleIndex],uWide[scaleIndex],groups)) continue;
      vec2 sigma = radius / uSourceSize;
      // Reject whole rows that cannot hit this subject, before reading
      // any of their color/depth texels. The extra half pixel covers
      // coordinate rounding, even on large or off-axis viewports.
      // The tiny lower bound keeps float-to-int conversion well-defined
      // for subpixel subjects. Keep boundary groups intact so the
      // remaining additions occur in the original order.
      const int firstGroup[${rowCount+1}] = int[${rowCount+1}](${groupRows.join(",")},${groupCount});
      float rowRadius = max(radius, 0.001);
      const int fromLeft[${rowCount+1}] = int[${rowCount+1}](${groupMasks(0,true).join(",")});
      const int fromRight[${rowCount+1}] = int[${rowCount+1}](${groupMasks(0,false).join(",")});
      vec2 low = (uSourceBounds.xy - gl_FragCoord.xy - 0.5) * ${rowStride.toFixed(1)} / rowRadius;
      vec2 high = (uSourceBounds.zw - gl_FragCoord.xy + 0.5) * ${rowStride.toFixed(1)} / rowRadius;
      ivec2 first = ivec2(clamp(ceil(low) + ${zeroRow.toFixed(1)}, 0., ${rowCount.toFixed(1)}));
      ivec2 last = ivec2(clamp(floor(high) + ${(zeroRow+1).toFixed(1)}, 0., ${rowCount.toFixed(1)}));
      int columns = groups & fromLeft[first.x] & fromRight[last.x];
      // A half-pixel of rounding on each axis gives a one-pixel guard
      // on the diagonals. Reject a group only if all four taps miss.
      const int riseLo[${diagonalCount+1}] = int[${diagonalCount+1}](${groupMasks(1,true).join(",")});
      const int riseHi[${diagonalCount+1}] = int[${diagonalCount+1}](${groupMasks(1,false).join(",")});
      const int fallLo[${diagonalCount+1}] = int[${diagonalCount+1}](${groupMasks(-1,true).join(",")});
      const int fallHi[${diagonalCount+1}] = int[${diagonalCount+1}](${groupMasks(-1,false).join(",")});
      vec2 lo=(uSlopes.xy-diag-1.)*${rowStride}./rowRadius;
      vec2 hi=(uSlopes.zw-diag+1.)*${rowStride}./rowRadius;
      ivec2 beginD=ivec2(clamp(ceil(lo)+${diagonalExtent}.,0.,${diagonalCount}.));
      ivec2 endD=ivec2(clamp(floor(hi)+${diagonalExtent+1}.,0.,${diagonalCount}.));
      columns &= riseLo[beginD.x] & riseHi[endD.x] & fallLo[beginD.y] & fallHi[endD.y];
      const int belowRow[${rowCount+1}] = int[${rowCount+1}](${belowRows.join(",")});
      columns &= (-1 << firstGroup[first.y]) & belowRow[last.y];
      // Clear destination depth always passes the occlusion test. Branch
      // once per band so these pixels never issue any source-depth reads.
      // A far object even one depth unit away from clear uses the full path.
      if(destinationDepth>=1.) {
        ${sampleRows(false)}
      } else {
        ${sampleRows(true)}
      }
    }
    gl_FragColor = vec4(spread * uGain, coverage);
  }
`;
const COMPOSITE_FRAGMENT = `
  uniform sampler2D uBase;
  uniform sampler2D uGlow;
  uniform vec2 uBaseOrigin;
  uniform vec2 uFullSize;
  uniform float uKnee;
  uniform float uCeiling;
  varying vec2 vUv;
  vec3 decodeDisplay(vec3 c) {
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
  }
  vec3 encodeDisplay(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055,
      step(vec3(0.0031308), c));
  }
  void main() {
    // This is the actual original display framebuffer, including custom scene
    // shaders. Treat it as encoded data rather than encoding the whole scene
    // again merely because an unrelated animal has registered emission.
    // A fractional DPR can round the viewport one pixel larger than the
    // floored drawing buffer. Address the copy in physical pixels, not vUv.
    vec2 pixelUv = gl_FragCoord.xy / uFullSize;
    vec4 base = texelFetch(uBase, ivec2(gl_FragCoord.xy - uBaseOrigin), 0);
    vec4 glow = texture2D(uGlow, pixelUv);
    float luminance = dot(glow.rgb, vec3(0.2126, 0.7152, 0.0722));
    if (luminance > uKnee) {
      float limited = uKnee + (uCeiling - uKnee) * (1.0 - exp(-(luminance - uKnee) / (uCeiling - uKnee)));
      glow.rgb *= limited / luminance;
    }
    // Alpha stores the maximum crisp-core coverage, not halo opacity.
    // Opaque source pixels remain exactly the baseline core, including detail.
    vec3 exterior = glow.rgb * (1.0 - clamp(glow.a, 0.0, 1.0));
    if (max(exterior.r, max(exterior.g, exterior.b)) <= 0.0) {
      gl_FragColor = base;
      return;
    }
    gl_FragColor = vec4(encodeDisplay(decodeDisplay(base.rgb) + exterior), base.a);
  }
`;

type CaptureBatch=THREE.InstancedMesh<THREE.BufferGeometry,THREE.MeshBasicMaterial> & {colorsChanged?:boolean};
type CapturedPart = {source: DreamSourcePart; visible:boolean} & (
  | {batch:CaptureBatch}
  | {batch?:undefined; tile: THREE.Vector4; proxy: THREE.Mesh; material: THREE.MeshBasicMaterial}
);
type CaptureMaterial = { tile:THREE.Vector4; material: THREE.MeshBasicMaterial; uniforms?: Record<string, THREE.IUniform> };
type Subject = {
  root: THREE.Group; runtime: DreamEmissionRuntime; scene?: THREE.Scene; parts: CapturedPart[];
  captureRect: THREE.Vector4; slopes:THREE.Vector4; sourceBounds: THREE.Vector4; nearestDepth: number; reference:number; maskLimit:number;
};
type SourceTarget = {
  target: THREE.WebGLRenderTarget; used: boolean; lastUsed: number;
};
// Quantize only the storage for the display copy, never the drawing scale.
// A half-step of slack before shrinking avoids reallocating as a ship bobs.
function copyExtent(needed:number,current:number,limit:number) {
  const step=Math.ceil(limit/4);
  if(current>=needed && current<=limit && current-needed<step*1.5)return current;
  return Math.min(limit,Math.ceil(needed/step)*step);
}
export type DreamGlowStatus = "off" | "sampled-radial-native-color" | "core-only-capability" | "core-only-budget" | "partial-core-only-budget";

function renderTarget(
  depth: boolean,
  samples: number,
  type: THREE.TextureDataType = THREE.HalfFloatType,
  packedDepth = false,
): THREE.WebGLRenderTarget {
  const target = new THREE.WebGLRenderTarget(1, 1, {
    type, format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    depthBuffer: depth, stencilBuffer: packedDepth, samples,
  });
  target.texture.colorSpace = THREE.LinearSRGBColorSpace;
  target.texture.generateMipmaps = false;
  if (depth) {
    target.depthTexture = packedDepth
      ? new THREE.DepthTexture(1, 1, THREE.UnsignedInt248Type, undefined, undefined, undefined,
          undefined, undefined, undefined, THREE.DepthStencilFormat)
      : new THREE.DepthTexture(1, 1, THREE.UnsignedIntType);
    target.depthTexture.minFilter = THREE.NearestFilter;
    target.depthTexture.magFilter = THREE.NearestFilter;
  }
  return target;
}

/** Explicit scene postprocess. Every source is a registered, authorized group
 * returned by buildSceneContents; undisclosed simulation objects are not read.
 * Bounded source targets are cropped/padded in unclipped screen coordinates.
 * Captures are accumulated in batches, avoiding full-frame target switches for
 * every small source. The source-pixel budget equals the former maximum single
 * source allocation; larger workloads use multiple batches, not fewer entities.
 */
export class DreamGlowRenderer {
  status: DreamGlowStatus = "off";
  renderedSubjects = 0;
  skippedForBudget = 0;
  private readonly subjects: Subject[];
  private readonly captureMaterials: CaptureMaterial[] = [];
  private captureMaterialCount = 0;
  private readonly base: THREE.WebGLRenderTarget;
  private readonly emission: THREE.WebGLRenderTarget;
  private readonly accumulation: THREE.WebGLRenderTarget;
  private displayBase = new THREE.FramebufferTexture(1, 1);
  private readonly triangle: THREE.BufferGeometry;
  private readonly screenScene = new THREE.Scene();
  private readonly screenCamera = new THREE.Camera();
  private readonly captureScene = new THREE.Scene();
  private readonly batches:CaptureBatch[]=[];
  private readonly pageScene = new THREE.Scene();
  private readonly quads = new THREE.InstancedBufferGeometry();
  private readonly bounds = new THREE.InstancedBufferAttribute(new Float32Array(PAGE_CAPACITY*4),4);
  private readonly tileData = new THREE.InstancedBufferAttribute(new Float32Array(PAGE_CAPACITY*4),4);
  private readonly light = new THREE.InstancedBufferAttribute(new Float32Array(PAGE_CAPACITY*3),3);
  private readonly slopes=new THREE.InstancedBufferAttribute(new Float32Array(PAGE_CAPACITY*4),4);
  private readonly streams=[this.bounds,this.tileData,this.light,this.slopes];
  private readonly ranges=new WeakMap<THREE.BufferAttribute,{start:number;count:number}>();

  private upload(attribute:THREE.BufferAttribute,count:number) {
    attribute.clearUpdateRanges();
    if(count<attribute.count) {
      let range=this.ranges.get(attribute);
      if(!range) {range={start:0,count:0};this.ranges.set(attribute,range);}
      range.count=count*attribute.itemSize;
      attribute.updateRanges.push(range);
    }
    attribute.needsUpdate=true;
  }
  private readonly screenMesh: THREE.Mesh;
  private readonly glowMaterial: THREE.ShaderMaterial;
  private readonly compositeMaterial: THREE.ShaderMaterial;
  private readonly supported: boolean;
  private readonly fullSize = new THREE.Vector2();
  private readonly sourceSize = new THREE.Vector2(1, 1);
  private readonly nearFar = new THREE.Vector2();
  private readonly captureRect = new THREE.Vector4();
  private readonly point = new THREE.Vector3();
  private readonly partProjection = new THREE.Matrix4();
  private readonly center = new THREE.Vector3();
  private readonly worldScale = new THREE.Vector3();
  private readonly referenceSize = new THREE.Vector3();
  private readonly worldBox = new THREE.Box3();
  private readonly scratchBox = new THREE.Box3();
  private readonly previousViewport = new THREE.Vector4();
  private readonly previousScissor = new THREE.Vector4();
  private readonly previousClearColor = new THREE.Color();
  private readonly copyOrigin = new THREE.Vector2();
  private readonly screenArea = new THREE.Vector4();
  private readonly displayCut = new THREE.Vector4();
  private readonly hull=glowHullScratch();
  private readonly referencePoints: THREE.Vector2[] = Array.from({ length: 8 }, () => new THREE.Vector2());
  private disposed = false;
  private readonly depths = [THREE.FrontSide,THREE.BackSide,THREE.DoubleSide].map(side=>
    new THREE.MeshDepthMaterial({side,colorWrite:false}));
  private readonly hidden = new THREE.MeshBasicMaterial({visible:false});
  private readonly depthSwaps: {mesh:THREE.Mesh|THREE.Points|THREE.Line;original:THREE.Material;depth:THREE.Material}[]=[];
  private depthScene:THREE.Scene|null=null;
  // The ocean supplies its own depth shader for its streamed wave heights.
  // Keep winding and MSAA coverage without running the full lighting pass.
  private prepareDepth(scene:THREE.Scene) {
    if(this.depthScene!==scene) {
      this.depthScene=scene;
      this.depthSwaps.length=0;
      scene.traverse(mesh=>{
        if(!(mesh instanceof THREE.Mesh || mesh instanceof THREE.Points || mesh instanceof THREE.Line))return;
        const original=mesh.material;
        if(Array.isArray(original) || !mesh.layers.mask) return;
        if(!original.depthWrite || !original.depthTest) {
          this.depthSwaps.push({mesh,original,depth:this.hidden});
        } else if(mesh instanceof THREE.Mesh && original.visible && !original.alphaTest && !original.alphaHash &&
          !original.polygonOffset && (original instanceof THREE.MeshBasicMaterial || original instanceof THREE.MeshStandardMaterial) &&
          !("displacementMap" in original && original.displacementMap)) {
          const ocean = mesh.name === "low-poly-water";
          const custom = ocean ? mesh.customDepthMaterial : vesselGlowDepth(original);
          if (custom || ocean || original.onBeforeCompile === THREE.Material.prototype.onBeforeCompile)
            this.depthSwaps.push({mesh,original,depth:custom ?? this.depths[original.side]});
        }
      });
    }
    for(const {mesh,depth,original} of this.depthSwaps) mesh.material=original.visible?depth:this.hidden;
  }
  private displayCopyVerified = false;
  private displayCopyFailed = false;
  private displayResolve: "untried" | "supported" | "unsupported" = "untried";
  private readonly sourceTargets: SourceTarget[] = [];
  private readonly pendingSources: Subject[] = [];
  private sourceTargetPixels = 0;
  private sourceUseSerial = 0;

  constructor(private readonly renderer: THREE.WebGLRenderer, roots: readonly THREE.Group[]) {
    // RGBA storage is required by the display-copy path on WebKit. An
    // externally supplied opaque context must retain its native scene instead.
    this.supported = renderer.extensions.has("EXT_color_buffer_float")
      && renderer.getContext().getContextAttributes()?.alpha === true;
    const samples = Math.min(4, renderer.capabilities.maxSamples);
    // The display resolve uses the encoded bytes and the original depth.
    // The compatibility path uses this same target for MSAA depth alone.
    // Explicit D24S8 on both sides of the display blit. An implicit D24
    // default buffer may actually use packed storage in ANGLE. Resolving
    // that into a D24-only texture fails even when DEPTH_BITS agrees.
    const packed = renderer.getContext().getContextAttributes()?.stencil === true;
    this.base = renderTarget(true, samples, THREE.UnsignedByteType, packed);
    this.emission = renderTarget(true, samples);
    this.accumulation = renderTarget(false, 0);
    this.displayBase.colorSpace = THREE.NoColorSpace;
    this.triangle = new THREE.BufferGeometry();
    this.triangle.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.glowMaterial = new THREE.ShaderMaterial({
      vertexShader: TILE_VERTEX, fragmentShader: GLOW_FRAGMENT,
      uniforms: {
        uEmission: { value: this.emission.texture }, uSourceDepth: { value: this.emission.depthTexture },
        uSceneDepth: { value: this.base.depthTexture }, uFullSize: { value: this.fullSize },
        uSourceSize: { value: this.sourceSize }, uNearFar: { value: this.nearFar },
        uSigmaRatios: { value: new THREE.Vector3().fromArray(DREAM_GLOW_MODEL.sigmaRatios) },
        uWeights: { value: new THREE.Vector3().fromArray(DREAM_GLOW_MODEL.weights) },
        uTapX: {value:offsetsX},
        uTapY: {value:offsetsY},
        uTapW: {value:weights},
      },
      depthTest: false, depthWrite: false, transparent: true, toneMapped: false,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      blendEquation: THREE.AddEquation,
      blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor, blendEquationAlpha: THREE.MaxEquation,
    });
    this.compositeMaterial = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERTEX, fragmentShader: COMPOSITE_FRAGMENT,
      uniforms: {
        uBase: { value: this.displayBase }, uGlow: { value: this.accumulation.texture },
        uBaseOrigin: { value: this.copyOrigin },
        uFullSize: { value: this.fullSize },
        uKnee: { value: DREAM_GLOW_MODEL.luminanceKnee }, uCeiling: { value: DREAM_GLOW_MODEL.luminanceCeiling },
      },
      depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false,
    });
    this.quads.setAttribute("position", new THREE.Float32BufferAttribute([0,0,0, 1,0,0, 1,1,0, 0,1,0],3));
    this.quads.setIndex([0,1,2,0,2,3]);
    this.quads.setAttribute("tileBounds",this.bounds.setUsage(THREE.DynamicDrawUsage));
    this.quads.setAttribute("tileData",this.tileData.setUsage(THREE.DynamicDrawUsage));
    this.quads.setAttribute("tileLight",this.light.setUsage(THREE.DynamicDrawUsage));
    this.quads.setAttribute("tileSlopes",this.slopes.setUsage(THREE.DynamicDrawUsage));
    const page=new THREE.Mesh(this.quads,this.glowMaterial);
    page.frustumCulled=false;
    this.pageScene.add(page);
    this.screenMesh = new THREE.Mesh(this.triangle, this.compositeMaterial);
    this.screenMesh.frustumCulled = false;
    this.screenScene.add(this.screenMesh);
    // All three passes use identity roots. Capture proxies receive their
    // final world matrices directly, and the remaining meshes never move.
    this.captureScene.matrixWorldAutoUpdate=false;
    this.pageScene.matrixWorldAutoUpdate=false;
    this.screenScene.matrixWorldAutoUpdate=false;
    this.subjects = [];
    this.setSubjects(roots);
  }

  /** Keep framebuffer allocations and the compiled full-screen programs while
   * the current view changes. Only the scene-owned source registrations change.
   */
  setSubjects(roots: readonly THREE.Group[]): void {
    if (this.disposed) throw new Error("DreamGlowRenderer has been disposed");
    this.clearSubjects();
    // Decide which sources share a draw before building any proxies.
    // On a fleet change, a repeated hull needs one material and one mesh
    // for the entire batch. Avoid constructing and detaching a second copy
    // of every hull and retaining all of its unused material state.
    const compatible=new Map<string,{subject:Subject; source:DreamSourcePart}[]>();
    const batched=new Set<DreamSourcePart>();
    for (const root of new Set(roots)) {
      const runtime = root.userData.dreamEmission as DreamEmissionRuntime | undefined;
      if (!runtime?.profile.enabled) continue;
      const subject:Subject = {root, runtime, parts:[], captureRect:new THREE.Vector4(),
        sourceBounds:new THREE.Vector4(), slopes:new THREE.Vector4(), nearestDepth:0, reference:0, maskLimit:-1};
      this.subjects.push(subject);
      for (const source of runtime.parts) {
        const m=source.material;
        if(m.map || m.alphaMap || m.alphaTest) continue;
        const key=[source.mesh.geometry.id,m.side,+m.vertexColors,+m.fog].join("/");
        const group=compatible.get(key);
        if(group) {
          if(group.length===1) batched.add(group[0].source);
          batched.add(source);
          group.push({subject,source});
        } else compatible.set(key,[{subject,source}]);
      }
    }
    // Keep original draw order, including individual textured parts
    // preceding instanced ones. Completely instanced subjects have no
    // standalone scene to toggle during the capture or clear on teardown.
    for(const subject of this.subjects) for(const source of subject.runtime.parts) {
      if(batched.has(source))continue;
      if(!subject.scene) {
        subject.scene = new THREE.Scene();
        subject.scene.visible=false;
        this.captureScene.add(subject.scene);
      }
      const {material,tile} = this.acquireCaptureMaterial(source);
      const proxy = new THREE.Mesh(source.mesh.geometry, material);
      proxy.matrixAutoUpdate = false;
      proxy.frustumCulled = false;
      subject.scene.add(proxy);
      subject.parts.push({source, visible:false, proxy, material, tile});
    }
    for(const parts of compatible.values()) {
      if(parts.length<2)continue;
      const first=parts[0].source;
      const {material}=this.acquireCaptureMaterial(first);
      const batch=new THREE.InstancedMesh(first.mesh.geometry,material,parts.length);
      material.color.setRGB(1,1,1);
      material.opacity=1;
      batch.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(parts.length*3),3).setUsage(THREE.DynamicDrawUsage);
      batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      batch.frustumCulled=false;
      batch.boundingSphere=new THREE.Sphere();
      batch.count=0;
      this.captureScene.add(batch);
      this.batches.push(batch);
      for(const {subject,source} of parts) subject.parts.push({source,visible:false,batch});
    }
  }

  private acquireCaptureMaterial(source: DreamSourcePart): CaptureMaterial {
    let entry = this.captureMaterials[this.captureMaterialCount++];
    if (!entry) {
      const material = new THREE.MeshBasicMaterial({
        transparent: true, blending: THREE.NoBlending, depthWrite: true, toneMapped: false,
      });
      entry = { material, tile:new THREE.Vector4() };
      this.captureMaterials.push(entry);
      const retained = entry;
      material.onBeforeCompile = (shader) => {
        retained.uniforms = shader.uniforms;
        shader.uniforms.uSceneDepth = { value: this.base.depthTexture };
        shader.uniforms.uFullSize = { value: this.fullSize };
        shader.uniforms.uCaptureRect = { value: retained.tile };
        shader.uniforms.uPageSize = { value: this.sourceSize };
        // Transform only XY in clip space. Keep the displayed projection,
        // off-axis framing, depth, and fog unchanged in every atlas tile.
        shader.vertexShader = shader.vertexShader?.replace("#include <common>",
          `#include <common>\nuniform vec2 uFullSize, uPageSize; uniform vec4 uCaptureRect; flat varying vec3 vTile;`)
          .replace("#include <project_vertex>", `
            #ifdef USE_INSTANCING
              // The last row of an affine matrix is always (0,0,0,1).
              // Decode per-tile XY and opacity and restore homogeneous W.
              vTile=vec3(instanceMatrix[0].w,instanceMatrix[1].w,instanceMatrix[2].w);
              vec4 mvPosition=modelViewMatrix*vec4((instanceMatrix*vec4(transformed,1.)).xyz,1.);
              gl_Position=projectionMatrix*mvPosition;
            #else
              vTile=vec3(uCaptureRect.xy,1.);
              #include <project_vertex>
            #endif
            vec2 screen = (gl_Position.xy + gl_Position.w) * (0.5 * uFullSize);
            gl_Position.xy = (screen - vTile.xy * gl_Position.w) *
              (2.0 / uPageSize) - gl_Position.w;`);
        shader.uniforms.uNearFar = { value: this.nearFar };
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", `#include <common>\n${CAPTURE_DECLARATIONS}`)
          .replace("#include <fog_fragment>", CAPTURE_FOG)
          .replace("#include <opaque_fragment>", `#include <opaque_fragment>\n${CAPTURE_OUTPUT}`);
      };
      material.customProgramCacheKey = () => "ndcg-atlas-source-v2";
    }
    const { material } = entry;
    const native = source.material;
    material.color.copy(native.color);
    material.map = native.map;
    material.alphaMap = native.alphaMap;
    material.alphaTest = native.alphaTest;
    material.opacity = native.opacity;
    material.vertexColors = native.vertexColors;
    material.side = native.side;
    material.fog = native.fog;
    // Re-evaluate feature defines for the incoming source. Three retains the
    // compiled programs owned by this material, including recurring variants.
    // Disposing every capture material on a view change instead released their
    // last program references and forced synchronous driver recompilation.
    material.needsUpdate = true;
    return entry;
  }

  private projectedReference(subject: Subject, camera: THREE.PerspectiveCamera): number {
    const { root, runtime } = subject;
    this.center.copy(runtime.referenceSphere.center).applyMatrix4(root.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    this.worldScale.setFromMatrixScale(root.matrixWorld);
    const maximumScale = Math.max(Math.abs(this.worldScale.x), Math.abs(this.worldScale.y), Math.abs(this.worldScale.z));
    const sphereDiameterWorld = runtime.referenceSphere.radius * 2 * maximumScale;
    const sphereReference = projectedGlowReference(sphereDiameterWorld, -this.center.z, camera.projectionMatrix.elements[5], this.fullSize.y);
    if (!sphereReference) return 0;

    runtime.referenceBox.getSize(this.referenceSize);
    const worldSizeX = Math.abs(this.referenceSize.x * this.worldScale.x);
    const worldSizeY = Math.abs(this.referenceSize.y * this.worldScale.y);
    const worldSizeZ = Math.abs(this.referenceSize.z * this.worldScale.z);
    for (let corner = 0; corner < 8; corner++) {
      this.point.set(
        corner & 1 ? runtime.referenceBox.max.x : runtime.referenceBox.min.x,
        corner & 2 ? runtime.referenceBox.max.y : runtime.referenceBox.min.y,
        corner & 4 ? runtime.referenceBox.max.z : runtime.referenceBox.min.z,
      ).applyMatrix4(root.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      // Do not invent a projected footprint for a source crossing the near
      // plane. Degrade this subject instead of clipping its reference scale.
      if (-this.point.z <= camera.near) return 0;
      this.point.applyMatrix4(camera.projectionMatrix);
      this.referencePoints[corner].set(
        (this.point.x * 0.5 + 0.5) * this.fullSize.x,
        (this.point.y * 0.5 + 0.5) * this.fullSize.y,
      );
    }
    const projectedArea = projectedConvexHullArea(this.referencePoints,this.hull);
    return viewConditionedGlowReference(
      sphereReference,
      projectedArea,
      worldSizeX,
      worldSizeY,
      worldSizeZ,
      sphereDiameterWorld,
    );
  }

  private prepareSubject(subject: Subject, camera: THREE.PerspectiveCamera): number {
    const root = subject.root;
    if (!dreamSourceVisible(root)) return 0;
    this.worldBox.makeEmpty();
    let count = 0;
    // A single covered MSAA sample (out of at most four) at opacity 0.5
    // contributes >= 0.5 / (4 * 4^4 * 4) to the coarsest corner query.
    // That exceeds the smallest normal half float. For unknown texel or
    // vertex alpha and fainter parts, keep the original unmasked path.
    subject.maskLimit = 4;
    for (const part of subject.parts) {
      const native = part.source.material;
      part.visible = dreamSourceVisible(part.source.mesh) && native.visible && native.opacity > 0;
      if (!part.batch) part.proxy.visible=part.visible;
      if (!part.visible) continue;
      if (native.opacity < .5 || native.map || native.alphaMap ||
          (native.vertexColors && part.source.mesh.geometry.getAttribute("color")?.itemSize === 4)) {
        subject.maskLimit = -1;
      }
      count++;
      if(!part.batch) {
        part.proxy.matrixWorld.copy(part.source.mesh.matrixWorld);
        part.material.color.copy(native.color);
        part.material.opacity = native.opacity;
      }
      if (part.source.mesh.geometry.boundingBox) {
        this.scratchBox.copy(part.source.mesh.geometry.boundingBox).applyMatrix4(part.source.mesh.matrixWorld);
        this.worldBox.union(this.scratchBox);
      }
    }
    if (!count || this.worldBox.isEmpty()) return 0;
    const reference = this.projectedReference(subject, camera);
    if (!Number.isFinite(reference) || reference <= 0) return 0;
    let left = Infinity; let right = -Infinity; let bottom = Infinity; let top = -Infinity;
    let nearestDepth = Infinity;
    for (let corner = 0; corner < 8; corner++) {
      this.point.set(corner & 1 ? this.worldBox.max.x : this.worldBox.min.x,
        corner & 2 ? this.worldBox.max.y : this.worldBox.min.y,
        corner & 4 ? this.worldBox.max.z : this.worldBox.min.z).applyMatrix4(camera.matrixWorldInverse);
      // A near-plane intersection cannot be safely projected to a finite crop.
      if (-this.point.z <= camera.near) { this.skippedForBudget++; return 0; }
      nearestDepth = Math.min(nearestDepth, -this.point.z);
      this.point.applyMatrix4(camera.projectionMatrix);
      const x = (this.point.x * 0.5 + 0.5) * this.fullSize.x;
      const y = (this.point.y * 0.5 + 0.5) * this.fullSize.y;
      left = Math.min(left, x); right = Math.max(right, x);
      bottom = Math.min(bottom, y); top = Math.max(top, y);
    }
    const padding = DREAM_GLOW_MODEL.supportSigmas * DREAM_GLOW_MODEL.sigmaRatios[2] * reference + 2;
    left = Math.floor(left - padding); bottom = Math.floor(bottom - padding);
    right = Math.ceil(right + padding); top = Math.ceil(top + padding);
    if (right <= 0 || top <= 0 || left >= this.fullSize.x || bottom >= this.fullSize.y) return 0;
    const width = right - left; const height = top - bottom;
    const maximum = Math.min(DREAM_EMISSION_LIMITS.maxSourceTextureSize, this.renderer.capabilities.maxTextureSize);
    if (width > maximum || height > maximum) { this.skippedForBudget++; return 0; }
    this.captureRect.set(left, bottom, width, height);
    subject.captureRect.copy(this.captureRect);
    // Keep the original capture projection and MSAA samples bit-for-bit.
    // Only narrow the convolution domain: projecting a rotated world AABB
    // again can cover several times the true area of a slender submarine.
    // Every corner of the enclosing world box passed the near-plane check,
    // so the perspective extrema of each part lie at its own box corners.
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    let minRise=Infinity,maxRise=-Infinity,minFall=Infinity,maxFall=-Infinity;
    for (const { source, visible } of subject.parts) {
      if (!visible) continue;
      const box = source.mesh.geometry.boundingBox;
      if (!box) continue;
      this.partProjection.multiplyMatrices(camera.matrixWorldInverse, source.mesh.matrixWorld)
        .premultiply(camera.projectionMatrix);
      for (let corner = 0; corner < 8; corner++) {
        this.point.set(corner & 1 ? box.max.x : box.min.x,
          corner & 2 ? box.max.y : box.min.y,
          corner & 4 ? box.max.z : box.min.z).applyMatrix4(this.partProjection);
        const x=(this.point.x*.5+.5)*this.fullSize.x,y=(this.point.y*.5+.5)*this.fullSize.y;
        minRise=Math.min(minRise,x+y);maxRise=Math.max(maxRise,x+y);
        minFall=Math.min(minFall,x-y);maxFall=Math.max(maxFall,x-y);
        minX = Math.min(minX, this.point.x); maxX = Math.max(maxX, this.point.x);
        minY = Math.min(minY, this.point.y); maxY = Math.max(maxY, this.point.y);
      }
    }
    subject.sourceBounds.set(
      (minX * .5 + .5) * this.fullSize.x - 2, (minY * .5 + .5) * this.fullSize.y - 2,
      (maxX * .5 + .5) * this.fullSize.x + 2, (maxY * .5 + .5) * this.fullSize.y + 2,
    );
    // Retain both two-pixel filter margins on x+y and x-y.
    subject.slopes.set(minRise-4,minFall-4,maxRise+4,maxFall+4);
    subject.nearestDepth = nearestDepth;
    return reference;
  }

  /** Reuse exact-sized power-of-two targets, not the largest previous crop for
   * every subsequent tiny emitter. Unused entries are evicted before exceeding
   * the same pixel ceiling as the former single 2048-by-2048 source target.
   * A full batch returns null: the caller flushes it and retries without dropping
   * or weakening the incoming source.
   */
  private acquireSourceTarget(width: number, height: number): SourceTarget | null {
    const pixels = width * height;
    const maximum = DREAM_EMISSION_LIMITS.maxSourceTextureSize ** 2;
    if (pixels > maximum) return null;
    for (const reusable of this.sourceTargets) {
      if(reusable.used || reusable.target.width!==width || reusable.target.height!==height)continue;
      reusable.used = true;
      reusable.lastUsed = ++this.sourceUseSerial;
      return reusable;
    }
    while (this.sourceTargetPixels + pixels > maximum) {
      let oldest = -1;
      for (let index = 0; index < this.sourceTargets.length; index++) {
        const entry = this.sourceTargets[index];
        if (!entry.used && (oldest < 0 || entry.lastUsed < this.sourceTargets[oldest].lastUsed)) oldest = index;
      }
      if (oldest < 0) return null;
      const [removed] = this.sourceTargets.splice(oldest, 1);
      this.sourceTargetPixels -= removed.target.width * removed.target.height;
      removed.target.dispose();
    }
    const target = renderTarget(true, this.emission.samples);
    if (Math.max(width,height) <= 512) {
      target.texture.generateMipmaps = true;
      target.texture.minFilter = THREE.LinearMipmapNearestFilter;
    }
    target.setSize(width, height);
    const entry: SourceTarget = {
      target, used: true, lastUsed: ++this.sourceUseSerial,
    };
    this.sourceTargets.push(entry);
    this.sourceTargetPixels += pixels;
    return entry;
  }

  // One shelf-packed page, one MSAA resolve and one instanced convolution
  // draw. No resampling, kernel truncation or source sharing between tiles.
  private flushPage(camera:THREE.PerspectiveCamera, width:number, height:number) {
    const count=this.pendingSources.length;
    if(!count) return;
    const entry=this.acquireSourceTarget(width,height);
    if(!entry) throw new Error("Validated glow atlas exceeds allocation ceiling");
    const renderer=this.renderer;
    this.sourceSize.set(width,height);
    for(const batch of this.batches) {
      batch.count=0;
      batch.colorsChanged=false;
    }
    for(let i=0;i<count;i++) {
      const subject=this.pendingSources[i];
      this.tileData.setW(i,entry.target.texture.generateMipmaps ? subject.maskLimit : -1);
      const x=this.tileData.getX(i),y=this.tileData.getY(i);
      if(subject.scene) subject.scene.visible=true;
      for(const part of subject.parts) {
        if(!part.visible) continue;
        const batch=part.batch;
        if(!batch) {part.tile.set(x,y,width,height);continue;}
        const slot=batch.count++;
        batch.setMatrixAt(slot,part.source.mesh.matrixWorld);
        const stream=batch.instanceMatrix.array;
        stream[slot*16+3]=x;
        stream[slot*16+7]=y;
        stream[slot*16+11]=part.source.material.opacity;
        // Shared hull pigments are usually constant, even as their
        // transforms and atlas positions change. Compare the active slot
        // after packing so removals and page changes cannot leave stale RGB.
        const color=part.source.material.color;
        const colors=batch.instanceColor!;
        if(colors.getX(slot)!==Math.fround(color.r) || colors.getY(slot)!==Math.fround(color.g)
          || colors.getZ(slot)!==Math.fround(color.b)) {
          colors.setXYZ(slot,color.r,color.g,color.b);
          batch.colorsChanged=true;
        }
      }
    }
    for(const batch of this.batches) {
      batch.visible=batch.count>0;
      if(!batch.visible) continue;
      this.upload(batch.instanceMatrix,batch.count);
      if(batch.colorsChanged)this.upload(batch.instanceColor!,batch.count);
    }
    try {
      renderer.setRenderTarget(entry.target);
      renderer.autoClear=true;
      renderer.render(this.captureScene,camera);
      renderer.autoClear=false;
      renderer.setRenderTarget(this.accumulation);
      // Open the accumulation pass only when the first tile page is
      // ready. A separate clear pass forces a tile store and reload.
      if(this.renderedSubjects===0)renderer.clear(true,false,false);
      this.glowMaterial.uniforms.uEmission.value=entry.target.texture;
      this.glowMaterial.uniforms.uSourceDepth.value=entry.target.depthTexture;
      this.quads.instanceCount=count;
      for(const attribute of this.streams) this.upload(attribute,count);
      renderer.render(this.pageScene,this.screenCamera);
      this.renderedSubjects+=count;
    } finally {
      for(const subject of this.pendingSources) if(subject.scene) subject.scene.visible=false;
      this.pendingSources.length=0;
      entry.used=false;
    }
  }

  private drawPages(scene:THREE.Scene,camera:THREE.PerspectiveCamera) {
    this.captureScene.fog=scene.fog;
    let x=0,y=0,rowHeight=0,usedWidth=0;
    const limit=Math.min(512,this.renderer.capabilities.maxTextureSize);
    for(const subject of this.subjects) {
      const reference=scene.matrixWorldAutoUpdate ? this.prepareSubject(subject,camera) : subject.reference;
      if(!reference) continue;
      const b=subject.sourceBounds;
      // The bounds already include two pixels on each side. A spare texel
      // protects bilinear taps exactly at a tile edge from the next animal.
      const left=Math.max(subject.captureRect.x,Math.floor(b.x)-1);
      const bottom=Math.max(subject.captureRect.y,Math.floor(b.y)-1);
      const w=Math.min(subject.captureRect.x+subject.captureRect.z,Math.ceil(b.z)+1)-left;
      const h=Math.min(subject.captureRect.y+subject.captureRect.w,Math.ceil(b.w)+1)-bottom;
      if(x+w>limit) {y+=rowHeight;x=0;rowHeight=0;}
      const i=this.pendingSources.length;
      if(i && (i>=PAGE_CAPACITY || y+h>limit || w>limit || usedWidth>limit)) {
        this.flushPage(camera,THREE.MathUtils.ceilPowerOfTwo(usedWidth),THREE.MathUtils.ceilPowerOfTwo(y+rowHeight));
        x=y=rowHeight=usedWidth=0;
      }
      const slot=this.pendingSources.length;
      const reach=DREAM_GLOW_MODEL.supportSigmas*DREAM_GLOW_MODEL.sigmaRatios[2]*reference;
      subject.slopes.toArray(this.slopes.array,slot*4);
      this.bounds.setXYZW(slot,b.x,b.y,b.z,b.w);
      this.tileData.setXYZW(slot,left-x,bottom-y,reach,0);
      this.light.setXYZ(slot,reference,subject.runtime.profile.haloStrength*subject.runtime.haloFactor,subject.nearestDepth);
      this.pendingSources.push(subject);
      x+=w;
      rowHeight=Math.max(rowHeight,h);
      usedWidth=Math.max(usedWidth,x);
    }
    this.flushPage(camera,THREE.MathUtils.ceilPowerOfTwo(usedWidth),THREE.MathUtils.ceilPowerOfTwo(y+rowHeight));
  }

  private setBaseSamples(samples:number) {
    if(this.base.samples===samples)return;
    this.base.dispose();
    this.base.samples=samples;
  }

  /** Render the original scene once, including custom display shaders,
   * water displacement, depth writers and chart paint. One hardware
   * resolve obtains both the actual MSAA depth and the encoded colors,
   * with no resampling. Returns whether the display was drawn, even if
   * the first resolve fails and we need the separate depth pass below.
   */
  private resolveDisplay(scene:THREE.Scene,camera:THREE.PerspectiveCamera) {
    if(this.displayResolve==="unsupported")return false;
    const renderer=this.renderer,gl=renderer.getContext();
    // Query the default framebuffer only once per context. Preserve the
    // dedicated depth pass on lower precision or differently sampled paths.
    if(!("blitFramebuffer" in gl) || (this.displayResolve==="untried" &&
        (gl.getParameter(gl.SAMPLES)!==Math.min(4,renderer.capabilities.maxSamples)
        || gl.getParameter(gl.DEPTH_BITS)!==24))) {
      this.displayResolve="unsupported";
      return false;
    }
    renderer.render(scene,camera);
    this.setBaseSamples(0);
    const area=this.screenArea;
    const x=area.x,y=area.y,r=x+area.z,t=y+area.w;
    renderer.setRenderTarget(this.base);
    try {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);
      gl.blitFramebuffer(x,y,r,t,x,y,r,t,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);
    } finally {
      // Rebind both framebuffer targets through Three after the raw read.
      renderer.setRenderTarget(null);
    }
    if(this.displayResolve==="untried"){
      this.displayResolve=gl.getError()===gl.NO_ERROR?"supported":"unsupported";
    }
    return true;
  }

  /** Legacy copy for contexts without a matching depth resolve. */
  private copyDisplay() {
    const area=this.screenArea,width=this.fullSize.x,height=this.fullSize.y;
    const copyWidth=copyExtent(area.z,this.displayBase.image.width,width);
    const copyHeight=copyExtent(area.w,this.displayBase.image.height,height);
    this.copyOrigin.set(Math.min(area.x,width-copyWidth),Math.min(area.y,height-copyHeight));
    if (this.displayBase.image.width !== copyWidth || this.displayBase.image.height !== copyHeight) {
      this.displayBase.dispose();
      this.displayBase = new THREE.FramebufferTexture(copyWidth,copyHeight);
      this.displayBase.colorSpace = THREE.NoColorSpace;
      this.displayCopyVerified = false;
    }
    this.compositeMaterial.uniforms.uBase.value = this.displayBase;
    this.renderer.copyFramebufferToTexture(this.displayBase, this.copyOrigin);
    // Validate each new snapshot allocation once. On failure keep the
    // just-rendered lit scene instead of covering it with an empty texture.
    if (!this.displayCopyVerified) {
      const context = this.renderer.getContext();
      if (context.getError() !== context.NO_ERROR) {
        this.displayCopyFailed = true;
        this.status = "core-only-capability";
        return false;
      }
      this.displayCopyVerified = true;
    }
    return true;
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, nonDepthWritingStars?: THREE.Group): void {
    if (this.disposed) throw new Error("DreamGlowRenderer has been disposed");
    const renderer = this.renderer;
    this.renderedSubjects = 0;
    this.skippedForBudget = 0;
    renderer.getDrawingBufferSize(this.fullSize);
    if (this.fullSize.x < 1 || this.fullSize.y < 1) { this.status = "off"; return; }
    const supportedOutput = renderer.getRenderTarget() === null && renderer.outputColorSpace === THREE.SRGBColorSpace;
    if (!this.subjects.length || !this.supported || this.displayCopyFailed || !supportedOutput || this.fullSize.x * this.fullSize.y > DREAM_EMISSION_LIMITS.maxBufferPixels) {
      this.status = !this.subjects.length ? "off" : !this.supported || this.displayCopyFailed || !supportedOutput ? "core-only-capability" : "core-only-budget";
      renderer.render(scene, camera);
      return;
    }
    // The game publishes a single complete pose before the depth and
    // display passes. Project it now so an empty crop (e.g. a macro dive
    // away from the fleet) costs one display draw, without allocating,
    // clearing or resolving a full-size depth and accumulation target.
    // Other callers can still let Three update matrices at render time.
    const width=this.fullSize.x,height=this.fullSize.y;
    const area=this.screenArea.set(0,0,width,height);
    if(!scene.matrixWorldAutoUpdate) {
      let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
      for(const subject of this.subjects) {
        subject.reference=this.prepareSubject(subject,camera);
        if(!subject.reference)continue;
        // Same maximum support as TILE_VERTEX, rounded outwards. Include
        // two more pixels for float32 conversion and rasterization.
        const b=subject.sourceBounds;
        const pad=DREAM_GLOW_MODEL.supportSigmas*DREAM_GLOW_MODEL.sigmaRatios[2]*subject.reference+2;
        left=Math.min(left,b.x-pad);bottom=Math.min(bottom,b.y-pad);
        right=Math.max(right,b.z+pad);top=Math.max(top,b.w+pad);
      }
      left=Math.max(0,Math.floor(left));bottom=Math.max(0,Math.floor(bottom));
      right=Math.min(width,Math.ceil(right));top=Math.min(height,Math.ceil(top));
      if(left>=right || bottom>=top){
        this.status=this.skippedForBudget ? "core-only-budget" : "sampled-radial-native-color";
        renderer.render(scene,camera);
        return;
      }
      area.set(left,bottom,right-left,top-bottom);
    }
    const previousTarget = renderer.getRenderTarget();
    renderer.getViewport(this.previousViewport);
    renderer.getScissor(this.previousScissor);
    renderer.getClearColor(this.previousClearColor);
    const previousScissorTest = renderer.getScissorTest();
    const previousClearAlpha = renderer.getClearAlpha();
    const previousAutoClear = renderer.autoClear;
    const previousToneMapping = renderer.toneMapping;
    this.status = "sampled-radial-native-color";
    // Retain full-camera projection, depth precision and sample locations.
    // Only pixels inside a light's support can affect the composite. Clear
    // a guard texel around it to isolate bilinear reads from the last frame.
    const clipped=area.z<width || area.w<height;
    this.base.setSize(width,height);
    this.accumulation.setSize(width,height);
    this.base.scissorTest=this.accumulation.scissorTest=clipped;
    if(clipped){
      this.base.scissor.copy(area);
      const x=Math.max(0,area.x-1),y=Math.max(0,area.y-1);
      this.accumulation.scissor.set(x,y,Math.min(width,area.x+area.z+1)-x,Math.min(height,area.y+area.w+1)-y);
    }
    this.nearFar.set(camera.near, camera.far);
    try {
      renderer.setScissorTest(false);
      const displayed=this.resolveDisplay(scene,camera);
      renderer.autoClear = true;
      renderer.toneMapping = THREE.NoToneMapping;
      if(this.displayResolve!=="supported"){
        this.setBaseSamples(Math.min(4,renderer.capabilities.maxSamples));
        renderer.setRenderTarget(this.base);
        // Only the separate depth pass can omit non-depth-writing stars.
        const starsVisible = nonDepthWritingStars?.visible;
        const shadows=renderer.shadowMap?.enabled;
        if(shadows) renderer.shadowMap.enabled=false;
        this.prepareDepth(scene);
        try {
          if (nonDepthWritingStars) nonDepthWritingStars.visible = false;
          renderer.render(scene, camera);
        } finally {
          for(const {mesh,original} of this.depthSwaps) mesh.material=original;
          if(shadows) renderer.shadowMap.enabled=true;
          if (nonDepthWritingStars && starsVisible !== undefined) nonDepthWritingStars.visible = starsVisible;
        }
      }
      // render(scene) has updated original mesh world matrices, including rigs.
      renderer.setClearColor(0x000000, 0);
      renderer.autoClear = false;
      this.drawPages(scene,camera);
      if (this.skippedForBudget > 0) this.status = this.renderedSubjects > 0 ? "partial-core-only-budget" : "core-only-budget";
      renderer.setScissorTest(false);
      renderer.setRenderTarget(previousTarget);
      renderer.setViewport(this.previousViewport);
      renderer.toneMapping = previousToneMapping;
      renderer.autoClear = previousAutoClear;
      renderer.setClearColor(this.previousClearColor, previousClearAlpha);
      if(!displayed)renderer.render(scene, camera);
      if (this.renderedSubjects === 0) return;
      if(this.displayResolve==="supported") {
        this.copyOrigin.set(0,0);
        this.compositeMaterial.uniforms.uBase.value = this.base.texture;
      } else if(!this.copyDisplay())return;
      renderer.autoClear = false;
      if(clipped){
        // setScissor takes logical pixels on the default framebuffer.
        const ratio=renderer.getPixelRatio?.()??1;
        renderer.setScissor(this.displayCut.copy(area).multiplyScalar(1/ratio));
        renderer.setScissorTest(true);
      }
      renderer.render(this.screenScene, this.screenCamera);
    } finally {
      for (const entry of this.sourceTargets) entry.used = false;
      this.pendingSources.length = 0;
      renderer.setRenderTarget(previousTarget);
      renderer.setViewport(this.previousViewport);
      renderer.setScissor(this.previousScissor);
      renderer.setScissorTest(previousScissorTest);
      renderer.setClearColor(this.previousClearColor, previousClearAlpha);
      renderer.autoClear = previousAutoClear;
      renderer.toneMapping = previousToneMapping;
    }
  }

  /** Three rebuilds GPU resources after a restored WebGL context. Re-run the
   * one-time framebuffer-copy capability check instead of retaining an error
   * that may have been observed while the old context was being lost. */
  handleContextRestored(): void {
    if (this.disposed) throw new Error("DreamGlowRenderer has been disposed");
    this.displayCopyVerified = false;
    this.displayCopyFailed = false;
    this.displayResolve = "untried";
    this.status = "off";
  }

  /** Release old scene references without dropping renderer-owned programs. */
  clearSubjects(): void {
    for(const batch of this.batches) batch.dispose();
    this.batches.length=0;
    this.captureScene.clear();
    this.captureScene.fog=null;
    this.depthScene=null;
    this.depthSwaps.length=0;
    for (const subject of this.subjects) {
      subject.scene?.clear();
    }
    for (let index = 0; index < this.captureMaterialCount; index++) {
      const entry = this.captureMaterials[index];
      entry.material.map = null;
      entry.material.alphaMap = null;
      // Standard-material uniform refresh occurs at the next draw. Clear its
      // old texture references now so an empty view cannot retain old assets.
      if (entry.uniforms?.map) entry.uniforms.map.value = null;
      if (entry.uniforms?.alphaMap) entry.uniforms.alphaMap.value = null;
    }
    this.captureMaterialCount = 0;
    this.subjects.length = 0;
    this.renderedSubjects = 0;
    this.skippedForBudget = 0;
    this.status = "off";
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.hidden.dispose();
    this.depths.forEach(depth=>depth.dispose());
    this.base.dispose(); this.emission.dispose(); this.accumulation.dispose(); this.displayBase.dispose();
    this.glowMaterial.dispose(); this.compositeMaterial.dispose(); this.triangle.dispose();
    for (const entry of this.sourceTargets) entry.target.dispose();
    this.sourceTargets.length = 0;
    this.pendingSources.length = 0;
    this.sourceTargetPixels = 0;
    this.clearSubjects();
    for (const { material } of this.captureMaterials) material.dispose();
    this.captureMaterials.length = 0;
    this.screenScene.clear();
    this.pageScene.clear();
    this.quads.dispose();
    // Original scene geometry/material ownership remains with Battlefield.
  }
}
