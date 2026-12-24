import * as THREE from "three";
import { seededRandom } from "./viewModel";

export const PACK_ICE_LIMITS = { groups: 15, vertices: 7500, triangles: 15000 } as const;

const tau = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;

/**
 * One indexed draw for the entire ice field. Glacial arches are lofted
 * through a series of closed cross-sections. Their openings go all the
 * way through the ice so the sea, weather and distant coast can be seen
 * from either side. Table ice and broken floes use polygonal rings.
 */
export function createPackIce(seed: number, count: number, sun: THREE.Vector3, night: boolean) {
  const random = seededRandom(seed);
  const positions: number[] = [];
  const surface: number[] = [];
  const index: number[] = [];
  const groups = Number.isFinite(count) ? clamp(Math.floor(count), 0, PACK_ICE_LIMITS.groups) : 0;

  function point(x: number, y: number, z: number, snow: number, skylight: number, ridge: number) {
    const id = positions.length / 3;
    positions.push(x, y, z);
    surface.push(snow, skylight, ridge);
    return id;
  }
  function stitch(a: number, b: number, sides: number) {
    for (let j = 0; j < sides; j++) {
      const next = (j + 1) % sides;
      index.push(a + j, b + j, a + next, a + next, b + j, b + next);
    }
  }

  // A calved berg. Successive ice beds step back at the wave-cut ledge.
  // The channel in the middle follows a rounded, offset tunnel profile.
  function arch(x: number, z: number, bearing: number, width: number, height: number) {
    const right = Math.cos(bearing), front = Math.sin(bearing);
    const depth = width * (.30 + .09 * random());
    const off = -.21 + random() * .23;
    const phase = random() * tau;
    const n = 43, sides = 15;
    let previous = -1;
    for (let j = 0; j <= n; j++) {
      const u = 2 * j / n - 1;
      const q = (u - off) / .33;
      const archLift = Math.sqrt(Math.max(0, 1 - q * q));
      const bottom = archLift > 0 ? height * (.50 * archLift + .038 * Math.sin(q * 8 + phase)) : -.91;
      const shoulder = Math.max(0, 1 - Math.abs(u - .44) * 1.85);
      const cut = .15 * Math.max(0, Math.sin(u * 22 + phase)) ** 9;
      const heightScale = .74 - .51 * u * u + .45 * shoulder + .13 * Math.sin(u * 8 + phase) - cut;
      const top = Math.max(bottom + .17 * height, height * (heightScale + .095 * random()));
      const edge = .71 + .24 * Math.sin(u * 4 + phase) + .17 * random();
      const thickness = depth * (.95 - .58 * u * u);
      const ridge = random();
      const offset = positions.length / 3;
      function section(d: number, lift: number, cap: number, ambient: number) {
        const w = u * width + lift * .23 * Math.sin(phase + u * 3.4);
        const f = thickness * d;
        point(x + w * right - f * front, bottom + (top - bottom) * lift, z + w * front + f * right,
          cap, ambient, ridge);
      }
      const rim = 1 - .59 * Math.sqrt(archLift);
      section(edge * .95, 0, 0, rim * .50);
      section(edge * 1.16, .15, .05, rim * .76);
      section(edge * .91, .26, 0, rim * .70);
      section(edge, .46 + .11 * ridge, .08 * ridge, .84);
      section(edge * (.86 + .15 * ridge), .64 + .11 * ridge, .13 + .28 * ridge, .93);
      section(edge * .69, .81 + .086 * ridge, .96, 1);
      section(.14, 1, 1, 1);
      section(-.27, .86 + .13 * random(), 1, 1);
      section(-.62, .78, .9, .84);
      section(-.79, .73, .19, .73);
      section(-.82, .36, .01, .71);
      section(-.92, .18, .09, .55);
      section(-.76, 0, 0, rim * .40);
      section(-.34, .04, 0, .10);
      section(.31, .02, 0, .17);
      if (previous >= 0) stitch(previous, offset, sides);
      if (j === 0 || j === n) {
        const center = point(x + u * width * right, (bottom + top) * .5, z + u * width * front, .15, .78, ridge);
        for (let i = 0; i < sides; i++) {
          const a = offset + i, b = offset + (i + 1) % sides;
          if (j === n) index.push(center, b, a);
          else index.push(center, a, b);
        }
      }
      previous = offset;
    }
  }

  function slab(x: number, z: number, width: number, height: number, large: boolean) {
    const phase = random() * tau, yaw = random() * tau;
    const depth = width * (.43 + .37 * random());
    const sides = large ? 36 : width > 1 ? 12 : 7;
    const rings = large ? 8 : 5;
    const ridgeDir = random() * tau;
    const tabular = random() < .44;
    const offset = positions.length / 3;
    const vertex = Array.from({length: sides}, (_, i) => {
      const angle = i / sides * tau;
      const radius = .83 + .15 * random() + .095 * Math.sin(angle * 3 + phase) + .049 * Math.cos(angle * 5 - phase);
      const a = width * radius * Math.cos(angle), b = -depth * radius * Math.sin(angle);
      const face = Math.max(0, Math.cos(angle - ridgeDir));
      const lift = large && !tabular
        ? .34 + .52 * face + .087 * Math.sin(angle * 6 + phase) + .15 * random()
        : .77 + .10 * Math.sin(angle + phase) + .09 * random();
      return {
        dx: a * Math.cos(yaw) + b * Math.sin(yaw), dz: b * Math.cos(yaw) - a * Math.sin(yaw),
        top: height * lift, wall: .76 + random() * .18, ridge: random(),
      };
    });
    for (let ring = 0; ring < rings; ring++) {
      const stage = large ? ring : [0, 1, 4, 5, 7][ring];
      for (const v of vertex) {
        const top = v.top;
        const radius = [1.06, 1, .92, .98, v.wall, v.wall * .89, .54, .24][stage];
        const y = [-.89, top * .13, top * .25, top * .41, top * .84, top,
          top * (.87 + .24 * v.ridge), top * .23 + .77 * height][stage];
        const cap = [0, 0, .05, .16, .14, .92, 1, 1][stage];
        const sky = [.15, .71, .63, .87, .83, .96, .92, 1][stage];
        point(x + v.dx * radius, y, z + v.dz * radius, cap, sky, v.ridge);
      }
      if (ring) stitch(offset + ring * sides, offset + (ring - 1) * sides, sides);
    }
    const center = point(x, height, z, 1, 1, .73);
    const ridge = offset + (rings - 1) * sides;
    const keel = point(x, -.93, z, 0, .12, .15);
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides;
      index.push(ridge + i, ridge + next, center, offset + next, offset + i, keel);
    }
  }

  // The central navigable area and the wildlife platforms stay clear.
  // The arch is visible from the initial northwest surface camera.
  for (let i = 0; i < groups; i++) {
    const angle = -1.13 + tau * i / groups + (random() - .5) * .089;
    const large = i % 3 === 0 || i === 2;
    const distance = i === 0 ? 41 : (large ? 44 : 29) + 14 * random();
    const x = Math.sin(angle) * distance, z = -Math.cos(angle) * distance;
    const width = large ? 5.4 + random() * 2.4 : 1.3 + 2.05 * random();
    if (i === 0) arch(x, z, angle + .04, 7.4, 5.72);
    else slab(x, z, width, large ? 2.2 + random() * 3.5 : .23 + random() * .42, large);
    const pieces = large ? 7 : 3;
    for (let j = 0; j < pieces; j++) {
      const offset = width * (1.1 + 1.02 * random());
      const bearing = angle + j * 2.4 + random() * .73;
      const size = width * (.035 + .17 * random());
      slab(x + Math.cos(bearing) * offset, z + Math.sin(bearing) * offset, size,
        Math.min(.41, size * (.46 + .25 * random())), false);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("aSurface", new THREE.Float32BufferAttribute(surface, 3));
  geometry.setIndex(index);
  const light = sun.clone();
  light.y = Math.max(.33, light.y);
  light.normalize();
  const material = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uLight: {value: light},
      uNight: {value: night ? 1 : 0},
      uWhite: {value: new THREE.Color(night ? 0xaed7f4 : 0xf7ffff)},
      uBlue: {value: new THREE.Color(night ? 0x142f61 : 0x145286)},
      uGreen: {value: new THREE.Color(night ? 0x0a9cbb : 0x3fd5ed)},
    }]),
    vertexShader: `
      #include <fog_pars_vertex>
      attribute vec3 aSurface;
      varying vec3 vSurface, vIce;
      void main(){
        vSurface = aSurface;
        vIce = position;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      #include <fog_pars_fragment>
      varying vec3 vSurface, vIce;
      uniform vec3 uLight, uWhite, uBlue, uGreen;
      uniform float uNight;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float slip(vec2 p) {
        vec2 cell = floor(p), f = smoothstep(0.0,1.0,fract(p));
        return mix(mix(hash(cell), hash(cell+vec2(1.,0.)),f.x),
          mix(hash(cell+vec2(0.,1.)),hash(cell+1.),f.x), f.y);
      }
      void main() {
        vec3 n = normalize(cross(dFdx(vIce), dFdy(vIce)));
        vec3 eye = normalize(cameraPosition - vIce);
        vec2 shelf = vec2(vIce.x - .94 * vIce.z, vIce.y + .18 * vIce.z);
        float fold = slip(shelf*vec2(1.49, .52) + .139 * vIce.zy);
        float shear = slip(shelf*vec2(3.73,.93) + .92 * fold + vIce.zx*.43);
        float fine = slip(shelf*vec2(11.1,5.7) + shear);
        float fill = .44 * fold + .36 * shear + .20 * fine;
        float crack = smoothstep(.54,.87,shear) * smoothstep(.39,.67,fold+.18*fine);
        float silt = slip(vec2(shelf.x*1.1, shelf.y*8.0 + 1.9*fold + shear));
        float snow = smoothstep(.22,.86,vSurface.x + (fill-.5)*.84 + .16 * n.y);
        float skylight = clamp(vSurface.y * (.8 + .22 * vSurface.z) + .29 * (fill-.5), .02,1.0);
        float diffuse = max(0.,dot(n,uLight));
        float rim = pow(1.0 - clamp(dot(n,eye),0.,1.),3.);
        float wash = 1.0-smoothstep(.0,.96, vIce.y + (fine-.5)*.28);
        vec3 ice = mix(uBlue, uGreen, clamp(.16+.39*fill+.52*wash-.33*crack,0.,1.));
        float glint = pow(max(0., dot(n,normalize(uLight+eye))), 23.);
        ice = mix(ice,uWhite,.012 + .085 * silt + .29 * diffuse + .17 * rim);
        vec3 surface = mix(ice,uWhite,snow);
        float reveal = .38 + .35 * diffuse + .18 * max(0.,n.y) + .22 * fill;
        vec3 light = surface * reveal * (.33 + .74 * skylight) * (1.0 - .17 * uNight);
        float through = max(0.,dot(-n,uLight)) * (.14 + .24 * fill);
        light += uGreen * (.058 + .41 * wash + through) * skylight + uWhite * glint * .16;
        light *= (1.0 - .49 * crack * (1.0 - snow)) * (1.0 - .29 * wash);
        // The shadow beneath the overhang stays blue even in a clear sky.
        light = mix(uBlue*.24, light, smoothstep(.03,.59,skylight));
        gl_FragColor = vec4(light,1.0);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
    fog: true, side: THREE.DoubleSide, toneMapped: false,
  });
  const ice = new THREE.Mesh(geometry, material);
  ice.name = "glacial-slabs-and-fragments";
  return ice;
}
