import * as THREE from "three";
import {seededRandom} from "./viewModel";
import {surgeProfile} from "./oceanMotion";

export type SeaEvent = "tsunami" | "cyclone" | "waterspout";

// These meshes share the water's world space, so an orbit reveals the far
// side of the funnel and the spray is naturally occluded by foreground hulls.
export function addExtremeSea(scene:THREE.Scene, kind:SeaEvent) {
  const t={value:0};
  const random=seededRandom(7712);
  const addColumn=(funnel:boolean)=>{
    const g=new THREE.CylinderGeometry(1,1,1,84,44,true);
    const m=new THREE.ShaderMaterial({
      uniforms:{t},transparent:true,depthWrite:false,side:THREE.DoubleSide,
      vertexShader:`
        uniform float t;
        varying vec2 v;
        varying vec3 n;
        void main() {
          float y=uv.y;
          float a=uv.x*6.283185;
          v=vec2(a,y);
          float r=${funnel?"0.28+0.32*exp(-21.*y)+3.25*pow(y,3.4)":"21.+y*7."};
          float center=${funnel?"1.":"0."};
          r*=1.+.10*sin(a*3.+8.*y-t*3.)+.066*sin(7.*a-9.*y+t*4.);
          vec3 p=vec3(r*sin(a),y*${funnel?"7.6":"10."},r*cos(a));
          p.xz+=center*vec2(-10.7+sin(y*4.+.5*t)*.72+3.*y,-8.9+cos(y*6.+t*.48)*.45);
          p.y+=${funnel?"-.48":"-.45+.66*sin(3.*a+t*.42)+.29*cos(7.*a-t*.33)"};
          n=vec3(sin(a),.4,cos(a));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,
      fragmentShader:`
        varying vec2 v;
        varying vec3 n;
        uniform float t;
        float h(vec2 q){
          vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));
          p+=dot(p,p.yzx+19.19);
          return fract((p.x+p.y)*p.z);
        }
        float cloud(vec2 q){
          vec2 f=fract(q), i=floor(q); f=f*f*(3.-2.*f);
          return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);
        }
        void main() {
          float a=v.x+${funnel?"1.2*t-3.8*v.y":".036*t-.21*v.y"};
          vec2 q=vec2(sin(a),cos(a))*${funnel?"(3.+v.y*2.)":"(11.+v.y*3.85)"}+vec2(.14*t,-.19*t);
          q+=vec2(cloud(q*.57),cloud(q*.85+23.)) * 1.48;
          float f=cloud(q)*.5+cloud(q*2.51)*.28+.15*cloud(q*6.2)+.07*cloud(q*13.);
          float light=dot(n,vec3(.55,0.,.7))*.5+.5;
          vec3 dark=vec3(.067,.105,.155),pale=vec3(.65,.73,.78);
          float alpha=smoothstep(.04,.33,v.y+(f-.46)*.54)*(1.-smoothstep(.6,1.,v.y));
          gl_FragColor=vec4(mix(dark,pale,clamp((.62*f+.28*light)${funnel?"":"*.78"},0.,1.)),alpha*${funnel?"(.68+.31*f)":"smoothstep(.05,.64,f)*.93"});
        }`,
    });
    const column=new THREE.Mesh(g,m);
    column.frustumCulled=false;
    column.renderOrder=2;
    scene.add(column);
  };
  if(kind!=="tsunami") addColumn(kind==="waterspout");
  const count=kind==="tsunami"?3600:2200;
  const g=new THREE.BufferGeometry();
  const randoms=new Float32Array(count*4);
  for(let i=0;i<randoms.length;i++) randoms[i]=random();
  g.setAttribute("position",new THREE.BufferAttribute(new Float32Array(count*3),3));
  g.setAttribute("seed",new THREE.BufferAttribute(randoms,4));
  const crest={value:0};
  const foam=new THREE.ShaderMaterial({
    uniforms:{t,crest},transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec4 seed;
      uniform float t,crest;
      varying float alpha;
      void main() {
        float f=fract(seed.w+t*(.54+seed.z*.63));
        float a=seed.x*6.283185+t*1.41;
        vec3 p;
        float s=sin(f*3.14159);
        ${kind==="tsunami"?`
          float v=(seed.x-.5)*52.;
          float u=(t-11.)*2.8+(seed.z-.33)*2.15+1.12*f;
          float y=crest-.11+seed.y*s*.99-.42*f+.12*sin(v*5.+t*4.);
          p=vec3(.8*u-.6*v,y,.6*u+.8*v);
          alpha=s*.55*smoothstep(0.,1.8,crest);
        `:kind==="waterspout"?`
          float r=.18+seed.z*2.12*(1.-.77*f);
          p=vec3(-10.7+sin(.5*t)*.72+r*sin(a),.03+f*(1.3+seed.y*2.6),-8.9+cos(t*.48)*.45+r*cos(a));
          alpha=s*.35;
        `:`
          p=vec3((seed.x-.5)*32.+f*4.,.06+s*seed.y*.85,(seed.z-.5)*32.-f*2.);
          alpha=.19*s;
        `}
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp((60.+seed.z*180.)/max(1.,-eye.z),1.,52.);
      }`,
    fragmentShader:`
      varying float alpha;
      void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.84,.93,.99,alpha*(1.-smoothstep(.05,.5,r)));}
    `
  });
  const spray=new THREE.Points(g,foam);
  spray.frustumCulled=false;
  spray.renderOrder=3;
  scene.add(spray);
  return (seconds:number)=>{
    t.value=seconds;
    crest.value=surgeProfile((seconds-11)*2.8,seconds);
  };
}
