import * as THREE from "three";

type SkyTime = "dawn" | "day" | "dusk" | "night";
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

const WARM_TWILIGHT = {
  // Horizon, sunlit lower air and high sky separate even in clear twilight.
  light: { dawn: [0x6b92bc, 0xf0b5ad, 0xffe6bd], dusk: [0x5b6598, 0xdf8c8e, 0xffc887] },
  dark: { dawn: [0x556f97, 0xd49ca3, 0xf8d9b2], dusk: [0x484c80, 0xcb7987, 0xf5af79] },
} as const;

/** Only the canopy colors change; water, lighting and star hue stay canonical. */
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

/** The colors are baked into the daylight dome once. Elevation is measured
 * from the real sea horizon; a broad peach afterglow follows solar azimuth
 * while the opposite horizon retains cooler maritime haze. */
export function daylightCanopyColor(theme: SkyTheme, time: Exclude<SkyTime, "night">, density: number,
  anchors: readonly [number, number, number], sun: THREE.Vector3) {
  const [top, middle, horizon] = anchors.map(hex => new THREE.Color(hex));
  const daylight = time === "day";
  const counterglow = new THREE.Color(daylight ? (theme === "light" ? 0xaccbd7 : 0x8cabb9)
    : time === "dawn" ? 0xafa3be : 0xb398ae);
  const sunGlow = new THREE.Color(daylight ? 0xfff0ce : time === "dawn" ? 0xffddaa : 0xffb168);
  const warmth = daylight ? 1 - THREE.MathUtils.smoothstep(density, .008, .024) : twilightWarmth(time, density);
  const horizontal = Math.hypot(sun.x, sun.z) || 1;
  return (target: THREE.Color, x: number, y: number, z: number) => {
    const height = Math.max(0, y);
    const towardSun = (x * sun.x + z * sun.z) / (horizontal * (Math.hypot(x, z) || 1));
    const lowerAir = THREE.MathUtils.smoothstep(height, 0, daylight ? .24 : .19);
    const upperAir = THREE.MathUtils.smoothstep(height, daylight ? .11 : .07, daylight ? .84 : .66);
    target.copy(horizon).lerp(middle, lowerAir).lerp(top, upperAir);
    const veil = 1 - THREE.MathUtils.smoothstep(height, .01, daylight ? .35 : .31);
    target.lerp(counterglow, warmth * veil * .53 * (1 - towardSun) * .5);
    const sunward = THREE.MathUtils.smoothstep(towardSun, -.22, 1);
    const glow = Math.exp(-((height - .055) ** 2) / (daylight ? .029 : .012));
    return target.lerp(sunGlow, warmth * (daylight ? .25 : .52) * sunward * glow);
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
  for (let index = 0; index < positions.count; index++) {
    const radius = Math.hypot(positions.getX(index), positions.getY(index), positions.getZ(index)) || 1;
    const x = positions.getX(index) / radius * scale;
    const y = positions.getY(index) / radius * scale;
    const z = positions.getZ(index) / radius * scale;
    const body = skyNoise(x, y, z) * 0.70
      + skyNoise(x * 2.07 + 13.7, y * 2.07 + 5.1, z * 2.07 + 9.3) * 0.26
      + skyNoise(x * 6.1 + 3.2, y * 6.1 + 11.4, z * 6.1 + 4.7) * 0.04;
    const factor = 1 + (body * 2 - 1) * strength;
    colors.setXYZ(index, colors.getX(index) * factor, colors.getY(index) * factor, colors.getZ(index) * factor);
  }
  colors.needsUpdate = true;
}
