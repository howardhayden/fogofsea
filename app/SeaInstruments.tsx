import { useEffect, useRef, useState } from "react";
import type { BattlefieldTheme } from "./battlefieldScene";

const paths = {
  subsurface: "M3 6q2 2 4 0t4 0 4 0 4 0 3 0M12 10v10m-4-4 4 4 4-4",
  surface: "M4 14l-2-4 10-4 10 4-2 4M8 7V4h8v3M12 7v7M2 18q2 2 5 0t5 0 5 0 5 0",
  air: "M11 4q1-3 2 0l.7 5 7 5v2l-7-2 .2 4 2 2v1L12 20l-4 .9V20l2-2 .3-4-7 2v-2l7-5z",
  sky: "M3 19h18M7 15a4.3 4.3 0 1 1 1-8 5.5 5.5 0 0 1 10 1 3.5 3.5 0 1 1 0 7z",
  stars: "M10 5Q11 12 18 13Q11 14 10 21Q9 14 2 13Q9 12 10 5M18 2v6M15 5h6M20 17v4M18 19h4",
  close: "m6 6 12 12M18 6 6 18",
  next: "m9 5 7 7-7 7",
  people: "M2 19c0-6 12-6 12 0v1H2z M8 4a3.5 3.5 0 1 1-.01 7A3.5 3.5 0 0 1 8 4m7 1a3 3 0 0 1 0 6m2 3c3 0 5 2 5 5v1h-5",
  trophy: "M7 3h10v6a5 5 0 0 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7M12 14v5m-5 2h10",
  device: "M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3m4 15h4",
  wind: "M2 8h10q4 0 3-3t-5 0M3 12h16q4 0 3-3t-4 0M2 16h11q4 0 3 3t-5 0",
  layers: "M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5",
  panel: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2m5 0v16M6 8h1m-1 4h1m-1 4h1",
  day: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  dawn: "M2 17h20M7 17a5 5 0 0 1 10 0M12 9V2m-3 3 3-3 3 3M3 10l2 2m14 0 2-2M5 21h14",
  dusk: "M2 16h20M7 16a5 5 0 0 1 10 0M12 3v4M4 8l2 2m12 0 2-2M6 20h12",
  rain: "M6 14a4 4 0 1 1 1-8 6 6 0 0 1 11 1 3.5 3.5 0 1 1 0 7zM8 17l-2 4m7-4-2 4m7-4-2 4",
  ice: "M2 17h20l-6-11-2 5-3-8-4 8-2-1zM2 21h20M11 3l-1 10 3-2 1 6",
  moon: "M21 15A9 9 0 0 1 9 3a9 9 0 1 0 12 12M17 3v5m-2.5-2.5h5",
  expand: "M4 9V4h5M15 4h5v5M4 15v5h5m6 0h5v-5",
  shrink: "M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",
  map: "M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16",
  folder: "M2 6a2 2 0 0 1 2-2h5l2 3h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM3 10h18",
  book: "M3 5q4-2 9 0 5-2 9 0v15q-4-2-9 0-5-2-9 0zM12 5v15",
  compass: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16 8l-2 6-6 2 2-6z",
  animal: "M9 10C4 5 2 10 5 12q-3 2 4 2m0-4q6-6 13 2-7 8-13 2Zm8 1v.1",
  plus: "M12 5v14M5 12h14",
};
export function Icon({name}:{name: keyof typeof paths}) {
  return <svg className="instrument-icon" width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
export type ThemeControl = {
  theme: BattlefieldTheme;
  onThemeChange: (theme: BattlefieldTheme) => void;
};
export function ThemeSwitch({ theme, onThemeChange }: ThemeControl) {
  const next = theme === "dark" ? "light" : "dark";
  const label = `Switch to ${next} interface`;
  return (
    <button type="button" className="icon-button theme-switch" aria-label={label} title={label}
      onClick={() => onThemeChange(next)}>
      <Icon name={next === "light" ? "day" : "moon"}/>
    </button>
  );
}
export function HeadingTape({heading, direction}:{heading:number;direction:string}) {
  const center = Math.floor(heading/5);
  const strip = useRef<HTMLDivElement>(null);
  const [halfSpan,setHalfSpan] = useState(0);
  useEffect(()=>{
    const tape=strip.current;
    if(!tape)return;
    // The SVG fills the window by cropping its sides. Measure the visible
    // range only on resize, avoiding layout reads during camera movement.
    const observer=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect;
      const scale=Math.max(width/304,height/46);
      setHalfSpan(scale ? width/(2*scale) : 0);
    });
    observer.observe(tape);
    return ()=>observer.disconnect();
  },[]);
  return <div ref={strip} className="course-strip" aria-label={`View heading ${heading} degrees ${direction}`}>
    <svg aria-hidden="true" viewBox="0 0 304 46" preserveAspectRatio="xMidYMid slice">
      {Array.from({length:23},(_,i)=>{
        const tick = center + i - 11;
        const degrees = ((tick * 5 % 360)+360)%360;
        const mark = degrees%15===0;
        const title = degrees%45===0 ? ["N","NE","E","SE","S","SW","W","NW"][degrees/45] : String(degrees).padStart(3,"0");
        const offset=(tick*5-heading)*3.1;
        // Fade each label as one unit before a partial bearing can appear.
        const clearance=Math.min(Math.abs(offset)-35,halfSpan-Math.abs(offset)-13);
        const opacity=Math.max(0,Math.min(1,clearance/9));
        return <g key={tick} transform={`translate(${152+offset},0)`}>
          <path d={mark?"M0 5V15":"M0 5V9"}/>
          {mark && opacity>0 && <text opacity={opacity} x="0" y="34" textAnchor="middle">{title}</text>}
        </g>;
      })}
    </svg>
    <strong>{String(Math.round(heading)%360).padStart(3,"0")}°</strong>
  </div>;
}
// The simulation reports wind toward a bearing. Keep the arrow relative
// to the view even across 359° / 000°, without interpolating through south.
export function TrialReadout({heading,windHeading,speed,sea,elevation}:{
  heading:number;windHeading:number;speed:number;sea:number;elevation:number;
}) {
  return <div className="trial-readout">
    <span aria-label={`Wind toward ${windHeading} degrees at ${speed} knots`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path transform={`rotate(${windHeading-heading} 12 12)`} d="M12 21V3m-5 6 5-6 5 6"/>
      </svg>
      <small>Wind</small>{speed} kn
    </span>
    <span><small>Sea</small>{sea}</span>
    <span><small>Elev</small>{elevation > 0 ? "+" : ""}{elevation}°</span>
  </div>;
}
