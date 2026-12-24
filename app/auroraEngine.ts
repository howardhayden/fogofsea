import * as THREE from "three";
import { auroraCurtainStrength, type AuroraBandPlan, type AuroraPlan } from "./environmentVisuals";

/**
 * The flow field in this independent aurora engine adapts the progressive
 * domain-warp organization and smooth vector-grid interpolation documented by
 * FastNoise Lite's GLSL implementation (MIT, Jordan Peck and contributors):
 * https://github.com/Auburn/FastNoiseLite/blob/master/GLSL/FastNoiseLite.glsl
 *
 * FOG OF SEA supplies original WebGL-1-compatible hashing, three-dimensional
 * spline-curtain geometry, faceting, colour, fog integration, lifecycle, and
 * reduced-motion behavior. FastNoise Lite is not bundled as a dependency.
 */

export const AURORA_ENGINE_LIMITS = {
  horizontalSegments: 72,
  verticalSegments: 10,
  veilCount: 5,
  maxCurtains: 7,
  maxTriangles: 50_400,
  // Each veil has 1,440 distinct final corners plus the 11 vertices
  // in the first column and 36 alternating boundary vertices.
  maxVertices: 52_045,
} as const;

/** Bounded color-energy lift: brighter than the prior muted veil without
 * additive blending, white clipping, or foreground competition. */
export const AURORA_LUMINANCE_ENVELOPE = {
  base: 0.9,
  textureContribution: 0.26,
  darknessContribution: 0.06,
  textureMinimum: 0.28,
  textureMaximum: 1,
  minimum: 0.9728,
  maximum: 1.22,
} as const;

export type AuroraEngineRuntime = {
  root: THREE.Group;
  curtains: THREE.Mesh[];
  plan: AuroraPlan;
  source: "fastnoise-lite-domain-warp-mit-adaptation";
};

function curtainVertexIndex(veil: number, column: number, row: number) {
  const rows = AURORA_ENGINE_LIMITS.verticalSegments + 1;
  const veilVertices = (AURORA_ENGINE_LIMITS.horizontalSegments + 1) * rows;
  return veil * veilVertices + column * rows + row;
}

/** Five unjoined veils follow one winding 3D centerline, never a closed slab. */
export function createAuroraSplineGeometry(band: AuroraBandPlan) {
  const columns = AURORA_ENGINE_LIMITS.horizontalSegments;
  const rows = AURORA_ENGINE_LIMITS.verticalSegments;
  const gridVertices = (columns + 1) * (rows + 1) * AURORA_ENGINE_LIMITS.veilCount;
  const capacity = AURORA_ENGINE_LIMITS.maxVertices / AURORA_ENGINE_LIMITS.maxCurtains;
  const vertices = new Float32Array(capacity * 3);
  const uvs = new Float32Array(capacity * 2);
  const veilIndices = new Uint8Array(capacity);
  let nextVertex = 0;
  const veilOffsets = [-2, -1, 0, 1, 2] as const;

  veilOffsets.forEach((veilOffset, veil) => {
    for (let column = 0; column <= columns; column += 1) {
      const u = column / columns;
      const centered = u - 0.5;
      const pathPhase = u * Math.PI * 2;
      const route = pathPhase + band.phase * 0.30;
      const endEnvelope = Math.pow(Math.max(0, Math.sin(u * Math.PI)), 0.48);
      // The emitting foot winds through space. Vertical columns share this
      // foot at every altitude, so a ray stays upright even at a tight bend.
      const fold = Math.sin(route * 1.8 + band.phase * 0.22);
      const bend = (u - (.51 + .10 * Math.sin(band.phase))) / .121;
      const curlEnvelope = Math.exp(-bend * bend);
      const curlX = -band.width * .095 * Math.sin(2.65 * bend) * curlEnvelope;
      const footX = centered * band.width + band.lateralBend * (.42 * Math.sin(2.45 * route) + .21 * fold)
        + curlX;
      const footY = band.verticalSpan * (.23 * Math.sin(route * 1.16)
        + .10 * Math.sin(route * 2.9 + fold) + .035 * Math.sin(route * 5.5) + .21 * curlEnvelope * Math.cos(2.1 * bend));
      const footZ = band.curvature * Math.sin(route * .84 + band.phase * .19)
        + band.rippleDepth * Math.sin(2.45 * route + fold) + band.curvature * .40 * curlEnvelope;
      const sheetLength = band.verticalSpan * (.19 + 1.09 * endEnvelope)
        * (.92 + .12 * Math.cos(2.1 * route));
      const separation = veilOffset * band.thickness * (.14 + .09 * fold);

      for (let row = 0; row <= rows; row += 1) {
        const v = row / rows;
        const rise = .80 - v;
        const x = footX + rise * band.verticalSkew * (.35 + .38 * fold) + separation * Math.sin(route);
        const y = footY + rise * sheetLength;
        const z = footZ + separation + rise * band.rippleDepth * .095;
        const i = nextVertex++;
        vertices[3 * i] = x;
        vertices[3 * i + 1] = y;
        vertices[3 * i + 2] = z;
        uvs[2 * i] = u;
        uvs[2 * i + 1] = v;
        veilIndices[i] = veil;
      }
    }
  });

  // Every triangle has a different shade, but only its final vertex
  // supplies a flat varying in WebGL 2. Keep all original corners and
  // duplicate only a final corner already claimed by another triangle.
  // This preserves winding, diagonal choice, blending order and all UVs.
  const indices = new Uint16Array(veilOffsets.length * columns * rows * 6);
  const shades = new Float32Array(capacity).fill(1);
  const claimed = new Uint8Array(gridVertices);
  let cursor = 0;
  function triangle(a: number, b: number, c: number) {
    const id = cursor / 3;
    if (claimed[c]) {
      const copy = nextVertex++;
      vertices[3 * copy] = vertices[3 * c];
      vertices[3 * copy + 1] = vertices[3 * c + 1];
      vertices[3 * copy + 2] = vertices[3 * c + 2];
      uvs[2 * copy] = uvs[2 * c];
      uvs[2 * copy + 1] = uvs[2 * c + 1];
      veilIndices[copy] = veilIndices[c];
      c = copy;
    } else claimed[c] = 1;
    shades[c] = 0.976 + ((id * 17 + band.layer * 23) % 9) / 8 * 0.024;
    indices[cursor++] = a;
    indices[cursor++] = b;
    indices[cursor++] = c;
  }

  for (let veil = 0; veil < veilOffsets.length; veil += 1) {
    for (let column = 0; column < columns; column += 1) {
      for (let row = 0; row < rows; row += 1) {
        const a = curtainVertexIndex(veil, column, row);
        const b = curtainVertexIndex(veil, column, row + 1);
        const c = curtainVertexIndex(veil, column + 1, row);
        const d = curtainVertexIndex(veil, column + 1, row + 1);
        if ((column + row + veil) % 2 === 0) {
          triangle(a, b, c);
          triangle(b, d, c);
        } else {
          triangle(a, b, d);
          triangle(a, d, c);
        }
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.name = "fastnoise-domain-warp-spline-veils";
  geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setAttribute("aVeilIndex", new THREE.BufferAttribute(veilIndices, 1));
  geometry.setAttribute("aFacetShade", new THREE.BufferAttribute(shades, 1));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

const DOMAIN_WARP_GLSL = `
  // WebGL-safe vector grid following FastNoise Lite's BasicGrid domain-warp
  // organization: Hermite-smoothed cell vectors, progressively accumulated.
  vec2 fnlGridVector(vec2 cell, float seed) {
    // A unit vector from a polynomial hash avoids three trigonometric
    // evaluations for every corner of every warp octave.
    vec3 h = fract((cell.xyx + seed) * vec3(.1031,.1030,.0973));
    h += dot(h,h.yzx + 33.33);
    vec2 d = fract((h.xx + h.yz) * h.zy) * 2.0 - 1.0;
    return d * inversesqrt(max(.0001, dot(d,d)));
  }
  vec2 fnlBasicGridWarp(vec2 point, float seed) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    vec2 hermite = local * local * (3.0 - 2.0 * local);
    vec2 x0 = mix(fnlGridVector(cell, seed), fnlGridVector(cell + vec2(1.0, 0.0), seed), hermite.x);
    vec2 x1 = mix(fnlGridVector(cell + vec2(0.0, 1.0), seed), fnlGridVector(cell + vec2(1.0), seed), hermite.x);
    return mix(x0, x1, hermite.y);
  }
  vec2 fnlProgressiveDomainWarp(vec2 point, float seed, float time) {
    vec2 warped = point;
    float frequency = 0.72;
    float amplitude = 0.52;
    for (int octave = 0; octave < 3; octave++) {
      vec2 drift = vec2(time * (0.08 + float(octave) * 0.027), -time * (0.045 + float(octave) * 0.019));
      warped += fnlBasicGridWarp(warped * frequency + drift, seed + float(octave) * 19.19) * amplitude;
      frequency *= 1.91;
      amplitude *= 0.48;
    }
    return warped - point;
  }
`;

function auroraMaterial(band: AuroraBandPlan, plan: AuroraPlan) {
  return new THREE.ShaderMaterial({
    name: "fastnoise-domain-warp-spline-aurora-material",
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uColor: { value: new THREE.Color(band.color) },
        uAccentColor: { value: new THREE.Color(band.accentColor) },
        uLowerEdgeColor: { value: new THREE.Color(band.lowerEdgeColor) },
        uOpacity: { value: band.opacity },
        uTime: { value: 0 },
        uPhase: { value: band.phase },
        uWaveAmplitude: { value: band.waveAmplitude },
        uWaveSpeed: { value: band.waveSpeed },
        uDarkness: { value: plan.darknessMultiplier },
        uProminence: { value: auroraCurtainStrength(band.layer) },
      },
    ]),
    vertexShader: `
      #include <common>
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uPhase;
      uniform float uWaveAmplitude;
      uniform float uWaveSpeed;
      uniform float uProminence;
      attribute float aFacetShade;
      attribute float aVeilIndex;
      varying vec2 vUv;
      flat varying float vFacetShade;
      varying float vVeilIndex;
      ${DOMAIN_WARP_GLSL}
      void main() {
        vUv = uv;
        vFacetShade = aFacetShade;
        vVeilIndex = aVeilIndex;
        float time = uTime * uWaveSpeed;
        // Sample the route once along longitude. Every vertex on that ray
        // receives the same displacement, including its point of emission.
        vec2 warp = fnlProgressiveDomainWarp(vec2(uv.x * 3.6, uPhase), uPhase * 7.31, time);
        float sideEnvelope = sin(uv.x * 3.14159265);
        float travelingFold = sin(uv.x * 17.0 + time * 0.85 + uPhase);
        vec3 transformed = position;
        transformed.x += warp.x * uWaveAmplitude * .42 * sideEnvelope;
        transformed.y += (warp.y * .61 + travelingFold * .19) * uWaveAmplitude * sideEnvelope;
        // Carry the western return fold down toward the ice horizon. Keep
        // the foot darkening naturally where it passes behind islands.
        transformed.y -= (1.0 - smoothstep(.11,.54,uv.x)) * uProminence * 3.32;
        transformed.z += (warp.x * .86 + travelingFold * .42) * uWaveAmplitude * sideEnvelope;
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform vec3 uAccentColor;
      uniform vec3 uLowerEdgeColor;
      uniform float uOpacity;
      uniform float uDarkness;
      uniform float uTime;
      uniform float uPhase;
      uniform float uWaveSpeed;
      uniform float uProminence;
      varying vec2 vUv;
      flat varying float vFacetShade;
      varying float vVeilIndex;
      float rayHash(float cell) {
        float h = fract((cell + uPhase) * .1031);
        h *= h + 33.33;
        return fract(h * h * 2.0);
      }
      void main() {
        float time = uTime * uWaveSpeed;
        float u = vUv.x;
        float sideFade = smoothstep(0.0, 0.09, u) * (1.0 - smoothstep(0.90, 1.0, u));
        float curl = sin(u * 22.0 + uPhase * .63 + 1.5 * sin(u * 8.3 - time * .25));
        float fold = sin(u * 46.0 + curl * 1.9 + time * .33);
        float hem = .79 + .062 * curl + .023 * fold + .009 * sin(u * 117.0 + fold * 2.6 + time);
        float above = hem - vUv.y;
        float tailFade = smoothstep(-.038, .048, above);
        // Irregular groups of fine, magnetic-field-aligned beams. A ray's
        // width and height belong to its longitude, not to a noisy UV sheet.
        float packet = .5 + .5 * sin(u * 26.0 + 2.15 * sin(u * 10.0 + uPhase) - time * .48);
        float grainU = u + .009 * sin(u * 23.0 - time * .43) + .0023 * fold
          + above * (.012 * curl + .011 * sin(u * 16.0 + time * .29));
        float grid = grainU * 416.0 + time * .29;
        float cell = floor(grid);
        float seed = rayHash(cell);
        float center = .24 + .52 * seed;
        float width = .065 + .27 * pow(rayHash(cell + 83.0), 2.0);
        float aa = min(.48, fwidth(grid) * .45);
        float transverse = (fract(grid) - center) / (width + aa);
        float strand = exp(-transverse*transverse) * width / (width + aa);
        float fine = .5 + .5 * sin(grainU * 1900.0 + 2.4 * sin(grainU * 301.0));
        float individual = .18 + .82 * pow(rayHash(cell + 47.0), 1.47);
        float ribbons = .5 + .5 * sin(grainU * 113.0 + 2.5 * sin(grainU * 37.0 + uPhase));
        float rays = (.24 + .41 * ribbons + 1.49 * strand * individual) * (.74 + .26 * fine);
        float rayHeight = .31 + .28 * packet + .19 * ribbons + .16 * seed * individual;
        float reach = 1.0 - smoothstep(.045, rayHeight, max(above, 0.0));
        float rim = exp(-abs(above) * 35.0);
        float footGlow = exp(-abs(above) * 11.0);
        float centerWeight = 1.0 - smoothstep(0.0, 1.6, abs(vVeilIndex - 2.0));
        float opening = .38 + .62 * smoothstep(-.86, .74, sin(u * 12.0 + .72 * uPhase + .52 * curl));
        float core = rim * (.49 + .42 * packet);
        float column = tailFade * reach * (rays * (1.08 + .76 * packet) + .12);
        float glow = footGlow * .61;
        float light = (core + column + glow) * centerWeight + (glow + column * .42) * (1.0 - centerWeight) * .46;
        float edge = smoothstep(.005, .10, vUv.y) * (1.0 - smoothstep(.885, 1.0, vUv.y));
        float alpha = min(.93, uOpacity * sideFade * opening * uProminence * light) * edge;
        if (alpha < .0025) discard;
        float peak = smoothstep(.11, .57, above) * (.42 + .54 * packet);
        vec3 bodyColor = mix(uColor, uAccentColor, .06 + peak * .75);
        float highVeil = smoothstep(.18, .54, above + .08 * curl + .037 * ribbons);
        vec3 upperColor = mix(vec3(.33,.19,.88), vec3(.84,.18,.51), packet);
        bodyColor = mix(bodyColor,upperColor, highVeil*.80);
        float turningLight = smoothstep(.76, .995, .5 + .5 * sin(u * 22.0 + uPhase + .7 * curl));
        float lowerEdgeMix = smoothstep(.56, .805, vUv.y) * (.26 * footGlow + .74 * rim)
          * turningLight * .91;
        vec3 verticalColor = mix(bodyColor, uLowerEdgeColor, lowerEdgeMix);
        vec3 litHem = mix(verticalColor, vec3(.51, 1.0, .66), rim * .32 * (1.0 - turningLight));
        float luminance = clamp(.28 + .47 * rays * reach + .25 * rim, .28, 1.0);
        float colorEnergy = ${AURORA_LUMINANCE_ENVELOPE.base.toFixed(2)}
          + luminance * ${AURORA_LUMINANCE_ENVELOPE.textureContribution.toFixed(2)}
          + uDarkness * ${AURORA_LUMINANCE_ENVELOPE.darknessContribution.toFixed(2)};
        gl_FragColor = vec4(litHem * colorEnergy * vFacetShade, alpha);
        #include <fog_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    forceSinglePass: true,
    depthWrite: false,
    depthTest: true,
    fog: true,
    side: THREE.DoubleSide,
    blending: THREE.NormalBlending,
    toneMapped: false,
  });
}

export function createAuroraEngine(scene: THREE.Scene, plan: AuroraPlan): AuroraEngineRuntime {
  const root = new THREE.Group();
  root.name = "fastnoise-domain-warp-aurora-engine";
  const curtains = plan.visible ? plan.bands.slice(0, AURORA_ENGINE_LIMITS.maxCurtains).map((band, index) => {
    const mesh = new THREE.Mesh(createAuroraSplineGeometry(band), auroraMaterial(band, plan));
    mesh.name = `${plan.hemisphere}-snaking-aurora-${index + 1}`;
    mesh.position.set(band.x, band.height, band.depth);
    mesh.rotation.y = band.tilt;
    mesh.rotation.x = band.pitch;
    mesh.rotation.z = band.roll;
    mesh.renderOrder = -14;
    mesh.frustumCulled = false;
    Object.assign(mesh.userData, {
      baseX: band.x, baseY: band.height, baseZ: band.depth,
      baseRotationX: band.pitch, baseRotationY: band.tilt, baseRotationZ: band.roll,
      baseOpacity: band.opacity, phase: band.phase,
      lowerEdgeColor: band.lowerEdgeColor,
      layer: band.layer, hemisphere: plan.hemisphere,
      lateralDrift: band.lateralDrift, verticalDrift: band.verticalDrift,
      depthDrift: band.depthDrift, primaryPeriod: band.primaryPeriod,
      secondaryPeriod: band.secondaryPeriod, veilCount: AURORA_ENGINE_LIMITS.veilCount,
    });
    root.add(mesh);
    return mesh;
  }) : [];
  scene.add(root);
  return { root, curtains, plan, source: "fastnoise-lite-domain-warp-mit-adaptation" };
}

/** Asynchronous route drift and shallow breathing; reduced motion is stable. */
export function updateAuroraEngine(runtime: AuroraEngineRuntime | null, elapsed: number, reducedMotion: boolean) {
  if (!runtime) return;
  const time = reducedMotion ? 0 : Math.max(0, elapsed);
  runtime.curtains.forEach((curtain, index) => {
    const phase = curtain.userData.phase as number;
    const primary = Math.sin(time / curtain.userData.primaryPeriod * Math.PI * 2 + phase);
    const secondary = Math.sin(time / curtain.userData.secondaryPeriod * Math.PI * 2 + phase * 0.61 + index * 0.37);
    const tertiary = Math.sin(time / (curtain.userData.primaryPeriod * 0.53) * Math.PI * 2 + phase * 1.29);
    const organic = primary * 0.48 + secondary * 0.33 + tertiary * 0.19;
    curtain.position.x = curtain.userData.baseX + (reducedMotion ? 0 : organic * curtain.userData.lateralDrift);
    curtain.position.y = curtain.userData.baseY + (reducedMotion ? 0 : (secondary * 0.67 + tertiary * 0.33) * curtain.userData.verticalDrift);
    curtain.position.z = curtain.userData.baseZ + (reducedMotion ? 0 : (primary * 0.48 - secondary * 0.35 + tertiary * 0.17) * curtain.userData.depthDrift);
    curtain.rotation.y = curtain.userData.baseRotationY + (reducedMotion ? 0 : organic * 0.018);
    curtain.rotation.x = curtain.userData.baseRotationX + (reducedMotion ? 0 : (secondary * 0.021 + tertiary * 0.014));
    curtain.rotation.z = curtain.userData.baseRotationZ + (reducedMotion ? 0 : (primary * 0.018 - secondary * 0.012));
    if (curtain.material instanceof THREE.ShaderMaterial) {
      curtain.material.uniforms.uTime.value = time;
      const breath = reducedMotion ? 0.94 : 0.9 + (organic * 0.5 + 0.5) * 0.1;
      curtain.material.uniforms.uOpacity.value = curtain.userData.baseOpacity * breath;
    }
  });
}
