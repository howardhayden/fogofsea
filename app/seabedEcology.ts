import { finishStage } from "./finishStage";
import { coralRelief, stageReef, stageOuterReef, type Refuge } from "./reefCommunity";
import type { ReefPath } from "./reefSchool";
import type { ReefFish } from "./reefFish";
import { seededRandom, stableSeed, type SubsurfaceLifeProfile } from "./viewModel";
import { WILDLIFE_UNITS_PER_METRE } from "./wildlifeScale";

export const seabedLife = {
  // Typical span in metres. A plant's size measures its height. Colonies
  // describe the entire stand including the living tips of neighboring heads.
  damsel: ["Damselfish", .143], anthias: ["Anthias", .166], wrasse: ["Wrasse", .21],
  arcticCod: ["Arctic cod", .18], notothen: ["Antarctic rockcod", .26],
  staghorn: ["Branching coral", 1.75], table: ["Table coral", 2.3], boulder: ["Boulder coral", 2.5],
  fan: ["Sea fan", 1.15], sponge: ["Tube sponge", .85], vase: ["Glass sponge", 1.25],
  whip: ["Sea whip", 1.35], soft: ["Soft coral", .75],
  kelp: ["Oarweed", 4.1], sugar: ["Sugar kelp", 3.7], red: ["Red algae", .54],
  grass: ["Neptune grass", 1.05], wrack: ["Brown algae", .85], halimeda: ["Halimeda", .34],
  crab: ["Crab", .24], lobster: ["Spiny lobster", .68], shrimp: ["Shrimp", .18],
  star: ["Sea star", .35], brittle: ["Brittle star", .27], cucumber: ["Sea cucumber", .32],
  urchin: ["Sea urchin", .19], anemone: ["Anemone", .29],
} as const;

export type Resident = keyof typeof seabedLife;
export type Habitat = {
  name:string;
  visitor:ReefFish;
  rock:number;
  sand:number;
  // Canopy and encrusting species attach to rock. Apron species inhabit
  // the boundary between exposed stone and sediment. Repeated entries weight
  // the patch mosaic without introducing species from another region.
  canopy:Resident[];
  understory:Resident[];
  apron:Resident[];
  fauna:Resident[];
};

export const habitats: Record<string,Habitat> = {
  "pelagic-island-arc": {
    name:"Volcanic reef", visitor:"damsel", rock:0x685773, sand:0x87b5a1,
    canopy:["boulder","staghorn","boulder","staghorn"], understory:["halimeda","sponge","boulder"],
    apron:["halimeda","urchin","cucumber"], fauna:["lobster","crab","anemone","shrimp","star","urchin","cucumber"],
  },
  "western-tropical-passage": {
    name:"Table reef", visitor:"damsel", rock:0x916672, sand:0x9acbb9,
    canopy:["table","staghorn","table","fan","boulder"], understory:["soft","sponge","halimeda","staghorn"],
    apron:["cucumber","halimeda","star"], fauna:["anemone","lobster","crab","urchin","star","shrimp","cucumber"],
  },
  "equatorial-convergence": {
    name:"Channel wall", visitor:"anthias", rock:0x594571, sand:0x59899c,
    canopy:["fan","whip","fan","sponge"], understory:["soft","sponge","whip"],
    apron:["brittle","star","cucumber"], fauna:["shrimp","anemone","brittle","crab","star","cucumber"],
  },
  "temperate-strait": {
    name:"Seagrass meadow", visitor:"wrasse", rock:0x815067, sand:0x789b88,
    canopy:["wrack","fan","wrack","grass"], understory:["red","sponge","soft","wrack"],
    apron:["grass","grass","grass","cucumber"], fauna:["crab","anemone","urchin","shrimp","star","cucumber"],
  },
  "boreal-ice-gate": {
    name:"Kelp forest", visitor:"arcticCod", rock:0x534e6f, sand:0x5c8c91,
    canopy:["kelp","sugar","kelp","kelp"], understory:["red","sugar","red","soft"],
    apron:["brittle","urchin","star"], fauna:["urchin","crab","anemone","star","brittle","shrimp"],
  },
  "polar-archipelago": {
    name:"Arctic kelp beds", visitor:"arcticCod", rock:0x564b66, sand:0x4a7996,
    canopy:["sugar","sugar","kelp"], understory:["red","red","soft","sugar"],
    apron:["brittle","cucumber","star"], fauna:["anemone","star","urchin","shrimp","brittle","cucumber"],
  },
  "southern-ice-margin": {
    name:"Slope gardens", visitor:"notothen", rock:0x504775, sand:0x475879,
    canopy:["fan","whip","vase","fan"], understory:["vase","soft","whip"],
    apron:["cucumber","brittle","star"], fauna:["brittle","shrimp","anemone","star","cucumber","urchin"],
  },
  "austral-research-corridor": {
    name:"Sponge gardens", visitor:"notothen", rock:0x615474, sand:0x54889b,
    canopy:["vase","vase","soft","fan"], understory:["soft","whip","vase"],
    apron:["star","cucumber","brittle"], fauna:["star","anemone","brittle","shrimp","urchin","cucumber"],
  },
};

export function bottomHabitat(p:SubsurfaceLifeProfile) {
  const defaultId = {
    "reef-shelf":"pelagic-island-arc","pelagic-deep":"equatorial-convergence",
    "temperate-channel":"temperate-strait","polar-shelf":"boreal-ice-gate",
    "polar-trench":"southern-ice-margin","glacial-sound":"austral-research-corridor",
  }[p.key];
  const id = p.regionId && Object.hasOwn(habitats,p.regionId) ? p.regionId : defaultId;
  const habitat = habitats[id];
  const kinds = [...new Set([...habitat.canopy,...habitat.understory,...habitat.fauna,...habitat.apron,habitat.visitor])];
  return {id,habitat,kinds};
}

export const bedWidth = 72;
export const bedSegments = 184;
const step = bedWidth/bedSegments;
const tau = 2*Math.PI;

export function channelDistance(x:number,z:number) {
  return Math.abs(x-1.65-1.1*Math.sin(z*.21));
}

export function bedLevel(p:SubsurfaceLifeProfile, x:number,z:number) {
  const relief = .09*Math.sin(.73*x+Math.cos(z*.56))+.09*Math.cos(1.28*z+x*.16)+.15*Math.sin(.24*x-.28*z);
  if (p.seabedY!==null) return p.seabedY+relief;
  // A deep central cut stays open. The lighted slopes are accessible
  // on either side, with the Antarctic garden below the scattering layer.
  const u = Math.max(0,1-channelDistance(x,z)/4.7);
  return (p.key==="polar-trench" ? -8.45 : -7.05)+relief-15*u*u;
}

/** Interpolate exactly the same diagonal as Three's rotated plane. Small
 * animals must rest on the drawn triangles even on a sloping sand wave. */
export function sedimentHeight(p:SubsurfaceLifeProfile,x:number,z:number) {
  const a = Math.floor(x/step)*step, b = Math.floor(z/step)*step;
  const u = (x-a)/step, v = (z-b)/step;
  const left=bedLevel(p,a,b+step), right=bedLevel(p,a+step,b);
  if (u+v<=1) return left*v+right*u+(1-u-v)*bedLevel(p,a,b);
  return left*(1-u)+right*(1-v)+(u+v-1)*bedLevel(p,a+step,b+step);
}

export type Occupant = {
  kind: Resident;
  x:number; y:number; z:number; size:number; heading:number; phase:number;
  tint:number; id:number;
  // Colony cover merges neighboring growth at chart distance.
  stand:boolean;
  refuge?: Refuge;
  path?: ReefPath;
  lookout?: boolean;
};
export type Outcrop = {
  x:number; y:number; z:number; rx:number; rz:number; rise:number; angle:number;
  residents: Occupant[];
};
export type Garden = ReturnType<typeof planSeabed>;

// Small-scale relief of the shallow inspection ledge. The lighted nose is
// fairly level. Behind it, two broken parallel ridges shelter smaller animals.
export const crestWidth=.86;
export const crestSegments=104;
function contour(u:number,v:number,key:SubsurfaceLifeProfile["key"]) {
  const edge=Math.max(0,Math.min(1,(.43-Math.hypot(u,v))/.10));
  const apron=Math.max(0,Math.min(1,(v-.04)*28));
  const crest=Math.max(0,Math.min(1,(.083-v)*4.3));
  const x=u+.051*Math.sin(v*25+u*7);
  const seam=.42+.19*Math.cos(38*x)+.26*Math.sin(41*v+15*u)+.13*Math.sin(88*x-37*v);
  const grains=.39*Math.sin(125*u+41*v)*Math.cos(94*v)+.22*Math.sin(55*v-86*u);
  const form=key==="temperate-channel"?.36:key==="polar-shelf"?.56:key==="glacial-sound"?.73:1;
  return edge*(.002+.002*(1-.88*apron)*grains+form*crest*(.033+.106*seam));
}

// Project holdfasts onto the actual ridge triangles, including steep
// ridges where even a small gap shows up at invertebrate scale.
export function reefHeight(u:number,v:number,key:SubsurfaceLifeProfile["key"]) {
  const grid=crestWidth/crestSegments;
  const a=Math.floor(u/grid)*grid,b=Math.floor(v/grid)*grid;
  const x=(u-a)/grid,z=(v-b)/grid;
  const l=contour(a,b+grid,key),r=contour(a+grid,b,key);
  return x+z<1?z*l+x*r+(1-x-z)*contour(a,b,key): (1-x)*l+(1-z)*r+(x+z-1)*contour(a+grid,b+grid,key);
}

export function planSeabed(...args:Parameters<typeof stageGarden>) {
  return finishStage(stageGarden(...args));
}

export function* stageGarden(profile:SubsurfaceLifeProfile,seed:number) {
  const {id,habitat,kinds}=bottomHabitat(profile);
  const random=seededRandom(stableSeed(seed,id,"rock garden"));
  const choose=(set:Resident[])=>set[Math.floor(random()*set.length)];
  const outcrops:Outcrop[]=[];
  const residents:Occupant[]=[];
  const specimens=new Map<Resident,Occupant>();
  const deep=profile.seabedY===null;
  const polar=profile.key==="polar-shelf";
  const summer=profile.season==="summer";
  const p0=deep ? 7.8 : 4.44;
  const z0=3.59;

  function ledge(x:number,z:number,rx:number,rz:number,rise:number,angle:number) {
    const floor=sedimentHeight(profile,x,z);
    const y=Math.min(-5.04,floor+rise);
    const patch:Outcrop={x,y,z,rx,rz,rise:y-floor,angle,residents:[]};
    outcrops.push(patch);
    return patch;
  }
  function plant(patch:Outcrop,kind:Resident,x:number,z:number,scale:number,onSand=false,heading=random()*tau,stand=false) {
    const size=scale*seabedLife[kind][1]*WILDLIFE_UNITS_PER_METRE;
    const floor=onSand?sedimentHeight(profile,x,z):patch.y+(patch===site?surface(x-p0,z-z0):0);
    const resident:Occupant={kind,x,z,size,heading,stand,
      y:floor-size*(habitat.fauna.includes(kind)?.009:.041),
      phase:random()*tau,tint:random(),id:residents.length};
    patch.residents.push(resident);
    residents.push(resident);
    return resident;
  }

  // One sheltered inspection site per sector. The front terrace is a
  // nursery and feeding margin. Dense stands rise behind a grazed clearing.
  const site=ledge(p0,z0,.81,.76,.95,.08);
  const meadow=id==="temperate-strait";
  const relief=profile.key==="reef-shelf" || profile.key==="pelagic-deep"
    ? coralRelief(seed,id,crestWidth,crestSegments) : undefined;
  const surface=relief?.height ?? ((x:number,z:number)=>reefHeight(x,z,profile.key));
  const settlement=relief && {site,habitat,kinds,id,seed,relief,specimens,plant,
    span:(kind:Resident)=>seabedLife[kind][1]*WILDLIFE_UNITS_PER_METRE};
  if(settlement) {
    yield;
    yield* stageReef(settlement);
  } else {
    const canopyHeight=polar?1.28:1;
    const stepX=polar?.026:meadow?.019:.031;
    for(let row=0;row<13;row++) {
      for(let column=-10;column<=10;column++) {
        const x=(column+random()*.81-.4)*stepX;
        const z=.045-.028*(row+random()*.73);
        const gap=Math.sin(17*z)*.052-.023;
        if (Math.abs(x-gap)<.045 && row<7 || x*x+z*z>.345*.345)continue;
        const boundary=x<-.084+.061*Math.cos(14*z);
        const kind=meadow && !boundary ? "grass" : habitat.canopy[(Math.floor((x+.47)*8)+Math.floor(3*Math.sin(row*.23))+habitat.canopy.length)%habitat.canopy.length];
        const sporadic=choose(habitat.understory);
        const canopy=random()<.74 || row>7;
        plant(site,canopy ? kind : sporadic,p0+x,z0+z,(.76+random()*.63)*canopyHeight*(row<2?.74:1));
      }
    }
    // Keep a clear line of sight to every individual in the native picker.
    // Shorter species live in the foreground with the taller colonies behind.
    const sorted=kinds.filter(kind=>kind!==habitat.visitor).sort((a,b)=>seabedLife[a][1]-seabedLife[b][1]);
    let cursor=0;
    const offsets=sorted.map(kind=>{
      const radius=seabedLife[kind][1]*WILDLIFE_UNITS_PER_METRE*(polar?.42:.65)+.006;
      cursor+=radius;
      const x=cursor;
      cursor+=radius;
      return x;
    });
    sorted.forEach((kind,i)=>{
      const x=offsets[i]-cursor*.5;
      const z=.115+Math.cos(19*x)*.027;
      const member=plant(site,kind,p0+x,z0+z,1,false,kind==="fan"?.18:kind==="crab"?-.53:.42);
      specimens.set(kind,member);
    });
    for(let i=0;i<142;i++) {
      const angle=random()*tau, r=.16+random()*.215;
      const x=r*Math.cos(angle), z=r*Math.sin(angle);
      if(z<.025 || (z<.18 && Math.abs(x)<cursor*.55) || Math.abs(x)<.07 && z<.34)continue;
      plant(site,random()<.48 ? choose(habitat.fauna) : choose(habitat.understory),p0+x,z0+z,.7+random()*.65);
    }

    // Smaller neighbors fill interstices in each sheltered cove. Keep the
    // grazed strip clear around the labelled animals and their short routes.
    for(let i=0;i<550;i++){
      const angle=i*2.4;
      const r=.38*Math.sqrt(random());
      const u=r*Math.cos(angle),v=r*Math.sin(angle);
      if(v>.05 && v<.18 && Math.abs(u)<cursor*.54)continue;
      if(v>.18 && Math.abs(u)<.065 && random()>.3)continue;
      const colony=meadow && u>-.08 ? "grass" : choose(v>.13 ? habitat.apron : habitat.understory);
      plant(site,random()<.26?choose(habitat.fauna):colony,p0+u,z0+v,.46+random()*.78);
    }

    // Damselfish and anthias forage above cover. Wrasses space themselves
    // through the meadow. Rockcod hold a low station by individual sponges.
    const visitor=habitat.visitor;
    const rockcod=visitor==="notothen";
    const visitors=rockcod ? 8 : meadow ? 11 : polar ? 18 : 28;
    const drifting=seededRandom(stableSeed(seed,id,"reef-visitors"));
    for(let i=0;i<visitors;i++){
      const x=p0+(drifting()-.5)*(rockcod?.35:.21);
      const z=z0+(rockcod?.085:.052)+(drifting()-.5)*.078;
      const fish=plant(site,visitor,x,z,.76+drifting()*.46,false,0);
      fish.y=site.y+(rockcod?.024:polar?.145:.084)+drifting()*(rockcod?.017:.046);
      if(i===0)specimens.set(visitor,fish);
    }
    if(meadow){
      // A continuous rooted meadow with rocky margins for sessile animals.
      for(let i=0;i<1950;i++){
        if((i & 511)===0)yield;
        const x=.091+.19*Math.sin(i*2.4)*Math.sqrt(random());
        const z=-.083+.193*Math.cos(i*2.4)*Math.sqrt(random());
        if(z<.075+.026*Math.cos(27*x) && x*x+z*z<.34*.34)plant(site,"grass",p0+x,z0+z,.7+.72*random());
      }
    }
  }
  // Step down from the nursery onto an irregular, terraced spur. The
  // adjoining heads overlap below their living crowns, leaving crevices.
  yield;
  for(let i=0;i<25;i++){
    const a=i*2.4,r=.78+.92*(i/25)+random()*.14;
    const x=p0+Math.cos(a)*r,z=z0+Math.sin(a)*r*.87;
    if(deep && channelDistance(x,z)<4.2)continue;
    const width=.36+.27*random();
    const rise=(1.07-.52*i/25)*(.58+.41*random());
    const patch=ledge(x,z,width,width*.86,rise,a);
    patch.y=Math.min(patch.y,site.y-.07-.34*i/25);
    patch.rise=patch.y-sedimentHeight(profile,x,z);
    const colony=choose(habitat.canopy);
    for(let j=0;j<15;j++){
      const tx=x+.49*width*Math.sin(2.4*j)*Math.sqrt(random());
      const tz=z+.46*width*Math.cos(2.4*j)*Math.sqrt(random());
      const kind= j%3===0 ? choose(habitat.understory) : colony;
      const span=(.061+.121*random())*(meadow?.72:1);
      plant(patch,kind,tx,tz,span/(seabedLife[kind][1]*WILDLIFE_UNITS_PER_METRE),false,random()*tau,true);
      if(j%4===0)plant(patch,choose(habitat.fauna),tx+.02,tz+.025,.78+.39*random());
    }
  }

  // Broken spurs, outcrops and sandy channels at fleet scale. Colonies
  // form clumps around a dominant parent rather than a uniform confetti.
  for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++){
    if(j===-12)yield;
    const x=1.88*(i+.72*(random()-.5)),z=1.88*(j+.72*(random()-.5));
    const dist=Math.hypot(x-p0,z-z0);
    if(dist<2.1 || Math.hypot(x,z)>23 || (deep && channelDistance(x,z)<4.45)) continue;
    const current=.42*Math.sin(.57*x+.2*z)+.25*Math.cos(1.08*z-.23*x);
    if(random()>.76+current*.57)continue;
    const size=.58+.41*random()+.24*current;
    const n=2+Math.floor(3*random());
    const axis=2.1+.52*Math.sin(.38*x+.15*z);
    const parent=choose(habitat.canopy);
    for(let k=0;k<n;k++) {
      const angle=axis+.93*random()+k*2.4;
      const offset=k===0?0:size*(.75+.52*random());
      const rx=size*(k===0?1:.29+.43*random());
      const rz=rx*(.62+.41*random());
      const cx=x+Math.sin(angle)*offset, cz=z+Math.cos(angle)*offset;
      if (deep && channelDistance(cx,cz)<4.35 || Math.hypot(cx-p0,cz-z0)<1.06)continue;
      const patch=ledge(cx,cz,rx,rz,rx*(.29+.62*random())+.032,axis+random()*.42);
      const dominant=random()<.72?parent:choose(habitat.canopy);
      const count=k?5:10;
      const growth=polar && !summer ? .86 : 1;
      for(let a=0;a<count;a++){
        const bearing=a*2.4+random()*.33;
        const radius=Math.sqrt(random())*.52*Math.min(rx,rz);
        const tx=cx+Math.cos(bearing)*radius,tz=cz+Math.sin(bearing)*radius;
        const kind=a===1?choose(habitat.fauna):a%4===3?choose(habitat.understory):dominant;
        plant(patch,kind,tx,tz,(.73+.66*random())*growth);
      }
      // Broad contiguous banks are made of neighboring colonies. Reserve
      // their silhouettes for the distant pass. Individual tips and fronds
      // occupy the same ground once the camera gets close enough.
      const stands= k ? 7 : 16;
      for(let a=0;a<stands;a++){
        const bearing=a*2.4+.21*random();
        const radius=Math.sqrt((a+.33)/stands);
        const u=Math.cos(bearing)*radius*.64*rx,v=Math.sin(bearing)*radius*.62*rz;
        const tx=cx+u*Math.cos(patch.angle)+v*Math.sin(patch.angle);
        const tz=cz+v*Math.cos(patch.angle)-u*Math.sin(patch.angle);
        const kind=a%4===0?choose(habitat.canopy):dominant;
        const width=(.21+.27*random())*Math.min(.70,rx);
        const span=kind==="grass" || kind==="wrack" || kind==="whip"?width*.53:width;
        plant(patch,kind,tx,tz,span*growth/(seabedLife[kind][1]*WILDLIFE_UNITS_PER_METRE),false,random()*tau,true);
      }
      if(!k)for(let a=0;a<8;a++){
        const tx=cx+rx*(1.11+random()*.49),tz=cz+rz*(random()-.5)*1.9;
        if(deep && channelDistance(tx,tz)<4)continue;
        plant(patch,choose(habitat.apron),tx,tz,.72+.5*random(),true);
      }
    }
  }
  if(settlement)yield* stageOuterReef(settlement,outcrops);
  return {id,habitat,kinds,site,outcrops,residents,specimens,surface,homes:relief?.homes??[]};
}
