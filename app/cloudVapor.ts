import * as THREE from "three";
import type { CloudMassPlan, CloudRegime } from "./environmentVisuals";

const WIDTH = 56;
const HEIGHT = 32;
const DEPTH = 32;
const noiseSize = 32;
const noise = new Float32Array(noiseSize ** 3);
let state = 0x85ebca6b;
for (let i = 0; i < noise.length; i++) {
  state ^= state << 13;
  state ^= state >>> 17;
  state ^= state << 5;
  noise[i] = (state >>> 0) / 0x100000000;
}

function vaporNoise(x: number, y: number, z: number) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const ease = (v: number) => v * v * (3 - 2 * v);
  const fx = ease(x - ix), fy = ease(y - iy), fz = ease(z - iz);
  const row = (dy: number, dz: number) => {
    const start = (((iz + dz) & 31) * noiseSize + ((iy + dy) & 31)) * noiseSize;
    const a = noise[start + (ix & 31)];
    return a + (noise[start + ((ix + 1) & 31)] - a) * fx;
  };
  const front = row(0, 0) * (1 - fy) + row(1, 0) * fy;
  return front * (1 - fz) + (row(0, 1) * (1 - fy) + row(1, 1) * fy) * fz;
}

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const cachedFields = new Map<string, Uint8Array<ArrayBuffer>>();

/** Bake a continuous bank of moist air, with a raised upwind head, torn lower
 * edge and a thin downwind tail. RGB derivatives give the sunlight a local
 * direction even when seen edge-on. Air outside the bank stays transparent. */
function cloudField(mass: CloudMassPlan, regime: CloudRegime) {
  const key = regime + mass.shapeSeed;
  const previous = cachedFields.get(key);
  if (previous) return previous;
  const phase = (mass.shapeSeed % 104729) / 104729 * Math.PI * 2;
  const seed = phase * 2.14;
  const layered = regime === "stratus" || regime === "nimbostratus";
  const tower = regime === "cumulonimbus";
  const wind = Math.sin(phase) < 0 ? -1 : 1;
  const fill = new Float32Array(WIDTH * HEIGHT * DEPTH);
  for (let k = 1; k < DEPTH - 1; k++) {
    const z = 2 * (k + .5) / DEPTH - 1;
    for (let i = 1; i < WIDTH - 1; i++) {
      const x = 2 * (i + .5) / WIDTH - 1;
      const u = x * wind;
      const ridge = z - .09 * Math.sin(u * 4 + phase);
      const footprint = 1 - (x / .97) ** 2 - (ridge / .88) ** 2;
      if (footprint < -.22) continue;
      const roof = Math.sqrt(Math.max(0, footprint));
      const head = Math.exp(-12 * (u + .24 + .12 * Math.sin(phase)) ** 2 - 2.9 * (ridge + .07) ** 2);
      const companion = Math.exp(-21 * (u + .61) ** 2 - 4.8 * (ridge - .13) ** 2);
      const drift = Math.exp(-23 * (u - .28) ** 2 - 3.7 * (ridge + .16) ** 2);
      const crest = -.04 + roof * ((layered ? .16 : .20) + head * (tower ? .67 : layered ? .24 : .44) + .21 * companion + .18 * drift);
      const trail = clamp((u + .22) * 1.35);
      const base = -.18 - roof * .16 + trail * .14 + .05 * Math.sin(u * 5 + ridge * 2 - phase);
      for (let j = 1; j < HEIGHT - 1; j++) {
        const y = 2 * (j + .5) / HEIGHT - 1;
        const shell = 1 - (x * x + y * y + z * z);
        if (shell <= .055 || y > crest + .32 || y < base - .19) continue;
        const broad = vaporNoise(u * 4.7 + seed, y * 3.1 + seed * .4, z * 3.5);
        const small = vaporNoise(u * 12.4 - seed, y * 8.1, z * 8.7 + seed);
        const fine = vaporNoise(u * 24.6, y * 13.5 + seed, z * 15.4);
        const lobes = (broad - .48) * .39 + (small - .50) * .19 + (fine - .50) * .072;
        const margin = Math.min((crest + lobes - y) * 2.9, (y - base + lobes * .67) * 4.4,
          footprint * .84 + lobes, (shell - .055) * 2.7);
        fill[(k * HEIGHT + j) * WIDTH + i] = clamp(margin * (2.05 + broad * .8));
      }
    }
  }
  const pixels = new Uint8Array(fill.length * 4);
  const slice = WIDTH * HEIGHT;
  for (let i = 0; i < fill.length; i++) {
    const dx = ((fill[i - 1] || 0) - (fill[i + 1] || 0)) * WIDTH;
    const dy = ((fill[i - WIDTH] || 0) - (fill[i + WIDTH] || 0)) * HEIGHT;
    const dz = ((fill[i - slice] || 0) - (fill[i + slice] || 0)) * DEPTH;
    const length = Math.max(.7, Math.hypot(dx, dy, dz));
    pixels[i * 4] = Math.round(fill[i] * 255);
    pixels[i * 4 + 1] = Math.round((.5 + .5 * dx / length) * 255);
    pixels[i * 4 + 2] = Math.round((.5 + .5 * dy / length) * 255);
    pixels[i * 4 + 3] = Math.round((.5 + .5 * dz / length) * 255);
  }
  // Keep two weather sets in CPU memory so orbiting, changing layers or time
  // can reuse a density field. Each scene owns and releases its GPU texture.
  if (cachedFields.size >= 20) cachedFields.delete(cachedFields.keys().next().value!);
  cachedFields.set(key, pixels);
  return pixels;
}

export function cloudVaporTexture(mass: CloudMassPlan, regime: CloudRegime) {
  const texture = new THREE.Data3DTexture(cloudField(mass, regime), WIDTH, HEIGHT, DEPTH);
  texture.format = THREE.RGBAFormat;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}
