import * as THREE from "three";
import { seededRandom } from "./viewModel";
import { sculpt } from "./wildlifeArt";

export type ReefFish = "damsel" | "anthias" | "wrasse" | "arcticCod" | "notothen";

type Form = {
  depth:number; width:number; fork:number; spread:number; eye:number;
  back:number; flank:number; band:number; fin:number; belly:number; flash:number;
};

const forms:Record<ReefFish, Form> = {
  damsel:   {depth:.194,width:.079,fork:.118,spread:.146,eye:.042,
    back:0x1672ae,flank:0x2ee3bd,band:0x41b9f7,fin:0x47c7de,belly:0xbefbe1,flash:0xdaffef},
  anthias:  {depth:.148,width:.067,fork:.128,spread:.181,eye:.038,
    back:0xd63358,flank:0xff8637,band:0xffac42,fin:0xf74350,belly:0xffddae,flash:0xffdb76},
  wrasse:   {depth:.104,width:.052,fork:-.024,spread:.083,eye:.026,
    back:0x19545d,flank:0x38af85,band:0xfc652c,fin:0x3a9983,belly:0xffebbf,flash:0x70f2ee},
  arcticCod:{depth:.089,width:.043,fork:.049,spread:.092,eye:.034,
    back:0x635968,flank:0x978584,band:0xa6a5a1,fin:0x776977,belly:0xe7ebda,flash:0xffefbd},
  notothen: {depth:.122,width:.094,fork:-.027,spread:.101,eye:.036,
    back:0x394643,flank:0x828653,band:0xb49963,fin:0x94704d,belly:0xffddad,flash:0xd8e593},
};

// Use the same painted profiles as the open-water animals, with one
// continuous tail weight across body, fin webbing and the caudal peduncle.
export function sculptReefFish(kind:ReefFish,seed:number,detail:boolean):THREE.BufferGeometry {
  const form=forms[kind], random=seededRandom(seed);
  const {fork,spread,eye,back,flank,band,fin,belly,flash}=form;
  const damsel=kind==="damsel", anthias=kind==="anthias", wrasse=kind==="wrasse";
  const broad=kind==="notothen", cod=kind==="arcticCod";
  const depth=form.depth*(.95+.1*random()), width=form.width*(.94+.12*random());
  const body=sculpt();
  const snout=cod?.018:wrasse?-.012:-.007;
  const head=broad?.94:wrasse?.65:.79;
  const rings:[number,number,number,number][]=[
    [-.291,.003,depth*.22,width*.25],[-.224,.004,depth*.31,width*.32],
    [-.164,.008,depth*(damsel?.61:.49),width*.51],[-.054,.011,depth*.78,width*.74],
    [.065,.009,depth*.94,width*.89],[.164,.007,depth,width],
    [.253,.009,depth*(broad?1:.93),width*.98],[.341,.009,depth*head,width*(broad?1:.84)],
    [.423,.005,depth*(broad?.58:.41),width*(broad?.78:.57)],
    [.477,snout-.008,depth*.19,width*.28],[.5,snout,depth*.076,width*.14],
  ];
  const coat=(x:number,top:number)=>{
    if(top>.78)return back;
    if(top<-.52)return belly;
    if(broad && x<.44 && top>-.4) {
      // Irregular olive saddles broken by cream flecks on the cheek.
      const patch=Math.sin(39*x+top*3.6)+.57*Math.cos(62*x-top*7.8);
      if(patch>.46)return back;
      if(patch<-.7)return flash;
    }
    if(wrasse && x<.35) {
      if(!detail && top>0)return band;
      const centre=.17*Math.sin((x-.01)*22);
      if(Math.abs(top-centre)<.24)return band;
      if(top<centre)return top<-.41?belly:flash;
    }
    if(x>.23 && x<.3 && top<.67 && (anthias || damsel))return band;
    if(top>.42)return flank;
    if(top<-.22)return broad?band:belly;
    return band;
  };
  body.profile(detail?rings:[rings[0],rings[3],rings[5],rings[7],rings[10]],coat,detail?16:6);

  // A single web across the tail fork avoids a crack when it swings.
  // Rounded tails are widest at the midline, lyre tails at the two tips.
  const root=-.241;
  const edge=(t:number)=>-.5+(fork>0 ? fork*(1-Math.abs(t)**1.86) : -fork*Math.abs(t)**1.92);
  const outline=detail ? [-1,-.85,-.57,-.27,0,.27,.57,.85,1] : [-1,-.55,0,.55,1];
  body.skin("y",outline.map(t=>{
    const rear=edge(t), lead=root-(root-rear-.014)*Math.abs(t)**.83;
    return [spread*t,(rear+lead)*.5,0,(lead-rear)*.5,.012-.01*Math.abs(t)];
  }),(y,f)=>Math.abs(y)>.88*spread?flash : f<-.56?back : f>.24?fin : flank,detail?6:4);

  function crest(x:number,side:number,length:number,h:number,lift:number,flare=0) {
    const y=side*depth*h;
    const foot:[number,number,number,number,number]=[y,x,0,length,.012];
    const mid:[number,number,number,number,number]=[y+side*lift*.72,x-.027,0,length*.88,.007];
    const tip:[number,number,number,number,number]=[y+side*lift,x-.043+flare,0,length*.44,.003];
    body.skin("y",detail?[foot,mid,tip]:[foot,tip],
      (height,f)=>height===tip[0]?(anthias?band:flash):f<-.5?back:fin,detail?6:3);
  }
  if(cod) {
    crest(.178,1,.077,.8,.064);
    crest(.022,1,.071,.81,.046);
    crest(-.146,1,.086,.43,.042);
    crest(-.114,-1,.112,.35,.047);
    if(detail)crest(.053,-1,.074,.66,.045);
  } else {
    crest(.041,1,.235,.55,depth*(broad?.69:.8));
    if(detail && (broad || anthias))crest(.203,1,.056,.76,depth*.81,.039);
    crest(-.037,-1,.15,.47,depth*.62);
  }

  if(detail)for(const side of [-1,1]) {
    // Broad fan-shaped pectorals help the bottom fish brace on rock.
    const reach=broad?.184:wrasse?.085:.105;
    const hinge=width*.84;
    body.skin("z",[
      [side*hinge,.183,-.012,.026,.027],
      [side*(hinge+reach*.39),.108,-.022,.059,broad?.07:.03],
      [side*(hinge+reach*.81),.037,-.046,.063,broad?.096:.032],
      [side*(hinge+reach),-.027,-.06,.024,broad?.076:.012],
    ],(z,f,g)=>Math.abs(z)===hinge+reach?flash : f<-.3 || g<-.49 ? fin : broad ? band : flank,6);
    body.skin("y",[
      [-.71*depth,.146,.039*side,.037,.012],
      [-1.04*depth,.085,.052*side,.034,.008],
      [-(anthias?1.71:1.19)*depth,anthias?-.105:.014,.064*side,.009,.003],
    ],(y)=>Math.abs(y)>1.14*depth?flash:fin,4);
    // The socket, iris and lens meet along one continuous edge.
    const eyeY=depth*(broad?.425:.30)+.005;
    const eyeZ=width*(broad?.846:.724);
    const socket=eyeZ+.28*eye;
    body.skin("z",[
      [(eyeZ-.44*eye)*side,.343,eyeY,1.19*eye,1.15*eye],
      [socket*side,.343,eyeY,1.14*eye,1.11*eye],
      [(eyeZ+.34*eye)*side,.346,eyeY,.97*eye,.94*eye],
      [(eyeZ+.64*eye)*side,.346,eyeY,.66*eye,.66*eye],
    ],(z,_,g)=>Math.abs(z)<=socket ? flash : g<-.34 ? 0x453046 : 0x0f1f38,10);
    body.oval(.346+.26*eye,eyeY+.30*eye,side*(eyeZ+.659*eye),eye*.29,eye*.28,eye*.11,0xfff9df,5);
    // A fine crescent follows each gill cover behind the eye.
    body.skin("y",[
      [-.44*depth,.273,.84*width*side,.004,.004],
      [.011,.241,.99*width*side,.008,.005],
      [.45*depth,.259,.886*width*side,.005,.004],
    ],(_,f)=>f>0?flash:back,4);
    if(damsel || anthias || broad) {
      for(let k=0;k<4;k++){
        const x=.14-.054*k;
        const tint=k%2?flash:(damsel?0x80edff:band);
        const y=depth*(.36+.075*Math.sin(k*2))+.007;
        const z=width*(.928-.05*k)*side;
        body.skin("z",[[z-.006*side,x,y,.011,.007],[z+.004*side,x,y,.009,.006]],tint,4);
      }
    }
  }
  if(detail && cod)body.skin("y",[
    [-.002,.468,0,.005,.003],[-.046,.462,0,.002,.001],
  ],belly,4);

  const geo=body.geometry().toNonIndexed();
  geo.deleteAttribute("eyeFold");
  geo.deleteAttribute("normal");
  geo.computeBoundingBox();
  const {min,max}=geo.boundingBox!;
  const scale=1/(max.x-min.x);
  geo.applyMatrix4(new THREE.Matrix4().makeScale(scale,scale,scale).setPosition(
    -.5*scale*(max.x+min.x),-.5*scale*(max.y+min.y),-.5*scale*(max.z+min.z),
  ));
  const {color,position}=geo.attributes;
  const pigment=new Float32Array(color.count*3), flex=new Float32Array(color.count);
  for(let i=0;i<color.count;i++) {
    pigment[i*3]=color.getX(i);
    pigment[i*3+1]=color.getY(i);
    pigment[i*3+2]=color.getZ(i);
    flex[i]=Math.max(0,(-position.getX(i)-.06)/.44)**1.56;
  }
  geo.setAttribute("color",new THREE.BufferAttribute(pigment,3));
  geo.setAttribute("flex",new THREE.BufferAttribute(flex,1));
  geo.computeVertexNormals();
  return geo;
}
