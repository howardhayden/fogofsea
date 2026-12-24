import { useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { createSignalPreview, whistlePhrase, whistleSignals, type SignalStatus, type WhistleId } from "./navigationAudio";

const descriptions: Record<WhistleId, string> = {
  starboard: "A power-driven vessel in sight of another turns to starboard.",
  port: "A power-driven vessel in sight of another turns to port.",
  astern: "A power-driven vessel in sight of another uses astern propulsion.",
  doubt: "Approaching vessels in sight. One doubts the other’s intentions or action to avoid collision.",
  "making-way": "In restricted visibility, a powered vessel making way repeats this at least every two minutes.",
  stopped: "In restricted visibility, a powered vessel underway without making way repeats this at least every two minutes.",
};

export default function Signals({ vessel }: { vessel: string }) {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const panel = useId();
  return <>
    <button ref={anchor} type="button" className="trial-signals" aria-label="Vessel signals" title="Vessel signals"
      aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? panel : undefined} onClick={() => setOpen(true)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 10v4m4.5-8v12M12 3v18m4.5-13v8M21 10v4" />
      </svg>
    </button>
    {open && createPortal(<SignalPanel key={vessel} anchor={anchor} id={panel} vessel={vessel} dismiss={() => setOpen(false)} />, document.body)}
  </>;
}

function SignalPanel({ anchor, id, vessel, dismiss }: {
  anchor: RefObject<HTMLButtonElement | null>; id: string; vessel: string; dismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<ReturnType<typeof createSignalPreview> | null>(null);
  const [selection, setSelection] = useState(0);
  const [status, setStatus] = useState<SignalStatus>("ended");
  const selected = whistleSignals[selection];
  const playing = status === "playing";
  const active = playing || status === "starting";
  const blasts = whistlePhrase(selected.id);
  const last = blasts[blasts.length - 1];
  const duration = last.start + last.length;
  const description = descriptions[selected.id];
  const liveText = status === "muted" ? `${selected.pattern} · Audio unavailable`
    : status === "starting" ? "Starting audio…" : playing ? `Playing · ${selected.pattern}` : selected.pattern;

  useLayoutEffect(() => {
    const node = dialog.current!;
    const opener = anchor.current;
    function position() {
      const box = opener?.getBoundingClientRect();
      if (!box) return;
      const left = Math.min(window.innerWidth - node.offsetWidth - 12, Math.max(12, box.x + box.width / 2 - node.offsetWidth / 2));
      node.style.left = `${left}px`;
      node.style.top = `${Math.max(10, Math.min(box.bottom + 10, window.innerHeight - node.offsetHeight - 10))}px`;
    }
    node.showModal();
    position();
    const observer = new ResizeObserver(position);
    observer.observe(node);
    window.addEventListener("resize", position);
    return () => {
      window.removeEventListener("resize", position);
      observer.disconnect();
      node.close();
      opener?.focus({ preventScroll: true });
    };
  }, [anchor]);

  useLayoutEffect(() => {
    const player = createSignalPreview(setStatus);
    preview.current = player;
    function onVisibility() {
      if (document.hidden) player.hide();
    }
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", player.hide);
    return () => {
      window.removeEventListener("pagehide", player.hide);
      document.removeEventListener("visibilitychange", onVisibility);
      preview.current = null;
      player.dispose();
    };
  }, []);

  function play() {
    if (active) preview.current?.stop();
    else void preview.current?.play(selected.id, vessel);
  }

  return <dialog ref={dialog} id={id} className="sea-signals" aria-labelledby={id + "-title"} aria-describedby={id + "-desc"}
    onCancel={e => { e.preventDefault(); dismiss(); }}
    onPointerDown={e => { if (e.target === e.currentTarget) dismiss(); }}
    onKeyDown={e => {
      e.stopPropagation();
      if (e.key === "Escape") { e.preventDefault(); dismiss(); }
    }}>
    <section>
      <header>
        <h2 id={id + "-title"}>Vessel signals</h2>
        <button type="button" className="signal-close" onClick={dismiss} aria-label="Close vessel signals">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg>
        </button>
      </header>
      <div className="signal-select">
        <select value={selection} aria-label="Whistle signal" aria-describedby={id + "-desc"}
          onChange={event => {
            preview.current?.stop();
            setSelection(Number(event.target.value));
          }}>
          {whistleSignals.map((s, i) => <option value={i} key={s.id}>{s.name}</option>)}
        </select>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 8 4-4 4 4m-8 4 4 4 4-4"/></svg>
      </div>
      <div className="signal-phrase">
        <strong role="status" aria-atomic="true">{liveText}</strong>
        <div className="signal-bars" aria-hidden="true">
          {blasts.map(({ start, length }) => <span key={start} style={{
            left: `${start * 100 / duration}%`, width: `${length * 100 / duration}%`,
            animation: playing ? `signal-progress ${length}s linear ${start + .04}s forwards` : undefined,
          }}/>)}
        </div>
      </div>
      <p id={id + "-desc"}>{description}</p>
      <button type="button" className="signal-play" onClick={play}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          {active ? <rect x="4" y="4" width="12" height="12" rx="2"/> : <path d="M5 3L17 10 5 17Z"/>}
        </svg>
        {active ? "Stop" : "Play signal"}
      </button>
      <footer>COLREG Rule {selection < 4 ? "34" : "35"} · Audio demonstration</footer>
    </section>
  </dialog>;
}
