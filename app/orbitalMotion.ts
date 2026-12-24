import * as THREE from "three";
import {sightline} from "./orbitalView";
import type {vistaArchitecture} from "./vistaLight";

type Architecture=ReturnType<typeof vistaArchitecture>;

// Project the point towards the Sun and reject it on the CPU when the
// entire shadow cylinder misses the receiving world, including any rings.
function shadow(out:THREE.Vector4,delta:THREE.Vector3,sun:THREE.Vector3,inverse:THREE.Quaternion,
  radius:number,caster:number,extent:number,slope:number){
  const along=delta.dot(sun);
  if(along<=0 || delta.lengthSq()-along*along>(caster+radius*extent+along*slope)**2){
    out.set(0,0,0,0);
    return;
  }
  delta.applyQuaternion(inverse).divideScalar(radius);
  out.set(delta.x,delta.y,delta.z,caster/radius);
}

// The paint sampler and the foreground use different instants during a
// strip draw. Both seek the same solution, including its shadow and mask.
// Only the scene owns mutable transforms. No frame allocations or steps
// are shared between cached cameras.
export function orbitalMotion(architecture:Architecture,bodies:THREE.Group[],masks:THREE.Group[],sun:THREE.Vector3){
  const {views,frame,plan}=architecture;
  // A solar-sized photosphere subtends a smaller angle on a wider orbit.
  const slope=695700000/plan.starDistance;
  const delta=new THREE.Vector3(),turn=new THREE.Quaternion();
  const nodes=bodies.map((body,i)=>{
    const globe=body.getObjectByName("mineral-globe") as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>;
    globe.material.uniforms.stellarSlope.value=slope;
    const orbit=i?plan.moons[i-1]:undefined;
    const physical=orbit?.body??plan.primary;
    const centre=views[i].direction.clone().multiplyScalar(views[i].distance);
    const parts=body.children.map(mesh=>({mesh,pass:mesh.renderOrder}));
    return {body,mask:masks[i],orbit,physical,centre,parts,base:body.quaternion.clone(),
      direction:views[i].direction.clone(),range:views[i].distance,
      inverse:body.quaternion.clone().invert(),uniforms:globe.material.uniforms};
  });
  function seek(seconds:number){
    for(let i=1;i<nodes.length;i++){
      const node=nodes[i];
      const {body,mask,centre,direction,uniforms}=node;
      sightline(centre,frame,node.orbit!,seconds);
      node.range=centre.length();
      direction.copy(centre).divideScalar(node.range);
      turn.setFromUnitVectors(views[i].direction,direction);
      body.position.copy(direction).multiplyScalar(250);
      body.quaternion.multiplyQuaternions(turn,node.base);
      body.scale.setScalar(250*node.physical.radius/node.range);
      node.inverse.copy(body.quaternion).invert();
      uniforms.observer.value.copy(body.position).negate().applyQuaternion(node.inverse).divideScalar(body.scale.x);
      uniforms.sunward.value.copy(sun).applyQuaternion(node.inverse);
      if(mask){
        mask.position.copy(body.position);
        mask.quaternion.copy(body.quaternion);
        mask.scale.copy(body.scale);
      }
    }
    // Sort complete bodies far to near inside the interval between dust
    // and weather. A passing satellite cannot split a planet's rings.
    for(let i=0;i<nodes.length;i++){
      const n=nodes[i];
      let ahead=0,slot=0;
      for(let j=0;j<nodes.length;j++){
        if(i===j)continue;
        const other=nodes[j];
        if(other.range<n.range || (other.range===n.range && j<i))ahead++;
        const eclipse=slot++===0?n.uniforms.eclipseA:n.uniforms.eclipseB;
        shadow(eclipse.value,delta.subVectors(other.centre,n.centre),sun,n.inverse,n.physical.radius,
          other.physical.radius,Math.max(1.134,n.physical.ringOuter),slope);
      }
      for(let j=0;j<n.parts.length;j++){
        const part=n.parts[j];
        part.mesh.renderOrder=part.pass-ahead*.045;
      }
    }
  }
  seek(0);
  return seek;
}
