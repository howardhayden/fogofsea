import assert from "node:assert/strict";
import { test } from "node:test";
import { createSignalPreview, type SignalStatus } from "../app/navigationAudio";

const ship = "multirole-frigate";

function harness(resume?: () => Promise<void>) {
  const states: SignalStatus[] = [];
  const events: unknown[] = [];
  const sources: Source[] = [];
  let opened = 0, closed = 0;
  class Source {
    onended: (() => void) | null = null;
    startTime = 0;
    stopped = false;
    disconnected = false;
    connect() {}
    start(t: number) { this.startTime = t; }
    stop() { this.stopped = true; }
    disconnect() { this.disconnected = true; }
  }
  // No hardware or samples. Record only the browser scheduling calls.
  class Context {
    constructor() { opened++; }
    state = resume ? "suspended" : "running";
    currentTime = 2;
    async resume() { await resume?.(); this.state = "running"; }
    async close() { closed++; this.state = "closed"; }
    createGain() { return { gain: {}, connect: (node: unknown) => node }; }
    createStereoPanner() { return { pan: {}, connect() {} }; }
    createBuffer() { return { getChannelData: () => new Float32Array(0) }; }
    createBufferSource() {
      const source = new Source();
      sources.push(source);
      return source;
    }
  }
  const host = Object.assign(new EventTarget(), { AudioContext: Context as unknown as typeof AudioContext });
  host.addEventListener("sea-whistle-state", (e) => events.push((e as CustomEvent).detail));
  const preview = createSignalPreview((s) => states.push(s), host);
  return { preview, events, sources, states, counts: () => [opened, closed] };
}

test("preview is opt-in, coordinates lights and releases every queued blast on close", async () => {
  const { preview, events, sources, states, counts } = harness();
  assert.deepEqual(counts(), [0, 0]);
  await preview.play("port", ship);
  assert.deepEqual(sources.map(s => s.startTime), [2.04, 4.04]);
  assert.equal(states.at(-1), "playing");
  sources.at(-1)?.onended?.();
  assert.equal(states.at(-1), "ended");
  await preview.play("doubt", ship);
  assert.equal(sources.length, 7);
  assert.deepEqual(counts(), [1, 0]);
  preview.dispose();
  assert.ok(sources.every(s => s.stopped && s.disconnected && !s.onended));
  assert.deepEqual(counts(), [1, 1]);
  assert.deepEqual(events, [
    { id: "port", reason: "playing" }, { id: null, reason: "ended" },
    { id: "doubt", reason: "playing" }, { id: null, reason: "ended" },
  ]);
});

test("selection changes and closing a preview invalidate pending audio permissions", async () => {
  for (const action of ["stop", "dispose"] as const) {
    let allow!: () => void;
    const { preview, sources, states, events, counts } = harness(() => new Promise<void>(resolve => { allow = resolve; }));
    const pending = preview.play("astern", ship);
    assert.equal(states.at(-1), "starting");
    preview[action]();
    const snapshot = states.slice();
    allow();
    await pending;
    assert.deepEqual(states, snapshot);
    assert.deepEqual(counts(), [1, 1]);
    assert.deepEqual(sources, []);
    assert.deepEqual(events, []);
  }
});

test("a hidden page releases audio and only a new play request restarts it", async () => {
  const { preview, states, counts } = harness();
  await preview.play("stopped", ship);
  preview.hide();
  preview.hide();
  assert.equal(states.at(-1), "ended");
  assert.deepEqual(counts(), [1, 1]);
  await preview.play("doubt", ship);
  assert.deepEqual(counts(), [2, 1]);
  preview.dispose();
  assert.deepEqual(counts(), [2, 2]);
});

test("blocked audio and unsupported vessels never report playback", async () => {
  const { preview, sources, states, events, counts } = harness(async () => { throw new Error("Denied"); });
  await preview.play("starboard", "long-endurance-submarine");
  assert.deepEqual(counts(), [0, 0]);
  await preview.play("starboard", ship);
  assert.equal(states.at(-1), "muted");
  assert.deepEqual(counts(), [1, 1]);
  assert.deepEqual(sources, []);
  assert.deepEqual(events, []);
  preview.dispose();
});
