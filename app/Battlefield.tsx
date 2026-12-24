"use client";

import { opticalPlan, type OpticalSettings } from "./opticalScenes";
import { OpticalCache } from "./opticalCache";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { fleetTransforms, frameGain, idleResource, prepareSceneTransforms } from "./sceneLifetime";
import { classIds, type Race } from "./liveSea";
import { HeadingTape, Icon, TrialReadout } from "./SeaInstruments";
import { departments, watchNames, watchPlan } from "./deckWatch";
import type { SailorRole } from "./sailorArt";
import { SubjectPicker } from "./subjectFocus";
import { createWildlifeFocus, wildlifeChoices, wildlifeMenu, type WildlifeChoice } from "./wildlifeFocus";
import { boatName, type DeckSubject } from "./shipBoats";
import { sampleTakeoff } from "./embarkation";
import { scheduleFlights, type DeckSchedule } from "./deckSchedule";
import {createHullProbe,refreshWaveNormals,surgeAt,surgeTime,tiltHull} from "./oceanMotion";
import {type SeaEvent} from "./extremeSea";
import { fitWakeToWater } from "./maritimeArt";
import { createPlotCamera, createPlotNavigation, type PlotViewMemory } from "./plotNavigation";
import { aboveWater, sizeCanvas, ViewTransfer } from "./viewTransfer";
import {
  ROTORCRAFT,
  SKY_CANOPY_COLORS,
  updateAtmosphere,
  viewLayerSupportsFallingPrecipitation,
} from "./battlefieldScene";
import { triggerWildlifeAvatarReaction, updateWildlifeAvatars } from "./wildlifeAvatar";
import type { SeafloorSubject } from "./seabedGarden";
import { bottomHabitat, seabedLife, type Resident } from "./seabedEcology";
import { anchorSeaLife, updateSeaLife } from "./seaLifeBehavior";
import CelestialHud from "./CelestialHud";
import { observeSystem, systemChart } from "./skySystem";
import {
  auroraCurtainStrength,
  createAuroraPlan,
  createAtmospherePlan,
  createSubsurfaceOpticsPlan,
  createWaveFieldPlan,
  fogDensityAtView,
  sampleWaveField,
} from "./environmentVisuals";
import { cloudCoverPhrase } from "./weatherPresentation";
import { createWildlifePlan, describeWildlifeForView, wildlifeForView, wildlifeReactionMessage, type VisibleWildlife } from "./wildlife";
import { DREAM_EMISSION_LIMITS, setDreamEmissionMovement, updateDreamEmission } from "./dreamEmission";
import { createFormationPlan, reconcileFormationMotion, createFormationSampler, type FormationMotionState, type FormationSample, type FormationUnit, type TrialDrill } from "./formation";
import { applyFormationPose, formationUnitForView } from "./formationScene";
import { updateFormationEffects } from "./formationEffects";
import { formationMotionProfile } from "./propulsion";
import { DeckLens } from "./deckLens";
import { DreamGlowRenderer } from "./dreamGlowRenderer";
import { chartPaint, displayScale } from "./chartPaint";
import { displayFrames, displayQueue } from "./displayFrames";
import {
  createStarfieldPlan,
  describeStarfield,
  prepareStarfieldForCamera,
  setStarfieldSampling,
  STARFIELD_LIMITS,
  updateStarfield,
  twilightStarTransmission,
  type StarfieldStar,
} from "./starfield";
import { ScenePaintTextures } from "./scenePaintTextures";
import { type SkyPainting, type SkyRenderer, nightPanoramaUrl, nightSkyCrop, nightSkyExposure, nightSkyPaintStrength } from "./nightSkyPaint";
import { drawFallbackCurtain } from "./fallbackAurora";
import { updateAuroraEngine } from "./auroraEngine";
import { skyCanopyColors, skyPaintLight, twilightWarmth } from "./skyAtmosphere";
import { solarScale } from "./skyDiscs";
import {
  contactDomainForView,
  contactsForView,
  createContactVisualizationPlan,
  type ContactDomain,
  type ContactVisibility,
  type DisclosedContactEstimate,
} from "./contactVisualization";
import {
  createStarPlacements,
  getSkyVisibility,
  getSubsurfaceLifeProfile,
  nextViewLayer,
  stableSeed,
  VIEW_LAYERS,
  type ViewLayer,
} from "./viewModel";

// Keep the framebuffer under control on large Retina displays and let a
// narrow phone spend more of the same budget on edge and surface detail.
function renderScale(element: HTMLElement, layer:ViewLayer) {
  // The chart has no water or fleet post-processing buffers. Resolve the
  // original facets and glints at the full display scale, including 3x.
  return displayScale(element.clientWidth,element.clientHeight,layer==="stars");
}

type Props = {
  climate: "ocean" | "arctic" | "antarctic";
  time: "dawn" | "day" | "dusk" | "night";
  clouds: "clear" | "scattered" | "broken" | "overcast";
  precipitation: "none" | "rain" | "snow";
  seaState: number;
  visibility: number;
  season: string;
  scenarioDate: string;
  observerLatitude: number;
  observerLongitude: number;
  storming: boolean;
  lightningCapable: boolean;
  windHeading: number;
  windSpeed: number;
  currentHeading: number;
  currentSpeed: number;
  waveHeading: number;
  region: string;
  regionId: string;
  fleet: Record<string, number>;
  airWing: Record<string, number>;
  lowSignatureFleet: number;
  lowSignatureAircraft: number;
  exerciseId: number;
  result: boolean | null;
  theme: "light" | "dark";
  contactVisibility: ContactVisibility;
  disclosedContacts?: readonly DisclosedContactEstimate[];
  extreme?: SeaEvent|null;
  visualActive?: boolean;
  currentPhaseContentActive?: boolean;
  trials?: boolean;
  trialHost?: string;
  drill?: TrialDrill;
  skyEdition?: number;
  matchSeed?: number;
  phaseTarget?: number;
  painting?: SkyPainting;
  skyRenderer?: SkyRenderer;
  live?: {current:Race};
  onTrialLayer?: (layer: ViewLayer)=>void;
};

type HudDisclosure = "plot" | "celestial" | "environment" | "contacts";
type HudDisclosureState = { identity: string; disclosure: HudDisclosure | null };
// Reuse the bundled panorama's CSS value across heading changes.
const fallbackPanorama = `url(${nightPanoramaUrl})`;
const NO_DISCLOSED_CONTACTS: readonly DisclosedContactEstimate[] = Object.freeze([]);

function describeContactState(domain: ContactDomain | null, count: number) {
  if (!domain) return "No contact markers are shown in this view.";
  if (!count) return `No canonical disclosed ${domain} estimate is available to render; sensing capability alone never creates a contact marker.`;
  return `${count} unidentified ${domain} contact marker${count === 1 ? " is" : "s are"} shown because the selected force has credited ${domain}-detection capability. Markers communicate uncertainty, not exact identity or opposing composition.`;
}

type VisualRoster = Pick<Props, "fleet" | "airWing" | "lowSignatureFleet" | "lowSignatureAircraft">;

function sameCounts(current: Record<string, number>, next: Record<string, number>) {
  return Object.keys(current).length === Object.keys(next).length
    && Object.entries(next).every(([key, count]) => current[key] === count);
}

function useDebouncedVisualRoster({ fleet, airWing, lowSignatureFleet, lowSignatureAircraft }: VisualRoster, delay = 500) {
  const [displayed, setDisplayed] = useState<VisualRoster>(() => ({ fleet, airWing, lowSignatureFleet, lowSignatureAircraft }));
  useEffect(() => {
    // The sky and formation must use the same roster revision. Updating raw
    // signature totals ahead of these counts would rebuild the whole scene
    // on each low-signature increment, bypassing the roster debounce.
    const timer = window.setTimeout(() => setDisplayed((current) => (
      sameCounts(current.fleet, fleet) && sameCounts(current.airWing, airWing)
        && current.lowSignatureFleet === lowSignatureFleet
        && current.lowSignatureAircraft === lowSignatureAircraft
        ? current : { fleet, airWing, lowSignatureFleet, lowSignatureAircraft }
    )), delay);
    return () => window.clearTimeout(timer);
  }, [airWing, delay, fleet, lowSignatureAircraft, lowSignatureFleet]);
  return displayed;
}

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() => (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);
  return reducedMotion;
}

function sampleFallbackStars(stars: readonly StarfieldStar[], maximum = 960) {
  if (stars.length <= maximum) return stars;
  const stride = stars.length / maximum;
  return Array.from({ length: maximum }, (_, index) => stars[Math.floor(index * stride)]);
}

function fallbackStarPosition(star: StarfieldStar) {
  const radius = Math.hypot(star.x, star.y, star.z) || 1;
  const azimuth = Math.atan2(star.x, -star.z);
  const elevation = Math.asin(Math.max(-1, Math.min(1, star.y / radius)));
  return {
    left: Math.max(1, Math.min(99, 50 + azimuth / (Math.PI * 2) * 100)),
    top: Math.max(1, Math.min(99, 50 - elevation / Math.PI * 100)),
  };
}

function unitIntervalFromIndex(index: number) {
  const value = Math.sin((index + 1) * 12.9898) * 43_758.5453;
  return value - Math.floor(value);
}

function setDatasetIfChanged(element: HTMLElement, key: string, value: string) {
  if (element.dataset[key] !== value) element.dataset[key] = value;
}

// These listeners live as long as the canvas. Keep their closure outside the
// scene effect so a retained renderer cannot also retain the first scene.
function rendererContextHandlers(container: HTMLElement, rendererContextGeneration: {current: number}) {
  const trackLostContext = (event: Event) => {
    event.preventDefault();
    setDatasetIfChanged(container, "webgl", "unavailable");
    delete container.dataset.renderedLayer;
    delete container.dataset.renderedTheme;
  };
  const trackRestoredContext = () => {
    rendererContextGeneration.current += 1;
    setDatasetIfChanged(container, "webgl", "initializing");
  };
  return {trackLostContext, trackRestoredContext};
}

function Battlefield({ extreme=null, climate, time, clouds, precipitation, seaState, visibility, season, scenarioDate, observerLatitude, observerLongitude, storming, lightningCapable, windHeading, windSpeed, currentHeading, currentSpeed, waveHeading, region, regionId, fleet, airWing, lowSignatureFleet, lowSignatureAircraft, exerciseId, result, theme, contactVisibility, disclosedContacts, visualActive = true, currentPhaseContentActive = false, trials = false, trialHost, drill="solo", skyEdition=0, matchSeed, phaseTarget, painting, skyRenderer, live, onTrialLayer }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const paused = useRef(!visualActive);
  const setMotionPaused = useRef<((stop:boolean)=>void)|null>(null);
  useEffect(()=>{
    paused.current=!visualActive;
    setMotionPaused.current?.(paused.current);
  },[visualActive]);
  const wildlifeReactRef = useRef<(memberId: string) => void>(() => {});
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const dreamGlowRef = useRef<DreamGlowRenderer | null>(null);
  const paintTexturesRef = useRef<ScenePaintTextures | null>(null);
  const rendererContextGeneration = useRef(0);
  const dreamGlowContextGeneration = useRef(0);
  const rendererContextLostHandler = useRef<((event: Event) => void) | null>(null);
  const rendererContextRestoredHandler = useRef<(() => void) | null>(null);
  const rendererUnavailable = useRef(false);
  // Sea trials and matches can switch between several dense sky layers.
  // When its GPU is healthy, avoid mounting 960 hidden, animated DOM nodes.
  // A context loss restores the complete accessible fallback immediately.
  const [canvasReady,setCanvasReady] = useState(false);
  const viewMemory = useRef<PlotViewMemory>({ views: {} });
  const framingArea = useRef<HTMLDivElement>(null);
  const fallbackScene = useRef<HTMLDivElement>(null);
  const plotCamera = useRef<{
    camera: THREE.PerspectiveCamera;
    navigation: ReturnType<typeof createPlotNavigation>;
  } | null>(null);
  const stillFrame = useRef<(() => void) | null>(null);
  const previousOptics = useRef<ViewLayer | null>(null);
  const [preparedView,setPreparedView]=useState(0);
  const transferRef=useRef<ViewTransfer|null>(null);
  const beginTransfer=useRef<((from:ViewLayer,to:ViewLayer,gesture:boolean)=>void)|null>(null);
  const updateWaterContacts = useRef<((layer: "surface" | "air") => void) | null>(null);
  const formationMotion = useRef<{ exerciseId: number; state: FormationMotionState; reduced: boolean; plan: ReturnType<typeof createFormationPlan> } | null>(null);
  const presentationElapsed = useRef(0);
  const eventStart=useRef(0);
  useEffect(()=>{
    eventStart.current=presentationElapsed.current;
    window.dispatchEvent(new CustomEvent("sea-extreme",{detail:extreme}));
    return ()=>{ window.dispatchEvent(new CustomEvent("sea-extreme",{detail:null})); };
  },[extreme]);
  const [viewLayer, setViewLayer] = useState<ViewLayer>("surface");
  const activeLayer = useRef<ViewLayer>("surface");
  type Target = SeafloorSubject
    | {kind:"wildlife"; key:string; choice:WildlifeChoice}
    | {kind:"crew"|"boat"; key:string; id:string; role:SailorRole|null; label:string; aboard:boolean}
    | {kind:"aircraft"; key:string; index:number; label:string};
  const observed=useRef<Target|null>(null);
  const [subject,setSubject]=useState<Target|null>(null);
  const inspect=useCallback((target:Target|null)=>{
    if(target && observed.current?.key===target.key) plotCamera.current?.navigation.reframe();
    observed.current=target;
    setSubject(target);
    if(!target) plotCamera.current?.navigation.recenter();
    stillFrame.current?.();
  },[setSubject]);
  const animalIndex=subject?.kind==="wildlife" ? subject.choice.index : -1;
  const deckChoice=subject?.kind==="crew" && !subject.aboard ? subject.id.slice(subject.id.lastIndexOf("/")+1)
    : subject?.kind==="boat" ? "boat" : "";
  const boatDeparture=useRef<number|null>(null);
  const flightLog=useRef<{exerciseId:number; plan:DeckSchedule}|null>(null);
  const trialFlight=useRef({key:"",at:0,run:0,launched:false});
  const restartFlight=(stayOnDeck=false)=>{
    if(!stayOnDeck){
      if(observed.current) inspect(null);
      plotCamera.current?.navigation.trackAircraft();
    }
    trialFlight.current.launched=true;
    trialFlight.current.at=presentationElapsed.current;
    trialFlight.current.run++;
    stillFrame.current?.();
  };
  const bodyLocked=useRef(false);
  useEffect(()=>{onTrialLayer?.(viewLayer);},[viewLayer,onTrialLayer]);
  // Explicit selections start a new preset. Zoom keeps one navigation controller
  // even when the destination needs a different underwater or celestial scene.
  const [viewRequest, setViewRequest] = useState<{ layer: ViewLayer }>({ layer: "surface" });
  const opticsLayer = viewLayer === "air" ? "surface" : viewLayer;
  const [viewTelemetry, setViewTelemetry] = useState({ heading: 0, elevation: 0, direction: "N", distance: 0 });
  const lastTelemetry = useRef(viewTelemetry);
  const [keyboardTelemetry, setKeyboardTelemetry] = useState("");
  const plotMenuButton = useRef<HTMLButtonElement>(null);
  const [plotMenuOpen, setPlotMenuOpen] = useState(false);
  const [hudDisclosureState, setHudDisclosureState] = useState<HudDisclosureState>({ identity: "", disclosure: null });
  const [wildlifeReaction, setWildlifeReaction] = useState({ memberId: "", message: "", nonce: 0 });
  const [voyage] = useState(() => {
    const entropy = new Uint32Array(2);
    if (typeof globalThis.crypto?.getRandomValues === "function") globalThis.crypto.getRandomValues(entropy);
    else for(let i=0;i<entropy.length;i++)entropy[i]=Math.floor(Math.random()*2**32);
    return entropy;
  });
  // Only an explicit new sky, a new voyage or a new shared match may
  // change the masses and tracks. Local time changes the observer instead.
  const starfieldSeed=stableSeed("chart",matchSeed??voyage[0],skyEdition);
  const skySeed=stableSeed("sky",matchSeed??voyage[1],skyEdition);
  const chart=useMemo(()=>systemChart(starfieldSeed,skySeed),[starfieldSeed,skySeed]);
  const reducedMotion = usePrefersReducedMotion();
  const {
    fleet: displayedFleet, airWing: displayedAirWing,
    lowSignatureFleet: displayedLowSignatureFleet, lowSignatureAircraft: displayedLowSignatureAircraft,
  } = useDebouncedVisualRoster({ fleet, airWing, lowSignatureFleet, lowSignatureAircraft },trials?0:500);
  const formationPlan = useMemo(() => createFormationPlan(displayedFleet, displayedAirWing, trials?drill:undefined), [displayedFleet, displayedAirWing, trials, drill]);
  useEffect(()=>{
    // Follow the same crew member through a change of weather or uniform.
    const person=observed.current;
    if(trials && viewLayer==="surface" && person?.kind==="crew" &&
       formationPlan.some(unit=>person.id.startsWith(unit.key+"/"))) return;
    observed.current=null;
    const timer=window.setTimeout(()=>{if(!observed.current) setSubject(null);},0);
    return ()=>window.clearTimeout(timer);
  },[formationPlan,viewLayer,climate,time,scenarioDate,extreme,exerciseId,regionId,trials]);
  const surfaceType=trials?formationPlan.find(u=>u.domain==="surface")?.type:undefined;
  const deckTasks=useMemo(()=>surfaceType ? watchPlan(surfaceType) : [],[surfaceType]);
  useEffect(()=>{
    boatDeparture.current=null;
  },[surfaceType,viewLayer,drill]);
  const focusSubject = viewLayer === "subsurface" && formationPlan.some(unit => unit.domain === "subsurface")
    ? "submarine" : formationPlan.some(unit => unit.domain === "surface") ? "ship" : null;
  // Stars already hides the maritime fallback with CSS. Keep the same
  // nodes ready for restoration instead of unmounting the fleet and its
  // wake, hull and bridge parts on every sky transfer or telemetry tick.
  const underwater = viewLayer === "subsurface";
  const fallbackUnits = useMemo(() => {
    const fallbackFleet = formationPlan.filter(unit => unit.domain !== "air" && (!underwater || unit.domain === "subsurface"));
    const fallbackAircraft = underwater ? [] : formationPlan.filter(unit => unit.domain === "air");
    return <>
        {fallbackFleet.map((unit) => (
          <i key={unit.key} data-unit-id={unit.key} className={`fallback-ship fallback-${unit.type} ship-${unit.role}`} style={{ left: `${50 + unit.position[0] * 3.8}%`, top: `${61 + unit.position[2] * 2.4}%`, transform: `translate(-50%, -50%) rotate(${-unit.heading}rad) scale(${unit.visualScale})` }}>
            <i className="wake-port" /><i className="wake-starboard" /><span className="hull" /><span className="deck" /><span className="bridge" />
          </i>
        ))}
        {fallbackAircraft.map((unit) => (
          <i key={unit.key} data-unit-id={unit.key} className={`fallback-aircraft ${ROTORCRAFT.includes(unit.type) ? "rotor" : "wing"}`} style={{ left: `${50 + unit.position[0] * 3.8}%`, top: `${49 - unit.position[1] * 3.6 + unit.position[2] * 1.1}%`, transform: `translate(-50%, -50%) rotate(${-unit.heading}rad) scale(${unit.visualScale})` }} />
        ))}
    </>;
  }, [formationPlan, underwater]);
  const vesselCount = useMemo(() => Object.values(displayedFleet).reduce((sum, count) => sum + count, 0), [displayedFleet]);
  const aircraftCount = useMemo(() => Object.values(displayedAirWing).reduce((sum, count) => sum + count, 0), [displayedAirWing]);
  const observation=useMemo(()=>observeSystem(chart,scenarioDate,time,observerLatitude,observerLongitude,phaseTarget),
    [chart,scenarioDate,time,observerLatitude,observerLongitude,phaseTarget]);
  const {celestial,frame:{skyRotation}}=observation;
  const activeBodyKind = time === "night" ? "moon" : "sun";
  const activeBody = celestial[activeBodyKind];
  const subsurfaceOptics = useMemo(() => createSubsurfaceOpticsPlan({
    body: activeBodyKind,
    bodyAboveHorizon: activeBody.aboveHorizon,
    bodyAltitude: activeBody.altitude,
    moonIllumination: celestial.moon.illumination,
    time,
    clouds,
    precipitation,
    visibility,
    seaState,
  }), [activeBody.aboveHorizon, activeBody.altitude, activeBodyKind, celestial.moon.illumination, clouds, precipitation, seaState, time, visibility]);
  const skyVisibility = useMemo(() => getSkyVisibility({
    time, clouds, precipitation, visibility, aircraftCount, vesselCount,
    lowSignatureAircraft: displayedLowSignatureAircraft, lowSignatureVessels: displayedLowSignatureFleet,
  }), [time, clouds, precipitation, visibility, aircraftCount, vesselCount, displayedLowSignatureAircraft, displayedLowSignatureFleet]);
  const starPlacements = useMemo(() => createStarPlacements(starfieldSeed, STARFIELD_LIMITS.fieldStars), [starfieldSeed]);
  const completeStarfieldPlan = useMemo(() => createStarfieldPlan({
    seed: starfieldSeed,skySeed,skyRotation,
    theme,
    placements: starPlacements,
    visibleCount: STARFIELD_LIMITS.fieldStars,
  }), [starPlacements, starfieldSeed, skySeed, skyRotation, theme]);
  const wavePlan = useMemo(() => createWaveFieldPlan({
    seed: stableSeed(exerciseId, region, climate, scenarioDate),
    seaState,
    storming,
    precipitation,
    climate,
    waveHeading,
    windHeading,
    windSpeed,
    currentHeading,
    currentSpeed,
  }), [climate, currentHeading, currentSpeed, exerciseId, precipitation, region, scenarioDate, seaState, storming, waveHeading, windHeading, windSpeed]);
  const atmospherePlan = useMemo(() => createAtmospherePlan({
    seed: stableSeed(exerciseId, region, scenarioDate, "atmosphere"),
    climate,
    time,
    clouds,
    precipitation,
    seaState,
    visibility,
    storming,
    lightningCapable,
    windHeading,
    windSpeed,
  }), [climate, clouds, exerciseId, lightningCapable, precipitation, region, scenarioDate, seaState, storming, time, visibility, windHeading, windSpeed]);
  const auroraPlan = useMemo(() => createAuroraPlan({
    seed: stableSeed(exerciseId, region, scenarioDate),
    climate,
    latitude: observerLatitude,
    season,
    time,
    clouds,
    precipitation,
    storming,
  }), [climate, clouds, exerciseId, observerLatitude, precipitation, region, scenarioDate, season, storming, time]);
  // Stars is a dedicated canopy-observation layer. Aurora remains part of the
  // atmospheric Sky, Air, and Surface views, where depth and weather can give
  // the curtains their intended spatial context without tinting the star field.
  const auroraVisibleInLayer = auroraPlan.visible && viewLayer !== "stars" && viewLayer !== "subsurface";
  const shoalOrigin = useRef<{ key:string; eye:THREE.Vector3; target:THREE.Vector3 } | null>(null);
  const lifeProfile = useMemo(() => getSubsurfaceLifeProfile(climate, region, exerciseId, regionId, season, time), [climate, region, exerciseId, regionId, season, time]);
  const community=useMemo(()=>bottomHabitat(lifeProfile),[lifeProfile]);
  const reefDive=lifeProfile.key==="reef-shelf" || lifeProfile.key==="pelagic-deep";
  const bottomTarget=useRef<((kind?:Resident|"shoal")=>SeafloorSubject)|null>(null);
  const dive=(species?:Resident|"shoal")=>{
    const destination=bottomTarget.current?.(species);
    if(destination)inspect(destination);
  };
  const wildlifePlan = useMemo(() => createWildlifePlan({
    seed: stableSeed(exerciseId, regionId, "wildlife"),
    regionId,
    climate,
    season,
    time,
    clouds,
    precipitation,
    storming,
    windSpeed,
    seaState,
    visibility,
  }), [climate, clouds, exerciseId, precipitation, regionId, seaState, season, storming, time, visibility, windSpeed]);
  const visibleWildlife = useMemo(() => wildlifeForView(wildlifePlan, opticsLayer), [opticsLayer, wildlifePlan]);
  const wildlifeDescription = useMemo(() => describeWildlifeForView(wildlifePlan, viewLayer), [viewLayer, wildlifePlan]);
  const wildlifePicks=useMemo(()=>wildlifeChoices(visibleWildlife,opticsLayer==="subsurface"?lifeProfile:undefined),[visibleWildlife,lifeProfile,opticsLayer]);
  const animalMenu=useMemo(()=>wildlifeMenu(wildlifePicks,animalIndex),[wildlifePicks,animalIndex]);
  const schools=lifeProfile.schoolCount/(lifeProfile.schoolSize ?? 10);
  const company=subject?.kind==="wildlife" && !subject.choice.group ?
    wildlifePicks.find(row=>row.group && row.groupId===subject.choice.groupId) : undefined;
  const followDeck=(choice:string)=>{
    const vessel=formationPlan.find(unit=>unit.domain==="surface");
    if(!choice || !vessel) return inspect(null);
    const boat=choice==="boat";
    const job=deckTasks.find(s=>s.id===choice);
    if(!boat && !job) return inspect(null);
    if(boat) boatDeparture.current=presentationElapsed.current;
    const id=vessel.key+(boat?"/boat":"/watch/"+choice);
    inspect({kind:boat?"boat":"crew",key:"inspect/"+id,id,aboard:false,role:job?.role??null,
      label:job?.title??boatName(vessel.type)});
  };
  const followAnimal=(index:number)=>{
    const choice=wildlifePicks.find(pick=>pick.index===index);
    inspect(choice ? {kind:"wildlife",key:"inspect/wildlife/"+index,choice} : null);
  };

  const reactToWildlife = (animal: VisibleWildlife) => {
    wildlifeReactRef.current(animal.id);
    setWildlifeReaction((current) => ({ memberId: animal.id, message: wildlifeReactionMessage(animal), nonce: current.nonce + 1 }));
  };
  const greetNextWildlife = () => {
    if (!visibleWildlife.length) return;
    const currentIndex = visibleWildlife.findIndex((animal) => animal.id === wildlifeReaction.memberId);
    reactToWildlife(visibleWildlife[(currentIndex + 1) % visibleWildlife.length]);
  };
  // Empty disclosure lists and unchanged sensing capabilities are common on
  // unrelated UI updates. Their object identities must not rebuild the scene.
  const contactEstimates = disclosedContacts?.length ? disclosedContacts : NO_DISCLOSED_CONTACTS;
  const { air: airContactsVisible, surface: surfaceContactsVisible, subsurface: subsurfaceContactsVisible } = contactVisibility;
  const contactPlan = useMemo(() => createContactVisualizationPlan(
    stableSeed(exerciseId, region, climate, "unknown-contacts"),
    { air: airContactsVisible, surface: surfaceContactsVisible, subsurface: subsurfaceContactsVisible },
    contactEstimates,
  ), [airContactsVisible, climate, contactEstimates, exerciseId, region, subsurfaceContactsVisible, surfaceContactsVisible]);
  const contactDomain = useMemo(() => contactDomainForView(viewLayer), [viewLayer]);
  const visibleUnknownContacts = useMemo(() => contactsForView(contactPlan, viewLayer), [contactPlan, viewLayer]);
  const contactDescription = useMemo(() => describeContactState(contactDomain, visibleUnknownContacts.length), [contactDomain, visibleUnknownContacts.length]);
  const opticalCache = useRef<OpticalCache|null>(null);
  const settings = useMemo<OpticalSettings>(()=>({
    starfieldSeed,season,currentSpeed,windHeading,windSpeed,seaState,extreme,live:!!live,painting,skyRenderer,skySeed,trials,storming,climate,time,region,regionId,displayedFleet,displayedAirWing,formationPlan,exerciseId,result,theme,
    observation,celestial,subsurfaceOptics,reducedMotion,contactPlan,lifeProfile,wildlifePlan,wavePlan,auroraPlan,atmospherePlan,completeStarfieldPlan,aircraftCount,
    sight:{time, clouds, precipitation, visibility, seaState, maximumVisible:skyVisibility.starCount, subsurfaceOptics},
  }),[starfieldSeed,season,currentSpeed,windHeading,windSpeed,seaState,extreme,live,painting,skyRenderer,skySeed,trials,storming,climate,time,region,regionId,displayedFleet,displayedAirWing,formationPlan,exerciseId,result,theme,observation,celestial,subsurfaceOptics,reducedMotion,contactPlan,lifeProfile,wildlifePlan,wavePlan,auroraPlan,atmospherePlan,completeStarfieldPlan,aircraftCount,clouds,precipitation,visibility,skyVisibility.starCount]);
  const optics = useMemo(()=>opticalPlan(settings,opticsLayer),[settings,opticsLayer]);
  const {celestialProminence,celestialReflectionVisible,starfieldPlan,activeBodyBrightness}=optics;
  const fallbackStars = useMemo(() => canvasReady ? [] : sampleFallbackStars(starfieldPlan.stars), [canvasReady,starfieldPlan.stars]);
  const fallbackStarNodes = useMemo(() => fallbackStars.map((star, index) => {
    const position = fallbackStarPosition(star);
    const apparentScale = star.population === "nebula"
      ? 0.66 + star.scale * 1.55
      : 0.72 + star.scale * 1.15;
    return <i
      className={`${star.population} ${star.depth} ${star.motion} ${star.prominence}`}
      key={`${star.nebulaId ?? "field"}-${index}`}
      style={{
        left: `${position.left}%`,
        top: `${position.top}%`,
        transform: `scale(${apparentScale}) rotate(${star.rotation}rad)`,
        animationDelay: `${-unitIntervalFromIndex(index) * 4.8}s`,
        animationDuration: `${2.4 + unitIntervalFromIndex(index + 97) * 3.1}s`,
      }}
    />;
  }), [fallbackStars]);
  const starfieldDescription = useMemo(() => describeStarfield(starfieldPlan), [starfieldPlan]);

  const hudDisclosureIdentity = `${exerciseId}:${scenarioDate}:${time}:${viewLayer}:${currentPhaseContentActive ? "current" : "planning"}`;
  const openHudDisclosure = hudDisclosureState.identity === hudDisclosureIdentity ? hudDisclosureState.disclosure : null;
  const toggleHudDisclosure = (disclosure: HudDisclosure, open: boolean) => {
    setHudDisclosureState((current) => open
      ? { identity: hudDisclosureIdentity, disclosure }
      : current.identity === hudDisclosureIdentity && current.disclosure === disclosure
        ? { identity: hudDisclosureIdentity, disclosure: null }
        : current);
  };

  const closePlotMenu = () => {
    setPlotMenuOpen(false);
    setHudDisclosureState({ identity: hudDisclosureIdentity, disclosure: null });
  };

  const reportLayer = useCallback((next: ViewLayer, gesture=true) => {
    beginTransfer.current?.(activeLayer.current,next,gesture);
    if(next==="air" && activeLayer.current!=="air" && !trialFlight.current.launched) {
      trialFlight.current.launched=true;
      trialFlight.current.at=presentationElapsed.current;
      trialFlight.current.run++;
    }
    activeLayer.current = next;
    if (next === "air" || next === "surface") updateWaterContacts.current?.(next);
    setViewLayer(next);
    const count = contactsForView(contactPlan, next).length;
    setKeyboardTelemetry(`View layer changed to ${next}. ${describeContactState(contactDomainForView(next), count)}`);
  }, [contactPlan]);

  const chooseLayer = useCallback((next: ViewLayer) => {
    observed.current=null;
    setSubject(null);
    bodyLocked.current=false;
    setPlotMenuOpen(false);
    setHudDisclosureState({ identity: "", disclosure: null });
    host.current?.focus({ preventScroll: true });
    if (next === activeLayer.current) { plotCamera.current?.navigation.recenter();return; }
    const sharedWater=aboveWater(activeLayer.current) && aboveWater(next);
    reportLayer(next,false);
    if(!sharedWater || !plotCamera.current?.navigation.switchAboveWater(next)) setViewRequest({ layer: next });
  }, [reportLayer, setPlotMenuOpen, setHudDisclosureState, setViewRequest, setSubject]);

  useEffect(() => {
    const container = host.current;
    const fallback = fallbackScene.current;
    if (!container || !fallback || !framingArea.current) return;
    const previousFormation = formationMotion.current?.exerciseId === exerciseId ? formationMotion.current.state : undefined;
    // Routes are sampled at presentation time. A camera change has no new
    // arrivals, so retain the transition objects and their original clocks.
    const motionState = previousFormation && formationMotion.current?.plan === formationPlan
      && formationMotion.current.reduced === reducedMotion
      ? previousFormation
      : reconcileFormationMotion(previousFormation, formationPlan, presentationElapsed.current, reducedMotion);
    if (trials) {
      const roster=formationPlan.map(u=>u.key).join("|");
      if (trialFlight.current.key!==roster) {
        trialFlight.current.key=roster;
        trialFlight.current.launched=activeLayer.current==="air";
        trialFlight.current.at=presentationElapsed.current;
        trialFlight.current.run++;
      }
    }
    formationMotion.current = { exerciseId, state: motionState, plan: formationPlan, reduced: reducedMotion };
    const camera = createPlotCamera(container.clientWidth, container.clientHeight);
    if(trials && aboveWater(activeLayer.current)) camera.near=.025;
    const navigation = createPlotNavigation({ container, framingArea: framingArea.current, fallback, camera,
      activeCanvas: container.dataset.webgl === "ready" ? rendererRef.current?.domElement : undefined,
      trials, skyTarget:activeBody, live:!!live, layer: viewRequest.layer, zoomLayer: activeLayer.current, motion: motionState, memory: viewMemory.current, reduced: reducedMotion,
      leaveSubject:()=>inspect(null), onZoomLayer: reportLayer, onLayerStep: direction => chooseLayer(nextViewLayer(activeLayer.current, direction)),
      onInterrupt:()=>transferRef.current?.interrupt(presentationElapsed.current),
      transferring:()=>!!transferRef.current?.active,
      elapsed: () => presentationElapsed.current, onStillFrame: () => stillFrame.current?.(), onKey: setKeyboardTelemetry,
      onTelemetry: next => {
        // Following a moving subject reports every frame. Schedule React only
        // when the readout actually changes.
        const previous = lastTelemetry.current;
        if (previous.heading === next.heading && previous.elevation === next.elevation
          && previous.distance === next.distance) return;
        lastTelemetry.current = next;
        setViewTelemetry(next);
      },
    });
    plotCamera.current = { camera, navigation };
    if (trials && bodyLocked.current && activeLayer.current==="stars") navigation.findBody();
    return () => {
      navigation.dispose();
      plotCamera.current = null;
    };
  }, [inspect,trials,live,exerciseId, activeBody, wildlifePlan, formationPlan, reducedMotion, viewRequest, chooseLayer, reportLayer]);

  useEffect(() => {
    plotCamera.current?.navigation.refreshFallback();
  }, [viewLayer]);

  useEffect(() => {
    if (!plotCamera.current || !formationMotion.current || !host.current || !fallbackScene.current || !celestial || !activeBody) return;
    const container = host.current;
    const fallback = fallbackScene.current;
    const { camera, navigation } = plotCamera.current;
    const motionState = formationMotion.current.state;
    const viewLayer = opticsLayer;
    let lastPresentationFrame: number | null = null;
    let renderReducedFrame = () => {};
    if (rendererUnavailable.current) return;
    let renderer = rendererRef.current;
    if (!renderer) {
      const renderCanvas = document.createElement("canvas");
      // WebKit cannot copy an opaque RGB drawing buffer into the RGBA glow
      // snapshot. Keep RGBA storage; the scene background still paints alpha 1.
      const renderingContext = renderCanvas.getContext("webgl2", { antialias: true, alpha: true, stencil: true });
      if (!renderingContext) {
        rendererUnavailable.current = true;
        setDatasetIfChanged(container, "webgl", "unavailable");
        return;
      }
      try {
        renderer = new THREE.WebGLRenderer({ canvas: renderCanvas, context: renderingContext, antialias: true, alpha: false });
      } catch {
        rendererUnavailable.current = true;
        setDatasetIfChanged(container, "webgl", "unavailable");
        return;
      }
      renderer.shadowMap.enabled = false;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.tabIndex = -1;
      const {trackLostContext,trackRestoredContext} = rendererContextHandlers(container, rendererContextGeneration);
      renderer.domElement.addEventListener("webglcontextlost", trackLostContext);
      renderer.domElement.addEventListener("webglcontextrestored", trackRestoredContext);
      rendererContextLostHandler.current = trackLostContext;
      rendererContextRestoredHandler.current = trackRestoredContext;
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;
    }
    const renderSize = renderer.getSize(new THREE.Vector2());
    const transfer=transferRef.current??=new ViewTransfer();
    const textures = paintTexturesRef.current ??= new ScenePaintTextures();
    const cache = opticalCache.current ??= new OpticalCache();
    const crossingLayers = previousOptics.current !== null && previousOptics.current !== viewLayer;
    let contextLost = renderer.getContext().isContextLost();
    if (!crossingLayers || reducedMotion || contextLost || !cache.current(settings)) transfer.cancel();
    const prepare=transfer.active && cache.select(settings,viewLayer,renderer,camera,textures);
    if (prepare) {
      // A selection can beat the background builder. Keep the old drawing
      // buffer in place while the selected work is promoted. Only this
      // short-lived clock runs until the incoming scene takes ownership.
      const gpu=renderer;
      navigation.connect(gpu.domElement);
      let last=0,seconds=0,finished=false;
      const finish=()=>{
        if(finished)return;
        finished=true;
        warmClock.stop();
        setPreparedView(i=>i+1);
      };
      const lost=()=>{
        cache.contextLost();
        transfer.cancel();
        setCanvasReady(false);
        finish();
      };
      const warmClock=displayFrames(now=>{
        if(gpu.getContext().isContextLost())return lost();
        seconds+=Math.min(1/20,Math.max(0,now-last)/1000);
        last=now;
        transfer.approach(gpu,activeLayer.current,presentationElapsed.current,seconds);
        if(prepare())finish();
      });
      const sync=()=>{
        if(finished || document.hidden || paused.current) warmClock.stop();
        else { last=performance.now();warmClock.start(); }
      };
      beginTransfer.current=(from,to,gesture)=>{
        if(!transfer.active || document.hidden || paused.current || finished)return;
        transfer.capture(gpu,from,to,gesture,presentationElapsed.current,()=>{
          transfer.approach(gpu,from,presentationElapsed.current,seconds);
        });
      };
      setMotionPaused.current=sync;
      document.addEventListener("visibilitychange",sync);
      gpu.domElement.addEventListener("webglcontextlost",lost);
      sync();
      return ()=>{
        warmClock.stop();
        setMotionPaused.current=null;
        beginTransfer.current=null;
        document.removeEventListener("visibilitychange",sync);
        gpu.domElement.removeEventListener("webglcontextlost",lost);
      };
    }
    previousOptics.current = viewLayer;
    const scale=renderScale(container,viewLayer);
    const resized = renderer.getPixelRatio()!==scale || renderSize.x!==container.clientWidth || renderSize.y!==container.clientHeight;
    // Keep the old buffer visible until the first incoming draw. Painting
    // the snapshot immediately after a resize would submit a second full
    // screen blend in the same composite as the animated wipe.
    let sizedWidth=container.clientWidth,sizedHeight=container.clientHeight;
    let resizeOnArrival=resized && transfer.active;
    if (resized && !resizeOnArrival) sizeCanvas(renderer,container.clientWidth,container.clientHeight,scale);
    // Close-ups own a multisampled color/depth pair and two blur targets.
    // Keep them through quick changes of subject, then return the memory.
    const lens = idleResource(() => new DeckLens(renderer), 2500);
    let lastLayer: ViewLayer | undefined;
    let stopFrames = () => {};
    let renderAfterContextRestore = () => {};
    const markContextUnavailable = () => {
      opticalCache.current?.contextLost();
      transfer.cancel();
      lens.dispose();
      lastLayer = undefined;
      lastPresentationFrame = null;
      contextLost = true;
      setCanvasReady(false);
      stopFrames();
      navigation.connect(fallback);
      setDatasetIfChanged(container, "webgl", "unavailable");
      delete container.dataset.renderedLayer;
      delete container.dataset.renderedTheme;
    };
    const onWebGLContextLost = (event: Event) => {
      event.preventDefault();
      markContextUnavailable();
    };
    const onWebGLContextRestored = () => {
      contextLost = false;
      navigation.connect(renderer.domElement);
      setDatasetIfChanged(container, "webgl", "initializing");
      renderAfterContextRestore();
    };
    renderer.domElement.addEventListener("webglcontextlost", onWebGLContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onWebGLContextRestored);
    // Keep the previous frame on screen as the camera crosses a layer. For
    // other rebuilds the fallback reflects the new roster or disclosure until
    // the renderer presents its first frame with that information.
    if (contextLost || !crossingLayers || container.dataset.webgl !== "ready") {
      setDatasetIfChanged(container, "webgl", contextLost ? "unavailable" : "initializing");
    }

    navigation.connect(contextLost ? fallback : renderer.domElement);

    const assets = cache.activate(settings,viewLayer,textures,optics);
    const {
      skyCanopy,
      setAboveWaterView,
      water,
      waterGeometry,
      crestClock,
      foamMesh,
      auroraEngine,
      underseaSilt,
      seaCreatures,
      seabed,
      wildlife,
      ships,
      aircraft,
      atmosphere,
      starfield,
      sunLight,sunAirDirection,sunDirection,moonDirection,sunDisk,moonDisk,
      scene,shadows,surge,oceanEvent,dreamSubjects,formationSubjects,formationEffects,
      surfaceHeight,boats,weather,watch,wakes,moveOcean,
    } = assets;
    assets.refresh.paint=()=>renderReducedFrame();
    renderer.shadowMap.enabled=shadows;
    if(shadows) renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    let boreTime=0;
    if(seabed) {
      bottomTarget.current=kind=>seabed.choice(kind ? seabed.specimen(kind) : -1);
      container.dataset.seafloorResidents=String(seabed.count);
    }
    if (seaCreatures.length) {
      // Retain world coordinates through theme changes and GPU restoration.
      const key = [exerciseId,regionId,drill,...formationPlan.map(unit=>unit.key)].join("/");
      if (shoalOrigin.current?.key !== key) shoalOrigin.current = { key, ...navigation.openingSightline() };
      anchorSeaLife(seaCreatures,shoalOrigin.current.eye,shoalOrigin.current.target);
    }
    updateWaterContacts.current = setAboveWaterView;
    if (activeLayer.current === "surface" || activeLayer.current === "air") setAboveWaterView(activeLayer.current);
    const onWhistle=(event:Event)=>{
      const {reason,id}=(event as CustomEvent).detail;
      if(reason==="playing") watch.whistle(presentationElapsed.current,id==="doubt");
    };
    if(trials) window.addEventListener("sea-whistle-state",onWhistle);
    setDatasetIfChanged(container,"watchWeather",weather);
    setStarfieldSampling(starfield,scale,window.devicePixelRatio);
    const wildlifeFocus=createWildlifeFocus(wildlife,seaCreatures);
    const focusPoint=new THREE.Vector3();
    let watchHeight=0;
    const seaWindow=water.material.userData.seaWindow as THREE.IUniform<number>|undefined;
    let shadowSpan=shadows ? sunLight.shadow.camera.right : 0;
    const activeDecks=new Map<string,number>();
    const hosts=new Map(ships.map(ship=>[ship.userData.formationUnit.key as string,ship]));
    const previous=flightLog.current?.exerciseId===exerciseId ? flightLog.current.plan : undefined;
    const departures=scheduleFlights(formationPlan,trials?0:presentationElapsed.current,trials?undefined:previous,!trials&&reducedMotion);
    if(!trials) flightLog.current={exerciseId,plan:departures};
    const flights=aircraft.map(craft=>{
      const unit=craft.userData.formationUnit as FormationUnit;
      const entry=departures.get(unit.key);
      const sample = createFormationSampler(motionState.get(unit.key)!);
      return {unit,entry,ship:entry && hosts.get(entry.launch.hostKey),profile:formationMotionProfile(unit.type),sample};
    });
    setDatasetIfChanged(container,"watchkeepers",String(watch.count));
    setDatasetIfChanged(container,"embarked",String(departures.size));
    setDatasetIfChanged(container,"flightHost",flights[0]?.entry?.launch.hostKey??"");
    // Scene changes must not repeatedly allocate the glow buffers or discard
    // the expensive convolution programs. The renderer owns their lifetime.
    const retainedDreamGlow = dreamGlowRef.current;
    const dreamGlow = retainedDreamGlow ?? new DreamGlowRenderer(renderer, []);
    dreamGlowRef.current = dreamGlow;
    if (!retainedDreamGlow) dreamGlowContextGeneration.current = rendererContextGeneration.current;
    const syncDreamGlowContext = () => {
      if (dreamGlowContextGeneration.current === rendererContextGeneration.current) return;
      dreamGlow.handleContextRestored();
      dreamGlowContextGeneration.current = rendererContextGeneration.current;
    };
    syncDreamGlowContext();
    dreamGlow.setSubjects(dreamSubjects);
    const picker=new SubjectPicker<Target>();
    const bottomPicker=new SubjectPicker<number>();
    const considerBottom=(i:number,p:THREE.Vector3,r:number,group:boolean)=>bottomPicker.consider(i,p,r,group);
    const pointerStart = { id: -1, x: 0, y: 0 };
    const deckTargets=[...watch.subjects,...boats.subjects].map((member:DeckSubject)=>({
      member, target:{kind:member.role?"crew":"boat",key:"inspect/"+member.id,id:member.id,
        label:member.title??(member.role?watchNames[member.role]:boatName(member.unit.type)),role:member.role,aboard:member.aboard} as Target,
    }));
    const faunaTargets=wildlifePicks.map((choice):Target & {kind:"wildlife"}=>({kind:"wildlife",key:"inspect/wildlife/"+choice.index,choice}));
    const flightTargets=flights.map(({unit},index):Target=>({kind:"aircraft",key:"inspect/"+unit.key,index,
      label:(ROTORCRAFT.includes(unit.type)?"Rotorcraft ":"Fixed-wing ")+(unit.ordinal+1)}));
    const airPoint=new THREE.Vector3();
    const aircraftSize=flights.map(({unit})=>unit.type.includes("uncrewed") ? .78 : 1);
    const pickSubject = (event:PointerEvent) => {
      const bounds=renderer.domElement.getBoundingClientRect();
      if(!bounds.width || !bounds.height) return null;
      picker.begin(camera,event.clientX-bounds.left,event.clientY-bounds.top,bounds.width,bounds.height,event.pointerType!=="mouse");
      for(const {member,target} of deckTargets) if(member.visible) {
        picker.consider(target,member.point,member.height*(member.role ? .62 : .5));
      }
      for(const target of faunaTargets) {
        const frame=wildlifeFocus.sample(target.choice.index);
        if(frame?.animal.visible) picker.consider(target,frame.point,frame.radius,frame.group);
      }
      for(let i=0;i<aircraft.length;i++) {
        const craft=aircraft[i];
        if(!craft.visible) continue;
        const scale=aircraftSize[i]*craft.scale.x;
        airPoint.copy(craft.position);
        airPoint.y+=.074*scale;
        picker.consider(flightTargets[i],airPoint,.78*scale);
      }
      if(!picker.hit && seabed){
        bottomPicker.begin(camera,event.clientX-bounds.left,event.clientY-bounds.top,bounds.width,bounds.height,event.pointerType!=="mouse");
        seabed.pick(considerBottom);
        if(bottomPicker.hit!==null)return seabed.choice(bottomPicker.hit);
      }
      return picker.hit;
    };
    const announceWildlifeReaction = (animal: THREE.Group) => {
      triggerWildlifeAvatarReaction(animal, presentationElapsed.current);
      const reactionAnimal = {
        kind: animal.userData.kind,
        medium: animal.userData.medium,
        restingPose: Boolean(animal.userData.restingPose),
      } as Pick<VisibleWildlife, "kind" | "medium" | "restingPose">;
      setWildlifeReaction((current) => ({ memberId: String(animal.userData.memberId), message: wildlifeReactionMessage(reactionAnimal), nonce: current.nonce + 1 }));
      container.dataset.wildlifeLastReaction = String(animal.userData.kind);
      renderReducedFrame();
    };
    wildlifeReactRef.current = (memberId) => {
      const animal = wildlife.find((candidate) => candidate.userData.memberId === memberId);
      if (animal) announceWildlifeReaction(animal);
    };
    let hoverAt=-Infinity;
    const cancelPick=()=>{pointerStart.id=-1;};
    const onSubjectDown=(event:PointerEvent)=>{
      if(event.button!==0 || !event.isPrimary) return cancelPick();
      pointerStart.id=event.pointerId;
      pointerStart.x=event.clientX;
      pointerStart.y=event.clientY;
    };
    const moved=(event:PointerEvent)=>Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y)>7;
    const onSubjectUp=(event:PointerEvent)=>{
      if(event.pointerId!==pointerStart.id) return;
      cancelPick();
      if(moved(event)) return;
      const target=pickSubject(event);
      if(!target) return;
      event.preventDefault();
      if(target.kind==="wildlife" && !target.choice.group) {
        const frame=wildlifeFocus.sample(target.choice.index);
        if(frame) announceWildlifeReaction(frame.animal);
      }
      inspect(target);
    };
    const onSubjectMove=(event:PointerEvent)=>{
      if(event.pointerId===pointerStart.id && moved(event)) cancelPick();
      if(event.buttons || event.pointerType!=="mouse" || event.timeStamp-hoverAt<32) return;
      hoverAt=event.timeStamp;
      renderer.domElement.style.cursor=pickSubject(event)?"pointer":"grab";
    };
    renderer.domElement.addEventListener("pointerdown", onSubjectDown);
    renderer.domElement.addEventListener("pointercancel", cancelPick);
    renderer.domElement.addEventListener("pointerup", onSubjectUp);
    renderer.domElement.addEventListener("pointermove", onSubjectMove);
    let lastNormalsAt = -Infinity;
    const foamMatrix = new THREE.Matrix4();
    const swell = wavePlan.components[0];
    const foamQuaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, Math.atan2(swell.directionY, swell.directionX) + Math.PI / 2));
    const foamPosition = new THREE.Vector3();
    const foamScale = new THREE.Vector3();
    const fogViewDirection = new THREE.Vector3();
    const probeHull = createHullProbe(wavePlan);
    let eventSeconds=0;
    const viewProjection=new THREE.Matrix4();
    const projectedFormationPoint = new THREE.Vector3();
    const formationSamples = new Map<string, FormationSample>();
    const trackTarget = new THREE.Vector3();
    let lastEye=0;
    let focusDistance=Infinity;
    const transforms=fleetTransforms(scene,formationSubjects);
    const hulls = ships.map(ship => {
      const unit = ship.userData.formationUnit as FormationUnit;
      const route=motionState.get(unit.key)!;
      const sampler=createFormationSampler(route);
      // At station the group's water heave and roll remain live. Reuse
      // the immutable travel pose until the next order replaces the route.
      const settled=!live && !route.target.drill && !route.duration ? sampler(0,reducedMotion) : null;
      const sample=settled ? ()=>settled : sampler;
      return {unit, sample, liveIndex: live ? classIds.findIndex(type => type === unit.type) : -1};
    });
    const driftSpeed = swell.angularSpeed / Math.max(0.1, swell.frequency);
    setDatasetIfChanged(container, "formationUnits", String(formationSubjects.length));
    let lastMoving = -1, lastVisible = -1, lastSources = -1, lastFog = NaN;
    let lastDeparture = "", lastBoat = "", lastGlow = "";
    const direct=()=>dreamGlow.render(scene, camera, starfield?.root);
    const paint=skyCanopy && skyCanopy.material.userData.paintable && !reducedMotion
      ? chartPaint(renderer,skyCanopy,scene,camera,direct,navigation.forecastSky) : null;
    const drawEnvironment=()=>{
      prepareSceneTransforms(scene);
      if(focusDistance<watchHeight*10) {
        prepareStarfieldForCamera(starfield, camera);
        lens.acquire().render(scene,camera,focusDistance,watchHeight*.46);
      } else {
        lens.idle();
        prepareStarfieldForCamera(starfield, camera);
        if(paint)paint.draw(navigation.orbitRadius,transfer.startsAtBottom);else direct();
      }
    };
    const drawScene=()=>{
      if (transfer.active) transfer.blend(renderer,activeLayer.current,presentationElapsed.current,drawEnvironment,
        (time==="day" || !dreamSubjects.length) && focusDistance>=watchHeight*10);
      else drawEnvironment();
    };
    beginTransfer.current=(from,to,gesture)=>{
      if(reducedMotion || paused.current || contextLost || document.hidden || lastPresentationFrame===null)return;
      transfer.capture(renderer,from,to,gesture,presentationElapsed.current,()=>{
        // A disclosed marker belongs exclusively to its selected domain.
        // Leave it out of the outgoing frame, even on a rapid reversal.
        const markers=contactPlan.contacts.length ? scene.getObjectsByProperty("name","disclosed-contact") : [];
        const visible=markers.filter(marker=>marker.visible);
        for(const marker of visible)marker.visible=false;
        const y=camera.position.y;
        camera.position.y=lastEye;
        try{ drawScene(); }
        finally{
          camera.position.y=y;
          for(const marker of visible)marker.visible=true;
        }
      });
    };
    const gl=renderer.getContext() as WebGL2RenderingContext;
    const queue = displayQueue(gl, viewLayer);
    const discardDepth=[gl.DEPTH];
    const renderFrame = (frameAt: number) => {
      if (paused.current) { lastPresentationFrame = null; return; }
      if (contextLost) { lastPresentationFrame = null; return; }
      if (renderer.getContext().isContextLost()) {
        markContextUnavailable();
        return;
      }
      if (document.hidden || !container.clientWidth || !container.clientHeight) { lastPresentationFrame = null; return; }
      if (!still && !queue.ready(frameAt)) return;
      navigation.beforeDisplayFrame(frameAt);
      // A wheel gesture can cross the layer boundary here. The outgoing
      // image is already captured. Do not overwrite it with a stale draw.
      if (activeLayer.current !== viewLayer && !(viewLayer === "surface" && activeLayer.current === "air")) return;
      if (resizeOnArrival) {
        resizeOnArrival=false;
        const ratio=renderScale(container,viewLayer);
        setStarfieldSampling(starfield,ratio,window.devicePixelRatio);
        sizedWidth=container.clientWidth;
        sizedHeight=container.clientHeight;
        sizeCanvas(renderer,sizedWidth,sizedHeight,ratio);
        transfer.push(1/120);
      }
      const frameSeconds = lastPresentationFrame === null ? 1 / 60 : Math.min(0.25, Math.max(0, frameAt - lastPresentationFrame) / 1000);
      if (!reducedMotion && lastPresentationFrame !== null) presentationElapsed.current += frameSeconds;
      lastPresentationFrame = reducedMotion && !live ? null : frameAt;
      const positionGain = live ? frameGain(.34, frameSeconds) : 0;
      const headingGain = live ? frameGain(.16, frameSeconds) : 0;
      // Surface and Air share geometry and exchange disclosed contact markers in place.
      const displayedLayer = viewLayer === "surface" && activeLayer.current === "air" ? "air" : viewLayer;
      const elapsed = presentationElapsed.current;
      const motionTime = reducedMotion ? 0 : elapsed;
      eventSeconds=reducedMotion ? 9 : elapsed-eventStart.current;
      assets.surgeClock.value=boreTime=surgeTime(eventSeconds);
      oceanEvent?.(surge ? boreTime : eventSeconds);
      transforms.begin();
      let movingFormationCount = 0;
      for (let i = 0; i < ships.length; i++) {
        const group = ships[i];
        const {unit, liveIndex: index} = hulls[i];
        const sample = hulls[i].sample(elapsed, reducedMotion);
        if (live) {
          const boat=live.current.boats[unit.ordinal*3+index];
          if (boat) {
            const side=unit.ordinal===0?-1:1;
            const nextZ=(boat.position-1)*4.65;
            const z=group.userData.liveZ===undefined?nextZ:group.userData.liveZ+(nextZ-group.userData.liveZ)*positionGain;
            group.userData.liveZ=z;
            const yaw=(side<0?0:Math.PI) - Math.sign(boat.lane-boat.position)*(side<0?1:-1)*1.12;
            const angle=group.userData.liveAngle??yaw;
            group.userData.liveAngle=angle+headingGain*Math.atan2(Math.sin(yaw-angle),Math.cos(yaw-angle));
            sample.position[0] = side * (1.8 + 2.55 * index);
            sample.position[1] = 0;
            sample.position[2] = z;
            sample.heading = group.userData.liveAngle;
            sample.visualScale = .74;
          }
        }
        formationSamples.set(unit.key, sample);
        if (sample.moving) movingFormationCount += 1;
        applyFormationPose(group, sample);
        setDreamEmissionMovement(group, sample.motionStrength);
        const ship=group;
        if (ship.userData.baseY >= 0 && water.visible) {
          const wave = probeHull(ship.position.x, -ship.position.z, motionTime, surge ? boreTime : undefined);
          ship.position.y = ship.userData.baseY * ship.scale.y + wave.height;
          tiltHull(ship.rotation, wave);
        } else {
          ship.position.y = ship.userData.baseY + (reducedMotion ? 0 : Math.sin(elapsed * 0.72 + i) * 0.035);
        }
        transforms.publish(ship);
        const ring = ship.userData.ring as THREE.Mesh;
        if (ring && (trials || ship.userData.wake)) ring.visible = false;
        else if (ring) ring.scale.setScalar(reducedMotion ? 1 : 1 + Math.sin(elapsed * 1.5 + i) * 0.07);
      }
      watchHeight=0;
      activeDecks.clear();
      const staged=trials && !trialFlight.current.launched;
      const trialAge=staged ? 0 : reducedMotion ? Infinity : elapsed-trialFlight.current.at;
      let firstPhase="none";
      for (let index = 0; index < aircraft.length; index++) {
        const craft = aircraft[index];
        const {unit,entry,ship,profile}=flights[index];
        craft.visible=!!ship && !!entry;
        if(!ship || !entry) continue;
        const {launch,at,speed}=entry;
        const since=((trials?trialAge:elapsed)-at)*speed;
        if(since<0) {craft.visible=false;continue;}
        // The queue has its own stable clock. The landing zone follows the
        // *current* pitched, heaving, possibly moving parent hull.
        const localAge=since+launch.start;
        const rotor=craft.userData.rotor as THREE.Mesh|undefined;
        const flight = flights[index].sample(elapsed, reducedMotion,
          rotor && !reducedMotion ? Math.sin(elapsed * .82 + index) * .035 : 0);
        const pose = sampleTakeoff(launch,ship,flight,localAge,formationSamples.get(launch.hostKey),speed,flight);
        craft.visible=!!pose;
        if(!pose) continue;
        if(!index) firstPhase=since<1.45?"deck":since<launch.duration?"launch":"flight";
        const close=since<3.30;
        craft.userData.atDeck=close;
        if(!staged && since<4) {
          const turn=THREE.MathUtils.smoothstep(since,0,.69)*(1-THREE.MathUtils.smoothstep(since,3.3,4));
          activeDecks.set(launch.hostKey,turn);
        }
        if(craft.userData.ring) craft.userData.ring.visible=!trials&&!close;
        if(pose.moving) movingFormationCount++;
        applyFormationPose(craft,pose);
        transforms.publish(craft);
        formationSamples.set(unit.key,pose);
        setDreamEmissionMovement(craft,pose.motionStrength);
        if(rotor) rotor.rotation.y=reducedMotion||staged ? 0 : Math.max(0,since)/speed*8.5*profile.propulsorRate;
      }
      if (lastMoving !== movingFormationCount) {
        lastMoving = movingFormationCount;
        setDatasetIfChanged(container, "formationMoving", String(movingFormationCount));
      }
      if (lastDeparture !== firstPhase) {
        lastDeparture = firstPhase;
        setDatasetIfChanged(container,"departure",firstPhase);
      }
      moveOcean?.(motionTime,boreTime);
      const sinceBoat=trials ? boatDeparture.current===null ? null : elapsed-boatDeparture.current : live?null:elapsed%48;
      boats.update(motionTime,sinceBoat,reducedMotion,!trials);
      const boatPhase = sinceBoat===null?"stowed":reducedMotion?"deployed":sinceBoat<2.5?"lowering":sinceBoat<13.5?"underway":sinceBoat<16?"recovering":"stowed";
      if (lastBoat !== boatPhase) {
        lastBoat = boatPhase;
        setDatasetIfChanged(container,"shipBoat",boatPhase);
      }
      if (shadows && ships.length === 1) {
        sunLight.target.position.copy(ships[0].position);
        sunLight.position.copy(sunLight.target.position).addScaledVector(sunAirDirection, 60);
      }
      updateFormationEffects(formationEffects, elapsed, reducedMotion, formationSamples);
      updateSeaLife(seaCreatures, elapsed, reducedMotion);
      updateWildlifeAvatars(wildlife, wavePlan, elapsed, reducedMotion, surfaceHeight);
      const target=observed.current;
      if(seaWindow) seaWindow.value=0;
      if(target?.kind==="seafloor" && seabed){
        const aim=seabed.track(target.index,motionTime);
        if(aim)navigation.follow(target.key,aim.point,aim.distance,aim.phi,aim.theta,elapsed);
      } else if(target?.kind==="wildlife") {
        const frame=wildlifeFocus.sample(target.choice.index);
        if(frame) {
          const {point,radius,heading,group}=frame;
          const afloat=target.choice.medium==="surface";
          const drill=target.choice.medium==="ice" && target.choice.kind==="penguin";
          const angle=group ? (drill ? .82 : 1.06) : afloat ? .97 : drill ? 1.32 : 1.22;
          navigation.follow(target.key,point,radius*(group?3.72:3.92),angle,group ? .82 : heading+(drill ? .54 : .69),elapsed);
          if(seaWindow && afloat) seaWindow.value=1-THREE.MathUtils.smoothstep(camera.position.distanceTo(point),Math.max(.52,radius*5),Math.max(1.7,radius*10));
          if(!group && viewLayer!=="subsurface" && !afloat) {
            watchHeight=radius*2;
            focusPoint.copy(point);
          }
        }
      } else if(target?.kind==="crew" || target?.kind==="boat") {
        const aim=target.role ? watch.track(target.id,motionTime) : boats.track(target.id);
        if(aim) {
          if(target.role) {
            watchHeight=aim.height;
            focusPoint.copy(aim.point);
          }
          navigation.follow(target.key,aim.point,aim.distance,target.role?1.39:1.12,aim.yaw,elapsed);
        }
      } else if(target?.kind==="aircraft") {
        const flight=aircraft[target.index];
        if(flight?.visible) {
          const size=aircraftSize[target.index]*flight.scale.x;
          trackTarget.copy(flight.position);
          trackTarget.y+=.074*size;
          navigation.follow(target.key,trackTarget,size*2.12,1.22,flight.rotation.y+.84,elapsed);
        }
      } else if(trials && drill==="solo" && displayedLayer==="air" && navigation.automaticFlight && aircraft[0]?.visible) {
          const flight=aircraft[0];
          const completion=THREE.MathUtils.smoothstep(trialAge,2.8,6.9);
          const isVertical=flights[0].entry?.launch.vertical && flights[0].entry.launch.deck[2]===0;
          // Stay on the open side of a long flight deck. An orbit to
          // starboard would put the island between the lens and the jet.
          const radius=THREE.MathUtils.lerp(isVertical?1.46:1.68,2.83,completion);
          const bearing=isVertical ? .50+.32*completion : 2.48-.30*completion;
          trackTarget.copy(flight.position);
          trackTarget.y+=.074;
          navigation.follow("air-"+trialFlight.current.run,trackTarget,radius,1.245+.245*completion,bearing,elapsed);
      }
      seabed?.update(camera,motionTime,target?.kind==="seafloor"?target.index:-1);
      const eyeY=camera.position.y;
      if(surge && displayedLayer==="surface" && !target) {
        const rise=surgeAt(camera.position.x,-camera.position.z,boreTime);
        const vessel=ships[0];
        const target=vessel?surgeAt(vessel.position.x,-vessel.position.z,boreTime):0;
        camera.position.y=Math.max(rise+.65,eyeY+.84*target+.16*rise);
      }
      updateAtmosphere(atmosphere, atmospherePlan, elapsed, reducedMotion);
      updateDreamEmission(dreamSubjects, elapsed, reducedMotion);
      assets.seekLight(motionTime);
      if (skyCanopy) {
        skyCanopy.position.copy(camera.position);
        skyCanopy.material.userData.skyClock.value=motionTime;
      }
      if(sunDisk) sunDisk.userData.clock.value=motionTime;
      if(moonDisk) moonDisk.userData.clock.value=motionTime;
      if (scene.fog instanceof THREE.FogExp2 && viewLayer !== "subsurface") {
        camera.getWorldDirection(fogViewDirection);
        const elevation = Math.asin(Math.max(-1, Math.min(1, fogViewDirection.y))) * 180 / Math.PI;
        scene.fog.density = fogDensityAtView(atmospherePlan, elevation, camera.position.y);
        if (lastFog !== scene.fog.density) {
          lastFog = scene.fog.density;
          setDatasetIfChanged(container, "fogDensity", lastFog.toFixed(5));
        }
      }
      if (underseaSilt) {
        underseaSilt.rotation.y = reducedMotion ? 0 : Math.sin(elapsed * 0.045) * 0.035;
        underseaSilt.position.x = reducedMotion ? 0 : Math.sin(elapsed * 0.08) * 0.12;
      }
      updateStarfield(starfield, elapsed, reducedMotion, camera.position);
      if (water.visible && moveOcean) {
        crestClock.value = motionTime;
        for(let i=0;i<wakes.length;i++)fitWakeToWater(wakes[i],waterGeometry);
        if (shadows && (reducedMotion || elapsed - lastNormalsAt >= 0.45)) {
          refreshWaveNormals(waterGeometry);
          lastNormalsAt = elapsed;
        }
      }
      if (foamMesh) {
        for (let index = 0; index < wavePlan.foamPatches.length; index++) {
          const patch = wavePlan.foamPatches[index];
          const travel = motionTime * driftSpeed + patch.phaseOffset * 0.31;
          const localX = THREE.MathUtils.euclideanModulo(patch.x + swell.directionX * travel + 42,84) - 42;
          const localY = THREE.MathUtils.euclideanModulo(patch.y + swell.directionY * travel + 42,84) - 42;
          const height = sampleWaveField(wavePlan, localX, localY, motionTime) + 0.035;
          foamPosition.set(localX, height+(surge?surgeAt(localX,localY,boreTime):0), -localY);
          foamScale.set(patch.scale * (1.3 + wavePlan.whitecapFraction), patch.scale * 0.42, 1);
          foamMatrix.compose(foamPosition, foamQuaternion, foamScale);
          foamMesh.setMatrixAt(index, foamMatrix);
        }
        foamMesh.instanceMatrix.needsUpdate = true;
      }
      updateAuroraEngine(auroraEngine, elapsed, reducedMotion);
      if (sunDisk) sunDisk.position.copy(camera.position).addScaledVector(sunDirection, celestialProminence.distance);
      if (moonDisk) moonDisk.position.copy(camera.position).addScaledVector(moonDirection, celestialProminence.distance);
      camera.updateMatrixWorld();
      boats.cull(camera);
      const flash=atmosphere.stormLight?.material;
      const storm=atmospherePlan.stormLight;
      watch.update(camera,renderer.domElement.height,motionTime,activeDecks,
        target?.kind==="crew"?target.id:null,flash instanceof THREE.MeshBasicMaterial ?
          (flash.opacity-storm.baseOpacity)/Math.max(.001,storm.peakOpacity-storm.baseOpacity):0,surge);
      let framedCount = 0;
      viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      for (const group of formationSubjects) {
        if (!group.visible || !formationUnitForView(group.userData.formationUnit as FormationUnit, displayedLayer)) continue;
        projectedFormationPoint.copy(group.position).applyMatrix4(viewProjection);
        if (Math.abs(projectedFormationPoint.x) <= 1 && Math.abs(projectedFormationPoint.y) <= 1
          && projectedFormationPoint.z >= -1 && projectedFormationPoint.z <= 1) framedCount += 1;
      }
      if (lastVisible !== framedCount) {
        lastVisible = framedCount;
        setDatasetIfChanged(container, "formationVisible", String(framedCount));
      }
      focusDistance=watchHeight ? camera.position.distanceTo(focusPoint) : Infinity;
      const portrait=focusDistance < watchHeight*10;
      // A whole-fleet shadow texel can be wider than a paw. Reframe the
      // existing depth pass instead of adding a light or a second pass.
      if(shadows) {
        const half=portrait ? watchHeight*5 : ships.length===1 ? 3.1 : 15;
        if(half!==shadowSpan) {
          shadowSpan=half;
          const shadow=sunLight.shadow;
          shadow.bias=portrait ? -.000004 : -.00007;
          shadow.normalBias=portrait ? watchHeight*.0035 : ships.length===1 ? .004 : .012;
          Object.assign(shadow.camera,{left:-half,right:half,bottom:-half,top:half});
          shadow.camera.updateProjectionMatrix();
          if(!portrait && ships.length>1) {
            sunLight.target.position.set(0,0,0);
            sunLight.position.copy(sunAirDirection).multiplyScalar(60);
          }
        }
        if(portrait) {
          sunLight.target.position.copy(focusPoint);
          sunLight.position.copy(focusPoint).addScaledVector(sunAirDirection,60);
        }
      }
      lastEye=camera.position.y;
      drawScene();
      // All cameras have finished their last depth read, including the
      // light crop, occlusion masks and transition. Only the resolved
      // color is presented. Retire the default framebuffer's MSAA depth.
      gl.invalidateFramebuffer(gl.FRAMEBUFFER,discardDepth);
      camera.position.y=eyeY;
      if (renderer.getContext().isContextLost()) {
        markContextUnavailable();
        return;
      }
      if (!still) queue.submit(dreamGlow.status === "sampled-radial-native-color"
        || dreamGlow.status === "partial-core-only-budget" || formationSubjects.length >= 64);
      if (lastGlow !== dreamGlow.status) {
        lastGlow = dreamGlow.status;
        setDatasetIfChanged(container, "dreamGlowProfile", dreamGlow.status);
      }
      if (lastSources !== dreamGlow.renderedSubjects) {
        lastSources = dreamGlow.renderedSubjects;
        setDatasetIfChanged(container, "dreamGlowSources", String(lastSources));
      }
      if (lastLayer !== displayedLayer) {
        cache.presented();
        lastLayer = displayedLayer;
        setDatasetIfChanged(container, "renderedLayer", displayedLayer);
        setDatasetIfChanged(container, "renderedTheme", theme);
        // Reveal the replacement canvas only after its first successful frame.
        setDatasetIfChanged(container, "webgl", "ready");
        if (trials || live) setCanvasReady(true);
      }
    };
    const clock = displayFrames(renderFrame);
    stopFrames = clock.stop;
    const still = reducedMotion && !live;
    navigation.useRenderClock(!still);
    if (still) {
      renderReducedFrame = () => renderFrame(0);
      stillFrame.current = renderReducedFrame;
    }
    function syncClock() {
      lastPresentationFrame = null;
      if (document.hidden || paused.current || contextLost) clock.stop();
      else if (still) renderReducedFrame();
      else clock.start();
      if (document.hidden || paused.current || contextLost || still) cache.pause();
      else cache.prepare(renderer!,camera,textures,transfer);
    }
    renderAfterContextRestore = () => {
      paint?.dispose();
      syncDreamGlowContext();
      syncClock();
    };
    const onVisibilityChange = () => syncClock();
    document.addEventListener("visibilitychange", onVisibilityChange);
    // Keep the last complete frame behind a sheet without ticking the GPU.
    setMotionPaused.current = syncClock;
    syncClock();

    const resize = () => {
      if (resizeOnArrival || !container.clientWidth || !container.clientHeight) return;
      // ResizeObserver also delivers an initial, unchanged-size notification.
      // Reassigning canvas width/height here clears and reallocates its buffer.
      if (sizedWidth === container.clientWidth && sizedHeight === container.clientHeight && renderer.getPixelRatio()===renderScale(container,viewLayer)) return;
      const scale=renderScale(container,viewLayer);
      setStarfieldSampling(starfield,scale,window.devicePixelRatio);
      sizeCanvas(renderer,container.clientWidth,container.clientHeight,scale);
      sizedWidth = container.clientWidth;
      sizedHeight = container.clientHeight;
      renderReducedFrame();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    return () => {
      clock.stop();
      navigation.useRenderClock(false);
      queue.clear();
      observer.disconnect();
      setMotionPaused.current=null;
      stillFrame.current = null;
      beginTransfer.current=null;
      updateWaterContacts.current = null;
      renderer.domElement.removeEventListener("pointerdown", onSubjectDown);
      renderer.domElement.removeEventListener("pointercancel", cancelPick);
      renderer.domElement.removeEventListener("pointerup", onSubjectUp);
      renderer.domElement.removeEventListener("pointermove", onSubjectMove);
      renderer.domElement.removeEventListener("webglcontextlost", onWebGLContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onWebGLContextRestored);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.style.removeProperty("cursor");
      wildlifeReactRef.current = () => {};
      delete container.dataset.renderedLayer;
      delete container.dataset.renderedTheme;
      bottomTarget.current=null;
      delete container.dataset.seafloorResidents;
      assets.refresh.paint=null;
      paint?.dispose();
      lens.dispose();
      dreamGlow.clearSubjects();
      delete container.dataset.dreamGlowProfile;
      delete container.dataset.dreamGlowSources;
      delete container.dataset.watchkeepers;
      delete container.dataset.watchWeather;
      if(trials) window.removeEventListener("sea-whistle-state",onWhistle);
      delete container.dataset.embarked;
      delete container.dataset.flightHost;
      delete container.dataset.departure;
      delete container.dataset.shipBoat;
      delete container.dataset.formationUnits;
      delete container.dataset.formationMoving;
      delete container.dataset.formationVisible;
      cache.pause();
    };
  }, [inspect,settings,optics,windSpeed,wildlifePicks,extreme,live,drill,trials,climate,time,regionId,displayedFleet,displayedAirWing,formationPlan,exerciseId,theme,opticsLayer,viewRequest,celestial,activeBody,celestialProminence,reducedMotion,contactPlan,wavePlan,auroraPlan,atmospherePlan,chooseLayer,reportLayer,preparedView]);

  useEffect(() => () => {
    const renderer = rendererRef.current;
    const container = host.current;
    opticalCache.current?.dispose();
    opticalCache.current=null;
    dreamGlowRef.current?.dispose();
    dreamGlowRef.current = null;
    transferRef.current?.dispose();
    transferRef.current=null;
    paintTexturesRef.current?.dispose();
    paintTexturesRef.current = null;
    if (renderer) {
      const trackLostContext = rendererContextLostHandler.current;
      const trackRestoredContext = rendererContextRestoredHandler.current;
      if (trackLostContext) renderer.domElement.removeEventListener("webglcontextlost", trackLostContext);
      if (trackRestoredContext) renderer.domElement.removeEventListener("webglcontextrestored", trackRestoredContext);
      renderer.renderLists.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
    rendererRef.current = null;
    rendererContextLostHandler.current = null;
    rendererContextRestoredHandler.current = null;
    rendererContextGeneration.current = 0;
    dreamGlowContextGeneration.current = 0;
    rendererUnavailable.current = false;
    if (container) delete container.dataset.webgl;
  }, []);

  const onLayerKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "PageUp" && event.key !== "PageDown") return;
    event.preventDefault();
    chooseLayer(nextViewLayer(viewLayer, event.key === "PageUp" ? -1 : 1));
  };

  const celestialOpticalAppearance = viewLayer === "subsurface"
    ? subsurfaceOptics.activeBodyVisible
      ? `${activeBodyKind === "sun" ? "Sun" : "Moon"} light is seen directly through the water surface—not as a reflection`
      : `${activeBodyKind === "sun" ? "Sun" : "Moon"} light does not pass the modeled water-and-weather sightline in this view`
    : !activeBody.aboveHorizon
      ? `The ${activeBodyKind} is not visible because it is below the horizon`
    : activeBody.aboveHorizon && (viewLayer === "surface" || viewLayer === "air" || viewLayer === "sky")
      ? `The ${activeBodyKind} is direct; the broken facets on the water are its reflection`
      : `The ${activeBodyKind} is a direct sky sightline, not a reflection`;

  const skyWarmth = twilightWarmth(time, atmospherePlan.fog.horizonDensity);
  const fallbackSunAzimuth = THREE.MathUtils.degToRad(celestial.sun.azimuth - viewTelemetry.heading);
  const nightPaint = nightSkyPaintStrength(time, viewLayer, starfieldPlan.counts.nebula, atmospherePlan.fog.horizonDensity, atmospherePlan.clouds.regime);
  const fallbackLight = skyPaintLight(theme, time, atmospherePlan.fog.horizonDensity);
  const fallbackTransmission = viewLayer === "stars" ? fallbackLight.transmission : theme === "light" ? .21 : .06;
  const fallbackExposure = nightSkyExposure(viewLayer, auroraVisibleInLayer) * fallbackLight.exposure;
  const fallbackSkyColors = viewLayer !== "subsurface"
    ? skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, atmospherePlan.fog.horizonDensity)
      .map((color) => `#${color.toString(16).padStart(6, "0")}`)
    : null;

  return (
    <div
      data-sea-event={extreme??undefined}
      className={`battlefield-canvas layer-${viewLayer}`}
      data-hud-open={openHudDisclosure ?? "none"}
      data-plot-menu={plotMenuOpen ? "open" : "closed"}
      onKeyDownCapture={(event) => {
        if (event.key === "Escape" && plotMenuOpen && plotMenuButton.current?.offsetParent) {
          event.stopPropagation();
          closePlotMenu();
          plotMenuButton.current.focus();
        }
      }}
      data-focused-subject={subject?.key}
      data-starfield-seed={starfieldPlan.seed}
      data-starfield-stars={starfieldPlan.stars.length}
      data-starfield-near={starfieldPlan.counts.near}
      data-starfield-far={starfieldPlan.counts.far}
      data-starfield-still={starfieldPlan.counts.still}
      data-starfield-swirling={starfieldPlan.counts.swirling}
      data-starfield-field-stars={starfieldPlan.counts.field}
      data-starfield-nebula-stars={starfieldPlan.counts.nebula}
      data-sky-seed={skySeed}
      data-system-id={starfieldSeed+"-"+skySeed}
      data-primary-radius={chart.plan.primary.radius}
      data-system-planets={1+chart.plan.siblings.length}
      data-system-moons={2+chart.plan.moons.length}
      data-sky-rotation={starfieldPlan.skyRotation?.elements.join(",")}
      data-sky-painting={painting}
      data-sky-renderer={skyRenderer}
      data-trial-drill={trials?drill:undefined}
      data-starfield-nebulae={starfieldPlan.nebulae.length}
      data-starfield-meshes={starfieldPlan.stars.length > 0 ? STARFIELD_LIMITS.maxMeshes : 0}
      data-starfield-occlusion="scene-depth"
      data-starfield-appearance={starfieldPlan.appearance}
      data-starfield-animation={reducedMotion ? "still" : "alive-bounded-wander"}
      data-sky-canopy={viewLayer === "subsurface" ? "subsurface" : "faceted-pastel-gradient"}
      data-sky-twilight-warmth={viewLayer === "subsurface" ? "0" : twilightWarmth(time, atmospherePlan.fog.horizonDensity).toFixed(3)}
      data-time={time}
      data-dream-emission={time === "day" ? "off" : reducedMotion ? "still" : "breathing"}
      data-dream-emission-halo={time === "day" ? "none" : "shape-derived-radial-convolution"}
      data-dream-emission-fallback="core-only-reduced-profile"
      data-dream-emission-occlusion="scene-depth-fog-waves"
      data-dream-emission-max-halo-meshes={DREAM_EMISSION_LIMITS.maxHaloMeshes}
      data-dream-emission-halo-meshes={0}
      data-weather-tier={atmospherePlan.precipitation.tier}
      data-fog-class={atmospherePlan.fog.classification}
      data-fog-banks={atmospherePlan.fog.banks.length}
      data-fog-density={atmospherePlan.fog.horizonDensity.toFixed(5)}
      data-cloud-regime={atmospherePlan.clouds.regime}
      data-cloud-masses={atmospherePlan.clouds.masses.length}
      data-cloud-lobes={atmospherePlan.clouds.lobeCount}
      data-cloud-geometry={atmospherePlan.clouds.masses.length ? "cohesive-faceted-shells" : "none"}
      data-cloud-motion={atmospherePlan.clouds.masses.length ? (reducedMotion ? "still" : "bounded-drifting-breathing-morphing") : "none"}
      data-precipitation-presentation={atmospherePlan.precipitation.presentation}
      data-precipitation-source="cloud-bases"
      data-precipitation-cells={atmospherePlan.precipitation.cells.length}
      data-precipitation-particle-size={atmospherePlan.precipitation.particleSize.toFixed(2)}
      data-precipitation-fall-speed={atmospherePlan.precipitation.fallSpeed.toFixed(2)}
      data-precipitation-streak-length={atmospherePlan.precipitation.streakLength.toFixed(2)}
      data-precipitation-rendered={precipitation !== "none" && viewLayerSupportsFallingPrecipitation(viewLayer) ? precipitation : "none"}
      data-precipitation-particles={viewLayerSupportsFallingPrecipitation(viewLayer) ? atmospherePlan.precipitation.particleCount : 0}
      data-rain-curtains={viewLayerSupportsFallingPrecipitation(viewLayer) ? atmospherePlan.precipitation.curtainCount : 0}
      data-storm-light={atmospherePlan.stormLight.visible ? "localized-non-flashing" : "none"}
      data-subsurface-aperture={subsurfaceOptics.surfaceApertureOpen ? "open" : "closed"}
      data-celestial-visible={celestialProminence.renderInScene ? "true" : "false"}
      data-celestial-appearance={celestialProminence.renderInScene ? celestialProminence.appearance : "not visible"}
      data-celestial-reflection={celestialReflectionVisible ? activeBodyKind : "none"}
      data-moon-phase-geometry={activeBodyKind === "moon" ? "illuminated-facets-only" : "not-active"}
      data-moon-dark-side={activeBodyKind === "moon" ? "transparent" : "not-active"}
      data-wave-components={wavePlan.components.length}
      data-wave-foam-patches={wavePlan.foamPatches.length}
      data-wave-heading={Math.round(wavePlan.travelHeading)}
      data-wave-peak-to-trough={wavePlan.peakToTrough}
      data-aurora={auroraVisibleInLayer ? auroraPlan.hemisphere : "none"}
      data-aurora-bands={auroraVisibleInLayer ? auroraPlan.bands.length : 0}
      data-aurora-geometry={auroraVisibleInLayer ? "domain-warp-spline-multiveils" : "none"}
      data-aurora-engine={auroraVisibleInLayer ? "fastnoise-lite-domain-warp-mit-adaptation" : "none"}
      data-aurora-motion={auroraVisibleInLayer ? (reducedMotion ? "still" : "snaking-wavering-breathing") : "none"}
      data-aurora-darkness={auroraPlan.darknessMultiplier.toFixed(2)}
      data-render-scheduling={reducedMotion ? "event-driven" : "animated"}
      data-contact-domain={contactDomain ?? "none"}
      data-visible-unknown-contacts={visibleUnknownContacts.length}
      data-habitat={opticsLayer==="subsurface" ? lifeProfile.key : undefined}
      data-seafloor={opticsLayer==="subsurface" ? community.habitat.name : undefined}
      data-fish-species={opticsLayer==="subsurface" ? lifeProfile.fishLabel : undefined}
      data-fish-schools={opticsLayer==="subsurface" ? schools : undefined}
      data-fish-individuals={opticsLayer==="subsurface" ? lifeProfile.schoolCount+lifeProfile.solitaryCount : undefined}
      data-wildlife-groups={new Set(visibleWildlife.map((animal) => animal.groupId)).size}
      data-wildlife-individuals={visibleWildlife.length}
      data-wildlife-proximity={wildlifePlan.proximityToLand}
      data-wildlife-status="environmental-nontactical"
      data-wildlife-engine={visibleWildlife.length ? "articulated-low-poly-wildlife" : "none"}
      data-wildlife-motion={visibleWildlife.length ? (reducedMotion ? "active-pose-frozen" : "bounded-route-active") : "none"}
      data-wildlife-route={visibleWildlife.length ? "coordinated-ecological-groups" : "none"}
      data-wildlife-resting-penguins={visibleWildlife.filter((animal) => animal.kind === "penguin" && animal.restingPose).length}
      data-wildlife-interaction={visibleWildlife.length ? "click-or-keyboard-greeting" : "none"}
      data-wildlife-last-reaction={wildlifeReaction.memberId || "none"}
      ref={host}
      role="group"
      tabIndex={0}
      aria-label="Interactive three-dimensional tactical plot"
      aria-describedby={`battlefield-state-note sky-model-note environment-visual-note weather-visual-note contact-visual-note wave-visual-note${visibleWildlife.length ? " wildlife-visual-note" : ""}${starfieldPlan.stars.length > 0 || starfieldPlan.nebulae.length > 0 ? " starfield-visual-note" : ""}${auroraVisibleInLayer ? " aurora-visual-note" : ""}${viewLayer === "subsurface" ? " subsurface-optics-note" : ""}`}
      aria-keyshortcuts={`ArrowLeft ArrowRight ArrowUp ArrowDown + - PageUp PageDown${focusSubject ? " F" : ""}`}
      onKeyDown={onLayerKeyDown}
    >
      <div ref={framingArea} className="plot-framing-area" aria-hidden="true" style={{ position: "absolute", left: "var(--battlefield-safe-left, 0px)", right: "var(--battlefield-safe-right, 0px)", height: 0, pointerEvents: "none" }} />
      <div ref={fallbackScene} className="fallback-scene" aria-hidden="true">
        <div className="fallback-layers">
          {fallbackSkyColors && <div className="fallback-warm-sky" style={{
            background: `radial-gradient(ellipse at ${50 + 85 * Math.sin(fallbackSunAzimuth)}% 95%, rgba(255,195,138,${skyWarmth * (.14 + .18 * Math.max(0, Math.cos(fallbackSunAzimuth)))}), transparent 56%), linear-gradient(180deg, ${fallbackSkyColors[0]}, ${fallbackSkyColors[1]} 64%, ${fallbackSkyColors[2]})`,
          }} />}
          <div className="fallback-stars" style={{ opacity: twilightStarTransmission(viewLayer, time) }}>
            {!canvasReady && nightPaint > 0 && <div className="fallback-night-wash" style={{ opacity: nightPaint * (1 - fallbackTransmission), filter: `brightness(${fallbackExposure ** (1 / 2.2)})` }}>
              <div style={{ backgroundImage: fallbackPanorama, transform: nightSkyCrop(viewTelemetry.heading, viewTelemetry.elevation) }} />
            </div>}
            {fallbackStarNodes}
          </div>
          {activeBodyKind === "sun" && celestialProminence.renderInScene && viewLayer !== "subsurface" && (
            <div className="fallback-sun"
              data-tangent={solarScale(celestialProminence) * celestialProminence.haloRadius / celestialProminence.distance}
              style={{ opacity: viewLayer === "stars" ? 1 : Math.exp(-((celestialProminence.distance * atmospherePlan.fog.horizonDensity) ** 2)) }}>
              <i style={{ width: `${100 * celestialProminence.bodyRadius / celestialProminence.haloRadius}%` }} />
            </div>
          )}
          {auroraVisibleInLayer && <div className="fallback-aurora" style={{ mixBlendMode: "normal" }}>
            {auroraPlan.bands.map((band, index) => <i key={index} style={{
              left: `${Math.max(-105, Math.min(78, -23 + band.x * .94))}%`,
              top: `${Math.max(-22, 37 - band.height * (viewLayer === "surface" ? .81 : .78))}%`,
              width: `${Math.max(128, band.width * 1.63)}%`,
              minWidth: 0,
              height: `${Math.max(23, band.verticalSpan * 4.6)}%`,
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",
              maskImage: "linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskComposite: "intersect",
              "--aurora-color": `#${band.color.toString(16).padStart(6, "0")}`,
              "--aurora-accent": `#${band.accentColor.toString(16).padStart(6, "0")}`,
              "--aurora-lower-edge": `#${band.lowerEdgeColor.toString(16).padStart(6, "0")}`,
              "--aurora-opacity": Math.min(.94, band.opacity * 1.85) * auroraCurtainStrength(band.layer),
              "--aurora-duration": `${Math.round(band.primaryPeriod)}s`,
              "--aurora-phase": `${-band.phase * 3}s`,
              "--aurora-depth": `${(index - (auroraPlan.bands.length - 1) / 2) * 24}px`,
              "--aurora-tilt": `${band.tilt}rad`,
            } as React.CSSProperties}>
              <canvas key={band.phase} ref={drawFallbackCurtain} data-phase={band.phase}
                data-color={`#${band.color.toString(16).padStart(6, "0")}`} data-accent={`#${band.accentColor.toString(16).padStart(6, "0")}`}
                data-lower={`#${band.lowerEdgeColor.toString(16).padStart(6, "0")}`} />
            </i>)}
          </div>}
          <div className={`fallback-clouds ${atmospherePlan.clouds.regime}`}>
            {atmospherePlan.clouds.masses.map((mass, index) => <i key={index} style={{
              left: `${Math.max(-18, Math.min(92, 46 + mass.x * 1.75))}%`,
              top: `${Math.max(1, 38 - mass.y * 2.35)}%`,
              width: `${Math.max(11, mass.scaleX * 2.5)}%`,
              height: `${Math.max(5, mass.scaleY * 4.25)}%`,
              opacity: mass.opacity,
              "--cloud-duration": `${Math.round(30 + 1 / mass.breathSpeed)}s`,
              "--cloud-drift-x": `${(atmospherePlan.clouds.driftX >= 0 ? 1 : -1) * (5 + mass.driftScale * 3)}%`,
              "--cloud-phase": `${-mass.phase * 4}s`,
            } as React.CSSProperties} />)}
          </div>
          <div className={`fallback-fog ${atmospherePlan.fog.classification}`}>
            {atmospherePlan.fog.banks.map((bank, index) => <i key={index} style={{ left: `${Math.max(-15, Math.min(95, 50 + bank.x * 1.8))}%`, top: `${46 + index * 6}%`, width: `${Math.max(24, bank.scaleX * 4)}%`, opacity: bank.opacity, animationDelay: `${-bank.phase * 2}s` }} />)}
          </div>
          <div className="fallback-horizon" />
          {celestialReflectionVisible && <div className={`fallback-celestial-reflection ${activeBodyKind}`} style={{ opacity: Math.sqrt(activeBodyBrightness) }}><i /><i /><i /><i /><i /></div>}
          <div className={`fallback-waves ${storming ? "storm" : precipitation}`} style={{ "--wave-duration": `${Math.max(2.8, 8 / wavePlan.components[0].angularSpeed)}s` } as React.CSSProperties} />
          {storming && lightningCapable && <i className="fallback-lightning" />}
          <div className="fallback-grid" style={{ transform: `rotateX(64deg) rotateZ(${-viewTelemetry.heading}deg)` }} />
          {climate !== "ocean" && (viewLayer === "air" || viewLayer === "surface") && Array.from({ length: 9 }, (_, index) => <i className={`ice-floe ice-${index + 1}`} key={index} />)}
          {fallbackUnits}
          <div className="fallback-sea-life">
            {opticsLayer==="subsurface" && Array.from({ length: lifeProfile.solitaryCount + schools }, (_, index) => <i className={index < lifeProfile.solitaryCount ? "solitary" : "schooling"} key={index} style={{ left: `${12 + ((index * 23) % 76)}%`, top: `${24 + ((index * 17) % 57)}%`, animationDelay: `${-(index % 9) * 0.7}s` }} />)}
          </div>
          <div className="fallback-wildlife">
            {visibleWildlife.map((animal, index) => animal.medium === "ice" && <b
              key={`support-${animal.id}`}
              className="wildlife-support"
              style={{
                left: `${Math.max(4, Math.min(94, 50 + animal.x * 2.1))}%`,
                top: `${59 + ((index * 7) % 20)}%`,
                transform: `translate(-24px, ${animal.kind === "seal" ? 5 : 10}px)`,
              }}
            />)}
            {visibleWildlife.map((animal, index) => <i
              className={`wildlife-creature wildlife-${animal.kind} wildlife-${animal.medium}${animal.restingPose ? " wildlife-resting" : ""}${wildlifeReaction.memberId === animal.id ? " reacting" : ""}`}
              key={`${animal.groupId}-${animal.id}-${wildlifeReaction.memberId === animal.id ? wildlifeReaction.nonce : 0}`}
              onClick={() => reactToWildlife(animal)}
              style={{
                left: `${Math.max(4, Math.min(94, 50 + animal.x * 2.1))}%`,
                top: `${animal.medium === "air" ? Math.max(8, Math.min(52, 55 - animal.y * 3.8)) : animal.medium === "subsurface" ? Math.max(38, Math.min(88, 48 + animal.depth * 8)) : 59 + ((index * 7) % 20)}%`,
                // CSS fallback silhouettes already encode species size in their
                // native dimensions. This narrow display range preserves those
                // proportions while the WebGL avatar uses the scene scale.
                "--wildlife-scale": Math.max(0.46, Math.min(0.66, 0.42 + animal.scale * 0.45)).toFixed(2),
                "--wildlife-duration": `${Math.round(10 + 1 / animal.speed)}s`,
                "--wildlife-delay": `${(-animal.phase * 2).toFixed(1)}s`,
              } as React.CSSProperties}
            />)}
          </div>
          {visibleUnknownContacts.map((contact, index) => (
            <i
              className={`fallback-contact contact-${contact.domain}`}
              key={`${contact.domain}-${index}`}
              style={{
                left: `${Math.max(5, Math.min(94, 50 + contact.x * 2.9))}%`,
                top: `${contact.domain === "air" ? 18 + ((index * 13) % 24) : contact.domain === "surface" ? 42 + ((index * 17) % 31) : 52 + ((index * 19) % 30)}%`,
                transform: `scale(${contact.scale}) rotate(${contact.heading}rad)`,
              }}
            />
          ))}
          {precipitation !== "none" && viewLayerSupportsFallingPrecipitation(viewLayer) && <div className={`fallback-weather ${precipitation} weather-tier-${atmospherePlan.precipitation.tier} ${atmospherePlan.precipitation.presentation}`}>
            {atmospherePlan.precipitation.cells.map((cell, index) => <i key={index} style={{
              left: `${Math.max(-8, Math.min(94, 46 + cell.x * 1.75 - cell.spreadX * 1.35))}%`,
              top: `${Math.max(8, Math.min(46, 47 - cell.cloudBaseY * 2.35))}%`,
              width: `${Math.max(13, cell.spreadX * 2.7)}%`,
              "--weather-flake-size": `${Math.max(2.6, atmospherePlan.precipitation.particleSize * 0.72).toFixed(1)}px`,
              "--weather-density": `${Math.max(6, 29 - atmospherePlan.precipitation.tier * 4.2).toFixed(1)}px`,
              "--weather-phase": `${-(index * 0.47 + cell.driftScale).toFixed(2)}s`,
            } as React.CSSProperties} />)}
          </div>}
        </div>
      </div>

      {subject && !(trials && viewLayer==="surface" && surfaceType && deckChoice) && <div className="subject-controls">
        {company && <button type="button" onClick={()=>followAnimal(company.index)} aria-label={"Follow "+company.name}>
          <Icon name="people"/><span>{company.name.split(" · ")[0]}</span>
        </button>}
        <button type="button" aria-label="Return to formation" onClick={()=>inspect(null)}>
          <span>{subject.kind==="wildlife" ? subject.choice.name : subject.label}</span><Icon name="close"/>
        </button>
      </div>}
      {trials && <div className="trial-nav">
        <HeadingTape heading={viewTelemetry.heading} direction={viewTelemetry.direction}/>
        <TrialReadout heading={viewTelemetry.heading} windHeading={windHeading}
          speed={windSpeed} sea={seaState} elevation={viewTelemetry.elevation}/>
        {wildlifePicks.length>0 && (viewLayer==="surface" || viewLayer==="subsurface") &&
          <div className="animal-controls">
            <button className="watch-life" aria-label="Follow wildlife" type="button" onClick={()=>{
              const current=animalMenu.findIndex(pick=>pick.index===animalIndex);
              followAnimal(animalMenu[(current+1)%animalMenu.length].index);
            }}>
              <Icon name="animal"/>Wildlife
            </button>
            <label className="wildlife-choices">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
              <select aria-label="Choose wildlife" value={animalIndex} onChange={event=>followAnimal(Number(event.target.value))}>
                <option value={-1}>Return to formation</option>
                {animalMenu.map(pick=><option value={pick.index} key={pick.index}>{pick.name}</option>)}
              </select>
            </label>
          </div>}
        {viewLayer==="subsurface" && <div className="animal-controls watch-controls seafloor-controls">
          <button type="button" className="watch-life crew-button" aria-label="Explore seafloor" onClick={()=>dive()}>
            <Icon name="subsurface"/>Seafloor
          </button>
          <label className="deck-picker">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
            <select aria-label="Seafloor life" value={subject?.kind==="seafloor" ? subject.species??"site" : ""}
              onChange={e=>{const v=e.target.value;if(!v)inspect(null);else dive(v==="site"?undefined:v as Resident|"shoal");}}>
              <option value="">Return to formation</option>
              <option value="site">{community.habitat.name}</option>
              {reefDive&&<option value="shoal">Reef shoal</option>}
              {community.kinds.map(kind=><option key={kind} value={kind}>{seabedLife[kind][0]}</option>)}
            </select>
          </label>
        </div>}
        {viewLayer==="surface" && surfaceType && (
          <div className="animal-controls watch-controls">
            <button className="watch-life crew-button" type="button" aria-label={deckChoice?"Return to ship":"Follow deck crew"}
              onClick={()=>followDeck(deckChoice ? "" : "captain")}>
              <Icon name={deckChoice?"close":"people"}/>
              {deckChoice && subject && subject.kind!=="wildlife" ? subject.label : "Crew"}
            </button>
            <label className="deck-picker">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
              <select aria-label="Deck watch and departures" value={deckChoice} onChange={event=>{
                if(event.target.value==="air") {restartFlight(); chooseLayer("air");}
                else if(event.target.value==="watch-flight") restartFlight(true);
                else if(event.target.value==="watch-boat") boatDeparture.current=presentationElapsed.current;
                else followDeck(event.target.value);
              }}>
                <option value="">Return to ship</option>
                {Object.entries(departments).map(([duty,label])=><optgroup key={duty} label={label}>
                  {deckTasks.filter(s=>s.duty===duty).map(({id,title})=><option key={id} value={id}>{title}</option>)}
                </optgroup>)}
                {subject?.kind==="crew" && !reducedMotion && <optgroup label="Stay with crew">
                  <option value="watch-flight">Watch takeoff</option>
                  <option value="watch-boat">Watch boat launch</option>
                </optgroup>}
                <optgroup label="Departures">
                  <option value="air">Launch aircraft</option>
                  <option value="boat">Deploy {boatName(surfaceType).toLowerCase()}</option>
                </optgroup>
              </select>
            </label>
          </div>
        )}
        {viewLayer==="air" && trialHost && !reducedMotion &&
          <button className="watch-life flight-again" type="button" aria-label={"Replay launch from "+trialHost} onClick={()=>restartFlight()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>
            {trialHost}
          </button>}
        {activeBody.aboveHorizon && (viewLayer==="sky" || viewLayer==="stars") &&
          <button className="watch-life find-body" type="button" onClick={()=>{
            bodyLocked.current=viewLayer==="stars";
            plotCamera.current?.navigation.findBody();
          }}>
            <Icon name={activeBodyKind==="sun"?"day":"moon"}/>{activeBodyKind==="sun"?"Find Sun":"Find Moon"}
          </button>}
        {viewLayer==="sky" && auroraVisibleInLayer &&
          <button className="watch-life find-aurora" type="button" onClick={()=>plotCamera.current?.navigation.findAurora()}>
            <Icon name="wind"/>Aurora
          </button>}
        <div className="trial-layers" role="group" aria-label="Camera">
          {VIEW_LAYERS.slice().reverse().map((layer) => (
            <button key={layer} type="button" aria-pressed={viewLayer === layer}
              onClick={() => {
                observed.current=null;
                setSubject(null);
                bodyLocked.current=false;
                if (layer === viewLayer) plotCamera.current?.navigation.recenter();
                else chooseLayer(layer);
              }}><Icon name={layer}/>{layer === "subsurface" ? "Depths" : layer}</button>
          ))}
        </div>
      </div>}
      <button
        ref={plotMenuButton}
        aria-label="Plot"
        aria-description={`Current layer: ${viewLayer}`}
        type="button"
        className="mobile-plot-menu"
        aria-expanded={plotMenuOpen}
        aria-controls={["plot-bearing", "plot-contact-key", "plot-celestial", ...(viewLayer === "stars" || viewLayer === "subsurface" ? ["plot-environment"] : [])].join(" ")}
        onClick={() => plotMenuOpen ? closePlotMenu() : setPlotMenuOpen(true)}
      >
        <small>{viewLayer}</small>Plot
      </button>
      <details
        id="plot-bearing"
        className="plot-data-readout"
        open={openHudDisclosure === "plot"}
      >
        <summary id="tactical-heading" onClick={(event) => { event.preventDefault(); toggleHudDisclosure("plot", openHudDisclosure !== "plot"); }}><span className="hud-label-long">{viewLayer.toUpperCase()} · PLOT</span><span className="hud-label-short">VIEW</span><b aria-hidden="true" /></summary>
        <div className="plot-data-details">
          <strong>SIMULATION GRID N-04</strong>
          <div className="depth-control" role="group" aria-label="Tactical plot view">
            {VIEW_LAYERS.map(layer => <button key={layer} type="button" aria-pressed={viewLayer === layer} onClick={() => chooseLayer(layer)}>{layer}</button>)}
          </div>
          <p className="plot-gesture-help">Zoom out from the depths through Surface, Air and Sky to Stars. Reverse the scroll or pinch to come back.</p>
          <div className="plot-data-telemetry">
            <i aria-hidden="true"><b style={{ transform: `rotate(${viewTelemetry.heading}deg)` }} /></i>
            <div>
              <span>VIEW · {viewLayer.toUpperCase()}</span>
              <strong>{String(viewTelemetry.heading).padStart(3, "0")}° {viewTelemetry.direction}</strong>
              <small>ELEVATION {viewTelemetry.elevation >= 0 ? "+" : ""}{viewTelemetry.elevation}° · RANGE {viewTelemetry.distance.toFixed(1)}</small>
            </div>
          </div>
          {focusSubject && <button className="plot-focus-action" type="button" onClick={() => {
            closePlotMenu();
            host.current?.focus({ preventScroll: true });
            plotCamera.current?.navigation.focus();
          }}>Focus {focusSubject} <kbd aria-hidden="true">F</kbd></button>}
        </div>
      </details>

      <details
        id="plot-contact-key"
        className="legend"
        open={openHudDisclosure === "contacts"}
      >
        <summary onClick={(event) => { event.preventDefault(); toggleHudDisclosure("contacts", openHudDisclosure !== "contacts"); }}><span className="hud-label-long">CONTACT KEY</span><span className="hud-label-short">KEY</span><b aria-hidden="true" /></summary>
        <div className="legend-items">
          <span><i className="friendly" /> FRIENDLY</span>
          <span><i className="unknown" /> UNKNOWN</span>
          <span><i className="objective" /> OBJECTIVE</span>
          <small>{contactDescription}</small>
        </div>
      </details>
      <p className="visually-hidden" aria-live="polite" aria-atomic="true">{keyboardTelemetry}</p>

      {celestial && activeBody && (
        <CelestialHud
          celestial={celestial}
          bodyKind={activeBodyKind}
          time={time}
          scenarioDate={observation.calendarDate}
          viewHeading={viewTelemetry.heading}
          currentPhaseContentActive={currentPhaseContentActive}
          opticalAppearance={celestialOpticalAppearance}
          open={openHudDisclosure === "celestial"}
          onOpenChange={(open) => toggleHudDisclosure("celestial", open)}
        />
      )}

      {viewLayer === "stars" && (
        <details
          id="plot-environment"
          className="environment-readout star-environment-readout"
          open={openHudDisclosure === "environment"}
        >
          <summary onClick={(event) => { event.preventDefault(); toggleHudDisclosure("environment", openHudDisclosure !== "environment"); }}><strong className="hud-label-long">SKY LIGHTS</strong><strong className="hud-label-short">STARS</strong><b aria-hidden="true" /></summary>
          <div className="environment-readout-details">
            <span>{starfieldPlan.stars.length} VISIBLE LIGHTS · FULL STARFIELD</span>
            <small>Crystalline canopy · tactical contacts are omitted</small>
          </div>
        </details>
      )}
      {viewLayer === "subsurface" && (
        <details
          id="plot-environment"
          className="environment-readout life-environment-readout"
          open={openHudDisclosure === "environment"}
        >
          <summary onClick={(event) => { event.preventDefault(); toggleHudDisclosure("environment", openHudDisclosure !== "environment"); }}><strong className="hud-label-long">SUBSURFACE DATA</strong><strong className="hud-label-short">SUBSEA</strong><b aria-hidden="true" /></summary>
          <div className="environment-readout-details">
            <span>{lifeProfile.fishLabel} · {schools} schools · {lifeProfile.schoolCount} fish · {lifeProfile.solitaryCount} foragers · {visibleWildlife.length} larger animals</span>
            <label className="bottom-survey">
              <span>{community.habitat.name}</span><span aria-hidden="true">⌄</span>
              <select aria-label="Explore seafloor" value="" onChange={e=>{
                const v=e.target.value;
                if(v){toggleHudDisclosure("environment",false);dive(v==="site"?undefined:v as Resident|"shoal");}
              }}>
                <option value="">Explore seafloor</option>
                <option value="site">{community.habitat.name}</option>
                {reefDive&&<option value="shoal">Reef shoal</option>}
                {community.kinds.map(kind=><option value={kind} key={kind}>{seabedLife[kind][0]}</option>)}
              </select>
            </label>
            <small>{lifeProfile.depthLabel} · wildlife is non-tactical scenery · {starfieldPlan.stars.length} brightness-qualified celestial points · {subsurfaceOptics.description}</small>
          </div>
        </details>
      )}
      <span id="battlefield-state-note" className="visually-hidden">
        {`Viewing ${viewLayer}. Heading ${viewTelemetry.heading} degrees ${viewTelemetry.direction}; elevation ${viewTelemetry.elevation} degrees. ${region}, ${climate}, ${season}, ${time}. Weather: ${storming ? "storming with " : ""}${precipitation === "none" ? cloudCoverPhrase(clouds) : `${atmospherePlan.precipitation.presentation} ${precipitation}`}. Wind travels toward ${windHeading} degrees at ${windSpeed} knots; current travels toward ${currentHeading} degrees at ${currentSpeed} knots; resulting waves travel toward ${wavePlan.travelHeading} degrees.${atmospherePlan.stormLight.visible ? " Static low-poly lightning geometry remains visible with localized, eased, non-flashing cloud-interior light." : ""}${time === "day" ? "" : " Visible selected vessels, submarines, aircraft, and creatures retain crisp native-color silhouettes; supported WebGL rendering spreads their own colors softly into nearby darkness. Decorative modulation is disabled with reduced motion."}${auroraVisibleInLayer ? " Aurora is visible and described separately." : ""}${viewLayer === "stars" ? ` Sky conditions: ${skyVisibility.clarity}. The complete crystalline canopy remains present in every Stars view.` : ""}${viewLayer === "subsurface" ? ` ${lifeProfile.depthLabel}. ${schools} schools of ${lifeProfile.fishLabel}, ${lifeProfile.schoolCount} fish in all, and ${lifeProfile.solitaryCount} foragers.` : ""}`}
      </span>
      <span id="environment-visual-note" className="visually-hidden">Scroll down or pinch your fingers together to rise from Subsurface through Surface, Air and Sky to Stars. Scroll up or spread your fingers to descend toward the ship and below the water. Change layers with Shift and scroll, a vertical two-finger swipe, Page Up and Page Down, or the labelled options in Plot. Drag or use arrow keys on the plot to rotate the current view.{focusSubject && ` Double-click or double-tap the water, or press F on the plot, to frame your ${focusSubject}.`}</span>
      <span id="weather-visual-note" className="visually-hidden">{atmospherePlan.description} {time === "day" ? "Dream emission is inactive in daylight." : "Visible vessels, submarines, aircraft, and creatures keep their native faceted cores. Supported WebGL rendering adds shape-derived, short-range colored light with depth and fog attenuation; reduced motion holds the light steady. The non-WebGL fallback preserves readable cores without decorative halos."}</span>
      <span id="contact-visual-note" className="visually-hidden">{contactDescription}</span>
      <span id="wave-visual-note" className="visually-hidden">{wavePlan.description}</span>
      {visibleWildlife.length > 0 && <>
        <button type="button" className="wildlife-keyboard-greet" onClick={greetNextWildlife}>Greet a visible animal</button>
        <span id="wildlife-visual-note" className="visually-hidden">{wildlifeDescription} Each moving detail follows a bounded ecological route. Birds coordinate flapping and gliding in squadrons, and marine pods travel together. Upright penguin details autonomously cycle through forming ranks, marching, left and right turns, inspection, about-face, saluting, foraging, and standing rest. Animals lie down only on supporting ice; never the whole group of penguins. Greeting a resting penguin prompts a grounded recovery, confused head scratch, and return to rest without spinning. Reduced motion holds a stable articulated pose. Every response is habitat-appropriate and changes no gameplay state.</span>
      </>}
      <span id="wildlife-reaction-status" className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">{wildlifeReaction.message}</span>
      {viewLayer === "subsurface" && <span id="subsurface-optics-note" className="visually-hidden">{subsurfaceOptics.description}</span>}
      {auroraVisibleInLayer && <span id="aurora-visual-note" className="visually-hidden">{auroraPlan.description}</span>}
      {(starfieldPlan.stars.length > 0 || starfieldPlan.nebulae.length > 0) && <span id="starfield-visual-note" className="visually-hidden">{starfieldDescription}{nightPaint > 0 && " Clouds of interstellar dust and moving layers of brushwork cross the Milky Way behind the stars. Stars view reveals the full chart even in daylight."}</span>}
    </div>
  );
}

export default memo(Battlefield);
