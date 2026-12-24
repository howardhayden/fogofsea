import * as THREE from "three";

export type SubseaLight = {
  seconds:{ value:number };
  waves:{ value:THREE.Texture };
  midWater:{ value:THREE.Color };
  upperWater:{ value:THREE.Color };
  deepWater:{ value:THREE.Color };
  beam:{ value:THREE.Vector4 };
};

// A whole stand shares the wave clock, with a travelling phase across
// adjacent fronds. Flex comes from each blade, polyp or articulated limb.
export function reefLight(light:SubseaLight, sun:number, tide:number, rock=false, colony=false) {
  return new THREE.ShaderMaterial({
    uniforms:{...light, daylight:{value:sun}, flow:{value:tide}},
    defines:rock?{BEDROCK:1}:colony?{COLONY:1}:{},side:THREE.DoubleSide,vertexColors:true,
    vertexShader:/* glsl */ `
      uniform float seconds, flow;
      varying vec3 p, tint, n;
      varying float height;
      #ifndef BEDROCK
        varying float fish;
        attribute float flex;
      #endif
      void main(){
        vec3 v=position;
        mat3 axes=mat3(instanceMatrix);
        vec3 root=instanceMatrix[3].xyz;
        height=v.y;
        #ifdef BEDROCK
          n=normalize(axes*(normal/vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]))));
          tint=color*instanceColor;
        #else
          // Per-instance phase, flex rate and pigment variation are packed
          // in the existing instance color stream. Negative rate means legs.
          float phase=instanceColor.x;
          #ifdef COLONY
            fish=0.;
            float rate=0.;
            n=axes*v;
            p=root+n;
          #else
          float t=seconds*flow;
          float rate=instanceColor.y;
          fish=rate< -1.5 ? 1. : 0.;
          // The rigid reef has no skeletal transforms or sway.
          if(rate!=0.){
          float beat=sin(phase+2.22*t+1.8*flex);
          if(rate< -1.5){
            float tail=sin(seconds*10.3+phase+v.x*4.2);
            v.z+=.138*tail*flex;
            v.y+=.012*beat*flex;
          } else if(rate<0.){
            float stride=sin(phase+seconds*5.3+position.x*17.+position.z*4.);
            v.x+=.034*stride*flex;
            v.z+=.018*beat*flex;
            v.y+=.023*max(0.,stride)*flex;
          }
          if(rate>0.){
            float current=t*1.07+dot(root.xz,vec2(4.2,2.85));
            float roll=sin(current+.36*sin(current*.57)+.63*phase-.8*flex);
            vec3 sway=vec3(.81,.0,.49)*(.83*roll+.24*beat)+vec3(-.32,0.,.52)*sin(phase+t*.71);
            p=root+axes*v+length(axes[0])*flex*rate*sway;
          } else p=root+axes*v;
          } else p=root+axes*v;
          n=normalize(axes*normal);
          #endif
          float hue=instanceColor.z<0.?.5:instanceColor.z;
          vec3 pigment=mix(color.brg,color.gbr,step(.5,hue));
          float variation=rate<0.?.08:rate>.14?.21:1.19;
          tint=mix(color,pigment,variation*abs(hue-.5))*(.75+.39*fract(phase*17.3));
          tint*=1.+.68*min(instanceColor.z,0.);
        #endif
        #ifdef BEDROCK
          p=root+axes*v;
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader:/* glsl */ `
      uniform float seconds,daylight;
      uniform sampler2D waves;
      uniform vec3 midWater,upperWater,deepWater;
      uniform vec4 beam;
      varying vec3 p, tint, n;
      varying float height;
      #ifndef BEDROCK
        varying float fish;
      #endif
      void main(){
        vec3 delta=cameraPosition-p;
        float distanceToEye=length(delta);
        vec3 view=delta/max(.00001,distanceToEye);
        #ifdef COLONY
          // A true plane normal per facet. Differentiate the small local
          // offset before translation for precision at macro distances.
          vec3 plane=cross(dFdx(n),dFdy(n));
          vec3 normalWS=plane*inversesqrt(max(1.e-35,dot(plane,plane)));
        #else
          vec3 normalWS=normalize(n);
        #endif
        // Some leaves present their thinner underside to the viewer.
        if(dot(normalWS,view)<0.)normalWS=-normalWS;
        float up=clamp(.5+.5*normalWS.y,.0,1.);
        float light=max(.0,dot(normalWS,normalize(beam.xyz+vec3(-.38,.54,.39))));
        float rim=1.-max(.0,dot(normalWS,view));
        float lamp=1.-smoothstep(.045,1.48,distanceToEye);
        float day=mix(.20+.80*daylight,1.,.89*lamp);
        vec2 uv=p.xz-beam.xz*p.y/max(beam.y,.55);
        vec4 ripples=texture2D(waves,uv*.16+seconds*vec2(-.005,.009));
        vec3 colour=tint;
        #ifdef BEDROCK
          vec2 q=p.xz+vec2(.63,-.48)*p.y;
          vec3 natural=texture2D(waves,q*.58).rgb;
          vec3 mineral=texture2D(waves,q*3.2+.17*natural.xy).rgb;
          vec3 fine=texture2D(waves,q*19.).rgb;
          float wall=smoothstep(-.73,-.06,height);
          float algal=smoothstep(.32,.68,.76*natural.b+.24*mineral.g);
          float grain=.50*mineral.b+.30*fine.b+.20*natural.b;
          float calcite=smoothstep(.57,.76,grain);
          colour=mix(colour,colour.gbr*.73+vec3(.004,.08,.067),algal*.76);
          colour=mix(colour,vec3(.49,.30,.23),.39*calcite);
          colour*=(.38+.52*wall)*(.54+.88*grain+.20*mineral.r);
          colour+=.018*vec3(.64,.77,1.)*(1.-wall);
          // Fine crustose algal deposits on rock, visible only at dive range.
          if(distanceToEye<1.45){
            vec3 crust=texture2D(waves,q*91.).rgb;
            vec3 grit=texture2D(waves,q*733.).rgb;
            vec3 small=texture2D(waves,q*2740.).rgb;
            float range=1.-smoothstep(.4,1.44,distanceToEye);
            float rough=.34*crust.b+.38*grit.b+.28*small.g;
            float fringe=smoothstep(.48,.72,.57*fine.b+.28*crust.b+.15*grit.g);
            colour=mix(colour,vec3(.32,.117,.188),.56*range*fringe);
            colour*=mix(1.,.41+1.06*rough,range);
            colour+=range*vec3(.16,.122,.083)*smoothstep(.60,.82,rough);
          }
        #else
          colour*=mix(.42+.74*smoothstep(.02,.42,height),1.32,fish);
          colour+=fish*(vec3(.065,.145,.18)*rim+vec3(.014,.03,.043)*up);
          colour+=tint*(.14*rim+.055*up);
        #endif
        float ridge=1.-smoothstep(.0,.058,abs(.51-ripples.b));
        float dapple=beam.w*(.21*ripples.b+.25*ridge);
        colour*=day*(.19+.46*up+.57*light+dapple);
        colour+=day*(vec3(.006,.033,.06)*(.45+rim)+vec3(.05,.16,.17)*dapple*up);
        float transmission=exp(-.061*distanceToEye-.0035*distanceToEye*distanceToEye);
        colour*=mix(vec3(.52,.93,.97),vec3(1.),exp(-distanceToEye*.39));
        vec3 haze=mix(deepWater,midWater,smoothstep(.09,.71,.67-.55*view.y));
        colour=mix(haze,colour,transmission);
        gl_FragColor=vec4(colour,1.);
        #include <colorspace_fragment>
      }
    `,
  });
}

// A fractured cap above a much wider foot. The inside of the crown is
// level to give tiny holdfasts and walking animals a true contact plane.
function terrace(seed:number) {
  const pos:number[]=[],rgb:number[]=[];
  const N=9;
  const ring=(level:number,r:number,corrugation:number)=>Array.from({length:N},(_,i)=>{
    const a=i*Math.PI*2/N+.06*Math.sin(seed+i*4.71);
    const scale=r*(1.+.115*Math.sin(i*4+seed)+.054*Math.cos(i*13.7+level));
    return new THREE.Vector3(Math.cos(a)*scale,level+corrugation*Math.sin(i*5.67+seed),Math.sin(a)*scale);
  });
  const faces=(a:THREE.Vector3,b:THREE.Vector3,c:THREE.Vector3,light:number)=>{
    for(const p of [a,b,c]){pos.push(p.x,p.y,p.z);rgb.push(light,light,light);}
  };
  const top=ring(0,.797,0), shoulder=ring(-.24,1.03,.176), rim=ring(-.61,1.30,.233), foot=ring(-1.85,1.86,.11);
  const centre=new THREE.Vector3();
  for(let i=0;i<N;i++){
    const j=(i+1)%N;
    faces(centre,top[j],top[i],1);
    for(const [a,b] of [[top,shoulder],[shoulder,rim],[rim,foot]]) {
      faces(a[i],a[j],b[i],.82+.14*Math.cos(i*2.7));
      faces(a[j],b[j],b[i],.81+.11*Math.sin(i*2.5));
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute("color",new THREE.Float32BufferAttribute(rgb,3));
  g.computeVertexNormals();
  return g;
}

export function reefStone(seed:number, count:number, material:THREE.ShaderMaterial){
  const mesh=new THREE.InstancedMesh(terrace(seed),material,count);
  mesh.name="shelf-outcrops";
  return mesh;
}
