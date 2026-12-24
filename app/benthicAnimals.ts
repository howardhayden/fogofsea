import * as THREE from "three";
import { seededRandom } from "./viewModel";

export type BenthicAnimal = "crab" | "lobster" | "shrimp" | "star" | "urchin" | "cucumber" | "anemone" | "brittle";
type Ring = [x:number, y:number, z:number, radius:number, pigment:number, flex?:number, width?:number];
type Point = [x:number, y:number, z:number, pigment:number, flex?:number];
const TAU = 2 * Math.PI;
const ivory = 0xffefc4, ink = 0x171c39;
const up = new THREE.Vector3(0,1,0);
const forward = new THREE.Vector3(1,0,0);
const across = new THREE.Vector3(0,0,1);

// Build one painted surface per species and detail tier. A shared weight at
// each joint keeps the leg and its foot together as the current passes.
export function sculptBenthicAnimal(kind:BenthicAnimal, seed:number, detail:boolean):THREE.BufferGeometry {
  const random = seededRandom(seed);
  const variant = random() > .5;
  const positions:number[] = [], colors:number[] = [], weights:number[] = [];
  const palette = new Map<number,THREE.Color>();
  function vertex(point:Point) {
    positions.push(point[0],point[1],point[2]);
    let swatch=palette.get(point[3]);
    if(!swatch) {
      swatch=new THREE.Color(point[3]);
      palette.set(point[3],swatch);
    }
    colors.push(swatch.r,swatch.g,swatch.b);
    weights.push(point[4] ?? 0);
  }
  function tri(a:Point,b:Point,c:Point) {
    vertex(a); vertex(b); vertex(c);
  }

  // Sweep an ellipse around a polyline. Collapse pointed ends to one fan
  // so the small spines and feelers have neither flat ends nor null faces.
  const tangent = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3();
  function tube(path:Ring[], sides:number, axis:THREE.Vector3, coat?:(ring:number, side:number, pigment:number)=>number) {
    let prior:Point[] = [];
    for (let k=0;k<path.length;k++) {
      const a = path[Math.max(0,k-1)], b = path[Math.min(k+1,path.length-1)];
      const [x,y,z,r,c,f=0,w=r] = path[k];
      tangent.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();
      v.crossVectors(tangent,axis).normalize();
      u.crossVectors(v,tangent);
      const row:Point[] = [];
      for (let i=0;i<sides;i++) {
        const h=r*Math.cos(i*TAU/sides), l=w*Math.sin(i*TAU/sides);
        row.push([x+h*u.x+l*v.x,y+h*u.y+l*v.y,z+h*u.z+l*v.z,coat ? coat(k,i,c) : c,f]);
      }
      if (k) for(let i=0;i<sides;i++) {
        const j=(i+1)%sides;
        if(path[k-1][3])tri(prior[i],prior[j],row[i]);
        if(r)tri(row[i],prior[j],row[j]);
      }
      prior=row;
    }
  }
  function bead(x:number,y:number,z:number,r:number,c:number,h=r,w=r,f=0) {
    tube([[x,y-h,z,0,c,f],[x,y,z,r,c,f,w],[x,y+h,z,0,c,f]],4,forward);
  }
  function eye(x:number,y:number,z:number,r:number,side:number) {
    tube([[x,y-r,z,0,0x5c4244],[x,y-.48*r,z,.87*r,0x362942],[x,y+.31*r,z,r,ink],
      [x,y+.78*r,z,.67*r,0x202845],[x,y+r,z,0,0x485582]],7,forward);
    bead(x+.54*r,y+.47*r,z+.64*r*side,r*.32,0xfffee6);
  }
  // Distant legs and rays retain the placement of each joint in a folded
  // ribbon. The close surface wraps around the same silhouette.
  function ribbon(path:Ring[],dx:number,dz:number) {
    const left:Point[]=[],right:Point[]=[];
    for (const [x,y,z,r,c,f] of path) {
      left.push([x-r*dx,y,z-r*dz,c,f]);
      right.push([x+r*dx,y,z+r*dz,c,f]);
    }
    for(let i=1;i<path.length;i++) {
      tri(left[i-1],right[i-1],left[i]);
      if(path[i][3])tri(left[i],right[i-1],right[i]);
    }
  }

  if(kind==="crab") {
    const shell=variant?0xdb5133:0xab4838, oxide=variant?0x813149:0x743442;
    const coral=variant?0xff8852:0xed7644;
    tube([[0,.053,0,0,oxide],[0,.092,0,.17,0xf4b780,0,.227],
      [0,.168,0,.207,shell,0,.258],[0,.224,0,.176,coral,0,.205],
      [0,.256,0,0,shell]],detail?16:6,forward,(_,i,c)=>i%4===1?shell:c);
    for(const side of [-1,1]) {
      // Four pairs of walking legs. The first pair of limbs carries pincers.
      for(let j=0;j<4;j++) {
        const x=.126-.084*j, spread=(1.36-j)*.084;
        const z=(.5-.038*Math.abs(j-1.45))*side;
        const leg:Ring[]=[
          [x,.116,.13*side,.034,oxide],[x+spread,.164,z*.73,.032,coral,.18],
          [x+spread*1.28,.117,z*.91,.023,shell,.48],
          [x+spread*1.55,.048,z*.97,.015,ivory,.75],
          [x+spread*1.86,0,z,0,oxide,1],
        ];
        if(detail)tube(leg,5,forward);
        else ribbon([leg[0],leg[1],leg[4]],1,0);
      }
      const hand:Ring[]=[[.13,.124,.142*side,.042,oxide],[.226,.133,.284*side,.05,shell,.06],
        [.303,.19,.292*side,.082,coral,.1,.061],[.365,.201,.263*side,.071,shell,.17,.051],
        [.403,.19,.225*side,.035,coral,.22],[.414,.174,.168*side,0,ivory,.34]];
      const thumb:Ring[]=[[.348,.224,.257*side,.036,shell,.16],[.375,.266,.216*side,.03,coral,.25],
        [.393,.258,.178*side,.023,ivory,.36],[.401,.224,.15*side,0,ivory,.45]];
      if(detail) {
        tube(hand,7,up); tube(thumb,5,up);
        tube([[.146,.172,.099*side,.032,coral],[.189,.241,.108*side,.021,0xffb15e]],6,across);
        eye(.191,.247,.109*side,.037,side);
        // Folded mouthparts, fine feelers, paired carapace markings.
        bead(.2,.135,.026*side,.024,0xf5ad75,.029,.028);
        tube([[.191,.174,.044*side,.006,oxide],[.247,.187,.055*side,.004,coral,.49],
          [.282,.216,.087*side,0,ivory,1]],4,across);
        for(let i=0;i<4;i++){
          const x=-.105+i*.058, z=(.086+.064*Math.sin(i*.91))*side;
          const y=.257-.032*Math.hypot(x/.176,z/.205);
          bead(x,y,z,.015,variant?0xffcf74:0xffb565,.008,.023);
          tube([[x,.155,.224*side,.024,shell],[x+.018,.171,(.253+.024*Math.sin(i*.9))*side,0,coral]],4,up);
        }
        bead(-.019,.248,.05*side,.024,shell,.009,.022);
        bead(.072,.241,.065*side,.014,ivory,.009,.024);
      } else {
        tube([hand[0],hand[2],hand[5]],4,up);
        ribbon([thumb[0],thumb[1],thumb[3]],1,0);
        bead(.184,.225,.1*side,.033,ink);
      }
    }
  }

  if(kind==="lobster" || kind==="shrimp") {
    const shrimp=kind==="shrimp";
    const shell=shrimp ? (variant?0xf84a44:0xe96652) : (variant?0x874330:0x354f58);
    const light=shrimp?0xffb275:0xe6873f, joint=shrimp?0xd63445:0x592a43;
    const stripe=shrimp?0xfff0d8:0xffda7e;
    // Telson and two pairs of uropods fan back from the abdomen.
    for(let i=-2;i<=2;i++){
      const leaf:Ring[]=[[-.316,.071,.012*i,.017,shell,.16],
        [-.411+.008*i*i,.037,.049*i,.012,light,.27,.038],
        [-.449+.011*i*i,.016,.056*i,.006,joint,.34,.032],
        [-.462+.011*i*i,.012,.057*i,0,stripe,.36]];
      if(detail)tube(leaf,5,up);
      else ribbon(leaf.map(([x,y,z,r,c,f,w])=>[x,y,z,w??r,c,f]),0,1);
    }
    const rise = shrimp?.129:.031;
    const abdomen:Ring[]=[[-.369,.057,0,0,joint,.24]];
    for(let i=0;i<6;i++) {
      const t=i/5, x=-.337+t*.289, y=.075+.036*t+rise*Math.sin(t*(shrimp?2.41:2.03));
      const w=shrimp?.031+.04*t:.042+.04*t;
      abdomen.push([x,y,0,w,light,.19*(1-t),w*(shrimp?.86:1.24)]);
      if (detail) abdomen.push([x+.023,y+.006,0,w*.99,shell,.17*(1-t),w*1.09],
        [x+.028,y+.007,0,w*.89,joint,.16*(1-t),w]);
      if(shrimp && detail && i>0)for(const side of [-1,1]) {
        // Paired pleopods hang from the arched abdomen.
        tube([[x,y-.61*w,.024*side,.013,shell,.1],
          [x-.037,y-.091,.029*side,.017,light,.33,.005],
          [x-.058,y-.112,.036*side,0,stripe,.65]],4,across);
      }
    }
    tube(detail?abdomen:[abdomen[0],abdomen[2],abdomen[5],abdomen[6]],detail?9:4,up,
      (j,i,c)=>i===0 && shrimp ? stripe : j%3===1 && i===2 ? stripe : c);
    const y=shrimp?.168:.15;
    const head:Ring[]=[[-.109,y,0,.044,joint],[-.042,y,0,shrimp?.082:.106,shell,0,shrimp?.063:.119],
      [.098,y,0,shrimp?.079:.109,light,0,shrimp?.065:.123],[.18,y-.005,0,shrimp?.057:.074,shell,0,.071],
      [.217,y+.017,0,0,stripe]];
    tube(detail?head:[head[0],head[2],head[4]],detail?10:5,up,(_,i,c)=>i===0 && shrimp ? stripe:c);
    if(detail)tube([[.142,y+.045,0,.032,shell],[.244,y+.079,0,.018,light],[shrimp?.357:.276,y+.106,0,0,stripe]],5,across);
    for(const side of [-1,1]) {
      const reach=shrimp?.152:.232;
      for(let j=0;j<5;j++) {
        const x=.141-j*(shrimp?.041:.051), d=(2-j)*.053+(shrimp?.095:0);
        const leg:Ring[]=[[x,y-.037,.034*side,.018,joint],[x+d*.43,.108,reach*.78*side,shrimp?.009:.019,shell,.22],
          [x+d*.71,.063,reach*side,shrimp?.007:.013,stripe,.54],[x+d,0,reach*.94*side,0,light,1]];
        if(detail)tube(leg,4,forward);
        else ribbon([leg[0],leg[1],leg[3]],1,0);
      }
      const feeler:Ring[]=[[.15,y+.056,.052*side,.02,shell],[.247,y+.133,.089*side,.016,light,.08],
        [.327,y+.181,.129*side,.011,joint,.22],[.422,y+.211,.195*side,.008,stripe,.48],
        [.537,y+.193,.304*side,.005,light,.78],[.67,y+.106,.439*side,0,stripe,1]];
      if(shrimp)for(const part of feeler) {
        part[1]-=.105*(part[5]??0);
        part[2]*=.64;
        part[3]*=.65;
      }
      if(detail) {
        tube(feeler,4,across);
        tube([[.177,y,.05*side,.007,shell],[.32,y+.036,.069*side,.005,stripe,.41],
          [.452,y-.012,.072*side,0,stripe,1]],4,across);
        eye(.18,y+.029,.064*side,.027,side);
        for(let j=0;j<5;j++){
          const x=.111-.042*j;
          if (!shrimp)tube([[x,y+.064,.06*side,.021,shell],[x+.027,y+.126,.078*side,0,stripe]],4,across);
          bead(x,y+.024,(shrimp?.056:.109)*side,.011,stripe,.022,.012);
        }
      } else {
        ribbon([feeler[0],feeler[2],feeler[5]],0,1);
        bead(.175,y+.042,.076*side,.029,ink);
      }
    }
  }

  if(kind==="star" || kind==="brittle") {
    const thin=kind==="brittle";
    const center=thin?.078:.16;
    const base=thin ? (variant?0x965979:0xa14c3e) : (variant?0xef5237:0xf79033);
    const sun=thin ? 0xfda858 : 0xffce6e;
    const underside=thin ? 0x472951 : 0xc03546;
    for(let i=0;i<5;i++) {
      const a=TAU*i/5, dx=Math.cos(a), dz=Math.sin(a);
      const radius=.456+.065*random();
      const twist=random()*TAU;
      const arm:Ring[]=[];
      const steps=thin ? (detail?14:6) : (detail?6:4);
      for(let j=0;j<=steps;j++) {
        const t=j/steps, reach=center*.45+(radius-center*.45)*t;
        const sway=Math.sin(t*(thin?7.6:2.4)+twist)*t*(thin?.103:.032);
        const x=dx*reach-dz*sway,z=dz*reach+dx*sway;
        const width=(thin?.024:.101)*(1-.9*t);
        const y=(thin?.008:.006)+width*(thin?.84:.58);
        const color=thin && j%3===1 ? sun : j===steps ? ivory : base;
        const weight=(thin?.74:.17)*t*t;
        arm.push([x,y,z,width*.64,color,weight,width]);
        if(!detail || j===0 || j===steps)continue;
        for(const side of [-1,1]) {
          const k=side*width;
          if(thin) {
            tube([[x-dz*k*.82,y,z+dx*k*.82,.004,base,weight],
              [x+dx*k*.49-dz*k*1.83,y+.004,z+dz*k*.49+dx*k*1.83,0,ivory,weight]],3,up);
          } else {
            bead(x-dz*k*.49,y+width*.48,z+dx*k*.49,width*.104,sun,width*.107,width*.11,weight);
          }
        }
        if(!thin)bead(x,y+width*.64,z,width*.156,ivory,width*.11,width*.156,weight);
      }
      if(detail || !thin)tube(arm,detail?(thin?4:7):3,up,(_,i,c)=>i===0 && !thin ? sun : i===3 ? underside : c);
      else ribbon(arm,-dz,dx);
    }
    const height=thin?.054:.135;
    tube([[0,.002,0,0,underside],[0,.028,0,center,base],
      [0,height*.83,0,center*.79,base],[0,height,0,0,sun]],detail?15:5,forward,(_,i,c)=>i%3===1?sun:c);
    if(detail)for(let i=0;i<5;i++){
      const theta=i*TAU/5;
      bead(.55*center*Math.cos(theta),height*.91,.55*center*Math.sin(theta),.086*center,ivory);
    }
  }

  if(kind==="urchin") {
    const core=variant?0x512253:0x202c56;
    const shaft=variant?0xaa497f:0x426c86;
    const tip=variant?0xffb299:0x7cdaba;
    tube([[0,0,0,0,core],[0,.126,0,.242,core],[0,.235,0,.23,core],
      [0,.332,0,.136,shaft],[0,.36,0,0,core]],detail?15:5,forward);
    const spines=detail?124:30;
    for(let i=0;i<spines;i++) {
      const y=-.327+1.32*(i+.45)/spines;
      const a=i*2.39996323, x=Math.cos(a)*Math.sqrt(1-y*y), z=Math.sin(a)*Math.sqrt(1-y*y);
      const length=.389+.117*random();
      const stripe=i%5===0 || i%7===0;
      const spine:Ring[]=[[.209*x,.168+.159*y,.209*z,detail?.024:.064,core],
        [x*length*.72,.168+.72*y*length,z*length*.72,.013,stripe?tip:shaft,.04],
        [x*length,.168+y*length,z*length,0,stripe?ivory:tip,.096]];
      if(detail)tube(spine,3,up);
      else ribbon([spine[0],spine[2]],-Math.sin(a),Math.cos(a));
    }
  }

  if(kind==="cucumber") {
    const body=variant?0x994054:0x586d5c, dark=variant?0x641f44:0x333e50;
    const papilla=variant?0xf18b4d:0xe3ab6c;
    const rings:Ring[]=[];
    const count=detail?14:6;
    for(let j=0;j<=count;j++) {
      const t=j/count;
      const x=t*.88-.46,z=.07*Math.sin(Math.PI*t);
      const size=Math.pow(Math.sin(t*Math.PI),.52);
      const r=j===0 || j===count ? 0 : .043+.105*size;
      const y=.088+.041*size+.016*Math.cos(t*8.2);
      rings.push([x,y,z,r,body,.066*size,r*1.06]);
      if(!detail || r===0)continue;
      for(let row=-2;row<=2;row++){
        const a=.608*row+.08*random(),u=Math.cos(a),v=Math.sin(a);
        const stretch=.026+.037*random();
        const l=r*1.06;
        tube([[x,y+u*r*.85,z+v*l*.85,.026,dark,.066*size],
          [x-.006,y+u*(r+.012),z+v*(l+.012),.015,papilla,.1],
          [x-.018,y+u*(r+stretch),z+v*(l+stretch),0,ivory,.19]],4,forward);
      }
      for(const side of [-1,1]) {
        tube([[x,y*.58,z+.66*r*side,.019,body],[x,.007,z+.78*r*side,0,papilla,.29]],4,forward);
      }
    }
    tube(rings,detail?12:6,up,(_,i,c)=>i>=4 && i<=8?dark:c);
    for(let i=0;i<(detail?10:6);i++){
      const a=i*TAU/(detail?10:6),dy=Math.cos(a),dz=Math.sin(a);
      const branch:Ring[]=[[.355,.118+.039*dy,.039*dz,.015,dark],
        [.449,.119+.088*dy,.088*dz,.011,papilla,.47],[.5,.116+.1*dy,.1*dz,0,ivory,.95]];
      if(detail) {
        tube(branch,4,up);
        bead(.47,.119+.095*dy,.095*dz,.017,ivory,.016,.016,.72);
      } else ribbon(branch,0,1);
    }
  }

  if(kind==="anemone") {
    const foot=variant?0x9a3976:0x156d75, collar=variant?0xf66a74:0x30b99f;
    const flesh=variant?0xffb375:0x8be7bf, tip=variant?0xffedb3:0xffc5cd;
    // The ring profile turns back into the oral disc, leaving the centre
    // hollow. The inner crown and outer fringe have independent phases.
    tube([[0,0,0,0,foot],[0,.012,0,.205,foot],[0,.14,0,.159,collar],
      [0,.241,0,.256,foot,.07],[0,.283,0,.21,collar,.1],
      [0,.271,0,.086,flesh,.1],[0,.307,0,.056,tip,.1],[0,.255,0,0,foot,.1]],
      detail?18:5,forward,(k,i,c)=>k>3 && i%3===1 ? flesh:c);
    const strands=detail?36:15;
    for(let i=0;i<strands;i++){
      const inner=i>=strands*.59;
      const a=i*2.39996323,dx=Math.cos(a),dz=Math.sin(a);
      const lean=(random()-.5)*.151;
      const reach=(inner?.13:.359)+random()*(inner?.12:.123);
      const h=.394+random()*.225+(inner?.121:0);
      const root=inner?.114:.218;
      const r=detail?(inner?.028:.035):.051;
      const arm:Ring[]=[
        [dx*root,.246,dz*root,r,foot,.065],
        [dx*root*1.17-dz*lean,.338,dz*root*1.17+dx*lean,r*.94,collar,.25],
        [dx*reach-dz*lean*.84,h*.84,dz*reach+dx*lean*.84,r*.62,flesh,.67],
        [dx*reach,h,dz*reach,r*.88,tip,.95],
        [dx*reach*.985,h+.027,dz*reach*.985,0,tip,1],
      ];
      if(detail)tube(arm,5,new THREE.Vector3(-dz,0,dx));
      else ribbon([arm[0],arm[2],arm[4]],-dz,dx);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  geometry.setAttribute("flex",new THREE.Float32BufferAttribute(weights,1));
  geometry.computeBoundingBox();
  const {min,max}=geometry.boundingBox!;
  const scale=1/Math.max(max.x-min.x,max.z-min.z);
  geometry.applyMatrix4(new THREE.Matrix4().makeScale(scale,scale,scale)
    .setPosition(-(max.x+min.x)*.5*scale,-min.y*scale,-(max.z+min.z)*.5*scale));
  geometry.computeVertexNormals();
  return geometry;
}
