import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { scheduleFlights, type DeckSchedule, type Departure } from "../app/deckSchedule";
import { sampleTakeoff } from "../app/embarkation";
import { createFormationPlan, reconcileFormationMotion, sampleFormationMotion } from "../app/formation";
import { applyFormationPose } from "../app/formationScene";

const carrier = "fleet-aviation-ship", frigate = "multirole-frigate", submarine = "long-endurance-submarine";
const wing = "deck-multirole-aircraft", helicopter = "maritime-mission-helicopter";
const airKey = (ordinal: number) => "air:" + wing + ":" + ordinal;
const close = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-8, actual + " ≈ " + expected);

function queues(schedule: DeckSchedule) {
  const groups = new Map<string, Departure[]>();
  for (const departure of schedule.values()) {
    const key = departure.launch.hostKey;
    const queue = groups.get(key) ?? [];
    queue.push(departure);
    groups.set(key, queue);
  }
  for (const queue of groups.values()) {
    queue.sort((a, b) => a.at - b.at);
    for (let i = 1; i < queue.length; i++) {
      const previous = queue[i - 1];
      assert.ok(queue[i].at > previous.at + 3.30 / previous.speed, "one clear aircraft path per deck");
    }
  }
  return groups;
}

test("camera and weather rebuilds preserve launch times, queued aircraft and completed flights", () => {
  const roster = () => createFormationPlan({[carrier]: 1}, {[wing]: 9});
  const original = scheduleFlights(roster(), 31);
  let current = original;
  for (const time of [31.2, 33.5, 37, 43.5, 51]) {
    current = scheduleFlights(roster(), time, current);
    assert.deepEqual(current, original);
  }
  const withSub = createFormationPlan({[carrier]: 1, [submarine]: 1}, {[wing]: 9});
  const edited = scheduleFlights(withSub, 55, current);
  assert.deepEqual(edited, original, "a submarine cannot change the deck queue");
  const nextExercise = scheduleFlights(roster(), 55);
  assert.equal(nextExercise.get(airKey(0))!.at, 55);
  assert.equal(original.get(airKey(0))!.at, 31);
});

test("a bulk selection uses all compatible decks independently and clears each before the next launch", () => {
  const units = createFormationPlan({[carrier]: 2, [frigate]: 3}, {[wing]: 99, [helicopter]: 14});
  const start = 12.5;
  const schedule = scheduleFlights(units, start);
  const groups = queues(schedule);
  assert.equal(schedule.size, 113);
  assert.equal(groups.size, 5);
  for (const [key, queue] of groups) {
    assert.equal(queue[0].at, start);
    for (const entry of queue) {
      assert.equal(entry.launch.vertical, key.includes(frigate));
      assert.ok(entry.speed >= 1);
      assert.ok(entry.at + entry.launch.duration / entry.speed <= start + 13 + 1e-8);
    }
    const last = queue[queue.length - 1];
    close(last.at + last.launch.duration / last.speed, start + 13);
  }
});

test("removing a deck only requeues aircraft assigned to the departed host", () => {
  const original = scheduleFlights(createFormationPlan({[carrier]: 2}, {[wing]: 3}), 10);
  const oneDeck = createFormationPlan({[carrier]: 1}, {[wing]: 3});
  const edited = scheduleFlights(oneDeck, 11, original);
  const [queue] = queues(edited).values();
  assert.deepEqual(queue.map(entry => entry.launch.aircraftKey), [airKey(0), airKey(2), airKey(1)]);
  assert.deepEqual(queue.map(entry => entry.at), [10, 14, 18]);
  assert.equal(original.get(airKey(1))!.launch.hostKey, "surface:" + carrier + ":1");
  assert.equal(edited.get(airKey(1))!.launch.hostKey, "surface:" + carrier + ":0");
  const retained = edited.get(airKey(2))!;
  // The launch's ordinal in the new allocation changed. Its actual start
  // time must remain on the same clock that was in use before the edit.
  assert.notEqual(retained.launch.start, original.get(airKey(2))!.launch.start);
  const state = reconcileFormationMotion(undefined, oneDeck, 0);
  const host = new THREE.Group();
  const sampleAt = (now: number) => {
    applyFormationPose(host, sampleFormationMotion(state.get(retained.launch.hostKey)!, now));
    const flight = sampleFormationMotion(state.get(retained.launch.aircraftKey)!, now);
    const local = (now - retained.at) * retained.speed + retained.launch.start;
    return sampleTakeoff(retained.launch, host, flight, local, undefined, retained.speed);
  };
  assert.equal(sampleAt(13.9), null);
  close(sampleAt(14)!.visualScale, retained.launch.deckScale * host.scale.x);
  assert.equal(sampleAt(22)!.visualScale, 1);
});

test("unsupported assignments disappear and a new compatible host has a fresh queue", () => {
  const launchable = createFormationPlan({[carrier]: 1}, {[wing]: 2});
  const unsupported = createFormationPlan({[frigate]: 1}, {[wing]: 2});
  const original = scheduleFlights(launchable, 0);
  const removed = scheduleFlights(unsupported, 1, original);
  assert.equal(removed.size, 0);
  const returned = scheduleFlights(launchable, 20, removed);
  assert.equal(returned.get(airKey(0))!.at, 20);
  assert.equal(returned.get(airKey(1))!.at, 24);
});

test("reduced motion settles the full queue, and new flights leave without restarting old ones", () => {
  const initial = createFormationPlan({[carrier]: 1}, {[wing]: 6});
  const scheduled = scheduleFlights(initial, 20);
  const settled = scheduleFlights(initial, 22, scheduled, true);
  for (const {at, speed, launch} of settled.values()) {
    assert.equal(speed, 1);
    assert.equal((22 - at) * speed, launch.duration);
  }
  const resumed = scheduleFlights(createFormationPlan({[carrier]: 1}, {[wing]: 7}), 25, settled);
  for (const [key, entry] of settled) assert.equal(resumed.get(key)!.at, entry.at);
  assert.equal(resumed.get(airKey(6))!.at, 25);
});
