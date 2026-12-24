import * as THREE from "three";

// Ground contact must survive a low grazing sun, or a shadow camera that
// has followed the player's ship away from the ice.
const contactPrints = new WeakMap<THREE.Scene, THREE.Mesh>();
export function makeFloeShade(scene: THREE.Scene) {
  let template = contactPrints.get(scene);
  if (!template) {
    const geometry = new THREE.CircleGeometry(1, 18).rotateX(-Math.PI / 2);
    const paint = new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count * 4), 4);
    for (let i = 0; i < paint.count; i++) paint.setXYZW(i, 0.017, 0.049, 0.096, i ? 0 : 0.64);
    geometry.setAttribute("color", paint);
    geometry.userData.fleetPart = true;
    const material = new THREE.MeshBasicMaterial({ transparent: true, vertexColors: true, depthWrite: false });
    template = new THREE.Mesh(geometry, material);
    template.name = "wildlife-contact-shadow";
    template.userData.dreamEmissionExcluded = true;
    contactPrints.set(scene, template);
  }
  return template.clone();
}

// The sprites share a local frame with the animal. This keeps them attached
// to the moving swell, including a sea event applied after wildlife updates.
export function makeSeaSpray() {
  const geometry = new THREE.BufferGeometry();
  const count = 70;
  const position = new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const spray = new THREE.BufferAttribute(new Float32Array(count * 2), 2).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("position", position);
  geometry.setAttribute("spray", spray);
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 5);
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      attribute vec2 spray;
      varying float strength;
      void main(){
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        float diameter = spray.x * projectionMatrix[1][1] * length(modelMatrix[0].xyz) / max(gl_Position.w, .05);
        gl_PointSize = clamp(diameter,1.,56.);
        strength = spray.y * smoothstep(.2,1.25,diameter);
      }
    `,
    fragmentShader: `
      varying float strength;
      void main() {
        vec2 q = gl_PointCoord * 2. - 1.;
        float soft = max(0.,1.-dot(q,q));
        gl_FragColor=vec4(.75,.94,1.,soft*soft*strength);
        #include <colorspace_fragment>
      }
    `,
  });
  const mist = new THREE.Points(geometry, material);
  mist.name = "wildlife-breath-and-spray";
  mist.visible = false;
  mist.userData.dreamEmissionExcluded = true;
  return {
    mist,
    // Age is local to the exhale or the water crossing. Offsets are in
    // model units, with a gust pushing the finer mist astern.
    emit(age: number, blow: boolean, x: number, y: number, scale: number) {
      mist.visible = age > 0 && age < 1;
      if (!mist.visible) return;
      let drawn = 0;
      for (let i = 0; i < count; i++) {
        const t = (age - ((blow ? 0.49 : 0.22) * i) / count) / (blow ? 0.51 : 0.78);
        if (t < 0 || t > 1) continue;
        const a = i * 2.39996323;
        const w = (i * 0.381966 + 0.42) % 1;
        const fine = i % 3 === 0;
        const reach = (0.1 + 0.9 * w) * t * (blow ? 1.28 : 1.87);
        const height = blow ? Math.sin(t * Math.PI * 0.68) * (1.21 + 1.15 * w) : 4 * t * (1 - t) * (0.23 + 0.74 * w);
        const drift = blow ? 1.04 * t * t : 0.77 * t;
        position.setXYZ(drawn, x + scale * (Math.cos(a) * reach - drift), y + scale * height, scale * Math.sin(a) * reach);
        const size = blow && !fine ? 134 + 182 * t : fine ? 19 : 46;
        const opacity = (blow && !fine ? 0.31 : 0.92) * Math.min(1, t * 11) * (1 - t * t);
        spray.setXY(drawn++, size * scale, opacity);
      }
      geometry.setDrawRange(0, drawn);
      position.needsUpdate = spray.needsUpdate = true;
    },
  };
}

// The two shoulders displace water into thin, broken eddies. All surface
// swimmers in a scene share one indexed strip and one instanced color pass.
// A flat strip's unused local Y scale carries each swimmer's immersion.
const surfacePrints = new WeakMap<THREE.Scene, THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>>();
export function makeSurfacePrint(scene: THREE.Scene) {
  const existing = surfacePrints.get(scene);
  if (existing) return existing.clone();
  const geometry = new THREE.BufferGeometry();
  const positions: number[] = [], strokes: number[] = [], indices: number[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const start = positions.length / 3;
      const width = 0.029 + 0.163 * Math.sqrt(t) + 0.089 * t;
      for (const edge of [-1, 1]) {
        positions.push(0.37 - t * 1.27, 0, side * (width + edge * (0.022 + 0.053 * t)));
        strokes.push(t, edge, side);
      }
      if (i) indices.push(start - 2, start - 1, start, start, start - 1, start + 1);
    }
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("stroke", new THREE.Float32BufferAttribute(strokes, 3));
  geometry.setIndex(indices);
  geometry.userData.fleetPart = true;
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { clock: { value: 0 } },
    vertexShader: `
      attribute vec3 stroke;
      varying vec3 v;
      varying float strength;
      uniform float clock;
      void main(){
        #ifdef USE_INSTANCING
          mat4 local = instanceMatrix;
        #else
          mat4 local = modelMatrix;
        #endif
        float phase = clock * 1.74 + 78.3 * length(local[0].xyz) + stroke.z;
        v = vec3(stroke.xy, phase);
        strength = length(local[1].xyz) / length(local[0].xyz);
        vec3 p = position;
        p.z += stroke.z * .011 * sin(17. * stroke.x - phase);
        gl_Position = projectionMatrix * viewMatrix * local * vec4(p,1.);
      }`,
    fragmentShader: `
      varying vec3 v;
      varying float strength;
      void main(){
        float age = v.x;
        float wave = age * 18. - v.z;
        float curl = .23 * sin(wave) + .09 * sin(wave * 3.4);
        float d = abs(v.y - curl);
        float crest = 1. - smoothstep(.08,.36,d);
        float ghost = 1. - smoothstep(.04,.21,abs(v.y - .59 - curl*.5));
        float shimmer = smoothstep(.06,.95,.47 + .31 * sin(wave*1.77) + .29 * sin(wave*5.8+v.y*4.));
        float alpha = strength * smoothstep(0.,.17,age) * (1.-smoothstep(.21,1.,age));
        alpha *= .38 * shimmer * (crest + ghost*.53) + .079 * max(0.,1.-d);
        gl_FragColor=vec4(.69,.96,1.,alpha);
        #include <colorspace_fragment>
      }`,
  });
  material.forceSinglePass = true;
  const print = new THREE.Mesh(geometry, material);
  print.name = "wildlife-surface-eddies";
  print.userData.dreamEmissionExcluded = true;
  print.renderOrder = 2;
  surfacePrints.set(scene, print);
  return print;
}
