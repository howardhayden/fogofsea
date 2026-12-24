import { DataTexture, DataUtils, HalfFloatType, LinearFilter, RepeatWrapping, RGBAFormat, type Material } from "three";
import { seededRandom, stableSeed } from "./viewModel";
import type { VistaDesign } from "./vistaDesign";

// Lengths in units of the exponential disc scale radius. As the observer
// moves out, more arms lie in front of the bulge. The thin dust layer and
// the thicker older population share a mid-plane and flare together.
export function spiralDisc(system:VistaDesign) {
  const random=seededRandom(stableSeed(system.seed,"disc"));
  const arms=2+Math.floor(3*random());
  const observer=1.59+.68*system.depth+.21*random();
  const pitch=(.23+.22*random())*Math.sign(system.winding);
  const phase=2*Math.PI*random();
  const opticalDepth=.69+1.84*random();
  const scaleHeight=(.046+.097*random())*system.thickness;
  return {arms,observer,pitch,phase,opticalDepth,scaleHeight};
}

type Disc=ReturnType<typeof spiralDisc>;

// Each row spans a shell in the disc plane. The central bulge goes
// BETWEEN the inner pair. Sample more densely close to the centre where
// the winding rate rises. Leave the vertical integral to the fragment
// shader so the apparent width and the grain retain full angular detail.
const bins=[6,12,12,12];
const columns=256;
export function projectDisc(disc:Disc) {
  const {arms,observer,pitch,phase,opticalDepth}=disc;
  const edges=[0,.39*observer,observer,observer+.93,observer+4.5];
  const winding=1/Math.tan(pitch);
  const half=DataUtils.toHalfFloat;
  const data=new Uint16Array(columns*bins.length*4);
  for(let i=0;i<columns;i++){
    const bearing=(i+.5)*2*Math.PI/columns;
    const x=Math.sin(bearing),z=Math.cos(bearing);
    for(let j=0;j<bins.length;j++){
      const dx=(edges[j+1]-edges[j])/bins[j];
      let old=0, young=0, dust=0, moment=0;
      for(let n=0;n<bins[j];n++){
        const distance=edges[j]+(n+.5)*dx;
        const u=distance*x,v=observer-distance*z;
        const r=Math.sqrt(u*u+v*v);
        if(r>=4.5)break;
        const mass=dx*Math.exp(-r)*Math.min(1,(4.5-r)*2);
        // A gas-poor core, then logarithmic compression fronts. A young
        // association lights the downstream side of its parent cloud.
        // The sign of the lag changes with the sense of winding.
        const r2=r*r;
        const gas=mass*r2/(r2+.16);
        const wave=arms*(Math.atan2(u,v)-.5*winding*Math.log(r2+.09))+phase;
        const crest=.5+.5*Math.cos(wave);
        const lag=.5+.5*Math.cos(wave-Math.sign(pitch)*.61);
        const cloud=gas*(.23+2.25*crest**4);
        const luminous=gas*(.14+2.95*lag**3);
        old+=mass;
        young+=luminous;
        dust+=cloud;
        moment+=distance*(mass+cloud+luminous);
      }
      const k=(j*columns+i)*4;
      data[k]=half(old);
      data[k+1]=half(young);
      data[k+2]=half(opticalDepth*dust);
      data[k+3]=half(moment/(old+young+dust || 1));
    }
  }
  const texture=new DataTexture(data,columns,bins.length,RGBAFormat,HalfFloatType);
  texture.name="galactic-sightlines";
  texture.wrapS=RepeatWrapping;
  texture.minFilter=texture.magFilter=LinearFilter;
  texture.generateMipmaps=false;
  texture.needsUpdate=true;
  return texture;
}

type Field={profile:Disc,columns:DataTexture,users:number};
const charts=new WeakMap<object,Map<number,Field>>();

// The projection depends only on the edition. Share the 8 KiB map across
// the fleet, sky and chart until the last material releases it.
export function acquireDisc(owner:object, system:VistaDesign, material:Material) {
  let fields=charts.get(owner);
  if(!fields){fields=new Map();charts.set(owner,fields);}
  let field=fields.get(system.seed);
  if(!field){
    const profile=spiralDisc(system);
    field={profile,columns:projectDisc(profile),users:0};
    fields.set(system.seed,field);
  }
  field.users++;
  const release=()=>{
    material.removeEventListener("dispose",release);
    if(--field.users===0){
      fields.delete(system.seed);
      field.columns.dispose();
    }
  };
  material.addEventListener("dispose",release);
  return field;
}
