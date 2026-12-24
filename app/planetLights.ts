import * as THREE from "three";
import type {Observation} from "./skySystem";
import {planetRay,sightline} from "./orbitalView";
import {uncovered} from "./orbitRadiance";

// In a solar system seen without a telescope the other planets are
// unresolved. Use one point batch behind the existing physical masks.
// A Lambert sphere's flux falls with both star and observer distance.
export function wanderingPlanets(chart:Observation,root:THREE.Group,transmission:number){
  const {plan,frame}=chart;
  const tracks=plan.siblings;
  const geometry=new THREE.BufferGeometry();
  const positions=new THREE.BufferAttribute(new Float32Array(3*tracks.length),3).setUsage(THREE.DynamicDrawUsage);
  const colour=new THREE.BufferAttribute(new Float32Array(3*tracks.length),3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("position",positions);
  geometry.setAttribute("radiance",colour);
  const material=new THREE.ShaderMaterial({
    vertexShader:`
      attribute vec3 radiance;
      varying vec3 pigment;
      void main(){
        pigment=radiance;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z=gl_Position.w*.999998;
        gl_PointSize=3.+8.*sqrt(max(radiance.r,radiance.b));
      }`,
    fragmentShader:`
      varying vec3 pigment;
      void main(){
        vec2 p=abs(gl_PointCoord-.5)*2.;
        float r=max(p.x,p.y);
        gl_FragColor=vec4(pigment,1.-smoothstep(.31,.43,r)+.29*(1.-smoothstep(.44,1.,r)));
        #include <colorspace_fragment>
      }`,
    transparent:true,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending,
  });
  const points=new THREE.Points(geometry,material);
  points.frustumCulled=false;
  points.name="wandering-planets";
  points.renderOrder=-19;
  root.add(points);
  const ray=new THREE.Vector3(),star=new THREE.Vector3(),radial=new THREE.Vector3();
  return (seconds:number)=>{
    frame.starVector(star,seconds);
    for(let i=0;i<tracks.length;i++){
      const t=tracks[i];
      planetRay(ray,frame,t,seconds);
      const d=ray.length();
      const r=radial.subVectors(ray,star).length();
      ray.divideScalar(d);
      const angle=Math.acos(THREE.MathUtils.clamp(ray.dot(radial)/r,-1,1));
      const phase=(Math.sin(angle)+(Math.PI-angle)*Math.cos(angle))/Math.PI;
      const ice=t.body.density<2500;
      const flux=phase*t.body.albedo*(t.body.radius/r)**2*star.lengthSq()/(d*d);
      const gain=transmission*Math.min(1.2,Math.sqrt(Math.max(0,flux*1.2e9)));
      positions.setXYZ(i,ray.x*300,ray.y*300,ray.z*300);
      colour.setXYZ(i,gain*(ice?.74:1),gain*.9,gain*(ice?1:.65));
    }
    positions.needsUpdate=colour.needsUpdate=true;
  };
}

// All occultations use the physical angular radii. Only the final
// navigation glyphs are enlarged for legibility at sea.
export function navigationLight(chart:Observation,lunar:boolean,disc:THREE.Group|null,
  light:THREE.DirectionalLight,solar:THREE.Vector3,moon:THREE.Vector3){
  const {frame,plan}=chart;
  const key=light.intensity;
  const sun=new THREE.Vector3(),nav=new THREE.Vector3(),incoming=new THREE.Vector3();
  const east=new THREE.Vector3(),north=new THREE.Vector3(),front=new THREE.Vector3(),delta=new THREE.Vector3();
  const host=frame.x.clone().multiplyScalar(-plan.observer.axis);
  host.y-=plan.observer.body.radius;
  const sea=new THREE.Vector3(0,-plan.observer.body.radius,0);
  const bodies=[{centre:host,r:plan.primary.radius},
    ...plan.moons.map(t=>({centre:new THREE.Vector3(),r:t.body.radius})),
    {centre:nav,r:plan.navigator.body.radius}];
  const uniforms=disc?(disc.children[0] as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>).material.uniforms:null;
  const mask=uniforms?.uTransit.value as THREE.Vector3|undefined;
  return (seconds:number)=>{
    frame.starVector(sun,seconds);
    solar.copy(sun).normalize();
    sightline(nav,frame,plan.navigator,seconds);
    moon.copy(nav).normalize();
    const target=lunar?moon:solar;
    const distance=lunar?nav.length():sun.length();
    const radius=lunar?plan.navigator.body.radius:plan.starRadius;
    front.copy(target).negate();
    east.set(0,1,0);
    if(Math.abs(front.y)>.99999)east.set(0,0,1);
    east.cross(front).normalize();
    north.crossVectors(front,east);
    incoming.subVectors(sun,nav).normalize();
    if(lunar && uniforms)uniforms.uSun.value.set(incoming.dot(east),incoming.dot(north),incoming.dot(front));
    if(mask)mask.set(0,0,0);
    let visible=1,shadow=1;
    for(let j=0;j<bodies.length;j++){
      const {centre,r}=bodies[j];
      if(centre===nav && lunar)continue;
      if(j>0 && centre!==nav)sightline(centre,frame,plan.moons[j-1],seconds);
      const along=centre.dot(target);
      if(along>0 && along<distance){
        const size=radius*along/distance;
        const sq=centre.lengthSq()-along*along;
        if(sq<(r+size)**2){
          const clear=uncovered(size,r,Math.sqrt(Math.max(0,sq)));
          if(mask && clear<visible)mask.set(centre.dot(east)/size,centre.dot(north)/size,r/size);
          visible*=clear;
        }
      }
    }
    if(lunar){
      for(let i=0;i<bodies.length;i++){
        const centre=i===bodies.length-1?sea:bodies[i].centre;
        const r=centre===sea?plan.observer.body.radius:bodies[i].r;
        delta.subVectors(centre,nav);
        const along=delta.dot(incoming);
        if(along<=0)continue;
        const sq=delta.lengthSq()-along*along;
        if(sq<(radius+r)**2)shadow*=uncovered(radius,r,Math.sqrt(Math.max(0,sq)));
      }
    }
    if(disc && uniforms){
      disc.visible=target.y>=0 && visible>0;
      uniforms.uEclipse.value=shadow;
    }
    light.position.copy(light.target.position).addScaledVector(target,60);
    light.intensity=target.y<0?0:key*visible*shadow;
  };
}
