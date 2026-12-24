import * as THREE from "three";
import type { FormationEffectSample, FormationEffectUnit } from "./formationEffects";

// Sea trials display dye only. One compact, recyclable pool for the complete
// squadron. Each plume follows its own aircraft's path in the moving frame.
const count = 64;
const interval = .024;
const palette = [0xfff1d6, 0x9ae8ee, 0xffc580, 0x39b3e8, 0xff734d];

export function displaySmoke(group: THREE.Group, aircraft: FormationEffectUnit[]) {
  const geometry = new THREE.BufferGeometry();
  const pos = new THREE.BufferAttribute(new Float32Array(aircraft.length * count * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const colors = new THREE.BufferAttribute(new Float32Array(aircraft.length * count * 3), 3);
  const age = new THREE.BufferAttribute(new Float32Array(aircraft.length * count).fill(1), 1).setUsage(THREE.DynamicDrawUsage);
  const born = new Float64Array(age.count).fill(-Infinity);
  const anchor = new THREE.Vector3();
  geometry.setAttribute("position", pos);
  geometry.setAttribute("color", colors);
  geometry.setAttribute("age", age);
  const squad = aircraft.map((unit, i) => {
    const hue = new THREE.Color(palette[i % palette.length]);
    for (let j = 0; j < count; j++) hue.toArray(colors.array, (i * count + j) * 3);
    return { unit, offset: i * count, index: 0, next: -Infinity };
  });
  const material = new THREE.ShaderMaterial({
    vertexColors: true, transparent: true, depthWrite: false,
    uniforms: { pixelHeight: { value: 1 } },
    vertexShader: `
      uniform float pixelHeight;
      attribute float age;
      varying float fade;
      varying vec3 tint;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * view;
        float diameter = .27 + .55*age;
        gl_PointSize = clamp(.5 * diameter * projectionMatrix[1][1] * pixelHeight / max(.1,-view.z), 1., 95.);
        fade = pow(max(0.,1. - age), 1.67);
        tint = color;
      }`,
    fragmentShader: `
      varying float fade;
      varying vec3 tint;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float alpha = (1. - smoothstep(.06, 1., dot(p,p))) * fade * .37;
        if(alpha < .005) discard;
        gl_FragColor = vec4(tint, alpha);
        #include <colorspace_fragment>
      }`,
  });
  const points = new THREE.Points(geometry, material);
  points.name = "sea-trial-display-smoke";
  points.userData.dreamEmissionExcluded = true;
  points.frustumCulled = false;
  points.visible = false;
  const viewport = new THREE.Vector4();
  points.onBeforeRender = renderer => { material.uniforms.pixelHeight.value = renderer.getCurrentViewport(viewport).w; };
  group.add(points);
  let last = -Infinity;
  return (elapsed: number, reduced: boolean, samples: ReadonlyMap<string, FormationEffectSample>) => {
    const dt = elapsed - last;
    last = elapsed;
    const wasVisible = points.visible;
    points.visible = !reduced && aircraft[0].group.visible && Number.isFinite(elapsed);
    if (!points.visible) return;
    if (!wasVisible || !(dt >= 0 && dt < .3)) {
      born.fill(-Infinity);
      for (const item of squad) item.next = -Infinity;
    }
    for (const item of squad) {
      const { unit, offset } = item;
      const sample = samples.get(unit.key);
      const displacement = Number.isFinite(dt) ? dt * (sample?.advance ?? 0) : 0;
      for (let i = offset; i < offset + count; i++) {
        const life = Math.min(1, (elapsed - born[i]) / (interval * count));
        age.setX(i, life);
        if (life < 1) pos.setXYZ(i, pos.getX(i) - displacement, pos.getY(i) + dt * life * .19, pos.getZ(i) + dt * life * .11);
      }
      if (elapsed < item.next || !sample?.moving || !unit.group.visible || unit.group.userData.atDeck) continue;
      anchor.set(-.72, .02, 0).multiply(unit.group.scale).applyQuaternion(unit.group.quaternion).add(unit.group.position);
      const i = offset + item.index;
      born[i] = elapsed;
      pos.setXYZ(i, anchor.x, anchor.y, anchor.z);
      age.setX(i, 0);
      item.index = (item.index + 1) % count;
      item.next = Math.max(item.next + interval, elapsed + .001);
    }
    pos.needsUpdate = age.needsUpdate = true;
  };
}
