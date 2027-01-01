import * as THREE from "three";
import { crystalCoatGLSL } from "./crystalCoat";
import { clothLight, sailorCoats, sailorPaint } from "./sailorPaint";

export type SailorVariant = "classic" | "harbor" | "arctic";
export type SailorRole = "captain" | "lookout" | "signal" | "engineer" | "deckhand" | "medic";
type Point = [number, number, number];
// Horizontal sections from bottom to top. A zero radius closes a pole.
type Hoop = [y: number, x: number, z: number, length: number, width: number];

// Role order is also the small integer used by the animation shader.
const watch = {
  captain:  { id: 0, coat: 0x163959, cap: 0xfffae6, scarf: 0xffbf42 },
  lookout:  { id: 1, coat: 0xe9ac4f, cap: 0x1b9998, scarf: 0x10757e },
  signal:   { id: 2, coat: 0xffd438, cap: 0xf65420, scarf: 0xe24a12 },
  engineer: { id: 3, coat: 0x168578, cap: 0xffb62a, scarf: 0x28304c },
  deckhand: { id: 4, coat: 0x2364a4, cap: 0xd23825, scarf: 0xf95135 },
  medic:    { id: 5, coat: 0x66d6b2, cap: 0x77e1c7, scarf: 0x176572 },
};
const speciesNames = ["fox", "penguin", "rabbit", "tree frog", "cat", "pup"] as const;
const baseFur = [0xf37a21,0x30364e,0xffeedd,0x95bc3b,0xf5dfc5,0xffebc9] as const;
const weatherId = {fair:0, rain:1, cold:2, storm:3, heat:4} as const;
export type SailorWeather = keyof typeof weatherId;
export type SailorTool = "rope"|"lantern"|"flags"|"clipboard"|"supplies";
export const SailorMood={neutral:0,joy:1,grumpy:2,surprise:3,focus:4,worried:5,tired:6,relieved:7,angry:8} as const;
export type SailorMoodId = typeof SailorMood[keyof typeof SailorMood];
const ink = 0x17263d, vanilla = 0xffedc9, honey = 0xffbf44, persimmon = 0xff5129;
const BODY = 0, HEAD = 1, LEG = 2, ARM = 4, TAIL = 6, SCOPE = 7, CARGO = 8;
const CORNEA=12, DOWN=13, METAL=14, FABRIC=15, PAW=16;
const SHELL=17, LINING=18, BOOT=19, PENNANT=28, LOGBOOK=29;
const FACE = 1, MUZZLE = 2, JACKET = 3, SLEEVE = 4, CAP = 5, BAG = 6, TAIL_FUR = 7, CHEST = 8, LAMP = 9, EAR = 10, EYE = 11;

// Single indexed draw per watch. The miniature keeps the same joints, face
// paint and tools. Only the number of rings and small separate seams change.
export function sailorGeometry(role: SailorRole, miniature = false, speciesIndex?:number, weather:SailorWeather="fair", tool?:SailorTool, variant:SailorVariant="classic"): THREE.BufferGeometry {
  const { id, coat, cap, scarf } = watch[role];
  // In the model catalogue the six mannequins show different species. At sea
  // the roster supplies an independent animal and coat colour for each post.
  const animal=speciesIndex??id;
  const species=speciesNames[animal];
  const fox=animal===0, bird=animal===1, hare=animal===2;
  const frog=animal===3, kitten=animal===4, pup=animal===5;
  const styled=variant!=="classic";
  const roundFace=styled && (bird || hare || kitten);
  const arctic=styled && variant==="arctic";
  // Classic coats use the per-sailor palette. Harbor and Arctic Watch
  // have their own markings, with matching tails, ears and paws.
  const fur=!styled ? baseFur[animal]
    : bird ? (arctic ? 0x96bed2 : 0x154659)
    : hare ? (arctic ? 0xdaf3f6 : 0xe89c55)
    : kitten ? (arctic ? 0x8caac5 : 0xffeac8) : pup ? (arctic ? 0x3c526d : 0xf5b862)
    : fox ? (arctic ? 0xcce4ec : 0xf56a27) : arctic ? 0xadcb48 : 0x21b99f;
  const darkTone=pup ? (arctic ? 0x22334d : 0x81433a) : arctic ? 0x284266 : 0x512e37;
  const paw=!styled ? (fox ? 0x62312b : bird ? honey : fur)
    : bird ? (arctic ? 0xef7442 : 0xf48c29)
    : kitten ? (arctic ? 0xe2f6fa : 0xffeacf)
    : hare ? (arctic ? 0xeef7ff : 0xffe8c8)
    : fox ? darkTone : pup ? (arctic ? 0xffdda0 : 0xffe5bf) : arctic ? 0xf8b557 : 0x89e1be;
  const captain=role==="captain", lookout=role==="lookout", signal=role==="signal";
  const engineer=role==="engineer", courier=role==="deckhand", medic=role==="medic";
  const wet=weather==="rain"||weather==="storm", cold=weather==="cold", heat=weather==="heat";
  const storm=weather==="storm", bundled=wet||cold;
  const forms:number[]=[];
  const positions: number[] = [], colors: number[] = [], pieces: number[] = [], faces: number[] = [];
  const color = new THREE.Color();
  let joint = BODY;
  function vertex(x: number, y: number, z: number, dye: number, paint: number, reach = 0) {
    const n = positions.length / 3;
    positions.push(x, y, z);
    // Beyond the inspection range the shell shares the torso's rings.
    // Match its role colour and insulated shoulders without an extra draw.
    if (miniature && paint===FACE && (bundled || heat) && y>.13 && y<.48) {
      dye=heat ? vanilla : coat;
    }
    color.setHex(dye);
    colors.push(color.r, color.g, color.b);
    pieces.push(joint, paint, id, Math.round(reach * 256));
    // Coat codes 1 and 2 tint classic fur. Codes 3 and 4 identify a
    // fixed palette on every vertex, without another instanced attribute.
    const tint=styled ? (arctic ? 4 : 3) : dye===fur ? 1 :
      (dye===0xe7a260||dye===0xdb995a||dye===0x62312b) ? 2 : 0;
    forms.push(animal,weatherId[weather],tint);
    return n;
  }

  function skin(rings: Hoop[], dye: number, paint = 0, cuts = 10, small = 5) {
    const n = miniature ? small : cuts;
    let last = -1, pole = false;
    for (const [y, x, z, a, b] of rings) {
      const start = positions.length / 3;
      const point = !a || !b;
      for (let k = 0; k < (point ? 1 : n); k++) {
        const t = k * Math.PI * 2 / n;
        vertex(x + a * Math.cos(t), y, z + b * Math.sin(t), dye, paint);
      }
      if (last >= 0) for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        if (!pole) faces.push(last + i, point ? start : start + i, last + j);
        if (!point) faces.push(pole ? last : last + j, start + i, start + j);
      }
      last = start;
      pole = point;
    }
  }

  function oval(x: number, y: number, z: number, dx: number, dy: number, dz: number, dye: number, paint = 0, cuts = 8) {
    const knots = miniature ? [-1, 0, 1] : paint === EYE || paint===CORNEA || paint===PAW || paint===MUZZLE ? [-1, -.74, -.31, .31, .74, 1] : [-1, -.47, .47, 1];
    skin(knots.map(h => {
      const r = Math.sqrt(1 - h * h);
      return [y + h * dy, x, z, r * dx, r * dz];
    }), dye, paint, cuts, 4);
  }

  function stem(a: Point, b: Point, r: number, dye: number, paint = 0, end = r, cuts = 7) {
    const n = miniature ? 4 : Math.max(4, Math.round(cuts * .72));
    const axis = new THREE.Vector3().fromArray(b).sub(new THREE.Vector3().fromArray(a)).normalize();
    const u = new THREE.Vector3(0, 1, 0);
    if (Math.abs(axis.y) > .93) u.set(1, 0, 0);
    u.cross(axis).normalize();
    const v = new THREE.Vector3().crossVectors(axis, u);
    const first = positions.length / 3;
    for (const p of [a, b]) {
      const reach = paint === SLEEVE ? Math.hypot(p[0]-.024,p[1]-.44,Math.abs(p[2])-w*.93) : 0;
      for (let i = 0; i < n; i++) {
        const t = Math.PI * 2 * i / n, radius = p === a ? r : end;
        const f = radius * Math.cos(t), g = radius * Math.sin(t);
        vertex(p[0] + f * u.x + g * v.x, p[1] + f * u.y + g * v.y, p[2] + f * u.z + g * v.z, dye, paint, reach);
      }
    }
    for (let i = 0; i < n; i++) {
      const j = first + (i + 1) % n, k = first + i;
      faces.push(k, j, k + n, k + n, j, j + n);
      if (i > 0 && i < n - 1) faces.push(first, j, k, first + n, k + n, j + n);
    }
  }

  function box(x: number, y: number, z: number, dx: number, dy: number, dz: number, dye: number, paint = 0) {
    const b = positions.length / 3;
    for (let i = 0; i < 8; i++) vertex(x + (i & 1 ? dx : -dx), y + (i & 2 ? dy : -dy), z + (i & 4 ? dz : -dz), dye, paint);
    for (const [a, c, d, e] of [[0,4,6,2], [1,3,7,5], [2,6,7,3], [0,1,5,4], [0,2,3,1], [4,5,7,6]]) {
      faces.push(b+a,b+c,b+d,b+a,b+d,b+e);
    }
  }

  // The watch's personal kit shares the same joint as the paw or belt.
  const brass = 0xe5aa49, brassLight = 0xffdb82, leather = 0x8c452e, piping = 0x532f32;
  const steel = 0xb6d1dc, duck = 0x15617b, twine = 0xf6d994;
  // Chamfered cases, closed at both ends, with a separate edge finish.
  function casework(x:number,y:number,z:number,dx:number,dy:number,dz:number,c:number,dye:number,paint=0) {
    const first=positions.length/3;
    for (const side of [-1,1]) for (const [u,v] of [
      [dx-c,dz],[-dx+c,dz],[-dx,dz-c],[-dx,-dz+c],
      [-dx+c,-dz],[dx-c,-dz],[dx,-dz+c],[dx,dz-c],
    ]) vertex(x+u,y+dy*side,z+v,dye,paint);
    for(let i=0;i<8;i++) {
      const a=first+i,b=first+(i+1)%8;
      faces.push(a,a+8,b,b,a+8,b+8);
      if(i>0 && i<7) faces.push(first,a,b,first+8,b+8,a+8);
    }
  }
  // Sweep a four-sided cord along a hand-shaped path. Joined rings make
  // knots and straps one continuous silhouette even when they turn sharply.
  function cord(path:Point[],radius:number,dye:number,paint=0) {
    const points=path.map(p=>new THREE.Vector3(...p));
    let u=new THREE.Vector3(0,1,0);
    for(let i=0;i<points.length;i++) {
      const a=points[Math.max(0,i-1)],b=points[Math.min(i+1,points.length-1)];
      const tangent=new THREE.Vector3().subVectors(b,a).normalize();
      if(Math.abs(u.dot(tangent))>.985) u=Math.abs(tangent.x)<.8 ? new THREE.Vector3(1,0,0) : new THREE.Vector3(0,0,1);
      const v=new THREE.Vector3().crossVectors(tangent,u).normalize();
      u=new THREE.Vector3().crossVectors(v,tangent);
      const start=positions.length/3;
      for(const axis of [u,v,u.clone().negate(),v.clone().negate()]) {
        const point=points[i].clone().addScaledVector(axis,radius);
        vertex(point.x,point.y,point.z,dye,paint);
      }
      if(i>0) for(let k=0;k<4;k++) {
        const j=start+k,next=start+(k+1)%4;
        faces.push(j-4,next-4,j,j,next-4,next);
      }
    }
  }

  const solid = (large: Hoop[], small: Hoop[], tint: number, finish: number, sides = 16, far = 7) =>
    skin(miniature ? small : large, tint, finish, sides, far);

  joint = TAIL;
  if (styled && fox) {
    const plume:Hoop[]=[
       [.146,-.185,0,0,0],[.18,-.298,-.064,.117,.121],
       [.243,-.364,-.177,.14,.17],[.32,-.41,-.285,.17,.213],
       [.424,-.451,-.372,.159,.191],[.525,-.454,-.432,.13,.153],
       [.604,-.422,-.484,.102,.113],[.683,-.399,-.504,.059,.061],
       [.748,-.347,-.512,0,0]];
    solid(plume,[plume[0],plume[3],plume[5],plume[8]],fur,TAIL_FUR,10,4);
  } else if (fox) {
    solid([
      [.13,-.154,0,0,0],[.174,-.275,0,.139,.114],[.282,-.383,0,.148,.137],
      [.404,-.46,0,.118,.115],[.52,-.48,0,.069,.064],[.636,-.531,0,0,0],
    ],[[.118,-.188,0,0,0],[.261,-.341,0,.195,.155],[.42,-.459,0,.12,.117],[.617,-.529,0,0,0]],fur,TAIL_FUR,9,4);
  } else if (styled && kitten) {
    // A raised hook for the calico, a low, plush curl for the tabby.
    const curl=arctic ? [
      [-.166,.162,-.092,0],[-.277,.184,-.191,.068],[-.337,.204,-.323,.083],
      [-.354,.235,-.425,.087],[-.349,.293,-.506,.095],[-.333,.372,-.556,.097],
      [-.307,.458,-.56,.093],[-.288,.539,-.556,.093],[-.281,.613,-.541,.089],
      [-.27,.67,-.51,.079],[-.259,.709,-.461,.066],
      [-.246,.728,-.424,.043],[-.242,.73,-.396,0]
    ] : [
      [-.148,.153,-.053,0],[-.279,.196,-.198,.062],[-.347,.248,-.342,.065],
      [-.356,.315,-.453,.064],[-.354,.409,-.504,.064],[-.351,.529,-.526,.065],
      [-.343,.616,-.522,.067],[-.329,.69,-.499,.066],[-.317,.73,-.458,.063],
      [-.302,.742,-.411,.061],[-.292,.733,-.382,.049],[-.29,.715,-.362,.028],[-.287,.704,-.357,0]
    ];
    // Keep the raised tip and outer bend visible at map scale.
    const path=miniature ? [curl[0],curl[3],curl[6],curl[9],curl[12]] : curl;
    const steps=miniature ? 4 : 6;
    for(let j=0;j<path.length;j++) {
      const [x,y,z,radius]=path[j];
      const before=path[Math.max(j-1,0)], after=path[Math.min(j+1,path.length-1)];
      const tangent=new THREE.Vector3().fromArray(after).sub(new THREE.Vector3().fromArray(before)).normalize();
      const across=new THREE.Vector3(1,0,0).cross(tangent).normalize();
      const along=tangent.clone().cross(across);
      const start=positions.length/3;
      for(let k=0;k<steps;k++) {
        const theta=k*2*Math.PI/steps;
        const v=new THREE.Vector3(x,y,z).addScaledVector(across,Math.cos(theta)*radius).addScaledVector(along,Math.sin(theta)*radius);
        vertex(v.x,v.y,v.z, arctic ? fur : 0xf49536,TAIL_FUR);
        if(j) {
          const a=start-steps+k,b=start-steps+(k+1)%steps;
          if(j>1)faces.push(a,b,a+steps);
          if(j<path.length-1)faces.push(a+steps,b,b+steps);
        }
      }
    }
  } else if (kitten || pup) {
    const plume:Hoop[]=[[.145,-.146,0,0,0],[.2,-.292,0,.107,.068],[.307,-.391,0,.071,.059],
      [.46,-.378,0,.055,.056],[.534,-.344,0,0,0]];
    solid(plume,[plume[0],plume[1],plume[2],plume[4]],pup ? (styled ? darkTone : 0xdb995a) : fur,TAIL_FUR,7,4);
  } else if (bird) {
    skin([[.109,-.189,0,0,0],[.165,-.292,0,.136,.103],[.226,-.195,0,0,0]],fur,TAIL_FUR,7,4);
  } else if (!frog) oval(-.254,.228,0,.108,.108,.102,vanilla,TAIL_FUR);

  // A single continuous volume from rump to crown. The muzzle comes out of
  // the rings themselves. Broad flanks, tiny heels and a high face leave a
  // big canvas for the irregular patches of down on the belly.
  joint = HEAD;
  const w = frog ? .379 : bird ? .348 : hare ? .273 : .308;
  const depth = frog ? .324 : hare ? .239 : .283;
  const cheek = roundFace ? (bird ? (arctic?.344:.315) : hare ? (arctic?.294:.31) : arctic?.351:.342)
    : styled ? (fox ? (arctic?.321:.334) : pup ? (arctic?.321:.319) : arctic?.349:.362)
    : kitten ? .351 : fox ? .322 : pup ? .302 : hare ? .274 : bird ? .283 : .31;
  const snout = roundFace ? (bird ? (arctic?.281:.268) : hare ? .295 : .312)
    : styled ? (fox ? (arctic?.379:.408) : pup ? (arctic?.346:.362) : .315)
    : fox ? .382 : bird ? .255 : pup ? .301 : .272;
  const crown = hare ? (styled?.81:.786) : frog ? (styled ? .828 : .826) : .893;
  const eyeY = roundFace ? (bird ? (arctic?.694:.702) : hare ? .641 : .696)
    : styled ? (frog ? .738 : pup ? .706 : .702) : hare ? .623 : frog ? .756 : .709;
  const muzzleY = roundFace ? (bird ? .634 : hare ? .577 : .635)
    : styled ? (frog ? .64 : pup ? .643 : .645) : hare ? .565 : frog ? .636 : .641;
  // The eye cup, hand and cornea must share a pivot, even on the far model.
  const lensY = frog ? (arctic ? .771 : .766) : eyeY;
  const gap = roundFace ? (bird ? (arctic?.119:.13) : hare ? (arctic?.113:.121) : arctic?.122:.126)
    : styled ? (frog ? (arctic?.207:.187) : arctic ? (fox?.122:.123) : .133)
    : frog ? .242 : bird ? .123 : fox ? .127 : kitten ? .096 : .117;
  const round: Hoop[] = [
    [.066,-.013,0,0,0],[.094,-.015,0,depth*.62,w*.67],[.176,-.018,0,depth*.92,w*.94],
    [.314,.003,0,depth*1.086,w*1.04],[.472,.006,0,depth,w],
    [muzzleY-.068,.003,0,depth*.886,cheek*.94],
    [muzzleY,.002,0,snout,cheek],[eyeY,.004,0,fox ? .281 : .254,cheek*.954],
    [eyeY+(crown-eyeY)*.58,-.009,0,.204,cheek*.80],
    [crown-.013,-.017,0,.126,cheek*.48],[crown,-.014,0,0,0],
  ];
  if (roundFace) {
    // Deep cheek volume with the eyes resting on the outer edge.
    round[5]=[muzzleY-.06,.009,0,hare?.248:bird?.272:.271,cheek*.944];
    round[7]=[eyeY,.004,0,hare?.247:bird?(arctic?.277:.254):.282,cheek*.977];
    round[8]=[eyeY+(crown-eyeY)*.56,-.003,0,hare?.214:bird?.227:.246,cheek*(bird?.821:.844)];
    if(!bird)round.splice(6,0,[muzzleY-.031,.01,0,hare?.278:.296,cheek*.99]);
  } else if (styled) {
    round[5]=[.572, .003,0, frog?.314:pup?.291:.262, cheek*(frog?1:.951)];
    round[7]=[eyeY,.004,0,frog?.25:fox?.294:.281,cheek*(pup?.991:.943)];
    round[8]=[eyeY+(crown-eyeY)*.56,-.002,0,frog?.194:.233,cheek*(pup?.858:.805)];
    round[6][3]=frog ? .304 : pup ? .344 : snout;
    if (pup) round.splice(6,0,[.603,0,0,.333,.322]);
    if (fox) round.splice(6,0,[.603,.003,0,.334,.33]);
  }
  const startBody = positions.length;
  solid(round,[round[0],round[2],round[3],round[5],round[round.length-4],round[round.length-1]],fur,FACE,styled?20:16,7);
  if (roundFace && !bird) for(let i=startBody;i<positions.length;i+=3) {
    const x=positions[i],y=positions[i+1],z=Math.abs(positions[i+2]);
    if(y===muzzleY||y===muzzleY-.031) {
      if(x<0)positions[i]*=.76;
      else positions[i]-=(hare?.038:.041)*Math.min(1,z*z/.021)*Math.min(1,x*4.);
    }
  }
  else if (styled && !frog && !bird) for (let i=startBody;i<positions.length;i+=3) {
    const z=Math.abs(positions[i+2]), y=positions[i+1];
    if(y===muzzleY || y===.603) {
      if(positions[i]<0) positions[i]*=fox?.65:.75;
      else if(fox) positions[i]-=(y===muzzleY?.124:.078)*Math.min(1,z/.156)*Math.min(1,positions[i]*5.);
      else positions[i]-=.051*Math.min(1,z*z/.023)*Math.min(1,positions[i]*5.);
    }
  }
  else if (fox) for (let i = startBody; i < positions.length; i+=3) {
    // Keep the bridge of the nose narrow and the cheeks flared.
    if (positions[i+1] === muzzleY) {
      positions[i] *= positions[i] < 0 ? .62 : 1-.31*Math.min(1,Math.abs(positions[i+2])*6.3);
    }
  }
  if (styled && bird) {
    const x=snout, width=arctic?.064:.079;
    const bill:Hoop[]=[[.588,x+.004,0,0,0],[.603,x+.015,0,.048,width*.47],
      [.625,x+.024,0,.077,width*.96],[.641,x+.018,0,.074,width],
      [.66,x+.005,0,.053,width*.73],[.669,x-.012,0,0,0]];
    solid(bill,[bill[0],bill[2],bill[5]],arctic?0xff9550:0xffb32c,MUZZLE,14,4);
  } else if(roundFace) {
    const x=snout+.012,y=muzzleY+.007,w=hare?.024:.029;
    const nose:Hoop[]=[[y-.023,x-.002,0,0,0],[y-.012,x+.006,0,.013,w*.52],
      [y+.003,x+.004,0,.018,w],[y+.012,x,0,.013,w*.96],
      [y+.017,x-.004,0,0,0]];
    solid(nose,[nose[0],nose[2],nose[4]],hare?(arctic?0x804354:0x763438):0xba4c52,MUZZLE,8,4);
  } else if (styled && !frog) {
    const x=fox?snout:.347;
    const n=fox?.041:.047;
    const nose:Hoop[]=[[.626,x+.008,0,0,0],[.639,x+.011,0,.026,n*.71],[.657,x+.008,0,.036,n],[.673,x-.002,0,.027,n*.89],[.678,x-.006,0,0,0]];
    solid(nose,[nose[0],nose[2],nose[4]],0x2c2231,MUZZLE,10,4);
  } else if (bird) {
    skin([[.59,.261,0,0,0],[.645,.29,0,.109,.078],[.674,.26,0,.051,.057],[.687,.204,0,0,0]],honey,MUZZLE,7,4);
  } else if (!frog) {
    oval(snout+.006,muzzleY+.01,0,fox ? .038 : .022,fox ? .032 : .021,fox ? .044 : .026,
      kitten || hare ? 0x9f4446 : 0x291f29,MUZZLE,9);
  }
  for (const s of [-1,1]) {
    if (!miniature) {
      // Each eye sits in its own socket on the cheek plane. The eyelid
      // squashes this lens to a curve instead of swapping a facial texture.
      const x=roundFace ? (bird ? (arctic?.266:.24) : hare ? .231 : .263)
        : styled ? (frog ? (arctic?.255:.276) : fox ? (arctic?.268:.26) : arctic?.254:.249)
        : frog ? .224 : fox ? .257 : bird ? .229 : kitten ? .245 : .235;
      const pupil=roundFace ? (bird ? (arctic?.043:.04) : hare ? .038 : .04)
        : styled ? (frog ? (arctic?.052:.057) : pup ? .04 : .036)
        : frog ? .046 : pup ? .039 : bird ? .036 : kitten ? .026 : fox ? .03 : .033;
      oval(x,lensY,gap*s,pupil*.86,pupil*1.09,pupil,0x21141a,CORNEA,12);
      if (!styled && (fox || kitten)) {
        for (let j=0;j<2;j++) {
          const base=cheek-.041;
          const h=(kitten?.582:.588)+j*.034;
          const length=(fox?.064:.055)*(1-.18*j);
          skin([[h-.036,.032,s*(base-.025),0,0],[h-.004,.04,s*base,.055,.04],
            [h+.023,.021,s*(base+.01),.036,.029],[h+.021,-.036,s*(base+length),0,0]],
            fox ? 0xffe6bc : fur,DOWN,6);
        }
      }
      if(styled && kitten) {
        for(let j=-1;j<=1;j++) {
          const a:Point=[.214,.61+.014*j,.2*s];
          const end:Point=[.134,.616+.043*j,(.402-.014*Math.abs(j))*s];
          const ink=arctic?0x36435f:0x55353a;
          stem(a,end,.0037,ink,0,.0012,5);
        }
      } else if(kitten) {
        // A few raised whiskers, deliberately different lengths.
        for(let j=0;j<3;j++) {
          const y=.634-.019*j;
          stem([.201,y,s*.184],[.181-.029*j,y+.025-.023*j,s*(.397-.021*j)],.004,0x68423b,0,.0016,5);
        }
      }
    }
    if(styled && bird) {
      if(miniature) {
        if(arctic) skin([[.54,0,.245*s,0,0],[.612,.02,.312*s,.079,.066],
          [.679,-.011,.372*s,0,0]],0xa3c9da,DOWN,8,4);
        else skin([[.702,.043,.213*s,0,0],[.793,.044,.294*s,.075,.09],
          [.927,-.023,.401*s,0,0]],0xffac1c,EAR,8,4);
      } else if(!arctic) {
        // Two overlapping crest feathers, curved up like breaking waves.
        skin([[.717,.041,.213*s,0,0],[.76,.072,.238*s,.081,.067],
          [.792,.074,.26*s,.067,.082],[.827,.044,.311*s,.046,.07],
          [.871,.017,.365*s,.026,.034],[.927,-.023,.401*s,0,0]],0xff9813,EAR,10);
        skin([[.702,.043,.259*s,0,0],[.734,.038,.278*s,.048,.054],
          [.751,.021,.31*s,.049,.061],[.779,-.017,.363*s,.026,.047],
          [.846,-.058,.418*s,0,0]],0xffb420,EAR,9);
      } else {
        // Little tufts of slate-blue down just above the cheeks.
        for(let j=0;j<2;j++) {
          const y=.589+.058*j;
          skin([[y-.041,.014,.245*s,0,0],[y-.016,.022,.287*s,.078,.058],
            [y+.014,.009,.31*s,.071,.05],[y+.032,-.011,(j?.375:.36)*s,0,0]],0xa3c9da,DOWN,8);
        }
      }
    } else if(styled && hare) {
      if(!arctic && s<0) {
        // One ear folded over the side of the hard hat.
        if(miniature) {
          skin([[.51,.097,-.345,0,0],[.596,.086,-.33,.09,.069],
            [.753,-.016,-.283,.104,.105],[.84,-.075,-.196,0,0]],0xc76332,EAR,8,4);
          continue;
        }
        skin([[.663,-.066,-.166,0,0],[.716,-.07,-.192,.072,.071],
          [.78,-.063,-.206,.069,.071],[.816,-.065,-.227,0,0]],0xc76332,EAR,8);
        skin([[.51,.097,-.345,0,0],[.524,.097,-.341,.048,.044],[.578,.091,-.335,.085,.069],
          [.668,.052,-.318,.109,.08],[.752,-.012,-.286,.107,.093],
          [.796,-.044,-.243,.093,.095],[.823,-.061,-.217,.063,.064],[.84,-.075,-.196,0,0]],0xc76332,EAR,10);
        skin([[.548,.161,-.343,0,0],[.585,.173,-.337,.016,.038],
          [.669,.156,-.316,.021,.044],[.736,.112,-.295,.018,.035],[.786,.052,-.265,0,0]],0xfa8e79,EAR,10);
      } else {
        const span=arctic?(s===1?.332:.29):.28, h=arctic?(s===1?1.108:1.144):1.119;
        const tone=arctic?0xc5e6f1:0xb65a30;
        const ear:Hoop[]=[[.605,-.063,.155*s,0,0],[.72,-.062,.224*s,.073,.06],
          [.813,-.051,.243*s,.082,.074],[.914,-.063,(span-.027)*s,.086,.082],
          [h-.097,-.072,span*s,.079,.081],[h-.043,-.079,(span+.003)*s,.061,.063],
          [h-.012,-.081,span*s,.035,.036],[h,-.08,(span-.002)*s,0,0]];
        solid(ear,[ear[0],ear[2],ear[4],ear[7]],tone,EAR,10,4);
        if(miniature) continue;
        skin([[.749,.004,.229*s,0,0],[.841,.02,.246*s,.019,.036],
          [.91,.023,(span-.027)*s,.023,.049],[h-.102,.009,span*s,.021,.048],
          [h-.057,-.013,(span+.003)*s,.013,.031],[h-.038,-.027,span*s,0,0]],
          arctic?0xfe92a1:0xff8a79,EAR,10);
      }
    } else if(styled && kitten) {
      // Broad little folded triangles with recessed pink lining.
      const span=arctic?.291:.304, h=arctic?1.011:1;
      const tone=arctic?0x375674:s>0?0x394653:0xeb863a;
      const ear:Hoop[]=[[.707,-.036,.18*s,0,0],[.777,-.036,.226*s,.103,.112],
        [.84,-.026,.246*s,.097,.108],[.884,-.038,.266*s,.084,.086],
        [h-.052,-.045,span*s,.054,.05],[h-.013,-.059,(span+.009)*s,.026,.026],
        [h,-.063,(span+.008)*s,0,0]];
      const tip:Hoop=[1.049,-.06,.339*s,0,0];
      solid(ear,[ear[0],ear[2],arctic?tip:ear[6]],tone,EAR,8,4);
      if(miniature) continue;
      skin([[.79,.066,.204*s,0,0],[.832,.073,.247*s,.016,.069],
        [.876,.05,.27*s,.023,.057],[h-.068,.016,span*s,.017,.033],
        [h-.033,-.008,(span+.014)*s,0,0]],arctic?0xe69094:0xf89986,EAR,6);
      if(arctic) {
        skin([[.931,-.052,.284*s,0,0],[.981,-.057,.302*s,.045,.039],
          [1.025,-.057,.323*s,.023,.018],tip],0x273849,EAR,6);
      }
      for(let j=0;j<(arctic?2:1);j++) {
        const y=.558+.062*j, length=arctic?(j?.407:.383):.374;
        skin([[y-.041,.019,.252*s,0,0],[y-.019,.042,.288*s,.078,.062],
          [y+.021,.029,.322*s,.077,.058],[y+.05,-.023,length*s,0,0]],0xfff0d9,DOWN,6);
      }
    } else if (styled && fox) {
      // Swept, two-plane ears with a dark outer tip. Each flank of the
      // ruff extends into two turned-back points.
      const lift=arctic?.019:0, span=arctic?.312:.349;
      const sail:Hoop[]=[[.711,-.058,.153*s,0,0],[.789,-.042,.218*s,.082,.092],[.846,-.032,.236*s,.092,.109],[.918,-.056,(span-.068)*s,.075,.082],[1.013+lift,-.088,(span-.023)*s,.049,.045],[1.072+lift,-.092,(span-.008)*s,.024,.021],[1.09+lift,-.085,span*s,0,0]];
      solid(sail,[sail[0],sail[2],sail[6]],fur,EAR,8,4);
      if (miniature) continue;
      const coral=arctic?0xf49288:0xff9987;
      skin([[.804,.033,.212*s,0,0],[.847,.056,.243*s,.018,.067],[.907,.023,(span-.056)*s,.023,.049],[.969,-.016,(span-.036)*s,.017,.028],[1.029+lift,-.045,(span-.018)*s,0,0]],coral,EAR,6);
      for(let j=0;j<2;j++) {
        const y=.56+.054*j,L=(j? .411:.368)-(arctic?.012:0);
        skin([[y-.048,.056,.23*s,0,0],[y-.019,.053,.266*s,.111,.067],
          [y+.006,.045,.303*s,.11,.068],[y+.033,.016,(L-.037)*s,.074,.037],
          [y+.071,-.025,L*s,0,0]],0xffefd6,DOWN,6);
      }
    } else if (styled && pup) {
      const fold = s>0, brown=arctic?darkTone:fold?0xa15437:0x713c32;
      if (miniature) {
        const low:Hoop=arctic ? [.682,-.051,.344*s,0,0] : fold ? [.546,.032,.364*s,0,0] : [.719,-.043,.188*s,0,0];
        const high:Hoop=arctic ? [.906,-.077,.214*s,0,0] : fold ? [.877,-.079,.184*s,0,0] : [.997,-.084,.275*s,0,0];
        skin([low,[arctic?.804:fold?.669:.863,0,(fold&&!arctic?.338:.278)*s,.112,.085],high],brown,EAR,8,4);
      } else if(!arctic && !fold) {
        skin([[.719,-.043,.188*s,0,0],[.805,-.035,.231*s,.096,.091],[.871,-.041,.254*s,.085,.091],[.942,-.067,.272*s,.072,.065],[.984,-.085,.276*s,.038,.038],[.997,-.084,.275*s,0,0]],brown,EAR,12);
        skin([[.797,.05,.222*s,0,0],[.842,.057,.248*s,.014,.051],[.918,.01,.272*s,.017,.039],[.959,-.024,.277*s,0,0]],0xeb9282,EAR,9);
      } else if (arctic) {
        skin([[.682,-.051,.344*s,0,0],[.721,-.015,.345*s,.077,.045],[.804,-.022,.309*s,.098,.082],[.876,-.049,.246*s,.081,.075],[.898,-.068,.223*s,.041,.049],[.906,-.077,.214*s,0,0]],darkTone,EAR,8);
        skin([[.713,.087,.317*s,0,0],[.741,.095,.322*s,.039,.053],[.815,.08,.289*s,.059,.091],[.882,.013,.242*s,.066,.044],[.902,-.008,.218*s,0,0]],0x354866,EAR,8);
      } else {
        skin([[.546,.032,.364*s,0,0],[.567,.024,.36*s,.07,.044],[.624,.006,.358*s,.119,.078],[.704,-.024,.336*s,.115,.078],[.797,-.042,.277*s,.096,.07],[.865,-.086,.204*s,.044,.036],[.877,-.079,.184*s,0,0]],brown,EAR,11);
      }
    } else if (styled && frog) {
      oval(arctic?.156:.171,lensY,gap*s,.116,arctic?.123:.137,arctic?.12:.139,fur,EYE,16);
    } else if (hare || fox || kitten) {
      const root = hare ? .661 : .762;
      const edge = hare ? .167 : kitten ? .285 : .237;
      const tip = 1;
      const base = hare ? .123 : .179;
      const mid = root+(hare ? .134 : .07);
      const ear: Hoop[] = [[root-.066,-.024,s*base,0,0],[mid,-.024,s*base,.087,hare ? .082 : .104],
        [tip-.067,-.041,s*edge,.058,hare ? .061 : .046],[tip,-.062,s*edge,0,0]];
      solid(ear, [ear[0],ear[1],ear[3]],fur,EAR,8,4);
      if (!miniature) skin([[mid-.032,.061,base*s,0,0],[mid+.005,.062,(base+.008)*s,.012,.057],
        [tip-.068,.013,edge*s,.014,.03],[tip-.022,-.027,edge*s,0,0]],fox ? 0x723330 : 0xf49d8d,EAR,6);
    } else if (frog) {
      oval(.103,.762,.242*s,.124,.134,.128,fur,EYE,12);
    } else if (pup) {
      const ear:Hoop[]=[[.525,-.01,.361*s,0,0],[.555,.011,.345*s,.077,.069],
        [.664,-.027,.312*s,.119,.089],[.79,-.069,.253*s,.086,.072],[.84,-.086,.153*s,0,0]];
      solid(ear,[ear[0],ear[2],ear[4]],0xe7a260,EAR,8,4);
    }
  }
  for(const s of [-1,1]) {
    if (signal) {
      const start=positions.length;
      if (miniature) oval(0,.639,.27*s,.077,.081,.045,ink);
      else {
        const cup=(a:number,b:number,size:number,tint:number,finish=0) =>
          stem([.004,.636,a*s],[.004,.636,b*s],size,tint,finish,size,13);
        cup(.236,.292,.088,ink);
        cup(.29,.302,.09,steel,21);
        cup(.301,.327,.081,cap);
        cup(.326,.337,.059,0xa63825);
        cup(.336,.342,.048,ink);
        cup(.341,.347,.023,brassLight,21);
        // Leather headband and spring yoke straddle each ear.
        cord([[0,.66,.328*s],[0,.745,.281*s],[0,.793,.205*s],[0,.802,.101*s],[0,.79,0]],.018,ink);
        for (const k of [-1,1]) {
          stem([0,.743,.283*s],[.064*k,.661,.314*s],.011,steel,21);
          stem([.064*k,.661,.31*s],[.064*k,.661,.336*s],.014,brass,21);
        }
        if (s>0) {
          cord([[.045,.607,.332],[.154,.541,.256],[.224,.508,.133],[.267,.515,.067]],.009,ink);
          stem([.256,.514,.095],[.274,.514,.036],.019,ink,0,.022);
          stem([.269,.514,.048],[.273,.514,.038],.023,brass,21);
        }
      }
      const shift=(eyeY-.623);
      const span=(frog?.387:pup?.374:cheek)-.274;
      for(let i=start;i<positions.length;i+=3) {
        positions[i+1]+=shift;
        positions[i+2]+=span*s*Math.min(1,Math.abs(positions[i+2])/.19);
        if(positions[i]>.21)positions[i]+=snout-.272;
      }
    }
  }
  if (signal && !hare && !fox && !kitten) {
    // The headset rides on a padded skull cap on round-headed animals.
    const base=frog?.823:.862;
    const cushion:Hoop[]=[[base-.046,-.027,0,0,0],[base,-.027,0,.168,.162],
      [.923,-.026,0,.17,.154],[.976,-.023,0,.104,.103],[1,-.023,0,0,0]];
    solid(cushion,[cushion[0],cushion[1],cushion[4]],cap,CAP,10,4);
  }
  if ((wet || heat) && !miniature) {
    // A sloped sou'wester brim sheds rain out past the nape. Leave the
    // flight director's headset and the engineer's safety helmet intact.
    const y=hare?.747:frog?.818:.849;
    const brim=heat?0xfbe0aa:storm?0xffad29:coat;
    const peak=heat?.306:wet?.258:.193;
    if (!signal && !engineer) {
      const start=positions.length;
      skin([[y-.009,-.023,0,.164,.136],[y-.005,-.044,0,peak,.245],
        [y+.008,-.044,0,peak,.245],[y+.021,-.023,0,.159,.142]],brim,LINING,16);
      for(let i=start;i<positions.length;i+=3)positions[i+1]-=.103*Math.max(0,-positions[i]-.072);
      if(wet) {
        skin([[y-.204,-.229,0,.043,.147],[y-.164,-.234,0,.051,.184],
          [y-.078,-.201,0,.066,.207],[y,-.149,0,.075,.175]],brim,SHELL,12);
      }
    }
  }
  if (!signal) {
    const capStart=positions.length;
    const base = engineer ? .805 : .841;
    const top = 1;
    const brim = captain ? .144 : engineer ? .194 : .168;
    const high = captain || engineer;
    const offset = courier ? -.082 : captain ? .044 : -.031;
    const capRings: Hoop[] = [[base-.039,0,offset,0,0],[base,0,offset,brim,brim*.91],
      [base+.042,0,offset,brim*1.03,brim*.94],
      [top-.038,high ? .02 : -.041,offset,brim*(captain ? 1.16 : .82),brim*(captain ? 1.08 : .79)],
      [top,0,offset,0,0]];
    solid(capRings,[capRings[0],capRings[1],capRings[3],capRings[4]],cap,CAP,11,5);
    if (high) oval(.121,base+.013,offset,.113,.016,.131,captain ? ink : cap,0,9);
    if (!miniature) {
      if(lookout) oval(-.091,.975,-.036,.048,.025,.045,scarf,FABRIC);
      if(captain) {
        // Curved peak, braided trim and an enamel compass rose.
        const arc:Point[]=[];
        for(let i=-5;i<=5;i++) {
          const a=i*.23;
          arc.push([.009+.149*Math.cos(a),.888-.024*Math.cos(a),offset+.143*Math.sin(a)]);
        }
        for(let i=1;i<arc.length;i++) stem(arc[i-1],arc[i],.0064,0xffbc51,METAL,.0064,5);
        for(const pin of [arc[0],arc[10]]) oval(...pin,.012,.012,.013,honey,METAL);
        stem([.169,.918,offset],[.189,.918,offset],.041,0xe7982e,METAL,.035,16);
        stem([.189,.918,offset],[.193,.918,offset],.028,0x134753,0,.028,14);
        for(const s of [-1,1]) {
          stem([.194,.918,offset],[.194,.918+.023*s,offset],.009,vanilla,METAL,.001,5);
          stem([.194,.918,offset],[.194,.918,offset+.021*s],.009,honey,METAL,.001,5);
        }
      } else if(engineer) {
        skin([[.814,0,offset,.192,.169],[.823,0,offset,.213,.195],[.834,0,offset,.201,.19],
          [.844,0,offset,.183,.171]],0xe69116,METAL,16);
        for(const s of [-1,1]) {
          stem([.149,.854,offset+.072*s],[.135,.942,offset+.054*s],.012,honey,0,.016);
          stem([.135,.942,offset+.054*s],[0,.985,offset+.043*s],.016,honey,0,.012);
        }
      } else {
        // Folded cuff on the knit watch cap.
        skin([[base+.003,0,offset,.162,.151],[base+.012,0,offset,.183,.169],
          [base+.049,0,offset,.184,.17],[base+.061,0,offset,.161,.145]],cap,CAP,18);
        if(courier || lookout) {
          stem([.169,base+.034,offset],[.191,base+.034,offset],.027,honey,METAL,.024,12);
          oval(.192,base+.034,offset,.004,.014,.014,coat);
        }
      }
    }
    // Fit the same rank insignia to a low rabbit crown, rounded penguin
    // or a frog's prominent eyes. Preserve the hat silhouette and brim.
    const lower=hare?.102:0;
    const crownScale=1-lower*.22;
    for(let i=capStart;i<positions.length;i+=3) {
      positions[i+1]-=frog && !engineer ? (1-positions[i+1])*.225 : lower;
      positions[i+2]*=crownScale;
      if(styled && hare){
        positions[i+2]=(positions[i+2]+.031)*.855;
        positions[i+1]+=.036;
      }
      if (styled && frog) {
        positions[i+1]+=.007*Math.min(1,(1-positions[i+1])*18);
        positions[i+2]*=.79;
        positions[i]-=.009;
      }
      if (styled && fox) positions[i+1]+=.012;
    }
  }

  joint = BODY;
  // Small uniform pieces sit on top of the fur. Rank runs along a cuff,
  // with an open sailor collar, a neckerchief or work straps for each job.
  const collar = (hare?.46:.506)-(cold?.035:wet?.011:0);
  const r = hare ? .265 : frog ? .347 : .304;
  if (!miniature && bundled) {
    // Waxed shells use one broad yoke. A thermal coat has two lofted
    // sections, a fur-lined collar and a knit muffler tucked inside it.
    const puff=cold?.032:storm?.023:.014;
    const belly=depth*1.09+puff, flank=w*1.04+puff;
    const rings:Hoop[]=[
      [.149,-.011,0,depth*.84,w*.94],[.178,-.012,0,depth*.98+puff,w+puff],
      [.269,-.006,0,belly,flank],[.331,.003,0,belly+.005,flank+.006],
      [.429,.004,0,depth*1.044+puff,w*1.017+puff],
      [collar-.014,.005,0,r,w*1.03],[collar+.003,0,0,r*.86,w*.88],
    ];
    if(cold)rings.splice(3,0,[.305,0,0,belly-.017,flank-.018]);
    skin(rings,coat,SHELL,16);
    if(cold) {
      skin([[collar-.071,0,0,r*.92,w],[collar-.056,.006,0,r+.032,w+.051],
        [collar-.023,.008,0,r+.025,w+.044],[collar+.004,0,0,r*.83,w]],scarf,LINING,16);
      skin([[collar+.006,0,0,r*.98,w*1.042],[collar+.034,0,0,r+.016,w+.03],
        [collar+.061,0,0,r*.965,w*1.065],[collar+.069,0,0,r*.87,w*.91]],vanilla,DOWN,16);
    } else if(storm) {
      // Two separate padded panels with a low cross strap and toggle.
      for(const s of [-1,1]) {
        const z=s*w*.48;
        skin([[.229,belly*.76,z,0,0],[.257,belly*.795,z,.057,.09],
          [.386,belly*.775,z,.062,.098],[.467,r*.807,z,.043,.076],[.492,r*.743,z,0,0]],persimmon,LINING,8);
        stem([belly*.932,.352,z-.057],[belly*.932,.352,z+.057],.012,vanilla,21,.012,5);
      }
      box(belly+.011,.301,0,.012,.02,.096,ink);
      casework(belly+.022,.301,0,.014,.028,.034,.008,brass,21);
    }
    if (!courier && !storm) {
      for(const y of [.249,.342,.413]) {
        const x=belly-(y>.4?.016:.0);
        stem([x-.008,y,0],[x+.023,y,0],.015,ink,0,.014,8);
        stem([x+.022,y,0],[x+.026,y,0],.01,brassLight,21,.008,8);
      }
    }
  } else if (!miniature && heat) {
    // Open linen shirt with a white facing and job-coloured shoulders.
    skin([[.256,0,0,depth*1.073,w*1.04],[.287,.001,0,depth*1.124,w*1.07],
      [.411,.003,0,depth*1.094,w*1.046],[collar-.008,.003,0,r,w*1.03]],coat,SHELL,16);
  }
  if (!miniature) {
    skin([[collar-.049,.004,0,r*.97,w*1.052],[collar-.011,.005,0,r,w*1.061],
      [collar+.027,.004,0,r*.951,w*1.026],[collar+.037,0,0,r*.75,w*.76]],coat,JACKET,16);
    if ((captain || courier || lookout) && !bundled) {
      oval(r,collar-.023,0,.043,.034,.046,scarf,FABRIC,10);
      for (const s of [-1,1]) {
        skin([[collar-.173+s*.025,r+.054,.079*s,0,0],[collar-.131+s*.02,r+.049,.059*s,.013,.042],
          [collar-.079,r+.03,.023*s,.016,.029],[collar-.022,r,.005*s,0,0]],scarf,FABRIC,7);
      }
      stem([r+.04,collar-.024,0],[r+.046,collar-.024,0],.016,honey,METAL,.014,10);
    }
  } else oval(.004,collar,0,r*1.03,.057,w*1.08,coat,JACKET);

  for (const side of [0,1]) {
    const s = side*2-1;
    joint = LEG+side;
    const heel = (frog ? .216 : .137)*s;
    if (bundled) {
        const length=bird?.135:.1;
        const width=bird?.089:.074;
      solid([[0,.031,heel,0,0],[.003,.031,heel,length,width],[.041,.036,heel,length,width],
        [.075,.009,heel,.071,.066],[.139,0,heel,.064,.068],[.145,0,heel,0,0]],
        [[0,.035,heel,0,0],[.04,.036,heel,length,width],[.143,0,heel,0,0]],ink,BOOT,8,4);
      if(!miniature)stem([0,.089,heel],[0,.113,heel],.074,cold?vanilla:honey,cold?DOWN:LINING,.073,8);
    } else {
      stem([0,.035,heel],[0,.151,heel*.92],.044,paw,0,.065,6);
      if(styled && bird && !miniature) {
        skin([[0,.04,heel,0,0],[.011,.048,heel,.104,.085],[.029,.044,heel,.113,.092],
          [.051,.016,heel,.086,.074],[.08,-.003,heel,.055,.048],[.115,-.013,heel,0,0]],paw,0,11);
      } else oval(.039,.04,heel,bird ? .13 : .085,.04,bird ? .091 : .063,paw,PAW,9);
      if(!miniature) {
        if (styled && frog) {
          // Splayed feet and three amber toe pads below the watch coat.
          skin([[.004,.078,heel,.048,.045],[.014,.078,heel,.066,.084],[.032,.066,heel,.067,.077],
            [.05,.052,heel,.047,.052],[.065,.033,heel,0,0]],fur,0,12);
          for(let i=-1;i<=1;i++) {
            stem([.053,.031,heel+i*.03],[.149-.022*Math.abs(i),.023,heel+i*.064],.024,fur,0,.02);
            oval(.143-.022*Math.abs(i),.022,heel+i*.064,.032,.021,.026,arctic?0xf7ab36:0xffb339,0,9);
          }
        } else for(let i=-1;i<=1;i++) {
          const spread=bird?.056:.033;
          oval((bird?.133:.091)-Math.abs(i)*.012,.025,heel+spread*i,bird?.058:.034,.023,bird?.038:.022,paw,roundFace&&bird?0:DOWN,roundFace&&bird?9:6);
        }
      }
    }
    joint = ARM+side;
    const shoulder: Point = [.024,.44,w*.93*s];
    let hand: Point = [.145,.274,(w+.023)*s];
    if (signal) hand = [.115,.438,.427*s];
    if (captain && side) hand = bird && styled ? [.155,.608,.405] : styled ? [.145,.621,.414] : [.105,.608,.392];
    if (engineer && side) hand = [.29,.355,.293];
    if (lookout && side) {
      joint = SCOPE;
      hand = [.33,lensY-.093,gap+.017];
    }
    if (courier) hand = [.32,.332,.183*s];
    if (medic) hand = side ? [.26,.388,.228] : [.172,.334,-.29];
    const tint = bundled ? cold ? scarf : ink : styled && bird && arctic ? 0x6285a9 : bird ? fur : paw;
    const elbow: Point = lookout && side ? [.242,.425,.264] : [
      shoulder[0]*.4+hand[0]*.6, shoulder[1]*.4+hand[1]*.6, shoulder[2]*.4+hand[2]*.6+.025*s,
    ];
    if (miniature) stem([.02,.44,w*.76*s],hand,.086,bundled?coat:tint,0,.05);
    else {
      const width=cold?.086:wet?.081:.072;
      const sleeveCuts=styled && kitten ? 8 : 11;
      stem(shoulder,elbow,width,coat,SLEEVE,width-.008,sleeveCuts);
      stem(elbow,hand,width-.008,bundled?coat:tint,bundled?SLEEVE:PAW,bundled?.058:.048,10);
      const cuff=(u:number):Point=>[elbow[0]+(hand[0]-elbow[0])*u,elbow[1]+(hand[1]-elbow[1])*u,elbow[2]+(hand[2]-elbow[2])*u];
      const shift=bundled?.47:0;
      stem(cuff(shift),cuff(shift+(heat?.28:.16)),width,heat||cold?vanilla:captain?honey:scarf,captain?METAL:FABRIC,width-.003,sleeveCuts);
      if(styled && bird && captain && side && !bundled) {
        const [x,y,z]=hand;
        skin([[y-.104,x-.04,z-.039,0,0],[y-.079,x-.02,z-.022,.045,.056],
          [y-.031,x,z-.008,.05,.072],[y+.026,x+.008,z+.018,.044,.068],
          [y+.074,x+.015,z+.039,.032,.053],[y+.101,x+.013,z+.051,.018,.025],[y+.119,x+.012,z+.056,0,0]],tint,PAW,12);
      } else oval(...hand,.059,.058,.055,tint,PAW,styled && kitten ? 8 : 10);
      if(captain && side && !bundled && !(styled && bird)) {
        oval(hand[0]+.053,hand[1],hand[2],.013,.029,.028,0xd46f65,DOWN);
        for(let i=-1;i<=1;i++) {
          const y=hand[1]+.044-.011*Math.abs(i);
          oval(hand[0]+.02,y,hand[2]+.034*i,.037,.026,.022,paw,DOWN);
          oval(hand[0]+.055,y,hand[2]+.034*i,.009,.012,.011,0xfda08d);
        }
      }
    }
    if (signal && tool==="flags") {
      // Signal cloth billows from a rigid hoist on each moving baton.
      stem([.115,.438,.35*s],[.164,.438,.747*s],.014,leather,24,.012);
      if(miniature) box(.15,.36,.655*s,.012,.079,.09,s>0?persimmon:honey,PENNANT);
      else {
        stem([.164,.438,.737*s],[.167,.438,.766*s],.018,brass,21,.015);
        for(const reverse of [false,true]) {
          const first=positions.length/3;
          for(let j=0;j<=4;j++) {
            const y=.431-.047*j;
            for(let k=0;k<3;k++) {
              const z=.534+.097*k;
              vertex(.135+.012*k+.016*Math.sin(j*2.46+k*.54),y+.009*Math.sin(j+k),z*s,
                s>0?persimmon:honey,PENNANT);
              if(!j||!k)continue;
              const i=first+j*3+k;
              if(reverse)faces.push(i-1,i-3,i-4,i-1,i,i-3);
              else faces.push(i-4,i-3,i-1,i-3,i,i-1);
            }
          }
        }
      }
    } else if (signal) {
      if (miniature) stem(hand,[.153,.438,.681*s],.022,persimmon,LAMP,.029);
      else {
        const baton=(a:number,b:number,radius:number,dye:number,paint=0) =>
          stem([.115+.15*(a-.427),.438,a*s],[.115+.15*(b-.427),.438,b*s],radius,dye,paint,radius,styled?6:8);
        baton(.346,.51,.025,ink);
        baton(.343,.363,.033,steel,21);
        baton(.477,.514,.034,duck);
        baton(.495,.504,.036,brassLight,21);
        baton(.512,.677,.027,persimmon,LAMP);
        baton(.532,.546,.028,vanilla,21);
        baton(.65,.661,.028,vanilla,21);
        baton(.677,.688,.028,ink);
        cord([[.107,.438,.352*s],[.114,.375,.361*s],[.107,.361,.394*s],[.117,.403,.432*s]],.006,leather);
      }
    }
    if (captain && !side) {
      // Bound chart roll under the captain's free paw.
      const chart=(u:number):Point=>[hand[0]+.92*u,hand[1]+.31*u,hand[2]-.17*u];
      stem(chart(-.153),chart(.157),.044,vanilla,25,.044,11);
      if (miniature) continue;
      for (const sign of [-1,1]) {
        stem(chart(.086*sign),chart(.107*sign),.049,duck,0,.049,10);
        stem(chart(.096*sign),chart(.101*sign),.05,brassLight,21,.05,10);
      }
      stem(chart(.157),chart(.16),.034,leather);
      stem(chart(.16),chart(.163),.028,twine);
      stem(chart(.163),chart(.166),.016,piping);
      cord([chart(.09),[.246,.283,-.388],[.208,.232,-.402],[.179,.246,-.39],chart(.09)],.005,brass,21);
    }
    if (engineer && side && miniature && tool==="lantern") {
      stem(hand,[hand[0],hand[1]+.123,hand[2]],.032,ink,0,.044);
      oval(hand[0],hand[1]+.16,hand[2],.089,.087,.089,honey,LAMP);
    } else if (engineer && side && miniature && tool==="clipboard") {
      box(.342,.394,.228,.02,.135,.096,vanilla,LOGBOOK);
    } else if (engineer && side && tool==="lantern") {
      // Ribbed signal lamp with a copper base and two arched guards.
      const [x,y,z]=hand;
      stem([x,y-.046,z],[x,y+.094,z],.032,ink,0,.027);
      skin([[y+.062,x,z,.023,.023],[y+.092,x,z,.072,.072],[y+.111,x,z,.074,.074],
        [y+.219,x,z,.066,.066],[y+.235,x,z,.052,.052]],honey,LAMP,8);
      stem([x,y+.208,z],[x,y+.253,z],.086,duck,21,.047,10);
      {
        stem([x,y+.074,z],[x,y+.105,z],.081,brass,21,.079,10);
        for(const d of [-1,1]) {
          stem([x,y+.093,z+.077*d],[x,y+.21,z+.069*d],.009,brass,21);
          stem([x+.077*d,y+.093,z],[x+.069*d,y+.21,z],.007,brass,21);
        }
      }
    } else if (engineer && side && tool==="clipboard") {
      // Tilted survey pad and a sprung brass clip.
      const start=positions.length;
      casework(.342,.394,.228,.02,.135,.096,.014,leather,24);
      casework(.363,.394,.228,.005,.113,.081,.004,vanilla,LOGBOOK);
      box(.371,.504,.228,.011,.015,.05,brass,21);
      {
        box(.381,.505,.228,.005,.007,.031,ink);
        stem([.352,.488,.323],[.375,.322,.338],.009,honey);
        stem([.375,.322,.338],[.378,.295,.341],.009,vanilla,0,.001);
      }
      for(let i=start;i<positions.length;i+=3)positions[i]-=.21*(positions[i+1]-.394);
    } else if (engineer && side) {
      // Forged spanner with a real open jaw, brass adjuster and wrist ring.
      // Express the tool frame relative to the grip, including on a turn.
      const tool=(along:number,across=0,thickness=0):Point=>[
        hand[0]+.446*along+.716*across+.537*thickness,
        hand[1]+.895*along-.357*across-.268*thickness,
        hand[2]-.60*across+.80*thickness,
      ];
      stem(tool(-.117),tool(.169),.019,steel,21,.025);
      if (miniature) {
        for (const d of [-1,1]) stem(tool(.151),tool(.219,.048*d),.018,steel,21);
      } else {
        stem(tool(-.103),tool(.084),.028,duck,0,.028,9);
        for (const i of [-.105,-.083,.063,.083]) stem(tool(i),tool(i+.011),.029,brass,21,.029);
        const loop=Array.from({length:11},(_,i)=>tool(-.137+.028*Math.cos(i*.62832),.028*Math.sin(i*.62832)));
        cord(loop,.011,steel,21);
        const jaw=[
          [.109,-.015],[.155,-.068],[.201,-.072],[.234,-.045],
          [.184,-.032],[.164,.001],[.188,.037],[.244,.027],
          [.222,.067],[.168,.082],[.12,.032],
        ];
        const base=positions.length/3,n=jaw.length;
        for(const face of [-1,1]) for (const [a,b] of jaw) vertex(...tool(a,b,face*.022),steel,21);
        const contour=jaw.map(([a,b])=>new THREE.Vector2(b,a));
        const clockwise=THREE.ShapeUtils.isClockWise(contour);
        const tessellation=THREE.ShapeUtils.triangulateShape(contour,[]);
        for(const [a,b,c] of tessellation) faces.push(base+c,base+b,base+a,base+n+a,base+n+b,base+n+c);
        for(let i=0;i<n;i++) {
          const a=base+i,b=base+(i+1)%n;
          if (clockwise) faces.push(a,a+n,b,b,a+n,b+n);
          else faces.push(a,b,a+n,b,b+n,a+n);
        }
        stem(tool(.138,0,-.035),tool(.138,0,.035),.022,brass,21,.022,10);
        stem(tool(.138,0,-.037),tool(.138,0,.037),.012,ink);
      }
    }
  }
  joint = courier ? CARGO : BODY;
  if (courier && tool==="rope") {
    // Coiled line, bight and binding, cradled between both paws.
    if(miniature)oval(.37,.318,0,.075,.141,.174,twine,23);
    else {
      const segments=styled ? 14 : 16;
      for(let k=0;k<5;k++) {
        const path:Point[]=[];
        for(let i=0;i<=segments;i++) {
          const a=i*Math.PI/(segments/2);
          path.push([.374+.009*Math.sin(a*2.+k)-.007*k,.307+(.151-.012*k)*Math.cos(a),(.2-.012*k)*Math.sin(a)]);
        }
        cord(path,.022,twine,23);
      }
      for(const z of [-.022,0,.022])stem([.358,.368,z],[.358,.471,z],.034,duck,0,.027);
      cord([[.388,.415,.047],[.406,.337,.09],[.39,.221,.074],[.407,.184,.028],[.405,.202,-.046]],.018,twine,23);
    }
  } else if (courier && tool==="supplies") {
    // Provision crate with a slatted front and two citrus fruits.
    if(miniature) box(.371,.31,0,.093,.113,.163,0xb6733e);
    else {
      casework(.371,.3,0,.1,.089,.169,.011,leather,20);
      for(const y of [.219,.28,.341,.402])casework(.371,y,0,.11,.026,.178,.009,0xe8ac62,20);
      for(const s of [-1,1]){
        box(.483,.309,.147*s,.009,.121,.021,leather,24);
        for(const y of [.219,.402])stem([.491,y,.147*s],[.497,y,.147*s],.011,brass,21);
        oval(.375,.401,.086*s,.062,.059,.067,s>0?persimmon:honey,0,9);
        oval(.382,.457,.069*s,.021,.009,.037,0x57a853);
      }
    }
  } else if (courier && miniature) box(.38,.32,0,.087,.107,.163,0xd99d58,CHEST);
  else if (courier) {
    // A folded packet of ship's mail. Waxed canvas, canvas skids, rope
    // lashings, a paper label and the little brass tally on the clasp.
    casework(.38,.312,0,.096,.097,.168,.017,0xc78746,20);
    casework(.38,.229,0,.099,.017,.171,.018,leather,24);
    casework(.38,.401,0,.099,.023,.171,.018,0xeeb568,20);
    casework(.38,.383,0,.10,.005,.172,.017,piping);
    for(const side of [-1,1]) {
      const z=.115*side;
      box(.38,.322,z,.102,.11,.019,duck);
      // Trade the second strand and a few coil segments for detail on
      // the swept ears, ruff and muzzle within the same triangle budget.
      for(const offset of styled ? [0] : [-.008,.008]) cord([
        [.283,.244,z+offset],[.282,.422,z+offset],[.298,.437,z+offset],
        [.469,.437,z+offset],[.488,.421,z+offset],[.488,.228,z+offset],[.475,.214,z+offset],[.31,.214,z+offset],
      ],.006,twine,23);
      box(.489,.286,z,.007,.022,.025,brass,21);
      box(.496,.286,z,.003,.013,.016,leather);
      box(.499,.289,z,.003,.005,.017,brassLight,21);
      // Side handles take the load in the cat's paws.
      cord([[.305,.349,.167*side],[.32,.353,.204*side],[.406,.353,.204*side],[.429,.349,.167*side]],.009,piping);
      box(.409,.301,.169*side,.042,.025,.004,vanilla,25);
    }
    box(.48,.321,0,.004,.049,.078,vanilla,22);
    stem([.484,.285,-.061],[.493,.285,-.061],.023,0xac3034,0,.022,12);
    stem([.493,.285,-.061],[.495,.285,-.061],.013,0xef6344);
    // A short tied-off rope coil with a loose end tucked under the skids.
    const segments=styled ? 8 : 12;
    for(let i=0;i<3;i++) {
      const radius=.061-.014*i;
      cord(Array.from({length:segments+1},(_,k):Point=>{
        const angle=k*Math.PI/(segments/2);
        return [.38+radius*Math.cos(angle),.435+.003*i,radius*Math.sin(angle)];
      }),.009,twine,23);
    }
    box(.381,.439,.045,.013,.012,.033,leather);
    cord([[.439,.434,0],[.46,.433,-.046],[.481,.422,-.077],[.491,.374,-.099]],.008,twine,23);
  }
  if (medic && miniature) box(.146,.249,-.324,.111,.094,.065,0x1b5975,BAG);
  else if (medic) {
    // Saddlebag with a rolled flap, gussets and engraved brass clasps.
    casework(.146,.231,-.323,.124,.092,.066,.021,leather,24);
    casework(.146,.158,-.323,.126,.019,.067,.019,piping);
    casework(.146,.306,-.323,.128,.035,.071,.018,duck,24);
    casework(.146,.278,-.391,.105,.044,.009,.008,duck,24);
    box(.146,.235,-.399,.1,.005,.005,0xa96a3c);
    // An enamel heart is visible from both the front and the side.
    stem([.146,.27,-.4],[.146,.27,-.41],.05,vanilla,26,.05,13);
    stem([.269,.245,-.319],[.278,.245,-.319],.044,vanilla,26,.044,13);
    for(const dx of [-.079,.079]) {
      const x=.146+dx;
      box(x,.25,-.399,.014,.073,.008,piping);
      box(x,.23,-.407,.02,.018,.006,brass,21);
      box(x,.23,-.412,.012,.01,.004,leather);
      box(x,.23,-.416,.002,.012,.002,brassLight,21);
      stem([x,.294,-.406],[x,.294,-.412],.008,brassLight,21);
    }
    cord([[.061,.333,-.327],[.083,.371,-.327],[.209,.371,-.327],[.231,.333,-.327]],.012,piping);
    const strap:Point[]=[[.174,.335,-.348],[.244,.359,-.26],[.301,.407,-.108],[.302,.437,.004],[.254,.499,.135],[.13,.533,.219],[.023,.527,.273]];
    cord(strap,.022,leather,24);
    cord(strap.map(([x,y,z]):Point=>[x+.016,y+.004,z]),.0055,twine);
    stem([.295,.396,-.145],[.308,.411,-.091],.026,brass,21);
  }
  if (lookout) {
    const start=positions.length;
    joint = SCOPE;
    if (miniature) {
      stem([.213,.71,.123],[.51,.71,.123],.049,ink,0,.062,9);
      stem([.462,.71,.123],[.535,.71,.123],.086,brass,21);
    } else {
      // Stepped brass telescope, darkened eyecup and a recessed blue lens.
      const tube=(a:number,b:number,radius:number,dye:number,paint=21,end=radius) =>
        stem([a,.71,.123],[b,.71,.123],radius,dye,paint,end,12);
      tube(.194,.234,.055,ink,0,.05);
      tube(.233,.312,.04,brass);
      tube(.247,.261,.047,brassLight);
      tube(.296,.442,.052,leather,24,.061);
      for(const x of [.292,.31,.392,.421]) tube(x,x+.012,.061+(x-.292)*.05,brass);
      tube(.428,.497,.07,duck,0,.08);
      tube(.49,.538,.082,brass);
      tube(.528,.543,.084,brassLight);
      tube(.542,.546,.073,ink,0);
      tube(.546,.552,.063,0x164668,27,.057);
      oval(.552,.728,.109,.005,.016,.018,0x98eee8,21);
      oval(.552,.741,.133,.004,.007,.007,vanilla,21);
      cord([[.301,.666,.162],[.321,.576,.209],[.384,.543,.205],[.445,.578,.19],[.475,.66,.17]],.008,piping);
      stem([.455,.763,.133],[.455,.8,.133],.029,brass,21,.031,8);
      stem([.455,.791,.133],[.455,.805,.133],.032,ink,0,.031,10);
    }
    // Keep the eye cup aligned through the full scan on every animal.
    const dz=gap-.123, dy=lensY-.71;
    for(let i=start;i<positions.length;i+=3) {
      positions[i+1]+=dy;
      positions[i+2]+=dz;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.name = "watch-" + role + "-" + species + (styled ? "-"+variant : "");
  // Store a unit-height mesh like the other sailors. In the rig the tall
  // ears rise above the cap, with feet, eyes and tools at their usual scale.
  const stature=!styled ? 1 : fox ? (arctic ? 1.109 : 1.09)
    : hare ? (arctic ? 1.144 : 1.119) : kitten && arctic ? 1.049 : 1;
  if(stature!==1) for(let i=0;i<positions.length;i++) positions[i]/=stature;
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  geometry.setAttribute("sailorForm",new THREE.Uint8BufferAttribute(forms,3));
  geometry.setAttribute("sailorPiece",new THREE.Uint8BufferAttribute(pieces,4));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  // Enclose the sweep of the wands and moving hands for frustum tests.
  geometry.boundingSphere!.radius += .13 + (stature-1);
  return geometry;
}

// Instancing binds four columns of three floats to the matrix input.
// WebGL supplies a default W of one for each, so restore the affine row
// once before Three projects the colour, shadow or world position.
// Supply the three zeros as a shared uniform to preserve full mat4
// arithmetic and rounding at tiny silhouettes in WebKit.
function watchPose(shader:string) {
  return shader.replace("void main() {", `void main() {
    mat4 watchFrame=instanceMatrix;
    watchFrame[0].w=affineRow.x; watchFrame[1].w=affineRow.y; watchFrame[2].w=affineRow.z;
    #define instanceMatrix watchFrame
  `);
}

// Match the animated cornea to the eye painted on the face.
const watchEyes = /* glsl */ `
vec2 watchEye(float animal, bool styled, bool arctic) {
  if(styled) {
    if(animal==1.) return arctic ? vec2(.119,.694) : vec2(.13,.702);
    if(animal==2.) return vec2(arctic?.113:.121,.641);
    if(animal==4.) return vec2(arctic?.122:.126,.696);
    if(animal==3.) return arctic ? vec2(.207,.771) : vec2(.187,.766);
    if(animal==0.) return vec2(arctic?.122:.133,.702);
    return vec2(arctic?.123:.133,.706);
  }
  float gap=animal==3.?.242:animal==1.?.123:animal==0.?.127:animal==4.?.096:.117;
  return vec2(gap,animal==3.?.766:animal==2.?.623:.709);
}
`;

// Work and locomotion share a clock. A rigid prop and its paw always use
// the same pivot. Animated normals follow their joint in the light.
const animate = /* glsl */ `
${watchEyes}
attribute vec4 sailorPiece;
attribute vec4 crewMotion;
attribute vec3 sailorForm;
attribute vec4 crewEmotion;
attribute vec4 crewAction;
uniform vec3 affineRow;
uniform float watchClock;
varying vec3 sailorAxis;
varying vec4 sailorLocal;
varying vec4 sailorPaint;
varying vec4 sailorState;

mat2 turnSailor(float a) {
  float c=cos(a), s=sin(a);
  return mat2(c,s,-s,c);
}
void sailorPose(inout vec3 p, inout vec3 n) {
  sailorAxis=n;
  float joint=sailorPiece.x, role=sailorPiece.z;
  float animal=sailorForm.x;
  bool styled=sailorForm.z>=3., arctic=sailorForm.z==4.;
  if(styled && animal==0.) p*=arctic ? 1.109 : 1.09;
  if(styled && animal==2.) p*=arctic ? 1.144 : 1.119;
  if(arctic && animal==4.) p*=1.049;
  float mood=crewEmotion.y, response=crewEmotion.z, brace=crewEmotion.w;
  float wind=crewAction.x, nodCue=crewAction.y, elevation=crewAction.z, gesture=crewAction.w;
  sailorState=vec4(animal,sailorForm.y,mood,response);
  float walking=crewMotion.x, work=crewMotion.z;
  float t=watchClock, seed=crewMotion.y;
  float pace=1.+.127*sin(seed*2.43);
  float phase=t*12.4*pace+seed;
  // Boots only follow the stride. Keep the same pivot math at rest so
  // even tiny silhouettes and their shadows round to the same position.
  sailorLocal=vec4(p,0.);
  sailorPaint=vec4(sailorPiece.yzw,0.);
  // Only the sleeve needs the cuff distance. Other finishes can pass
  // their coat code in the same varying for the face and tail paint.
  if(sailorPiece.y!=4.) sailorPaint.z=sailorForm.z;
  float stepWave=walking==0.?0.:sin(phase)*walking;
  if(joint==2. || joint==3.) {
    float side=joint==2.?-1.:1.;
    mat2 stride=walking==0.?mat2(1.):turnSailor(side*stepWave*.31);
    vec2 hip=vec2(0.,.135);
    p.xy=hip+stride*(p.xy-hip);
    p.y+=.018*abs(stepWave);
    p.x+=.099*side*stepWave;
    if(walking!=0.) p.y+=.066*walking*max(0.,side*cos(phase));
    n.xy=stride*n.xy;
    return;
  }
  float breathe=sin(t*2.7*pace+seed);
  float sweep=sin(t*1.82*pace+seed);
  float joy=mood==1.?response:0., startled=mood==3.?response:0.;
  float relief=mood==7.?response:0., fatigue=mood==6.?response:0.;
  float frown=(mood==2.||mood==8.)?response:0., worry=mood==5.?response:0.;
  float attention=mood==4.?response:0.;
  // Each triangle belongs to one finish. Only the facial markings,
  // eyeballs and corneas consume the eyelid and glance varyings.
  if(sailorPiece.y==1. || sailorPiece.y==11. || sailorPiece.y==12.) {
    float blinkTime=abs(fract(t*.283*pace+seed*.15915+.075*sin(1.49*t+seed))-.5);
    float blink=step(.0001,t)*(1.-smoothstep(.004,.032,blinkTime))*(1.-startled);
    float lid=max(blink,clamp(.97*joy+.47*frown+.24*attention+.73*fatigue+.8*relief,0.,1.));
    float glance=sin(1.45*t*pace+seed)*(1.-.73*attention)*step(.001,t);
    sailorLocal.w=lid;
    sailorPaint.w=glance;
    if(sailorPiece.y==12.) {
      vec2 pivot=watchEye(animal,styled,arctic);
      float center=pivot.y, dz=abs(p.z)-pivot.x;
      float slope=.46*frown-.34*worry+.18*attention;
      p.y=center+(p.y-center)*(1.+.31*startled-.87*lid)
        +lid*(.01-12.*dz*dz)*(1.-1.7*fatigue)+slope*dz+.005*elevation*(1.-lid);
      p.z+=sign(p.z)*dz*(.19*lid+.2*startled)+.005*glance*(1.-lid);
      p.x-=.014*lid;
    }
  }
  if(sailorPiece.y==28.) {
    float flutter=clamp((.431-p.y)*5.2,0.,1.);
    float flap=sin(t*7.4+seed+p.y*28.+p.z*7.);
    p.x+=flutter*((.023+.029*brace)*flap-.073*wind);
    p.y+=flutter*(.041*brace+.009*flap);
  }
  if(sailorPiece.y==15. && joint==0.) {
    float flutter=1.-smoothstep(.344,.482,p.y);
    p.z+=flutter*(.022*sin(t*3.67+seed)+.013*sin(t*7.+seed)+.061*wind);
    p.x+=flutter*.035*(1.+sweep);
  }
  if(joint==1. || joint==7.) {
    // The lookout's telescope follows a long arc across the horizon.
    float interested=smoothstep(.49,.94,sin(t*.88*pace+seed))*(1.-.85*attention);
    float scan=.13*sweep+.055*sin(3.3*t+seed)+.19*interested;
    if(role==4.) scan+=.26*sin(t*1.74+seed);
    if(role==1.) scan+=work*.36*sin(t*.94+seed);
    scan*=1.-.7*startled-.38*brace-.57*attention;
    if(sailorPiece.y==10.) {
      float side=sign(p.z);
      float flick=smoothstep(.87,.992,sin(t*2.28+side+seed));
      float earAngle=.28*(worry+fatigue)+.21*frown+.33*brace-.14*startled;
      mat2 bend=turnSailor(side*(.24*flick+earAngle)+.14*wind);
      vec2 root=vec2(.767,.16*side);
      p.yz=root+bend*(p.yz-root); n.yz=bend*n.yz;
    }
    float nod=.043*breathe+.035*stepWave+.041*joy+.15*startled+.30*elevation
      -.145*nodCue-.089*brace-.095*frown-.093*fatigue;
    if(role==3.) nod-=.12*work+.13*interested;
    if(role==4. || role==5.) nod+=.123*interested-.056*breathe;
    // Keep the muzzle above the collar when the sailor braces. A short
    // rabbit chin and the raised lining of a parka leave less clearance.
    float dip=animal==2.?.112:animal==0.?.161:.22;
    nod=clamp(nod,-dip*(sailorForm.y==2.?.76:1.),.34);
    // Twist the continuous body above the collar. The belly stays planted
    // and the entire face, ears, hat and telescope share one rigid motion.
    float upper=joint==7. || sailorPiece.y!=1. ? 1. : smoothstep(.464,.618,p.y);
    mat2 yaw=turnSailor(scan*upper), tilt=turnSailor(nod*upper);
    mat2 lean=turnSailor(upper*(.066*sin(t*1.95+seed)+.082*joy));
    p.y-=.531;
    p.yz=lean*p.yz; n.yz=lean*n.yz;
    p.xz=yaw*p.xz; n.xz=yaw*n.xz;
    p.xy=tilt*p.xy; n.xy=tilt*n.xy;
    p.y+=.531;
  } else if(joint==6.) {
    mat2 wag=turnSailor((.22+.34*joy-.16*frown-.11*brace)*sin(4.1*t*pace+seed)+.21*stepWave);
    p.x+=.135;
    p.xz=wag*p.xz; n.xz=wag*n.xz;
    p.x-=.135;
  } else if(joint==4. || joint==5.) {
    float side=joint==4.?-1.:1.;
    float width=animal==3.?.379:animal==1.?.348:animal==2.?.273:.308;
    vec3 shoulder=vec3(.024,.44,width*.93*side);
    p-=shoulder;
    float swing=-side*.39*stepWave+.069*breathe;
    if(role==0. && side>0.) {
      float greeting=clamp(max(gesture,joy)*(1.-.68*brace),0.,1.);
      mat2 wave=turnSailor(mix(1.96,.28*sin(t*8.+seed),greeting));
      p.yz=wave*p.yz; n.yz=wave*n.yz;
      swing=-.17+.37*greeting*sin(t*6.+seed)+.21*startled;
    }
    if(role==2.) {
      float angle=-.53+.35*gesture+work*(.84+.61*sin(4.4*t*pace+side*.5+seed))-.41*walking;
      mat2 signalArm=turnSailor(-side*angle);
      p.yz=signalArm*p.yz; n.yz=signalArm*n.yz;
      swing=.07*sweep;
    }
    if(role==3. && side>0.) swing=-.13+work*.32*sin(t*5.3*pace+seed)+.33*gesture;
    if(role==1. && side<0.) swing+=.83*gesture;
    if(role==4.) swing=0.;
    if(role==5. && side>0.) swing=.17+.35*work*sweep+.43*gesture;
    mat2 lift=turnSailor(swing);
    p.xy=lift*p.xy; n.xy=lift*n.xy;
    p+=shoulder;
  }
  // The courier shifts the parcel with both hands. A single rotation
  // near the hips lets the crew lean into the wind without sliding.
  if(joint==8. || role==4. && (joint==4.||joint==5.))p.y+=.027*gesture;
  mat2 bracePose=turnSailor(-.127*brace+.06*startled-.04*fatigue);
  p.y-=.129;
  p.xy=bracePose*p.xy; n.xy=bracePose*n.xy;
  p.y+=.129;
  // Roll the weight from paw to paw instead of sliding the body.
  p.y+=.006*breathe+(walking==0.?0.:.023*walking*abs(sin(phase)))+.008*joy;
  mat2 rock=turnSailor(.05*stepWave+.012*breathe-.13*wind);
  p.yz=rock*p.yz; n.yz=rock*n.yz;
  p.z+=.014*stepWave;
}
`;

// Paint the markings in anatomical coordinates before articulation. Edges
// integrate across a fragment footprint to avoid twinkling from a high view.
const markings = /* glsl */ `
${watchEyes}
uniform sampler2D brushPrint;
varying vec3 sailorAxis;
varying vec4 sailorLocal;
varying vec4 sailorPaint;
varying vec4 sailorState;
float softDot(vec2 p, vec2 r, float aa) {
  float w=aa/max(.001,min(r.x,r.y));
  return 1.-smoothstep(1.-w,1.+w,length(p/r));
}
float band(float p, float halfWidth, float aa) {
  return 1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(p));
}
void sailorDye(inout vec3 dye, out vec3 gleam) {
  vec3 p=sailorLocal.xyz;
  // Perspective interpolation can shift constant ids by a fraction of an
  // ulp. Snap just the ids, keeping the sleeve distance continuous.
  float finish=floor(sailorPaint.x+.5), role=floor(sailorPaint.y+.5);
  float animal=floor(sailorState.x+.5), weather=floor(sailorState.y+.5);
  float mood=floor(sailorState.z+.5), response=sailorState.w;
  bool frog=animal==3., hare=animal==2., bird=animal==1., fox=animal==0.;
  bool kitten=animal==4., pup=animal==5.;
  bool styled=finish!=4. && sailorPaint.z>2.5, arctic=styled && sailorPaint.z>3.5;
  bool roundFace=styled && (bird || hare || kitten);
  float joy=mood==1.?response:0., startled=mood==3.?response:0.;
  float relief=mood==7.?response:0., fatigue=mood==6.?response:0.;
  float frown=(mood==2.||mood==8.)?response:0., worry=mood==5.?response:0.;
  float attention=mood==4.?response:0.;
  float z=abs(p.z);
  float aa=max(.00075,.45*length(fwidth(p)));
  float detail=1.-smoothstep(.014,.062,aa);
  vec3 gold=vec3(1.,.57,.08), wool=vec3(1.,.919,.764), blue=vec3(.009,.03,.072);
  gleam=vec3(0.);
  // The fur marks are part of the model. The tiny clusters are laid out
  // like short brush impressions, offset from one row to the next.
  if(finish==1. || finish==11.) {
    float lid=sailorLocal.w;
    vec2 eye=vec2(z,p.y)-watchEye(animal,styled,arctic);
    vec3 coffee=vec3(.018,.009,.015);
    float flank=1.-smoothstep(.16,.225,z);
    if(finish==11. && frog && styled) {
      float dist=length(eye*vec2(1.,.94))+(arctic?.006:0.);
      vec3 irisBand=arctic?vec3(.036,.238,.19):vec3(.008,.185,.21);
      dye=mix(dye,irisBand,1.-smoothstep(.092-aa,.092+aa,dist));
      dye=mix(dye,arctic?vec3(1.,.91,.54):vec3(1.,.74,.25),1.-smoothstep(.082-aa,.082+aa,dist));
      dye=mix(dye,vec3(.015,.116,.14),1.-smoothstep(.072-aa,.072+aa,dist));
    }
    if(finish==1.) {
      float bib=softDot(vec2(p.z,p.y-.327),vec2(frog?.28:bird?.285:.222,.264),aa);
      float cheek=0.;
      if(styled && bird) {
        if(!arctic) {
          // The lobes of the white breast sweep out towards the gold crest.
          float wing=.752+.044*sin(smoothstep(.0,.139,z)*1.57)-.049*smoothstep(.167,.238,z);
          float edge=.21+.048*(1.-smoothstep(.53,.661,p.y))-.06*smoothstep(.722,.806,p.y);
          float hem=1.-smoothstep(wing-aa,wing+aa,p.y);
          cheek=hem*(1.-smoothstep(edge-aa,edge+aa,z));
          float slash=.763+.031*sin(11.*z-.17)+.046*smoothstep(.19,.325,z);
          float flare=band(p.y-slash,.01+.012*smoothstep(.096,.273,z),aa)*smoothstep(.036,.122,z);
          dye=mix(dye,vec3(1.,.46,.022),flare*smoothstep(.03,.096,p.x));
          float fringe=softDot(vec2(z-.239,p.y-.628+.114*(z-.24)),vec2(.046,.087),aa);
          dye=mix(dye,vec3(1.,.42,.018),fringe*smoothstep(-.06,.12,p.x));
        } else {
          // Soft emperor chick hood with a snow-white mask and chin band.
          float hem=.533+.036*smoothstep(.11,.317,z);
          float hood=smoothstep(hem-aa,hem+aa,p.y);
          dye=mix(dye,vec3(.014,.04,.091),hood);
          float edge=softDot(vec2(p.z,p.y-.672),vec2(.273,.128),aa);
          edge=max(edge,softDot(vec2(z-.107,p.y-.688),vec2(.145,.128),aa));
          dye=mix(dye,vec3(.23,.468,.607),edge*smoothstep(-.03,.08,p.x));
          cheek=softDot(vec2(p.z,p.y-.688),vec2(.259,.104),aa);
          cheek=max(cheek,softDot(vec2(z-.11,p.y-.695),vec2(.136,.114),aa));
          bib=softDot(vec2(p.z,p.y-.322),vec2(.243,.199),aa);
          float cap=softDot(vec2(z-.288,p.y-.619+.037*p.x),vec2(.029,.061),aa);
          dye=mix(dye,vec3(1.,.586,.077),cap*smoothstep(.025,.091,p.x));
          float badge=softDot(vec2(p.z,p.y-.798-.029*smoothstep(.0,.047,z)),vec2(.051,.026),aa);
          dye=mix(dye,vec3(.644,.846,.93),badge*smoothstep(.062,.104,p.x));
        }
      } else if(styled && hare) {
        float soft=softDot(vec2(z-.06,p.y-.548),vec2(.114,.063),aa);
        float slope=.55+.022*cos(z*19.)+.049*smoothstep(.185,.313,z);
        cheek=max(soft,(1.-smoothstep(slope-aa,slope+aa,p.y))*smoothstep(.39,.502,p.y));
        if(!arctic){
          float blaze=.026+.128*(1.-smoothstep(.563,.65,p.y))+.02*smoothstep(.667,.746,p.y);
          cheek=max(cheek,band(p.z-.011*sin((p.y-.577)*26.),blaze,aa));
          float sable=softDot(vec2(z-.183,p.y-.743),vec2(.157,.143),aa);
          dye=mix(dye,vec3(.533,.167,.061),sable*.74*smoothstep(.025,.17,p.x));
          float cloud=softDot(vec2(z-.211,p.y-.531-.39*(z-.211)),vec2(.064,.037),aa);
          cheek=max(cheek,cloud);
        } else {
          float hood=.58+.139*(1.-smoothstep(.0,.123,z))+.051*smoothstep(.154,.283,z);
          float crest=smoothstep(hood-aa,hood+aa,p.y);
          dye=mix(dye,vec3(.276,.514,.673),crest*.76);
          float blaze=.046+.159*(1.-smoothstep(.564,.682,p.y));
          cheek=max(cheek,band(p.z,blaze,aa)*smoothstep(.437,.58,p.y));
        }
      } else if(styled && kitten) {
        float muzzle=softDot(vec2(z-.062,p.y-.614),vec2(.127,.068),aa);
        float hem=.604+.02*cos(z*21.)+.025*smoothstep(.159,.292,z);
        cheek=max(muzzle,(1.-smoothstep(hem-aa,hem+aa,p.y))*smoothstep(.366,.511,p.y));
        if(!arctic) {
          vec3 marmalade=vec3(.93,.227,.034), tar=vec3(.036,.063,.091);
          float brow=.03+.087*(1.-smoothstep(.62,.762,p.y));
          float orange=smoothstep(brow-aa,brow+aa,-p.z-.036*sin((p.y-.673)*18.));
          orange*=smoothstep(.592-aa,.592+aa,p.y+.032*cos(z*15.));
          float black=softDot(vec2(p.z-.217-.49*(p.y-.734),p.y-.814),vec2(.164,.161),aa);
          black=max(black,step(0.,p.z)*smoothstep(.77-aa,.77+aa,p.y)*smoothstep(.12,.21,p.z));
          dye=mix(dye,marmalade,orange);
          dye=mix(dye,tar,black);
          float spots=softDot(vec2(p.z-.288,p.y-.218),vec2(.159,.145),aa);
          dye=mix(dye,marmalade,spots);
          dye=mix(dye,tar,softDot(vec2(p.z+.258,p.y-.312),vec2(.119,.133),aa));
          float mark=softDot(vec2(z-.262,p.y-.713-.189*(z-.22)),vec2(.073,.015),aa);
          mark+=softDot(vec2(z-.275,p.y-.678+.045*(z-.22)),vec2(.062,.013),aa);
          dye=mix(dye,vec3(.413,.078,.019),mark*orange);
        } else {
          vec3 slate=vec3(.035,.076,.15);
          float arrow=abs(z-.028-.03*smoothstep(.71,.825,p.y))+.136*abs(p.y-.853);
          float stripe=(1.-smoothstep(.021-aa,.021+aa,arrow))*smoothstep(.728,.776,p.y);
          float sides=softDot(vec2(z-.119-.51*(p.y-.795),p.y-.839),vec2(.025,.082),aa);
          float arc=softDot(vec2(z-.302,p.y-.711-.32*(z-.26)),vec2(.097,.02),aa);
          arc+=softDot(vec2(z-.328,p.y-.664-.232*(z-.267)),vec2(.115,.017),aa);
          dye=mix(dye,slate,clamp(stripe+sides+arc,0.,1.));
          float pale=softDot(vec2(p.z,p.y-.676),vec2(.04,.052),aa);
          cheek=max(cheek,pale);
          float curl=softDot(vec2(z-.271,p.y-.266-.32*(z-.262)),vec2(.086,.037),aa);
          dye=mix(dye,slate,.67*curl);
        }
      } else if(bird) {
        cheek=softDot(eye+vec2(.014,.052),vec2(.119,.165),aa);
        cheek=max(cheek,softDot(vec2(p.z,p.y-.546),vec2(.208,.153),aa));
      } else if(styled && fox) {
        float wake=.625+(arctic?.012:0.)+.042*smoothstep(.151,.322,z)+.022*(1.-smoothstep(.0,.102,z));
        cheek=(1.-smoothstep(wake-aa,wake+aa,p.y))*smoothstep(.464,.515,p.y);
        float mask=1.-smoothstep(.065-aa,.065+aa,abs(p.y-.70-.036*smoothstep(.16,.306,z)));
        if(arctic) dye=mix(dye,vec3(.044,.111,.209),mask*smoothstep(.02,.087,z)*smoothstep(-.11,.17,p.x));
        float plume=1.-smoothstep(.003-aa,.003+aa,abs(p.y-.785+.015*cos(26.*z))-.017*(1.-smoothstep(.012,.121,z)));
        plume*=1.-smoothstep(.109,.121,z);
        if (!arctic) cheek=max(cheek,plume);
        if(arctic) cheek=max(cheek,1.-smoothstep(.049-aa,.049+aa,z+.39*abs(p.y-.692)));
      } else if (styled && pup) {
        float rim=.625+.036*exp(-pow(abs(z-.057)*16.,2.));
        cheek=max((1.-smoothstep(rim-aa,rim+aa,p.y))*smoothstep(.415,.526,p.y),softDot(vec2(z-.052,p.y-.617),vec2(.085,.065),aa));
        float stripe=(arctic?.034:.028)+.037*smoothstep(.72,.833,p.y)+.048*(1.-smoothstep(.63,.702,p.y));
        cheek=max(cheek,band(p.z-(arctic?.0:.016)*sin((p.y-.644)*23.),stripe,aa));
        if(!arctic) {
          float saddlePatch=softDot(vec2(p.z+.152-.25*(p.y-.699),p.y-.752),vec2(.112,.141),aa);
          dye=mix(dye,vec3(.223,.061,.033),saddlePatch*smoothstep(-.1,.07,p.x));
        } else {
          float side=softDot(vec2(z-.216,p.y-.607),vec2(.121,.071),aa);
          dye=mix(dye,vec3(.97,.477,.151),side);
        }
      } else if (styled && frog) {
        float edge=(arctic?.656:.648)-.036*smoothstep(.069,.322,z)+.006*cos(z*29.);
        cheek=(1.-smoothstep(edge-aa,edge+aa,p.y))*smoothstep(.41,.491,p.y);
        float surf=band(p.y-edge-.013,.006,aa)*smoothstep(.14,.265,z);
        dye=mix(dye,vec3(.047,.303,.338),surf);
        float cove=softDot(vec2(z-.268,p.y-.671),vec2(.067,.031),aa);
        dye=mix(dye,arctic?vec3(.986,.283,.035):vec3(.048,.33,.287),.81*cove);
        for (int k=0;k<3;k++){
          float u=float(k);
          float dotA=softDot(vec2(z-.232-u*.034,p.y-.66-u*.009),vec2(.014-.0027*u),aa);
          dye=mix(dye,(arctic?vec3(1.,.934,.44):vec3(1.,.85,.38)),dotA);
        }
        float nostril=softDot(vec2(z-.034,p.y-.675-.12*(z-.034)),vec2(.008,.006),aa);
        dye=mix(dye,vec3(.012,.117,.116),nostril*smoothstep(.14,.24,p.x));
      } else if(fox) {
        cheek=(1.-smoothstep(.637-aa,.64+aa,p.y-.042*smoothstep(.06,.243,z)))
          *smoothstep(.465,.579,p.y);
      } else if(kitten) {
        cheek=softDot(vec2(p.z,p.y-.598),vec2(.195,.094),aa);
        if(p.x>0.) dye*=1.-.32*smoothstep(.754,.81,p.y)*max(band(z-.072,.016,aa),band(z,.016,aa));
      }
      float cream=max(cheek,bib)*smoothstep(-.02,.09,p.x);
      if(roundFace && arctic) dye=mix(dye,vec3(.932,.986,1.),cream);
      else dye=mix(dye,fox&&arctic?vec3(.965,.99,1.):frog&&styled?vec3(1.,.9,.601):wool,cream);
      if(roundFace && p.x>.065 && p.y>.514){
        // Fine seafroth freckles. Leave the irises and catchlights clear.
        if(kitten) {
          for(int k=0;k<3;k++){
            float u=float(k);
            float dotA=softDot(vec2(z-.106-.018*u,p.y-.625+.011*mod(u,2.)-.003*u),vec2(.006-u*.0003),aa);
            dye=mix(dye,arctic?vec3(.061,.134,.201):vec3(.279,.077,.043),.84*dotA);
          }
        } else {
          vec2 anchor=bird?vec2(.178,.635):vec2(.177,.582);
          vec2 mask=vec2(z,p.y)-anchor;
          float blush=softDot(mask,vec2(bird?.041:.052,bird?.021:.025),aa+.003);
          vec3 berry=bird&&!arctic?vec3(.996,.303,.042):vec3(1.,.24,.227);
          dye=mix(dye,berry,(.63+.21*joy)*blush);
          for(int k=0;k<3;k++){
            float u=float(k);
            float spot=softDot(mask-vec2(-.014+.017*u,.002-.006*mod(u,2.)),vec2(.0058-u*.0006),aa);
            dye=mix(dye,wool,.87*spot);
          }
        }
      }
      if(styled && (pup||fox) && p.x>.1) {
        for (int k=0;k<3;k++){
          float u=float(k);
          vec2 center=vec2(.076+u*.017,.621-.011*mod(u,2.)+.002*u);
          if(fox) center+=vec2(.093,.001+u*.01);
          float spot=softDot(vec2(z,p.y)-center,vec2(.0065-u*.0005),aa);
          dye=mix(dye,fox?vec3(.73,.232,.065):vec3(.233,.076,.029),.83*spot);
        }
      }
      if(detail>.01) {
        vec2 plane=abs(p.x)>.175 ? p.zy : p.xy;
        vec2 grain=plane*vec2(24.+animal,19.+animal);
        grain.x+=.38*grain.y;
        vec2 key=floor(grain);
        float jitter=fract(52.982*fract(dot(key+animal*1.29,vec2(.06711,.00584))));
        float scatter=fract(jitter*7.312+.238);
        vec2 dab=fract(grain)-vec2(.31+.38*jitter,.26+.48*scatter);
        dab.x+=(.48-.55*jitter)*dab.y;
        float stamp=softDot(dab,vec2(.106+.174*scatter,.136+.19*jitter),aa*24.)*smoothstep(.19,.44,jitter);
        float furPatch=softDot(vec2(z-.087,p.y-.254+.29*z),vec2(.091,.108),.033)*flank;
        furPatch=max(furPatch,softDot(vec2(p.x-.063,p.y-.389-.37*p.x),vec2(.165,.084),.043)*(1.-flank));
        furPatch=max(furPatch,softDot(vec2(p.x+.006,p.y-.717+.27*p.x),vec2(.139,.066),.022)*(1.-flank));
        furPatch=max(furPatch,softDot(vec2(p.z+.074,p.y-.81),vec2(.091,.032),.022));
        vec3 mark=cream>.5 ? mix(dye,fox?vec3(.84,.233,.051):coffee,.264) :
          (animal>=4. || hare) ? dye*.69 : mix(dye,wool,.20);
        dye=mix(dye,mark,furPatch*stamp*detail*(styled && p.y>.54?.08:1.));
      }
      // A little safety waistcoat and two teal overall straps stay open at
      // the front, leaving the belly fur visible as the arms reach out.
      if((role==2. || role==3.) && p.y<(roundFace && hare?.463:.494) && p.y>.19) {
        float edge=role==2. ? .165-.21*(p.y-.19) : .221-.19*(p.y-.19);
        float vest=role==2. ? smoothstep(edge-aa,edge+aa,z) : band(z-edge,.027,aa);
        float tape=role==2. ? band(p.y-.291,.023,aa) : band(p.y-.287,.014,aa);
        dye=mix(dye,mix(role==2.?gold:vec3(.014,.178,.162),wool,tape),p.x<0.?1.:vest);
      }
    }
    if(p.x>(frog?.114:.05) && p.y>.511) {
      if(!frog || (finish==11. && (!styled || p.x>.167))) {
        vec2 lens=eye;
        lens.x-=.004*sign(p.z)*sailorPaint.w;
        float slope=.46*frown-.34*worry+.18*attention;
        lens.y-=lid*(.01-12.*lens.x*lens.x)*(1.-1.7*fatigue)+slope*lens.x;
        float radius=roundFace ? (bird?.033:hare?.03:.034) : styled ? (frog ? (arctic?.048:.053) : pup?.031:.029)
          : frog?.044:pup?.035:kitten?.022:fox?.024:.029;
        float iris=softDot(lens,vec2(mix(radius,.038,lid),mix(radius*1.08,.0065,lid))*(1.+.23*startled),aa);
        if(!styled && (frog || bird)) dye=mix(dye,wool,softDot(eye,vec2(radius+.012,radius+.015),aa)*(1.-lid));
        if(kitten && styled) {
          vec3 rim=arctic?vec3(.047,.602,.624):vec3(.902,.46,.05);
          float edge=softDot(lens,vec2(.041,.044),aa);
          dye=mix(dye,coffee,softDot(lens,vec2(.044,.046),aa)*(1.-lid));
          dye=mix(dye,rim,edge*(.79-.19*smoothstep(-.02,.027,eye.y))*(1.-lid));
        }
        dye=mix(dye,coffee,iris*.63);
        // The footprint filter has already made these marks exactly
        // transparent on distant faces. Preserve the broad iris and blush.
        if(detail>0.) {
          float glint=softDot(lens-vec2(.31*sign(p.z),.36)*radius,vec2(radius*.26),aa);
          gleam+=wool*iris*detail*glint*(1.-lid)*.12;
          float bend=.61*frown-.51*worry+.28*attention-.18*fatigue;
          float lift=.065+.014*startled-.027*frown-.014*attention-.013*fatigue;
          float brow=softDot(vec2(eye.x+.007,eye.y-lift-bend*eye.x),vec2(.033,.009+.003*frown),aa);
          float browAlpha=clamp(.56+.38*response,0.,1.);
          vec3 line=(fox && frown+worry<.25) ? wool : coffee;
          if(roundFace){
            if(hare) line=arctic?vec3(.058,.143,.232):vec3(.304,.072,.029);
            if(kitten) line=arctic?vec3(.869,.939,1.):wool;
            if(bird) line=arctic?vec3(.12,.243,.349):gold;
            float liftNew=bird&&!arctic?.077:hare?.06:.067;
            brow=softDot(vec2(eye.x+.009,eye.y-liftNew-(bend-.17)*eye.x),vec2(bird?.022:.027,.0095),aa);
            if(!bird || arctic) dye=mix(dye,line,brow*detail*(.75+.21*response));
          } else if(styled && pup) {
            vec3 hair=arctic?vec3(.96,.457,.126):p.z<0.?wool:coffee;
            brow=softDot(vec2(eye.x+.004,eye.y-lift-bend*eye.x),vec2(.032,.015),aa);
            dye=mix(dye,hair,brow*detail*.91);
          } else if(!styled || !frog) dye=mix(dye,fox&&arctic?vec3(.033,.088,.155):line,brow*detail*browAlpha);
        }
      }
      if(finish==1.) {
        vec2 cheek=eye-vec2(frog?-.043:.036,frog?-.106:-.061);
        float blush=softDot(cheek,vec2(.044,.021),aa+.007);
        if(!roundFace || kitten) dye=mix(dye,vec3(1.,.266,.213),blush*(.28+.26*joy+.19*relief+.31*frown));
        if(detail>0. && (!styled && (pup || hare))) {
          float strokes=band(abs(cheek.x-.74*cheek.y)-.014,.0045,aa)*band(cheek.y,.014,aa);
          dye=mix(dye,vec3(.96,.163,.117),strokes*detail);
        }
        if(detail>0. && kitten && eye.x>.085 && detail<.5) {
          float whisker=band(eye.y+.048-.18*eye.x,.0045,aa)+band(eye.y+.069+.13*eye.x,.004,aa);
          dye=mix(dye,coffee,.82*whisker*detail);
        }
        if(detail>0. && !bird && z<(styled?.163:.095)) {
          float smileY=hare?.541:frog?.594:fox?.604:.603;
          float span=frog?.078:kitten?.052:.048;
          if(roundFace){
            smileY=hare?.544:.601;
            span=hare?.045:.06;
          } else if(styled) {
            smileY=frog?.612:fox?.607:.599;
            span=frog?(arctic?.077:.107):fox?.061:.057;
          }
          float curve=.007+.015*joy+.01*relief-.03*frown-.024*worry-.009*fatigue-.007*attention;
          float arc=smileY+curve*(frog?1.55:1.)*pow(min(1.,z/span),2.);
          if(styled && frog) arc+=.012*smoothstep(.038,span,z)+.003*sin(25.*p.z);
          if(styled && (fox || pup)) arc+=.008*(1.-smoothstep(.0,.025,z))+.007*smoothstep(.025,span,z);
          if(roundFace) {
            float u=min(1.,z/span);
            arc=smileY+.012*pow(abs(u*2.-1.),1.65)+curve*u*u;
          }
          else if(kitten || hare) arc+=.007*(1.-smoothstep(0.,.026,z));
          float smile=band(p.y-arc,frog?.007:.005,aa)*(1.-smoothstep(span-aa,span+aa,z));
          float nose=!frog && !(styled && pup) ? band(p.z,.0035,aa)*band(p.y-smileY-.021,.019,aa) : 0.;
          float mouth=softDot(vec2(p.z,p.y-smileY),vec2(.041,.003+.028*joy),aa);
          mouth*=1.-smoothstep(arc-aa,arc+aa,p.y);
          float gasp=softDot(vec2(p.z,p.y-smileY+.004),vec2(.02,.025),aa);
          if(styled && pup && !arctic) {
            float pant=softDot(vec2(p.z,p.y-.592),vec2(.036,.024),aa)*(1.-smoothstep(arc-aa,arc+aa,p.y));
            mouth=max(mouth,pant);
          }
          if(roundFace) {
            float open=(hare && !arctic?.011:0.)+.021*joy;
            mouth=softDot(vec2(p.z,p.y-smileY+.001),vec2(hare?.027:.034,open+.001),aa)*(1.-smoothstep(arc-aa,arc+aa,p.y))*smoothstep(.0,.007,open);
            nose=band(p.z,.0033,aa)*band(p.y-smileY-.022,.011,aa);
          }
          float lips=mix(max(nose,max(smile,mouth)),gasp,startled);
          dye=mix(dye,coffee,lips*detail);
          float tongue=softDot(vec2(p.z,p.y-smileY+.025),styled?vec2(.029,.016):vec2(.032,.013),aa);
          if(roundFace)tongue=softDot(vec2(p.z,p.y-smileY+.015),vec2(.021,.01),aa);
          dye=mix(dye,vec3(1.,.18,.19),tongue*mouth*detail);
        }
      }
    }
  } else if(styled && bird && finish==0. && p.y<.138) {
    float depth=smoothstep(.0,.065,p.y);
    dye=mix(dye*.63,dye,depth);
    float edge=1.-smoothstep(.095,.18,p.x);
    dye=mix(dye,arctic?vec3(1.,.391,.127):vec3(1.,.53,.032),.68*(1.-edge));
    float glow=softDot(vec2(p.x-.094,abs(p.z)-.14),vec2(.073,.054),.014);
    dye=mix(dye,vec3(1.,.8,.33),.35*glow*smoothstep(.034,.054,p.y));
  } else if(finish==10. && styled && hare) {
    if(arctic) {
      float tip=1.003+(p.z<0.?.033:0.)+.046*sin(20.*z)+.13*(p.x+.043);
      float ink=smoothstep(tip-aa,tip+aa,p.y);
      if(dye.b>dye.r) {
        dye=mix(dye,vec3(.037,.097,.187),ink);
        dye=mix(dye,vec3(.42,.775,.845),band(p.y-tip-.024,.008,aa));
      }
    }
  } else if(finish==10. && styled && fox) {
    float cap=smoothstep(.972-aa,.972+aa,p.y-.40*(z-.26));
    if(p.x<-.022 || p.y>1.0 || z>.325)
      dye=mix(dye,arctic?vec3(.034,.088,.155):vec3(.062,.021,.026),cap);
  } else if(finish==2. && bird && styled) {
    float seam=.622+(.013+.009*joy-.018*frown)*smoothstep(.0,.069,z);
    dye=mix(dye,arctic?vec3(.692,.062,.035):vec3(.91,.172,.014),1.-smoothstep(seam-aa,seam+aa,p.y));
    dye=mix(dye,vec3(.113,.024,.018),band(p.y-seam,.004+.007*joy+.014*startled,aa));
    float nose=softDot(vec2(z-.022,p.y-.657),vec2(.005,.0035),aa);
    dye=mix(dye,vec3(.319,.092,.021),nose*smoothstep(.277,.299,p.x));
  } else if(finish==2. && bird) {
    dye=mix(dye,vec3(.812,.174,.013),1.-smoothstep(.641-aa,.641+aa,p.y));
    float seam=.637+(.009+.012*joy-.024*frown)*smoothstep(0.,.07,z);
    dye=mix(dye,vec3(.14,.025,.019),band(p.y-seam,.004+.009*joy+.013*startled,aa));
  } else if(finish==3. && detail>0.) {
    float hem=(hare?.438:.484)-(weather==2.?.035:weather==1.||weather==3.?.011:0.);
    dye=mix(dye,role==0.?gold:wool,band(p.y-hem,.006,aa)*detail);
  } else if(finish==4. && detail>0.) {
    // Service braid on the sleeve, counted from the shoulder so it stays
    // perpendicular to the arm as the signalling wands rise and fall.
    float reach=sailorPaint.z/256.;
    float bars=band(reach-.103,.006,aa);
    if(role==0. || role==1. || role==3.) bars=max(bars,band(reach-.079,.006,aa));
    if(role==0.) bars=max(bars,band(reach-.055,.006,aa));
    dye=mix(dye,role==0.?gold:wool,bars*detail);
  } else if(finish==5. && !(role==5. && p.x>.1)) {
    p.y+=hare?.102:frog && role!=3.?.18367*(1.-p.y):0.;
    if(role==0.) {
      dye=mix(dye,blue,1.-smoothstep(.897-aa,.897+aa,p.y));
      dye=mix(dye,gold,band(p.y-.879,.007,aa));
      if(p.x>.09) dye=mix(dye,gold,softDot(vec2(p.z-.044,p.y-.921),vec2(.034,.031),aa));
    }
    if(role==1. || role==4.) {
      dye*=.91+.09*detail*sin(32.*atan(p.x,p.z+.00001));
      dye*=1.-.31*band(p.y-.875,.028,aa);
    }
    if(role==3.) dye=mix(dye,wool,band(p.z,.027,aa));
  } else if(finish==6. || (finish==5. && role==5. && p.x>.1)) {
    if(finish==5.)p.y+=hare?.102:frog?.18367*(1.-p.y):0.;
    vec2 h=finish==6.?vec2(abs(p.x-.146),p.y-.249):vec2(abs(p.z+.031),p.y-.907);
    float heart=softDot(vec2(h.x-.023,h.y-.009),vec2(.025),aa);
    float tip=1.-smoothstep(.052-aa,.052+aa,h.x+abs(h.y+.012));
    dye=mix(dye,vec3(.97,.055,.069),max(heart,tip));
  } else if(finish==7.) {
    if(styled && kitten) {
      float t=p.y+.018*sin(17.*z);
      vec3 dark=arctic?vec3(.044,.093,.167):vec3(.051,.069,.087);
      if(arctic){
        for(int k=0;k<3;k++) {
          float at=.27+.104*float(k);
          dye=mix(dye,dark,band(t-at,.022,aa));
        }
        dye=mix(dye,dark,smoothstep(.593-aa,.593+aa,t));
        dye=mix(dye,vec3(.887,.971,.995),smoothstep(.718-aa,.718+aa,t+.055*(1.-smoothstep(.392,.49,z))));
      } else {
        dye=mix(dye,dark,band(t-.334,.033,aa));
        dye=mix(dye,wool,band(t-.464,.037,aa));
        dye=mix(dye,dark,smoothstep(.55-aa,.55+aa,t));
        dye=mix(dye,wool,smoothstep(.704-aa,.704+aa,t+.067*(1.-smoothstep(.368,.444,z))));
      }
    } else if(styled && fox) {
      float edge=p.y+.31*(z-.41)-.033*cos((p.x+.4)*22.);
      float tip=smoothstep(.492-aa,.492+aa,edge);
      dye=mix(dye,arctic?vec3(.11,.244,.337):vec3(.25,.041,.028),band(edge-.439,.016,aa));
      dye=mix(dye,arctic?vec3(.97,.99,1.):wool,tip);
    } else if(fox || kitten) dye=mix(dye,wool,smoothstep(.479-aa,.484+aa,p.y-.37*(p.x+.25)));
  } else if(finish==8.) {
    dye*=.48+.52*smoothstep(.23-aa,.23+aa,p.y);
    dye=mix(dye,vec3(.01,.108,.19),band(z-.112,.021,aa));
    if (p.x>.45) dye=mix(dye,wool,band(z,.075,aa)*band(p.y-.322,.052,aa));
  } else if(finish==17.) {
    // Quilting, reflective piping and hot-weather facing follow the coat.
    bool rain=weather==1. || weather==3.;
    if(p.y<.515) {
      if(weather==2.) {
        float seam=band(p.y-.305,.006,aa)+band(p.y-.197,.006,aa);
        dye*=1.-.23*seam;
      }
      if(weather==4.) dye=mix(dye,wool,.68+.26*band(p.z,.024,aa));
      if(rain) {
        float tape=band(p.y-.234,.017,aa);
        if(p.x<0.) tape=max(tape,band(z-.156,.019,aa));
        dye=mix(dye,wool,.84*tape);
        gleam+=vec3(.12,.19,.24)*tape;
      }
      if(p.x>.08) dye=mix(dye,blue,band(p.z,.01,aa)*.68);
    }
  } else if(finish==18.) {
    if(weather==2.) dye=mix(dye,wool,band(p.y-(hare?.383:.429),.007,aa));
  } else if(finish==19.) {
    dye=mix(dye,blue,1.-smoothstep(.018,.022,p.y));
  } else if(finish==28.) {
    float inset=band(p.y-.351,.04,aa)*band(z-.638,.045,aa);
    dye=mix(dye,p.z>0.?wool:blue,inset);
  } else if(finish==29.) {
    float ruled=band(fract(p.y*38.)-.5,.074,aa*38.);
    dye=mix(dye,blue,.64*ruled*band(p.z-.228,.059,aa)*detail);
  } else if(finish==20.) {
    // The parcel has folded seams, dark oiled edges and a fine canvas nap.
    float fold=band(p.y-.342-.62*(.164-z),.0035,aa)*smoothstep(.1,.167,z);
    dye*=1.-.26*fold-.16*band(z-.144,.006,aa);
    dye*=1.+.063*detail*sin((p.y+p.z*.5)*430.);
  } else if(finish==21.) {
    float brushed=.5+.5*sin(47.*p.y+32.*p.x-11.*p.z);
    gleam=dye*(.12+.28*brushed)+vec3(.12)*brushed*brushed;
  } else if(finish==22.) {
    // Hand-stamped gull and a pair of wavy cancellation marks.
    float gull=band(p.y-.332-.017*sin(z*45.),.005,aa)*band(z,.061,aa);
    float wave=band(abs(p.y-.304-.004*sin(p.z*93.))-.007,.0028,aa)*band(z,.057,aa);
    dye=mix(dye,vec3(.012,.17,.214),max(gull,wave)*detail);
  } else if(finish==23.) {
    float twist=.5+.5*sin(dot(vec3(286.,-221.,199.),p));
    dye*=1.-.27*twist*detail;
  } else if(finish==24.) {
    float edge=max(band(p.y-.289,.0025,aa),band(p.y-.173,.0025,aa));
    float stitch=band(fract((p.x+p.z)*51.)-.5,.27,aa*51.);
    dye=mix(dye,wool,edge*stitch*.84*detail);
    dye*=1.+.071*detail*cos(453.*p.x-207.*p.z);
  } else if(finish==25.) {
    float ruled=band(fract(p.y*75.)-.5,.14,aa*75.);
    dye=mix(dye,blue,ruled*.51*detail);
  } else if(finish==26.) {
    vec2 h=p.x>.25 ? vec2(abs(p.z+.319),p.y-.245) : vec2(abs(p.x-.146),p.y-.27);
    float heart=softDot(vec2(h.x-.015,h.y-.009),vec2(.017),aa);
    float tip=1.-smoothstep(.035-aa,.035+aa,h.x+abs(h.y+.002));
    dye=mix(dye,vec3(.92,.048,.083),max(heart,tip));
  } else if(finish==27.) {
    float r=length(p.yz-vec2(frog?.766:hare?.623:.709,frog?.242:bird?.123:fox?.127:kitten?.096:.117));
    dye=mix(dye,vec3(.047,.72,.75),.78*band(r-.046,.003,aa));
    gleam=dye*.39;
  } else if(finish==9.) gleam=vec3(.96,.091,.018);
}
`;

const watches = new WeakMap<THREE.Material, { clock: { value: number }; depth?: THREE.MeshDepthMaterial }>();

// The directional shadow pass uses Three's RGBA depth target. The same
// vertex rig keeps a hand's shadow attached to the tool in that hand.
export function sailorDepth(material: THREE.Material): THREE.MeshDepthMaterial {
  const watch = watches.get(material);
  if (!watch) throw new TypeError("Expected a sailor material");
  if (watch.depth) return watch.depth;
  const depth = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking});
  depth.customProgramCacheKey = () => "watch-shadow-v5";
  depth.onBeforeCompile = shader => {
    shader.uniforms.affineRow = {value:new Float32Array(3)};
    shader.uniforms.watchClock = watch.clock;
    shader.vertexShader = animate + watchPose(shader.vertexShader).replace("#include <begin_vertex>", `#include <begin_vertex>
      vec3 sailorNormal=normal;
      sailorPose(transformed,sailorNormal);`);
  };
  watch.depth = depth;
  return depth;
}

export function sailorMaterial(clock: {value: number}): THREE.Material {
  const material = new THREE.MeshLambertMaterial({vertexColors:true});
  const plate=sailorPaint();
  watches.set(material, {clock});
  material.addEventListener("dispose", () => {
    const watch = watches.get(material)!;
    plate.dispose();
    watch.depth?.dispose();
    watch.depth = undefined;
  });
  material.name = "deck-watch";
  material.customProgramCacheKey = () => "deck-watch-v7";
  material.onBeforeCompile = shader => {
    shader.uniforms.affineRow = {value:new Float32Array(3)};
    shader.uniforms.watchClock = clock;
    shader.uniforms.brushPrint = {value:plate};
    shader.vertexShader = animate + sailorCoats + watchPose(shader.vertexShader)
      .replace("#include <color_vertex>", `#include <color_vertex>
        if(sailorForm.z>0. && sailorForm.z<3.) vColor.rgb=sailorFur(vColor.rgb);`)
      .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
        vec3 sailorPoint=position;
        sailorPose(sailorPoint,objectNormal);`)
      .replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed=sailorPoint;");
    shader.fragmentShader = markings + crystalCoatGLSL + shader.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec3 sailorGlint;
        sailorDye(diffuseColor.rgb,sailorGlint);`)
      .replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
        vec3 facet=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        float cut=abs(sailorPaint.x-12.)<.5 ? .08 : .41;
        if(dot(facet,facet)>1.e-28) normal=normalize(mix(normal,normalize(facet),cut));`)
      .replace("#include <opaque_fragment>", `
        ${clothLight}
        #include <opaque_fragment>`);
  };
  return material;
}
