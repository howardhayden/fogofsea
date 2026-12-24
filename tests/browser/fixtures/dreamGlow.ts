import * as THREE from "three";
import { attachDreamEmission, createDreamEmissionProfile, detachDreamEmission, updateDreamEmission, type DreamEmissionKind, type DreamEmissionRuntime } from "../../../app/dreamEmission";
import { DreamGlowRenderer } from "../../../app/dreamGlowRenderer";
import { DREAM_GLOW_TAPS, projectedGlowReference } from "../../../app/dreamGlowMath";
import { UNOPTIMIZED_GLOW_FRAGMENT } from "./glowReference";

function decode(byte: number): number {
  const c = byte / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Compare the retained pre-optimization shader against the production path
 * at fixed poses. Includes narrow/rotated parts, partial occlusion and sources
 * crossing viewport edges; no animation or sampling noise may mask a change. */
export function runGlowSupportEquivalenceFixture(pixelRatio: number) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL2 is required for glow parity");
  const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true });
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(256, 192, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x112936);
  scene.fog = new THREE.FogExp2(0x112936, 0.025);
  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const camera = new THREE.PerspectiveCamera(42, 4 / 3, 0.1, 100);
  const group = new THREE.Group();
  const geometry = new THREE.BoxGeometry(3.2, 0.3, 0.55);
  const material = new THREE.MeshStandardMaterial({ color: 0x70b3ae });
  group.add(new THREE.Mesh(geometry, material));
  const wingGeometry = new THREE.BoxGeometry(0.45, 0.06, 2.3);
  const wing = new THREE.Mesh(wingGeometry, material);
  wing.position.set(-0.1, 0.2, 0);
  group.add(wing);
  scene.add(group);
  attachDreamEmission(group, createDreamEmissionProfile(41, "night", "aircraft"));
  const blockerGeometry = new THREE.BoxGeometry(1.1, 3, 0.25);
  const blockerMaterial = new THREE.MeshBasicMaterial({ color: 0x234552 });
  const blocker = new THREE.Mesh(blockerGeometry, blockerMaterial);
  blocker.position.set(-0.6, 0, 0.9);
  scene.add(blocker);
  const pipeline = new DreamGlowRenderer(renderer, [group]);
  const shader = Reflect.get(pipeline, "glowMaterial") as THREE.ShaderMaterial;
  const optimized = shader.fragmentShader;
  // Production uploads four-lane rows. Give the scalar reference all 109
  // original taps directly, independent of packing and occupancy masks.
  shader.uniforms.uTaps = { value: DREAM_GLOW_TAPS.map(({ x, y, weight }) => new THREE.Vector3(x, y, weight)) };
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const read = () => {
    const pixels = new Uint8Array(size.x * size.y * 4);
    context.readPixels(0, 0, size.x, size.y, context.RGBA, context.UNSIGNED_BYTE, pixels);
    return pixels;
  };
  const records = [];
  for (const [distance, offset, yaw, blocked] of [
    [10, 0, 0.4, 0], [4.5, 0, 0.8, 0], [4.5, 1.4, 0.8, 0],
    [4.5, 0, 0.8, 1], [4.5, 1.4, 0.8, 1],
  ]) {
    camera.position.set(0, distance * 0.3, distance);
    camera.lookAt(0, 0, 0);
    group.position.x = offset;
    group.rotation.y = yaw;
    blocker.visible = blocked === 1;
    renderer.render(scene, camera);
    const unlit = read();
    shader.fragmentShader = UNOPTIMIZED_GLOW_FRAGMENT;
    shader.needsUpdate = true;
    pipeline.render(scene, camera);
    const before = read();
    shader.fragmentShader = optimized;
    shader.needsUpdate = true;
    pipeline.render(scene, camera);
    const after = read();
    let litChannels = 0;
    let changedChannels = 0;
    let maximumDifference = 0;
    for (let i = 0; i < before.length; i++) {
      if (i % 4 !== 3 && before[i] > unlit[i]) litChannels++;
      const difference = Math.abs(before[i] - after[i]);
      if (difference > 0) changedChannels++;
      maximumDifference = Math.max(maximumDifference, difference);
    }
    records.push({ distance, offset, yaw, blocked: blocker.visible, litChannels, changedChannels, maximumDifference,
      status: pipeline.status, sources: pipeline.renderedSubjects, error: context.getError() });
  }
  pipeline.dispose();
  detachDreamEmission(group);
  geometry.dispose(); wingGeometry.dispose(); material.dispose();
  blockerGeometry.dispose(); blockerMaterial.dispose();
  renderer.dispose(); renderer.forceContextLoss();
  return { pixelRatio, records };
}

/** Browser-only fixture. Not imported by the application or production build. */
export function runDreamGlowFixture(kind: DreamEmissionKind, pixelRatio: number) {
  const canvas = document.createElement("canvas");
  canvas.id = "dream-glow-fixture";
  canvas.style.cssText = "position:fixed;left:0;top:0;z-index:2147483647;width:256px;height:256px";
  document.body.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(256, 256, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.z = 10;
  const group = new THREE.Group();
  const colors = { ship: [0.3, 0.6, 0.4], submarine: [0.2, 0.35, 0.5], aircraft: [0.4, 0.15, 0.25], creature: [0.6, 0.5, 0.15] } as const;
  const sourceColor = colors[kind];
  const native = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setRGB(sourceColor[0], sourceColor[1], sourceColor[2]),
    roughness: 0.62,
    metalness: 0.18,
    side: THREE.DoubleSide,
  });
  const geometry = new THREE.PlaneGeometry(2, 3);
  const core = new THREE.Mesh(geometry, native);
  group.add(core); scene.add(group);
  scene.add(new THREE.AmbientLight(0xffffff, 1));
  // A legacy custom shader with display-authored output must remain bit-identical
  // outside the glow support. It deliberately has no colorspace shader chunk.
  const sentinelGeometry = new THREE.PlaneGeometry(0.5, 1);
  const sentinelMaterial = new THREE.ShaderMaterial({
    vertexShader: "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader: "void main(){gl_FragColor=vec4(0.12,0.18,0.25,1.0);}",
    toneMapped: false,
  });
  const sentinel = new THREE.Mesh(sentinelGeometry, sentinelMaterial);
  sentinel.position.set(-3, 0, -1); scene.add(sentinel);
  attachDreamEmission(group, createDreamEmissionProfile(41, "night", kind));
  const productionMaterialPreserved = core.material === native;
  const productionEmissive = (core.material as THREE.MeshStandardMaterial).emissive.getHex();
  updateDreamEmission([group], 0, true);
  const pipeline = new DreamGlowRenderer(renderer, [group]);
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const gl = renderer.getContext();
  const read = () => {
    const data = new Uint8Array(size.x * size.y * 4);
    gl.readPixels(0, 0, size.x, size.y, gl.RGBA, gl.UNSIGNED_BYTE, data);
    return data;
  };
  const pixel = (data: Uint8Array, x: number, y: number) => Array.from(data.slice((Math.floor(y) * size.x + Math.floor(x)) * 4, (Math.floor(y) * size.x + Math.floor(x)) * 4 + 3));
  renderer.render(scene, camera);
  const baseline = read();
  pipeline.render(scene, camera);
  const illuminated = read();
  const status = pipeline.status;
  const renderedSubjects = pipeline.renderedSubjects;
  const runtime = group.userData.dreamEmission as DreamEmissionRuntime;
  const reference = projectedGlowReference(runtime.referenceSphere.radius * 2, 10, camera.projectionMatrix.elements[5], size.y);
  const edge = (new THREE.Vector3(1, 0, 0).project(camera).x * 0.5 + 0.5) * size.x;
  const sample = (distance: number) => {
    const x = Math.min(size.x - 2, edge + distance * reference - 0.5);
    const left = Math.floor(x); const fraction = x - left;
    const beforeLeft = pixel(baseline, left, size.y / 2); const beforeRight = pixel(baseline, left + 1, size.y / 2);
    const afterLeft = pixel(illuminated, left, size.y / 2); const afterRight = pixel(illuminated, left + 1, size.y / 2);
    return sourceColor.map((source, channel) => (
      (decode(afterLeft[channel]) - decode(beforeLeft[channel])) * (1 - fraction)
        + (decode(afterRight[channel]) - decode(beforeRight[channel])) * fraction
    ) / source);
  };
  const centerBefore = pixel(baseline, size.x / 2, size.y / 2);
  const centerAfter = pixel(illuminated, size.x / 2, size.y / 2);
  const centerDifference = Math.max(...centerBefore.map((value, index) => Math.abs(value - centerAfter[index])));
  const sentinelX = (sentinel.position.clone().project(camera).x * 0.5 + 0.5) * size.x;
  const sentinelBefore = pixel(baseline, sentinelX, size.y / 2);
  const sentinelAfter = pixel(illuminated, sentinelX, size.y / 2);
  const outsideDifference = Math.max(...sentinelBefore.map((value, index) => Math.abs(value - sentinelAfter[index])));
  const nearChannels = sample(0.01); const near = nearChannels[1]; const far = sample(0.10)[1];
  const hueSpread = Math.max(...nearChannels) - Math.min(...nearChannels);
  group.userData.dreamEmissionAuthorized = false;
  pipeline.render(scene, camera);
  const unauthorized = read();
  const forbiddenPixel = pixel(unauthorized, edge + 0.02 * reference, size.y / 2);
  delete group.userData.dreamEmissionAuthorized;
  const blockerGeometry = new THREE.PlaneGeometry(20, 20);
  const blockerMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
  const blocker = new THREE.Mesh(blockerGeometry, blockerMaterial);
  blocker.position.z = 2; scene.add(blocker);
  pipeline.render(scene, camera);
  const blocked = read();
  const occludedMaximum = blocked.reduce((maximum, value, index) => index % 4 === 3 ? maximum : Math.max(maximum, value), 0);
  scene.remove(blocker);
  pipeline.render(scene, camera);
  const capture = canvas.toDataURL("image/png");
  const framebufferError = gl.getError();
  pipeline.dispose(); detachDreamEmission(group);
  geometry.dispose(); native.dispose(); blockerGeometry.dispose(); blockerMaterial.dispose();
  sentinelGeometry.dispose(); sentinelMaterial.dispose();
  renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
  return { kind, pixelRatio, status, renderedSubjects, reference, near, far, hueSpread, centerDifference, outsideDifference,
    productionMaterialPreserved, productionEmissive,
    unauthorizedExteriorMaximum: Math.max(...forbiddenPixel), occludedMaximum, framebufferError, capture };
}
