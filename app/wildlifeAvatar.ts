import * as THREE from "three";
import { makeFloeShade, makeSeaSpray, makeSurfacePrint } from "./wildlifeEffects";
import { sculpt, wildlifeSurface } from "./wildlifeArt";
import { sampleWaveField, type WaveFieldPlan } from "./environmentVisuals";
import type { VisibleWildlife, WildlifeKind, WildlifeMedium, WildlifeSupport } from "./wildlife";
import { createPenguinDrillSample, samplePenguinDrill, type PenguinDrillSample } from "./wildlifeBehavior";

export type WildlifeAvatarTheme = "light" | "dark";

export const WILDLIFE_AVATAR_ENGINE = {
  name: "articulated-low-poly-wildlife",
  version: 3,
  reactionSeconds: 1.8,
  restingPenguinReactionSeconds: 4.8,
  routeModel: "bounded-ecological-routes",
  maxSurfaceSharkOffset: 0.035,
} as const;

export type RestingPenguinReactionStage = "resting" | "recover" | "stand" | "scratch" | "lie-down";

export function restingPenguinReactionStage(progress: number): RestingPenguinReactionStage {
  if (!Number.isFinite(progress) || progress < 0) return "resting";
  if (progress < 0.2) return "recover";
  if (progress < 0.42) return "stand";
  if (progress < 0.78) return "scratch";
  if (progress <= 1) return "lie-down";
  return "resting";
}

type AvatarJointName =
  | "modelRoot"
  | "torso"
  | "head"
  | "leftWing"
  | "leftWrist"
  | "rightWrist"
  | "rightWing"
  | "leftFlipper"
  | "rightFlipper"
  | "leftLeg"
  | "rightLeg"
  | "tail"
  | "leftFluke"
  | "rightFluke";

export type WildlifeAvatarRig = Partial<Record<AvatarJointName, THREE.Group>> & {
  modelRoot: THREE.Group;
  torso: THREE.Group;
};

type ContactGeometry = {
  mesh: THREE.Mesh;
  vertices: THREE.BufferAttribute;
  bounds: THREE.Box3;
};

function validSupport(value: WildlifeSupport | undefined): value is WildlifeSupport {
  return (
    !!value &&
    Number.isFinite(value.x) &&
    Number.isFinite(value.z) &&
    Number.isFinite(value.topY) &&
    Number.isFinite(value.radius) &&
    value.radius > 0
  );
}

/** Cache visible rig vertices once. Hit targets and greeting particles must
 * never determine where an animal's feet or body touch its support. */
function contactGeometry(modelRoot: THREE.Group): ContactGeometry[] {
  const parts: ContactGeometry[] = [];
  modelRoot.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      const vertices = object.geometry.getAttribute("position");
      if (!object.geometry.boundingBox) object.geometry.computeBoundingBox();
      if (vertices) parts.push({ mesh: object, vertices, bounds: object.geometry.boundingBox! });
    }
  });
  // The first candidate usually supports the animal by itself. Check feet
  // and flippers before the painted face with its hundreds of eye vertices.
  parts.sort((a, b) => a.vertices.count - b.vertices.count);
  return parts;
}

function groundOnSupport(animal: THREE.Group, support: WildlifeSupport, lift: number) {
  animal.updateMatrixWorld(true);
  let lowest = Number.POSITIVE_INFINITY;
  let extentSquared = 0;
  const parts = animal.userData.contactGeometry as ContactGeometry[];
  for (let i = 0; i < parts.length; i++) {
    const { mesh, vertices, bounds } = parts[i];
    const m = mesh.matrixWorld.elements;
    const { min, max } = bounds;
    // Conservative radial clearance from local bounds, transformed once per
    // joint. Only parts that could reach below the current contact need the
    // exact vertex projection onto the floe normal.
    const x = Math.max(-min.x, max.x), y = Math.max(-min.y, max.y), z = Math.max(-min.z, max.z);
    const reachX = Math.abs(m[12] - animal.position.x) + Math.abs(m[0])*x + Math.abs(m[4])*y + Math.abs(m[8])*z;
    const reachZ = Math.abs(m[14] - animal.position.z) + Math.abs(m[2])*x + Math.abs(m[6])*y + Math.abs(m[10])*z;
    extentSquared = Math.max(extentSquared, reachX * reachX + reachZ * reachZ);
    const a = m[1], b = m[5], c = m[9];
    const lower = a * (a < 0 ? max.x : min.x) + b * (b < 0 ? max.y : min.y) + c * (c < 0 ? max.z : min.z);
    if (lower + m[13] >= lowest) continue;
    const p = vertices.array;
    let bottom = Infinity;
    for (let k = 0; k < p.length; k += 3) bottom = Math.min(bottom, a * p[k] + b * p[k+1] + c * p[k+2]);
    lowest = Math.min(lowest, bottom + m[13]);
  }
  const allowed = Math.max(0, support.radius - Math.sqrt(extentSquared) - animal.scale.x * 0.12);
  const dx = animal.position.x - support.x, dz = animal.position.z - support.z;
  const distance2 = dx * dx + dz * dz;
  if (distance2 > allowed * allowed) {
    const ratio = allowed / Math.sqrt(distance2);
    animal.position.x = support.x + dx * ratio;
    animal.position.z = support.z + dz * ratio;
  }
  animal.position.y += support.topY - lowest + lift;
  animal.userData.supportClearance = lift;
}

export const RESTING_PENGUIN_SEQUENCE = [
  { stage: "recover", fromSeconds: 0, toSeconds: 0.96, joints: ["modelRoot", "leftFlipper", "rightFlipper", "leftLeg", "rightLeg"] },
  { stage: "stand", fromSeconds: 0.96, toSeconds: 2.016, joints: ["modelRoot", "leftFlipper", "rightFlipper", "leftLeg", "rightLeg"] },
  { stage: "scratch", fromSeconds: 2.016, toSeconds: 3.744, joints: ["head", "leftFlipper", "rightFlipper"] },
  { stage: "lie-down", fromSeconds: 3.744, toSeconds: 4.8, joints: ["modelRoot", "head", "leftFlipper", "rightFlipper"] },
] as const;

function material(color: number, opacity = 0.82) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.9,
    metalness: 0,
    flatShading: true,
    transparent: opacity < 1,
    opacity,
  });
}

function joint(name: AvatarJointName, parent: THREE.Object3D, x = 0, y = 0, z = 0) {
  const value = new THREE.Group();
  value.name = `wildlife-joint-${name}`;
  value.position.set(x, y, z);
  parent.add(value);
  return value;
}

type Surface = ReturnType<typeof sculpt>;
function attachPart(parent: THREE.Group, surface: Surface, appearance: THREE.MeshStandardMaterial, name: string) {
  const mesh = new THREE.Mesh(surface.geometry(), appearance);
  mesh.name = "wildlife-part-" + name;
  mesh.matrixAutoUpdate = false; // all articulation belongs to the parent joint
  parent.add(mesh);
}

function createPenguinRig(modelRoot: THREE.Group, coat: THREE.MeshStandardMaterial) {
  const torso = joint("torso", modelRoot);
  const body = sculpt();
  const midnight = 0x222344,
    wing = 0x383766,
    cream = 0xfff8df,
    gold = 0xffb33b;
  // Taper the back into the tail. The line of the breast follows an
  // opposite curve into the pale throat, with no drawn silhouette edge.
  body.skin(
    "y",
    [
      [-0.602, -0.058, 0, 0.163, 0.182],
      [-0.526, -0.069, 0, 0.294, 0.263],
      [-0.332, -0.048, 0, 0.361, 0.328],
      [-0.123, 0.006, 0, 0.357, 0.344],
      [0.072, 0.027, 0, 0.332, 0.316],
      [0.216, 0.035, 0, 0.284, 0.282],
      [0.348, 0.042, 0, 0.211, 0.215],
      [0.457, 0.042, 0, 0.189, 0.184],
    ],
    (t, f) => (f > (t > 0.18 ? 0.04 : 0.115) ? (t > 0.216 ? 0xffd482 : cream) : f < -0.22 ? midnight : wing),
    16,
  );
  body.profile(
    [
      [-0.517, -0.544, 0.013, 0.034],
      [-0.359, -0.489, 0.084, 0.149],
      [-0.177, -0.394, 0.13, 0.187],
    ],
    midnight,
    7,
  );
  attachPart(torso, body, coat, "tuxedo");

  const head = joint("head", torso, 0.054, 0.503, 0);
  const face = sculpt();
  face.skin(
    "y",
    [
      [-0.234, 0.031, 0, 0.141, 0.139],
      [-0.169, 0.036, 0, 0.225, 0.219],
      [-0.062, 0.018, 0, 0.292, 0.268],
      [0.068, 0.012, 0, 0.285, 0.272],
      [0.173, -0.008, 0, 0.226, 0.222],
      [0.23, -0.038, 0, 0.138, 0.149],
      [0.257, -0.053, 0, 0.058, 0.071],
    ],
    (y, f) => (y < -0.145 && f > 0.11 ? 0xffdc91 : y > 0.113 ? 0x303463 : 0x1b2043),
    16,
  );
  face.profile(
    [
      [0.216, -0.018, 0.081, 0.119],
      [0.302, -0.022, 0.069, 0.108],
      [0.399, -0.039, 0.047, 0.058],
      [0.454, -0.061, 0.012, 0.009],
    ],
    (x, y) => (y < -0.32 ? 0xed633e : x > 0.39 ? 0xe87b34 : gold),
    10,
  );
  for (const s of [-1, 1]) {
    // Broad feathered cheek flash, sweeping up behind the eye. The flatter
    // bill and white supercilium remain legible at squad-camera distance.
    face.skin(
      "x",
      [
        [-0.186, 0.017, 0.158 * s, 0.021, 0.013],
        [-0.112, 0.037, 0.222 * s, 0.065, 0.035],
        [-0.026, 0.045, 0.249 * s, 0.107, 0.038],
        [0.077, 0.079, 0.234 * s, 0.078, 0.036],
        [0.148, 0.111, 0.193 * s, 0.031, 0.034],
        [0.229, 0.125, 0.129 * s, 0.013, 0.009],
      ],
      (_, y) => (y < -0.36 ? 0xffca65 : cream),
      11,
    );
    face.eye(0.158, 0.011, s * 0.239, 0.060, s);
    face.skin(
      "x",
      [
        [-0.165, -0.093, 0.177 * s, 0.015, 0.021],
        [-0.087, -0.108, 0.223 * s, 0.054, 0.029],
        [0.031, -0.143, 0.212 * s, 0.046, 0.024],
        [0.135, -0.168, 0.167 * s, 0.017, 0.019],
      ],
      (_, y) => (y < -0.31 ? 0xf58b42 : gold),
      9,
    );
  }
  attachPart(head, face, coat, "head");
  const arm = (s: number) => {
    const pivot = joint(s > 0 ? "leftFlipper" : "rightFlipper", torso, 0, 0.183, 0.257 * s);
    const blade = sculpt();
    blade.skin(
      "y",
      [
        [0.034, 0.038, 0, 0.061, 0.031],
        [-0.085, 0.017, 0.058 * s, 0.138, 0.053],
        [-0.229, -0.019, 0.111 * s, 0.147, 0.049],
        [-0.417, -0.099, 0.185 * s, 0.111, 0.035],
        [-0.591, -0.225, 0.226 * s, 0.043, 0.019],
        [-0.633, -0.286, 0.249 * s, 0.012, 0.009],
      ],
      (t, f, g) => (f > 0.78 ? 0xb7dbee : g * s < -0.46 ? cream : t < -0.29 ? midnight : wing),
      9,
    );
    attachPart(pivot, blade, coat, "flipper");
    return pivot;
  };
  const leg = (s: number) => {
    const pivot = joint(s > 0 ? "leftLeg" : "rightLeg", torso, -0.012, -0.535, 0.146 * s);
    const foot = sculpt();
    foot.profile(
      [
        [-0.077, -0.082, 0.043, 0.081],
        [0.022, -0.067, 0.056, 0.089],
        [0.169, -0.073, 0.04, 0.121],
        [0.254, -0.102, 0.021, 0.109],
      ],
      (_, y) => (y < 0.1 ? 0xe95c31 : 0xff963c),
      8,
    );
    for (const k of [-1, 0, 1]) foot.oval(0.245 - 0.011 * Math.abs(k), -0.094, 0.077 * k, 0.062, 0.025, 0.04, 0xffad43, 6);
    attachPart(pivot, foot, coat, "webbed-foot");
    return pivot;
  };
  return { modelRoot, torso, head, leftFlipper: arm(1), rightFlipper: arm(-1), leftLeg: leg(1), rightLeg: leg(-1) };
}

function createSealRig(modelRoot: THREE.Group, coat: THREE.MeshStandardMaterial) {
  const torso = joint("torso", modelRoot),
    head = joint("head", torso, 0.648, 0.176);
  const body = sculpt();
  body.profile(
    [
      [-0.869, -0.059, 0.084, 0.091],
      [-0.626, -0.048, 0.19, 0.207],
      [-0.356, -0.013, 0.271, 0.297],
      [-0.012, 0.013, 0.303, 0.352],
      [0.278, 0.029, 0.286, 0.312],
      [0.448, 0.067, 0.233, 0.264],
      [0.628, 0.166, 0.171, 0.198],
    ],
    (_, f) => (f < -0.32 ? 0xffe5c5 : f > 0.42 ? 0x555d88 : 0x9caac6),
    14,
  );
  const face = sculpt();
  face.profile(
    [
      [-0.204, 0.034, 0.134, 0.169],
      [-0.106, 0.044, 0.219, 0.232],
      [0.041, 0.064, 0.251, 0.269],
      [0.166, 0.06, 0.215, 0.224],
      [0.273, 0.033, 0.151, 0.156],
      [0.351, 0.039, 0.091, 0.068],
    ],
    (_, f) => (f < -0.17 ? 0xffdbb9 : f > 0.59 ? 0x6979a2 : 0xabb5cb),
    14,
  );
  for (const s of [-1, 1]) {
    face.oval(0.292, -0.006, 0.068 * s, 0.119, 0.091, 0.107, 0xffe4be);
    face.skin(
      "x",
      [
        [0.036, 0.119, 0.249 * s, 0.022, 0.011],
        [0.145, 0.133, 0.217 * s, 0.063, 0.027],
        [0.217, 0.121, 0.173 * s, 0.056, 0.028],
        [0.268, 0.126, 0.105 * s, 0.018, 0.017],
      ],
      0x6c6284,
      9,
    );
    face.eye(0.19, 0.121, 0.212 * s, 0.059, s);
    for (let i = 0; i < 3; i++) {
      const y = 0.023 - 0.026 * i;
      face.skin(
        "z",
        [
          [0.116 * s, 0.374, y, 0.008, 0.007],
          [0.217 * s, 0.384, y - 0.015, 0.005, 0.004],
          [0.327 * s, 0.31, y - 0.017 * i, 0.001, 0.001],
        ],
        0xddd8bb,
        4,
      );
    }
    for (let k = 0; k < 8; k++) {
      const x = -0.35 + 0.092 * k;
      const z = 0.303 + 0.042 * Math.cos(x * 6.18);
      body.oval(x, 0.073 + 0.06 * Math.sin(4.6 * k), s * z, 0.035, 0.022, 0.014, 0x515174, 5);
    }
  }
  face.oval(0.383, 0.057, 0, 0.061, 0.046, 0.076, 0x201c3d);
  attachPart(torso, body, coat, "speckled-coat");
  attachPart(head, face, coat, "head");
  const tail = joint("tail", torso, -0.733, -0.075);
  const limb = (s: number, hind: boolean) => {
    const pivot = hind
      ? joint(s > 0 ? "leftFluke" : "rightFluke", tail, -0.068, 0, s * 0.06)
      : joint(s > 0 ? "leftFlipper" : "rightFlipper", torso, 0.231, -0.066, s * 0.231);
    const part = sculpt();
    if (hind)
      part.skin(
        "x",
        [
          [0, 0, 0, 0.062, 0.086],
          [-0.222, -0.023, s * 0.064, 0.043, 0.118],
          [-0.394, 0.001, s * 0.11, 0.019, 0.106],
        ],
        0x4d5384,
        8,
      );
    else
      part.skin(
        "z",
        [
          [0, 0, 0, 0.118, 0.074],
          [0.148 * s, -0.092, -0.084, 0.135, 0.067],
          [0.271 * s, -0.179, -0.109, 0.106, 0.047],
          [0.388 * s, -0.305, -0.135, 0.042, 0.017],
        ],
        0x464e74,
        8,
      );
    attachPart(pivot, part, coat, "flipper");
    return pivot;
  };
  return {
    modelRoot,
    torso,
    head,
    tail,
    leftFlipper: limb(1, false),
    rightFlipper: limb(-1, false),
    leftFluke: limb(1, true),
    rightFluke: limb(-1, true),
  };
}

function createTurtleRig(modelRoot: THREE.Group, coat: THREE.MeshStandardMaterial) {
  const torso = joint("torso", modelRoot);
  const body = sculpt();
  const olive = 0x188971,
    ivory = 0xffdf91,
    shell = 0x975348;
  body.skin(
    "y",
    [
      [-0.223, -0.025, 0, 0.096, 0.075],
      [-0.215, -0.018, 0, 0.262, 0.194],
      [-0.176, -0.014, 0, 0.48, 0.348],
      [-0.067, -0.018, 0, 0.657, 0.482],
      [0.024, -0.018, 0, 0.741, 0.545],
      [0.071, -0.018, 0, 0.722, 0.532],
    ],
    (t) => (t < -0.042 ? ivory : 0xf8af57),
    32,
  );
  body.carapace();
  body.profile(
    [
      [-0.91, -0.085, 0.01, 0.008],
      [-0.56, -0.075, 0.069, 0.072],
    ],
    olive,
    8,
  );
  attachPart(torso, body, coat, "scuted-shell");
  const head = joint("head", torso, 0.526, -0.041);
  const face = sculpt();
  face.profile(
    [
      [0, 0, 0.097, 0.125],
      [0.19, 0.042, 0.105, 0.108],
      [0.33, 0.082, 0.14, 0.146],
      [0.453, 0.071, 0.111, 0.12],
      [0.523, 0.055, 0.072, 0.069],
      [0.546, 0.028, 0.033, 0.021],
    ],
    (x, f) => (f < -0.28 ? ivory : x > 0.465 ? 0xe68a40 : olive),
    12,
  );
  for (const s of [-1, 1]) {
    face.eye(0.408, 0.116, s * 0.127, 0.041, s);
    for (let k = 0; k < 4; k++) {
      face.oval(0.257 + k * 0.041, 0.146 + Math.sin(k) * 0.028, s * 0.091, 0.019, 0.018, 0.012, 0xe8cc7d, 6);
      face.oval(0.25 + k * 0.04, 0.072, s * 0.14, 0.017, 0.015, 0.01, 0x215573, 5);
    }
    face.skin(
      "x",
      [
        [0.417, 0.019, 0.111 * s, 0.006, 0.007],
        [0.512, 0.02, 0.064 * s, 0.006, 0.007],
        [0.544, 0.03, 0.019 * s, 0.005, 0.006],
      ],
      shell,
      5,
    );
  }
  attachPart(head, face, coat, "turtle-beak");
  const paddle = (s: number, rear: boolean) => {
    const pivot = rear
      ? joint(s > 0 ? "leftFluke" : "rightFluke", torso, -0.435, -0.082, s * 0.28)
      : joint(s > 0 ? "leftFlipper" : "rightFlipper", torso, 0.396, -0.063, s * 0.307);
    const blade = sculpt();
    blade.skin(
      "z",
      rear
        ? [
            [0, 0, 0, 0.129, 0.077],
            [0.148 * s, -0.09, -0.044, 0.172, 0.063],
            [0.257 * s, -0.192, -0.08, 0.134, 0.04],
            [0.314 * s, -0.285, -0.074, 0.041, 0.021],
          ]
        : [
            [0, 0, 0, 0.127, 0.076],
            [0.205 * s, 0.075, -0.048, 0.162, 0.066],
            [0.375 * s, 0.046, -0.083, 0.171, 0.055],
            [0.562 * s, -0.094, -0.14, 0.126, 0.039],
            [0.721 * s, -0.255, -0.162, 0.073, 0.03],
            [0.798 * s, -0.364, -0.165, 0.015, 0.008],
          ],
      (_, f, g) => (g < -0.31 ? ivory : f > 0.66 ? 0xffc360 : olive),
      10,
    );
    if (!rear)
      for (let j = 0; j < 6; j++) {
        const t = 0.18 + 0.09 * j;
        blade.oval(0.071 - 1.8 * (t - 0.26) ** 2, 0.061 - 0.289 * t, s * t, 0.065, 0.022, 0.034, 0x215573, 6);
      }
    attachPart(pivot, blade, coat, "scaled-paddle");
    return pivot;
  };
  return {
    modelRoot,
    torso,
    head,
    leftFlipper: paddle(1, false),
    rightFlipper: paddle(-1, false),
    leftFluke: paddle(1, true),
    rightFluke: paddle(-1, true),
  };
}

function createMantaRig(modelRoot: THREE.Group, coat: THREE.MeshStandardMaterial) {
  const torso = joint("torso", modelRoot);
  const body = sculpt();
  const ink = 0x34316d,
    white = 0xffe6dc;
  body.profile(
    [
      [-0.71, 0.03, 0.027, 0.058],
      [-0.43, 0.03, 0.094, 0.179],
      [-0.19, 0.018, 0.13, 0.3],
      [0.22, 0.023, 0.152, 0.34],
      [0.51, 0.019, 0.106, 0.355],
      [0.621, 0.005, 0.07, 0.302],
    ],
    (x, f) => (f < -0.39 ? white : x > 0.45 && f < 0 ? 0x050e17 : ink),
    18,
  );
  body.skin(
    "y",
    [
      [0.07, -0.471, 0, 0.116, 0.035],
      [0.196, -0.55, 0, 0.06, 0.022],
      [0.293, -0.631, 0, 0.012, 0.01],
    ],
    ink,
    8,
  );
  for (const s of [-1, 1]) {
    body.eye(0.495, 0.043, s * 0.337, 0.04, s);
    body.skin(
      "x",
      [
        [0.451, 0.025, s * 0.266, 0.089, 0.081],
        [0.615, 0.023, s * 0.314, 0.088, 0.079],
        [0.778, 0.024, s * 0.292, 0.055, 0.061],
        [0.865, 0.066, s * 0.235, 0.023, 0.032],
      ],
      (_, f) => (f < -0.16 ? white : ink),
      10,
    );
    body.skin(
      "x",
      [
        [-0.168, 0.137, 0.131 * s, 0.009, 0.019],
        [0.165, 0.132, 0.211 * s, 0.028, 0.106],
        [0.294, 0.11, 0.267 * s, 0.026, 0.071],
      ],
      0x78d8ce,
      9,
    );
    for (let j = 0; j < 5; j++) {
      body.oval(0.076 + j * 0.074, -0.114 + j * 0.006, s * 0.147, 0.014, 0.01, 0.1, ink, 7);
      body.oval(-0.359 + j * 0.095, 0.126 + j * 0.011, s * 0.057, 0.025, 0.011, 0.016, 0xffdd89, 6);
    }
  }
  attachPart(torso, body, coat, "cephalic-lobes");
  const wing = (s: number) => {
    const axis = joint(s > 0 ? "leftWing" : "rightWing", torso, 0, 0, 0.221 * s);
    const fin = sculpt();
    const paint = (_t: number, f: number, g: number) => (g < -0.28 ? white : f > 0.84 ? 0x2586ac : ink);
    fin.skin(
      "z",
      [
        [0, 0.031, 0.023, 0.46, 0.101],
        [s * 0.184, 0.064, 0.024, 0.439, 0.095],
        [s * 0.449, 0.026, -0.002, 0.341, 0.062],
        [s * 0.739, -0.02, -0.026, 0.243, 0.048],
      ],
      paint,
      12,
    );
    fin.skin(
      "z",
      [
        [s * 0.065, 0.189, 0.108, 0.149, 0.017],
        [s * 0.279, 0.18, 0.091, 0.086, 0.012],
        [s * 0.492, 0.151, 0.053, 0.017, 0.009],
      ],
      white,
      8,
    );
    // A tapering sweep of lapis along the leading edge, a pale scatter of
    // asymmetric back markings toward the wingtip.
    fin.skin(
      "z",
      [
        [0.126 * s, 0.39, 0.061, 0.019, 0.008],
        [0.27 * s, 0.337, 0.052, 0.054, 0.016],
        [0.425 * s, 0.297, 0.036, 0.039, 0.014],
        [0.628 * s, 0.211, 0.004, 0.016, 0.008],
      ],
      0x61d3d4,
      8,
    );
    for (let k = 0; k < 5; k++) {
      const z = 0.228 + 0.091 * k;
      fin.oval(-0.075 + 0.053 * Math.sin(k * 3.2), 0.136 - 0.173 * z, z * s, 0.031, 0.012, 0.015, k % 2 ? 0x8ae1db : 0xffedb2, 6);
      fin.oval(0.172 - 0.033 * k, -0.064 + 0.005 * Math.sin(2.3 * k), z * s, 0.037, 0.011, 0.021, k % 2 ? 0x485d97 : 0x326e91, 6);
    }
    fin.skin(
      "z",
      [
        [0.018 * s, -0.157, -0.06, 0.041, 0.008],
        [0.219 * s, -0.194, -0.046, 0.116, 0.021],
        [0.464 * s, -0.165, -0.057, 0.094, 0.013],
        [0.654 * s, -0.101, -0.072, 0.019, 0.008],
      ],
      0x64b5cb,
      9,
    );
    attachPart(axis, fin, coat, "manta-wing");
    const tip = joint(s > 0 ? "leftFlipper" : "rightFlipper", axis, -0.02, -0.026, 0.706 * s);
    const lobe = sculpt();
    lobe.skin(
      "z",
      [
        [0, 0, 0, 0.247, 0.047],
        [0.224 * s, -0.079, 0.031, 0.161, 0.033],
        [0.455 * s, -0.208, 0.068, 0.098, 0.027],
        [0.712 * s, -0.374, 0.174, 0.047, 0.014],
        [0.784 * s, -0.451, 0.226, 0.009, 0.006],
      ],
      paint,
      10,
    );
    attachPart(tip, lobe, coat, "manta-tip");
    return { axis, tip };
  };
  const left = wing(1),
    right = wing(-1);
  const tail = joint("tail", torso, -0.601, 0.037);
  const whip = sculpt();
  whip.profile(
    [
      [0.04, 0, 0.038, 0.053],
      [-0.34, 0.04, 0.021, 0.024],
      [-0.811, -0.026, 0.012, 0.011],
      [-1.175, -0.041, 0.004, 0.004],
    ],
    ink,
    7,
  );
  attachPart(tail, whip, coat, "whip-tail");
  return { modelRoot, torso, tail, leftWing: left.axis, rightWing: right.axis, leftFlipper: left.tip, rightFlipper: right.tip };
}

function createMarineRig(modelRoot: THREE.Group, kind: "shark" | "dolphin" | "whale" | "orca", coat: THREE.MeshStandardMaterial) {
  const orca = kind === "orca",
    whale = kind === "whale",
    shark = kind === "shark";
  const upper = orca ? 0x232241 : whale ? 0x383474 : shark ? 0x414d87 : 0x225e9c;
  const flank = whale ? 0x487eb0 : shark ? 0x619eae : 0x53b7c0;
  const lower = whale ? 0xf8ddc4 : shark ? 0xffe5d5 : 0xffedcd;
  const colors = (x: number, f: number) =>
    orca
      ? f < -0.5 + 0.21 * Math.cos(7 * x + 2)
        ? 0xffefd8
        : upper
      : f > 0.45
        ? upper
        : f > -0.285 + 0.085 * Math.sin(x * 5)
          ? flank
          : lower;
  const torso = joint("torso", modelRoot);
  const body = sculpt();
  body.profile(
    whale
      ? [
          [-0.987, -0.061, 0.127, 0.123],
          [-0.751, -0.02, 0.194, 0.182],
          [-0.483, -0.014, 0.259, 0.246],
          [-0.154, 0, 0.325, 0.315],
          [0.243, 0.004, 0.361, 0.321],
          [0.567, 0.011, 0.335, 0.297],
          [0.854, 0.027, 0.271, 0.268],
          [0.969, 0.02, 0.183, 0.164],
        ]
      : [
          [-0.824, -0.039, 0.082, 0.078],
          [-0.638, -0.014, 0.131, 0.112],
          [-0.469, -0.01, 0.173, 0.159],
          [-0.288, 0.004, 0.208, 0.196],
          [0.035, 0.013, 0.249, 0.239],
          [0.256, 0.02, 0.249, 0.235],
          [0.481, 0.013, 0.212, 0.203],
          [0.562, 0.01, 0.158, 0.145],
        ],
    colors,
    16,
  );
  body.skin(
    "y",
    orca
      ? [
          [0.153, -0.086, 0, 0.192, 0.063],
          [0.331, -0.092, 0, 0.13, 0.045],
          [0.554, -0.122, 0, 0.077, 0.024],
          [0.705, -0.178, 0, 0.021, 0.013],
        ]
      : whale
        ? [
            [0.136, -0.5, 0, 0.174, 0.042],
            [0.29, -0.55, 0, 0.094, 0.045],
            [0.37, -0.653, 0, 0.033, 0.014],
          ]
        : [
            [0.144, -0.095, 0, 0.206, 0.051],
            [0.249, -0.121, 0, 0.148, 0.051],
            [shark ? 0.42 : 0.366, -0.139, 0, 0.072, 0.032],
            [shark ? 0.548 : 0.45, -0.207, 0, 0.014, 0.01],
          ],
    upper,
    10,
  );
  for (const s of [-1, 1]) {
    if (orca) {
      body.skin(
        "x",
        [
          [-0.484, 0.026, 0.148 * s, 0.015, 0.012],
          [-0.362, 0.079, 0.155 * s, 0.054, 0.031],
          [-0.246, 0.14, 0.13 * s, 0.051, 0.033],
          [-0.167, 0.209, 0.072 * s, 0.011, 0.014],
        ],
        0x858bd1,
        9,
      );
      body.skin(
        "x",
        [
          [0.17, 0.136, 0.195 * s, 0.015, 0.014],
          [0.234, 0.126, 0.204 * s, 0.044, 0.019],
          [0.34, 0.103, 0.192 * s, 0.063, 0.031],
          [0.41, 0.087, 0.186 * s, 0.048, 0.024],
          [0.47, 0.066, 0.185 * s, 0.012, 0.015],
        ],
        0xfff0db,
        11,
      );
    } else if (shark) {
      for (let k = 0; k < 5; k++) {
        const x = 0.134 + 0.046 * k,
          z = 0.238 - 0.004 * k;
        body.skin(
          "y",
          [
            [-0.076, x + 0.015, (z - 0.012) * s, 0.005, 0.006],
            [0.006, x, z * s, 0.012, 0.011],
            [0.09, x + 0.018, (z - 0.014) * s, 0.006, 0.006],
          ],
          0x273564,
          6,
        );
      }
      for (let k = 0; k < 5; k++) {
        const x = -0.622 + 0.125 * k,
          z = 0.11 + 0.026 * k;
        body.skin(
          "y",
          [
            [0.036, x - 0.067, z * s, 0.009, 0.009],
            [0.107 + 0.023 * k, x - 0.046, (z - 0.04) * s, 0.032, 0.016],
            [0.107 + 0.033 * k, x, (z - 0.093) * s, 0.042, 0.015],
          ],
          0x303a6a,
          6,
        );
      }
    } else if (whale) {
      // Long pleats under the jaw follow the curvature of the throat.
      for (let k = 0; k < 5; k++) {
        const y = -0.119 - 0.041 * k,
          z = 0.315 * Math.sqrt(1 - (y / 0.35) ** 2);
        body.skin(
          "x",
          [
            [0.064, y, z * s, 0.007, 0.007],
            [0.271, y, z * s, 0.009, 0.013],
            [0.508, y + 0.012, (z - 0.014) * s, 0.008, 0.012],
            [0.757, y + 0.061, (z - 0.041) * s, 0.005, 0.011],
          ],
          k % 2 ? 0x74b3c9 : 0xffcd98,
          6,
        );
      }
      for (let k = 0; k < 9; k++) {
        const x = -0.43 + 0.106 * k,
          y = 0.148 + 0.053 * Math.sin(k * 1.84);
        const z = 0.238 + 0.073 * Math.sin(0.29 * k);
        body.oval(x, y, Math.sqrt(Math.max(0.001, z * z - y * y)) * s, 0.032, 0.015, 0.019, k % 2 ? 0x84d7d1 : 0xa3bcd9, 6);
      }
    } else {
      body.skin(
        "x",
        [
          [-0.536, 0.028, 0.143 * s, 0.01, 0.012],
          [-0.254, 0.016, 0.194 * s, 0.045, 0.016],
          [0.017, -0.041, 0.231 * s, 0.054, 0.017],
          [0.206, -0.019, 0.224 * s, 0.051, 0.024],
          [0.39, 0.02, 0.212 * s, 0.014, 0.012],
        ],
        0xf9be71,
        9,
      );
    }
  }
  attachPart(torso, body, coat, "countershaded-body");
  const head = joint("head", torso, whale ? 0.734 : 0.423);
  const face = sculpt();
  face.profile(
    whale
      ? [
          [0, 0.018, 0.29, 0.284],
          [0.233, 0.022, 0.259, 0.263],
          [0.481, 0.017, 0.216, 0.213],
          [0.673, 0.016, 0.145, 0.175],
          [0.803, 0.007, 0.053, 0.076],
          [0.821, 0, 0.017, 0.028],
        ]
      : orca
        ? [
            [0, 0.021, 0.211, 0.205],
            [0.19, 0.024, 0.183, 0.179],
            [0.35, 0.023, 0.137, 0.153],
            [0.465, -0.019, 0.084, 0.113],
            [0.509, -0.029, 0.032, 0.051],
          ]
        : shark
          ? [
              [0, 0.023, 0.19, 0.196],
              [0.209, 0.019, 0.176, 0.18],
              [0.421, 0.031, 0.097, 0.126],
              [0.582, 0.045, 0.013, 0.024],
            ]
          : [
              [0, 0.025, 0.201, 0.192],
              [0.184, 0.039, 0.182, 0.179],
              [0.294, 0.044, 0.151, 0.139],
              [0.362, 0.004, 0.093, 0.111],
              [0.442, -0.034, 0.058, 0.077],
              [0.621, -0.018, 0.034, 0.034],
              [0.644, -0.017, 0.012, 0.014],
            ],
    colors,
    16,
  );
  for (const s of [-1, 1]) {
    const mouth = orca ? 0.494 : whale ? 0.744 : shark ? 0.442 : 0.615;
    const w = whale ? 0.259 : shark ? 0.16 : 0.145;
    face.eye(whale ? 0.197 : 0.139, whale ? -0.043 : 0.021, s * (whale ? 0.259 : orca ? 0.185 : 0.181), whale ? 0.042 : 0.034, s);
    if (whale) {
      for (let k = 0; k < 6; k++) {
        const x = 0.172 + k * 0.098;
        face.oval(x, 0.242 - (0.149 * k) / 6, (0.131 - 0.012 * k) * s, 0.028, 0.021, 0.021, k % 2 ? 0x80bfce : 0x497daf, 7);
      }
    }
    face.skin(
      "x",
      [
        [0.19, -0.039, w * s, 0.007, 0.018],
        [mouth * 0.76, -0.063, s * (whale ? 0.179 : shark ? 0.133 : 0.079), 0.006, 0.01],
        [mouth, -0.022, s * (whale ? 0.126 : shark ? 0.061 : 0.029), 0.004, 0.009],
      ],
      whale ? 0x7279a1 : 0x395985,
      5,
    );
  }
  attachPart(head, face, coat, "rostrum");
  const arm = (s: number) => {
    const pivot = joint(s > 0 ? "leftFlipper" : "rightFlipper", torso, whale ? 0.341 : 0.21, -0.083, s * (whale ? 0.254 : 0.164));
    const flipper = sculpt();
    flipper.skin(
      "z",
      whale
        ? [
            [0, 0, 0, 0.16, 0.081],
            [0.176 * s, -0.091, -0.084, 0.144, 0.055],
            [0.512 * s, -0.388, -0.173, 0.135, 0.045],
            [0.777 * s, -0.694, -0.191, 0.032, 0.022],
          ]
        : [
            [0, 0, 0, 0.128, 0.045],
            [0.17 * s, -0.097, -0.082, 0.091, 0.035],
            [0.374 * s, -0.249, -0.129, 0.054, 0.02],
            [0.479 * s, -0.339, -0.134, 0.01, 0.005],
          ],
      (_, f, g) => (g < 0 || (whale && f > 0.52) ? lower : upper),
      9,
    );
    if (whale)
      for (let k = 0; k < 6; k++) {
        const z = 0.176 + 0.088 * k;
        flipper.oval(0.053 - 0.083 * k, -0.062 - 0.023 * k, z * s, 0.051, 0.029, 0.031, 0xffdfa7, 7);
      }
    attachPart(pivot, flipper, coat, "pectoral-fin");
    return pivot;
  };
  const tail = joint("tail", torso, whale ? -0.881 : -0.701, whale ? -0.048 : -0.026);
  const tailLength = whale ? 0.724 : 0.513;
  const peduncle = sculpt();
  const r = whale ? 0.149 : 0.104;
  peduncle.profile(
    [
      [0.041, 0, r, r * 0.97],
      [-tailLength * 0.35, -0.017, r * 0.88, r * 0.7],
      [-tailLength * 0.79, 0.009, r * 0.55, r * 0.49],
      [-tailLength, 0.014, r * 0.43, r * 0.59],
    ],
    colors,
  );
  attachPart(tail, peduncle, coat, "peduncle");
  const fluke = (s: number) => {
    const pivot = joint(s > 0 ? "leftFluke" : "rightFluke", tail, -tailLength, 0.012);
    const blade = sculpt();
    const reach = whale ? 0.628 : 0.365;
    if (shark)
      blade.skin(
        "y",
        [
          [0, -0.018, 0, 0.096, 0.04],
          [0.113 * s, -0.071, 0, 0.082, 0.029],
          [0.252 * s, -0.175, 0, 0.052, 0.019],
          [s > 0 ? 0.466 : -0.299, s > 0 ? -0.373 : -0.235, 0, 0.009, 0.007],
        ],
        upper,
        8,
      );
    else
      blade.skin(
        "z",
        [
          [0, -0.016, 0, 0.117, 0.049],
          [s * reach * 0.33, -0.084, 0.014, 0.147, 0.039],
          [s * reach * 0.711, -0.166, 0.034, 0.095, 0.021],
          [s * reach, -0.317, 0.066, 0.016, 0.009],
        ],
        (_, _f, g) => (g < -0.4 ? lower : upper),
        9,
      );
    attachPart(pivot, blade, coat, "fluke");
    return pivot;
  };
  return { modelRoot, torso, head, tail, leftFlipper: arm(1), rightFlipper: arm(-1), leftFluke: fluke(1), rightFluke: fluke(-1) };
}

function createBirdRig(modelRoot: THREE.Group, coat: THREE.MeshStandardMaterial, shore: boolean) {
  const white = 0xfff3d5,
    gray = shore ? 0xc18161 : 0x8598c4,
    ink = 0x282552;
  const torso = joint("torso", modelRoot);
  const body = sculpt();
  body.profile(
    [
      [-0.386, 0, 0.039, 0.057],
      [-0.217, -0.009, 0.091, 0.118],
      [0.031, 0.007, 0.142, 0.133],
      [0.192, 0.035, 0.114, 0.114],
      [0.319, 0.073, 0.069, 0.08],
    ],
    (_, f) => (f > 0.435 ? gray : white),
    10,
  );
  for (const s of [-1, 1])
    body.skin(
      "x",
      [
        [-0.137, -0.057, s * 0.056, 0.016, 0.018],
        [-0.389, -0.063, s * 0.052, 0.008, 0.012],
      ],
      0xb5844b,
      5,
    );
  attachPart(torso, body, coat, "body");
  const head = joint("head", torso, 0.264, 0.071);
  const face = sculpt();
  face.profile(
    [
      [-0.106, 0.025, 0.065, 0.058],
      [-0.055, 0.039, 0.117, 0.113],
      [0.039, 0.048, 0.147, 0.141],
      [0.146, 0.054, 0.107, 0.117],
      [0.211, 0.019, 0.044, 0.055],
    ],
    (_, f) => (shore ? (f > 0.13 ? ink : white) : f > 0.36 ? 0xffc05f : white),
    12,
  );
  face.profile(
    [
      [0.135, 0.038, 0.042, 0.05],
      [0.24, 0.025, 0.039, 0.037],
      [shore ? 0.411 : 0.318, 0.011, 0.028, 0.029],
      [shore ? 0.484 : 0.344, -0.018, 0.007, 0.011],
    ],
    (x, f) => (shore ? 0xc84f35 : x > 0.24 || f < -0.1 ? 0xef693d : 0xffba38),
    7,
  );
  for (const s of [-1, 1]) {
    face.skin(
      "x",
      [
        [-0.078, 0.05, 0.087 * s, 0.006, 0.008],
        [-0.013, 0.056, 0.132 * s, 0.021, 0.006],
        [0.065, 0.063, 0.135 * s, 0.019, 0.009],
        [0.161, 0.066, 0.098 * s, 0.006, 0.01],
      ],
      shore ? 0xffce86 : ink,
      7,
    );
    face.eye(0.106, 0.064, 0.127 * s, 0.024, s);
  }
  attachPart(head, face, coat, "head");
  const wing = (s: number) => {
    const pivot = joint(s > 0 ? "leftWing" : "rightWing", torso, 0, 0.039, 0.084 * s);
    const feathers = sculpt();
    feathers.skin(
      "z",
      [
        [0, 0, 0, 0.161, 0.046],
        [0.252 * s, -0.047, 0.083, 0.213, 0.044],
        [0.455 * s, 0.017, 0.134, 0.211, 0.038],
        [0.528 * s, 0.016, 0.124, 0.193, 0.036],
      ],
      (_, _f, g) => (g < -0.16 ? white : gray),
      9,
    );
    for (let i = 0; i < 6; i++) {
      const t = (0.046 + i * 0.063) * s;
      feathers.skin(
        "x",
        [
          [-0.241 + 0.006 * i, 0.021 + 0.019 * i, t - 0.051 * s, 0.007, 0.013],
          [-0.151, 0.057 + 0.017 * i, t - 0.014 * s, 0.013, 0.049],
          [-0.055 + 0.012 * Math.cos(i), 0.067 + 0.018 * i, t + s * 0.029, 0.015, 0.037],
        ],
        (x) => (x < -0.17 ? white : i % 2 ? 0x9cacd3 : 0xbbc3d6),
        7,
      );
    }
    attachPart(pivot, feathers, coat, "wing");
    const wrist = joint(s > 0 ? "leftWrist" : "rightWrist", pivot, 0, 0.133, 0.474 * s);
    const primaries = sculpt();
    primaries.skin(
      "z",
      [
        [0.434 * s, 0.017, 0.134, 0.211, 0.038],
        [0.628 * s, -0.009, 0.097, 0.154, 0.033],
        [0.813 * s, -0.138, 0.058, 0.106, 0.022],
        [1.034 * s, -0.351, 0.048, 0.031, 0.009],
      ],
      (t, f, g) => (Math.abs(t) > 0.81 ? ink : f > 0.75 ? white : g < -0.16 ? white : gray),
      9,
    );
    for (let i = 0; i < 6; i++) {
      const t = (0.586 + i * 0.058) * s;
      primaries.skin(
        "z",
        [
          [t, -0.127 - i * 0.021, 0.079 - i * 0.007, 0.079, 0.014],
          [t + 0.121 * s, -0.255 - i * 0.02, 0.041 - i * 0.005, 0.046, 0.011],
          [t + 0.245 * s, -0.333 - i * 0.024, 0.028 - i * 0.004, 0.012, 0.004],
        ],
        i > 3 ? ink : i === 3 ? 0x4f528a : white,
        5,
      );
    }
    const tips = new THREE.Mesh(primaries.geometry().translate(0, -0.133, -0.474 * s), coat);
    tips.name = "wildlife-part-primaries";
    wrist.add(tips);
    return { pivot, wrist };
  };
  const tail = joint("tail", torso, -0.221);
  const fan = sculpt();
  fan.profile(
    [
      [0, 0, 0.056, 0.073],
      [-0.179, 0.017, 0.025, 0.128],
      [-0.34, 0.057, 0.014, 0.145],
    ],
    (x) => (x < -0.311 ? gray : white),
    8,
  );
  attachPart(tail, fan, coat, "tail");
  const left = wing(1),
    right = wing(-1);
  return { modelRoot, torso, head, leftWing: left.pivot, rightWing: right.pivot, leftWrist: left.wrist, rightWrist: right.wrist, tail };
}

const wildlifePrototypes = new WeakMap<THREE.Scene, Map<string, WildlifeAvatarRig>>();

function wildlifeRig(kind: WildlifeKind, dark: boolean, scene?: THREE.Scene): WildlifeAvatarRig {
  if (scene) {
    const key = `${kind}:${dark}`;
    let prototypes = wildlifePrototypes.get(scene);
    if (!prototypes) wildlifePrototypes.set(scene, (prototypes = new Map()));
    let template = prototypes.get(key);
    if (!template) {
      template = wildlifeRig(kind, dark);
      template.modelRoot.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.userData.fleetPart = true;
      });
      prototypes.set(key, template);
    }
    const modelRoot = template.modelRoot.clone();
    const rig = {} as WildlifeAvatarRig;
    for (const key of Object.keys(template) as AvatarJointName[]) rig[key] = modelRoot.getObjectByName(template[key]!.name) as THREE.Group;
    return rig;
  }
  const coat = material(dark ? 0xf7fcff : 0xfffbf4, 1);
  coat.vertexColors = true;
  wildlifeSurface(coat, kind === "penguin" || kind === "seal");
  const modelRoot = joint("modelRoot", new THREE.Group());
  if (kind === "turtle") return createTurtleRig(modelRoot, coat);
  if (kind === "manta") return createMantaRig(modelRoot, coat);
  return kind === "penguin"
    ? createPenguinRig(modelRoot, coat)
    : kind === "seal"
      ? createSealRig(modelRoot, coat)
      : kind === "orca" || kind === "whale" || kind === "dolphin" || kind === "shark"
        ? createMarineRig(modelRoot, kind, coat)
        : createBirdRig(modelRoot, coat, kind === "shorebird");
}

function reactionColor(medium: WildlifeMedium) {
  return medium === "subsurface" ? 0x9ee0df : medium === "ice" ? 0xf1f4e9 : medium === "air" ? 0xf2d8a0 : 0xb8e1dc;
}

const interactionAssets = new WeakMap<THREE.Scene, ReturnType<typeof interactionKit>>();
function interactionKit() {
  const material = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, colorWrite: false, depthWrite: false });
  material.visible = false;
  return {
    box: new THREE.BoxGeometry(), material,
    motes: new Map<boolean, THREE.BufferGeometry>(),
  };
}

function addReactionMotes(group: THREE.Group, medium: WildlifeMedium, assets: ReturnType<typeof interactionKit>) {
  const root = new THREE.Group();
  root.name = "wildlife-happy-reaction";
  root.visible = false;
  const appearance = material(reactionColor(medium), 0);
  appearance.depthWrite = false;
  const bubbles = medium === "subsurface";
  let shape = assets.motes.get(bubbles);
  if (!shape) {
    shape = bubbles ? new THREE.IcosahedronGeometry(0.075, 0) : new THREE.TetrahedronGeometry(0.09, 0);
    assets.motes.set(bubbles, shape);
  }
  for (let index = 0; index < 5; index++) {
    const mote = new THREE.Mesh(shape, appearance);
    mote.name = "wildlife-reaction-mote";
    const angle = (index / 5) * Math.PI * 2;
    mote.position.set(Math.cos(angle) * 0.42, 0.32 + (index % 2) * 0.18, Math.sin(angle) * 0.42);
    mote.userData.basePosition = mote.position.clone();
    root.add(mote);
  }
  group.add(root);
  return root;
}

/** Creates an articulated, deterministic low-poly animal avatar. Every
 * recognizable animal has a torso plus independently animated anatomical
 * joints; none is represented by a single rotating primitive. */
export function createWildlifeAvatar(plan: VisibleWildlife, theme: WildlifeAvatarTheme, scene?: THREE.Scene) {
  const group = new THREE.Group();
  group.name = `environmental-wildlife-${plan.kind}`;
  // Keep the scene safe even when an avatar is constructed from imported or
  // future data rather than the validated wildlife plan.  Marine animals are
  // never ice fauna: a malformed `ice`/`resting` record is repaired at the
  // rendering boundary and routed through the water animation below.
  const marine = plan.kind !== "seal" && plan.kind !== "penguin" && plan.kind !== "seabird" && plan.kind !== "shorebird";
  const medium: WildlifeMedium = marine && plan.medium === "ice" ? "surface" : plan.medium;
  const behavior = marine && plan.behavior === "resting" ? "swimming" : plan.behavior;
  const restingPose = !marine && medium === "ice" && plan.restingPose;
  const dark = theme === "dark";
  const rig = wildlifeRig(plan.kind, dark, scene);
  group.add(rig.modelRoot);
  const { modelRoot } = rig;
  const assets = (scene && interactionAssets.get(scene)) ?? interactionKit();
  if (scene) interactionAssets.set(scene, assets);
  const reactionRoot = addReactionMotes(group, medium, assets);
  if (scene && medium === "surface") {
    group.userData.surfacePrint = makeSurfacePrint(scene);
    group.add(group.userData.surfacePrint);
  }
  if (scene && medium === "ice") {
    group.userData.shade = makeFloeShade(scene);
    group.add(group.userData.shade);
  }
  if (medium === "surface" && (plan.kind === "whale" || plan.kind === "orca" || plan.kind === "dolphin")) {
    group.userData.seaSpray = makeSeaSpray();
    group.add(group.userData.seaSpray.mist);
  }
  // Keep the optional mesh raycast local to this animal. A screen-space
  // pointer tolerance in the viewer provides the accessible hit area.
  const hitTarget = new THREE.Mesh(assets.box, assets.material);
  hitTarget.scale.set(medium === "air" ? 1.35 : 2.4, medium === "ice" ? 1.5 : 0.9, medium === "air" ? 2.41 : 1.08);
  hitTarget.name = "wildlife-hit-target";
  hitTarget.updateMatrix();
  hitTarget.matrixAutoUpdate = false;
  group.add(hitTarget);

  group.scale.setScalar(plan.scale);
  group.userData.environmentalWildlife = true;
  group.userData.avatarEngine = WILDLIFE_AVATAR_ENGINE.name;
  group.userData.avatarEngineVersion = WILDLIFE_AVATAR_ENGINE.version;
  group.userData.kind = plan.kind;
  group.userData.groupId = plan.groupId;
  group.userData.memberId = plan.id;
  group.userData.label = plan.label;
  group.userData.medium = medium;
  group.userData.behavior = behavior;
  group.userData.baseX = plan.groupX;
  group.userData.baseY = medium === "subsurface" ? -plan.depth : plan.groupY;
  group.userData.baseZ = plan.groupZ;
  group.userData.phase = plan.phase;
  group.userData.speed = plan.speed;
  group.userData.radius = plan.radius;
  group.userData.routeRadius = plan.radius;
  group.userData.routeEccentricity = plan.routeEccentricity;
  group.userData.routeDirection = plan.routeDirection;
  group.userData.baseHeading = plan.heading;
  group.userData.memberIndex = plan.memberIndex;
  group.userData.groupSize = plan.groupSize;
  group.userData.drillIndex = plan.drillIndex ?? plan.memberIndex;
  group.userData.drillCount = plan.drillCount ?? plan.groupSize;
  group.userData.groupSeed = plan.groupSeed;
  group.userData.routePhase = plan.routePhase;
  group.userData.formationX = plan.formationX;
  group.userData.formationZ = plan.formationZ;
  group.userData.drill = createPenguinDrillSample();
  group.userData.routeDestination = { x: plan.x, z: plan.z };
  const contactParts = contactGeometry(modelRoot);
  group.userData.contactGeometry = contactParts;
  group.userData.wildlifeTime = (contactParts[0].mesh.material as THREE.MeshStandardMaterial).userData.wildlifeTime;
  group.userData.restingPose = restingPose;
  group.userData.rig = rig;
  group.userData.reactionRoot = reactionRoot;
  group.userData.reactionStartedAt = Number.NEGATIVE_INFINITY;
  group.userData.reactionStage = restingPose ? "resting" : "traveling";
  group.userData.motionState = "active";
  group.position.set(group.userData.baseX, group.userData.baseY, group.userData.baseZ);
  group.rotation.y = plan.heading;
  return group;
}

export function triggerWildlifeAvatarReaction(animal: THREE.Group, elapsed: number) {
  if (!animal.userData.environmentalWildlife) return false;
  animal.userData.reactionStartedAt = Math.max(0, Number.isFinite(elapsed) ? elapsed : 0);
  animal.userData.reactionCount = (Number(animal.userData.reactionCount) || 0) + 1;
  return true;
}

function animateJoints(
  rig: WildlifeAvatarRig,
  kind: WildlifeKind,
  medium: WildlifeMedium,
  locomotion: number,
  secondary: number,
  reactionActive: boolean,
  reactionProgress: number,
  reducedMotion: boolean,
) {
  const reactionBeat = reactionActive ? Math.sin(reactionProgress * Math.PI * (reducedMotion ? 1 : 6)) : 0;
  const reactionLift = reactionActive ? Math.sin(reactionProgress * Math.PI) : 0;
  // The local roll belongs on the already climbing/diving animal. Rolling
  // around a horizontal scene axis instead steers it sideways on steep dives.
  rig.modelRoot.rotation.set(0, 0, 0, kind === "penguin" ? "XYZ" : "ZXY");
  rig.modelRoot.position.y = 0;
  rig.torso.rotation.set(0, 0, 0);
  rig.torso.scale.set(1, 1, 1);
  if (rig.head) rig.head.rotation.set(0, 0, 0);
  if (rig.leftFlipper) rig.leftFlipper.rotation.z = 0;
  if (rig.rightFlipper) rig.rightFlipper.rotation.z = 0;

  if (kind === "seabird" || kind === "shorebird") {
    const flap = 0.16 + locomotion * 0.62 + reactionBeat * 0.52;
    if (rig.leftWing) rig.leftWing.rotation.x = -flap;
    if (rig.rightWing) rig.rightWing.rotation.x = flap;
    rig.torso.rotation.z = secondary * 0.05;
    return;
  }
  if (kind === "penguin") {
    const swimming = medium === "subsurface" || medium === "surface";
    const flap = swimming ? locomotion * 0.78 : locomotion * 0.18;
    if (rig.leftFlipper) rig.leftFlipper.rotation.x = -flap - reactionBeat * 0.48;
    if (rig.rightFlipper) rig.rightFlipper.rotation.x = flap + reactionBeat * 0.48;
    if (rig.leftLeg) rig.leftLeg.rotation.z = locomotion * 0.2;
    if (rig.rightLeg) rig.rightLeg.rotation.z = -locomotion * 0.2;
    if (rig.head) rig.head.rotation.z = secondary * 0.07 - reactionLift * 0.08;
    rig.modelRoot.rotation.z = swimming ? -Math.PI / 2 + locomotion * 0.06 : 0;
    rig.torso.rotation.z = swimming ? 0 : locomotion * 0.025;
    return;
  }
  if (kind === "seal") {
    const swimming = medium !== "ice";
    if (rig.leftFlipper) rig.leftFlipper.rotation.x = locomotion * (swimming ? 0.58 : 0.3) - reactionBeat * 0.3;
    if (rig.rightFlipper) rig.rightFlipper.rotation.x = -locomotion * (swimming ? 0.58 : 0.3) + reactionBeat * 0.3;
    if (rig.tail) rig.tail.rotation.y = reactionBeat * 0.2;
    if (rig.leftFluke) rig.leftFluke.rotation.z = locomotion * 0.3;
    if (rig.rightFluke) rig.rightFluke.rotation.z = -locomotion * 0.3;
    if (rig.head) rig.head.rotation.z = 0.1 + secondary * 0.11 + reactionLift * 0.24;
    rig.modelRoot.rotation.z = swimming ? secondary * 0.08 : 0;
    rig.torso.rotation.z = swimming ? locomotion * 0.035 : -0.035 + locomotion * 0.02;
    return;
  }

  if (kind === "turtle" || kind === "manta") return;
  const shark = kind === "shark";
  const dolphin = kind === "dolphin";
  rig.modelRoot.rotation.z = medium === "subsurface" ? secondary * 0.08 : secondary * 0.035;
  // Cetacean flukes beat vertically, while a shark propels itself with
  // a lateral sweep. Slight yaw carries the body through a turn.
  if (rig.tail) {
    rig.tail.rotation.y = locomotion * (shark ? 0.54 : 0.056) + reactionBeat * 0.08;
    rig.tail.rotation.z = shark ? 0 : locomotion * (dolphin ? 0.39 : 0.285) + reactionBeat * 0.21;
  }
  if (rig.leftFluke) rig.leftFluke.rotation.z = shark ? 0 : -locomotion * 0.21;
  if (rig.rightFluke) rig.rightFluke.rotation.z = shark ? 0 : -locomotion * 0.21;
  if (rig.leftFluke) rig.leftFluke.rotation.y = locomotion * (shark ? 0.3 : dolphin ? 0.24 : 0.14);
  if (rig.rightFluke) rig.rightFluke.rotation.y = locomotion * (shark ? 0.3 : dolphin ? -0.24 : -0.14);
  if (rig.leftFlipper) rig.leftFlipper.rotation.x = 0.04 + secondary * 0.09 + reactionLift * 0.12;
  if (rig.rightFlipper) rig.rightFlipper.rotation.x = -0.04 - secondary * 0.09 - reactionLift * 0.12;
  if (rig.head) rig.head.rotation.y = -locomotion * 0.045;
  rig.torso.rotation.y = -locomotion * (shark ? 0.08 : dolphin ? 0.06 : 0.035);
}

function smootherStep(value: number) {
  const clamped = Math.max(0, Math.min(1, value));
  return clamped * clamped * clamped * (clamped * (clamped * 6 - 15) + 10);
}

function applyRestingPenguinPose(
  rig: WildlifeAvatarRig,
  locomotion: number,
  stage: RestingPenguinReactionStage,
  progress: number,
  reducedMotion: boolean,
) {
  const restingAngle = -1.32;
  // Stretch the feet back so the weight settles on the breast. An
  // outstretched toe otherwise balances the entire sleeper above the ice.
  const tuckedLeft = -1.04, tuckedRight = -1.12, neck = 0.51;
  const breath = reducedMotion ? 0.018 : Math.sin(locomotion * Math.PI) * 0.018;
  rig.torso.scale.y = 1 + breath;
  rig.modelRoot.position.y = 0;
  rig.modelRoot.rotation.z = restingAngle;
  if (rig.head) rig.head.rotation.z = neck;
  if (rig.leftFlipper) rig.leftFlipper.rotation.x = -0.16;
  if (rig.rightFlipper) rig.rightFlipper.rotation.x = 0.11;
  if (rig.leftLeg) rig.leftLeg.rotation.z = tuckedLeft;
  if (rig.rightLeg) rig.rightLeg.rotation.z = tuckedRight;

  if (stage === "resting") return;
  if (reducedMotion) {
    // One readable, stable active pose communicates the whole gag without a
    // forced recovery motion for users who request less animation.
    rig.modelRoot.position.y = 0.12;
    rig.modelRoot.rotation.z = 0;
    if (rig.head) rig.head.rotation.z = -0.24;
    if (rig.leftLeg && rig.rightLeg) rig.leftLeg.rotation.z = rig.rightLeg.rotation.z = 0;
    if (rig.leftFlipper) {
      rig.leftFlipper.rotation.x = -0.52;
      rig.leftFlipper.rotation.z = -1.12;
    }
    return;
  }

  // One continuous pose curve spans all named stages. The scratch starts
  // and ends at the standing pose; no joint is reset at a stage boundary.
  const upright = progress < 0.42 ? smootherStep(progress / 0.42) : progress <= 0.78 ? 1 : 1 - smootherStep((progress - 0.78) / 0.22);
  const bracing =
    progress < 0.42
      ? Math.sin((progress / 0.42) * Math.PI) ** 2
      : progress > 0.78
        ? Math.sin(((progress - 0.78) / 0.22) * Math.PI) ** 2
        : 0;
  const scratchLocal = Math.max(0, Math.min(1, (progress - 0.42) / 0.36));
  const scratch = Math.sin(scratchLocal * Math.PI) ** 2;
  const puzzled = Math.sin(scratchLocal * Math.PI * 4);
  rig.modelRoot.position.y = upright * 0.12;
  rig.modelRoot.rotation.z = restingAngle * (1 - upright);
  if (rig.head) rig.head.rotation.z = neck * (1 - upright) + scratch * (-0.2 + puzzled * 0.12);
  if (rig.leftFlipper) {
    rig.leftFlipper.rotation.x = -0.16 * (1 - upright) - bracing * 0.42 + scratch * (-0.58 + puzzled * 0.12);
    rig.leftFlipper.rotation.z = -bracing * 0.38 + scratch * (-1.08 + puzzled * 0.18);
  }
  if (rig.rightFlipper) {
    rig.rightFlipper.rotation.x = 0.11 * (1 - upright) + bracing * 0.36 + scratch * (0.16 - puzzled * 0.08);
    rig.rightFlipper.rotation.z = bracing * 0.32;
  }
  if (rig.leftLeg) rig.leftLeg.rotation.z = tuckedLeft * (1 - upright) + bracing * 0.22;
  if (rig.rightLeg) rig.rightLeg.rotation.z = tuckedRight * (1 - upright) - bracing * 0.22;
}

function routeHeading(dx: number, dz: number, fallback: number) {
  if (dx * dx + dz * dz < 1e-12) return fallback;
  // Avatar geometry faces local +X. A Y rotation maps +X to (cos(y), -sin(y)).
  return Math.atan2(-dz, dx);
}

// Stroke and push frequencies (radians/sec) and fractional
// speed gain. The fast stroke is independent of the longer push and glide.
const gait: Record<WildlifeKind, [stroke: number, push: number, gain: number]> = {
  seabird: [8.65, 1.04, 0.24],
  shorebird: [12.64, 1.46, 0.32],
  whale: [1.53, 0.72, 0.24],
  orca: [2.84, 1.13, 0.36],
  shark: [3.82, 1.26, 0.43],
  dolphin: [4.76, 1.29, 0.41],
  seal: [3.64, 1.33, 0.36],
  penguin: [6.28, 1.55, 0.46],
  turtle: [2.79, 1.17, 0.39],
  manta: [2.13, 0.96, 0.34],
};

/** A glance with a short hold at the point of interest. The second,
 * slower rhythm changes the length of each glance. */
function glance(time: number, phase: number) {
  const look = Math.sin(time * 1.74 + phase + 0.58 * Math.sin(time * 0.88 + phase));
  return look * (1.5 - 0.5 * look * look);
}

function updateReactionMotes(animal: THREE.Group, active: boolean, progress: number, energy: number, reducedMotion: boolean) {
  const root = animal.userData.reactionRoot as THREE.Group | undefined;
  if (!root) return;
  root.visible = active;
  if (!active) return;
  root.position.y = energy * 0.72;
  root.scale.setScalar(0.72 + progress * 0.72);
  for (let index = 0; index < root.children.length; index++) {
    const child = root.children[index] as THREE.Mesh;
    const base = child.userData.basePosition as THREE.Vector3;
    child.position.copy(base).multiplyScalar(1 + progress * 0.72);
    child.position.y += progress * (0.3 + index * 0.055);
    child.rotation.set(progress * (index + 1) * 0.65, progress * (index + 2) * 0.48, 0);
    if (index === 0) (child.material as THREE.MeshStandardMaterial).opacity = energy * (reducedMotion ? 0.42 : 0.68);
  }
}

// One company uses one marching grid. The choreography stays in drill
// coordinates, including stride length and the ring of resting lookouts.
const DRILL_UNIT = 0.078;
const REST_RADIUS = DRILL_UNIT * 2.15;

/** Drives locomotion, anatomical articulation, and optional greeting actions.
 * Reduced motion selects a visibly active but completely frozen pose. */
export function updateWildlifeAvatars(
  wildlife: readonly THREE.Group[], wavePlan: WaveFieldPlan, elapsed: number, reducedMotion: boolean,
  surfaceHeight?: (x: number, z: number) => number,
) {
  const time = reducedMotion || !Number.isFinite(elapsed) ? 0 : Math.max(0, elapsed);
  for (let i = 0; i < wildlife.length; i++) {
    const animal = wildlife[i];
    const phase = Number(animal.userData.phase);
    const speed = Number(animal.userData.speed);
    const radius = Number(animal.userData.routeRadius ?? animal.userData.radius);
    const eccentricity = Number(animal.userData.routeEccentricity) || 0.58;
    const routeDirection = Number(animal.userData.routeDirection) < 0 ? -1 : 1;
    const baseX = Number(animal.userData.baseX);
    const baseY = Number(animal.userData.baseY);
    const baseZ = Number(animal.userData.baseZ);
    const requestedMedium = animal.userData.medium as WildlifeMedium;
    const support = animal.userData.support as WildlifeSupport | undefined;
    const supported = requestedMedium === "ice" && validSupport(support);
    // Ice is a placement request, never evidence of a floor. Unsupported
    // imported records swim instead of lying sideways above open water.
    const medium: WildlifeMedium = requestedMedium === "ice" && !supported ? "surface" : requestedMedium;
    const behavior = String(animal.userData.behavior);
    const kind = animal.userData.kind as WildlifeKind;
    const restingPenguin = kind === "penguin" && medium === "ice" && Boolean(animal.userData.restingPose);
    const rig = animal.userData.rig as WildlifeAvatarRig;
    animal.userData.wildlifeTime.value = time;
    const memberIndex = Number(animal.userData.memberIndex);
    const bird = kind === "seabird" || kind === "shorebird";
    const groupPhase = Number(animal.userData.routePhase);
    // Integrate a smooth push analytically. This keeps identical poses
    // after seeking, a missed frame, or switching layers. Derive each
    // station's velocity from that same clock, including the changing width.
    const cadence = gait[kind];
    const push = time * cadence[1] + groupPhase;
    const drive = Math.cos(push);
    const routeTime = time + (cadence[2] / cadence[1]) * Math.sin(push);
    const routeRate = speed * routeDirection * (1 + cadence[2] * drive);
    // Short-lived accents pass down the group. A small individual variation
    // in tempo lets neighbours fall into and out of step as they swim.
    const personal = phase + memberIndex * 1.71;
    const effort = 0.5 + 0.32 * drive + 0.18 * Math.cos(time * 2.06 + personal);
    const beat =
      supported && kind === "seal"
        ? time * 2.29 + personal + 0.28 * Math.sin(push)
        : time * cadence[0] * (1 + 0.047 * Math.sin(personal)) + phase + 0.31 * Math.sin(time * 1.74 + personal) + 0.42 * Math.sin(push);
    const flockLift = bird ? smootherStep((drive + 0.72) / 1.42) : 0;
    const wingEnvelope = bird ? 0.085 + 0.915 * smootherStep((Math.cos(push - 0.12 * memberIndex) + 0.72) / 1.42) : 1;
    const locomotion = Math.sin(beat) * (bird ? wingEnvelope : 0.7 + 0.45 * effort);
    const routeAngle = routeTime * speed * routeDirection + groupPhase;
    const primary = Math.cos(routeAngle);
    const secondary = Math.sin(routeAngle);
    const routeX = primary * radius;
    const routeZ = secondary * radius * eccentricity;
    const routeDx = -secondary * radius * routeRate;
    const routeDz = primary * radius * eccentricity * routeRate;
    const fixedActiveLift = reducedMotion ? animal.scale.x * 0.08 : 0;
    const startedAt = Number(animal.userData.reactionStartedAt);
    const age = elapsed - startedAt;
    const reactionSeconds = restingPenguin ? WILDLIFE_AVATAR_ENGINE.restingPenguinReactionSeconds : WILDLIFE_AVATAR_ENGINE.reactionSeconds;
    const active = Number.isFinite(startedAt) && age >= 0 && age <= reactionSeconds;
    const progress = !active ? 0 : reducedMotion ? 0.6 : age / reactionSeconds;
    const penguinStage = restingPenguin && active ? restingPenguinReactionStage(progress) : "resting";
    const energy = active ? Math.sin(progress * Math.PI) : 0;
    const heading = routeHeading(routeDx, routeDz, Number(animal.userData.baseHeading));
    const slotX = Number(animal.userData.formationX);
    const lateral = Number(animal.userData.formationZ);
    // The pod draws in and fans out, and the outer flight feathers of a V
    // trail the leader in a shallow bank. Differentiate width as well as yaw
    // so every flank animal keeps facing its own true curved trajectory.
    const fan = time * 0.42 + groupPhase;
    const compression = bird || supported ? 0 : kind === "whale" || kind === "manta" ? 0.08 : 0.16;
    const slotZ = lateral * (1 - compression * (1 - Math.cos(fan)));
    const widthRate = -0.42 * compression * lateral * Math.sin(fan);
    const offsetX = Math.cos(heading) * slotX + Math.sin(heading) * slotZ;
    const offsetZ = -Math.sin(heading) * slotX + Math.cos(heading) * slotZ;
    const headingRate = (-eccentricity * routeRate) / (secondary * secondary + eccentricity * eccentricity * primary * primary);
    const vx = routeDx + headingRate * offsetZ + widthRate * Math.sin(heading);
    const vz = routeDz - headingRate * offsetX + widthRate * Math.cos(heading);
    animal.rotation.set(0, routeHeading(vx, vz, heading), 0);
    const turn = Math.atan(headingRate * 1.8);
    let waterline = 0;
    let pitch = 0,
      roll = turn * 0.54;
    animal.userData.supported = supported;
    animal.userData.groupActivity = bird ? (flockLift > 0.4 ? "flapping" : "gliding") : "cruising";
    animal.userData.motionState = reducedMotion ? "active-pose-frozen" : "active";
    animal.userData.routeProgress = (((routeAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2);
    const destination = animal.userData.routeDestination as { x: number; z: number };
    const nextAngle = routeAngle + 0.34 * routeDirection;
    const nextHeading = routeHeading(-Math.sin(nextAngle) * routeDirection, Math.cos(nextAngle) * eccentricity * routeDirection, heading);
    destination.x = baseX + Math.cos(nextAngle) * radius + Math.cos(nextHeading) * slotX + Math.sin(nextHeading) * slotZ;
    destination.z = baseZ + Math.sin(nextAngle) * radius * eccentricity - Math.sin(nextHeading) * slotX + Math.cos(nextHeading) * slotZ;
    animal.userData.reactionStage = restingPenguin ? penguinStage : active ? "greeting" : "traveling";
    if (medium === "air") {
      animal.position.set(
        baseX + routeX + offsetX,
        baseY +
          Math.sin(routeAngle * 1.7) * 0.36 +
          Math.cos(routeAngle * 0.83) * 0.18 +
          fixedActiveLift +
          Math.sin(push) * 0.075 +
          Math.sin(push - 0.22 * memberIndex) * Math.min(0.026, Math.max(0, memberIndex - 1) * 0.0052),
        baseZ + routeZ + offsetZ,
      );
    } else if (medium === "subsurface") {
      // A pod dives in sequence. The upward sweep of the body follows
      // the changing depth, with a little extra lift on a strong stroke.
      const depthPhase = push - 0.44 * memberIndex;
      const depth = animal.scale.x * (kind === "turtle" ? 0.48 : kind === "penguin" || kind === "dolphin" ? 1.13 : 0.83);
      const swell = time * 0.79 + personal;
      const dive = depth * Math.sin(depthPhase) + depth * 0.31 * Math.sin(swell);
      const ascent =
        depth * cadence[1] * Math.cos(depthPhase) + depth * 0.31 * 0.79 * Math.cos(swell) + Math.cos(routeAngle * 1.43) * 0.1716 * routeRate;
      animal.position.set(
        baseX + routeX + offsetX,
        baseY + Math.sin(routeAngle * 1.43) * 0.12 + dive + fixedActiveLift,
        baseZ + routeZ + offsetZ,
      );
      pitch = Math.atan2(ascent, Math.hypot(vx, vz) + 0.13);
      roll += (kind === "seal" || kind === "penguin" || kind === "dolphin" ? 0.51 : 0.22) * Math.sin(time * 1.24 + personal);
    } else if (medium === "surface") {
      animal.position.x = baseX + routeX + offsetX;
      animal.position.z = baseZ + routeZ + offsetZ;
      // Read the visible triangle, including any sea-event displacement.
      // The analytic wave is a fallback for samples without a rendered mesh.
      const waveY = surfaceHeight?.(animal.position.x, animal.position.z) ?? sampleWaveField(wavePlan, animal.position.x, -animal.position.z, time);
      waterline = waveY;
      const size = animal.scale.x;
      const spray = animal.userData.seaSpray as ReturnType<typeof makeSeaSpray> | undefined;
      const breath = time * 0.94 + 0.54 * memberIndex + groupPhase;
      if (kind === "shark") {
        // A fin cuts through the water even while the whole body is submerged.
        animal.position.y = waveY - size * (0.193 + 0.095 * Math.sin(breath) - 0.033 * drive);
        roll += 0.25 * Math.sin(push - 0.41 * memberIndex);
        pitch = -0.093 * Math.cos(breath);
      } else if (kind === "dolphin") {
        // An arc propagates from the lead animal to its companions, then
        // the pod swims at the waterline before the next leap.
        const period = behavior === "porpoising" ? 4.34 : 5.62;
        const cycle = (time + period - 0.272 * memberIndex + groupPhase * 0.06) % period;
        const a = Math.min(1, cycle / 1.84) * Math.PI;
        const pulse = Math.sin(a);
        const arc = size * (behavior === "porpoising" ? 2.18 : 1.52);
        const height = arc * (1 + 0.23 * Math.sin(time * 0.43 + personal));
        const heightRate = arc * 0.23 * 0.43 * Math.cos(time * 0.43 + personal);
        const rise = pulse * pulse * height;
        animal.position.y = waveY - size * (0.106 + 0.065 * Math.sin(breath)) + rise;
        pitch = Math.atan2((Math.sin(2 * a) * height * Math.PI) / 1.84 + pulse * pulse * heightRate, Math.hypot(vx, vz) + 0.12);
        roll += pulse * (0.34 + 0.28 * Math.sin(personal)) + 0.17 * Math.sin(push);
        animal.userData.porpoisePhase = pulse;
        const landing = cycle > 1;
        spray?.emit(
          reducedMotion ? 0 : (cycle - (landing ? 1.45 : 0.16)) / 0.71,
          false,
          landing ? 0.28 : -0.41,
          (waveY - animal.position.y) / size,
          landing ? 1 : 0.68,
        );
      } else if (kind === "whale" || kind === "orca") {
        const whale = kind === "whale";
        const cycle = (time + 0.97 * memberIndex + 0.23 * groupPhase) % (whale ? 10.6 : 7.8);
        const swim = (cycle * 2 * Math.PI) / (whale ? 10.6 : 7.8);
        const dive = Math.max(0, -Math.cos(swim)) ** 2;
        animal.position.y = waveY - size * ((whale ? 0.078 : 0.083) + dive * (whale ? 0.314 : 0.318));
        // The back arches as the head drops, briefly presenting the
        // flukes before the deep stroke. Orcas bank onto their side.
        const flukesUp = Math.max(0, Math.sin(swim - 0.37)) ** 4;
        pitch = -Math.sin(swim) * 0.15 - flukesUp * (whale ? 0.34 : 0.18);
        roll += Math.sin(swim * 2) * (whale ? 0.19 : 0.44);
        spray?.emit(
          reducedMotion ? 0 : (cycle - 0.48) / (whale ? 1.56 : 1.21),
          true,
          whale ? 0.57 : 0.286,
          whale ? 0.31 : 0.215,
          whale ? 0.81 : 0.51,
        );
      } else if (kind === "turtle") {
        animal.position.y = waveY - size * (0.094 + 0.098 * Math.sin(breath));
        pitch = 0.127 + 0.14 * Math.cos(breath);
        roll += 0.24 * Math.sin(push + phase);
      } else if (kind === "seal") {
        const peek = Math.max(0, Math.cos(push - 0.66 * memberIndex)) ** 3;
        animal.position.y = waveY - size * (0.225 - 0.25 * peek + 0.066 * Math.sin(breath));
        pitch = 0.15 + 0.53 * peek;
        roll += 0.23 * Math.sin(breath);
      } else {
        const skip = push - 0.42 * memberIndex;
        animal.position.y = waveY - size * (0.18 - 0.31 * Math.sin(skip));
        pitch = 0.34 * Math.cos(skip);
      }
      const print = animal.userData.surfacePrint as ReturnType<typeof makeSurfacePrint> | undefined;
      if (surfaceHeight) {
        const x = animal.position.x, z = animal.position.z;
        const dx = size * Math.cos(animal.rotation.y), dz = -size * Math.sin(animal.rotation.y);
        const ahead = surfaceHeight(x + dx, z + dz), aft = surfaceHeight(x - dx, z - dz);
        const slope = Math.atan2(ahead - aft, 2 * size);
        const follow = kind === "dolphin" ? 1 - smootherStep(animal.userData.porpoisePhase / 0.35) : 1;
        pitch += follow * slope;
        if (print) {
          const cross = surfaceHeight(x - dz, z + dx) - surfaceHeight(x + dz, z - dx);
          print.rotation.set(-Math.atan2(cross, 2 * size), 0, slope, "ZXY");
        }
      }
      animal.userData.surfaceOffset = animal.position.y - waveY;
    } else {
      const drill = animal.userData.drill as PenguinDrillSample;
      if (kind === "penguin" && !restingPenguin) {
        samplePenguinDrill(
          drill,
          Number(animal.userData.groupSeed),
          Number(animal.userData.drillIndex),
          Number(animal.userData.drillCount),
          time,
        );
        animal.position.set(baseX + drill.x * DRILL_UNIT, baseY, baseZ + drill.z * DRILL_UNIT);
        animal.rotation.y = drill.heading;
        destination.x = baseX + drill.to.x * DRILL_UNIT;
        destination.z = baseZ + drill.to.z * DRILL_UNIT;
        animal.userData.groupActivity = drill.routine;
        animal.userData.drillCycle = drill.cycle;
      } else if (restingPenguin) {
        // Rest stops occupy the outer supported margin, leaving the center
        // clear for the upright squad's formations and marching files.
        const angle = memberIndex * 2.3999632297;
        animal.position.set(baseX + Math.cos(angle) * REST_RADIUS, baseY, baseZ + Math.sin(angle) * REST_RADIUS);
        animal.rotation.y = -angle;
        animal.userData.groupActivity = "supported-rest";
      } else {
        const columns = 3;
        const rows = Math.ceil(Number(animal.userData.groupSize) / columns);
        // On ice the hindquarters gather, then the body slides forwards
        // as the foreflippers push back. Individuals take separate strides.
        const slide = time * 0.41 + groupPhase + 0.142 * Math.sin(beat);
        animal.position.set(
          baseX + ((rows - 1) / 2 - Math.floor(memberIndex / columns)) * 0.104 + Math.cos(slide) * 0.083,
          baseY,
          baseZ + ((memberIndex % columns) - 1) * 0.092 + Math.sin(slide) * 0.0664,
        );
        animal.rotation.y = routeHeading(-Math.sin(slide) * 0.2, Math.cos(slide) * 0.16, heading);
        animal.userData.groupActivity = "scooting";
      }
    }

    const drill = animal.userData.drill as PenguinDrillSample;
    const jointGait = kind === "penguin" && supported && !restingPenguin ? Math.sin(drill.stride) * drill.gait : locomotion;
    animateJoints(rig, kind, medium, jointGait, secondary, active, progress, reducedMotion);
    // Feather pitch follows the sweep. Flukes follow the tail through
    // the water with a short phase lag, like a wave along the spine.
    if (bird && rig.leftWing && rig.rightWing) {
      const twist = 0.18 * Math.cos(beat) * wingEnvelope;
      rig.leftWing.rotation.z = rig.rightWing.rotation.z = twist;
      rig.leftWing.rotation.y = -0.07 * locomotion;
      rig.rightWing.rotation.y = 0.07 * locomotion;
      // The wrist trails the elbow through each downstroke and folds on
      // recovery. Counter-rotate the head while gliding around the turn.
      rig.modelRoot.rotation.x = turn + 0.3 * Math.sin(push - 0.23 * memberIndex);
      rig.modelRoot.rotation.z = 0.26 * drive + 0.072 * Math.cos(beat) * wingEnvelope;
      if (rig.tail) {
        rig.tail.rotation.y = -turn * 0.51 + 0.18 * Math.sin(push + phase);
        rig.tail.rotation.z = -0.19 * drive + 0.105 * Math.cos(beat - 0.71) * wingEnvelope;
      }
      const wrist = Math.sin(beat - 1.23) * wingEnvelope;
      if (rig.leftWrist && rig.rightWrist) {
        rig.leftWrist.rotation.x = -0.43 * wrist + 0.14;
        rig.rightWrist.rotation.x = -rig.leftWrist.rotation.x;
        rig.leftWrist.rotation.y = -0.31 * Math.max(0, -wrist);
        rig.rightWrist.rotation.y = -rig.leftWrist.rotation.y;
      }
      if (rig.head) {
        rig.head.rotation.x = -rig.modelRoot.rotation.x * 0.84;
        rig.head.rotation.y = 0.48 * glance(time, personal);
        rig.head.rotation.z = -0.27 * (1 - wingEnvelope) - rig.modelRoot.rotation.z * 0.51;
      }
    } else if (kind === "turtle" && rig.head && rig.leftFlipper && rig.rightFlipper && rig.leftFluke && rig.rightFluke) {
      const reach = Math.sin(beat) * (0.52 + 0.58 * effort) + energy * 0.26 * Math.sin(progress * Math.PI * 4);
      const steer = Math.cos(beat) * 0.15 * Math.sin(push + phase);
      rig.leftFlipper.rotation.x = -0.72 * reach + steer;
      rig.rightFlipper.rotation.x = 0.72 * reach + steer;
      rig.leftFlipper.rotation.y = -0.16 + 0.34 * Math.cos(beat);
      rig.rightFlipper.rotation.y = -rig.leftFlipper.rotation.y;
      rig.leftFlipper.rotation.z = rig.rightFlipper.rotation.z = 0.38 * Math.cos(beat + 0.47);
      rig.leftFluke.rotation.x = 0.19 * Math.cos(beat - 0.4) + turn;
      rig.rightFluke.rotation.x = -0.19 * Math.cos(beat - 0.4) + turn;
      rig.head.rotation.z = 0.104 + 0.238 * Math.cos(time * 0.94 + 0.54 * memberIndex + groupPhase) + energy * 0.34;
      rig.head.rotation.y = 0.424 * glance(time * 0.65, personal);
      rig.torso.rotation.z = 0.062 * Math.cos(beat - 0.61);
    } else if (kind === "manta" && rig.leftWing && rig.rightWing && rig.leftFlipper && rig.rightFlipper && rig.tail) {
      const bank = Math.sin(time * 0.92 + personal);
      rig.leftWing.rotation.x = -0.61 * locomotion + 0.12 * bank;
      rig.rightWing.rotation.x = 0.61 * locomotion + 0.12 * bank;
      rig.leftFlipper.rotation.x = -0.67 * Math.sin(beat - 1.1 + 0.25 * bank);
      rig.rightFlipper.rotation.x = 0.67 * Math.sin(beat - 1.1 - 0.25 * bank);
      rig.leftWing.rotation.z = rig.rightWing.rotation.z = 0.21 * Math.cos(beat);
      rig.tail.rotation.z = 0.15 * Math.sin(beat - 1.83);
      rig.tail.rotation.y = turn * 0.88 + 0.075 * Math.cos(beat);
      roll += 0.405 * bank;
    } else if ((kind === "orca" || kind === "dolphin" || kind === "whale" || kind === "shark") && rig.leftFluke && rig.rightFluke) {
      const trailing = Math.sin(beat - 0.93);
      if (rig.leftFlipper && rig.rightFlipper) {
        const lift = Math.cos(beat + 0.46) * 0.118;
        rig.leftFlipper.rotation.x += lift + roll * 0.29;
        rig.rightFlipper.rotation.x += -lift + roll * 0.29;
      }
      if (kind === "shark") {
        rig.leftFluke.rotation.y = rig.rightFluke.rotation.y = 0.37 * trailing;
        rig.torso.rotation.y = 0.119 * Math.sin(beat + 0.73);
        if (rig.head) rig.head.rotation.y = -0.17 * Math.sin(beat + 1.46);
      } else {
        const dive = medium === "surface" && kind === "whale" ? Math.max(0, -pitch) : 0;
        if (rig.tail) rig.tail.rotation.z -= dive * 0.61;
        rig.leftFluke.rotation.z = rig.rightFluke.rotation.z = -0.29 * trailing + dive * 0.6;
        rig.torso.rotation.z = -0.11 * Math.sin(beat + 0.63);
        if (rig.head) rig.head.rotation.z = -rig.torso.rotation.z * 0.7 + 0.049 * Math.sin(push);
      }
    }
    if (kind === "penguin" && !supported && rig.head && rig.leftFlipper && rig.rightFlipper) {
      // Fold forwards into a streamlined swimming posture. Local +Y is
      // the long axis for the upright penguin, local +X for other animals.
      rig.head.rotation.z += 0.88 + 0.16 * Math.sin(push);
      rig.head.rotation.x = 0.24 * glance(time, personal);
      const paddle = 0.36 * Math.cos(beat);
      rig.leftFlipper.rotation.x -= 0.95;
      rig.rightFlipper.rotation.x += 0.95;
      rig.leftFlipper.rotation.y = paddle;
      rig.rightFlipper.rotation.y = -paddle;
      rig.leftFlipper.rotation.z = rig.rightFlipper.rotation.z = 0.31;
      if (rig.leftLeg && rig.rightLeg) {
        rig.leftLeg.rotation.z -= 1.19;
        rig.rightLeg.rotation.z -= 1.19;
      }
      rig.torso.rotation.y = 0.11 * Math.cos(beat) + roll;
    }
    if (kind === "penguin" && supported && !restingPenguin) {
      const sway = Math.cos(drill.stride) * drill.gait;
      rig.torso.rotation.x = 0.145 * sway;
      rig.torso.scale.y = 1 + 0.013 * Math.sin(time * 3.1 + phase);
      if (rig.leftFlipper && rig.rightFlipper) {
        rig.leftFlipper.rotation.z += 0.47 * jointGait + drill.salute * 0.48;
        rig.rightFlipper.rotation.z -= 0.47 * jointGait;
        rig.leftFlipper.rotation.x -= drill.display * 1.52 + drill.bow * 0.64;
        rig.rightFlipper.rotation.x += drill.display * 0.57 + drill.bow * 0.64;
      }
      if (rig.leftLeg && rig.rightLeg) {
        rig.leftLeg.position.x = -0.012 - jointGait * 0.177;
        rig.rightLeg.position.x = -0.012 + jointGait * 0.177;
        rig.leftLeg.position.y = -0.535 + 0.098 * Math.max(0, sway);
        rig.rightLeg.position.y = -0.535 + 0.098 * Math.max(0, -sway);
      }
      if (rig.head) {
        rig.head.rotation.x = -0.119 * sway + 0.103 * Math.sin(time * 1.82 + phase);
        rig.head.rotation.y = Math.sin(time * 1.52 + phase) * 0.34;
        rig.head.rotation.z += 0.25 * drill.display - 0.281 * drill.bow - drill.forage * (0.44 + 0.177 * Math.sin(time * 6.2 + phase));
      }
      rig.torso.rotation.z -= drill.forage * 0.47 + drill.bow * 0.272;
    }
    if (medium === "surface" || medium === "subsurface") {
      rig.modelRoot.rotation.z += pitch;
      if (kind !== "penguin") rig.modelRoot.rotation.x += roll;
    }
    if (kind === "seal" && rig.head) {
      const listen = Math.max(0, Math.sin(time * 1.15 + personal)) ** 3;
      rig.head.rotation.y = glance(time, personal) * (0.38 + 0.25 * listen);
      rig.head.rotation.z += listen * 0.47;
      rig.head.rotation.x = 0.32 * listen * Math.cos(time * 2.75 + personal);
      if (rig.tail) rig.tail.rotation.y += (supported ? 0.18 : 0.49) * Math.sin(beat - 0.88);
      if (rig.leftFlipper && rig.rightFlipper) {
        rig.leftFlipper.rotation.y = -0.46 * locomotion;
        rig.rightFlipper.rotation.y = 0.46 * locomotion;
        if (supported) {
          const wave = 0.8 * listen;
          if (memberIndex % 2) rig.leftFlipper.rotation.x -= wave;
          else rig.rightFlipper.rotation.x += wave;
        }
      }
      rig.torso.rotation.y = supported ? 0 : 0.14 * Math.sin(beat + 0.68);
      rig.torso.rotation.z += 0.13 * listen;
      if (supported) rig.torso.scale.x = 1 + 0.047 * Math.sin(beat);
      rig.torso.scale.y = 1 + 0.04 * Math.sin(time * 2.29 + phase);
    }
    if (restingPenguin) applyRestingPenguinPose(rig, time * 0.18 + phase, penguinStage, progress, reducedMotion);

    if (active) {
      const lift = animal.scale.x * (medium === "air" ? 3.2 : medium === "subsurface" ? 1.06 : kind === "dolphin" ? 2.12 : 0.8);
      if (restingPenguin) {
        // Its rig performs a grounded brace-and-rise; the scene root remains
        // fixed to the safe floe waypoint rather than bobbing or spinning.
      } else if ((kind === "orca" || kind === "turtle" || kind === "whale" || kind === "seal") && medium === "surface") {
        rig.modelRoot.rotation.x += energy * (kind === "orca" ? 0.94 : 0.32);
        animal.position.y += energy * animal.scale.x * 0.162;
      } else if (kind === "shark" && medium === "surface") {
        const waveY = animal.position.y - animal.userData.surfaceOffset;
        animal.position.y = Math.min(waveY + Math.min(WILDLIFE_AVATAR_ENGINE.maxSurfaceSharkOffset, animal.scale.x * 0.023), animal.position.y + energy * lift);
        animal.userData.surfaceOffset = animal.position.y - waveY;
        rig.modelRoot.rotation.z += energy * 0.13;
      } else {
        animal.position.y += energy * lift;
        if (medium === "subsurface" && kind === "penguin") rig.torso.rotation.y += energy * 0.42;
        else if (medium === "subsurface") rig.modelRoot.rotation.x += energy * 0.42;
        else if (medium === "air") rig.modelRoot.rotation.z += Math.sin(progress * Math.PI * 4) * 0.18;
        else rig.modelRoot.rotation.z += Math.sin(progress * Math.PI * 2) * (kind === "whale" ? 0.08 : 0.18);
      }
    }
    if (medium === "surface") {
      const print = animal.userData.surfacePrint as ReturnType<typeof makeSurfacePrint> | undefined;
      animal.userData.surfaceOffset = animal.position.y - waterline;
      if (print) {
        const immersion = -animal.userData.surfaceOffset / animal.scale.x;
        const length = kind === "whale" ? 3.49 : kind === "turtle" ? 1.91 : kind === "seal" ? 2.3 : 2.56;
        const strength = 1 - smootherStep((Math.abs(immersion) - 0.11) / 0.28);
        print.visible = !!surfaceHeight && strength > 0.001;
        print.material.uniforms.clock.value = time;
        print.position.y = immersion + 0.014;
        print.scale.set(length, length * strength, length * (kind === "turtle" ? 1.43 : 0.87));
      }
    }
    if (supported && support) {
      // A short ballistic hop between the flipper beats. Freeze the
      // reduced-motion greeting with both feet planted, never mid-flight.
      const flight = (age - 0.9) / 0.21;
      const greetingHop = active && !reducedMotion && !restingPenguin && kind === "penguin"
        ? Math.max(0, 1 - flight * flight) * animal.scale.x * 0.31 : 0;
      groundOnSupport(animal, support, greetingHop);
      const shade = animal.userData.shade as THREE.Mesh | undefined;
      if (shade) {
        shade.position.y = (support.topY + 0.024 * animal.scale.y - animal.position.y) / animal.scale.y;
        const stretch = kind === "seal" ? 1.39 : restingPenguin ? 0.93 : 0.62;
        shade.scale.set(stretch, 1, 0.46);
      }
    }
    updateReactionMotes(animal, active, progress, energy, reducedMotion);
  }
}
