import { finishStage } from "./finishStage";
import type { Occupant, Outcrop, Habitat, Resident } from "./seabedEcology";
import { stageFeedingTracks } from "./reefSchool";
import { stageInterstices, interstices, type Crevice } from "./reefShelter";
import { seededRandom, stableSeed } from "./viewModel";

export type Refuge = {
  home:Crevice;
  side:number; reach:number; lift:number; offset:number; period:number;
};

const tau=2*Math.PI;
const spiral=2.3999632;

// Only a thin bed of coral sand remains below the living framework.
// Its ripple height is shared with feet and shadows. The relief above
// this surface comes entirely from the individual colonies.
export function coralRelief(seed:number,region:string,width:number,segments:number) {
  const phase=seededRandom(stableSeed(seed,region,"reef sand"))()*tau;
  const grid=width/segments,pitch=segments+1;
  const heights=new Float32Array(pitch*pitch);
  for(let j=0;j<pitch;j++)for(let i=0;i<pitch;i++){
    const u=i*grid-width/2,v=j*grid-width/2;
    const ripple=Math.sin(91*u-42*v+phase+1.3*Math.sin(26*v+u*12));
    const edge=Math.max(0,Math.min(1,(width/2-Math.hypot(u,v))/.06));
    heights[j*pitch+i]=edge*(.0014+.00022*ripple+.00047*Math.cos(21*u+17*v));
  }
  function height(u:number,v:number) {
    const gx=Math.max(0,Math.min(1,u/width+.5))*segments;
    const gz=Math.max(0,Math.min(1,v/width+.5))*segments;
    const i=Math.min(segments-1,Math.floor(gx)),j=Math.min(segments-1,Math.floor(gz));
    const x=gx-i,z=gz-j,k=i+j*pitch;
    const a=heights[k+pitch],b=heights[k+1];
    return x+z<1 ? z*a+x*b+(1-x-z)*heights[k] : (1-x)*a+(1-z)*b+(x+z-1)*heights[k+pitch+1];
  }
  return {homes:[] as Crevice[],height,phase};
}

type Settlement={
  site:Outcrop; habitat:Habitat; kinds:Resident[]; id:string; seed:number;
  relief:ReturnType<typeof coralRelief>;
  specimens:Map<Resident,Occupant>;
  span:(kind:Resident)=>number;
  plant:(patch:Outcrop,kind:Resident,x:number,z:number,scale:number,onSand?:boolean,heading?:number)=>Occupant;
};

// A sequence of generations advances across the seabed. Daughter colonies
// start on the shoulder of a parent, expand towards open water, then
// fork again. The leeward side of each tongue grows thinner and lower.
export function settleReef(...args:Parameters<typeof stageReef>) {
  return finishStage(stageReef(...args));
}

export function* stageReef(s:Settlement){
  const {site,habitat,kinds,id,seed,relief,specimens,span,plant}=s;
  const random=seededRandom(stableSeed(seed,id,"coral accretion"));
  const wall=id==="equatorial-convergence", table=id==="western-tropical-passage";
  const {height,phase}=relief;
  const select=(set:Resident[])=>set[Math.floor(random()*set.length)];
  const settle=(kind:Resident,x:number,z:number,size:number)=>plant(site,kind,x,z,size/span(kind));
  const crown=(x:number,z:number):Resident=>{
    const pigment=Math.sin(39*x+phase)+Math.sin(39*z+16*x)+.68*Math.cos(67*z-41*x);
    if(wall)return pigment>.44?"fan":pigment<-.88?"sponge":"soft";
    if(table && pigment>-.28)return "table";
    return pigment<(table?-1.32:-.93)?"boulder":"staghorn";
  };
  const basal=wall?"sponge":"boulder";
  const floor=(x:number,z:number)=>site.y+height(x-site.x,z-site.z);
  function grow(kind:Resident,x:number,z:number,w:number,y:number,hue:number) {
    const m=settle(kind,x,z,w);
    m.tint=Math.max(.016,Math.min(.984,hue+.12*(random()-.5)));
    m.y=y;
    return m;
  }
  const spread=wall?.81:1;
  function head(x:number,z:number,w:number,tall:boolean) {
    const hue=.5+.48*Math.cos(27*x-19*z+phase)*Math.sin(13*x+33*z);
    const kind=crown(x,z);
    const base=floor(x,z)-.075*w;
    grow(basal,x,z,w,base,hue);
    // Broad, lumpy plinths accrete into one another. Each new layer sits
    // inside the layer below, with the growing side spilling over the edge.
    let y=base+w*(wall?.38:.32);
    const shear=tau*random();
    if(tall){
      x+=.1*w*Math.cos(shear); z+=.1*w*Math.sin(shear);
      grow(basal,x,z,w*.89,y,hue);
      y+=w*.27;
      if(z<site.z+.054 && Math.sin(34*x+phase)+Math.cos(37*z)>.37){
        grow(basal,x,z,w*.76,y,hue-.13);
        y+=w*.258;
      }
    }
    const top=kind==="boulder" && !wall?"staghorn":kind;
    grow(top,x,z,w*(.61+random()*.34),y,hue);
    const buds=tall?6:4;
    for(let k=0;k<buds;k++){
      const a=shear+spiral*k;
      const r=w*(.20+.098*random());
      const u=x+r*Math.cos(a),v=z+r*Math.sin(a);
      const stem=k===0||random()<.48?kind:select(habitat.canopy);
      const size=w*(.39+.31*random())*spread;
      const foot=y-w*(.052+.20*k/buds);
      grow(stem,u,v,size,foot,hue+.24*Math.sin(a));
      if(k%2===0) {
        const tip=random()<.57?stem:select(habitat.understory);
        grow(tip,u+.21*size*Math.cos(a),v+.21*size*Math.sin(a),size*(.51+.4*random()),
          foot+.15*size,hue+.22*Math.cos(a));
      }
    }
  }
  // Broad, linked buttresses at the back break into finer branching
  // fingers towards the diver. The winding lanes are left open to fish.
  for(let finger=-5;finger<=5;finger++) {
    yield;
    const a=phase+finger*2.19;
    const end=.152+.036*Math.sin(a)+.018*random()-(finger===0?.079:0);
    let step=0;
    for(let v=-.267;v<end;step++){
      const u=finger*.056+.028*Math.sin(18*v+a)+.012*Math.cos(43*v+a)+.007*(random()-.5);
      const w=(.054+.020*random())*(1-.44*Math.max(0,v+.06)/.25);
      if(u*u+v*v<.133) {
        const tall=v<.04 || Math.sin(a+v*33)>.69;
        head(site.x+u,site.z+v,w,tall);
        if(step%2===0 || random()<.34){
          const off=(step%4===0?-1:1)*w*.52;
          head(site.x+u+off,site.z+v+.009,w*(.51+.34*random()),false);
        }
      }
      v+=w*(.58+.18*random());
    }
  }
  // Smaller recruits take the margins of older heads. No uniform layer
  // of independently scattered props or rocks under the branch network.
  yield;
  const founders=site.residents.length;
  for(let i=0;i<founders;i++){
    const m=site.residents[i];
    if(m.kind!==basal || m.y>site.y+.003)continue;
    const bearing=tau*random();
    for(let j=0;j<3;j++){
      const angle=bearing+j*spiral;
      const x=m.x+Math.cos(angle)*m.size*.448,z=m.z+Math.sin(angle)*m.size*.448;
      const kind=select(j===2?habitat.apron:habitat.understory);
      const size=Math.min(span(kind),m.size*.48)*(.66+random()*.51);
      grow(kind,x,z,size,floor(x,z)-size*.035,m.tint-.13);
    }
  }
  // Along the front margin, the fast-growing fronds form low, tapering
  // thickets. Their irregular spacing makes a series of narrow cuts.
  for(let k=0;k<14;k++){
    const a=phase+1.74*k;
    const x=site.x-.232+.035*k+.005*Math.sin(a);
    const z=site.z+.155+.019*Math.sin(a*2);
    const size=.022+.013*random();
    if(k%4!==2)head(x,z,size,false);
    for(let j=0;j<3;j++){
      const u=x+.012*Math.sin(a+j),v=z-.018+j*.019;
      const kind=wall?select(habitat.canopy):table&&j===0?"table":"staghorn";
      grow(kind,u,v,.024+.015*random(),floor(u,v)-.001,.43+.36*Math.sin(a));
    }
  }
  // Keep inspectable specimens on the outside fringe, in contact with
  // a smaller generation of the same stand. Leave the lens approach clear.
  const small=kinds.filter(k=>k!==habitat.visitor && !["crab","lobster","shrimp"].includes(k));
  small.sort((a,b)=>span(b)-span(a));
  let cursor=-.186;
  for(const kind of small){
    const w=span(kind);
    const x=site.x+cursor+.65*w;
    const z=site.z+.226+.012*Math.sin(28*cursor+phase);
    cursor+=1.3*w+.012;
    const m=plant(site,kind,x,z,1,false,kind==="fan"?.18:.42);
    m.lookout=true;
    if(kind==="boulder")m.y-=.09*w;
    for(let j=0;j<8;j++){
      const a=.11+j*.413;
      const u=x+Math.cos(a)*w*.82,v=z-Math.sin(a)*w*.82;
      const bud=select(habitat.understory);
      settle(bud,u,v,Math.min(span(bud),w*(.29+.33*random())));
    }
    specimens.set(kind,m);
  }
  yield;
  const gaps=yield* stageInterstices(site,floor,22,true);
  yield;
  populate(s,site,gaps,random);
  yield;
  const routes=yield* stageFeedingTracks(site,height);
  routes.forEach((points,i)=>{
    const number=i<4?17:9;
    const offset=[1.18,3.58,3.72,.53,2.45,4.3][i];
    for(let j=0;j<number;j++) {
      const fish=settle(habitat.visitor,site.x,site.z,span(habitat.visitor)*(.88+.46*random()));
      fish.path={points,guide:i===0 && j===8,speed:(i%2?1:-1)*(.29+i*.021),offset:offset+.085*j+.066*random(),
        lane:(random()-.5)*.012,drift:random()*.014};
    }
  });
}

function populate(s:Settlement,o:Outcrop,homes:Crevice[],random:()=>number) {
  const {habitat,plant,specimens,relief,site,span}=s;
  let viewScore=-Infinity;
  const walkers=habitat.fauna.filter(k=>k==="lobster"||k==="crab"||k==="shrimp").sort((a,b)=>span(b)-span(a));
  for(let i=0;i<homes.length;i++){
    const home=homes[i],kind=walkers[(i+(o===site?0:relief.homes.length))%walkers.length];
    relief.homes.push(home);
    const specimen=!specimens.has(kind);
    const m=plant(o,kind,home.x,home.z,specimen?1:Math.min(1,.65*home.size/span(kind)),false,home.yaw-(kind==="crab"?1:1.18));
    m.refuge={home,side:random()-.5,reach:.48,lift:0,period:7+random()*6,offset:specimen?.13:random()};
    if(specimen)specimens.set(kind,m);
    const n=home.size>.016?5:3;
    for(let j=0;j<n;j++) {
      const fish=plant(o,habitat.visitor,home.x,home.z,.83+.40*random());
      fish.refuge={home,side:(j%2?1:-1)*(.25+random()*.58),reach:1.08+random()*.98,
        lift:.43+random()*.79,offset:(j/n+.17*random()+i*.29)%1,period:3.8+random()*3.3};
      if(o===site && j===1){
        // Inspect a forager whose whole run passes through an open lane.
        // Large overhangs are often well above the roots that frame the gap.
        const r=fish.refuge;
        const end=home.size*r.reach;
        const side=home.size*r.side;
        let margin=fish.size*3;
        for(let k=0;k<o.residents.length;k++){
          const q=o.residents[k];
          const dx=q.x-home.x,dz=q.z-home.z;
          if(q.refuge || dx*dx+dz*dz>(end*2+q.size+margin)**2)continue;
          const along=dx*home.sin+dz*home.cos;
          const t=Math.min(1,Math.max(0,along/end));
          const lateral=dx*home.cos-dz*home.sin-side*t*t;
          const y=home.y+home.size*(.30+r.lift*t*t);
          const dy=Math.max(0,q.y-y,y-q.y-.75*q.size);
          const clearance=Math.sqrt(lateral*lateral+(along-end*t)**2+dy*dy)-q.size*.44;
          margin=Math.min(margin,clearance);
        }
        const score=margin/fish.size+.28*home.cos-.28*Math.abs(r.side);
        if(score>viewScore){
          viewScore=score;
          specimens.set(habitat.visitor,fish);
        }
      }
    }
  }
}

export function settleOuterReef(s:Settlement,ledges:Outcrop[]) {
  return finishStage(stageOuterReef(s,ledges));
}

export function* stageOuterReef(s:Settlement,ledges:Outcrop[]) {
  const random=seededRandom(stableSeed(s.seed,s.id,"outer reef"));
  const front=s.habitat.canopy;
  for(let j=1;j<ledges.length;j++){
    if((j & 31)===1)yield;
    const o=ledges[j];
    if(j>25 && (o.rx<.54 || random()>.24))continue;
    const yaw=o.angle+random()*tau;
    const radial=.44*Math.min(o.rx,o.rz);
    const x=o.x+radial*Math.sin(yaw),z=o.z+radial*Math.cos(yaw);
    // Extend an existing bank in a staggered run of interlocking buds.
    for(let k=0;k<26;k++){
      const d=(k-12)*.009;
      const r=.023*Math.sin(k*.84)+random()*.022;
      const kind=front[(j+Math.floor(k/3))%front.length];
      const u=x+d*Math.cos(yaw)+r*Math.sin(yaw),v=z-d*Math.sin(yaw)+r*Math.cos(yaw);
      if(Math.hypot(u-o.x,v-o.z)<.64*Math.min(o.rx,o.rz))s.plant(o,kind,u,v,.57+.72*random());
    }
    populate(s,o,interstices(o,()=>o.y,1,false),random);
  }
}
