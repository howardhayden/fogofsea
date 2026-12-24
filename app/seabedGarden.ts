import { finishStage } from "./finishStage";
import * as THREE from "three";
import { stageReefBanks } from "./reefBanks";
import { reefSightline } from "./reefSightline";
import { schooling } from "./reefSchool";
import { forage, creep } from "./reefMotion";
import { sculptBenthicAnimal, type BenthicAnimal } from "./benthicAnimals";
import { sculptReefFish, type ReefFish } from "./reefFish";
import { sculptPlant } from "./benthicPlants";
import { sculptCoral, type CoralKind } from "./benthicCorals";
import { stageGarden, seabedLife, type Resident, type Occupant } from "./seabedEcology";
import { stageReefSubstrate, contactShade, visibleStones, instanceUpload } from "./reefSubstrate";
import { reefLight, reefStone, type SubseaLight } from "./reefLight";
import { stableSeed, type SubsurfaceLifeProfile } from "./viewModel";

export type SeafloorSubject = {kind:"seafloor"; key:string; label:string; species?:Resident|"shoal"; index:number};
const extraCrowns = 512;
type Draw = {
  extras:number; mesh:THREE.InstancedMesh; colors:THREE.InstancedBufferAttribute;
  mobile:boolean; swimmer:boolean; rate:number; first:number; end:number;
  ids:Int32Array; matrices:ReturnType<typeof instanceUpload>; pigments:ReturnType<typeof instanceUpload>;
};
type Plant = Parameters<typeof sculptPlant>[0];
const plants = new Set<Resident>(["kelp","sugar","red","wrack","grass","halimeda"]);
const corals = new Set<Resident>(["table","staghorn","boulder","whip","fan","soft","vase","sponge"]);
const swimmers=new Set<Resident>(["damsel","anthias","wrasse","arcticCod","notothen"]);
const stepper = new Set<Resident>(["crab","lobster","shrimp"]);
const mobility:Partial<Record<Resident,number>>={
  kelp:.29, sugar:.28, red:.20, wrack:.15, grass:.21, halimeda:.09, fan:.072,
  soft:.12, whip:.13, anemone:.095, brittle:.033, star:.016, cucumber:.024,
};
function shape(kind:Resident, seed:number, detail:boolean) {
  if(swimmers.has(kind))return sculptReefFish(kind as ReefFish,seed,detail);
  if(plants.has(kind))return sculptPlant(kind as Plant,seed,detail);
  if(corals.has(kind))return sculptCoral(kind as CoralKind,seed,detail);
  return sculptBenthicAnimal(kind as BenthicAnimal,seed,detail);
}

// Foraging distances are bounded by each animal's body size. The camera
// and the instanced rendering pass sample this same trajectory.
function visitingFish(m:Occupant,t:number,v:THREE.Vector3,pose?:{pitch:number}) {
  if(m.path)return schooling(m,m.path,t,v,pose);
  if(m.refuge)return forage(m,m.refuge,t,v,pose);
  const low=m.kind==="notothen";
  const a=t*(low?.24:.38)+.47*m.phase+(m.id%2)*3.14;
  const b=.21*t+m.phase;
  const reach=low?.031:.118;
  const swing=low?.012:.053;
  const dip=.5+.5*Math.cos(1.9*b);
  v.set(m.x+reach*Math.cos(a),m.y+dip*.009+.002*Math.sin(2*a),m.z+swing*Math.sin(a));
  return Math.atan2(-swing*Math.cos(a),-reach*Math.sin(a));
}

export function reefPosition(m:Occupant,seconds:number,v:THREE.Vector3) {
  v.set(m.x,m.y,m.z);
  if(swimmers.has(m.kind))visitingFish(m,seconds,v);
  else if(m.refuge)return creep(m,m.refuge,seconds,v);
  else if(stepper.has(m.kind)){
    const t=seconds*.39+m.phase;
    const travel=m.size*(.43*Math.sin(t)+.18*Math.cos(t*1.71));
    const shrimp=m.kind==="shrimp", angle=m.heading+(m.kind==="crab"?Math.PI*.5:0);
    v.x+=travel*Math.cos(angle);
    v.z-=travel*Math.sin(angle);
    if(shrimp)v.y+=m.size*(.17+.08*Math.sin(4.13*t)+.48*Math.pow(Math.max(0,Math.cos(t)),6));
  }
  return v;
}

export function createSeabed(...args:Parameters<typeof stageSeabed>) {
  return finishStage(stageSeabed(...args));
}

export function* stageSeabed(scene:THREE.Scene, profile:SubsurfaceLifeProfile, seed:number,
  uniforms:SubseaLight, brightness:number, current:number) {
  const garden=yield* stageGarden(profile,seed);
  yield;
  const {site,outcrops,residents,specimens,habitat}=garden;
  const tide=THREE.MathUtils.clamp(.72+current*.26,.65,1.5);
  const light=reefLight(uniforms,brightness,tide);
  const colonyLight=reefLight(uniforms,brightness,tide,false,true);
  const stone=reefStone(seed,outcrops.length,reefLight(uniforms,brightness,tide,true));
  const matrix=new THREE.Matrix4(),scale=new THREE.Vector3(),point=new THREE.Vector3();
  const color=new THREE.Color();
  for(const [i,o] of outcrops.entries()){
    scale.set(o.rx,o.rise,o.rz);
    matrix.makeRotationY(o.angle).scale(scale).setPosition(o.x,o.y,o.z);
    stone.setMatrixAt(i,matrix);
    stone.setColorAt(i,color.setHex(habitat.rock).multiplyScalar(.8+.28*Math.sin(i*5.1)));
  }
  scene.add(stone);
  yield;
  const rubble=yield* stageReefSubstrate(scene,profile,garden,seed,stone.material);
  yield;
  const rocksInView=visibleStones(stone),rubbleInView=visibleStones(rubble);
  yield;
  const banks=(yield* stageReefBanks(scene,garden,stone.material,seed)).map(visibleStones);
  yield;
  const previousProjection=new THREE.Matrix4();
  const shadows=contactShade(scene,2048);
  const uploadShadows=instanceUpload(shadows.instanceMatrix);
  const draws:Draw[]=[];
  const sizes=new Map<Resident,number>(),stands=new Map<Resident,number>();
  const fixed:Occupant[]=[],moving:Occupant[]=[];
  const shadowWidth=new Float32Array(residents.length);
  const shadowTop=new Float32Array(residents.length);
  const range=new Float32Array(residents.length),near=new Float32Array(residents.length);
  const staticTurn=new Float32Array(residents.length*2);
  const closeAt=16;
  for(let i=0;i<residents.length;i++){
    if((i & 1023)===0)yield;
    const m=residents[i],kind=m.kind;
    sizes.set(kind,(sizes.get(kind)??0)+1);
    if(m.stand)stands.set(kind,(stands.get(kind)??0)+1);
    const mobile=swimmers.has(kind)||stepper.has(kind);
    if(mobile)moving.push(m);
    const canopy=plants.has(kind)||corals.has(kind);
    shadowWidth[i]=plants.has(kind)?Math.min(.017,m.size*.51):m.size*(canopy?.91:1.31);
    shadowTop[i]=m.y+m.size*(habitat.fauna.includes(kind)?.023:.051);
    range[i]=(m.size*(m.stand?286:canopy?172:195))**2;
    near[i]=(m.size*(garden.homes.length && canopy ? 7.4 : closeAt))**2;
    staticTurn[2*i]=Math.cos(m.heading);
    staticTurn[2*i+1]=Math.sin(m.heading);
  }
  yield;
  const fixedOffsets=new Uint32Array(outcrops.length+1);
  for(let j=0;j<outcrops.length;j++){
    for(const m of outcrops[j].residents){
      if(!swimmers.has(m.kind)&&!stepper.has(m.kind))fixed.push(m);
    }
    fixedOffsets[j+1]=fixed.length;
  }
  // Buffers are allocated once on entry. Low and high detail share one
  // shader. Populate only the visible prefix of each stream per frame.
  function makeDraw(kind:Resident,detail:boolean) {
    const grouped=stands.get(kind)??0;
    const count=detail?sizes.get(kind)!-grouped:sizes.get(kind)!+Math.min(extraCrowns,6*grouped);
    const rigid=corals.has(kind) && !mobility[kind];
    const pigment=stableSeed(seed,kind);
    const geometry=rigid?sculptCoral(kind as CoralKind,pigment,detail,true):shape(kind,pigment,detail);
    const mesh=new THREE.InstancedMesh(geometry,rigid?colonyLight:light,count);
    mesh.name="seafloor-"+kind+(detail?"-near":"-far");
    mesh.frustumCulled=false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const colors=new THREE.InstancedBufferAttribute(new Float32Array(count*3),3);
    colors.setUsage(THREE.DynamicDrawUsage);
    mesh.instanceColor=colors;
    mesh.count=0;
    scene.add(mesh);
    const swimmer=swimmers.has(kind),mobile=swimmer||stepper.has(kind);
    const draw={mesh,colors,extras:0,mobile,swimmer,first:count,end:0,
      rate:swimmer?-2:mobile?-1:mobility[kind]??0,
      matrices:instanceUpload(mesh.instanceMatrix),pigments:instanceUpload(colors),
      ids:new Int32Array(count).fill(-1)};
    draws.push(draw);
    return draw;
  }
  const streams=new Map<Resident,[Draw,Draw]>();
  for(const kind of garden.kinds) {
    yield;
    const far=makeDraw(kind,false);
    yield;
    streams.set(kind,[far,makeDraw(kind,true)]);
  }
  yield;
  const sphere=new THREE.Sphere(),frustum=new THREE.Frustum(),projection=new THREE.Matrix4();
  const byId=residents.map(m=>streams.get(m.kind)!);
  // Rebuild fixed streams only after an actual camera or selection change.
  // Shader-driven fronds keep moving while their instance buffer stays put.
  const pickable=new Int32Array(residents.length);
  const exposed=new Int32Array(outcrops.length);
  let pickCount=0,staticPicks=0,exposedCount=0,staticShadows=0,previousFocus=-1;
  const count=residents.filter(m=>!m.stand).length;
  const organism=new THREE.Sphere();
  const sightline=reefSightline();
  const coralShape=(id:number,near:boolean)=>byId[id][+near].mesh.geometry;
  const selectedPoint=new THREE.Vector3();
  const focus={point:selectedPoint,distance:0,phi:1,theta:0};
  const viewer=new THREE.Vector3();
  let elapsed=0;
  // The same survey controls can follow the middle of a feeding group.
  // Use a separate address beyond the last ledge, leaving member IDs intact.
  const shoal=-(outcrops.length+1);
  const guide=residents.find(m=>m.path?.guide);
  function choice(index:number):SeafloorSubject {
    if(index===shoal && guide)return {kind:"seafloor",key:"inspect/seafloor/shoal",species:"shoal",index,label:"Reef shoal"};
    const m=residents[index];
    return {kind:"seafloor",key:"inspect/seafloor/"+index,index,species:m?.kind,
      label:m?seabedLife[m.kind][0]:habitat.name};
  }
  function track(index:number,time:number) {
    if(index===shoal && guide){
      reefPosition(guide,time,selectedPoint);
      focus.distance=.063;
      focus.phi=1.28;
      focus.theta=.025;
    } else if(index<0){
      const ledge=outcrops[-index-1]??site;
      const isSite=ledge===site;
      selectedPoint.set(ledge.x,ledge.y+(profile.key==="polar-shelf"?.059:.024),ledge.z+(isSite?.013:0));
      focus.distance=isSite?(profile.key==="reef-shelf"?.49:.38):Math.min(1.16,ledge.rx*1.41);
      focus.theta=isSite?.13:ledge.angle;
      focus.phi=isSite?1.23:.75;
      if(isSite && garden.homes.length){
        selectedPoint.set(site.x,site.y+.046,site.z+.058);
        focus.phi=1.255;
        focus.theta=.046;
        focus.distance=.253;
      }
    } else {
      const m=residents[index];
      if(!m)return null;
      const geo=streams.get(m.kind)![1].mesh.geometry;
      if(!geo.boundingBox)geo.computeBoundingBox();
      const height=geo.boundingBox!.max.y;
      reefPosition(m,time,selectedPoint);
      if(!swimmers.has(m.kind))selectedPoint.y+=height*m.size*.46;
      focus.distance=m.size*(plants.has(m.kind)?1.98:1.84);
      focus.theta=swimmers.has(m.kind) ? .35 : m.heading+(stepper.has(m.kind)?.88:.17);
      focus.phi=swimmers.has(m.kind)?1.31:height<.46?.75:1.12;
      if(m.refuge){
        const fish=swimmers.has(m.kind);
        focus.distance=m.size*(fish?3.56:3.08);
        const angle=sightline(m,selectedPoint,m.refuge.home.yaw+(fish?.04:-.04),fish?1.36:1.19,
          focus.distance,fixed,coralShape,staticTurn);
        focus.theta=angle.theta;
        focus.phi=angle.phi;
      } else if(m.lookout){
        focus.theta=.08;
        focus.phi=height<.46 || m.size<.012?.47:.94;
      }
    }
    return focus;
  }
  const swim={pitch:0};
  const tilt=new THREE.Matrix4();
  function add(draw:Draw,m:Occupant,size:number,bearing:number){
    const i=draw.mesh.count++;
    // Moving stands use a distance blend. All other fixed slots keep
    // their matrix and colour as long as they have the same resident.
    const vary=draw.mobile || (m.stand && size!==m.size);
    if(!vary && draw.ids[i]===m.id)return;
    draw.ids[i]=vary?-1:m.id;
    draw.first=Math.min(draw.first,i);
    draw.end=i+1;
    if(draw.swimmer){
      matrix.makeRotationY(bearing);
      if(m.refuge || m.path)matrix.multiply(tilt.makeRotationZ(swim.pitch));
      matrix.scale(scale.setScalar(size)).setPosition(point);
      draw.mesh.setMatrixAt(i,matrix);
    } else {
      const a=draw.mesh.instanceMatrix.array,k=i*16;
      const c=size*(bearing===m.heading?staticTurn[m.id*2]:Math.cos(bearing));
      const s=size*(bearing===m.heading?staticTurn[m.id*2+1]:Math.sin(bearing));
      // All slots begin at identity. Only these eight entries change.
      a[k]=c;a[k+2]=-s;a[k+5]=size;a[k+8]=s;a[k+10]=c;
      a[k+12]=point.x;a[k+13]=point.y;a[k+14]=point.z;
    }
    let pigment=m.tint;
    if(m.refuge) {
      const c=m.refuge.home;
      const depth=((point.x-c.x)*c.sin+(point.z-c.z)*c.cos)/c.size;
      // Attenuate direct light on the animal as it retreats between colonies.
      if(depth<.4)pigment=THREE.MathUtils.smoothstep(depth,-.23,.4)-1;
    }
    draw.colors.setXYZ(i,m.phase,draw.rate,pigment);
  }
  function submit(m:Occupant,seconds:number,selected:number,mobile:boolean) {
    const size=m.size,id=m.id;
    const streams=byId[id],swimming=streams[0].swimmer;
    const personal=selected===id;
    let bearing=m.heading;
    if(mobile) {
      if(!personal) {
        const dx=m.x-viewer.x,dy=m.y-viewer.y,dz=m.z-viewer.z;
        if(dx*dx+dy*dy+dz*dz>range[id]*2+(.24*.24)*2)return;
      }
      if(swimming)bearing=visitingFish(m,seconds,point,swim);
      else reefPosition(m,seconds,point);
    } else point.set(m.x,m.y,m.z);
    const sq=point.distanceToSquared(viewer);
    if(!personal){
      if(sq>range[id])return;
      organism.center.set(point.x,point.y+size*.38,point.z);
      organism.radius=size*.98;
      if(!frustum.intersectsSphere(organism))return;
    }
    const draw=streams[+(personal||(!m.stand && sq<near[id]))];
    if(m.stand && sq<1.21 && draw.extras+6<=extraCrowns){
      draw.extras+=6;
      const mix=1-THREE.MathUtils.smoothstep(sq,.40,1.21);
      add(draw,m,size*(1-.71*mix),bearing);
      for(let k=0;k<6;k++){
        const turn=m.phase+2.4*k;
        const r=size*(.23+.031*k);
        point.set(m.x+r*Math.cos(turn),m.y,m.z+r*Math.sin(turn));
        add(draw,m,size*mix*(.28+.063*Math.cos(turn)),turn);
      }
    } else add(draw,m,size,bearing);
    if(m.stand)return;
    if(personal || sq<(m.refuge||m.path?195*195:90*90)*size*size)pickable[pickCount++]=id;
    if(!swimming && sq<49*49*size*size && shadows.count<shadows.instanceMatrix.count){
      const width=shadowWidth[id];
      matrix.makeRotationY(bearing).scale(scale.set(width,1,width*.78));
      matrix.setPosition(point.x,m.refuge?point.y+size*.015:shadowTop[id],point.z);
      shadows.setMatrixAt(shadows.count++,matrix);
    }
  }

  function update(camera:THREE.Camera,seconds:number,selected=-1) {
    elapsed=seconds;
    camera.updateMatrixWorld();
    viewer.copy(camera.position);
    projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const changed=!projection.equals(previousProjection);
    const rebuild=changed || selected!==previousFocus;
    previousFocus=selected;
    if(changed){
      previousProjection.copy(projection);
      frustum.setFromProjectionMatrix(projection);
      rocksInView(frustum,viewer);
      rubbleInView(frustum,viewer);
      for(let i=0;i<banks.length;i++)banks[i](frustum,viewer);
    }
    for(let i=0;i<draws.length;i++){
      const d=draws[i];
      if(!rebuild&&!d.mobile)continue;
      d.mesh.count=d.extras=d.end=0;
      d.first=d.ids.length;
    }
    if(rebuild){
      shadows.count=pickCount=exposedCount=0;
      for(let j=0;j<outcrops.length;j++){
        const o=outcrops[j];
        const centre=sphere.center.set(o.x,o.y,o.z);
        const d2=centre.distanceToSquared(viewer);
        if(d2>19*19)continue;
        sphere.radius=Math.max(o.rx,o.rz)+.4;
        if(!frustum.intersectsSphere(sphere))continue;
        if(d2<180)exposed[exposedCount++]=j;
        const end=fixedOffsets[j+1];
        for(let i=fixedOffsets[j];i<end;i++)submit(fixed[i],seconds,selected,false);
      }
      staticShadows=shadows.count;
      staticPicks=pickCount;
    } else {
      shadows.count=staticShadows;
      pickCount=staticPicks;
    }
    for(let i=0;i<moving.length;i++)submit(moving[i],seconds,selected,true);
    shadows.visible=shadows.count>0;
    uploadShadows(rebuild?0:staticShadows,shadows.count);
    for(let i=0;i<draws.length;i++){
      const d=draws[i];
      if(!rebuild&&!d.mobile)continue;
      d.mesh.visible=d.mesh.count>0;
      d.matrices(d.first,d.end);
      d.pigments(d.first,d.end);
    }
  }
  // At normal sailing distance a hit selects a ledge. Only offer individual
  // organisms when their silhouettes are large enough to pick reliably.
  function pick(consider:(index:number,position:THREE.Vector3,radius:number,group:boolean)=>void){
    for(let i=0;i<pickCount;i++){
      const m=residents[pickable[i]];
      reefPosition(m,elapsed,point);
      if(!swimmers.has(m.kind))point.y+=m.size*(plants.has(m.kind)?.42:.22);
      consider(m.id,point,m.size*.50,false);
    }
    for(let i=0;i<exposedCount;i++){
      const j=exposed[i];
      const o=outcrops[j];
      if(viewer.distanceToSquared(point.set(o.x,o.y,o.z))>o.rx*o.rx*2.8)
        consider(-j-1,point,Math.min(o.rx,o.rz)*.71,true);
    }
  }
  return {count,draws,choice,track,pick,update,
    specimen:(kind:Resident|"shoal")=>kind==="shoal" ? (guide?shoal:-1) : specimens.get(kind)?.id??-1,
    name:habitat.name, site, residents};
}
