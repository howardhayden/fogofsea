import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { createFormationPlan, reconcileFormationMotion } from "../app/formation";
import { createPlotCamera, createPlotNavigation } from "../app/plotNavigation";

test("Depths pulls back around the submarine until the waterline handoff and returns to its starting orbit", t => {
  // Exercise real OrbitControls, including their change events, without a GPU.
  const observers = { ResizeObserver: class { observe() {} disconnect() {} }, cancelAnimationFrame() {} };
  for (const [key, value] of Object.entries(observers)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else Reflect.deleteProperty(globalThis, key);
    });
  }
  for (const [width, height] of [[1400, 880], [390, 844]]) {
    const host = Object.assign(new EventTarget(), {
      clientWidth: width, clientHeight: height, offsetLeft: 0, offsetWidth: width,
      getRootNode: () => new EventTarget(), querySelectorAll: () => [],
      style: { setProperty() {}, removeProperty() {} },
    }) as unknown as HTMLElement;
    const camera = createPlotCamera(width, height);
    const plan = createFormationPlan({ "fleet-aviation-ship": 1, "long-endurance-submarine": 1 }, {});
    const point = new THREE.Vector3(...plan.find(unit => unit.domain === "subsurface")!.position);
    let layer = "subsurface";
    const nav = createPlotNavigation({
      container: host, framingArea: host, fallback: host, camera, layer: "subsurface",
      motion: reconcileFormationMotion(undefined, plan, 0, true), memory: { views: {} },
      elapsed: () => 0, trials: true, reduced: true, onZoomLayer: next => { layer = next; },
      onTelemetry() {}, onKey() {}, onLayerStep() {}, onStillFrame() {},
    });
    const zoom = (key: string) => host.dispatchEvent(Object.assign(new Event("keydown"), { key }));
    const start = camera.position.clone();
    let distance = start.distanceTo(point);
    for (let i = 0; i < 3; i++) {
      zoom("-");
      assert.equal(layer, "subsurface");
      assert.ok(camera.position.distanceTo(point) > distance);
      distance = camera.position.distanceTo(point);
      assert.ok(camera.position.y <= -1.19);
      const center = point.clone().project(camera);
      assert.ok(Math.abs(center.x) < .01 && Math.abs(center.y) < .1);
    }
    zoom("-");
    assert.equal(layer, "surface");
    assert.ok(camera.position.y > 0);
    for (let i = 0; i < 4; i++) zoom("+");
    assert.equal(layer, "subsurface");
    assert.ok(camera.position.distanceTo(start) < 1e-6);
    nav.dispose();

    // Fitting an entire squadron on a tall phone can put the camera well
    // above the surface if the pitch from the short orbit is kept fixed.
    for (const count of [5,12,32]) {
      const group=createFormationPlan({"long-endurance-submarine":count},{});
      const overview=createPlotNavigation({
        container:host,framingArea:host,fallback:host,camera,layer:"subsurface",
        motion:reconcileFormationMotion(undefined,group,0,true),memory:{views:{}},
        elapsed:()=>0,reduced:true,onZoomLayer(){},onTelemetry(){},onKey(){},onLayerStep(){},onStillFrame(){},
      });
      assert.ok(camera.position.y<=-1.19);
      for(const unit of group) {
        const p=new THREE.Vector3(...unit.position).project(camera);
        assert.ok(Math.abs(p.x)<1 && Math.abs(p.y)<1 && Math.abs(p.z)<1);
      }
      for(let i=0;i<4;i++)zoom("ArrowUp");
      assert.ok(camera.position.y<=-1.19);
      overview.dispose();
    }
  }
});
