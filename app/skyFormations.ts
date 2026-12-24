import * as THREE from "three";
import { seededRandom, stableSeed } from "./viewModel";
import { galacticCoordinates } from "./galacticLight";
import { vistaDesign } from "./vistaDesign";
import { illumination } from "./skyWatercolor";

export const skySources = [
  new URL("./art/sky-clouds.jpg",import.meta.url).href,
  new URL("./art/sky-cirrus.jpg",import.meta.url).href,
];

// Only air carries wind and parallax. Keep the original seed stream
// of each bank so the same clouds remain visible from every camera.
const strata = [
  {count:42, width:1.04, height:.66, depth:840, period:28},
  {count:76, width:.61,  height:.38, depth:496, period:24},
  {count:94, width:.36,  height:.18, depth:267, period:19},
] as const;

// The alpha support of every mark ends at radius .5 in patch space.
// The nearest point of each of the four corner cells is (.389,.357).
// Drop only these provably empty cells. Position, UV and tessellation
// inside the painted footprint stay exact, including at a grazing angle.
const patch=new THREE.PlaneGeometry(1,1,9,7);
const indices=Array.from(patch.index!.array).filter((_,index)=>{
  const cell=Math.floor(index/6);
  return cell!==0 && cell!==8 && cell!==54 && cell!==62;
});
// Maximum displacement in the orthonormal (guide, across, up) basis,
// before eye parallax and normalization. Patch coordinates are in ±.5,
// wing <= .5 and all oscillators are in [-1,1]. Round each term up.
// The extra margin covers Float32 storage and the shader's trig basis.
export function formationRadius(width:number,height:number,reach:number,relief:number) {
  const body=.48*1.26*relief;
  const x=width*(.741+.0445*reach);
  const y=height*(.586+.074*body+.071*reach);
  const z=.165*(body+.075*reach);
  return Math.hypot(x,y,z)+.002;
}

// Pull the four clip planes back into cloud space once per draw. When
// rendering a chart strip the viewport extends beyond the attachment.
// Restrict only to its physical rows and allow four extra pixels.
export function cloudPlanes(planes:THREE.Vector4[],clip:THREE.Matrix4,target:THREE.WebGLRenderTarget|null) {
  const m=clip.elements,v=target?.viewport;
  const lo=target && v && v.w>0 ? Math.max(-1,2*(-4-v.y)/v.w-1) : -1;
  const hi=target && v && v.w>0 ? Math.min(1,2*(target.height+4-v.y)/v.w-1) : 1;
  for(let i=0;i<4;++i){
    const row=i>>1,sign=(i&1)?-1:1,edge=i<2?1:i===2?-lo:hi;
    const n=planes[i].set(sign*m[row]+edge*m[3],sign*m[row+4]+edge*m[7],
      sign*m[row+8]+edge*m[11],sign*m[row+12]+edge*m[15]);
    const length=Math.hypot(n.x,n.y,n.z);
    if(length>1e-12) {
      n.multiplyScalar(1/length);
      // ray = normalize(point - eye). Multiply the clip inequality by
      // |point-eye| / 302, using 4 as its conservative upper bound.
      n.w=Math.max(0,n.w)*(4/302)+.0001;
    } else n.set(0,0,0,1);
  }
}

export function formationGeometry(seed:number, time:string, _deck:boolean, system=vistaDesign(seed,seed)) {
  const field=new THREE.InstancedBufferGeometry();
  field.setIndex(indices);
  field.setAttribute("position",patch.getAttribute("position").clone());
  const count=strata.reduce((n,s)=>n+s.count,0);
  const guide=new Float32Array(count*4),shape=new Float32Array(count*4);
  const source=new Float32Array(count*4),cycle=new Float32Array(count*4);
  const goldenAngle=Math.PI*(3-Math.sqrt(5));
  let offset=0;
  for(const [bank,s] of strata.entries()) {
    const i=bank+2;
    const random=seededRandom(stableSeed(seed,time,i,"air"));
    const {depth,inclination}=system;
    const turn=6.283*random();
    // Distant clouds hold position as the nearer scud approaches. Layers
    // always remain in order. Keep total projected area constant by
    // trading width for height inside each brush stroke.
    const distance=s.depth*(1+(depth-.5)*(.84-.42*i));
    const aspect=1+(depth-.5)*.61;
    const lean=(random()-.5)*.37+inclination*.16;
    const tempo=.93+.19*depth*(1-.48*i);
    // An equal-area spiral avoids longitude seams and bunched poles.
    // The low banks have extra density at the optical horizon.
    for(let j=0;j<s.count;j++,offset+=4){
      const bearing=j*goldenAngle+turn+(random()-.5)*.32;
      let y=2*(j+.15+.7*random())/s.count-1;
      const front=Math.sin(2*bearing+inclination*3+turn);
      y=.77*y+.14+(.03+.12*depth)*(1-y*y)*front;
      const h=Math.sqrt(1-y*y);
      guide.set([Math.sin(bearing)*h,y,-Math.cos(bearing)*h,1/distance],offset);
      const roll=lean+(random()-.5)*.63;
      const stretch=.79+.53*random();
      const width=s.width*stretch/aspect;
      const ratio=(.7+.57*random())*(time==="dawn" ? .77 : 1);
      shape.set([width,s.height*ratio*aspect,roll,random()>.5?1:-1],offset);
      // A small patch takes one lobe from the atlas, never a miniature
      // repeated view of the entire original formation.
      const crop=(i===4?.29:i===3?.49:.65)+.33*random();
      const tile=Math.floor(random()*8);
      source.set([tile,crop,(random()-.5)*(1-crop),(random()-.5)*(1-crop)],offset);
      cycle.set([s.period*tempo*(.8+.56*random()),random(),(.61+.85*random())*(.83+.29*depth),random()],offset);
    }
  }
  const radius=new Float32Array(count);
  for(let i=0;i<count;i++) radius[i]=formationRadius(shape[4*i],shape[4*i+1],cycle[4*i+2],.69+.60*system.depth);
  field.setAttribute("cloudRadius",new THREE.InstancedBufferAttribute(radius,1));
  field.instanceCount=count;
  for(const [name,values] of Object.entries({guide,shape,source,cycle})){
    field.setAttribute(name,new THREE.InstancedBufferAttribute(values,4));
  }
  return field;
}

// Build the submission before Three uploads attributes. Only the chart
// uses this stream. Direct rendering and newly exposed rows always have
// the complete original instance table available. Blending order is stable.
function stripFormations(marks:THREE.Mesh<THREE.InstancedBufferGeometry>) {
  const field=marks.geometry, count=field.instanceCount;
  const clipped=new THREE.InstancedBufferGeometry();
  clipped.setIndex(field.index);
  clipped.setAttribute("position",field.getAttribute("position"));
  const stream=new THREE.InstancedInterleavedBuffer(new Float32Array(count*16),16,1);
  stream.setUsage(THREE.DynamicDrawUsage);
  const table=new Float32Array(count*16);
  for(const [i,name] of ["guide","shape","source","cycle"].entries()){
    const data=field.getAttribute(name).array;
    for(let k=0;k<count;k++)for(let j=0;j<4;j++)table[16*k+i*4+j]=data[4*k+j];
    clipped.setAttribute(name,new THREE.InterleavedBufferAttribute(stream,4,4*i));
  }
  const radii=field.getAttribute("cloudRadius").array;
  const clip=new THREE.Matrix4(),eye=new THREE.Vector3();
  const planes=Array.from({length:4},()=>new THREE.Vector4());
  const order=new Int32Array(count).fill(-1);
  const range={start:0,count:0};
  function restore(){marks.geometry=field;}
  function select(camera:THREE.Camera,target:THREE.WebGLRenderTarget){
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(marks.matrixWorld);
    cloudPlanes(planes,clip,target);
    eye.setFromMatrixPosition(camera.matrixWorld);
    const norm=eye.lengthSq()*6;
    let size=0,changed=false;
    next:for(let i=0;i<count;++i){
      const base=16*i,inv=table[base+3];
      const shift=inv/Math.sqrt(1+norm*inv*inv);
      const x=table[base]-eye.x*shift,y=table[base+1]-eye.y*shift,z=table[base+2]-eye.z*shift;
      const radius=radii[i];
      for(let j=0;j<4 && radius<2;j++){
        const n=planes[j];
        if(x*n.x+y*n.y+z*n.z+n.w < -radius)continue next;
      }
      if(order[size]!==i){
        order[size]=i;
        for(let j=0;j<16;j++)stream.array[16*size+j]=table[base+j];
        changed=true;
      }
      size++;
    }
    if(changed){
      stream.clearUpdateRanges();
      range.count=size*16;
      stream.updateRanges.push(range);
      stream.needsUpdate=true;
    }
    clipped.instanceCount=size;
    marks.geometry=clipped;
    return restore;
  }
  return {select,dispose:()=>clipped.dispose()};
}

const shared=/* glsl */ `
  uniform vec2 skyWind;
  uniform float skyClock,nightPaintExposure,nightPaintStrength;
  uniform vec3 skyInk,skyFoil,skyGlaze,skyAccent,skyGold,skyWash;
  varying vec3 vRay;
  varying vec2 vMark,vFace;
  flat varying vec4 vFrame,vWeather;
  varying vec3 vTangent;
  varying vec4 vIrradiance;
  varying float vOpen;
`;

const vertex=shared+illumination+galacticCoordinates+/* glsl */ `
  attribute vec4 guide, shape, source, cycle;
  uniform sampler2D skyDensity;
  uniform float fromDeck;
  uniform mat3 chartFromHorizon;

  // Each mark keeps its bearing, source and footprint. The mass expands
  // about a still core. The thinner ends lag behind the central updraft.
  void main() {
    float phi=6.2831853*cycle.w;
    float phase=cycle.y;
    vec3 n=guide.xyz;
    vec3 west=normalize(vec3(-n.z,0.,n.x));
    vec3 up=cross(west,n);
    float roll=shape.z+.095*sin(phi);
    vec3 x=west*cos(roll)+up*sin(roll);
    vec3 y=up*cos(roll)-west*sin(roll);
    vec2 p=position.xy;
    float a=phi+6.2831853*phase;
    float tip=sin(6.1*p.x+2.5*p.y+a);
    float eddy=cos(4.4*p.y-3.5*p.x-.79*a+phi);
    float volume=(.48-dot(p,p))*(.72+.25*tip+.29*eddy)*skyRelief.z;
    vec2 offset=p*vec2(.96+.21*phase,.90+.15*sin(3.14159*phase));
    offset.x+=p.y*(.14*sin(phi)+.12*(phase-.5))+.037*eddy+.019*tip;
    offset.y+=.074*volume+.034*tip-.027*eddy;

    // Gusts change lean within a bounded envelope.
    float beat=6.2831853*skyClock/cycle.x;
    float rise=sin(beat+a);
    float sway=cos(.713*beat+phi);
    float curl=sin(1.37*beat+a+1.94*p.x-1.42*p.y);
    float lean=clamp(dot(x.xz,skyWind)*7.,-.62,.62);
    float reach=cycle.z;
    float wing=dot(p,p);
    offset.x+=reach*(p.y*(.026*sway+.019*lean*rise)+.015*p.x*rise+.029*wing*curl);
    offset.y+=reach*(p.y*(.043*rise+.018*curl)+.018*p.x*sway+.063*wing*curl);
    volume+=reach*wing*(.10*rise+.05*curl);
    vec3 point=n*(1.-.165*volume)+x*shape.x*offset.x+y*shape.y*offset.y;
    vec3 eye=cameraPosition*guide.w;
    vec3 ray=normalize(point-eye*inversesqrt(1.+dot(eye,eye)*6.));
    vRay=ray;
    vIrradiance=vec4(0.);
    vOpen=1.;
    if(fromDeck<.5) {
      vec3 chart=chartFromHorizon*ray;
      vec2 angular=vec2(.5+atan(chart.x,-chart.z)*.159154943,.5+asin(clamp(chart.y,-1.,1.))*.318309886);
      vIrradiance=textureLod(skyDensity,angular,2.17);
      // Leave windows through the billowing washes onto distant landmarks.
      vec3 field=galacticBasis*ray;
      float clear=1.-smoothstep(.018,.28,abs(field.y)*skyRelief.x);
      float satellite=smoothstep(.97,.996,-(companionBasis*ray).z);
      float opening=max(clear,satellite);
      float space=spaceExposure(step(.99,nightPaintExposure));
      vOpen=mix(1.,.37*(1.-.76*opening),space);
    }
    vMark=p*vec2(shape.w,1.);
    vFace=vec2(dot(x,skySun)*shape.w,dot(y,skySun));
    vTangent=vec3(eddy+.079*curl,tip+.11*rise,volume);
    vFrame=source;
    float body=smoothstep(.01,.19,phase)*(1.-smoothstep(.73,.99,phase));
    float density=mix(.055,.979,body)*(.98+.039*rise);
    vWeather=vec4(density,phi,6.2831853*phase+.35*rise,.018*sway+.009*rise);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(ray*302.,1.);
  }
`;

const fragment=shared+illumination+/* glsl */ `
  uniform sampler2D cloudMap,cirrusMap,skyBrush;
  uniform float pigmentWeight;
  uniform float fromDeck;
  vec3 sampleMark(float tile,vec2 uv,float level){
    if(tile<4.)return textureLod(cloudMap,uv,level).rgb;
    return textureLod(cirrusMap,uv,level).rgb;
  }
  void main() {
    // A fractional interpolation error at an integer tile boundary
    // would sample a different quadrant on alternating fragments.
    float tile=floor(vFrame.x+.5);
    vec3 ray=normalize(vRay);
    float chart=step(.99,nightPaintExposure);
    float air=mix(smoothstep(.006,.185,ray.y),1.,chart);
    vec2 p=vMark;
    float edge=1.-smoothstep(.115,.25,dot(p,p));
    float amount=vWeather.x*air*edge;
    vec2 local=.5+p*vFrame.y+vFrame.zw;
    // The cold paper is not painted. Reconstruct optical coverage from
    // pigment above the indigo ground and fade before every atlas edge.
    vec2 uv=(local+vec2(mod(tile,2.),1.-mod(floor(tile*.5),2.)))*.5;
    vec2 pixel=vec2(length(dFdx(uv)),length(dFdy(uv)));
    float level=clamp(log2(max(1.,627.*max(pixel.x,pixel.y))),0.,4.);
    if(amount<.001) discard;
    vec3 ink=sampleMark(tile,uv,level);
    float weight=max(max(ink.r-.073,ink.g-.111),ink.b-.227);
    // The same exact endpoints govern the coverage calculation below.
    // A zero-alpha mark leaves all samples unchanged and writes no depth.
    if(weight<=.024)discard;
    float angle=vWeather.y;
    // Pigment pulls apart at the edge, then pools back in the same fold.
    float breeze=vWeather.w;
    vec2 wind=vec2(p.x-.46*breeze+angle,.5+.58*p.y+.062*vTangent.x);
    vec3 vapor=textureLod(skyBrush,wind,2.1+level).rgb;
    vec3 eddy=textureLod(skyBrush,vec2(1.67*p.x+.31*breeze,.5+.84*p.y+.06*vTangent.y),1.1+level).rgb;
    float wet=.36*vapor.g+.30*vapor.r+.23*eddy.g+.11*eddy.b;
    float deposit=weight+.31*(wet-.45)+.052*vTangent.y;
    if(deposit<=.02)discard;
    float coverage=smoothstep(.024,.219,weight)*smoothstep(.02,.38,deposit);
    // Lift out the indigo on mixed edge texels. Estimating coverage
    // before computing radiance keeps the wet fringes translucent over
    // bright air without drawing the dark atlas ground as an outline.
    float thin=1.-smoothstep(.035,.48,weight);
    vec3 ground=vec3(.052,.097,.205);
    ink=clamp(ground+(ink-ground)*(1.+thin*1.17),0.,1.);
    vec3 base=ink*ink;
    float luminance=dot(base,vec3(.28,.56,.16));
    vec3 dye=vec3(0.);
    if(hour.y<.5) {
      float tint=clamp(.54+ink.r-ink.b+.36*(wet-.4),0.,1.);
      dye=mix(mix(skyGlaze,skyWash,vapor.r),mix(skyAccent,skyGold,eddy.r),tint);
    }
    float salt=.85+.32*wet+.135*(eddy.b-eddy.r);
    vec3 pigment=base*salt;
    vec3 sun=solarLight(ray);
    vec2 lightUV=uv+.007*vFace;
    vec3 shadow=sampleMark(tile,lightUV,level+2.2);
    float relief=dot(ink-shadow,vec3(.37,.45,.18));
    float silver=max(.0,relief)*(.063+.56*sun.x+.49*sun.y);
    float pool=1.-.10*(1.-smoothstep(.01,.095,abs(deposit-.155)));
    if(hour.y>.5){
      vec3 daylight=mix(vec3(.17,.48,.87),vec3(1.,.96,.85),smoothstep(.095,.69,luminance));
      pigment=mix(pigment,daylight*(.52+.56*luminance),.68);
    }else{
      vec3 wash=pigment*(.52+.25*sun.x)+dye*(.043+.29*luminance);
      if(hour.w>.5) pigment=wash*vec3(.56,.72,1.07)+.036*skyFoil;
      else if(hour.z>.5) pigment=wash*vec3(1.25,.74,.84)+.049*skyAccent;
      else pigment=wash*vec3(.86,.99,1.11)+.046*skyWash;
    }
    pigment+=sunriseColour()*(sun.y*(.18+.53*luminance)+.17*sun.z);
    pigment=(pigment*(.85+.43*sun.x)+silver*mix(skyGold,vec3(1.),.53))*pool;
    // Breaks between weather fronts expose the deeper colour. Convection
    // is slow at this scale, distinct from the gusts at cloud level.
    float front=sin(dot(ray,vec3(4.6,6.1,2.8))+skySeed.z*6.28+.25*skySwell.w);
    float broken=smoothstep(-1.1,.75,front+.39*vTangent.y+.46*(wet-.4));
    float opacity=pigmentWeight*(.63+.31*broken+.12*sin(angle));
    if(chart>.5 || fromDeck<.5){
      vec3 dyeCloud=scatteredAir(vIrradiance,.36*eddy+.36*vapor+.28*ink,wet);
      float brightness=dot(pigment,vec3(.26,.61,.13));
      float transmit=(.32+.68*chart)*(1.-.59*smoothstep(.35,.99,luminance));
      // Blue-violet pockets and small paper highlights separate masses
      // of light. The original mark remains visible inside every front.
      float aperture=smoothstep(.07,.72,weight+.23*(wet-.5));
      float glint=smoothstep(.44,.93,luminance+.25*vTangent.z);
      vec3 ion=(.027+1.42*brightness)*dyeCloud;
      pigment=mix(pigment,ion,transmit*.59*(.69+.36*aperture));
      pigment*=.64+.61*aperture-.22*hour.w;
      pigment+=glint*(.104+.17*vIrradiance.r)*mix(skyGold,vec3(1.),.68);
      opacity*=.86;
    }
    float strength=mix(nightPaintStrength*nightPaintExposure,.87,fromDeck);
    float alpha=min(.95,coverage*amount*strength*opacity*vOpen);
    vec3 lit=pigment/(1.+.28*pigment);
    float grey=dot(lit,vec3(.25,.63,.12));
    lit=mix(vec3(grey),lit,1.20);
    gl_FragColor=vec4(lightPigment(max(vec3(.004),lit)),alpha);
    #include <colorspace_fragment>
  }
`;

export function addFormations(canopy:THREE.Mesh, parent:THREE.Material, seed:number, time:string,
  sunlit:boolean, uniforms:Record<string,THREE.IUniform>,encodeDisplay=uniforms.nightPaintExposure.value===1,system=vistaDesign(seed,seed)) {
  const geometry=formationGeometry(seed,time,sunlit,system);
  const material=new THREE.ShaderMaterial({
    uniforms, vertexShader:vertex, fragmentShader:encodeDisplay
      ? fragment.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);") : fragment,
    depthWrite:false,depthTest:false,toneMapped:false,
    // Blend after the planets and before ships and stars.
    // A transparent scene object would also paint over the opaque fleet.
    blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,
  });
  const marks=new THREE.Mesh(geometry,material);
  const strips=sunlit?null:stripFormations(marks);
  if(strips)parent.userData.selectCloudStrip=strips.select;
  marks.name="billowing-pigment";
  marks.frustumCulled=false;
  // Keep the air in front of the far/near ring pair and comet. Their
  // direct sunlit deck passes use the earlier slot in vistaBody.ts.
  marks.renderOrder=canopy.renderOrder+(sunlit?1:1.5);
  canopy.add(marks);
  parent.addEventListener("dispose",()=>{
    delete parent.userData.selectCloudStrip;
    strips?.dispose();
    marks.removeFromParent();
    geometry.dispose();
    material.dispose();
  });
  return marks;
}
