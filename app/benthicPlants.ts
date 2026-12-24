import * as THREE from "three";
import { seededRandom } from "./viewModel";

type Plant = "kelp" | "sugar" | "grass" | "wrack" | "red" | "halimeda";
type Vertex = { point: THREE.Vector3; color: THREE.Color };
const tau = Math.PI * 2;
const { sin, cos } = Math;
const point = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const turn = (angle: number, radius: number, height: number) => point(cos(angle) * radius, height, sin(angle) * radius);

// Shaded base, tissue, sunlit growth and a translucent folded margin.
const colors = {
  kelp:     [0x49502d, 0x598345, 0xb2ae34, 0xf3d165],
  sugar:    [0x523a29, 0x896721, 0xc2982c, 0xffdd7a],
  grass:    [0x456339, 0x258657, 0x7eb440, 0xd2ed81],
  wrack:    [0x573122, 0x875524, 0xb88530, 0xf2ce59],
  red:      [0x591938, 0x9f234d, 0xe64d66, 0xffa381],
  halimeda: [0x15685c, 0x45954b, 0x8dc754, 0xdaec99],
};

/** One seeded specimen shared by a stand of instanced plants. Both
 * resolutions sample the same branches, bends and leaf lengths. */
export function sculptPlant(kind: Plant, seed: number, detail: boolean): THREE.BufferGeometry {
  const random = seededRandom(seed);
  const [base, body, light, glow] = colors[kind].map(hex => new THREE.Color(hex));
  const phase = tau * random();
  const warmth = random() * .33;
  if(kind === "kelp" || kind === "sugar") {
    const summer = .5 + .5 * sin(phase);
    body.lerp(new THREE.Color(0x235f4f),.65*summer);
    light.lerp(new THREE.Color(0x83a349),.76*summer);
  }
  body.lerp(light, warmth);
  light.lerp(glow, warmth * .67);
  const xyz: number[] = [];
  const rgb: number[] = [];
  const taupe = new THREE.Color(0x94602e);
  const origin = point();
  const heightOfBase = kind === "grass" ? .021 : .053;
  const crown = point(0, heightOfBase, 0);

  function tri(a: Vertex, b: Vertex, c: Vertex) {
    for (const {point:p, color} of [a,b,c]) {
      xyz.push(p.x, p.y, p.z);
      rgb.push(color.r, color.g, color.b);
    }
  }

  // A low-sided tapered stipe. Radial haptera grip the substrate at its foot.
  function stem(a: THREE.Vector3, b: THREE.Vector3, lo: number, hi: number, n: number, paint: THREE.Color) {
    const axis = b.clone().sub(a).normalize();
    const right = point(0, 0, 1).cross(axis).normalize();
    const up = axis.clone().cross(right);
    function side(i: number) {
      const angle = tau * i / n;
      const d = right.clone().multiplyScalar(cos(angle)).addScaledVector(up, sin(angle));
      const color = paint.clone().multiplyScalar(.88 + .12 * cos(angle));
      return [{point:a.clone().addScaledVector(d,lo),color}, {point:b.clone().addScaledVector(d,hi),color}];
    }
    let previous = side(0);
    for(let j=1;j<=n;j++) {
      const next = side(j);
      tri(previous[0],next[0],previous[1]);
      tri(previous[1],next[0],next[1]);
      previous = next;
    }
  }
  stem(origin, crown, .03, .019, detail ? 6 : 3, base);
  if(detail && kind !== "grass") {
    for(let i=0;i<6;i++) {
      const a = phase + tau * i / 6;
      const elbow = turn(a, .038, .026);
      stem(crown, elbow, .012, .008, 3, base);
      stem(elbow, turn(a+.25,.064+.019*sin(3*a),.003),.008,.002,3,base);
    }
  }

  // Build a continuous folded surface. Its edges ripple out of plane while
  // the centre follows the stipe. A second tint catches the turning edge.
  function blade(rows: number, cols: number, at: (t: number) => {
    spine: THREE.Vector3; angle: number; width: number; fold: number; tone: THREE.Color;
  }, frill = 0) {
    const previous: Vertex[] = [];
    for(let i=0;i<=rows;i++){
      const t = i / rows;
      const {spine,angle,width,fold,tone} = at(t);
      const right = turn(angle, width, 0);
      const forwards = turn(angle+Math.PI/2, width, 0);
      let left: Vertex | undefined;
      for(let j=0;j<=cols;j++){
        const x = 2 * j / cols - 1;
        const rim = Math.abs(x);
        const wave = frill * (sin(41*t + 1.4*x + phase) + .36*cos(19*t - 3*x));
        const p = spine.clone().addScaledVector(right, x * (1 + .22*wave*rim))
          .addScaledVector(forwards, fold * (1-rim) + rim**3 * wave);
        const color = tone.clone().lerp(glow, detail ? (.09+.05*x+.06*wave)*rim : .05);
        if(j===cols/2 && cols>1)color.multiplyScalar(1.14);
        const current = {point:p,color};
        if(i && j && left) {
          tri(left,previous[j-1],previous[j]);
          tri(previous[j],previous[j-1],current);
        }
        left = previous[j];
        previous[j] = current;
      }
    }
  }

  if(kind === "kelp") {
    // Laminaria's broad hand divides into irregular finger-like streamers.
    const neck = turn(phase,.037,.24+.10*random());
    stem(crown,neck,.019,.014,detail ? 6 : 3,base.clone().lerp(body,.5));
    const junction = neck.clone().add(point(.043,.095,.012));
    blade(detail?4:1,detail?4:1,t=>({
      spine: neck.clone().lerp(junction,t), angle:0, width:.014+.12*t, fold:.27*(1-t),
      tone: body.clone().lerp(light,.34*t),
    }));
    const digits = 7+Math.floor(3*random());
    for(let i=0;i<digits;i++){
      const side = 2*i/(digits-1)-1;
      const root = junction.clone().add(point(.112*side,0,0));
      const reach = (.73-.18*Math.abs(side))*(.83+.23*random());
      const curl = .25 + .34*random();
      const azimuth = i*2.4 + phase;
      const width = (.024+.024*random())*(detail?1:1.15);
      const age = random()*.34;
      blade(detail?13:4,detail?2:1,t=>{
        const x = side*(.14*t+.14*t*t) + .032*t*sin(7*t+azimuth);
        const y = reach*t - curl*t**3*(.24+.56*side*side);
        const z = .127*t*sin(azimuth) + .16*t**2 + .053*t*sin(6*t+azimuth);
        return {spine:root.clone().add(point(x,y,z)), angle: t*(.94*sin(4*t+azimuth)+.6*side),
          width:width*(.54+.55*sin(2.8*t)-.41*t**7), fold:.24*t*cos(5*t+azimuth),
          tone:body.clone().lerp(light,.20+age+.41*sin(2.41*t))};
      },.19);
    }
  } else if(kind === "sugar") {
    // Undivided blade with two pleated margins and a puckered centre.
    // A younger blade rises alongside from a neighbouring holdfast.
    for(const side of [1,-1]){
      const scale = side===1 ? 1 : .52+.24*random();
      const neck = turn(side*.76,.043,.126*scale);
      stem(crown,neck,.017,.012,detail?5:3,base.clone().lerp(body,.4));
      const angle = side*(.26+.36*random());
      const breadth = .095+.035*random();
      const roll = phase+side;
      blade(detail?30:12,detail?6:1,t=>{
        const p = turn(angle,side*(.19*t+.085*t*t),.91*t-.05*t**4)
          .add(point(.042*t*sin(8*t+roll),.004*t*cos(41*t+roll),.076*t*cos(9*t+roll)));
        const width = (.13+.91*sin(Math.PI*t)**.58+.1*t)*(1+.11*sin(29*t+roll));
        return {spine:neck.clone().addScaledVector(p,scale),angle:angle+.54*sin(6*t+roll)+t*.75,
          width:breadth*width*scale,fold:.12+.101*cos(38*t+roll),
          tone:body.clone().lerp(light,.26+.48*t+.14*sin(14*t+roll))};
      },.25);
    }
  } else if(kind === "grass") {
    // Three shoots on a short rhizome. Long older blades fold outwards
    // with browned, blunt tips around the pale upright growing leaves.
    for(let shoot=-1;shoot<=1;shoot++){
      const root = point(shoot*.058,.013,.013*shoot);
      if(shoot) {
        if(detail)stem(crown,root,.012,.011,4,base);
        else tri({point:crown,color:base},{point:root,color:base},{point:origin,color:base});
      }
      for(let i=0;i<6;i++){
        const a = phase+2.4*i+shoot*1.91;
        const spread = .10+.067*i+.13*random();
        const reach = .70+.27*random()-.031*i;
        const fade = random();
        if(!detail && i%2)continue;
        blade(detail?8:4,detail?2:1,t=>({
          spine:root.clone().add(turn(a+.17*sin(5*t),spread*t*t,reach*t-.061*i*t**3)),
          width:(detail?.013:.022)*(1-.40*t**12),
          angle:a+1.57+1.10*t*sin(3*t+a),fold:.28,
          tone:base.clone().lerp(body,Math.min(1,t*5)).lerp(light,.23+.54*t)
            .lerp(taupe,i>2 ? fade*t**11:0),
        }));
      }
    }
  } else if(kind === "wrack") {
    // Bushy Mediterranean brown algae, alternating branchlets and small
    // spindle-shaped air vesicles in the upper canopy.
    for(let i=0;i<4;i++){
      const a = phase+i*2.4;
      const height = .68+.24*random();
      const sweep = .13+.28*random();
      const axis = (t:number)=>crown.clone().add(turn(a+.28*sin(6*t+a),sweep*t**1.42,t*height));
      blade(detail?6:3,detail?2:1,t=>({
        spine:axis(t),angle:a+1.2*t,width:(detail?.023:.036)*(1.1-.78*t),
        fold:.36,tone:base.clone().lerp(light,t),
      }));
      for(let j=0;j<6;j++){
        const root = axis(.17+j*.133);
        const s = a+j*2.4;
        const w = .14+.095*random();
        const branch = (t:number)=>root.clone().add(turn(s,w*t*(1.28-.45*t),w*t*(.54+.36*t)));
        if(!detail && j===0)continue;
        blade(detail?4:1,1,t=>({
          spine:branch(t),angle:s+.93+t,width:(detail?.024:.042)*(1-.56*t),fold:0,
          tone:body.clone().lerp(light,.24+.68*t),
        }));
        if(!detail)continue;
        for(let k=0;k<4;k++){
          const start = branch(.16+.19*k);
          const b = s+(k%2?1:-1)*1.13;
          blade(2,1,t=>({
            spine:start.clone().add(turn(b,w*.43*t,w*.45*t)),
            angle:b+.82,width:.021*(1-.72*t),fold:0,tone:body.clone().lerp(glow,.23+.36*t),
          }));
        }
        if(j>=3) {
          const centre = branch(.65);
          stem(branch(.49),centre,.004,.019,3,light);
          stem(centre,branch(.8),.019,.004,3,light.clone().lerp(glow,.43));
        }
      }
    }
  } else if(kind === "red") {
    // Thin palmate red fronds split into progressively shorter lobes.
    function lobe(root: THREE.Vector3, a:number, lean:number, level:number) {
      const rise = (.33-.05*level)*(.89+.25*random());
      const width = .087-.018*level;
      const sway = random()-.5;
      const centre = (t:number)=>root.clone().add(turn(a,lean*rise*t,rise*t))
        .add(turn(a+1.57,.07*t*sin(4*t+phase+lean),0));
      blade(detail?5:1,detail?2:1,t=>({
        spine:centre(t),angle:a+.61*sway*t,
        width:width*(detail ? .31+.76*sin((level===2?3.04:2.57)*t) : .72+.15*t),
        fold:.32,tone:body.clone().lerp(light,.11+.30*level+.22*t),
      }),.32);
      if(level<2)for(const side of [-1,1]){
        lobe(centre(.95),a+.52*sway,lean*.68+side*(.43+.19*random()),level+1);
      }
    }
    for(let i=0;i<4;i++)lobe(crown,phase+2.4*i,.3+.49*random(),0);
  } else {
    // Calcified algae. Each paddle fans out from a narrow, pale joint and
    // bears a pair of daughter segments on its fluted upper edge.
    function paddle(root: THREE.Vector3, a:number, lean:number, level:number) {
      const h = (.25-.026*level)*(.96+.24*random());
      const w = h*(.53+.17*random());
      const side = turn(a,cos(lean),-sin(lean));
      const axis = turn(a,sin(lean),cos(lean));
      const local = (x:number,y:number)=>root.clone().addScaledVector(side,w*x).addScaledVector(axis,h*y);
      const color = body.clone().lerp(light,.13+.23*level);
      const hub = {point:local(0,.49).add(turn(a+1.57,.031,0)),color};
      const outline = detail
        ? [[0,0],[.6,.06],[1,.5],[.9,.84],[.52,1],[0,.94],[-.52,1],[-.9,.84],[-1,.5],[-.6,.06]]
        : [[0,0],[1,.53],[.52,1],[-.52,1],[-1,.53]];
      const ring = outline.map(([x,y])=>({point:local(x,y),color:color.clone().lerp(glow,.08+.24*y)}));
      if(detail)for(let j=0;j<ring.length;j++)tri(hub,ring[j],ring[(j+1)%ring.length]);
      else for(let j=1;j<ring.length-1;j++)tri(ring[0],ring[j],ring[j+1]);
      if(level<3)for(const sign of [-1,1]) {
        if(level===2 && sign===1)continue;
        paddle(local(sign*.52,1),a+.48*(random()-.5),lean*.61+sign*(.17+.33*random()),level+1);
      }
    }
    for(let i=0;i<2;i++)paddle(crown,phase+i*1.35,.18+.36*random(),0);
  }

  // Use one height ramp across connected components. Ends that share an
  // anchor therefore remain joined through the entire surge cycle.
  let top = 0;
  for(let i=1;i<xyz.length;i+=3)top=Math.max(top,xyz[i]);
  const flex = new Float32Array(xyz.length/3);
  for(let i=0;i<xyz.length;i+=3) {
    xyz[i] /= top;
    xyz[i+1] = Math.max(0, xyz[i+1]/top);
    xyz[i+2] /= top;
    flex[i/3]=xyz[i+1]**1.5;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(xyz,3));
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(rgb,3));
  geometry.setAttribute("flex",new THREE.BufferAttribute(flex,1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}
