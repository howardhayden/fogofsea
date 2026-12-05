import * as THREE from "three";
import type { CloudRegime } from "./environmentVisuals";
import type { ScenePaintTextures } from "./scenePaintTextures";
import type { ViewLayer } from "./viewModel";

export const nightPanoramaUrl = new URL("./art/painted-night.webp", import.meta.url).href;

/** In air the polar curtains remain the brightest light. The dedicated star
 * view sees the full painted background even when the aurora is active below. */
export function nightSkyExposure(layer: ViewLayer, auroraVisible: boolean) {
  return auroraVisible && layer !== "stars" ? 0.135 : 0.40;
}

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
  material: THREE.MeshBasicMaterial, strength: number, lightTheme: boolean, exposure: number, textures: ScenePaintTextures, onReady?: () => void,
) {
  if (strength <= 0 || typeof document === "undefined") return;
  textures.bind(nightPanoramaUrl, material, texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
  }, texture => {
    material.map = texture;
    material.onBeforeCompile = shader => {
      shader.uniforms.nightPaintStrength = { value: strength * (lightTheme ? .79 : .94) };
      shader.uniforms.nightPaintExposure = { value: exposure };
      shader.fragmentShader = 'uniform float nightPaintStrength;\nuniform float nightPaintExposure;\n' + shader.fragmentShader.replace(
        '#include <map_fragment>', '',
      ).replace('#include <color_fragment>', `#include <color_fragment>
        vec3 paint = texture2D(map, vMapUv).rgb * nightPaintExposure;
        diffuseColor.rgb = mix(diffuseColor.rgb, paint, nightPaintStrength);`);
    };
    material.customProgramCacheKey = () => "painted-night-river-v1";
    material.needsUpdate = true;
    onReady?.();
  });
}

export function nightSkyCrop(heading: number, elevation: number) {
  const bearing = (heading % 360 + 360) % 360;
  const u = (1.25 - bearing / 360) % 1;
  const center = u < .5 ? u + 1 : u;
  return `translate(${-50 * center}%, ${-50 + elevation / 1.8}%)`;
}
