import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { sampleFormationMotion, type FormationMotionState, type FormationUnit } from "./formation";
import { formationFrameDistance, formationUnitForView } from "./formationScene";
import { VIEW_CONFIG, viewTelemetryFromDirection, type ViewLayer } from "./viewModel";

const verticalFov = 42;

export function createPlotCamera(width: number, height: number) {
  const aspect = width && height ? width / height : 1;
  return new THREE.PerspectiveCamera(verticalFov, aspect, 0.1, 450);
}

type OrbitPose = { target: THREE.Vector3; offset: THREE.Spherical };
type SeaAirLayer = "surface" | "air";
type SavedView = { pose: OrbitPose; roster: string; manual: boolean; shipKey?: string };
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
  const eased = t * t * (3 - 2 * t);
  const turn = to.offset.theta - from.offset.theta;
  result.target.lerpVectors(from.target, to.target, eased);
  result.offset.set(
    THREE.MathUtils.lerp(from.offset.radius, to.offset.radius, eased),
    THREE.MathUtils.lerp(from.offset.phi, to.offset.phi, eased),
    from.offset.theta + Math.atan2(Math.sin(turn), Math.cos(turn)) * eased,
  );
}

/** Aim relative to the hull's heading. At portrait aspect ratios the same
 * silhouette needs more distance to fit across the open part of the plot. */
export function shipFocusPose(unit: FormationUnit, position: readonly [number, number, number], heading: number, openAspect: number): OrbitPose {
  const sub = unit.domain === "subsurface";
  const target = new THREE.Vector3(...position);
  target.y += sub ? 0.12 : 0.28 * unit.visualScale;
  // The silhouette should cover about a quarter of the available width at a 42° field of view.
  const halfFrameWidth = 0.28 * Math.max(0.34, openAspect) * Math.tan(THREE.MathUtils.degToRad(verticalFov / 2));
  const distance = THREE.MathUtils.clamp(unit.clearanceRadius / halfFrameWidth, sub ? 6 : 6.5, 38);
  // Keep the underwater camera below the surface even on a tall phone.
  const polarAngle = sub ? Math.acos(Math.min(Math.cos(1.43), (-1.2 - target.y) / distance)) : THREE.MathUtils.degToRad(71);
  return { target, offset: new THREE.Spherical(distance, polarAngle, heading + 0.54) };
}

/** Layer gestures belong to the scene, never to the overlaid controls or the page. */
function bindLayerGestures(
  container: HTMLElement, controls: OrbitControls, memory: PlotViewMemory, step: (direction: -1 | 1) => void,
  pinchTo?: (radius: number) => void, easeWheel?: (delta: number) => void,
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
  let pinchRange = 0;
  let pinching = false;
  let touchStarted = 0;
  let restoreRotation: boolean | undefined;
  function touchStart(event: TouchEvent) {
    const touches = Array.from(event.touches);
    pinchRange = controls.getDistance();
    touchStarted = event.timeStamp;
    pinching = false;
    fingers = touches.length === 2 && touches.every(touch => onScene(touch.target))
      ? touches.map(touch => ({ start: touch, last: touch })) : [];
    if (pinchTo && fingers.length === 2 && restoreRotation === undefined) {
      restoreRotation = controls.enableRotate;
      controls.enableRotate = false;
    }
  }
  function touchMove(event: TouchEvent) {
    if (!pinchTo || fingers.length !== 2 || event.touches.length !== 2) return;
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
    pinchTo(pinchRange * startSpan / span);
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
      if (pinching) pinchTo?.(pinchRange);
      step(dy < 0 ? -1 : 1);
    } else if (pinchTo && span >= 2) {
      // Resolve a quick, one-finger-anchored vertical pinch even when it ended
      // before both contacts provided enough motion samples to disambiguate it.
      const finalSpan = Math.hypot(a.last.clientX - b.last.clientX, a.last.clientY - b.last.clientY);
      if (finalSpan >= 2 && (pinching || Math.abs(finalSpan - span) > 3)) pinchTo(pinchRange * span / finalSpan);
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
  if (pinchTo) container.addEventListener("touchmove", touchMove, { passive: true });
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
  camera: THREE.PerspectiveCamera;
  layer: ViewLayer;
  memory: PlotViewMemory;
  motion: FormationMotionState;
  elapsed: () => number;
  reduced: boolean;
  onTelemetry: (value: Telemetry) => void;
  onKey: (value: string) => void;
  onLayerStep: (direction: -1 | 1) => void;
  zoomLayer?: SeaAirLayer;
  onZoomLayer: (layer: SeaAirLayer) => void;
  onStillFrame: () => void;
}) {
  const { container, framingArea, fallback, camera, layer, motion, memory, reduced } = options;
  const config = VIEW_CONFIG[layer];
  const seaAir = layer === "surface" || layer === "air";
  let zoomLayer = seaAir ? options.zoomLayer ?? layer : undefined;
  const initialLayer = zoomLayer ?? layer;
  const saved = memory.views[initialLayer];
  const roster = [...motion.keys()].join("|");
  const members = [...motion.values()].map(({ target }) => target).filter(unit => formationUnitForView(unit, layer));
  const ships = members.filter(unit => unit.domain === (seaAir ? "surface" : layer));
  const ship = ships.find(unit => unit.key === saved?.shipKey) ?? ships[0];
  const defaultPose = orbitPose(new THREE.Vector3(...config.camera), new THREE.Vector3(...config.target));
  const start = memory.last?.pose ?? saved?.pose ?? defaultPose;
  const controls = new OrbitControls(camera, fallback);
  controls.enablePan = false;
  controls.enableDamping = !reduced;
  controls.dampingFactor = 0.18;
  controls.rotateSpeed = 0.65;
  if (seaAir) {
    controls.zoomSpeed = 2;
    controls.touches.TWO = null; // The span gesture below shares input with two-finger layer changes.
  }
  controls.minPolarAngle = config.minPolarAngle;
  controls.maxPolarAngle = config.maxPolarAngle;
  controls.minDistance = ship ? Math.min(config.minDistance, 6) : config.minDistance;
  let manual = saved?.manual ?? false;
  const shipKey = ship?.key;
  let flight: { start: OrbitPose; end: OrbitPose; time: number | null } | null = null;
  let wheelTravel: { from: number; to: number; time: number | null } | null = null;
  let frame = 0;
  let initialized = false;
  let openAspect = 1;
  let detailRange = 25;
  let lastRadius = 0;
  let zoomOrigin: OrbitPose | undefined;
  const zoomPose = orbitPose(camera.position, controls.target);
  let previousWidth = 0;
  let previousHeight = 0;
  let previousLeft = -1;
  let previousOpen = 0;
  const sample = orbitPose(camera.position, controls.target);
  const direction = new THREE.Vector3();
  const projected = new THREE.Vector3();
  const bow = new THREE.Vector3();
  const worldPoint = new THREE.Vector3();
  const fallbackUnits = Array.from(fallback.querySelectorAll<HTMLElement>("[data-unit-id]"), element => ({
    element,
    unit: motion.get(element.dataset.unitId!)?.target,
  }));

  function report() {
    camera.updateMatrixWorld();
    camera.getWorldDirection(direction);
    const distance = Math.round(camera.position.distanceTo(controls.target) * 10) / 10;
    const telemetry = { ...viewTelemetryFromDirection(direction.x, direction.y, direction.z), distance };
    lastRadius = camera.position.distanceTo(controls.target);
    options.onTelemetry(telemetry);
    if (controls.domElement === fallback) {
      if (seaAir) {
        const horizontal = Math.hypot(direction.x, direction.z);
        const horizon = 50 + 50 * direction.y / (horizontal * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
        fallback.style.setProperty("--plot-horizon", `${THREE.MathUtils.clamp(horizon, -100, 100).toFixed(2)}%`);
      } else fallback.style.removeProperty("--plot-horizon");
      for (const { element, unit } of fallbackUnits) {
        if (!unit) continue;
        worldPoint.fromArray(unit.position);
        projected.copy(worldPoint).project(camera);
        bow.set(Math.cos(unit.heading), 0, -Math.sin(unit.heading)).add(worldPoint).project(camera);
        const dx = (bow.x - projected.x) * container.clientWidth / 2;
        const dy = -(bow.y - projected.y) * container.clientHeight / 2;
        const angle = Math.atan2(dy, dx);
        element.style.left = `${(projected.x + 1) * 50}%`;
        element.style.top = `${(1 - projected.y) * 50}%`;
        element.style.visibility = projected.z >= -1 && projected.z <= 1 ? "" : "hidden";
        const scale = THREE.MathUtils.clamp(Math.hypot(dx, dy) / 20, 0.25, 5);
        element.style.transform = `translate(-50%, -50%) rotate(${angle}rad) scale(${scale * unit.visualScale})`;
      }
    }
    return telemetry;
  }
  function applyPose(pose: OrbitPose) {
    lastRadius = pose.offset.radius;
    controls.target.copy(pose.target);
    camera.position.setFromSpherical(pose.offset).add(controls.target);
    camera.lookAt(controls.target);
  }
  function requestFrame() {
    if (!frame && !reduced) frame = requestAnimationFrame(advance);
  }
  function advance(time: number) {
    frame = 0;
    if (wheelTravel) {
      wheelTravel.time ??= time - 8;
      const t = Math.min(1, (time - wheelTravel.time) / 120);
      const radius = THREE.MathUtils.lerp(wheelTravel.from, wheelTravel.to, 1 - (1 - t) ** 3);
      if (t === 1) wheelTravel = null;
      applyZoom(radius);
      if (wheelTravel) requestFrame();
    } else if (flight) {
      // Scene preparation can be expensive. Start travel at the first display frame.
      flight.time ??= time;
      const progress = (time - flight.time) / 550;
      interpolateOrbit(flight.start, flight.end, progress, sample);
      applyPose(sample);
      report();
      if (progress < 1) requestFrame();
      else {
        flight = null;
        controls.update();
      }
    } else if (controls.update()) requestFrame();
  }
  function move(pose: OrbitPose, animate: boolean, setRange = true) {
    zoomOrigin = undefined;
    wheelTravel = null;
    if (setRange) controls.maxDistance = Math.max(config.maxDistance, seaAir ? detailRange * 3.5 : 0, pose.offset.radius * 1.2);
    if (animate && !reduced) {
      flight = { start: orbitPose(camera.position, controls.target), end: pose, time: null };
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
  function openingPose() {
    if (initialLayer === "air") {
      const close = ship ? focusPose(ship) : orbitPose(new THREE.Vector3(...VIEW_CONFIG.surface.camera), new THREE.Vector3(...VIEW_CONFIG.surface.target));
      const radius = detailRange * 2.25;
      const lift = zoomWeight(radius) - zoomWeight(detailRange);
      close.target.y += detailRange * 0.09 * lift;
      close.offset.set(radius, close.offset.phi - 0.66 * lift,
        memory.last?.layer === "surface" ? memory.last.pose.offset.theta : close.offset.theta);
      return groupPose(close, true);
    }
    return members.length === 1 && ship ? focusPose(ship) : groupPose(defaultPose);
  }
  function groupPose(base: OrbitPose, anchored = false) {
    if (!members.length) return base;
    const center = new THREE.Box3();
    for (const member of members) center.expandByPoint(worldPoint.fromArray(member.position));
    const target = anchored ? base.target : center.getCenter(new THREE.Vector3());
    const fitCamera = camera.clone();
    fitCamera.aspect = openAspect;
    const minimumRange = anchored ? base.offset.radius : config.minDistance;
    fitCamera.position.setFromSpherical(base.offset).setLength(minimumRange).add(target);
    const distance = formationFrameDistance(fitCamera, target, motion, options.elapsed(), layer);
    return { target, offset: base.offset.clone().set(distance, base.offset.phi, base.offset.theta) };
  }
  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    const left = framingArea.offsetLeft;
    const open = framingArea.offsetWidth || width;
    if (initialized && width === previousWidth && height === previousHeight && left === previousLeft && open === previousOpen) return;
    previousWidth = width;
    previousHeight = height;
    previousLeft = left;
    previousOpen = open;
    openAspect = open / height;
    if (seaAir) detailRange = ship ? focusPose(ship).offset.radius : 25;
    camera.aspect = width / height;
    // Shift the principal point into the uncovered plot while retaining the full-bleed canvas.
    // The sidebar obscures the same part of an empty sea as an occupied sea.
    if (layer === "surface" || layer === "air" || layer === "subsurface") {
      camera.setViewOffset(width, height, width / 2 - left - open / 2, 0, width, height);
    } else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    if (!initialized) {
      initialized = true;
      applyPose(start);
      let destination = saved?.pose ?? defaultPose;
      // A first single ship gets a close view; imported or bulk-selected fleets
      // retain the complete formation overview. Manual orbit survives roster edits.
      if (!manual && (!saved || saved.roster !== roster)) {
        destination = openingPose();
      }
      const returning = memory.last && (memory.last.layer !== layer || memory.last.pose !== destination);
      move(destination, Boolean(returning));
    } else if (!manual && members.length) {
      move(openingPose(), false);
    } else {
      report();
      options.onStillFrame();
    }
  }
  function interrupt() {
    flight = null;
    wheelTravel = null;
    manual = true;
  }
  function changeZoomLayer(next: SeaAirLayer) {
    if (zoomLayer === next) return;
    zoomLayer = next;
    options.onZoomLayer(next);
  }
  function followZoom(previous: number, radius: number) {
    if (!zoomLayer || previous <= 0 || Math.abs(radius - previous) < 0.00001) return;
    if (!zoomOrigin) {
      zoomOrigin = orbitPose(camera.position, controls.target);
      zoomOrigin.offset.radius = previous;
    }
    const origin = zoomOrigin;
    const rise = zoomWeight(radius) - zoomWeight(origin.offset.radius);
    zoomPose.target.copy(origin.target);
    // A manually arranged fleet can start with its center away from the hull.
    // Bring the hull into the center progressively on the way in.
    if (ship && radius < origin.offset.radius) {
      const near = Math.min(detailRange, origin.offset.radius * 0.72);
      const blend = 1 - THREE.MathUtils.smoothstep(radius, near, origin.offset.radius);
      const hull = focusPose(ship);
      zoomPose.target.x = THREE.MathUtils.lerp(origin.target.x, hull.target.x, blend);
      zoomPose.target.z = THREE.MathUtils.lerp(origin.target.z, hull.target.z, blend);
    }
    zoomPose.target.y += detailRange * 0.09 * rise;
    zoomPose.offset.set(radius, THREE.MathUtils.clamp(origin.offset.phi - 0.66 * rise,
      controls.minPolarAngle, controls.maxPolarAngle), origin.offset.theta);
    applyPose(zoomPose);
    if (radius > previous && radius >= detailRange * 1.85) changeZoomLayer("air");
    if (radius < previous && radius <= detailRange * 1.48) changeZoomLayer("surface");
  }
  function applyZoom(radius: number) {
    const previous = controls.getDistance();
    followZoom(previous, THREE.MathUtils.clamp(radius, controls.minDistance, controls.maxDistance));
    controls.update();
    report();
    options.onStillFrame();
  }
  function zoomTo(radius: number) {
    interrupt();
    applyZoom(radius);
  }
  function easeWheel(delta: number) {
    const from = controls.getDistance();
    const accumulated = wheelTravel?.to ?? from;
    const to = THREE.MathUtils.clamp(accumulated * 0.95 ** (-0.02 * delta), controls.minDistance, controls.maxDistance);
    interrupt();
    wheelTravel = { from, to, time: null };
    requestFrame();
  }
  function onChange() {
    const radius = controls.getDistance();
    if (zoomLayer && !flight && lastRadius > 0) {
      if (Math.abs(radius - lastRadius) > 0.00001) followZoom(lastRadius, radius);
      else if (zoomOrigin && (Math.abs(controls.getPolarAngle() - zoomPose.offset.phi) > 0.0001
        || Math.abs(controls.getAzimuthalAngle() - zoomPose.offset.theta) > 0.0001)) zoomOrigin = undefined;
    }
    report();
    options.onStillFrame();
    requestFrame();
  }
  function focus() {
    if (!ship || !initialized) return;
    manual = true;
    if (seaAir) changeZoomLayer("surface");
    move(focusPose(ship), true);
    options.onKey(`Focused on ${ship.type.replaceAll("-", " ")}.`);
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
    if (!ship || !event.isPrimary || event.button !== 0 || !(target instanceof Element)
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
    if (previousTap && previousTap.pointerType === event.pointerType && event.timeStamp - previousTap.timeStamp <= 350
      && Math.hypot(previousTap.clientX - event.clientX, previousTap.clientY - event.clientY) <= 22) {
      previousTap = null;
      focus();
    } else previousTap = event;
  }
  function keyDown(event: KeyboardEvent) {
    if (event.target !== container || event.ctrlKey || event.altKey || event.metaKey) return;
    if (ship && event.key.toLowerCase() === "f") {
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
    if (seaAir && (zoomIn || zoomOut)) {
      applyZoom(offset.radius * (zoomIn ? 1 / 1.13 : 1.13));
    } else {
      if (event.key === "ArrowLeft") offset.theta -= 0.12;
      if (event.key === "ArrowRight") offset.theta += 0.12;
      if (event.key === "ArrowUp") offset.phi -= 0.08;
      if (event.key === "ArrowDown") offset.phi += 0.08;
      if (zoomIn) offset.radius -= 1.5;
      if (zoomOut) offset.radius += 1.5;
      offset.phi = THREE.MathUtils.clamp(offset.phi, controls.minPolarAngle, controls.maxPolarAngle);
      offset.radius = THREE.MathUtils.clamp(offset.radius, controls.minDistance, controls.maxDistance);
      move(pose, false, false);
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
    seaAir ? zoomTo : undefined, seaAir && !reduced ? easeWheel : undefined);
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  observer.observe(framingArea);
  return {
    connect(element: HTMLElement) {
      if (controls.domElement === element) return;
      controls.disconnect();
      controls.connect(element);
      report();
    },
    focus,
    dispose() {
      if (initialized) {
        const current = orbitPose(camera.position, controls.target);
        const currentLayer = zoomLayer ?? layer;
        memory.views[currentLayer] = { pose: flight?.end ?? current, roster, manual, shipKey };
        memory.last = { layer: currentLayer, pose: current };
      }
      cancelAnimationFrame(frame);
      observer.disconnect();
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
