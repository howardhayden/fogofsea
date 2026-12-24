import type {Terrain,VistaWorld} from "./vistaLight";
import {planetProfile} from "./planetProfile";
import * as THREE from "three";
import { seededRandom, stableSeed } from "./viewModel";

const impactCount=14;

// One body radius is the unit of length in all three passes. The camera
// stays at the canopy centre, so a turn never changes the body's phase.
const shared=/* glsl */`
  uniform vec3 sunward, observer, dye, variation, irradiance;
  uniform float bodyClock, visibility, spinRate, ringRate, stellarSlope;
  uniform vec4 ringProfile, eclipseA, eclipseB, oceanShade, lunarShade, climate;
  uniform vec4 beltPole, externalProfile;
  uniform vec3 epochPhase;
  uniform vec2 framePhase;
  varying vec3 localPoint;
  // Trace from a surface point towards the star. An occluder smaller
  // than the stellar disc can cast a partial shadow even on the axis.
  // Positions and radii share this body's local equatorial units.
  float directLight(vec3 point,vec4 other){
    if(other.w<=0.)return 1.;
    vec3 ray=other.xyz-point;
    float along=dot(ray,sunward);
    if(along<=0.)return 1.;
    float separation=length(ray-sunward*along);
    float disc=max(1e-5,stellarSlope*along);
    float cover=min(1.,other.w/disc);
    float partial=1.-smoothstep(abs(other.w-disc),other.w+disc,separation);
    return 1.-cover*cover*partial;
  }
  // Fit the profile to this system's allowed annulus. All three passes
  // use exactly the same radial coordinate and open lanes, even though
  // orbital speed depends on the actual distance to the planet.
  float laneRadius(float radius){return 1.17+(radius-1.17)*ringProfile.x;}
  float opticalDepth(float radius,vec4 band){
    float r=1.17+(radius-1.17)*band.x;
    float veil=smoothstep(1.17,1.36,r)*(1.-smoothstep(1.41,1.51,r));
    float core=smoothstep(1.35,1.39,r)*(1.-smoothstep(1.73,1.79,r));
    float gap=smoothstep(band.z,band.z+.017,abs(r-band.y));
    gap*=smoothstep(.004,.017,abs(r-band.w));
    float edge=smoothstep(1.79,1.84,r)*(1.-smoothstep(1.84,1.88,r));
    float ice=1.-smoothstep(.0,.012,abs(r-1.92));
    return gap*(.17*veil+core*(.48+.27*smoothstep(1.45,1.53,r)))+.38*edge+.36*ice;
  }
  float dust(float radius){return opticalDepth(radius,ringProfile);}
  // For moons in the planet's penumbra, intersect the ray with the
  // tilted equator in units of the primary radius. Integrate the
  // projected photosphere with three taps across the annular lanes.
  float ringLight(vec3 point){
    if(beltPole.w<=0.)return 1.;
    float cosTilt=dot(beltPole.xyz,sunward);
    if(abs(cosTilt)<.0001)return 1.;
    vec3 toHost=(eclipseA.xyz-point)/eclipseA.w;
    float t=dot(toHost,beltPole.xyz)/cosTilt;
    if(t<=0.)return 1.;
    vec3 radial=t*sunward-toHost;
    float r=length(radial);
    if(r<1.e-5)return 1.;
    float skew=dot(radial,sunward)/(r*cosTilt);
    float spread=.66*t*stellarSlope*sqrt(1.+skew*skew);
    if(r-spread>beltPole.w || r+spread<1.17)return 1.;
    float opacity=.5*opticalDepth(r,externalProfile)+
      .25*(opticalDepth(r-spread,externalProfile)+opticalDepth(r+spread,externalProfile));
    return 1.-opacity;
  }
  float transmission(vec3 point){
    return directLight(point,eclipseA)*directLight(point,eclipseB)*
      directLight(point,oceanShade)*directLight(point,lunarShade)*ringLight(point);
  }
  vec4 pigment(vec3 rgb, float alpha){
    return sRGBTransferOETF(vec4(max(rgb,vec3(.004)),clamp(visibility*alpha,0.,1.)));
  }
`;

const globeVertex=/* glsl */`
  varying vec3 localPoint;
  flat varying vec3 facet;
  uniform float spinRate,bodyClock;
  uniform vec3 variation,epochPhase;
  uniform vec2 framePhase;
  uniform vec4 winds;
  flat varying vec2 spinPhase;
  flat varying vec2 windPhase;
  void main(){
    localPoint=position;
    facet=normal;
    // Both phases are constant over the draw. Computing them here avoids
    // repeating trigonometry for every sample of a magnified planet.
    float turn=epochPhase.x-framePhase.x+spinRate*bodyClock+6.2831853*(variation.x-.5);
    float drift=epochPhase.y+bodyClock*winds.y;
    spinPhase=vec2(cos(turn),sin(turn));
    windPhase=vec2(cos(drift),sin(drift));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`;

const globeFragment=shared+/* glsl */`
  flat varying vec3 facet;
  flat varying vec2 spinPhase;
  flat varying vec2 windPhase;
  uniform float surfaceKind;
  uniform bool hasBelt;
  uniform mat4 plates;
  uniform vec4 geology,winds,stormA,stormB;
  uniform vec3 lowColor,highColor,mineral;
  uniform vec4 impacts[${impactCount}];
  // Smoothly interpolate a three-channel cell hash. All coordinates are
  // on the sphere itself, without a texture seam at the date line.
  vec3 pollen(vec2 id){
    vec3 a=fract(id.xyx*vec3(.1381,.1217,.1031));
    a+=dot(a,a.yzx+19.19);
    return fract((a.xxy+a.yzz)*a.zyx);
  }
  vec3 fibre(vec2 uv){
    vec2 i=floor(uv),t=fract(uv);
    t=t*t*(3.-2.*t);
    return mix(mix(pollen(i),pollen(i+vec2(1.,0.)),t.x),
               mix(pollen(i+vec2(0.,1.)),pollen(i+1.),t.x),t.y);
  }
  // Squared chord distance makes the storm close around the far side,
  // including at the longitude seam. Compress in latitude for shear.
  float cyclone(vec3 site,vec4 centre){
    vec3 d=site-centre.xyz;
    float q=(dot(d,d)+3.7*d.y*d.y)*centre.w;
    return 1.-smoothstep(.015,1.42,q);
  }
  void main(){
    vec3 p=normalize(localPoint);
    vec3 eye=normalize(observer-localPoint);
    // Use one linked program for the whole system. Each draw takes one
    // branch. Coordinates rotate on the globe, without a longitude seam.
    bool giant=surfaceKind<.5 || (surfaceKind>4.5 && surfaceKind<5.5);
    bool airless=surfaceKind>5.5;
    float c=spinPhase.x,s=spinPhase.y;
    vec2 orbit=mat2(c,s,-s,c)*p.xz;
    vec3 site=vec3(orbit.x,p.y,orbit.y);
    vec2 air=mat2(windPhase.x,windPhase.y,-windPhase.y,windPhase.x)*orbit;
    vec2 chart=vec2(orbit.x+.32*orbit.y,p.y)+variation.yz*7.;
    vec3 rock,glow=vec3(0.),slope=vec3(0.);
    float relief,gloss=0.;
    if(giant){
      // Opposite hemispheres turn the flow in opposite directions.
      // The two systems move relative to the deep bands. Their shear
      // stays bounded even many rotations into the same voyage.
      vec3 upper=vec3(air.x,p.y,air.y);
      float a=cyclone(upper,stormA),b=cyclone(upper,stormB);
      float swirl=a*dot(air,vec2(stormA.z,-stormA.x))-b*dot(air,vec2(stormB.z,-stormB.x));
      float storm=max(a,b);
      vec3 fold=fibre(vec2(3.2,7.8)*chart+vec2(air.y*.62,0.));
      float lat=p.y+.067*winds.z*(fold.x-.5)*(1.-p.y*p.y)+.38*swirl;
      vec2 lines=vec2(air.x+.42*air.y+variation.z*4.,lat+.009*sin(13.*orbit.y+8.*p.y+variation.z*6.28));
      float bands=winds.x;
      vec3 wash=fibre(lines*vec2(7.,26.*bands));
      lines.y+=.013*(wash.g-.5);
      vec3 grain=fibre(lines*vec2(26.,117.));
      float bed=sin(17.*bands*lat+1.86*fold.g+variation.z*4.);
      float stratum=78.*bands*lines.y+1.74*wash.r;
      float seam=1.-smoothstep(.04,.36,abs(sin(stratum)));
      seam*=1.-smoothstep(.25,1.7,fwidth(stratum));
      float glaze=smoothstep(.08,.91,.50+.30*bed+.49*(wash.g-.5)+.17*(grain.r-.5));
      vec3 nacre=mix(highColor,dye,.25);
      vec3 ore=mix(mineral,dye,.13);
      rock=mix(mix(lowColor,dye,.36),nacre,glaze);
      float vein=smoothstep(.53,.89,.54*fold.z+.32*wash.b+.27*grain.g);
      rock=mix(rock,ore,vein*(.73-.26*glaze));
      rock=mix(rock,nacre,seam*(.16+.25*wash.y));
      if(surfaceKind>4.5){
        // A broad equatorial jet with a pearl eye and two honey-coloured banks.
        float belt=abs(lat+.034*wash.g)*(.73+.67*variation.z);
        float spray=smoothstep(.32,.43,belt)*(1.-smoothstep(.50,.62,belt));
        vec3 sea=mix(.38*dye,nacre,smoothstep(.08,.32,belt)*(.44+.42*wash.r));
        rock=mix(rock,sea,.28+.57*winds.w);
        rock=mix(rock,ore,.71*spray);
      }
      float wall=smoothstep(.10,.55,storm)*(1.-smoothstep(.68,.91,storm));
      rock=mix(rock,ore,wall*(.56+.38*grain.g));
      rock=mix(rock,nacre,smoothstep(.66,.97,storm)*.87);
      rock*=.79+.21*grain.b+.18*fold.y;
      relief=wash.r;
    }else{
      // The broad shelves, broken ridges and fine grain are sampled in
      // different planes, so the far side has its own geology.
      vec4 score=vec4(site,1.)*plates;
      vec2 strata=score.xy+.28*score.wz+variation.yz*7.;
      vec3 basin=fibre(strata*geology.x+score.z*vec2(-1.3,.8));
      vec3 ridge=fibre(10.*strata+1.8*basin.gb+score.w*4.);
      vec3 grain=fibre(42.*strata+3.6*ridge.rg);
      // One spherical diagram drives seas, island arcs, fissures and ice
      // fractures. Break the broad plate boundaries with the same finer
      // rock samples used by the relief, with no texture or noise pass.
      score+=.26*(basin.rgbg-.5)+.073*(ridge.gbrr-.5);
      vec2 nearPair=max(score.xy,score.zw);
      float peak=max(nearPair.x,nearPair.y);
      vec2 farPair=min(score.xy,score.zw);
      float second=max(min(nearPair.x,nearPair.y),max(farPair.x,farPair.y));
      float margin=peak-second;
      float fault=1.-smoothstep(.013,.105+.19*geology.z,margin);
      float local=dot(vec3(basin.g,ridge.b,grain.r),vec3(.61,.28,.11));
      float height=mix(.72*peak+.03,local,geology.w)+geology.y*fault*(ridge.r+.27);
      float rift=min(.64*margin,abs(ridge.g-.50+.068*(grain.g-.5)));
      float aa=clamp(fwidth(rift),.004,.16);
      float crack=1.-smoothstep(.006,.018+aa*.44,rift);
      crack*=1.-smoothstep(.06,.16,aa);
      relief=height;
      if(surfaceKind<1.5){
        // Shallow shelves and island arcs, bright polar ice and a moving
        // layer of clouds independent of the direction of surface spin.
        float coast=height-climate.x;
        float land=smoothstep(-.011,.015,coast);
        vec3 water=mix(lowColor,dye,smoothstep(-.26,0.,coast));
        vec3 terrain=mix(mineral,highColor,smoothstep(-.01,.08,coast));
        terrain=mix(terrain,vec3(.78,.84,.81),smoothstep(.12,.26,coast));
        rock=mix(water,terrain,land);
        float ice=smoothstep(.97,1.04,abs(p.y)+.13*ridge.g+.48*climate.y);
        vec2 wind=vec2(6.*air.x+.62*sin(4.*p.y),16.*p.y+1.58*air.y);
        float vapour=fibre(wind+basin.br).r;
        float clouds=smoothstep(.77,1.,vapour+.12*(grain.r-.5)+.26*climate.z);
        rock=mix(rock,vec3(.91,.974,1.),max(ice,.81*clouds));
        gloss=mix(1.-land,.58,ice)*(1.-clouds);
      }else if(surfaceKind<2.5){
        // Amber channels remain incandescent on the unlit side.
        float heat=smoothstep(.56,.86,basin.b+.32*fault+.44*(geology.z-.37));
        rock=mix(lowColor,dye,clamp(height*.93,0.,1.));
        rock=mix(rock,highColor,smoothstep(.53,.81,height)*ridge.g);
        vec3 melt=mix(vec3(1.35,.16,.06),vec3(1.56,.61,.11),variation.z);
        glow=melt*heat*(crack+.027*grain.b);
      }else if(surfaceKind<3.5){
        float pack=smoothstep(.39,.76,height+.19*abs(p.y)+.26*(climate.y-.38));
        rock=mix(dye*.54,highColor,pack);
        rock*=.72+.38*ridge.r;
        rock=mix(rock,mineral,.46*fault*geology.z);
        rock=mix(rock,lowColor,.76*crack);
        gloss=(.39+.49*pack)*(1.-crack)*(.56+.44*grain.r);
      }else if(!airless){
        // Stepped escarpments above a broad rust plain.
        float steps=5.+floor(7.*variation.x);
        float terrace=floor(steps*height)/(steps-1.);
        vec3 clay=mix(lowColor,dye,clamp(terrace,0.,1.));
        float salt=1.-smoothstep(.24,.39,height);
        rock=mix(mix(clay,highColor,smoothstep(.60,.75,height)),mineral,salt);
        rock*=.84+.28*grain.g;
      }else{
        // Craters are defined on the rotating unit sphere. Chord distance
        // keeps each rim round across the poles and the longitude seam.
        float pixel=max(length(dFdx(site)),length(dFdy(site)));
        float mare=smoothstep(.30,.57,height);
        rock=mix(lowColor,mix(dye,highColor,.59),mare);
        rock=mix(rock,mineral,.29*fault);
        rock*=.68+.24*ridge.b+.25*grain.g;
        vec3 localSlope=vec3(0.);
        for(int i=0;i<${impactCount};i++){
          vec3 delta=(site-impacts[i].xyz)*impacts[i].w;
          float q=dot(delta,delta);
          if(q<2.25){
            float r=sqrt(q)+.042*(grain.r-.5);
            float width=clamp(pixel*impacts[i].w,.068,.38);
            float fade=1.-smoothstep(.32,.85,pixel*impacts[i].w);
            float bowl=1.-smoothstep(.70-width,.91+width,r);
            float rim=1.-smoothstep(.025,.099+width,abs(r-1.));
            float ejecta=1.-smoothstep(1.,1.48,r);
            rock=rock*(1.-.59*bowl*fade)+fade*(.31*rim+.13*ejecta*grain.g);
            // Opposite slopes inside and outside the lip respond to the
            // shared solar vector, even on a thin crescent.
            localSlope+=delta*fade*(.60*bowl-.38*rim);
          }
        }
        localSlope-=site*dot(localSlope,site);
        slope.y=localSlope.y;
        slope.xz=mat2(c,-s,s,c)*localSlope.xz;
      }
    }
    rock*=1.+.12*dot(facet,vec3(.45,.65,-.4));

    // A light ray that crosses the ring plane before escaping the globe
    // picks up the optical depth of the belt at that intersection.
    float side=sunward.y<0.?-1.:1.;
    float hit=-side*p.y/max(.0001,abs(sunward.y));
    float belt=hasBelt?dust(length(p.xz+sunward.xz*hit))*step(0.,hit)*smoothstep(.0,.05,abs(sunward.y)):0.;
    vec3 n=normalize(mix(p,facet,.47)-slope);
    float solar=dot(n,sunward);
    float terminator=smoothstep(-.096,.115,solar);
    if(airless)terminator*=smoothstep(-.06,.045,dot(p,sunward));
    float direct=transmission(p);
    float diffuse=terminator*(.21+.91*sqrt(max(0.,solar)))*(1.-.62*belt)*direct;
    float limb=1.-clamp(dot(p,eye),0.,1.);
    float sunArc=direct*smoothstep(-.32,.57,dot(p,sunward));
    float path=limb*limb;
    vec3 shadow=mix(vec3(.036,.046,.148),dye*.18,giant?.73:.39);
    vec3 bounce=shadow*(.58+.51*relief)+(giant?.148:.105)*rock+glow;
    vec3 ice=mix(vec3(.83,.94,1.),dye,.41);
    vec3 scatter=mix(ice,vec3(1.,.67,.43),.39*sunArc);
    vec3 radiance=rock*diffuse*irradiance+bounce;
    if(gloss>0.){
      // A narrow solar highlight follows the light and its eclipses.
      // On the night side, the observer's illuminated ocean contributes
      // a broad cool glint. Grazing facets reflect the sky most strongly.
      vec3 mirrored=reflect(-eye,normalize(mix(p,facet,.24)));
      float shine=max(0.,dot(mirrored,sunward));
      float glint=pow(shine,116.)*direct*terminator*(1.-.62*belt);
      float phase=.5-.5*dot(eye,sunward);
      float sea=max(0.,dot(mirrored,eye));
      float fresnel=path*path*limb;
      vec3 reflection=mix(dye,vec3(.42,.83,1.),.64);
      radiance+=gloss*(vec3(1.,.88,.65)*glint*irradiance+
        reflection*(.19*fresnel+.087*phase*sea*sea));
    }
    if(!airless){
      radiance+=climate.w*path*(ice*(.078+.23*sunArc)+scatter*path*(.13+1.13*sunArc));
    }
    gl_FragColor=pigment(radiance/(1.+.16*radiance),1.);
  }
`;

const ringVertex=/* glsl */`
  varying vec3 localPoint;
  varying vec2 lane;
  uniform vec3 airBasis,observer;
  void main(){
    localPoint=position;
    lane=uv;
    if(uv.y>.5){
      // Keep the air tangent to the new silhouette even as an inclined
      // moon changes range or the ring plane passes through edge-on.
      float t=1./length(observer);
      vec3 view=observer*t;
      vec2 p=vec2(position.x,dot(airBasis.xy,position.yz))*airBasis.z*sqrt(1.-t*t);
      localPoint=vec3(p.x,view.z*p.y,-view.y*p.y)+view*t;
    }
    gl_Position=projectionMatrix*modelViewMatrix*vec4(localPoint,1.);
  }
`;

const ringFragment=shared+/* glsl */`
  varying vec2 lane;
  void main(){
    vec3 frost=mix(vec3(.695,.868,.995),dye,.36);
    if(lane.y>.5){
      // The thin air outside the silhouette scatters light most strongly
      // on the illuminated limb. Fall to zero before the outer vertices.
      float light=smoothstep(-.38,.75,dot(normalize(localPoint),sunward))*transmission(localPoint);
      float h=max(0.,lane.x-1.);
      float gas=(.066+.44*light)*exp(-39.*h)*(1.-smoothstep(.072,.13,h));
      gl_FragColor=pigment(mix(frost,vec3(1.,.772,.556),light*.61),gas*climate.w);
    }else{
      vec3 p=localPoint;
      float r=lane.x;
      float t=max(0.,dot(-p,sunward));
      vec3 closest=p+t*sunward;
      float eclipse=smoothstep(.88,1.08,dot(closest,closest))*transmission(p);
      float flow=(epochPhase.z+ringRate*bodyClock)*inversesqrt(r*r*r)-framePhase.y;
      float c=cos(flow),s=sin(flow);
      vec2 orbit=mat2(c,s,-s,c)*p.xz;
      float fleck=sin(4.3*orbit.x+6.7*orbit.y+variation.z*6.28);
      float laneR=laneRadius(r);
      float fineness=1.-smoothstep(.006,.022,fwidth(laneR));
      float thread=sin(297.*laneR+2.6*sin(94.*laneR)+.39*fleck);
      float filaments=.79+.15*fineness*thread+.085*sin(101.*laneR);
      vec3 ice=mix(frost,vec3(1.,.776,.495),.54+.27*sin(21.*r)+.065*fleck);
      float grazing=1.-abs(sunward.y);
      vec3 light=ice*(.71+.43*grazing)*mix(vec3(.16),irradiance,eclipse)+.04*dye;
      gl_FragColor=pigment(light,filaments*dust(r)*(.84+.12*eclipse));
    }
  }
`;

// Front and back halves meet on the line of nodes. With depth disabled
// in the sky this still gives correct occlusion at every camera bearing.
// Batch a tangent annulus for the atmosphere into the far half.
function ringGeometry(back:boolean, tilt:number, distance:number,ringed:boolean,outer:number,airless:boolean){
  const positions:number[]=[],uv:number[]=[],index:number[]=[];
  const c=Math.cos(tilt),s=Math.sin(tilt);
  function band(air:boolean, count:number) {
    const first=positions.length/3;
    const tangent=1/distance;
    const radius=Math.sqrt(1-tangent*tangent);
    for(let i=0;i<=count;i++){
      const a=Math.PI*((back?0:1)+(air?2:1)*i/count);
      const x=Math.cos(a),y=Math.sin(a);
      for(const r of air?[.967,1.134]:[1.17,outer]){
        if(air)positions.push(r*radius*x,c*r*radius*y+s*tangent,-s*r*radius*y+c*tangent);
        else positions.push(r*x,0,-r*y);
        uv.push(r,Number(air));
      }
      if(i<count){
        const k=first+i*2;
        index.push(k,k+1,k+2,k+2,k+1,k+3);
      }
    }
  }
  if(ringed)band(false,84);
  if(back&&!airless)band(true,96);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(index);
  return geo;
}

const surfaces:Record<Terrain,number>={agate:0,ocean:1,caldera:2,frost:3,ochre:4,jet:5,basalt:6};
const unusedImpacts=new Float32Array(impactCount*4);
// One stable spherical distribution per moon. Larger, older basins go
// first, with small impacts overlaid. W stores reciprocal chord radius.
function impactField(seed:number){
  const random=seededRandom(stableSeed(seed,"impacts"));
  const data=new Float32Array(impactCount*4);
  const longitude=random()*Math.PI*2;
  for(let i=0;i<impactCount;i++){
    const slot=(i*5+2)%impactCount;
    const y=2*(slot+.25+.50*random())/impactCount-1;
    const ring=Math.sqrt(1-y*y);
    const angle=longitude+slot*2.39996323+.83*(random()-.5);
    const radius=.077+.099*random()+(i<3?.19:0);
    data[4*i]=ring*Math.cos(angle);
    data[4*i+1]=y;
    data[4*i+2]=ring*Math.sin(angle);
    data[4*i+3]=1/radius;
  }
  return data;
}

type BodyStyle=Pick<VistaWorld,"beam"|"epoch"|"terrain"|"ringed"|"angularRadius"|"axialTilt"|"roll"|"ringOuter"|"spinRate"|"ringRate"|"profile">;
let template:THREE.BufferGeometry|undefined;
// Generate and facet the mesh once. Each scene owns its own GPU buffers,
// shared by the planets and their live silhouettes only within that scene.
function sharedGlobe(){
  if(!template){
    template=new THREE.IcosahedronGeometry(1,8);
    template.computeVertexNormals();
  }
  return new THREE.BufferGeometry().copy(template);
}
export function createVistaBody(direction:THREE.Vector3,sun:THREE.Vector3,tint:THREE.Color,seed:number,
  exposure:number,clock:THREE.IUniform<number>,airOnly=false,world?:BodyStyle,globe=sharedGlobe()):THREE.Group{
  const random=seededRandom(stableSeed(seed,"agate"));
  const ringed=world?.ringed??true;
  const airless=world?.terrain==="basalt";
  const outer=ringed?THREE.MathUtils.clamp(world?.ringOuter??1.94,1.50,1.94):1.94;
  const radius=250*Math.sin(world?.angularRadius??THREE.MathUtils.degToRad(7.4+2.1*random()));
  const tilt=world?.axialTilt??(.19+.36*random()),roll=world?.roll??((random()<.5?-1:1)*(.12+.81*random()));
  const centre=direction.clone().normalize();
  if(!centre.lengthSq())centre.set(0,0,-1);
  const up=Math.abs(centre.y)>.9999?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0);
  const body=new THREE.Group();
  body.name=(world?.terrain??"agate")+"-world";
  body.position.copy(centre).multiplyScalar(250);
  body.scale.setScalar(radius);
  body.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(),centre,up));
  body.rotateZ(roll);
  body.rotateX(tilt);
  const inverse=body.quaternion.clone().invert();
  const observer=body.position.clone().negate().applyQuaternion(inverse).divideScalar(radius);
  const sunward=sun.clone().normalize().applyQuaternion(inverse);
  const gap=1.49+.14*random();
  const ringProfile=new THREE.Vector4(.77/(outer-1.17),gap,.007+.024*random(),gap+(random()<.5?-.1:.1));
  const profile=world?.profile??planetProfile(seed,world?.terrain??"agate");
  // Reduce accumulated rotations in double precision. Rings shear by
  // local radius, so their phase at unit distance remains unwrapped.
  const epoch=world?.epoch??0,spin=world?.spinRate??.0037,ring=world?.ringRate??.008;
  const uniforms={
    airBasis:{value:new THREE.Vector3(Math.cos(tilt),-Math.sin(tilt),1/Math.sqrt(1-1/observer.lengthSq()))},
    framePhase:{value:new THREE.Vector2()},
    epochPhase:{value:new THREE.Vector3(epoch*spin%(2*Math.PI),epoch*profile.winds.y%(2*Math.PI),epoch*ring)},
    oceanShade:{value:new THREE.Vector4(0,0,0,0)},lunarShade:{value:new THREE.Vector4(0,0,0,0)},
    beltPole:{value:new THREE.Vector4(0,0,0,0)},externalProfile:{value:ringProfile},
    surfaceKind:{value:surfaces[world?.terrain??"agate"]},hasBelt:{value:ringed},
    lowColor:{value:profile.low},highColor:{value:profile.high},mineral:{value:profile.mineral},
    plates:{value:profile.plates},geology:{value:profile.geology},climate:{value:profile.climate},
    winds:{value:profile.winds},stormA:{value:profile.stormA},stormB:{value:profile.stormB},
    irradiance:{value:world?.beam?.clone()??new THREE.Color(1,1,1)},
    stellarSlope:{value:.00465},
    eclipseA:{value:new THREE.Vector4(0,0,0,0)},eclipseB:{value:new THREE.Vector4(0,0,0,0)},
    ringProfile:{value:ringProfile},impacts:{value:airless?impactField(seed):unusedImpacts},
    spinRate:{value:spin},ringRate:{value:ring},
    observer:{value:observer},sunward:{value:sunward},dye:{value:tint.clone()},
    variation:{value:new THREE.Vector3(random(),random(),random())},
    visibility:{value:THREE.MathUtils.clamp(exposure,0,1)},bodyClock:clock,
  };
  const make=(vertexShader:string,fragmentShader:string)=>new THREE.ShaderMaterial({
    vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false,toneMapped:false,
    blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,
  });
  const rings=ringed||!airless?make(ringVertex,ringFragment):null;
  if(rings&&ringed)rings.side=THREE.DoubleSide;
  function add(name:string,geometry:THREE.BufferGeometry,material:THREE.ShaderMaterial,order:number){
    const mesh=new THREE.Mesh(geometry,material);
    mesh.name=name;
    mesh.renderOrder=order;
    body.add(mesh);
  }
  // Between interstellar dust and terrestrial clouds. In sunlit fleet
  // views only the air pass remains and it takes the first slot.
  const offset=airOnly ? -1 : 0;
  if(rings)add(ringed?"far-dust-and-atmosphere":"atmosphere",
    ringGeometry(true,tilt,observer.length(),ringed,outer,airless),rings,-28.86+offset);
  add("mineral-globe",globe,make(globeVertex,globeFragment),-28.85+offset);
  if(rings&&ringed)add("near-dust",ringGeometry(false,tilt,observer.length(),true,outer,airless),rings,-28.84+offset);
  return body;
}

export function createVistaSystem(worlds:VistaWorld[],sun:THREE.Vector3,exposure:number,clock:THREE.IUniform<number>,airOnly:boolean){
  const globe=sharedGlobe();
  return worlds.map(w=>createVistaBody(w.direction,sun,w.dye,w.seed,exposure,clock,airOnly,w,globe));
}

// The colour canopy can be a reprojected image with no depth attachment.
// Reuse its exact facets on the live eye before the additive crystals.
// These meshes never write colour or displace nearer scene geometry.
export function createVistaOccluder(body:THREE.Group) {
  const mask=new THREE.Group();
  mask.name=body.name+"-eclipse";
  mask.position.copy(body.position);
  mask.quaternion.copy(body.quaternion);
  mask.scale.copy(body.scale);
  const settings={colorWrite:false,depthWrite:true,depthTest:true,toneMapped:false};
  const vertexShader=/* glsl */`
    varying vec2 lane;
    void main(){
      lane=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w*.99996;
    }
  `;
  const opaque=new THREE.ShaderMaterial({...settings,vertexShader,
    fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});
  const dust=body.getObjectByName("near-dust") as THREE.Mesh<THREE.BufferGeometry,THREE.ShaderMaterial>|undefined;
  const belt=dust ? new THREE.ShaderMaterial({...settings,vertexShader,alphaToCoverage:true,side:THREE.DoubleSide,
    uniforms:{ringProfile:dust.material.uniforms.ringProfile},
    fragmentShader:shared+/* glsl */`
      varying vec2 lane;
      void main(){
        // Exclude the atmospheric annulus and the empty lanes. The
        // fractional cover of ice filters the rays through its fine gaps.
        if(lane.y>.5)discard;
        float opacity=dust(lane.x);
        if(opacity<.075)discard;
        gl_FragColor=vec4(1.,1.,1.,opacity);
      }
    `}) : null;
  for(const part of body.children){
    if(!(part instanceof THREE.Mesh)||part.name==="atmosphere")continue;
    const solid=part.name==="mineral-globe";
    const mesh=new THREE.Mesh(part.geometry,solid?opaque:belt!);
    mesh.name=part.name+"-eclipse";
    mesh.renderOrder=solid?-28.4:-28.3;
    mask.add(mesh);
  }
  return mask;
}
