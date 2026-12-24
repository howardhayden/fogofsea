import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { sculpt, sculptSeaLife } from "./wildlifeArt";

// Dimensions are fractions of the standard 1.052 nose-to-tail span. The
// peduncle stays at x = -.36 so all coats share the same animated joints.
type Fish = {
  depth: number; eye: number; fork: number; dorsal: number;
  back: number; flank: number; line: number; fin: number;
};
const coats: Record<string, Fish> = {
  "Fusilier":  { depth: .136, eye: .029, fork: .17, dorsal: 1, back: 0x2855aa, flank: 0x4fcbe7, line: 0xffdb53, fin: 0xffc54f },
  "Bigeye scad":{ depth: .117, eye: .044, fork: .18, dorsal: 2, back: 0x235776, flank: 0x7dcbb9, line: 0xffdf84, fin: 0x6fbba6 },
  "Mackerel":  { depth: .094, eye: .021, fork: .17, dorsal: 2, back: 0x19797b, flank: 0x67cecc, line: 0x375474, fin: 0x44667e },
  "Arctic cod":{ depth: .112, eye: .031, fork: .11, dorsal: 3, back: 0x615561, flank: 0xb6b4ac, line: 0xffe7cb, fin: 0x807f93 },
  "Lanternfish":{depth: .116, eye: .049, fork: .12, dorsal: 1, back: 0x293154, flank: 0x536ba1, line: 0x9bc3e4, fin: 0x799ccb },
  "Silverfish":{ depth: .091, eye: .029, fork: .13, dorsal: 2, back: 0x516489, flank: 0x99cbda, line: 0xf5ffff, fin: 0x89aaca },
  "Trevally":  { depth: .17,  eye: .025, fork: .2,  dorsal: 2, back: 0x295971, flank: 0x78b7b9, line: 0xdde7be, fin: 0xd8a452 },
  "Tuna":      { depth: .136, eye: .022, fork: .21, dorsal: 2, back: 0x193775, flank: 0x437dbe, line: 0xb2d4ed, fin: 0xe8ba59 },
  "Sea bass":  { depth: .126, eye: .024, fork: .13, dorsal: 2, back: 0x3f6674, flank: 0x74abaf, line: 0xd5e5c4, fin: 0x67868c },
  "Cod":       { depth: .131, eye: .023, fork: .085,dorsal: 3, back: 0x785d47, flank: 0xb3966d, line: 0xffedbf, fin: 0xb99366 },
  "Toothfish": { depth: .127, eye: .028, fork: .08, dorsal: 2, back: 0x37384b, flank: 0x777487, line: 0xb3adad, fin: 0x5f5f74 },
  "Icefish":   { depth: .109, eye: .033, fork: .1,  dorsal: 2, back: 0x6b7480, flank: 0xb0cad2, line: 0xd4e7d8, fin: 0xa9b5cc },
};

export function sculptFish(label: string | undefined, ray: boolean) {
  const coat = label && coats[label];
  if (ray || !coat) return { ...sculptSeaLife(ray), hinge: ray ? .13 : .075, detail: 0 };
  const { depth, eye, fork, back, flank, line, fin, dorsal } = coat;
  const body = sculpt(), tail = sculpt(), wing = sculpt(), details = sculpt();
  const width = .036 + .34 * depth;
  const powerful = label === "Tuna" || label === "Mackerel";
  const longJaw = label === "Icefish" || label === "Toothfish";
  body.profile([
    [-.39, 0, depth * .18, width * .23],
    [-.26, 0, depth * .44, width * .48],
    [-.12, .003, depth * .76, width * .78],
    [.049, .004, depth, width],
    [.17, .003, depth, width],
    [.28, 0, depth * .84, width * .83],
    [.364, -.009, depth * (longJaw ? .43 : .56), width * .55],
    [.436, longJaw ? .003 : -.014, depth * .11, width * .18],
  ], (x, y) => y > .73 ? back : y > .33 ? flank : y > -.1 && x < .25 ? line :
    y < -.72 ? (label === "Lanternfish" ? 0x6b85a3 : 0xfff3de) : 0xb8e1eb, 12);
  for (const side of [-1, 1]) {
    tail.skin("y", [
      [0, -.045, 0, .075, .016],
      [fork * .44 * side, -.111, 0, fork < .12 ? .096 : .063, .012],
      [fork * side, -.239, 0, .017, .005],
    ], (y, f) => Math.abs(y) >= fork ? 0xd1edeb : f < -.45 ? back : fin, 6);
  }
  // The pectoral fin emerges behind the cheek and sweeps back below it.
  wing.skin("z", [
    [0, .075, -.013, .057, .018],
    [.041, .023, -.028, .064, .016],
    [.105, powerful ? -.151 : -.09, -.074, .009, .006],
  ], (_, f) => f > .6 ? line : fin, 6);
  function crest(x: number, root: number, length: number, height: number, pigment: number, target = body) {
    target.skin("y", [
      [root, x, 0, length, .011],
      [root + height, x - length * .55, 0, length * .19, .003],
    ], (_, f) => f < 0 ? pigment : fin, 5);
  }
  crest(.065, depth * .77, dorsal > 1 ? .083 : .157, depth * .75, back);
  if (dorsal > 1) crest(-.099, depth * .58, .072, depth * .53, back);
  if (dorsal > 2) crest(-.241, depth * .38, .072, depth * .43, back);
  crest(-.132, -depth * .53, .082, -depth * .55, 0xc2dedb);
  // Keep subpixel-only details at the end of the index stream.
  for (const side of [-1, 1]) details.eye(.277, .023, width * .78 * side, eye, side);
  if (powerful) {
    for (let i = 0; i < 5; i++) {
      for (const side of [-1, 1]) crest(-.18 - i * .035, side * depth * (.54 - i * .079), .017, side * .024, fin, details);
    }
  }
  const left = wing.geometry();
  const right = left.clone().scale(1, 1, -1);
  const indices = right.getIndex()!.array;
  for (let i = 0; i < indices.length; i += 3) [indices[i], indices[i + 1]] = [indices[i + 1], indices[i]];
  const extra = details.geometry();
  const model = { body: mergeGeometries([body.geometry(), extra])!, tail: tail.geometry(), fin: left, right };
  for (const part of Object.values(model)) part.userData.fleetPart = true;
  return { ...model, hinge: width * .72, detail: extra.index!.count };
}

// Stamp joint origins into the model once. The packed coordinates, normals,
// colours and indices can then be shared by every shoal of the same species.
export function packShoal(model: ReturnType<typeof sculptFish>, label: string | undefined) {
  const pattern = label === "Mackerel" ? 1 : label === "Lanternfish" ? 2 : label === "Cod" || label === "Arctic cod" ? 3 : model.detail ? 4 : 0;
  function mark(part: THREE.BufferGeometry, x: number, z: number, finish: number) {
    const pivots = new THREE.Float32BufferAttribute(new Float32Array(part.attributes.position.count * 3), 3);
    for (let i = 0; i < pivots.count; i++) pivots.setXYZ(i, x, z, finish);
    part.setAttribute("swimJoint", pivots);
    return part;
  }
  const geometry = mergeGeometries([
    mark(model.tail, -.36, 0, 0), mark(model.fin, 0, model.hinge, 0),
    mark(model.right, 0, -model.hinge, 0), mark(model.body, 0, 0, pattern),
  ])!;
  if (model.detail) geometry.userData.distanceCount = geometry.index!.count - model.detail;
  return geometry;
}

export function articulateShoals(material: THREE.MeshStandardMaterial) {
  const paint = material.onBeforeCompile;
  material.customProgramCacheKey = () => "swimming-wildlife-gouache";
  material.onBeforeCompile = (shader, renderer) => {
    paint.call(material, shader, renderer);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `
        #include <common>
        attribute vec3 swimJoint;
        attribute vec3 finAngles;
        attribute vec2 tailAngles;
        varying float finish;
        mat2 swimRotation(float a) {
          float c = cos(a), s = sin(a);
          return mat2(c, s, -s, c);
        }`)
      .replace("#include <beginnormal_vertex>", `
        #include <beginnormal_vertex>
        finish = swimJoint.z;
        vec3 posed = position;
        if (swimJoint.x < 0.) {
          mat2 lift = swimRotation(tailAngles.y);
          mat2 swing = swimRotation(-tailAngles.x);
          objectNormal.xy = lift * objectNormal.xy;
          objectNormal.xz = swing * objectNormal.xz;
          posed.xy = lift * posed.xy;
          posed.xz = swing * posed.xz;
          posed.x += swimJoint.x;
        } else if (swimJoint.y != 0.) {
          mat2 feather = swimRotation(finAngles.z);
          mat2 flap = swimRotation(sign(swimJoint.y) * finAngles.x + finAngles.y);
          objectNormal.xy = feather * objectNormal.xy;
          objectNormal.yz = flap * objectNormal.yz;
          posed.xy = feather * posed.xy;
          posed.yz = flap * posed.yz;
          posed.z += swimJoint.y;
        }
        // The rear of the trunk follows the beat up to the tail joint.
        // Use the same deformation on both sides of the joint.
        if (posed.x < -.1 && swimJoint.y == 0.) {
          mat2 bend = swimRotation(-.21 * smoothstep(.1, .36, -posed.x) * tailAngles.x);
          posed.xz = bend * (posed.xz + vec2(.1,0.)) - vec2(.1,0.);
          objectNormal.xz = bend * objectNormal.xz;
        }`)
      .replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed = posed;");
    // Place markings in the unbent skin coordinates. Restrict these details
    // to macro views; a row of subpixel dots would alias during distant pans.
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\n varying float finish;")
      .replace("#include <opaque_fragment>", `
        if (finish > .5) {
          // Silver flanks carry the overhead light even at a distance.
          outgoingLight += (.18 + .82 * day) * (1. - detail) * abs(plane.z) * vec3(.17,.24,.3);
          if (detail > 0. && brushPoint.x > .13) {
            vec2 q = brushPoint.xy;
            float cheek = abs(q.x - .164 - 4.2 * q.y * q.y);
            float cover = (1.-smoothstep(.001,.005,cheek)) * (1.-smoothstep(.027,.08,abs(q.y)));
            float lip = (1.-smoothstep(.001,.005,abs(q.y+.012+.088*(q.x-.436)))) * smoothstep(.355,.402,q.x);
            outgoingLight *= 1.-detail*(.39*cover + .61*lip);
          }
        }
        if (detail > 0. && finish > .5 && finish < 3.5 && brushPoint.x > -.29 && brushPoint.x < .20) {
          vec2 p = brushPoint.xy;
          if (finish < 1.5) {
            float bar = sin(p.x*264. + sin(p.y*96.)*1.3);
            outgoingLight *= 1.-.69*smoothstep(.44,.8,bar)*smoothstep(.016,.04,p.y)*smoothstep(.01,.027,abs(brushPoint.z))*detail;
          } else if (finish < 2.5) {
            vec2 pore = vec2(fract(p.x*25.)-.5, (p.y+.078+.33*p.x*p.x)*25.);
            float glimmer = 1.-smoothstep(.10,.22,length(pore));
            outgoingLight += vec3(.20,.94,1.30)*glimmer*detail;
          } else {
            vec2 grid = p*vec2(49.,74.);
            float spot = brushDab(floor(grid));
            float mark = 1.-smoothstep(.2,.48,length(fract(grid)-.5));
            outgoingLight *= 1.-.42*mark*smoothstep(.67,.84,spot)*smoothstep(-.02,.04,p.y)*detail;
          }
        }
        #include <opaque_fragment>`);
  };
}

// Each school is culled as one moving volume. Geometry views share all
// static vertex buffers; only the joint-angle stream is private per draw.
export function makeShoalDraw(scene: THREE.Scene, prototype: THREE.BufferGeometry, material: THREE.MeshStandardMaterial,
  count: number, name: string, school: boolean) {
  const geometry = new THREE.BufferGeometry();
  for (const [key, value] of Object.entries(prototype.attributes)) geometry.setAttribute(key, value);
  geometry.setIndex(prototype.index);
  const angles = new THREE.InstancedInterleavedBuffer(new Float32Array(count * 5), 5).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("finAngles", new THREE.InterleavedBufferAttribute(angles, 3, 0));
  geometry.setAttribute("tailAngles", new THREE.InterleavedBufferAttribute(angles, 2, 3));
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.name = name;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.matrixAutoUpdate = false;
  // The solitary animals share two small batches around the entire plot.
  const bounds = new THREE.Sphere(new THREE.Vector3(0, -4, 0), school ? 0 : 15);
  mesh.boundingSphere = bounds;
  const draw = { mesh, bounds, angles, school, longest: 0, next: 0, updated: NaN };
  if (school && prototype.userData.distanceCount) {
    // Eyes and finlets cover less than a single pixel below this threshold.
    // Trim only that suffix of the index stream. No geometry swaps on zoom.
    const view = new THREE.Vector3();
    const viewport = new THREE.Vector2();
    mesh.onBeforeRender = (renderer, _, camera) => {
      const nearest = -view.copy(bounds.center).applyMatrix4(camera.matrixWorldInverse).z - bounds.radius;
      const magnification = .5 * renderer.getDrawingBufferSize(viewport).y * camera.projectionMatrix.elements[5];
      geometry.setDrawRange(0, nearest * 8 > draw.longest * magnification ? prototype.userData.distanceCount : Infinity);
    };
  }
  scene.add(mesh);
  return draw;
}
