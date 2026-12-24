import test from "node:test";
import assert from "node:assert/strict";
import * as THREE from "three";
import { DeckLens } from "../app/deckLens";

function fixture(complete = true) {
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1.4, .025, 200);
  const targets: THREE.WebGLRenderTarget[] = [], passes: THREE.Scene[] = [];
  const size = new THREE.Vector2(1401, 879);
  let active: THREE.WebGLRenderTarget | null = null;
  const gl = {
    FRAMEBUFFER_COMPLETE: 1,
    getInternalformatParameter: () => new Int32Array([4, 2]),
    checkFramebufferStatus: () => Number(complete),
  };
  const renderer = {
    capabilities: {maxSamples: 4},
    autoClear: false,
    getContext: () => gl,
    getDrawingBufferSize: (out: THREE.Vector2) => out.copy(size),
    getRenderTarget: () => active,
    setRenderTarget(target: THREE.WebGLRenderTarget | null) {
      active = target;
      if (target) targets.push(target);
    },
    render(subject: THREE.Scene) { passes.push(subject); },
  };
  const lens = new DeckLens(renderer as unknown as THREE.WebGLRenderer);
  return {renderer, size, scene, camera, passes, targets, lens};
}

test("the portrait pass keeps full resolution MSAA and puts both sides of the focus plane in signed depth units", () => {
  const {renderer, size, scene, camera, passes, targets, lens} = fixture();
  lens.render(scene, camera, .095, .014);
  assert.equal(passes.filter(input => input === scene).length, 1);
  assert.equal(renderer.getRenderTarget(), null);
  assert.equal(renderer.autoClear, false);
  assert.deepEqual(targets.map(t => [t.width, t.height, t.samples]), [[1401,879,4],[701,440,0],[701,440,0]]);
  assert.ok(targets[0].depthTexture);
  const screen = passes.at(-1)!.children[0] as THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  const uniforms = screen.material.uniforms;
  const convert = (distance: number) => {
    const ndc = new THREE.Vector3(0,0,-distance).applyMatrix4(camera.projectionMatrix);
    const lens = uniforms.lens.value as THREE.Vector2;
    return lens.x + (ndc.z * .5 + .5) * lens.y;
  };
  assert.ok(Math.abs(convert(.095)) < 1e-6);
  assert.ok(convert(.07) < -1 && convert(.2) > 1);
  assert.equal(uniforms.strength.value, 1);
  size.set(430, 874);
  lens.render(scene, camera, .30, .014);
  assert.ok(uniforms.strength.value < .01);
  assert.equal(targets[0], targets[3]);
  assert.equal(targets[0].width, 430);
  assert.equal(targets[1].height, 437);
  let released = 0;
  for (const target of new Set(targets)) target.addEventListener("dispose", () => { released++; });
  lens.dispose();
  assert.equal(released, 3);
});

test("an invalid focus or incomplete framebuffer leaves the ordinary scene and renderer intact", () => {
  const {renderer, scene, camera, passes, targets, lens} = fixture(false);
  lens.render(scene, camera, 0, 0);
  assert.equal(targets.length, 0);
  lens.render(scene, camera, .13, .02);
  lens.render(scene, camera, .13, .02);
  assert.equal(targets.length, 1);
  assert.deepEqual(passes, [scene, scene, scene]);
  assert.equal(renderer.getRenderTarget(), null);
  assert.equal(renderer.autoClear, false);
  lens.dispose();
});
