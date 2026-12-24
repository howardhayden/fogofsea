/**
 * Extended offline acceptance run. Use the same chart and sky streams as
 * Battlefield and audit the accepted samples independently of the renderer.
 * Example: node --import tsx scripts/verify-skies.mts
 */
import assert from "node:assert/strict";
import { stableSeed } from "../app/viewModel";
import { observeSystem,systemChart } from "../app/skySystem";
import { auditOrbit } from "../app/orbitAudit";
import { oceanConditions } from "../app/oceanClimate";
import { orbitStability } from "../app/orbitStability";
import { auditCloud,auditComplexes } from "../app/nebulaAudit";
import { molecularClouds } from "../app/nebulae";
import { galacticFrame } from "../app/galacticLight";

const systems=50_000, charts=10_000, integrations=512, periods=1024;
const primaryTuples=new Set<string>(), locations=new Set<string>(),counts=new Set<number>();
const planetCounts=new Set<number>(), moonCounts=new Set<number>();
const watches=["day","dawn","night","dusk"] as const;
let lower=Infinity,upper=-Infinity,totalClouds=0;
for(let voyage=1;voyage<=systems;voyage++){
  const chartSeed=stableSeed("chart",voyage,0),skySeed=stableSeed("sky",voyage,0);
  const chart=systemChart(chartSeed,skySeed);
  const {plan}=chart;
  const {primary,starMass,navigator,observer,siblings,moons}=plan;
  const tag="Voyage "+voyage+" · system "+chart.id;
  assert.deepEqual(auditOrbit(plan),[],tag);
  const climate=oceanConditions(plan);
  lower=Math.min(lower,climate.minimum);
  upper=Math.max(upper,climate.maximum);
  primaryTuples.add([primary.radius,starMass,navigator.axis,observer.axis].join("/"));
  planetCounts.add(siblings.length+1);
  moonCounts.add(moons.length+2);
  if(voyage<=charts){
    const observation=observeSystem(chart,"2026-06-18",watches[voyage%4],(voyage%179)-89,(voyage%359)-179);
    const rotation=observation.frame.skyRotation;
    const clouds=molecularClouds(chartSeed,skySeed,rotation);
    const {basis}=galacticFrame(chartSeed,skySeed,rotation);
    assert.deepEqual(auditComplexes(clouds,basis),[],tag);
    for(const c of clouds)assert.deepEqual(auditCloud(c),[],tag);
    totalClouds+=clouds.length;
    counts.add(clouds.length);
    locations.add(clouds[0].centre.toArray().join("/"));
  }
}
console.log({systems,distinctTuples:primaryTuples.size,planetCounts:[...planetCounts].sort(),
  moonCounts:[...moonCounts].sort(),thermalRangeKelvin:[lower,upper],
  charts,totalClouds,cloudCounts:[...counts].sort(),distinctFirstPositions:locations.size});
assert.equal(primaryTuples.size,systems);
assert.equal(locations.size,charts);
const rejected:number[]=[];
for(let i=0;i<integrations;i++){
  const voyage=1+Math.floor(i*systems/integrations);
  const chart=systemChart(stableSeed("chart",voyage,0),stableSeed("sky",voyage,0));
  if(orbitStability(chart.plan,periods).length)rejected.push(voyage);
}
console.log({integrations,periodsPerTimescale:periods,rejected});
assert.deepEqual(rejected,[]);
