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

function paintedFacets() {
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

  // Stations run aft to forward. Each cross-section has an independently
  // painted crown, shoulder and belly, all in the same vertex-colored mesh.
  function loft(stations: readonly (readonly [number, number, number, number])[], segments: number,
    crown: number, flank: number, belly: number) {
    const rings = stations.map(([x, y, height, width]) =>
      Array.from({ length: segments }, (_, i): Point => {
        const angle = i / segments * Math.PI * 2;
        return [x, y + height * Math.cos(angle), width * Math.sin(angle)];
      }));
    for (let k = 1; k < rings.length; k++) {
      const a = rings[k - 1], b = rings[k];
      for (let i = 0; i < segments; i++) {
        const j = (i + 1) % segments;
        const height = Math.cos((i + 0.5) / segments * Math.PI * 2);
        const color = height > 0.49 ? crown : height < -0.49 ? belly : flank;
        face(a[i], a[j], b[i], color);
        face(a[j], b[j], b[i], color);
      }
    }
    const last = rings.length - 1;
    for (let i = 0; i < segments; i++) {
      const j = (i + 1) % segments;
      face([stations[0][0], stations[0][1], 0], rings[0][j], rings[0][i], flank);
      face([stations[last][0], stations[last][1], 0], rings[last][i], rings[last][j], crown);
    }
  }
  function fin(profile: Outline, z: number, thickness: number, tint: number) {
    const port = profile.map(([x, y]): Point => [x, y, z - thickness / 2]);
    const starboard = profile.map(([x, y]): Point => [x, y, z + thickness / 2]);
    for (let i = 1; i < profile.length - 1; i++) {
      face(port[0], port[i + 1], port[i], tint);
      face(starboard[0], starboard[i], starboard[i + 1], tint);
    }
    for (let i = 0; i < profile.length; i++) {
      const j = (i + 1) % profile.length;
      face(starboard[i], port[i], starboard[j], tint);
      face(starboard[j], port[i], port[j], tint);
    }
  }
  function finish(name: string, night: boolean, submerged = false) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
      color: 0xf2f7f4, flatShading: true, vertexColors: true, roughness: 0.78, metalness: 0.02,
    }));
    if (night || submerged) {
      // A cool ambient fill separates steel facets underwater and at night.
      // Distance fog and the existing halo pass still apply to the lit result.
      mesh.material.onBeforeCompile = (shader) => {
        shader.uniforms.modelSkyFill = { value: submerged ? new THREE.Vector3(0.24, 0.40, 0.46) : new THREE.Vector3(0.19, 0.24, 0.31) };
        shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 modelSkyFill;")
          .replace("#include <opaque_fragment>", `
          vec3 worldFace = inverseTransformDirection(normal, viewMatrix);
          float skylight = 0.44 + 0.56 * max(0.0, dot(worldFace, normalize(vec3(-0.38, 0.82, 0.40))));
          outgoingLight += diffuseColor.rgb * modelSkyFill * skylight;
          #include <opaque_fragment>`);
      };
    }
    mesh.name = name;
    return mesh;
  }
  return { face, course, stripe, loft, fin, finish };
}

export function createSurfaceHull(aviation: boolean, support: boolean, hullColor: number, night: boolean) {
  const { face, course, stripe, finish } = paintedFacets();
  const length = aviation ? 3.75 : support ? 2.5 : 2.86;
  const beam = aviation ? 0.91 : support ? 0.82 : 0.67;
  const deckY = aviation ? 0.4 : 0.27;
  course(hullOutline, 0, 0, length, beam, -0.28, 0.035, 0.69, 0.96, 0x725951, hullColor);
  course(hullOutline, 0, 0, length, beam, 0.035, deckY, 0.96, 1, hullColor, 0x7e928f);
  // The dark boot stripe separates the painted topsides from breaking water.
  course(hullOutline, 0, 0, length, beam, 0.025, 0.064, 0.963, 0.973, 0x3e5660, hullColor);
  // Broad openings and cream lintels give the hull human scale. Fit the
  // panels to the long angled side of the hull, just clear of its paint.
  for (const side of [-1, 1]) {
    const edge = (x: number, y: number): Point => {
      const scale = 0.96 + 0.04 * (y - 0.035) / (deckY - 0.035);
      const station = x * 2 / (length * scale);
      const halfBeam = (1 - 0.07 * (station + 0.7) / 1.02) * beam * 0.5 * scale;
      return [x, y, side * (halfBeam + 0.002)];
    };
    const panel = (left: number, right: number, bottom: number, top: number, paint: number) => {
      const a = edge(left, bottom), b = edge(right, bottom), c = edge(right, top), d = edge(left, top);
      face(a, side > 0 ? b : d, c, paint);
      face(a, c, side > 0 ? d : b, paint);
    };
    for (const start of aviation ? [-1.12, -0.63, -0.14] : [-0.76, -0.39]) {
      const width = aviation ? 0.36 : 0.25;
      panel(start, start + width, deckY * 0.46, deckY * 0.79, 0x425e68);
      panel(start - 0.025, start + width + 0.025, deckY * 0.79, deckY * 0.85, 0xbec9bb);
    }
  }
  if (aviation) {
    course(flightDeckOutline, 0, 0, 3.96, 1.16, deckY, deckY + 0.10, 0.97, 1, 0xbabfba, 0xe7e2cc);
    // The inset plate leaves an unbroken, narrow deck-edge highlight.
    course(flightDeckOutline, 0, 0, 3.90, 1.10, deckY + 0.099, deckY + 0.107, 1, 1, 0x8a9c9e, 0x657885);
    const y = deckY + 0.111;
    stripe(-1.65, 1.47, -0.33, 0.045, y, 0xe4e4d3);
    stripe(-1.65, 1.47, 0.08, 0.045, y, 0xe4e4d3);
    for (let i = 0; i < 6; i++) stripe(-1.55 + 0.52 * i, -1.31 + 0.52 * i, -0.125, 0.055, y, 0xf6c978);
    for (const offset of [-0.29, -0.19, -0.09, 0.01]) stripe(-1.72, -1.46, offset, 0.036, y + 0.002, 0xe4e4d3);
    // Lift pads and a low coaming break up the long slab when seen from Air.
    for (const end of [-1.15, 1.04]) {
      course(cabinOutline, end, 0.32, 0.49, 0.30, y, y + 0.012, 1, 1, 0x97a9a6, 0x879b9f);
    }
  } else {
    // A broad aft working deck reads at fleet scale. Civil service hulls carry
    // ochre deck crates; escorts have a painted landing square instead.
    course(cabinOutline, -0.78, 0, 0.80, beam * 0.80, deckY, deckY + 0.025, 1, 1, 0xa8b8ac, 0x536e70);
    if (support) {
      for (const side of [-1, 1]) course(cabinOutline, -0.72, side * 0.14, 0.57, 0.18,
        deckY + 0.025, deckY + 0.21, 1, 0.94, 0xc18a60, 0xe3b879);
    } else {
      for (const side of [-1, 1]) stripe(-1.0, -0.56, side * 0.15, 0.036, deckY + 0.029, 0xe9d5aa);
      stripe(-0.86, -0.68, 0, 0.04, deckY + 0.030, 0xe9d5aa);
    }
  }
  const x = aviation ? 0.25 : support ? 0.46 : 0.12;
  const z = aviation ? 0.34 : 0;
  const cabinBase = aviation ? deckY + 0.10 : deckY;
  const cabinLength = aviation ? 0.96 : 0.83;
  const cabinBeam = aviation ? 0.34 : 0.47;
  course(cabinOutline, x, z, cabinLength, cabinBeam, cabinBase, cabinBase + 0.27, 1.13, 1, 0xc8d4c8, 0x829698);
  course(cabinOutline, x + 0.05, z, cabinLength * 1.07, cabinBeam * 1.06, cabinBase + 0.27, cabinBase + 0.38, 1, 1.02, 0x324e5f, 0x456777);
  course(cabinOutline, x + 0.05, z, cabinLength * 1.07, cabinBeam * 1.06, cabinBase + 0.38, cabinBase + 0.425, 1.07, 1.04, 0xd8d9ca, 0xe7e5d3);
  course(cabinOutline, x - 0.1, z, 0.14, 0.12, cabinBase + 0.425, cabinBase + 0.78, 1, 0.43, 0x697d81, 0xc4cec7);
  course(cabinOutline, x - 0.1, z, 0.32, 0.10, cabinBase + 0.67, cabinBase + 0.74, 1, 0.80, 0x66797d, 0xe6dcc2);
  if (aviation) {
    course(cabinOutline, x - 0.61, z, 0.27, 0.22, cabinBase, cabinBase + 0.46, 1, 0.76, 0x85979a, 0x475861);
  } else {
    course(cabinOutline, -0.35, 0, 0.24, 0.26, deckY, deckY + 0.38, 1.14, 0.89, 0x8d9d9d, 0x37494d);
    course(cabinOutline, -0.35, 0, 0.22, 0.24, deckY + 0.30, deckY + 0.37, 1, 1, 0xcc966d, 0x45545b);
    course(cabinOutline, 0.74, 0, 0.50, 0.32, deckY, deckY + 0.12, 1.06, 0.72, 0xa3b4b1, 0xc6c9b8);
  }
  return finish(aviation ? "flight-deck-and-island" : "hull-and-wheelhouse", night);
}

export function createSubmersibleHull(longBody: boolean, night: boolean) {
  const { loft, course, fin, finish } = paintedFacets();
  const length = longBody ? 1.20 : 1.04;
  loft([[-length, 0.015, 0.06, 0.075], [-length * 0.77, 0.01, 0.17, 0.20],
    [-0.40, 0, 0.25, 0.29], [0.25, 0.012, 0.27, 0.32], [length * 0.75, 0.035, 0.22, 0.27],
    [length, 0.03, 0.055, 0.065]], 8, 0x849a9b, 0x476878, 0x284453);
  // A raised casing catches the water-column light along the top shoulder.
  course(hullOutline, -0.04, 0, 1.22, 0.32, 0.19, 0.283, 1.10, 0.70, 0x79979a, 0xaebfb7);
  course(cabinOutline, 0.10, 0, 0.46, 0.22, 0.18, 0.49, 1.20, 0.75, 0x829b9e, 0xc6c8ad);
  course(cabinOutline, 0.08, 0, 0.32, 0.12, 0.46, 0.515, 1, 0.8, 0x92acaa, 0xd1d4bc);
  course(hullOutline, -length * 0.70, 0, 0.38, 0.70, 0.005, 0.055, 0.92, 1, 0x54717a, 0x9aa9a0);
  fin([[-length * 0.89, 0.08], [-length * 0.62, 0.08], [-length * 0.79, 0.28], [-length * 0.90, 0.29]],
    0, 0.065, 0x71908f);
  return finish("submersible-hull-and-sail", night, true);
}

const sweptWing: Outline = [[-0.49, -0.99], [-0.30, -1.02], [0.22, -0.17], [0.30, 0],
  [0.22, 0.17], [-0.30, 1.02], [-0.49, 0.99], [-0.18, 0.12], [-0.18, -0.12]];
const surveyWing: Outline = [[-0.25, -1], [-0.08, -1.05], [0.18, -0.11], [0.18, 0.11],
  [-0.08, 1.05], [-0.25, 1], [-0.12, 0]];
const stabilizer: Outline = [[-0.30, -0.65], [-0.09, -0.68], [0.26, -0.1], [0.26, 0.1],
  [-0.09, 0.68], [-0.30, 0.65], [-0.05, 0]];

export function createAirframe(type: string, rotorcraft: boolean, color: number, night: boolean) {
  const { loft, course, fin, finish } = paintedFacets();
  const survey = /surveillance|patrol|relay|refueling|support/.test(type);
  if (rotorcraft) {
    loft([[-1.02, 0.11, 0.045, 0.045], [-0.39, 0.07, 0.076, 0.083], [-0.19, 0.04, 0.19, 0.17],
      [0.21, 0.04, 0.21, 0.205], [0.47, 0.04, 0.15, 0.17], [0.60, 0.01, 0.058, 0.077]],
      8, 0xe0ded0, color, 0x527179);
    loft([[0.14, 0.11, 0.10, 0.18], [0.29, 0.11, 0.145, 0.192], [0.54, 0.078, 0.07, 0.14]],
      6, 0x82a6ae, 0x365967, 0x476573);
    fin([[-1.04, 0.11], [-0.80, 0.08], [-0.98, 0.37], [-1.10, 0.38]], 0, 0.055, 0xe2ad73);
    course(cabinOutline, 0.03, 0, 0.20, 0.20, 0.18, 0.31, 1, 0.58, 0x657982, 0xf0d39a);
    for (const side of [-1, 1]) course(cabinOutline, 0.05, side * 0.19, 0.63, 0.045,
      -0.19, -0.14, 0.93, 1, 0x566e76, 0xc3cfbf);
  } else {
    const wing = survey ? surveyWing : sweptWing;
    course(wing, 0, 0, 1.70, survey ? 1.84 : 1.65, -0.025, 0.045, 0.96, 1, 0x607c82, 0xb4c5bb);
    course(stabilizer, -0.50, 0, 0.87, 0.88, 0.045, 0.08, 0.96, 1, 0x6a8182, 0xc9cdba);
    loft([[-0.72, 0.055, 0.04, 0.045], [-0.44, 0.025, 0.09, 0.095], [-0.02, 0.035, 0.13, 0.14],
      [0.26, 0.045, 0.14, 0.14], [0.52, 0.025, 0.09, 0.09], [0.70, 0.015, 0.024, 0.025]],
      8, 0xdadac5, color, 0x617b80);
    loft([[0.01, 0.13, 0.02, 0.07], [0.17, 0.145, 0.09, 0.10], [0.34, 0.13, 0.07, 0.081],
      [0.45, 0.10, 0.02, 0.035]], 6, 0x9ab8bb, 0x3c606c, 0x496676);
    fin([[-0.65, 0.065], [-0.28, 0.065], [-0.48, 0.34], [-0.62, 0.34]], 0, 0.052, 0xdbac78);
    for (const side of [-1, 1]) course(cabinOutline, survey ? -0.11 : -0.27, side * (survey ? 0.83 : 0.72),
      0.13, 0.12, 0.045, 0.050, 1, 1, 0xbe956e, 0xe1b779);
  }
  return finish(rotorcraft ? "rotorcraft-cabin-and-boom" : "wing-and-canopy", night);
}

export function createRotor() {
  const { course, finish } = paintedFacets();
  for (const angle of [0, Math.PI * 2 / 3, Math.PI * 4 / 3]) {
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const addBlade = (from: number, to: number, tint: number) => {
      const middle = (from + to) / 2, half = (to - from) / 2;
      const local: Outline = [[-half, -0.035], [half, -0.012], [half, 0.060], [-half, 0.044]];
      const rotated: Outline = local.map(([x, z]) => [x * cos - z * sin, x * sin + z * cos]);
      course(rotated, middle * cos, middle * sin, 2, 2, 0, 0.018, 1, 1, tint, tint);
    };
    addBlade(0.035, 0.73, 0x4b646d);
    addBlade(0.73, 0.83, 0xe9c183);
  }
  return finish("three-blade-rotor", false);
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
export function addCrestDetail(material: THREE.MeshStandardMaterial, plan: WaveFieldPlan, reflectedSky?: THREE.Color) {
  const clock = { value: 0 };
  const { directionX, directionY } = plan.components[0];
  material.customProgramCacheKey = () => reflectedSky ? "reflected-sea" : "underwater-surface";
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
        ${reflectedSky ? "float width = max(fwidth(u) + fwidth(v) * 0.2, 0.008);" : `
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
        `}
      `);
    if (!reflectedSky) return;
    shader.uniforms.reflectedSeaSky = { value: reflectedSky };
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
      uniform vec3 reflectedSeaSky;
      float seaHash(vec2 position) {
        vec3 p = fract(position.xyx * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float seaGrain(vec2 p) {
        vec2 cell = floor(p), t = fract(p);
        t = t * t * (3.0 - 2.0 * t);
        return mix(mix(seaHash(cell), seaHash(cell + vec2(1,0)), t.x),
          mix(seaHash(cell + vec2(0,1)), seaHash(cell + vec2(1,1)), t.x), t.y);
      }
    `)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        // Three bands of wind-stretched pigment break apart at different
        // lengths. Fold the secondary chop across the main train of swells.
        float seaDrift = crestTime * 0.17;
        float seaRoll = seaGrain(vec2(u * 0.51 - seaDrift * 0.31, v * 0.17));
        float seaFold = seaGrain(vec2(u * 1.86 - seaDrift + seaRoll * 1.33, v * 0.65 + seaRoll * 0.67));
        float seaRipple = seaGrain(vec2(u * 4.73 + v * 1.07 + seaFold * 1.58 - seaDrift * 1.47,
          v * 1.36 - u * 0.37 + seaRoll * 1.28));
        float seaDetail = 1.0 - smoothstep(0.035, 0.18, width);
        float seaShoulder = smoothstep(0.32, 0.76, seaRoll * 0.47 + seaFold * 0.53);
        float seaStroke = smoothstep(0.44, 0.83, seaFold) * seaShoulder * seaDetail;
        float seaCrest = smoothstep(0.52, 0.80, seaRipple) * seaShoulder * seaDetail;
        vec3 windTangent = mat3(viewMatrix) * vec3(waveDirection.x, 0.0, -waveDirection.y);
        vec3 crossTangent = mat3(viewMatrix) * vec3(across.x, 0.0, -across.y);
        normal = normalize(normal + windTangent * ((seaRoll - 0.5) * 0.095 + (seaFold - 0.5) * 0.15
          + (seaRipple - 0.5) * seaDetail * 0.105) + crossTangent * (seaFold - 0.5) * 0.069);
      `)
      .replace("#include <opaque_fragment>", `
        float facing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        float skyMirror = pow(1.0 - facing, 2.6);
        outgoingLight *= vec3(0.71, 0.84, 0.92) + vec3(0.27, 0.27, 0.25) * seaRoll;
        // Grazing water takes its color from this scene's actual sky palette.
        // The deeper viewing angle keeps the body color under the ship.
        vec3 reflectedWash = reflectedSeaSky * mix(vec3(0.46, 0.79, 0.90), vec3(1.0), skyMirror);
        float tip = smoothstep(0.73, 0.89, seaRipple) * smoothstep(0.57, 0.78, seaFold) * seaShoulder * seaDetail;
        float wash = 0.021 + skyMirror * 0.30 + seaStroke * 0.12 + seaCrest * 0.086 + tip * 0.12;
        outgoingLight = mix(outgoingLight, reflectedWash, wash);
        #include <opaque_fragment>
      `);
  };
  return clock;
}

/** Broken tips of one wind-driven whitecap, drawn in the existing instance batch. */
export function createWhitecapGeometry() {
  const vertices: number[] = [];
  const indices: number[] = [];
  const ribbons = [
    [[-0.81, -0.08, 0], [-0.58, -0.01, 0.045], [-0.35, 0.09, 0.065], [-0.08, 0.12, 0.035], [0.16, 0.07, 0]],
    [[0.23, 0.08, 0], [0.38, 0.055, 0.036], [0.62, -0.015, 0.026], [0.79, -0.09, 0]],
    [[-0.55, -0.15, 0], [-0.36, -0.11, 0.023], [-0.18, -0.1, 0]],
  ];
  for (const ribbon of ribbons) {
    for (const [point, [x, y, halfWidth]] of ribbon.entries()) {
      const index = vertices.length / 3;
      vertices.push(x, y - halfWidth, 0, x, y + halfWidth, 0);
      if (!point) continue;
      if (ribbon[point - 1][2] > 0) indices.push(index - 2, index, index - 1);
      if (halfWidth > 0) indices.push(index, index + 1, index - 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  return geometry;
}
