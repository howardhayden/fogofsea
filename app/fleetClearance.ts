import type { FormationUnit } from "./formation";
import { webEngine } from "./webEngine";

interface FleetKernel {
  memory: WebAssembly.Memory;
  fleet_capacity(): number;
  fleet_slots(): number;
  fleet_buffer(slot: number): number;
  fleet_clearance(count: number): number;
}

const engine = webEngine as unknown as FleetKernel | null;

function buffers(wasm: FleetKernel) {
  const memory = wasm.memory.buffer;
  const capacity = wasm.fleet_capacity();
  const slots = wasm.fleet_slots();
  return {
    slots,
    points: new Float64Array(memory, wasm.fleet_buffer(0), capacity * 4),
    candidates: new Uint16Array(memory, wasm.fleet_buffer(1), capacity * slots),
  };
}

let scratch: ReturnType<typeof buffers> | undefined;

/** Returns false without changing any scales if the portable planner is needed. */
export function tryFleetClearance(units: FormationUnit[]) {
  const count = units.length;
  if (!engine || count <= 64 || count > engine.fleet_capacity()) return false;
  if (scratch?.points.buffer !== engine.memory.buffer) scratch = buffers(engine);
  const { points, candidates, slots } = scratch;
  for (let i = 0; i < count; i++) {
    const unit = units[i], p = unit.position;
    points[i * 4] = p[0];
    points[i * 4 + 1] = p[1];
    points[i * 4 + 2] = p[2];
    points[i * 4 + 3] = unit.clearanceRadius;
  }
  if (!engine.fleet_clearance(count)) return false;

  // Resolve all near-ties with exactly the browser's own distance function.
  // Radius updates are deferred by the caller until every query completes.
  for (let i = 0; i < count; i++) {
    const unit = units[i], p = unit.position;
    let scale = unit.visualScale;
    for (let j = i * slots; j < (i + 1) * slots; j++) {
      const index = candidates[j] - 1;
      if (index < 0) break;
      const other = units[index], q = other.position;
      const distance = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
      scale = Math.min(scale, distance / ((unit.clearanceRadius + other.clearanceRadius) * 1.08));
    }
    unit.visualScale = scale;
  }
  return true;
}
