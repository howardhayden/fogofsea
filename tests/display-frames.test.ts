import assert from "node:assert/strict";
import test from "node:test";
import { displayFrames, displayQueue } from "../app/displayFrames";

test("one pending frame follows the compositor at 120 Hz and can be cancelled from the draw", () => {
  const pending = new Map<number, FrameRequestCallback>();
  const request = globalThis.requestAnimationFrame;
  const cancel = globalThis.cancelAnimationFrame;
  let next = 0;
  globalThis.requestAnimationFrame = draw => {
    pending.set(next, draw);
    return next++;
  };
  globalThis.cancelAnimationFrame = id => { pending.delete(id); };
  try {
    const frames: number[] = [];
    const clock = displayFrames(time => {
      frames.push(time);
      assert.equal(pending.size, 1);
      if (frames.length === 120) clock.stop();
    });
    clock.start();
    clock.start();
    for (let i = 0; i < 120; i++) {
      assert.equal(pending.size, 1);
      const callback = pending.get(i)!;
      pending.delete(i);
      callback(i * 1000 / 120);
    }
    assert.equal(frames.length, 120);
    assert.equal(pending.size, 0);
    clock.start();
    clock.stop();
    assert.equal(pending.size, 0);
  } finally {
    if (request) globalThis.requestAnimationFrame = request;
    else Reflect.deleteProperty(globalThis, "requestAnimationFrame");
    if (cancel) globalThis.cancelAnimationFrame = cancel;
    else Reflect.deleteProperty(globalThis, "cancelAnimationFrame");
  }
});

test("fences poll without waiting, release both frames and recover from stalled drivers", () => {
  const active = new Set<object>();
  let response = 1;
  const context = {
    TIMEOUT_EXPIRED: 1, WAIT_FAILED: 2, SYNC_GPU_COMMANDS_COMPLETE: 3,
    fenceSync() { const fence = {}; active.add(fence); return fence; },
    clientWaitSync(fence: object, flags: number, timeout: number) {
      assert.ok(active.has(fence));
      assert.equal(flags, 0);
      assert.equal(timeout, 0);
      return response;
    },
    deleteSync(fence: object) { assert.ok(active.delete(fence)); },
  } as unknown as WebGL2RenderingContext;
  const queue = displayQueue(context, "stars");
  queue.submit(false);
  assert.ok(queue.ready(0));
  queue.submit(false);
  assert.equal(active.size, 2);
  assert.equal(queue.ready(10), false);
  response = 0;
  assert.ok(queue.ready(25));
  queue.submit(false);
  response = 1;
  assert.equal(queue.ready(50), false);
  assert.ok(queue.ready(300));
  queue.submit(false);
  assert.equal(active.size, 0);
  const fleet = displayQueue(context, "surface");
  fleet.submit(true);
  fleet.submit(true);
  response = 2;
  assert.ok(fleet.ready(350));
  assert.equal(active.size, 0);
  fleet.clear();
});
