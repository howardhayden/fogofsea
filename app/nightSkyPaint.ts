import * as THREE from "three";
import type { CloudRegime } from "./environmentVisuals";
import type { ViewLayer } from "./viewModel";

export const nightPanoramaUrl = new URL("./art/night-panorama.png", import.meta.url).href;

/** Only admitted celestial dust is painted. The underwater sightline stays clear. */
export function nightSkyPaintStrength(
  time: string, layer: ViewLayer, visibleFields: number, horizonDensity: number, clouds: CloudRegime = "clear",
) {
  if (!visibleFields || layer === "subsurface" || time === "day") return 0;
  const darkness = time === "night" ? 1 : time === "dusk" ? 0.13 : 0.08;
  if (layer === "stars") return darkness;
  const transmission = 1 - THREE.MathUtils.smoothstep(horizonDensity, 0.009, 0.034);
  const openness = { clear: 1, cumulus: .66, altocumulus: .66, stratocumulus: .22,
    stratus: 0, nimbostratus: 0, cumulonimbus: 0 }[clouds];
  return darkness * transmission * openness;
}

/** Sample the original panorama on the native sky canopy in one draw. Wait
 * for decoding before exposing the sampler, including for a still frame.
 * A disposed scene abandons its request safely if the player changes view. */
export function paintNightCanopy(
  material: THREE.MeshBasicMaterial, strength: number, lightTheme: boolean, onReady?: () => void,
) {
  if (strength <= 0 || typeof document === "undefined") return;
  let live = true;
  const texture = new THREE.TextureLoader().load(nightPanoramaUrl, () => {
    if (!live) return;
    material.map = texture;
    material.onBeforeCompile = shader => {
      shader.uniforms.nightPaintStrength = { value: strength * (lightTheme ? .79 : .94) };
      shader.fragmentShader = 'uniform float nightPaintStrength;\n' + shader.fragmentShader.replace(
        '#include <map_fragment>', '',
      ).replace('#include <color_fragment>', `#include <color_fragment>
        vec3 paint = texture2D(map, vMapUv).rgb;
        diffuseColor.rgb = mix(diffuseColor.rgb, paint, nightPaintStrength);`);
    };
    material.customProgramCacheKey = () => "night-sky-pigment-v1";
    material.needsUpdate = true;
    onReady?.();
  });
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  material.addEventListener("dispose", () => {
    live = false;
    texture.dispose();
  });
}

export function nightSkyCrop(heading: number, elevation: number) {
  const u = (1.25 - heading / 360) % 1;
  const center = u < .5 ? u + 1 : u;
  return `translate(${-50 * center}%, ${-50 + elevation / 1.8}%)`;
}
