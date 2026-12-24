import * as THREE from "three";
import { createSternWake, WakeSurface, wakeSurfaces } from "./vesselWash";
import { positionLights } from "./navigationLights";

type Lamps = ReturnType<typeof positionLights>;
type SingleMesh = THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
type Member = {
  wake?: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  trail?: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  unit: { group: THREE.Group };
  rings: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>[];
  navigation?: Lamps;
};
type Draw = {
  castShadow?: boolean;
  refresh: (frustum: THREE.Frustum, shadows: boolean | undefined, light?: THREE.Frustum) => void;
  release: () => void;
};

function shown(part: THREE.Object3D, scene: THREE.Scene) {
  let current: THREE.Object3D | null = part;
  while (current && current !== scene) {
    if (!current.visible) return false;
    current = current.parent;
  }
  return current === scene && scene.visible;
}

function collect<T>(table: Map<string, T[]>, key: string, part: T) {
  const list = table.get(key);
  if (list) list.push(part);
  else table.set(key, [part]);
}

// Every refresh completely rewrites the packed prefix. Replace any pending
// range if Three skipped a pass, and reuse one descriptor after GL clears it.
// A full buffer can use Three's direct, no-range upload path.
function prefixUpload(attribute: THREE.BufferAttribute | THREE.InterleavedBuffer) {
  const stride = attribute instanceof THREE.InterleavedBuffer ? attribute.stride : attribute.itemSize;
  const range = { start: 0, count: 0 };
  let previous=-1;
  return (items: number, changed=true) => {
    // Preserve a pending range if a second pass sees the same packed data.
    if (!changed && previous===items) return;
    previous=items;
    attribute.clearUpdateRanges();
    if (!items) return;
    if (items < attribute.count) {
      range.count = items * stride;
      attribute.updateRanges.push(range);
    }
    attribute.needsUpdate = true;
  };
}

// Detect static groups (including paused water and reduced motion) in
// GPU precision. Once dirty, copy the remaining transforms directly.
function writeFrame(stream: THREE.InstancedBufferAttribute, index: number, world: THREE.Matrix4, dirty: boolean) {
  const offset=index*16;
  if (!dirty) {
    for (let i=0;i<16;i++) {
      if (stream.array[offset+i]!==Math.fround(world.elements[i])) { dirty=true; break; }
    }
  }
  if (dirty) world.toArray(stream.array,offset);
  return dirty;
}

// Disable the original's draw layer, leaving its pose, material, bounds and
// visibility available to the native-color glow pass. The interaction volumes
// and greeting particles are separate, unbatched children.
function redirect(scene: THREE.Scene, parts: THREE.Object3D[], batch: THREE.Object3D) {
  const masks = parts.map((part) => part.layers.mask);
  for (const part of parts) part.layers.disableAll();
  batch.frustumCulled = false;
  batch.userData.dreamEmissionExcluded = true;
  batch.visible = false;
  scene.add(batch);
  return () => {
    scene.remove(batch);
    parts.forEach((part, i) => {
      part.layers.mask = masks[i];
    });
  };
}

function rigidDraw(scene: THREE.Scene, parts: SingleMesh[]): Draw {
  const first = parts[0];
  const ring = first.geometry instanceof THREE.RingGeometry;
  // A ring is a single plane. One two-sided pass is sufficient even when
  // viewed from below. Downwash can fade independently at every rotor.
  const geometry = ring ? first.geometry.clone() : first.geometry;
  const material = ring ? (first.material.clone() as THREE.MeshBasicMaterial) : first.material;
  const alpha = ring ? new THREE.InstancedBufferAttribute(new Float32Array(parts.length), 1).setUsage(THREE.DynamicDrawUsage) : undefined;
  if (alpha) {
    geometry.setAttribute("ringAlpha", alpha);
    material.forceSinglePass = true;
    material.opacity = 1;
    material.customProgramCacheKey = () => "formation-rings";
    material.onBeforeCompile = (shader: THREE.WebGLProgramParametersWithUniforms) => {
      shader.vertexShader =
        "attribute float ringAlpha; varying float opacityAtRing;\n" +
        shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n opacityAtRing=ringAlpha;");
      shader.fragmentShader =
        "varying float opacityAtRing;\n" +
        shader.fragmentShader.replace("#include <opaque_fragment>", "diffuseColor.a *= opacityAtRing;\n#include <opaque_fragment>");
    };
  }
  const batch = new THREE.InstancedMesh(geometry, material, parts.length);
  batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const uploadMatrices = prefixUpload(batch.instanceMatrix);
  const uploadAlpha = alpha && prefixUpload(alpha);
  batch.name = ring ? "formation-rings" : "formation-instances-" + first.name;
  batch.castShadow = first.castShadow;
  batch.receiveShadow = first.receiveShadow;
  batch.renderOrder = first.renderOrder;
  const restore = redirect(scene, parts, batch);
  // Upload once, with all camera-visible instances at the front. Offscreen
  // casters can shade a neighbor, but don't need a color or depth draw.
  const shadowOnly = new Array<SingleMesh>(batch.castShadow ? parts.length : 0);
  let visibleCount = 0;
  let casterCount = 0;
  if (batch.castShadow) {
    batch.onBeforeShadow = () => { batch.count = casterCount; };
    batch.onAfterShadow = () => { batch.count = visibleCount; };
  }
  return {
    castShadow: batch.castShadow,
    refresh(frustum, shadows, light) {
      let count = 0;
      let extra = 0;
      let moved=false, faded=false;
      for (const part of parts) {
        if (!shown(part, scene) || !part.material.visible) continue;
        if (!frustum.intersectsObject(part)) {
          if (!batch.castShadow || shadows === false) continue;
          // For renderers without a shadowMap API, preserve the complete
          // stream, since separate shadow callbacks may not be supported.
          if (shadows) {
            // The observer can miss a ship whose shadow crosses the deck
            // in view. Drop it only if the light camera misses it too.
            if (!light || light.intersectsObject(part)) shadowOnly[extra++] = part;
            continue;
          }
        }
        if (alpha && alpha.getX(count)!==Math.fround(part.material.opacity)) {
          alpha.setX(count, part.material.opacity);
          faded=true;
        }
        moved=writeFrame(batch.instanceMatrix,count++,part.matrixWorld,moved);
      }
      batch.count = visibleCount = count;
      for (let i = 0; i < extra; i++) moved=writeFrame(batch.instanceMatrix,count++,shadowOnly[i].matrixWorld,moved);
      casterCount = count;
      batch.visible = count > 0;
      uploadMatrices(casterCount,moved);
      uploadAlpha?.(visibleCount,faded);
    },
    release() {
      restore();
      batch.dispose();
      if (ring) {
        geometry.dispose();
        material.dispose();
      }
    },
  };
}

function wakeDraw(scene: THREE.Scene, parts: SingleMesh[], sea: WakeSurface): Draw {
  const { geometry, material, renderOrder } = createSternWake(parts[0].userData.washScale, false, sea);
  const flow = new THREE.InstancedBufferAttribute(new Float32Array(4 * parts.length), 4).setUsage(THREE.DynamicDrawUsage);
  const power = new THREE.InstancedBufferAttribute(new Float32Array(parts.length), 1).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("stream", flow);
  geometry.setAttribute("washPower", power);
  material.color.setHex(0xffffff);
  const batch = new THREE.InstancedMesh(geometry, material, parts.length);
  batch.name = "formation-wash";
  batch.renderOrder = renderOrder;
  batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  batch.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(3 * parts.length), 3).setUsage(THREE.DynamicDrawUsage);
  const uploadMatrices = prefixUpload(batch.instanceMatrix);
  const uploadColors = prefixUpload(batch.instanceColor);
  const uploadFlow = prefixUpload(flow);
  const uploadPower = prefixUpload(power);
  const colors=batch.instanceColor;
  for (const part of parts) wakeSurfaces.set(part, sea);
  const restore = redirect(scene, parts, batch);
  return {
    refresh(frustum) {
      let count = 0;
      let moved=false, tinted=false, faded=false;
      for (const part of parts) {
        if (!shown(part, scene) || !part.material.visible || !frustum.intersectsObject(part)) continue;
        moved=writeFrame(batch.instanceMatrix,count,part.matrixWorld,moved);
        const color=(part.material as THREE.MeshBasicMaterial).color;
        if (colors.getX(count)!==Math.fround(color.r) || colors.getY(count)!==Math.fround(color.g)
          || colors.getZ(count)!==Math.fround(color.b)) {
          colors.setXYZ(count,color.r,color.g,color.b);
          tinted=true;
        }
        part.userData.washFlow.toArray(flow.array, count * 4);
        if (power.getX(count)!==Math.fround(part.material.opacity)) {
          power.setX(count,part.material.opacity);
          faded=true;
        }
        count++;
      }
      batch.visible = count > 0 && !!sea.heights.value;
      batch.count = count;
      uploadMatrices(count,moved);
      uploadColors(count,tinted);
      uploadFlow(count);
      uploadPower(count,faded);
    },
    release() {
      for (const part of parts) wakeSurfaces.delete(part);
      restore();
      batch.dispose();
      material.dispose();
      geometry.dispose();
    },
  };
}

function lampDraw(scene: THREE.Scene, parts: Lamps[]): Draw {
  const first = parts[0];
  const batch = positionLights(first.plan, first.underway, parts.length);
  const transforms = batch.transforms!;
  const uploadLights = prefixUpload(transforms);
  const geometry = batch.lights.geometry as THREE.InstancedBufferGeometry;
  const restore = redirect(
    scene,
    parts.map((part) => part.lights),
    batch.lights,
  );
  return {
    refresh(frustum) {
      let count = 0;
      let moved=false;
      for (const part of parts) {
        if (!shown(part.lights, scene) || !frustum.intersectsObject(part.lights)) continue;
        moved=writeFrame(transforms,count++,part.lights.matrixWorld,moved);
        batch.beacon.value = part.beacon.value;
        batch.maneuver.value = part.maneuver.value;
      }
      geometry.instanceCount = count;
      batch.lights.visible = count > 0;
      uploadLights(count,moved);
    },
    release() {
      restore();
      geometry.dispose();
      batch.lights.material.dispose();
    },
  };
}

// The short curved strips already carry world positions. Compact just their
// visible segments into one dynamic draw; never connect two ships' histories.
function travelDraw(scene: THREE.Scene, parts: NonNullable<Member["trail"]>[]): Draw {
  const capacity = parts.length * parts[0].geometry.getAttribute("position").count;
  const geometry = new THREE.BufferGeometry();
  // Each strip's position and opacity change together. Its RGB normally
  // stays fixed throughout a voyage. Keep it out of the moving buffer.
  const live = new THREE.InterleavedBuffer(new Float32Array(capacity * 4), 4).setUsage(THREE.DynamicDrawUsage);
  const positions = new THREE.InterleavedBufferAttribute(live, 3, 0);
  const colors = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3);
  const tint = parts[0].material.color.clone();
  for (let i=0; i<capacity; i++) colors.setXYZ(i,tint.r,tint.g,tint.b);
  let mixed = false;
  const indices = new THREE.BufferAttribute(new (capacity > 65535 ? Uint32Array : Uint16Array)(capacity * 3), 1).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("position", positions);
  geometry.setAttribute("trailOpacity", new THREE.InterleavedBufferAttribute(live, 1, 3));
  geometry.setAttribute("color", colors);
  geometry.setIndex(indices);
  const uploadLive = prefixUpload(live);
  const uploadColors = prefixUpload(colors);
  const uploadIndices = prefixUpload(indices);
  const bounds = geometry.boundingSphere = new THREE.Sphere();
  const material = new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true,
  });
  material.customProgramCacheKey = () => "formation-trail-opacity";
  material.onBeforeCompile = shader => {
    shader.vertexShader = "attribute float trailOpacity; varying float trailFade;\n" +
      shader.vertexShader.replace("#include <color_vertex>", "#include <color_vertex>\n trailFade=trailOpacity;");
    shader.fragmentShader = "varying float trailFade;\n" +
      shader.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n diffuseColor.a*=trailFade;");
  };
  const batch = new THREE.Mesh(geometry, material);
  batch.name = "formation-travel-strips";
  const restore = redirect(scene, parts, batch);
  const sorted = parts.slice();
  const depths = new Float64Array(parts.length);
  const point = new THREE.Vector3();
  const strip = new THREE.Sphere();
  const identity = new THREE.Matrix4();
  const lengths=new Uint32Array(parts.length);
  let previousCount=0;
  return {
    refresh(frustum) {
      bounds.makeEmpty();
      let count = 0;
      for (const part of parts) {
        if (!shown(part, scene) || !part.material.visible) continue;
        strip.copy(part.geometry.boundingSphere!).applyMatrix4(part.matrixWorld);
        if (!frustum.intersectsSphere(strip)) continue;
        bounds.union(strip);
        // Preserve the transparent strips' back-to-front order.
        const depth = frustum.planes[5].distanceToPoint(strip.center);
        let i = count++;
        while (i > 0 && depths[i - 1] < depth) {
          sorted[i] = sorted[i - 1];
          depths[i] = depths[i - 1];
          i--;
        }
        sorted[i] = part;
        depths[i] = depth;
      }
      batch.visible = count > 0;
      let vertex = 0, index = 0;
      let topologyChanged=false, shiftedTint=false;
      for (let i = 0; i < count; i++) {
        const part = sorted[i];
        const source = part.geometry.getAttribute("position");
        const {color, opacity} = part.material;
        const length = part.geometry.drawRange.count;
        const faces = part.geometry.index!.array;
        const transformed = !part.matrixWorld.equals(identity);
        // A new wave changes the positions, but the connections between
        // samples remain fixed until a strip grows or shrinks.
        if (i>=previousCount || lengths[i]!==length) {
          lengths[i]=length;
          topologyChanged=true;
        }
        if (topologyChanged) for (let j = 0; j < length; j++) indices.array[index++] = faces[j] + vertex;
        else index+=length;
        const size = length / 3 + 2;
        // Preserve per-vessel paint even for mixed or changing liveries.
        if (!color.equals(tint)) mixed=true;
        if (mixed) {
          const r=Math.fround(color.r),g=Math.fround(color.g),b=Math.fround(color.b);
          for(let j=vertex;j<vertex+size;j++) {
            if(colors.getX(j)===r && colors.getY(j)===g && colors.getZ(j)===b)continue;
            shiftedTint=true;
            colors.setXYZ(j,r,g,b);
          }
        }
        const dst=live.array;
        if(transformed) {
          for(let j=0;j<size;j++){
            point.fromBufferAttribute(source,j).applyMatrix4(part.matrixWorld);
            positions.setXYZ(vertex,point.x,point.y,point.z);
            dst[vertex++*4+3]=opacity;
          }
        } else {
          // Trails are already in world coordinates in the fleet scene.
          const src=source.array;
          let offset=vertex*4;
          for(let j=0;j<size*3;j+=3){
            dst[offset++]=src[j];
            dst[offset++]=src[j+1];
            dst[offset++]=src[j+2];
            dst[offset++]=opacity;
          }
          vertex+=size;
        }
      }
      uploadLive(vertex);
      if (mixed) uploadColors(vertex,shiftedTint);
      previousCount=count;
      uploadIndices(index,topologyChanged);
      geometry.setDrawRange(0, index);
    },
    release() {
      restore();
      material.dispose();
      geometry.dispose();
    },
  };
}

/** Called once when the assembled scene is ready. Reuse the same instance
 * stream for depth, shadow and color passes. No mesh duplication per frame. */
export function formationBatches(scene: THREE.Scene, members: readonly Member[]) {
  const rigid = new Map<string, SingleMesh[]>();
  const lights = new Map<string, Lamps[]>();
  const wakeGroups = new Map<string, SingleMesh[]>();
  const trails: NonNullable<Member["trail"]>[] = [];
  const sea = new WakeSurface();
  const draws: Draw[] = [];
  const sources: THREE.Light[] = [];
  scene.traverse((part) => {
    if (part instanceof THREE.Light && part.castShadow) sources.push(part);
    if (
      part instanceof THREE.Mesh &&
      !(part instanceof THREE.InstancedMesh) &&
      !Array.isArray(part.material) &&
      part.geometry.userData.fleetPart &&
      part.layers.mask === 1
    )
      collect(rigid, `${part.geometry.id}:${part.material.id}:${part.castShadow}:${part.receiveShadow}`, part);
  });
  for (const member of members) {
    if (member.trail) trails.push(member.trail);
    if (member.wake?.userData.washScale) collect(wakeGroups, String(member.wake.userData.washScale), member.wake);
    const nav = member.navigation;
    if (nav) collect(lights, JSON.stringify(nav.plan), nav);
    const ring = member.unit.group.userData.ring;
    if (ring instanceof THREE.Mesh && ring.geometry instanceof THREE.RingGeometry && ring.material instanceof THREE.MeshBasicMaterial) {
      collect(rigid, `marker:${JSON.stringify(ring.geometry.parameters)}:${ring.material.color.getHex()}:${ring.material.depthWrite}`, ring);
    }
    for (const ripple of member.rings) collect(rigid, `downwash:${ripple.material.color.getHex()}`, ripple);
  }
  // Every size reads the same water texture. A mixed flotilla shouldn't pay
  // for hundreds of vertex intersections per ship just because it has fewer
  // than eight identical hulls.
  let wakeCount = 0;
  for (const parts of wakeGroups.values()) wakeCount += parts.length;
  if (wakeCount >= 8) for (const parts of wakeGroups.values()) draws.push(wakeDraw(scene, parts, sea));
  if (trails.length >= 8) draws.push(travelDraw(scene, trails));
  for (const parts of rigid.values()) if (parts.length > 1) draws.push(rigidDraw(scene, parts));
  for (const parts of lights.values()) if (parts.length > 1) draws.push(lampDraw(scene, parts));
  const frustum = new THREE.Frustum();
  const viewProjection = new THREE.Matrix4();
  const previousProjection = new THREE.Matrix4();
  const casters = draws.filter(draw => draw.castShadow);
  // The fleet uses one sun. For other light rigs, retain the full set of
  // potential casters. Never cull a hull against another light's bounds.
  const sun = sources.length===1 && sources[0] instanceof THREE.DirectionalLight ? sources[0] : undefined;
  const previous = scene.onBeforeRender;
  let dirty = true;
  let previousShadows: boolean | undefined;
  // Three has updated every world matrix here, including independently
  // articulated joints. Upload before either pass builds its render list.
  const prepare: typeof previous = function (renderer, owner, camera, geometry, material, group) {
    previous.call(scene, renderer, owner, camera, geometry, material, group);
    const shadows = renderer.shadowMap?.enabled;
    viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const steady = !dirty && previousProjection.equals(viewProjection);
    if (steady && previousShadows === shadows) return;
    let light: THREE.Frustum | undefined;
    if (shadows && casters.length && sun?.castShadow) {
      // Use the current light pose. The renderer normally updates this
      // after onBeforeRender, too late to compact a shared instance stream.
      sun.shadow.updateMatrices(sun);
      light=sun.shadow.getFrustum();
    }
    if (steady) {
      for (const draw of casters) draw.refresh(frustum, shadows, light);
      previousShadows = shadows;
      return;
    }
    previousShadows = shadows;
    previousProjection.copy(viewProjection);
    frustum.setFromProjectionMatrix(viewProjection, camera.coordinateSystem, camera.reversedDepth);
    for (const draw of draws) draw.refresh(frustum, shadows, light);
    dirty = false;
  };
  if (draws.length) scene.onBeforeRender = prepare;
  return {
    invalidate() {
      dirty = true;
    },
    dispose() {
      if (scene.onBeforeRender === prepare) scene.onBeforeRender = previous;
      for (const draw of draws) draw.release();
      draws.length = 0;
      casters.length = 0;
      sea.dispose();
    },
  };
}
