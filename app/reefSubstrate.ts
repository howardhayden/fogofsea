import { finishStage } from "./finishStage";
import * as THREE from "three";
import { crestSegments, crestWidth, type Garden } from "./seabedEcology";
import { seededRandom, type SubsurfaceLifeProfile } from "./viewModel";

export function addReefSubstrate(...args:Parameters<typeof stageReefSubstrate>) {
  return finishStage(stageReefSubstrate(...args));
}

export function* stageReefSubstrate(scene:THREE.Scene,profile:SubsurfaceLifeProfile,garden:Garden,
  seed:number,material:THREE.ShaderMaterial) {
  const random=seededRandom(seed);
  const {site,habitat}=garden;
  const tint=new THREE.Color(), transform=new THREE.Matrix4(), size=new THREE.Vector3();
  // Continuous reef crest over the sheltered patch, with a sandy apron
  // beside the rock for the temperate meadow.
  const crest=new THREE.PlaneGeometry(crestWidth,crestWidth,crestSegments,crestSegments);
  crest.rotateX(-Math.PI/2);
  const p=crest.getAttribute("position");
  const pigment=new THREE.Float32BufferAttribute(new Float32Array(p.count*3),3);
  const rock=new THREE.Color(habitat.rock),sand=new THREE.Color(habitat.sand);
  // Bake the shade cast by the colony into the sand once. Only the
  // small triangles under and beside a crown receive its contribution.
  const shade=new Float32Array(p.count);
  yield;
  const step=crestWidth/crestSegments;
  if(garden.homes.length)for(const member of site.residents) {
    if((member.id & 511)===0)yield;
    if(member.refuge || member.path)continue;
    const radius=member.size*.72;
    const reach=radius/step;
    const cx=(member.x-site.x)/step+crestSegments*.5,cz=(member.z-site.z)/step+crestSegments*.5;
    const firstX=Math.max(0,Math.ceil(cx-reach)),lastX=Math.min(crestSegments,Math.floor(cx+reach));
    for(let row=Math.max(0,Math.ceil(cz-reach));row<=Math.min(crestSegments,cz+reach);row++){
      for(let col=firstX;col<=lastX;col++){
        const d=((col-cx)**2+(row-cz)**2)/(reach*reach);
        if(d<1)shade[row*(crestSegments+1)+col]+=(1-d)**2;
      }
    }
  }
  for(let i=0;i<p.count;i++){
    if((i & 1023)===0)yield;
    const u=p.getX(i),v=p.getZ(i);
    const y=garden.surface(u,v);
    p.setY(i,y-.00002);
    const quartz=garden.homes.length ? .73-.27*Math.min(1,shade[i]) : profile.key==="temperate-channel" && u>-.08? .78:
      THREE.MathUtils.smoothstep(v+.047*Math.sin(46*u),.03,.24)*.47;
    tint.copy(rock).lerp(sand,quartz).multiplyScalar((.90+random()*.18)*(.24+.76/(1+shade[i]*.65)));
    pigment.setXYZ(i,tint.r,tint.g,tint.b);
  }
  crest.setAttribute("color",pigment);
  yield;
  crest.computeVertexNormals();
  const lid=new THREE.InstancedMesh(crest,material,1);
  lid.setMatrixAt(0,transform.makeTranslation(site.x,site.y,site.z));
  lid.setColorAt(0,tint.setHex(0xffffff));
  lid.name="reef-crest";
  scene.add(lid);

  // Rubble skirts break the long wall silhouette into smaller stone faces.
  // Pebbles in the settlement area grade down to shell chips at macro scale.
  yield;
  const geo=new THREE.IcosahedronGeometry(1,0);
  const points=geo.getAttribute("position");
  const colors=new THREE.Float32BufferAttribute(new Float32Array(points.count*3),3);
  for(let i=0;i<points.count;i++) {
    const shade=.78+points.getY(i)*.16;
    colors.setXYZ(i,shade,shade,shade);
  }
  geo.setAttribute("color",colors);
  const mouths=garden.homes.filter(c=>Math.abs(c.x-site.x)<.42 && Math.abs(c.z-site.z)<.42);
  const rubble=new THREE.InstancedMesh(geo,material,garden.outcrops.length*5+1800+mouths.length*48);
  let n=0;
  const put=(x:number,y:number,z:number,r:number,h:number)=>{
    size.set(r,h,r*(.49+.52*random()));
    transform.makeRotationY(random()*6.28).scale(size).setPosition(x,y,z);
    rubble.setMatrixAt(n,transform);
    rubble.setColorAt(n++,tint);
  };
  for(const o of garden.outcrops)for(let i=0;i<5;i++){
    const r=(.28+random()*.55)*o.rx, a=o.angle+2.13*i+random();
    tint.copy(rock).lerp(sand,random()*.49);
    put(o.x+Math.sin(a)*o.rx*.87,o.y-o.rise*(.67+.14*random()),o.z+Math.cos(a)*o.rz*.87,r,o.rise*(.43+.28*random()));
  }
  const windows=garden.homes.length?Array.from(garden.specimens.values()):[];
  for(let i=0;i<1800;i++) {
    if((i & 127)===0)yield;
    const a=i*2.4,r=Math.sqrt(random())*.407;
    const x=r*Math.cos(a),z=r*Math.sin(a);
    const fine=z>.056 && z<.20 && Math.abs(x)<.25;
    if(mouths.some(c=>Math.hypot(c.x-site.x-x,c.z-site.z-z)<c.size*1.48))continue;
    const radius=fine ? .00017+random()*.00077 : .0006+.009*Math.pow(random(),3);
    if(windows.some(m=>Math.hypot(m.x-site.x-x,m.z-site.z-z)<m.size*1.04+radius))continue;
    tint.copy(rock).lerp(sand,random()).multiplyScalar(.63+random()*.88);
    put(site.x+x,site.y+garden.surface(x,z),site.z+z,radius,radius*(.23+.63*random()));
  }
  yield;
  // Tiny shell grains collect at the edges of the living holdfasts.
  for(const c of mouths)for(let i=0;i<48;i++){
    const a=i*2.4,r=(.44+random()*.75)*c.size;
    const x=c.x+r*Math.cos(a),z=c.z+r*Math.sin(a);
    const radius=(.007+.069*random()**2)*c.size;
    tint.copy(sand).lerp(rock,random()).multiplyScalar(.56+random()*.94);
    put(x,c.floor(x,z),z,radius,.49*radius);
  }
  rubble.name="reef-rubble";
  rubble.count=n;
  scene.add(rubble);
  return rubble;
}

// Three empties the update list after uploading. Reuse its one descriptor
// instead of allocating a fresh object per attribute and animation frame.
export function instanceUpload(attribute:THREE.InstancedBufferAttribute){
  const range={start:0,count:0};
  attribute.setUsage(THREE.DynamicDrawUsage);
  return (first:number,end:number)=>{
    if(end<=first)return;
    range.start=first*attribute.itemSize;
    range.count=(end-first)*attribute.itemSize;
    attribute.updateRanges[0]=range;
    attribute.updateRanges.length=1;
    attribute.needsUpdate=true;
  };
}

/** Keep the immutable transforms on the CPU. Repack the two rock streams
 * only when the camera moves. A distant outcrop should not force thousands
 * of small shell fragments outside the view through the vertex shader. */
export function visibleStones(mesh:THREE.InstancedMesh) {
  mesh.frustumCulled=false;
  const original=mesh.instanceMatrix.array.slice(), colors=mesh.instanceColor!.array.slice();
  const count=mesh.count, test=new THREE.Sphere();
  // Tall shelf walls have much more vertical than horizontal extent.
  // Bake exact rotated bounds once instead of inflating every axis.
  const box=new THREE.Box3(),matrix=new THREE.Matrix4();
  const bounds=new Float32Array(count*6);
  if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
  const radii=new Float32Array(count);
  const live=new Int32Array(count).fill(-1);
  for(let i=0;i<count;i++){
    const j=i*16;
    box.copy(mesh.geometry.boundingBox!).applyMatrix4(matrix.fromArray(original,j));
    box.min.toArray(bounds,i*6);
    box.max.toArray(bounds,i*6+3);
    radii[i]=Math.max(Math.hypot(original[j],original[j+2]),original[j+5],
      Math.hypot(original[j+8],original[j+10]))*(mesh.name==="shelf-outcrops" || mesh.name.startsWith("reef-bank")?2.9:1.05);
  }
  const target=mesh.instanceMatrix;
  const color=mesh.instanceColor!;
  const matrices=instanceUpload(target),pigments=instanceUpload(color);
  return (frustum:THREE.Frustum,eye:THREE.Vector3)=>{
    let n=0,first=count,end=0;
    for(let i=0;i<count;i++){
      const o=i*16;
      test.center.set(original[o+12],original[o+13],original[o+14]);
      test.radius=radii[i];
      box.min.fromArray(bounds,i*6);
      box.max.fromArray(bounds,i*6+3);
      if(!frustum.intersectsBox(box))continue;
      if(test.center.distanceToSquared(eye)>Math.min(24*24,900*900*test.radius*test.radius))continue;
      if(live[n]===i){n++;continue;}
      live[n]=i;
      first=Math.min(first,n);end=n+1;
      for(let j=0;j<16;j++)target.array[16*n+j]=original[o+j];
      color.setXYZ(n,colors[3*i],colors[3*i+1],colors[3*i+2]);
      n++;
    }
    mesh.count=n;
    mesh.visible=n>0;
    matrices(first,end);
    pigments(first,end);
  };
}

// Soft, depth-tested contact shadows. This is one shared pass for nearby
// organisms. Beyond macro range the shaded holdfast takes over.
export function contactShade(scene:THREE.Scene,capacity:number){
  const mat=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,side:THREE.FrontSide,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,
    vertexShader:`
      varying vec2 local;
      void main() {
        local=2.*uv-1.;
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 local;
      void main(){
        float d=dot(local,local);
        gl_FragColor=vec4(.003,.009,.03,.59*max(0.,1.-d)*(1.-smoothstep(0.,.95,d)));
        #include <colorspace_fragment>
      }`,
  });
  const mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),mat,capacity);
  mesh.name="substrate-contact";
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled=false;
  mesh.renderOrder=-9;
  scene.add(mesh);
  return mesh;
}
