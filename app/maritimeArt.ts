import * as THREE from "three";
import { sampleWaveField, type WaveFieldPlan } from "./environmentVisuals";

type Point = [number, number, number];
type Outline = readonly (readonly [number, number])[];

// Rings run from the transom around the bow. Separate faces retain hard chines
// and allow hull, deck, glazing and markings to share a single draw call.
const hullOutline: Outline = [
  [-0.94, -0.7], [-0.70, -1], [0.32, -0.93], [0.73, -0.58], [1, 0],
  [0.73, 0.58], [0.32, 0.93], [-0.70, 1], [-0.94, 0.7],
];
const flightDeckOutline: Outline = [
  [-1, -0.73], [-0.83, -1], [0.64, -1], [0.96, -0.64], [1, 0.41],
  [0.76, 0.72], [0.29, 0.72], [0.03, 1], [-0.91, 1], [-1, 0.77],
];
const cabinOutline: Outline = [
  [-1, -0.71], [-0.83, -1], [0.62, -1], [1, -0.68],
  [1, 0.68], [0.62, 1], [-0.83, 1], [-1, 0.71],
];

export function createSurfaceHull(aviation: boolean, support: boolean, hullColor: number, night: boolean) {
  const positions: number[] = [];
  const colors: number[] = [];
  const paint = new THREE.Color();
  function face(a: Point, b: Point, c: Point, tint: number) {
    positions.push(...a, ...b, ...c);
    paint.setHex(tint);
    for (const [x, y, z] of [a, b, c]) {
      const shade = 0.83 + 0.11 * Math.min(1, Math.max(0, y + 0.35)) + 0.075 * Math.cos(x * 1.62 - z * 2.2);
      colors.push(paint.r * shade, paint.g * shade, paint.b * shade);
    }
  }
  function course(outline: Outline, x: number, z: number, length: number, beam: number,
    bottom: number, top: number, lowerScale: number, upperScale: number, side: number, roof: number) {
    const ring = (y: number, scale: number): Point[] => outline.map(([u, v]) =>
      [x + u * length * 0.5 * scale, y, z + v * beam * 0.5 * scale]);
    const lower = ring(bottom, lowerScale);
    const upper = ring(top, upperScale);
    for (let i = 0; i < outline.length; i++) {
      const j = (i + 1) % outline.length;
      face(lower[i], upper[i], lower[j], side);
      face(lower[j], upper[i], upper[j], side);
      face([x, top, z], upper[j], upper[i], roof);
      face([x, bottom, z], lower[i], lower[j], side);
    }
  }
  function stripe(from: number, to: number, z: number, width: number, y: number, color: number) {
    const a: Point = [from, y, z - width / 2], b: Point = [to, y, z - width / 2];
    const c: Point = [to, y, z + width / 2], d: Point = [from, y, z + width / 2];
    face(a, c, b, color);
    face(a, d, c, color);
  }

  const length = aviation ? 3.75 : support ? 2.5 : 2.86;
  const beam = aviation ? 0.91 : support ? 0.82 : 0.67;
  const deckY = aviation ? 0.4 : 0.27;
  course(hullOutline, 0, 0, length, beam, -0.28, 0.035, 0.69, 0.96, 0x526a73, hullColor);
  course(hullOutline, 0, 0, length, beam, 0.035, deckY, 0.96, 1, hullColor, 0x5f727a);
  if (aviation) {
    course(flightDeckOutline, 0, 0, 3.96, 1.16, deckY, deckY + 0.10, 0.97, 1, 0x91a9ad, 0xc0d1cc);
    // The inset plate leaves an unbroken, narrow deck-edge highlight.
    course(flightDeckOutline, 0, 0, 3.90, 1.10, deckY + 0.099, deckY + 0.107, 1, 1, 0x8a9c9e, 0x697982);
    const y = deckY + 0.111;
    stripe(-1.64, 1.45, -0.29, 0.026, y, 0xbbcdc6);
    stripe(-1.64, 1.45, 0.10, 0.026, y, 0xbbcdc6);
    for (let i = 0; i < 6; i++) stripe(-1.56 + 0.53 * i, -1.32 + 0.53 * i, -0.095, 0.041, y, 0xf1d790);
  } else {
    stripe(-0.92, -0.47, -0.16, 0.031, deckY + 0.009, 0xd8d9c7);
    stripe(-0.92, -0.47, 0.16, 0.031, deckY + 0.009, 0xd8d9c7);
  }
  const x = aviation ? 0.31 : support ? 0.46 : 0.12;
  const z = aviation ? 0.34 : 0;
  const cabinBase = aviation ? deckY + 0.10 : deckY;
  const cabinLength = aviation ? 0.77 : 0.83;
  const cabinBeam = aviation ? 0.30 : 0.47;
  course(cabinOutline, x, z, cabinLength, cabinBeam, cabinBase, cabinBase + 0.27, 1.13, 1, 0xbfcec9, 0x809495);
  course(cabinOutline, x, z, cabinLength, cabinBeam, cabinBase + 0.27, cabinBase + 0.38, 1, 1.02, 0x4b6772, 0x526874);
  course(cabinOutline, x, z, cabinLength, cabinBeam, cabinBase + 0.38, cabinBase + 0.425, 1.07, 1.04, 0xbbcac5, 0xd5dcd4);
  course(cabinOutline, x - 0.1, z, 0.14, 0.12, cabinBase + 0.425, cabinBase + 0.78, 1, 0.43, 0x697d81, 0xc4cec7);
  if (aviation) {
    course(cabinOutline, x - 0.49, z, 0.20, 0.22, cabinBase, cabinBase + 0.34, 1, 0.76, 0x85979a, 0x475861);
  } else {
    course(cabinOutline, -0.35, 0, 0.24, 0.26, deckY, deckY + 0.38, 1.14, 0.89, 0x8d9d9d, 0x37494d);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
    color: 0xf2f7f4, flatShading: true, vertexColors: true, roughness: 0.78, metalness: 0.02,
  }));
  if (night) {
    // A cool ambient fill keeps the native steel paint and deck lip legible
    // under the low sky. Fog and the existing halo pass still apply normally.
    mesh.material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
        vec3 worldFace = inverseTransformDirection(normal, viewMatrix);
        float skylight = 0.44 + 0.56 * max(0.0, dot(worldFace, normalize(vec3(-0.38, 0.82, 0.40))));
        outgoingLight += diffuseColor.rgb * vec3(0.19, 0.24, 0.31) * skylight;
        #include <opaque_fragment>`);
    };
  }
  mesh.name = aviation ? "flight-deck-and-island" : "hull-and-wheelhouse";
  return mesh;
}

/** Two foam arms, each breaking into thinner, translucent slivers. A single
 * mesh keeps the existing wave-heave and formation-wash animation intact. */
export function createSternWake(scale: number, night: boolean) {
  const vertices: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const start = i / 8 + (i % 2) * 0.013;
      const end = start + (i < 3 ? 0.116 : 0.087);
      const index = vertices.length / 3;
      for (const t of [start, (start + end) / 2, end]) {
        const x = -t * 2.4 * scale;
        const center = side * (0.13 + t * (0.70 + 0.055 * Math.sin(i * 1.8 + side))) * scale;
        const width = (t === start || t === end ? 0.035 : 0.082) * (1 - t * 0.62) * scale;
        vertices.push(x, center - width, 0, x, center + width, 0);
        for (let j = 0; j < 2; j++) colors.push(1, 1, 1, 1 - 0.82 * t);
      }
      indices.push(index, index + 1, index + 2, index + 1, index + 3, index + 2,
        index + 2, index + 3, index + 4, index + 3, index + 5, index + 4);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 4));
  geometry.setIndex(indices);
  const wake = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    color: night ? 0x91aeba : 0xe1f4ed, vertexColors: true, transparent: true,
    opacity: 0.28, depthWrite: false, side: THREE.DoubleSide,
  }));
  wake.name = "surface-vessel-wake";
  wake.renderOrder = 4;
  wake.rotation.x = -Math.PI / 2;
  wake.position.set(-1.17 * scale, -0.08, 0);
  return wake;
}

/** Float the foam on the displayed triangles. Analytic height at a bow or
 * stern can differ visibly from the coarsely tessellated surface underneath. */
export function fitWakeToWater(wake: THREE.Mesh, water: THREE.PlaneGeometry) {
  const surface = water.getAttribute("position");
  const foam = wake.geometry.getAttribute("position");
  const { width, height, widthSegments: nx, heightSegments: ny } = water.parameters;
  wake.updateWorldMatrix(true, false);
  const m = wake.matrixWorld.elements;
  if (Math.abs(m[9]) < 0.001) return;
  for (let i = 0; i < foam.count; i++) {
    const u = foam.getX(i), v = foam.getY(i);
    const x = m[0] * u + m[4] * v + m[12];
    const y = m[1] * u + m[5] * v + m[13];
    const z = m[2] * u + m[6] * v + m[14];
    const gx = THREE.MathUtils.clamp((x / width + 0.5) * nx, 0, nx - 1e-6);
    const gy = THREE.MathUtils.clamp((z / height + 0.5) * ny, 0, ny - 1e-6);
    const col = Math.floor(gx), row = Math.floor(gy), fx = gx - col, fy = gy - row;
    const a = row * (nx + 1) + col, b = a + nx + 1, d = a + 1, c = b + 1;
    const level = fx + fy <= 1
      ? surface.getZ(a) * (1 - fx - fy) + surface.getZ(d) * fx + surface.getZ(b) * fy
      : surface.getZ(c) * (fx + fy - 1) + surface.getZ(d) * (1 - fy) + surface.getZ(b) * (1 - fx);
    foam.setZ(i, (level + 0.025 - y) / m[9]);
  }
  foam.needsUpdate = true;
}

/** Shared floor and cap vertices are separate in CylinderGeometry, so the
 * wildlife support can retain its exact flat top and safe walking radius. */
export function colorIceFaces(geometry: THREE.CylinderGeometry, dark: boolean) {
  const colors: number[] = [];
  const normals = geometry.getAttribute("normal");
  const positions = geometry.getAttribute("position");
  const top = new THREE.Color(dark ? 0xafc9cd : 0xf2f8ed);
  const edge = new THREE.Color(dark ? 0x538994 : 0x72b2c0);
  const undercut = new THREE.Color(dark ? 0x2b555f : 0x4d8394);
  for (let i = 0; i < normals.count; i++) {
    const isTop = normals.getY(i) > 0.9;
    const paint = isTop ? top : positions.getY(i) > 0 ? edge : undercut;
    const shade = isTop ? 0.93 + 0.07 * Math.cos(positions.getX(i) + positions.getZ(i) * 1.7) : 1;
    colors.push(paint.r * shade, paint.g * shade, paint.b * shade);
  }
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return geometry;
}

export function updateOceanSurface(geometry: THREE.PlaneGeometry, plan: WaveFieldPlan, base: THREE.Color, elapsed: number) {
  const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
  const colors = geometry.getAttribute("color") as THREE.BufferAttribute;
  const detail = geometry.getAttribute("waveDetail");
  const invAmplitude = 1 / Math.max(0.08, plan.peakToTrough * 0.5);
  for (let i = 0; i < positions.count; i++) {
    const height = sampleWaveField(plan, positions.getX(i), positions.getY(i), elapsed) * (detail?.getX(i) ?? 1);
    const ratio = THREE.MathUtils.clamp(height * invAmplitude, -1, 1);
    const cap = Math.max(0, ratio - 0.20);
    const highlight = Math.max(0, ratio + 0.30) * 0.085 + cap * cap * 0.25;
    const shade = 1 + Math.min(0, ratio) * 0.26;
    positions.setZ(i, height);
    colors.setXYZ(i, base.r * shade + highlight * 0.53, base.g * shade + highlight * 0.77, base.b * shade + highlight * 0.87);
  }
  positions.needsUpdate = colors.needsUpdate = true;
}

// Small directional ripples add scale between the large geometric swells.
// Screen-space derivatives suppress detail on distant, subpixel crests.
export function addCrestDetail(material: THREE.MeshStandardMaterial, plan: WaveFieldPlan) {
  const clock = { value: 0 };
  const { directionX, directionY } = plan.components[0];
  material.onBeforeCompile = (shader) => {
    shader.uniforms.crestTime = clock;
    shader.uniforms.waveDirection = { value: new THREE.Vector2(directionX, directionY) };
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 swellPosition;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nswellPosition = position;");
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>",
      "#include <common>\nvarying vec3 swellPosition;\nuniform float crestTime;\nuniform vec2 waveDirection;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec2 across = vec2(-waveDirection.y, waveDirection.x);
        float u = dot(swellPosition.xy, waveDirection);
        float v = dot(swellPosition.xy, across);
        float bend = sin(v * 0.39 + u * 0.23) + 0.48 * sin(v * 0.9 - u * 0.51);
        float flow = u * 6.16 - crestTime * 0.84 + bend * 2.4;
        float width = max(fwidth(flow) * 0.159155, 0.008);
        float line = 1.0 - smoothstep(0.018, 0.065 + width, abs(fract(flow * 0.159155) - 0.5));
        float patches = sin(v * 0.77 + sin(u * 0.41)) + 0.73 * cos(u * 1.17 - v * 0.57) + 0.32 * sin(v * 2.03 + u);
        float resolve = 1.0 - smoothstep(0.028, 0.12, width);
        float fleck = line * smoothstep(1.43, 1.91, patches) * resolve * smoothstep(0.02, 0.32, swellPosition.z);
        float sheen = 0.04 * sin(u * 0.34 + bend * 0.81) + 0.025 * cos(v * 0.17 - u * 0.62);
        diffuseColor.rgb *= 1.0 + sheen;
        diffuseColor.rgb += (diffuseColor.rgb * 0.24 + vec3(0.015, 0.021, 0.023)) * fleck;
      `);
  };
  return clock;
}
