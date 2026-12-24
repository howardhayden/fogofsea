import * as THREE from "three";

// One depth-tested billboard batch for the few active reactions. Draw the
// marks from soft distance fields so they hold up through camera magnification.
export function watchMarks(scene:THREE.Scene,capacity:number) {
  const geometry=new THREE.PlaneGeometry(1,1);
  const marks=new THREE.InstancedBufferAttribute(new Float32Array(capacity*2),2).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("reaction",marks);
  const material=new THREE.ShaderMaterial({
    depthWrite:false, transparent:true, toneMapped:false,
    vertexShader:`
      attribute vec2 reaction;
      varying vec2 p;
      varying vec2 cue;
      void main(){
        cue=reaction;
        p=position.xy*2.;
        float scale=instanceMatrix[0].x*(.87+.15*reaction.y);
        vec4 anchor=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
        vec2 q=position.xy*scale;
        anchor.xy+=vec2(.98*q.x-.18*q.y,.18*q.x+.98*q.y);
        gl_Position=projectionMatrix*anchor;
      }
    `,
    fragmentShader:`
      varying vec2 p;
      varying vec2 cue;
      float spark(vec2 q) { q=abs(q); return sqrt(q.x)+sqrt(q.y)-.86; }
      void main(){
        float mood=floor(cue.x+.5);
        vec3 color=vec3(1.,.56,.075);
        vec2 a=abs(p);
        float d;
        if(mood==1. || mood==7.){
          // Bright sparks for delight, a little rose heart for relief.
          if(mood==1.){
            d=min(spark(p+vec2(.15,.07)),spark((p-vec2(.56,.42))*2.65)/2.65);
          }else{
            vec2 h=vec2(a.x,p.y+.08);
            d=min(length(h-vec2(.294,.26))-.34,max(h.y-.26,.73*h.x-.7*h.y-.485));
            color=vec3(1.,.089,.267);
          }
        }else if(mood==2. || mood==8.){
          // Four tapered, concave corners.
          d=max(max(.098-a.x,.098-a.y),abs(length(a-.736)-.54)-.101);
          color=vec3(1.,.07,.037);
        }else if(mood==3.){
          d=min(length(p+vec2(0.,.554))-.16,max(a.x-.15-.095*p.y,abs(p.y-.306)-.491));
        }else if(mood==5.){
          d=min(length(p+vec2(0.,.22))-.414,max(a.x+.53*p.y-.385,-p.y-.22));
          color=mix(vec3(.04,.54,1.),vec3(.93,1.,1.),1.-smoothstep(.043,.115,length(p-vec2(-.156,-.24))));
        }else{
          d=max(abs(length(p*vec2(1.,1.62))-.56)-.091, -p.y-.112);
          d=min(d,max(abs(length((p+vec2(0.,.39))*vec2(1.,1.62))-.56)-.091,-p.y-.52));
          color=vec3(.57,.75,1.);
        }
        float edge=max(.008,fwidth(d)*.7);
        float ink=1.-smoothstep(-edge,edge,d);
        float halo=.26*(1.-smoothstep(.0,.27,max(d,0.)));
        gl_FragColor=vec4(color,(ink+(1.-ink)*halo)*cue.y);
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh=new THREE.InstancedMesh(geometry,material,capacity);
  mesh.name="watch-reactions";
  mesh.userData.dreamEmissionExcluded=true;
  mesh.frustumCulled=false;
  mesh.renderOrder=9;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count=0;mesh.visible=false;
  scene.add(mesh);
  const pose=new THREE.Matrix4(),position=new THREE.Vector3();
  const motionRange={start:0,count:0},markRange={start:0,count:0};
  return {
    begin(){mesh.count=0;},
    add(center:THREE.Vector3,up:THREE.Vector3,stature:number,mood:number,opacity:number){
      const index=mesh.count++;
      position.copy(center).addScaledVector(up,stature*(.683+.037*opacity));
      pose.elements[0]=stature*.322;
      mesh.setMatrixAt(index,pose.setPosition(position));
      marks.setXY(index,mood,opacity);
    },
    end(){
      mesh.visible=mesh.count>0;
      if(!mesh.visible)return;
      mesh.instanceMatrix.clearUpdateRanges();
      marks.clearUpdateRanges();
      motionRange.count=mesh.count*16;
      markRange.count=mesh.count*2;
      mesh.instanceMatrix.updateRanges.push(motionRange);
      marks.updateRanges.push(markRange);
      mesh.instanceMatrix.needsUpdate=marks.needsUpdate=true;
    },
  };
}
