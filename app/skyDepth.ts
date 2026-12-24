// A short integration through a wind-sheared layer. The same moving medium
// both emits and absorbs light. No camera-space masks or history buffers.
export const depthSky = /* glsl */ `
  vec3 atmosphere(vec2 p,vec3 look) {
    float chart = step(.99,nightPaintExposure);
    float polar = 1.-step(.5,nightPaintExposure);
    float speed = length(skyWind);
    vec2 wind = speed>.00001 ? skyWind/speed : vec2(.97,.24);
    vec2 right = vec2(-wind.y,wind.x);
    vec2 heading = vec2(dot(look.xz,wind),dot(look.xz,right));
    float advance = .0018*skySwell.y + .0011*skySwell.w;
    float phase = .11*skySwell.x+.054*skySwell.z;
    // Only the longitude coordinate wraps. An integer winding and explicit mip
    // levels avoid a spurious gradient across the south meridian.
    float cap = smoothstep(.015,.16,1.-abs(look.y));
    float bearing = 6.2831853*skyShift;
    float height = look.y*(.59-.047*chart)-.103+.039*chart;
    float yaw = cos(2.*bearing+.16);
    float tilt = dot(look.xz,vec2(.071*yaw,.023))+.024*look.x*sin(phase*.61+bearing);
    vec2 base = vec2(p.x+skyShift+(.005+.011*yaw)*look.y,.488+height+tilt);
    float wide = textureLod(skyDensity,p,2.32).r;
    vec2 bend = vec2(sin(4.3*look.y-2.*look.x+phase),
                     cos(3.6*look.x+2.9*look.z-.81*phase+bearing));
    vec2 broad = base + .011*bend-vec2(advance*.77,0.);
    vec3 stream = textureLod(skyBrush,broad,4.23).rgb;
    vec2 roll = vec2(stream.g-stream.b,stream.r-.5);
    vec2 axis = skyRelief.y*(vec2(.045,-.087) + vec2(-.03,.041)*heading);
    // A bounded phase difference allows shearing while keeping all four
    // slices in the same bank, including on long voyages.
    float shear = skyRelief.z*(.0038*skySwell.w+.0013*skySwell.z);
    float scatter = .5+.5*sin(3.7*look.x-4.7*look.y+1.7*stream.g+phase*.83);
    float back = .5+.5*cos(6.6*look.x+3.1*look.z+phase*.64-bearing);
    // Twilight lies behind the ice. The colour of the long
    // atmospheric path varies with both elevation and the sunward bearing.
    // Low vapour carries the sunset glow. A separate projected field keeps
    // the poles luminous where the angular layers converge.
    vec2 zenithUV = vec2(.39+skyShift,.50) + look.xz*vec2(.168,.137);
    vec2 vaporUV = vec2(base.x+.14, .53+(height+.19*chart)*.81+.04*look.x);
    vec3 vaporAir = textureLod(skyBrush,vaporUV+.012*bend-vec2(advance*.36,0.),1.68).rgb;
    vec3 poleAir = textureLod(skyBrush,zenithUV-vec2(advance*.58,0.),2.32).rgb;
    vec3 lowBank = mix(poleAir,vaporAir,cap);
    float granulation = dot(lowBank,vec3(.49,.19,.32));
    float altitude = look.y + .246*chart + .117*(granulation-.52);
    float sunwardSky = smoothstep(-.89,.94,dot(look,skySun)+.12*sin(phase*.42)
      +.38*(lowBank.g-lowBank.b)+.21*sin(bearing));
    float path = abs(altitude);
    vec3 zenith = vec3(.037,.055,.186)+.116*skyInk+.13*skyGlaze*granulation;
    vec3 violet = mix(vec3(.033,.085,.235),vec3(.102,.053,.203),sunwardSky);
    vec3 lower = mix(vec3(.103,.239,.334),vec3(.38,.125,.214),sunwardSky);
    vec3 opal = mix(vec3(.26,.394,.517),vec3(.88,.367,.143),sunwardSky);
    vec3 glaze = mix(skyGlaze,skyWash,.45+.41*(lowBank.g-lowBank.b));
    vec3 stain = mix(glaze,skyAccent,smoothstep(.15,.9,lowBank.b));
    lower = mix(lower,stain,.25*granulation);
    opal = mix(opal,skyGold,.24+.28*(lowBank.r-.5));
    violet += stain*(.035+.12*granulation);
    zenith += (1.-cap)*(.19*stain+.09*skyFoil)*granulation;
    vec3 night = mix(zenith,violet,1.-smoothstep(.13,.58,path));
    night = mix(night,lower,1.-smoothstep(.018,.296,path));
    night = mix(night,opal,1.-smoothstep(.0,.124,path));
    night += .036*skyWash*exp(-8.*path)+cap*skyInk*(.028*stream.r+.026*wide);
    night *= (.72+.28*smoothstep(-.26,.02,altitude))*(.80+.44*granulation);
    night += .085*skyGold*smoothstep(.51,.91,granulation)*(1.-smoothstep(.0,.31,path));
    // Neither the pole nor the underside of the bank receives any
    // radiance from the four slices once the mass term reaches zero.
    float mass = cap*smoothstep(-.12,.28,altitude);
    if (mass<=0.) return night;
    vec3 radiance = vec3(0.);
    float through = 1.;
    // Four equally spaced depths. The near air flexes faster
    // and sees greater parallax. The second, coarser tap measures how much of
    // the high light reaches that section of the bank.
    for(int i=0;i<4;i++) {
      float d = float(i)/3.;
      float nearAir = 1.-d;
      vec2 q = base + axis*(d-.5) + roll*vec2(.005,-.012);
      q += .015*bend*(.9-d*1.8) + .00024*skyRelief.y*cameraPosition.xz*nearAir;
      q.x -= advance*.77 + shear*(.55-d);
      q.y += .018*(heading.x + .6*heading.y)*sin(phase+3.1*d);
      vec3 bank = textureLod(skyBrush,q,.72+1.38*d).rgb;
      float vapor = dot(bank,vec3(.43,.32,.31));
      float thick = smoothstep(.323,.77,vapor+.072*wide-.056*nearAir);
      // A clear slice adds exactly zero radiance and transmits all light.
      // Only sample the upper bank and light the pigment in occupied air.
      if (thick<=0.) continue;
      vec3 upper = textureLod(skyBrush,q+vec2(.008,.025),3.21+d).rgb;
      float aperture = smoothstep(.23,.73,vapor+.27*(bank.r-upper.r));
      float sunward = clamp(.38+.6*(vapor-dot(upper,vec3(.45,.41,.37)))+.34*scatter,.0,1.);
      float warm = smoothstep(-.32,.36,bank.g-bank.b+.28*back-.17+.27*(bank.r-upper.r));
      vec3 prism = mix(skyFoil,skyWash,warm);
      prism = mix(skyGlaze,prism,.38+.55*aperture);
      prism = mix(prism,skyAccent,.78*smoothstep(.44,.94,back*.57+bank.b*.39+d*.15));
      float pearl = smoothstep(.67,1.,.39*sunward+.32*vapor+.2*bank.g+.19*back);
      prism = mix(prism,skyGold,.8*pearl);
      float absorption = thick*(.47+.26*nearAir)*skyRelief.z;
      vec3 light = prism*(.026+.41*sunward*sunward+.08*d);
      light += vec3(.99,.91,1.)*(.18*pearl+.065*smoothstep(.71,.97,vapor));
      radiance += through*absorption*light;
      through *= 1.-absorption;
    }
    float peak = max(.001,max(radiance.r,max(radiance.g,radiance.b)));
    radiance *= 1.14 + .38*radiance/peak;
    vec3 sky = night*(1.-.51*mass*(1.-through));
    return sky + mass*(radiance*(1.-.54*polar)+.048*skyGlaze*wide);
  }
`;
