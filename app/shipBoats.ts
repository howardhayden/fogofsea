import * as THREE from "three";
import { crystalCoatGLSL } from "./crystalCoat";
import type { FormationUnit } from "./formation";
import type { SailorRole } from "./sailorArt";

/** Picking and camera data in world space. The list is stable across frustum
 * culls, batch compaction and changes of detail. Height is the reference
 * dimension for framing, the sailor's stature or the craft's hull length. */
export type DeckSubject = {
  id: string;
  unit: FormationUnit;
  role: SailorRole | null;
  title?: string;
  aboard: boolean;
  point: THREE.Vector3;
  height: number;
  yaw: number;
  distance: number;
  visible: boolean;
};

// Embarked equipment belongs to a particular surface hull. It is never a
// second roster entry, a contact, or a substitute for an independent ship.
type Kind = "landing" | "inspection" | "survey" | "rescue";
export type BoatSubject = DeckSubject & {
  kind: Kind;
  voyage: number;
  length: number;
  heading: number;
  matrix: THREE.Matrix4;
};
function boatKind(type: string): Kind {
  switch (type) {
    case "expeditionary-aviation-dock": return "landing";
    case "undersea-systems-tender": return "inspection";
    case "autonomous-mine-support-ship": return "survey";
    default: return "rescue";
  }
}

export function boatName(type: string): string {
  return {landing: "Landing craft", inspection: "Inspection sub", survey: "Survey launch", rescue: "Ship’s boat"}[boatKind(type)];
}

const graphite = 0x1b3543, glass = 0x14728a, white = 0xfff1cf, orange = 0xff6521;
const yellow = 0xffbf35, silver = 0xaac9ce, teal = 0x1b8f93;

// One indexed, vertex-painted draw per design, including windows, bands,
// fenders and fittings. The bow is +X and the waterline is y = 0.
function boatGeometry(kind: Kind) {
  const xyz: number[] = [], colors: number[] = [], faces: number[] = [];
  const color = new THREE.Color();
  const point = (x: number, y: number, z: number, tint: number) => {
    color.setHex(tint);
    colors.push(color.r, color.g, color.b);
    return xyz.push(x, y, z) / 3 - 1;
  };
  const quad = (a: number, b: number, c: number, d: number) => faces.push(a,b,c, a,c,d);
  function box(x: number, y: number, z: number, l: number, h: number, w: number, tint: number, taper = 1) {
    const i = xyz.length / 3;
    for (const top of [-1, 1]) {
      const size = (top === 1 ? taper : 1) * .5;
      for (const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]) point(x+u*l*size, y+top*h*.5, z+v*w*size, tint);
    }
    quad(i, i+1, i+2, i+3);
    quad(i+7, i+6, i+5, i+4);
    for (let j=0; j<4; j++) {
      const a = i+j, b = i+(j+1)%4;
      quad(a, a+4, b+4, b);
    }
  }
  function roll(x: number, y: number, z: number, length: number, radius: number, tint: number, ends = .2) {
    // Broad, flat facets keep the pod and the launches' fenders readable
    // when the whole side gallery is only a few pixels wide.
    const n = kind==="inspection" && radius>.08 ? 8 : 6;
    let last = 0;
    // Painted bands have only two open rings around the underlying pod.
    // The shrouded thrusters still need a dark face across their aft end.
    const band = length<.09 && radius>.1;
    const rings = band || ends===1 ? [[-.5,1],[.5,1]] : [[-.5,ends],[-.39,1],[.39,1],[.5,ends]];
    for (const [u, scale] of rings) {
      const row = xyz.length/3;
      for (let i=0; i<n; i++) {
        const a = i * (2*Math.PI/n);
        point(x+u*length, y+Math.cos(a)*scale*radius, z+Math.sin(a)*scale*radius, tint);
      }
      for (let i=0; i<n; i++) {
        const j = (i+1)%n;
        if (u>-.5) quad(last+i, last+j, row+j, row+i);
        if (!band && i>0 && i<n-1) {
          if (u===-.5) faces.push(row,row+j,row+i);
          if (u===.5) faces.push(row,row+i,row+j);
        }
      }
      last = row;
    }
  }
  function cabin(x: number, y: number, length: number, width: number) {
    box(x,y+.025,0,length,.05,width,white);
    box(x,y+.087,0,length,.081,width,glass,.84);
    box(x,y+.136,0,length*1.04,.021,width*1.14,white);
    for (const side of [-1,1]) {
      box(x-.038,y+.087,.457*width*side,.014,.08,.022,silver);
      box(x+.455*length,y+.087,.438*width*side,.02,.08,.02,white);
    }
    box(x-.036,y+.16,0,.061,.033,.049,orange);
  }
  if (kind === "inspection") {
    // A rounded yellow inspection pod with a dark optical dome, a raised
    // locator and twin blue thruster housings over the landing skids.
    roll(.016,0,0,.878,.116,yellow,.52);
    for (const x of [-.261,.238]) {
      roll(x,0,0,.084,.121,graphite,.93);
      roll(x+.021,0,0,.027,.124,white,1);
    }
    roll(.45,0,0,.115,.087,graphite,.58);
    roll(.496,0,0,.052,.059,glass,.62);
    box(.045,.122,0,.188,.079,.107,teal,.72);
    box(.026,.17,0,.087,.027,.085,white);
    for (const side of [-1,1]) {
      const z = .124*side;
      roll(-.376,0,z,.262,.064,teal,.82);
      roll(-.501,0,z,.035,.056,graphite,1);
      box(-.025,-.111,z*.67,.56,.032,.03,graphite);
      box(-.113,.005,z*.88,.19,.035,.082,orange);
    }
  } else {
    const landing = kind==="landing", survey = kind==="survey";
    const coat = landing ? teal : survey ? yellow : orange;
    // Stack the keel, boot stripe, flared bow, narrow rubbing strake and
    // open deck. Landing craft have a broad square bow to take the ramp.
    const plan = landing
      ? [[-.46,-.146],[-.39,-.177],[.47,-.177],[.507,-.141],[.507,.141],[.47,.177],[-.39,.177],[-.46,.146]]
      : [[-.46,-.154],[.19,-.18],[.38,-.141],[.507,-.025],[.507,.025],[.38,.141],[.19,.18],[-.46,.154]];
    for (const [low,high,lo,hi,tint] of [
      [-.134,-.022,.67,.947,graphite],[-.022,.078,.947,1,coat],
      [.078,.098,1,1.02,graphite],[.098,.115,1.02,1,white],
    ]) {
      const base = low<-.1 ? point(0,low,0,tint) : -1;
      const lid = high>.1 ? point(0,high,0,landing ? graphite : silver) : -1;
      const row = xyz.length/3, stride = lid<0 ? 2 : 3;
      for (const [x,z] of plan) {
        const sheer = !landing && x>.3 ? (x-.3)*.173 : 0;
        point(x*lo,low+sheer,z*lo,tint);
        point(x*hi,high+sheer,z*hi,tint);
        if (lid>=0) point(x*hi,high+sheer,z*hi,landing ? graphite : silver);
      }
      for (let i=0;i<plan.length;i++) {
        const a=row+i*stride, b=row+((i+1)%plan.length)*stride;
        quad(a,a+1,b+1,b);
        if (base>=0) faces.push(base,a,b);
        if (lid>=0) faces.push(lid,b+2,a+2);
      }
    }
    if (landing) {
      cabin(-.296,.115,.248,.29);
      for (const side of [-1,1]) {
        // Raised work boards clear the low rail. Keep the higher retaining
        // panels by the cargo, away from the two working positions.
        box(.147,.13,side*.159,.677,.041,.039,orange);
        box(.147,.151,side*.159,.677,.006,.04,white);
        box(.083,.17,side*.159,.222,.041,.039,orange);
        box(.083,.192,side*.159,.223,.006,.042,white);
        box(.083,.172,.065*side,.185,.117,.117,side>0 ? yellow : teal);
        box(.083,.232,.065*side,.041,.008,.116,white);
      }
      for (const x of [-.085,.32]) {
        box(x,.133,.046,.113,.036,.175,teal);
        box(x,.153,.046,.116,.006,.178,graphite);
        for(const sign of [-1,1]) box(x+sign*.052,.157,.046,.006,.003,.174,yellow);
      }
      box(.478,.157,0,.044,.115,.318,silver);
      for (const z of [-.109,0,.109]) box(.505,.163,z,.02,.119,.028,graphite);
    } else {
      cabin(survey ? -.093 : -.038,.115,survey ? .35 : .274,.228);
      box(-.456,.076,0,.088,.124,.135,graphite,.83);
      for (const side of [-1,1]) {
        roll(-.077,.077,side*.151,.733,.042,survey ? teal : orange,.56);
        for (const x of [-.253,.116]) box(x,.077,side*.167,.046,.085,.059,graphite);
      }
      if (survey) {
        box(.29,.144,0,.131,.045,.182,white,.82);
        box(-.222,.311,0,.019,.102,.021,graphite);
        box(-.222,.367,0,.043,.034,.166,white,.81);
      } else {
        // Keep an open, level footing at either end, above the sheer of
        // the bow. The small lockers sit between the lookout and cabin.
        box(.162,.137,0,.078,.044,.208,teal);
        box(.162,.162,0,.084,.008,.213,white);
        box(.303,.126,0,.183,.023,.208,white,.93);
        box(.303,.14,0,.163,.005,.178,graphite);
        box(-.306,.117,0,.166,.004,.222,graphite);
        for (const side of [-1,1]) {
          box(-.304,.118,.118*side,.17,.006,.012,white);
          box(.302,.138,.097*side,.148,.008,.011,orange);
        }
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(xyz,3));
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

function wakeGeometry() {
  const pos: number[] = [], color: number[] = [], index: number[] = [];
  // A fine curl at each shoulder fans into two translucent trailing arms.
  for (const side of [-1,1]) {
    for (let i=0; i<=18; i++) {
      const t=i/18, x=.43-t*1.84, width=.017+.134*t;
      const z=.07+.356*t+.051*Math.sin(t*3.7)+.016*Math.sin(t*30);
      const alpha=Math.sin(Math.PI*t)**.7*(.62+.25*Math.sin(37*t));
      const k=pos.length/3;
      for (const offset of [-1,0,1]) {
        pos.push(x,0,side*(z+offset*width));
        color.push(.75,.96,1,offset===0 ? alpha : 0);
      }
      if (i) for (let j=k;j<=k+1;j++) index.push(j-3,j,j-2, j,j+1,j-2);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute("color",new THREE.Float32BufferAttribute(color,4));
  g.setIndex(index);
  return g;
}

// Separated flecks with translucent edges mark the surface above the pod.
// They stay in one batch even when several tenders have launched.
function bubblesGeometry() {
  const pos:number[]=[], color:number[]=[], index:number[]=[];
  for (let i=0; i<19; i++) {
    const t=i/18, x=.19-t*1.32, z=Math.sin(i*2.4)*(.076+.132*t);
    const r=(.024+.028*(1-t))*(1+.23*Math.sin(i*4.2));
    const first=pos.length/3;
    pos.push(x,.008,z);
    color.push(.82,.97,1,.61-.33*t);
    for (let j=0; j<6; j++) {
      const angle=j*Math.PI/3;
      pos.push(x+r*Math.cos(angle),0,z+r*Math.sin(angle));
      color.push(.46,.87,.94,.04);
      index.push(first,first+1+j,first+1+(j+1)%6);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(color,4));
  geometry.setIndex(index);
  return geometry;
}

/** Read the displaced sea itself. A launch is much shorter than a wave
 * triangle, so the analytical crest can leave its keel above the mesh. */
export function boatSurfaceHeight(water: THREE.PlaneGeometry) {
  const p=water.getAttribute("position");
  const {width,height,widthSegments:nx,heightSegments:ny}=water.parameters;
  const sx=nx/width, sz=ny/height;
  return (x:number,z:number) => {
    const u=THREE.MathUtils.clamp(x*sx+.5*nx,0,nx);
    const v=THREE.MathUtils.clamp(z*sz+.5*ny,0,ny);
    const col=Math.min(nx-1,Math.floor(u)), row=Math.min(ny-1,Math.floor(v));
    const fx=u-col, fz=v-row, a=row*(nx+1)+col;
    const right=p.getZ(a+1), below=p.getZ(a+nx+1);
    return fx+fz<=1 ? p.getZ(a)*(1-fx-fz)+right*fx+below*fz
      : p.getZ(a+nx+2)*(fx+fz-1)+right*(1-fz)+below*(1-fx);
  };
}

function berth(ship: THREE.Group, unit: FormationUnit, order: number) {
  const type=unit.type;
  const kind=boatKind(type);
  const large=kind==="landing" || type==="fleet-aviation-ship" || type==="short-deck-aviation-ship" || type==="uncrewed-aviation-ship";
  const support=kind==="inspection" || kind==="survey";
  const edge=large ? .455 : support ? .41 : .335;
  const deck=kind==="landing" ? .239 : large ? .2 : support ? .14 : type==="stealth-littoral-corvette" ? .067 : .115;
  // Match the aft (+Z) side-gallery opening of this exact hull in maritimeArt.
  const length=large ? .361 : .221;
  const x=large ? -.88 : -.54;
  const rest=edge+length*.201+(kind==="survey" ? .02 : .012);
  const out=edge+(large ? .529 : .405);
  const subject: BoatSubject = {
    id:unit.key+"/boat", unit, role:null, aboard:false, kind, length, voyage:0,
    point:new THREE.Vector3(), height:0, yaw:0, heading:0, distance:0, visible:false,
    matrix:new THREE.Matrix4(),
  };
  return {ship,kind,edge,deck,x,rest,out,length,subject,delay:(order%5)*.3};
}

const ease=THREE.MathUtils.smoothstep;
const mix=THREE.MathUtils.lerp;
const tau=2*Math.PI;

export function createShipBoats(
  scene: THREE.Scene, ships: THREE.Group[],
  waterHeight: (x:number,z:number,time:number)=>number,
) {
  const bays: ReturnType<typeof berth>[]=[];
  for (const ship of ships) {
    const unit=ship.userData.formationUnit as FormationUnit | undefined;
    if (unit?.domain==="surface") bays.push(berth(ship,unit,bays.length));
  }
  const subjects=bays.map(bay=>bay.subject);
  const byId=new Map(subjects.map(subject=>[subject.id,subject]));
  function track(id:string) {
    const subject=byId.get(id);
    return subject && subject.height>0 ? subject : null;
  }
  if (!bays.length) return {subjects,track,update() {}, cull() {}, focus: (): THREE.Vector3|null => null};

  function batch(name:string, geometry:THREE.BufferGeometry, material:THREE.Material, count:number) {
    const mesh=new THREE.InstancedMesh(geometry,material,count);
    mesh.name=name;
    mesh.frustumCulled=false;
    mesh.userData.dreamEmissionExcluded=true;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.count=0;
    scene.add(mesh);
    return mesh;
  }
  const paint=new THREE.MeshStandardMaterial({flatShading:true,vertexColors:true,roughness:.34,metalness:.12,
    emissive:0x142733,emissiveIntensity:.36});
  // All four carried designs retain one shared material. Use the same
  // reflected ray as the mother ship, even while a boat hangs on davits.
  paint.customProgramCacheKey=()=>"embarked-crystal-1";
  paint.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 boatPoint;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nboatPoint=position;");
    shader.fragmentShader=shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 boatPoint;\n"+crystalCoatGLSL)
      .replace("#include <opaque_fragment>", `
        vec3 returnRay=reflect(-geometryViewDir,normal);
        vec3 seaRay=returnRay*mat3(viewMatrix);
        float angle=1.-clamp(dot(normal,geometryViewDir),0.,1.);
        float keyLight=0., power=.56;
        #if NUM_DIR_LIGHTS > 0
          keyLight=dot(returnRay,directionalLights[0].direction);
          power=clamp(.4*directionalLights[0].color.g,.24,1.);
        #endif
        vec3 sky=mix(vec3(.015,.081,.091),vec3(.49,.68,.83),smoothstep(-.19,.7,seaRay.y));
        float cut=boatPoint.y+.47*boatPoint.x*boatPoint.x;
        // The orange and safety-yellow bands remain warm.
        float stain=smoothstep(.08,.54,diffuseColor.r-diffuseColor.b);
        outgoingLight=crystalCoat(outgoingLight,sky*power,seaRay,angle,
          .32,cut,fwidth(seaRay.y+.23*seaRay.x-.14*seaRay.z+cut),power,.78-.64*stain,keyLight);
        #include <opaque_fragment>`);
  };
  const hulls=new Map<Kind, {mesh: THREE.InstancedMesh, slots: BoatSubject[]}>();
  for (const kind of new Set(bays.map(b=>b.kind))) {
    const count=bays.filter(b=>b.kind===kind).length;
    const mesh=batch("ship-boat-"+kind,boatGeometry(kind),paint,count);
    mesh.receiveShadow=true;
    hulls.set(kind,{mesh,slots:new Array<BoatSubject>(count)});
  }
  const gear=batch("ship-boat-davits",new THREE.BoxGeometry(1,1,1),
    new THREE.MeshStandardMaterial({roughness:.44,metalness:.33}),bays.length*4);
  const salt=new THREE.Color(silver), cable=new THREE.Color(0xceb67f);
  for (let i=0;i<bays.length*4;i++) gear.setColorAt(i,i%2 ? cable : salt);
  const spray=new THREE.MeshBasicMaterial({
    transparent:true,depthWrite:false,vertexColors:true,side:THREE.DoubleSide,forceSinglePass:true,
  });
  const foam=batch("ship-boat-wash",wakeGeometry(),spray,bays.length);
  foam.renderOrder=3;
  const tenders=hulls.get("inspection")?.mesh.instanceMatrix.count;
  const bubbles=tenders ? batch("ship-boat-bubbles",bubblesGeometry(),spray,tenders) : null;
  if (bubbles) bubbles.renderOrder=3;

  const target=new THREE.Vector3(), center=new THREE.Vector3(), scale=new THREE.Vector3();
  const root=new THREE.Vector3(), arm=new THREE.Vector3(), end=new THREE.Vector3(), hook=new THREE.Vector3();
  const segment=new THREE.Vector3(), midpoint=new THREE.Vector3(), up=new THREE.Vector3(0,1,0);
  const attitude=new THREE.Quaternion(), floating=new THREE.Quaternion(), rotation=new THREE.Quaternion();
  const pose=new THREE.Euler(), matrix=new THREE.Matrix4();
  const groups=[...hulls.values(),{mesh:gear,slots:null},{mesh:foam,slots:null}];
  if (bubbles) groups.push({mesh:bubbles,slots:null});
  const projection=new THREE.Matrix4(), frustum=new THREE.Frustum(), bounds=new THREE.Sphere();
  const streams=groups.map(({mesh,slots})=>{
    mesh.geometry.computeBoundingSphere();
    return {mesh,slots,range:{start:0,count:0},stride:mesh===gear?4:1};
  });
  // Called once after the tracking camera follows the launch. The body,
  // davits and surface traces can leave the view independently. Preserve
  // all four rods per station so their immutable alternating colors match.
  function cull(camera:THREE.Camera) {
    projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(projection,camera.coordinateSystem,camera.reversedDepth);
    for (const {mesh,slots,range,stride} of streams) {
      const matrices=mesh.instanceMatrix;
      const a=matrices.array, local=mesh.geometry.boundingSphere!;
      const {x,y,z}=local.center;
      let count=0;
      for (let start=0;start<mesh.count;start+=stride) {
        if (slots) slots[start].visible=false;
        for (let j=start;j<start+stride;j++) {
          // Read the packed affine transform in GPU precision. Davit boxes
          // have a zero centre and their middle column is the longest.
          const k=j*16;
          if(stride===4) {
            bounds.center.set(a[k+12],a[k+13],a[k+14]);
          } else {
            bounds.center.set(
              x*a[k]+y*a[k+4]+z*a[k+8]+a[k+12],
              x*a[k+1]+y*a[k+5]+z*a[k+9]+a[k+13],
              x*a[k+2]+y*a[k+6]+z*a[k+10]+a[k+14],
            );
          }
          let scaleSquared=a[k+4]**2+a[k+5]**2+a[k+6]**2;
          if(stride!==4) scaleSquared=Math.max(scaleSquared,
            a[k]**2+a[k+1]**2+a[k+2]**2,
            a[k+8]**2+a[k+9]**2+a[k+10]**2);
          bounds.radius=local.radius*Math.sqrt(scaleSquared);
          if (!frustum.intersectsSphere(bounds)) continue;
          if (slots) slots[start].visible=true;
          if (count!==start) matrices.array.copyWithin(count*16,start*16,(start+stride)*16);
          count+=stride;
          break;
        }
      }
      mesh.count=count;
      mesh.visible=count>0;
      if (count && count<matrices.count) {
        range.count=count*16;
        matrices.updateRanges.push(range);
      }
    }
  }
  let focused=false;
  function rod(a:THREE.Vector3,b:THREE.Vector3,width:number) {
    segment.subVectors(b,a);
    const span=segment.length();
    midpoint.lerpVectors(a,b,.5);
    rotation.setFromUnitVectors(up,segment.multiplyScalar(1/(span||1)));
    gear.setMatrixAt(gear.count++,matrix.compose(midpoint,rotation,scale.set(width,Math.max(width,span),width)));
  }

  function update(time:number, sinceLaunch:number|null, reduced:boolean, automatic=false) {
    focused=false;
    for (const {mesh} of groups) mesh.count=0;
    const solo=bays.length===1;
    let sceneReady=false;
    for (const bay of bays) {
      const {ship,kind,edge,deck,x,rest,out,length,delay,subject}=bay;
      subject.height=0;
      subject.visible=false;
      if (!ship.visible) continue;
      if(ship.matrixWorldAutoUpdate) {
        if (ship.parent===scene && !sceneReady) {
          scene.updateWorldMatrix(true,false);
          sceneReady=true;
        }
        ship.updateWorldMatrix(ship.parent!==scene,false);
      }
      const parent=ship.matrixWorld, e=parent.elements;
      const size=Math.sqrt(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);
      if (!(size>0)) continue;
      const t=sinceLaunch === null || (automatic && kind==="rescue") ? 0 : reduced ? 5.3 : Math.max(0,Math.min(16,sinceLaunch-delay));
      subject.voyage=t;
      const stage=Math.min(t,16-t);
      const reach=ease(stage,0,.93);
      const wet=ease(stage,.93,2.5);
      const release=ease(stage,2.5,3.28);
      const span=mix(rest,out,reach);
      const cradle=deck-(length>.3 ? .155 : .106);
      center.set(x,cradle,span);
      let dive=0;
      const boatLength=length*size;
      // Fully afloat craft take their rotation entirely from the sea.
      if(wet<1)attitude.setFromRotationMatrix(matrix.extractRotation(parent));
      if (wet>0) {
        // A closed, tangent-continuous orbit joins both ends of the lowering
        // path. In a group stay inside the parent's formation clearance.
        const phase=tau*ease(t,2.5,13.5);
        const rx=solo ? 1.34 : length>.3 ? .89 : .49;
        const rz=solo ? .696 : length>.3 ? .417 : .238;
        const sin=Math.sin(phase), cos=Math.cos(phase);
        center.x+=rx*sin;
        center.z+=rz*(1-cos);
        center.applyMatrix4(parent);
        const heading=Math.atan2(-e[2],e[0])-Math.atan2(rz*sin,rx*cos);
        const c=Math.cos(heading), s=Math.sin(heading), step=boatLength*.47;
        const seaTime=reduced ? 0 : time;
        const level=waterHeight(center.x,center.z,seaTime);
        const forward=waterHeight(center.x+c*step,center.z-s*step,seaTime);
        const side=waterHeight(center.x+s*step,center.z+c*step,seaTime);
        dive=kind==="inspection" ? ease(stage,5.57,7.21) : 0;
        const pitch=Math.atan2(forward-level,step);
        // YZX rotates +Z down for a positive roll. Compensate for pitch
        // so both the bow and the beam lie tangent to the sampled plane.
        const roll=Math.atan2((level-side)*Math.cos(pitch),step);
        floating.setFromEuler(pose.set(roll,heading,pitch,"YZX"));
        if (bubbles && dive>0) {
          const radius=boatLength*ease(dive,0,.18);
          midpoint.set(center.x,level+.012*size,center.z);
          scale.set(radius,.7*radius,radius*(1+.11*Math.sin(4*seaTime)));
          bubbles.setMatrixAt(bubbles.count++,matrix.compose(midpoint,floating,scale));
        }
        // Nose down as the inspection pod submerges, nose up on return.
        const bank=dive*(1-dive)*(t<8 ? -1 : 1);
        if (bank) attitude.setFromEuler(pose.set(roll,heading,pitch+bank,"YZX"));
        else if(wet===1)attitude.copy(floating);
        else attitude.slerp(floating,wet);
        center.y=mix(center.y,level-.29*size*dive,wet);
      } else center.applyMatrix4(parent);
      const {mesh,slots}=hulls.get(kind)!;
      // Keep the double precision transform for riders and camera targets.
      // The GPU's packed slot can belong to another boat on the next frame.
      subject.matrix.compose(center,attitude,scale.setScalar(boatLength));
      subject.point.set(0,kind==="inspection"?0:.069,0).applyMatrix4(subject.matrix);
      subject.height=boatLength;
      subject.distance=boatLength*1.87;
      subject.heading=Math.atan2(-subject.matrix.elements[2],subject.matrix.elements[0]);
      subject.yaw=subject.heading+.16;
      subject.visible=true;
      slots[mesh.count]=subject;
      mesh.setMatrixAt(mesh.count++,subject.matrix);
      if (!focused) {target.copy(center);focused=true;}

      // Two telescoping arms track the actual lifting points on the hull.
      // The lines reel up before the booms withdraw into the side gallery.
      const extension=reach*(1-ease(stage,3.28,4.11));
      for (let side=-1;side<=1;side+=2) {
        // The launch's lifting points flank the occupied deck pads. Keep the
        // line off the lookout, and above the landing craft's wheelhouse.
        const dx=length*(kind==="rescue" ? .414 : .28)*side;
        root.set(x+dx,deck-.027,edge).applyMatrix4(parent);
        arm.set(x+dx,deck-.027,mix(rest,out,extension)).applyMatrix4(parent);
        rod(root,arm,.012*size);
        const lift=kind==="landing" && side<0 ? .261 : kind==="rescue" && side>0 ? .136 : .115;
        hook.set(dx,lift*length,0).multiplyScalar(size).applyQuaternion(attitude).add(center);
        end.set(x+dx,deck-.042,mix(rest,out,extension)).applyMatrix4(parent);
        end.lerp(hook,1-release);
        rod(arm,end,.0039*size);
      }
      const wake=release*(1-ease(dive,0,.23));
      if (wake>0) {
        midpoint.copy(center);
        midpoint.y+=.012*size;
        midpoint.y+=.29*size*dive;
        foam.setMatrixAt(foam.count++,matrix.compose(midpoint,floating,scale.set(boatLength*wake,boatLength,boatLength*wake)));
      }
    }
    for (const {mesh} of groups) {
      mesh.instanceMatrix.clearUpdateRanges();
      mesh.visible=mesh.count>0;
      if (mesh.visible) mesh.instanceMatrix.needsUpdate=true;
    }
  }

  update(0,null,false);
  return {subjects,track,update,cull,focus:()=>focused?target:null};
}
