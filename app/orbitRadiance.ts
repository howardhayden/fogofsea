import {Color,type Vector3} from "three";
import type {OrbitPlan} from "./orbitPlan";
import type {SkyFrame} from "./orbitalView";

// Fraction of the receiver's projected disc outside the occluder. Used
// for the broad, reflected light. Individual pixels trace the stellar
// penumbra and detailed ring gaps in the full-resolution material.
export function uncovered(radius:number,other:number,separation:number){
  if(separation>=radius+other)return 1;
  if(separation<=Math.abs(radius-other))return other>=radius?0:1-other*other/(radius*radius);
  const x=(separation*separation+radius*radius-other*other)/(2*separation);
  const y=Math.sqrt(Math.max(0,radius*radius-x*x));
  const area=radius*radius*Math.atan2(y,x)+other*other*Math.atan2(y,separation-x)-separation*y;
  return Math.min(1,Math.max(0,1-area/(Math.PI*radius*radius)));
}

// In the observer's rotating frame a fixed spin axis precesses at the
// negative of the ocean moon's rate. Orbital inclination i and node Ω
// give the normal (sin(i) sin(Ω), cos(i), sin(i) cos(Ω)).
export function spinPole(out:Vector3,frame:SkyFrame,inclination:number,node:number,seconds:number){
  const longitude=node-frame.observer.rate*(frame.epoch+seconds),s=Math.sin(inclination);
  return out.copy(frame.y).multiplyScalar(Math.cos(inclination))
    .addScaledVector(frame.x,s*Math.sin(longitude)).addScaledVector(frame.z,s*Math.cos(longitude));
}

// Three samples of the Planck law, relative to sunlight at each
// wavelength. The common λ^-5 cancels. Preserve the total brightness
// indicated by the system's bolometric flux. This is a colour estimate.
// https://ecostress.jpl.nasa.gov/downloads/atbd/ECOSTRESS_L1_ATBD_Calibration_2018_03_19.pdf#page=17
export function stellarLight({starLuminosity,starTemperature,starDistance}:Pick<OrbitPlan,
  "starLuminosity"|"starTemperature"|"starDistance">){
  const band=(nm:number)=>Math.expm1(14387769/(nm*5772))/Math.expm1(14387769/(nm*starTemperature));
  const r=band(620),g=band(545),b=band(455);
  const flux=starLuminosity/(4*Math.PI*starDistance*starDistance*1361);
  return new Color(r,g,b).multiplyScalar(flux/(.2126*r+.7152*g+.0722*b));
}
