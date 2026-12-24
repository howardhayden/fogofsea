/** NDCG spatial/temporal model. Linear-light inputs; screen-pixel distances.
 * The constants are reconstruction parameters, not recovered game shaders.
 */
export const DREAM_GLOW_MODEL = Object.freeze({
  version: "ndcg-0.2-view-conditioned-native-color",
  sigmaRatios: Object.freeze([0.012, 0.035, 0.075]),
  weights: Object.freeze([0.65, 0.30, 0.05]),
  gain: 0.28,
  supportSigmas: 3,
  taperStart: 2.5,
  primaryPeriod: 31,
  secondaryPeriod: 47,
  luminanceKnee: 0.22,
  luminanceCeiling: 0.35,
});

export type GlowTap = Readonly<{ x: number; y: number; weight: number }>;
export type GlowPoint2 = Readonly<{ x: number; y: number }>;

export function compactGlowKernel(radiusInSigmas: number): number {
  if (!Number.isFinite(radiusInSigmas) || radiusInSigmas < 0) return 0;
  if (radiusInSigmas >= DREAM_GLOW_MODEL.supportSigmas) return 0;
  const t = Math.max(0, (radiusInSigmas - DREAM_GLOW_MODEL.taperStart) / 0.5);
  const window = 1 - t * t * (3 - 2 * t);
  return Math.exp(-0.5 * radiusInSigmas * radiusInSigmas) * window;
}

/** Symmetric finite quadrature, normalized BEFORE any visibility rejection.
 * This is a sampled radial kernel, not a square/separable blur or a disk mask.
 */
export function createGlowTaps(step = 0.5): readonly GlowTap[] {
  if (!Number.isFinite(step) || step < 0.25 || step > 0.5) throw new RangeError("Invalid glow quadrature step");
  const taps: GlowTap[] = [];
  const extent = Math.ceil(DREAM_GLOW_MODEL.supportSigmas / step);
  let mass = 0;
  for (let y = -extent; y <= extent; y++) {
    for (let x = -extent; x <= extent; x++) {
      const weight = compactGlowKernel(Math.hypot(x * step, y * step));
      if (weight === 0) continue;
      taps.push({ x: x * step, y: y * step, weight });
      mass += weight;
    }
  }
  return Object.freeze(taps.map((tap) => Object.freeze({ ...tap, weight: tap.weight / mass })));
}

export const DREAM_GLOW_TAPS = createGlowTaps();

export function dreamGlowBreathing(elapsed: number, primaryPhase: number, secondaryPhase: number, reducedMotion: boolean): number {
  if (reducedMotion) return 1;
  if (!Number.isFinite(elapsed) || !Number.isFinite(primaryPhase) || !Number.isFinite(secondaryPhase)) return 1;
  const t = Math.max(0, elapsed);
  return 1 + 0.02 * Math.sin((t % DREAM_GLOW_MODEL.primaryPeriod) * Math.PI * 2 / DREAM_GLOW_MODEL.primaryPeriod + primaryPhase % (Math.PI * 2))
    + 0.01 * Math.sin((t % DREAM_GLOW_MODEL.secondaryPeriod) * Math.PI * 2 / DREAM_GLOW_MODEL.secondaryPeriod + secondaryPhase % (Math.PI * 2));
}

export function glowLuminanceShoulder(luminance: number): number {
  if (!Number.isFinite(luminance) || luminance < 0) return 0;
  const { luminanceKnee: knee, luminanceCeiling: ceiling } = DREAM_GLOW_MODEL;
  return luminance <= knee ? luminance : knee + (ceiling - knee) * (1 - Math.exp(-(luminance - knee) / (ceiling - knee)));
}

export function projectedGlowReference(worldDiameter: number, viewDepth: number, projectionY: number, viewportHeight: number): number {
  if (!positive(worldDiameter) || !positive(viewDepth) || !positive(projectionY) || !positive(viewportHeight)) return 0;
  const projected = worldDiameter * projectionY * viewportHeight / (2 * viewDepth);
  return Number.isFinite(projected) ? projected : 0;
}

function cross(origin: GlowPoint2, a: GlowPoint2, b: GlowPoint2): number {
  return (a.x - origin.x) * (b.y - origin.y) - (a.y - origin.y) * (b.x - origin.x);
}

const positive=(n:number)=>Number.isFinite(n) && n>0;
const nonNegative=(n:number)=>Number.isFinite(n) && n>=0;
const order=(a:GlowPoint2,b:GlowPoint2)=>a.x-b.x || a.y-b.y;

/** Each renderer reuses one work area for all of its projected boxes. */
export function glowHullScratch() {
  return { sorted:[] as GlowPoint2[], hull:[] as GlowPoint2[] };
}

/** Area of the projected canonical emitter bounds. Keep a monotone chain
 * of references to the original points. No temporary point copies, sorting
 * closures, or concatenated arrays are needed for the eight box corners. */
export function projectedConvexHullArea(points:readonly GlowPoint2[],work=glowHullScratch()):number {
  if(points.length<3)return 0;
  const {sorted,hull}=work;
  const small=points.length<=16;
  for(let i=0;i<points.length;i++){
    const p=points[i];
    if(!Number.isFinite(p.x) || !Number.isFinite(p.y))return 0;
    let j=i;
    if(small)while(j>0 && order(p,sorted[j-1])<0){
      sorted[j]=sorted[j-1]; j--;
    }
    sorted[j]=p;
  }
  if(!small){
    sorted.length=points.length;
    sorted.sort(order);
  }
  let count=0;
  for(let i=0;i<points.length;i++){
    const p=sorted[i];
    if(count===0 || order(p,sorted[count-1])!==0)sorted[count++]=p;
  }
  if(count<3)return 0;
  let n=0;
  for(let i=0;i<count;i++){
    const p=sorted[i];
    while(n>=2 && cross(hull[n-2],hull[n-1],p)<=0)n--;
    hull[n++]=p;
  }
  const lower=n;
  for(let i=count-2;i>=0;i--){
    const p=sorted[i];
    while(n>lower && cross(hull[n-2],hull[n-1],p)<=0)n--;
    hull[n++]=p;
  }
  let twice=0;
  for(let i=1;i<n;i++){
    const a=hull[i-1],b=hull[i];
    twice+=a.x*b.y-a.y*b.x;
  }
  return Number.isFinite(twice)?Math.abs(twice)*.5:0;
}

/**
 * Adapt the original sphere-derived upper bound to the emitter's actual
 * projected broadness. A broadside/top view therefore keeps the already-good
 * radius, while an edge-on/side view contracts it by the square root of the
 * projected-area ratio instead of carrying the invisible third dimension into
 * screen space.
 *
 * For an orthographic broadside of the largest canonical box face:
 *   projectedArea = maxFaceArea * pixelsPerWorldUnit^2
 * so the area-derived result exactly equals sphereReference. The min() makes
 * the sphere value a ceiling when perspective exposes more than one face.
 */
export function viewConditionedGlowReference(
  sphereReference: number,
  projectedArea: number,
  worldSizeX: number,
  worldSizeY: number,
  worldSizeZ: number,
  sphereDiameterWorld: number,
): number {
  if (!positive(sphereReference) || !positive(projectedArea) || !positive(sphereDiameterWorld)) return 0;
  if (!nonNegative(worldSizeX) || !nonNegative(worldSizeY) || !nonNegative(worldSizeZ)) return 0;
  const maximumFaceArea = Math.max(worldSizeX * worldSizeY, worldSizeX * worldSizeZ, worldSizeY * worldSizeZ);
  if (!Number.isFinite(maximumFaceArea) || maximumFaceArea <= 0) return 0;
  const areaReference = sphereDiameterWorld * Math.sqrt(projectedArea / maximumFaceArea);
  if (!Number.isFinite(areaReference) || areaReference <= 0) return 0;
  return Math.min(sphereReference, areaReference);
}

/** Test oracle: integrate the radial field outside a uniform straight edge.
 * Deliberately independent of GPU tap generation, so a bad quadrature cannot
 * certify itself. The integration is in sigma-normalized coordinates.
 */
export function referenceGlowEdge(distanceOverHeight: number, resolution = 320): number {
  if (!Number.isFinite(distanceOverHeight) || distanceOverHeight < 0 || !Number.isInteger(resolution) || resolution < 32 || resolution > 1024) {
    throw new RangeError("Invalid glow edge fixture");
  }
  const step = 6 / resolution;
  let result = 0;
  for (let k = 0; k < DREAM_GLOW_MODEL.weights.length; k++) {
    const boundary = distanceOverHeight / DREAM_GLOW_MODEL.sigmaRatios[k];
    let total = 0;
    let exterior = 0;
    for (let yi = 0; yi < resolution; yi++) {
      const y = -3 + (yi + 0.5) * step;
      for (let xi = 0; xi < resolution; xi++) {
        const x = -3 + (xi + 0.5) * step;
        const weight = compactGlowKernel(Math.hypot(x, y));
        total += weight;
        // Fraction of this integration cell on the emitting half-plane.
        exterior += weight * Math.max(0, Math.min(1, (x + step / 2 - boundary) / step));
      }
    }
    result += DREAM_GLOW_MODEL.weights[k] * exterior / total;
  }
  return DREAM_GLOW_MODEL.gain * result;
}