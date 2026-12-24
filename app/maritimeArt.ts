import * as THREE from "three";
import { wakeSurfaces } from "./vesselWash";
import { aircraftSignals, shipSignals } from "./navigationLights";
import { finishVessel, paint as pigment, type VesselShape } from "./vesselFinish";
import { sampleWaveField, type WaveFieldPlan } from "./environmentVisuals";

type Point = [number, number, number];
type Outline = readonly (readonly [number, number])[];

// Rings run from the transom around the bow. Separate faces retain hard chines
// and allow hull, deck, glazing and markings to share a single draw call.
const hullOutline: Outline = [
  [-0.94, -0.7],
  [-0.7, -1],
  [0.32, -0.93],
  [0.73, -0.58],
  [1, 0],
  [0.73, 0.58],
  [0.32, 0.93],
  [-0.7, 1],
  [-0.94, 0.7],
];
const flightDeckOutline: Outline = [
  [-1, -0.73],
  [-0.83, -1],
  [0.64, -1],
  [0.96, -0.64],
  [1, 0.41],
  [0.76, 0.72],
  [0.29, 0.72],
  [0.03, 1],
  [-0.91, 1],
  [-1, 0.77],
];
const cabinOutline: Outline = [
  [-1, -0.71],
  [-0.83, -1],
  [0.62, -1],
  [1, -0.68],
  [1, 0.68],
  [0.62, 1],
  [-0.83, 1],
  [-1, 0.71],
];

function paintedFacets() {
  const positions: number[] = [];
  const colors: number[] = [];
  const finishes: number[] = [];
  const indices: number[] = [];
  const curves: number[] = [];
  const tangents = new Map<Point, Point>();
  const paint = new THREE.Color();
  // Rigid stations can share vertices within one coat of paint. Lighting
  // normals come from the triangle derivatives, preserving sharp corners.
  const corners = new Map<Point, Map<number, number>>();
  function vertex(point: Point, tint: number) {
    let swatches = corners.get(point);
    if (!swatches) {
      swatches = new Map();
      corners.set(point, swatches);
    }
    const existing = swatches.get(tint);
    if (existing !== undefined) return existing;
    const index = positions.length / 3;
    swatches.set(tint, index);
    const [x, y, z] = point;
    paint.setHex(tint & 0xffffff);
    const shade = 0.87 + 0.09 * Math.min(1, Math.max(0, y + 0.35)) + 0.045 * Math.cos(x * 1.62 - z * 2.2);
    positions.push(x, y, z);
    colors.push(paint.r * shade, paint.g * shade, paint.b * shade);
    finishes.push(tint >>> 24);
    const axis = tangents.get(point);
    if (axis) curves.push(...axis);
    else curves.push(0, 0, 0);
    return index;
  }
  function face(a: Point, b: Point, c: Point, tint: number) {
    indices.push(vertex(a, tint), vertex(b, tint), vertex(c, tint));
  }
  // Three-sided rods read as fine wire or tubular rail, even edge-on.
  // Join contiguous sections with shared rings so their silhouettes stay
  // closed and all of the deck fittings remain in the same indexed draw.
  function tube(path: Point[], radius: number, color: number, closed = false) {
    const n = path.length;
    const rings = path.map((point, i) => {
      const before = path[i > 0 ? i - 1 : closed ? n - 1 : 0];
      const after = path[i < n - 1 ? i + 1 : closed ? 0 : n - 1];
      const along = new THREE.Vector3().fromArray(after).sub(new THREE.Vector3().fromArray(before)).normalize();
      const vertical = Math.abs(along.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const a = new THREE.Vector3().crossVectors(along, vertical).normalize();
      const b = new THREE.Vector3().crossVectors(along, a);
      return [0, 1, 2].map((k): Point => {
        const angle = (Math.PI * 2 * k) / 3;
        return new THREE.Vector3()
          .fromArray(point)
          .addScaledVector(a, radius * Math.cos(angle))
          .addScaledVector(b, radius * Math.sin(angle))
          .toArray();
      });
    });
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = rings[i],
        b = rings[(i + 1) % n];
      for (let j = 0; j < 3; j++) {
        const k = (j + 1) % 3;
        face(a[j], a[k], b[j], color);
        face(a[k], b[k], b[j], color);
      }
    }
  }
  function course(
    outline: Outline,
    x: number,
    z: number,
    length: number,
    beam: number,
    bottom: number,
    top: number,
    lowerScale: number,
    upperScale: number,
    side: number,
    roof?: number,
    underside = true,
  ) {
    const ring = (y: number, scale: number): Point[] => outline.map(([u, v]) => [x + u * length * 0.5 * scale, y, z + v * beam * 0.5 * scale]);
    const lower = ring(bottom, lowerScale);
    const upper = ring(top, upperScale);
    const crown: Point = [x, top, z],
      base: Point = [x, bottom, z];
    for (let i = 0; i < outline.length; i++) {
      const j = (i + 1) % outline.length;
      face(lower[i], upper[i], lower[j], side);
      face(lower[j], upper[i], upper[j], side);
      if (roof !== undefined) {
        // A convex panel can use its first corner as the fan origin.
        // Keep the central support on the irregular deck outlines.
        if(outline===block || outline===cabinOutline) {
          if(i>0 && j!==0) face(upper[0],upper[j],upper[i],roof);
        } else face(crown,upper[j],upper[i],roof);
      }
      if (underside) face(base, lower[i], lower[j], side);
    }
  }
  function stripe(from: number, to: number, z: number, width: number, y: number, color: number) {
    const a: Point = [from, y, z - width / 2],
      b: Point = [to, y, z - width / 2];
    const c: Point = [to, y, z + width / 2],
      d: Point = [from, y, z + width / 2];
    face(a, c, b, color);
    face(a, d, c, color);
  }

  // Stations run aft to forward. Each cross-section has an independently
  // painted crown, shoulder and belly, all in the same vertex-colored mesh.
  function loft(
    stations: readonly (readonly [number, number, number, number])[],
    segments: number,
    crown: number,
    flank: number,
    belly: number,
    offset = 0,
  ) {
    const rings = stations.map(([x, y, height, width]) =>
      Array.from({ length: segments }, (_, i): Point => {
        const angle = (i / segments) * Math.PI * 2;
        return [x, y + height * Math.cos(angle), offset + width * Math.sin(angle)];
      }),
    );
    rings.forEach((section, k) =>
      section.forEach((point, i) => {
        // Geometric derivatives across stations keep specular lobes continuous
        // through paint boundaries, without smoothing the edges of flat panels.
        const prev = rings[Math.max(0, k - 1)][i],
          next = rings[Math.min(k + 1, rings.length - 1)][i];
        const span = new THREE.Vector3().fromArray(next).sub(new THREE.Vector3().fromArray(prev));
        const cross = new THREE.Vector3()
          .fromArray(section[(i + 1) % segments])
          .sub(new THREE.Vector3().fromArray(section[(i + segments - 1) % segments]));
        tangents.set(point, cross.cross(span).normalize().toArray());
      }),
    );
    for (let k = 1; k < rings.length; k++) {
      const a = rings[k - 1],
        b = rings[k];
      for (let i = 0; i < segments; i++) {
        const j = (i + 1) % segments;
        const height = Math.cos(((i + 0.5) / segments) * Math.PI * 2);
        const color = height > 0.49 ? crown : height < -0.49 ? belly : flank;
        face(a[i], a[j], b[i], color);
        face(a[j], b[j], b[i], color);
      }
    }
    const last = rings.length - 1;
    const fore: Point = [stations[last][0], stations[last][1], offset];
    const aft: Point = [stations[0][0], stations[0][1], offset];
    for (let i = 0; i < segments; i++) {
      const j = (i + 1) % segments;
      face(aft, rings[0][j], rings[0][i], flank);
      face(fore, rings[last][i], rings[last][j], crown);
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
  function finish(name: string, night: boolean, submerged = false, shape?: VesselShape) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.setAttribute("curveNormal", new THREE.Float32BufferAttribute(curves, 3));
    geometry.setAttribute("finishId", new THREE.Uint8BufferAttribute(finishes, 1));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color: 0xf7fafa,
        flatShading: true,
        vertexColors: true,
        roughness: 0.56,
        metalness: 0.09,
      }),
    );
    finishVessel(mesh.material, night, submerged, shape);
    mesh.name = name;
    return mesh;
  }
  return { face, course, stripe, loft, fin, tube, finish };
}

const block: Outline = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

type PaintedModel = ReturnType<ReturnType<typeof paintedFacets>["finish"]>;

// Keep an unposed prototype per livery in this scene. Mesh.clone preserves
// independent transforms while sharing the immutable buffers and paint. The
// prototype cannot retain another scene or leak a clock into its successor.
const prototypes = new WeakMap<THREE.Scene, Map<string, PaintedModel>>();

function repeatModel(scene: THREE.Scene, key: string, build: () => PaintedModel): PaintedModel {
  let collection = prototypes.get(scene);
  if (!collection) prototypes.set(scene, (collection = new Map()));
  let prototype = collection.get(key);
  if (!prototype) {
    prototype = build();
    prototype.geometry.userData.fleetPart = true;
    collection.set(key, prototype);
  }
  return prototype.clone();
}

export function createSurfaceHull(
  aviation: boolean,
  support: boolean,
  hullColor: number,
  night: boolean,
  type = "",
  scene?: THREE.Scene,
): PaintedModel {
  if (scene)
    return repeatModel(scene, `hull:${type}:${aviation}:${support}:${hullColor}:${night}`, () =>
      createSurfaceHull(aviation, support, hullColor, night, type),
    );
  const { face, course, stripe, tube, loft, finish } = paintedFacets();
  const expedition = type === "expeditionary-aviation-dock";
  const corvette = type === "stealth-littoral-corvette";
  const short = type === "short-deck-aviation-ship" || type === "uncrewed-aviation-ship";
  const escort = type === "area-defense-destroyer";
  const carrier = aviation && !expedition;
  const length = aviation ? 3.75 : support ? 2.5 : 2.86;
  const beam = aviation ? 0.91 : support ? 0.82 : 0.67;
  const deckY = expedition ? 0.239 : carrier ? 0.2 : support ? 0.14 : corvette ? 0.067 : 0.115;
  const ivory = 0xe6e8dc,
    graphite = 0x20303a,
    steel = 0x617a83,
    orange = 0xf28532;
  const slate = new THREE.Color(hullColor).lerp(new THREE.Color(0x1e3448), 0.49).getHex();
  const plating = pigment.topside + (expedition ? 0xb23a24 : corvette ? 0x354c5e : support ? 0x265265 : slate);
  const deck = pigment.deck + (carrier ? 0x3c4f54 : 0x526570);
  const bridgeX = carrier ? (short ? -0.15 : 0.19) : expedition ? 0.71 : support ? 0.4 : corvette ? 0.18 : 0.035;
  const bridgeZ = carrier ? 0.36 : 0;
  const superstructure = deckY + (carrier ? 0.096 : expedition ? 0.185 : 0);

  function guardrail(base: Point[], height: number, spacing: number, double: boolean) {
    const lift = (t: number) => base.map(([x, y, z]): Point => [x, y + height * t, z]);
    tube(lift(1), 0.00135, 0xe8ede5, true);
    if (double) tube(lift(0.48), 0.0009, 0xc4d4d3, true);
    base.forEach(([x, y, z], i) => {
      const [x2, , z2] = base[(i + 1) % base.length];
      const count = Math.ceil(Math.hypot(x2 - x, z2 - z) / spacing);
      for (let k = 0; k < count; k++) {
        const u = x + ((x2 - x) * k) / count,
          v = z + ((z2 - z) * k) / count;
        tube(
          [
            [u, y, v],
            [u, y + height, v],
          ],
          0.00125,
          0xc5d1ce,
        );
      }
    });
  }

  // A flared bow, vertical midship and a pinched transom. The submerged
  // section extends below the animated water even as the hull rolls.
  const sides: Outline = [
    [-0.95, -0.64],
    [-0.83, -0.91],
    [-0.59, -1],
    [0.27, -1],
    [0.53, -0.89],
    [0.77, -0.56],
    [0.93, -0.23],
    [1.03, 0],
    [0.93, 0.23],
    [0.77, 0.56],
    [0.53, 0.89],
    [0.27, 1],
    [-0.59, 1],
    [-0.83, 0.91],
    [-0.95, 0.64],
  ];
  course(sides, 0, 0, length, beam, -0.4, -0.195, 0.69, 0.93, 0x853a28, undefined, true);
  course(sides, 0, 0, length, beam, -0.195, -0.112, 0.93, 0.945, 0x233946, undefined, false);
  course(sides, 0, 0, length, beam, -0.112, deckY - 0.022, 0.945, 1, plating, undefined, false);
  course(sides, 0, 0, length, beam, deckY - 0.022, deckY, 1, 1.006, corvette ? graphite : 0x9bb1b9, deck, false);

  // A box with an optional taper and no hidden underside.
  function house(
    x: number,
    z: number,
    bottom: number,
    top: number,
    l: number,
    w: number,
    wall: number,
    lid: number | undefined,
    taper = 1,
    polygon: Outline = block,
  ) {
    course(polygon, x, z, l, w, bottom, top, 1, taper, wall, lid, false);
  }
  function seam(x: number, z: number, width: number, depth: number, y: number, color: number) {
    stripe(x - width / 2, x + width / 2, z, depth, y, color);
  }
  // Tapered projecting side galleries with overhanging covers, recessed
  // openings and orange rescue craft in their shadow.
  for (const side of [-1, 1]) {
    const edge = beam * 0.5 * side;
    const stations = aviation ? [-0.88, -0.28, 0.32] : [-0.54, -0.21];
    for (const [index, x] of stations.entries()) {
      const width = aviation ? 0.47 : 0.255;
      const base = deckY - (aviation ? 0.214 : 0.15);
      house(x, edge - side * 0.008, base, deckY - 0.038, width, 0.042, graphite, graphite);
      house(x, edge, deckY - 0.045, deckY - 0.018, width + 0.04, 0.088, steel, ivory);
      // The first starboard bay has a separately animated boat and davits.
      if (index === 0 && side > 0) continue;
      if (index !== 1) {
        house(x, edge + 0.01 * side, base + 0.016, base + 0.082, width * 0.81, 0.084, orange, 0xffcca1, 0.72, cabinOutline);
      } else {
        for (const step of [-1, 0, 1])
          house(x + step * width * 0.28, edge + 0.012 * side, base, deckY - 0.043, 0.014, 0.023, steel, undefined);
      }
    }
  }

  function landingCircle(pad:number, y:number) {
    // The ring and H are a single antialiased paint stencil. Put the
    // working surface at the former markings' height for skid contact.
    seam(pad,0,.66,.53,y+.003,pigment.landingPad);
  }
  const y = superstructure + 0.004;
  if (carrier) {
    course(flightDeckOutline, 0, 0, 4.18, 1.22, deckY, deckY + 0.068, 0.88, 1, graphite, steel);
    course(flightDeckOutline, 0, 0, 4.22, 1.235, deckY + 0.068, superstructure, 1, 1, ivory, deck, true);
    // Asymmetric landing strip, segmented runway, lift outlines, yellow
    // safety zones, and thin perimeter lamps visible after sunset.
    for (const z of [-0.445, 0.065]) {
      stripe(-1.94, 1.81, z, 0.018, y, ivory);
      stripe(-1.9, 1.71, z - 0.04, 0.012, y, ivory);
    }
    for (let i = 0; i < 11; i++) stripe(-1.65 + i * 0.312, -1.47 + i * 0.312, -0.205, 0.029, y, 0xf9bc5e);
    for (const x of [-1.81, 1.79]) {
      for (let j = 0; j < 5; j++) seam(x, -0.37 + j * 0.08, 0.19, 0.04, y, ivory);
    }
    for (const x of [-1.28, 1.14]) {
      const z = x < 0 ? 0.335 : 0.245;
      seam(x, z, 0.52, 0.3, y, pigment.stripe);
      seam(x, z, 0.465, 0.244, y + 0.003, 0x71868a);
      seam(x, z, 0.01, 0.244, y + 0.006, graphite);
    }
    for (let i = 0; i < 8; i++) {
      seam(-1.63 + i * 0.401, -0.54, 0.056, 0.035, y, pigment.lamp);
    }
    // The roster owns every parked aircraft. A pair of compact deck
    // tractors and three tied-down supply bins occupy the service lane.
    for (const base of [-1.468,-1.106]) {
      const c=.389, r=y+.003;
      house(base,c,r+.003,r+.013,.062,.026,0xe89e34,0xffcb58,.94,cabinOutline);
      house(base-.012,c,r+.013,r+.022,.026,.023,pigment.bridgeGlass,ivory,.86,cabinOutline);
      for(const side of [-1,1]) for(const axle of [-.02,.02]) {
        // Octagonal tyres share the hull buffers and sit flush on the lift.
        const z=c+side*.015;
        const tire=(i:number,v:number):Point=>[base+axle+.006*Math.cos(i*Math.PI/4),r+.006+.006*Math.sin(i*Math.PI/4),v];
        const hub:Point=[base+axle,r+.006,z];
        const outer=Array.from({length:8},(_,i)=>tire(i,z));
        const inner=Array.from({length:8},(_,i)=>tire(i,z-side*.005));
        for(let i=0;i<8;i++) {
          const j=(i+1)%8;
          const a=outer[i], b=outer[j], d=inner[i], e=inner[j];
          face(hub,a,b,graphite);
          face(a,b,d,graphite);
          face(d,b,e,graphite);
        }
      }
      seam(base+.014,c,.021,.003,r+.0134,ivory);
    }
    for(let i=0;i<3;i++) {
      const px=-.84+.047*i,pz=.235;
      house(px,pz,superstructure,superstructure+.023,.039,.031,pigment.crate+(i===1?0x3f7985:0xb96b49),0xf8cc89);
      seam(px,pz,.004,.03,superstructure+.0234,ivory);
    }
    // Slim deck-edge galleries under the overhang.
    for (const side of [-1, 1]) {
      const offset = side > 0 ? -0.93 : -0.14;
      const span = side > 0 ? 1.48 : 2.81;
      house(offset, 0.541 * side, deckY + 0.012, deckY + 0.043, span, 0.086, pigment.vent, steel);
      tube(
        [
          [offset - span * 0.49, deckY + 0.063, 0.587 * side],
          [offset + span * 0.49, deckY + 0.063, 0.587 * side],
        ],
        0.006,
        ivory,
      );
    }
  } else if (expedition) {
    landingCircle(-.71,deckY+.004);
    // High forward wheelhouse, a long work deck and a stern gantry.
    house(0.57, 0, deckY, superstructure, 1.57, 0.72, pigment.cabin + 0xece5cf, steel, 0.88, cabinOutline);
    house(0.53, 0, deckY + 0.107, deckY + 0.153, 1.55, 0.698, pigment.bridgeGlass, ivory, 0.99, cabinOutline);
    house(0.46, 0, deckY + 0.157, deckY + 0.175, 1.46, 0.7, ivory, steel);
    const h = deckY;
    for (const s of [-1, 1]) {
      tube(
        [
          [-1.38, h, s * 0.29],
          [-1.56, h + 0.52, s * 0.286],
          [-1.04, h, s * 0.29],
        ],
        0.035,
        orange,
      );
      tube(
        [
          [-1.39, h, s * 0.29],
          [-1.36, h + 0.237, s * 0.29],
        ],
        0.014,
        graphite,
      );
      tube(
        [
          [-1.55, h + 0.524, s * 0.295],
          [-1.55, h + 0.526, 0],
        ],
        0.035,
        orange,
      );
      tube(
        [
          [-1.55, h + 0.5, s * 0.16],
          [-1.51, h + 0.205, s * 0.16],
        ],
        0.005,
        graphite,
      );
      // Stow cargo beside the house, clear of the rotor disc.
      house(-.297, .216*s, h, h+.112, .137, .178, pigment.crate + (s>0 ? 0x2f7b89 : 0xf7a144), ivory, .98);
    }
    house(-1.48, 0, h + 0.1, h + 0.211, 0.3, 0.382, orange, ivory, 0.83, cabinOutline);
    house(-1.46, 0, h + 0.209, h + 0.29, 0.188, 0.248, pigment.bridgeGlass, 0xf98532, 0.72, cabinOutline);
  } else if (support) {
    // A cantilevered stern pad gives the cargo crane its own work area.
    house(-1.40,0,.19,.222,.69,.56,graphite,deck);
    for (const side of [-1,1]) tube([[-1.03,.052,.21*side],[-1.61,.191,.21*side]],.018,steel);
    landingCircle(-1.40,.226);
    // Corrugated loads in a two-tone cargo well.
    seam(-0.64, 0, 0.92, 0.64, y, graphite);
    for (const side of [-1, 1]) {
      for (const [i, x] of [-0.87, -0.44].entries()) {
        const color = i === (side > 0 ? 0 : 1) ? 0xba633f : 0x3a7b83;
        house(x, side * 0.15, y, y + 0.17, 0.404, 0.245, pigment.crate + color, color);
        for (const offset of [-0.12, 0.12]) seam(x + offset, side * 0.15, 0.018, 0.24, y + 0.003 + 0.17, 0xcbb585);
      }
    }
    // Crane outriggers and paired legs arch over the cargo well.
    for (const side of [-1, 1]) {
      tube(
        [
          [-0.336, y, 0.31 * side],
          [-0.475, y + 0.46, 0.283 * side],
          [-0.657, y, 0.31 * side],
        ],
        0.026,
        0xebaa43,
      );
      tube(
        [
          [-0.477, y + 0.45, 0.285 * side],
          [-0.477, y + 0.45, 0],
        ],
        0.032,
        0xe9952e,
      );
      tube(
        [
          [-0.48, y + 0.42, side * 0.233],
          [-0.89, y + 0.29, side * 0.226],
        ],
        0.006,
        graphite,
      );
    }
    tube(
      [
        [-0.39, y + 0.373, 0],
        [-0.85, y + 0.42, 0],
        [-1.02, y + 0.385, 0],
      ],
      0.024,
      0xe7a739,
    );
    tube(
      [
        [-1.02, y + 0.38, 0],
        [-1.02, y + 0.162, 0],
      ],
      0.006,
      graphite,
    );
  } else {
    landingCircle(-.93,y);
    // Raised bow shoulders step up to a smooth tapered forward deck.
    const fore: Outline = [
      [-1, -0.98],
      [-0.24, -0.98],
      [0.23, -0.86],
      [0.64, -0.49],
      [1, 0],
      [0.64, 0.49],
      [0.23, 0.86],
      [-0.24, 0.98],
      [-1, 0.98],
    ];
    house(0.927, 0, y - 0.006, y + 0.044, 0.966, 0.555, plating, deck, 0.973, fore);
    house(0.761, 0, y + 0.044, y + 0.076, 0.38, 0.251, graphite, steel, 0.92, cabinOutline);
    for (const s of [-1, 1]) seam(0.766, s * 0.08, 0.26, 0.011, y + 0.078, ivory);
    if (corvette) {
      house(-0.2, 0, y, y + 0.153, 0.842, 0.473, 0x405160, 0x5a6c72, 0.71, cabinOutline);
    }
  }

  // Stacked cut-back galleries and dark side-to-side glazing establish
  // human scale. Keep the high deck separate from the upper bridge.
  const x = bridgeX,
    z = bridgeZ,
    h = superstructure;
  const l = carrier ? 0.78 : corvette ? 0.727 : 0.83,
    w = carrier ? 0.29 : expedition ? 0.525 : 0.415;
  house(x, z, h, h + 0.152, l, w, pigment.cabin + (corvette ? 0x516272 : expedition ? 0xdbd8cb : 0xa4b3b5), 0x516874, 0.88, cabinOutline);
  house(x + 0.066, z, h + 0.152, h + 0.195, l * 0.82, w * 0.93, pigment.bridgeGlass, undefined, 1.06, cabinOutline);
  house(x + 0.066, z, h + 0.195, h + 0.218, l * 0.97, w * 1.1, corvette ? 0x889da6 : ivory, steel, 1, cabinOutline);
  house(x + 0.09, z, h + 0.218, h + 0.29, l * 0.67, w * 0.88, pigment.bridgeGlass, undefined, 1.07, cabinOutline);
  house(x + 0.09, z, h + 0.29, h + 0.315, l * 0.82, w * 1.05, corvette ? steel : ivory, 0x93a6a8, 0.96, cabinOutline);
  for (const side of [-1, 1]) {
    house(x + 0.024, z + side * w * 0.478, h + 0.067, h + 0.132, l * 0.58, 0.032, pigment.vent, ivory);
    house(x + 0.27, z + side * w * 0.34, h + 0.315, h + 0.347, 0.044, 0.04, graphite, steel);
  }

  const funnelX = x - (carrier ? 0.505 : corvette ? 0.51 : 0.5);
  house(funnelX, z, h, h + 0.243, 0.255, w * 0.78, corvette ? graphite : 0x536474, undefined, 0.76, cabinOutline);
  house(funnelX, z, h + 0.243, h + 0.282, 0.194, w * 0.59, corvette ? 0x7ea3a7 : orange, undefined, 1, cabinOutline);
  house(funnelX, z, h + 0.282, h + 0.329, 0.194, w * 0.59, pigment.vent, graphite, 0.92, cabinOutline);

  // A stepped mast with narrow spars and an amber cap.
  const mast = x - 0.044;
  if (!corvette && !carrier) {
    // Raised, rounded comms housing mounted on a pedestal above the roof.
    house(x + 0.166, z, h + 0.305, h + 0.359, 0.081, 0.081, graphite, steel, 0.9);
    loft(
      [
        [-0.075, 0.36, 0.016, 0.015],
        [-0.049, 0.365, 0.06, 0.059],
        [0, 0.37, 0.075, 0.077],
        [0.049, 0.365, 0.06, 0.059],
        [0.075, 0.36, 0.016, 0.015],
      ].map(([u, v, r, s]) => [x + 0.18 + u, h + v, r, s]),
      8,
      ivory,
      ivory,
      ivory,
      z,
    );
  }
  house(
    mast,
    z,
    h + 0.315,
    h + 0.545,
    corvette || escort ? 0.297 : 0.142,
    corvette || escort ? 0.188 : 0.1,
    corvette ? graphite : steel,
    ivory,
    corvette ? 0.62 : 0.38,
  );
  house(mast, z, h + 0.525, h + 0.7, 0.024, 0.024, graphite, ivory);
  for (const [i, level] of [0.442, 0.545, 0.625].entries()) {
    const span = 0.29 - i * 0.079;
    house(mast, z, h + level, h + level + 0.021, span, 0.052, graphite, ivory);
    for (const sign of [-1, 1]) house(mast + sign * span * 0.42, z, h + level + 0.02, h + level + 0.068, 0.018, 0.016, pigment.spar, pigment.spar);
  }
  house(mast, z, h + 0.699, h + 0.723, 0.039, 0.035, steel, ivory);
  // Leave the landing deck clear. A short set of safety rails wraps the
  // bridge, with a narrower second rail following the working hull's sheer.
  if (!expedition)
    guardrail(
      cabinOutline.map(([u, v]) => [x + 0.09 + u * l * 0.37, h + 0.315, z + v * w * 0.48]),
      carrier ? 0.009 : 0.012,
      0.128,
      false,
    );
  if (!carrier) {
    guardrail(
      sides.map(([u, v]) => [u * length * 0.491, deckY + (u > 0.3 && !expedition && !support ? 0.03 : 0), v * beam * 0.488]),
      expedition ? 0.013 : 0.016,
      expedition ? 0.32 : 0.221,
      !corvette && !expedition,
    );
    const staff = length * 0.48;
    const h = deckY + (!support && !expedition ? 0.045 : 0);
    tube(
      [
        [staff, h, 0],
        [staff, h + 0.126, 0],
      ],
      0.006,
      0xb7c9cc,
    );
    tube(
      [
        [staff, h + 0.1, 0],
        [staff, h + 0.13, 0],
      ],
      0.007,
      steel,
    );
    for (const side of [-1, 1]) {
      // Small mooring bitts, a pair of forward hatch grips and two vertical
      // service-door panels beside the louvres break up long smooth sides.
      const cleat = length * 0.414;
      house(cleat, side * 0.066, h, h + 0.039, 0.064, 0.036, graphite, steel);
      tube(
        [
          [cleat - 0.045, h + 0.038, side * 0.066],
          [cleat + 0.045, h + 0.038, side * 0.066],
        ],
        0.009,
        ivory,
      );
      house(x + l * 0.343, z + side * w * 0.476, superstructure + 0.013, superstructure + 0.124, 0.056, 0.019, steel, ivory);
      if (!support && !expedition)
        for (const hatch of [0.76]) {
          tube(
            [
              [hatch - 0.03, y + 0.078, side * 0.064],
              [hatch - 0.03, y + 0.099, side * 0.064],
              [hatch + 0.03, y + 0.099, side * 0.064],
              [hatch + 0.03, y + 0.078, side * 0.064],
            ],
            0.0045,
            ivory,
          );
        }
    }
  }
  for (const side of [-1, 1]) {
    const edge = z + side * w * 0.34;
    tube(
      [
        [x + 0.27, h + 0.342, edge],
        [x + 0.322, h + 0.47, edge],
      ],
      0.0045,
      0x617284,
    );
    tube(
      [
        [mast, h + 0.653, z],
        [x + 0.274, h + 0.381, edge],
      ],
      0.003,
      0x283d49,
    );
    tube(
      [
        [mast, h + 0.678, z],
        [funnelX, h + 0.35, z + side * w * 0.21],
      ],
      0.0029,
      0x233743,
    );
    tube(
      [
        [funnelX, h + 0.328, z + side * w * 0.21],
        [funnelX, h + 0.36, z + side * w * 0.21],
      ],
      0.007,
      0xb1c3bf,
    );
    tube(
      [
        [mast, h + 0.522, z],
        [mast, h + 0.492, z + side * 0.18],
      ],
      0.0065,
      steel,
    );
    tube(
      [
        [mast, h + 0.492, z + side * 0.18],
        [mast, h + 0.588, z + side * 0.18],
      ],
      0.004,
      ivory,
    );
  }
  tube(
    [
      [mast, h + 0.716, z],
      [mast, h + 0.832, z],
    ],
    0.0045,
    graphite,
  );
  // A double-sided swallowtail. Its colored triangles wave in the vertex
  // shader using the same reduced-motion clock as the wake.
  const pennant = (i: number, top: boolean): Point => [
    mast - i * 0.027,
    h + (top ? 0.818 : 0.754) - 0.003 * i + (i === 6 && !top ? 0.021 : 0),
    z,
  ];
  const folds = Array.from({ length: 7 }, (_, i) => [pennant(i, false), pennant(i, true)]);
  for (let i = 0; i < 6; i++) {
    const [a, b] = folds[i],
      [d, c] = folds[i + 1];
    const tint = pigment.bunting + (i === 1 ? ivory : 0xf57f29);
    face(a, b, c, tint);
    face(a, c, d, tint);
    face(a, c, b, tint);
    face(a, d, c, tint);
  }
  const signals = shipSignals(length, beam, carrier ? superstructure : deckY, carrier);
  for (const {
    point: [u, v, r],
    kind,
  } of signals.lamps) {
    if (kind === "maneuver") continue;
    const base = carrier ? superstructure : deckY;
    const aft = kind === "masthead" && u < 0;
    const cap = v + (aft ? 0.117 : 0);
    const staff = aft ? u - 0.018 : u;
    if (kind === "masthead") {
      // The carrier mast grows from the gallery, with a slender cantilever
      // reaching the centre line. Fore and aft stays brace the narrower ships.
      const foot = carrier ? 0.155 : 0;
      const shoulder = v - 0.063;
      tube(
        [
          [staff, base, foot],
          [staff, shoulder, 0],
          [staff, cap - 0.01, 0],
        ],
        0.009,
        steel,
      );
      tube(
        [
          [staff - 0.056, base, carrier ? 0.228 : -0.114],
          [staff, shoulder, 0],
          [staff + 0.056, base, carrier ? 0.192 : 0.114],
        ],
        0.0037,
        graphite,
      );
      if (aft)
        tube(
          [
            [staff, v - 0.018, -0.085],
            [staff, v - 0.018, 0.085],
          ],
          0.006,
          ivory,
        );
    } else {
      tube(
        [
          [staff, base, r],
          [staff, cap - 0.01, r],
        ],
        0.006,
        steel,
      );
    }
  }
  const model = finish(aviation ? "flight-deck-and-island" : "hull-and-wheelhouse", night, false, {
    length,
    beam,
    deckY,
    bridgeX,
    bridgeZ,
    id: expedition ? 52 : short ? 24 : carrier ? 18 : corvette ? 73 : support ? 65 : escort ? 41 : 39,
  });
  model.userData.navigationPlan = signals;
  return model;
}

export function createSubmersibleHull(longBody: boolean, night: boolean, scene?: THREE.Scene): PaintedModel {
  if (scene) return repeatModel(scene, `sub:${longBody}:${night}`, () => createSubmersibleHull(longBody, night));
  const { loft, course, fin, tube, stripe, finish } = paintedFacets();
  const l = longBody ? 1.2 : 1.04;
  const shell = pigment.submerged;
  const amber = longBody ? 0xf8993c : 0xd26132;
  const ink = 0x1a3441,
    slate = 0x385763,
    nickel = 0xacc2bc;
  // Finer sections at the rounded ends catch narrow moving bands of
  // refracted light, while the broad shoulder stays legible from above.
  loft(
    [
      [-l, 0, 0.056, 0.055],
      [-l * 0.94, 0, 0.079, 0.078],
      [-l * 0.79, 0, 0.124, 0.126],
      [-l * 0.63, 0, 0.173, 0.178],
      [-l * 0.42, 0, 0.198, 0.204],
      [0.07, 0, 0.211, 0.22],
      [l * 0.55, 0.002, 0.21, 0.216],
      [l * 0.78, 0.008, 0.195, 0.202],
      [l * 0.88, 0.013, 0.164, 0.171],
      [l * 0.946, 0.013, 0.12, 0.131],
      [l * 0.99, 0.014, 0.059, 0.059],
      [l, 0.014, 0.019, 0.019],
    ],
    28,
    shell + 0x365264,
    shell + 0x284051,
    shell + 0x152639,
  );
  // Two narrow ceramic bands follow the curvature of the inspection nose.
  for (const t of [0.594, 0.639]) {
    const r = (t - 0.55) / 0.23;
    loft(
      [
        [l * t, 0.004, 0.214 - r * 0.015, 0.22 - r * 0.014],
        [l * (t + 0.013), 0.004, 0.213 - r * 0.015, 0.219 - r * 0.014],
      ],
      20,
      amber,
      amber,
      amber,
    );
  }
  // Rolled shell lip and inset dark grille at the curved stern.
  loft(
    [
      [-l - 0.049, 0, 0.064, 0.066],
      [-l - 0.04, 0, 0.081, 0.082],
      [-l + 0.039, 0, 0.071, 0.073],
    ],
    14,
    slate,
    slate,
    slate,
  );
  loft(
    [
      [-l - 0.054, 0, 0.055, 0.055],
      [-l - 0.05, 0, 0.055, 0.055],
    ],
    12,
    ink,
    ink,
    ink,
  );
  loft(
    [
      [-l - 0.067, 0, 0.011, 0.011],
      [-l - 0.054, 0, 0.024, 0.024],
    ],
    10,
    amber,
    amber,
    amber,
  );
  course(hullOutline, 0, 0, 1.36 * l, 0.235, 0.132, 0.228, 1.23, 0.81, 0x2c4249, 0x22333f);
  // Raised hatches under the deck's pale outer stripe.
  for (const side of [-1, 1]) stripe(-0.48 * l, 0.26 * l, side * 0.075, 0.01, 0.231, 0xc3d2bf);
  for (const x of [-0.34 * l, 0.41 * l]) {
    course(cabinOutline, x, 0, 0.135, 0.124, 0.228, 0.239, 1, 0.88, 0xb1bfb2, 0x627f82, false);
  }
  // Tapered fairing with a stepped sill, wraparound glass and crown.
  course(cabinOutline, 0.108, 0, 0.53, 0.18, 0.21, 0.267, 1.22, 0.946, slate, ink, false);
  course(cabinOutline, 0.112, 0, 0.49, 0.173, 0.265, 0.36, 1, 0.82, slate, ink, false);
  course(cabinOutline, 0.112, 0, 0.402, 0.143, 0.36, 0.37, 1, 0.99, amber, amber, false);
  course(cabinOutline, 0.112, 0, 0.401, 0.14, 0.37, 0.396, 1, 0.971, pigment.canopy, ink, false);
  course(cabinOutline, 0.112, 0, 0.39, 0.13, 0.396, 0.428, 1, 0.92, 0x263e4c, 0x90a7a7, false);
  for (const x of [0.017, 0.148]) {
    const top = x < 0.1 ? 0.53 : 0.485;
    course(block, x, 0, 0.025, 0.019, 0.428, top, 1, 1, 0x405866, 0xc4ccbe, false);
    course(block, x, 0, 0.032, 0.022, top, top + 0.012, 1, 1, 0xba8051, 0xefd1a1, false);
  }
  for (const side of [-1, 1]) {
    // Twin tubular deck handrails and ladder.
    for (const x of [-0.44, -0.26, -0.08, 0.1, 0.28, 0.46]) {
      tube(
        [
          [x, 0.224, side * 0.081],
          [x, 0.261, side * 0.081],
        ],
        0.0032,
        nickel,
      );
    }
    tube(
      [
        [-0.49, 0.237, side * 0.081],
        [-0.44, 0.261, side * 0.081],
        [0.46, 0.261, side * 0.081],
        [0.5, 0.232, side * 0.081],
      ],
      0.0034,
      nickel,
    );
    for (const x of [-0.039, -0.008])
      tube(
        [
          [x, 0.257, side * 0.097],
          [x, 0.402, side * 0.076],
        ],
        0.004,
        ink,
      );
    for (const y of [0.28, 0.31, 0.34, 0.37]) {
      const z = side * (0.097 - (y - 0.257) * 0.15);
      tube(
        [
          [-0.039, y, z],
          [-0.008, y, z],
        ],
        0.0034,
        nickel,
      );
    }
    for (const x of [0.07, 0.139, 0.208]) course(block, x, side * 0.064, 0.039, 0.009, 0.402, 0.417, 1, 1, pigment.canopy, ink);
  }
  if (longBody) {
    course(hullOutline, 0.128, 0, 0.17, 0.64, 0.3, 0.331, 0.86, 1, ink, slate);
    for (const s of [-1, 1]) stripe(0.08, 0.14, s * 0.284, 0.024, 0.334, amber);
  } else {
    course(hullOutline, 0.43, 0, 0.17, 0.82, 0.0, 0.041, 0.87, 1, ink, slate);
    for (const s of [-1, 1]) stripe(0.39, 0.452, s * 0.358, 0.026, 0.044, amber);
  }
  // Narrow aft skeg, paired light housings, and an inspection hatch.
  for (const s of [-1, 1]) {
    const z = s * 0.112;
    loft(
      [
        [l * 0.793, 0.058, 0.025, 0.024],
        [l * 0.857, 0.058, 0.037, 0.036],
        [l * 0.906, 0.058, 0.03, 0.029],
      ],
      8,
      slate,
      slate,
      slate,
      z,
    );
    loft(
      [
        [l * 0.906, 0.058, 0.021, 0.022],
        [l * 0.915, 0.058, 0.017, 0.017],
      ],
      8,
      pigment.canopy,
      pigment.canopy,
      pigment.canopy,
      z,
    );
  }
  stripe(-0.57 * l, -0.48 * l, 0, 0.062, 0.232, amber);
  course(hullOutline, -l * 0.79, 0, 0.245, 0.62, -0.018, 0.015, 0.94, 1, 0x34566b, 0x638992);
  fin(
    [
      [-l * 0.91, 0.052],
      [-l * 0.68, 0.052],
      [-l * 0.77, 0.268],
      [-l * 0.88, 0.286],
    ],
    0,
    0.042,
    0x4b6877,
  );
  fin(
    [
      [-l * 0.88, -0.25],
      [-l * 0.78, -0.242],
      [-l * 0.69, -0.055],
      [-l * 0.91, -0.055],
    ],
    0,
    0.042,
    0x324858,
  );
  fin(
    [
      [-l * 0.885, 0.225],
      [-l * 0.754, 0.225],
      [-l * 0.768, 0.257],
      [-l * 0.884, 0.267],
    ],
    0,
    0.044,
    amber,
  );
  return finish("submersible-hull-and-sail", night, true);
}

const sweptWing: Outline = [
  [-0.49, -0.99],
  [-0.3, -1.02],
  [0.22, -0.17],
  [0.3, 0],
  [0.22, 0.17],
  [-0.3, 1.02],
  [-0.49, 0.99],
  [-0.18, 0.12],
  [-0.18, -0.12],
];
const surveyWing: Outline = [
  [-0.25, -1],
  [-0.08, -1.05],
  [0.18, -0.11],
  [0.18, 0.11],
  [-0.08, 1.05],
  [-0.25, 1],
  [-0.12, 0],
];
const stabilizer: Outline = [
  [-0.3, -0.65],
  [-0.09, -0.68],
  [0.26, -0.1],
  [0.26, 0.1],
  [-0.09, 0.68],
  [-0.3, 0.65],
  [-0.05, 0],
];

export function createAirframe(type: string, rotorcraft: boolean, color: number, night: boolean, scene?: THREE.Scene): PaintedModel {
  if (scene) return repeatModel(scene, `air:${type}:${rotorcraft}:${color}:${night}`, () => createAirframe(type, rotorcraft, color, night));
  const { loft, course, fin, tube, stripe, face, finish } = paintedFacets();
  const unmanned = type.includes("uncrewed");
  const rescue = type.includes("rescue");
  const orange = rescue ? 0xf55321 : 0xee8636;
  const pearl = 0xdedfd6;
  const steel = 0x728896;
  const ink = 0x243e51;
  const slateBlue = pigment.airframe + 0x234458;
  const sky = pigment.airframe + new THREE.Color(color).lerp(new THREE.Color(0xd2dbdf), 0.65).getHex();
  const survey = /surveillance|patrol|relay|refueling|support/.test(type);
  if (rotorcraft) {
    const coat = rescue ? pigment.airframe + 0xe8581a : unmanned ? slateBlue : sky;
    // Long, curved cabin shell with a raised roofline and lowered chin.
    loft(
      [
        [-1.042, 0.11, 0.026, 0.03],
        [-0.989, 0.11, 0.05, 0.042],
        [-0.872, 0.11, 0.048, 0.046],
        [-0.505, 0.081, 0.075, 0.074],
        [-0.298, 0.052, 0.132, 0.139],
        [-0.21, 0.041, 0.177, 0.174],
        [-0.103, 0.037, 0.196, 0.189],
        [0.178, 0.039, 0.211, 0.202],
        [0.312, 0.026, 0.198, 0.198],
        [0.458, 0.002, 0.148, 0.168],
        [0.567, -0.018, 0.098, 0.115],
        [0.617, -0.03, 0.052, 0.062],
        [0.63, -0.026, 0.013, 0.016],
      ],
      16,
      coat,
      coat,
      slateBlue,
    );
    loft(
      [
        [0.174, 0.116, 0.112, 0.192],
        [0.25, 0.11, 0.136, 0.204],
        [0.383, 0.102, 0.13, 0.196],
        [0.5, 0.076, 0.11, 0.163],
        [0.568, 0.042, 0.078, 0.11],
        [0.596, 0.018, 0.044, 0.067],
      ],
      14,
      pigment.airGlass,
      pigment.airGlass,
      ink,
    );
    tube(
      [
        [0.201, 0.243, 0],
        [0.335, 0.25, 0],
        [0.477, 0.207, 0],
        [0.567, 0.136, 0],
        [0.608, 0.051, 0],
      ],
      0.013,
      pearl,
    );
    for (const side of [-1, 1]) {
      // Sliding doors and mirrored canopy braces.
      tube(
        [
          [0.193, -0.106, side * 0.165],
          [0.191, 0.128, side * 0.205],
          [0.199, 0.234, side * 0.085],
        ],
        0.012,
        pearl,
      );
      tube(
        [
          [0.433, 0.014, side * 0.19],
          [0.402, 0.141, side * 0.192],
          [0.401, 0.214, side * 0.073],
        ],
        0.0095,
        steel,
      );
      course(cabinOutline, 0.021, side * 0.186, 0.264, 0.051, -0.069, 0.143, 0.975, 1, coat, steel);
      for (const x of [-0.045, 0.087]) course(cabinOutline, x, side * 0.209, 0.111, 0.022, 0.038, 0.136, 1, 0.97, pigment.canopy, ink);
      tube(
        [
          [-0.062, 0.003, side * 0.216],
          [0.058, 0.003, side * 0.216],
        ],
        0.009,
        ink,
      );
      tube(
        [
          [-0.046, -0.036, side * 0.211],
          [0.098, -0.036, side * 0.211],
        ],
        0.018,
        orange,
      );
      // Safety yellow steps, sprung supports and skis.
      tube(
        [
          [-0.327, -0.186, 0.217 * side],
          [-0.25, -0.207, 0.217 * side],
          [0.319, -0.207, 0.217 * side],
          [0.393, -0.167, 0.217 * side],
        ],
        0.023,
        ink,
      );
      for (const x of [-0.089, 0.248]) {
        tube(
          [
            [x, -0.188, side * 0.22],
            [x, -0.089, side * 0.16],
            [x, -0.066, side * 0.124],
          ],
          0.018,
          steel,
        );
      }
      loft(
        [
          [-0.244, 0.174, 0.039, 0.038],
          [-0.195, 0.184, 0.07, 0.072],
          [-0.022, 0.194, 0.072, 0.074],
          [0.096, 0.192, 0.046, 0.051],
        ],
        9,
        steel,
        steel,
        ink,
        0.117 * side,
      );
      loft(
        [
          [-0.294, 0.188, 0.036, 0.041],
          [-0.205, 0.175, 0.045, 0.044],
        ],
        9,
        ink,
        ink,
        ink,
        0.117 * side,
      );
      course(block, 0.481, side * 0.076, 0.055, 0.042, -0.108, -0.088, 1, 0.94, ink, steel);
    }
    course(cabinOutline, 0.03, 0, 0.217, 0.21, 0.169, 0.267, 1, 0.75, steel, ink);
    course(cabinOutline, 0.03, 0, 0.075, 0.075, 0.245, 0.33, 1, 0.7, ink, steel);
    for (const x of [-0.744, -0.675]) {
      const r = x < -0.7 ? 0.062 : 0.067;
      loft(
        [
          [x, 0.098, r, r],
          [x + 0.045, 0.096, r + 0.004, r + 0.004],
        ],
        10,
        orange,
        orange,
        orange,
      );
    }
    fin(
      [
        [-1.044, 0.056],
        [-0.826, 0.091],
        [-0.982, 0.361],
        [-1.069, 0.369],
      ],
      0,
      0.055,
      slateBlue,
    );
    fin(
      [
        [-1.062, 0.309],
        [-0.945, 0.309],
        [-0.976, 0.357],
        [-1.065, 0.365],
      ],
      0,
      0.058,
      orange,
    );
    course(cabinOutline, -0.732, 0, 0.113, 0.459, 0.092, 0.115, 1, 0.94, ink, pearl);
    for (const side of [-1, 1]) {
      course(block, -0.735, side * 0.194, 0.088, 0.049, 0.115, 0.12, 1, 1, orange, orange, false);
    }
    // The small tail rotor rotates in the same GPU draw as the cabin.
    tube(
      [
        [-0.974, 0.236, 0],
        [-0.974, 0.236, 0.075],
      ],
      0.023,
      steel,
    );
    for (let k = 0; k < 4; k++) {
      const blade = (a: number, b: number): Point => [
        -0.974 + Math.cos((k * Math.PI) / 2) * a - Math.sin((k * Math.PI) / 2) * b,
        0.236 + Math.sin((k * Math.PI) / 2) * a + Math.cos((k * Math.PI) / 2) * b,
        0.071,
      ];
      const a = blade(0, -0.013),
        b = blade(0.168, -0.019),
        c = blade(0.167, 0.011),
        d = blade(0.0, 0.012);
      const tone = pigment.fan + (k % 2 === 0 ? ink : orange);
      face(a, b, c, tone);
      face(a, c, d, tone);
      face(a, c, b, tone);
      face(a, d, c, tone);
    }
    course(cabinOutline, -1.027, 0, 0.035, 0.032, 0.362, 0.38, 1, 0.75, ink, steel);
  } else {
    const wing = survey ? surveyWing : sweptWing;
    course(
      wing,
      0,
      0,
      1.7,
      survey ? 1.84 : 1.65,
      -0.025,
      0.045,
      0.96,
      1,
      slateBlue,
      (survey ? pigment.surveyWing : pigment.wing) + (unmanned ? 0x617b8c : 0x9bafbc),
    );
    course(stabilizer, -0.5, 0, 0.87, 0.88, 0.045, 0.08, 0.96, 1, ink, sky);
    const body = unmanned ? pigment.airframe + 0x455f78 : sky;
    const tip = survey ? 0.667 : 0.832;
    loft(
      [
        [-0.754, 0.052, 0.039, 0.044],
        [-0.65, 0.034, 0.064, 0.075],
        [-0.415, 0.028, 0.085, 0.112],
        [-0.169, 0.032, 0.122, 0.147],
        [0.05, 0.041, 0.14, 0.148],
        [0.247, 0.043, 0.131, 0.135],
        [0.434, 0.024, 0.099, 0.105],
        [0.556, 0.017, 0.078, 0.086],
        [tip - 0.044, 0.001, 0.026, 0.027],
        [tip, 0, 0.006, 0.006],
      ],
      18,
      body,
      body,
      slateBlue,
    );
    if (!unmanned) {
      loft(
        [
          [0.013, 0.134, 0.044, 0.059],
          [0.101, 0.146, 0.071, 0.081],
          [0.193, 0.144, 0.089, 0.09],
          [0.319, 0.126, 0.079, 0.078],
          [0.402, 0.109, 0.052, 0.064],
          [0.477, 0.083, 0.021, 0.032],
        ],
        14,
        pigment.canopy,
        pigment.canopy,
        ink,
      );
      loft(
        [
          [0.229, 0.141, 0.092, 0.092],
          [0.244, 0.141, 0.091, 0.091],
        ],
        12,
        steel,
        steel,
        ink,
      );
      tube(
        [
          [0.036, 0.179, 0],
          [0.118, 0.225, 0],
          [0.2, 0.235, 0],
          [0.317, 0.211, 0],
          [0.455, 0.124, 0],
        ],
        0.007,
        steel,
      );
    }
    if (survey) {
      // Civilian survey aircraft have a single tall tail and a wide cabin.
      fin(
        [
          [-0.697, 0.046],
          [-0.285, 0.061],
          [-0.545, 0.354],
          [-0.676, 0.358],
        ],
        0,
        0.051,
        slateBlue,
      );
      fin(
        [
          [-0.677, 0.271],
          [-0.469, 0.271],
          [-0.526, 0.333],
          [-0.676, 0.335],
        ],
        0,
        0.053,
        orange,
      );
      for (const s of [-1, 1])
        for (const x of [-0.283, -0.206, -0.129, -0.052, 0.025]) {
          const r = 0.154 + 0.089 * Math.min(0, x);
          course(cabinOutline, x, s * r, 0.028, 0.074, 0.047, 0.014, 1, 0.98, pigment.canopy, steel);
        }
    } else {
      // Swept twin vertical fins with a contrasting cap and a pale keel band.
      for (const s of [-1, 1]) {
        fin(
          [
            [-0.71, 0.038],
            [-0.273, 0.042],
            [-0.534, 0.327],
            [-0.677, 0.331],
          ],
          0.137 * s,
          0.026,
          slateBlue,
        );
        fin(
          [
            [-0.681, 0.259],
            [-0.48, 0.259],
            [-0.531, 0.32],
            [-0.675, 0.324],
          ],
          0.137 * s,
          0.029,
          orange,
        );
        fin(
          [
            [-0.683, 0.218],
            [-0.447, 0.218],
            [-0.459, 0.235],
            [-0.681, 0.235],
          ],
          0.137 * s,
          0.028,
          pearl,
        );
      }
    }
    for (const s of [-1, 1]) {
      const z = (survey ? 0.352 : 0.118) * s;
      const h = survey ? -0.068 : 0.007;
      const x = survey ? 0.0 : -0.414;
      // Smooth nacelles, recessed fronts and an annular lip.
      loft(
        [
          [x - 0.287, h, 0.052, 0.054],
          [x - 0.226, h, 0.065, 0.067],
          [x - 0.142, h, 0.086, 0.088],
          [x + 0.11, h, 0.088, 0.091],
          [x + 0.211, h, 0.067, 0.072],
        ],
        12,
        steel,
        steel,
        ink,
        z,
      );
      loft(
        [
          [x + 0.207, h, 0.069, 0.074],
          [x + 0.224, h, 0.07, 0.074],
        ],
        12,
        pearl,
        pearl,
        pearl,
        z,
      );
      loft(
        [
          [x + 0.225, h, 0.058, 0.062],
          [x + 0.231, h, 0.052, 0.059],
        ],
        12,
        pigment.inlet,
        pigment.inlet,
        pigment.inlet,
        z,
      );
      loft(
        [
          [x - 0.328, h, 0.053, 0.053],
          [x - 0.273, h, 0.055, 0.057],
        ],
        12,
        pigment.turbine + 0x44515b,
        pigment.turbine + 0x44515b,
        pigment.turbine + 0x44515b,
        z,
      );
      loft(
        [
          [x - 0.332, h, 0.045, 0.046],
          [x - 0.328, h, 0.046, 0.047],
        ],
        10,
        0x15242b,
        0x15242b,
        0x15242b,
        z,
      );
      if (survey) {
        tube(
          [
            [x, h, z],
            [0.071, 0.018, z],
          ],
          0.042,
          steel,
        );
      }
    }
    for (const side of [-1, 1]) {
      const x = survey ? -0.124 : -0.276,
        z = side * (survey ? 0.826 : 0.72);
      const edge = (offset: number): Point => [survey ? 0.121 + offset : 0.162 + offset, 0.046, side * 0.17];
      const tip = (offset: number): Point => [x + offset, 0.046, z];
      const ends = [edge(0), edge(-0.022), tip(0.034), tip(0.063)];
      if (side < 0) ends.reverse();
      const [a, b, c, d] = ends;
      face(a, b, c, 0xe5eee9);
      face(a, c, d, 0xe5eee9);
      tube(
        [
          [x - 0.049, 0.046, z],
          [x - 0.081, 0.132, z + side * 0.069],
        ],
        0.014,
        steel,
      );
      stripe(x - 0.065, x + 0.057, z, 0.062, 0.047, 0xeb853b);
      stripe(x - 0.043, x + 0.082, z - side * 0.064, 0.037, 0.047, 0xf0e6c7);
      const tipLight = steel;
      course(cabinOutline, x - 0.081, z + side * 0.069, 0.024, 0.024, 0.129, 0.144, 1, 0.77, tipLight, tipLight, false);
    }
  }
  const model = finish(rotorcraft ? "rotorcraft-cabin-and-boom" : "wing-and-canopy", night);
  model.userData.navigationPlan = aircraftSignals(rotorcraft, survey);
  return model;
}

export function createRotor(scene?: THREE.Scene): PaintedModel {
  if (scene) return repeatModel(scene, "rotor", () => createRotor());
  const { course, finish } = paintedFacets();
  course(cabinOutline, 0, 0, 0.113, 0.113, -0.028, 0.042, 1, 0.71, 0x304151, 0x869c9f);
  for (const angle of [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3]) {
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    const addBlade = (from: number, to: number, tint: number) => {
      const middle = (from + to) / 2,
        half = (to - from) / 2;
      const local: Outline = [
        [-half, -0.035],
        [half, -0.012],
        [half, 0.06],
        [-half, 0.044],
      ];
      const rotated: Outline = local.map(([x, z]) => [x * cos - z * sin, x * sin + z * cos]);
      course(rotated, middle * cos, middle * sin, 2, 2, 0, 0.018, 1, 1, tint, tint);
    };
    addBlade(0.031, 0.109, 0x91aaaf);
    addBlade(0.109, 0.681, 0x2d414d);
    addBlade(0.681, 0.73, 0xe3e9db);
    addBlade(0.73, 0.83, 0xe9c183);
  }
  return finish("three-blade-rotor", false);
}

export { createSternWake } from "./vesselWash";

/** Float the foam on the displayed triangles. Analytic height at a bow or
 * stern can differ visibly from the coarsely tessellated surface underneath. */
export function fitWakeToWater(wake: THREE.Mesh, water: THREE.PlaneGeometry) {
  const shared = wakeSurfaces.get(wake);
  if (shared) return shared.fit(water);
  const surface = water.getAttribute("position");
  const foam = wake.geometry.getAttribute("position");
  const { width, height, widthSegments: nx, heightSegments: ny } = water.parameters;
  wake.updateWorldMatrix(true, false);
  const m = wake.matrixWorld.elements;
  if (Math.abs(m[9]) < 0.001) return;
  for (let i = 0; i < foam.count; i++) {
    const u = foam.getX(i),
      v = foam.getY(i);
    const x = m[0] * u + m[4] * v + m[12];
    const y = m[1] * u + m[5] * v + m[13];
    const z = m[2] * u + m[6] * v + m[14];
    const gx = THREE.MathUtils.clamp((x / width + 0.5) * nx, 0, nx - 1e-6);
    const gy = THREE.MathUtils.clamp((z / height + 0.5) * ny, 0, ny - 1e-6);
    const col = Math.floor(gx),
      row = Math.floor(gy),
      fx = gx - col,
      fy = gy - row;
    const a = row * (nx + 1) + col,
      b = a + nx + 1,
      d = a + 1,
      c = b + 1;
    const first = fx + fy <= 1;
    const base = surface.getZ(first ? a : c);
    const alongX = first ? surface.getZ(d) - base : base - surface.getZ(b);
    const alongZ = first ? surface.getZ(b) - base : base - surface.getZ(d);
    const origin = first ? 0 : 1;
    const level = base + (fx - origin) * alongX + (fy - origin) * alongZ;
    // A rolling ship's local vertical is tilted. Intersect that ray with
    // the actual wave triangle, which moves the foam sideways as it rises.
    const slope = ((alongX * nx) / width) * m[8] + ((alongZ * ny) / height) * m[10];
    const vertical = m[9] - slope;
    foam.setZ(i, (level + 0.025 - y) / (vertical > 0.001 ? vertical : m[9]));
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
    const cap = Math.max(0, ratio - 0.2);
    const highlight = Math.max(0, ratio + 0.3) * 0.085 + cap * cap * 0.25;
    const shade = 1 + Math.min(0, ratio) * 0.26;
    positions.setZ(i, height);
    colors.setXYZ(i, base.r * shade + highlight * 0.53, base.g * shade + highlight * 0.77, base.b * shade + highlight * 0.87);
  }
  positions.needsUpdate = colors.needsUpdate = true;
}

// Fine ripples seen from below the surface aperture.
// Screen-space derivatives suppress detail on distant, subpixel crests.
export function addUnderwaterRipples(material: THREE.MeshStandardMaterial, plan: WaveFieldPlan) {
  const clock = { value: 0 };
  const { directionX, directionY } = plan.components[0];
  material.customProgramCacheKey = () => "underwater-surface";
  material.onBeforeCompile = (shader) => {
    shader.uniforms.crestTime = clock;
    shader.uniforms.waveDirection = { value: new THREE.Vector2(directionX, directionY) };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 swellPosition;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nswellPosition = transformed;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 swellPosition;\nuniform float crestTime;\nuniform vec2 waveDirection;")
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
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
      `,
      );
  };
  return clock;
}

/** Broken tips of one wind-driven whitecap, drawn in the existing instance batch. */
export function createWhitecapGeometry() {
  const vertices: number[] = [];
  const indices: number[] = [];
  const ribbons = [
    [
      [-0.81, -0.08, 0],
      [-0.58, -0.01, 0.045],
      [-0.35, 0.09, 0.065],
      [-0.08, 0.12, 0.035],
      [0.16, 0.07, 0],
    ],
    [
      [0.23, 0.08, 0],
      [0.38, 0.055, 0.036],
      [0.62, -0.015, 0.026],
      [0.79, -0.09, 0],
    ],
    [
      [-0.55, -0.15, 0],
      [-0.36, -0.11, 0.023],
      [-0.18, -0.1, 0],
    ],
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
