import * as THREE from "three";
import { seededRandom, stableSeed } from "./viewModel";

const columns=1536,rows=15,ranges=48;
const stride=(columns/ranges)*rows*6;

// Each band uses the same 16-bit topology. A second revolution in the
// index stream lets one range straddle north without changing the seam
// vertices, triangulation, or shader inputs.
function shorelineIndices(){
  const indices=new Uint16Array(2*ranges*stride);
  let k=0;
  for(let col=1;col<=columns;col++)for(let row=1;row<=rows;row++){
    const i=col*(rows+1)+row;
    indices[k++]=i-rows-2;indices[k++]=i-1;indices[k++]=i;
    indices[k++]=i;indices[k++]=i-rows-1;indices[k++]=i-rows-2;
  }
  indices.copyWithin(ranges*stride,0,ranges*stride);
  return new THREE.BufferAttribute(indices,1);
}

function trimShoreline(mesh:THREE.Mesh){
  const geometry=mesh.geometry;
  const positions=geometry.getAttribute("position");
  const sectorColumns=columns/ranges;
  const point=new THREE.Vector3();
  const bounds=Array.from({length:ranges},(_,i)=>{
    const box=new THREE.Box3();
    const first=i*sectorColumns*(rows+1);
    // The final column is shared with the next sector. Include the
    // actual vertices on both sides, even in the folded return slopes.
    const end=first+(sectorColumns+1)*(rows+1);
    for(let j=first;j<end;j++)box.expandByPoint(point.fromBufferAttribute(positions,j));
    return box.expandByScalar(.01);
  });
  const local=new THREE.Matrix4(), frustum=new THREE.Frustum();
  mesh.onBeforeRender=(_renderer,_scene,eye)=>{
    local.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse).multiply(mesh.matrixWorld);
    frustum.setFromProjectionMatrix(local);
    // Remove only the longest consecutive span of proven misses. A
    // second visible arc behind an inlet is always retained.
    let first=-1,last=-1,start=0,gap=0;
    for(let i=0;i<ranges;i++){
      if(!frustum.intersectsBox(bounds[i]))continue;
      if(first<0)first=i;
      else if(i-last-1>gap){gap=i-last-1;start=i;}
      last=i;
    }
    if(first<0){geometry.setDrawRange(0,0);return;}
    const wrap=first+ranges-last-1;
    if(wrap>=gap){gap=wrap;start=first;}
    geometry.setDrawRange(start*stride,(ranges-gap)*stride);
  };
}

// Distant scenery only. The islands are outside the interactive play area.
// Several spines, each with its own irregular coastline and talus slope,
// preserve parallax, silhouettes and sky occlusion as the camera rises.
export function outerIslands(region: string, time: "day" | "dawn" | "dusk" | "night", solar: THREE.Vector3,
  polar: boolean, storm: boolean) {
  const rng = seededRandom(stableSeed(region, "high coast"));
  const night = time === "night";
  const gold = time === "dawn" || time === "dusk";
  const blue = new THREE.Color(night ? 0x0c1c32 : gold ? 0x302c47 : 0x1d4051);
  const fog = new THREE.Color(night ? 0x414e68 : gold ? 0xf6a179 : storm ? 0x72909c : 0xa8c5d3);
  const snow = new THREE.Color(night ? 0x516385 : gold ? 0xf7c09e : 0xd0e2ea);
  const coast=new THREE.Group();
  coast.name="outer-islands";
  const index=shorelineIndices();
  const material=coastMaterial(blue,fog,snow,solar,night,gold,polar,storm);
  const { smoothstep, clamp } = THREE.MathUtils;
  const point = new THREE.Vector3();
  const sum = Math.PI * 2;
  for (let band = 0; band < 3; band++) {
    const pos: number[] = [],relief: number[] = [];
    const radius = 142 - 36 * band;
    const hills = Array.from({ length: 22 }, () => [rng() * sum, .04 + rng() * .20, .018 + rng() * .153] as const);
    // The western channel leaves a low notch for the setting sun.
    hills.push([-.54, .23, .135], [-1.65, .2, .103]);
    const phase = rng() * sum;
    for (let col = 0; col <= columns; col++) {
      const angle = (col % columns) * sum / columns;
      let elevation = 0;
      for (const [center, width, peak] of hills) {
        const delta = Math.abs(angle - center);
        const d = Math.min(delta, Math.abs(delta - sum));
        elevation = Math.max(elevation, peak * Math.max(0, 1 - d / (width * 1.5)));
      }
      const variation = Math.cos(angle * 13 + phase) * .012 + Math.sin(angle * 33 + phase) * .007
        + Math.sin(angle * 93 + phase) * .005 + Math.sin(angle * 271 + phase) * .0022
        + Math.sin(angle * 471 - phase * 3) * .0016 + Math.sin(angle * 661 + phase) * .00084;
      const opening = smoothstep(Math.abs(angle - 4.925), .03, .33);
      const top = (elevation + variation) * (1 - .23 * band) * (.17 + .83 * opening) - .005 * band;
      const ridge = Math.sin(angle * 57 + phase) + .55 * Math.sin(angle * 148) + .29 * Math.sin(angle * 329);
      for (let row = 0; row <= rows; row++) {
        const t = row / rows;
        const falloff = Math.min(1, t * 1.25) - Math.max(0, t - .8) * 5.4;
        const r = radius * (1 + .17 * (t - .75) + .045 * Math.sin(angle * 9 + phase) + .014 * ridge);
        const a = angle + .023 * Math.sin(19 * angle + phase) * (1 - t);
        const h = radius * (top * falloff + .004 * Math.sin(85 * a + t * 5) + .003 * ridge - .008);
        point.set(Math.sin(a) * r, h, -Math.cos(a) * r);
        pos.push(point.x, point.y, point.z);
        const exposed = clamp(.37 + .25 * ridge + .20 * Math.cos(a * 28 + phase), .04, .96);
        relief.push(h / radius, exposed, band * .5);
      }
    }
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
    geometry.setAttribute("aRelief",new THREE.Float32BufferAttribute(relief,3));
    geometry.setIndex(index);
    geometry.setDrawRange(0,ranges*stride);
    const ridge=new THREE.Mesh(geometry,material);
    trimShoreline(ridge);
    coast.add(ridge);
  }
  return coast;
}

function coastMaterial(blue:THREE.Color,fog:THREE.Color,snow:THREE.Color,solar:THREE.Vector3,
  night:boolean,gold:boolean,polar:boolean,storm:boolean){
  return new THREE.ShaderMaterial({
    uniforms: {
      uBlue: { value: blue }, uHaze: { value: fog }, uSnow: { value: snow },
      uSun: { value: solar }, uSnowline: { value: polar ? .042 : .126 },
      uWeather: { value: storm ? .37 : 0 }, uGrazing: { value: gold ? 1 : 0 },
      uDay: { value: night ? .19 : 1 },
    },
    vertexShader: `
      attribute vec3 aRelief;
      varying vec3 vRelief, vTerrain;
      void main() {
        vTerrain = position;
        vRelief = aRelief;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 uBlue, uHaze, uSnow, uSun;
      uniform float uSnowline, uWeather, uGrazing, uDay;
      varying vec3 vRelief, vTerrain;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float noise2(vec2 p) {
        vec2 cell = floor(p), t = smoothstep(0.0,1.0,fract(p));
        return mix(mix(hash(cell), hash(cell+vec2(1.,0.)),t.x),
          mix(hash(cell+vec2(0.,1.)),hash(cell+1.0), t.x),t.y);
      }
      void main() {
        float elevation = vRelief.x, nearBand = vRelief.z;
        vec2 radial = normalize(vTerrain.xz);
        vec2 q = vec2(atan(radial.x,-radial.y), elevation);
        float slope = noise2(q*43.0) - .5;
        float gully = noise2(q*vec2(157.,50.) + slope*1.6);
        vec2 grit = q*vec2(408.,161.) + 2.3*gully + slope*3.;
        float talus = noise2(grit) * .67 + noise2(grit*2.43) * .33;
        float ridge = .62 * gully + .38 * talus;
        float facing = dot(radial, uSun.xz);
        float direct = dot(vec2(-radial.y, radial.x),uSun.xz);
        float face = smoothstep(.19,.91,vRelief.y*.62 + .74*ridge + .34*slope + .21*direct);
        float rim = pow(max(.0, facing),5.) * uGrazing;
        float snow = smoothstep(uSnowline - .019, uSnowline + .009,
          elevation + .049 * (ridge-.5) - .027 * slope + .026 * (talus-.5));
        vec3 rock = uBlue * (.41 + .8 * face + .19 * talus);
        rock += uSnow * (.041 + .069 * uGrazing) * uDay * face * face;
        rock = mix(rock, uSnow * (.16 + .57 * face), snow * (.54 + .36 * ridge));
        // Each ridge catches warm light while the intervening valleys
        // disappear into the cooler band of mist above the sea.
        float valley = exp(-max(.0,elevation) * 45.);
        float haze = .48 - .365*nearBand + uWeather + .27*valley + .13*rim;
        haze += (.032 + valley * .068) * (noise2(q*vec2(28.,281.))-.5);
        vec3 air = mix(uHaze, uSnow, .52 * rim);
        vec3 terrain = mix(rock, air, clamp(haze,.02,.93));
        gl_FragColor = vec4(terrain,1.0);
        #include <colorspace_fragment>
      }`,
    fog: false, side: THREE.DoubleSide, toneMapped: false,
  });
}
