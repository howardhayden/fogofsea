import assert from "node:assert/strict";
import test from "node:test";
import * as THREE from "three";
import { PLATFORMS } from "../app/catalog";
import { createDeckWatch, walkStation, watchPlan, type Station } from "../app/deckWatch";
import { passageTime, respond, uniformWeather, watchReaction, watchRoster, type WatchEvents, type WatchEnvironment } from "../app/watchBehavior";
import { SailorMood } from "../app/sailorArt";
import { flightDeck } from "../app/embarkation";
import { createFormationPlan } from "../app/formation";
import { createSurfaceHull } from "../app/maritimeArt";

const frigate = "multirole-frigate", sub = "long-endurance-submarine";
const hulls = PLATFORMS.filter(p => p.aviationCapacity > 0).map(p => p.id);
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, a + " ≈ " + b);
const walk = (s: Station, t: number) => walkStation(s, t, {x: NaN, yaw: NaN, stride: NaN});

test("each watch has stable roles and every station and parcel route stands on the painted hull", () => {
  const ray = new THREE.Raycaster();
  ray.ray.direction.set(0, -1, 0);
  for (const id of hulls) {
    const aviation = id.includes("aviation");
    const support = id.includes("tender") || id.includes("support-ship");
    const hull = createSurfaceHull(aviation, support, 0x617b86, false, id);
    const stations = watchPlan(id);
    assert.deepEqual(stations, watchPlan(id));
    const expected = ["captain", "lookout", "engineer", "signal", "deckhand", "medic"];
    assert.deepEqual([...new Set(stations.map(s => s.role))].sort(), expected.sort(), id);
    assert.equal(stations.filter(s=>s.role==="captain").length,1);
    assert.equal(stations.length,aviation ? id.includes("dock")?23:28 : 18);
    assert.equal(new Set(stations.map(s=>s.id)).size,stations.length);
    assert.ok(stations.every(s=>s.id!=="air" && s.id!=="boat"));
    assert.ok(stations.filter(s=>s.route>0).length>=3);
    const [padX, , padZ] = flightDeck(id)!;
    const runway = aviation && id !== "expeditionary-aviation-dock";
    for (const s of stations) {
      const hullLength=aviation ? 3.75 : support ? 2.50 : 2.86;
      assert.ok(s.height > hullLength / 205 && s.height < hullLength / 63);
      if(id==="fleet-aviation-ship") assert.ok(s.height < hullLength/170);
      if(s.route>0) assert.equal(s.role,"deckhand");
      if(s.id==="deckhand") assert.ok(s.route>0);
      const segments = s.route ? 96 : 0;
      for (let i = 0; i <= segments; i++) {
        const x = s.x + s.route * i / Math.max(1, segments);
        ray.ray.origin.set(x, s.y + s.height, s.z);
        const floor = ray.intersectObject(hull)[0]?.point;
        assert.ok(floor, id + " lacks a floor under " + s.role);
        const gap = s.y - floor.y;
        assert.ok(gap >= -1e-6 && gap < .0005, id + " " + s.role + " deck gap " + gap);
        for(const other of stations) if(other!==s) {
          const at=THREE.MathUtils.clamp(x,other.x,other.x+other.route);
          assert.ok(Math.hypot(x-at,s.y-other.y,s.z-other.z)>1.04*Math.max(s.height,other.height),
            id+" "+s.id+" overlaps "+other.id);
        }
        const fromLane = runway ? Math.abs(s.z - padZ) : Math.hypot(x - padX, s.z - padZ);
        assert.ok(fromLane > .232, id + " " + s.role + " entered the launch area");
      }
    }
    hull.geometry.dispose();
    hull.material.dispose();
  }
});

test("the parcel carrier walks each route in both directions, stops to turn, and repeats without drift", () => {
  for (const id of hulls) {
    for (const station of watchPlan(id)) {
      if (!station.route) {
        assert.deepEqual(walk(station, 100), {x: station.x, yaw: station.yaw, stride: 0});
        continue;
      }
      const duration = station.route / (station.height * 2.35);
      const half = duration + 1.4;
      const middle = station.x + station.route / 2;
      for (const reversed of [false, true]) {
        const start = reversed ? half : 0;
        const end = reversed ? station.x : station.x + station.route;
        const crossing = walk(station, start + duration / 2);
        close(crossing.x, middle);
        close(crossing.stride, 1);
        close(Math.cos(crossing.yaw), reversed ? -1 : 1);
        const stop = walk(station, start + duration + .7);
        close(stop.x, end);
        close(stop.stride, 0);
        assert.ok(Math.abs(Math.sin(stop.yaw)) > .9);
        const afterTurn = walk(station, start + half);
        close(afterTurn.x, end);
        close(afterTurn.stride, 0);
        close(Math.cos(afterTurn.yaw), reversed ? 1 : -1);
      }
      const repeated = walk(station, 200 * half + duration / 2);
      close(repeated.x, middle);
      close(repeated.stride, 1);
    }
  }
});

function sceneWithWatch(environment?:WatchEnvironment) {
  const scene = new THREE.Scene();
  const ships = createFormationPlan({[frigate]: 2, [sub]: 1}, {}).map(unit => {
    const ship = new THREE.Group();
    ship.userData.formationUnit = unit;
    scene.add(ship);
    return ship;
  });
  // Reverse order to put the submarine first and test a nonzero watch phase.
  const [first, second, submerged] = ships;
  first.position.set(-2, .35, .3);
  second.position.set(2, .15, -.1);
  const watch = createDeckWatch(scene, [submerged, second, first],undefined,environment);
  const camera = new THREE.PerspectiveCamera(50, 1.7, .01, 100);
  camera.position.set(0, 2.2, 8);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  function batch(name: string) {
    const mesh = scene.getObjectByName("watch-" + name);
    assert.ok(mesh instanceof THREE.InstancedMesh);
    return mesh;
  }
  // Each species gets its own instanced shape. Locate a particular
  // character by the rendered centre even after the visible order changes.
  function visible(name:string) {
    return scene.children.filter((m):m is THREE.InstancedMesh=>
      m instanceof THREE.InstancedMesh && m.visible && m.name==="watch-"+name);
  }
  function count(name:string) {return visible(name).reduce((sum,m)=>sum+m.count,0);}
  function rendered(name:string,center:THREE.Vector3) {
    for(const mesh of visible(name)) for(let index=0;index<mesh.count;index++){
      const matrix=new THREE.Matrix4();
      mesh.getMatrixAt(index,matrix);
      if(new THREE.Vector3(0,.5,0).applyMatrix4(matrix).distanceTo(center)<1e-6) return {mesh,matrix,index};
    }
    assert.fail("Missing instance "+name);
  }
  return {scene, watch, camera, first, second, batch, count, rendered};
}

test("preparing a dormant deck warms only the distant crew and resumes safely after an early selection",()=>{
  const {scene,watch,camera}=sceneWithWatch();
  const models=()=>scene.children.filter((m):m is THREE.InstancedMesh=>
    m instanceof THREE.InstancedMesh && m.material.name==="deck-watch");
  const work=watch.prepare();
  assert.equal(models().length,0);
  for(let i=0;i<128 && !models().length;i++) assert.equal(work.next().done,false);
  const first=models();
  assert.equal(first.length,1);
  assert.ok(!first[0].visible && first[0].count===0);
  assert.ok(watch.subjects.every(s=>!s.visible));
  // A second request can finish the dormant scene. Neither generator may
  // allocate a second model for a stream that was already prepared.
  const more=Array.from(watch.prepare());
  assert.ok(more.length>0);
  assert.equal(work.next().done,true);
  const ready=models();
  assert.equal(ready.length,more.length+1);
  assert.ok(ready.every(m=>!m.visible && m.name.endsWith("-distant") && m.material===first[0].material));
  watch.update(camera,850,17,new Map());
  assert.deepEqual(models(),ready);
  assert.equal(ready.reduce((n,m)=>n+m.count,0),watch.count);
  assert.equal(Array.from(watch.prepare()).length,0);
});

test("a shared swell keeps each sailor's gust, rolling deck and camera bearing independent",()=>{
  const env:WatchEnvironment={seed:173,weather:"rain",wind:21,windHeading:122,seaState:5,result:null,reduced:false};
  const {watch,camera,first,second,rendered}=sceneWithWatch(env);
  const stations=watchPlan(frigate);
  first.matrixAutoUpdate=false;
  for(const time of [.3,2.73,12.4]){
    first.rotation.set(.07*Math.cos(time),.81,-.09,"YZX");
    first.updateMatrix();
    second.rotation.set(-.14,.04*time,.06,"YZX");
    watch.update(camera,850,time,new Map());
    for(const ship of [first,second]){
      const prefix=ship.userData.formationUnit.key+"/watch";
      const crew=watchRoster(env.seed,prefix,stations.length);
      const root=new THREE.Matrix4().compose(ship.position,ship.quaternion,ship.scale);
      for(const [i,s] of stations.entries()){
        const pose=walk(s,passageTime(time,crew[i]));
        const center=new THREE.Vector3(pose.x,s.y+s.height/2,s.z).applyMatrix4(root);
        const aim=watch.track(prefix+"/"+s.id,time)!;
        assert.ok(aim.point.distanceTo(center)<1e-12);
        const yaw=s.view??(s.role==="captain"?.43:s.route?
          (s.z<0?Math.PI:0)+.86*Math.cos(pose.yaw)*(s.z<0?-1:1):1.52+s.yaw);
        close(aim.yaw,ship.rotation.y+yaw);
        const {mesh,index}=rendered(s.role+"-distant",center);
        const gust=env.wind/55*(.66+.21*Math.sin(.94*time)+.13*Math.cos(2.23*time+crew[i].offset));
        const heel=THREE.MathUtils.smoothstep(Math.abs(ship.rotation.x),.024,.17);
        const brace=Math.min(1,.79*gust+.75*heel+.18*THREE.MathUtils.smoothstep(env.seaState,3,8));
        const wind=THREE.MathUtils.degToRad(90-env.windHeading)-ship.rotation.y;
        const lean=THREE.MathUtils.clamp(Math.sin(wind-s.yaw)*gust-4*ship.rotation.x,-1,1);
        assert.equal(mesh.geometry.getAttribute("crewEmotion").getW(index),Math.fround(brace));
        assert.equal(mesh.geometry.getAttribute("crewAction").getX(index),Math.fround(lean));
      }
    }
  }
});

test("the watch camera tracks the same walking instance through roll, pitch, translation and scaling", () => {
  const {watch, camera, second, count, rendered} = sceneWithWatch();
  const stations = watchPlan(frigate);
  assert.equal(watch.count, 2 * stations.length);
  assert.deepEqual(watch.roles, [...new Set(stations.map(s => s.role))]);
  assert.ok(watch.focus("relief",0));
  assert.equal(watch.focus("missing", 0), null);
  const station = stations.find(s => s.role === "deckhand")!;
  let distance = 0;
  for (const time of [0, 1, 3, 6]) {
    second.rotation.set(.13 * Math.cos(time), .7 * time, -.09 * time, "YZX");
    second.position.set(1.4 + .1 * time, .23 * time, .25 * Math.sin(time));
    second.scale.setScalar(1 - .055 * time);
    watch.update(camera, 20_000, time, new Map());
    const aim = watch.focus("deckhand", time)!;
    assert.equal(count("deckhand"),2*stations.filter(s=>s.role==="deckhand").length);
    const {matrix}=rendered("deckhand",aim.point);
    const center = new THREE.Vector3(0, .5, 0).applyMatrix4(matrix);
    assert.ok(center.distanceTo(aim.point) < 1e-6);
    const local = second.worldToLocal(center);
    close(local.y, station.y + station.height / 2);
    close(local.z, station.z);
    assert.ok(local.x >= station.x && local.x <= station.x + station.route);
    close(matrix.getMaxScaleOnAxis(), station.height * second.scale.x);
    if (!distance) distance = aim.distance;
    close(aim.distance, distance * second.scale.x);
  }
});

test("per-hull activity survives instance compaction, distance changes and reentry into view", () => {
  const {watch, camera, first, second, batch, count, rendered} = sceneWithWatch();
  const active = new Map<string,number>([[first.userData.formationUnit.key,1]]);
  const resting = watchPlan(frigate).find(s => s.role === "signal")!.task;
  const project=(ship:THREE.Group,t:number,far=false)=>{
    const id=ship.userData.formationUnit.key+"/watch/signal";
    const {mesh,index,matrix}=rendered(far?"signal-distant":"signal",watch.track(id,t)!.point);
    const activity=mesh.geometry.getAttribute("crewMotion").getZ(index);
    return {mesh,matrix,activity};
  };
  watch.update(camera, 20_000, 3, active);
  const signals=watchPlan(frigate).filter(s=>s.role==="signal").length;
  assert.equal(count("signal"), 2*signals);
  assert.equal(count("signal-distant"), 0);
  const footprints=batch("footprints");
  assert.equal(footprints.count, watch.count);
  close(project(second,3).activity,resting);
  const {matrix,activity}=project(first,3);
  close(activity,1);
  const pad=flightDeck(frigate)!;
  const direction=first.localToWorld(new THREE.Vector3(...pad)).sub(new THREE.Vector3().setFromMatrixPosition(matrix));
  direction.y=0;
  close(direction.normalize().dot(new THREE.Vector3(1,0,0).transformDirection(matrix)),1);
  second.position.x = 500;
  watch.update(camera, 20_000, 4, active);
  assert.equal(count("signal"), signals);
  close(project(first,4).activity,1);
  const near=project(first,4).mesh;
  assert.deepEqual(near.instanceMatrix.updateRanges, near.count===near.instanceMatrix.count?[]:[{start:0,count:near.count*12}]);
  watch.update(camera, 850, 5, active);
  assert.equal(near.visible,false);
  assert.equal(count("signal-distant"),signals);
  close(project(first,5,true).activity,1);
  assert.equal(footprints.visible,false);
  first.visible = false;
  watch.update(camera,850,6,active);
  assert.equal(count("signal-distant"),0);
  first.visible = true;
  second.position.x = 2;
  watch.update(camera,20_000,7,new Map());
  assert.equal(count("signal"),2*signals);
  close(project(first,7).activity,resting);
  close(project(second,7).activity,resting);
  assert.equal(near.instanceMatrix.updateRanges.length,0);
  assert.equal(footprints.count,watch.count);
});

test("submerged formations have no deck stations or draw calls", () => {
  const scene = new THREE.Scene(), ship = new THREE.Group();
  ship.userData.formationUnit = createFormationPlan({[sub]: 1}, {})[0];
  const watch = createDeckWatch(scene, [ship]);
  assert.equal(watch.count, 0);
  assert.deepEqual(watch.roles, []);
  assert.equal(watch.focus("captain", 0), null);
  watch.update(new THREE.PerspectiveCamera(), 1024, 0, new Map());
  assert.equal(scene.children.length, 0);
});

test("a fleet shares two watch buffers per distance and uploads every moved slot after culling",()=>{
  const scene=new THREE.Scene();
  const ships=createFormationPlan({[frigate]:64},{}).map((unit,i)=>{
    const ship=new THREE.Group();
    ship.userData.formationUnit=unit;
    ship.position.set((i%8-4)*2.8,0,Math.floor(i/8));
    scene.add(ship);
    return ship;
  });
  const watch=createDeckWatch(scene,ships);
  const camera=new THREE.PerspectiveCamera(52,1.7,.01,160);
  camera.position.set(0,4,45);
  camera.lookAt(0,0,0);
  camera.updateMatrixWorld();
  const probe=new THREE.Matrix4();
  const touched=(stream:THREE.InstancedInterleavedBuffer,start:number,n:number)=>
    !stream.updateRanges.length || stream.updateRanges.some(r=>r.start<=start && r.start+r.count>=start+n);
  const stores=new Map<boolean,Set<THREE.InstancedInterleavedBuffer>>();
  for(const [age,near,active] of [[0,false,64],[1,false,9],[2,true,22],[3,false,64]] as const){
    for(let i=0;i<ships.length;i++){
      const ship=ships[i];
      ship.visible=i>=ships.length-active;
      ship.rotation.set(.018*i,.5*age,-.012,"YZX");
      ship.updateMatrix();
      ship.matrixAutoUpdate=false;
    }
    watch.update(camera,near?100_000:800,age,new Map());
    const pools=stores.get(near)??new Set<THREE.InstancedInterleavedBuffer>();
    stores.set(near,pools);
    let rendered=0;
    for(const mesh of scene.children) {
      if(!(mesh instanceof THREE.InstancedMesh) || !mesh.visible || mesh.material.name!=="deck-watch")continue;
      assert.equal(mesh.name.endsWith("-distant"),!near);
      const matrix=mesh.instanceMatrix as THREE.InstancedBufferAttribute & {
        data:THREE.InstancedInterleavedBuffer; offset:number; isInterleavedBufferAttribute:boolean;
      };
      assert.ok(matrix.isInterleavedBufferAttribute);
      const motion=mesh.geometry.getAttribute("crewMotion") as THREE.InterleavedBufferAttribute;
      const cues=motion.data as THREE.InstancedInterleavedBuffer;
      assert.equal(matrix.offset/12,motion.offset/12);
      pools.add(matrix.data);
      pools.add(cues);
      assert.ok(touched(matrix.data,matrix.offset,mesh.count*12));
      assert.ok(touched(cues,motion.offset,mesh.count*12));
      for(let i=0;i<mesh.count;i++) {
        mesh.getMatrixAt(i,probe);
        assert.equal(matrix.itemSize,12);
        assert.equal(matrix.data.stride,12);
        const offset=matrix.offset+12*i;
        for(let column=0;column<4;column++){
          for(let row=0;row<3;row++)assert.equal(probe.elements[4*column+row],matrix.data.array[offset+3*column+row]);
          assert.equal(probe.elements[4*column+3],column===3?1:0);
        }
        close(probe.getMaxScaleOnAxis(),motion.getW(i));
      }
      rendered+=mesh.count;
    }
    assert.equal(rendered,active*watchPlan(frigate).length);
    assert.equal(pools.size,2);
    for(const stream of pools){
      if(active===64)assert.equal(stream.updateRanges.length,0);
      stream.clearUpdateRanges();
    }
  }
});

test("stable pick ids survive fleet reorder, LOD switches and tracking behind the camera", () => {
  const {watch,camera,first,second,count,rendered} = sceneWithWatch();
  watch.update(camera,20_000,3,new Map());
  const id=first.userData.formationUnit.key+"/watch/deckhand";
  const person=watch.subjects.find(subject=>subject.id===id)!;
  assert.ok(person.visible && !person.aboard);
  assert.equal(new Set(watch.subjects.map(subject=>subject.id)).size,watch.count);
  const priorPoint=person.point.clone();
  const aim=watch.track(id,4)!;
  assert.ok(!aim.point.equals(priorPoint));
  assert.ok(person.point.equals(priorPoint));
  assert.equal(watch.track("missing",0),null);
  assert.equal(watch.focus("deckhand",4)!.unit,second.userData.formationUnit);
  second.position.x=400;
  watch.update(camera,850,4,new Map());
  assert.equal(count("deckhand-distant"),watchPlan(frigate).filter(s=>s.role==="deckhand").length);
  assert.ok(person.point.distanceTo(aim.point)<1e-8);
  assert.equal(watch.subjects.find(s=>s.unit===second.userData.formationUnit)!.visible,false);
  assert.ok(watch.track(second.userData.formationUnit.key+"/watch/deckhand",4)!.point.x>390);
  const pick=rendered("deckhand-distant",person.point);
  const dye=pick.mesh.geometry.getAttribute("crewEmotion").getX(pick.index);
  watch.update(camera,850,5,new Map());
  const latest=rendered("deckhand-distant",person.point);
  assert.equal(latest.mesh,pick.mesh);
  assert.equal(latest.mesh.geometry.getAttribute("crewEmotion").getX(latest.index),dye);
  const other=createDeckWatch(new THREE.Scene(),[first,second]);
  assert.ok(other.track(id,5)!.point.distanceTo(person.point)<1e-8);
});

test("crew identity stays with a hull through roster edits and changes independently of the post on another watch",()=>{
  const crew=watchRoster(748,frigate,18);
  assert.deepEqual(crew,watchRoster(748,frigate,28).slice(0,18));
  assert.notDeepEqual(crew,watchRoster(749,frigate,18));
  assert.notDeepEqual(crew,watchRoster(748,"hull-2",18));
  assert.equal(new Set(crew.map(v=>v.dye)).size,18);
  for(let i=0;i<18;i+=6)assert.equal(new Set(crew.slice(i,i+6).map(v=>v.species)).size,6);
  for(const station of [0,1,2,3,4,5]){
    const animals=Array.from({length:96},(_,seed)=>watchRoster(seed,frigate,6)[station].species);
    assert.equal(new Set(animals).size,6,"all animals can be assigned to each duty");
  }
  for(const person of crew) {
    let prior=0;
    for(let t=0;t<150;t+=.12){
      const next=passageTime(t,person);
      assert.ok(next>=prior);
      prior=next;
    }
  }
});

test("uniform layers follow the actual climate, precipitation, wind and time of day",()=>{
  assert.equal(uniformWeather("ocean","day","summer","none",false,8),"heat");
  assert.equal(uniformWeather("ocean","dusk","summer","none",false,8),"fair");
  assert.equal(uniformWeather("ocean","day","summer","rain",false,17),"rain");
  assert.equal(uniformWeather("arctic","day","summer","none",false,10),"cold");
  assert.equal(uniformWeather("antarctic","day","summer","snow",false,18),"cold");
  assert.equal(uniformWeather("ocean","night","summer","none",false,45),"storm");
  assert.equal(uniformWeather("ocean","day","summer","rain",true,38),"storm");
});

test("weather, ship motion, boat work, flight and player cues change an individual pose at the same instant",()=>{
  const person=watchRoster(46,frigate,1)[0];
  const plan=watchPlan(frigate);
  const env:WatchEnvironment={seed:32,weather:"fair",wind:5,windHeading:90,seaState:2,result:null,reduced:false};
  const events:WatchEvents={aircraft:0,launch:0,flash:0,selectedAt:-Infinity,whistleAt:-Infinity,
    warning:false,turn:.6,bearing:1.35,heel:0,surge:0,aloft:false,windAngle:1,relief:0,aboard:false,highlighted:false};
  function sample(id:string,cue:Partial<WatchEvents>,weather:Partial<WatchEnvironment>={}){
    const response=watchReaction();
    const s=plan.find(s=>s.id===id)!;
    for(const t of [4.5,5])respond(response,s,person,{...events,...cue},{...env,...weather},t,0);
    return response;
  }
  const captain=sample("captain",{highlighted:true,selectedAt:3.5});
  assert.ok(captain.glyph>.8 && captain.gesture>.8);
  const sheltered=sample("captain",{highlighted:true,selectedAt:3.5},{weather:"storm",wind:63,seaState:8});
  assert.ok(sheltered.brace>captain.brace);
  assert.ok(sheltered.mood===SailorMood.angry || sheltered.mood===SailorMood.grumpy);
  assert.equal(sample("captain",{highlighted:true,selectedAt:3.5},{reduced:true}).glyph,0);
  assert.equal(sample("captain",{whistleAt:3,warning:true}).mood,SailorMood.surprise);
  assert.equal(sample("runner",{surge:.87}).mood,SailorMood.surprise);
  assert.equal(sample("davit",{launch:14.5}).mood,SailorMood.relieved);
  close(sample("davit",{launch:4}).yaw,.6);
  close(sample("signal",{aircraft:1,aloft:true}).yaw,1.35);
  assert.ok(sample("signal",{aircraft:1,aloft:true}).gaze>.7);
  assert.equal(sample("signal",{relief:1}).mood,SailorMood.relieved);
  assert.notEqual(sample("engineer",{},{result:true}).mood,sample("engineer",{},{result:false}).mood);
});

test("compact watch transforms match the full contact shadows and raycast matrix across a rolling deck",()=>{
  const scene=new THREE.Scene(), ship=new THREE.Group();
  ship.userData.formationUnit=createFormationPlan({[frigate]:1},{})[0];
  ship.scale.setScalar(.9);
  scene.add(ship);
  const watch=createDeckWatch(scene,[ship]);
  const camera=new THREE.PerspectiveCamera(53,1.6,.01,150);
  camera.position.set(0,1.4,4);
  camera.lookAt(0,0,0);camera.updateMatrixWorld();
  const m=new THREE.Matrix4(), copy=new THREE.Matrix4(), actual=new Set<string>();
  for(const t of [0,.3,1.8,4,8]) {
    ship.rotation.set(Math.sin(t)*.21,.4*t,.1*Math.cos(t),"YZX");
    watch.update(camera,20_000,t,new Map());
    actual.clear();
    for(const mesh of scene.children) {
      if(!(mesh instanceof THREE.InstancedMesh) || mesh.material.name!=="deck-watch")continue;
      for(let i=0;i<mesh.count;i++) {
        mesh.getMatrixAt(i,m);
        mesh.setMatrixAt(i,m);mesh.getMatrixAt(i,copy);
        assert.deepEqual(m.elements,copy.elements);
        actual.add(m.elements.join(","));
      }
    }
    const shadow=scene.getObjectByName("watch-footprints") as THREE.InstancedMesh;
    assert.equal(actual.size,watch.count);
    assert.equal(shadow.count,watch.count);
    for(let i=0;i<shadow.count;i++){
      shadow.getMatrixAt(i,m);
      assert.ok(actual.delete(m.elements.join(",")));
    }
    assert.equal(actual.size,0);
    const captain=scene.children.find(child=>child.name==="watch-captain") as THREE.InstancedMesh;
    captain.getMatrixAt(0,m);
    captain.computeBoundingSphere();
    const target=new THREE.Vector3(0,.56,0).applyMatrix4(m);
    const ray=new THREE.Raycaster(target.clone().add(new THREE.Vector3(0,1,0)),new THREE.Vector3(0,-1,0));
    const hits=ray.intersectObject(captain,false);
    assert.ok(hits.some(hit=>hit.instanceId===0));
  }
});
