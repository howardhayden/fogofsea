import * as THREE from "three";
import {GRAVITY,type OrbitPlan} from "./orbitPlan";
import {eccentricAnomaly,type SkyFrame} from "./orbitalView";
import {seededRandom,stableSeed} from "./viewModel";

interface CometEllipse {
  seed:number;
  periapsis:number;
  eccentricity:number;
  mean:number;
  // Fixed inertial axes of the osculating orbit.
  peri:THREE.Vector3;
  quad:THREE.Vector3;
  // Active outflow scale at the reference stellar flux, in metres.
  plume:number;
}

export interface CometPlan extends CometEllipse {
  direction:THREE.Vector3;
  // Heliocentric state at the selected epoch in metres and m/s.
  position:THREE.Vector3;
  velocity:THREE.Vector3;
  // Unit vectors in the tangent plane at the head.
  ion:THREE.Vector3;
  trail:THREE.Vector3;
  length:number;
  extent:number;
  activity:number;
}

const tau=2*Math.PI;

// Solve in inertial space before transforming into the spinning observer's
// frame. The two tails depend on different vectors. Project stellar wind
// radially, and dust opposite to heliocentric motion. Reuse every vector
// when the paint strips and live depth pass seek different instants.
function ephemeris(ellipse:CometEllipse,system:OrbitPlan,frame:SkyFrame){
  const {eccentricity:e,peri,quad}=ellipse;
  const a=ellipse.periapsis/(1-e),b=a*Math.sqrt(1-e*e);
  const rate=Math.sqrt(GRAVITY*system.starMass/a**3);
  const star=new THREE.Vector3(),radial=new THREE.Vector3();
  const p:CometPlan={...ellipse,position:new THREE.Vector3(),velocity:new THREE.Vector3(),
    direction:new THREE.Vector3(),ion:new THREE.Vector3(),trail:new THREE.Vector3(),
    length:0,extent:0,activity:0};
  const {position,velocity,direction,ion,trail}=p;
  return (seconds:number)=>{
    const E=eccentricAnomaly(ellipse.mean+(frame.epoch+seconds)*rate,e);
    const x=Math.cos(E),y=Math.sin(E);
    position.copy(peri).multiplyScalar(a*(x-e)).addScaledVector(quad,b*y);
    velocity.copy(peri).multiplyScalar(-a*y).addScaledVector(quad,b*x).multiplyScalar(rate/(1-e*x));
    frame.starVector(star,seconds);
    frame.inertialAt(radial,position,seconds);
    direction.addVectors(radial,star);
    const distance=direction.length();
    direction.divideScalar(distance);
    radial.normalize();
    ion.copy(radial).projectOnPlane(direction);
    const sine=ion.length();
    if(sine<1e-9)ion.copy(frame.y).projectOnPlane(direction);
    if(ion.lengthSq()<1e-18)ion.copy(frame.x).projectOnPlane(direction);
    ion.normalize();
    frame.inertialAt(trail,velocity,seconds).negate().projectOnPlane(direction);
    if(trail.lengthSq()<1e-12)trail.copy(ion);
    else trail.normalize();
    // Radiation pressure falls with inverse square distance. The artistic
    // envelope of volatile outflow tapers with its square root. Limit the
    // apparent plume, never the motion or orientation of the ellipse.
    const flux=system.starLuminosity/(4*Math.PI*position.lengthSq());
    p.activity=Math.min(1,Math.sqrt(flux/1350));
    const size=ellipse.plume*p.activity;
    p.length=Math.min(.195,size*sine/Math.max(.06*distance,distance+size*radial.dot(direction)));
    p.extent=p.length+.026;
    return p;
  };
}

// Independently recover the elements from energy and angular momentum
// and screen the complete radial envelope, including every sibling.
// A transit on the screen is valid and never moves the orbit.
export function auditComet(plan:OrbitPlan,c:CometPlan){
  const issues:string[]=[],mu=GRAVITY*plan.starMass;
  const inverseAxis=2/c.position.length()-c.velocity.lengthSq()/mu;
  const h=c.position.clone().cross(c.velocity).lengthSq();
  const e2=1-h*inverseAxis/mu;
  if(!(inverseAxis>0 && c.eccentricity>=0 && c.eccentricity<1 &&
      Math.abs(e2-c.eccentricity**2)<1e-9 &&
      Math.abs(c.periapsis*inverseAxis+c.eccentricity-1)<1e-9))issues.push("ellipse");
  if(!(Math.abs(c.peri.dot(c.quad))<1e-9&&Math.abs(c.peri.lengthSq()-1)<1e-9&&
      Math.abs(c.quad.lengthSq()-1)<1e-9))issues.push("basis");
  const near=(1-c.eccentricity)/inverseAxis,far=(1+c.eccentricity)/inverseAxis;
  if(!(near>16*plan.starRadius))issues.push("photosphere");
  const safe=(axis:number,e:number,mass:number)=>{
    const cushion=5*axis*Math.cbrt(mass/(3*plan.starMass));
    return near>axis*(1+e)+cushion||far<axis*(1-e)-cushion;
  };
  if(!safe(plan.starDistance,0,plan.primary.mass))issues.push("host");
  for(const t of plan.siblings)if(!safe(t.axis,t.eccentricity,t.body.mass))issues.push("sibling");
  return issues;
}

export function planComet(plan:OrbitPlan,seed:number,frame:SkyFrame):CometPlan|null{
  const random=seededRandom(stableSeed(seed,"comet"));
  if(random()>=.36)return null;
  const {starDistance:R,primary,starMass}=plan;
  // Some short-period comets stay entirely inside the planets' orbits.
  // Find every free interval, leaving a five-Hill-radius exclusion zone
  // around each planet. Cold, remote comets may be much less active.
  const blocked=[{axis:R,eccentricity:0,body:primary},...plan.siblings].map(t=>{
    const width=t.axis*(t.eccentricity+5*Math.cbrt(t.body.mass/(3*starMass)));
    return {inner:t.axis-width,outer:t.axis+width};
  }).sort((a,b)=>a.inner-b.inner);
  const gaps:{from:number;to:number}[]=[];
  let edge=Math.max(16*plan.starRadius,.15*R);
  for(const {inner,outer} of blocked){
    if(edge*1.19<inner&&edge<1.75*R)gaps.push({from:edge,to:inner});
    edge=Math.max(edge,outer);
  }
  let periapsis:number,eccentricity:number;
  if(gaps.length&&random()<.86){
    const {from,to}=gaps[Math.floor(random()*gaps.length)];
    periapsis=from+.04*(to-from)+.33*(to-from)*random();
    eccentricity=(.16+.80*random())*(to-periapsis)/(to+periapsis);
  }else{
    periapsis=edge*(1.02+.1*random());
    eccentricity=.21+.55*random();
  }
  const y=random()*2-1,r=Math.sqrt(1-y*y),az=tau*random();
  const peri=new THREE.Vector3(r*Math.cos(az),y,r*Math.sin(az));
  const quad=new THREE.Vector3(Math.sin(az),0,-Math.cos(az)).applyAxisAngle(peri,tau*random());
  const ellipse={seed,periapsis,eccentricity,mean:tau*random(),peri,quad,plume:R*(.14+.23*random())};
  const comet=ephemeris(ellipse,plan,frame)(0);
  const issues=auditComet(plan,comet);
  if(issues.length)throw Error("Invalid comet "+issues.join(","));
  return comet;
}

// Stream the gas down the straight ion tail while amber grains follow
// the curved orbit. The geometry and the single draw are shared by both.
const fragment=/* glsl */`
  varying vec3 mark;
  uniform float clock, exposure, phase, activity;
  void main(){
    vec3 colour;
    float alpha;
    if(mark.z>2.5){
      colour=mark.x*vec3(.71,1.03,1.34);
      alpha=1.;
    }else if(mark.z>1.5){
      float r=length(mark.xy);
      colour=mix(vec3(.98,1.26,1.31),vec3(.17,.76,.83),smoothstep(.0,.74,r));
      alpha=(.97*exp(-8.*r)+.62*exp(-3.1*r))*(1.-smoothstep(.56,1.,r));
    }else{
      bool dust=mark.z>.5;
      float t=mark.x;
      float u=18.*t-(dust?.56:1.47)*clock+phase;
      float lane=mark.y+.08*t*sin(u+3.1*mark.y);
      float threads=.5+.5*sin(17.*lane+.76*sin(.79*u+3.*lane));
      float taper=1.-smoothstep(.125,1.,t);
      float soft=1.-smoothstep(.09,1.,abs(lane));
      float core=exp(-21.*lane*lane);
      float mist=soft*(.61+.27*threads+.12*sin(u-6.*lane));
      if(dust){
        colour=mix(vec3(.97,.31,.084),vec3(1.,.86,.62),.6*core+.29*threads);
        alpha=(.72*mist+.19*core)*taper;
      }else{
        colour=mix(vec3(.095,.29,.98),vec3(.61,1.09,1.37),.29*threads+.68*core);
        alpha=(.78*mist+.54*core)*taper;
      }
    }
    gl_FragColor=sRGBTransferOETF(vec4(colour,clamp(alpha*exposure*sqrt(activity),0.,1.)));
  }
`;

const unitPlume=.195;
function headScale(activity:number){return Math.max(.08,activity);}
export function createComet(plan:CometPlan,exposure:number,clock:THREE.IUniform<number>):THREE.Mesh{
  const positions:number[]=[],marks:number[]=[],indices:number[]=[];
  const random=seededRandom(stableSeed(plan.seed,"coma"));
  const side=plan.ion.clone().cross(plan.direction);
  const tx=plan.trail.dot(plan.ion),ty=plan.trail.dot(side);
  function vertex(x:number,y:number,u:number,v:number,kind:number){
    positions.push(x,y,0);
    marks.push(u,v,kind);
  }
  for(const dust of [true,false]){
    const steps=dust?16:10;
    for(let i=0;i<=steps;i++){
      const t=i/steps,l=unitPlume;
      const x=dust?l*(.61*t+.25*tx*t*t):l*t;
      const y=dust?l*.33*ty*t*t:0;
      const width=.0014+l*(dust?.141:.063)*Math.sin(Math.PI*t*.93);
      const k=positions.length/3;
      vertex(x,y-width,t,-1,+dust);
      vertex(x,y+width,t,1,+dust);
      if(i<steps)indices.push(k,k+2,k+1,k+1,k+2,k+3);
    }
  }
  const start=positions.length/3;
  const glow=.012+random()*.005;
  for(const y of [-1,1])for(const x of [-1,1])vertex(glow*x,glow*y,x,y,2);
  indices.push(start,start+1,start+2,start+2,start+1,start+3);
  // Tiny faceted centre in the luminous coma.
  for(let i=0;i<7;i++){
    const k=positions.length/3;
    const shine=1.25-.46*Math.cos((i+.5)*Math.PI*2/7);
    vertex(0,0,shine,0,3);
    for(const j of [i,i+1]){
      const a=j*Math.PI*2/7;
      vertex(glow*.16*Math.cos(a),glow*.12*Math.sin(a),shine,0,3);
    }
    indices.push(k,k+1,k+2);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute("trace",new THREE.Float32BufferAttribute(marks,3));
  geometry.setIndex(indices);
  const material=new THREE.ShaderMaterial({
    uniforms:{clock,headScale:{value:headScale(plan.activity)},plumeScale:{value:plan.length/unitPlume},activity:{value:plan.activity},exposure:{value:exposure},phase:{value:2*Math.PI*random()},bend:{value:new THREE.Vector2()}},
    vertexShader:`attribute vec3 trace; varying vec3 mark; uniform vec2 bend; uniform float plumeScale,headScale;
      void main(){
        mark=trace;
        vec3 p=position;
        if(trace.z==1.)p.xy+=bend*trace.x*trace.x;
        p.xy*=trace.z<1.5?plumeScale:headScale;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:fragment,depthTest:false,depthWrite:false,toneMapped:false,
    blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,
  });
  const mesh=new THREE.Mesh(geometry,material);
  mesh.name="stellar-comet";
  mesh.renderOrder=-28.99;
  mesh.position.copy(plan.direction).multiplyScalar(250);
  mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(plan.ion,side,plan.direction.clone().negate()));
  mesh.scale.setScalar(250);
  return mesh;
}

/** Only the seven solid nucleus facets eclipse the live stars. */
export function createCometMask(comet:THREE.Mesh):THREE.Mesh{
  const depth=new THREE.ShaderMaterial({
    colorWrite:false,depthWrite:true,depthTest:true,toneMapped:false,
    uniforms:{headScale:(comet.material as THREE.ShaderMaterial).uniforms.headScale},
    vertexShader:`attribute vec3 trace; uniform float headScale;
      void main(){
        if(trace.z<2.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position*headScale,1.);
        gl_Position.z=gl_Position.w*.99996;
      }`,
    fragmentShader:"void main(){gl_FragColor=vec4(1.);}",
  });
  const mask=new THREE.Mesh(comet.geometry,depth);
  mask.name="comet-eclipse";
  mask.renderOrder=-28.4;
  mask.position.copy(comet.position);
  mask.quaternion.copy(comet.quaternion);
  mask.scale.copy(comet.scale);
  return mask;
}

/** Seek is absolute, so a separate lens or a date change cannot reroll
 * the orbit. Only the projected plume, activity and transforms change. */
export function createCometMotion(plan:CometPlan,orbit:OrbitPlan,frame:SkyFrame,
  comet:THREE.Mesh,mask?:THREE.Mesh):(seconds:number)=>void{
  const sample=ephemeris(plan,orbit,frame),basis=new THREE.Matrix4();
  const normal=new THREE.Vector3(),side=plan.ion.clone().cross(plan.direction);
  const tx=plan.trail.dot(plan.ion),ty=plan.trail.dot(side);
  const {bend,activity,plumeScale}= (comet.material as THREE.ShaderMaterial).uniforms;
  function seek(seconds:number){
    const {direction,ion,trail,length,activity:output}=sample(seconds);
    normal.copy(direction).negate();
    side.crossVectors(normal,ion);
    comet.position.copy(direction).multiplyScalar(250);
    comet.quaternion.setFromRotationMatrix(basis.makeBasis(ion,side,normal));
    bend.value.set(.25*unitPlume*(trail.dot(ion)-tx),.33*unitPlume*(trail.dot(side)-ty));
    plumeScale.value=length/unitPlume;
    activity.value=output;
    (comet.material as THREE.ShaderMaterial).uniforms.headScale.value=headScale(output);
    if(mask){
      mask.position.copy(comet.position);
      mask.quaternion.copy(comet.quaternion);
      mask.scale.copy(comet.scale);
    }
  }
  seek(0);
  return seek;
}
