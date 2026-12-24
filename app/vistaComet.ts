import * as THREE from "three";
import {GRAVITY,type OrbitPlan} from "./orbitPlan";
import {eccentricAnomaly} from "./orbitalView";
import {seededRandom,stableSeed} from "./viewModel";

export interface CometPlan {
  direction:THREE.Vector3;
  extent:number;
  seed:number;
  // Stellar position and velocity at this sky's epoch in metres and m/s.
  position:THREE.Vector3;
  velocity:THREE.Vector3;
  periapsis:number;
  eccentricity:number;
  // Unit vectors in the tangent plane at the head.
  ion:THREE.Vector3;
  trail:THREE.Vector3;
  length:number;
}

/** Choose an exterior ellipse, then test the entire projected plume against
 * the horizon, navigation lights and opaque worlds. The observer sits at
 * the primary's stellar distance to first order in the satellite radius. */
export function planComet(plan:OrbitPlan,seed:number,sun:THREE.Vector3,moon:THREE.Vector3,
  worlds:readonly {direction:THREE.Vector3;extent:number}[]):CometPlan|null{
  const random=seededRandom(stableSeed(seed,"comet"));
  if(random()>=.36 || !sun.lengthSq() || !moon.lengthSq())return null;
  const light=sun.clone().normalize(),lunar=moon.clone().normalize();
  const {starDistance:R,primary,starMass}=plan;
  const hill=R*Math.cbrt(primary.mass/(3*starMass));
  const periapsis=R*(1.02+.1*random())+5*hill;
  const eccentricity=.53+.39*random();
  const anomaly=1.34*(random()-.5);
  const p=periapsis*(1+eccentricity);
  const r=p/(1+eccentricity*Math.cos(anomaly));
  const speed=Math.sqrt(GRAVITY*starMass/p);
  const plume=R*(.13+.17*random());
  for(let attempt=0;attempt<36;attempt++){
    const az=(random()-.5)*(random()<.66?1.45:2*Math.PI);
    const alt=.21+random()*.95;
    const direction=new THREE.Vector3(Math.sin(az)*Math.cos(alt),Math.sin(alt),-Math.cos(az)*Math.cos(alt));
    const solar=direction.dot(light);
    if(Math.abs(solar)>.88)continue;
    // Intersect the line of sight with the orbital radius at this anomaly.
    const distance=R*solar+Math.sqrt(r*r-R*R*(1-solar*solar));
    const position=direction.clone().multiplyScalar(distance).addScaledVector(light,-R);
    const radial=position.clone().normalize();
    const ion=radial.clone().projectOnPlane(direction).normalize();
    const side=ion.clone().cross(direction);
    const angle=random()*Math.PI*2;
    const tangent=side.clone().applyAxisAngle(radial,angle);
    const velocity=tangent.multiplyScalar(speed*(1+eccentricity*Math.cos(anomaly)))
      .addScaledVector(radial,speed*eccentricity*Math.sin(anomaly));
    const trail=velocity.clone().negate().projectOnPlane(direction).normalize();
    // Nearly head-on orbits collapse both tails into one. Choose another
    // plane instead of normalising an ill-conditioned cross product.
    if(Math.abs(trail.dot(side))<.36)continue;
    const length=Math.min(.195,plume*radial.dot(ion)/(distance+plume*radial.dot(direction)));
    const extent=length+.026;
    if(!(length>.045 && alt>extent+.035))continue;
    if(Math.max(solar,direction.dot(lunar))>Math.cos(extent+.42))continue;
    if(worlds.some(w=>direction.dot(w.direction)>Math.cos(w.extent+extent+.048)))continue;
    return {seed,direction,position,velocity,periapsis,eccentricity,ion,trail,length,extent};
  }
  return null;
}

// Stream the gas down the straight ion tail while amber grains follow
// the curved orbit. The geometry and the single draw are shared by both.
const fragment=/* glsl */`
  varying vec3 mark;
  uniform float clock, exposure, phase;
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
    gl_FragColor=sRGBTransferOETF(vec4(colour,clamp(alpha*exposure,0.,1.)));
  }
`;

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
      const t=i/steps,l=plan.length;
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
    uniforms:{clock,exposure:{value:exposure},phase:{value:2*Math.PI*random()},bend:{value:new THREE.Vector2()}},
    vertexShader:`attribute vec3 trace; varying vec3 mark; uniform vec2 bend;
      void main(){
        mark=trace;
        vec3 p=position;
        if(trace.z==1.)p.xy+=bend*trace.x*trace.x;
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
    vertexShader:`attribute vec3 trace;
      void main(){
        if(trace.z<2.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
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

/** Recover the ellipse from the state vector. Absolute seeks allow cached
 * sky strips and the live depth mask to sample separate times safely. */
export function createCometMotion(plan:CometPlan,orbit:OrbitPlan,sun:THREE.Vector3,
  comet:THREE.Mesh,mask?:THREE.Mesh):(seconds:number)=>void{
  const {velocity,position,eccentricity:e}=plan;
  const mu=GRAVITY*orbit.starMass, R=orbit.starDistance;
  const a=plan.periapsis/(1-e),b=a*Math.sqrt(1-e*e);
  const angular=position.clone().cross(velocity);
  const peri=velocity.clone().cross(angular).divideScalar(mu).addScaledVector(position,-1/position.length()).normalize();
  const quad=angular.normalize().cross(peri);
  const epoch=Math.atan2(position.dot(quad)/b,position.dot(peri)/a+e);
  const mean=epoch-e*Math.sin(epoch),rate=Math.sqrt(mu/a**3);
  // The game holds the Sun's bearing fixed. Undo the host's circular
  // advance around the pole closest to local up, including polar views.
  const light=sun.clone().normalize();
  const pole=(Math.abs(light.y)>.9999?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0))
    .projectOnPlane(light).normalize();
  const hostRate=Math.sqrt((mu+GRAVITY*orbit.primary.mass)/R**3);
  const turn=new THREE.Quaternion(),basis=new THREE.Matrix4();
  const normal=new THREE.Vector3(),tail=new THREE.Vector3(),trail=new THREE.Vector3();
  const side=plan.ion.clone().cross(plan.direction);
  const tx=plan.trail.dot(plan.ion),ty=plan.trail.dot(side);
  const bend=(comet.material as THREE.ShaderMaterial).uniforms.bend.value as THREE.Vector2;
  function seek(seconds:number){
    const E=eccentricAnomaly(mean+seconds*rate,e),x=Math.cos(E),y=Math.sin(E);
    turn.setFromAxisAngle(pole,-hostRate*seconds);
    normal.copy(peri).multiplyScalar(a*(x-e)).addScaledVector(quad,b*y).applyQuaternion(turn)
      .addScaledVector(light,R).normalize().negate();
    comet.position.copy(normal).multiplyScalar(-250);
    tail.copy(light).negate().projectOnPlane(normal);
    if(tail.lengthSq()<1e-16)tail.copy(pole).projectOnPlane(normal);
    tail.normalize();
    side.crossVectors(normal,tail);
    comet.quaternion.setFromRotationMatrix(basis.makeBasis(tail,side,normal));
    // -d(position)/dE has the direction of trailing dust. The derivative
    // dE/dt is strictly positive, so its magnitude cancels on projection.
    trail.copy(peri).multiplyScalar(a*y).addScaledVector(quad,-b*x).applyQuaternion(turn)
      .projectOnPlane(normal);
    if(trail.lengthSq()<a*a*1e-16)trail.copy(tail);
    else trail.normalize();
    bend.set(.25*plan.length*(trail.dot(tail)-tx),.33*plan.length*(trail.dot(side)-ty));
    if(mask){
      mask.position.copy(comet.position);
      mask.quaternion.copy(comet.quaternion);
      mask.scale.copy(comet.scale);
    }
  }
  seek(0);
  return seek;
}
