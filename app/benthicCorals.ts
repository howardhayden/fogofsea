import { BufferGeometry, Color, Float32BufferAttribute, Vector3 } from "three";
import { seededRandom } from "./viewModel";

export type CoralKind = "staghorn" | "table" | "boulder" | "fan" | "sponge" | "vase" | "whip" | "soft";

// Pigments from the holdfast through shaded tissue, the growing edge and
// the brightest exposed polyps. Each row is one colony, not one branch.
const pigments = {
  staghorn: [[0x613153,0xdf5956,0xff9c71,0xffebbd],[0x502763,0xad4bab,0xef8cc4,0xe0f8ff],[0x553545,0xbb6941,0xffc364,0xfff1bf]],
  table: [[0x623045,0xcd555c,0xff9469,0xffe3b0],[0x4e2e5b,0x97448e,0xeb86b6,0xffdbbe],[0x29465c,0x368c93,0x85d5b0,0xffefa0]],
  boulder: [[0x3b4957,0x568658,0x99c45d,0xffed85],[0x3b3159,0x526599,0x46c9ba,0xffef9e],[0x582f48,0xb45250,0xff9963,0xffd998]],
  fan: [[0x542544,0xbd3460,0xfa6a60,0xffce87],[0x412052,0x8a439c,0xdd75c5,0xfacde3],[0x68302c,0xca592a,0xffab3f,0xffeb9f]],
  sponge: [[0x722b31,0xde4b24,0xff8c30,0xffda6b],[0x612944,0xb72e57,0xff8269,0xffb976],[0x6b422a,0xc57a22,0xf5c638,0xffea96]],
  vase: [[0x446075,0x84afbe,0xc9e8d6,0xfffce3],[0x5c535a,0xbaac94,0xf1dcaf,0xfff8dd],[0x565270,0x9c99b3,0xd3d2d8,0xf6ffed]],
  whip: [[0x67333a,0xbc5b37,0xf99f50,0xffedbf],[0x633152,0xc15571,0xf9968a,0xffebd9],[0x513d4b,0xbc9b77,0xf7d49a,0xfffadd]],
  soft: [[0x743547,0xce645e,0xff9670,0xffe6b7],[0x633953,0xc57392,0xf7b2b3,0xfff1d7],[0x644040,0xd67436,0xffb953,0xfff1b9]],
};

const turn = Math.PI * 2;
const spiral = Math.PI * (3 - Math.sqrt(5));
const radial = (a: number, r: number, y: number) => new Vector3(Math.cos(a)*r,y,Math.sin(a)*r);
const mix = (a: Color,b: Color,t: number) => a.clone().lerp(b,t);
type Vertex = { p: Vector3; c: Color };

/** A single untextured, flat-shaded mesh, normalized by its longest dimension.
 * Detail changes the number of faces and terminal branches. The seed fixes
 * the trunk, growth direction and pigment in both views. */
export function sculptCoral(kind: CoralKind, seed: number, detail: boolean, sharedCorners=false): BufferGeometry {
  const random = seededRandom(seed);
  const accent = seededRandom(seed ^ 0xc4259f);
  const palette = pigments[kind];
  const [root,body,edge,tip] = palette[Math.floor(random()*palette.length)].map(hex=>new Color(hex));
  const phase = turn*random();
  const positions: number[] = [], colors: number[] = [];
  // Rigid colonies can share a corner across all adjoining facets.
  // Keep pigment seams distinct and leave deforming polyps independent.
  const ids=sharedCorners?new Map<Vertex,number>():null;
  const indices:number[]=[];
  function append(vertex:Vertex) {
    if(ids){
      const index=ids.get(vertex);
      if(index!==undefined){indices.push(index);return;}
      indices.push(ids.size);
      ids.set(vertex,ids.size);
    }
    const {p,c}=vertex;
    positions.push(p.x,p.y,p.z);
    colors.push(c.r,c.g,c.b);
  }
  function tri(a:Vertex,b:Vertex,c:Vertex) { append(a); append(b); append(c); }
  function band(lo:Vertex[],hi:Vertex[]) {
    for(let i=0;i<lo.length;i++) {
      const n=(i+1)%lo.length;
      tri(lo[i],hi[i],lo[n]);
      tri(lo[n],hi[i],hi[n]);
    }
  }
  function close(rim:Vertex[],centre:Vertex) {
    for(let i=0;i<rim.length;i++) tri(rim[i],centre,rim[(i+1)%rim.length]);
  }
  function ring(n:number, point:(angle:number,i:number)=>Vertex) {
    return Array.from({length:n},(_,i)=>point(i*turn/n,i));
  }
  // Tapered branch with a transverse crown. The local cross section
  // follows the growth axis so a horizontal fork has real thickness.
  function branch(start:Vector3, end:Vector3, r0:number, r1:number, dark:Color, light:Color, n=4, crown?:Color) {
    const axis=end.clone().sub(start).normalize();
    const u=(Math.abs(axis.z)<.8 ? new Vector3(0,0,1) : new Vector3(1,0,0)).cross(axis).normalize();
    const v=u.clone().cross(axis);
    const section=(p:Vector3,r:number,c:Color)=>ring(n,a=>({
      p:p.clone().addScaledVector(u,r*Math.cos(a)).addScaledVector(v,r*Math.sin(a)),c,
    }));
    const base=section(start,r0,dark);
    if (!r1) return close(base,{p:end,c:light});
    const top=section(end,r1,light);
    band(base,top);
    if(crown)close(top,{p:end.clone().addScaledVector(axis,r1*.92),c:crown});
  }

  function staghorn() {
    // A few sprawling arms fork upwards from a common encrusted base.
    // Keep blunt, pale growth tips even when each arm costs only 20 faces.
    const foot=new Vector3();
    const tine=(p:Vector3,q:Vector3,r:number,s:number,base:Color,pale:Color)=>{
      // A small flat terminal face catches light even edge-on to the reef.
      const row=(centre:Vector3,w:number,c:Color)=>ring(3,a=>({p:radial(a+phase,w,0).add(centre),c}));
      const top=row(q,s,pale);
      band(row(p,r,base),top);
      tri(top[0],top[2],top[1]);
    };
    const stem=radial(phase,.063,.54);
    if(detail)branch(foot,stem,.085,.024,root,edge,5,tip);
    else tine(foot,stem,.085,.028,root,tip);
    for(let i=0;i<6;i++) {
      const a=phase+turn*(i+.3*random())/6;
      const reach=.22+.096*random();
      const h=.167+.148*random();
      const fork=radial(a,reach,h);
      const bark=mix(root,body,.5+.43*random());
      const blush=mix(edge,tip,.43+.38*random());
      const left=fork.clone().add(radial(a-.56,.127+.055*random(),.162+.10*random()));
      const right=fork.clone().add(radial(a+1.73,.122+.049*random(),.16+.18*random()));
      if(!detail) {
        branch(foot,fork,.087,.056,root,bark,3);
        tine(fork,left,.065,.025,bark,blush);
        tine(fork,right,.052,.019,body,tip);
        continue;
      }
      const joint=radial(a-.22,reach*.52,h*.7);
      branch(foot,joint,.076,.061,root,bark,5);
      branch(joint,fork,.067,.044,bark,body,5);
      for(const end of [left,right]) {
        const elbow=fork.clone().lerp(end,.55).add(radial(a,.038,-.014));
        branch(fork,elbow,.048,.035,body,edge,5);
        branch(elbow,end,.037,.016,edge,blush,5,tip);
        for(let j=0;j<4;j++) {
          const origin=fork.clone().lerp(elbow,.12+.27*j);
          const angle=a+j*spiral+.51*accent();
          const shoot=origin.clone().add(radial(angle,.072,.046+.069*accent()));
          const bud=shoot.clone().add(radial(angle,.012,.039+.060*accent()));
          branch(origin,shoot,.024,.017,body,edge,3);
          branch(shoot,bud,.018,.010,edge,blush,3,tip);
        }
      }
      // Short uprights and paired outer shoots make a tangle between arms.
      for(let j=0;j<3;j++) {
        const base=j===0?joint:j===1?fork:stem.clone().multiplyScalar(.52+.28*accent());
        const leader=base.clone().add(radial(a+1.2*j,.053,.092+.095*accent()));
        branch(base,leader,.036,.017,body,edge,3,tip);
        const side=base.clone().lerp(leader,.51);
        branch(side,side.clone().add(radial(a+j*1.63,.063,.081)),.02,.01,edge,blush,3,tip);
      }
    }
  }

  function table() {
    // Overlapping lobes share a holdfast. The bays and ridges around each
    // rim continue from the skirt to the fine, upright corallites above.
    const n=detail?24:12;
    for(let layer=0;layer<3;layer++) {
      const a=phase+layer*spiral;
      const r=(layer===0?.39:.32)*(.94+random()*.15);
      const h=.134+.108*layer;
      const centre=radial(a,.162+.035*random(),h);
      const shade=mix(body,edge,.09+.18*layer);
      const flank=mix(root,body,.38+.29*layer);
      const contour=(angle:number)=>r*(1+.16*Math.sin(3*angle+a)+.106*Math.cos(5*angle+phase)
        +.066*Math.sin(8*angle-phase));
      const surface=(angle:number,t:number)=>radial(angle,t*contour(angle),
        t*(.027*Math.sin(2*angle+a)+.029*Math.sin(angle-a)+.02*Math.cos(4*angle+a)+.042*t)).add(centre);
      const row=(t:number,dy:number,c:Color,glint:Color)=>ring(n,theta=>({
        p:surface(theta,t).add(new Vector3(0,dy,0)),
        c:mix(c,glint,.5+.5*Math.sin(5*theta+a)),
      }));
      const lip=row(1,-.006,edge,tip);
      const keel={p:centre.clone().add(new Vector3(0,-.068,0)),c:root};
      branch(new Vector3(),centre.clone().add(new Vector3(0,-.043,0)),.087,.048,root,body,detail?6:3);
      if(!detail) {
        // Spend more of the distance budget on the lit, scalloped edge.
        // A single low vertex joins each pair of projecting lobes.
        const low=row(.87,-.038,flank,body).filter((_,i)=>i%2===0);
        for(let j=0;j<low.length;j++) {
          const l=low[j],r=low[(j+1)%low.length];
          const peak=lip[2*j+1];
          peak.p.y+=.027+.017*Math.cos(2*j+a);
          peak.c=tip;
          tri(l,lip[2*j],peak);
          tri(l,peak,r);
          tri(r,peak,lip[(2*j+2)%n]);
        }
        close(low.reverse(),keel);
        close(lip,{p:centre,c:flank});
        continue;
      }
      const low=row(.94,-.033,flank,body);
      close(low.slice().reverse(),keel);
      band(low,lip);
      const rim=row(.945,.011,tip,edge), inside=row(.65,.009,shade,body);
      band(lip,rim);band(rim,inside);close(inside,{p:centre,c:flank});
      for(let i=0;i<32;i++) {
        const angle=a+i*spiral;
        const t=.93*Math.sqrt(i/32);
        const p=surface(angle,t);
        const q=p.clone().add(radial(angle,.048*t*t,.026+.052*accent()));
        p.y-=.012;
        branch(p,q,.024,.011,shade,mix(body,edge,.23+.77*t),3,tip);
      }
    }
  }

  function boulder() {
    // Fused lobes bulge past the basal crust. Tarnished valleys and pale
    // maze-like ridges follow one continuous field over the whole colony.
    const n=detail?36:12, rows=detail?20:5;
    const height=.5+.112*random();
    const slant=radial(phase,.108,0);
    let last: Vertex[]|undefined;
    for(let i=0;i<rows;i++) {
      const t=i/rows;
      const next=ring(n,a=>{
        const lobe=.084*Math.sin(3*a+phase)+.044*Math.sin(5*a-phase);
        const angle=t*Math.PI*.5;
        const x=Math.cos(a)*Math.cos(angle), z=Math.sin(a)*Math.cos(angle);
        const u=4.3*x+phase, v=4.9*z+phase*.75;
        const bend=.85*Math.sin(2*v+.7*u)+.92*Math.cos(u+v);
        const seam=14*angle+1.6*Math.sin(2.1*u+.93*Math.sin(v)-angle*4)
          +1.66*Math.cos(v+1.37*Math.sin(u+v))+bend;
        const ridge=Math.sin(seam)*.5+.5;
        const crestTint=mix(edge,tip,.42+.30*Math.cos(v+u*.72));
        const c=ridge>.49?mix(body,crestTint,(ridge-.49)/.51):mix(root,body,ridge/.49);
        const radius=(.388+lobe+.101*Math.sin(Math.PI*t)+.038*ridge)*Math.cos(angle);
        const y=(height+.037*ridge+lobe*.89*Math.sin(t*Math.PI))*Math.sin(angle);
        return {p:radial(a,radius,y).addScaledVector(slant,t),c:i===0?root:c};
      });
      if(last)band(last,next);
      last=next;
    }
    close(last!,{p:slant.clone().setY(height+.018),c:body});
  }

  function fan() {
    const skew=(random()-.5)*.36;
    const foot=new Vector3(0,.107,0);
    branch(new Vector3(),foot,.048,.031,root,body,detail?6:3);
    const count=detail?12:8, depth=detail?6:4;
    const path=(s:number,t:number)=>{
      const a=s*1.185+.048*Math.sin(s*8+t*9+phase);
      const span=t*(.608+.058*Math.cos(phase+7*s)+.034*Math.sin(21*s));
      return new Vector3(Math.sin(a)*span+skew*t*t,.105+Math.cos(a)*span,
        t*(.069*Math.sin(phase+3*s+t*2.5)+.028*Math.sin(s*7+phase)));
    };
    // Distant lace uses a narrow strip for each vein. Keep the open
    // spaces visible down to the final few pixels of each colony.
    const vein=(p:Vector3,q:Vector3,r:number,c:Color,d:Color)=>{
      if(detail)return branch(p,q,r,.74*r,c,d,3);
      const v=new Vector3(q.y-p.y,p.x-q.x,0).normalize();
      const side=(at:Vector3,width:number,color:Color)=>({p:at.clone().addScaledVector(v,width),c:color});
      const l=side(p,r,c),h=side(q,r*.7,d);
      tri(l,h,side(q,-r*.7,d));tri(l,side(q,-r*.7,d),side(p,-r,c));
    };
    for(let i=0;i<=count;i++){
      const s=2*i/count-1;
      for(let j=0;j<depth;j++){
        const t=j/depth, next=(j+1)/depth;
        const p=path(s,t), q=path(s,next);
        const c=mix(body,edge,t), d=next===1 ? tip : mix(body,edge,next);
        vein(p,q,(detail?.022:.026)*(1-.69*t),c,d);
        if(i<count && j>0) {
          const sign=(i+j)%2===0 ? .74 : -.31;
          vein(p,path(s+2/count,t+sign/depth),detail?.007:.012,c,d);
          if(detail) {
            const mid=p.clone().lerp(q,.24);
            const bud=path(s+(accent()>.5?1:-1)/count,next+.054);
            branch(mid,bud,.011,.004,c,edge,3,tip);
            if(j>2){
              const leader=next+.079;
              const twig=path(s+.83/count,leader);
              branch(p.clone().lerp(q,.64),twig,.007,0,edge,tip,3);
            }
          }
        }
      }
    }
  }

  function sponge(glass:boolean) {
    // A collar turns down into a recessed osculum. Unequal heights,
    // flared mouths and bowed walls distinguish each filtering tube.
    const count=glass?1:detail?6:4;
    const n=glass?(detail?24:9):(detail?9:5);
    for(let i=0;i<count;i++) {
      const theta=phase+spiral*i;
      const spread=glass?0:i===0?0:.21+.037*random();
      const r=glass?.27+.065*random():i===0?.153:.096+.045*random();
      const h=glass?.94:i===0?.62:.31+.24*random();
      const mouth=glass?.57+.12*random():.82;
      const axis=(t:number)=>radial(theta,spread*(.53+.99*t)+.04*t*t,h*t);
      let last:Vertex[]|undefined;
      const layer=(t:number,width:number,c:Color,pattern=false)=>{
        const row=ring(n,(a,k)=>{
          const waviness=.075*Math.sin(a*3+theta+t)+.053*Math.sin(a*5+theta);
          const scale=r*width*(1+waviness);
          const mark=glass ? Math.round(t*14) : i;
          const color=pattern && (k+mark)%2===0?mix(c,tip,.57):c;
          return {p:axis(t).add(radial(a,scale,t*t*h*.031*Math.sin(a*3+phase))),c:color};
        });
        if(last)band(last,row);
        last=row;
      };
      if(!detail) {
        layer(0,.65,root);
        if(glass){layer(.31,1.02,body);layer(.64,1.07,edge);layer(.87,.91,edge);}
        layer(1,mouth,edge);
        layer(.985,mouth*.72,tip);
      } else {
        layer(0,.63,root);
        if(glass) {
          for(let j=1;j<=13;j++){
            const t=j/14;
            const width=.63+.427*Math.sin(t*Math.PI)+.012*Math.cos(j*2.6);
            layer(t,width,mix(body,edge,t),true);
          }
        } else {
          layer(.22,.96,body);
          layer(.54,.88,body,true);
          layer(.82,1.03,edge);
          layer(.92,.81,edge,true);
        }
        layer(1,mouth,tip);
        layer(.98,mouth*.76,edge);
        layer(.86,mouth*.70,root);
      }
      close(last!,{p:axis(.61),c:root.clone().multiplyScalar(.23)});
    }
  }

  function whip() {
    for(let i=0;i<3;i++) {
      const a=phase+spiral*i;
      const height=.69+random()*.27;
      const path=(t:number)=>radial(a,t*(.206+.086*Math.sin(6*t+a)),height*t)
        .add(radial(a+1.57,t*.087*Math.sin(t*7+phase),0));
      const steps=detail?14:6;
      for(let j=0;j<steps;j++) {
        const t=j/steps;
        const start=path(t),end=path((j+1)/steps);
        const width=(detail?.02:.025)*(1-.52*t);
        const c=mix(body,edge,t);
        const bottom=start.clone().lerp(end,j===0?0:-.093);
        branch(bottom,end,width,.92*width,j===0?root:c,j+1===steps?tip:c,detail?5:3,j+1===steps?tip:undefined);
        if(detail) for(let k=0;k<4;k++) {
          const p=start.clone().lerp(end,k*.21+.08);
          branch(p,p.clone().add(radial(spiral*(j*4+k),.032,.012)),.011,0,c,tip,3);
        }
      }
    }
  }

  function soft() {
    const branches=6;
    for(let i=0;i<branches;i++) {
      const a=phase+spiral*i;
      const r=i===0?.03:.176+.061*random();
      const h=i===0?.46:.24+.18*random();
      const stem=radial(a,r*.8,h*.61), head=radial(a,r,h);
      const c=mix(body,edge,.12+.36*random());
      branch(radial(a,.052,0),stem,.088,.062,root,body,detail?6:3);
      branch(stem,head,.069,.057,body,c,detail?6:3);
      for(let j=0;j<(detail?5:3);j++){
        const angle=a+j*spiral;
        const bud=head.clone().add(radial(angle,.082,.075+.092*accent()));
        if(!detail){branch(head,bud,.046,0,c,tip,3);continue;}
        const neck=head.clone().lerp(bud,.61);
        branch(head,neck,.04,.029,c,edge,5);
        branch(neck,bud,.032,.043,edge,edge,5,tip);
        for(let k=0;k<4;k++) {
          const p=bud.clone().add(radial(k*spiral+angle,.052,.042));
          branch(bud,p,.023,0,edge,tip,3);
        }
      }
    }
  }

  switch(kind){
    case "staghorn": staghorn();break;
    case "table": table();break;
    case "boulder": boulder();break;
    case "fan": fan();break;
    case "sponge": sponge(false);break;
    case "vase": sponge(true);break;
    case "whip": whip();break;
    case "soft": soft();break;
  }
  const result=new BufferGeometry();
  const p=new Float32BufferAttribute(positions,3);
  result.setAttribute("position",p);
  result.setAttribute("color",new Float32BufferAttribute(colors,3));
  result.computeBoundingBox();
  const bounds=result.boundingBox!;
  const span=bounds.getSize(new Vector3());
  // New terminal polyps add height in close-up. Match the entire canopy
  // envelope across detail levels so a fish under a shelf stays sheltered.
  const growth=seededRandom(seed ^ 0x39cb7a)();
  const crown=kind==="staghorn" ? .703+.114*growth : kind==="table" ? .457+.078*growth :
    kind==="boulder" ? .548+.106*growth : undefined;
  const inverse=1/Math.max(span.x,crown ? 0 : span.y,span.z);
  const vertical=crown ? crown/span.y : inverse;
  const flexibility={staghorn:0,table:0,boulder:0,fan:.55,sponge:.08,vase:0,whip:1,soft:.41}[kind];
  const flex=new Float32Array(p.count);
  for(let i=0;i<p.count;i++){
    const height=p.getY(i)-bounds.min.y;
    flex[i]=flexibility*(height/span.y)**2;
    p.setXYZ(i,p.getX(i)*inverse,height*vertical,p.getZ(i)*inverse);
  }
  if(ids)result.setIndex(indices);
  else {
    result.setAttribute("flex",new Float32BufferAttribute(flex,1));
    result.computeVertexNormals();
  }
  result.computeBoundingBox();
  result.computeBoundingSphere();
  return result;
}
