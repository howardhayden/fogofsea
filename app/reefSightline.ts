import { Ray, Vector3, type BufferGeometry } from "three";
import type { Occupant } from "./seabedEcology";

// Find a clear line through the real branching mesh once, on selection.
// The resulting angle stays fixed during the swim, leaving orbit control
// to the player. Work in colony space and stop at the first obstruction.
export function reefSightline() {
  const nearby:Occupant[]=[];
  const ray=new Ray(),origin=new Vector3(),offset=new Vector3();
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),hit=new Vector3();
  const angles=[0,-.32,.32,-.65,.65,-1,1,-1.56,1.56,2.2,-2.2,Math.PI];
  const result={id:-1,theta:0,phi:0};
  const samples=[new Vector3(),new Vector3(),new Vector3(),new Vector3(),new Vector3()];
  function blocked(start:Vector3,eye:Vector3,distance:number,m:Occupant,g:BufferGeometry,turn:Float32Array){
    const co=turn[m.id*2],si=turn[m.id*2+1];
    const x=start.x-m.x,z=start.z-m.z;
    ray.origin.set(co*x-si*z,start.y-m.y,si*x+co*z).divideScalar(m.size);
    ray.direction.set(co*eye.x-si*eye.z,eye.y,si*eye.x+co*eye.z);
    if(!g.boundingSphere)g.computeBoundingSphere();
    if(!ray.intersectsSphere(g.boundingSphere!))return false;
    const p=g.attributes.position;
    const end=g.index?.count??p.count;
    const limit=(distance/m.size)**2;
    for(let i=0;i<end;i+=3) {
      a.fromBufferAttribute(p,g.index?g.index.getX(i):i);
      b.fromBufferAttribute(p,g.index?g.index.getX(i+1):i+1);
      c.fromBufferAttribute(p,g.index?g.index.getX(i+2):i+2);
      if(ray.intersectTriangle(a,b,c,false,hit) && hit.distanceToSquared(ray.origin)<limit)return true;
    }
    return false;
  }

  return (m:Occupant,point:Vector3,theta:number,phi:number,distance:number,colonies:Occupant[],
    geometry:(id:number,near:boolean)=>BufferGeometry,turn:Float32Array)=>{
    if(m.id===result.id)return result;
    result.id=m.id;
    result.theta=theta;
    result.phi=phi;
    const home=m.refuge!.home;
    const reach=distance*1.32;
    nearby.length=0;
    for(let i=0;i<colonies.length;i++) {
      const q=colonies[i];
      if((q.x-point.x)**2+(q.z-point.z)**2+(q.y-point.y)**2<(q.size*1.4+reach+home.size)**2)nearby.push(q);
    }
    samples[0].copy(point);
    // Test the animal's flanks as well as the current and retreat positions.
    samples[3].set(home.x,home.y+Math.min(point.y-home.y,home.size*.31),home.z);
    samples[4].copy(samples[3]).addScaledVector(offset.set(home.sin,0,home.cos),home.size*.7);
    let best=Infinity;
    for(let level=0;level<4;level++){
      const tilt=level===3?.38:phi-.32*level;
      for(const pan of angles) {
        let score=Math.abs(pan)*.19+Math.abs(phi-tilt)*.47;
        if(score>=best)continue;
        offset.setFromSphericalCoords(1,tilt,theta+pan);
        origin.set(offset.z,0,-offset.x).setLength(m.size*.31);
        samples[1].addVectors(point,origin);
        samples[2].subVectors(point,origin);
        for(let i=0;i<samples.length && score<best;i++) {
          for(let j=0;j<nearby.length;j++) {
            const q=nearby[j],s=samples[i];
            const x=q.x-s.x,y=q.y-s.y,z=q.z-s.z;
            const d=x*offset.x+y*offset.y+z*offset.z;
            if(d< -q.size*1.4 || d>reach+q.size*1.4)continue;
            const close=(x-distance*offset.x)**2+(y-distance*offset.y)**2+(z-distance*offset.z)**2;
            if(blocked(s,offset,reach,q,geometry(q.id,close<(7.4*q.size)**2),turn)){
              score+=i===0?8:i<=2?2:1;
              break;
            }
          }
        }
        if(score<best){
          best=score;
          result.theta=theta+pan;
          result.phi=tilt;
        }
        if(best===0)return result;
      }
    }
    return result;
  };
}
