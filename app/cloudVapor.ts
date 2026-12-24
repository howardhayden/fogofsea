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
 * edge and a thin downwind tail. Bake directional transmittance into the
 * field to avoid a secondary light march per pixel on mobile GPUs. */
function cloudField(mass: CloudMassPlan, regime: CloudRegime, sun: THREE.Vector3) {
  const key = [regime, mass.shapeSeed, ...sun.toArray().map(n => n.toFixed(4))].join("/");
  const previous = cachedFields.get(key);
  if (previous) return previous;
  const phase = (mass.shapeSeed % 104729) / 104729 * Math.PI * 2;
  const seed = phase * 2.14;
  const layered = regime === "stratus" || regime === "nimbostratus";
  const tower = regime === "cumulonimbus";
  const wind = Math.sin(phase) < 0 ? -1 : 1;
  // Each cell grows from the same condensation level, with a rounded
  // top and a low shoulder facing the prevailing flow. The array describes
  // a single density boundary. No translucent spheres are drawn.
  const random = (n: number) => noise[(mass.shapeSeed + Math.imul(n, 2731)) & 32767];
  const cells = Array.from({ length: 8 + Math.floor(random(1) * 7) }, (_, n) => {
    const i = n * 6 + 13;
    const center = n === 0 ? -.13 + .25 * Math.sin(phase) : random(i) * 1.56 - .78;
    const lift = Math.max(.16, 1 - Math.abs(center + .16) * .89);
    return {
      u: center,
      z: n === 0 ? -.08 : random(i+1) * 1.09 - .53,
      radius: n === 0 ? .31 : .12 + random(i+2) * .24,
      spread: n === 0 ? .44 : .22 + .35 * random(i+3),
      height: (n === 0 ? .80 : .21 + random(i+4) * .71) * lift * (tower ? 1.29 : layered ? .39 : 1),
    };
  });
  const envelope = (tower ? .96 : .75) * (.73 + .27 * random(9));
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
      const trail = clamp((u + .38) * 1.06);
      const base = -.207 - roof * .055 + trail * .045 + .027 * Math.sin(u * 5 + ridge * 2 - phase);
      const edge = vaporNoise(u * 4.6 + seed, seed * .47, ridge * 3.9);
      let crest = -.063 + .116 * roof + .19 * (edge - .5);
      let crown = 0;
      for (const cell of cells) {
        const span = 1 - ((u - cell.u) / cell.radius) ** 2 - ((ridge - cell.z) / cell.spread) ** 2;
        if (span <= 0) continue;
        crown = Math.max(crown, cell.height * Math.sqrt(span));
      }
      crest += crown * envelope;
      for (let j = 1; j < HEIGHT - 1; j++) {
        const y = 2 * (j + .5) / HEIGHT - 1;
        const shell = 1 - (x * x + y * y + z * z);
        if (shell <= .055 || y > crest + .32 || y < base - .19) continue;
        const broad = vaporNoise(u * 4.7 + seed, y * 3.1 + seed * .4, z * 3.5);
        const small = vaporNoise(u * 12.4 - seed, y * 8.1, z * 8.7 + seed);
        const fine = vaporNoise(u * 24.6, y * 13.5 + seed, z * 15.4);
        const lobes = (broad - .49) * .30 + (small - .50) * .195 + (fine - .50) * .121;
        const margin = Math.min((crest + lobes - y) * 3.6, (y - base + lobes * .62) * 4.4,
          footprint * .91 + lobes + .7 * (edge - .59), (shell - .055) * 2.7);
        const head = clamp(.68 + crown * 1.36 + (edge - .5) * 1.13);
        fill[(k * HEIGHT + j) * WIDTH + i] = clamp(margin * (2.6 + broad * .8)) * head * (.87 + .13 * small);
      }
    }
  }
  const pixels = new Uint8Array(fill.length * 4);
  const slice = WIDTH * HEIGHT;
  // Each sample travels farther toward the sun through the ellipsoid.
  // Offsets are constant over a weather bank. Using two closely spaced
  // probes near its edge preserves thin translucent silver linings.
  const probes = [.068, .165, .33, .62].map(distance => {
    const x = Math.round(sun.x * WIDTH * .5 * distance);
    const y = Math.round(sun.y * HEIGHT * .5 * distance);
    const z = Math.round(sun.z * DEPTH * .5 * distance);
    return { x, y, z, offset: x + y * WIDTH + z * slice };
  });
  for (let i = 0; i < fill.length; i++) {
    if (fill[i] === 0) continue;
    const x = i % WIDTH, y = Math.floor(i / WIDTH) % HEIGHT, z = Math.floor(i / slice);
    let thickness = 0;
    for (let n = 0; n < probes.length; n++) {
      const p = probes[n];
      if (x + p.x < 0 || x + p.x >= WIDTH || y + p.y < 0 || y + p.y >= HEIGHT
        || z + p.z < 0 || z + p.z >= DEPTH) break;
      thickness += fill[i + p.offset] * (.56 + n * .22);
    }
    const dx = (fill[i - 1] - fill[i + 1]) * WIDTH;
    const dy = (fill[i - WIDTH] - fill[i + WIDTH]) * HEIGHT;
    const dz = (fill[i - slice] - fill[i + slice]) * DEPTH;
    const length = Math.max(.7, Math.hypot(dx, dy, dz));
    const facing = clamp((dx * sun.x + dy * sun.y + dz * sun.z) / length);
    // Preweight light by density so trilinear interpolation toward empty
    // space cannot introduce a dark line at the transparent boundary.
    const density = fill[i] * 255;
    pixels[i * 4] = Math.round(density);
    pixels[i * 4 + 1] = Math.round(density * Math.exp(-thickness * 1.25));
    pixels[i * 4 + 2] = Math.round(density * facing);
    pixels[i * 4 + 3] = Math.round(density * (.5 + .5 * dy / length));
  }
  // Keep two weather sets in CPU memory so orbiting, changing layers or time
  // can reuse a density field. Each scene owns and releases its GPU texture.
  if (cachedFields.size >= 20) cachedFields.delete(cachedFields.keys().next().value!);
  cachedFields.set(key, pixels);
  return pixels;
}

export function cloudVaporTexture(mass: CloudMassPlan, regime: CloudRegime,
  sun = new THREE.Vector3(-.45, .78, .43).normalize()) {
  const texture = new THREE.Data3DTexture(cloudField(mass, regime, sun), WIDTH, HEIGHT, DEPTH);
  texture.format = THREE.RGBAFormat;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}
