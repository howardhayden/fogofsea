import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { LiveFleet } from "./liveFleet";
import { containDialogTab } from "./dialogFocus";
import { Icon } from "./SeaInstruments";
import {
  SharedClock, classNames, control, finalScore, finalTick, fleet, initialRace, priority,
  routes, tickMs, watchTicks, type Frame, type Lane, type Seat,
} from "./liveSea";

const Battlefield = lazy(() => import("./Battlefield"));
const airWing = {};
const contacts = { air: false, surface: false, subsurface: false };
const keys = ["qweasdzxc", "uiojklm,."];
const teams = ["Blue", "Gold"] as const;
const seats = [0, 1] as const;
const ready: Frame = { state: initialRace(1), countdown: 0, phase: "ready" };

export default function SeaChallenge({ theme, onBack }: { theme: "light" | "dark"; onBack: () => void }) {
  const simulation = useRef<SharedClock | null>(null);
  const live = useRef<LiveFleet["current"]>({ state: ready.state });
  const chartButton = useRef<HTMLButtonElement>(null);
  const [frame, update] = useState(ready);
  const [asking, ask] = useState(false);
  const [map, showMap] = useState(false);
  const done = frame.phase === "ended";
  const intro = frame.phase === "ready";
  const running = !intro && !done;
  const active = frame.phase === "active" && !asking;
  const s = frame.state;
  const focus = priority(s);
  const watch = 1 + Math.min(5, Math.floor(s.tick / watchTicks));
  const remaining = Math.ceil((finalTick - s.tick) * tickMs / 1000);
  const blue = finalScore(s, 0);
  const gold = finalScore(s, 1);

  const display = useCallback((next: Frame) => {
    if (live.current.state !== next.state) {
      live.current.state = next.state;
      live.current.paintFallback?.();
    }
    update(next);
    if (next.phase === "ended") ask(false);
  }, []);

  function start() {
    const now = performance.now();
    const seed = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
    simulation.current = new SharedClock(seed, now);
    display(simulation.current.sample(now));
    ask(false);
    showMap(false);
  }

  const order = useCallback((side: Seat, ship: Lane, route: Lane) => {
    const clock = simulation.current;
    if (clock) display(clock.command(side, ship, route, performance.now()));
  }, [display]);

  useEffect(() => {
    const clock = simulation.current;
    if (!running || !clock) return;
    const timer = window.setInterval(() => display(clock.sample(performance.now())), tickMs / 2);
    return () => window.clearInterval(timer);
  }, [running, display]);

  useEffect(() => {
    if (active) chartButton.current?.focus({ preventScroll: true });
    function key(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if (event.key === "Escape") {
        event.stopPropagation();
        event.preventDefault();
        if (running) ask(previous => !previous);
        else onBack();
        return;
      }
      if (!active || event.key.length !== 1) return;
      for (const side of seats) {
        const pos = keys[side].indexOf(event.key.toLowerCase());
        if (pos === -1) continue;
        event.preventDefault();
        event.stopPropagation();
        order(side, Math.floor(pos / 3) as Lane, pos % 3 as Lane);
        return;
      }
    }
    document.addEventListener("keydown", key, true);
    return () => document.removeEventListener("keydown", key, true);
  }, [running, active, onBack, order]);

  return <div className="live-match" data-live={frame.phase} data-mode="shared">
    <div className="live-scene" inert>
      <Suspense fallback={null}>
        <Battlefield matchSeed={s.seed} climate="ocean" time="dusk" clouds="scattered" precipitation="none" seaState={3} visibility={18} season="summer"
          scenarioDate="2026-06-18" observerLatitude={18} observerLongitude={-12} storming={false} lightningCapable={false}
          windHeading={105} windSpeed={12} currentHeading={81} currentSpeed={1.8} waveHeading={96} region="Outer Sound"
          regionId="open-ocean" fleet={fleet} airWing={airWing} lowSignatureFleet={0} lowSignatureAircraft={0} exerciseId={3}
          result={null} theme={theme} contactVisibility={contacts} live={live}/>
      </Suspense>
    </div>
    <header className="live-header" inert={!active}>
      <button type="button" className="live-back" onClick={() => ask(true)} aria-label="Leave match"><Icon name="close"/></button>
      <b data-side="0">Blue <strong>{blue}</strong></b>
      <div className="live-clock">
        <strong>{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}</strong>
        <small>Watch {watch} / 6</small>
      </div>
      <b data-side="1"><strong>{gold}</strong> Gold</b>
      <span aria-hidden="true" style={{ width: 44 }}/>
    </header>
    <div className="live-center" inert={!active}>
      <button type="button" ref={chartButton} className="map-switch" onClick={() => showMap(!map)} aria-pressed={map}>
        <Icon name="map"/>{map ? "View fleet" : "Chart"}
      </button>
      <div className={map ? "lane-status chart-open" : "lane-status"}>
        {routes.map((label, index) => {
          const force = control(s, index);
          return <div key={label} data-side={force > 0 ? 0 : force < 0 ? 1 : "tie"}>
            <b>{label} {focus === index && <em>×2</em>}</b>
            <small>{force === 0 ? "Contested" : force > 0 ? "Blue leads" : "Gold leads"}</small>
          </div>;
        })}
        {map && <svg viewBox="0 0 300 102" role="img" aria-label="Live fleet positions">
          {[50, 150, 250].map(x => <path key={x} d={`M${x} 4v94`} stroke="currentColor" opacity=".25" strokeDasharray="3 4"/>)}
          {s.boats.map((boat, i) => <g key={i} data-side={i < 3 ? 0 : 1} stroke="none"
            transform={`translate(${30 + 20 * (i % 3) + 100 * boat.position} ${i < 3 ? 28 : 74})`}>
            <circle r="9" fill="var(--team)"/>
            <text textAnchor="middle" y="4" fontSize="10" fill="var(--panel)">{classNames[i % 3][0]}</text>
          </g>)}
        </svg>}
      </div>
    </div>
    <div className="live-orders" inert={!active}>
      {seats.map(side => <section data-side={side} key={side} aria-label={teams[side] + " fleet"}>
        <header><strong>{teams[side]} fleet</strong><span>{routes[focus]} ×2</span></header>
        {classNames.map((boat, i) => {
          const unit = s.boats[side * 3 + i];
          return <div key={boat} className="order-line">
            <span>{boat}<small>{unit.position !== unit.lane ? "Moving" : "On station"}</small></span>
            {routes.map((route, j) => {
              const shortcut = keys[side][i * 3 + j].toUpperCase();
              const send = () => order(side, i as Lane, j as Lane);
              return <button type="button" key={route} aria-label={`${teams[side]} ${boat} to ${route}`}
                aria-pressed={unit.lane === j} aria-keyshortcuts={shortcut} disabled={!active}
                onPointerDown={event => { if (event.pointerType === "touch") send(); }}
                onClick={event => { if (!("pointerType" in event.nativeEvent) || event.nativeEvent.pointerType !== "touch") send(); }}>
                {route[0]}<kbd>{shortcut}</kbd>
              </button>;
            })}
          </div>;
        })}
      </section>)}
    </div>
    {!active && <div className="live-cover">
      <section className="match-sheet" key={asking ? "leave" : frame.phase} role="dialog" aria-modal="true"
        aria-labelledby="match-heading" onKeyDown={event => containDialogTab(event, event.currentTarget)}>
        {intro ? <>
          <div className="sheet-title">
            <h2 id="match-heading">Two players</h2>
            <button type="button" className="sheet-close" aria-label="Back" onClick={onBack}><Icon name="close"/></button>
          </div>
          <p>Take a fleet each and play together on this screen. You have three minutes to outscore your rival.</p>
          <p>Tap N, C or S to send a ship north, central or south. Outnumber the other fleet in a channel to score. Ties and ships in transit earn nothing.</p>
          <p>The channel marked ×2 pays double. It changes every 30 seconds.</p>
          <h3>Keyboard controls</h3>
          <p>Blue uses QWE, ASD and ZXC.<br/>Gold uses UIO, JKL and M , .</p>
          <button type="button" autoFocus onClick={start}>Start match</button>
        </> : done ? <>
          <h2 id="match-heading">{blue === gold ? "Tie" : blue > gold ? "Blue wins" : "Gold wins"}</h2>
          <p>Blue {blue}/100 · Gold {gold}/100</p>
          <button type="button" autoFocus onClick={start}>Play again</button>
          <button type="button" onClick={onBack}>Return to title</button>
        </> : asking ? <>
          <h2 id="match-heading">Leave this match?</h2>
          <p>The clock keeps running. Leaving ends the game for both players.</p>
          <button type="button" autoFocus onClick={() => ask(false)}>Keep playing</button>
          <button type="button" onClick={onBack}>Leave match</button>
        </> : <>
          <h2 id="match-heading" aria-live="polite">Get ready · {frame.countdown}</h2>
          <p>{routes[focus]} starts at double points.</p>
          <button type="button" autoFocus onClick={() => ask(true)}>Leave match</button>
        </>}
      </section>
    </div>}
  </div>;
}
