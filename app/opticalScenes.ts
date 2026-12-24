import * as THREE from "three";
import {stellarLight} from "./orbitRadiance";
import {navigationLight,wanderingPlanets} from "./planetLights";
import { BATTLEFIELD_PALETTES, stageSceneContents, createLowPolyMoon, createLowPolySun } from "./battlefieldScene";
import { horizontalVector, type getCelestialState } from "./celestial";
import { getCelestialProminence, stableSeed, type ViewLayer } from "./viewModel";
import { refractSkyDirection, sampleWaveField, type createSubsurfaceOpticsPlan } from "./environmentVisuals";
import { visibleStarfieldPlan } from "./starfield";
import { outerIslands } from "./coast";
import { addExtremeSea, type SeaEvent } from "./extremeSea";
import { streamOceanHeights, surgeAt } from "./oceanMotion";
import { uniformWeather } from "./watchBehavior";
import { createDeckWatch } from "./deckWatch";
import { wakeSurfaces } from "./vesselWash";
import { createShipBoats, boatSurfaceHeight } from "./shipBoats";
import { attachDreamEmission, createDreamEmissionProfile, detachDreamEmission } from "./dreamEmission";
import { createFormationEffects } from "./formationEffects";
import type { FormationUnit } from "./formation";
import type { ScenePaintTextures } from "./scenePaintTextures";

type Contents = Parameters<typeof stageSceneContents>[0];
type Sight = Omit<Parameters<typeof visibleStarfieldPlan>[1], "viewLayer">;
type Layer = Exclude<ViewLayer,"air">;
export type OpticalSettings = Omit<Contents, "scene"|"colors"|"viewLayer"|"paintTextures"|"onPaintReady"|"starfieldPlan"|"solarDirection"|"lunarDirection"|"waterLight"> & {
  sight: Sight;
  completeStarfieldPlan: Contents["starfieldPlan"];
  starfieldSeed: number;
  season: string;
  windHeading: number;
  windSpeed: number;
  seaState: number;
  extreme: SeaEvent|null;
  live: boolean;
  trials: boolean;
  storming: boolean;
  regionId: string;
  reducedMotion: boolean;
  celestial: ReturnType<typeof getCelestialState>;
  aircraftCount: number;
  subsurfaceOptics: ReturnType<typeof createSubsurfaceOpticsPlan>;
};

export function opticalPlan(settings:OpticalSettings, viewLayer:Layer) {
  const {time, celestial, aircraftCount, subsurfaceOptics, completeStarfieldPlan, sight} = settings;
  const activeBodyKind = time === "night" ? "moon" : "sun";
  const activeBody = celestial[activeBodyKind];
  const activeBodyBrightness = activeBodyKind === "moon" ? celestial.moon.illumination : 1;
  const celestialProminence = getCelestialProminence({
    body: activeBodyKind, viewLayer, supportedAircraftCount: aircraftCount,
    aboveHorizon: activeBody.aboveHorizon, subsurfaceTransmission: subsurfaceOptics.activeBodyVisible,
  });
  const celestialReflectionVisible = activeBody.aboveHorizon && activeBodyBrightness >= 0.002
    && (viewLayer === "surface" || viewLayer === "sky");
  const starfieldPlan = visibleStarfieldPlan(completeStarfieldPlan, {...sight,viewLayer});
  return {activeBodyKind,activeBody,activeBodyBrightness,celestialProminence,celestialReflectionVisible,starfieldPlan};
}

// Geometry, materials and GPU programs belong to one voyage and weather
// revision. Only the active view owns input, the display clock and a camera.
export function* stageOptics(settings:OpticalSettings, viewLayer:Layer, paintTextures:ScenePaintTextures,
  scene:THREE.Scene, plan=opticalPlan(settings,viewLayer)) {
  const {starfieldSeed,season,currentSpeed,windHeading,windSpeed,seaState,extreme,live,painting,skyRenderer,skySeed,
    trials,storming,climate,time,region,regionId,displayedFleet,displayedAirWing,formationPlan,exerciseId,result,theme,
    celestial,subsurfaceOptics,reducedMotion,contactPlan,lifeProfile,wildlifePlan,wavePlan,auroraPlan,atmospherePlan}=settings;
  const {visibility,precipitation}=settings.sight;
  const {activeBodyKind,activeBody,activeBodyBrightness,celestialProminence,celestialReflectionVisible,starfieldPlan}=plan;
  const auroraVisibleInLayer = auroraPlan.visible && viewLayer !== "stars" && viewLayer !== "subsurface";
  const refresh = {paint: null as null|(()=>void)};
  const colors = BATTLEFIELD_PALETTES[theme][time];
  yield;
  const sceneColor = viewLayer === "stars"
    ? (theme === "dark" ? 0x292b4b : 0x515878)
    : viewLayer === "subsurface"
      ? (theme === "dark" ? 0x102b38 : 0x315c68)
      : colors[0];
  scene.background = new THREE.Color(sceneColor);
  scene.fog = viewLayer === "stars"
    ? null
    : new THREE.FogExp2(sceneColor, viewLayer === "subsurface" ? 0.052 : atmospherePlan.fog.horizonDensity);

  const hemi = new THREE.HemisphereLight(
    viewLayer === "stars" ? 0x9c98c8 : viewLayer === "subsurface" ? 0x4d8190 : colors[1],
    viewLayer === "subsurface" ? 0x071722 : time === "night" ? 0x17202e : 0xd7e0d8,
    viewLayer === "stars" ? 0.72 : viewLayer === "subsurface" ? 1.35 : time === "night" ? 1.13 : time === "day" ? 1.70 : 1.45,
  );
  scene.add(hemi);
  const sunVectorData = horizontalVector(celestial.sun.azimuth, celestial.sun.altitude);
  const sunAirDirection = new THREE.Vector3(sunVectorData.x, sunVectorData.y, sunVectorData.z).normalize();
  const refractedSunData = viewLayer === "subsurface" ? refractSkyDirection(sunVectorData) : null;
  const sunDirection = refractedSunData
    ? new THREE.Vector3(refractedSunData.x, refractedSunData.y, refractedSunData.z).normalize()
    : sunAirDirection;
  const golden = time === "dusk" || time === "dawn";
  const sunLight = new THREE.DirectionalLight(golden ? 0xffc189 : time==="night" ? 0xaecaff : 0xfff5dc, time === "night" ? .12+1.05*activeBodyBrightness : storming ? 1.1 : golden ? 3.2 : 2.5);
  if (golden && viewLayer === "surface") {
    hemi.groundColor.setHex(0x65525c);
  }
  sunLight.position.copy(sunAirDirection).multiplyScalar(60);
  if(settings.observation) sunLight.color.multiply(stellarLight(settings.observation.plan));
  sunLight.castShadow = false;
  if (viewLayer !== "subsurface" && viewLayer !== "stars") scene.add(sunLight);

  let sunDisk: THREE.Group | null = null;
  if (activeBodyKind === "sun" && celestialProminence.renderInScene) {
    sunDisk = createLowPolySun(time, celestialProminence, false, theme);
    scene.add(sunDisk);
  }

  const moonVectorData = horizontalVector(celestial.moon.azimuth, celestial.moon.altitude);
  const moonAirDirection = new THREE.Vector3(moonVectorData.x, moonVectorData.y, moonVectorData.z).normalize();
  const refractedMoonData = viewLayer === "subsurface" ? refractSkyDirection(moonVectorData) : null;
  const moonDirection = refractedMoonData
    ? new THREE.Vector3(refractedMoonData.x, refractedMoonData.y, refractedMoonData.z).normalize()
    : moonAirDirection;
  // The directional key casting the cool rim comes from the visible moon,
  // even if the sun is well beneath the observer's horizon.
  if (time==="night") {
    if(activeBody.aboveHorizon) sunLight.position.copy(moonAirDirection).multiplyScalar(60);
    else sunLight.intensity=0;
    if(auroraVisibleInLayer) hemi.color.lerp(new THREE.Color(0x4db4a3),.15*auroraPlan.intensity);
  }
  let moonDisk: THREE.Group | null = null;
  if (activeBodyKind === "moon" && celestialProminence.renderInScene) {
    moonDisk = createLowPolyMoon(moonAirDirection, sunAirDirection, theme, celestialProminence, false);
    scene.add(moonDisk);
  }

  // Render reflected light on the waves themselves. Below the waterline
  // only the existing weather-qualified refracted sightline admits a beam.
  const transmitted = viewLayer === "subsurface" && subsurfaceOptics.activeBodyVisible;
  const {
    skyCanopy,seekLight,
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
  } = yield* stageSceneContents({
    observation:settings.observation,painting, skyRenderer, skySeed, solarDirection: sunAirDirection, lunarDirection: moonAirDirection,
    waterLight: celestialReflectionVisible || transmitted ? {
      direction: activeBodyKind === "sun" ? sunDirection : moonDirection,
      brightness: activeBodyBrightness * (transmitted ? subsurfaceOptics.transmittance : 1),
    } : undefined,
    paintTextures,
    onPaintReady: () => refresh.paint?.(),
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
    lifeProfile, currentSpeed,
    wildlifePlan,
    displayedFleet,
    displayedAirWing,
    formationPlan,
    result,
  });
  const observation=settings.observation;
  const transmission=viewLayer==="stars"?1:time==="night"?.62:time==="day"?.06:.28;
  const seekPlanets=observation && starfield?.starBatches.length && viewLayer!=="subsurface"
    ?wanderingPlanets(observation,starfield.root,transmission):null;
  const seekNavigation=observation && viewLayer!=="subsurface"?
    navigationLight(observation,time==="night",moonDisk??sunDisk,sunLight,sunAirDirection,moonAirDirection):null;
  function seekSky(seconds:number){
    seekLight(seconds);
    seekNavigation?.(seconds);
    seekPlanets?.(seconds);
    if(observation && starfield && viewLayer!=="subsurface"){
      const {frame}=observation;
      for(const batch of starfield.starBatches)batch.mesh.quaternion.setFromAxisAngle(frame.y,-seconds*frame.observer.rate);
    }
  }
  seekSky(0);
  if (viewLayer === "surface" && (trials || climate !== "ocean" || regionId !== "equatorial-convergence")) {
    scene.add(outerIslands(regionId, time, sunAirDirection, climate !== "ocean", storming));
  }
  yield;
  const surge = extreme==="tsunami";
  const oceanEvent = extreme && viewLayer!=="stars" && viewLayer!=="subsurface" ? addExtremeSea(scene,extreme) : null;
  if (surge) {
    waterGeometry.setAttribute("surge",new THREE.BufferAttribute(new Float32Array(waterGeometry.getAttribute("position").count),1).setUsage(THREE.DynamicDrawUsage));
    const film=water.material as THREE.MeshStandardMaterial & {defines:Record<string,number>};
    film.defines={...film.defines,SEA_SURGE:1};
  }
  // Fit a single filtered depth pass to the formation, not the sky or sea.
  // Exclude translucent effects and the sky-only and deep-water views.
  const shadows = viewLayer === "surface" && time !== "night" && sunAirDirection.y > 0 && ships.length > 0 && !storming;
  if (shadows) {
    const single = ships.length === 1;
    const span = single ? 3.1 : 15;
    const size = single || window.matchMedia("(pointer:coarse)").matches ? 1024 : 2048;
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(size, size);
    sunLight.shadow.bias = -.00007;
    sunLight.shadow.normalBias = single ? .004 : .012;
    Object.assign(sunLight.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 20, far: 92 });
    sunLight.shadow.camera.updateProjectionMatrix();
    scene.add(sunLight.target);
    for (const ship of ships) ship.traverse(part => {
      if (part instanceof THREE.Mesh && part.material instanceof THREE.MeshStandardMaterial && !part.material.transparent) {
        part.castShadow = true;
        part.receiveShadow = true;
      }
    });
  }
  // These arrays contain only entities already authorized for this view.
  // School lighting is baked into the instanced fish shader.
  wildlife.forEach((creature, index) => {
    attachDreamEmission(creature, createDreamEmissionProfile(
      stableSeed(exerciseId, regionId, String(creature.userData.memberId ?? index), "creature-glow"), time, "creature",
    ));
  });
  const dreamSubjects = [...ships, ...aircraft, ...wildlife];
  const formationSubjects = [...ships, ...aircraft];
  if (live) for (const ship of ships) {
    const unit=ship.userData.formationUnit as FormationUnit;
    // A flat pennant identifies the player's team separately from navigation lamps.
    const pennant = new THREE.Mesh(new THREE.ConeGeometry(.25,.36,4),
      new THREE.MeshBasicMaterial({color:unit.ordinal===0?0x71e5ff:0xffb445, fog:false}));
    pennant.rotation.z=Math.PI;
    pennant.position.set(0,1.64,0);
    ship.add(pennant);
  }
  const surgeClock={value:0};
  const formationEffects = createFormationEffects(scene, formationSubjects.map((group) => {
    const unit = group.userData.formationUnit as FormationUnit;
    return { key: unit.key, type: unit.type, domain: unit.domain, group };
  }), { waterVisible: water.visible, navigationLights: time!=="day" || storming || precipitation!=="none" || visibility<=6, surfaceWakeOpacity: 0.2 + wavePlan.whitecapFraction * 0.24,
    wakePlan: wavePlan, wakeSurge: surge ? () => surgeClock.value : undefined,
    sampleSurfaceHeight: (x, z, elapsed) => sampleWaveField(wavePlan, x, -z, elapsed) + (surge?surgeAt(x,-z,surgeClock.value):0) });
  // A batch samples a single displacement texture, even across different
  // hull classes. Only independent CPU wakes need individual intersections.
  const wakes:THREE.Mesh[]=[];
  const surfaces=new Set();
  for(const ship of ships) {
    const wake=ship.userData.wake as THREE.Mesh|undefined;
    if(!wake)continue;
    const shared=wakeSurfaces.get(wake);
    if(shared && surfaces.has(shared))continue;
    if(shared)surfaces.add(shared);
    wakes.push(wake);
  }
  const surfaceHeight=boatSurfaceHeight(waterGeometry);
  const boats=createShipBoats(scene,ships,surfaceHeight);
  const weather=uniformWeather(climate,time,season,precipitation,storming||!!extreme,windSpeed);
  const watch=createDeckWatch(scene,ships,boats,{
    seed:stableSeed(starfieldSeed,exerciseId,"shipmates"), weather, wind:windSpeed,
    windHeading,seaState,result,reduced:reducedMotion,
  });
  const moveOcean=water.visible
    ? streamOceanHeights(water, wavePlan, new THREE.Color(colors[2]), viewLayer==="subsurface")
    : null;
  function dispose(){
    refresh.paint=null;
    formationEffects.dispose();
    dreamSubjects.forEach(detachDreamEmission);
    releaseGraphics(scene);
    sunLight.dispose();
  }
  return {
    skyCanopy,seekLight:seekSky,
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
    refresh,surgeClock,dispose,
  };
}

export function releaseGraphics(scene:THREE.Scene) {
  const released=new Set<THREE.Material | THREE.BufferGeometry>();
  const release=(item:THREE.Material | THREE.BufferGeometry)=>{
    if(!released.has(item)){released.add(item);item.dispose();}
  };
  scene.traverse((object) => {
    // Instance matrices/colors belong to the mesh, not its geometry.
    // Release both star and foam buffers once when their scene leaves.
    if (object instanceof THREE.InstancedMesh) object.dispose();
    if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line || object instanceof THREE.LineSegments) {
      release(object.geometry);
      const material = object.material;
      if (Array.isArray(material)) material.forEach(release);
      else if(material) release(material);
    }
  });
}
