"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { fitWakeToWater, updateOceanSurface } from "./maritimeArt";
import { createPlotCamera, createPlotNavigation, type PlotViewMemory } from "./plotNavigation";
import {
  BATTLEFIELD_PALETTES,
  buildSceneContents,
  createCelestialWaterReflection,
  createLowPolyMoon,
  createLowPolySun,
  ROTORCRAFT,
  SKY_CANOPY_COLORS,
  updateAtmosphere,
  viewLayerSupportsFallingPrecipitation,
} from "./battlefieldScene";
import { triggerWildlifeAvatarReaction, updateWildlifeAvatars } from "./wildlifeAvatar";
import { updateSeaLife } from "./seaLifeBehavior";
import CelestialHud from "./CelestialHud";
import { getCelestialState, horizontalVector } from "./celestial";
import {
  auroraCurtainStrength,
  createAuroraPlan,
  createAtmospherePlan,
  createSubsurfaceOpticsPlan,
  createWaveFieldPlan,
  fogDensityAtView,
  refractSkyDirection,
  sampleWaveField,
  sampleWaveSlope,
} from "./environmentVisuals";
import { cloudCoverPhrase } from "./weatherPresentation";
import { createWildlifePlan, describeWildlifeForView, wildlifeForView, wildlifeReactionMessage, type VisibleWildlife } from "./wildlife";
import { attachDreamEmission, createDreamEmissionProfile, detachDreamEmission, DREAM_EMISSION_LIMITS, setDreamEmissionMovement, updateDreamEmission } from "./dreamEmission";
import { createFormationPlan, reconcileFormationMotion, sampleFormationMotion, type FormationMotionState, type FormationSample, type FormationUnit } from "./formation";
import { applyFormationPose, formationUnitForView } from "./formationScene";
import { createFormationEffects, updateFormationEffects } from "./formationEffects";
import { formationMotionProfile } from "./propulsion";
import { DreamGlowRenderer } from "./dreamGlowRenderer";
import { advanceRenderDeadline } from "./visualPerformance";
import {
  createStarfieldPlan,
  describeStarfield,
  prepareStarfieldForCamera,
  STARFIELD_LIMITS,
  updateStarfield,
  visibleStarfieldPlan,
  twilightStarTransmission,
  type StarfieldStar,
} from "./starfield";
import { ScenePaintTextures } from "./scenePaintTextures";
import { nightPanoramaUrl, nightSkyCrop, nightSkyExposure, nightSkyPaintStrength } from "./nightSkyPaint";
import { drawFallbackCurtain } from "./fallbackAurora";
import { updateAuroraEngine } from "./auroraEngine";
import { skyCanopyColors, twilightWarmth } from "./skyAtmosphere";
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
  getCelestialProminence,
  getSkyVisibility,
  getSubsurfaceLifeProfile,
  nextViewLayer,
  stableSeed,
  VIEW_LAYERS,
  type ViewLayer,
} from "./viewModel";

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
  visualActive?: boolean;
  currentPhaseContentActive?: boolean;
};

type HudDisclosure = "plot" | "celestial" | "environment" | "contacts";
type HudDisclosureState = { identity: string; disclosure: HudDisclosure | null };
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

function Battlefield({ climate, time, clouds, precipitation, seaState, visibility, season, scenarioDate, observerLatitude, observerLongitude, storming, lightningCapable, windHeading, windSpeed, currentHeading, currentSpeed, waveHeading, region, regionId, fleet, airWing, lowSignatureFleet, lowSignatureAircraft, exerciseId, result, theme, contactVisibility, disclosedContacts, visualActive = true, currentPhaseContentActive = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const wildlifeReactRef = useRef<(memberId: string) => void>(() => {});
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const dreamGlowRef = useRef<DreamGlowRenderer | null>(null);
  const paintTexturesRef = useRef<ScenePaintTextures | null>(null);
  const rendererContextGeneration = useRef(0);
  const dreamGlowContextGeneration = useRef(0);
  const rendererContextLostHandler = useRef<((event: Event) => void) | null>(null);
  const rendererContextRestoredHandler = useRef<(() => void) | null>(null);
  const rendererUnavailable = useRef(false);
  const viewMemory = useRef<PlotViewMemory>({ views: {} });
  const framingArea = useRef<HTMLDivElement>(null);
  const fallbackScene = useRef<HTMLDivElement>(null);
  const plotCamera = useRef<{
    camera: THREE.PerspectiveCamera;
    navigation: ReturnType<typeof createPlotNavigation>;
  } | null>(null);
  const stillFrame = useRef<(() => void) | null>(null);
  const previousOptics = useRef<ViewLayer | null>(null);
  const updateWaterContacts = useRef<((layer: "surface" | "air") => void) | null>(null);
  const formationMotion = useRef<{ exerciseId: number; state: FormationMotionState } | null>(null);
  const presentationElapsed = useRef(0);
  const [viewLayer, setViewLayer] = useState<ViewLayer>("surface");
  const activeLayer = useRef<ViewLayer>("surface");
  // Explicit selections start a new preset. Zoom keeps one navigation controller
  // even when the destination needs a different underwater or celestial scene.
  const [viewRequest, setViewRequest] = useState<{ layer: ViewLayer }>({ layer: "surface" });
  const opticsLayer = viewLayer === "air" ? "surface" : viewLayer;
  const [viewTelemetry, setViewTelemetry] = useState({ heading: 0, elevation: 0, direction: "N", distance: 0 });
  const [keyboardTelemetry, setKeyboardTelemetry] = useState("");
  const plotMenuButton = useRef<HTMLButtonElement>(null);
  const [plotMenuOpen, setPlotMenuOpen] = useState(false);
  const [hudDisclosureState, setHudDisclosureState] = useState<HudDisclosureState>({ identity: "", disclosure: null });
  const [wildlifeReaction, setWildlifeReaction] = useState({ memberId: "", message: "", nonce: 0 });
  const [starfieldSeed] = useState(() => {
    const entropy = new Uint32Array(1);
    if (typeof globalThis.crypto?.getRandomValues === "function") globalThis.crypto.getRandomValues(entropy);
    else entropy[0] = Math.floor(Math.random() * 0xffffffff);
    return stableSeed(exerciseId, region, climate, entropy[0]);
  });
  const reducedMotion = usePrefersReducedMotion();
  const {
    fleet: displayedFleet, airWing: displayedAirWing,
    lowSignatureFleet: displayedLowSignatureFleet, lowSignatureAircraft: displayedLowSignatureAircraft,
  } = useDebouncedVisualRoster({ fleet, airWing, lowSignatureFleet, lowSignatureAircraft });
  const formationPlan = useMemo(() => createFormationPlan(displayedFleet, displayedAirWing), [displayedFleet, displayedAirWing]);
  const focusSubject = viewLayer === "subsurface" && formationPlan.some(unit => unit.domain === "subsurface")
    ? "submarine" : formationPlan.some(unit => unit.domain === "surface") ? "ship" : null;
  const fallbackFleet = formationPlan.filter((unit) => unit.domain !== "air" && viewLayer !== "stars" && (viewLayer !== "subsurface" || unit.domain === "subsurface"));
  const fallbackAircraft = formationPlan.filter((unit) => unit.domain === "air" && viewLayer !== "subsurface" && viewLayer !== "stars");
  const vesselCount = useMemo(() => Object.values(displayedFleet).reduce((sum, count) => sum + count, 0), [displayedFleet]);
  const aircraftCount = useMemo(() => Object.values(displayedAirWing).reduce((sum, count) => sum + count, 0), [displayedAirWing]);
  const celestial = useMemo(() => getCelestialState(scenarioDate, time, observerLatitude, observerLongitude), [scenarioDate, time, observerLatitude, observerLongitude]);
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
    seed: starfieldSeed,
    theme,
    placements: starPlacements,
    visibleCount: STARFIELD_LIMITS.fieldStars,
  }), [starPlacements, starfieldSeed, theme]);
  const starfieldPlan = useMemo(() => visibleStarfieldPlan(completeStarfieldPlan, {
    viewLayer: opticsLayer,
    time,
    clouds,
    precipitation,
    visibility,
    seaState,
    maximumVisible: skyVisibility.starCount,
    subsurfaceOptics,
  }), [clouds, completeStarfieldPlan, precipitation, seaState, skyVisibility.starCount, subsurfaceOptics, time, opticsLayer, visibility]);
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
  const lifeProfile = useMemo(() => getSubsurfaceLifeProfile(climate, region, exerciseId), [climate, region, exerciseId]);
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
  const visibleWildlife = useMemo(() => wildlifeForView(wildlifePlan, viewLayer), [viewLayer, wildlifePlan]);
  const wildlifeDescription = useMemo(() => describeWildlifeForView(wildlifePlan, viewLayer), [viewLayer, wildlifePlan]);
  const reactToWildlife = (animal: VisibleWildlife) => {
    wildlifeReactRef.current(animal.id);
    setWildlifeReaction((current) => ({ memberId: animal.id, message: wildlifeReactionMessage(animal), nonce: current.nonce + 1 }));
  };
  const greetNextWildlife = () => {
    if (!visibleWildlife.length) return;
    const currentIndex = visibleWildlife.findIndex((animal) => animal.id === wildlifeReaction.memberId);
    reactToWildlife(visibleWildlife[(currentIndex + 1) % visibleWildlife.length]);
  };
  const fallbackStars = useMemo(() => sampleFallbackStars(starfieldPlan.stars), [starfieldPlan.stars]);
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
  const celestialProminence = useMemo(() => getCelestialProminence({
    body: activeBodyKind,
    viewLayer: opticsLayer,
    supportedAircraftCount: aircraftCount,
    aboveHorizon: activeBody.aboveHorizon,
    subsurfaceTransmission: subsurfaceOptics.activeBodyVisible,
  }), [activeBody.aboveHorizon, activeBodyKind, aircraftCount, subsurfaceOptics.activeBodyVisible, opticsLayer]);
  const activeBodyBrightness = activeBodyKind === "moon" ? celestial.moon.illumination : 1;
  const celestialReflectionVisible = activeBody.aboveHorizon
    && activeBodyBrightness >= 0.002
    && (viewLayer === "surface" || viewLayer === "air" || viewLayer === "sky");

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

  const reportLayer = useCallback((next: ViewLayer) => {
    activeLayer.current = next;
    if (next === "air" || next === "surface") updateWaterContacts.current?.(next);
    setViewLayer(next);
    const count = contactsForView(contactPlan, next).length;
    setKeyboardTelemetry(`View layer changed to ${next}. ${describeContactState(contactDomainForView(next), count)}`);
  }, [contactPlan]);

  const chooseLayer = useCallback((next: ViewLayer) => {
    setPlotMenuOpen(false);
    setHudDisclosureState({ identity: "", disclosure: null });
    host.current?.focus({ preventScroll: true });
    if (next === activeLayer.current) return;
    reportLayer(next);
    setViewRequest({ layer: next });
  }, [reportLayer, setPlotMenuOpen, setHudDisclosureState, setViewRequest]);

  useEffect(() => {
    const container = host.current;
    const fallback = fallbackScene.current;
    if (!visualActive || !container || !fallback || !framingArea.current) return;
    const previousFormation = formationMotion.current?.exerciseId === exerciseId ? formationMotion.current.state : undefined;
    const motionState = reconcileFormationMotion(previousFormation, formationPlan, presentationElapsed.current, reducedMotion);
    formationMotion.current = { exerciseId, state: motionState };
    const camera = createPlotCamera(container.clientWidth, container.clientHeight);
    const navigation = createPlotNavigation({ container, framingArea: framingArea.current, fallback, camera,
      layer: viewRequest.layer, zoomLayer: activeLayer.current, motion: motionState, memory: viewMemory.current, reduced: reducedMotion,
      onZoomLayer: reportLayer, onLayerStep: direction => chooseLayer(nextViewLayer(activeLayer.current, direction)),
      elapsed: () => presentationElapsed.current, onStillFrame: () => stillFrame.current?.(), onKey: setKeyboardTelemetry,
      onTelemetry: next => setViewTelemetry(current => current.heading === next.heading
        && current.elevation === next.elevation && current.distance === next.distance ? current : next),
    });
    plotCamera.current = { camera, navigation };
    return () => {
      navigation.dispose();
      plotCamera.current = null;
    };
  }, [exerciseId, formationPlan, reducedMotion, viewRequest, visualActive, chooseLayer, reportLayer]);

  useEffect(() => {
    plotCamera.current?.navigation.refreshFallback();
  }, [viewLayer]);

  useEffect(() => {
    if (!visualActive || !plotCamera.current || !formationMotion.current || !host.current || !fallbackScene.current || !celestial || !activeBody) return;
    const container = host.current;
    const fallback = fallbackScene.current;
    const { camera, navigation } = plotCamera.current;
    const motionState = formationMotion.current.state;
    const viewLayer = opticsLayer;
    const colors = BATTLEFIELD_PALETTES[theme][time];
    let lastPresentationFrame: number | null = null;
    const scene = new THREE.Scene();
    const sceneColor = viewLayer === "stars"
      ? (theme === "dark" ? 0x292b4b : 0x515878)
      : viewLayer === "subsurface"
        ? (theme === "dark" ? 0x102b38 : 0x315c68)
        : colors[0];
    scene.background = new THREE.Color(sceneColor);
    scene.fog = viewLayer === "stars"
      ? null
      : new THREE.FogExp2(sceneColor, viewLayer === "subsurface" ? 0.052 : atmospherePlan.fog.horizonDensity);

    let renderReducedFrame = () => {};
    if (rendererUnavailable.current) return;
    let renderer = rendererRef.current;
    if (!renderer) {
      const renderCanvas = document.createElement("canvas");
      // WebKit cannot copy an opaque RGB drawing buffer into the RGBA glow
      // snapshot. Keep RGBA storage; the scene background still paints alpha 1.
      const renderingContext = renderCanvas.getContext("webgl2", { antialias: true, alpha: true });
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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
      renderer.shadowMap.enabled = false;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.tabIndex = -1;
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
      renderer.domElement.addEventListener("webglcontextlost", trackLostContext);
      renderer.domElement.addEventListener("webglcontextrestored", trackRestoredContext);
      rendererContextLostHandler.current = trackLostContext;
      rendererContextRestoredHandler.current = trackRestoredContext;
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;
    }
    const renderSize = renderer.getSize(new THREE.Vector2());
    if (renderSize.x !== container.clientWidth || renderSize.y !== container.clientHeight) {
      renderer.setSize(container.clientWidth, container.clientHeight);
    }
    let contextLost = renderer.getContext().isContextLost();
    let renderAfterContextRestore = () => {};
    const markContextUnavailable = () => {
      lastPresentationFrame = null;
      contextLost = true;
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
    const crossingLayers = previousOptics.current !== null && previousOptics.current !== viewLayer;
    previousOptics.current = viewLayer;
    if (contextLost || !crossingLayers || container.dataset.webgl !== "ready") {
      setDatasetIfChanged(container, "webgl", contextLost ? "unavailable" : "initializing");
    }

    navigation.connect(contextLost ? fallback : renderer.domElement);

    const hemi = new THREE.HemisphereLight(
      viewLayer === "stars" ? 0x9c98c8 : viewLayer === "subsurface" ? 0x4d8190 : colors[1],
      viewLayer === "subsurface" ? 0x071722 : time === "night" ? 0x17202e : 0xd7e0d8,
      viewLayer === "stars" ? 0.72 : viewLayer === "subsurface" ? 1.35 : time === "night" ? 1.05 : 2.1,
    );
    scene.add(hemi);
    const sunVectorData = horizontalVector(celestial.sun.azimuth, celestial.sun.altitude);
    const sunAirDirection = new THREE.Vector3(sunVectorData.x, sunVectorData.y, sunVectorData.z).normalize();
    const refractedSunData = viewLayer === "subsurface" ? refractSkyDirection(sunVectorData) : null;
    const sunDirection = refractedSunData
      ? new THREE.Vector3(refractedSunData.x, refractedSunData.y, refractedSunData.z).normalize()
      : sunAirDirection;
    const sunLight = new THREE.DirectionalLight(time === "dusk" || time === "dawn" ? 0xffd7ba : 0xeaf6f4, time === "night" ? 0.4 : 2.2);
    sunLight.position.copy(sunAirDirection).multiplyScalar(60);
    sunLight.castShadow = false;
    if (viewLayer !== "subsurface" && viewLayer !== "stars") scene.add(sunLight);

    let sunDisk: THREE.Group | null = null;
    if (activeBodyKind === "sun" && celestialProminence.renderInScene) {
      sunDisk = createLowPolySun(time, celestialProminence, false);
      scene.add(sunDisk);
    }

    const moonVectorData = horizontalVector(celestial.moon.azimuth, celestial.moon.altitude);
    const moonAirDirection = new THREE.Vector3(moonVectorData.x, moonVectorData.y, moonVectorData.z).normalize();
    const refractedMoonData = viewLayer === "subsurface" ? refractSkyDirection(moonVectorData) : null;
    const moonDirection = refractedMoonData
      ? new THREE.Vector3(refractedMoonData.x, refractedMoonData.y, refractedMoonData.z).normalize()
      : moonAirDirection;
    let moonDisk: THREE.Group | null = null;
    if (activeBodyKind === "moon" && celestialProminence.renderInScene) {
      moonDisk = createLowPolyMoon(moonAirDirection, sunAirDirection, theme, celestialProminence, false);
      scene.add(moonDisk);
    }

    if (celestialReflectionVisible) {
      scene.add(createCelestialWaterReflection(
        activeBodyKind,
        time,
        theme,
        activeBodyKind === "sun" ? sunAirDirection : moonAirDirection,
        activeBodyBrightness,
      ));
    }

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
      wildlife,
      ships,
      aircraft,
      atmosphere,
      starfield,
    } = buildSceneContents({
      solarDirection: sunAirDirection,
      paintTextures: paintTexturesRef.current ??= new ScenePaintTextures(),
      onPaintReady: () => renderReducedFrame(),
      scene,
      colors,
      theme,
      viewLayer,
      starfieldPlan,
      contactPlan,
      wavePlan,
      auroraPlan,
      atmospherePlan,
      time,
      climate,
      region,
      exerciseId,
      lifeProfile,
      wildlifePlan,
      displayedFleet,
      displayedAirWing,
      formationPlan,
      result,
    });
    updateWaterContacts.current = setAboveWaterView;
    if (activeLayer.current === "surface" || activeLayer.current === "air") setAboveWaterView(activeLayer.current);
    // These arrays contain only entities already authorized for this view.
    // Include both articulated wildlife and vague/schooling underwater forms.
    [...seaCreatures, ...wildlife].forEach((creature, index) => {
      attachDreamEmission(creature, createDreamEmissionProfile(
        stableSeed(exerciseId, regionId, String(creature.userData.memberId ?? index), "creature-glow"), time, "creature",
      ));
    });
    const dreamSubjects = [...ships, ...aircraft, ...seaCreatures, ...wildlife];
    const formationSubjects = [...ships, ...aircraft];
    const formationEffects = createFormationEffects(scene, formationSubjects.map((group) => {
      const unit = group.userData.formationUnit as FormationUnit;
      return { key: unit.key, type: unit.type, domain: unit.domain, group };
    }), { waterVisible: water.visible, surfaceWakeOpacity: 0.2 + wavePlan.whitecapFraction * 0.24,
      sampleSurfaceHeight: (x, z, elapsed) => sampleWaveField(wavePlan, x, -z, elapsed) });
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
    const wildlifeRaycaster = new THREE.Raycaster();
    const wildlifePointer = new THREE.Vector2();
    const pointerStart = { id: -1, x: 0, y: 0 };
    const pickWildlife = (clientX: number, clientY: number) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return null;
      wildlifePointer.set(
        (clientX - bounds.left) / bounds.width * 2 - 1,
        -((clientY - bounds.top) / bounds.height) * 2 + 1,
      );
      wildlifeRaycaster.setFromCamera(wildlifePointer, camera);
      const hit = wildlifeRaycaster.intersectObjects(wildlife, true)[0]?.object;
      let target: THREE.Object3D | null = hit ?? null;
      while (target && !target.userData.environmentalWildlife) target = target.parent;
      return target instanceof THREE.Group ? target : null;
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
    const onWildlifePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      pointerStart.id = event.pointerId;
      pointerStart.x = event.clientX;
      pointerStart.y = event.clientY;
    };
    const onWildlifePointerUp = (event: PointerEvent) => {
      if (event.pointerId !== pointerStart.id || Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 7) return;
      pointerStart.id = -1;
      const animal = pickWildlife(event.clientX, event.clientY);
      if (animal) {
        event.preventDefault();
        announceWildlifeReaction(animal);
      }
    };
    const onWildlifePointerMove = (event: PointerEvent) => {
      if (event.buttons) return;
      renderer.domElement.style.cursor = pickWildlife(event.clientX, event.clientY) ? "pointer" : "grab";
    };
    renderer.domElement.addEventListener("pointerdown", onWildlifePointerDown);
    renderer.domElement.addEventListener("pointerup", onWildlifePointerUp);
    renderer.domElement.addEventListener("pointermove", onWildlifePointerMove);
    let frame = 0;
    let nextFrameAt = 0;
    let lastNormalsAt = -Infinity;
    const foamMatrix = new THREE.Matrix4();
    const swell = wavePlan.components[0];
    const foamQuaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, Math.atan2(swell.directionY, swell.directionX) + Math.PI / 2));
    const foamPosition = new THREE.Vector3();
    const foamScale = new THREE.Vector3();
    const fogViewDirection = new THREE.Vector3();
    const waveBaseColor = new THREE.Color(colors[2]);
    const projectedFormationPoint = new THREE.Vector3();
    const formationSamples = new Map<string, FormationSample>();
    const renderFrame = (frameAt: number, force = false) => {
      if (contextLost) { lastPresentationFrame = null; return; }
      if (renderer.getContext().isContextLost()) {
        markContextUnavailable();
        return;
      }
      if (document.hidden || !container.clientWidth || !container.clientHeight) { lastPresentationFrame = null; return; }
      if (!reducedMotion && !force) {
        // Browser timestamps may be quantized to whole milliseconds. Keep the
        // 30 Hz phase instead of repeatedly turning 33 ms into a skipped frame.
        if (frameAt + 1 < nextFrameAt) return;
        nextFrameAt = advanceRenderDeadline(nextFrameAt, Math.max(frameAt, nextFrameAt), 30);
      }
      if (!reducedMotion && lastPresentationFrame !== null) presentationElapsed.current += Math.min(0.25, Math.max(0, frameAt - lastPresentationFrame) / 1000);
      lastPresentationFrame = reducedMotion ? null : frameAt;
      // Surface and Air share geometry and exchange disclosed contact markers in place.
      const displayedLayer = viewLayer === "surface" && activeLayer.current === "air" ? "air" : viewLayer;
      const elapsed = presentationElapsed.current;
      const motionTime = reducedMotion ? 0 : elapsed;
      let movingFormationCount = 0;
      for (const group of formationSubjects) {
        const unit = group.userData.formationUnit as FormationUnit;
        const sample = sampleFormationMotion(motionState.get(unit.key)!, elapsed, reducedMotion);
        formationSamples.set(unit.key, sample);
        if (sample.moving) movingFormationCount += 1;
        applyFormationPose(group, sample);
        setDreamEmissionMovement(group, sample.motionStrength);
      }
      setDatasetIfChanged(container, "formationUnits", String(formationSubjects.length));
      setDatasetIfChanged(container, "formationMoving", String(movingFormationCount));
      ships.forEach((ship, index) => {
        if (ship.userData.baseY >= 0 && water.visible) {
          const localY = -ship.position.z;
          const waveHeight = sampleWaveField(wavePlan, ship.position.x, localY, motionTime);
          const slope = sampleWaveSlope(wavePlan, ship.position.x, localY, motionTime);
          ship.position.y = ship.userData.baseY + waveHeight;
          ship.rotation.x = Math.atan(-slope.y) * 0.32;
          ship.rotation.z = Math.atan(slope.x) * 0.38;
        } else {
          ship.position.y = ship.userData.baseY + (reducedMotion ? 0 : Math.sin(elapsed * 0.72 + index) * 0.035);
        }
        const ring = ship.userData.ring as THREE.Mesh;
        if (ring) ring.scale.setScalar(reducedMotion ? 1 : 1 + Math.sin(elapsed * 1.5 + index) * 0.07);
      });
      aircraft.forEach((craft, index) => {
        const profile = formationMotionProfile((craft.userData.formationUnit as FormationUnit).type);
        const rotor = craft.userData.rotor as THREE.Mesh | undefined;
        // Heading, pitch and bank come from the flight path. Only hovering
        // rotorcraft receive small residual heave; fixed-wing never hovers.
        if (rotor) {
          craft.position.y = craft.userData.baseY + (reducedMotion ? 0 : Math.sin(elapsed * 0.82 + index) * 0.03);
          rotor.rotation.y = reducedMotion ? 0 : elapsed * 8.5 * profile.propulsorRate;
        }
      });
      updateFormationEffects(formationEffects, elapsed, reducedMotion, formationSamples);
      updateSeaLife(seaCreatures, elapsed, reducedMotion);
      updateWildlifeAvatars(wildlife, wavePlan, elapsed, reducedMotion);
      updateAtmosphere(atmosphere, atmospherePlan, elapsed, reducedMotion);
      updateDreamEmission(dreamSubjects, elapsed, reducedMotion);
      if (skyCanopy) skyCanopy.position.copy(camera.position);
      if (scene.fog instanceof THREE.FogExp2 && viewLayer !== "subsurface") {
        camera.getWorldDirection(fogViewDirection);
        const elevation = Math.asin(Math.max(-1, Math.min(1, fogViewDirection.y))) * 180 / Math.PI;
        scene.fog.density = fogDensityAtView(atmospherePlan, elevation, camera.position.y);
        setDatasetIfChanged(container, "fogDensity", scene.fog.density.toFixed(5));
      }
      if (underseaSilt) {
        underseaSilt.rotation.y = reducedMotion ? 0 : Math.sin(elapsed * 0.045) * 0.035;
        underseaSilt.position.x = reducedMotion ? 0 : Math.sin(elapsed * 0.08) * 0.12;
      }
      updateStarfield(starfield, elapsed, reducedMotion, camera.position);
      if (water.visible) {
        updateOceanSurface(waterGeometry, wavePlan, waveBaseColor, motionTime);
        crestClock.value = motionTime;
        for (const ship of ships) {
          const wake = ship.userData.wake as THREE.Mesh | undefined;
          if (wake) fitWakeToWater(wake, waterGeometry);
        }
        if (reducedMotion || elapsed - lastNormalsAt >= 0.45) {
          waterGeometry.computeVertexNormals();
          lastNormalsAt = elapsed;
        }
      }
      if (foamMesh) {
        const primary = wavePlan.components[0];
        const driftSpeed = primary.angularSpeed / Math.max(0.1, primary.frequency);
        wavePlan.foamPatches.forEach((patch, index) => {
          const travel = motionTime * driftSpeed + patch.phaseOffset * 0.31;
          const localX = ((patch.x + primary.directionX * travel + 42) % 84) - 42;
          const localY = ((patch.y + primary.directionY * travel + 42) % 84) - 42;
          const height = sampleWaveField(wavePlan, localX, localY, motionTime) + 0.035;
          foamPosition.set(localX, height, -localY);
          foamScale.set(patch.scale * (1.3 + wavePlan.whitecapFraction), patch.scale * 0.42, 1);
          foamMatrix.compose(foamPosition, foamQuaternion, foamScale);
          foamMesh.setMatrixAt(index, foamMatrix);
        });
        foamMesh.instanceMatrix.needsUpdate = true;
      }
      updateAuroraEngine(auroraEngine, elapsed, reducedMotion);
      if (sunDisk) sunDisk.position.copy(camera.position).addScaledVector(sunDirection, celestialProminence.distance);
      if (moonDisk) moonDisk.position.copy(camera.position).addScaledVector(moonDirection, celestialProminence.distance);
      camera.updateMatrixWorld();
      let framedCount = 0;
      for (const group of formationSubjects) {
        if (!formationUnitForView(group.userData.formationUnit as FormationUnit, displayedLayer)) continue;
        projectedFormationPoint.copy(group.position).project(camera);
        if (Math.abs(projectedFormationPoint.x) <= 1 && Math.abs(projectedFormationPoint.y) <= 1
          && projectedFormationPoint.z >= -1 && projectedFormationPoint.z <= 1) framedCount += 1;
      }
      setDatasetIfChanged(container, "formationVisible", String(framedCount));
      prepareStarfieldForCamera(starfield, camera);
      dreamGlow.render(scene, camera, starfield?.root);
      if (renderer.getContext().isContextLost()) {
        markContextUnavailable();
        return;
      }
      setDatasetIfChanged(container, "dreamGlowProfile", dreamGlow.status);
      setDatasetIfChanged(container, "dreamGlowSources", String(dreamGlow.renderedSubjects));
      setDatasetIfChanged(container, "renderedLayer", displayedLayer);
      setDatasetIfChanged(container, "renderedTheme", theme);
      // This is deliberately last: CSS reveals the canvas and suppresses the
      // fallback only after the replacement frame completed successfully.
      setDatasetIfChanged(container, "webgl", "ready");
    };
    renderAfterContextRestore = () => {
      syncDreamGlowContext();
      renderFrame(performance.now(), true);
    };
    const onVisibilityChange = () => {
      lastPresentationFrame = null;
      if (!document.hidden && !contextLost && container.dataset.webgl !== "ready") {
        renderFrame(performance.now(), true);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    const animate = (frameAt: number) => {
      frame = requestAnimationFrame(animate);
      renderFrame(frameAt);
    };
    if (reducedMotion) {
      renderReducedFrame = () => renderFrame(0);
      stillFrame.current = renderReducedFrame;
      renderReducedFrame();
    } else {
      frame = requestAnimationFrame(animate);
    }

    let sizedWidth = container.clientWidth;
    let sizedHeight = container.clientHeight;
    const resize = () => {
      if (!container.clientWidth || !container.clientHeight) return;
      // ResizeObserver also delivers an initial, unchanged-size notification.
      // Reassigning canvas width/height here clears and reallocates its buffer.
      if (sizedWidth === container.clientWidth && sizedHeight === container.clientHeight) return;
      renderer.setSize(container.clientWidth, container.clientHeight);
      sizedWidth = container.clientWidth;
      sizedHeight = container.clientHeight;
      renderReducedFrame();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      stillFrame.current = null;
      updateWaterContacts.current = null;
      renderer.domElement.removeEventListener("pointerdown", onWildlifePointerDown);
      renderer.domElement.removeEventListener("pointerup", onWildlifePointerUp);
      renderer.domElement.removeEventListener("pointermove", onWildlifePointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", onWebGLContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onWebGLContextRestored);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.style.removeProperty("cursor");
      wildlifeReactRef.current = () => {};
      delete container.dataset.renderedLayer;
      delete container.dataset.renderedTheme;
      dreamGlow.clearSubjects();
      dreamSubjects.forEach(detachDreamEmission);
      delete container.dataset.dreamGlowProfile;
      delete container.dataset.dreamGlowSources;
      delete container.dataset.formationUnits;
      delete container.dataset.formationMoving;
      delete container.dataset.formationVisible;
      scene.traverse((object) => {
        // Instance matrices/colors belong to the mesh, not its geometry.
        // Release both star and foam buffers once when their scene leaves.
        if (object instanceof THREE.InstancedMesh) object.dispose();
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line || object instanceof THREE.LineSegments) {
          object.geometry?.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material?.dispose();
        }
      });
      renderer.renderLists.dispose();
    };
  }, [climate, time, region, regionId, displayedFleet, displayedAirWing, formationPlan, exerciseId, result, theme, opticsLayer, viewRequest, celestial, activeBody, activeBodyKind, activeBodyBrightness, celestialProminence, celestialReflectionVisible, reducedMotion, starfieldPlan, contactPlan, lifeProfile, wildlifePlan, wavePlan, auroraPlan, atmospherePlan, visualActive, chooseLayer, reportLayer]);

  useEffect(() => () => {
    const renderer = rendererRef.current;
    const container = host.current;
    dreamGlowRef.current?.dispose();
    dreamGlowRef.current = null;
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
  const nightPaint = nightSkyPaintStrength(time, viewLayer, starfieldPlan.nebulae.length, atmospherePlan.fog.horizonDensity, atmospherePlan.clouds.regime);
  const fallbackSkyColors = viewLayer !== "subsurface" && time !== "night"
    ? skyCanopyColors(SKY_CANOPY_COLORS[theme][time], theme, time, atmospherePlan.fog.horizonDensity)
      .map((color) => `#${color.toString(16).padStart(6, "0")}`)
    : null;

  return (
    <div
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
      data-starfield-seed={starfieldPlan.seed}
      data-starfield-stars={starfieldPlan.stars.length}
      data-starfield-near={starfieldPlan.counts.near}
      data-starfield-far={starfieldPlan.counts.far}
      data-starfield-still={starfieldPlan.counts.still}
      data-starfield-swirling={starfieldPlan.counts.swirling}
      data-starfield-field-stars={starfieldPlan.counts.field}
      data-starfield-nebula-stars={starfieldPlan.counts.nebula}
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
        {fallbackSkyColors && <div className="fallback-warm-sky" style={{
          background: `radial-gradient(ellipse at ${50 + 85 * Math.sin(fallbackSunAzimuth)}% 95%, rgba(255,195,138,${skyWarmth * (.14 + .18 * Math.max(0, Math.cos(fallbackSunAzimuth)))}), transparent 56%), linear-gradient(180deg, ${fallbackSkyColors[0]}, ${fallbackSkyColors[1]} 64%, ${fallbackSkyColors[2]})`,
        }} />}
        <div className="fallback-stars" style={{ opacity: twilightStarTransmission(viewLayer, time) }}>
          {nightPaint > 0 && <div className="fallback-night-wash" style={{ opacity: nightPaint * (theme === "light" ? .79 : .94), filter: `brightness(${nightSkyExposure(viewLayer, auroraVisibleInLayer) ** (1 / 2.2)})` }}>
            <div style={{ backgroundImage: `url(${nightPanoramaUrl})`, transform: nightSkyCrop(viewTelemetry.heading, viewTelemetry.elevation) }} />
          </div>}
          {fallbackStarNodes}
        </div>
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
        {fallbackFleet.map((unit) => (
          <i key={unit.key} data-unit-id={unit.key} className={`fallback-ship fallback-${unit.type} ship-${unit.role}`} style={{ left: `${50 + unit.position[0] * 3.8}%`, top: `${61 + unit.position[2] * 2.4}%`, transform: `translate(-50%, -50%) rotate(${-unit.heading}rad) scale(${unit.visualScale})` }}>
            <i className="wake-port" /><i className="wake-starboard" /><span className="hull" /><span className="deck" /><span className="bridge" />
          </i>
        ))}
        {fallbackAircraft.map((unit) => (
          <i key={unit.key} data-unit-id={unit.key} className={`fallback-aircraft ${ROTORCRAFT.includes(unit.type) ? "rotor" : "wing"}`} style={{ left: `${50 + unit.position[0] * 3.8}%`, top: `${49 - unit.position[1] * 3.6 + unit.position[2] * 1.1}%`, transform: `translate(-50%, -50%) rotate(${-unit.heading}rad) scale(${unit.visualScale})` }} />
        ))}
        <div className="fallback-sea-life">
          {Array.from({ length: lifeProfile.solitaryCount + lifeProfile.schoolCount }, (_, index) => <i className={index < lifeProfile.solitaryCount ? "solitary" : "schooling"} key={index} style={{ left: `${12 + ((index * 23) % 76)}%`, top: `${24 + ((index * 17) % 57)}%`, animationDelay: `${-(index % 9) * 0.7}s` }} />)}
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
          scenarioDate={scenarioDate}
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
            <span>{lifeProfile.solitaryCount} VAGUE FORMS · {lifeProfile.schoolCount ? `${lifeProfile.schoolCount} SMALL SCHOOLING FORMS` : "NO SCHOOL VISIBLE"} · {visibleWildlife.length ? `${visibleWildlife.length} RECOGNIZABLE ENVIRONMENTAL ANIMALS` : "NO RECOGNIZABLE WILDLIFE"}</span>
            <small>{lifeProfile.depthLabel} · wildlife is non-tactical scenery · {starfieldPlan.stars.length} brightness-qualified celestial points · {subsurfaceOptics.description}</small>
          </div>
        </details>
      )}
      <span id="battlefield-state-note" className="visually-hidden">
        {`Viewing ${viewLayer}. Heading ${viewTelemetry.heading} degrees ${viewTelemetry.direction}; elevation ${viewTelemetry.elevation} degrees. ${region}, ${climate}, ${season}, ${time}. Weather: ${storming ? "storming with " : ""}${precipitation === "none" ? cloudCoverPhrase(clouds) : `${atmospherePlan.precipitation.presentation} ${precipitation}`}. Wind travels toward ${windHeading} degrees at ${windSpeed} knots; current travels toward ${currentHeading} degrees at ${currentSpeed} knots; resulting waves travel toward ${wavePlan.travelHeading} degrees.${atmospherePlan.stormLight.visible ? " Static low-poly lightning geometry remains visible with localized, eased, non-flashing cloud-interior light." : ""}${time === "day" ? "" : " Visible selected vessels, submarines, aircraft, and creatures retain crisp native-color silhouettes; supported WebGL rendering spreads their own colors softly into nearby darkness. Decorative modulation is disabled with reduced motion."}${auroraVisibleInLayer ? " Aurora is visible and described separately." : ""}${viewLayer === "stars" ? ` Sky conditions: ${skyVisibility.clarity}. The complete crystalline canopy remains present in every Stars view.` : ""}${viewLayer === "subsurface" ? ` ${lifeProfile.solitaryCount} vague solitary environmental forms and ${lifeProfile.schoolCount} small schooling forms appear at ${lifeProfile.depthLabel}.` : ""}`}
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
      {(starfieldPlan.stars.length > 0 || starfieldPlan.nebulae.length > 0) && <span id="starfield-visual-note" className="visually-hidden">{starfieldDescription}{nightPaint > 0 && " An indigo rift divides a painted river of periwinkle, rose and pale gold behind the stars."}</span>}
    </div>
  );
}

export default memo(Battlefield);
