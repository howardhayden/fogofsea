import * as THREE from "three";
import { flightDeck } from "./embarkation";
import type { FormationUnit } from "./formation";
import { sailorDepth, sailorGeometry, sailorMaterial, type SailorRole, type SailorTool, type SailorVariant } from "./sailorArt";
import { prepareSailorPaint } from "./sailorPaint";
import { deckForces, passageTime, respond, watchReaction, watchRoster, type WatchEnvironment, type WatchEvents } from "./watchBehavior";
import { watchMarks } from "./watchMarks";
import type { BoatSubject, DeckSubject } from "./shipBoats";

export const watchNames: Record<SailorRole, string> = {
  captain: "Captain", lookout: "Lookout", signal: "Flight director", engineer: "Engineer",
  deckhand: "Deckhand", medic: "Medic",
};
export type Duty = "bridge" | "sight" | "flight" | "boat" | "care" | "stores" | "plant";
const department:Record<SailorRole,Duty>={
  captain:"bridge", lookout:"sight", signal:"flight", engineer:"plant", deckhand:"stores", medic:"care",
};
export const departments:Record<Duty,string>={
  bridge:"Bridge",sight:"Lookouts",flight:"Flight deck",boat:"Boat handling",
  stores:"Stores and lines",plant:"Engineering",care:"Medical",
};
export type Station = {
  id: string; title: string; duty: Duty; tool?: SailorTool; view?: number;
  role: SailorRole; x: number; y: number; z: number; height: number;
  yaw: number; route: number; task: number;
};
function hullDesign(type: string) {
  const full = type === "fleet-aviation-ship";
  const flat = full || type === "short-deck-aviation-ship" || type === "uncrewed-aviation-ship";
  const dock = type === "expeditionary-aviation-dock";
  const support = type === "undersea-systems-tender" || type === "autonomous-mine-support-ship";
  const low = type === "stealth-littoral-corvette";
  // The display compresses long hulls. Use each class's design length
  // independently so the watch scales with the deck and stays fixed in zoom.
  const modelLength = flat || dock ? 3.75 : support ? 2.5 : 2.86;
  const lengthMetres = full ? 310 : flat ? 252 : dock ? 226 : support ? 121 : low ? 115 :
    type === "area-defense-destroyer" ? 167 : 148;
  return {full,flat,dock,support,low,modelLength,lengthMetres};
}

// Positions follow the deck polygons in maritimeArt. The captain has the
// conning platform, the lookout faces forward, and the parcel route stays on
// one uninterrupted passage. No patrol crosses a launch lane or the mast.
export function watchPlan(type: string): Station[] {
  const {full,flat,dock,support,low,modelLength,lengthMetres}=hullDesign(type);
  function post(role: SailorRole, x: number, y: number, z: number, stature: number, yaw: number, route = 0, task = 1): Station {
    const height = modelLength * stature / lengthMetres;
    return {role,x,y,z,height,yaw,route,task,id:role,title:watchNames[role],duty:department[role]};
  }
  const bridge = flat ? (full ? .19 : -.15) : dock ? .71 : support ? .4 : low ? .18 : .035;
  const deck = flat ? .296 : dock ? .239 : support ? .14 : low ? .067 : .115;
  const cabin = dock ? deck+.185 : deck;
  const commander = post("captain",bridge+.105,cabin+.3153,flat ? .457 : dock ? .174 : .142,1.79,-.94);
  const team = flat ? [
    commander, post("lookout",1.66,.2963,.107,1.77,-.49),
    post("signal",-1.132,.2963,.112,1.68,-.98,0,.38),
    post("engineer",1.073,.3033,.288,1.66,-1.13),
    post("deckhand",.683,.2963,.419,1.59,-.2,.743),
    post("medic",-1.917,.2963,.187,1.68,-.93,0,.6),
  ] : dock ? [
    commander, post("lookout",1.472,deck+.0003,.032,1.70,-.51),
    post("medic",1.09,cabin+.0003,.259,1.70,-.97),
    post("signal",-.427,deck+.0003,.325,1.66,-.93,0,.38),
    post("engineer",-1.284,deck+.0003,.204,1.63,-1.1),
    post("deckhand",.002,cabin+.0003,.292,1.59,-.2,.369),
  ] : support ? [
    commander, post("lookout",.918,deck+.0003,.024,1.70,-.54),
    post("signal",-.75,deck+.0003,.354,1.66,-.97,0,.38),
    post("engineer",-.241,deck+.0043,.299,1.63,-1.05),
    post("deckhand",.014,deck+.0003,.271,1.56,-.2,.64),
  ] : [
    commander, post("lookout",1.025,deck+.0483,.03,1.72,-.52),
    post("engineer",.635,deck+.0803,.046,1.59,-1.04),
    post("signal",-.666,deck+.0073,.219,1.68,-1.18,0,.38),
    post("deckhand",-.432,deck+.0003,.275,1.56,-.3,.765),
  ];
  // A post keeps its duty, equipment and route across watch rotations.
  function add(id:string, title:string, role:SailorRole, duty:Duty, x:number,y:number,z:number,
    yaw:number, tool?:SailorTool, route=0) {
    const station=post(role,x,y+.0003,z,role==="lookout"?1.72:role==="deckhand"?1.61:1.66,
      yaw,route,role==="signal"?.28:.85);
    team.push({...station,id,title,duty,tool});
  }
  const roof=cabin+.315;
  const offset=flat?.36:0;
  add("log","Log keeper","engineer","bridge",bridge+.153,roof,offset-.104,-1.06,"clipboard");
  add("wing","Bridge lookout","lookout","sight",bridge+.012,roof,offset-(flat?.108:dock?.19:.146),1.28);
  if (flat) {
    // Lift teams at the two deck tractors and the forward maintenance
    // station. The longitudinal service lane runs behind the landing strip.
    add("aft","Stern lookout","lookout","sight",-1.816,deck,.14,-2.08);
    add("relay","Signal relay","signal","flight",-1.59,deck,.152,-.75,"flags");
    add("tug","Tractor mechanic","engineer","flight",-1.417,deck+.007,.406,-2.87);
    add("tug-lamp","Lift inspector","engineer","flight",-1.07,deck+.007,.343,-1.19,"lantern");
    add("tally","Freight tally","engineer","stores",-.796,deck,.197,-.99,"clipboard");
    add("stow","Storekeeper","deckhand","stores",-.942,deck,.276,-.64,"supplies",.087);
    add("stern-line","Stern lines","deckhand","boat",-1.818,deck,.316,-.57,"rope",.242);
    add("davit","Davit watch","signal","boat",-.848,deck,.504,-1.6,"flags");
    add("rescue","Rescue party","medic","boat",-.777,deck,.494,-1.52);
    add("line","Boat lines","deckhand","boat",-.947,deck,.438,-1.73,"rope");
    add("runner","Flight supplies","deckhand","flight",-.972,deck,.128,-.55,"supplies",.452);
    add("hatch","Hatch inspection","engineer","plant",-.394,deck,.157,-.72,"lantern");
    add("assist","Assistant director","signal","flight",.62,deck,.114,-.95);
    add("forward","Forward lines","deckhand","stores",.444,deck,.160,-.69,"rope",.312);
    add("lift","Forward lift","engineer","plant",1.256,deck+.007,.214,-1.06,"lantern");
    add("bow-stores","Forward stores","deckhand","stores", .867,deck,.089,-.52,"supplies",.45);
    add("relief","First aid","medic","care",1.555,deck,.209,-.72);
    add("landing","Forward signal","signal","flight",1.718,deck,.166,-1.22,"flags");
    add("checks","Lift records","engineer","flight",1.015,deck+.007,.327,-1.05,"clipboard");
    add("bay","Hangar runner","deckhand","stores",-.664,deck,.097,-.63,undefined,.255);
  } else if (dock) {
    add("aft","Stern lookout","lookout","sight",-1.598,deck,.173,-2.39);
    add("relay","Signal relay","signal","flight",-1.123,deck,-.155,1.12,"flags");
    add("tug","Gantry crew","engineer","plant",-1.261,deck,-.212,1.07);
    add("tug-lamp","Sling inspection","engineer","plant",-1.26,deck,.114,-.73,"lantern");
    add("tally","Freight tally","engineer","stores",-.399,deck+.007,-.227,1.36,"clipboard");
    add("stow","Storekeeper","deckhand","stores",-.395,deck+.007,.157,-.81,"supplies");
    add("davit","Davit watch","signal","boat",-.923,deck,.359,-1.52,"flags");
    add("rescue","Rescue party","medic","boat",-.816,deck,.349,-1.63);
    add("line","Boat lines","deckhand","boat",-.96,deck,.319,-.96,"rope",.271);
    add("runner","Stores runner","deckhand","stores",.022,cabin,-.284,.71,"supplies",.325);
    add("assist","Forward survey","engineer","bridge",1.165,cabin,.065,-.43,"clipboard");
    add("hatch","Hatch inspection","engineer","plant",1.152,cabin,-.128,.72,"lantern");
    add("forward","Forward lines","deckhand","stores",1.441,deck,-.105,.82,"rope",.129);
    add("landing","Forward signal","signal","flight",1.476,deck,.177,-1.24,"flags");
    add("port","Port lookout","lookout","sight",1.031,cabin,-.248,.9);
  } else if (support) {
    add("tally","Cargo survey","engineer","stores",-.42,deck+.004,-.288,.97,"clipboard");
    add("stow","Storekeeper","deckhand","stores",-.16,deck,-.211,.34,"supplies",.308);
    add("line","Boat lines","deckhand","boat",-.582,deck,.354,-1.42,"rope",.132);
    add("davit","Davit watch","signal","boat",-.383,deck,.355,-1.07,"flags");
    add("relay","Signal relay","signal","flight",-.74,deck,-.349,1.65,"flags");
    add("hatch","Hatch inspection","engineer","plant",.64,deck,-.295,1.14,"lantern");
    add("relief","First aid","medic","care",.547,deck,-.289,1.31);
    add("runner","Cargo runner","deckhand","stores",.148,deck,-.274,1.09,undefined,.299);
    add("tug","Crane mechanic","engineer","plant",-.773,deck+.004,.302,-.62);
    add("aft","Stern lookout","lookout","sight",-.814,deck,-.344,2.48);
    add("forward","Forward lines","deckhand","stores",.846,deck,.115,-.54,"rope",.12);
  } else {
    add("davit","Davit watch","signal","boat",-.555,deck,.276,-1.24,"flags");
    add("line","Boat lines","deckhand","boat",-.474,deck,.279,-1.64,"rope");
    add("hatch","Hatch inspection","engineer","plant",.89,deck+.08,-.031,-2.86,"lantern");
    add("tally","Stores audit","engineer","stores",.562,deck+.048,.176,-1.33,"clipboard");
    add("runner","Port runner","deckhand","stores",-.497,deck,-.273,1.16,"supplies",.758);
    add("relay","Signal relay","signal","flight",-.676,deck+.007,-.218,1.08,"flags");
    add("relief","First aid","medic","care",.525,deck+.048,-.195,.98);
    add("forward","Forward lines","deckhand","stores",.595,deck+.048,-.169,1.13,"rope",.195);
    add("aft","Aft lookout","lookout","sight",-.581,deck,-.211,2.23);
    add("pump","Pump engineer","engineer","plant",.465,deck+.048,.189,-.91);
    add("bosun","Deck survey","engineer","boat",-.624,deck,.282,-1.28,"clipboard");
  }
  // Bearings are measured from ship +Z. Leave a corridor between the
  // sailor and the camera on a wide display and in the longer portrait shot.
  for(const s of team){
    if(s.id==="log") s.view=flat?.46:dock?.99:1.28;
    if(s.id==="lookout") s.view=dock?.58:support?.78:1.12;
    if(s.id==="hatch") s.view=flat?1.10:dock||support?undefined:-1.49;
    if(s.id==="tally" && flat) s.view=1.35;
    if(s.id==="stow") s.view=dock?-.01:flat?.45:undefined;
    if(s.id==="forward" && flat) s.view=.88;
  }
  return team;
}

// The same model metre applies on deck and aboard the launch. Physical
// stations are defined in boat coordinates, so a roll never separates a
// sailor from a footboard. Survey launches and the sealed pod are unmanned.
function launchPlan(boat: BoatSubject): Station[] {
  if (boat.kind!=="rescue" && boat.kind!=="landing") return [];
  const {modelLength,lengthMetres}=hullDesign(boat.unit.type);
  const metre=modelLength/(lengthMetres*boat.length);
  function post(role:SailorRole,x:number,y:number,z:number,m:number,yaw:number,task=1):Station {
    return {role,x,y,z,height:m*metre,yaw,route:0,task,id:role,title:watchNames[role],duty:"boat"};
  }
  return boat.kind==="rescue" ? [
    post("lookout",.302,.1428,.019,1.70,-.81),
    post("medic",-.304,.1193,.023,1.68,-1.42,.64),
  ] : [
    post("deckhand",.32,.1563,.035,1.59,-.97),
    post("engineer",-.085,.1563,.069,1.63,-1.34),
  ];
}

// The messenger stops at each end of the passage to turn with the parcel.
// The other watchkeepers stay planted while the vertex rig acts out the job.
export function walkStation(s: Station, time: number, out: {x: number; yaw: number; stride: number}) {
  out.x=s.x; out.yaw=s.yaw; out.stride=0;
  if (!s.route) return out;
  const half = s.route / (s.height * 2.35) + 1.4;
  const cycle = time % (half*2), back = cycle >= half;
  const age = cycle - (back ? half : 0);
  const t = Math.min(1,age/(half-1.4));
  const u = t*t*(3-2*t);
  out.x += s.route*(back ? 1-u : u);
  out.yaw = -Math.PI*(back ? 1 : 0) + (back ? 1 : -1)*Math.PI*THREE.MathUtils.smoothstep(age,half-1.28,half-.17);
  out.stride = 4*t*(1-t);
  return out;
}

type BatchPlan = {
  role:SailorRole; species:number; variant:SailorVariant; tool?:SailorTool; count:number;
  small:boolean; base:number; stream?:ReturnType<typeof watchBatch>;
};

// One stable slice per model, even when another species leaves the view.
// Every watch pose is affine. Store its four XYZ columns without the
// constant [0,0,0,1] row. The colour and shadow shaders restore that row
// exactly, as does Three's picking path through getMatrixAt.
class WatchMatrices extends THREE.InstancedBufferAttribute {
  readonly isInterleavedBufferAttribute=true;
  constructor(readonly data: THREE.InstancedInterleavedBuffer, readonly offset:number, count:number){
    super(data.array.subarray(offset,offset+count*12),12);
  }
}

function expandWatchPose(target:number[]|THREE.TypedArray, dst:number, source:THREE.TypedArray, src:number) {
  for(let c=0;c<4;c++) {
    target[dst++]=source[src++];
    target[dst++]=source[src++];
    target[dst++]=source[src++];
    target[dst++]=c===3?1:0;
  }
}

class WatchMesh extends THREE.InstancedMesh {
  override getMatrixAt(index:number,matrix:THREE.Matrix4) {
    expandWatchPose(matrix.elements,0,this.instanceMatrix.array,index*12);
  }
  override setMatrixAt(index:number,matrix:THREE.Matrix4) {
    const a=this.instanceMatrix.array;
    for(let c=0;c<4;c++)for(let row=0;row<3;row++)a[index*12+c*3+row]=matrix.elements[c*4+row];
  }
}

function watchStreams(capacity:number) {
  const buffer=(stride:number)=>new THREE.InstancedInterleavedBuffer(new Float32Array(capacity*stride),stride,1)
    .setUsage(THREE.DynamicDrawUsage);
  const matrices=buffer(12), cues=buffer(12);
  return {matrices,cues};
}
type WatchStreams=ReturnType<typeof watchStreams>;
function watchBatch(scene: THREE.Scene, plan:BatchPlan, weather:WatchEnvironment["weather"], material: THREE.Material, pool:WatchStreams) {
  const {role,count,small,species,variant,tool,base}=plan;
  const geometry = sailorGeometry(role, small, species, weather, tool, variant);
  // All roles and species at this distance share the same two VBOs.
  const {matrices,cues}=pool;
  geometry.setAttribute("crewMotion",new THREE.InterleavedBufferAttribute(cues,4,base*12));
  geometry.setAttribute("crewEmotion",new THREE.InterleavedBufferAttribute(cues,4,base*12+4));
  geometry.setAttribute("crewAction",new THREE.InterleavedBufferAttribute(cues,4,base*12+8));
  const mesh = new WatchMesh(geometry,material,0);
  mesh.instanceMatrix=new WatchMatrices(matrices,base*12,count);
  mesh.name = "watch-"+role+(small ? "-distant" : "");
  mesh.userData.species=species;
  mesh.userData.variant=variant;
  mesh.userData.dreamEmissionExcluded = true;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count=0;
  mesh.visible=false;
  mesh.frustumCulled=false;
  mesh.receiveShadow=true;
  mesh.castShadow=!small;
  if (!small) mesh.customDepthMaterial=sailorDepth(material);
  scene.add(mesh);
  return {mesh,pool,base,matrixRange:{start:base*12,count:0},cueRange:{start:base*12,count:0}};
}

// A few isolated visible posts upload just their own slots. For dense
// formations bridge small gaps between adjacent slices in one GL transfer.
function uploadWatch(pool:WatchStreams, plans:BatchPlan[]) {
  const {matrices,cues}=pool;
  const transforms=matrices.updateRanges, actions=cues.updateRanges;
  transforms.length=actions.length=0;
  let end=-Infinity;
  for(let j=0;j<plans.length;j++){
    const plan=plans[j], batch=plan.stream;
    if(!batch)continue;
    const count=batch.mesh.count;
    batch.mesh.visible=count>0;
    if(!count)continue;
    const gap=plan.base-end;
    end=plan.base+count;
    if(gap<=2) {
      transforms[transforms.length-1].count+=(gap+count)*12;
      actions[actions.length-1].count+=(gap+count)*12;
    } else {
      batch.matrixRange.count=count*12;
      batch.cueRange.count=count*12;
      transforms.push(batch.matrixRange);
      actions.push(batch.cueRange);
    }
  }
  if(!transforms.length)return;
  if(transforms.length===1 && transforms[0].count===matrices.array.length) transforms.length=actions.length=0;
  matrices.needsUpdate=cues.needsUpdate=true;
}

function upload(stream:THREE.InstancedBufferAttribute, count:number, range:{start:number;count:number}) {
  stream.clearUpdateRanges();
  if(count<stream.count) {
    range.count=count*stream.itemSize;
    stream.updateRanges.push(range);
  }
  stream.needsUpdate=true;
}

const calm:WatchEnvironment={seed:0,weather:"fair",wind:0,windHeading:0,seaState:1,result:null,reduced:false};
const shortest=(angle:number)=>Math.atan2(Math.sin(angle),Math.cos(angle));
export function createDeckWatch(scene: THREE.Scene, ships: THREE.Group[], boats?:{subjects: readonly BoatSubject[]},
  environment:WatchEnvironment=calm) {
  const clock={value:0};
  const launches=new Map(boats?.subjects.map(boat=>[boat.unit.key,boat]));
  const layouts=new Map<string,Station[]>();
  const crew=ships.flatMap(ship=>{
    const unit=ship.userData.formationUnit as FormationUnit;
    if (unit.domain!=="surface") return [];
    let stations=layouts.get(unit.type);
    if(!stations) layouts.set(unit.type,stations=watchPlan(unit.type));
    const boat=launches.get(unit.key);
    const frame={ship,unit,stations,boat,launch:null as BoatSubject|null,lastFlight:-Infinity,departedAt:-Infinity,inView:false};
    if(!boat) return [frame];
    const riders=launchPlan(boat);
    return riders.length ? [frame,{...frame,launch:boat,stations:riders}] : [frame];
  });
  type Frame = typeof crew[number];
  const plans=new Map<string,BatchPlan>();
  function assign(s:Station,{species,variant}:Seat["animal"],small:boolean) {
    const tool=small && s.tool!=="flags" ? undefined : s.tool;
    const key=s.role+":"+species+":"+variant+":"+tool+":"+small;
    let plan=plans.get(key);
    if(!plan) plans.set(key,plan={role:s.role,species,variant,tool,small,count:0,base:0});
    plan.count++;
    return plan;
  }
  const subjects:DeckSubject[]=[];
  type Seat = {
    frame:Frame; station:Station; subject:DeckSubject; bearing:number; view:number|undefined;
    animal:ReturnType<typeof watchRoster>[number]; response:ReturnType<typeof watchReaction>;
    near:BatchPlan; far:BatchPlan; target?:DeckSubject;
  };
  const byId=new Map<string,Seat>();
  let count=0;
  const frames=crew.map(frame=>{
    const {unit,launch,stations}=frame;
    if (!launch) count+=stations.length;
    const prefix=launch?.id??unit.key+"/watch";
    const animals=watchRoster(environment.seed,prefix,stations.length);
    const pad=flightDeck(unit.type);
    const seats=stations.map((station,j):Seat=>{
      const {role,title}=station, animal=animals[j];
      const id=prefix+"/"+station.id;
      const subject:DeckSubject={id,unit,role,title,aboard:!!launch,point:new THREE.Vector3(),height:0,yaw:0,distance:0,visible:false};
      const bearing=pad ? shortest(Math.atan2(station.z-pad[2],pad[0]-station.x)-station.yaw) : 0;
      const view=launch ? 1.45+station.yaw : station.view??(role==="captain"?.43:station.route?undefined:1.52+station.yaw);
      const seat={frame,station,subject,bearing,view,animal,response:watchReaction(),
        near:assign(station,animal,false),far:assign(station,animal,true)};
      subjects.push(subject);
      byId.set(id,seat);
      return seat;
    });
    return {frame,seats};
  });
  // Keep inspection geometry lazy. A ship disappearing does not evict a
  // shared model on another hull.
  const near:BatchPlan[]=[], far:BatchPlan[]=[];
  let nearCount=0, farCount=0;
  for(const p of plans.values()) {
    if(p.small) {p.base=farCount;farCount+=p.count;far.push(p);}
    else {p.base=nearCount;nearCount+=p.count;near.push(p);}
  }
  const streams:ReturnType<typeof watchBatch>[]=[];
  let distant:WatchStreams|undefined, close:WatchStreams|undefined;
  let material:THREE.Material|undefined;
  function createStream(plan:BatchPlan) {
    material??=sailorMaterial(clock);
    const pool=plan.small?(distant??=watchStreams(farCount)):(close??=watchStreams(nearCount));
    const stream=watchBatch(scene,plan,environment.weather,material,pool);
    streams.push(stream);
    plan.stream=stream;
    return stream;
  }
  const marks=subjects.length && !environment.reduced ? watchMarks(scene,subjects.length) : null;
  const events:WatchEvents={aircraft:0,launch:0,flash:0,selectedAt:-Infinity,whistleAt:-Infinity,
    warning:false,turn:0,bearing:0,heel:0,surge:0,aloft:false,windAngle:0,relief:0,aboard:false,highlighted:false};
  const forces=deckForces(events,environment,0);
  let selected:string|null=null;
  // Soft contact under the boots, including when the watch is lit by moonlight.
  const shadows=subjects.length ? contactBatch(subjects.length) : null;
  const shadowRange={start:0,count:0};
  function contactBatch(n:number) {
    const shadowMaterial = new THREE.MeshBasicMaterial({
      color:0x162130,transparent:true,opacity:.68,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
    });
    shadowMaterial.onBeforeCompile=shader=>{
      shader.vertexShader="varying vec2 contact;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ncontact=2.*uv-1.;");
      shader.fragmentShader="varying vec2 contact;\n"+shader.fragmentShader.replace("#include <opaque_fragment>",
        "float heel=length(vec2(contact.x-.075,abs(contact.y)-.29)); diffuseColor.a*=.54*(1.-smoothstep(.03,.98,dot(contact,contact)))+.46*(1.-smoothstep(.11,.34,heel));\n#include <opaque_fragment>");
    };
    const ground=new THREE.PlaneGeometry(.93,1.02).rotateX(-Math.PI/2);
    const mesh=new THREE.InstancedMesh(ground,shadowMaterial,n);
    mesh.name="watch-footprints";
    mesh.userData.dreamEmissionExcluded=true;
    mesh.frustumCulled=false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
    return mesh;
  }
  const root=new THREE.Matrix4(), axes=new THREE.Matrix4(), point=new THREE.Vector3();
  const normal=new THREE.Vector3();
  const walk={x:0,yaw:0,stride:0};
  const frustum=new THREE.Frustum();
  const bounds=new THREE.Sphere();
  const projection=new THREE.Matrix4();
  const first=new Map(frames[0]?.seats.map(seat=>[seat.station.id,seat]));
  const roles=Array.from(new Set(crew[0]?.stations.map(station=>station.role)));
  let size=0, heading=0, wholeDeck=false;

  // A fully framed ship contains all of its watch stations and routes.
  // Only ships crossing a frustum edge need individual sphere tests.
  function frameVisible(center:THREE.Vector3,radius:number) {
    wholeDeck=true;
    for(let i=0;i<6;i++){
      const d=frustum.planes[i].distanceToPoint(center);
      if(d< -radius)return false;
      if(d<radius)wholeDeck=false;
    }
    return true;
  }

  function placeFrame({ship,launch}:Frame, cull:boolean) {
    if (!ship.visible) return false;
    if (launch) {
      if (!launch.height) return false;
      bounds.center.setFromMatrixPosition(launch.matrix);
      if (cull && !frameVisible(bounds.center,.66*launch.height)) return false;
      root.copy(launch.matrix);
      size=launch.height;
      heading=launch.heading;
    } else {
      size=ship.scale.x;
      if (!(size>0)) return false;
      if (cull && !frameVisible(ship.position,2.56*size)) return false;
      if(ship.matrixAutoUpdate)root.compose(ship.position,ship.quaternion,ship.scale);
      else root.copy(ship.matrix);
      heading=ship.rotation.y;
    }
    normal.setFromMatrixColumn(root,1);
    return true;
  }

  // Work in the same moving frame for hit centres, contact shadows and
  // camera targets. Use the deck normal, never world up, on a tilted boat.
  function placeSeat({station:s,view,animal}:Seat,time:number,out:DeckSubject) {
    if(s.route) walkStation(s,passageTime(time,animal),walk);
    else {walk.x=s.x; walk.yaw=s.yaw; walk.stride=0;}
    // Ship and launch frames are affine, so the homogeneous W is always one.
    const m=root.elements;
    point.set(m[0]*walk.x+m[4]*s.y+m[8]*s.z+m[12],
      m[1]*walk.x+m[5]*s.y+m[9]*s.z+m[13],
      m[2]*walk.x+m[6]*s.y+m[10]*s.z+m[14]);
    out.point.copy(point).addScaledVector(normal,s.height*.5);
    out.height=s.height*size;
    out.distance=out.height*2.52;
    out.yaw=heading+(view??((s.z<0 ? Math.PI:0)+.86*Math.cos(walk.yaw)*(s.z<0?-1:1)));
    return out;
  }

  function follow(seat:Seat|undefined,time:number) {
    if (!seat || !placeFrame(seat.frame,false)) return null;
    // The camera samples the next pose before culling. Never overwrite
    // the last rendered picking coordinates or a different tracked id.
    const aim=seat.target??={...seat.subject,point:new THREE.Vector3()};
    aim.visible=seat.subject.visible;
    return placeSeat(seat,time,aim);
  }

  return {
    count,roles,subjects,
    // Dormant fleet views can prepare their small indexed models in slices.
    // Three compiles their common material even while the batches are hidden.
    // No pose, event, camera or close inspection geometry is sampled here.
    *prepare() {
      if(far.length && !material) yield* prepareSailorPaint();
      for(const plan of far) if(!plan.stream) {
        createStream(plan);
        yield;
      }
    },
    focus(station:string,time:number) {return follow(first.get(station),time);},
    track(id:string,time:number) {return follow(byId.get(id),time);},
    whistle(time:number,warning:boolean) {events.whistleAt=time;events.warning=warning;},
    update(camera:THREE.PerspectiveCamera,height:number,time:number,activeDecks:ReadonlyMap<string,number>,
      focus:string|null=null, flash=0, surge=false) {
      if (!shadows) return;
      shadows.count=0;
      marks?.begin();
      clock.value=time;
      if(focus!==selected){selected=focus;events.selectedAt=time;}
      events.flash=flash;
      projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      frustum.setFromProjectionMatrix(projection,camera.coordinateSystem,camera.reversedDepth);
      const pixels=height*.5*camera.projectionMatrix.elements[5];
      const eye=camera.matrixWorldInverse.elements;
      for(const batch of streams) batch.mesh.count=0;
      for(const {frame,seats} of frames) {
        const {unit,ship,launch,boat}=frame;
        events.aircraft=activeDecks.get(unit.key)??0;
        if(events.aircraft>0){
          if(time-frame.lastFlight>.35) frame.departedAt=time;
          frame.lastFlight=time;
        }
        if(!placeFrame(frame,true)) {
          if(frame.inView)for(const seat of seats) seat.subject.visible=false;
          frame.inView=false;
          continue;
        }
        frame.inView=true;
        const basis=axes.extractRotation(root).elements;
        events.aloft=time-frame.departedAt>1.42;
        events.relief=1-THREE.MathUtils.smoothstep(time-frame.lastFlight,.53,1.77);
        events.launch=boat?.voyage??0;
        events.aboard=!!launch;
        events.windAngle=THREE.MathUtils.degToRad(90-environment.windHeading)-heading;
        events.heel=launch ? launch.matrix.elements[9]/size : ship.rotation.x;
        events.surge=surge?THREE.MathUtils.smoothstep(Math.abs(ship.position.y),.4,2.14):0;
        deckForces(events,environment,time,forces);
        for (const seat of seats) {
          const {station:s,animal,response}=seat;
          const subject=placeSeat(seat,time,seat.subject);
          const stature=subject.height;
          if(wholeDeck)subject.visible=true;
          else {
            bounds.center.copy(subject.point);
            bounds.radius=.88*stature;
            subject.visible=frustum.intersectsSphere(bounds);
          }
          if(!subject.visible) continue;
          const depth=eye[2]*point.x+eye[6]*point.y+eye[10]*point.z+eye[14];
          const small=pixels*stature < -depth*15;
          const plan=small?seat.far:seat.near;
          const {mesh,pool,base}=plan.stream??createStream(plan);
          events.highlighted=subject.id===selected;
          events.bearing=seat.bearing;
          if(boat && events.launch>0 && events.launch<16 && (s.duty==="boat"||s.duty==="care")) {
            const here=launch?ship.position:boat.point;
            events.turn=shortest(Math.atan2(point.z-here.z,here.x-point.x)-heading-walk.yaw);
          }
          respond(response,s,animal,events,environment,time,walk.stride,forces);
          // Every foot stands on the same rolled deck. Only the heading
          // turns about its local vertical, leaving the middle column fixed.
          const index=mesh.count++;
          const angle=walk.yaw+response.yaw, c=Math.cos(angle), sn=Math.sin(angle);
          const a=mesh.instanceMatrix.array, slot=12*index;
          for(let k=0;k<3;k++){
            a[slot+k]=stature*(basis[k]*c-basis[8+k]*sn);
            a[slot+3+k]=stature*basis[4+k];
            a[slot+6+k]=stature*(basis[k]*sn+basis[8+k]*c);
          }
          a[slot+9]=point.x;a[slot+10]=point.y;a[slot+11]=point.z;
          if(!small) {
            const dst=16*shadows.count++, shadow=shadows.instanceMatrix.array;
            expandWatchPose(shadow,dst,a,slot);
            if(marks && response.glyph>.005 && (events.highlighted || animal.temperament>.72)){
              marks.add(subject.point,normal,s.height,response.mood,response.glyph);
            }
          }
          const i=(base+index)*12, data=pool.cues.array;
          data[i]=walk.stride;data[i+1]=animal.offset;data[i+2]=response.work;data[i+3]=stature;
          data[i+4]=animal.dye;data[i+5]=response.mood;data[i+6]=response.strength;data[i+7]=response.brace;
          data[i+8]=response.lean;data[i+9]=response.nod;data[i+10]=response.gaze;data[i+11]=response.gesture;
        }
      }
      marks?.end();
      shadows.visible=shadows.count>0;
      if(shadows.visible) upload(shadows.instanceMatrix,shadows.count,shadowRange);
      if(distant)uploadWatch(distant,far);
      if(close)uploadWatch(close,near);
    },
  };
}
