import * as THREE from "three";
import { seededRandom } from "./viewModel";

/**
 * The penguin and seal rigs stand on the original inscribed octagon.
 * All raised detail is outboard of that footprint. Even the little
 * detached chips share its one opaque draw, depth pass and fog.
 */
export function sculptWildlifeFloe(topRadius: number, seed: number, scene: THREE.Scene) {
  const random = seededRandom(seed);
  const r = topRadius * Math.cos(Math.PI / 8);
  const shell = new THREE.CylinderGeometry(topRadius, topRadius * 1.04, 0.24, 8);
  const p: number[] = [],
    data: number[] = [],
    triangles: number[] = [];
  function point(x: number, y: number, z: number, crust: number, frost: number, light: number) {
    p.push(x, y, z);
    data.push(crust, frost, light);
    return p.length / 3 - 1;
  }
  function connect(a: number, b: number, n: number) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      triangles.push(a + i, b + i, b + j, a + i, b + j, a + j);
    }
  }
  const tau = Math.PI * 2;
  const n = 96;
  const center = point(0, 0.12, 0, 1, 0.6, 1);
  const stations = Array.from({ length: n }, (_, i) => {
    const a = (tau * i) / n;
    const fracture = 0.5 + 0.26 * Math.sin(5 * a) + 0.18 * Math.cos(9 * a) + 0.06 * Math.sin(17 * a);
    // The corners land on the vertices of the exact eight-sided core.
    const base = r / Math.cos((a % (tau / 8)) - tau / 16);
    const reach = 0.066 + 0.31 * fracture + 0.13 * random();
    return { x: Math.sin(a), z: Math.cos(a), base, reach, rise: 0.008 + Math.pow(random(), 3) * 0.114 * fracture, cut: random() };
  });
  const rings = 6;
  for (let k = 0; k < rings; k++) {
    const start = p.length / 3;
    stations.forEach(({ x, z, base, reach, rise, cut }, i) => {
      const distance = base + reach * [0, 0.35, 0.76, 0.96, 1.03, 1.09][k];
      const y = [0.12, 0.12 + rise * 0.35, 0.12 + rise, 0.054 + cut * 0.047, -0.008 - 0.034 * cut, -0.12][k];
      point(x * distance, y, z * distance, [1, 0.99, 0.8, 0.32, 0.11, 0.02][k], cut, [1, 0.94, 1, 0.9, 0.74, 0.44][k]);
      if (k === 0) triangles.push(center, start + i, start + ((i + 1) % n));
    });
    if (k) connect(start - n, start, n);
  }
  const base = p.length / 3 - n;
  const keel = point(0, -0.12, 0, 0, 0, 0.18);
  for (let i = 0; i < n; i++) triangles.push(base + ((i + 1) % n), base + i, keel);

  // Broken crowns of angular brash collect along the lip. Smaller floes
  // protrude from the water beyond it and are partly hidden by each wave.
  for (let j = 0; j < 66; j++) {
    const slot = stations[Math.floor(n * random())];
    const outside = j % 3 === 0;
    const distance = slot.base + slot.reach * (outside ? 1.36 : 0.82) + (outside ? 0.73 * random() : 0);
    const x = slot.x * distance,
      z = slot.z * distance;
    const width = Math.min((distance - r) * 0.82, (outside ? 0.29 : 0.18) * (0.36 + 0.64 * random()));
    const height = outside ? 0.011 + random() * 0.043 : 0.121 + width * 0.38 * random();
    const m = 5 + Math.floor(random() * 3);
    const start = p.length / 3;
    const phase = random() * tau;
    for (let k = 0; k < 2; k++) {
      for (let i = 0; i < m; i++) {
        const a = phase + (tau * i) / m;
        const extent = width * (0.76 + random() * 0.35) * (k ? 0.7 : 1);
        const y = k ? height + random() * width * 0.17 : outside ? -0.12 : 0.032;
        point(x + Math.sin(a) * extent, y, z + Math.cos(a) * extent * 0.65, k ? 0.83 : 0.19, random(), k ? 0.99 : 0.55);
      }
    }
    connect(start + m, start, m);
    const peak = point(x, height + width * 0.38, z, 1, 0.94, 1);
    for (let i = 0; i < m; i++) triangles.push(peak, start + m + i, start + m + ((i + 1) % m));
  }
  shell.clearGroups();
  shell.deleteAttribute("normal");
  shell.deleteAttribute("uv");
  shell.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  shell.setAttribute("stratum", new THREE.Float32BufferAttribute(data, 3));
  shell.setIndex(triangles);
  const sun = scene.children.find((part): part is THREE.DirectionalLight => part instanceof THREE.DirectionalLight);
  const direction = sun?.position.clone().normalize() ?? new THREE.Vector3(0.36, 0.87, 0.32).normalize();
  const daylight = THREE.MathUtils.clamp((sun?.intensity ?? 2.5) * 0.4, 0.11, 1);
  const material = new THREE.ShaderMaterial({
    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uSun: { value: direction },
        uSeed: { value: random() * 35 },
        uDay: { value: daylight },
        uRadius: { value: r },
      },
    ]),
    vertexShader: `
      #include <fog_pars_vertex>
      attribute vec3 stratum;
      varying vec3 vSurface,vLocal,vWorld;
      void main(){
        vSurface=stratum;
        vLocal=position;
        vWorld=(modelMatrix*vec4(position,1.)).xyz;
        vec4 mvPosition = viewMatrix * vec4(vWorld,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      #include <fog_pars_fragment>
      varying vec3 vSurface,vLocal,vWorld;
      uniform vec3 uSun;
      uniform float uSeed,uDay,uRadius;
      float hash(vec2 p) {
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float granules(vec2 p) {
        vec2 cell=floor(p), f=smoothstep(0.,1.,fract(p));
        return mix(mix(hash(cell),hash(cell+vec2(1.,0.)),f.x),
                   mix(hash(cell+vec2(0.,1.)),hash(cell+1.),f.x),f.y);
      }
      void main() {
        vec3 eye=normalize(cameraPosition-vWorld);
        vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
        vec2 p=vLocal.xz+vLocal.y*vec2(.43,.82)+uSeed;
        float edge=smoothstep(uRadius*.63,uRadius+.31,length(vLocal.xz));
        vec2 grain=vec2(p.x+.29*p.y,p.y-.29*p.x);
        float pool=granules(grain*vec2(.86,1.34));
        float rise=granules(grain*vec2(1.2,4.6)+pool*1.2);
        float wind=granules(grain*vec2(3.6,14.1)+rise*.85);
        float dust=granules(p*53.+wind);
        float ice=.54*pool+.26*rise+.14*wind+.06*dust;
        float snow=smoothstep(.33,.8,ice+.088*edge)*vSurface.x;
        // A pair of faults at different angles, distorted by local crystal
        // structure. Fade the hairline seams at their subpixel limit.
        vec2 warped=grain+.068*vec2(wind,rise)+.009*dust;
        float seam=abs(fract(dot(warped,vec2(.47,.66))+pool*.54+.5)-.5);
        float fork=abs(fract(dot(warped,vec2(-.96,.26))+rise*.26+.5)-.5);
        float px=max(.001,length(fwidth(p)));
        float narrow=1.-smoothstep(.005,.032,px);
        float fissure=(1.-smoothstep(.0,.004+px,seam))*smoothstep(.24,.59,rise);
        float branch=(1.-smoothstep(.0,.008+px,fork))*(1.-smoothstep(.0,.39,seam));
        float brightLip=(1.-smoothstep(.0,.014+px,abs(seam-.014)))*smoothstep(.24,.59,rise);
        vec3 deep=mix(vec3(.047,.27,.42),vec3(.13,.54,.68),vSurface.y);
        vec3 glaze=mix(deep,vec3(.52,.81,.93),clamp(ice*1.24+.16,0.,1.));
        glaze=mix(deep,glaze,vSurface.x);
        glaze+=vec3(.037,.085,.107)*wind+vec3(.03,.053,.076)*(dust-.5);
        vec3 snowcap=vec3(.837,.921,.97)+.12*(dust-.5);
        vec3 color=mix(glaze,snowcap,snow);
        color+=vec3(.12,.123,.105)*brightLip*narrow;
        color=mix(color,deep,(.45*fissure+.27*branch)*narrow);
        float diffuse=max(0.,dot(n,uSun));
        float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);
        // Resolve individual crystals at animal height. Gradually filter
        // them out below a pixel so tracking shots do not shimmer.
        vec2 crystalCell = grain*1320.;
        float frost = hash(floor(crystalCell));
        float facet = 1.-smoothstep(.07,.4,length(fract(crystalCell)-.5));
        float clarity = 1.-smoothstep(.18,.78,length(fwidth(crystalCell)));
        color += (frost-.5)*.026*clarity;
        vec3 crystal=normalize(n+vec3(wind-.5,0.,dust-.5)*.48);
        float glitter=pow(max(0.,dot(crystal,normalize(uSun+eye))),27.);
        float flake=smoothstep(.94,.99,frost)*smoothstep(.52,.77,dust)*narrow*facet*clarity;
        color*=vSurface.z*(.82+.17*diffuse+.12*rim);
        color+=vec3(.20,.22,.23)*(glitter*.48+flake*.89);
        color*=mix(vec3(.019,.085,.19),vec3(1.),uDay);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
  return new THREE.Mesh(shell, material);
}
