import * as THREE from "three";

type Ready = (texture: THREE.Texture | null) => void;
type Paint = { texture: THREE.Texture; loaded: boolean; waiting: Set<Ready> };

/** The panorama and sea plate are renderer assets. Individual views have
 * different materials and exposure, but share the decoded image and GPU map. */
export class ScenePaintTextures {
  private readonly entries = new Map<string, Paint>();

  constructor(private readonly loader: Pick<THREE.TextureLoader, "load"> = new THREE.TextureLoader()) {}

  bind(url: string, material: THREE.Material, configure: (texture: THREE.Texture) => void, apply: (texture: THREE.Texture) => void) {
    let paint = this.entries.get(url);
    if (!paint) {
      const waiting = new Set<Ready>();
      const texture = this.loader.load(url, decoded => {
        const entry = this.entries.get(url);
        if (entry?.texture !== decoded) return;
        entry.loaded = true;
        for (const notify of waiting) notify(decoded);
        waiting.clear();
      }, undefined, () => {
        // A failed fetch can be retried by the next view.
        if (this.entries.get(url)?.texture !== texture) return;
        this.entries.delete(url);
        for (const notify of waiting) notify(null);
        waiting.clear();
        texture.dispose();
      });
      configure(texture);
      paint = { texture, loaded: false, waiting };
      this.entries.set(url, paint);
    }
    if (paint.loaded) {
      apply(paint.texture);
      return;
    }
    const { waiting } = paint;
    const cancel = () => {
      waiting.delete(ready);
      material.removeEventListener("dispose", cancel);
    };
    const ready: Ready = texture => {
      cancel();
      if (texture) apply(texture);
    };
    waiting.add(ready);
    material.addEventListener("dispose", cancel);
  }

  // A decoded image can still cost a full upload and mip pyramid on
  // first use. Initialize one texture per step, reusing Three's version
  // checks when another scene has already used the map.
  *upload(renderer:THREE.WebGLRenderer) {
    for (const paint of this.entries.values()) {
      if (!paint.loaded) continue;
      renderer.initTexture(paint.texture);
      yield;
    }
  }

  dispose() {
    for (const { texture, waiting } of this.entries.values()) {
      for (const notify of waiting) notify(null);
      waiting.clear();
      texture.dispose();
    }
    this.entries.clear();
  }
}
