import * as THREE from "three";

// Crowded plots upload the displaced water grid once (61 × 61 R32F in
// the surface view). A wake vertex intersects the exact same triangle as
// fitWakeToWater. Lone craft keep the much smaller direct CPU update.
export class WakeSurface {
  readonly heights = { value: null as THREE.DataTexture | null };
  readonly grid = new THREE.Vector4();
  private values: Float32Array = new Float32Array();
  private water?: THREE.PlaneGeometry;
  private source?: THREE.BufferAttribute;
  private version = -1;

  fit(water: THREE.PlaneGeometry) {
    // When the ocean streams elevation separately the vertex buffer is
    // already the exact layout required by the R32F wake texture.
    const vertexHeights = water.getAttribute("seaElevation") as THREE.BufferAttribute | undefined;
    const surface = vertexHeights ?? water.getAttribute("position") as THREE.BufferAttribute;
    if (this.water !== water || this.source !== surface || (vertexHeights && this.values !== vertexHeights.array)) {
      this.heights.value?.dispose();
      this.water = water;
      this.source = surface;
      this.version = -1;
      const { width, height, widthSegments: nx, heightSegments: ny } = water.parameters;
      this.grid.set(nx, ny, nx / width, ny / height);
      this.values = vertexHeights ? vertexHeights.array as Float32Array : new Float32Array(surface.count);
      this.heights.value = new THREE.DataTexture(this.values, nx + 1, ny + 1, THREE.RedFormat, THREE.FloatType);
    }
    if (this.version === surface.version) return;
    this.version = surface.version;
    if (!vertexHeights) for (let i = 0; i < surface.count; i++) this.values[i] = surface.getZ(i);
    this.heights.value!.needsUpdate = true;
  }
  dispose() {
    this.heights.value?.dispose();
    this.heights.value = null;
    this.water = undefined;
    this.source = undefined;
    this.values = new Float32Array();
  }
}

export const wakeSurfaces = new WeakMap<THREE.Mesh, WakeSurface>();

const fitOnGrid = /* glsl */ `
  vec3 origin=(instanceMatrix*vec4(position.xy,0.,1.)).xyz;
  vec3 vertical=instanceMatrix[2].xyz;
  vec2 gridPos=clamp(origin.xz*seaGrid.zw+.5*seaGrid.xy,vec2(0.),seaGrid.xy-.0001);
  ivec2 cell=ivec2(gridPos);
  vec2 offset=fract(gridPos);
  bool upper=offset.x+offset.y<=1.;
  float base=texelFetch(seaHeight,cell+(upper?ivec2(0):ivec2(1)),0).r;
  float right=texelFetch(seaHeight,cell+ivec2(1,0),0).r;
  float below=texelFetch(seaHeight,cell+ivec2(0,1),0).r;
  vec2 rise=upper?vec2(right,below)-base:base-vec2(below,right);
  float level=base+dot(rise,upper?offset:offset-1.);
  float delta=vertical.y-dot(rise*seaGrid.zw,vertical.xz);
  transformed.z=(level+.025-origin.y)/(delta>.001?delta:max(.0001,vertical.y));
  flowAtHull=stream;
  strengthAtHull=washPower;
`;

/**
 * One transparent surface per ship carries the shadow, reflected paint,
 * breaking water at the bow and the longer turbulence behind the stern.
 * Geometry follows the same displaced triangles as the sea. Keep the hull
 * end of this patch anchored while changing wash strength during turns.
 */
export function createSternWake(scale: number, night: boolean, sea?: WakeSurface) {
  const carrier = scale > 1.2;
  const length = carrier ? 3.75 : 2.86;
  const beam = carrier ? 0.91 : 0.67;
  const stern = -1.17 * scale;
  const geometry = new THREE.PlaneGeometry(length * 2.36, length * 1.02, 23, 11);
  geometry.translate(-length * 0.595 - stern, 0, 0);
  const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
  positions.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(positions.count * 4).fill(1), 4));

  const material = new THREE.MeshBasicMaterial({
    color: night ? 0x89b1ce : 0xe0f5f4,
    vertexColors: true,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide,
    forceSinglePass: true,
  });
  // Elapsed, maneuver turbulence, length and beam in local coordinates.
  const flow = new THREE.Vector4(0, 0, length, beam);
  material.customProgramCacheKey = () => (sea ? "vessel-grid-3" : "vessel-wash-3");
  material.onBeforeCompile = (shader) => {
    if (sea) {
      shader.uniforms.seaGrid = { value: sea.grid };
      shader.uniforms.seaHeight = sea.heights;
    } else shader.uniforms.washFlow = { value: flow };
    shader.uniforms.washOrigin = { value: stern };
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec2 washLocal;
        uniform float washOrigin;
        ${
          sea
            ? `attribute vec4 stream;
        attribute float washPower;
        varying vec4 flowAtHull;
        varying float strengthAtHull;
        uniform highp sampler2D seaHeight;
        uniform vec4 seaGrid;`
            : ""
        }`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        washLocal = position.xy + vec2(washOrigin,0.0);
        ${sea ? fitOnGrid : ""}`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec2 washLocal;
        ${sea ? "varying vec4 flowAtHull; varying float strengthAtHull;" : "uniform vec4 washFlow;"}

        float frothHash(vec2 p) {
          vec3 a = fract(vec3(p.x,p.y,p.x) * vec3(0.1031,0.1030,0.0973));
          a += dot(a,a.yzx + 33.33);
          return fract((a.x+a.y)*a.z);
        }
        float froth(vec2 p) {
          vec2 g = floor(p), f = fract(p);
          f = f*f*(3.0-2.0*f);
          return mix(mix(frothHash(g),frothHash(g+vec2(1.,0.)),f.x),
            mix(frothHash(g+vec2(0.,1.)),frothHash(g+vec2(1.,1.)),f.x),f.y);
        }
      `,
      )
      .replace(
        "#include <opaque_fragment>",
        `
        ${sea ? "vec4 washFlow=flowAtHull; float power=strengthAtHull;" : "float power=opacity;"}
        float elapsed = washFlow.x;
        float travel = washFlow.y;
        float len = washFlow.z;
        float halfBeam = washFlow.w*0.5;
        float d = .5 - washLocal.x/len;
        float aft = max(0.0,d-0.94);
        float z = abs(washLocal.y);
        float detail = 1.0-smoothstep(0.025,0.078,max(fwidth(washLocal.x),fwidth(washLocal.y)));
        // Skip distant corners before evaluating spray noise. Advect from
        // the steady clock, so beginning a turn never jumps the texture.
        if (d < -.032 || aft > 1.26 || z > halfBeam*(1.0+2.2*aft)+.53) discard;
        vec2 p = vec2(washLocal.x + elapsed*.52 + travel*.12,washLocal.y);
        float roll = froth(p * vec2(4.5,8.3));
        float eddy = froth((p + roll*.085) * vec2(11.0,23.0));
        float speck = detail > 0.0 ? froth((p + eddy*.032)*vec2(48.0,66.0)) : .5;
        float wave = .49*roll + .51*eddy + (speck-.5)*detail*.42;
        float width = halfBeam*.933 * (1.-pow(clamp(1.-d*3.6,0.,1.),1.55));
        width *= 1.-.33*smoothstep(.80,.99,d);
        float side = z-width;
        float edgeDist = side + (roll-.5)*.12 + (eddy-.5)*.08;
        float front = smoothstep(-.032,.04,d);
        float end = 1.0-smoothstep(.86,1.16,d);
        float shadow = front*end*(1.-smoothstep(-.08,.36,edgeDist));
        float streak = shadow > 0.0 ? froth(vec2(washLocal.x*12.+.84*eddy+.23*elapsed, z*27.)) : .0;
        float reflection = shadow * smoothstep(.42,.9,streak) * smoothstep(-.08,.14,side);
        vec3 ink = mix(vec3(.003,.023,.037),diffuseColor.rgb*.54,reflection);

        // White curl directly against the hull, breaking into a slanted bow
        // wave. The less concentrated wake arms peel away from the transom.
        float hull = front*end*(1.0-smoothstep(.008,.145,abs(edgeDist+.015)));
        float angle = abs(z - (len*.35*d + width*.54) + (wave-.5)*.16);
        float bow = front*(1.0-smoothstep(.16,.72,d))*(1.-smoothstep(.006,.16,angle));
        float vane = abs(z - halfBeam*(.64+2.2*aft) + (wave-.5)*(.11+aft*.2));
        float cutoff = 1.0-smoothstep(.35,1.05+.21*travel,aft);
        float arm = (1.0-smoothstep(.012,.108+.14*aft,vane)) * cutoff;
        float churn = (1.-smoothstep(.0,halfBeam*(1.0+1.8*aft),z)) * cutoff*cutoff;
        float run = smoothstep(.82,1.0,d)*(arm*.73+churn*.94);
        float bubbles = (0.11 + .89*smoothstep(.24,.76,wave));
        float foam = clamp((hull*.81+bow*.76+run)*bubbles,0.,1.);
        float haze = (hull*.15 + bow*.09 + run*.16);
        float white = clamp(foam*(.71+power*.94)+haze,0.,.92);
        float shade = shadow * (.70 - .23*roll);
        diffuseColor.a = shade*(1.-white)+white;
        if (diffuseColor.a < 0.004) discard;
        outgoingLight = mix(ink,diffuseColor.rgb*(.72+.28*wave),white / diffuseColor.a);
        #include <opaque_fragment>`,
      );
  };
  const wake = new THREE.Mesh(geometry, material);
  wake.name = "surface-vessel-wake";
  wake.userData.washFlow = flow;
  wake.userData.washScale = scale;
  wake.renderOrder = 4;
  wake.rotation.x = -Math.PI / 2;
  wake.position.set(stern, -0.08, 0);
  return wake;
}
