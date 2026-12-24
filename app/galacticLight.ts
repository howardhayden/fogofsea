import { Matrix3, Vector3 } from "three";
import { vistaDesign } from "./vistaDesign";
import { seededRandom } from "./viewModel";


/** The disc and local cloud distribution share an inertial frame.
 * Derive this once from the unfiltered chart. An observer changing altitude,
 * exposure, weather or palette must see the same distant landmarks. */
export function galacticFrame(chartSeed: number, skySeed?:number,skyRotation?:Matrix3) {
  const layout=seededRandom(chartSeed^0x73a9b451);
  const phase=layout()*2*Math.PI;
  const y=layout()*2-1, az=layout()*2*Math.PI;
  const axis=new Vector3(Math.cos(az)*Math.sqrt(1-y*y),y,Math.sin(az)*Math.sqrt(1-y*y));
  const sampleOffset=layout();
  const side = axis.x < 0 ? -1 : 1;
  const system=skySeed===undefined?null:vistaDesign(chartSeed,skySeed);
  const random=seededRandom(system?.seed??chartSeed);
  const roll=side*(system ? system.inclination : .34+.46*Math.abs(axis.y));
  const centre = new Vector3(side * (.080 + .075 * sampleOffset), .095 + .061 * Math.sin(phase), -1).normalize();
  if(system) centre.set(.72*(random()-.5),.033+.41*random(),-1).normalize();
  const pole = new Vector3(-Math.sin(roll), Math.cos(roll), 0);
  const along = new Vector3().crossVectors(centre, pole).normalize();
  pole.crossVectors(along, centre);
  // In disc space x is longitude's sine times cos(latitude), y is
  // sin(latitude) and -z points into the central bulge.
  const basis = new Matrix3().set(
    along.x, along.y, along.z, pole.x, pole.y, pole.z, -centre.x, -centre.y, -centre.z,
  );
  // A satellite above the opposite shoulder, outside the dense disc.
  const companion = new Vector3(-side * (.204 + .08 * sampleOffset), .17 + .039 * axis.z, -1).normalize();
  if(system){
    // Position it in disc coordinates. It stays out of the rift even
    // for a near-vertical disc or an observer looking down the pole.
    companion.copy(centre).addScaledVector(along,(random()<.5?-1:1)*(.15+.65*random()))
      .addScaledVector(pole,.22+.33*random()).normalize();
  }
  // Keep the satellite clear of the brightest dust even at shallow rolls.
  const separation = companion.dot(pole);
  if (separation < .20) companion.addScaledVector(pole, .20 - separation).normalize();
  const major = new Vector3(side, system ? Math.tan(Math.PI*(random()-.5)) : .33 + .28 * axis.z, 0);
  const minor = new Vector3().crossVectors(major, companion).normalize();
  major.crossVectors(companion, minor);
  const satellite = new Matrix3().set(
    major.x, major.y, major.z, minor.x, minor.y, minor.z, -companion.x, -companion.y, -companion.z,
  );
  if(skyRotation){
    const inverse=skyRotation.clone().transpose();
    basis.multiply(inverse);
    satellite.multiply(inverse);
  }
  return { basis, satellite, phase: system ? random() : .5 + .5 * axis.z };
}

export const galacticCoordinates = /* glsl */ `
  uniform mat3 galacticBasis;
  uniform mat3 companionBasis;
  uniform float discPhase;
  // At twilight only the brightest structures survive. Clouds and the
  // atmosphere in the ordinary Sky still control line-of-sight visibility.
  float spaceExposure(float chart) {
    return dot(hour,vec4(.36,.14,.44,1.))*chart + (1.-chart)*hour.w*.82;
  }
`;

export const galacticLight = galacticCoordinates + /* glsl */ `
  uniform vec4 orbitShape;
  uniform vec3 companionProfile;
  // A tangent-plane projection of a companion outside the local disc.
  // The major scale is at most .255, and the taper reaches zero by
  // 1.36 radii, so the outer cone can be rejected before deprojection.
  vec3 satelliteLight(vec3 v,float level) {
    if(v.z>-.943)return vec3(0.);
    vec2 p=v.xy*orbitShape.xy/(-v.z);
    float r=length(p);
    if(r>1.36)return vec3(0.);
    float kind=companionProfile.x;
    float bar=companionProfile.y;
    float path=companionProfile.z;
    float taper=1.-smoothstep(.68,1.36,r);
    float nucleus=2.75*exp(-13.*r)+4.85*exp(-51.*r);
    vec3 old=gasCore*nucleus;
    float disc=exp(-2.95*r);
    vec3 dust=textureLod(skyBrush,vec2(discPhase,.5)+.31*p,level+.34).rgb;
    float cloud=dust.r-dust.b;
    if(kind<.5){
      // Gas-poor spheroid. A soft outer envelope of old stars replaces
      // the young disc, with a steep central rise and cooler outskirts.
      vec3 halo=mix(gasCore,gasWarm,smoothstep(.06,.85,r));
      return taper*(old+halo*exp(-5.2*sqrt(r))*(5.8+.83*cloud));
    }
    vec3 knots=textureLod(skyBrush,vec2(.16+discPhase,.5)+p*vec2(1.13,.36),level+.42).rgb;
    float grain=knots.g-knots.b;
    float crack=.14*cloud+.064*grain;
    if(kind<1.5){
      // A flattened disc seen along its plane. The near dust hides the
      // waist, leaving a warm bulge above and below a fine dark lane.
      float h=abs(p.y+crack);
      float lane=(1.56+dust.r)*exp(-6.4*h);
      vec3 sheet=mix(gasBlue,gasCore,dust.b)*disc*(.71+knots.g);
      return taper*path*(old*.57+sheet)*exp(-vec3(1.4,2.2,3.4)*lane);
    }
    float ridge;
    float lane;
    if(kind<2.5){
      // Star formation concentrated in an outer resonance ring.
      float orbit=r+crack-(.41+.29*discPhase);
      ridge=exp(-14.*abs(orbit));
      lane=exp(-21.*abs(orbit+.083));
    }else{
      // The winding starts at either end of a stellar bar, or just
      // outside the nucleus in an ordinary two- to four-arm spiral.
      float angle=atan(p.y,p.x+1.e-7);
      float twist=orbitShape.z*log(1.+6.4*max(0.,r-bar));
      float phase=orbitShape.w*angle-twist+5.3*crack;
      if(bar>0.) {
        old+=gasCore*1.64*exp(-21.*abs(p.y))*(1.-smoothstep(.72*bar,bar,abs(p.x)));
      }else phase+=discPhase*6.2831853;
      float start=smoothstep(.55*bar,bar+.071,r);
      ridge=smoothstep(-.15,.98,cos(phase))*start;
      lane=smoothstep(.62,1.,cos(phase+.92))*start;
    }
    float clusters=ridge*(.66+1.28*knots.g+.48*cloud);
    vec3 young=mix(gasBlue,gasCool,dust.r);
    vec3 nebula=gasWarm*clusters*smoothstep(.29,.91,knots.b+.66*grain);
    vec3 arms=disc*(young*(.36+1.91*clusters)+nebula*2.21);
    vec3 extinction=exp(-vec3(.45,.71,1.15)*path*lane*(.61+dust.b));
    return taper*(old+arms*path)*extinction;
  }

  uniform highp sampler2D discColumns;
  uniform float discHeight;

  // The map stores integrated old starlight, young starlight, dust optical
  // depth and the distance moment along each longitude. Reconstruct the
  // vertical profile on the actual ray. Each cloud's angular width follows
  // from its distance. No rigid screens or time offset in galactic space.
  vec3 discLight(vec3 behind,vec3 d,vec4 flux,float level){
    float lon=atan(d.x,-d.z)*.159154943;
    float secant=inversesqrt(max(.0001,1.-d.y*d.y));
    float slope=d.y*secant/discHeight;
    vec2 p=vec2(lon+discPhase,d.y*skyRelief.x);
    vec3 wash=textureLod(skyBrush,vec2(p.x,.5+.49*p.y),level+.84).rgb;
    vec2 shear=vec2(wash.b-wash.r,wash.g-wash.b);
    vec2 edge=vec2(7.*p.x+.15*p.y,.5+1.23*p.y)+.031*shear;
    vec3 plume=textureLod(skyBrush,edge,level+.42).rgb;
    vec2 fine=vec2(15.*p.x-.38*p.y,.5+1.91*p.y)+.016*(plume.rg-plume.gb);
    float grain=textureLod(skyLight,fine,level+.2).r-textureLod(skyLight,fine,level+3.5).r;
    float shock=plume.b-plume.g+.45*grain;
    float drift=.77*shear.x-.48*shear.y+.35*shock;
    // Stars and molecular gas occupy different scale heights. The
    // bulge is on the far side of the two foreground shells.
    float bulge=max(0.,-d.z)*exp(-8.4*length(vec2(d.x,1.38*d.y)));
    vec3 core=gasCore*bulge*(3.6+2.4*bulge);
    vec3 old=mix(gasBlue,gasCore,.35+.28*max(0.,-d.z));
    vec3 light=behind;
    for(int i=3;i>=0;i--){
      if(i==1) light+=core;
      float layer=float(i);
      vec4 path=textureLod(discColumns,vec2(lon,(layer+.5)*.25),0.);
      // Integral longitude winding keeps the anti-centre continuous.
      vec2 uv=vec2((2.+layer)*p.x+.157*layer,.5+(.48+.22*layer)*p.y);
      vec3 cloud=textureLod(skyBrush,uv+.058*shear,level+.52).rgb;
      float h=slope*path.a;
      float z=h-drift-1.25*(cloud.g-cloud.r)-.19*grain;
      float thick=exp(-.53*abs(h));
      float thin=exp(-1.37*abs(z));
      float compression=clamp(.69+1.69*cloud.b+.67*shock+.75*grain,.12,2.95);
      float gas=thin*compression;
      float uvLight=path.g*(.36+1.41*cloud.r+.71*plume.r);
      // Dust reddens everything behind it. Half the column lies
      // between the observer and sources embedded in this shell.
      float tau=path.b*secant*gas;
      vec3 halfPath=exp(-vec3(.51,.82,1.18)*tau);
      vec3 population=.36*path.r*old*thick+.74*uvLight*gasBlue*sqrt(thin);
      // Photons scatter from grains. Recombination grows quadratically
      // with gas density until the incident ionizing flux runs out.
      float recombination=min(gas*gas,uvLight*1.9);
      float hot=smoothstep(.16,.91,cloud.r+.34*shock+.31*flux.g);
      vec3 lines=mix(gasCool,gasWarm,hot);
      vec3 ion=lines*(1.35*recombination*path.b);
      vec3 reflection=gasCool*(.36*uvLight*gas);
      vec3 source=population+ion+reflection;
      light=halfPath*(light*halfPath+secant*source);
    }
    // Compress the brightest knots together to preserve their hue.
    float peak=max(light.r,max(light.g,light.b));
    return light/(1.+.22*max(0.,peak-1.));
  }

  vec3 deepSky(vec3 base, vec3 ray, vec4 flux, float level) {
    float exposure=spaceExposure(step(.99,nightPaintExposure));
    if(exposure<=0.)return base;
    vec3 d=galacticBasis*ray;
    // The companion is outside the disc and seen through its dust.
    // Scattered terrestrial light remains in front of both.
    vec3 distant=satelliteLight(companionBasis*ray,level);
    float plane=1.-smoothstep(.27,.63,abs(d.y)*skyRelief.x);
    if(plane>0.)distant=mix(distant,discLight(distant,d,flux,level),plane);
    vec3 air=deepInk+base*(.41+.19*flux.r);
    return mix(base,air+distant,exposure);
  }
`;
