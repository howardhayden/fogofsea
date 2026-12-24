import * as THREE from "three";
import { crystalCoatGLSL } from "./crystalCoat";
import { vistaFor, vistaLightGLSL } from "./vistaLight";

// Store a small finish index above the 24 bits of sRGB pigment. The separate
// vertex attribute stays local to this material; halo proxies see plain RGB.
export const paint = {
  bridgeGlass: 0x1184256,
  lamp: 0x2ffd285,
  topside: 0x3000000,
  deck: 0x4000000,
  submerged: 0x5000000,
  canopy: 0x61b4254,
  stripe: 0x7e5b362,
  vent: 0x8304855,
  cabin: 0x9000000,
  crate: 0xa000000,
  bunting: 0xb000000,
  airframe: 0xc000000,
  wing: 0xd000000,
  turbine: 0xe000000,
  fan: 0xf000000,
  airGlass: 0x1015334a,
  inlet: 0x1115242b,
  surveyWing: 0x12000000,
  landingPad: 0x13314b51,
  spar: 0x14617a83,
};

export type VesselShape = { length: number; beam: number; deckY: number; bridgeX: number; bridgeZ: number; id: number };

// Local-space paint coordinates never scroll when the fleet turns. The thin
// stencils and seams fade before they alias at formation viewing distances.
const methods = /* glsl */ `
  varying vec4 paintPoint;
  varying vec3 curveView;
  uniform vec3 hullPlan, bridge;
  uniform float marineNight, marineTime;
  uniform vec3 marineSky;

  float seam(float x, float halfWidth, float footprint) {
    float aa = max(0.001, footprint * 0.55);
    return (1.0-smoothstep(halfWidth-aa, halfWidth+aa, abs(fract(x+0.5)-0.5)))
      * (1.0-smoothstep(0.32,0.92,footprint));
  }
  float stroke(float d, float r, float aa) {
    return 1.0-smoothstep(r-aa, r+aa+0.0001, abs(d));
  }
  float hashCoat(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.113,.109,.117));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float hullGrain(vec2 p) {
    vec2 o=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hashCoat(o),hashCoat(o+vec2(1.,0.)),f.x),
               mix(hashCoat(o+vec2(0.,1.)),hashCoat(o+vec2(1.,1.)),f.x),f.y);
  }
  // Beyond a pigment's sampling limit use the mean of the wash. The
  // branch stays coherent over broad plates, especially on small ships.
  float filteredGrain(vec2 uv, float coverage) {
    if (coverage<=0.) return .5;
    return mix(.5,hullGrain(uv),coverage);
  }
  #ifdef MARINE_SHIP
  // Treat a flight deck, a bridge roof and a narrow launch platform at
  // their own design scales. A brushed stroke is a few cm across on each.
  float metersPerUnit() {
    float metres = bridge.z==18. ? 310. : bridge.z==24. ? 252. : bridge.z==52. ? 226. :
      bridge.z==65. ? 121. : bridge.z==73. ? 115. : bridge.z==41. ? 167. : 148.;
    return metres/hullPlan.x;
  }
  float footDistance(vec2 uv, vec2 halfExtent) {
    return length(max(abs(uv)-halfExtent,vec2(0.)));
  }
  // Soft local contact at the bases of fittings that share the hull draw.
  float foundationShade(vec3 p, float scale) {
    bool flightDeck = bridge.z==18. || bridge.z==24.;
    float h = hullPlan.z + (flightDeck ? .096 : bridge.z==52. ? .185 : 0.);
    vec2 q = p.xz-bridge.xy;
    float roomWidth = flightDeck ? .145 : bridge.z==52. ? .2625 : .2075;
    float proximity=1.;
    if (abs(p.y-h-.315)<.003) {
      vec2 mastHalf=bridge.z==73. || bridge.z==41. ? vec2(.1485,.094) : vec2(.071,.05);
      proximity=footDistance(q+vec2(.044,0.),mastHalf);
      if (!flightDeck && bridge.z!=73.) proximity=min(proximity,footDistance(q-vec2(.166,0.),vec2(.041)));
    } else if (abs(p.y-h)<.009) {
      proximity=min(footDistance(q,vec2(flightDeck?.39:.415,roomWidth)),
        footDistance(q+vec2(.5,0.),vec2(.125,roomWidth*.78)));
    } else if (abs(p.y-h-.048)<.003 && !flightDeck && bridge.z!=52.) {
      proximity=footDistance(p.xz-vec2(.761,0.),vec2(.186,.12));
    }
    float d=proximity*scale;
    return .28*(1.-smoothstep(0.,.24,d))+.17*(1.-smoothstep(0.,1.15,d));
  }
  vec3 closeEnamel(vec3 base, vec3 env, vec3 p, vec3 dp, float upness, float light, float edge) {
    float metric=metersPerUnit();
    bool top=upness>.84;
    vec2 uv=(top ? p.xz : vec2(p.x+.73*p.z,p.y))*metric;
    vec2 pixel=(top ? dp.xz : vec2(dp.x+.73*dp.z,dp.y))*metric;
    float blur=max(pixel.x,pixel.y);
    // Overlapping strokes in three scales. Keep the fine pigment below
    // the aliasing threshold as the camera moves away from the sailor.
    float broad=hullGrain(uv*vec2(.62,1.43));
    float tooth=filteredGrain(uv*vec2(3.7,27.)+broad*1.7,1.-smoothstep(.015,.046,blur));
    float flecks=1.-smoothstep(.009,.033,blur);
    float grit=filteredGrain(uv*vec2(51.,78.),flecks);
    float strokeWear=(broad-.5)*.171+(tooth-.5)*.12+(grit-.5)*.135;
    vec3 umber=mix(vec3(1.,.51,.27),vec3(.47,.71,1.),marineNight);
    base*=1.+strokeWear;
    base+=umber*light*(.011+.03*broad*broad);
    // A thin film catches the reflected sky in patches along the brush.
    float film=smoothstep(.51,.81,.43*broad+.39*tooth+.18*grit);
    base+=env*(.009+film*(.035+.11*edge)+.058*smoothstep(.81,.96,grit));
    if (!top) {
      float shade=1.-smoothstep(.0,.48,abs(p.y-hullPlan.z)*metric);
      return base*(1.-.31*shade)+umber*(.013*light*shade);
    }

    // Unevenly phased plate ends let seams stop at different points along
    // the deck. Use a recessed edge, a narrow lit bevel and a few sockets.
    vec2 q=uv+vec2(.4,.48);
    float row=floor(q.y/1.38);
    float shift=hashCoat(vec2(row,bridge.z));
    q.x+=shift*3.62;
    vec2 panel=fract(q/vec2(3.62,1.38));
    vec2 toEdge=(min(panel,1.-panel))*vec2(3.62,1.38);
    float joint=min(toEdge.x,toEdge.y);
    float aa=.72*(toEdge.x<toEdge.y ? pixel.x : pixel.y)+.001;
    float hide=1.-smoothstep(.008,.031,aa);
    float bevel=stroke(joint-.014,.004,aa);
    float cut=1.-smoothstep(.002-aa,.006+aa,joint);
    float panelTint=hashCoat(floor(q/vec2(3.62,1.38)))-.5;
    base*=1.+.067*panelTint-hide*(cut*.51+.1*(1.-smoothstep(0.,.026,joint)));
    base+=(env*.095+umber*.031*light)*bevel*hide;

    vec2 bolt=toEdge-vec2(.085,.11);
    float radius=length(bolt);
    float fade=1.-smoothstep(.016,.049,blur);
    float rim=stroke(radius-.034,.004,blur*.52);
    float recess=1.-smoothstep(.021-blur*.55,.032+blur*.55,radius);
    float head=1.-smoothstep(.011-blur*.55,.019+blur*.55,length(bolt-vec2(.002,.003)));
    base*=1.-fade*(.68*recess+.16*(1.-smoothstep(.016,.062,radius)));
    base+=fade*(head*(env*.28+umber*.068*light)+rim*(env*.117+umber*.032*light));
    return base*(1.-foundationShade(p,metric));
  }
  #endif
  // Narrow, chamfered numerals. Each number is part of the individual
  // ship's livery and appears upright on both sides.
  float decalDigit(vec2 p, int number, float aa) {
    if (abs(p.x)>.42 || abs(p.y)>.67) return 0.;
    bool upper=p.y>0.;
    bool leftSide=p.x<0.;
    bool horizontal=abs(p.y)>.245?(upper?number!=1&&number!=4:number!=1&&number!=4&&number!=7)
                                     :number!=0&&number!=1&&number!=7;
    bool vertical=leftSide?(upper?number!=1&&number!=2&&number!=3&&number!=7:
                            number==0||number==2||number==6||number==8):
                            (upper?number!=5&&number!=6:number!=2);
    p=abs(p);
    float d=1.;
    if (horizontal) d=min(d,max(p.x-.19,abs(p.y-(p.y>.245?.443:0.))));
    if (vertical) d=min(d,max(abs(p.x-.218),abs(p.y-.222)-.17));
    return 1.-smoothstep(.055-aa,.056+aa,d);
  }
`;

// The local finish still supplies the sharp glints, swell and deck wear.
// Replace part of the broad fill with radiance from the corresponding
// compass bearing. Marine night already scales the synthetic fill below.
const skyReturn = /* glsl */ `
    vec3 incidentSky=vistaRadiance(vec3(east,abs(reflectedY),south))/light;
    float polish=1.-clamp(roughnessFactor,0.,1.);
    float share=(.31+.27*polish+.09*edge)*(.84+.16*detail);
    highSky=mix(highSky,incidentSky,share);
    horizon=mix(horizon,incidentSky,share*.78);
    // Below the horizon the reflected ray sees the ocean. The second
    // bounce is weaker and takes on the blue-green tint of the water.
    seaReturn+=incidentSky*vec3(.043,.074,.091)*(.72+.28*detail);
`;

const submergedSky = /* glsl */ `
    // Snell's window. Trace the ray emerging through the surface using
    // the water-to-air index ratio. Below the critical angle retain the
    // original underwater return. Filter the boundary at long range.
    float opening=smoothstep(.659,.76+softness,reflectedY);
    // Only trace the refracted ray where the sky can reach this fragment.
    // Both masks are smooth. Retain every partial sample at their edges.
    if (opening>0. && windowLight>0.) {
      vec2 tangentRay=1.333*vec2(east,south);
      float transmitted=1.-dot(tangentRay,tangentRay);
      vec3 airRay=normalize(vec3(tangentRay.x,sqrt(max(0.,transmitted)),tangentRay.y));
      vec3 skylight=vistaRadiance(airRay)*vec3(.21,.66,.86);
      aperture=mix(aperture,skylight/light,.43*opening);
    }
`;

// Body panels share a local pigment field in all instances. Reuse it for
// the metal mask, the wide specular return and the inner emission.
const layers = /* glsl */ `
  vec3 p=paintPoint.xyz;
  vec3 dp=fwidth(p);
  float finishKind=floor(paintPoint.w+.5);
  bool glazing=finishKind==1. || finishKind==6. || finishKind==16.;
  #if defined(MARINE_SHIP)
    bool plate=finishKind==3.;
    float weight=plate ? .92 : finishKind==9. ? .67 : 0.;
    float longitudinal=p.x/hullPlan.x;
    float cut=plate ? (p.y+.112)/(hullPlan.z+.09)-.43 : p.y*.43;
    cut+=longitudinal*(1.49*longitudinal-.28);
  #elif defined(MARINE_SUB)
    float weight=finishKind==5. ? 1. : .47;
    float cut=.28*p.x*p.x+.13*p.y-.075*p.x;
  #else
    float weight=finishKind==12. ? .94 : finishKind==13. || finishKind==18. ? .84 : .42;
    if(finishKind==17. || finishKind==15.) weight=0.;
    float cut=p.x*(.36*p.x+.13)+.63*abs(p.z)+.21*p.y-.083;
  #endif
  if(glazing) weight=.86;
  // Long tapered light marks run from the centre to the bow or wingtip.
  float arc=p.y+.065*abs(p.z)+p.x*(.066*p.x-.032);
  float arcWidth=dp.y+.066*dp.z+(.132*abs(p.x)+.032)*dp.x;
  float brush=1.-smoothstep(.002,.035+arcWidth,abs(arc-.074));
  #ifdef MARINE_SHIP
    if(!plate) brush*=.18;
  #endif
  brush*=1.-smoothstep(.02,.13,arcWidth);
  roughnessFactor=mix(roughnessFactor,.18+.28*brush,weight);
  if(glazing)roughnessFactor=.112;
`;

const coats = (probe:boolean) => /* glsl */ `
  // Reflect in view space. Projecting onto the world up axis avoids
  // normalizing three more vectors for every visible fragment.
  vec3 up=viewMatrix[1].xyz;
  float normalY=dot(normal,up);
  vec3 eye=geometryViewDir;
  float rangeSq=dot(vViewPosition,vViewPosition);
  float pixel=max(max(dp.x,dp.y),dp.z);
  // Keep a broad reflection as the sharp facets shrink. Local footprint
  // also accounts for the different scales of individual fleet members.
  float pullback=smoothstep(.6,10.,rangeSq)*smoothstep(.0009,.007,pixel);
  vec3 reflected=reflect(-eye,normal);
  #if NUM_DIR_LIGHTS > 0
    float keyLight=dot(directionalLights[0].direction,reflected);
  #else
    float keyLight=0.;
  #endif
  float reflectedY=dot(reflected,up);
  float grazing=1.-clamp(dot(normal,eye),0.,1.);
  float edge=grazing*grazing*grazing;
  float sky=clamp(.48+.48*normalY,0.,1.);
  float light=mix(1.,.31,marineNight);
  vec3 cool=mix(vec3(.68,.87,.99),vec3(.45,.68,1.),marineNight);
  // Project onto the same compass axes for every hull and instanced
  // aircraft. A moving bank of light stays in the sky through a turn.
  float east=dot(reflected,viewMatrix[0].xyz);
  float south=dot(reflected,viewMatrix[2].xyz);
  float footprint=min(.25,fwidth(reflectedY));
  float detail=1.-smoothstep(.028,.174,footprint);
  float softness=footprint+.037*pullback;
  #ifdef MARINE_SUB
    // The moving boundary of the refracted sky is reflected around the
    // shoulder. Keep a deep blue return on the underside of the hull.
    float swell=sin(east*7.+south*4.+marineTime*.82);
    float wavelet=sin(east*16.-south*8.+swell*1.8-marineTime*1.14);
    float windowY=reflectedY+detail*(.058*swell+.026*wavelet);
    float windowLight=smoothstep(.51-softness,.77+softness,windowY);
    float rimLight=stroke(windowY-.666,.055,.082+softness);
    // Inside the window the sea surface returns a cooler silver, with a
    // thin edge of turquoise. The wide lobe survives a long camera pull.
    vec3 aperture=mix(vec3(.36,.83,.96),marineSky,.21);${probe ? submergedSky : ""}
    float shimmer=.84+.16*swell;
    vec3 env=mix(vec3(.005,.047,.094),aperture*shimmer,windowLight);
    env+=vec3(.52,1.3,1.47)*rimLight*shimmer;
    env+=vec3(.032,.43,.52)*stroke(windowY-.36,.048,.14+softness)*(.56+.34*wavelet*detail);
    env*=light;
  #else
    // A low, warm horizon sits between the cooler open water and the
    // reflected cloud bank. The pale sun path continues below the horizon.
    vec3 horizon=mix(vec3(.85,.95,1.),marineSky,.5);
    vec3 highSky=mix(vec3(.041,.22,.56),marineSky,.42);
    vec3 seaReturn=mix(vec3(.013,.092,.173),marineSky,.055);${probe ? skyReturn : ""}
    vec3 skyPath=horizon;
    #if NUM_DIR_LIGHTS > 0
      vec3 sunAxis=directionalLights[0].direction;
      float sunY=dot(sunAxis,up);
      float solar=keyLight;
      float glow=clamp(solar,0.,1.);
      glow*=glow; glow*=glow; glow*=glow;
      float sunset=(1.-marineNight)*(1.-smoothstep(.03,.44,sunY));
      horizon=mix(horizon,vec3(1.,.43,.16),.91*sunset);
      vec3 sunColor=directionalLights[0].color;
      horizon+=sunColor*glow*.53;
      highSky+=sunColor*glow*glow*.31;
      float path=clamp(solar-2.*sunY*reflectedY,0.,1.);
      path*=path; path*=path;
      skyPath=mix(horizon+sunColor*(.58*path),vec3(.17,.94,.86),marineNight*.78);
      seaReturn+=sunColor*path*path*.26;
    #endif
    float wind=sin(5.2*east-3.7*south+.12*marineTime);
    float drift=sin(13.*east+8.*south+wind-.19*marineTime);
    float cloudY=reflectedY+.066*wind+.034*drift*detail;
    float cloud=stroke(cloudY-.36,.081,.11+softness);
    vec3 upper=mix(horizon,highSky,smoothstep(.032,.52,reflectedY)*(1.-.79*cloud));
    float surface=smoothstep(-.72,.0,reflectedY);
    // Light reflected from a swell is visible from above, even when the
    // mirror ray on a vertical plate points well below the horizon.
    float swellY=reflectedY+.063*wind+.032*drift*detail;
    float swell=stroke(swellY+.32,.064,.127+softness);
    seaReturn+=skyPath*(.155*surface*surface+.26*swell);
    vec3 env=mix(seaReturn,upper,smoothstep(-.069-softness,.027+softness,reflectedY))*light;
  #endif
  vec2 panelUV = vec2(p.x+.279*p.z,p.y+.757*p.z);
  vec2 panelFoot = dp.xy+dp.z*vec2(.279,.757);
  float scaleFade=1.-smoothstep(.001,.0035,max(panelFoot.x,panelFoot.y));
  #ifdef MARINE_SHIP
    float fineCoat=(1.-smoothstep(.042,.55,rangeSq))*(1.-smoothstep(.0011,.0042,pixel));
    scaleFade*=1.-fineCoat;
  #endif
  float fleck=scaleFade>0. ? scaleFade*(hashCoat(floor(panelUV*520.))-.5) : 0.;
  outgoingLight+=diffuseColor.rgb*cool*(.061+sky*.174)+env*(.033+.037*pullback+.33*edge);
  outgoingLight *= (1.+.081*fleck);

  // The glaze sits under the ship numbers, wing emblems and lamps.
  // Every body uses its own reflected direction in the common sky.
  float glaze=min(1.,weight*(1.+.18*pullback));
  float filterWidth=fwidth(reflectedY+.23*east-.14*south+cut);
  // Broad horizontal decks get the diffuse return, without spreading a
  // narrow spectral glint across their entire floor.
  if(glaze>0.)
    outgoingLight=crystalCoat(outgoingLight,env,vec3(east,reflectedY,south),grazing,
      brush,cut,filterWidth,light,glaze,keyLight);
  if (glazing) {
    float pane = (p.x+p.z)*15.0;
    float frame = finishKind==1. ? seam(pane,.067,(dp.x+dp.z)*15.) : 0.;
    float glint=stroke(reflectedY-.043,.029,.064+softness);
    vec3 glass=vec3(.002,.009,.022)+env*(.52+.43*edge+.18*glint+.125*pullback);
    glass+=cool*light*(.014+.29*glint+.028*detail*cos(75.*p.y+17.*p.z+8.*east));
    if(finishKind==1. && marineNight>0.) {
      float cabin=smoothstep(.16,.90,hashCoat(vec2(floor(pane),floor(p.y*12.))));
      glass+=vec3(1.,.47,.09)*marineNight*(.21+.74*cabin);
    }
    outgoingLight=mix(glass*.68+.44*outgoingLight,vec3(.32,.44,.48)*light,frame);
  }
  #ifdef MARINE_SHIP
  else if (finishKind==2.) {
    outgoingLight+=diffuseColor.rgb*vec3(1.,.83,.79)*(.21+.48*marineNight);
  } else if (finishKind==3.) {
    float station=p.x/hullPlan.x;
    float height=(p.y+.16)/(hullPlan.z+.16);
    float inset=p.y-hullPlan.z;
    float plates=seam(p.x*4.8,.012,dp.x*4.8);
    float lip=seam(p.x*4.8-.028,.009,dp.x*4.8);
    float portX=seam(p.x*9.1,.175,dp.x*9.1);
    float spacing=1.-smoothstep(.205,.263,abs(station));
    float ports=portX*stroke(inset+.07,.012,dp.y*.6)*spacing;
    float run=filteredGrain(vec2(p.x*44.+.85*height,p.y*3.),1.-smoothstep(.009,.027,dp.x));
    float stain=(run-.5)*(.076+.122*(1.-height));
    float patina=filteredGrain(vec2(p.x*18.,p.y*82.),1.-smoothstep(.005,.014,dp.y));
    float buildup=1.-smoothstep(-.125,-.056,p.y+.022*patina);
    float belt=stroke(inset+.026,.002,dp.y*.63);
    float runoff=smoothstep(.61,.86,run)*smoothstep(.2,.51,height);
    outgoingLight=mix(outgoingLight,vec3(.17,.065,.019)*light,.36*runoff);
    outgoingLight*=.63+.45*smoothstep(.06,.58,height)-.21*plates+.09*lip+stain-.3*buildup
      -.3*smoothstep(.77,1.,height)-.46*belt-.112*seam(p.y*13.,.014,dp.y*13.)+.057*patina;
    float aa=clamp(dp.x/hullPlan.x+dp.y*.11,.0008,.025);
    float swatch=station-.243-.045*(height-.4);
    float stripe=stroke(swatch,.011,aa);
    float keyline=stroke(swatch+.0175,.003,aa*.5);
    vec3 badge=mix(vec3(.96,.185,.026),vec3(1.,.94,.72),keyline);
    outgoingLight=mix(outgoingLight,badge*(.19*light+outgoingLight.g*1.78),max(stripe,keyline));
    vec2 numerals=vec2((station-.337)*hullPlan.x*sign(p.z),inset+.09)/.079;
    float numberAA=(dp.x+dp.y)*6.;
    if (numberAA<.27 && abs(numerals.x)<.78) {
      float number=max(decalDigit(numerals+vec2(.36,0.),int(bridge.z)/10,numberAA),
                       decalDigit(numerals-vec2(.36,0.),int(bridge.z)%10,numberAA));
      outgoingLight+=vec3(.59,.65,.62)*light*number*(1.-smoothstep(.096,.27,numberAA));
    }
    float windowTrim=stroke(inset+.07,.016,dp.y*.59)*seam(p.x*9.1,.198,dp.x*9.1)*spacing;
    float sill=stroke(inset+.085,.003,dp.y*.49)*seam(p.x*9.1,.201,dp.x*9.1)*spacing;
    float spill=stroke(inset+.065,.044,dp.y*.79)*seam(p.x*9.1,.376,dp.x*9.1)*spacing;
    outgoingLight*=1.-windowTrim*.62+sill*.73;
    outgoingLight=mix(outgoingLight,mix(vec3(.005,.013,.02),vec3(.98,.49,.14),marineNight),ports);
    outgoingLight+=vec3(.093,.039,.008)*spill*marineNight;
    float rivets=seam(p.x*4.8+.048,.019,dp.x*4.8)*seam(p.y*36.,.075,dp.y*36.);
    outgoingLight*=1.-.47*rivets;
    // Sunlit reflections creep along the wet lower plates and break up
    // against the bow. Faint at dusk, absent beneath the dark boot stripe.
    float ripple=sin(6.2*p.x-1.64*marineTime+sin(4.*p.z+marineTime));
    float pool=sin(24.*p.x+3.*ripple+2.4*marineTime)*.017;
    float crest=stroke(p.y+.091-.027*ripple-pool,.006,dp.y+.019);
    float sash=stroke(inset+.017,.003,dp.y*.56);
    // Grazing sky colour runs down the enamel and pools near the water.
    float wet=1.-smoothstep(.0,.75,height+.063*ripple);
    float wash=stroke(p.y+.043-.044*ripple-pool,.021,dp.y+.049);
    float skim=stroke(height-.47-.105*ripple-2.7*pool,.057,.14+dp.y*3.);
    // The grain appears only in these three pools of reflected water.
    // Avoid four noise hashes per dry fragment, including on tall bows.
    float glimmer=0.;
    if(crest+wash+skim>0.) {
      glimmer=.27+.73*filteredGrain(vec2(p.x*14.+.87*marineTime,p.y*64.),1.-smoothstep(.006,.019,dp.y));
    }
    float gleam=crest*glimmer;
    outgoingLight+=vec3(.115,.224,.236)*gleam*(1.-marineNight)*(.51+.46*ripple);
    outgoingLight+=vec3(.162,.186,.178)*sash*light;
    vec3 enamel=env*(.058+.13*wet+.06*pullback+.156*edge);
    vec3 waterLight=skyPath*light*((.11+.122*wet)*gleam+(.21*wash+.158*skim)*glimmer);
    outgoingLight+=(enamel+waterLight)*(1.-.86*windowTrim);
  } else if (finishKind==4.) {
    vec2 island=max(abs(p.xz-bridge.xy)-vec2(.40,.16),vec2(0.));
    float contact=1.-smoothstep(0.,.15,length(island));
    float panels=max(seam(p.x*3.4,.009,dp.x*3.4),seam(p.z*4.,.012,dp.z*4.));
    float rivets=seam(p.x*13.,.064,dp.x*13.)*seam(p.z*13.,.064,dp.z*13.);
    outgoingLight*= (1.-contact*(.66-.43*fineCoat))*(1.-(panels*.33+rivets*.53)*(1.-fineCoat)+.16*fleck);
    outgoingLight+=env*(.024+.047*edge+pullback*(.061+.107*edge))*(1.-contact*.8);
    outgoingLight+=vec3(.065,.24,.225)*light*(.14+edge*.41);
    // Skid marks, nonslip lanes and a pair of threshold chevrons.
    if (bridge.z==18. || bridge.z==24.) {
      float lane=abs(p.z+.205);
      float aa=max(dp.x,dp.z);
      vec2 wheel=vec2(p.x*.95,lane*76.);
      float rubber=stroke(lane-.112,.017,aa+.016)*filteredGrain(wheel,1.-smoothstep(.005,.018,dp.z));
      outgoingLight*=1.-.63*rubber;
      float chevron=stroke(abs(p.x)+.72*lane-1.616,.014,aa);
      outgoingLight=mix(outgoingLight,vec3(.85,.64,.31)*light,
        chevron*(1.-smoothstep(.176,.207,lane))*.85);
    }
  }
  #endif
  #ifdef MARINE_SUB
  else if (finishKind==5.) {
    // Streamlined panel seams, service access, dark upper walkways and a
    // graduated wet finish retain shape even in the deep-water fog.
    float arcWidth=length(dp.yz)*.71/(length(p.yz)+.004);
    float tile=.5, course=0., joint=0.;
    // The last visible meridian disappears at .92 / 2.56 radians per
    // pixel. Skip the angle, tile hash and staggered rows past that point.
    if (arcWidth<.36) {
      float meridian=atan(p.z,p.y+.0001);
      course=seam(meridian*2.56,.017,arcWidth*2.56);
      float coverage=1.-smoothstep(.28,.88,max(arcWidth*10.14,dp.x*17.));
      if (coverage>0.) tile=mix(.5,hashCoat(floor(vec2(meridian*10.14,p.x*17.))),coverage);
      float row=floor(meridian*3.82);
      float gap=seam(p.x*9.2+.5*mod(row,2.),.018,dp.x*9.2);
      float flank=seam(meridian*3.82,.013,arcWidth*3.82);
      joint=max(gap*(1.-smoothstep(.08,.24,arcWidth)),flank);
    }
    float seamX=seam(p.x*5.3,.014,dp.x*5.3);
    float belt=stroke(p.x-.78,.009,dp.x*.66);
    float rim=stroke(p.x-.798,.003,dp.x*.66);
    float inlet=seam(p.x*20.,.30,dp.x*20.)*stroke(p.y-.14,.009,dp.y*.5)*(1.-smoothstep(.51,.6,abs(p.x)));
    outgoingLight*=.98-.26*seamX-.166*course-.51*belt+.3*rim-.88*inlet+.055*tile;
    outgoingLight*=.47+.61*smoothstep(-.175,.05,p.y);
    outgoingLight+=vec3(.03,.058,.064)*sky*sky*sky+env*(.184+.087*pullback+.21*edge);
    outgoingLight*=1.-.22*joint;
    float taper=smoothstep(.77,.95,p.x);
    float crown=stroke(p.y-.026,.003,dp.y*.6);
    outgoingLight+=vec3(.08,.135,.125)*crown*(1.-taper);
    float lettering=stroke(p.y-.073,.016,dp.y*.67)*stroke(p.x+.468,.067,dp.x*.5);
    outgoingLight=mix(outgoingLight,vec3(.61,.74,.66)*light,
        lettering*seam(p.x*34.,.24,dp.x*34.)*.71);
  }
  #endif
  #ifdef MARINE_SHIP
  else if (finishKind==7.) {
    outgoingLight*=.42+.58*smoothstep(.01,.08,abs(fract((p.x+.62*p.z)*13.)-.5));
  } else if (finishKind==8.) {
    outgoingLight*=.35+.75*seam(p.y*60.,.18,dp.y*60.);
  } else if (finishKind==9.) {
    float inset=fract((p.y-hullPlan.z)*6.);
    float doors=seam((p.x+p.z)*5.,.145,(dp.x+dp.z)*5.);
    float opening=seam((p.x+p.z)*16.,.235,(dp.x+dp.z)*16.)*stroke(inset-.57,.089,dp.y*3.);
    outgoingLight*=.67+.42*smoothstep(.0,.61,inset)-.3*smoothstep(.72,1.,inset)-.2*doors;
    outgoingLight=mix(outgoingLight,mix(vec3(.01,.046,.067),vec3(.94,.46,.09),marineNight),opening);
  } else if (finishKind==19.) {
    // Paint the circular landing mark directly on its working surface.
    // A signed distance stays round and stable even in the watch camera.
    float center=bridge.z==52. ? -.71 : bridge.z==65. ? -1.40 : -.93;
    vec2 pad=abs(p.xz-vec2(center,0.));
    float aa=max(.0001,.55*max(dp.x,dp.z));
    float circle=stroke(length(pad)-.221,.011,aa);
    float bars=stroke(pad.y-.072,.0165,aa)*stroke(pad.x,.106,aa);
    float link=stroke(pad.x,.021,aa)*stroke(pad.y,.066,aa);
    vec3 paintLight=outgoingLight+vec3(.48,.49,.43)*light;
    outgoingLight=mix(outgoingLight,paintLight,max(circle,bars));
    outgoingLight=mix(outgoingLight,paintLight*vec3(1.08,.69,.21),link);
  } else if (finishKind==20.) {
    // The spar and its ivory end cap share corners. Only the upward
    // face takes the lighter coat, including while the ship is heeling.
    outgoingLight+=vec3(.44,.39,.33)*light*smoothstep(.68,.87,normalY);
  } else if (finishKind==10.) {
    float corrugation=seam((p.x+p.z)*34.,.204,(dp.x+dp.z)*34.);
    outgoingLight*=.56+.53*corrugation+.15*sky;
  }
  if (fineCoat>0. && finishKind!=1. && finishKind!=2. && finishKind!=11.) {
    outgoingLight=mix(outgoingLight,closeEnamel(outgoingLight,env,p,dp,normalY,light,edge),fineCoat);
  }
  #endif
  #ifdef MARINE_AIR
  else if (finishKind==12. || finishKind==13. || finishKind==18.) {
    float lengthwise=seam(panelUV.x*7.71,.013,panelFoot.x*7.71);
    float crosswise=seam(panelUV.y*10.,.013,panelFoot.y*10.);
    float rivet=seam(panelUV.y*41.,.073,panelFoot.y*41.)*seam(panelUV.x*7.71+.055,.037,panelFoot.x*7.71);
    outgoingLight*=1.-.29*max(lengthwise,crosswise)-.42*rivet;
    // Broad painted wing panels have a softer return than the polished nose.
    float lacquer=finishKind==12. ? .11 : .079;
    outgoingLight+=env*(lacquer+.14*edge+.11*pullback);
    if(finishKind==13. || finishKind==18.) {
      float span=abs(p.z);
      float aa=max(dp.x,dp.z)*.7;
      float sweep=.49*span+p.x;
      float hinge=stroke(sweep+.012,.0035,aa)*smoothstep(.27,.5,span);
      outgoingLight*=1.-.62*hinge;
      // Cream and copper compass badge on each outer wing panel.
      vec2 mark=vec2(p.x+(finishKind==18.?.074:.126),span-.484);
      float r=length(mark);
      float badge=1.-smoothstep(.064-aa,.065+aa,r);
      float inset=1.-smoothstep(.049-aa,.05+aa,r);
      float north=stroke(mark.y,.012,aa)*stroke(mark.x,.038,aa);
      vec3 emblem=mix(vec3(1.,.91,.7),vec3(.016,.068,.099),inset);
      emblem=mix(emblem,vec3(1.,.31,.033),north);
      outgoingLight=mix(outgoingLight,emblem*(.27*light+.9*outgoingLight.g),
        badge*(1.-smoothstep(.017,.046,aa)));
    }
  } else if (finishKind==14.) {
    outgoingLight*=.42+.71*seam((p.x+p.z)*79.,.27,(dp.x+dp.z)*79.);
  } else if(finishKind==17.) {
    vec2 hub=vec2(abs(p.z),p.y)-(p.x>0.?vec2(.352,-.068):vec2(.118,.007));
    float r=length(hub);
    float aa=max(dp.y,dp.z);
    // Dark spinning fan behind the metal intake lip. Fade the blades
    // before a distant camera can resolve them as a flickering point.
    float blade=aa<.015 ? sin(14.*atan(hub.y,hub.x+.00001)+11.*marineTime+65.*r) : 0.;
    float falloff=1.-smoothstep(.048,.057,r);
    float pin=1.-smoothstep(.012-aa,.013+aa,r);
    float fade=1.-smoothstep(.003,.015,aa);
    outgoingLight+=vec3(.24,.31,.35)*light*(pin+.24*falloff*(1.+blade*fade));
  }
  #endif
  #ifdef MARINE_SUB
  {
    // Keep the mean energy of moving caustics where a pixel integrates
    // several streaks, and skip the whole pattern on the underside.
    float ray=0.;
    if (normalY>0.) {
      float pattern=.106;
      float visibility=1.-smoothstep(.006,.035,pixel);
      if (visibility>0.) {
        vec2 q=p.xz+p.y*vec2(.4,.26);
        float bend=1.21*sin(16.*q.x+7.*q.y-.59*marineTime)+.44*sin(21.*q.y-.83*marineTime);
        float caustic=abs(sin(8.*q.x+13.*q.y+bend+.42*marineTime)+.49*cos(12.*q.x-10.*q.y));
        pattern=mix(pattern,1.-smoothstep(.0,.31,caustic),visibility);
      }
      ray=pow(normalY,1.32)*pattern;
    }
    outgoingLight+=diffuseColor.rgb*vec3(.08,.31,.37)*sky+vec3(.046,.197,.224)*ray*light;
    outgoingLight+=vec3(.015,.068,.084)*pow(sky,2.2)*edge;
  }
  #endif
  // Soft shoulder for the brightest sun returns. Keep seams, coloured
  // glass and enamel readable before the scene applies its normal fog.
  vec3 peak=max(vec3(0.),outgoingLight-.74);
  outgoingLight+=peak/(1.+3.85*peak)-peak;
`;

// Both visible paint and the glow occlusion pass must move the very same
// vertices. A depth-only pass needs no paint, lighting, or curve normals.
const motion = /* glsl */ `
        #ifdef MARINE_SHIP
        if (finishId == 11.) {
          float v=clamp((bridge.x-.044-position.x)*6.17,0.,1.);
          transformed.z+=v*(.024*sin(v*7.-marineTime*5.)+.014*sin(v*11.-marineTime*7.));
          transformed.y+=.007*v*sin(v*8.-marineTime*5.);
        }
        #elif defined(MARINE_AIR)
        if (finishId==15.) {
          float t=marineTime*18.;
          transformed.xy=vec2(-.974,.236)+mat2(cos(t),sin(t),-sin(t),cos(t))*(position.xy-vec2(-.974,.236));
        }
        #endif
`;
const depthPaint = new WeakMap<THREE.Material, () => THREE.MeshDepthMaterial>();
export function vesselGlowDepth(material: THREE.Material) {
  return depthPaint.get(material)?.();
}

/** Single opaque draw per rigid body, with filtered seams, refraction, a
 * silhouette pennant and tail fan motion all on the existing scene clock. */
export function finishVessel(material: THREE.MeshStandardMaterial, night: boolean, submerged: boolean, shape?: VesselShape) {
  const clock = { value: 0 };
  material.userData.causticClock = clock;
  // All liveries of a family share one program. Specialize only by
  // geometry so the driver never schedules deck stencils on a submarine.
  const family = submerged ? "SUB" : shape ? "SHIP" : "AIR";
  const bridge = { value: new THREE.Vector3(shape?.bridgeX ?? 0, shape?.bridgeZ ?? 0, shape?.id ?? 0) };
  function bindMotion(shader: THREE.WebGLProgramParametersWithUniforms) {
    Object.assign(shader.uniforms, {bridge, marineTime: clock});
    shader.defines = { ...shader.defines, ["MARINE_"+family]: 1 };
  }
  let depth: THREE.MeshDepthMaterial | undefined;
  depthPaint.set(material, () => {
    if (depth) return depth;
    depth = new THREE.MeshDepthMaterial({side:material.side, colorWrite:false});
    if (!submerged) {
      depth.customProgramCacheKey = () => "marine-glow-depth-" + family;
      depth.onBeforeCompile = shader => {
        bindMotion(shader);
        shader.vertexShader = "attribute float finishId; uniform vec3 bridge; uniform float marineTime;\n" +
          shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n" + motion);
      };
    }
    return depth;
  });
  material.addEventListener("dispose", () => {
    depth?.dispose();
    depth = undefined;
  });
  material.customProgramCacheKey = () => "maritime-finish-10-" + family + (vistaFor(material) ? "-vista" : "");
  material.onBeforeCompile = (shader) => {
    bindMotion(shader);
    const probe=vistaFor(material);
    if (probe) shader.uniforms.vistaProbe={value:probe};
    Object.assign(shader.uniforms, {
      hullPlan: { value: new THREE.Vector3(shape?.length ?? 1, shape?.beam ?? 1, shape?.deckY ?? 0) },
      marineNight: { value: night ? 1 : 0 },
      marineSky: { value: material.userData.marineSky ?? new THREE.Color(0xa3bed8) },
    });
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        attribute float finishId;
        attribute vec3 curveNormal;
        varying vec4 paintPoint;
        varying vec3 curveView;
        uniform vec3 bridge;
        uniform float marineTime;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        ${motion}
        #ifdef USE_INSTANCING
          // Every ship and aircraft uses a uniform model scale.
          curveView=normalMatrix*(mat3(instanceMatrix)*curveNormal)/max(.00001,length(instanceMatrix[0].xyz));
        #else
          curveView=normalMatrix*curveNormal;
        #endif
        paintPoint=vec4(position,finishId);`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\n" + methods + crystalCoatGLSL + (probe ? vistaLightGLSL : ""))
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        ${layers}`,
      )
      .replace(
        "#include <metalnessmap_fragment>",
        `#include <metalnessmap_fragment>
        metalnessFactor+=weight*(.54-.37*brush);`,
      )
      .replace(
        "#include <normal_fragment_begin>",
        `#include <normal_fragment_begin>
        // Keep a band of sky light across the changes of plane of the loft.
        // The geometric normal still defines each cut of the silhouette.
        if(dot(curveView,curveView)>.002) {
          vec3 profile=normalize(curveView);
          if(dot(profile,normal)<0.) profile=-profile;
          normal=normalize(mix(normal,profile,.57));
        }`,
      )
      .replace("#include <opaque_fragment>", coats(!!probe) + "\n#include <opaque_fragment>");
  };
}
