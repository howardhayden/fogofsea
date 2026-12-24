import * as THREE from "three";
import { finishStage } from "./finishStage";
import { webEngine } from "./webEngine";

// Periodic, wind-aligned short waves. Summing a band of harmonics once lets
// the GPU sample filtered slopes at several lengths without tracing waves in
// every pixel. Each channel is centered at 0.5, with 3 standard deviations
// of headroom for sharp crests. No live scene state is baked into the tile.
const side = 256;
let spectrum: Uint8Array | undefined;

function* bakeSpectrum() {
  if (webEngine) {
    const advance = webEngine.ocean_spectrum as () => number;
    for (;;) {
      yield;
      const offset = advance();
      if (offset) {
        // The texture must survive growth or reuse of the module's memory.
        return new Uint8Array(webEngine.memory.buffer, offset, side * side * 4).slice();
      }
    }
  }
  const count = side * side;
  const bands = Array.from({ length: 4 }, () => new Float32Array(count));
  const [dx, dy, height, curvature] = bands;
  const sin = Float32Array.from({ length: side }, (_, i) => Math.sin(i * 2 * Math.PI / side));
  const mask = side - 1;
  const fract = (x: number) => x - Math.floor(x);
  for (let i = 1; i <= 64; i++) {
    if(i%4===1)yield;
    // Integer wavevectors make both the value and its derivative periodic.
    const k = 5 * Math.pow(7, fract(i * 0.754877666));
    const angle = (fract(i * 0.569840296) - 0.5) * 1.93;
    const kx = Math.round(k * Math.cos(angle)), ky = Math.round(k * Math.sin(angle));
    const phase = Math.round(side * fract(i * 0.414213562 * i));
    const amplitude = 1 / k;
    for (let y = 0; y < side; y++) {
      for (let x = 0, p = y * ky + phase; x < side; x++, p += kx) {
        const j = y * side + x;
        const h = sin[p & mask] * amplitude;
        const gradient = sin[(p + side / 4) & mask] * amplitude;
        dx[j] += kx * gradient;
        dy[j] += ky * gradient;
        height[j] += h;
        curvature[j] += (kx * kx + ky * ky) * h;
      }
    }
  }
  const pixels = new Uint8Array(count * 4);
  for(const [channel,band] of bands.entries()) {
    yield;
    let power = 0;
    for (let i = 0; i < count; i++) power += band[i] ** 2;
    const scale = 42 / Math.sqrt(power / count);
    for (let i = 0; i < count; i++) {
      pixels[i * 4 + channel] = Math.round(THREE.MathUtils.clamp(127.5 + band[i] * scale, 0, 255));
    }
  }
  return pixels;
}

/** Keep the 256 KiB CPU data across camera transitions. The GPU copy and
 * mip chain belong to one water material and follow its disposal lifecycle. */
export function createOceanSpectrum() {
  return finishStage(stageOceanSpectrum());
}

export function* stageOceanSpectrum() {
  // Publish only a complete tile. A synchronous caller can also finish
  // the same deterministic tile while this preparation is suspended.
  const pixels = spectrum ?? (yield* bakeSpectrum());
  const texture = new THREE.DataTexture(spectrum ??= pixels, side, side);
  texture.name = "wind-wave-slopes-height-curvature";
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
