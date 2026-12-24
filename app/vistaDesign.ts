import { skyRandom } from "./skyRandom";
import { seededRandom, stableSeed } from "./viewModel";

// False-colour palettes for ambient space, young associations,
// reflected light, emission lines and the older stellar population.
// Geometry, extinction and the companion morphology have their own
// random streams so an ochre core need not imply a particular sky.
const constellations=[
  [0x14357b,0x469fff,0x31ffc7,0xff6e94,0xffdda7],
  [0x722045,0xee6fbc,0x877fff,0xff4837,0xffc16d],
  [0x0b5655,0x18b9e8,0xa2ffd1,0x68b5ff,0xfff2c1],
  [0x412559,0xab71f7,0xfb9eaf,0xff7a29,0xffefd9],
  [0x271d60,0x717bff,0x38f9ff,0xc553ff,0xbdfaff],
  [0x591961,0xb264ff,0x34eec8,0xff3979,0xffd29e],
  [0x12524e,0x5792dd,0x91ff96,0xff9568,0xffe7ae],
  [0x273361,0x8e7ff2,0x39e7ec,0xff718e,0xffb89a],
  [0x613129,0xf86ea3,0x73c1fd,0xff782e,0xffd06b],
  [0x0c456a,0x6455ec,0x3eeddb,0xffb153,0xf2d1fc],
  [0x1a2960,0x327dff,0x84d3ff,0xf557cf,0xffdeca],
  [0x442c5b,0x8d81f9,0x75f9aa,0xf26199,0xffda82],
] as const;

function companionDesign(seed:number){
  const random=seededRandom(stableSeed(seed,"companion"));
  const family=Math.floor(5*random());
  // Angular semi-major scale on the tangent plane. Ellipsoids remain
  // rounder, while a dust lane seen edge-on can be very thin.
  const scale=.065+.19*random();
  const ratio=family===0 ? .59+.39*random() : family===1 ? .09+.16*random() : .38+.61*random();
  const arms=family===3 ? 2 : 2+Math.floor(3*random());
  const bar=family===3 ? .21+.22*random() : 0;
  return {family,scale,ratio,arms,bar};
}

// One deterministic system per sky edition. Observer, zoom, theme, paint
// palette and lens never move a planet or change the disc profile.
export function vistaDesign(chartSeed:number, skySeed:number) {
  const seed=stableSeed("firmament",chartSeed,skySeed);
  const random=skyRandom(chartSeed,skySeed,"disc");
  const family=Math.floor(constellations.length*random());
  const depth=random();
  const spectrum=seededRandom(stableSeed(seed,"spectrum"));
  const [,blue,cool]=constellations[family];
  const [ink,,,warm,core]=constellations[Math.floor(spectrum()*constellations.length)];
  const hueShift=(spectrum()-.5)*.19;
  const inclination=Math.PI*(random()-.5);
  const thickness=.48+.65*depth+.42*random();
  const separation=.54+.95*depth;
  const winding=(random()<.5?-1:1)*(3.7+5.6*random());
  const companion=companionDesign(seed);
  return {seed,family,depth,ink,blue,cool,warm,core,inclination,winding,thickness,separation,companion,hueShift};
}
export type VistaDesign=ReturnType<typeof vistaDesign>;
