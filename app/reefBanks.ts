import { finishStage } from "./finishStage";
import * as THREE from "three";
import type { Garden, Outcrop } from "./seabedEcology";
import { seededRandom, stableSeed } from "./viewModel";

// Two offset generations of overlapping plates. A section runs from a root
// inside the limestone, over a folded shoulder to the pale growing margin,
// then under the lip back into the rock. Each end closes down to one point.
function bankGeometry(seed:number, table:boolean) {
  const random=seededRandom(seed);
  const positions:number[]=[], colours:number[]=[];
  const shade=new THREE.Color(0x532f57), foot=new THREE.Color(0x714662);
  const rim=new THREE.Color(0xffe6b7);
  const pigments=table ? [0xb05a7a,0xe28f74,0xdd9981,0xa66996] : [0x668f76,0x8aae7d,0xc3836e,0xae7595];
  type Vertex={x:number,y:number,z:number,c:THREE.Color};
  function face(a:Vertex,b:Vertex,c:Vertex) {
    const light=.85+.15*random();
    for(const p of [a,b,c]) {
      positions.push(p.x,p.y,p.z);
      colours.push(p.c.r*light,p.c.g*light,p.c.b*light);
    }
  }
  for(let layer=0;layer<2;layer++) {
    const count=4-layer;
    const angle=2*Math.PI/count;
    const offset=random()*2*Math.PI;
    for(let i=0;i<count;i++) {
      const length=angle*(1.01+random()*.56);
      const start=offset+i*angle+.28*random();
      const base=layer ? -.31-.18*random() : -.023+.053*random();
      const tilt=(random()-.5)*.24;
      const reach=(table?.39:.28)+.36*random();
      const pigment=new THREE.Color(pigments[Math.floor(random()*pigments.length)]);
      const lip=pigment.clone().lerp(rim,.48+.46*random());
      const sections=4-(i%2);
      let last:Vertex[]=[];
      for(let j=0;j<=sections+1;j++) {
        const end=j===0 || j===sections+1;
        const t=(j+(end?0:(random()-.5)*.42))/(sections+1);
        const a=start+t*length, x=Math.cos(a), z=Math.sin(a);
        const point=(r:number,y:number,c:THREE.Color)=>({x:r*x,y,z:r*z,c});
        const h=base+tilt*(t-.5)+.055*Math.sin(a*5)+.046*(random()-.5);
        const inside=.585+.16*layer;
        const fold=.79+.28*layer+.11*random();
        const radius=fold+.065+reach*Math.sin(Math.PI*t)*(.63+.46*random());
        const front=h-.052+random()*.093;
        const root=point(inside,Math.min(-.13,h-.14),foot);
        const row=end ? [root] : [
          root,
          point(fold,h+.077,pigment),
          point(radius-.047,front,lip),
          point(radius,front-.052-.04*random(),pigment),
          point(inside+.08,h-.31,shade)
        ];
        for(let k=0;k<4 && j>0;k++) {
          if(!end) face(last[k]??last[0],row[k],row[k+1]);
          if(j>1) face(last[k],row[k+1]??row[0],last[k+1]);
        }
        last=row;
      }
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(colours,3));
  geometry.computeVertexNormals();
  return geometry;
}

/** Share three silhouettes across the outer reef. Broad pigment patches
 * follow the bank across neighboring outcrops, including the smaller spurs. */
export function addReefBanks(...args:Parameters<typeof stageReefBanks>) {
  return finishStage(stageReefBanks(...args));
}

export function* stageReefBanks(scene:THREE.Scene,garden:Garden,material:THREE.ShaderMaterial,seed:number) {
  const table=garden.id==="western-tropical-passage";
  if(!table && garden.id!=="pelagic-island-arc")return [];
  const random=seededRandom(stableSeed(garden.id,seed,"reef banks"));
  const groups:Outcrop[][]=[[],[],[]];
  for(let i=1;i<garden.outcrops.length;i++) {
    groups[Math.floor(random()*groups.length)].push(garden.outcrops[i]);
  }
  const matrix=new THREE.Matrix4(),scale=new THREE.Vector3();
  const cool=new THREE.Color(0xb0d7fa),warm=new THREE.Color(0xffd4a7),tint=new THREE.Color();
  const phase=2*Math.PI*random();
  const banks:THREE.InstancedMesh[]=[];
  for(const [variant,group] of groups.entries()) {
    if(!group.length)continue;
    yield;
    const geometry=bankGeometry(stableSeed(seed,"plates",variant),table);
    const mesh=new THREE.InstancedMesh(geometry,material,group.length);
    mesh.name="reef-bank-"+variant;
    for(const [i,o] of group.entries()) {
      matrix.makeRotationY(o.angle).scale(scale.set(o.rx,o.rise,o.rz)).setPosition(o.x,o.y,o.z);
      mesh.setMatrixAt(i,matrix);
      const hue=.5+.32*Math.cos(.83*o.x+.38*o.z+phase)+.18*Math.sin(.73*o.z-.57*o.x);
      mesh.setColorAt(i,tint.copy(cool).lerp(warm,hue).multiplyScalar(.79+.21*random()));
    }
    scene.add(mesh);
    banks.push(mesh);
  }
  return banks;
}
