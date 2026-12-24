import type { KeyboardEventHandler, RefObject } from "react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Icon, type ThemeControl } from "./SeaInstruments";
import type { Difficulty } from "./gameModel";

const SeaTrials = lazy(() => import("./SeaTrials"));
const SeaChallenge = lazy(() => import("./SeaChallenge"));

type BrowserSaveSummary = {
  id: string;
  name: string;
  updatedAt: string;
  operation: string;
  exercise: number;
};

const DIFFICULTIES: Array<{ id: Difficulty; label: string; detail: string }> = [
  { id: "guided", label: "Guided", detail: "Learn the ropes with a checklist, gentler pressure and reversible turns." },
  { id: "standard", label: "Standard", detail: "Plan a full operation with changing conditions and secondary objectives." },
  { id: "challenge", label: "Challenge", detail: "Face cooperating opponents, severe disruption and tighter command limits." },
];

type PrivacyGateProps = ThemeControl & {
  hydrated: boolean;
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  saveName: string;
  onSaveNameChange: (name: string) => void;
  saveWrittenAnalysis: boolean;
  onSaveWrittenAnalysisChange: (include: boolean) => void;
  savedSlots: BrowserSaveSummary[];
  status: string;
  sessionButtonRef: RefObject<HTMLButtonElement | null>;
  onBeginSession: () => void;
  onBeginSaved: () => void;
  onLoad: (slot: BrowserSaveSummary) => void;
  onKeyDown: KeyboardEventHandler<HTMLElement>;
};

export default function PrivacyGate({
  theme,
  onThemeChange,
  hydrated,
  difficulty,
  onDifficultyChange,
  saveName,
  onSaveNameChange,
  saveWrittenAnalysis,
  onSaveWrittenAnalysisChange,
  savedSlots,
  status,
  sessionButtonRef,
  onBeginSession,
  onBeginSaved,
  onLoad,
  onKeyDown,
}: PrivacyGateProps) {
  const [mode, setMode] = useState<"trials" | "match" | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    // All three entries use the same renderer. Fetch and parse its local
    // code after the title paints without allocating a canvas or game state.
    if ((navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData) return;
    const prepare = () => { void import("./Battlefield").catch(() => {}); };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(prepare, { timeout: 800 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(prepare, 200);
    return () => clearTimeout(id);
  }, []);
  function back() {
    setMode(null);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }
  function explore(button: HTMLButtonElement, next: "trials" | "match") {
    opener.current = button;
    setMode(next);
  }
  return (
    <div className="opening" role="presentation">
      {mode && <Suspense fallback={<div className="plot-wait" role="status">Preparing the fleet…</div>}>
        {mode === "trials"
          ? <SeaTrials theme={theme} onThemeChange={onThemeChange} onClose={back} />
          : <SeaChallenge theme={theme} onBack={back} />}
      </Suspense>}
      <section className="harbour" inert={!!mode} hidden={!!mode} role="dialog" aria-modal="true"
        aria-label="HOW SHOULD THIS GAME REMEMBER YOU?" aria-describedby="privacy-description" tabIndex={-1} onKeyDown={onKeyDown}>
        <div className="harbour-menu">
          <div className="title-mark">
            <div className="title-series">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" r="23" strokeWidth="1.5" fill="none" stroke="currentColor"/>
                <circle cx="32" cy="32" r="19" strokeWidth="2" strokeDasharray="1 4" fill="none" stroke="currentColor"/>
                <path d="M32 0l5 27 27 5-27 5-5 27-5-27-27-5 27-5Z" fill="currentColor"/>
                <path d="M32 6v26l-4-4m30 4H32l4-4m-4 30V32l4 4M6 32h26l-4 4" fill="#724524"/>
              </svg>
              <span>Maritime strategy lab</span>
            </div>
            <h1>FOG <i>OF</i> SEA</h1>
          </div>
          <fieldset className="voyage-level">
            <legend>Campaign difficulty</legend>
            <div>{DIFFICULTIES.map(option => (
              <label key={option.id}>
                <input type="radio" name="difficulty" value={option.id} checked={difficulty === option.id}
                  onChange={() => onDifficultyChange(option.id)} aria-describedby="difficulty-note"/>
                <span>{option.label}</span>
              </label>
            ))}</div>
          </fieldset>
          <p id="difficulty-note">{DIFFICULTIES.find(option => option.id === difficulty)?.detail}</p>
          <button className="start-voyage" ref={sessionButtonRef} type="button" disabled={!hydrated}
            aria-label="PLAY WITHOUT BROWSER SAVING" onClick={onBeginSession}>
            <span>Play without browser saving</span><Icon name="next"/>
          </button>
          <div className="explore">
            <button type="button" onClick={e => explore(e.currentTarget, "trials")}><Icon name="compass"/>Sea trials</button>
            <button type="button" onClick={e => explore(e.currentTarget, "match")}><Icon name="people"/>Two players</button>
          </div>
          {savedSlots.length > 0 && <details open className="harbour-saves">
            <summary aria-label="SAVED GAMES ON THIS BROWSER">Resume a campaign ({savedSlots.length})</summary>
            {savedSlots.map(slot => (
              <button type="button" key={slot.id} onClick={() => onLoad(slot)} aria-label={`Load ${slot.name}: ${slot.operation}, exercise ${slot.exercise}`}>
                <strong>{slot.name}</strong>
                <small>{slot.operation} · Exercise {slot.exercise} · {new Date(slot.updatedAt).toLocaleString()}</small>
              </button>
            ))}
          </details>}
          <div className="local-voyage">
            <label htmlFor="pregame-save-name">Save a campaign in this browser</label>
            <div className="save-entry">
              <input id="pregame-save-name" value={saveName} maxLength={60} autoComplete="off" placeholder="Game name"
                onChange={event => onSaveNameChange(event.target.value)}/>
            </div>
            <label className="include-analysis">
              <input type="checkbox" checked={saveWrittenAnalysis} onChange={event => onSaveWrittenAnalysisChange(event.target.checked)}/>
              Include my written analysis as readable text
            </label>
            <button type="button" aria-label="ENABLE SAVING &amp; BEGIN" disabled={!hydrated || !saveName.trim()} onClick={onBeginSaved}>Save &amp; begin</button>
          </div>
          <p id="privacy-description" aria-label="PRIVACY BEFORE PLAY">Only saved campaigns write game data to this browser. No account, telemetry or server saves. You can also export a campaign as TXT.</p>
          {status && status !== "Choose a privacy mode before play." && <p className="privacy-status" role="status">{status}</p>}
        </div>
      </section>
    </div>
  );
}
