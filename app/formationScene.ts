import * as THREE from "three";
import { drillPeriod } from "./trialDrills";
import { createFormationSampler, sampleFormationMotion, type FormationMotionState, type FormationSample, type FormationUnit } from "./formation";
import type { ViewLayer } from "./viewModel";
import { formationMotionProfile } from "./propulsion";

export function formationUnitForView(unit: FormationUnit, view: ViewLayer) {
  return view === "subsurface" ? unit.domain === "subsurface"
    : view === "surface" || view === "air" ? unit.domain !== "subsurface" : false;
}

/** Apply the travel pose first; wave heave and articulation layer on afterward. */
export function applyFormationPose(group: THREE.Group, sample: FormationSample) {
  group.position.fromArray(sample.position);
  // Models point along local +X: yaw about Y, nose-up pitch about Z, bank
  // about the resulting forward X axis. Do not confuse banking with pitch.
  const rotation=group.rotation;
  if (rotation.x!==sample.bank || rotation.y!==sample.heading || rotation.z!==sample.pitch || rotation.order!=="YZX") {
    rotation.set(sample.bank, sample.heading, sample.pitch, "YZX");
  }
  group.scale.setScalar(sample.visualScale);
  group.userData.baseY = sample.position[1];
}

/** Fit endpoints plus their bowed travel envelope while preserving viewing
 * direction. This only sets the automatic opening/roster/resize framing;
 * subsequent user orbit and zoom remain under OrbitControls. */
export function formationFrameDistance(
  camera: THREE.PerspectiveCamera,
  target: THREE.Vector3,
  state: FormationMotionState,
  now: number,
  view: ViewLayer,
) {
  const backward = camera.position.clone().sub(target).normalize();
  const right = new THREE.Vector3().crossVectors(camera.up, backward).normalize();
  const up = new THREE.Vector3().crossVectors(backward, right).normalize();
  const offset=new THREE.Vector3();
  const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const tanH = tanV * Math.max(0.1, camera.aspect);
  let distance = camera.position.distanceTo(target);
  for (const transition of state.values()) {
    if (!formationUnitForView(transition.target, view)) continue;
    const profile = formationMotionProfile(transition.target.type);
    if (profile.handling === "fast-fixed-wing" || profile.handling === "persistent-fixed-wing") {
      // Fixed-wing patrol continues after station relocation. Frame the full
      // circuit, so ordinary flight cannot leave the automatic opening view.
      const radius = Math.max(Math.hypot(transition.from.position[0], transition.from.position[2]),
        Math.hypot(transition.target.position[0], transition.target.position[2]))
        + transition.target.clearanceRadius + 1.1;
      const height = Math.max(transition.from.position[1], transition.target.position[1]);
      for (const x of [-radius, radius]) for (const z of [-radius, radius]) {
        offset.set(x,height,z).sub(target);
        distance = Math.max(distance, offset.dot(backward)
          + Math.max(Math.abs(offset.dot(right)) / tanH, (Math.abs(offset.dot(up)) + transition.target.clearanceRadius) / tanV));
      }
    }
    const remaining = Math.max(0, transition.startedAt + transition.duration - now);
    // Outboard turns can sweep beyond both endpoints. Include their path and
    // the current model size when a denser selection is shrinking neighbors.
    // Reuse one transient pose for the entire envelope during a view change.
    const samplePath = remaining > 0 ? createFormationSampler(transition) : undefined;
    for (let step = 0; step <= (remaining > 0 ? 16 : 0); step++) {
      const sample = samplePath ? samplePath(now + remaining * step / 16, false) : sampleFormationMotion(transition, now);
      const radius = transition.target.clearanceRadius / transition.target.visualScale * sample.visualScale + 1.1;
      offset.fromArray(sample.position).sub(target);
      distance = Math.max(distance, offset.dot(backward)
        + Math.max((Math.abs(offset.dot(right)) + radius) / tanH, (Math.abs(offset.dot(up)) + radius) / tanV));
    }
  }
  return distance;
}

/** Frame one complete drill cycle plus any pending handover. The camera
 * looks into the formation with enough elevation to separate successive
 * rows, while a submarine observer remains below the waterline on phones. */
export function trialDrillPose(
  state: FormationMotionState, view: "surface" | "air" | "subsurface", now: number, aspect: number, fov: number,
) {
  const routes = [...state.values()].filter(route => route.target.domain === view);
  const drill = routes[0].target.drill;
  const sub = view === "subsurface";
  const air = view === "air";
  const target = new THREE.Vector3(0, sub ? -3.96 : air ? 5.8 : .51, 0);
  const theta = drill === "wheel" ? .74 : sub ? 1.14 : drill === "wave" ? 1.02 : 1.33;
  const phi = sub ? 1.42 : drill === "wheel" ? .83 : air ? 1.02 : 1.13;
  const offset = new THREE.Spherical(1, phi, theta);
  const back = new THREE.Vector3().setFromSpherical(offset);
  const right = new THREE.Vector3(back.z, 0, -back.x).normalize();
  const up = new THREE.Vector3().crossVectors(back, right);
  const tanVertical = Math.tan(THREE.MathUtils.degToRad(fov / 2));
  const tanHorizontal = tanVertical * Math.max(.1, aspect);
  const point = new THREE.Vector3();
  for (const route of routes) {
    const remaining = Math.max(0, route.startedAt + route.duration - now);
    const cycle = drillPeriod(view);
    const width = route.target.clearanceRadius * 1.06;
    const height = width * (sub ? .32 : .67);
    const steps = route.frozen ? 0 : 64;
    const samplePath = createFormationSampler(route);
    for (let i = 0; i <= steps; i++) {
      const sample = samplePath(now + i * (remaining + cycle) / 64, false);
      point.fromArray(sample.position).sub(target);
      const extentX = (Math.abs(point.dot(right)) + width) / (.89 * tanHorizontal);
      const extentY = (Math.abs(point.dot(up)) + height) / (.71 * tanVertical);
      offset.radius = Math.max(offset.radius, point.dot(back) + Math.max(extentX, extentY));
    }
  }
  if (sub) offset.phi = Math.max(offset.phi, Math.acos(Math.min(1, 2.5 / offset.radius)));
  return { target, offset };
}
