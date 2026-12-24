import * as THREE from "three";
import {spinPole} from "./orbitRadiance";
import {sightline} from "./orbitalView";
import type {vistaArchitecture} from "./vistaLight";

type Architecture=ReturnType<typeof vistaArchitecture>;

// Reject the entire shadow cone, including the annulus of the caster
// and the atmosphere/rings of the receiver, before fragment shading.
function shadow(out:THREE.Vector4,delta:THREE.Vector3,sun:THREE.Vector3,inverse:THREE.Quaternion,
  radius:number,caster:number,extent:number,slope:number,ring=0){
  const along=delta.dot(sun);
  if(along<=0 || delta.lengthSq()-along*along>(caster*Math.max(1,ring)+radius*extent+along*slope)**2){
    out.set(0,0,0,0);
    return false;
  }
  delta.applyQuaternion(inverse).divideScalar(radius);
  out.set(delta.x,delta.y,delta.z,caster/radius);
  return true;
}

// The paint sampler and the foreground use different instants during a
// strip draw. Both seek the same solution, including its shadow and mask.
// Only the scene owns mutable transforms. No frame allocations or steps
// are shared between cached cameras.
export function orbitalMotion(architecture:Architecture,bodies:THREE.Group[],masks:THREE.Group[]){
  const {views,frame,plan,worlds}=architecture;
  const delta=new THREE.Vector3(),turn=new THREE.Quaternion(),basis=new THREE.Matrix4();
  const right=new THREE.Vector3(),back=new THREE.Vector3(),reference=new THREE.Vector3();
  const sea=new THREE.Vector3(0,-plan.observer.body.radius,0);
  const navigator=new THREE.Vector3(),star=new THREE.Vector3(),light=new THREE.Vector3(),pole=new THREE.Vector3();
  const nodes=bodies.map((body,i)=>{
    const globe=body.getObjectByName("mineral-globe") as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>;
    const orbit=i?plan.moons[i-1]:undefined;
    const physical=orbit?.body??plan.primary;
    const centre=views[i].direction.clone().multiplyScalar(views[i].distance);
    const parts=body.children.map(mesh=>({mesh,pass:mesh.renderOrder}));
    return {body,mask:masks[i],orbit,physical,centre,parts,
      direction:views[i].direction.clone(),range:views[i].distance,
      inverse:body.quaternion.clone().invert(),uniforms:globe.material.uniforms};
  });
  for(let i=1;i<nodes.length;i++)nodes[i].uniforms.externalProfile.value=nodes[0].uniforms.ringProfile.value;
  function seek(seconds:number){
    frame.starVector(star,seconds);
    sightline(navigator,frame,plan.navigator,seconds);
    const longitude=(frame.epoch+seconds)*plan.observer.rate%(2*Math.PI);
    for(let i=0;i<nodes.length;i++){
      const node=nodes[i],world=worlds[i];
      const {body,mask,centre,direction,uniforms}=node;
      if(node.orbit){
        sightline(centre,frame,node.orbit,seconds);
        node.range=centre.length();
        direction.copy(centre).divideScalar(node.range);
      }
      // Keep the split of the ring geometry on the line of nodes. The
      // surface longitude must also lose the roll induced by that split,
      // otherwise a satellite always shows the same face to the camera.
      spinPole(pole,frame,world.inclination??0,world.node??0,seconds);
      right.crossVectors(direction,pole);
      if(right.lengthSq()<1e-14)right.copy(frame.x).projectOnPlane(pole);
      right.normalize();
      back.crossVectors(right,pole);
      turn.setFromUnitVectors(pole,frame.y);
      reference.copy(right).applyQuaternion(turn);
      const roll=Math.atan2(-reference.dot(frame.z),reference.dot(frame.x));
      uniforms.framePhase.value.set(roll,longitude+roll);
      body.position.copy(direction).multiplyScalar(250);
      body.quaternion.setFromRotationMatrix(basis.makeBasis(right,pole,back));
      body.scale.setScalar(250*node.physical.radius/node.range);
      node.inverse.copy(body.quaternion).invert();
      uniforms.observer.value.copy(body.position).negate().applyQuaternion(node.inverse).divideScalar(body.scale.x);
      if(mask){
        mask.position.copy(body.position);
        mask.quaternion.copy(body.quaternion);
        mask.scale.copy(body.scale);
      }
    }
    // Sort complete bodies far to near inside the interval between dust
    // and weather. A passing satellite cannot split a planet's rings.
    for(let i=0;i<nodes.length;i++){
      const n=nodes[i],u=n.uniforms,extent=Math.max(1.134,n.physical.ringOuter),r=n.physical.radius;
      light.subVectors(star,n.centre);
      const distance=light.length();
      light.divideScalar(distance);
      const slope=plan.starRadius/Math.sqrt(distance*distance-plan.starRadius**2);
      u.stellarSlope.value=slope;
      u.irradiance.value.copy(worlds[i].beam).multiplyScalar((plan.starDistance/distance)**2);
      u.sunward.value.copy(light).applyQuaternion(n.inverse);
      // Neither the world under the camera nor the navigation moon is
      // part of the planet draw list. Both can still eclipse any member.
      shadow(u.oceanShade.value,delta.subVectors(sea,n.centre),light,n.inverse,r,
        plan.observer.body.radius,extent,slope);
      shadow(u.lunarShade.value,delta.subVectors(navigator,n.centre),light,n.inverse,r,
        plan.navigator.body.radius,extent,slope);
      u.beltPole.value.w=0;
      let ahead=0,slot=0;
      for(let j=0;j<nodes.length;j++){
        if(i===j)continue;
        const other=nodes[j];
        if(other.range<n.range || (other.range===n.range && j<i))ahead++;
        const eclipse=slot++===0?u.eclipseA:u.eclipseB;
        const ring=other.physical.ringOuter;
        const overlap=shadow(eclipse.value,delta.subVectors(other.centre,n.centre),light,n.inverse,r,
          other.physical.radius,extent,slope,ring);
        if(overlap && ring){
          // Only the primary carries rings. For each moon this is always
          // the first potential blocker (eclipseA) in the sorted roster.
          pole.set(0,1,0).applyQuaternion(other.body.quaternion).applyQuaternion(n.inverse);
          u.beltPole.value.set(pole.x,pole.y,pole.z,ring);
        }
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
