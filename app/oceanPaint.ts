import * as THREE from "three";
import type { ScenePaintTextures } from "./scenePaintTextures";
import type { WaveFieldPlan } from "./environmentVisuals";

const swatchUrl = new URL("./art/painted-swells.webp", import.meta.url).href;
const pigments = {
  day: [0x103c58, 0x20617b, 0x439696, 0xa7d3c4, 0xffe6b2],
  dawn: [0x263751, 0x365b73, 0x638c97, 0xd2b29e, 0xffdea6],
  dusk: [0x242c49, 0x404e71, 0x697e91, 0xd0a5a0, 0xffc997],
  night: [0x0b1c31, 0x162e46, 0x244856, 0x5c8193, 0xadcad4],
} as const;

/** The swatch supplies the shape of the brush marks. Its colors are separated
 * into washes, pigment on the wave shoulder, and the thin unpainted crest.
 * Re-inking these values lets a single plate serve all eight light palettes. */
export function addSurfaceWaterPaint(
  material: THREE.MeshStandardMaterial, plan: WaveFieldPlan, time: keyof typeof pigments,
  sky: THREE.Color, lightTheme: boolean, textures: ScenePaintTextures, onReady?: () => void,
) {
  const clock = { value: 0 };
  const [main, cross = main] = plan.components;
  const waveUniform = (wave: typeof main) => new THREE.Vector4(
    wave.directionX * wave.frequency, wave.directionY * wave.frequency, wave.angularSpeed, wave.phase,
  );
  const [deep, body, shoulder, crest, glint] = pigments[time].map(hex => new THREE.Color(hex));
  if (lightTheme) {
    deep.lerp(body, 0.20);
    body.lerp(shoulder, 0.18);
  }

  material.customProgramCacheKey = () => "gouache-ocean";
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, {
      seaTime: clock, seaTrain: { value: waveUniform(main) }, crossTrain: { value: waveUniform(cross) },
      seaDeep: { value: deep }, seaBody: { value: body }, seaShoulder: { value: shoulder },
      seaCrest: { value: crest }, seaGlint: { value: glint }, seaSky: { value: sky },
    });
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 seaPoint;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nseaPoint = position.xy;");
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
      varying vec2 seaPoint;
      uniform vec4 seaTrain, crossTrain;
      uniform float seaTime;
      uniform vec3 seaDeep, seaBody, seaShoulder, seaCrest, seaGlint, seaSky;
    `)
      .replace("#include <map_fragment>", "")
      .replace("#include <opaque_fragment>", `
        float roll = dot(seaPoint, seaTrain.xy) - seaTime * seaTrain.z + seaTrain.w;
        float crossing = dot(seaPoint, crossTrain.xy) - seaTime * crossTrain.z + crossTrain.w;
        float face = 0.5 + 0.32 * sin(roll) + 0.18 * sin(crossing);
        vec3 paint = mix(seaDeep, seaBody, 0.22 + 0.52 * face);
        float lightEdge = 0.0, glintTip = 0.0;
        #ifdef USE_MAP
          // Keep both sets of brushmarks fixed in the world when orbiting.
          // Slightly different headings and periods break the plate's repeat.
          vec2 p = seaPoint + vec2(sin(crossing), sin(roll)) * vec2(0.55, 0.34);
          p += vec2(1.75 * sin(seaPoint.y * 0.13 + seaPoint.x * 0.035),
            1.35 * sin(seaPoint.x * 0.16 - seaPoint.y * 0.045));
          vec2 drift = normalize(seaTrain.xy) * seaTime * 0.12;
          vec2 uv = (p - drift) * vec2(0.041, 0.047);
          vec2 crossUv = vec2(p.x * 0.91 + p.y * 0.42, p.y * 0.91 - p.x * 0.42)
            * vec2(0.105, 0.118) - drift * 0.047 + vec2(0.23, 0.64);
          vec3 stroke = texture2D(map, uv).rgb;
          vec3 chop = texture2D(map, crossUv).rgb;
          float quiet = 1.0 - smoothstep(38.0, 145.0, length(vViewPosition));
          float wash = smoothstep(0.105, 0.39, stroke.g + (chop.g - 0.21) * 0.24);
          float glaze = smoothstep(0.23, 0.49, stroke.g) * (0.74 + face * 0.26);
          paint = mix(paint, seaBody, wash * (0.70 + 0.23 * quiet));
          paint = mix(paint, seaShoulder, glaze * (0.45 + 0.40 * quiet));
          lightEdge = smoothstep(0.19, 0.72, stroke.r) * (0.52 + face * 0.38);
          lightEdge += smoothstep(0.32, 0.80, chop.r) * (0.13 + glaze * 0.15);
          lightEdge *= quiet;
          glintTip = smoothstep(0.52, 0.86, stroke.r) * quiet;
        #endif
        float fresnel = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.8);
        paint = mix(paint, seaSky, fresnel * 0.22);
        float sunward = 0.0;
        #if NUM_DIR_LIGHTS > 0
          vec3 up = normalize(mat3(viewMatrix) * vec3(0,1,0));
          sunward = smoothstep(0.47, 0.97, dot(normalize(vViewPosition), reflect(-directionalLights[0].direction, up)));
        #endif
        vec3 litCrest = mix(seaCrest, seaGlint, 0.06 + sunward * 0.82);
        paint = mix(paint, litCrest, clamp(lightEdge + glintTip * (0.08 + sunward * 0.20), 0.0, 1.0));
        outgoingLight = mix(paint, outgoingLight, 0.095);
        #include <opaque_fragment>
      `);
  };
  if (typeof document !== "undefined") {
    textures.bind(swatchUrl, material, texture => {
      // RGB is used as pigment density, not as scene-linear radiance.
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.anisotropy = 4;
    }, texture => {
      material.map = texture;
      material.needsUpdate = true;
      onReady?.();
    });
  }
  return clock;
}
