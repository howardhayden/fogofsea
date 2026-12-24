import { fleetDistance, livePose, type LiveFleet } from "./liveFleet";
import { framePose } from "./framePose";
import { frameGain } from "./sceneLifetime";
import { closeOrbit } from "./subjectFocus";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { sampleFormationMotion, type FormationMotionState, type FormationUnit } from "./formation";
import { formationFrameDistance, formationUnitForView, trialDrillPose } from "./formationScene";
import { VIEW_CONFIG, viewTelemetryFromDirection, type ViewLayer } from "./viewModel";
import { aboveWater, viewTransfer } from "./viewTransfer";
import { horizontalVector } from "./celestial";

const verticalFov = 42;

export function createPlotCamera(width: number, height: number) {
  const aspect = width && height ? width / height : 1;
  return new THREE.PerspectiveCamera(verticalFov, aspect, 0.1, 450);
}

type OrbitPose = { target: THREE.Vector3; offset: THREE.Spherical };
// Normalized to a framed surface ship, independently of its size or viewport.
const minZoom = 0.30;
const maxZoom = 8;
const presetZoom: Record<ViewLayer, number> = { subsurface: 0.46, surface: 1, air: 2.25, sky: 4.2, stars: 6.2 };
const zoomBands = [
  { lower: "subsurface", upper: "surface", inward: 0.61, outward: 0.72 },
  { lower: "surface", upper: "air", inward: 1.48, outward: 1.85 },
  { lower: "air", upper: "sky", inward: 2.95, outward: 3.4 },
  { lower: "sky", upper: "stars", inward: 4.8, outward: 5.4 },
] as const;
type SavedView = { pose: OrbitPose; zoom: number; roster: string; manual: boolean; shipKey?: string };
export type PlotViewMemory = {
  views: Partial<Record<ViewLayer, SavedView>>;
  last?: { layer: ViewLayer; pose: OrbitPose };
  wheelBurst?: { time: number; distance: number; stepped: boolean };
};
type Telemetry = ReturnType<typeof viewTelemetryFromDirection> & { distance: number };

function orbitPose(position: THREE.Vector3, target: THREE.Vector3): OrbitPose {
  return { target: target.clone(), offset: new THREE.Spherical().setFromVector3(position.clone().sub(target)) };
}

export function interpolateOrbit(from: OrbitPose, to: OrbitPose, progress: number, result: OrbitPose) {
  const t = Math.min(1, Math.max(0, progress));
  const eased = THREE.MathUtils.smootherstep(t,0,1);
  const turn = to.offset.theta - from.offset.theta;
  // A deck portrait spans orders of magnitude less than a fleet. Move in
  // stops of magnification on a long dolly. Couple the aim to the distance
  // travelled so the subject stays in shot as it comes into focus.
  const near=from.offset.radius, far=to.offset.radius;
  const ratio=Math.min(near,far)>0 ? Math.max(near,far)/Math.min(near,far) : 1;
  const weight=THREE.MathUtils.smoothstep(ratio,2,6);
  const linear=THREE.MathUtils.lerp(near,far,eased);
  const radius=weight ? THREE.MathUtils.lerp(linear,near*(far/near)**eased,weight) : linear;
  result.target.lerpVectors(from.target,to.target,weight ? (radius-near)/(far-near) : eased);
  result.offset.set(
    radius,
    THREE.MathUtils.lerp(from.offset.phi, to.offset.phi, eased),
    from.offset.theta + Math.atan2(Math.sin(turn), Math.cos(turn)) * eased,
  );
}

/** The incoming world has its own origin and optical medium. Begin the
 * arrival above or below its own water surface, with the previous bearing
 * carried into the final arc. Never fly a submarine camera through a hull. */
export function incomingOrbit(previous:OrbitPose, destination:OrbitPose, layer:ViewLayer, direction:number):OrbitPose {
  const target=destination.target.clone();
  const offset=destination.offset.clone();
  const turn=previous.offset.theta-offset.theta;
  offset.theta+=THREE.MathUtils.clamp(Math.atan2(Math.sin(turn),Math.cos(turn)),-.38,.38);
  offset.radius*=direction>0 ? .91 : 1.14;
  if(layer==="subsurface") {
    offset.phi=Math.acos(THREE.MathUtils.clamp((-1.26-target.y)/offset.radius,-.8,.8));
    target.y=Math.min(target.y,-1.26-offset.radius*Math.cos(offset.phi));
  } else {
    offset.phi=THREE.MathUtils.clamp(offset.phi-.17*direction,.08,3.07);
    if(layer!=="stars") {
      const eye=target.y+offset.radius*Math.cos(offset.phi);
      target.y+=Math.max(0,(layer==="sky"?1.3:.56)-eye);
    }
  }
  return {target,offset};
}

/** Aim relative to the hull's heading. At portrait aspect ratios the same
 * silhouette needs more distance to fit across the open part of the plot. */
export function shipFocusPose(unit: FormationUnit, position: readonly [number, number, number], heading: number, openAspect: number): OrbitPose {
  const sub = unit.domain === "subsurface";
  const target = new THREE.Vector3(...position);
  target.y += sub ? 0.12 : 0.28 * unit.visualScale;
  // Use more of the exposed canvas, especially in portrait, without clipping the bow on a turn.
  const halfFrameWidth = (sub ? 0.56 : openAspect < 0.8 ? 1.03 : 0.64) * Math.max(0.34, openAspect) * Math.tan(THREE.MathUtils.degToRad(verticalFov / 2));
  const distance = THREE.MathUtils.clamp(unit.clearanceRadius / halfFrameWidth, sub ? 4.6 : 4.25, 38);
  // Keep the underwater camera below the surface even on a tall phone.
  const polarAngle = sub ? Math.acos(Math.min(Math.cos(1.43), (-1.2 - target.y) / distance)) : THREE.MathUtils.degToRad(82);
  return { target, offset: new THREE.Spherical(distance, polarAngle, heading + (sub ? 0.52 : openAspect < 0.8 ? 1.22 : 0.96)) };
}

/** Layer gestures belong to the scene, never to the overlaid controls or the page. */
function bindLayerGestures(
  container: HTMLElement, controls: OrbitControls, memory: PlotViewMemory, step: (direction: -1 | 1) => void,
  readZoom: () => number, pinchTo: (zoom: number) => void, easeWheel?: (delta: number) => void,
) {
  const onScene = (target: EventTarget | null) => target instanceof Node && !!controls.domElement?.contains(target);
  function wheel(event: WheelEvent) {
    if (event.ctrlKey || event.altKey || event.metaKey || !onScene(event.target)) return;
    const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? container.clientHeight : 1;
    if (!event.shiftKey) {
      if (!easeWheel || !event.deltaY) return;
      event.preventDefault();
      event.stopPropagation();
      easeWheel(event.deltaY * scale);
      return;
    }
    event.preventDefault();
    event.stopPropagation(); // OrbitControls' ordinary wheel handler zooms the camera.
    const last = memory.wheelBurst;
    const burst = last && event.timeStamp - last.time < 210 ? last : { time: event.timeStamp, distance: 0, stepped: false };
    const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    burst.distance += delta * scale;
    burst.time = event.timeStamp;
    memory.wheelBurst = burst;
    if (!burst.stepped && Math.abs(burst.distance) >= 44) {
      burst.stepped = true;
      step(burst.distance < 0 ? -1 : 1);
    }
  }

  // A pinch or a twist changes the spacing vector; a layer swipe translates
  // both contacts together. Compare their endpoints after both fingers lift:
  // a touchscreen can report one finger moving a frame ahead of its partner.
  let fingers: { start: Touch; last: Touch }[] = [];
  let startZoom = 1;
  let pinching = false;
  let touchStarted = 0;
  let restoreRotation: boolean | undefined;
  function touchStart(event: TouchEvent) {
    const touches = Array.from(event.touches);
    startZoom = readZoom();
    touchStarted = event.timeStamp;
    pinching = false;
    fingers = touches.length === 2 && touches.every(touch => onScene(touch.target))
      ? touches.map(touch => ({ start: touch, last: touch })) : [];
    if (fingers.length === 2 && restoreRotation === undefined) {
      restoreRotation = controls.enableRotate;
      controls.enableRotate = false;
    }
  }
  function touchMove(event: TouchEvent) {
    if (fingers.length !== 2 || event.touches.length !== 2) return;
    const [a, b] = fingers;
    const current = Array.from(event.touches);
    const first = current.find(touch => touch.identifier === a.start.identifier);
    const second = current.find(touch => touch.identifier === b.start.identifier);
    if (!first || !second) return;
    const startSpan = Math.hypot(a.start.clientX - b.start.clientX, a.start.clientY - b.start.clientY);
    const span = Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY);
    if (span < 2 || startSpan < 2) return;
    if (!pinching) {
      const dy = first.clientY - a.start.clientY;
      const dy2 = second.clientY - b.start.clientY;
      const dx = first.clientX - a.start.clientX;
      const dx2 = second.clientX - b.start.clientX;
      // Two parallel vertical fingers can arrive on different frames. Let their
      // release decide a layer swipe; reserve zoom for a genuine change of span.
      if (dy * dy2 >= 0 && Math.abs(dy) + Math.abs(dy2) > 1.5 * (Math.abs(dx) + Math.abs(dx2))) {
        const oneStationary = Math.min(Math.hypot(dx, dy), Math.hypot(dx2, dy2)) < 3;
        const verticalSpan = Math.abs(a.start.clientY - b.start.clientY) > 0.65 * startSpan;
        if (!oneStationary || !verticalSpan || event.timeStamp - touchStarted < 100) return;
      }
      if (Math.abs(span - startSpan) < 2) return;
      pinching = true;
    }
    pinchTo(startZoom * startSpan / span);
  }
  function touchEnd(event: TouchEvent) {
    if (!event.touches.length) restoreSingleFingerOrbit();
    if (fingers.length !== 2) return;
    for (const touch of Array.from(event.changedTouches)) {
      const finger = fingers.find(({ start }) => start.identifier === touch.identifier);
      if (finger) finger.last = touch;
    }
    if (event.touches.length) return;
    const [a, b] = fingers;
    fingers = [];
    const dx = a.last.clientX - a.start.clientX;
    const dy = a.last.clientY - a.start.clientY;
    const dx2 = b.last.clientX - b.start.clientX;
    const dy2 = b.last.clientY - b.start.clientY;
    const span = Math.hypot(a.start.clientX - b.start.clientX, a.start.clientY - b.start.clientY);
    const parallel = Math.hypot(dx - dx2, dy - dy2) <= Math.max(18, span * 0.2);
    if (parallel && dy * dy2 > 0 && Math.min(Math.abs(dy), Math.abs(dy2)) >= 54
      && Math.abs(dx) < Math.abs(dy) * 0.58 && Math.abs(dx2) < Math.abs(dy2) * 0.58) {
      if (pinching) pinchTo(startZoom);
      step(dy < 0 ? -1 : 1);
    } else if (span >= 2) {
      // Resolve a quick, one-finger-anchored vertical pinch even when it ended
      // before both contacts provided enough motion samples to disambiguate it.
      const finalSpan = Math.hypot(a.last.clientX - b.last.clientX, a.last.clientY - b.last.clientY);
      if (finalSpan >= 2 && (pinching || Math.abs(finalSpan - span) > 3)) pinchTo(startZoom * span / finalSpan);
    }
  }
  function restoreSingleFingerOrbit() {
    if (restoreRotation === undefined) return;
    controls.enableRotate = restoreRotation;
    restoreRotation = undefined;
  }
  function touchCancel() {
    fingers = [];
    restoreSingleFingerOrbit();
  }
  container.addEventListener("wheel", wheel, { capture: true, passive: false });
  container.addEventListener("touchstart", touchStart, { passive: true });
  container.addEventListener("touchmove", touchMove, { passive: true });
  container.addEventListener("touchend", touchEnd, { passive: true });
  container.addEventListener("touchcancel", touchCancel);
  return () => {
    restoreSingleFingerOrbit();
    container.removeEventListener("wheel", wheel, true);
    container.removeEventListener("touchstart", touchStart);
    container.removeEventListener("touchmove", touchMove);
    container.removeEventListener("touchend", touchEnd);
    container.removeEventListener("touchcancel", touchCancel);
  };
}

export function createPlotNavigation(options: {
  container: HTMLElement;
  framingArea: HTMLElement;
  fallback: HTMLElement;
  activeCanvas?: HTMLCanvasElement;
  camera: THREE.PerspectiveCamera;
  layer: ViewLayer;
  memory: PlotViewMemory;
  motion: FormationMotionState;
  elapsed: () => number;
  reduced: boolean;
  onTelemetry: (value: Telemetry) => void;
  onKey: (value: string) => void;
  onLayerStep: (direction: -1 | 1) => void;
  zoomLayer?: ViewLayer;
  trials?: boolean;
  skyTarget?: {azimuth:number; altitude:number; aboveHorizon:boolean};
  live?: LiveFleet;
  leaveSubject?: () => void;
  onZoomLayer: (layer: ViewLayer) => void;
  onStillFrame: () => void;
  onInterrupt?: () => void;
  transferring?: () => boolean;
}) {
  const { container, framingArea, fallback, camera, motion, memory, reduced } = options;
  let zoomLayer = options.zoomLayer ?? options.layer;
  const initialLayer = zoomLayer;
  const config = VIEW_CONFIG[initialLayer];
  const saved = memory.views[initialLayer];
  const roster = [...motion.keys()].join("|");
  const units = [...motion.values()].map(({ target }) => target);
  const members = () => units.filter(unit => formationUnitForView(unit, zoomLayer));
  const preferredUnit = (domain: "surface" | "subsurface") => units.find(unit => unit.domain === domain && unit.key === saved?.shipKey)
    ?? units.find(unit => unit.domain === domain);
  const ship = preferredUnit("surface");
  const submarine = preferredUnit("subsurface");
  const focusUnit = () => zoomLayer === "subsurface" && submarine ? submarine : ship;
  const defaultPose = orbitPose(new THREE.Vector3(...config.camera), new THREE.Vector3(...config.target));
  const start = memory.last?.pose ?? saved?.pose ?? defaultPose;
  const controls = new OrbitControls(camera, options.activeCanvas ?? fallback);
  controls.enablePan = false;
  controls.enableDamping = !reduced;
  controls.dampingFactor = 0.18;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 2;
  controls.touches.TWO = null; // The span gesture below shares input with two-finger layer changes.
  controls.minPolarAngle = config.minPolarAngle;
  controls.maxPolarAngle = config.maxPolarAngle;
  // The zoom coordinate is bounded independently of orbit radius. Looking
  // toward the sky can have a short local orbit despite a high viewing level.
  controls.minDistance = 0.3;
  controls.maxDistance = 1000;
  let manual = saved?.manual ?? false;
  let zoom = saved?.zoom ?? presetZoom[initialLayer];
  let flight: { start: OrbitPose; end: OrbitPose; time: number | null; duration:number } | null = null;
  let automaticFlight=initialLayer==="air";
  let followKey = "", closeWatch = false;
  const normalNear=camera.near;
  let closeMinimum=.032;
  function closeFocus(active:boolean, distance=.094) {
    closeWatch=active;
    const limits=closeOrbit(distance);
    closeMinimum=limits.minimum;
    controls.minDistance=active ? closeMinimum : .3;
    const near=active ? limits.near : Math.min(normalNear,Math.max(.0002,controls.getDistance()*.12));
    if(camera.near!==near) {
      camera.near=near;
      camera.updateProjectionMatrix();
    }
  }
  let followStart = 0, followInterrupted = false;
  const followFrom = orbitPose(camera.position, controls.target);
  const followTo = orbitPose(camera.position, controls.target);
  let wheelTravel: { from: number; to: number; time: number | null } | null = null;
  let frame = 0;
  let onDisplay = false;
  let lastDamping: number | null = null;
  let initialized = false;
  let openAspect = 1;
  let detailRange = 25;
  let lastRadius = 0;
  let zoomOrigin: { pose: OrbitPose; routePose: OrbitPose; level: number } | undefined;
  const zoomPose = orbitPose(camera.position, controls.target);
  let previousWidth = 0;
  let previousHeight = 0;
  let previousLeft = -1;
  let previousOpen = 0;
  const fleet = options.live?.current;
  const match = fleet && container.closest(".live-match");
  const header = match?.querySelector<HTMLElement>(".live-header");
  const status = match?.querySelector<HTMLElement>(".live-center");
  const orders = match?.querySelector<HTMLElement>(".live-orders");
  let waterTop = 0;
  let waterBottom = 0;
  const liveSample = framePose();
  const sample = orbitPose(camera.position, controls.target);
  const forecast = orbitPose(camera.position, controls.target);
  let flightFrame=0;
  const direction = new THREE.Vector3();
  const projected = new THREE.Vector3();
  const bow = new THREE.Vector3();
  const worldPoint = new THREE.Vector3();
  let fallbackUnits: { element: HTMLElement; unit: FormationUnit | undefined }[] = [];
  const skyTarget = options.skyTarget;
  const sunRay = skyTarget?.aboveHorizon ? horizontalVector(skyTarget.azimuth, skyTarget.altitude) : null;
  let fallbackSun: HTMLElement | undefined;
  function refreshFallback() {
    // The retained canvas already owns input on a normal camera transfer.
    // Query the current DOM only when we actually need its projected poses.
    if (controls.domElement !== fallback) return;
    fallbackSun = sunRay ? fallback.querySelectorAll<HTMLElement>(".fallback-sun")[0] : undefined;
    fallbackUnits = Array.from(fallback.querySelectorAll<HTMLElement>("[data-unit-id]"), element => ({
      element, unit: motion.get(element.dataset.unitId!)?.target,
    }));
    if (initialized) report();
  }
  refreshFallback();

  function report() {
    camera.updateMatrixWorld();
    camera.getWorldDirection(direction);
    lastRadius = camera.position.distanceTo(controls.target);
    const distance = Math.round(lastRadius * 10) / 10;
    const telemetry = { ...viewTelemetryFromDirection(direction.x, direction.y, direction.z), distance };
    options.onTelemetry(telemetry);
    if (controls.domElement === fallback) {
      // Never interleave style writes and client-size reads for every hull.
      const halfWidth = container.clientWidth * 0.5;
      const halfHeight = container.clientHeight * 0.5;
      const horizontal = Math.hypot(direction.x, direction.z);
      const horizon = 50 * (waterTop + waterBottom) / previousHeight + 50 * direction.y / (horizontal * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      fallback.style.setProperty("--plot-horizon", `${THREE.MathUtils.clamp(horizon, -100, 100).toFixed(2)}%`);
      if (fallbackSun && sunRay) {
        // Project the same bearing and angular radius during context loss.
        projected.set(sunRay.x, sunRay.y, sunRay.z).transformDirection(camera.matrixWorldInverse);
        const depth = -projected.z;
        fallbackSun.hidden = depth < .05;
        if (!fallbackSun.hidden) {
          const diameter = Number(fallbackSun.dataset.tangent) * (2 * halfHeight) * camera.projectionMatrix.elements[5] / depth;
          projected.applyMatrix4(camera.projectionMatrix);
          fallbackSun.style.left = `${(1 + projected.x) * 50}%`;
          fallbackSun.style.top = `${(1 - projected.y) * 50}%`;
          fallbackSun.style.width = `${diameter}px`;
        }
      }
      projectFleet(halfWidth, halfHeight);
    }
    return telemetry;
  }
  function projectFleet(halfWidth: number, halfHeight: number) {
    for (const { element, unit } of fallbackUnits) {
      if (!unit) continue;
      const pose = fleet && livePose(fleet.state, unit, liveSample) ? liveSample : unit;
      worldPoint.fromArray(pose.position);
      projected.copy(worldPoint).project(camera);
      bow.set(Math.cos(pose.heading), 0, -Math.sin(pose.heading)).add(worldPoint).project(camera);
      const dx = (bow.x - projected.x) * halfWidth;
      const dy = -(bow.y - projected.y) * halfHeight;
      const angle = Math.atan2(dy, dx);
      element.style.left = `${(projected.x + 1) * 50}%`;
      element.style.top = `${(1 - projected.y) * 50}%`;
      element.style.visibility = projected.z >= -1 && projected.z <= 1 ? "" : "hidden";
      const scale = THREE.MathUtils.clamp(Math.hypot(dx, dy) / 20, 0.25, 5);
      element.style.transform = `translate(-50%, -50%) rotate(${angle}rad) scale(${scale * pose.visualScale})`;
    }
  }

  // The accessible renderer has no WebGL animation loop. Reuse its camera
  // and cached nodes on each new match snapshot, including context loss.
  function paintFallback() {
    if (initialized && controls.domElement === fallback) projectFleet(previousWidth / 2, previousHeight / 2);
  }
  if (fleet) fleet.paintFallback = paintFallback;

  function applyPose(pose: OrbitPose) {
    const limits = VIEW_CONFIG[zoomLayer];
    controls.minPolarAngle = Math.min(limits.minPolarAngle, pose.offset.phi);
    if(zoomLayer==="subsurface" && !closeWatch && pose.target.y < -1.2) {
      // The orbit can be several times longer on a portrait screen. Even
      // after the user tilts the view, the eye must remain below the waves.
      const limit=Math.acos(Math.min(1,(-1.2-pose.target.y)/pose.offset.radius));
      controls.minPolarAngle=Math.max(controls.minPolarAngle,limit);
    }
    controls.maxPolarAngle = Math.max(zoomLayer==="sky"?3.095:limits.maxPolarAngle, pose.offset.phi);
    if(followKey.startsWith("inspect/seafloor/")) {
      controls.minPolarAngle = .12;
      controls.maxPolarAngle = 1.43;
    }
    // While leaving a macro view the first few eased samples are inside
    // the normal orbit limit. A forced dolly here looks like a pinch and
    // can skip from the deck into the Stars layer during a launch.
    controls.minDistance = Math.min(closeWatch ? closeMinimum : .3, pose.offset.radius);
    if(!closeWatch) {
      const near=Math.min(normalNear,Math.max(.0002,pose.offset.radius*.12));
      if(camera.near!==near) {
        camera.near=near;
        camera.updateProjectionMatrix();
      }
    }
    lastRadius = pose.offset.radius;
    controls.target.copy(pose.target);
    const {radius,phi,theta}=pose.offset;
    camera.position.setFromSphericalCoords(radius,THREE.MathUtils.clamp(phi,controls.minPolarAngle,controls.maxPolarAngle),theta).add(controls.target);
    camera.lookAt(controls.target);
  }
  function requestFrame() {
    if (!frame && !reduced) frame = onDisplay ? -1 : requestAnimationFrame(advance);
  }
  function advance(time: number) {
    frame = 0;
    if (wheelTravel || flight) lastDamping = null;
    if (wheelTravel) {
      wheelTravel.time ??= time - 8;
      const t = Math.min(1, (time - wheelTravel.time) / 120);
      const level = THREE.MathUtils.lerp(wheelTravel.from, wheelTravel.to, 1 - (1 - t) ** 3);
      if (t === 1) wheelTravel = null;
      applyZoom(level);
      if (wheelTravel) requestFrame();
    } else if (flight) {
      // Scene preparation can be expensive. Start travel at the first display frame.
      flight.time ??= time;
      flightFrame=time;
      const progress = (time - flight.time) / flight.duration;
      interpolateOrbit(flight.start, flight.end, progress, sample);
      applyPose(sample);
      report();
      if (progress < 1) requestFrame();
      else {
        flight = null;
        controls.update();
      }
    } else {
      // OrbitControls applies a fixed fraction on update, including calls
      // triggered by input. Scale only the autonomous coast and restore the
      // input setting so the same gesture has the same weight at any Hz.
      const dt = lastDamping === null ? 1 / 60 : (time - lastDamping) / 1000;
      lastDamping = time;
      if (dt <= 0) return requestFrame();
      controls.dampingFactor = frameGain(.18, Math.min(.25, dt));
      const moving = controls.update();
      controls.dampingFactor = .18;
      if (moving) requestFrame();
      else lastDamping = null;
    }
  }
  function move(pose: OrbitPose, animate: boolean, source?:ViewLayer) {
    zoomOrigin = undefined;
    wheelTravel = null;
    if (animate && !reduced) {
      const current=orbitPose(camera.position,controls.target);
      const handoff=source && options.transferring?.() ? viewTransfer(source,zoomLayer) : null;
      const start=handoff ? incomingOrbit(current,pose,zoomLayer,handoff.direction) : current;
      if(handoff)applyPose(start);
      const duration=handoff ? 1000*handoff.seconds+145 : 550;
      flight = { start, end: pose, time: null, duration };
      requestFrame();
    } else {
      flight = null;
      applyPose(pose);
      controls.update();
      report();
      options.onStillFrame();
    }
  }
  function focusPose(unit: FormationUnit) {
    const transition = motion.get(unit.key)!;
    const hull = sampleFormationMotion(transition, options.elapsed(), reduced);
    return shipFocusPose(unit, hull.position, hull.heading, openAspect);
  }
  // The same distance parameter determines aim and tilt in either direction.
  // Thresholds for the layer label have no effect on the camera transform.
  function zoomWeight(radius: number) {
    return THREE.MathUtils.smoothstep(Math.log(radius / detailRange), Math.log(0.7), Math.log(2.7));
  }
  function celestialPose(layer: ViewLayer) {
    const body=options.skyTarget;
    if (!body?.aboveHorizon) {
      const {camera,target}=VIEW_CONFIG[layer];
      return orbitPose(new THREE.Vector3(...camera),new THREE.Vector3(...target));
    }
    const altitude=THREE.MathUtils.clamp(body.altitude, layer==="sky"?10:0,87);
    const pose=new THREE.Spherical(15,Math.PI/2+THREE.MathUtils.degToRad(altitude),-THREE.MathUtils.degToRad(body.azimuth));
    // Raise the aim point with elevation so the observer stays above water.
    return {offset:pose, target:new THREE.Vector3(0,1.3-15*Math.cos(pose.phi),0)};
  }
  function openingPose() {
    const initialLayer=zoomLayer;
    const config=VIEW_CONFIG[initialLayer];
    const defaultPose=orbitPose(new THREE.Vector3(...config.camera),new THREE.Vector3(...config.target));
    if (options.trials && initialLayer==="sky") return celestialPose(initialLayer);
    if (options.live && initialLayer==="surface") {
      const focal = previousHeight / (2 * Math.tan(THREE.MathUtils.degToRad(verticalFov / 2)));
      const radius = fleetDistance(focal, previousOpen, waterBottom - waterTop);
      return orbitPose(new THREE.Vector3(0, 12, 21).setLength(radius), new THREE.Vector3());
    }
    if (options.trials && units[0]?.drill && (initialLayer === "surface" || initialLayer === "subsurface" || initialLayer === "air")
      && units.some(unit => unit.domain === initialLayer)) {
      return trialDrillPose(motion, initialLayer, options.elapsed(), openAspect, verticalFov);
    }
    if (options.trials && initialLayer==="surface" && ship) {
      const pose=focusPose(ship);
      // Open up the sky above the horizon while keeping the deck readable.
      // Portrait has more sky above the same angular width of vessel.
      pose.offset.phi=THREE.MathUtils.degToRad(openAspect<.8 ? 89.8 : 88.4);
      pose.target.y+=Math.min(.62,pose.offset.radius*.073);
      return pose;
    }
    if (options.trials && initialLayer==="air") {
      const plane=units.find(u=>u.domain==="air");
      if (plane) {
        const pose=focusPose(plane);
        pose.offset.radius=Math.max(2.75,2.7/openAspect);
        pose.offset.phi=1.47;
        pose.target.y+=.08;
        return pose;
      }
    }
    if (initialLayer === "air") {
      const close = ship ? focusPose(ship) : orbitPose(new THREE.Vector3(...VIEW_CONFIG.surface.camera), new THREE.Vector3(...VIEW_CONFIG.surface.target));
      const radius = detailRange * 2.25;
      const lift = zoomWeight(radius) - zoomWeight(detailRange);
      close.target.y += detailRange * 0.09 * lift;
      close.offset.set(radius, close.offset.phi - 0.66 * lift,
        memory.last?.layer === "surface" ? memory.last.pose.offset.theta : close.offset.theta);
      return groupPose(close, true);
    }
    const count=members().length;
    if (initialLayer === "subsurface" && count === 1 && submarine) return focusPose(submarine);
    return initialLayer === "surface" && count === 1 && ship ? focusPose(ship) : groupPose(defaultPose);
  }
  function groupPose(base: OrbitPose, anchored = false) {
    const layer=zoomLayer;
    const config=VIEW_CONFIG[layer];
    const visible=members();
    if (!visible.length) return base;
    const center = new THREE.Box3();
    for (const member of visible) center.expandByPoint(worldPoint.fromArray(member.position));
    const target = anchored ? base.target : center.getCenter(new THREE.Vector3());
    const fitCamera = camera.clone();
    fitCamera.aspect = openAspect;
    const minimumRange = anchored ? base.offset.radius : config.minDistance;
    const offset=base.offset.clone();
    const fit=()=>{
      fitCamera.position.setFromSpherical(offset).setLength(minimumRange).add(target);
      return formationFrameDistance(fitCamera, target, motion, options.elapsed(), layer);
    };
    offset.radius=fit();
    if(layer==="subsurface" && target.y+offset.radius*Math.cos(offset.phi)>-1.25) {
      // Flatten long orbits, then refit at the new angle. A small margin
      // allows for additional range needed by the altered silhouette.
      offset.phi=Math.acos(THREE.MathUtils.clamp((-1.55-target.y)/offset.radius,-1,1));
      offset.radius=fit();
    }
    return {target,offset};
  }
  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    const left = framingArea.offsetLeft;
    const open = framingArea.offsetWidth || width;
    const top = Math.max(header ? header.offsetTop + header.offsetHeight : 0,
      status ? status.offsetTop + status.offsetHeight : 0);
    const bottom = orders?.offsetTop ?? height;
    if (initialized && width === previousWidth && height === previousHeight && left === previousLeft
      && open === previousOpen && top === waterTop && bottom === waterBottom) return;
    waterTop = top;
    waterBottom = bottom;
    previousWidth = width;
    previousHeight = height;
    previousLeft = left;
    previousOpen = open;
    openAspect = open / height;
    detailRange = ship ? focusPose(ship).offset.radius : 25;
    camera.aspect = width / height;
    updateProjection();
    if (!initialized) {
      initialized = true;
      applyPose(start);
      let destination = saved?.pose ?? defaultPose;
      // A first single ship gets a close view; imported or bulk-selected fleets
      // retain the complete formation overview. Manual orbit survives roster edits.
      if (fleet || (options.trials && !(manual && saved?.roster===roster)) || (!manual && (!saved || saved.roster !== roster))) {
        destination = openingPose();
      }
      const returning = memory.last && (memory.last.layer !== initialLayer || memory.last.pose !== destination);
      move(destination, !fleet && Boolean(returning),memory.last?.layer);
    } else if (!manual && members().length) {
      move(openingPose(), false);
    } else {
      report();
      options.onStillFrame();
    }
  }
  function interrupt() {
    lastDamping = null;
    options.onInterrupt?.();
    followInterrupted = true;
    flight = null;
    wheelTravel = null;
    manual = true;
  }
  function updateProjection() {
    if (!previousWidth || !previousHeight) return;
    // Ease from the uncovered ship-framing area to a centered sky. The
    // principal point never snaps when the corresponding scene label changes.
    const weight = 1 - THREE.MathUtils.smoothstep(zoom, 2.7, presetZoom.sky);
    const offset = (previousWidth / 2 - previousLeft - previousOpen / 2) * weight;
    const vertical = (previousHeight - waterTop - waterBottom) / 2;
    if (offset !== 0 || vertical !== 0) camera.setViewOffset(previousWidth, previousHeight, offset, vertical, previousWidth, previousHeight);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  function changeZoomLayer(next: ViewLayer) {
    if (zoomLayer === next) return;
    automaticFlight=false;
    followKey="";
    zoomLayer = next;
    options.onZoomLayer(next);
  }
  function updateZoomLayer(previous: number) {
    let next = zoomLayer;
    if (zoom > previous) {
      for (const band of zoomBands) if (next === band.lower && zoom >= band.outward) next = band.upper;
    } else {
      for (let i = zoomBands.length - 1; i >= 0; i--) {
        const band = zoomBands[i];
        if (next === band.upper && zoom <= band.inward) next = band.lower;
      }
    }
    changeZoomLayer(next);
  }
  function pathPose(level: number, surface: OrbitPose) {
    // The two scenes can have widely separated subjects. Track the
    // submarine until the renderer hands off to the surface, using its
    // own framing scale so pulling back always increases the distance.
    if (submarine && zoomLayer === "subsurface") {
      const pose = focusPose(submarine);
      pose.offset.radius *= level / presetZoom.subsurface;
      return pose;
    }
    const radius = detailRange * level;
    const rise = zoomWeight(radius) - zoomWeight(detailRange);
    const overheadPhi = surface.offset.phi - 0.66 * rise;
    const sky = THREE.MathUtils.smootherstep(Math.log(level), Math.log(2.25), Math.log(4.2));
    const stars = THREE.MathUtils.smootherstep(Math.log(level), Math.log(4.2), Math.log(6.2));
    const depth = submarine ? 0 : 1 - THREE.MathUtils.smoothstep(level, 0.46, 0.82);
    const target = surface.target.clone();
    const phi = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(THREE.MathUtils.lerp(overheadPhi, 1.48, depth), 1.91, sky), 2.5, stars);
    const surfaceEye = surface.target.y + detailRange * 0.09 * rise + radius * Math.cos(overheadPhi);
    let eye = THREE.MathUtils.lerp(surfaceEye, detailRange * 0.95 + 5 + 1.8 * level, sky);
    if (!submarine && level < 0.82) {
      eye = level < 0.62
        ? THREE.MathUtils.lerp(-3.75, -0.35, THREE.MathUtils.smoothstep(level, 0.39, 0.62))
        : THREE.MathUtils.lerp(-0.35, surfaceEye, THREE.MathUtils.smoothstep(level, 0.62, 0.82));
    }
    target.y = eye - radius * Math.cos(phi);
    return { target, offset: new THREE.Spherical(radius, phi, surface.offset.theta) };
  }
  function followZoom(next: number, previousRadius: number) {
    next = THREE.MathUtils.clamp(next, minZoom, maxZoom);
    if (Math.abs(zoom - next) < 0.0000001 || previousRadius <= 0) return;
    if(closeWatch) {
      // Deck watch has its own macro lens. Pinching a sailor or davit
      // should never cross the normal surface/subsurface layer threshold.
      const radius=THREE.MathUtils.clamp(previousRadius*next/zoom,closeMinimum,Math.max(12,previousRadius));
      camera.position.sub(controls.target).setLength(radius).add(controls.target);
      lastRadius=radius;
      zoom=next;
      return;
    }
    const surface = ship ? focusPose(ship) : orbitPose(new THREE.Vector3(...VIEW_CONFIG.surface.camera), new THREE.Vector3(...VIEW_CONFIG.surface.target));
    if (!zoomOrigin) {
      const pose = orbitPose(camera.position, controls.target);
      pose.offset.radius = previousRadius;
      zoomOrigin = { pose, level: zoom, routePose: pathPose(zoom, surface) };
    }
    const origin = zoomOrigin;
    const base = origin.routePose;
    const previous = zoom;
    zoom = next;
    updateZoomLayer(previous);
    const goal = pathPose(next, surface);
    // Keep the original orbit for the return leg. Only carry its offsets
    // inside its own scene, since the other hull has a separate origin.
    const underwater = !!submarine && zoomLayer === "subsurface";
    const submergedEyeLimit = -1.2;
    const crossed = submarine && (base.target.y < submergedEyeLimit) !== underwater;
    const retain = crossed ? 0 : underwater ? 1 : 1 - THREE.MathUtils.smootherstep(Math.abs(Math.log2(next / origin.level)), 0, 1);
    const radius = goal.offset.radius * (origin.pose.offset.radius / base.offset.radius) ** retain;
    const phi = THREE.MathUtils.clamp(goal.offset.phi + (origin.pose.offset.phi - base.offset.phi) * retain, 0.08, 3.06);
    const eyeOffset = origin.pose.target.y + origin.pose.offset.radius * Math.cos(origin.pose.offset.phi)
      - (base.target.y + base.offset.radius * Math.cos(base.offset.phi));
    zoomPose.offset.set(radius, phi, origin.pose.offset.theta);
    zoomPose.target.copy(goal.target);
    zoomPose.target.x += (origin.pose.target.x - base.target.x) * retain;
    zoomPose.target.z += (origin.pose.target.z - base.target.z) * retain;
    if (underwater) {
      // Keep the sightline on the hull and lower the pitch as needed
      // to keep the eye submerged in a tall phone's longer orbit.
      zoomPose.target.y += (origin.pose.target.y - base.target.y) * retain;
      const belowWater = Math.acos(THREE.MathUtils.clamp((submergedEyeLimit - zoomPose.target.y) / radius, -1, 1));
      zoomPose.offset.phi = Math.max(phi, belowWater);
    } else {
      zoomPose.target.y += goal.offset.radius * Math.cos(goal.offset.phi) + eyeOffset * retain - radius * Math.cos(phi);
    }
    updateProjection();
    applyPose(zoomPose);
  }
  function applyZoom(next: number) {
    followZoom(next, controls.getDistance());
    controls.update();
    report();
    options.onStillFrame();
  }
  function zoomTo(level: number) {
    interrupt();
    applyZoom(level);
  }
  function easeWheel(delta: number) {
    const from = zoom;
    const accumulated = wheelTravel?.to ?? from;
    const to = THREE.MathUtils.clamp(accumulated * 0.95 ** (-0.02 * delta), minZoom, maxZoom);
    interrupt();
    wheelTravel = { from, to, time: null };
    requestFrame();
  }
  function onChange() {
    const radius = controls.getDistance();
    // The Sky layer pivots about a point well above sea level. Raising the
    // gaze must never put the observing eye underneath the moving surface.
    if (!closeWatch && zoomLayer==="sky" && camera.position.y<1.3) {
      controls.target.y+=1.3-camera.position.y;
      camera.position.y=1.3;
    }
    if (!flight && lastRadius > 0) {
      if (Math.abs(radius - lastRadius) > 0.00001) {
        const requested = THREE.MathUtils.clamp(zoom * radius / lastRadius, minZoom, maxZoom);
        if (Math.abs(requested - zoom) > 0.0000001) followZoom(requested, lastRadius);
        else {
          // OrbitControls already applied a native dolly at the end of the route.
          const pose = orbitPose(camera.position, controls.target);
          pose.offset.radius = lastRadius;
          applyPose(pose);
        }
      }
      else if (zoomOrigin && (Math.abs(controls.getPolarAngle() - zoomPose.offset.phi) > 0.0001
        || Math.abs(controls.getAzimuthalAngle() - zoomPose.offset.theta) > 0.0001)) zoomOrigin = undefined;
    }
    report();
    options.onStillFrame();
    requestFrame();
  }
  function focus() {
    const unit = focusUnit();
    if (!unit || !initialized) return;
    if (options.trials && unit.drill && (zoomLayer === "surface" || zoomLayer === "air" || zoomLayer === "subsurface")) {
      manual = false;
      zoom = presetZoom[zoomLayer];
      updateProjection();
      move(trialDrillPose(motion, zoomLayer, options.elapsed(), openAspect, verticalFov), true);
      options.onKey("Framed all five performers.");
      return;
    }
    manual = true;
    const next = unit.domain === "subsurface" ? "subsurface" : "surface";
    zoom = presetZoom[next];
    changeZoomLayer(next);
    updateProjection();
    move(focusPose(unit), true);
    options.onKey(`Focused on ${unit.type.replaceAll("-", " ")}.`);
  }

  // Observe input on the scene only. A drag, pinch, wildlife greeting or HUD
  // interaction cancels the pair; every ordinary orbit/zoom stays available.
  let press: PointerEvent | null = null;
  let previousTap: PointerEvent | null = null;
  function cancelTap() {
    press = null;
    previousTap = null;
  }
  function pointerDown(event: PointerEvent) {
    const target = event.target;
    if (!focusUnit() || !event.isPrimary || event.button !== 0 || !(target instanceof Element)
      || !controls.domElement?.contains(target) || target.closest(".wildlife-creature")) {
      cancelTap();
      return;
    }
    press = event;
  }
  function pointerMove(event: PointerEvent) {
    if (press?.pointerId === event.pointerId && Math.hypot(event.clientX - press.clientX, event.clientY - press.clientY) > 7) cancelTap();
  }
  function pointerUp(event: PointerEvent) {
    if (!press || press.pointerId !== event.pointerId) return;
    const travel = Math.hypot(event.clientX - press.clientX, event.clientY - press.clientY);
    if (event.defaultPrevented || event.timeStamp - press.timeStamp > 400 || travel > 7) {
      cancelTap();
      return;
    }
    press = null;
    if (!closeWatch && previousTap && previousTap.pointerType === event.pointerType && event.timeStamp - previousTap.timeStamp <= 350
      && Math.hypot(previousTap.clientX - event.clientX, previousTap.clientY - event.clientY) <= 22) {
      previousTap = null;
      focus();
    } else previousTap = event;
  }
  function keyDown(event: KeyboardEvent) {
    if (event.target !== container || event.ctrlKey || event.altKey || event.metaKey) return;
    if (closeWatch && (event.key==="Escape" || event.key.toLowerCase()==="f")) {
      event.preventDefault();
      event.stopPropagation();
      options.leaveSubject?.();
      return;
    }
    if (focusUnit() && event.key.toLowerCase() === "f") {
      event.preventDefault();
      if (!event.repeat) focus();
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "+", "=", "-", "_"].includes(event.key)) return;
    event.preventDefault();
    interrupt();
    const pose = orbitPose(camera.position, controls.target);
    const offset = pose.offset;
    const zoomIn = event.key === "+" || event.key === "=";
    const zoomOut = event.key === "-" || event.key === "_";
    if (zoomIn || zoomOut) {
      applyZoom(zoom * (zoomIn ? 1 / 1.13 : 1.13));
    } else {
      if (event.key === "ArrowLeft") offset.theta -= 0.12;
      if (event.key === "ArrowRight") offset.theta += 0.12;
      if (event.key === "ArrowUp") offset.phi -= 0.08;
      if (event.key === "ArrowDown") offset.phi += 0.08;
      offset.phi = THREE.MathUtils.clamp(offset.phi, controls.minPolarAngle, controls.maxPolarAngle);
      offset.radius = THREE.MathUtils.clamp(offset.radius, controls.minDistance, controls.maxDistance);
      move(pose, false);
    }
    const telemetry = report();
    options.onKey(`View ${telemetry.heading} degrees ${telemetry.direction}, elevation ${telemetry.elevation} degrees, range ${telemetry.distance.toFixed(1)}.`);
  }
  controls.addEventListener("start", interrupt);
  controls.addEventListener("change", onChange);
  container.addEventListener("keydown", keyDown);
  container.addEventListener("pointerdown", pointerDown);
  container.addEventListener("pointermove", pointerMove);
  container.addEventListener("pointerup", pointerUp);
  container.addEventListener("pointercancel", cancelTap);
  const unbindLayerGestures = bindLayerGestures(container, controls, memory, options.onLayerStep,
    () => zoom, zoomTo, !reduced ? easeWheel : undefined);
  function remember(){
    if(!initialized)return;
    const current=orbitPose(camera.position,controls.target);
    if(!closeWatch)memory.views[zoomLayer]={pose:flight?.end??current,zoom,roster,manual,shipKey:focusUnit()?.key};
    memory.last={layer:zoomLayer,pose:current};
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  observer.observe(framingArea);
  for (const panel of [header, status, orders]) if (panel) observer.observe(panel);
  return {
    connect(element: HTMLElement) {
      if (controls.domElement === element) return;
      controls.disconnect();
      controls.connect(element);
      if (element === fallback) refreshFallback();
      else report();
    },
    focus,
    get automaticFlight(){ return automaticFlight; },
    // The camera may still be above water during a transfer. Use the
    // settled formation pose to place the first schools in world space.
    openingSightline() {
      const { target, offset } = openingPose();
      return { eye: new THREE.Vector3().setFromSpherical(offset).add(target), target };
    },
    // Surface and Air share a world. Keep its current geometry, input
    // capture, animation clock, and camera alive when changing the preset.
    switchAboveWater(next:ViewLayer) {
      if(!initialized || !aboveWater(next) || !aboveWater(zoomLayer))return false;
      remember();
      const prior=memory.views[next];
      zoomLayer=next;
      automaticFlight=next==="air";
      followKey="";
      closeFocus(false);
      manual=Boolean(prior?.manual && prior.roster===roster);
      zoom=manual && prior ? prior.zoom : presetZoom[next];
      updateProjection();
      move(manual && prior ? prior.pose : openingPose(),true);
      return true;
    },
    trackAircraft(){ automaticFlight=true; },
    reframe() { followKey=""; },
    recenter() {
      followKey=""; closeFocus(false);
      automaticFlight=zoomLayer==="air";
      manual=false;
      zoom=presetZoom[zoomLayer];
      updateProjection();
      move(openingPose(),true);
    },
    // Move towards a subject that itself moves during the transition. Once
    // the player takes the controls, preserve their orbit around the subject.
    follow(key:string, point:THREE.Vector3, radius:number, phi:number, theta:number, elapsed:number) {
      if(!initialized) return;
      if(key!==followKey) {
        followKey=key;
        closeFocus(key.startsWith("inspect/"),radius);
        if(closeWatch) zoom=1;
        followInterrupted=false;
        followFrom.target.copy(controls.target);
        followFrom.offset.setFromVector3(camera.position.clone().sub(controls.target));
        followStart=elapsed;
        flight=null; wheelTravel=null; zoomOrigin=undefined;
      }
      if(followInterrupted) {
        if(!flight) {
          camera.position.sub(controls.target).add(point);
          controls.target.copy(point);
        }
        return;
      }
      followTo.target.copy(point);
      followTo.offset.set(radius/Math.min(1,Math.max(.34,openAspect)),phi,theta);
      interpolateOrbit(followFrom,followTo,reduced ? 1 : (elapsed-followStart)/.72,sample);
      applyPose(sample);
      report();
    },
    findBody() { move(celestialPose(zoomLayer),true); },
    findAurora() { move(orbitPose(new THREE.Vector3(...VIEW_CONFIG.sky.camera),new THREE.Vector3(...VIEW_CONFIG.sky.target)),true); },
    track(point:THREE.Vector3, reframe?:number, angle=1.32) {
      if (!initialized || (flight && !reframe)) return;
      if(followKey) {followKey=""; closeFocus(false); zoom=1;}
      if (reframe) {
        flight = null;
        const target=point.clone();
        applyPose({target,offset:new THREE.Spherical(reframe/Math.min(1,Math.max(.34,openAspect)),angle,.82)});
        report();
      } else {
        camera.position.sub(controls.target).add(point);
        controls.target.copy(point);
      }
    },
    refreshFallback,
    get orbitRadius(){return controls.getDistance();},
    useRenderClock(enabled: boolean) {
      if (onDisplay === enabled) return;
      onDisplay = enabled;
      lastDamping = null;
      if (!frame) return;
      if (frame > 0) cancelAnimationFrame(frame);
      frame = 0;
      requestFrame();
    },
    // Sample the actual easing curve for a pending paint page. This is
    // independent of the live eye and never advances the user's controls.
    forecastSky(eye:THREE.PerspectiveCamera,seconds:number) {
      if(!flight || flight.time===null)return false;
      interpolateOrbit(flight.start,flight.end,(flightFrame-flight.time+seconds*1000)/flight.duration,forecast);
      eye.position.setFromSpherical(forecast.offset).add(forecast.target);
      eye.lookAt(forecast.target);
      return true;
    },
    beforeDisplayFrame(time: number) { if (frame === -1) advance(time); },
    dispose() {
      remember();
      if (frame > 0) cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
      if (fleet?.paintFallback === paintFallback) delete fleet.paintFallback;
      unbindLayerGestures();
      container.removeEventListener("keydown", keyDown);
      container.removeEventListener("pointerdown", pointerDown);
      container.removeEventListener("pointermove", pointerMove);
      container.removeEventListener("pointerup", pointerUp);
      container.removeEventListener("pointercancel", cancelTap);
      controls.removeEventListener("change", onChange);
      controls.removeEventListener("start", interrupt);
      controls.dispose();
      fallback.style.removeProperty("--plot-horizon");
    },
  };
}
