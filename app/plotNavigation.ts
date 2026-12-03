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
type SavedView = { pose: OrbitPose; roster: string; manual: boolean; shipKey?: string };
export type PlotViewMemory = {
  views: Partial<Record<ViewLayer, SavedView>>;
  last?: { layer: ViewLayer; pose: OrbitPose };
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
  onStillFrame: () => void;
}) {
  const { container, framingArea, fallback, camera, layer, motion, memory, reduced } = options;
  const config = VIEW_CONFIG[layer];
  const saved = memory.views[layer];
  const roster = [...motion.keys()].join("|");
  const members = [...motion.values()].map(({ target }) => target).filter(unit => formationUnitForView(unit, layer));
  const ships = members.filter(unit => unit.domain !== "air" && unit.domain === layer);
  const ship = ships.find(unit => unit.key === saved?.shipKey) ?? ships[0];
  const defaultPose = orbitPose(new THREE.Vector3(...config.camera), new THREE.Vector3(...config.target));
  const start = memory.last?.pose ?? saved?.pose ?? defaultPose;
  const controls = new OrbitControls(camera, fallback);
  controls.enablePan = false;
  controls.enableDamping = !reduced;
  controls.dampingFactor = 0.18;
  controls.rotateSpeed = 0.65;
  controls.minPolarAngle = config.minPolarAngle;
  controls.maxPolarAngle = config.maxPolarAngle;
  controls.minDistance = ship ? Math.min(config.minDistance, 6) : config.minDistance;
  let manual = saved?.manual ?? false;
  const shipKey = ship?.key;
  let flight: { start: OrbitPose; end: OrbitPose; time: number | null } | null = null;
  let frame = 0;
  let initialized = false;
  let openAspect = 1;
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
    options.onTelemetry(telemetry);
    if (controls.domElement === fallback) {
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
    controls.target.copy(pose.target);
    camera.position.setFromSpherical(pose.offset).add(controls.target);
    camera.lookAt(controls.target);
  }
  function requestFrame() {
    if (!frame && !reduced) frame = requestAnimationFrame(advance);
  }
  function advance(time: number) {
    frame = 0;
    if (flight) {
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
    if (setRange) controls.maxDistance = Math.max(config.maxDistance, pose.offset.radius * 1.2);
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
  function groupPose(base: OrbitPose) {
    if (!members.length) return base;
    const center = new THREE.Box3();
    for (const member of members) center.expandByPoint(worldPoint.fromArray(member.position));
    const target = center.getCenter(new THREE.Vector3());
    const fitCamera = camera.clone();
    fitCamera.aspect = openAspect;
    const minimumRange = layer === "air" ? base.offset.radius : config.minDistance;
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
        destination = members.length === 1 && ship ? focusPose(ship) : groupPose(defaultPose);
      }
      const returning = memory.last && (memory.last.layer !== layer || memory.last.pose !== destination);
      move(destination, Boolean(returning));
    } else if (!manual && members.length) {
      move(members.length === 1 && ship ? focusPose(ship) : groupPose(defaultPose), false);
    } else {
      report();
      options.onStillFrame();
    }
  }
  function interrupt() {
    flight = null;
    manual = true;
  }
  function onChange() {
    report();
    options.onStillFrame();
    requestFrame();
  }
  function keyDown(event: KeyboardEvent) {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "+", "=", "-", "_"].includes(event.key)) return;
    event.preventDefault();
    interrupt();
    const pose = orbitPose(camera.position, controls.target);
    const offset = pose.offset;
    if (event.key === "ArrowLeft") offset.theta -= 0.12;
    if (event.key === "ArrowRight") offset.theta += 0.12;
    if (event.key === "ArrowUp") offset.phi -= 0.08;
    if (event.key === "ArrowDown") offset.phi += 0.08;
    if (event.key === "+" || event.key === "=") offset.radius -= 1.5;
    if (event.key === "-" || event.key === "_") offset.radius += 1.5;
    offset.phi = THREE.MathUtils.clamp(offset.phi, controls.minPolarAngle, controls.maxPolarAngle);
    offset.radius = THREE.MathUtils.clamp(offset.radius, controls.minDistance, controls.maxDistance);
    move(pose, false, false);
    const telemetry = report();
    options.onKey(`View ${telemetry.heading} degrees ${telemetry.direction}, elevation ${telemetry.elevation} degrees, range ${telemetry.distance.toFixed(1)}.`);
  }
  controls.addEventListener("start", interrupt);
  controls.addEventListener("change", onChange);
  container.addEventListener("keydown", keyDown);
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
    focus() {
      if (!ship || !initialized) return;
      manual = true;
      move(focusPose(ship), true);
      options.onKey(`Focused on ${ship.type.replaceAll("-", " ")}.`);
    },
    dispose() {
      if (initialized) {
        const current = orbitPose(camera.position, controls.target);
        memory.views[layer] = { pose: flight?.end ?? current, roster, manual, shipKey };
        memory.last = { layer, pose: current };
      }
      cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("keydown", keyDown);
      controls.removeEventListener("change", onChange);
      controls.removeEventListener("start", interrupt);
      controls.dispose();
    },
  };
}
