import * as THREE from "three";

// One indexed draw per animated joint, including all eyes, markings, feathers
// and flippers attached to that section. Sections are oriented along a local
// x, y or z axis, with variable pivot, cross-section, and countershading.
type Section = [number, number, number, number, number];
type Stroke = [number, number, number, number];
type Coat = number | ((t: number, vertical: number, lateral: number) => number);

export function sculpt() {
  const position: number[] = [],
    color: number[] = [],
    index: number[] = [];
  const blinks: [number, number, number][] = [];
  const swatch = new THREE.Color();
  const skin = (axis: "x" | "y" | "z", rings: Section[], coat: Coat, segments = 10) => {
    const first = position.length / 3;
    // Only Y swaps the circular axes. Reversing Z as well inverts every
    // wing and fluke, so the lower skin shows through the upper one.
    const reverse = rings[0][0] > rings[rings.length - 1][0] !== (axis === "y");
    for (let k = 0; k < rings.length; k++) {
      const [t, u, v, a, b] = rings[k];
      for (let i = 0; i < segments; i++) {
        const angle = (2 * Math.PI * i) / segments;
        const f = Math.cos(angle),
          g = Math.sin(angle);
        const left = u + a * f,
          right = v + b * g;
        if (axis === "x") position.push(t, left, right);
        if (axis === "y") position.push(left, t, right);
        if (axis === "z") position.push(left, right, t);
        swatch.setHex(typeof coat === "function" ? coat(t, f, g) : coat);
        const occ = 0.94 + 0.06 * (axis === "x" ? f : axis === "z" ? g : 0);
        color.push(swatch.r * occ, swatch.g * occ, swatch.b * occ);
        if (!k) continue;
        const a0 = first + (k - 1) * segments + i;
        const a1 = first + (k - 1) * segments + ((i + 1) % segments);
        const b0 = a0 + segments,
          b1 = a1 + segments;
        if (reverse) index.push(a1, a0, b0, a1, b0, b1);
        else index.push(a0, a1, b0, a1, b1, b0);
      }
    }
    const last = first + segments * (rings.length - 1);
    for (let i = 1; i < segments - 1; i++) {
      if (reverse) index.push(first, first + i, first + i + 1, last, last + i + 1, last + i);
      else index.push(first, first + i + 1, first + i, last, last + i, last + i + 1);
    }
  };
  const oval = (x: number, y: number, z: number, l: number, h: number, w: number, coat: Coat, segments = 8) => {
    const rings: Section[] = [-1, -0.735, 0, 0.735, 1].map((t) => {
      const r = Math.max(0.04, Math.sqrt(1 - t * t));
      return [x + t * l, y, z, r * h, r * w];
    });
    skin("x", rings, coat, segments);
  };
  const eye = (x: number, y: number, z: number, size: number, side: number) => {
    const start = position.length / 3;
    oval(x, y, z, size * 1.03, size, size * 0.55, (_, f) => (f < -0.34 ? 0x583856 : 0x101734), 10);
    oval(x + size * 0.31, y + size * 0.27, z + side * size * 0.496, size * 0.346, size * 0.321, size * 0.155, 0xfff7da, 7);
    blinks.push([start, position.length / 3, y]);
  };
  const profile = (sections: Stroke[], coat: Coat, segments = 12) => {
    skin(
      "x",
      sections.map(([x, y, h, w]) => [x, y, 0, h, w]),
      coat,
      segments,
    );
  };
  // Each scute shares its outer perimeter with its neighbors. Interpolate
  // inside the parameter domain of the curved carapace to follow its slope.
  const carapace = () => {
    const point = (x: number, z: number, lift: number, paint: number) => {
      const y = 0.031 + 0.292 * Math.sqrt(Math.max(0, 1 - x * x - z * z));
      position.push(-0.05 + x * 0.741, y + lift, z * 0.543 * (1 + 0.1 * x));
      swatch.setHex(paint);
      color.push(swatch.r, swatch.g, swatch.b);
    };
    const tile = (inner: number, outer: number, start: number, end: number, paint: number) => {
      const a = (start + end) * 0.5;
      const mid = (inner + outer) * 0.5;
      const centerX = mid * Math.cos(a),
        centerZ = mid * Math.sin(a);
      const first = position.length / 3;
      // Equal sampling on both sides of each seam prevents T-junctions.
      const n = outer === 1 ? 2 : 4;
      const stride = n + 4;
      for (let band = 0; band < 3; band++) {
        const w = [1, 0.88, 0.62][band];
        for (let i = 0; i < stride; i++) {
          const t = i <= n ? end - ((end - start) * i) / n : start + (end - start) * (i - n - 1) * 0.5;
          const r = i <= n ? outer : inner;
          const x = (1 - w) * centerX + w * Math.cos(t) * r;
          const z = (1 - w) * centerZ + w * Math.sin(t) * r;
          point(x, z, [0, 0.002, 0.006][band], band === 2 && i < 2 ? 0xf6ae52 : paint);
          if (band) {
            const j = first + stride * (band - 1) + i,
              k = i < stride - 1 ? j + 1 : j - stride + 1;
            index.push(j, k, j + stride, j + stride, k, k + stride);
          }
        }
      }
      point(centerX, centerZ, 0.008, paint);
      for (let i = 0; i < stride; i++) index.push(first + 2 * stride + i, first + 2 * stride + ((i + 1) % stride), first + 3 * stride);
    };
    for (let band = 0; band < 3; band++) {
      const count = [6, 12, 24][band];
      const delta = (2 * Math.PI) / count;
      for (let i = 0; i < count; i++) {
        const paint = band === 2 ? (i % 2 ? 0xd98344 : 0xf9bd61) : i % 3 === 0 ? 0xa64e3f : i % 3 === 1 ? 0xe68a40 : 0xc5603c;
        tile([0.025, 0.42, 0.832][band], [0.42, 0.832, 1][band], i * delta, (i + 1) * delta, paint);
      }
    }
    oval(-0.05, 0.318, 0, 0.052, 0.019, 0.04, 0xf9b25f);
  };
  const geometry = () => {
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
    // Keep precise positions for grounding. Normalized 16-bit attributes
    // retain fine painted gradients and keep the vertex stride at 26 bytes
    // across these four streams, down from 40 with all-float attributes.
    const pigment = new Uint16Array(color.length);
    for (let i = 0; i < color.length; i++) pigment[i] = Math.round(color[i] * 65535);
    result.setAttribute("color", new THREE.BufferAttribute(pigment, 3, true));
    const eyeFold = new Int16Array(position.length / 3);
    for (const [start, end, y] of blinks) for (let i = start; i < end; i++) eyeFold[i] = Math.round((position[3 * i + 1] - y) * 32767);
    result.setAttribute("eyeFold", new THREE.BufferAttribute(eyeFold, 1, true));
    result.setIndex(index);
    result.computeVertexNormals();
    const source = result.attributes.normal.array;
    const normals = new Int16Array(source.length);
    for (let i = 0; i < source.length; i++) normals[i] = Math.round(source[i] * 32767);
    result.setAttribute("normal", new THREE.BufferAttribute(normals, 3, true));
    return result;
  };
  return { skin, profile, oval, eye, carapace, geometry };
}

/** Sculpt the smaller fish and rays once per body type, then share the
 * coordinates and vertex paint across all members of a school. */
export function sculptSeaLife(ray: boolean) {
  const body = sculpt(),
    tail = sculpt(),
    fin = sculpt();
  if (ray) {
    body.profile(
      [
        [-0.39, 0.012, 0.013, 0.023],
        [-0.29, 0, 0.046, 0.106],
        [-0.07, 0.009, 0.091, 0.273],
        [0.17, 0.01, 0.084, 0.24],
        [0.318, 0.004, 0.056, 0.17],
        [0.395, 0, 0.015, 0.069],
      ],
      (_, f) => (f < -0.1 ? 0xffe9da : 0x40417a),
    );
    for (const s of [-1, 1]) {
      body.eye(0.24, 0.059, 0.13 * s, 0.025, s);
      body.skin(
        "x",
        [
          [0.266, 0.021, s * 0.14, 0.03, 0.046],
          [0.362, 0.034, s * 0.145, 0.03, 0.038],
          [0.458, 0.043, s * 0.128, 0.014, 0.017],
        ],
        0x9baea7,
        7,
      );
      for (let k = 0; k < 5; k++)
        body.oval(-0.13 + k * 0.052, 0.091 - k * 0.002, s * (0.065 + k * 0.014), 0.017, 0.008, 0.014, 0xb7c9bb, 5);
    }
    fin.skin(
      "z",
      [
        [0, 0, 0, 0.343, 0.057],
        [0.17, -0.002, 0.014, 0.266, 0.049],
        [0.42, -0.047, 0.056, 0.123, 0.032],
        [0.66, -0.14, 0.088, 0.026, 0.013],
        [0.723, -0.18, 0.118, 0.008, 0.005],
      ],
      (_, f, g) => (g < -0.3 ? 0xf5e3e0 : f > 0.6 ? 0x5286b3 : 0x343867),
      10,
    );
    tail.profile(
      [
        [0, 0, 0.023, 0.034],
        [-0.18, 0.017, 0.019, 0.024],
        [-0.51, 0.051, 0.005, 0.008],
      ],
      0x1a3b48,
      6,
    );
  } else {
    body.profile(
      [
        [-0.396, 0, 0.032, 0.02],
        [-0.236, 0.002, 0.098, 0.072],
        [-0.093, 0.009, 0.15, 0.114],
        [0.099, 0.009, 0.168, 0.118],
        [0.256, -0.005, 0.133, 0.097],
        [0.383, -0.013, 0.068, 0.053],
        [0.436, -0.03, 0.008, 0.011],
      ],
      (_, f) => (f > 0.59 ? 0x353c7f : f > 0.14 ? 0x408dac : f > -0.13 ? 0xfcab41 : f > -0.62 ? 0x9edacd : 0xffe6bf),
      10,
    );
    body.skin(
      "y",
      [
        [0.102, -0.037, 0, 0.146, 0.024],
        [0.185, -0.04, 0, 0.107, 0.017],
        [0.256, -0.104, 0, 0.018, 0.006],
      ],
      0x416e7d,
      6,
    );
    for (const s of [-1, 1]) body.eye(0.273, 0.029, 0.093 * s, 0.028, s);
    fin.skin(
      "z",
      [
        [0, 0.064, -0.025, 0.087, 0.037],
        [0.066, -0.011, -0.032, 0.069, 0.027],
        [0.133, -0.123, -0.079, 0.014, 0.01],
      ],
      0xf5b24b,
      6,
    );
    for (const s of [-1, 1])
      tail.skin(
        "y",
        [
          [0, -0.042, 0, 0.078, 0.021],
          [0.066 * s, -0.091, 0, 0.061, 0.019],
          [0.207 * s, -0.239, 0, 0.017, 0.01],
        ],
        0xee7044,
        6,
      );
  }
  // Bake the opposite winding once. Negative scales on individual instances
  // cannot be culled correctly in a shared WebGL draw.
  const left = fin.geometry();
  const right = left.clone().scale(1, 1, -1);
  const indices = right.getIndex()!.array;
  for (let i = 0; i < indices.length; i += 3) [indices[i], indices[i + 1]] = [indices[i + 1], indices[i]];
  const model = { body: body.geometry(), tail: tail.geometry(), fin: left, right };
  for (const geometry of Object.values(model)) geometry.userData.fleetPart = true;
  return model;
}

// Three values of paint carry the light across the rig. Broken slivers
// of a lighter pigment are anchored to each part in its own coordinates,
// so the feather marks do not swim when the animal turns or the camera pans.
export function wildlifeSurface(material: THREE.MeshStandardMaterial, snowBounce = false) {
  const clock = { value: 0 };
  material.userData.wildlifeTime = clock;
  material.metalness = 0;
  material.roughness = 1;
  material.customProgramCacheKey = () => (snowBounce ? "wildlife-gouache-snow" : "wildlife-gouache");
  material.onBeforeCompile = (shader) => {
    shader.uniforms.wildlifeTime = clock;
    const shared = `
        varying vec3 specimenNormal, specimenPosition, brushPoint;
        varying float tint;
        uniform float wildlifeTime;`;
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nattribute float eyeFold;" + shared).replace(
      "#include <begin_vertex>",
      `
        #include <begin_vertex>
        specimenNormal=transformedNormal;
        brushPoint=position;
        #ifdef USE_INSTANCING
          mat4 partTransform=modelMatrix*instanceMatrix;
        #else
          mat4 partTransform=modelMatrix;
        #endif
        // Periodic color and eyelid cues are offset by member scale.
        // Keep that offset outside the clock multiplier to prevent drift.
        float phase=fract(length(partTransform[0].xyz)*179.7);
        tint=.5*sin(6.283185*phase);
        if(eyeFold!=0. && wildlifeTime>0.) {
          float beat=fract(wildlifeTime*.249+phase+.137*sin(wildlifeTime*.73+6.283185*phase));
          float close=1.-smoothstep(.001,.031,abs(beat-.54));
          transformed.y-=eyeFold*.96*close*smoothstep(.0,.26,wildlifeTime);
        }
        specimenPosition=(partTransform*vec4(transformed,1.)).xyz;
      `,
    );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\n" +
          shared +
          `
        float brushDab(vec2 p) {
          vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
          q+=dot(q,q.yzx+33.33);
          return fract((q.x+q.y)*q.z);
        }
      `,
      )
      .replace(
        "#include <opaque_fragment>",
        `
        vec3 plane = normal;
        if(dot(specimenNormal,specimenNormal)>.002) {
          vec3 blended=mix(normal,normalize(specimenNormal),.58);
          plane=normalize(blended);
        }
        vec3 upNormal = inverseTransformDirection(plane,viewMatrix);
        vec3 sun=normalize(vec3(.3,.9,.12));
        vec3 warmth=vec3(.76,1.,1.16);
        float exposure=.84;
        #if NUM_DIR_LIGHTS > 0
          sun=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
          vec3 keyLight=directionalLights[0].color;
          warmth=.39+.69*keyLight/max(.001,max(keyLight.r,max(keyLight.g,keyLight.b)));
          exposure=clamp(.24+.33*keyLight.r,.32,1.04);
        #endif
        vec2 uv=brushPoint.xy+brushPoint.z*vec2(.42,.79);
        uv.y+=.31*uv.x+.038*sin(uv.x*12.);
        float texel=max(length(dFdx(uv)),length(dFdy(uv)));
        float detail=1.-smoothstep(.002,.027,texel);
        float dry=brushDab(floor(uv*vec2(15.,119.)));
        float bristle=brushDab(floor(uv*vec2(55.,284.)));
        float broken=detail*(dry*.73+bristle*.27-.5);
        float lit=dot(upNormal,sun)+broken*.16;
        float soft=min(.18,.012+texel*2.);
        float day=smoothstep(.01-soft,.01+soft,lit);
        float noon=smoothstep(.72-soft,.72+soft,lit);
        vec3 base=diffuseColor.rgb*(1.+tint*vec3(.24,.059,-.17));
        // Deep indigo shadows, cool body tone and a small field of apricot light.
        vec3 shade=base*vec3(.52,.62,.85)+vec3(.011,.012,.032);
        vec3 value=base*vec3(.91,.95,.99)+vec3(.007,.016,.028);
        vec3 light=base*warmth+vec3(.048,.062,.091);
        vec3 pigment=mix(mix(shade,value,day),light,noon);
        pigment*=1.+.115*broken;
        pigment+=vec3(.089,.163,.185)*detail*smoothstep(.387,.481,broken)*(.44+.56*noon);
        ${
          snowBounce
            ? `
          float reflected = smoothstep(.07,.21,specimenPosition.y) * max(0.,.53-.45*upNormal.y);
          pigment += reflected*(vec3(.005,.018,.038)+base*vec3(.35,.31,.29));
        `
            : ""
        }
        float wet=1.-smoothstep(-.18,.035,specimenPosition.y);
        if(wet>0.) {
          vec2 q=specimenPosition.xz+.38*specimenPosition.y;
          float roll=sin(dot(q,vec2(5.9,3.8))-.82*wildlifeTime);
          float v=sin(dot(q,vec2(9.,10.7))+1.7*roll+.52*wildlifeTime)
                 +.45*cos(dot(q,vec2(-11.,9.2))+.33*wildlifeTime);
          float glint=(1.-smoothstep(.11,.21,abs(v)+broken*.06))*detail;
          pigment=mix(pigment,pigment*vec3(.76,.97,1.08),wet);
          pigment+=vec3(.096,.278,.26)*wet*max(0.,upNormal.y)*glint;
        }
        outgoingLight=pigment*exposure;
        #include <opaque_fragment>
      `,
      );
  };
}
