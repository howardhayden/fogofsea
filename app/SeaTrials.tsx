import { marineRegions } from "./marineRegions";
import { AIRCRAFT, PLATFORMS } from "./catalog";
import { TRIAL_DRILLS, type TrialDrill } from "./trialDrills";
import { SKY_PAINTINGS, SKY_RENDERERS, type SkyPainting, type SkyRenderer, selectPainting } from "./nightSkyPaint";
import type {SeaEvent} from "./extremeSea";
import Signals from "./Signals";
import { Icon, ThemeSwitch, type ThemeControl } from "./SeaInstruments";
import type { ViewLayer } from "./viewModel";
import { lazy, Suspense, useEffect, useState } from "react";

const Battlefield = lazy(() => import("./Battlefield"));
const ships = [
  ["multirole-frigate", "Frigate"],
  ["fleet-aviation-ship", "Carrier"],
  ["expeditionary-aviation-dock", "Expedition ship"],
  ["undersea-systems-tender", "Tender"],
  ["stealth-littoral-corvette", "Corvette"],
  ["short-deck-aviation-ship", "Short-deck ship"],
  ["uncrewed-aviation-ship", "Drone carrier"],
  ["area-defense-destroyer", "Destroyer"],
  ["autonomous-mine-support-ship", "Support ship"],
];
const scenes = ["Sunset", "Daylight", "Squall", "Ice shelf", "Sunrise", "Polar night"] as const;
const noContacts = { air: false, surface: false, subsurface: false };
const aircraft = [
  ["maritime-mission-helicopter", "Helicopter"],
  ["deck-multirole-aircraft", "Fixed-wing"],
  ["fixed-wing-surveillance-aircraft","Survey plane"],
  ["shipborne-rescue-rotorcraft", "Rescue helicopter"],
  ["short-takeoff-aircraft", "Short takeoff"],
  ["low-signature-uncrewed-scout", "Scout drone"],
  ["uncrewed-logistics-aircraft", "Cargo drone"],
];
function supports(ship:string,plane:string) {
  const kind=AIRCRAFT.find(item=>item.id===plane)?.kind;
  return !!kind && PLATFORMS.some(item=>item.id===ship && item.aviationKinds.includes(kind));
}
const submarines=[["long-endurance-submarine","Submarine"],["air-independent-submarine","Coastal sub"]];
const weatherIcons=["dusk","day","rain","ice","dawn","moon"] as const;

export default function SeaTrials({ onClose, theme, onThemeChange }: ThemeControl & { onClose: () => void }) {
  useEffect(() => {
    function back(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented && !document.querySelector("dialog[open]") &&
        !(event.target instanceof HTMLSelectElement)) onClose();
    }
    window.addEventListener("keydown", back);
    return () => window.removeEventListener("keydown", back);
  }, [onClose]);
  const [scene, setScene] = useState<typeof scenes[number]>("Sunset");
  const [vessel, setVessel] = useState(ships[0][0]);
  const [plane,setPlane]=useState(aircraft[0][0]);
  const [sub,setSub]=useState(submarines[0][0]);
  const [view,setView]=useState<ViewLayer>("surface");
  const [choices,choice]=view==="air"?[aircraft,plane]:view==="subsurface"?[submarines,sub]:[ships,vessel];
  // Only the exhibition roster can bring in a new host. Campaign flights
  // always use the actual player-selected roster and its capacity limits.
  function select(value:string) {
    if(view==="subsurface") return setSub(value);
    if(view==="air") {
      setPlane(value);
      if(!supports(vessel,value)) {
        const preferred=value==="short-takeoff-aircraft" ? "short-deck-aviation-ship"
          : value.includes("uncrewed") ? "uncrewed-aviation-ship" : "fleet-aviation-ship";
        setVessel(supports(preferred,value) ? preferred : ships.find(([id])=>supports(id,value))![0]);
      }
    } else {
      setVessel(value);
      if(!supports(value,plane)) setPlane(aircraft.find(([id])=>supports(value,id))![0]);
    }
  }
  const [quiet, setQuiet] = useState(false);
  const [event, summon]=useState<SeaEvent|null>(null);
  const [drill,setDrill]=useState<TrialDrill>("solo");
  const [skyEdition,newSky]=useState(0);
  const [ink,setInk]=useState<SkyPainting|null>(null);
  const [skyRenderer, setSkyRenderer]=useState<SkyRenderer>("wash");
  const [phaseTarget,setPhaseTarget]=useState(135);
  const [habitatId,setHabitatId]=useState("");
  const habitat=marineRegions.find(region=>region.id===habitatId);
  const visitHabitat=(id:string)=>{
    const region=marineRegions.find(item=>item.id===id);
    if(!region)return;
    summon(null);
    setHabitatId(id);
    setInk(null);
    if(region.climate==="arctic")setScene("Polar night");
    else if(region.climate==="antarctic")setScene("Ice shelf");
    else if(scene==="Polar night" || scene==="Ice shelf")setScene("Daylight");
  };
  const south=scene==="Ice shelf" && !event;
  const chart=view==="stars";
  const canopy=chart || view==="sky";
  const cyclone=event==="cyclone";
  const ice = scene === "Polar night" && !event;
  const rain = event ? event!=="tsunami" : scene==="Squall";
  const twilight = !event && scene === "Sunset";
  const time=twilight?"dusk":ice?"night":!event && scene==="Sunrise"?"dawn":"day";
  const climate=ice?"arctic":south?"antarctic":"ocean";
  const regionId=habitat?.id ?? (ice ? "polar-archipelago" : south ? "austral-research-corridor" : "pelagic-island-arc");
  const painting=ink??(scene==="Squall"?"monsoon":south?"lagoon":selectPainting(climate,time));
  return (
    <div className={quiet ? "trials quiet" : "trials"}>
      <Suspense fallback={<div className="plot-wait">Preparing sea trials…</div>}>
        <Battlefield trialHost={ships.find(([id])=>id===vessel)?.[1]} extreme={event} onTrialLayer={setView} trials drill={drill} skyEdition={skyEdition} painting={painting} skyRenderer={skyRenderer} climate={climate} time={time}
          clouds={rain ? "overcast" : ice || south ? "clear" : "scattered"} precipitation={rain ? "rain" : "none"}
          seaState={cyclone ? 9 : rain ? 6 : ice ? 2 : south ? 1 : 3} visibility={cyclone ? 3 : rain ? 6 : 19} season={regionId==="equatorial-convergence" ? (rain ? "wet" : "dry") : ice ? "winter" : "summer"}
          scenarioDate={ice ? "2026-01-29" : south ? "2026-01-08" : "2026-06-18"} phaseTarget={ice ? phaseTarget : undefined} observerLatitude={habitat?.latitude ?? (ice ? 72 : south ? -68 : 18)} observerLongitude={habitat?.longitude ?? -12}
          storming={rain} lightningCapable={rain} windHeading={105} windSpeed={cyclone ? 83 : rain ? 38 : 12}
          currentHeading={81} currentSpeed={1.8} waveHeading={96}
          region={habitat?.name ?? (ice ? "North Passage" : south ? "Antarctic Shelf" : "Outer Sound")} regionId={regionId}
          fleet={{ [vessel]: 1, [sub]: 1 }} airWing={{[plane]:1}}
          lowSignatureFleet={0} lowSignatureAircraft={0} exerciseId={3} result={null}
          theme={theme} contactVisibility={noContacts}/>
      </Suspense>
      <div className="trial-bar">
        <button type="button" autoFocus onClick={onClose} aria-label="Back to title"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5l-7 7 7 7"/></svg><span>Sea trials</span></button>
        <label className="bridge-picker">
          {canopy ? <select aria-label="Sky painting" value={painting} onChange={e=>{
            if(e.target.value==="shuffle") newSky(n=>n+1);
            else setInk(e.target.value as SkyPainting);
          }}>
            <option value="shuffle">New sky</option>
            {Object.entries(SKY_PAINTINGS).map(([id,label])=><option key={id} value={id}>{label}</option>)}
          </select> : <select aria-label={view==="air"?"Aircraft":view==="subsurface"?"Submarine":"Vessel"} value={choice} onChange={e => select(e.target.value)}>
          {choices.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 9 5-5 5 5M7 15l5 5 5-5"/></svg></label>
        <ThemeSwitch theme={theme} onThemeChange={onThemeChange}/>
        {view==="surface" && <Signals vessel={vessel}/>}
        <button type="button" aria-pressed={quiet} aria-label={quiet ? "Show controls" : "Hide controls"} onClick={() => setQuiet(!quiet)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={quiet ? "M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6" : "M9 3H3v6m12-6h6v6M9 21H3v-6m12 6h6v-6"}/></svg>
        </button>
      </div>
      <div className="trial-tools">
      {!canopy && <label className="summon" data-active={!!event}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 15c6-.2 5-11 13-11 4 0 6 3 6 6-1-1-3-2-5-1-4 2-1 7 6 6M2 19q2.5 2 5 0t5 0 5 0 5 0"/>
        </svg>
        <span>{event ? {tsunami:"Tsunami",waterspout:"Waterspout",cyclone:"Cyclone"}[event] : "Summon"}</span>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
        <select aria-label="Summon a sea event" value={event??""} onChange={e=>{setHabitatId("");summon((e.target.value||null) as SeaEvent|null);}}>
          <option value="">Clear event</option>
          <option value="tsunami">Tsunami</option><option value="waterspout">Waterspout</option><option value="cyclone">Cyclone</option>
        </select>
      </label>}
      {!canopy && <label className="summon drill-picker">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 11 4-7 4 7-4-2zM2 20l4-7 4 7-4-2zM14 20l4-7 4 7-4-2z"/></svg>
        <span>{drill==="solo"?"Drills":TRIAL_DRILLS[drill]}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
        <select aria-label="Formation drill" value={drill} onChange={e=>setDrill(e.target.value as TrialDrill)}>
          {Object.entries(TRIAL_DRILLS).map(([id,label])=><option value={id} key={id}>{label}</option>)}
        </select>
      </label>}
      {view==="subsurface" && <label className="summon habitat-picker">
        <Icon name="animal"/><span>Habitat</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
        <select aria-label="Marine habitat" value={regionId} onChange={e=>visitHabitat(e.target.value)}>
          {marineRegions.map(region=><option value={region.id} key={region.id}>{region.name}</option>)}
        </select>
      </label>}
      {canopy && <label className="summon sky-renderer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 9 9-5 9 5-9 4.5z M3 13l9 4.5 9-4.5 M3 17l9 4.5 9-4.5"/></svg>
        <span>{SKY_RENDERERS[skyRenderer]}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
        <select aria-label="Sky renderer" value={skyRenderer} onChange={e=>setSkyRenderer(e.target.value as SkyRenderer)}>
          {Object.entries(SKY_RENDERERS).map(([id,label])=><option value={id} key={id}>{label}</option>)}
        </select>
      </label>}
      {canopy && ice && <label className="summon moon-picker">
        <Icon name="moon"/><span>{phaseTarget===135?"Gibbous":phaseTarget===180?"Full moon":"First quarter"}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
        <select aria-label="Moon phase" title="Visit the closest observable phase in 120 local nights" value={phaseTarget} onChange={e=>setPhaseTarget(Number(e.target.value))}>
          <option value="90">Near first quarter</option>
          <option value="135">Waxing gibbous</option>
          <option value="180">Near full moon</option>
        </select>
      </label>}
      </div>
      <div className="trial-weather" role="group" aria-label="Sea conditions">
        {scenes.map((name,i) => <button type="button" key={name} aria-pressed={!event && scene === name} onClick={() => {summon(null);
          const presetClimate=name==="Polar night"?"arctic":name==="Ice shelf"?"antarctic":"ocean";
          if(habitat?.climate!==presetClimate)setHabitatId("");
          setScene(name); setInk(null);}}><Icon name={weatherIcons[i]}/>{name}</button>)}
      </div>

    </div>
  );
}
