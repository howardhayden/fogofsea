import { wasmBytes } from "./webAssemblyBytes";

// Static embedding keeps the web app offline. No fetch, blob script, eval,
// cross-origin isolation or asynchronous gap before the first saved turn.
export type WebEngine = WebAssembly.Exports & { memory: WebAssembly.Memory };
function instantiate(): WebEngine | null {
  if (typeof WebAssembly === "undefined") return null;
  try {
    const raw = atob(wasmBytes);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    const instance = new WebAssembly.Instance(new WebAssembly.Module(bytes));
    const engine = instance.exports;
    if (typeof engine.sea_abi !== "function" || engine.sea_abi() !== 1 ||
        !(engine.memory instanceof WebAssembly.Memory)) throw new Error("Unexpected FOG OF SEA engine ABI");
    return engine as WebEngine;
  } catch (error) {
    // Browsers may disable Wasm or SIMD at the user or enterprise level.
    if (!(error instanceof WebAssembly.CompileError)) throw error;
    return null;
  }
}
export const webEngine = instantiate();
