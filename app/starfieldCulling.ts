import * as THREE from "three";
import { webEngine } from "./webEngine";

type Snapshot = {
  attribute: THREE.InstancedBufferAttribute;
  source: Float32Array;
};

interface SkyKernel {
  memory: WebAssembly.Memory;
  stars_capacity(): number;
  stars_buffer(slot: number): number;
  stars_select(count: number, valid: number): number;
  stars_pack(attribute: number, start: number, end: number): number;
}

// One reusable staging area for all cameras. The token identifies the
// currently resident field without pinning its scene, textures or owner.
class SkyScratch {
  private resident?: symbol;
  private readonly envelope: Float64Array;
  private readonly planes: Float64Array;
  private readonly visible: Uint32Array;
  private readonly source: Float32Array;
  private readonly upload: Float32Array;
  private readonly capacity: number;

  constructor(private readonly wasm: SkyKernel) {
    const memory = wasm.memory.buffer;
    const n = this.capacity = wasm.stars_capacity();
    this.envelope = new Float64Array(memory, wasm.stars_buffer(0), n * 4);
    this.planes = new Float64Array(memory, wasm.stars_buffer(1), 24);
    this.visible = new Uint32Array(memory, wasm.stars_buffer(2), n);
    this.source = new Float32Array(memory, wasm.stars_buffer(3), n * 32);
    this.upload = new Float32Array(memory, wasm.stars_buffer(4), n * 16);
  }

  get current() { return this.source.buffer === this.wasm.memory.buffer; }

  select(token: symbol, data: Snapshot[], envelopes: Float64Array, frustum: THREE.Frustum,
    valid: boolean, pending: Uint32Array) {
    const count = pending.length;
    if (this.resident !== token) {
      for (let i = 0; i < count; i++) {
        const j = i * 4;
        this.envelope[i] = envelopes[j];
        this.envelope[i + this.capacity] = envelopes[j + 1];
        this.envelope[i + 2 * this.capacity] = envelopes[j + 2];
        this.envelope[i + 3 * this.capacity] = envelopes[j + 3];
      }
      let offset = 0;
      for (const field of data) {
        this.source.set(field.source, offset);
        offset += field.source.length;
      }
      this.resident = token;
    }
    for (let i = 0; i < 6; i++) {
      const plane = frustum.planes[i];
      plane.normal.toArray(this.planes, i * 4);
      this.planes[i * 4 + 3] = plane.constant;
    }
    const length = this.wasm.stars_select(count, Number(valid));
    pending.set(this.visible.subarray(0, length));
    return length;
  }

  gather(index: number, start: number, end: number, target: Float32Array, stride: number) {
    const length = this.wasm.stars_pack(index, start, end);
    target.set(this.upload.subarray(0, length), start * stride);
  }
}

const kernel = webEngine as unknown as SkyKernel | null;
let scratch: SkyScratch | undefined;
const strides = [16, 3, 4, 4, 1, 4];

// Radians are approximated by chord length here. Compare the actual
// Euclidean distance between unit plane normals to the same bound.
const turnMargin = .018;
// For small fields, drawing extra offscreen facets costs more than
// scanning the short list. Keep their original tight frustum.
const minimumRetainedField = 512;

/** Retain stars whose full animated envelope can meet the guarded camera.
 * Canonical instance data is retained, not regenerated or density-thinned.
 * Bounds cover both faceted skins, maximum pulse and all possible wander.
 */
export class StarfieldCulling {
  private readonly snapshots: Snapshot[];
  private readonly envelopes: Float64Array;
  private selected: Uint32Array;
  private pending: Uint32Array;
  private readonly retained = new THREE.Frustum();
  private readonly nearest: number;
  private readonly projection = new THREE.Matrix4();
  private readonly previous = new THREE.Matrix4();
  private readonly frustum = new THREE.Frustum();
  private hasPrevious = false;
  private selectedCount: number;
  private readonly total: number;
  private readonly field = Symbol();
  readonly usesRust: boolean;

  constructor(private readonly mesh: THREE.InstancedMesh, fringeScale = 1, allowRust = true) {
    this.total = mesh.count;
    this.selectedCount = this.total;
    const twinkle = mesh.geometry.getAttribute("aTwinkleProfile") as THREE.InstancedBufferAttribute;
    const shift = mesh.geometry.getAttribute("aShiftProfile") as THREE.InstancedBufferAttribute;
    const alpha = mesh.geometry.getAttribute("aBaseAlpha") as THREE.InstancedBufferAttribute;
    if (!mesh.instanceColor) throw new Error("Starfield requires native instance colors");
    const atmosphere = mesh.geometry.getAttribute("aAtmosphereProfile") as THREE.InstancedBufferAttribute | undefined;
    this.snapshots = [mesh.instanceMatrix, mesh.instanceColor, twinkle, shift, alpha, ...(atmosphere ? [atmosphere] : [])].map((attribute) => {
      attribute.setUsage(THREE.DynamicDrawUsage);
      return { attribute, source: new Float32Array(attribute.array) };
    });
    this.usesRust = Boolean(allowRust && kernel && this.total >= minimumRetainedField
      && this.total <= kernel.stars_capacity()
      && this.snapshots.every(({ attribute, source }, i) =>
        attribute.itemSize === strides[i] && source.length === this.total * strides[i]));
    this.envelopes = new Float64Array(this.total * 4);
    this.selected = new Uint32Array(this.total);
    this.pending = new Uint32Array(this.total);
    const vertices = mesh.geometry.getAttribute("position");
    // The two billboard quads collapse for micro stars, and only the
    // small fringe expands for standards. Bound the actual vertices of
    // each class instead of giving every star the widest diffuse quad.
    const layers = mesh.geometry.getAttribute("aFacetHalo");
    let facetRadius = 0, fringeRadius = 0, diffuseRadius = 0;
    for (let i = 0; i < vertices.count; i++) {
      const radius = Math.hypot(vertices.getX(i), vertices.getY(i), vertices.getZ(i));
      const layer = layers.getX(i);
      if (layer < 1.5) facetRadius = Math.max(facetRadius, radius);
      else if (layer < 2.5) fringeRadius = Math.max(fringeRadius, radius * fringeScale);
      else diffuseRadius = Math.max(diffuseRadius, radius);
    }
    fringeRadius = Math.max(fringeRadius, facetRadius);
    diffuseRadius = Math.max(diffuseRadius, fringeRadius);
    const matrices = this.snapshots[0].source;
    let nearest = Infinity;
    for (let i = 0; i < this.total; i++) {
      const m = i * 16;
      const scale = Math.max(Math.hypot(matrices[m], matrices[m + 1], matrices[m + 2]),
        Math.hypot(matrices[m + 4], matrices[m + 5], matrices[m + 6]),
        Math.hypot(matrices[m + 8], matrices[m + 9], matrices[m + 10]));
      const e = i * 4;
      this.envelopes[e] = matrices[m + 12];
      this.envelopes[e + 1] = matrices[m + 13];
      this.envelopes[e + 2] = matrices[m + 14];
      const starClass = atmosphere ? atmosphere.getX(i) : 0;
      const geometryRadius = starClass > 1.5 ? diffuseRadius : starClass > .5 ? fringeRadius : facetRadius;
      // Each wander component is within +/- amplitude of its rest position.
      // 0.01 local units protects floating-point/raster boundary decisions.
      this.envelopes[e + 3] = geometryRadius * scale * (1 + Math.abs(twinkle.getW(i)))
        + Math.sqrt(3) * Math.abs(shift.getW(i)) + 0.01;
      this.selected[i] = i;
      const x=matrices[m+12], y=matrices[m+13], z=matrices[m+14];
      const radius = Math.sqrt(x*x+y*y+z*z);
      if (this.total >= minimumRetainedField) this.envelopes[e+3] += turnMargin*radius;
      nearest = Math.min(nearest, radius);
    }
    this.nearest=nearest;
    // Keep the original transparent sorting center, not a camera-dependent
    // center computed later from the compacted prefix.
    mesh.computeBoundingSphere();
  }

  // A small enclosing margin lets the same instances cover adjacent
  // poses. Bound the change in signed plane distance at every star
  // center by |n'-n|*|center| + |d'-d|. Reserve a margin proportional
  // to distance so nearby stars do not inherit the larger margin of
  // distant shells. Check the smallest reserve in either direction so
  // narrowing the lens or shortening depth can release work too.
  // Always measure from the last rebuild, never the last frame.
  private covered() {
    for(let i=0;i<6;i++){
      const before=this.retained.planes[i], now=this.frustum.planes[i];
      const available = turnMargin - before.normal.distanceTo(now.normal);
      if (!(available*this.nearest > Math.abs(now.constant-before.constant))) return false;
    }
    return true;
  }

  private selectFallback(valid: boolean) {
    const planes = this.frustum.planes;
    let count = 0;
    for (let i = 0; i < this.total; i++) {
      const offset = i * 4;
      const x = this.envelopes[offset]; const y = this.envelopes[offset + 1];
      const z = this.envelopes[offset + 2]; const radius = this.envelopes[offset + 3];
      let outside = false;
      if (valid) for (let planeIndex = 0; planeIndex < planes.length; planeIndex++) {
        const plane = planes[planeIndex];
        if (plane.normal.x * x + plane.normal.y * y + plane.normal.z * z + plane.constant < -radius) {
          outside = true; break;
        }
      }
      if (!outside) this.pending[count++] = i;
    }
    return count;
  }

  prepare(camera: THREE.Camera): number {
    camera.updateWorldMatrix(true, false);
    this.mesh.updateWorldMatrix(true, false);
    this.projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      .multiply(this.mesh.matrixWorld);
    if (this.hasPrevious && this.projection.equals(this.previous)) return this.selectedCount;
    const valid = this.projection.elements.every(Number.isFinite);
    if (valid) this.frustum.setFromProjectionMatrix(this.projection, camera.coordinateSystem);
    if(valid && this.hasPrevious && this.total >= minimumRetainedField && this.covered()) return this.selectedCount;
    // Growing another engine buffer can detach existing JS views. Refresh
    // them together and reload original attributes before any further work.
    if (this.usesRust && kernel && !scratch?.current) scratch = new SkyScratch(kernel);
    const sky = this.usesRust ? scratch : undefined;
    const count = sky
      ? sky.select(this.field, this.snapshots, this.envelopes, this.frustum, valid, this.pending)
      : this.selectFallback(valid);
    let start = 0;
    const common = Math.min(count, this.selectedCount);
    while (start < common && this.pending[start] === this.selected[start]) start++;
    if (start !== count || count !== this.selectedCount) {
      let end = count;
      if (count === this.selectedCount) {
        while (end > start && this.pending[end-1] === this.selected[end-1]) end--;
      }
      // Preserve canonical order, including translucent additive blend order.
      // Copy only the changed span. Upload the whole prefix if another
      // camera already staged an update that Three has not consumed.
      for (let index = 0; index < this.snapshots.length; index++) {
        const { attribute, source } = this.snapshots[index];
        const target = attribute.array as Float32Array;
        const stride = attribute.itemSize;
        if (sky) sky.gather(index, start, end, target, stride);
        else for (let i = start; i < end; i++) {
          const from = this.pending[i] * stride; const to = i * stride;
          for (let component = 0; component < stride; component++) target[to + component] = source[from + component];
        }
        if (end > start) {
          if (attribute.updateRanges.length) {
            attribute.clearUpdateRanges();
            attribute.addUpdateRange(0, count * stride);
          } else attribute.addUpdateRange(start * stride, (end-start) * stride);
          attribute.needsUpdate = true;
        }
      }
      const old = this.selected;
      this.selected = this.pending;
      this.pending = old;
      this.selectedCount = count;
      this.mesh.count = count;
    }
    if(valid) this.retained.copy(this.frustum);
    this.previous.copy(this.projection);
    this.hasPrevious = valid;
    return count;
  }
}
