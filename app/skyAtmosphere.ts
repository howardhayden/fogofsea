import * as THREE from "three";

export type SkyTime = "dawn" | "day" | "dusk" | "night";
type SkyTheme = "light" | "dark";

/** Author tuning only. No persistent setting or extra animation clock. */
export const SKY_ATMOSPHERE_DEFAULTS = {
  enabled: true,
  backgroundNoiseOpacity: 0.045,
  backgroundNoiseScale: 5.5,
  twilightWarmth: 1,
} as const;

export type SkyAtmosphereTuning = {
  enabled: boolean;
  backgroundNoiseOpacity: number;
  backgroundNoiseScale: number;
  twilightWarmth: number;
};

function bounded(value: number, low: number, high: number, fallback: number) {
  return Number.isFinite(value) ? Math.max(low, Math.min(high, value)) : fallback;
}

export function skyTextureStrength(time: SkyTime, tuning: SkyAtmosphereTuning = SKY_ATMOSPHERE_DEFAULTS) {
  if (!tuning.enabled) return 0;
  return bounded(tuning.backgroundNoiseOpacity, 0, 0.08, 0.045)
    * { night: 1, dusk: 0.45, dawn: 0.4, day: 0.16 }[time];
}

/** Fog amount uses the existing horizon-density mapping. Warmth recedes
 * continuously through haze and is absent from mist/fog. */
export function twilightWarmth(
  time: SkyTime,
  horizonDensity: number,
  tuning: SkyAtmosphereTuning = SKY_ATMOSPHERE_DEFAULTS,
) {
  if (!tuning.enabled || (time !== "dawn" && time !== "dusk") || !Number.isFinite(horizonDensity)) return 0;
  const fogAmount = Math.max(0, (horizonDensity - 0.004) / 0.052);
  const fade = bounded((fogAmount - 0.08) / 0.24, 0, 1, 1);
  return (1 - fade * fade * (3 - 2 * fade)) * bounded(tuning.twilightWarmth, 0, 1, 1);
}

// Web appearance colors in sRGB order, from zenith to the sea horizon.
export const SKY_CANOPY_COLORS = {
  light: {
    dawn: [0x71819b, 0xc09faa, 0xf0c7a9],
    day: [0x6497bd, 0x9ec8d9, 0xe8e4cd],
    dusk: [0x676686, 0xb28a9e, 0xe5b59f],
    night: [0x444d73, 0x626f92, 0x7d919c],
  },
  dark: {
    dawn: [0x34304f, 0x765e73, 0xaa756f],
    day: [0x436e90, 0x85adbe, 0xc6d3ce],
    dusk: [0x292746, 0x604d6c, 0x9b6975],
    night: [0x222743, 0x373d63, 0x4d6570],
  },
} satisfies Record<SkyTheme, Record<SkyTime, readonly [number, number, number]>>;

const WARM_TWILIGHT = {
  // Horizon, sunlit lower air and high sky separate even in clear twilight.
  light: { dawn: [0x6b92bc, 0xf0b5ad, 0xffe6bd], dusk: [0x5b6598, 0xdf8c8e, 0xffc887] },
  dark: { dawn: [0x556f97, 0xd49ca3, 0xf8d9b2], dusk: [0x484c80, 0xcb7987, 0xf5af79] },
} as const;

/** Use one set of anchors for the dome, suspended pigment, cloud light and sea. */
export function skyCanopyColors(
  original: readonly [number, number, number],
  theme: SkyTheme,
  time: SkyTime,
  horizonDensity: number,
  tuning: SkyAtmosphereTuning = SKY_ATMOSPHERE_DEFAULTS,
): readonly [number, number, number] {
  const amount = twilightWarmth(time, horizonDensity, tuning);
  if (!amount || (time !== "dawn" && time !== "dusk")) return original;
  const target = WARM_TWILIGHT[theme][time];
  return original.map((color, index) => new THREE.Color(color)
    .lerp(new THREE.Color(target[index]), amount).getHex()) as [number, number, number];
}

/** Light reaching the paint, in linear RGB. The web chart admits 21% of
 * the night sky in Light and 6% in Dark. In daylight the paper transmits
 * more skylight. Keep the same marks behind the stars at every hour. */
export function skyPaintLight(theme: SkyTheme, time: SkyTime, density = .004, chart = false) {
  const light = theme === "light";
  const night = time === "night";
  const [top, middle, horizon] = skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, density);
  const bounce = new THREE.Color(middle).lerp(new THREE.Color(top), night ? .36 : .19)
    .lerp(new THREE.Color(horizon), night ? .06 : time === "day" ? .18 : .47);
  const transmission = night ? (light ? .21 : .06)
    : time === "day" ? (light ? .42 : .26) : (light ? .32 : .19);
  const exposure = night ? .40 : light ? 1.03 : .84;
  // Cool open water, rose dawn and amber dusk light the same pigments
  // differently. Reserve the most saturated light for the highlights.
  const key = new THREE.Color(1, 1, 1).lerp(bounce, night ? .10 : .25).multiplyScalar(exposure);
  if (night) {
    key.r *= .75;
    key.b *= 1.33;
    bounce.b *= 1.27;
  }
  // The chart looks through all the layers at once. Scatter sky light
  // into the individual marks too, where they completely cover the paper.
  const scattered = night ? (light ? .235 : .065)
    : (light ? .19 : .09) + (chart ? { dawn: .37, day: .44, dusk: .26 }[time] : 0);
  const fill = bounce.multiplyScalar(scattered);
  return { key, fill, transmission, exposure };
}

/** The colors are baked into the daylight dome once. Elevation is measured
 * from the real sea horizon; a broad peach afterglow follows solar azimuth
 * while the opposite horizon retains cooler maritime haze. */
export function daylightCanopyColor(theme: SkyTheme, time: Exclude<SkyTime, "night">, density: number,
  anchors: readonly [number, number, number], sun: THREE.Vector3) {
  const [top, middle, horizon] = anchors.map(hex => new THREE.Color(hex));
  const daylight = time === "day";
  const marine = new THREE.Color(theme === "dark" ? 0x215987 : 0x508fc1);
  const counterglow = new THREE.Color(daylight ? (theme === "light" ? 0x99c6da : 0x7eabc0)
    : time === "dawn" ? (theme === "light" ? 0xa8b6d7 : 0x768abb) : (theme === "light" ? 0xa697be : 0x685f91));
  const ribbon = new THREE.Color(time === "dawn" ? (theme === "light" ? 0xffc0ae : 0xe39099) : (theme === "light" ? 0xff9686 : 0xd75a77));
  const earthShadow = new THREE.Color(time === "dawn" ? (theme === "light" ? 0x8096c4 : 0x596fa2) : (theme === "light" ? 0x62719e : 0x414c79));
  const sunGlow = new THREE.Color(daylight ? 0xfff5dc : time === "dawn" ? (theme === "light" ? 0xffdfa4 : 0xfbc388) : (theme === "light" ? 0xffad62 : 0xf28b47));
  const solarCore = new THREE.Color(daylight ? 0xfffdf4 : 0xfff4bc);
  const warmth = daylight ? 1 - THREE.MathUtils.smoothstep(density, .008, .024) : twilightWarmth(time, density);
  const horizontal = Math.hypot(sun.x, sun.z) || 1;
  return (target: THREE.Color, x: number, y: number, z: number) => {
    const height = Math.max(0, y);
    const towardSun = (x * sun.x + z * sun.z) / (horizontal * (Math.hypot(x, z) || 1));
    const lowerAir = THREE.MathUtils.smoothstep(height, 0, daylight ? .19 : .25);
    const upperAir = THREE.MathUtils.smoothstep(height, daylight ? .10 : .052, daylight ? .89 : .49);
    target.copy(horizon).lerp(middle, lowerAir).lerp(top, upperAir);
    if (daylight) {
      const blue = Math.exp(-((height - .39) ** 2) / .063);
      target.lerp(marine, warmth * .79 * blue);
    }
    const veil = 1 - THREE.MathUtils.smoothstep(height, .015, daylight ? .39 : .32);
    target.lerp(counterglow, warmth * veil * .81 * (1 - towardSun) * .5);
    const sunward = THREE.MathUtils.smoothstep(towardSun, -.24, 1);
    if (!daylight) {
      // A suspended pink belt below the blue upper air is most prominent
      // at low solar altitudes and disappears through haze.
      const belt = Math.exp(-((height - .135) ** 2) / .006);
      target.lerp(ribbon, warmth * (.29 + .42 * sunward) * belt);
      const shadow = 1 - THREE.MathUtils.smoothstep(height, .031, .121);
      target.lerp(earthShadow, warmth * shadow * (1 - sunward) * .84);
    }
    const horizonGlow = Math.exp(-((height - .042) ** 2) / (daylight ? .024 : .008));
    target.lerp(sunGlow, warmth * (daylight ? .28 : .53) * sunward * horizonGlow);
    // Forward scattered light follows the ephemeris, even during an orbit.
    const distance = Math.max(0, 1 - (x * sun.x + y * sun.y + z * sun.z));
    const aureole = .36 / (1 + 26 * distance) + .51 / (1 + 289 * distance);
    return target.lerp(solarCore, warmth * aureole);
  };
}

function fract(value: number) { return value - Math.floor(value); }

function skyHash(x: number, y: number, z: number) {
  x = fract(x * 0.1031); y = fract(y * 0.1031); z = fract(z * 0.1031);
  const dot = x * (y + 33.33) + y * (z + 33.33) + z * (x + 33.33);
  x += dot; y += dot; z += dot;
  return fract((x + y) * z);
}

function skyNoise(x: number, y: number, z: number) {
  const ix = Math.floor(x); const iy = Math.floor(y); const iz = Math.floor(z);
  const ease = (value: number) => value * value * (3 - 2 * value);
  const fx = ease(fract(x)); const fy = ease(fract(y)); const fz = ease(fract(z));
  const mix = (a: number, b: number, amount: number) => a + (b - a) * amount;
  return mix(
    mix(mix(skyHash(ix, iy, iz), skyHash(ix + 1, iy, iz), fx),
      mix(skyHash(ix, iy + 1, iz), skyHash(ix + 1, iy + 1, iz), fx), fy),
    mix(mix(skyHash(ix, iy, iz + 1), skyHash(ix + 1, iy, iz + 1), fx),
      mix(skyHash(ix, iy + 1, iz + 1), skyHash(ix + 1, iy + 1, iz + 1), fx), fy), fz);
}

// Reuse only the signed noise samples for the two unmodified game domes.
// Each scene still owns its geometry and bakes its own palette and strength.
const noiseByDetail = new Map<number, Float32Array>();

/** Bake broad static noise into the existing canopy colors once. Interpolation
 * stays within its polygonal planes; there is no extra draw, texture allocation,
 * fragment shader, per-frame work or screen-space grain. */
export function addSkyTexture(
  geometry: THREE.BufferGeometry,
  time: SkyTime,
  tuning: SkyAtmosphereTuning = SKY_ATMOSPHERE_DEFAULTS,
) {
  const strength = skyTextureStrength(time, tuning);
  if (strength === 0) return;
  const scale = bounded(tuning.backgroundNoiseScale, 2, 12, 5.5);
  const positions = geometry.getAttribute("position");
  const colors = geometry.getAttribute("color");
  const detail = geometry instanceof THREE.IcosahedronGeometry && geometry.parameters.radius === 330
    && scale === SKY_ATMOSPHERE_DEFAULTS.backgroundNoiseScale ? geometry.parameters.detail : -1;
  const reusable = detail === 3 || detail === 20;
  const cached = reusable ? noiseByDetail.get(detail) : undefined;
  const samples = reusable && !cached ? new Float32Array(positions.count) : undefined;
  for (let index = 0; index < positions.count; index++) {
    let noise = cached?.[index];
    if (noise === undefined) {
      const radius = Math.hypot(positions.getX(index), positions.getY(index), positions.getZ(index)) || 1;
      const x = positions.getX(index) / radius * scale;
      const y = positions.getY(index) / radius * scale;
      const z = positions.getZ(index) / radius * scale;
      const body = skyNoise(x, y, z) * 0.70
        + skyNoise(x * 2.07 + 13.7, y * 2.07 + 5.1, z * 2.07 + 9.3) * 0.26
        + skyNoise(x * 6.1 + 3.2, y * 6.1 + 11.4, z * 6.1 + 4.7) * 0.04;
      noise = Math.fround(body * 2 - 1);
      if (samples) samples[index] = noise;
    }
    const factor = 1 + noise * strength;
    colors.setXYZ(index, colors.getX(index) * factor, colors.getY(index) * factor, colors.getZ(index) * factor);
  }
  if (samples) noiseByDetail.set(detail, samples);
  colors.needsUpdate = true;
}
