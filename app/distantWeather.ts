import { convectiveDeck, cloudDeckShader } from "./convectiveDeck";
import * as THREE from "three";
import type { AtmospherePlan } from "./environmentVisuals";

const size = 256;
let sheet: Uint8Array<ArrayBuffer> | undefined;

/** The red channel holds seamless billows, green and blue store their
 * slopes, and alpha holds long-wave turbulence. Bake once, reuse in all
 * directions and across games. The shader samples it at three scales. */
function weatherSheet() {
  if (!sheet) {
    const pixels = new Uint8Array(size * size * 4);
    const field = new Float32Array(size * size);
    const random = new Float32Array(size * size);
    let state = 0x29f725d9;
    for (let i = 0; i < random.length; i++) {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      random[i] = (state >>> 0) / 0xffffffff;
    }
    const sample = (x: number, y: number, period: number, offset: number) => {
      const tx = x * period / size, ty = y * period / size;
      const i = Math.floor(tx), j = Math.floor(ty);
      const ix = (i + 1) % period, iy = (j + 1) % period;
      const u = THREE.MathUtils.smoothstep(tx - i, 0, 1), v = THREE.MathUtils.smoothstep(ty - j, 0, 1);
      const a = THREE.MathUtils.lerp(random[offset + i + j * period], random[offset + ix + j * period], u);
      const b = THREE.MathUtils.lerp(random[offset + i + iy * period], random[offset + ix + iy * period], u);
      return THREE.MathUtils.lerp(a, b, v);
    };
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const broad = sample(x, y, 6, 0);
      const detail = sample(x, y, 13, 64) * .52 + sample(x, y, 29, 256) * .27
        + sample(x, y, 57, 1100) * .14 + sample(x, y, 123, 4400) * .07;
      field[i] = .51 * broad + .49 * detail;
      pixels[i * 4] = Math.round(field[i] * 255);
      pixels[i * 4 + 3] = Math.round(sample(x, y, 5, 20100) * 255);
    }
    const slope = (difference: number) => Math.round(255 * THREE.MathUtils.clamp(.5 + 3.6 * difference, 0, 1));
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = y * size + x;
      pixels[i * 4 + 1] = slope(field[y * size + (x + size - 2) % size] - field[y * size + (x + 2) % size]);
      pixels[i * 4 + 2] = slope(field[(y + size - 2) % size * size + x] - field[(y + 2) % size * size + x]);
    }
    sheet = pixels;
  }
  const texture = new THREE.DataTexture(sheet, size, size);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

/** A high wind layer surrounds the lower, individually ray-marched banks.
 * Project against the viewing ray for continuous 360-degree coverage with
 * perspective compression at the horizon. Keep all extra texture sampling
 * above the waterline and off the dedicated celestial view. */
export function createWindLayer(
  plan: AtmospherePlan, sun: THREE.Vector3, lit: THREE.Color, shade: THREE.Color, rim: THREE.Color,
) {
  const regime = plan.clouds.regime;
  const cover = {
    clear: 0, cumulus: .31, altocumulus: .35, stratocumulus: .63,
    stratus: .84, nimbostratus: .92, cumulonimbus: .97,
  }[regime];
  if (!cover) return null;
  const sheetMap = weatherSheet();
  const deck = convectiveDeck();
  const time = { value: 0 };
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true, toneMapped: false,
    side: THREE.BackSide,
    uniforms: {
      uDeck: { value: deck },
      uSheet: { value: sheetMap }, uTime: time, uSun: { value: sun },
      uLit: { value: lit }, uShade: { value: shade }, uRim: { value: rim },
      uOffset: { value: new THREE.Vector2((plan.seed % 1031) / 1031, (plan.seed % 907) / 907) },
      uDrift: { value: new THREE.Vector2(plan.clouds.driftX, plan.clouds.driftZ) },
      uCover: { value: cover },
      uMist: { value: THREE.MathUtils.smoothstep(plan.fog.horizonDensity, .008, .056) },
    },
    vertexShader: `
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        vec3 viewRay = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * vec4(viewRay, 1.0);
      }
    `,
    fragmentShader: cloudDeckShader,
  });
  material.addEventListener("dispose", () => { sheetMap.dispose(); deck.dispose(); });
  // Between the distant astronomical bodies and the near weather. The
  // partial sphere avoids a full-screen fill when looking down from Air.
  const geometry = new THREE.SphereGeometry(208, 48, 16, 0, Math.PI * 2, 0, Math.PI * .5);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "maritime-high-cloud-deck";
  mesh.frustumCulled = false;
  mesh.renderOrder = -13;
  return { mesh, time, sheetMap };
}

/** Match the very last water rows to the air. Follow the apparent horizon
 * down as the camera rises, so the painted night panorama and the sea have
 * a continuous band of scattered light between them. */
export function createHorizonMist(color: THREE.Color, density: number) {
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true, toneMapped: false,
    side: THREE.BackSide,
    uniforms: {
      uHaze: { value: color },
      uWidth: { value: .085 + 2.2 * density },
    },
    vertexShader: `
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vDirection;
      uniform vec3 uHaze;
      uniform float uWidth;
      void main() {
        float height = max(0.0, cameraPosition.y);
        float edge = -height / length(vec2(240.0, height));
        float altitude = normalize(vDirection).y - edge;
        float amount = 1.0 - smoothstep(.005, uWidth, altitude);
        gl_FragColor = vec4(uHaze, amount * amount);
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(180, 48, 10, 0, Math.PI * 2, 1.31, .91), material);
  mesh.name = "maritime-horizon-haze";
  mesh.frustumCulled = false;
  mesh.renderOrder = -19;
  return mesh;
}
