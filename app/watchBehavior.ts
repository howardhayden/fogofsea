import { MathUtils } from "three";
import type { Station } from "./deckWatch";
import { SailorMood, type SailorMoodId, type SailorVariant, type SailorWeather } from "./sailorArt";
import { seededRandom, stableSeed } from "./viewModel";

export type WatchEnvironment = {
  seed: number; weather: SailorWeather; wind: number; windHeading: number;
  seaState: number; result: boolean|null; reduced: boolean;
};
export function uniformWeather(climate:string, time:string, season:string, precipitation:string, storm:boolean, wind:number):SailorWeather {
  if (storm || wind>=40) return "storm";
  if (climate==="arctic" || climate==="antarctic" || precipitation==="snow") return "cold";
  if (precipitation==="rain") return "rain";
  if (time==="day" && season==="summer") return "heat";
  return "fair";
}

// Species order is fox, penguin, rabbit, tree frog, cat, pup. Keep the
// original fox, frog and pup offsets and give each one a watchmate.
const lookOffset=[0,0,1,1,2,2];
const variants:readonly SailorVariant[]=["classic","harbor","arctic"];

// Deal one shuffled bag at a time, with an independent dye and temperament
// for each animal. The shuffle never selects a post, a rank, or a uniform.
export function watchRoster(seed:number, hull:string, count:number) {
  const random=seededRandom(stableSeed("watch",seed,hull));
  const firstLook=stableSeed("watch-variant",seed,hull);
  const bag=lookOffset.map((_,species)=>species);
  return Array.from({length:count},(_,index)=>{
    if(index%bag.length===0) for(let i=bag.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [bag[i],bag[j]]=[bag[j],bag[i]];
    }
    // Each bag shows each look twice. Rotate without consuming a random
    // draw that would change an existing sailor's traits.
    const species=bag[index%bag.length];
    const variant=variants[(firstLook+lookOffset[species]+Math.floor(index/bag.length))%variants.length];
    return {
      species, variant, dye:Math.fround(random()), temperament:random(),
      offset:Math.fround(random()*6.28), pace:.78+.39*random(), delay:.06+.48*random(),
    };
  });
}
type Character=ReturnType<typeof watchRoster>[number];

export function watchReaction() {
  return {mood:SailorMood.neutral as SailorMoodId, strength:0, brace:0, lean:0,
    nod:0, gaze:0, gesture:0, yaw:0, work:0, glyph:0, cue:0, cueAt:-Infinity};
}
export type Reaction=ReturnType<typeof watchReaction>;
export type WatchEvents={
  aircraft:number; launch:number; flash:number; selectedAt:number; whistleAt:number;
  warning:boolean; turn:number; bearing:number; heel:number; surge:number; aloft:boolean;
  windAngle:number; relief:number; aboard:boolean; highlighted:boolean;
};

const ease=MathUtils.smoothstep;
export function passageTime(time:number,character:Character) {
  // A monotone clock lets two parcels pause at their own delivery points
  // while still agreeing exactly with the focus camera after a skipped frame.
  const p=character.offset, age=time*character.pace;
  return age + p*2.5 + .72*Math.sin(age*.53+p)+.94*Math.sin(age*.24+2.8*p);
}

// Every post on the same moving deck feels the same swell, wind and roll.
// Compute these inputs once per hull. Keep the gust phase, lean and reaction
// timing personal to each member of the watch.
export function deckForces(e:WatchEvents,env:WatchEnvironment,t:number,
  out={wind:0,gust:0,heel:0,sea:0}) {
  out.wind=Math.min(1,env.wind/55);
  out.gust=.66+.21*Math.sin(.94*t);
  out.heel=ease(Math.abs(e.heel),.024,.17);
  out.sea=.18*ease(env.seaState,3,8);
  return out;
}

export function respond(out:Reaction,s:Station,animal:Character,e:WatchEvents,env:WatchEnvironment,t:number,stride:number,
  forces=deckForces(e,env,t)) {
  const {temperament:v,offset:p,delay}=animal;
  const phase=t*animal.pace;
  const check=ease(Math.sin(phase*.95+p)+.48*Math.sin(.494*phase-p),-.32,.84);
  const answer=ease(Math.cos(phase*.59-p)+.4*Math.sin(phase*.86+p),.35,1.2);
  const rough=env.weather==="storm";
  const wet=rough || env.weather==="rain";
  const watch=s.duty==="sight" || s.duty==="bridge";
  const deck=s.duty==="boat" || s.duty==="care";
  const flight=s.duty==="flight";
  const gust=forces.wind*(forces.gust+.13*Math.cos(2.23*t+p));
  const heel=forces.heel;
  out.brace=Math.min(1,gust*.79+heel*.75+e.surge*.83+forces.sea);
  out.lean=MathUtils.clamp(Math.sin(e.windAngle-s.yaw)*gust-4*e.heel,-1,1);
  out.work=s.role==="signal" ? s.task : s.task*(.23+.77*check);
  out.nod=.14*check;
  out.gaze=watch?.22*answer:s.duty==="plant"?-.57*check:0;
  out.gesture=answer*(s.role==="captain"?.18:.46);
  out.yaw=s.route?0:(.15+.27*Number(watch))*(check-.58*answer-.35);
  out.mood=check>.62 ? SailorMood.focus:SailorMood.neutral;
  out.strength=.66;
  let cue=0;
  if(s.tool==="clipboard"){out.gaze=-.73*check;out.nod=.49*check;out.gesture=check;}
  if(s.tool==="rope" || s.tool==="supplies" || s.role==="deckhand"){
    out.gaze=-.36*(1-stride);out.gesture=.7*(1-stride);out.nod=.39*answer*(1-stride);
  }
  if(wet) {
    out.mood=v<.22 ? SailorMood.worried : v<.54 || rough ? SailorMood.grumpy:SailorMood.focus;
    out.strength=rough?.92:.64;
    out.gaze-=gust*.29;
  } else if(env.weather==="cold" && check<.21 && v<.52) {
    out.mood=SailorMood.tired;
  } else if(env.weather==="heat" && v>.68 && answer>.62) {
    out.mood=SailorMood.tired;out.nod=.34;out.gesture=.84;
  }
  const age=t-e.selectedAt;
  if(e.highlighted && age<3.6 && !env.reduced) {
    const nod=ease(age,.49,.92)*(1-ease(age,1.96,3.55));
    out.gesture=nod;
    out.nod=nod*(.65+.35*Math.sin(8*age));
    if(age>.55 && age<2.99) {
      out.mood=rough ? v>.5?SailorMood.angry:SailorMood.grumpy :
        wet ? SailorMood.worried : v<.33 && age<1.54 ? SailorMood.surprise :
        v>.82 && s.role!=="captain" ? (env.weather==="heat"?SailorMood.tired:SailorMood.grumpy) :
        v>.57 && s.role!=="captain" ? SailorMood.relieved : SailorMood.joy;
      out.strength=.97;
      cue=1;
    }
  }
  if(env.result!==null){
    out.mood=env.result ? v<.51?SailorMood.relieved:SailorMood.joy : v<.38?SailorMood.tired:SailorMood.worried;
    out.strength=.94;
    out.gesture=env.result?.91:.08;
    out.gaze=env.result?.49:-.52;
    cue=2;
  }
  if(e.launch>0 && e.launch<16 && deck) {
    // The lowering and recovery crews track the real boat rather than a
    // second, separately animated copy. The launch passengers face the host.
    const attention=ease(e.launch,0,.79)*(1-ease(e.launch,15.57,16));
    const handling=e.launch<3.15 || e.launch>12.95;
    out.yaw=e.turn*attention;
    out.nod=.16*check;
    out.gaze=(e.aboard?.41:-.43)*attention;
    out.work=(handling?.97:.29)*attention;
    out.gesture=handling?.93:.38;
    out.mood=e.launch<1.46?SailorMood.surprise:e.launch>14.1?SailorMood.relieved:SailorMood.focus;
    out.strength=.89;
    if(handling)cue=e.launch<3.15?3:4;
  }
  if(e.aircraft>.001 && (flight || watch)) {
    const attention=e.aircraft*(flight?1:.69);
    out.yaw=e.bearing*attention;
    out.gaze=e.aloft?.83*attention:-.19*attention;
    out.work=s.task+(1-s.task)*attention;
    out.gesture=attention;
    out.mood=flight?SailorMood.focus:SailorMood.surprise;
    out.strength=.95;
    if(watch)cue=5;
  } else if(e.relief>0 && flight && !rough) {
    out.mood=SailorMood.relieved;out.gesture=e.relief;out.gaze=.6*e.relief;
    out.strength=e.relief;cue=6;
  }
  const heard=t-e.whistleAt-delay;
  if(heard>=0 && heard<3.12 && (watch || s.role==="signal" || e.warning)){
    const attention=ease(heard,0,.35)*(1-ease(heard,2,3.1));
    out.gesture=attention;out.nod=attention;
    out.gaze=.37*attention;
    out.yaw+=.57*attention*(s.z>0?1:-1);
    out.mood=e.warning?SailorMood.surprise:SailorMood.focus;
    out.strength=.96;
    cue=7;
  }
  if(e.surge>.18 || (rough && (e.flash>.76+delay*.3 || heel>.81))) {
    out.mood=e.surge>.56 ? SailorMood.surprise : v<.31 ? SailorMood.angry :
      v>.63 ? SailorMood.worried : SailorMood.grumpy;
    out.strength=1;out.nod=.62*heel;
    out.gaze=Math.max(e.flash,e.surge)*.74;
    out.gesture=1;out.work*=.34;
    cue=8;
  }
  if(cue!==out.cue){
    out.cue=cue;
    if(cue && (t-out.cueAt>1.75 || cue===1 || cue===8)) out.cueAt=t;
  }
  const life=t-out.cueAt-(cue===1?.06:delay);
  out.glyph=cue && out.mood!==SailorMood.focus && !env.reduced ?
    ease(life,0,.18)*(1-ease(life,.83,1.27)) : 0;
}
