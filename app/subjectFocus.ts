import * as THREE from "three";

/**
 * Project world-space bounds only on pointer activity. A tiny bird still has a
 * usable touch target, but its model, reflection and shadow stay at true scale.
 * Prefer a direct hit to a padded hit, then the nearest centre within a school.
 */
export class SubjectPicker<T> {
  private readonly eye = new THREE.Vector3();
  private camera!: THREE.PerspectiveCamera;
  private halfWidth=0;
  private halfHeight=0;
  private x=0;
  private y=0;
  private tolerance=0;
  private best=Infinity;
  private depth=Infinity;
  hit:T|null=null;

  begin(camera:THREE.PerspectiveCamera, x:number, y:number, width:number, height:number, touch:boolean) {
    this.camera=camera;
    this.halfWidth=width*.5;
    this.halfHeight=height*.5;
    this.x=x-this.halfWidth;
    this.y=this.halfHeight-y;
    this.tolerance=touch ? 22 : 10;
    this.hit=null;
    this.best=this.depth=Infinity;
  }

  consider(subject:T, point:THREE.Vector3, radius:number, group=false) {
    const p=this.eye.copy(point).applyMatrix4(this.camera.matrixWorldInverse);
    const depth=-p.z;
    if (depth<=this.camera.near || depth>=this.camera.far || radius<=0) return;
    const projection=this.camera.projectionMatrix;
    const pixels=radius*projection.elements[5]*this.halfHeight/depth;
    p.applyMatrix4(projection);
    const dx=p.x*this.halfWidth-this.x, dy=p.y*this.halfHeight-this.y;
    // A gap in a pod can select the entire company. Never give an entire
    // dispersed formation a hit area the size of the screen.
    const limit=group ? Math.min(pixels, this.tolerance*2) : Math.max(pixels,this.tolerance);
    const squared=dx*dx+dy*dy;
    if (squared>limit*limit) return;
    const score=group ? 4+squared/(limit*limit) :
      squared<=pixels*pixels ? squared/(pixels*pixels) : 2+squared/(limit*limit);
    if (score>this.best || (score===this.best && depth>=this.depth)) return;
    this.best=score;
    this.depth=depth;
    this.hit=subject;
  }
}

export function closeOrbit(distance:number) {
  const minimum=Math.min(.3,Math.max(.001,distance*.34));
  return {minimum,near:Math.min(.025,minimum*.18)};
}
