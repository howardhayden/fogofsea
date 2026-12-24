// One background pass. Sky brush is a repeating longitude of translucent
// pigments. Broad mips carry the large shapes. The smaller deposits break
// up the lit and shaded faces along the direction of the wind.
export const veilSky = /* glsl */ `
  vec4 veilBank(vec2 uv, float lift, float age, vec3 base, vec3 face, vec3 sun) {
    // Displace all scales together so that thin edges and the
    // broad structure bend around the same rising current.
    vec3 bend = textureLod(skyBrush, vec2(uv.x+.092,.48+.41*uv.y), 5.78).rgb;
    uv.y -= .089 * (bend.g - .34) + .033 * (bend.b - .26);
    vec3 swell = textureLod(skyBrush, vec2(uv.x, .5 + .29 * uv.y), 5.3).rgb;
    float crest = .069 * (swell.r - .53) + .062 * (swell.g - .34) + .043 * (swell.b - .31);
    // Each remaining atlas channel lies in [0,1], so the remaining
    // contribution to d is inside [-.057,.082] and thick never exceeds
    // .397. Both bounds leave margin beyond the smoothstep endpoints.
    float distance = crest - uv.y;
    if(distance < -.097 || distance > .35) return vec4(0.);
    vec2 plane = vec2(uv.x + .28 * uv.y, .5 + 1.67 * uv.y);
    plane.y += .099 * (swell.b - swell.g);
    vec3 mass = textureLod(skyBrush, plane, 3.45).rgb;
    // The last three samples can shift the contour by [-.01305,.04195]
    // and add at most .097 thickness. The shape is exactly zero beyond
    // either smoothstep. Leave slack for the working precision here.
    float contour=distance+.061*(mass.r-.58)+.022*(mass.g-.38);
    float body=.17*mass.b+.13*mass.r;
    if(contour < -.057 || contour > .72*body+.091)return vec4(0.);
    vec2 jet = vec2(2. * plane.x - .011 * age, .5 + 4.7 * uv.y + .15 * (swell.r - .53));
    vec3 feather = textureLod(skyBrush, jet, 1.88).rgb;
    vec3 trail = textureLod(skyBrush, vec2(plane.x+.31, .44 + 3.65*uv.y),2.56).rgb;
    vec3 fine = textureLod(skyBrush, vec2(3.*plane.x+.47, .5+8.25*uv.y+.13*(swell.b-.3)),1.68).rgb;
    float d = crest + .061*(mass.r-.58) + .022*(mass.g-.38)+.029*(feather.r-.45)+.014*trail.g+.012*fine.b - uv.y;
    float thick = .17*mass.b+.13*mass.r+.04*trail.r+.057*feather.g;
    float shape = (.61*smoothstep(-.014,.009,d)+.39*smoothstep(-.0025,.005,d)) * (1. - smoothstep(thick*.11,thick*.72+.006,d));
    if(shape<=0.) return vec4(0.);
    float light = .36*mass.b + .32*swell.g + .45*feather.r + .37*trail.g+.22*fine.b - 5.3*d + .14*lift;
    // Light catches only the exposed tops. Thin pockets stay translucent.
    shape *= .24 + .74 * smoothstep(.31,.71,.52*mass.r+.32*swell.g + .31*trail.b+.27*feather.g);
    vec3 c = mix(base,face,.086 + .42*smoothstep(-.31,.78,light)+.29*smoothstep(.29,.37,light)+.15*smoothstep(.54,.56,light));
    c = mix(c,sun,.28*smoothstep(.57,.69,light) + .41*smoothstep(.81,.89,light) + .2*smoothstep(1.,1.04,light));
    c += mix(base,face,mass.g) * (.27 + .35*feather.b);
    c *= .62 + .31*mass.r + .19*trail.r + .15*fine.r;
    return vec4(c, shape);
  }
  vec3 atmosphere(vec2 p, vec3 look) {
    float chart = step(.99,nightPaintExposure);
    float polar = 1. - step(.5,nightPaintExposure);
    float speed = length(skyWind);
    vec2 flow = skyWind / max(speed,.0001);
    float age = .019*skySwell.y+.009*skySwell.w;
    vec2 east = vec2(-look.z,look.x);
    float lon = p.x + skyShift;
    float alt = p.y - .5 - .143 * (1. - chart);
    float move = dot(cameraPosition.xz,east) * .00081;
    float slip = dot(flow,east);
    float up = dot(flow,look.xz);
    vec2 shift = vec2(move - .036 * age * (.82 * flow.x + .36 * flow.y), -.0011 * cameraPosition.y);
    float wind = .16*skySwell.x;
    vec2 drift = vec2(.011 * slip * sin(wind), .013 * up * cos(.21*skySwell.z+.5));
    vec2 upper = vec2(lon + .14 * alt, .5 + alt) + shift * .54 + drift;
    vec3 haze = textureLod(skyBrush,upper,3.41).rgb;
    vec3 mist = textureLod(skyBrush,vec2(upper.x-.017*age,.5+1.4*alt),1.84).rgb;
    float stars = textureLod(skyDensity,p,2.26).r;
    float light = .50 * haze.g + .43 * haze.b + .22 * mist.r + .16 * stars;
    // The colour temperature cools overhead. The lower atmosphere
    // carries the luminous colour of the scene even in cloud breaks.
    float dusk = 1. - smoothstep(-.19,.13,alt);
    // Carry a second, dilute wash across the entire hemisphere.
    // Let traces of the first colours show through in the light areas.
    vec3 zenith = vec3(.019,.047,.13) + skyInk*.32 + skyGlaze*.09;
    vec3 air = zenith + (skyFoil*.143 + skyGlaze*.076) * dusk;
    air += skyAccent * .104 * smoothstep(.49,1.,dusk);
    vec3 wet = textureLod(skyBrush,vec2(upper.x+.71,.5+.52*alt+.12*haze.b),2.37).rgb;
    vec3 dry = textureLod(skyBrush,vec2(upper.x*2.-.058*age,.49+.63*alt+.091*wet.g),.86).rgb;
    float soak = .38*wet.g+.47*wet.b+.29*dry.r+.28*mist.g;
    vec3 tint = mix(skyAccent,skyFoil,smoothstep(.14,.85,wet.g+.31*dry.b));
    vec3 sky = mix(air, tint*.41 + air*.54,.48*smoothstep(.19,.62,soak) +.26*smoothstep(.67,.74,soak));
    sky = mix(sky,mix(skyWash,skyFoil,haze.b)*.51+air*.42,.46*smoothstep(.14,.61,light));
    sky += mix(skyWash,skyGold,wet.b)*(.056*dry.b+.067*mist.r+.04*stars);
    sky *= .81 + .16*dry.r+.14*wet.r+.09*dry.g;
    // High, wind-combed cloudlets spill away from the rising masses.
    // The fine edges rise out of phase with the nearer banks.
    float eddy = .076 * (haze.b - haze.g) + .029 * (mist.r - .53);
    vec2 wisp = vec2(upper.x + .352 - .012 * age, .48 + 2.07 * (alt - .072) + eddy);
    vec3 w = textureLod(skyBrush,wisp,2.8).rgb;
    vec3 thin = textureLod(skyBrush,vec2(2.*wisp.x+.2,.5+2.58*(wisp.y-.5)),1.31).rgb;
    float curl = .57 * w.g + .51 * w.r + .31 * thin.b + .27 * thin.r;
    vec3 pearl = mix(skyWash,skyAccent,smoothstep(.1,.76,w.b));
    sky = mix(sky, pearl*.52+air*.37, .25*smoothstep(.39,.86,curl) + .25*smoothstep(.89,1.12,curl));
    sky = mix(sky,mix(pearl,skyGold,.38),.23 * smoothstep(1.21,1.45,curl));
    float lift = .5 + .43 * dot(look,skySun);
    vec2 farUV = vec2(lon + .343, alt + .028) + shift * (1.45-.6*(skyRelief.z-1.)) + drift;
    vec2 nearUV = vec2(lon + .721,alt + .028+.049*skyRelief.y) + shift * (2.41*skyRelief.z) + drift * (1.44*skyRelief.y);
    vec4 farCloud = veilBank(farUV,lift,age,skyInk * .32, skyGlaze * .31, mix(skyWash,skyGold,.16) * .91);
    vec4 nearCloud = veilBank(nearUV,lift,age,air,mix(skyFoil,skyInk,.39) * .32,mix(skyWash,skyGold,.78) * .86);
    sky = mix(sky,farCloud.rgb + sky*.38,.78 * farCloud.a);
    sky = mix(sky,nearCloud.rgb + sky*.29,.89 * nearCloud.a);
    return mix(air,sky,(1.-smoothstep(.79,.994,abs(look.y))) * (1.-.54*polar));
  }
`;
