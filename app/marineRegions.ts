import { deriveScenarioEnvironment } from "./gameModel";

// Display order in Sea Trials. Use the campaign's environment lookup so
// regional IDs and observer coordinates always come from the game model.
const habitats = [
  ["Pelagic Island Arc", "ocean"],
  ["Western Tropical Passage", "ocean"],
  ["Equatorial Convergence Gate", "ocean"],
  ["Temperate Strait Network", "ocean"],
  ["Boreal Ice Gate", "arctic"],
  ["Polar Archipelago Reach", "arctic"],
  ["Southern Ice Margin", "antarctic"],
  ["Austral Research Corridor", "antarctic"],
] as const;

export const marineRegions = habitats.map(([name, climate]) => {
  const { regionId, observerLatitude, observerLongitude } = deriveScenarioEnvironment({
    id: 3, region: name + " · fictional sector", climate,
  });
  return { id: regionId, name, climate, latitude: observerLatitude, longitude: observerLongitude };
});
