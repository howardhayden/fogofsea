import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";
import {
  SharedClock, advance, control, finalScore, finalTick, initialRace, priority,
  setRoute, tickMs, watchTicks, type Lane, type Seat,
} from "../app/liveSea";
import { webEngine } from "../app/webEngine";

test("Rust takes contested channels only upon arrival and rotates bonuses at watch boundaries", () => {
  const race = initialRace(3);
  setRoute(race, 0, 1, 0);
  assert.equal(control(race, 1), -1);
  advance(race, 47.9);
  assert.equal(control(race, 0), 0);
  assert.deepEqual(race.points, [0, 47]);
  advance(race, 48);
  assert.equal(control(race, 0), 1);
  assert.deepEqual(race.points, [2, 48]);
  advance(race, 300);
  assert.deepEqual(race.points, [506, 300]);
  assert.equal(priority(race), 1);
  advance(race, 301);
  assert.deepEqual(race.points, [507, 302]);
  for (const seed of [1, 2, 3, 8, 9, 10, 0xffffffff]) {
    const match = initialRace(seed);
    const counts = [0, 0, 0];
    for (let i = 0; i < 6; i++) {
      advance(match, i * watchTicks);
      counts[priority(match)]++;
    }
    assert.deepEqual(counts, [2, 2, 2]);
  }
});

test("shared clock settles missed ticks before a command and ignores orders outside the match", () => {
  const clock = new SharedClock(3, 47.5);
  const start = 3047.5;
  const intro = clock.command(0, 1, 0, start - 0.1);
  assert.equal(intro.countdown, 1);
  assert.equal(intro.state.boats[1].lane, 1);
  const active = clock.command(0, 1, 0, start);
  assert.equal(active.phase, "active");
  assert.equal(active.state.boats[1].lane, 0);
  assert.equal(intro.state.boats[1].lane, 1);
  const response = clock.command(1, 1, 0, start + 48 * tickMs);
  assert.deepEqual(response.state.points, [2, 48]);
  assert.equal(active.state.tick, 0);
  assert.deepEqual(active.state.points, [0, 0]);
  assert.equal(active.state.boats[1].position, 1);
  const late = clock.sample(start + 1264 * tickMs);
  assert.deepEqual(late.state.points, [96, 48]);
  const ended = clock.command(1, 1, 2, start + finalTick * tickMs);
  assert.equal(ended.phase, "ended");
  assert.equal(ended.state.tick, 1800);
  assert.equal(ended.state.boats[4].lane, 0);
  assert.equal(clock.sample(start + 500000), ended);
  assert.equal(clock.command(0, 1, 1, start), ended);
});

test("both seats can issue simultaneous orders, reversing midway does not award points", () => {
  const clock = new SharedClock(0xffffffff, 0);
  clock.command(0, 2, 0, 3000);
  clock.command(1, 2, 0, 3000);
  const crossing = clock.sample(9200);
  assert.equal(crossing.state.boats[2].position, crossing.state.boats[5].position);
  clock.command(1, 2, 2, 9200);
  clock.command(0, 2, 2, 9200);
  const end = clock.sample(183000);
  assert.deepEqual(end.state.points, [0, 0]);
  assert.equal(end.state.boats[2].position, 2);
});

test("the game reads the Rust output block, including after Wasm memory detaches", () => {
  const run = webEngine?.race_advance;
  if (typeof run !== "function" || !webEngine) throw new Error("Missing race kernel");
  const slot = run(1, 0, 1, 0, 0, 0, 0, 1, 2, 0, 1, 2);
  assert.ok(slot > 0);
  const output = new Float64Array(webEngine.memory.buffer, slot, 8);
  output.fill(NaN);
  const state = initialRace(3);
  setRoute(state, 0, 1, 0);
  advance(state, 48);
  assert.deepEqual([...output], [2, 48, 0, 0, 2, 0, 1, 2]);
  webEngine.memory.grow(0);
  advance(state, 300);
  assert.deepEqual(state.points, [506, 300]);
  for (const invalid of [
    [0, 0, 1, 0, 0, 0], [1, 0, finalTick + 1, 0, 0, 0],
    [3, 1, 0, 0, 0, 0], [3, 1, 5, 2, 3, 0],
    [5, 0, 1, 0, 0, 3], [5, 0, 1, 0, 0, 4096],
  ]) assert.equal(run(...invalid, 0, 1, 2, 0, 1, 2), 0);
  assert.equal(run(1, 0, 1, 0, 0, 0, NaN, 1, 2, 0, 1, 2), 0);
  for (let n = 0; n <= finalTick * 4; n++) {
    state.points[0] = n;
    assert.equal(finalScore(state, 0), Math.round(n / 72));
  }
});

test("WebAssembly-disabled browsers replay the same positions, totals and final scores", () => {
  const inputs: [number, Seat, Lane, Lane][] = [];
  for (let i = 0; i < 250; i++) {
    inputs.push([i * 7, (i % 2) as Seat, (i % 3) as Lane, (Math.floor(i / 11) % 3) as Lane]);
  }
  const race = initialRace(0xffffffff);
  const snapshots = inputs.map(([tick, seat, ship, lane]) => {
    advance(race, tick);
    setRoute(race, seat, ship, lane);
    return structuredClone(race);
  });
  advance(race, finalTick);
  const portable = execFileSync(process.execPath, [
    "--import", "tsx", "--input-type=module", "-e", `
      import { readFileSync } from "node:fs";
      globalThis.WebAssembly = undefined;
      const {initialRace, advance, setRoute, finalTick, finalScore} = await import("./app/liveSea.ts");
      const race = initialRace(0xffffffff);
      const snapshots = JSON.parse(readFileSync(0, "utf8")).map(([tick, seat, ship, lane]) => {
        advance(race, tick);
        setRoute(race, seat, ship, lane);
        return structuredClone(race);
      });
      advance(race, finalTick);
      process.stdout.write(JSON.stringify([snapshots, race, finalScore(race, 0), finalScore(race, 1)]));
    `,
  ], { cwd: new URL("../", import.meta.url), timeout: 10000, input: JSON.stringify(inputs), encoding: "utf8" });
  assert.equal(JSON.stringify([snapshots, race, finalScore(race, 0), finalScore(race, 1)]), portable);
});
