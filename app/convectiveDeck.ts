import * as THREE from "three";

// One seamless weather field shared by all scenes. The renderer only needs two
// channels per voxel. The first is vapor potential and the second the amount
// of ambient sky incident above it. The solar beam is sampled in the shader
// because the light direction varies with latitude and mission time.
const width = 128;
const levels = 28;
const area = width * width;
let deck: Uint8Array<ArrayBuffer> | undefined;

function field() {
  const data = new Float32Array(area * levels);
  const pixels = new Uint8Array(data.length * 2);
  let state = 0x4af5921b;
  const random = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
  const ease = (x: number) => x * x * (3 - 2 * x);
  const sat = (x: number) => Math.max(0, Math.min(1, x));
  // Precompute interpolation weights per axis. Only the horizontal
  // directions wrap. Multiple vertical scales form independent billows.
  const octave = (span: number, depth: number, amplitude: number) => {
    const plane = span * span;
    const grid = new Float32Array(plane * (depth + 1));
    for (let i = 0; i < grid.length; i++) grid[i] = (random() * 2 - 1) * amplitude;
    const left = new Int32Array(width), right = new Int32Array(width);
    const weight = new Float32Array(width);
    for (let i = 0; i < width; ++i) {
      const p = (i + .5) * span / width;
      left[i] = Math.floor(p);
      right[i] = (left[i] + 1) % span;
      weight[i] = ease(p - left[i]);
    }
    const row = new Float32Array(span);
    for (let k = 0; k < levels; ++k) {
      const h = (k + .5) * depth / levels, below = Math.floor(h) * plane;
      const t = ease(h - Math.floor(h));
      for (let y = 0; y < width; y++) {
        const a = below + left[y] * span, b = below + right[y] * span;
        for (let x = 0; x < span; ++x) {
          const v = grid[a + x] + weight[y] * (grid[b + x] - grid[a + x]);
          const u = grid[a + x + plane] + weight[y] * (grid[b + x + plane] - grid[a + x + plane]);
          row[x] = v + t * (u - v);
        }
        const origin = k * area + y * width;
        for (let x = 0; x < width; x++) {
          const l = row[left[x]];
          data[origin + x] += l + weight[x] * (row[right[x]] - l);
        }
      }
    }
  };
  octave(5, 1, .265);
  octave(9, 1, .192);
  octave(17, 3, .140);
  octave(38, 6, .092);
  octave(73, 12, .055);
  octave(111, 21, .031);
  for (let i = 0; i < area; ++i) {
    let sky = 1;
    for (let k = levels - 1; k >= 0; --k) {
      const h = (k + .5) / levels;
      const ceiling = .42 * h ** 2 + .40 * h ** 7;
      const floor = .59 * (1 - h) ** 18;
      const index = i + k * area;
      const value = .52 + data[index] - ceiling - floor;
      pixels[2 * index] = Math.round(sat(value) * 255);
      pixels[2 * index + 1] = Math.round(sky * 255);
      sky *= 1 - .22 * sat((value - .50) * 5);
    }
  }
  return pixels;
}

export function convectiveDeck() {
  deck ??= field();
  const texture = new THREE.Data3DTexture(deck, width, width, levels);
  texture.format = THREE.RGFormat;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

export const cloudDeckShader = `
  uniform sampler2D uSheet;
  uniform highp sampler3D uDeck;
  uniform float uCover, uMist, uTime;
  uniform vec2 uOffset, uDrift;
  uniform vec3 uSun, uLit, uShade, uRim;
  varying vec3 vDirection;

  // Intersection with a curved deck. A flat ceiling becomes a row of
  // infinitely compressed pixels at low angles as the camera approaches sea level.
  float distanceTo(float rise, float altitude) {
    return 2.0 * altitude / (rise + sqrt(rise * rise + .051 * altitude));
  }

  void main() {
    vec3 ray = normalize(vDirection);
    float height = max(0.0, ray.y);
    float sunward = clamp(dot(ray,uSun),0.0,1.0);
    float forwardScatter = pow(sunward, 6.0);
    float lowSun = 1.0 - smoothstep(.15,.64,uSun.y);
    float storm = smoothstep(.55,.97,uCover);
    float twilight = smoothstep(.13,.63,uLit.r-uLit.b);
    vec2 wind = uDrift * (.003 * uTime);
    float base = distanceTo(height, 1.0);
    float extent = .88 + .39 * storm;
    float top = distanceTo(height, 1.0 + extent);

    // A much higher shear layer breaks up broad shafts of light. Its
    // longer filaments move independently of the deeper convective cells.
    vec2 high = mat2(.78,.63,-.63,.78) * ray.xz * base;
    vec2 plume = high * vec2(.024,.152) + uOffset - wind * .63;
    vec4 stream = texture2D(uSheet, plume);
    vec2 wakes = plume * vec2(1.56,3.7) + .18 * stream.ra;
    vec4 wisps = texture2D(uSheet, wakes);
    vec4 curls = texture2D(uSheet, wakes * vec2(2.23,3.62) + .13 * wisps.rr);
    float cirrus = smoothstep(.52, .68, stream.r * .47 + wisps.r * .32 + curls.r * .21);
    float streamer = smoothstep(.27,.78,curls.r+.23*(wisps.b-.5));
    vec3 veilColor = mix(uLit,uRim,.18 + .49 * forwardScatter + .27 * streamer);
    veilColor *= mix(vec3(1.), vec3(1.37,.68,.76), twilight * (1.0-forwardScatter));
    float veil = cirrus * (.14 + .16 * forwardScatter + .14 * streamer);

    vec2 sheetUV = ray.xz * (base + top) * .23 - wind * 3.0;
    vec4 fray = texture2D(uSheet, sheetUV);
    vec4 tuft = texture2D(uSheet, sheetUV * 3.47 + .064 * fray.ra);
    vec4 spine = texture2D(uSheet, sheetUV * 11.2 + .11 * tuft.rr);
    float erosion = dot(vec3(fray.r, tuft.r, spine.r) - .5, vec3(.19,.086,.041));
    vec2 warp = (fray.ra - .5) * .014 + (tuft.ra - .5) * .005;
    float shaft = smoothstep(.955, .999, sunward);
    float threshold = .631 - .32 * uCover + .072 * smoothstep(.22,.78,height)
      + .078 * shaft * (1.0 - storm);
    vec2 origin = uOffset - wind + warp;
    vec3 solarProbe = vec3(uSun.xz * .127, uSun.y / extent);
    // A grazing sun lights the upper rim while the underside receives
    // cool skylight. Use the same beam probes as the density pass.
    vec3 underside = uShade * mix(vec3(.81,.88,1.04),vec3(.27,.36,.49),storm);
    vec3 sunlight = uLit * mix(vec3(1.), vec3(1.14,.81,.79), twilight);
    vec3 lining = uRim * (1.07 + forwardScatter * .91);
    float path = (top - base) / 12.0;
    float transmission = 1.0;
    vec3 light = vec3(0.0);
    for(int i=0; i<12; ++i) {
      float d = base + path * (float(i) + .5 + erosion * 2.5);
      float level = (d * (height + .01275 * d) - 1.0) / extent;
      vec3 uv = vec3(origin + ray.xz * (.127*d) + .013 * level, level);
      vec2 field = texture(uDeck, uv).rg;
      float density = smoothstep(-.061, .118, field.r + erosion - threshold);
      if (density > .002) {
        float nearAir = texture(uDeck, uv + solarProbe * .19).r - threshold;
        float farAir = texture(uDeck, uv + solarProbe * .54).r - threshold;
        float beam = exp(-7.0 * max(0.0, nearAir) - 8.0 * max(0.0, farAir));
        float scatter = 1.0 - exp(-density * path * 5.1);
        float direct = beam * (.91 - .33 * storm) * (.66 + .30 * level);
        float ambient = .04 + .3 * field.g + .11 * level;
        float bounce = direct + ambient * (.91 - .4 * lowSun) - storm * .16;
        bounce += .61 * erosion + .12 * (fray.b - .5) + .095 * (tuft.g - .5);
        vec3 pigment = mix(underside,sunlight,smoothstep(.015,.99,bounce));
        float silver = beam * (1.0 - .73 * density) * (.21 + .79 * forwardScatter);
        pigment = mix(pigment,lining,silver);
        pigment += uRim * (shaft * shaft) * (.27 + .65 * beam) * (1.0 - storm);
        light += transmission * scatter * pigment;
        transmission *= 1.0 - scatter;
        if (transmission < .008) break;
      }
    }
    float alpha = 1.0 - transmission * (1.0 - veil);
    vec3 color = (light + transmission * veil * veilColor) / max(.001,alpha);
    float air = smoothstep(.008, .21 + .18 * uMist - storm * .076, height);
    alpha *= mix(.08 + .12 * storm,1.0,air) * (1.0 - .31*uMist);
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;
