// COLREGs, rules 32, 34 and 35 and Annex III. These are game
// demonstrations. Playback levels are mixed for headphones and do not simulate
// the regulated real-world sound pressure or range of a whistle.
// https://www.navcen.uscg.gov/navigation-rules-amalgamated
export const whistleSignals = [
  { id: "starboard", name: "Turning to starboard", pattern: "1 short" },
  { id: "port", name: "Turning to port", pattern: "2 short" },
  { id: "astern", name: "Astern propulsion", pattern: "3 short" },
  { id: "doubt", name: "Doubt or danger", pattern: "5 short, rapid" },
  { id: "making-way", name: "Making way in fog", pattern: "1 prolonged" },
  { id: "stopped", name: "Underway, stopped in fog", pattern: "2 prolonged" },
] as const;
export type WhistleId = typeof whistleSignals[number]["id"];

// Craft dimensions in this stylised game are fictional. The fundamentals use
// the appropriate ranges for each model's assumed length group. Submerged
// objects and aircraft do not sound surface whistles.
export const whistlePitches: Readonly<Record<string, number>> = {
  "fleet-aviation-ship": 131,
  "short-deck-aviation-ship": 143,
  "expeditionary-aviation-dock": 151,
  "uncrewed-aviation-ship": 159,
  "area-defense-destroyer": 169,
  "multirole-frigate": 183,
  "stealth-littoral-corvette": 266,
  "autonomous-mine-support-ship": 294,
  "undersea-systems-tender": 194,
};

export function whistlePhrase(id: WhistleId) {
  if (id === "stopped") return [{ start: 0, length: 5 }, { start: 7, length: 5 }];
  if (id === "making-way") return [{ start: 0, length: 5 }];
  const count = { starboard: 1, port: 2, astern: 3, doubt: 5 }[id];
  return Array.from({ length: count }, (_, i) => ({ start: i * (id === "doubt" ? 1.22 : 2), length: 1 }));
}

const recordings = new WeakMap<BaseAudioContext, Map<string, AudioBuffer>>();
function whistle(context: BaseAudioContext, hz: number, seconds: number) {
  const sounds = recordings.get(context) ?? new Map<string, AudioBuffer>();
  recordings.set(context, sounds);
  const key = `${hz}-${seconds}`;
  const cached = sounds.get(key);
  if (cached) return cached;
  const rate = 24000;
  const buffer = context.createBuffer(1, seconds * rate, rate);
  const data = buffer.getChannelData(0);
  let phase = 0, turbulence = 0, seed = hz;
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    const left = seconds - t;
    const pressure = (1 - Math.exp(-47 * t)) * (1 - Math.exp(-33 * left));
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    turbulence += .16 * (seed / 2147483648 - 1 - turbulence);
    phase += (Math.PI * 2 * hz / rate) * (.985 + .015 * pressure + .002 * Math.sin(8.2 * t) + .004 * turbulence);
    // Resonant air column with wind noise and a slight sag on release.
    const body = .44 * Math.sin(phase) + .32 * Math.sin(2 * phase + .07)
      + .235 * Math.sin(3 * phase - .1) + .072 * Math.sin(4 * phase)
      + .048 * Math.sin(5 * phase + .13) + .031 * Math.sin(6 * phase);
    data[i] = pressure * (body + turbulence * .12) * (.92 + .035 * Math.cos(t * 12.6));
  }
  sounds.set(key, buffer);
  return buffer;
}

export function soundWhistle(context: BaseAudioContext, destination: AudioNode, id: WhistleId,
  vessel: string, when: number, level: number, pan: number) {
  if (!Object.hasOwn(whistlePitches, vessel)) return [];
  const bus = context.createGain();
  bus.gain.value = level;
  const position = context.createStereoPanner();
  position.pan.value = pan;
  bus.connect(position).connect(destination);
  return whistlePhrase(id).map(blast => {
    const source = context.createBufferSource();
    source.buffer = whistle(context, whistlePitches[vessel], blast.length);
    source.connect(bus);
    source.start(when + blast.start);
    return source;
  });
}

// Sea Trials runs independently of the campaign's sound mixer. Keep the
// original demonstration, effects and master levels, with no autoplay.
const previewLevel = .75 * (.72 * .55) * .52;
export type SignalStatus = "starting" | "playing" | "ended" | "muted";
type AudioHost = EventTarget & { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };

export function createSignalPreview(update: (status: SignalStatus) => void, host: AudioHost = window) {
  let context: AudioContext | undefined;
  let active: AudioBufferSourceNode[] = [];
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let generation = 0;
  let disposed = false;

  function stop(reason: "ended" | "muted" = "ended", release = false) {
    generation++;
    clearTimeout(timeout);
    for (const source of active) {
      source.onended = null;
      source.stop();
      source.disconnect();
    }
    if (active.length) {
      active = [];
      host.dispatchEvent(new CustomEvent("sea-whistle-state", { detail: { id: null, reason } }));
    }
    if (context && (release || reason === "muted" || context.state !== "running")) {
      context.onstatechange = null;
      if (context.state !== "closed") void context.close().catch(() => {});
      context = undefined;
    }
    if (!disposed) update(reason);
  }

  // Called directly from Play so creation and resume share the user gesture.
  async function play(id: WhistleId, vessel: string) {
    if (disposed) return;
    stop();
    const token = generation;
    const Context = host.AudioContext ?? host.webkitAudioContext;
    if (!Context || !Object.hasOwn(whistlePitches, vessel)) return stop("muted");
    try {
      const audio = context ??= new Context();
      if (audio.state !== "running") {
        update("starting");
        // Browsers can leave resume pending indefinitely when audio is blocked.
        timeout = setTimeout(() => stop("muted"), 2200);
        await audio.resume();
        if (token !== generation) return;
        clearTimeout(timeout);
      }
      if (audio.state !== "running") return stop("muted");
      active = soundWhistle(audio, audio.destination, id, vessel, audio.currentTime + .04, previewLevel, 0);
      active[active.length - 1].onended = () => {
        if (token === generation) stop();
      };
      audio.onstatechange = () => {
        if (token === generation && audio.state !== "running") stop("muted");
      };
      host.dispatchEvent(new CustomEvent("sea-whistle-state", { detail: { id, reason: "playing" } }));
      update("playing");
    } catch {
      if (token === generation) stop("muted");
    }
  }

  return {
    play,
    stop: () => stop(),
    hide: () => stop("ended", true),
    dispose() {
      disposed = true;
      stop("ended", true);
    },
  };
}
