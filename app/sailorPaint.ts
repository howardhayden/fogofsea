import * as THREE from "three";
import { finishStage } from "./finishStage";

// One small tiling plate of brush marks for the whole watch. Four masks
// store the ground, dry brush, broken stipple and paper tooth. A mip chain
// keeps the smallest strokes from crawling when the ship rolls away.
const width=256;
let impression: Uint8Array<ArrayBuffer> | undefined;
let printing:ReturnType<typeof print> | undefined;

function* print() {
  let state=843291;
  const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const paper=new Uint8Array(width*width*4);
  for(let i=0;i<paper.length;i+=4) {
    paper[i]=128;
    paper[i+1]=128;
    paper[i+3]=Math.round(255*random());
  }
  function dab(channel:number,x:number,y:number,rx:number,ry:number,lean:number,gain:number) {
    const x0=Math.floor(x), y0=Math.floor(y), w=Math.ceil(rx), h=Math.ceil(ry);
    for(let v=-h;v<=h;v++) {
      const j=v/ry, line=Math.round(lean*v);
      for(let u=-w;u<=w;u++) {
        const t=u/rx, edge=1.-t*t-j*j;
        if(edge<=0) continue;
        const i=(((y0+v)&255)*width+((x0+line+u)&255))*4+channel;
        const alpha=Math.min(1,edge*3)*(.56+.44*random());
        paper[i]=Math.max(0,Math.min(255,paper[i]+gain*alpha));
      }
    }
  }
  for(let i=0;i<740;i++) {
    if((i&15)===0) yield;
    const x=width*random(), y=width*random(), lean=(random()-.5)*.9;
    dab(0,x,y,5+random()*9,6+random()*14,lean,(random()-.5)*78);
    for(let j=0;j<13;j++) {
      const h=4+random()*8;
      dab(1,x+random()*17-8,y+random()*17-8,.65+random()*1.28,h,lean+.15*random(),(random()-.5)*144);
    }
  }
  yield;
  for(let i=0;i<38;i++) {
    const x=width*random(), y=width*random();
    for(let j=0;j<15;j++) {
      const dx=(random()-.5)*31, dy=(random()-.5)*19;
      dab(2,x+dx,y+dy,1+random()*2.1,1.4+random()*2.6,.21+dx*.03,122+random()*120);
    }
  }
  return paper;
}

// A single in-progress print can be resumed by another view, even if the
// first one was dismissed. Only the immutable pixels outlive this job.
export function* prepareSailorPaint() {
  while(!impression) {
    const part=(printing??=print()).next();
    if(!part.done) {
      yield;
      continue;
    }
    impression=part.value;
    printing=undefined;
  }
  return impression;
}

export function sailorPaint() {
  const pixels=impression??finishStage(prepareSailorPaint());
  const texture=new THREE.DataTexture(pixels,width,width,THREE.RGBAFormat);
  texture.name="Deck watch · brush impressions";
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.magFilter=THREE.LinearFilter;
  texture.minFilter=THREE.LinearMipMapLinearFilter;
  texture.generateMipmaps=true;
  texture.needsUpdate=true;
  return texture;
}

// Variants run from dark to pale within each animal family. The same
// per-instance value controls the paws, cheek tufts and ear backs.
const families = [
  [0x843833,0xd05b28,0xf37a21,0xf79c48,0xb9a7a0,0xffebd2],
  [0x202338,0x30364e,0x354267,0x31526c,0x514b64,0x697587],
  [0x9f715e,0xc28c73,0xbea5a7,0xe5ac88,0xdac6c1,0xffeedd],
  [0x208a73,0x4bb28d,0x86c650,0x95bc3b,0xc7cd5a,0x65c3b3],
  [0x896559,0x9b9898,0xc09f83,0xe99559,0xffbf7b,0xf5dfc5],
  [0x9c6140,0xc69361,0xbda99d,0xe7ac77,0xf3d397,0xffebc9],
];
const furDyes=families.flat().map(hex=>
  "vec3("+new THREE.Color(hex).toArray().map(c=>c.toFixed(5)).join(",")+")"
);
export const sailorCoats=/* glsl */`
vec3 sailorFur(vec3 base) {
  const vec3 swatch[36]=vec3[36](${furDyes.join(",")});
  int family=int(sailorForm.x);
  int index=int(clamp(crewEmotion.x*6.,0.,5.));
  vec3 colour=swatch[family*6+index];
  if(sailorForm.z==2.)return mix(base,colour*.41,.51);
  return colour;
}
`;

export const clothLight=/* glsl */`
  // The colour masks move with the skin, not the camera. Blend the three
  // projections so marks cross tapered faces and rounded ears continuously.
  vec3 local=sailorLocal.xyz;
  float kind=floor(sailorPaint.x+.5);
  vec3 rest=abs(sailorAxis.xyz);
  vec3 weight=rest*rest;
  weight*=weight;
  weight/=max(.001,dot(weight,vec3(1.)));
  vec3 page=local*1.31+vec3(.17*sailorPaint.y,.12,.071*sailorPaint.y);
  vec4 pigment=texture2D(brushPrint,page.zy)*weight.x
              +texture2D(brushPrint,page.xz)*weight.y
              +texture2D(brushPrint,page.xy)*weight.z;
  float tooth=pigment.w-.5, grain=pigment.y-.5, wash=pigment.r-.5;
  float up=smoothstep(-.8,.9,normal.y);
  vec3 view=normalize(vViewPosition);
  float nv=clamp(dot(normal,view),0.,1.);
  float rim=(1.-nv)*(1.-nv);
  vec3 reflection=reflect(-view,normal);
  vec3 ray=reflection*mat3(viewMatrix);
  float footprint=fwidth(ray.y+.23*ray.x-.14*ray.z);
  bool fur=kind==1. || kind==7. || kind==10. || kind==11. || kind==13. || kind==16.;
  bool fabric=kind==3. || kind==4. || kind==5. || kind==15. || kind==17. || kind==18. || kind==28.;
  float highlights=clamp(dot(diffuseColor.rgb,vec3(.33,.53,.14))*3.,.0,1.);
  // Copper from the water and a cool skylight fill the planes turned away
  // from the sun. Keep the actual directional shadow on the lit planes.
  vec3 lantern=vec3(.54,.37,.23);
  vec3 sky=vec3(.30,.41,.65);
  vec3 sunlight=vec3(.88,.65,.40);
  vec3 sun=normalize(vec3(-.82,.4,.4));
  #if NUM_DIR_LIGHTS > 0
    sun=directionalLights[0].direction;
    sunlight=directionalLights[0].color*.38;
  #endif
  float daylight=clamp(length(sunlight),.19,1.);
  vec3 bounce=mix(lantern,sky,up)*(.43+.57*daylight);
  float wrap=smoothstep(-.6,.9,dot(normal,sun)+.26*grain);
  float warm=smoothstep(-.38,.68,dot(normal,normalize(vec3(-.74,.51,.63)))+.21*wash);
  vec3 base=diffuseColor.rgb;
  outgoingLight=reflectedLight.directDiffuse*1.08+base*(.63*bounce+vec3(.64,.334,.175)*warm*daylight);
  outgoingLight+=reflectedLight.indirectDiffuse*.76;
  // Soft, broken edge light on the down. Fibres catch the light past
  // the terminator, while the front of the coat stays matte.
  if(fur) {
    float fibre=.43*grain+.24*wash+.196*tooth;
    float dapple=pigment.b*smoothstep(.16,.7,abs(local.z)+.29-local.x*.8);
    float shaft=smoothstep(.31,.97,wrap+rim*.55+fibre*.35);
    vec3 sheen=mix(vec3(.23,.26,.36),sunlight,wrap);
    outgoingLight*=1.+fibre*.58+.20*dapple;
    outgoingLight+=sheen*(.66+fibre)*(.035*dapple+.09*shaft+rim*(.18+.87*shaft))*highlights;
    // Soft occlusion under the chin strap and the brim.
    if(kind==1.) {
      float fold=1.-smoothstep(.013,.068,abs(local.y-(sailorState.x==2.?.48:.503)));
      outgoingLight*=1.-fold*.29;
      outgoingLight*=.65+.35*smoothstep(.081,.30,local.y);
      float cheek=smoothstep(.54,.72,local.y)*(1.-smoothstep(.63,.84,local.y));
      float shade=1.-smoothstep(.028,.093,abs(abs(local.z)-.124));
      outgoingLight*=1.-.12*shade*cheek*step(.1,local.x);
    }
  } else if(fabric) {
    float detail=1.-smoothstep(.002,.008,fwidth(local.y));
    float weave=0.;
    if(detail>0.) {
      float angle=atan(local.z,local.x+.00001);
      float thread=sin(88.*angle+sin(local.y*239.));
      float stitch=sin(local.y*354.+.38*thread);
      weave=.088*detail*(thread+stitch);
    }
    outgoingLight*=1.+.56*grain+.26*wash+.21*tooth+weave;
    outgoingLight+=mix(sky,sunlight,wrap)*(.071+grain*.062)*rim;
    if((kind==17. || kind==18. || kind==4.) && (abs(sailorState.y-1.)<.5 || abs(sailorState.y-3.)<.5)) {
      // Wet oilskin picks up cool reflections along folds and seams.
      vec3 highlight=reflection;
      float spot=smoothstep(.81,.994,dot(highlight,normalize(vec3(-.32,.59,.74)))+.16*wash);
      outgoingLight+=mix(sky,sunlight,wrap)*(.23*spot+.29*rim*wrap);
    }
  } else {
    outgoingLight*=1.+.21*wash+.065*tooth;
  }
  if(kind==12. || kind==2. || kind==14.) {
    // A rounded cornea catches the window, sun and a slim band of sea.
    vec3 r=reflection;
    float key=smoothstep(.925,.977,dot(r,normalize(vec3(-.56,.69,.52))));
    float glimmer=smoothstep(.982,.998,dot(r,normalize(vec3(.49,.028,.75))));
    float sunspot=pow(max(0.,dot(sun,r)),43.);
    float edgeLight=1.-smoothstep(.018,.094,abs(r.y+.27));
    float blinking=kind==12.?1.-sailorLocal.w:1.;
    float polish=kind==14.?1.:kind==2.?.19:.89;
    outgoingLight+=blinking*polish*((vec3(.97,.92,.86)*key+vec3(.75,.86,1.)*glimmer)
      +sunspot*sunlight+sky*(rim*.24+edgeLight*.017)+lantern*smoothstep(.58,.98,-r.y)*.066);
  }
  // Preserve each animal's coat and the colour of its duty uniform.
  // Cheeks catch light away from the eyes. Never glaze facial features,
  // lamps, signal pennants, tools or badges as part of the body.
  float amount=0.;
  if(kind==1.) amount=.72*smoothstep(.20,.73,1.-nv);
  if(kind==7. || kind==10. || kind==13. || kind==16.) amount=.53+.23*rim;
  if(kind==3. || kind==4. || kind==17. || kind==19.) amount=.72+.17*rim;
  if(kind==5. || kind==18.) amount=.34;
  if(amount>0.) {
    float brush=clamp(.42+.78*wash+.57*grain+.44*pigment.b,0.,1.);
    float cut=.69*(local.y-.38)+.41*abs(local.z)+.067*wash;
    vec3 source=mix(vec3(.013,.067,.088),sky,smoothstep(-.31,.21,ray.y))*daylight;
    float keyLight=dot(reflection,sun);
    source+=sunlight*smoothstep(.89,.997,keyLight);
    vec3 glazed=crystalCoat(outgoingLight,source,ray,1.-nv,brush,cut,footprint,daylight,amount,keyLight);
    // A wash of reflected water sits over the woven colour, strongest
    // along sleeves, tail, and the changing curvature of the torso.
    outgoingLight=glazed+vec3(.23,.82,.76)*daylight*amount*rim*(.33+.62*brush);
  }
  // Roll off the highlights on cream fur and retain the brushwork on
  // the sunlit side even with an eight-bit render target.
  if(fur || fabric) {
    vec3 shoulder=max(outgoingLight-.57,vec3(0.));
    outgoingLight=min(outgoingLight,vec3(.57))+.46*(1.-exp(-shoulder*2.16));
  }
  outgoingLight+=sailorGlint;
`;
