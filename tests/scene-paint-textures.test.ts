import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { ScenePaintTextures } from "../app/scenePaintTextures";

function paintSession() {
  const requests: { finish: () => void; fail: () => void; texture: THREE.Texture }[] = [];
  let disposals = 0;
  const textures = new ScenePaintTextures({
    load(_url, onLoad, _onProgress, onError) {
      const texture = new THREE.Texture();
      texture.addEventListener("dispose", () => disposals++);
      requests.push({ finish: () => onLoad?.(texture), fail: () => onError?.(new Error("image")), texture });
      return texture;
    },
  });
  const view = (url: string) => {
    const material = new THREE.MeshBasicMaterial();
    textures.bind(url, material, () => {}, texture => { material.map = texture; });
    return material;
  };
  return { textures, requests, view, disposals: () => disposals };
}

test("a returning view binds warm paint synchronously and the renderer releases each map once", () => {
  const { textures, view, requests, disposals } = paintSession();
  const original = view("sky");
  const overlapping = view("sky");
  assert.equal(requests.length, 1);
  original.dispose();
  requests[0].finish();
  assert.equal(original.map, null);
  assert.equal(overlapping.map, requests[0].texture);
  overlapping.dispose();
  const returning = view("sky");
  assert.equal(returning.map, requests[0].texture);
  const ocean = view("sea");
  assert.equal(requests.length, 2);
  assert.equal(ocean.map, null);
  assert.equal(disposals(), 0);
  textures.dispose();
  requests[1].finish();
  assert.equal(ocean.map, null);
  assert.equal(disposals(), 2);
  returning.dispose();
  ocean.dispose();
  assert.equal(disposals(), 2);
});

test("a failed paint request can be retried by the next view", () => {
  const { textures, view, requests, disposals } = paintSession();
  const failed = view("sky");
  requests[0].fail();
  const retry = view("sky");
  requests[1].finish();
  assert.equal(failed.map, null);
  assert.equal(retry.map, requests[1].texture);
  textures.dispose();
  assert.equal(disposals(), 2);
  retry.dispose();
  failed.dispose();
});
