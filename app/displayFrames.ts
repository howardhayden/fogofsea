import type { ViewLayer } from "./viewModel";

// One compositor callback per active scene. Request the next opportunity
// before drawing. A draw that finishes a transfer may cancel it immediately.
export function displayFrames(draw: FrameRequestCallback) {
  let ticket: number | null = null;
  function tick(time: number) {
    ticket = requestAnimationFrame(tick);
    draw(time);
  }
  return {
    start() { if (ticket === null) ticket = requestAnimationFrame(tick); },
    stop() {
      if (ticket !== null) cancelAnimationFrame(ticket);
      ticket = null;
    },
  };
}

// Limit heavy passes to two submissions in flight. Never block the main
// thread on a busy driver. The browser flushes WebGL on return from rAF.
export function displayQueue(gl: WebGL2RenderingContext, layer: ViewLayer) {
  let older: WebGLSync | null = null;
  let newer: WebGLSync | null = null;
  let delayedAt: number | null = null;
  let supported = true;

  function clear() {
    if (older) gl.deleteSync(older);
    if (newer) gl.deleteSync(newer);
    older = newer = null;
    delayedAt = null;
  }
  function ready(time: number) {
    if (!older) return true;
    const status = gl.clientWaitSync(older, 0, 0);
    if (status === gl.TIMEOUT_EXPIRED) {
      delayedAt ??= time;
      if (time - delayedAt < 250) return false;
    }
    // A failed or stuck driver fence must never freeze a scene.
    if (status === gl.WAIT_FAILED || status === gl.TIMEOUT_EXPIRED) {
      clear();
      supported = false;
      return true;
    }
    gl.deleteSync(older);
    older = null;
    delayedAt = null;
    return true;
  }
  function submit(multipass: boolean) {
    if ((layer === "stars" || layer === "sky" || multipass) && supported) {
      older = newer;
      newer = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!newer) {
        clear();
        supported = false;
      }
    } else if (newer) clear();
  }
  return {ready, submit, clear};
}
