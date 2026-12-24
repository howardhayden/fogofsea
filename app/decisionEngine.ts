import type {
  ActivatedScenarioMatrix,
  MatrixComponentKey,
  MatrixResult,
  ResolutionMatrixInput,
  StochasticOutcomeRow,
  StochasticResolutionMatrix,
} from "./scenarioMatrix";
import { webEngine } from "./webEngine";

export const COMPONENT_KEYS: readonly MatrixComponentKey[] = ["contact", "task", "environment", "coordination", "sustainment"];
export const COMPONENT_LABELS: Readonly<Record<MatrixComponentKey, string>> = {
  contact: "Contact and classification",
  task: "Task and objective fit",
  environment: "Environmental execution",
  coordination: "Coordination contest",
  sustainment: "Sustainment and recovery",
};
export const MIXTURE_GROUPS = [
  { key: "execution", label: "Execution conditions", componentKeys: ["contact", "task", "environment"] },
  { key: "support", label: "Coordination and endurance", componentKeys: ["coordination", "sustainment"] },
] as const;

type DecisionKernel = {
  memory: WebAssembly.Memory;
  decision_resolve(
    contact: number, task: number, environment: number, coordination: number, sustainment: number,
    wc: number, wt: number, we: number, wo: number, ws: number,
    pressure: number, bias: number, draw: number,
  ): number;
};

const kernel = webEngine as unknown as DecisionKernel | null;
const outcomes: readonly MatrixResult[] = ["success", "partial", "failure"];

// Report in engine/src/decision.rs. Read results before another turn can
// overwrite this slot. Every value in the returned history is independently
// owned, including the arrays used by the save and replay validators.
const componentStride = 8;
const groupsStart = componentStride * COMPONENT_KEYS.length;
const groupStride = 4;
const turnStart = groupsStart + groupStride * MIXTURE_GROUPS.length;
let cached: Float64Array | undefined;

function probabilities(data: Float64Array, start: number): StochasticOutcomeRow {
  return [data[start], data[start + 1], data[start + 2]];
}

export function resolveCompiledDecision(
  matrix: ActivatedScenarioMatrix,
  input: ResolutionMatrixInput,
  pressure: number,
): StochasticResolutionMatrix | null {
  if (!kernel) return null;
  const { turn, componentWeights: w } = input;
  const draw = matrix.committedTurnDraws[turn - 1];
  const offset = kernel.decision_resolve(
    input.contactQuality, input.taskFit, input.environmentFit, input.coordinationFit, input.sustainment,
    w?.contact ?? 1, w?.task ?? 1, w?.environment ?? 1, w?.coordination ?? 1, w?.sustainment ?? 1,
    pressure, matrix.adverseBias, draw,
  );
  if (offset === 0) throw new RangeError("Invalid stochastic matrix inputs.");
  if (!cached || cached.buffer !== kernel.memory.buffer || cached.byteOffset !== offset) {
    cached = new Float64Array(kernel.memory.buffer, offset, turnStart + 7);
  }
  const data = cached;
  let member = 0;
  return {
    version: 2,
    turn,
    components: COMPONENT_KEYS.map((key, i) => {
      const start = i * componentStride;
      return {
        key,
        label: COMPONENT_LABELS[key],
        range: [data[start], data[start + 1]],
        committedChance: data[start + 2],
        probabilities: probabilities(data, start + 3),
        influence: data[start + 6],
      };
    }),
    groups: MIXTURE_GROUPS.map((group, i) => {
      const start = groupsStart + i * groupStride;
      return {
        key: group.key,
        label: group.label,
        componentKeys: [...group.componentKeys],
        weights: group.componentKeys.map(() => data[member++ * componentStride + 7]),
        probabilities: probabilities(data, start),
      };
    }),
    ultimate: {
      key: "ultimate",
      label: "Outer turn matrix",
      range: [data[turnStart], data[turnStart + 1]],
      committedChance: data[turnStart + 2],
      weights: [data[groupsStart + 3], data[groupsStart + groupStride + 3]],
      probabilities: probabilities(data, turnStart + 3),
      draw,
      result: outcomes[data[turnStart + 6]],
    },
  };
}
