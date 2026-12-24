import{r as ze,j as U}from"./interface-runtime-j-Q777Kj.js";import{s as kh,v as ki,p as zu,a as Au,b as Pu,w as Sh,c as zh,d as Ah,e as Ph,f as Ch,r as Dh,F as Ma,g as In,h as Fh,i as Th,j as cl,k as _0,l as ll,m as xr,n as ms,S as gs,o as Cu,q as Rh,t as Du,u as Eh,x as ul,y as Lh,z as jh,A as Ih,B as _h,C as $h,D as Wh,E as Fu,G as l0,H as Bh,I as Nh,J as Oh,K as qh,L as br,M as Mr,N as Uh,O as Vh,P as Gh,Q as fl}from"./navigationAudio-BPSUEX1K.js";import{h as ji,R as En,L as Tu,i as ua,j as ke,C as _e,V as J,k as Et,l as At,m as yt,n as Bt,B as ft,F as Qe,o as Yh,a as rt,p as Ca,I as Pa,e as Po,q as Ln,S as ht,r as $0,d as ot,D as qt,s as ys,t as io,M as Ue,u as _n,c as wt,v as Ru,w as W0,U as $n,x as Wn,y as Hh,z as Xh,A as Eu,E as Lu,P as Ja,H as Ii,J as u0,g as Ko,G as Yt,N as Bn,K as Kh,O as en,Q as ju,W as Iu,X as Ha,Y as _u,Z as B0,_ as Zh,$ as $u,a0 as ca,a1 as f0,a2 as kn,a3 as Qh,a4 as N0,a5 as Jh,a6 as O0,a7 as ed,a8 as hl,T as td,f as Wu,a9 as od,aa as ad,ab as Bu,ac as _i,ad as nd,ae as sd,af as dl,ag as id,ah as rd,ai as Nu,aj as cd,ak as Ou,al as ld,am as qu,an as $i,ao as Cn,ap as pl,aq as Wi,ar as Sa,as as Dn,at as h0,au as ud,av as q0,aw as Uu,ax as d0,ay as Vu,az as p0,aA as fd,aB as ml,aC as hd,aD as dd,aE as pd,aF as md,aG as gd,aH as vd,aI as yd,aJ as gl,aK as wd,aL as xd,aM as bd,aN as Md}from"./three-renderer-Bh2lujm7.js";import{w as fs,P as Gu,A as m0,c as Si,e as kd,a as Sd,b as vl,I as va,H as zd,T as Ad,d as Pd}from"./index-CsTKthoz.js";import{s as ut,a as tt,b as ss,c as U0,d as Yu,e as Cd,w as Dd,f as Fd,g as Td,r as yl,V as zi,h as So,v as Rd,i as Ed,j as Ld,k as jd,l as Id,m as _d,n as $d,o as Wd,t as Bd,u as Nd,p as Od,q as wl}from"./wildlife-CpTGGq6z.js";import{O as qd,M as Ud,I as Vd,B as kr,E as Gd,H as Yd}from"./sky-model-DePhbSum.js";import{c as Hd}from"./liveSea-DvaQSlEJ.js";import"./sea-wasm-Ko6L7ZtZ.js";function Bi(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}const ao=256;let xl;function*Xd(){if(fs){const u=fs.ocean_spectrum;for(;;){yield;const f=u();if(f)return new Uint8Array(fs.memory.buffer,f,ao*ao*4).slice()}}const e=ao*ao,t=Array.from({length:4},()=>new Float32Array(e)),[a,n,o,s]=t,r=Float32Array.from({length:ao},(u,f)=>Math.sin(f*2*Math.PI/ao)),i=ao-1,c=u=>u-Math.floor(u);for(let u=1;u<=64;u++){u%4===1&&(yield);const f=5*Math.pow(7,c(u*.754877666)),h=(c(u*.569840296)-.5)*1.93,g=Math.round(f*Math.cos(h)),m=Math.round(f*Math.sin(h)),x=Math.round(ao*c(u*.414213562*u)),p=1/f;for(let w=0;w<ao;w++)for(let M=0,v=w*m+x;M<ao;M++,v+=g){const z=w*ao+M,y=r[v&i]*p,d=r[v+ao/4&i]*p;a[z]+=g*d,n[z]+=m*d,o[z]+=y,s[z]+=(g*g+m*m)*y}}const l=new Uint8Array(e*4);for(const[u,f]of t.entries()){yield;let h=0;for(let m=0;m<e;m++)h+=f[m]**2;const g=42/Math.sqrt(h/e);for(let m=0;m<e;m++)l[m*4+u]=Math.round(ke.clamp(127.5+f[m]*g,0,255))}return l}function Kd(){return Bi(Hu())}function*Hu(){const e=xl??(yield*Xd()),t=new ji(xl??=e,ao,ao);return t.name="wind-wave-slopes-height-curvature",t.wrapS=t.wrapT=En,t.generateMipmaps=!0,t.minFilter=Tu,t.magFilter=ua,t.needsUpdate=!0,t}const Zd=new URL(""+new URL("painted-swells-Boitv_Wj.webp",import.meta.url).href,import.meta.url).href,Qd={day:[203567,282986,2734255,13956337,16772543],dawn:[661814,1525603,6205881,13951974,16763015],dusk:[988723,1914967,5605788,16768206,16755558],night:[199195,600132,1668227,9026518,13035263]},Jd=`
  varying vec3 seaPoint;
  varying vec2 seaSlope;
  #ifdef SEA_SURGE
    varying float bore;
  #endif
  #ifdef SEA_SURGE
    attribute float surge;
  #endif
  uniform vec3 seaKx, seaKy, seaSpeed, seaPhase, seaAmplitude;
  uniform float seaTime, seaSteepness;
  vec2 swellSlope(vec2 p) {
    vec3 phase = p.x * seaKx + p.y * seaKy - seaSpeed * seaTime + seaPhase;
    vec3 lip = max(sin(phase), vec3(0.0));
    vec3 slope = seaAmplitude * (cos(phase) * (1.0 + 0.66 * seaSteepness * lip * lip)
      + (0.36 * seaSteepness) * cos(phase * 2.0));
    return vec2(dot(slope, seaKx), dot(slope, seaKy));
  }
`,e1=`
        vec3 swellNormal=normalize(vec3(-seaSlope.x,1.,seaSlope.y));
        vec3 toSwell=vec3(seaPoint.x,seaPoint.z,-seaPoint.y)-cameraPosition;
        vec3 incident=dot(toSwell,toSwell)<1.e-10 ? vec3(0.,-1.,0.) : normalize(toSwell);
        vec3 swellRay=reflect(incident,swellNormal);
        // A trough below the horizon receives the horizon colour. The
        // actual perturbed normal gates the return at the waterline.
        vec3 horizonRay=vec3(swellRay.x,max(.001,swellRay.y),swellRay.z);
        seaVista=vistaRadiance(normalize(horizonRay));
`,t1=`
    // Keep a broad reflected image under the painted light and sparkle.
    // Break it up with the fine ripples, retaining the full Schlick term.
    float skyWeight=(.29+.23*seaClear)*(.79+.21*detail);
    #ifdef SEA_SURGE
      // A breaking bore can turn its face away from the underlying swell.
      skyWeight*=1.-.84*smoothstep(.15,1.8,bore);
    #endif
    reflected=mix(reflected,seaVista,skyWeight);
`,o1=e=>`
  varying vec3 seaPoint;
  varying vec2 seaSlope;
  #ifdef SEA_SURGE
    varying float bore;
  #endif
  uniform sampler2D seaSpectrum;
  uniform float seaTime;
  #ifdef SEA_PAINTED_NIGHT
    uniform sampler2D seaBrush;
    uniform float seaShift, seaAurora;
    uniform vec3 seaInk, seaWash, seaFoil;
    // Reflect the painted sky along the actual perturbed normal. An
    // intentionally broad mip footprint integrates tiny marks over rough
    // water. No scene recapture, second camera or reflection buffer.
    vec3 nightWater(vec3 ray) {
      float az=atan(ray.x,ray.y);
      float lat=asin(clamp(ray.z,-1.,1.));
      vec2 p=vec2(.5+az*.159154943+seaShift,.5+lat*.318309886);
      // Integrate the low atmosphere over the wave footprint.
      p+=vec2(.0048*sin(.16*seaTime+6.*p.y),-.0036*cos(az*3.+seaTime*.25));
      vec3 m=textureLod(seaBrush,p,4.3).rgb;
      vec3 high=(seaInk*(.034+m.r*.069)+seaWash*m.g*m.g*.123
                +seaFoil*m.b*m.b*.095)*(1.-smoothstep(.36,.49,abs(p.y-.5)));
      // The north mask is exactly zero behind the curtain. Don't run its
      // four animated folds there or on a night without an aurora.
      if(seaAurora==0. || ray.y<=-.12) return high;
      float sweep=sin(az*5.+seaTime*.26);
      float base=.22+.056*sweep+.035*sin(az*14.-seaTime*.4);
      float fold=ray.z-base;
      float glow=1./(1.+fold*fold*64.);
      float ripple=.61+.23*sin(19.*az+seaTime*.45)+.16*sin(51.*az+seaTime*.87);
      vec3 polar=mix(vec3(.045,.68,.39),vec3(.31,.16,.48),smoothstep(.01,.22,fold));
      return high+polar*seaAurora*glow*ripple*smoothstep(-.12,.54,ray.y);
    }
  #endif
  uniform vec2 seaWind;
  uniform vec3 seaDeep, seaBody, seaShoulder, seaCrest, seaGlint;
  uniform vec3 seaZenith, seaSky, seaHorizon;
  uniform vec4 seaLuminary;
  uniform float seaChop, seaWhitecaps, seaInvHeight, seaClear, seaWindow;

  vec3 oceanRadiance(float lightVisibility) {
    vec3 toEye = vec3(cameraPosition.x, -cameraPosition.z, cameraPosition.y) - seaPoint;
    vec3 eye = normalize(toEye);
    float range = length(toEye);
    vec2 across = vec2(-seaWind.y, seaWind.x);
    mat2 windFrame = mat2(seaWind, across);
    vec2 p = seaPoint.xy * windFrame;
    float t = seaTime * (0.58 + seaChop * 0.42);

    // A dispersive train of short waves. Sample in wind space so the crests
    // hold still under camera motion. Mip filtering removes unresolved chop
    // at low angles and as the player ascends to the air and sky layers.
    vec4 groundswell = texture2D(seaSpectrum, (p - vec2(0.74, 0.035) * t) * 0.045) - 0.5;
    vec2 bent = p + groundswell.rg * 0.21;
    mat2 turn = mat2(0.882, 0.471, -0.471, 0.882);
    vec4 waves = texture2D(seaSpectrum, (bent * turn - vec2(0.42, 0.0) * t) * 0.121 + 0.43) - 0.5;
    vec4 chop = texture2D(seaSpectrum, (bent - vec2(0.21, -0.031) * t) * 0.32 + waves.rg * 0.038) - 0.5;
    vec4 fine = texture2D(seaSpectrum, (bent * turn - vec2(0.097, 0.022) * t) * 0.857) - 0.5;
    vec2 ripple = groundswell.rg * 0.34 + turn * (waves.rg * 0.36 + fine.rg * 0.21) + chop.rg * 0.29;
    // Capillary waves resolve when the camera descends to animal height.
    // Keep these short ripples in the wind frame and off the distant water.
    float closeWater=1.-smoothstep(.29,1.52,range);
    float pearl=0.;
    if(closeWater>0.) {
      vec2 drift=vec2(.026,-.004)*t;
      vec4 small=textureLod(seaSpectrum,(p-drift)*3.8+fine.rg*.053,.65)-.5;
      vec4 tiny=textureLod(seaSpectrum,(p-drift*.63)*turn*12.7+small.rg*.027,1.24)-.5;
      ripple+=closeWater*(small.rg*.38+turn*tiny.rg*.14);
      pearl=closeWater*(.54*small.b+.22*tiny.b+.24*small.a);
    }
    vec2 slope = seaSlope + windFrame * (ripple * vec2(1.0, 0.64)) * seaChop;
    #ifdef SEA_SURGE
      vec3 face = cross(dFdx(seaPoint),dFdy(seaPoint));
      if (abs(face.z) > 1.e-8) slope = -face.xy/face.z + windFrame*ripple*.8;
    #endif
    vec3 n = normalize(vec3(-slope, 1.0));
    vec3 bounce = reflect(-eye, n);
    float height = seaPoint.z * seaInvHeight;
    #ifdef SEA_SURGE
      height = (seaPoint.z-bore)*seaInvHeight + bore*.18;
    #endif
    float detail = 1.0 - smoothstep(35.0, 165.0, range);

    // Light scatters through the thin, elevated wave shoulders. The original
    // painted swell plate contributes streaks of pigment and torn foam edges.
    float wash = 0.0, streak = 0.0;
    #ifdef USE_MAP
      vec2 plate = vec2(p.y, p.x - t * 0.39) + vec2(groundswell.b, waves.b) * 0.64;
      vec3 marks = texture2D(map, plate * vec2(0.041, 0.063)).rgb;
      wash = smoothstep(0.11, 0.46, marks.g);
      streak = smoothstep(0.24, 0.81, marks.r);
    #endif
    float lift = pearl*.88 + height * 0.57 + groundswell.b * 0.68 + waves.b * 0.38 + wash * 0.23;
    float ridge = smoothstep(0.2, 0.94, lift);
    float backLight = saturate(dot(eye.xy, -seaLuminary.xy));
    vec3 under = mix(seaDeep, seaBody, smoothstep(-0.74, 0.74, lift));
    under = mix(under, seaShoulder, ridge * (0.18 + 0.30 * backLight * seaClear));
    under *= 0.72 + 0.30 * seaClear + 0.26 * dot(n.xy, seaLuminary.xy);

    // Schlick reflection with a water/air interface, using the same color
    // anchors as the skydome. Reflected rays below the horizon meet water.
    float elevation = max(0.0, bounce.z);
    float tilt = 1.0 - saturate(dot(eye, n));
    float fresnel = 0.022 + 0.978 * tilt * tilt * tilt * tilt * tilt;
    float facing = max(0.0, dot(bounce, seaLuminary.xyz));
    vec3 reflected = mix(seaHorizon, seaSky, smoothstep(0.0, 0.28, elevation));
    reflected = mix(reflected, seaZenith, smoothstep(0.12, 0.87, elevation));${e?t1:""}
    reflected += seaGlint * seaLuminary.w * pow(facing, 10.0) * 0.39;
    #ifdef SEA_PAINTED_NIGHT
      // Below the horizon this term is identically zero. The painted
      // sample uses explicit LOD and doesn't need neighbouring derivatives.
      if(elevation>0.) reflected += nightWater(bounce) * seaClear * smoothstep(0.,.135,elevation);
    #endif
    reflected *= 0.65 + 0.35 * seaClear;
    float openSky = smoothstep(-0.22, 0.035, bounce.z);
    vec3 water = mix(under, reflected, fresnel * openSky);

    // A broad luminous path and bright, smaller moving facets along the
    // actual solar/lunar bearing. Broaden subpixel highlights in the distance.
    float gloss = mix(75.0, 720.0, detail * detail);
    float sparkle = pow(facing, gloss) * (0.35 + 1.95 * detail);
    water+=seaCrest*closeWater*(.038*smoothstep(.035,.29,pearl)+.16*smoothstep(.21,.36,pearl));
    water *= 0.64 + 0.36 * lightVisibility;
    water += seaGlint * seaLuminary.w * openSky * lightVisibility * (0.15 * pow(facing, 38.0) + sparkle);

    // Whitewater breaks only on compressed, raised wave faces. The curvature
    // channels break the line into streaks at three independent scales.
    float compression = 0.59 * height + 0.85 * groundswell.a + 0.79 * waves.a
      + 0.75 * chop.a + 0.55 * fine.a + streak * 0.28;
    float foam = smoothstep(0.79 - seaWhitecaps * 0.30, 0.97 - seaWhitecaps * 0.26, compression);
    foam *= smoothstep(0.0, 0.23, seaWhitecaps) * (0.55 + 0.39 * wash);
    #ifdef SEA_SURGE
      foam += smoothstep(2.15,3.5,bore+groundswell.b*.45+streak*.32)*(.46+.49*wash);
      water += vec3(.01,.105,.09)*smoothstep(.33,2.7,bore);
    #endif
    float lace = streak * (0.055 + 0.36 * seaWhitecaps) * (0.54 + 0.46 * ridge);
    water = mix(water, seaCrest, saturate((foam + lace) * detail));

    // A pixel grazing an edge can span several metres of steep wave face.
    // Blend that unresolved band toward the surrounding sky and water.
    float grazing = smoothstep(0.26, 1.4, length(fwidth(seaPoint.xy)));
    return mix(water, mix(seaBody, seaHorizon, 0.37 + 0.36 * seaClear), grazing * 0.72);
  }
`;function a1(e,t,a,n,o,s,r){const i={value:0},c=e.userData.seaWindow={value:0},[l,u=l]=t.components,f=P=>new J(...t.components.map(P)),[h,g,m,x,p]=Qd[a].map(P=>new _e(P));o&&(h.lerp(g,.12),g.lerp(m,.07));const[w,M,v]=n.colors.map(P=>new _e(P)),z=n.light?.direction??new J(0,1,0),y=Math.sqrt(ke.clamp(n.light?.brightness??0,0,1)),d=ke.smoothstep(n.atmosphere.fog.horizonDensity,.006,.042),S={clear:1,cumulus:.86,altocumulus:.78,stratocumulus:.54,stratus:.31,nimbostratus:.22,cumulonimbus:.14}[n.atmosphere.clouds.regime],b=(1-.82*d)*S,k=y*b*(a==="night"?.47:1),C=Kd();e.addEventListener("dispose",()=>C.dispose()),e.forceSinglePass=!0;const A=a==="night"&&b>.3,F={value:null};return A&&typeof document<"u"&&s.bind(kh,e,P=>{P.wrapS=En},P=>{F.value=P,r?.()}),e.customProgramCacheKey=()=>(A?"ocean-reflected-sky-v2":"wind-driven-ocean-v1")+(ki(e)?"-vista":""),e.onBeforeCompile=P=>{const E=ki(e),D=E?`
varying vec3 seaVista;
`:"";if(E&&(P.uniforms.vistaProbe={value:E}),A){const[T,L,j,_]=zu[n.painting??"tide"],{key:N,fill:O}=Au(o?"light":"dark",a),$=W=>new _e(W).multiply(N).add(O);P.defines={...P.defines,SEA_PAINTED_NIGHT:1},Object.assign(P.uniforms,{seaBrush:F,seaShift:{value:_},seaAurora:{value:n.aurora??0},seaInk:{value:$(T)},seaWash:{value:$(L)},seaFoil:{value:$(j)}})}Object.assign(P.uniforms,{seaTime:i,seaWindow:c,seaSpectrum:{value:C},seaKx:{value:f(T=>T.directionX*T.frequency)},seaKy:{value:f(T=>T.directionY*T.frequency)},seaSpeed:{value:f(T=>T.angularSpeed)},seaPhase:{value:f(T=>T.phase)},seaAmplitude:{value:f(T=>T.amplitude)},seaSteepness:{value:l.steepness},seaWind:{value:new At(u.directionX,u.directionY)},seaClear:{value:b},seaChop:{value:.54+l.steepness*.85+t.whitecapFraction*.26},seaWhitecaps:{value:t.whitecapFraction},seaInvHeight:{value:2/Math.max(.16,t.peakToTrough)},seaDeep:{value:h},seaBody:{value:g},seaShoulder:{value:m},seaCrest:{value:x},seaGlint:{value:p},seaSky:{value:M},seaZenith:{value:w},seaHorizon:{value:v},seaLuminary:{value:new Et(z.x,-z.z,z.y,k)}}),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
`+Jd+D+(E?Pu:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
        seaPoint = transformed;
        #ifdef SEA_SURGE
          bore = surge;
        #endif
        seaSlope = swellSlope(position.xy) * (1.0 - smoothstep(34.0, 86.0, length(position.xy)));${E?e1:""}
      `),P.fragmentShader=P.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+D+o1(!!E)).replace("#include <map_fragment>","").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>",`outgoingLight = oceanRadiance(getShadowMask());
 diffuseColor.a *= 1.-.58*seaWindow*(1.-smoothstep(.62,2.6,length(vViewPosition)));
#include <opaque_fragment>`).replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          // Match the canopy's horizon haze before the outer mesh ends.
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(70.0, 168.0, length(seaPoint.xy)));
        #endif
      `)},typeof document<"u"&&s.bind(Zd,e,P=>{P.wrapS=P.wrapT=En,P.anisotropy=4},P=>{e.map=P,e.needsUpdate=!0,r?.()}),i}const Xu=Math.PI*2,Bo=96;function*n1(e,t){const a=[];for(const[n,o,s,r,i]of[[.006,.149,.079,.037,.022],[-.038,.099,.074,.049,-.018],[.075,.108,.063,.046,.033],[.013,.027,.065,.089,.024],[-.142,.118,.049,.08,-.028],[.177,.085,.034,.082,.025]]){yield;const c=e.residents.filter(u=>{const f=.009+.52*u.size;return!u.refuge&&Math.abs(u.x-e.x-n)<=s+.012+f&&Math.abs(u.z-e.z-o)<=r+Math.abs(i)+.001+f}),l=new Float64Array(Bo*3);for(let u=0;u<Bo;u++){u===Bo/2&&(yield);const f=u*Xu/Bo,h=n+s*Math.cos(f)+.011*Math.sin(f*3),g=o+r*Math.sin(f)+i*Math.cos(f);let m=e.y+t(h,g);for(const x of c){const p=x.x-e.x-h,w=x.z-e.z-g,M=.009+.52*x.size;if(p*p+w*w>M*M)continue;const v=x.kind==="table"?.55:x.kind==="boulder"?.66:x.kind==="staghorn"?.82:1;m=Math.max(m,x.y+x.size*v)}l[3*u]=e.x+h,l[3*u+1]=m+.009,l[3*u+2]=e.z+g}for(const u of[-1,1])for(let f=0;f<Bo*2;f++){const h=3*((Bo*2+u*f)%Bo),g=(h+Bo*3-3*u)%(Bo*3),m=Math.hypot(l[h]-l[g],l[h+2]-l[g+2]);l[h+1]=Math.max(l[h+1],l[g+1]-.78*m)}a.push(l)}return a}function pn(e,t,a,n=!1){const o=e[(t+e.length-3)%e.length],s=e[t],r=e[(t+3)%e.length],i=e[(t+6)%e.length],c=r-o,l=2*o-5*s+4*r-i,u=3*(s-r)+i-o;return n?.5*(c+a*(2*l+3*u*a)):s+.5*a*(c+a*(l+a*u))}function s1(e,t,a,n,o){const{points:s,speed:r,offset:i,lane:c,drift:l}=t,u=a*r+i,f=(u+.157*Math.sin(4*u)+.048*Math.sin(7*u)+.015*Math.sin(e.phase+a*1.7))/Xu,h=(f-Math.floor(f))*Bo,g=3*Math.floor(h),m=h-Math.floor(h),x=pn(s,g,m,!0),p=pn(s,g+1,m,!0),w=pn(s,g+2,m,!0),M=Math.max(1e-5,Math.hypot(x,w)),v=c+.001*Math.sin(2.35*a+e.phase);return n.set(pn(s,g,m)+v*w/M,pn(s,g+1,m)+l+.0019*Math.sin(e.phase+a*2),pn(s,g+2,m)-v*x/M),o&&(o.pitch=Math.atan2(p,M)*Math.sign(r)),Math.atan2(-w*r,x*r)}function i1(e){switch(e.kind){case"boulder":return .43*e.size;case"staghorn":return .235*e.size;case"table":return .162*e.size;case"fan":case"whip":return .14*e.size;default:return .32*e.size}}function r1(...e){return Bi(Ku(...e))}function*Ku(e,t,a,n){if(a<=0)return[];const o=[];for(const u of e.residents)u.y>t(u.x,u.z)+u.size*.19||u.size<.006||o.push(u);const s=new Float32Array(o.length),r=[];for(let u=0;u<o.length;u++){const f=o[u];s[u]=i1(f),f.size>=.012&&!f.stand&&!f.lookout&&(!n||f.z>e.z-.135)&&r.push(u)}const i=[],c=new Uint32Array(o.length);for(let u=0;u<r.length;u++){n&&(u&15)===0&&(yield);const f=r[u],h=o[f];let g=0;for(let m=0;m<o.length;m++){const x=o[m],p=.116+s[m];Math.abs(x.x-h.x)<p&&Math.abs(x.z-h.z)<p&&(c[g++]=m)}for(let m=u+1;m<r.length;m++){const x=r[m],p=o[x],w=p.x-h.x,M=p.z-h.z,v=w*w+M*M;if(v>.073*.073)continue;const z=Math.sqrt(v),y=z-s[f]-s[x];if(y<.0047||y>Math.min(.032,1.1*Math.max(h.size,p.size)))continue;const d=(s[f]+.5*y)/z,S=h.x+w*d,b=h.z+M*d,k=Math.min(.027,y);for(let C=-1;C<=1;C+=2){const A=C*w/z,F=-C*M/z;let P=!0,E=0;for(let T=0;T<g;T++){const L=c[T];if(L===f||L===x)continue;const j=o[L],_=j.x-S,N=j.z-b,O=s[L]+.34*k;if(Math.abs(_)>O+k*1.64||Math.abs(N)>O+k*1.64)continue;const $=_*F+N*A,W=_*A-N*F,V=$-Math.max(-.36*k,Math.min($,1.08*k));if(V*V+W*W<O*O){P=!1;break}$<0&&Math.abs(W)<O+.37*k&&(E=1)}if(!P)continue;const D=E*.51+A*.65+(n?2.3*(b-e.z):0)+.11*Math.min(3,(h.size+p.size)*.5/k);i.push({x:S,z:b,y:t(S,b),size:k,sin:F,cos:A,yaw:Math.atan2(F,A),left:C===1?h:p,right:C===1?p:h,floor:t,score:D})}}}i.sort((u,f)=>f.score-u.score);const l=[];if(n)for(const u of o.some(f=>f.kind==="boulder")?[.021,.009,.007]:[.009,.007]){let f=-1/0,h;for(const g of i){if(l.some(x=>(x.x-g.x)**2+(x.z-g.z)**2<84e-5))continue;const m=g.score-2.4*Math.abs(Math.log(g.size/u));m>f&&(h=g,f=m)}if(h&&l.push(h),l.length===a)return l}for(const u of i)if(!l.some(f=>(f.x-u.x)**2+(f.z-u.z)**2<Math.max(.021,(f.size+u.size)*.8)**2)&&(l.push(u),l.length===a))break;return l}const Ai=2*Math.PI,bl=2.3999632;function c1(e,t,a,n){const o=ut(tt(e,t,"reef sand"))()*Ai,s=a/n,r=n+1,i=new Float32Array(r*r);for(let l=0;l<r;l++)for(let u=0;u<r;u++){const f=u*s-a/2,h=l*s-a/2,g=Math.sin(91*f-42*h+o+1.3*Math.sin(26*h+f*12)),m=Math.max(0,Math.min(1,(a/2-Math.hypot(f,h))/.06));i[l*r+u]=m*(.0014+22e-5*g+47e-5*Math.cos(21*f+17*h))}function c(l,u){const f=Math.max(0,Math.min(1,l/a+.5))*n,h=Math.max(0,Math.min(1,u/a+.5))*n,g=Math.min(n-1,Math.floor(f)),m=Math.min(n-1,Math.floor(h)),x=f-g,p=h-m,w=g+m*r,M=i[w+r],v=i[w+1];return x+p<1?p*M+x*v+(1-x-p)*i[w]:(1-x)*M+(1-p)*v+(x+p-1)*i[w+r+1]}return{homes:[],height:c,phase:o}}function*l1(e){const{site:t,habitat:a,kinds:n,id:o,seed:s,relief:r,specimens:i,span:c,plant:l}=e,u=ut(tt(s,o,"coral accretion")),f=o==="equatorial-convergence",h=o==="western-tropical-passage",{height:g,phase:m}=r,x=F=>F[Math.floor(u()*F.length)],p=(F,P,E,D)=>l(t,F,P,E,D/c(F)),w=(F,P)=>{const E=Math.sin(39*F+m)+Math.sin(39*P+16*F)+.68*Math.cos(67*P-41*F);return f?E>.44?"fan":E<-.88?"sponge":"soft":h&&E>-.28?"table":E<(h?-1.32:-.93)?"boulder":"staghorn"},M=f?"sponge":"boulder",v=(F,P)=>t.y+g(F-t.x,P-t.z);function z(F,P,E,D,T,L){const j=p(F,P,E,D);return j.tint=Math.max(.016,Math.min(.984,L+.12*(u()-.5))),j.y=T,j}const y=f?.81:1;function d(F,P,E,D){const T=.5+.48*Math.cos(27*F-19*P+m)*Math.sin(13*F+33*P),L=w(F,P),j=v(F,P)-.075*E;z(M,F,P,E,j,T);let _=j+E*(f?.38:.32);const N=Ai*u();D&&(F+=.1*E*Math.cos(N),P+=.1*E*Math.sin(N),z(M,F,P,E*.89,_,T),_+=E*.27,P<t.z+.054&&Math.sin(34*F+m)+Math.cos(37*P)>.37&&(z(M,F,P,E*.76,_,T-.13),_+=E*.258)),z(L==="boulder"&&!f?"staghorn":L,F,P,E*(.61+u()*.34),_,T);const $=D?6:4;for(let W=0;W<$;W++){const V=N+bl*W,G=E*(.2+.098*u()),Y=F+G*Math.cos(V),re=P+G*Math.sin(V),te=W===0||u()<.48?L:x(a.canopy),oe=E*(.39+.31*u())*y,le=_-E*(.052+.2*W/$);if(z(te,Y,re,oe,le,T+.24*Math.sin(V)),W%2===0){const R=u()<.57?te:x(a.understory);z(R,Y+.21*oe*Math.cos(V),re+.21*oe*Math.sin(V),oe*(.51+.4*u()),le+.15*oe,T+.22*Math.cos(V))}}}for(let F=-5;F<=5;F++){yield;const P=m+F*2.19,E=.152+.036*Math.sin(P)+.018*u()-(F===0?.079:0);let D=0;for(let T=-.267;T<E;D++){const L=F*.056+.028*Math.sin(18*T+P)+.012*Math.cos(43*T+P)+.007*(u()-.5),j=(.054+.02*u())*(1-.44*Math.max(0,T+.06)/.25);if(L*L+T*T<.133){const _=T<.04||Math.sin(P+T*33)>.69;if(d(t.x+L,t.z+T,j,_),D%2===0||u()<.34){const N=(D%4===0?-1:1)*j*.52;d(t.x+L+N,t.z+T+.009,j*(.51+.34*u()),!1)}}T+=j*(.58+.18*u())}}yield;const S=t.residents.length;for(let F=0;F<S;F++){const P=t.residents[F];if(P.kind!==M||P.y>t.y+.003)continue;const E=Ai*u();for(let D=0;D<3;D++){const T=E+D*bl,L=P.x+Math.cos(T)*P.size*.448,j=P.z+Math.sin(T)*P.size*.448,_=x(D===2?a.apron:a.understory),N=Math.min(c(_),P.size*.48)*(.66+u()*.51);z(_,L,j,N,v(L,j)-N*.035,P.tint-.13)}}for(let F=0;F<14;F++){const P=m+1.74*F,E=t.x-.232+.035*F+.005*Math.sin(P),D=t.z+.155+.019*Math.sin(P*2),T=.022+.013*u();F%4!==2&&d(E,D,T,!1);for(let L=0;L<3;L++){const j=E+.012*Math.sin(P+L),_=D-.018+L*.019,N=f?x(a.canopy):h&&L===0?"table":"staghorn";z(N,j,_,.024+.015*u(),v(j,_)-.001,.43+.36*Math.sin(P))}}const b=n.filter(F=>F!==a.visitor&&!["crab","lobster","shrimp"].includes(F));b.sort((F,P)=>c(P)-c(F));let k=-.186;for(const F of b){const P=c(F),E=t.x+k+.65*P,D=t.z+.226+.012*Math.sin(28*k+m);k+=1.3*P+.012;const T=l(t,F,E,D,1,!1,F==="fan"?.18:.42);T.lookout=!0,F==="boulder"&&(T.y-=.09*P);for(let L=0;L<8;L++){const j=.11+L*.413,_=E+Math.cos(j)*P*.82,N=D-Math.sin(j)*P*.82,O=x(a.understory);p(O,_,N,Math.min(c(O),P*(.29+.33*u())))}i.set(F,T)}yield;const C=yield*Ku(t,v,22,!0);yield,Zu(e,t,C,u),yield,(yield*n1(t,g)).forEach((F,P)=>{const E=P<4?17:9,D=[1.18,3.58,3.72,.53,2.45,4.3][P];for(let T=0;T<E;T++){const L=p(a.visitor,t.x,t.z,c(a.visitor)*(.88+.46*u()));L.path={points:F,guide:P===0&&T===8,speed:(P%2?1:-1)*(.29+P*.021),offset:D+.085*T+.066*u(),lane:(u()-.5)*.012,drift:u()*.014}}})}function Zu(e,t,a,n){const{habitat:o,plant:s,specimens:r,relief:i,site:c,span:l}=e;let u=-1/0;const f=o.fauna.filter(h=>h==="lobster"||h==="crab"||h==="shrimp").sort((h,g)=>l(g)-l(h));for(let h=0;h<a.length;h++){const g=a[h],m=f[(h+(t===c?0:i.homes.length))%f.length];i.homes.push(g);const x=!r.has(m),p=s(t,m,g.x,g.z,x?1:Math.min(1,.65*g.size/l(m)),!1,g.yaw-(m==="crab"?1:1.18));p.refuge={home:g,side:n()-.5,reach:.48,lift:0,period:7+n()*6,offset:x?.13:n()},x&&r.set(m,p);const w=g.size>.016?5:3;for(let M=0;M<w;M++){const v=s(t,o.visitor,g.x,g.z,.83+.4*n());if(v.refuge={home:g,side:(M%2?1:-1)*(.25+n()*.58),reach:1.08+n()*.98,lift:.43+n()*.79,offset:(M/w+.17*n()+h*.29)%1,period:3.8+n()*3.3},t===c&&M===1){const z=v.refuge,y=g.size*z.reach,d=g.size*z.side;let S=v.size*3;for(let k=0;k<t.residents.length;k++){const C=t.residents[k],A=C.x-g.x,F=C.z-g.z;if(C.refuge||A*A+F*F>(y*2+C.size+S)**2)continue;const P=A*g.sin+F*g.cos,E=Math.min(1,Math.max(0,P/y)),D=A*g.cos-F*g.sin-d*E*E,T=g.y+g.size*(.3+z.lift*E*E),L=Math.max(0,C.y-T,T-C.y-.75*C.size),j=Math.sqrt(D*D+(P-y*E)**2+L*L)-C.size*.44;S=Math.min(S,j)}const b=S/v.size+.28*g.cos-.28*Math.abs(z.side);b>u&&(u=b,r.set(o.visitor,v))}}}}function*u1(e,t){const a=ut(tt(e.seed,e.id,"outer reef")),n=e.habitat.canopy;for(let o=1;o<t.length;o++){(o&31)===1&&(yield);const s=t[o];if(o>25&&(s.rx<.54||a()>.24))continue;const r=s.angle+a()*Ai,i=.44*Math.min(s.rx,s.rz),c=s.x+i*Math.sin(r),l=s.z+i*Math.cos(r);for(let u=0;u<26;u++){const f=(u-12)*.009,h=.023*Math.sin(u*.84)+a()*.022,g=n[(o+Math.floor(u/3))%n.length],m=c+f*Math.cos(r)+h*Math.sin(r),x=l-f*Math.sin(r)+h*Math.cos(r);Math.hypot(m-s.x,x-s.z)<.64*Math.min(s.rx,s.rz)&&e.plant(s,g,m,x,.57+.72*a())}Zu(e,s,r1(s,()=>s.y,1,!1),a)}}const vo=2.86/148,Xa={penguin:[.89,1.19,1.42,1.09,0],seal:[1.77,2.58,2.287,1.31,-.05],whale:[12.2,16.1,3.492,1.98,-.19],dolphin:[2.31,3.15,2.613,1.48,-.24],shark:[2.45,3.85,2.601,1.46,-.29],seabird:[1.72,2.52,2.41,1.36,0],shorebird:[.61,.93,2.41,1.36,0],turtle:[1.07,1.49,1.982,1.28,0],manta:[3.61,5.96,3.422,1.94,-.22],orca:[5.43,7.81,2.478,1.47,-.29],fish:[.37,.58,1.052,.59,-.09],ray:[1.46,2.31,1.706,.93,-.11],solitary:[.83,1.21,1.052,.59,-.09]};function g0(e,t){const[a,n,o]=Xa[e];return(a+(n-a)*t)*vo/o}const Vo={damsel:["Damselfish",.143],anthias:["Anthias",.166],wrasse:["Wrasse",.21],arcticCod:["Arctic cod",.18],notothen:["Antarctic rockcod",.26],staghorn:["Branching coral",1.75],table:["Table coral",2.3],boulder:["Boulder coral",2.5],fan:["Sea fan",1.15],sponge:["Tube sponge",.85],vase:["Glass sponge",1.25],whip:["Sea whip",1.35],soft:["Soft coral",.75],kelp:["Oarweed",4.1],sugar:["Sugar kelp",3.7],red:["Red algae",.54],grass:["Neptune grass",1.05],wrack:["Brown algae",.85],halimeda:["Halimeda",.34],crab:["Crab",.24],lobster:["Spiny lobster",.68],shrimp:["Shrimp",.18],star:["Sea star",.35],brittle:["Brittle star",.27],cucumber:["Sea cucumber",.32],urchin:["Sea urchin",.19],anemone:["Anemone",.29]},Ml={"pelagic-island-arc":{name:"Volcanic reef",visitor:"damsel",rock:6838131,sand:8893857,canopy:["boulder","staghorn","boulder","staghorn"],understory:["halimeda","sponge","boulder"],apron:["halimeda","urchin","cucumber"],fauna:["lobster","crab","anemone","shrimp","star","urchin","cucumber"]},"western-tropical-passage":{name:"Table reef",visitor:"damsel",rock:9528946,sand:10144697,canopy:["table","staghorn","table","fan","boulder"],understory:["soft","sponge","halimeda","staghorn"],apron:["cucumber","halimeda","star"],fauna:["anemone","lobster","crab","urchin","star","shrimp","cucumber"]},"equatorial-convergence":{name:"Channel wall",visitor:"anthias",rock:5850481,sand:5867932,canopy:["fan","whip","fan","sponge"],understory:["soft","sponge","whip"],apron:["brittle","star","cucumber"],fauna:["shrimp","anemone","brittle","crab","star","cucumber"]},"temperate-strait":{name:"Seagrass meadow",visitor:"wrasse",rock:8474727,sand:7904136,canopy:["wrack","fan","wrack","grass"],understory:["red","sponge","soft","wrack"],apron:["grass","grass","grass","cucumber"],fauna:["crab","anemone","urchin","shrimp","star","cucumber"]},"boreal-ice-gate":{name:"Kelp forest",visitor:"arcticCod",rock:5459567,sand:6065297,canopy:["kelp","sugar","kelp","kelp"],understory:["red","sugar","red","soft"],apron:["brittle","urchin","star"],fauna:["urchin","crab","anemone","star","brittle","shrimp"]},"polar-archipelago":{name:"Arctic kelp beds",visitor:"arcticCod",rock:5655398,sand:4880790,canopy:["sugar","sugar","kelp"],understory:["red","red","soft","sugar"],apron:["brittle","cucumber","star"],fauna:["anemone","star","urchin","shrimp","brittle","cucumber"]},"southern-ice-margin":{name:"Slope gardens",visitor:"notothen",rock:5261173,sand:4675705,canopy:["fan","whip","vase","fan"],understory:["vase","soft","whip"],apron:["cucumber","brittle","star"],fauna:["brittle","shrimp","anemone","star","cucumber","urchin"]},"austral-research-corridor":{name:"Sponge gardens",visitor:"notothen",rock:6378612,sand:5539995,canopy:["vase","vase","soft","fan"],understory:["soft","whip","vase"],apron:["star","cucumber","brittle"],fauna:["star","anemone","brittle","shrimp","urchin","cucumber"]}};function V0(e){const t={"reef-shelf":"pelagic-island-arc","pelagic-deep":"equatorial-convergence","temperate-channel":"temperate-strait","polar-shelf":"boreal-ice-gate","polar-trench":"southern-ice-margin","glacial-sound":"austral-research-corridor"}[e.key],a=e.regionId&&Object.hasOwn(Ml,e.regionId)?e.regionId:t,n=Ml[a],o=[...new Set([...n.canopy,...n.understory,...n.fauna,...n.apron,n.visitor])];return{id:a,habitat:n,kinds:o}}const v0=72,y0=184,$o=v0/y0,Zn=2*Math.PI;function is(e,t){return Math.abs(e-1.65-1.1*Math.sin(t*.21))}function rs(e,t,a){const n=.09*Math.sin(.73*t+Math.cos(a*.56))+.09*Math.cos(1.28*a+t*.16)+.15*Math.sin(.24*t-.28*a);if(e.seabedY!==null)return e.seabedY+n;const o=Math.max(0,1-is(t,a)/4.7);return(e.key==="polar-trench"?-8.45:-7.05)+n-15*o*o}function Sr(e,t,a){const n=Math.floor(t/$o)*$o,o=Math.floor(a/$o)*$o,s=(t-n)/$o,r=(a-o)/$o,i=rs(e,n,o+$o),c=rs(e,n+$o,o);return s+r<=1?i*r+c*s+(1-s-r)*rs(e,n,o):i*(1-s)+c*(1-r)+(s+r-1)*rs(e,n+$o,o+$o)}const hs=.86,qo=104;function Hs(e,t,a){const n=Math.max(0,Math.min(1,(.43-Math.hypot(e,t))/.1)),o=Math.max(0,Math.min(1,(t-.04)*28)),s=Math.max(0,Math.min(1,(.083-t)*4.3)),r=e+.051*Math.sin(t*25+e*7),i=.42+.19*Math.cos(38*r)+.26*Math.sin(41*t+15*e)+.13*Math.sin(88*r-37*t),c=.39*Math.sin(125*e+41*t)*Math.cos(94*t)+.22*Math.sin(55*t-86*e),l=a==="temperate-channel"?.36:a==="polar-shelf"?.56:a==="glacial-sound"?.73:1;return n*(.002+.002*(1-.88*o)*c+l*s*(.033+.106*i))}function f1(e,t,a){const n=hs/qo,o=Math.floor(e/n)*n,s=Math.floor(t/n)*n,r=(e-o)/n,i=(t-s)/n,c=Hs(o,s+n,a),l=Hs(o+n,s,a);return r+i<1?i*c+r*l+(1-r-i)*Hs(o,s,a):(1-r)*c+(1-i)*l+(r+i-1)*Hs(o+n,s+n,a)}function*h1(e,t){const{id:a,habitat:n,kinds:o}=V0(e),s=ut(tt(t,a,"rock garden")),r=d=>d[Math.floor(s()*d.length)],i=[],c=[],l=new Map,u=e.seabedY===null,f=e.key==="polar-shelf",h=e.season==="summer",g=u?7.8:4.44,m=3.59;function x(d,S,b,k,C,A){const F=Sr(e,d,S),P=Math.min(-5.04,F+C),E={x:d,y:P,z:S,rx:b,rz:k,rise:P-F,angle:A,residents:[]};return i.push(E),E}function p(d,S,b,k,C,A=!1,F=s()*Zn,P=!1){const E=C*Vo[S][1]*vo,D=A?Sr(e,b,k):d.y+(d===w?z(b-g,k-m):0),T={kind:S,x:b,z:k,size:E,heading:F,stand:P,y:D-E*(n.fauna.includes(S)?.009:.041),phase:s()*Zn,tint:s(),id:c.length};return d.residents.push(T),c.push(T),T}const w=x(g,m,.81,.76,.95,.08),M=a==="temperate-strait",v=e.key==="reef-shelf"||e.key==="pelagic-deep"?c1(t,a,hs,qo):void 0,z=v?.height??((d,S)=>f1(d,S,e.key)),y=v&&{site:w,habitat:n,kinds:o,id:a,seed:t,relief:v,specimens:l,plant:p,span:d=>Vo[d][1]*vo};if(y)yield,yield*l1(y);else{const d=f?1.28:1,S=f?.026:M?.019:.031;for(let D=0;D<13;D++)for(let T=-10;T<=10;T++){const L=(T+s()*.81-.4)*S,j=.045-.028*(D+s()*.73),_=Math.sin(17*j)*.052-.023;if(Math.abs(L-_)<.045&&D<7||L*L+j*j>.345*.345)continue;const N=L<-.084+.061*Math.cos(14*j),O=M&&!N?"grass":n.canopy[(Math.floor((L+.47)*8)+Math.floor(3*Math.sin(D*.23))+n.canopy.length)%n.canopy.length],$=r(n.understory),W=s()<.74||D>7;p(w,W?O:$,g+L,m+j,(.76+s()*.63)*d*(D<2?.74:1))}const b=o.filter(D=>D!==n.visitor).sort((D,T)=>Vo[D][1]-Vo[T][1]);let k=0;const C=b.map(D=>{const T=Vo[D][1]*vo*(f?.42:.65)+.006;k+=T;const L=k;return k+=T,L});b.forEach((D,T)=>{const L=C[T]-k*.5,j=.115+Math.cos(19*L)*.027,_=p(w,D,g+L,m+j,1,!1,D==="fan"?.18:D==="crab"?-.53:.42);l.set(D,_)});for(let D=0;D<142;D++){const T=s()*Zn,L=.16+s()*.215,j=L*Math.cos(T),_=L*Math.sin(T);_<.025||_<.18&&Math.abs(j)<k*.55||Math.abs(j)<.07&&_<.34||p(w,s()<.48?r(n.fauna):r(n.understory),g+j,m+_,.7+s()*.65)}for(let D=0;D<550;D++){const T=D*2.4,L=.38*Math.sqrt(s()),j=L*Math.cos(T),_=L*Math.sin(T);if(_>.05&&_<.18&&Math.abs(j)<k*.54||_>.18&&Math.abs(j)<.065&&s()>.3)continue;const N=M&&j>-.08?"grass":r(_>.13?n.apron:n.understory);p(w,s()<.26?r(n.fauna):N,g+j,m+_,.46+s()*.78)}const A=n.visitor,F=A==="notothen",P=F?8:M?11:f?18:28,E=ut(tt(t,a,"reef-visitors"));for(let D=0;D<P;D++){const T=g+(E()-.5)*(F?.35:.21),L=m+(F?.085:.052)+(E()-.5)*.078,j=p(w,A,T,L,.76+E()*.46,!1,0);j.y=w.y+(F?.024:f?.145:.084)+E()*(F?.017:.046),D===0&&l.set(A,j)}if(M)for(let D=0;D<1950;D++){(D&511)===0&&(yield);const T=.091+.19*Math.sin(D*2.4)*Math.sqrt(s()),L=-.083+.193*Math.cos(D*2.4)*Math.sqrt(s());L<.075+.026*Math.cos(27*T)&&T*T+L*L<.34*.34&&p(w,"grass",g+T,m+L,.7+.72*s())}}yield;for(let d=0;d<25;d++){const S=d*2.4,b=.78+.92*(d/25)+s()*.14,k=g+Math.cos(S)*b,C=m+Math.sin(S)*b*.87;if(u&&is(k,C)<4.2)continue;const A=.36+.27*s(),F=(1.07-.52*d/25)*(.58+.41*s()),P=x(k,C,A,A*.86,F,S);P.y=Math.min(P.y,w.y-.07-.34*d/25),P.rise=P.y-Sr(e,k,C);const E=r(n.canopy);for(let D=0;D<15;D++){const T=k+.49*A*Math.sin(2.4*D)*Math.sqrt(s()),L=C+.46*A*Math.cos(2.4*D)*Math.sqrt(s()),j=D%3===0?r(n.understory):E,_=(.061+.121*s())*(M?.72:1);p(P,j,T,L,_/(Vo[j][1]*vo),!1,s()*Zn,!0),D%4===0&&p(P,r(n.fauna),T+.02,L+.025,.78+.39*s())}}for(let d=-12;d<=12;d++)for(let S=-12;S<=12;S++){S===-12&&(yield);const b=1.88*(d+.72*(s()-.5)),k=1.88*(S+.72*(s()-.5));if(Math.hypot(b-g,k-m)<2.1||Math.hypot(b,k)>23||u&&is(b,k)<4.45)continue;const A=.42*Math.sin(.57*b+.2*k)+.25*Math.cos(1.08*k-.23*b);if(s()>.76+A*.57)continue;const F=.58+.41*s()+.24*A,P=2+Math.floor(3*s()),E=2.1+.52*Math.sin(.38*b+.15*k),D=r(n.canopy);for(let T=0;T<P;T++){const L=E+.93*s()+T*2.4,j=T===0?0:F*(.75+.52*s()),_=F*(T===0?1:.29+.43*s()),N=_*(.62+.41*s()),O=b+Math.sin(L)*j,$=k+Math.cos(L)*j;if(u&&is(O,$)<4.35||Math.hypot(O-g,$-m)<1.06)continue;const W=x(O,$,_,N,_*(.29+.62*s())+.032,E+s()*.42),V=s()<.72?D:r(n.canopy),G=T?5:10,Y=f&&!h?.86:1;for(let te=0;te<G;te++){const oe=te*2.4+s()*.33,le=Math.sqrt(s())*.52*Math.min(_,N),R=O+Math.cos(oe)*le,B=$+Math.sin(oe)*le,H=te===1?r(n.fauna):te%4===3?r(n.understory):V;p(W,H,R,B,(.73+.66*s())*Y)}const re=T?7:16;for(let te=0;te<re;te++){const oe=te*2.4+.21*s(),le=Math.sqrt((te+.33)/re),R=Math.cos(oe)*le*.64*_,B=Math.sin(oe)*le*.62*N,H=O+R*Math.cos(W.angle)+B*Math.sin(W.angle),ue=$+B*Math.cos(W.angle)-R*Math.sin(W.angle),ie=te%4===0?r(n.canopy):V,Q=(.21+.27*s())*Math.min(.7,_),be=ie==="grass"||ie==="wrack"||ie==="whip"?Q*.53:Q;p(W,ie,H,ue,be*Y/(Vo[ie][1]*vo),!1,s()*Zn,!0)}if(!T)for(let te=0;te<8;te++){const oe=O+_*(1.11+s()*.49),le=$+N*(s()-.5)*1.9;u&&is(oe,le)<4||p(W,r(n.apron),oe,le,.72+.5*s(),!0)}}}return y&&(yield*u1(y,i)),{id:a,habitat:n,kinds:o,site:w,outcrops:i,residents:c,specimens:l,surface:z,homes:v?.homes??[]}}function d1(e,t){const a=ut(e),n=[],o=[],s=new _e(5451607),r=new _e(7423586),i=new _e(16770743),c=t?[11557498,14847860,14522753,10906006]:[6721398,9088637,12813166,11433365];function l(f,h,g){const m=.85+.15*a();for(const x of[f,h,g])n.push(x.x,x.y,x.z),o.push(x.c.r*m,x.c.g*m,x.c.b*m)}for(let f=0;f<2;f++){const h=4-f,g=2*Math.PI/h,m=a()*2*Math.PI;for(let x=0;x<h;x++){const p=g*(1.01+a()*.56),w=m+x*g+.28*a(),M=f?-.31-.18*a():-.023+.053*a(),v=(a()-.5)*.24,z=(t?.39:.28)+.36*a(),y=new _e(c[Math.floor(a()*c.length)]),d=y.clone().lerp(i,.48+.46*a()),S=4-x%2;let b=[];for(let k=0;k<=S+1;k++){const C=k===0||k===S+1,A=(k+(C?0:(a()-.5)*.42))/(S+1),F=w+A*p,P=Math.cos(F),E=Math.sin(F),D=(W,V,G)=>({x:W*P,y:V,z:W*E,c:G}),T=M+v*(A-.5)+.055*Math.sin(F*5)+.046*(a()-.5),L=.585+.16*f,j=.79+.28*f+.11*a(),_=j+.065+z*Math.sin(Math.PI*A)*(.63+.46*a()),N=T-.052+a()*.093,O=D(L,Math.min(-.13,T-.14),r),$=C?[O]:[O,D(j,T+.077,y),D(_-.047,N,d),D(_,N-.052-.04*a(),y),D(L+.08,T-.31,s)];for(let W=0;W<4&&k>0;W++)C||l(b[W]??b[0],$[W],$[W+1]),k>1&&l(b[W],$[W+1]??$[0],b[W+1]);b=$}}}const u=new ft;return u.setAttribute("position",new Qe(n,3)),u.setAttribute("color",new Qe(o,3)),u.computeVertexNormals(),u}function*p1(e,t,a,n){const o=t.id==="western-tropical-passage";if(!o&&t.id!=="pelagic-island-arc")return[];const s=ut(tt(t.id,n,"reef banks")),r=[[],[],[]];for(let m=1;m<t.outcrops.length;m++)r[Math.floor(s()*r.length)].push(t.outcrops[m]);const i=new yt,c=new J,l=new _e(11589626),u=new _e(16766119),f=new _e,h=2*Math.PI*s(),g=[];for(const[m,x]of r.entries()){if(!x.length)continue;yield;const p=d1(tt(n,"plates",m),o),w=new Bt(p,a,x.length);w.name="reef-bank-"+m;for(const[M,v]of x.entries()){i.makeRotationY(v.angle).scale(c.set(v.rx,v.rise,v.rz)).setPosition(v.x,v.y,v.z),w.setMatrixAt(M,i);const z=.5+.32*Math.cos(.83*v.x+.38*v.z+h)+.18*Math.sin(.73*v.z-.57*v.x);w.setColorAt(M,f.copy(l).lerp(u,z).multiplyScalar(.79+.21*s()))}e.add(w),g.push(w)}return g}function m1(){const e=[],t=new Yh,a=new J,n=new J,o=new J,s=new J,r=new J,i=new J,c=[0,-.32,.32,-.65,.65,-1,1,-1.56,1.56,2.2,-2.2,Math.PI],l={id:-1,theta:0,phi:0},u=[new J,new J,new J,new J,new J];function f(h,g,m,x,p,w){const M=w[x.id*2],v=w[x.id*2+1],z=h.x-x.x,y=h.z-x.z;if(t.origin.set(M*z-v*y,h.y-x.y,v*z+M*y).divideScalar(x.size),t.direction.set(M*g.x-v*g.z,g.y,v*g.x+M*g.z),p.boundingSphere||p.computeBoundingSphere(),!t.intersectsSphere(p.boundingSphere))return!1;const d=p.attributes.position,S=p.index?.count??d.count,b=(m/x.size)**2;for(let k=0;k<S;k+=3)if(o.fromBufferAttribute(d,p.index?p.index.getX(k):k),s.fromBufferAttribute(d,p.index?p.index.getX(k+1):k+1),r.fromBufferAttribute(d,p.index?p.index.getX(k+2):k+2),t.intersectTriangle(o,s,r,!1,i)&&i.distanceToSquared(t.origin)<b)return!0;return!1}return(h,g,m,x,p,w,M,v)=>{if(h.id===l.id)return l;l.id=h.id,l.theta=m,l.phi=x;const z=h.refuge.home,y=p*1.32;e.length=0;for(let S=0;S<w.length;S++){const b=w[S];(b.x-g.x)**2+(b.z-g.z)**2+(b.y-g.y)**2<(b.size*1.4+y+z.size)**2&&e.push(b)}u[0].copy(g),u[3].set(z.x,z.y+Math.min(g.y-z.y,z.size*.31),z.z),u[4].copy(u[3]).addScaledVector(n.set(z.sin,0,z.cos),z.size*.7);let d=1/0;for(let S=0;S<4;S++){const b=S===3?.38:x-.32*S;for(const k of c){let C=Math.abs(k)*.19+Math.abs(x-b)*.47;if(!(C>=d)){n.setFromSphericalCoords(1,b,m+k),a.set(n.z,0,-n.x).setLength(h.size*.31),u[1].addVectors(g,a),u[2].subVectors(g,a);for(let A=0;A<u.length&&C<d;A++)for(let F=0;F<e.length;F++){const P=e[F],E=u[A],D=P.x-E.x,T=P.y-E.y,L=P.z-E.z,j=D*n.x+T*n.y+L*n.z;if(j<-P.size*1.4||j>y+P.size*1.4)continue;const _=(D-p*n.x)**2+(T-p*n.y)**2+(L-p*n.z)**2;if(f(E,n,y,P,M(P.id,_<(7.4*P.size)**2),v)){C+=A===0?8:A<=2?2:1;break}}if(C<d&&(d=C,l.theta=m+k,l.phi=b),d===0)return l}}}return l}}const Qu=e=>e*e*(3-2*e);function Ju(e,t,a,n,o){const s=e.home,r=s.x+(s.cos*t+s.sin*n)*s.size,i=s.z+(s.cos*n-s.sin*t)*s.size;return o.set(r,s.floor(r,i)+a*s.size,i)}function g1(e,t,a,n){const o=a*.57+e.phase,s=(1+t.offset+a/t.period+.048*Math.sin(o))%1,r=Qu(Math.max(0,Math.min(1,s/.3,(.79-s)/.123))),i=Math.sin(2.1*a+e.phase),c=-.284+(.31+t.reach)*r+.014*i,l=(.035+.092*r)*Math.sin(o*1.34)+.023*t.side,u=e.kind==="shrimp"?.046+.051*Math.pow(Math.max(0,i),6):.001;return Ju(t,l,u,c,n)}function v1(e,t,a,n,o){const s=.52*a+e.phase,r=(1+t.offset+a/t.period+.042*Math.sin(s))%1,i=r<.5?4.2:-8.2,c=Math.max(0,Math.min(1,(r<.5?r:r-.825)*i)),l=Qu(c),u=6*c*(1-c)*i*(1/t.period+.02184*Math.cos(s)),f=a*1.93+e.phase,h=a*1.34+t.offset*2*Math.PI,g=l*l,m=.102*Math.sin(f)+g*(t.side+.275*Math.sin(h)),x=-.19+t.reach*l+.067*Math.cos(f)+.126*Math.cos(h)*g,p=.302+.027*Math.sin(f)+g*(t.lift+.127*Math.cos(h));if(Ju(t,m,p,x,n),x>.52){const z=t.home.floor(n.x,n.z)+e.size*.51,y=n.y-z,d=e.size*.48;y<d&&(n.y=y<=-d?z:z+(y+d)**2/(4*d))}const w=.19686*Math.cos(f)+2*l*u*(t.side+.275*Math.sin(h))+.3685*g*Math.cos(h),M=t.reach*u-.12931*Math.sin(f)+.252*l*u*Math.cos(h)-.16884*g*Math.sin(h),v=.05211*Math.cos(f)+2*l*u*(t.lift+.127*Math.cos(h))-.17018*g*Math.sin(h);return o&&(o.pitch=Math.max(-.62,Math.min(.62,Math.atan2(v,Math.hypot(w,M))))),t.home.yaw+Math.atan2(-M,w)}const mn=2*Math.PI,eo=16773060,zr=1514553,po=new J(0,1,0),Wo=new J(1,0,0),$a=new J(0,0,1);function y1(e,t,a){const n=ut(t),o=n()>.5,s=[],r=[],i=[],c=new Map;function l(d){s.push(d[0],d[1],d[2]);let S=c.get(d[3]);S||(S=new _e(d[3]),c.set(d[3],S)),r.push(S.r,S.g,S.b),i.push(d[4]??0)}function u(d,S,b){l(d),l(S),l(b)}const f=new J,h=new J,g=new J;function m(d,S,b,k){let C=[];for(let A=0;A<d.length;A++){const F=d[Math.max(0,A-1)],P=d[Math.min(A+1,d.length-1)],[E,D,T,L,j,_=0,N=L]=d[A];f.set(P[0]-F[0],P[1]-F[1],P[2]-F[2]).normalize(),g.crossVectors(f,b).normalize(),h.crossVectors(g,f);const O=[];for(let $=0;$<S;$++){const W=L*Math.cos($*mn/S),V=N*Math.sin($*mn/S);O.push([E+W*h.x+V*g.x,D+W*h.y+V*g.y,T+W*h.z+V*g.z,k?k(A,$,j):j,_])}if(A)for(let $=0;$<S;$++){const W=($+1)%S;d[A-1][3]&&u(C[$],C[W],O[$]),L&&u(O[$],C[W],O[W])}C=O}}function x(d,S,b,k,C,A=k,F=k,P=0){m([[d,S-A,b,0,C,P],[d,S,b,k,C,P,F],[d,S+A,b,0,C,P]],4,Wo)}function p(d,S,b,k,C){m([[d,S-k,b,0,6046276],[d,S-.48*k,b,.87*k,3549506],[d,S+.31*k,b,k,zr],[d,S+.78*k,b,.67*k,2107461],[d,S+k,b,0,4740482]],7,Wo),x(d+.54*k,S+.47*k,b+.64*k*C,k*.32,16776934)}function w(d,S,b){const k=[],C=[];for(const[A,F,P,E,D,T]of d)k.push([A-E*S,F,P-E*b,D,T]),C.push([A+E*S,F,P+E*b,D,T]);for(let A=1;A<d.length;A++)u(k[A-1],C[A-1],k[A]),d[A][3]&&u(k[A],C[A-1],C[A])}if(e==="crab"){const d=o?14373171:11225144,S=o?8466761:7615554,b=o?16746578:15562308;m([[0,.053,0,0,S],[0,.092,0,.17,16037760,0,.227],[0,.168,0,.207,d,0,.258],[0,.224,0,.176,b,0,.205],[0,.256,0,0,d]],a?16:6,Wo,(k,C,A)=>C%4===1?d:A);for(const k of[-1,1]){for(let F=0;F<4;F++){const P=.126-.084*F,E=(1.36-F)*.084,D=(.5-.038*Math.abs(F-1.45))*k,T=[[P,.116,.13*k,.034,S],[P+E,.164,D*.73,.032,b,.18],[P+E*1.28,.117,D*.91,.023,d,.48],[P+E*1.55,.048,D*.97,.015,eo,.75],[P+E*1.86,0,D,0,S,1]];a?m(T,5,Wo):w([T[0],T[1],T[4]],1,0)}const C=[[.13,.124,.142*k,.042,S],[.226,.133,.284*k,.05,d,.06],[.303,.19,.292*k,.082,b,.1,.061],[.365,.201,.263*k,.071,d,.17,.051],[.403,.19,.225*k,.035,b,.22],[.414,.174,.168*k,0,eo,.34]],A=[[.348,.224,.257*k,.036,d,.16],[.375,.266,.216*k,.03,b,.25],[.393,.258,.178*k,.023,eo,.36],[.401,.224,.15*k,0,eo,.45]];if(a){m(C,7,po),m(A,5,po),m([[.146,.172,.099*k,.032,b],[.189,.241,.108*k,.021,16757086]],6,$a),p(.191,.247,.109*k,.037,k),x(.2,.135,.026*k,.024,16100725,.029,.028),m([[.191,.174,.044*k,.006,S],[.247,.187,.055*k,.004,b,.49],[.282,.216,.087*k,0,eo,1]],4,$a);for(let F=0;F<4;F++){const P=-.105+F*.058,E=(.086+.064*Math.sin(F*.91))*k,D=.257-.032*Math.hypot(P/.176,E/.205);x(P,D,E,.015,o?16764788:16758117,.008,.023),m([[P,.155,.224*k,.024,d],[P+.018,.171,(.253+.024*Math.sin(F*.9))*k,0,b]],4,po)}x(-.019,.248,.05*k,.024,d,.009,.022),x(.072,.241,.065*k,.014,eo,.009,.024)}else m([C[0],C[2],C[5]],4,po),w([A[0],A[1],A[3]],1,0),x(.184,.225,.1*k,.033,zr)}}if(e==="lobster"||e==="shrimp"){const d=e==="shrimp",S=d?o?16271940:15296082:o?8864560:3493720,b=d?16757365:15107903,k=d?14038085:5843523,C=d?16773336:16767614;for(let D=-2;D<=2;D++){const T=[[-.316,.071,.012*D,.017,S,.16],[-.411+.008*D*D,.037,.049*D,.012,b,.27,.038],[-.449+.011*D*D,.016,.056*D,.006,k,.34,.032],[-.462+.011*D*D,.012,.057*D,0,C,.36]];a?m(T,5,po):w(T.map(([L,j,_,N,O,$,W])=>[L,j,_,W??N,O,$]),0,1)}const A=d?.129:.031,F=[[-.369,.057,0,0,k,.24]];for(let D=0;D<6;D++){const T=D/5,L=-.337+T*.289,j=.075+.036*T+A*Math.sin(T*(d?2.41:2.03)),_=d?.031+.04*T:.042+.04*T;if(F.push([L,j,0,_,b,.19*(1-T),_*(d?.86:1.24)]),a&&F.push([L+.023,j+.006,0,_*.99,S,.17*(1-T),_*1.09],[L+.028,j+.007,0,_*.89,k,.16*(1-T),_]),d&&a&&D>0)for(const N of[-1,1])m([[L,j-.61*_,.024*N,.013,S,.1],[L-.037,j-.091,.029*N,.017,b,.33,.005],[L-.058,j-.112,.036*N,0,C,.65]],4,$a)}m(a?F:[F[0],F[2],F[5],F[6]],a?9:4,po,(D,T,L)=>T===0&&d||D%3===1&&T===2?C:L);const P=d?.168:.15,E=[[-.109,P,0,.044,k],[-.042,P,0,d?.082:.106,S,0,d?.063:.119],[.098,P,0,d?.079:.109,b,0,d?.065:.123],[.18,P-.005,0,d?.057:.074,S,0,.071],[.217,P+.017,0,0,C]];m(a?E:[E[0],E[2],E[4]],a?10:5,po,(D,T,L)=>T===0&&d?C:L),a&&m([[.142,P+.045,0,.032,S],[.244,P+.079,0,.018,b],[d?.357:.276,P+.106,0,0,C]],5,$a);for(const D of[-1,1]){const T=d?.152:.232;for(let j=0;j<5;j++){const _=.141-j*(d?.041:.051),N=(2-j)*.053+(d?.095:0),O=[[_,P-.037,.034*D,.018,k],[_+N*.43,.108,T*.78*D,d?.009:.019,S,.22],[_+N*.71,.063,T*D,d?.007:.013,C,.54],[_+N,0,T*.94*D,0,b,1]];a?m(O,4,Wo):w([O[0],O[1],O[3]],1,0)}const L=[[.15,P+.056,.052*D,.02,S],[.247,P+.133,.089*D,.016,b,.08],[.327,P+.181,.129*D,.011,k,.22],[.422,P+.211,.195*D,.008,C,.48],[.537,P+.193,.304*D,.005,b,.78],[.67,P+.106,.439*D,0,C,1]];if(d)for(const j of L)j[1]-=.105*(j[5]??0),j[2]*=.64,j[3]*=.65;if(a){m(L,4,$a),m([[.177,P,.05*D,.007,S],[.32,P+.036,.069*D,.005,C,.41],[.452,P-.012,.072*D,0,C,1]],4,$a),p(.18,P+.029,.064*D,.027,D);for(let j=0;j<5;j++){const _=.111-.042*j;d||m([[_,P+.064,.06*D,.021,S],[_+.027,P+.126,.078*D,0,C]],4,$a),x(_,P+.024,(d?.056:.109)*D,.011,C,.022,.012)}}else w([L[0],L[2],L[5]],0,1),x(.175,P+.042,.076*D,.029,zr)}}if(e==="star"||e==="brittle"){const d=e==="brittle",S=d?.078:.16,b=d?o?9853305:10570814:o?15684151:16224307,k=d?16623704:16764526,C=d?4663633:12596550;for(let F=0;F<5;F++){const P=mn*F/5,E=Math.cos(P),D=Math.sin(P),T=.456+.065*n(),L=n()*mn,j=[],_=d?a?14:6:a?6:4;for(let N=0;N<=_;N++){const O=N/_,$=S*.45+(T-S*.45)*O,W=Math.sin(O*(d?7.6:2.4)+L)*O*(d?.103:.032),V=E*$-D*W,G=D*$+E*W,Y=(d?.024:.101)*(1-.9*O),re=(d?.008:.006)+Y*(d?.84:.58),te=d&&N%3===1?k:N===_?eo:b,oe=(d?.74:.17)*O*O;if(j.push([V,re,G,Y*.64,te,oe,Y]),!(!a||N===0||N===_)){for(const le of[-1,1]){const R=le*Y;d?m([[V-D*R*.82,re,G+E*R*.82,.004,b,oe],[V+E*R*.49-D*R*1.83,re+.004,G+D*R*.49+E*R*1.83,0,eo,oe]],3,po):x(V-D*R*.49,re+Y*.48,G+E*R*.49,Y*.104,k,Y*.107,Y*.11,oe)}d||x(V,re+Y*.64,G,Y*.156,eo,Y*.11,Y*.156,oe)}}a||!d?m(j,a?d?4:7:3,po,(N,O,$)=>O===0&&!d?k:O===3?C:$):w(j,-D,E)}const A=d?.054:.135;if(m([[0,.002,0,0,C],[0,.028,0,S,b],[0,A*.83,0,S*.79,b],[0,A,0,0,k]],a?15:5,Wo,(F,P,E)=>P%3===1?k:E),a)for(let F=0;F<5;F++){const P=F*mn/5;x(.55*S*Math.cos(P),A*.91,.55*S*Math.sin(P),.086*S,eo)}}if(e==="urchin"){const d=o?5317203:2108502,S=o?11159935:4353158,b=o?16757401:8182458;m([[0,0,0,0,d],[0,.126,0,.242,d],[0,.235,0,.23,d],[0,.332,0,.136,S],[0,.36,0,0,d]],a?15:5,Wo);const k=a?124:30;for(let C=0;C<k;C++){const A=-.327+1.32*(C+.45)/k,F=C*2.39996323,P=Math.cos(F)*Math.sqrt(1-A*A),E=Math.sin(F)*Math.sqrt(1-A*A),D=.389+.117*n(),T=C%5===0||C%7===0,L=[[.209*P,.168+.159*A,.209*E,a?.024:.064,d],[P*D*.72,.168+.72*A*D,E*D*.72,.013,T?b:S,.04],[P*D,.168+A*D,E*D,0,T?eo:b,.096]];a?m(L,3,po):w([L[0],L[2]],-Math.sin(F),Math.cos(F))}}if(e==="cucumber"){const d=o?10043476:5795164,S=o?6561604:3358288,b=o?15829837:14920556,k=[],C=a?14:6;for(let A=0;A<=C;A++){const F=A/C,P=F*.88-.46,E=.07*Math.sin(Math.PI*F),D=Math.pow(Math.sin(F*Math.PI),.52),T=A===0||A===C?0:.043+.105*D,L=.088+.041*D+.016*Math.cos(F*8.2);if(k.push([P,L,E,T,d,.066*D,T*1.06]),!(!a||T===0)){for(let j=-2;j<=2;j++){const _=.608*j+.08*n(),N=Math.cos(_),O=Math.sin(_),$=.026+.037*n(),W=T*1.06;m([[P,L+N*T*.85,E+O*W*.85,.026,S,.066*D],[P-.006,L+N*(T+.012),E+O*(W+.012),.015,b,.1],[P-.018,L+N*(T+$),E+O*(W+$),0,eo,.19]],4,Wo)}for(const j of[-1,1])m([[P,L*.58,E+.66*T*j,.019,d],[P,.007,E+.78*T*j,0,b,.29]],4,Wo)}}m(k,a?12:6,po,(A,F,P)=>F>=4&&F<=8?S:P);for(let A=0;A<(a?10:6);A++){const F=A*mn/(a?10:6),P=Math.cos(F),E=Math.sin(F),D=[[.355,.118+.039*P,.039*E,.015,S],[.449,.119+.088*P,.088*E,.011,b,.47],[.5,.116+.1*P,.1*E,0,eo,.95]];a?(m(D,4,po),x(.47,.119+.095*P,.095*E,.017,eo,.016,.016,.72)):w(D,0,1)}}if(e==="anemone"){const d=o?10107254:1404277,S=o?16149108:3193247,b=o?16757621:9168831,k=o?16772531:16762317;m([[0,0,0,0,d],[0,.012,0,.205,d],[0,.14,0,.159,S],[0,.241,0,.256,d,.07],[0,.283,0,.21,S,.1],[0,.271,0,.086,b,.1],[0,.307,0,.056,k,.1],[0,.255,0,0,d,.1]],a?18:5,Wo,(A,F,P)=>A>3&&F%3===1?b:P);const C=a?36:15;for(let A=0;A<C;A++){const F=A>=C*.59,P=A*2.39996323,E=Math.cos(P),D=Math.sin(P),T=(n()-.5)*.151,L=(F?.13:.359)+n()*(F?.12:.123),j=.394+n()*.225+(F?.121:0),_=F?.114:.218,N=a?F?.028:.035:.051,O=[[E*_,.246,D*_,N,d,.065],[E*_*1.17-D*T,.338,D*_*1.17+E*T,N*.94,S,.25],[E*L-D*T*.84,j*.84,D*L+E*T*.84,N*.62,b,.67],[E*L,j,D*L,N*.88,k,.95],[E*L*.985,j+.027,D*L*.985,0,k,1]];a?m(O,5,new J(-D,0,E)):w([O[0],O[2],O[4]],-D,E)}}const M=new ft;M.setAttribute("position",new Qe(s,3)),M.setAttribute("color",new Qe(r,3)),M.setAttribute("flex",new Qe(i,1)),M.computeBoundingBox();const{min:v,max:z}=M.boundingBox,y=1/Math.max(z.x-v.x,z.z-v.z);return M.applyMatrix4(new yt().makeScale(y,y,y).setPosition(-(z.x+v.x)*.5*y,-v.y*y,-(z.z+v.z)*.5*y)),M.computeVertexNormals(),M}const w1={damsel:{depth:.194,width:.079,fork:.118,spread:.146,eye:.042,back:1471150,flank:3072957,band:4307447,fin:4704222,belly:12516321,flash:14352367},anthias:{depth:.148,width:.067,fork:.128,spread:.181,eye:.038,back:14037848,flank:16746039,band:16755778,fin:16204624,belly:16768430,flash:16767862},wrasse:{depth:.104,width:.052,fork:-.024,spread:.083,eye:.026,back:1659997,flank:3714949,band:16540972,fin:3840387,belly:16772031,flash:7402222},arcticCod:{depth:.089,width:.043,fork:.049,spread:.092,eye:.034,back:6510952,flank:9930116,band:10921377,fin:7825783,belly:15199194,flash:16773053},notothen:{depth:.122,width:.094,fork:-.027,spread:.101,eye:.036,back:3753539,flank:8554067,band:11835747,fin:9728077,belly:16768429,flash:14214547}};function x1(e,t,a){const n=w1[e],o=ut(t),{fork:s,spread:r,eye:i,back:c,flank:l,band:u,fin:f,belly:h,flash:g}=n,m=e==="damsel",x=e==="anthias",p=e==="wrasse",w=e==="notothen",M=e==="arcticCod",v=n.depth*(.95+.1*o()),z=n.width*(.94+.12*o()),y=ss(),d=M?.018:p?-.012:-.007,S=w?.94:p?.65:.79,b=[[-.291,.003,v*.22,z*.25],[-.224,.004,v*.31,z*.32],[-.164,.008,v*(m?.61:.49),z*.51],[-.054,.011,v*.78,z*.74],[.065,.009,v*.94,z*.89],[.164,.007,v,z],[.253,.009,v*(w?1:.93),z*.98],[.341,.009,v*S,z*(w?1:.84)],[.423,.005,v*(w?.58:.41),z*(w?.78:.57)],[.477,d-.008,v*.19,z*.28],[.5,d,v*.076,z*.14]],k=($,W)=>{if(W>.78)return c;if(W<-.52)return h;if(w&&$<.44&&W>-.4){const V=Math.sin(39*$+W*3.6)+.57*Math.cos(62*$-W*7.8);if(V>.46)return c;if(V<-.7)return g}if(p&&$<.35){if(!a&&W>0)return u;const V=.17*Math.sin(($-.01)*22);if(Math.abs(W-V)<.24)return u;if(W<V)return W<-.41?h:g}return $>.23&&$<.3&&W<.67&&(x||m)?u:W>.42?l:W<-.22?w?u:h:u};y.profile(a?b:[b[0],b[3],b[5],b[7],b[10]],k,a?16:6);const C=-.241,A=$=>-.5+(s>0?s*(1-Math.abs($)**1.86):-s*Math.abs($)**1.92),F=a?[-1,-.85,-.57,-.27,0,.27,.57,.85,1]:[-1,-.55,0,.55,1];y.skin("y",F.map($=>{const W=A($),V=C-(C-W-.014)*Math.abs($)**.83;return[r*$,(W+V)*.5,0,(V-W)*.5,.012-.01*Math.abs($)]}),($,W)=>Math.abs($)>.88*r?g:W<-.56?c:W>.24?f:l,a?6:4);function P($,W,V,G,Y,re=0){const te=W*v*G,oe=[te,$,0,V,.012],le=[te+W*Y*.72,$-.027,0,V*.88,.007],R=[te+W*Y,$-.043+re,0,V*.44,.003];y.skin("y",a?[oe,le,R]:[oe,R],(B,H)=>B===R[0]?x?u:g:H<-.5?c:f,a?6:3)}if(M?(P(.178,1,.077,.8,.064),P(.022,1,.071,.81,.046),P(-.146,1,.086,.43,.042),P(-.114,-1,.112,.35,.047),a&&P(.053,-1,.074,.66,.045)):(P(.041,1,.235,.55,v*(w?.69:.8)),a&&(w||x)&&P(.203,1,.056,.76,v*.81,.039),P(-.037,-1,.15,.47,v*.62)),a)for(const $ of[-1,1]){const W=w?.184:p?.085:.105,V=z*.84;y.skin("z",[[$*V,.183,-.012,.026,.027],[$*(V+W*.39),.108,-.022,.059,w?.07:.03],[$*(V+W*.81),.037,-.046,.063,w?.096:.032],[$*(V+W),-.027,-.06,.024,w?.076:.012]],(te,oe,le)=>Math.abs(te)===V+W?g:oe<-.3||le<-.49?f:w?u:l,6),y.skin("y",[[-.71*v,.146,.039*$,.037,.012],[-1.04*v,.085,.052*$,.034,.008],[-(x?1.71:1.19)*v,x?-.105:.014,.064*$,.009,.003]],te=>Math.abs(te)>1.14*v?g:f,4);const G=v*(w?.425:.3)+.005,Y=z*(w?.846:.724),re=Y+.28*i;if(y.skin("z",[[(Y-.44*i)*$,.343,G,1.19*i,1.15*i],[re*$,.343,G,1.14*i,1.11*i],[(Y+.34*i)*$,.346,G,.97*i,.94*i],[(Y+.64*i)*$,.346,G,.66*i,.66*i]],(te,oe,le)=>Math.abs(te)<=re?g:le<-.34?4534342:991032,10),y.oval(.346+.26*i,G+.3*i,$*(Y+.659*i),i*.29,i*.28,i*.11,16775647,5),y.skin("y",[[-.44*v,.273,.84*z*$,.004,.004],[.011,.241,.99*z*$,.008,.005],[.45*v,.259,.886*z*$,.005,.004]],(te,oe)=>oe>0?g:c,4),m||x||w)for(let te=0;te<4;te++){const oe=.14-.054*te,le=te%2?g:m?8449535:u,R=v*(.36+.075*Math.sin(te*2))+.007,B=z*(.928-.05*te)*$;y.skin("z",[[B-.006*$,oe,R,.011,.007],[B+.004*$,oe,R,.009,.006]],le,4)}}a&&M&&y.skin("y",[[-.002,.468,0,.005,.003],[-.046,.462,0,.002,.001]],h,4);const E=y.geometry().toNonIndexed();E.deleteAttribute("eyeFold"),E.deleteAttribute("normal"),E.computeBoundingBox();const{min:D,max:T}=E.boundingBox,L=1/(T.x-D.x);E.applyMatrix4(new yt().makeScale(L,L,L).setPosition(-.5*L*(T.x+D.x),-.5*L*(T.y+D.y),-.5*L*(T.z+D.z)));const{color:j,position:_}=E.attributes,N=new Float32Array(j.count*3),O=new Float32Array(j.count);for(let $=0;$<j.count;$++)N[$*3]=j.getX($),N[$*3+1]=j.getY($),N[$*3+2]=j.getZ($),O[$]=Math.max(0,(-_.getX($)-.06)/.44)**1.56;return E.setAttribute("color",new rt(N,3)),E.setAttribute("flex",new rt(O,1)),E.computeVertexNormals(),E}const Ar=Math.PI*2,{sin:St,cos:No}=Math,sa=(e=0,t=0,a=0)=>new J(e,t,a),Vt=(e,t,a)=>sa(No(e)*t,a,St(e)*t),b1={kelp:[4804653,5866309,11710004,15978853],sugar:[5388841,9004833,12752940,16768378],grass:[4547385,2459223,8303680,13823361],wrack:[5714210,8869156,12092720,15912537],red:[5839160,10429261,15093094,16753537],halimeda:[1402972,4560203,9291604,14347417]};function M1(e,t,a){const n=ut(t),[o,s,r,i]=b1[e].map(d=>new _e(d)),c=Ar*n(),l=n()*.33;if(e==="kelp"||e==="sugar"){const d=.5+.5*St(c);s.lerp(new _e(2318159),.65*d),r.lerp(new _e(8627017),.76*d)}s.lerp(r,l),r.lerp(i,l*.67);const u=[],f=[],h=new _e(9723950),g=sa(),x=sa(0,e==="grass"?.021:.053,0);function p(d,S,b){for(const{point:k,color:C}of[d,S,b])u.push(k.x,k.y,k.z),f.push(C.r,C.g,C.b)}function w(d,S,b,k,C,A){const F=S.clone().sub(d).normalize(),P=sa(0,0,1).cross(F).normalize(),E=F.clone().cross(P);function D(L){const j=Ar*L/C,_=P.clone().multiplyScalar(No(j)).addScaledVector(E,St(j)),N=A.clone().multiplyScalar(.88+.12*No(j));return[{point:d.clone().addScaledVector(_,b),color:N},{point:S.clone().addScaledVector(_,k),color:N}]}let T=D(0);for(let L=1;L<=C;L++){const j=D(L);p(T[0],j[0],T[1]),p(T[1],j[0],j[1]),T=j}}if(w(g,x,.03,.019,a?6:3,o),a&&e!=="grass")for(let d=0;d<6;d++){const S=c+Ar*d/6,b=Vt(S,.038,.026);w(x,b,.012,.008,3,o),w(b,Vt(S+.25,.064+.019*St(3*S),.003),.008,.002,3,o)}function M(d,S,b,k=0){const C=[];for(let A=0;A<=d;A++){const F=A/d,{spine:P,angle:E,width:D,fold:T,tone:L}=b(F),j=Vt(E,D,0),_=Vt(E+Math.PI/2,D,0);let N;for(let O=0;O<=S;O++){const $=2*O/S-1,W=Math.abs($),V=k*(St(41*F+1.4*$+c)+.36*No(19*F-3*$)),G=P.clone().addScaledVector(j,$*(1+.22*V*W)).addScaledVector(_,T*(1-W)+W**3*V),Y=L.clone().lerp(i,a?(.09+.05*$+.06*V)*W:.05);O===S/2&&S>1&&Y.multiplyScalar(1.14);const re={point:G,color:Y};A&&O&&N&&(p(N,C[O-1],C[O]),p(C[O],C[O-1],re)),N=C[O],C[O]=re}}}if(e==="kelp"){const d=Vt(c,.037,.24+.1*n());w(x,d,.019,.014,a?6:3,o.clone().lerp(s,.5));const S=d.clone().add(sa(.043,.095,.012));M(a?4:1,a?4:1,k=>({spine:d.clone().lerp(S,k),angle:0,width:.014+.12*k,fold:.27*(1-k),tone:s.clone().lerp(r,.34*k)}));const b=7+Math.floor(3*n());for(let k=0;k<b;k++){const C=2*k/(b-1)-1,A=S.clone().add(sa(.112*C,0,0)),F=(.73-.18*Math.abs(C))*(.83+.23*n()),P=.25+.34*n(),E=k*2.4+c,D=(.024+.024*n())*(a?1:1.15),T=n()*.34;M(a?13:4,a?2:1,L=>{const j=C*(.14*L+.14*L*L)+.032*L*St(7*L+E),_=F*L-P*L**3*(.24+.56*C*C),N=.127*L*St(E)+.16*L**2+.053*L*St(6*L+E);return{spine:A.clone().add(sa(j,_,N)),angle:L*(.94*St(4*L+E)+.6*C),width:D*(.54+.55*St(2.8*L)-.41*L**7),fold:.24*L*No(5*L+E),tone:s.clone().lerp(r,.2+T+.41*St(2.41*L))}},.19)}}else if(e==="sugar")for(const d of[1,-1]){const S=d===1?1:.52+.24*n(),b=Vt(d*.76,.043,.126*S);w(x,b,.017,.012,a?5:3,o.clone().lerp(s,.4));const k=d*(.26+.36*n()),C=.095+.035*n(),A=c+d;M(a?30:12,a?6:1,F=>{const P=Vt(k,d*(.19*F+.085*F*F),.91*F-.05*F**4).add(sa(.042*F*St(8*F+A),.004*F*No(41*F+A),.076*F*No(9*F+A))),E=(.13+.91*St(Math.PI*F)**.58+.1*F)*(1+.11*St(29*F+A));return{spine:b.clone().addScaledVector(P,S),angle:k+.54*St(6*F+A)+F*.75,width:C*E*S,fold:.12+.101*No(38*F+A),tone:s.clone().lerp(r,.26+.48*F+.14*St(14*F+A))}},.25)}else if(e==="grass")for(let d=-1;d<=1;d++){const S=sa(d*.058,.013,.013*d);d&&(a?w(x,S,.012,.011,4,o):p({point:x,color:o},{point:S,color:o},{point:g,color:o}));for(let b=0;b<6;b++){const k=c+2.4*b+d*1.91,C=.1+.067*b+.13*n(),A=.7+.27*n()-.031*b,F=n();!a&&b%2||M(a?8:4,a?2:1,P=>({spine:S.clone().add(Vt(k+.17*St(5*P),C*P*P,A*P-.061*b*P**3)),width:(a?.013:.022)*(1-.4*P**12),angle:k+1.57+1.1*P*St(3*P+k),fold:.28,tone:o.clone().lerp(s,Math.min(1,P*5)).lerp(r,.23+.54*P).lerp(h,b>2?F*P**11:0)}))}}else if(e==="wrack")for(let d=0;d<4;d++){const S=c+d*2.4,b=.68+.24*n(),k=.13+.28*n(),C=A=>x.clone().add(Vt(S+.28*St(6*A+S),k*A**1.42,A*b));M(a?6:3,a?2:1,A=>({spine:C(A),angle:S+1.2*A,width:(a?.023:.036)*(1.1-.78*A),fold:.36,tone:o.clone().lerp(r,A)}));for(let A=0;A<6;A++){const F=C(.17+A*.133),P=S+A*2.4,E=.14+.095*n(),D=T=>F.clone().add(Vt(P,E*T*(1.28-.45*T),E*T*(.54+.36*T)));if(!(!a&&A===0)&&(M(a?4:1,1,T=>({spine:D(T),angle:P+.93+T,width:(a?.024:.042)*(1-.56*T),fold:0,tone:s.clone().lerp(r,.24+.68*T)})),!!a)){for(let T=0;T<4;T++){const L=D(.16+.19*T),j=P+(T%2?1:-1)*1.13;M(2,1,_=>({spine:L.clone().add(Vt(j,E*.43*_,E*.45*_)),angle:j+.82,width:.021*(1-.72*_),fold:0,tone:s.clone().lerp(i,.23+.36*_)}))}if(A>=3){const T=D(.65);w(D(.49),T,.004,.019,3,r),w(T,D(.8),.019,.004,3,r.clone().lerp(i,.43))}}}}else if(e==="red"){let d=function(S,b,k,C){const A=(.33-.05*C)*(.89+.25*n()),F=.087-.018*C,P=n()-.5,E=D=>S.clone().add(Vt(b,k*A*D,A*D)).add(Vt(b+1.57,.07*D*St(4*D+c+k),0));if(M(a?5:1,a?2:1,D=>({spine:E(D),angle:b+.61*P*D,width:F*(a?.31+.76*St((C===2?3.04:2.57)*D):.72+.15*D),fold:.32,tone:s.clone().lerp(r,.11+.3*C+.22*D)}),.32),C<2)for(const D of[-1,1])d(E(.95),b+.52*P,k*.68+D*(.43+.19*n()),C+1)};for(let S=0;S<4;S++)d(x,c+2.4*S,.3+.49*n(),0)}else{let d=function(S,b,k,C){const A=(.25-.026*C)*(.96+.24*n()),F=A*(.53+.17*n()),P=Vt(b,No(k),-St(k)),E=Vt(b,St(k),No(k)),D=(N,O)=>S.clone().addScaledVector(P,F*N).addScaledVector(E,A*O),T=s.clone().lerp(r,.13+.23*C),L={point:D(0,.49).add(Vt(b+1.57,.031,0)),color:T},_=(a?[[0,0],[.6,.06],[1,.5],[.9,.84],[.52,1],[0,.94],[-.52,1],[-.9,.84],[-1,.5],[-.6,.06]]:[[0,0],[1,.53],[.52,1],[-.52,1],[-1,.53]]).map(([N,O])=>({point:D(N,O),color:T.clone().lerp(i,.08+.24*O)}));if(a)for(let N=0;N<_.length;N++)p(L,_[N],_[(N+1)%_.length]);else for(let N=1;N<_.length-1;N++)p(_[0],_[N],_[N+1]);if(C<3)for(const N of[-1,1])C===2&&N===1||d(D(N*.52,1),b+.48*(n()-.5),k*.61+N*(.17+.33*n()),C+1)};for(let S=0;S<2;S++)d(x,c+S*1.35,.18+.36*n(),0)}let v=0;for(let d=1;d<u.length;d+=3)v=Math.max(v,u[d]);const z=new Float32Array(u.length/3);for(let d=0;d<u.length;d+=3)u[d]/=v,u[d+1]=Math.max(0,u[d+1]/v),u[d+2]/=v,z[d/3]=u[d+1]**1.5;const y=new ft;return y.setAttribute("position",new Qe(u,3)),y.setAttribute("color",new Qe(f,3)),y.setAttribute("flex",new rt(z,1)),y.computeVertexNormals(),y.computeBoundingSphere(),y}const k1={staghorn:[[6369619,14637398,16751729,16772029],[5252963,11357099,15699140,14743807],[5584197,12282177,16761700,16773567]],table:[[6434885,13456732,16749673,16769968],[5123675,9913486,15435446,16767934],[2704988,3574931,8770992,16773024]],boulder:[[3885399,5670488,10077277,16772485],[3879257,5399961,4639162,16773022],[5779272,11817552,16750947,16767384]],fan:[[5514564,12399712,16411232,16764551],[4268114,9061276,14513605,16436707],[6828076,13261098,16755519,16771999]],sponge:[[7482161,14568228,16747568,16767595],[6367556,12004951,16745065,16759158],[7029290,12941858,16107064,16771734]],vase:[[4481141,8695742,13232342,16776419],[6050650,12233876,15850671,16775389],[5657200,10262963,13882072,16187373]],whip:[[6763322,12344119,16359248,16772543],[6500690,12670321,16357002,16772057],[5324107,12360567,16241818,16775901]],soft:[[7615815,13526110,16750192,16770743],[6502739,12940178,16233139,16773591],[6570048,14054454,16759123,16773561]]},Pr=Math.PI*2,ta=Math.PI*(3-Math.sqrt(5)),gt=(e,t,a)=>new J(Math.cos(e)*t,a,Math.sin(e)*t),Kt=(e,t,a)=>e.clone().lerp(t,a);function ef(e,t,a,n=!1){const o=ut(t),s=ut(t^12854687),r=k1[e],[i,c,l,u]=r[Math.floor(o()*r.length)].map(W=>new _e(W)),f=Pr*o(),h=[],g=[],m=n?new Map:null,x=[];function p(W){if(m){const Y=m.get(W);if(Y!==void 0){x.push(Y);return}x.push(m.size),m.set(W,m.size)}const{p:V,c:G}=W;h.push(V.x,V.y,V.z),g.push(G.r,G.g,G.b)}function w(W,V,G){p(W),p(V),p(G)}function M(W,V){for(let G=0;G<W.length;G++){const Y=(G+1)%W.length;w(W[G],V[G],W[Y]),w(W[Y],V[G],V[Y])}}function v(W,V){for(let G=0;G<W.length;G++)w(W[G],V,W[(G+1)%W.length])}function z(W,V){return Array.from({length:W},(G,Y)=>V(Y*Pr/W,Y))}function y(W,V,G,Y,re,te,oe=4,le){const R=V.clone().sub(W).normalize(),B=(Math.abs(R.z)<.8?new J(0,0,1):new J(1,0,0)).cross(R).normalize(),H=B.clone().cross(R),ue=(be,Fe,de)=>z(oe,Me=>({p:be.clone().addScaledVector(B,Fe*Math.cos(Me)).addScaledVector(H,Fe*Math.sin(Me)),c:de})),ie=ue(W,G,re);if(!Y)return v(ie,{p:V,c:te});const Q=ue(V,Y,te);M(ie,Q),le&&v(Q,{p:V.clone().addScaledVector(R,Y*.92),c:le})}function d(){const W=new J,V=(Y,re,te,oe,le,R)=>{const B=(ue,ie,Q)=>z(3,be=>({p:gt(be+f,ie,0).add(ue),c:Q})),H=B(re,oe,R);M(B(Y,te,le),H),w(H[0],H[2],H[1])},G=gt(f,.063,.54);a?y(W,G,.085,.024,i,l,5,u):V(W,G,.085,.028,i,u);for(let Y=0;Y<6;Y++){const re=f+Pr*(Y+.3*o())/6,te=.22+.096*o(),oe=.167+.148*o(),le=gt(re,te,oe),R=Kt(i,c,.5+.43*o()),B=Kt(l,u,.43+.38*o()),H=le.clone().add(gt(re-.56,.127+.055*o(),.162+.1*o())),ue=le.clone().add(gt(re+1.73,.122+.049*o(),.16+.18*o()));if(!a){y(W,le,.087,.056,i,R,3),V(le,H,.065,.025,R,B),V(le,ue,.052,.019,c,u);continue}const ie=gt(re-.22,te*.52,oe*.7);y(W,ie,.076,.061,i,R,5),y(ie,le,.067,.044,R,c,5);for(const Q of[H,ue]){const be=le.clone().lerp(Q,.55).add(gt(re,.038,-.014));y(le,be,.048,.035,c,l,5),y(be,Q,.037,.016,l,B,5,u);for(let Fe=0;Fe<4;Fe++){const de=le.clone().lerp(be,.12+.27*Fe),Me=re+Fe*ta+.51*s(),se=de.clone().add(gt(Me,.072,.046+.069*s())),we=se.clone().add(gt(Me,.012,.039+.06*s()));y(de,se,.024,.017,c,l,3),y(se,we,.018,.01,l,B,3,u)}}for(let Q=0;Q<3;Q++){const be=Q===0?ie:Q===1?le:G.clone().multiplyScalar(.52+.28*s()),Fe=be.clone().add(gt(re+1.2*Q,.053,.092+.095*s()));y(be,Fe,.036,.017,c,l,3,u);const de=be.clone().lerp(Fe,.51);y(de,de.clone().add(gt(re+Q*1.63,.063,.081)),.02,.01,l,B,3,u)}}}function S(){const W=a?24:12;for(let V=0;V<3;V++){const G=f+V*ta,Y=(V===0?.39:.32)*(.94+o()*.15),re=.134+.108*V,te=gt(G,.162+.035*o(),re),oe=Kt(c,l,.09+.18*V),le=Kt(i,c,.38+.29*V),R=de=>Y*(1+.16*Math.sin(3*de+G)+.106*Math.cos(5*de+f)+.066*Math.sin(8*de-f)),B=(de,Me)=>gt(de,Me*R(de),Me*(.027*Math.sin(2*de+G)+.029*Math.sin(de-G)+.02*Math.cos(4*de+G)+.042*Me)).add(te),H=(de,Me,se,we)=>z(W,ye=>({p:B(ye,de).add(new J(0,Me,0)),c:Kt(se,we,.5+.5*Math.sin(5*ye+G))})),ue=H(1,-.006,l,u),ie={p:te.clone().add(new J(0,-.068,0)),c:i};if(y(new J,te.clone().add(new J(0,-.043,0)),.087,.048,i,c,a?6:3),!a){const de=H(.87,-.038,le,c).filter((Me,se)=>se%2===0);for(let Me=0;Me<de.length;Me++){const se=de[Me],we=de[(Me+1)%de.length],ye=ue[2*Me+1];ye.p.y+=.027+.017*Math.cos(2*Me+G),ye.c=u,w(se,ue[2*Me],ye),w(se,ye,we),w(we,ye,ue[(2*Me+2)%W])}v(de.reverse(),ie),v(ue,{p:te,c:le});continue}const Q=H(.94,-.033,le,c);v(Q.slice().reverse(),ie),M(Q,ue);const be=H(.945,.011,u,l),Fe=H(.65,.009,oe,c);M(ue,be),M(be,Fe),v(Fe,{p:te,c:le});for(let de=0;de<32;de++){const Me=G+de*ta,se=.93*Math.sqrt(de/32),we=B(Me,se),ye=we.clone().add(gt(Me,.048*se*se,.026+.052*s()));we.y-=.012,y(we,ye,.024,.011,oe,Kt(c,l,.23+.77*se),3,u)}}}function b(){const W=a?36:12,V=a?20:5,G=.5+.112*o(),Y=gt(f,.108,0);let re;for(let te=0;te<V;te++){const oe=te/V,le=z(W,R=>{const B=.084*Math.sin(3*R+f)+.044*Math.sin(5*R-f),H=oe*Math.PI*.5,ue=Math.cos(R)*Math.cos(H),ie=Math.sin(R)*Math.cos(H),Q=4.3*ue+f,be=4.9*ie+f*.75,Fe=.85*Math.sin(2*be+.7*Q)+.92*Math.cos(Q+be),de=14*H+1.6*Math.sin(2.1*Q+.93*Math.sin(be)-H*4)+1.66*Math.cos(be+1.37*Math.sin(Q+be))+Fe,Me=Math.sin(de)*.5+.5,se=Kt(l,u,.42+.3*Math.cos(be+Q*.72)),we=Me>.49?Kt(c,se,(Me-.49)/.51):Kt(i,c,Me/.49),ye=(.388+B+.101*Math.sin(Math.PI*oe)+.038*Me)*Math.cos(H),Le=(G+.037*Me+B*.89*Math.sin(oe*Math.PI))*Math.sin(H);return{p:gt(R,ye,Le).addScaledVector(Y,oe),c:te===0?i:we}});re&&M(re,le),re=le}v(re,{p:Y.clone().setY(G+.018),c})}function k(){const W=(o()-.5)*.36,V=new J(0,.107,0);y(new J,V,.048,.031,i,c,a?6:3);const G=a?12:8,Y=a?6:4,re=(oe,le)=>{const R=oe*1.185+.048*Math.sin(oe*8+le*9+f),B=le*(.608+.058*Math.cos(f+7*oe)+.034*Math.sin(21*oe));return new J(Math.sin(R)*B+W*le*le,.105+Math.cos(R)*B,le*(.069*Math.sin(f+3*oe+le*2.5)+.028*Math.sin(oe*7+f)))},te=(oe,le,R,B,H)=>{if(a)return y(oe,le,R,.74*R,B,H,3);const ue=new J(le.y-oe.y,oe.x-le.x,0).normalize(),ie=(Fe,de,Me)=>({p:Fe.clone().addScaledVector(ue,de),c:Me}),Q=ie(oe,R,B),be=ie(le,R*.7,H);w(Q,be,ie(le,-R*.7,H)),w(Q,ie(le,-R*.7,H),ie(oe,-R,B))};for(let oe=0;oe<=G;oe++){const le=2*oe/G-1;for(let R=0;R<Y;R++){const B=R/Y,H=(R+1)/Y,ue=re(le,B),ie=re(le,H),Q=Kt(c,l,B),be=H===1?u:Kt(c,l,H);if(te(ue,ie,(a?.022:.026)*(1-.69*B),Q,be),oe<G&&R>0){const Fe=(oe+R)%2===0?.74:-.31;if(te(ue,re(le+2/G,B+Fe/Y),a?.007:.012,Q,be),a){const de=ue.clone().lerp(ie,.24),Me=re(le+(s()>.5?1:-1)/G,H+.054);if(y(de,Me,.011,.004,Q,l,3,u),R>2){const se=H+.079,we=re(le+.83/G,se);y(ue.clone().lerp(ie,.64),we,.007,0,l,u,3)}}}}}}function C(W){const V=W?1:a?6:4,G=W?a?24:9:a?9:5;for(let Y=0;Y<V;Y++){const re=f+ta*Y,te=W||Y===0?0:.21+.037*o(),oe=W?.27+.065*o():Y===0?.153:.096+.045*o(),le=W?.94:Y===0?.62:.31+.24*o(),R=W?.57+.12*o():.82,B=ie=>gt(re,te*(.53+.99*ie)+.04*ie*ie,le*ie);let H;const ue=(ie,Q,be,Fe=!1)=>{const de=z(G,(Me,se)=>{const we=.075*Math.sin(Me*3+re+ie)+.053*Math.sin(Me*5+re),ye=oe*Q*(1+we),Le=W?Math.round(ie*14):Y,Pe=Fe&&(se+Le)%2===0?Kt(be,u,.57):be;return{p:B(ie).add(gt(Me,ye,ie*ie*le*.031*Math.sin(Me*3+f))),c:Pe}});H&&M(H,de),H=de};if(!a)ue(0,.65,i),W&&(ue(.31,1.02,c),ue(.64,1.07,l),ue(.87,.91,l)),ue(1,R,l),ue(.985,R*.72,u);else{if(ue(0,.63,i),W)for(let ie=1;ie<=13;ie++){const Q=ie/14,be=.63+.427*Math.sin(Q*Math.PI)+.012*Math.cos(ie*2.6);ue(Q,be,Kt(c,l,Q),!0)}else ue(.22,.96,c),ue(.54,.88,c,!0),ue(.82,1.03,l),ue(.92,.81,l,!0);ue(1,R,u),ue(.98,R*.76,l),ue(.86,R*.7,i)}v(H,{p:B(.61),c:i.clone().multiplyScalar(.23)})}}function A(){for(let W=0;W<3;W++){const V=f+ta*W,G=.69+o()*.27,Y=te=>gt(V,te*(.206+.086*Math.sin(6*te+V)),G*te).add(gt(V+1.57,te*.087*Math.sin(te*7+f),0)),re=a?14:6;for(let te=0;te<re;te++){const oe=te/re,le=Y(oe),R=Y((te+1)/re),B=(a?.02:.025)*(1-.52*oe),H=Kt(c,l,oe),ue=le.clone().lerp(R,te===0?0:-.093);if(y(ue,R,B,.92*B,te===0?i:H,te+1===re?u:H,a?5:3,te+1===re?u:void 0),a)for(let ie=0;ie<4;ie++){const Q=le.clone().lerp(R,ie*.21+.08);y(Q,Q.clone().add(gt(ta*(te*4+ie),.032,.012)),.011,0,H,u,3)}}}}function F(){for(let V=0;V<6;V++){const G=f+ta*V,Y=V===0?.03:.176+.061*o(),re=V===0?.46:.24+.18*o(),te=gt(G,Y*.8,re*.61),oe=gt(G,Y,re),le=Kt(c,l,.12+.36*o());y(gt(G,.052,0),te,.088,.062,i,c,a?6:3),y(te,oe,.069,.057,c,le,a?6:3);for(let R=0;R<(a?5:3);R++){const B=G+R*ta,H=oe.clone().add(gt(B,.082,.075+.092*s()));if(!a){y(oe,H,.046,0,le,u,3);continue}const ue=oe.clone().lerp(H,.61);y(oe,ue,.04,.029,le,l,5),y(ue,H,.032,.043,l,l,5,u);for(let ie=0;ie<4;ie++){const Q=H.clone().add(gt(ie*ta+B,.052,.042));y(H,Q,.023,0,l,u,3)}}}}switch(e){case"staghorn":d();break;case"table":S();break;case"boulder":b();break;case"fan":k();break;case"sponge":C(!1);break;case"vase":C(!0);break;case"whip":A();break;case"soft":F();break}const P=new ft,E=new Qe(h,3);P.setAttribute("position",E),P.setAttribute("color",new Qe(g,3)),P.computeBoundingBox();const D=P.boundingBox,T=D.getSize(new J),L=ut(t^3787642)(),j=e==="staghorn"?.703+.114*L:e==="table"?.457+.078*L:e==="boulder"?.548+.106*L:void 0,_=1/Math.max(T.x,j?0:T.y,T.z),N=j?j/T.y:_,O={staghorn:0,table:0,boulder:0,fan:.55,sponge:.08,vase:0,whip:1,soft:.41}[e],$=new Float32Array(E.count);for(let W=0;W<E.count;W++){const V=E.getY(W)-D.min.y;$[W]=O*(V/T.y)**2,E.setXYZ(W,E.getX(W)*_,V*N,E.getZ(W)*_)}return m?P.setIndex(x):(P.setAttribute("flex",new Qe($,1)),P.computeVertexNormals()),P.computeBoundingBox(),P.computeBoundingSphere(),P}function*S1(e,t,a,n,o){const s=ut(n),{site:r,habitat:i}=a,c=new _e,l=new yt,u=new J,f=new Ca(hs,hs,qo,qo);f.rotateX(-Math.PI/2);const h=f.getAttribute("position"),g=new Qe(new Float32Array(h.count*3),3),m=new _e(i.rock),x=new _e(i.sand),p=new Float32Array(h.count);yield;const w=hs/qo;if(a.homes.length)for(const A of r.residents){if((A.id&511)===0&&(yield),A.refuge||A.path)continue;const P=A.size*.72/w,E=(A.x-r.x)/w+qo*.5,D=(A.z-r.z)/w+qo*.5,T=Math.max(0,Math.ceil(E-P)),L=Math.min(qo,Math.floor(E+P));for(let j=Math.max(0,Math.ceil(D-P));j<=Math.min(qo,D+P);j++)for(let _=T;_<=L;_++){const N=((_-E)**2+(j-D)**2)/(P*P);N<1&&(p[j*(qo+1)+_]+=(1-N)**2)}}for(let A=0;A<h.count;A++){(A&1023)===0&&(yield);const F=h.getX(A),P=h.getZ(A),E=a.surface(F,P);h.setY(A,E-2e-5);const D=a.homes.length?.73-.27*Math.min(1,p[A]):t.key==="temperate-channel"&&F>-.08?.78:ke.smoothstep(P+.047*Math.sin(46*F),.03,.24)*.47;c.copy(m).lerp(x,D).multiplyScalar((.9+s()*.18)*(.24+.76/(1+p[A]*.65))),g.setXYZ(A,c.r,c.g,c.b)}f.setAttribute("color",g),yield,f.computeVertexNormals();const M=new Bt(f,o,1);M.setMatrixAt(0,l.makeTranslation(r.x,r.y,r.z)),M.setColorAt(0,c.setHex(16777215)),M.name="reef-crest",e.add(M),yield;const v=new Pa(1,0),z=v.getAttribute("position"),y=new Qe(new Float32Array(z.count*3),3);for(let A=0;A<z.count;A++){const F=.78+z.getY(A)*.16;y.setXYZ(A,F,F,F)}v.setAttribute("color",y);const d=a.homes.filter(A=>Math.abs(A.x-r.x)<.42&&Math.abs(A.z-r.z)<.42),S=new Bt(v,o,a.outcrops.length*5+1800+d.length*48);let b=0;const k=(A,F,P,E,D)=>{u.set(E,D,E*(.49+.52*s())),l.makeRotationY(s()*6.28).scale(u).setPosition(A,F,P),S.setMatrixAt(b,l),S.setColorAt(b++,c)};for(const A of a.outcrops)for(let F=0;F<5;F++){const P=(.28+s()*.55)*A.rx,E=A.angle+2.13*F+s();c.copy(m).lerp(x,s()*.49),k(A.x+Math.sin(E)*A.rx*.87,A.y-A.rise*(.67+.14*s()),A.z+Math.cos(E)*A.rz*.87,P,A.rise*(.43+.28*s()))}const C=a.homes.length?Array.from(a.specimens.values()):[];for(let A=0;A<1800;A++){(A&127)===0&&(yield);const F=A*2.4,P=Math.sqrt(s())*.407,E=P*Math.cos(F),D=P*Math.sin(F),T=D>.056&&D<.2&&Math.abs(E)<.25;if(d.some(j=>Math.hypot(j.x-r.x-E,j.z-r.z-D)<j.size*1.48))continue;const L=T?17e-5+s()*77e-5:6e-4+.009*Math.pow(s(),3);C.some(j=>Math.hypot(j.x-r.x-E,j.z-r.z-D)<j.size*1.04+L)||(c.copy(m).lerp(x,s()).multiplyScalar(.63+s()*.88),k(r.x+E,r.y+a.surface(E,D),r.z+D,L,L*(.23+.63*s())))}yield;for(const A of d)for(let F=0;F<48;F++){const P=F*2.4,E=(.44+s()*.75)*A.size,D=A.x+E*Math.cos(P),T=A.z+E*Math.sin(P),L=(.007+.069*s()**2)*A.size;c.copy(x).lerp(m,s()).multiplyScalar(.56+s()*.94),k(D,A.floor(D,T),T,L,.49*L)}return S.name="reef-rubble",S.count=b,e.add(S),S}function ds(e){const t={start:0,count:0};return e.setUsage(ot),(a,n)=>{n<=a||(t.start=a*e.itemSize,t.count=(n-a)*e.itemSize,e.updateRanges[0]=t,e.updateRanges.length=1,e.needsUpdate=!0)}}function Cr(e){e.frustumCulled=!1;const t=e.instanceMatrix.array.slice(),a=e.instanceColor.array.slice(),n=e.count,o=new Po,s=new Ln,r=new yt,i=new Float32Array(n*6);e.geometry.boundingBox||e.geometry.computeBoundingBox();const c=new Float32Array(n),l=new Int32Array(n).fill(-1);for(let m=0;m<n;m++){const x=m*16;s.copy(e.geometry.boundingBox).applyMatrix4(r.fromArray(t,x)),s.min.toArray(i,m*6),s.max.toArray(i,m*6+3),c[m]=Math.max(Math.hypot(t[x],t[x+2]),t[x+5],Math.hypot(t[x+8],t[x+10]))*(e.name==="shelf-outcrops"||e.name.startsWith("reef-bank")?2.9:1.05)}const u=e.instanceMatrix,f=e.instanceColor,h=ds(u),g=ds(f);return(m,x)=>{let p=0,w=n,M=0;for(let v=0;v<n;v++){const z=v*16;if(o.center.set(t[z+12],t[z+13],t[z+14]),o.radius=c[v],s.min.fromArray(i,v*6),s.max.fromArray(i,v*6+3),!!m.intersectsBox(s)&&!(o.center.distanceToSquared(x)>Math.min(576,900*900*o.radius*o.radius))){if(l[p]===v){p++;continue}l[p]=v,w=Math.min(w,p),M=p+1;for(let y=0;y<16;y++)u.array[16*p+y]=t[z+y];f.setXYZ(p,a[3*v],a[3*v+1],a[3*v+2]),p++}}e.count=p,e.visible=p>0,h(w,M),g(w,M)}}function z1(e,t){const a=new ht({transparent:!0,depthWrite:!1,side:$0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
      varying vec2 local;
      void main() {
        local=2.*uv-1.;
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 local;
      void main(){
        float d=dot(local,local);
        gl_FragColor=vec4(.003,.009,.03,.59*max(0.,1.-d)*(1.-smoothstep(0.,.95,d)));
        #include <colorspace_fragment>
      }`}),n=new Bt(new Ca(1,1).rotateX(-Math.PI/2),a,t);return n.name="substrate-contact",n.instanceMatrix.setUsage(ot),n.frustumCulled=!1,n.renderOrder=-9,e.add(n),n}function Dr(e,t,a,n=!1,o=!1){return new ht({uniforms:{...e,daylight:{value:t},flow:{value:a}},defines:n?{BEDROCK:1}:o?{COLONY:1}:{},side:qt,vertexColors:!0,vertexShader:`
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
    `,fragmentShader:`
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
    `})}function A1(e){const t=[],a=[],o=(h,g,m)=>Array.from({length:9},(x,p)=>{const w=p*Math.PI*2/9+.06*Math.sin(e+p*4.71),M=g*(1+.115*Math.sin(p*4+e)+.054*Math.cos(p*13.7+h));return new J(Math.cos(w)*M,h+m*Math.sin(p*5.67+e),Math.sin(w)*M)}),s=(h,g,m,x)=>{for(const p of[h,g,m])t.push(p.x,p.y,p.z),a.push(x,x,x)},r=o(0,.797,0),i=o(-.24,1.03,.176),c=o(-.61,1.3,.233),l=o(-1.85,1.86,.11),u=new J;for(let h=0;h<9;h++){const g=(h+1)%9;s(u,r[g],r[h],1);for(const[m,x]of[[r,i],[i,c],[c,l]])s(m[h],m[g],x[h],.82+.14*Math.cos(h*2.7)),s(m[g],x[g],x[h],.81+.11*Math.sin(h*2.5))}const f=new ft;return f.setAttribute("position",new Qe(t,3)),f.setAttribute("color",new Qe(a,3)),f.computeVertexNormals(),f}function P1(e,t,a){const n=new Bt(A1(e),a,t);return n.name="shelf-outcrops",n}const kl=512,cs=new Set(["kelp","sugar","red","wrack","grass","halimeda"]),w0=new Set(["table","staghorn","boulder","whip","fan","soft","vase","sponge"]),Uo=new Set(["damsel","anthias","wrasse","arcticCod","notothen"]),ls=new Set(["crab","lobster","shrimp"]),Sl={kelp:.29,sugar:.28,red:.2,wrack:.15,grass:.21,halimeda:.09,fan:.072,soft:.12,whip:.13,anemone:.095,brittle:.033,star:.016,cucumber:.024};function C1(e,t,a){return Uo.has(e)?x1(e,t,a):cs.has(e)?M1(e,t,a):w0.has(e)?ef(e,t,a):y1(e,t,a)}function tf(e,t,a,n){if(e.path)return s1(e,e.path,t,a,n);if(e.refuge)return v1(e,e.refuge,t,a,n);const o=e.kind==="notothen",s=t*(o?.24:.38)+.47*e.phase+e.id%2*3.14,r=.21*t+e.phase,i=o?.031:.118,c=o?.012:.053,l=.5+.5*Math.cos(1.9*r);return a.set(e.x+i*Math.cos(s),e.y+l*.009+.002*Math.sin(2*s),e.z+c*Math.sin(s)),Math.atan2(-c*Math.cos(s),-i*Math.sin(s))}function Xs(e,t,a){if(a.set(e.x,e.y,e.z),Uo.has(e.kind))tf(e,t,a);else{if(e.refuge)return g1(e,e.refuge,t,a);if(ls.has(e.kind)){const n=t*.39+e.phase,o=e.size*(.43*Math.sin(n)+.18*Math.cos(n*1.71)),s=e.kind==="shrimp",r=e.heading+(e.kind==="crab"?Math.PI*.5:0);a.x+=o*Math.cos(r),a.z-=o*Math.sin(r),s&&(a.y+=e.size*(.17+.08*Math.sin(4.13*n)+.48*Math.pow(Math.max(0,Math.cos(n)),6)))}}return a}function*D1(e,t,a,n,o,s){const r=yield*h1(t,a);yield;const{site:i,outcrops:c,residents:l,specimens:u,habitat:f}=r,h=ke.clamp(.72+s*.26,.65,1.5),g=Dr(n,o,h),m=Dr(n,o,h,!1,!0),x=P1(a,c.length,Dr(n,o,h,!0)),p=new yt,w=new J,M=new J,v=new _e;for(const[K,ce]of c.entries())w.set(ce.rx,ce.rise,ce.rz),p.makeRotationY(ce.angle).scale(w).setPosition(ce.x,ce.y,ce.z),x.setMatrixAt(K,p),x.setColorAt(K,v.setHex(f.rock).multiplyScalar(.8+.28*Math.sin(K*5.1)));e.add(x),yield;const z=yield*S1(e,t,r,a,x.material);yield;const y=Cr(x),d=Cr(z);yield;const S=(yield*p1(e,r,x.material,a)).map(Cr);yield;const b=new yt,k=z1(e,2048),C=ds(k.instanceMatrix),A=[],F=new Map,P=new Map,E=[],D=[],T=new Float32Array(l.length),L=new Float32Array(l.length),j=new Float32Array(l.length),_=new Float32Array(l.length),N=new Float32Array(l.length*2),O=16;for(let K=0;K<l.length;K++){(K&1023)===0&&(yield);const ce=l[K],ve=ce.kind;F.set(ve,(F.get(ve)??0)+1),ce.stand&&P.set(ve,(P.get(ve)??0)+1),(Uo.has(ve)||ls.has(ve))&&D.push(ce);const ne=cs.has(ve)||w0.has(ve);T[K]=cs.has(ve)?Math.min(.017,ce.size*.51):ce.size*(ne?.91:1.31),L[K]=ce.y+ce.size*(f.fauna.includes(ve)?.023:.051),j[K]=(ce.size*(ce.stand?286:ne?172:195))**2,_[K]=(ce.size*(r.homes.length&&ne?7.4:O))**2,N[2*K]=Math.cos(ce.heading),N[2*K+1]=Math.sin(ce.heading)}yield;const $=new Uint32Array(c.length+1);for(let K=0;K<c.length;K++){for(const ce of c[K].residents)!Uo.has(ce.kind)&&!ls.has(ce.kind)&&E.push(ce);$[K+1]=E.length}function W(K,ce){const ve=P.get(K)??0,X=ce?F.get(K)-ve:F.get(K)+Math.min(kl,6*ve),ne=w0.has(K)&&!Sl[K],pe=tt(a,K),ge=ne?ef(K,pe,ce,!0):C1(K,pe,ce),Ae=new Bt(ge,ne?m:g,X);Ae.name="seafloor-"+K+(ce?"-near":"-far"),Ae.frustumCulled=!1,Ae.instanceMatrix.setUsage(ot);const Te=new io(new Float32Array(X*3),3);Te.setUsage(ot),Ae.instanceColor=Te,Ae.count=0,e.add(Ae);const Be=Uo.has(K),Ye=Be||ls.has(K),Ve={mesh:Ae,colors:Te,extras:0,mobile:Ye,swimmer:Be,first:X,end:0,rate:Be?-2:Ye?-1:Sl[K]??0,matrices:ds(Ae.instanceMatrix),pigments:ds(Te),ids:new Int32Array(X).fill(-1)};return A.push(Ve),Ve}const V=new Map;for(const K of r.kinds){yield;const ce=W(K,!1);yield,V.set(K,[ce,W(K,!0)])}yield;const G=new Po,Y=new ys,re=new yt,te=l.map(K=>V.get(K.kind)),oe=new Int32Array(l.length),le=new Int32Array(c.length);let R=0,B=0,H=0,ue=0,ie=-1;const Q=l.filter(K=>!K.stand).length,be=new Po,Fe=m1(),de=(K,ce)=>te[K][+ce].mesh.geometry,Me=new J,se={point:Me,distance:0,phi:1,theta:0},we=new J;let ye=0;const Le=-(c.length+1),Pe=l.find(K=>K.path?.guide);function je(K){if(K===Le&&Pe)return{kind:"seafloor",key:"inspect/seafloor/shoal",species:"shoal",index:K,label:"Reef shoal"};const ce=l[K];return{kind:"seafloor",key:"inspect/seafloor/"+K,index:K,species:ce?.kind,label:ce?Vo[ce.kind][0]:f.name}}function We(K,ce){if(K===Le&&Pe)Xs(Pe,ce,Me),se.distance=.063,se.phi=1.28,se.theta=.025;else if(K<0){const ve=c[-K-1]??i,X=ve===i;Me.set(ve.x,ve.y+(t.key==="polar-shelf"?.059:.024),ve.z+(X?.013:0)),se.distance=X?t.key==="reef-shelf"?.49:.38:Math.min(1.16,ve.rx*1.41),se.theta=X?.13:ve.angle,se.phi=X?1.23:.75,X&&r.homes.length&&(Me.set(i.x,i.y+.046,i.z+.058),se.phi=1.255,se.theta=.046,se.distance=.253)}else{const ve=l[K];if(!ve)return null;const X=V.get(ve.kind)[1].mesh.geometry;X.boundingBox||X.computeBoundingBox();const ne=X.boundingBox.max.y;if(Xs(ve,ce,Me),Uo.has(ve.kind)||(Me.y+=ne*ve.size*.46),se.distance=ve.size*(cs.has(ve.kind)?1.98:1.84),se.theta=Uo.has(ve.kind)?.35:ve.heading+(ls.has(ve.kind)?.88:.17),se.phi=Uo.has(ve.kind)?1.31:ne<.46?.75:1.12,ve.refuge){const pe=Uo.has(ve.kind);se.distance=ve.size*(pe?3.56:3.08);const ge=Fe(ve,Me,ve.refuge.home.yaw+(pe?.04:-.04),pe?1.36:1.19,se.distance,E,de,N);se.theta=ge.theta,se.phi=ge.phi}else ve.lookout&&(se.theta=.08,se.phi=ne<.46||ve.size<.012?.47:.94)}return se}const Z={pitch:0},ae=new yt;function xe(K,ce,ve,X){const ne=K.mesh.count++,pe=K.mobile||ce.stand&&ve!==ce.size;if(!pe&&K.ids[ne]===ce.id)return;if(K.ids[ne]=pe?-1:ce.id,K.first=Math.min(K.first,ne),K.end=ne+1,K.swimmer)p.makeRotationY(X),(ce.refuge||ce.path)&&p.multiply(ae.makeRotationZ(Z.pitch)),p.scale(w.setScalar(ve)).setPosition(M),K.mesh.setMatrixAt(ne,p);else{const Ae=K.mesh.instanceMatrix.array,Te=ne*16,Be=ve*(X===ce.heading?N[ce.id*2]:Math.cos(X)),Ye=ve*(X===ce.heading?N[ce.id*2+1]:Math.sin(X));Ae[Te]=Be,Ae[Te+2]=-Ye,Ae[Te+5]=ve,Ae[Te+8]=Ye,Ae[Te+10]=Be,Ae[Te+12]=M.x,Ae[Te+13]=M.y,Ae[Te+14]=M.z}let ge=ce.tint;if(ce.refuge){const Ae=ce.refuge.home,Te=((M.x-Ae.x)*Ae.sin+(M.z-Ae.z)*Ae.cos)/Ae.size;Te<.4&&(ge=ke.smoothstep(Te,-.23,.4)-1)}K.colors.setXYZ(ne,ce.phase,K.rate,ge)}function ee(K,ce,ve,X){const ne=K.size,pe=K.id,ge=te[pe],Ae=ge[0].swimmer,Te=ve===pe;let Be=K.heading;if(X){if(!Te){const qe=K.x-we.x,Ie=K.y-we.y,Ke=K.z-we.z;if(qe*qe+Ie*Ie+Ke*Ke>j[pe]*2+.24*.24*2)return}Ae?Be=tf(K,ce,M,Z):Xs(K,ce,M)}else M.set(K.x,K.y,K.z);const Ye=M.distanceToSquared(we);if(!Te&&(Ye>j[pe]||(be.center.set(M.x,M.y+ne*.38,M.z),be.radius=ne*.98,!Y.intersectsSphere(be))))return;const Ve=ge[+(Te||!K.stand&&Ye<_[pe])];if(K.stand&&Ye<1.21&&Ve.extras+6<=kl){Ve.extras+=6;const qe=1-ke.smoothstep(Ye,.4,1.21);xe(Ve,K,ne*(1-.71*qe),Be);for(let Ie=0;Ie<6;Ie++){const Ke=K.phase+2.4*Ie,Ht=ne*(.23+.031*Ie);M.set(K.x+Ht*Math.cos(Ke),K.y,K.z+Ht*Math.sin(Ke)),xe(Ve,K,ne*qe*(.28+.063*Math.cos(Ke)),Ke)}}else xe(Ve,K,ne,Be);if(!K.stand&&((Te||Ye<(K.refuge||K.path?38025:8100)*ne*ne)&&(oe[R++]=pe),!Ae&&Ye<2401*ne*ne&&k.count<k.instanceMatrix.count)){const qe=T[pe];p.makeRotationY(Be).scale(w.set(qe,1,qe*.78)),p.setPosition(M.x,K.refuge?M.y+ne*.015:L[pe],M.z),k.setMatrixAt(k.count++,p)}}function he(K,ce,ve=-1){ye=ce,K.updateMatrixWorld(),we.copy(K.position),re.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse);const X=!re.equals(b),ne=X||ve!==ie;if(ie=ve,X){b.copy(re),Y.setFromProjectionMatrix(re),y(Y,we),d(Y,we);for(let pe=0;pe<S.length;pe++)S[pe](Y,we)}for(let pe=0;pe<A.length;pe++){const ge=A[pe];!ne&&!ge.mobile||(ge.mesh.count=ge.extras=ge.end=0,ge.first=ge.ids.length)}if(ne){k.count=R=H=0;for(let pe=0;pe<c.length;pe++){const ge=c[pe],Te=G.center.set(ge.x,ge.y,ge.z).distanceToSquared(we);if(Te>361||(G.radius=Math.max(ge.rx,ge.rz)+.4,!Y.intersectsSphere(G)))continue;Te<180&&(le[H++]=pe);const Be=$[pe+1];for(let Ye=$[pe];Ye<Be;Ye++)ee(E[Ye],ce,ve,!1)}ue=k.count,B=R}else k.count=ue,R=B;for(let pe=0;pe<D.length;pe++)ee(D[pe],ce,ve,!0);k.visible=k.count>0,C(ne?0:ue,k.count);for(let pe=0;pe<A.length;pe++){const ge=A[pe];!ne&&!ge.mobile||(ge.mesh.visible=ge.mesh.count>0,ge.matrices(ge.first,ge.end),ge.pigments(ge.first,ge.end))}}function fe(K){for(let ce=0;ce<R;ce++){const ve=l[oe[ce]];Xs(ve,ye,M),Uo.has(ve.kind)||(M.y+=ve.size*(cs.has(ve.kind)?.42:.22)),K(ve.id,M,ve.size*.5,!1)}for(let ce=0;ce<H;ce++){const ve=le[ce],X=c[ve];we.distanceToSquared(M.set(X.x,X.y,X.z))>X.rx*X.rx*2.8&&K(-ve-1,M,Math.min(X.rx,X.rz)*.71,!0)}}return{count:Q,draws:A,choice:je,track:We,pick:fe,update:he,specimen:K=>K==="shoal"?Pe?Le:-1:u.get(K)?.id??-1,name:f.name,site:i,residents:l}}const x0=`
  uniform sampler2D waves;
  uniform float seconds;
  uniform vec3 upperWater, midWater, deepWater;
  uniform vec4 beam;
`,F1=`
  ${x0}
  varying vec3 sight;
  void main() {
    vec3 ray = normalize(sight);
    float up = smoothstep(-0.05, 0.62, ray.y);
    vec3 scatter = mix(deepWater, midWater, smoothstep(-0.56, 0.0, ray.y));
    scatter = mix(scatter, upperWater, up);
    vec3 side = normalize(cross(vec3(1.0, 0.0, 0.0), beam.xyz));
    vec3 crossBeam = cross(side, beam.xyz);
    vec2 fan = vec2(dot(side, ray), dot(crossBeam, ray));
    fan /= max(length(fan), 0.04);
    vec2 drift = cameraPosition.xz * 0.005 + seconds * vec2(0.003, -0.002);
    float light = max(0.0, dot(ray, beam.xyz));
    vec4 shafts = texture2D(waves, fan * 0.46 + drift);
    float flicker = texture2D(waves, fan * 1.89 - drift * 0.83).b;
    float strength = smoothstep(0.31, 0.86, shafts.b * 0.7 + flicker * 0.3);
    float fanLight = (0.12 + light * light) * (0.21 + strength * 0.79);
    scatter += upperWater * beam.w * smoothstep(-0.29, 0.26, ray.y) * fanLight;
    gl_FragColor = vec4(scatter, 1.0);
    #include <colorspace_fragment>
  }
`;function*T1(e){const t=e.index.array,a=e.getAttribute("position").array,n=e.getAttribute("normal"),o=n.array;o.fill(0);for(let s=0;s<t.length;s+=3){s%12288===0&&(yield);const r=3*t[s],i=3*t[s+1],c=3*t[s+2],l=a[c]-a[i],u=a[c+1]-a[i+1],f=a[c+2]-a[i+2],h=a[r]-a[i],g=a[r+1]-a[i+1],m=a[r+2]-a[i+2],x=u*m-f*g,p=f*h-l*m,w=l*g-u*h;o[r]+=x,o[r+1]+=p,o[r+2]+=w,o[i]+=x,o[i+1]+=p,o[i+2]+=w,o[c]+=x,o[c+1]+=p,o[c+2]+=w}yield,e.normalizeNormals(),n.needsUpdate=!0}function*R1({scene:e,water:t,clock:a,profile:n,time:o,polar:s,lightTheme:r,rockSeed:i,currentSpeed:c=1,light:l}){const u={day:1,dawn:.68,dusk:.51,night:.18}[o]*(r?1.22:1),f=(d,S)=>new _e(s?S:d).multiplyScalar(u),h=l?.direction??new J(0,1,0),g=ke.clamp(l?.brightness??0,0,1),m=yield*Hu();t.addEventListener("dispose",()=>m.dispose());const x={waves:{value:m},seconds:a,upperWater:{value:f(4966851,8505564)},midWater:{value:f(479334,868961)},deepWater:{value:f(134692,266017)},beam:{value:new Et(h.x,h.y,h.z,g)}};e.fog&&e.fog.color.copy(x.midWater.value);const p=new Ue(new Pa(280,2),new ht({uniforms:x,side:_n,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 sight;
      void main() {
        sight = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }
    `,fragmentShader:F1}));p.name="underwater-scattering",p.renderOrder=-30,p.frustumCulled=!1,e.add(p);const w=t.onBeforeCompile;t.forceSinglePass=!0,t.customProgramCacheKey=()=>"subsurface-light",t.onBeforeCompile=(d,S)=>{w.call(t,d,S),Object.assign(d.uniforms,x),d.fragmentShader=x0+d.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 point = swellPosition.xy;
        vec4 ridges = texture2D(waves, point * 0.065 - 0.014 * seconds * waveDirection);
        vec4 wavelets = texture2D(waves, point * 0.225 + 0.18 * ridges.rg - 0.021 * seconds * waveDirection);
        float sunlight = smoothstep(0.42, 0.82, ridges.b * 0.63 + wavelets.b * 0.37);
        outgoingLight = outgoingLight * 0.26 + mix(midWater, upperWater, 0.15 + sunlight * (0.43 + 0.66 * beam.w));
        diffuseColor.a *= (1.0 - smoothstep(9.0, 27.0, length(vViewPosition))) * (0.74 + 0.42 * sunlight);
        #include <opaque_fragment>
      `)},yield;const M=new Ca(v0,v0,y0,y0);yield,M.rotateX(-Math.PI/2);const v=M.getAttribute("position");for(let d=0;d<v.count;d++)(d&2047)===0&&(yield),v.setY(d,rs(n,v.getX(d),v.getZ(d)));yield*T1(M);const z=new wt({color:new _e(V0(n).habitat.sand).multiplyScalar(.57*u),transparent:!0});z.onBeforeCompile=d=>{Object.assign(d.uniforms,x),d.vertexShader=`varying vec3 seafloor; varying float shoreTilt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        seafloor = (modelMatrix * vec4(position, 1.0)).xyz;
        shoreTilt = dot(normal, vec3(-0.65, 0.62, -0.44));
      `),d.fragmentShader=x0+`varying vec3 seafloor; varying float shoreTilt;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 p = seafloor.xz;
        float grit = texture2D(waves, p * 0.72).b;
        float sandWave = p.x * 12.4 + p.y * 4.9 + 2.65 * sin(p.y * 1.8 + p.x * 0.4) + 1.5 * sin(p.x * 1.4);
        float ridges = cos(sandWave) * (1.0 - smoothstep(0.4, 2.7, fwidth(sandWave)));
        vec2 source = p - beam.xz * seafloor.y / max(beam.y, 0.55);
        vec4 bend = texture2D(waves, source * 0.043 + seconds * vec2(-0.009, 0.003));
        vec4 crossing = texture2D(waves, source * 0.073 + 0.073 * bend.rg + seconds * vec2(0.005, 0.011));
        vec2 focus = abs(vec2(bend.b, crossing.b) - 0.52 + vec2(crossing.g, bend.r) * 0.09);
        float caustic = 1.0 - smoothstep(0.0, 0.042, min(focus.x, focus.y));
        float shale = texture2D(waves,p*.136).g;
        float shell = texture2D(waves,p*8.4).b;
        float channel = smoothstep(.39,.68,.61*shale+.30*grit+.19*shell);
        outgoingLight *= .22+.30*grit+.48*shoreTilt+.063*ridges+.14*shell;
        outgoingLight *= mix(vec3(.67,.81,.86),vec3(1.27,1.10,.94),channel);
        outgoingLight *= exp(-.13*max(0.,-seafloor.y-6.3));
        outgoingLight += upperWater * beam.w * (0.065 * bend.b + 0.31 * caustic * caustic * crossing.a);
        diffuseColor.a *= 1.0 - smoothstep(11.0, 30.0, length(seafloor - cameraPosition));
        #include <opaque_fragment>
      `)},z.customProgramCacheKey=()=>"rippled-seabed";const y=new Ue(M,z);return y.renderOrder=-15,y.name="sand-and-caustics",e.add(y),yield,yield*D1(e,n,i,x,u,c)}function E1(e,t,a){const n=ut(t),o=e*Math.cos(Math.PI/8),s=new Ru(e,e*1.04,.24,8),r=[],i=[],c=[];function l(d,S,b,k,C,A){return r.push(d,S,b),i.push(k,C,A),r.length/3-1}function u(d,S,b){for(let k=0;k<b;k++){const C=(k+1)%b;c.push(d+k,S+k,S+C,d+k,S+C,d+C)}}const f=Math.PI*2,h=96,g=l(0,.12,0,1,.6,1),m=Array.from({length:h},(d,S)=>{const b=f*S/h,k=.5+.26*Math.sin(5*b)+.18*Math.cos(9*b)+.06*Math.sin(17*b),C=o/Math.cos(b%(f/8)-f/16),A=.066+.31*k+.13*n();return{x:Math.sin(b),z:Math.cos(b),base:C,reach:A,rise:.008+Math.pow(n(),3)*.114*k,cut:n()}}),x=6;for(let d=0;d<x;d++){const S=r.length/3;m.forEach(({x:b,z:k,base:C,reach:A,rise:F,cut:P},E)=>{const D=C+A*[0,.35,.76,.96,1.03,1.09][d],T=[.12,.12+F*.35,.12+F,.054+P*.047,-.008-.034*P,-.12][d];l(b*D,T,k*D,[1,.99,.8,.32,.11,.02][d],P,[1,.94,1,.9,.74,.44][d]),d===0&&c.push(g,S+E,S+(E+1)%h)}),d&&u(S-h,S,h)}const p=r.length/3-h,w=l(0,-.12,0,0,0,.18);for(let d=0;d<h;d++)c.push(p+(d+1)%h,p+d,w);for(let d=0;d<66;d++){const S=m[Math.floor(h*n())],b=d%3===0,k=S.base+S.reach*(b?1.36:.82)+(b?.73*n():0),C=S.x*k,A=S.z*k,F=Math.min((k-o)*.82,(b?.29:.18)*(.36+.64*n())),P=b?.011+n()*.043:.121+F*.38*n(),E=5+Math.floor(n()*3),D=r.length/3,T=n()*f;for(let j=0;j<2;j++)for(let _=0;_<E;_++){const N=T+f*_/E,O=F*(.76+n()*.35)*(j?.7:1),$=j?P+n()*F*.17:b?-.12:.032;l(C+Math.sin(N)*O,$,A+Math.cos(N)*O*.65,j?.83:.19,n(),j?.99:.55)}u(D+E,D,E);const L=l(C,P+F*.38,A,1,.94,1);for(let j=0;j<E;j++)c.push(L,D+E+j,D+E+(j+1)%E)}s.clearGroups(),s.deleteAttribute("normal"),s.deleteAttribute("uv"),s.setAttribute("position",new Qe(r,3)),s.setAttribute("stratum",new Qe(i,3)),s.setIndex(c);const M=a.children.find(d=>d instanceof W0),v=M?.position.clone().normalize()??new J(.36,.87,.32).normalize(),z=ke.clamp((M?.intensity??2.5)*.4,.11,1),y=new ht({fog:!0,uniforms:$n.merge([Wn.fog,{uSun:{value:v},uSeed:{value:n()*35},uDay:{value:z},uRadius:{value:o}}]),vertexShader:`
      #include <fog_pars_vertex>
      attribute vec3 stratum;
      varying vec3 vSurface,vLocal,vWorld;
      void main(){
        vSurface=stratum;
        vLocal=position;
        vWorld=(modelMatrix*vec4(position,1.)).xyz;
        vec4 mvPosition = viewMatrix * vec4(vWorld,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 vSurface,vLocal,vWorld;
      uniform vec3 uSun;
      uniform float uSeed,uDay,uRadius;
      float hash(vec2 p) {
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float granules(vec2 p) {
        vec2 cell=floor(p), f=smoothstep(0.,1.,fract(p));
        return mix(mix(hash(cell),hash(cell+vec2(1.,0.)),f.x),
                   mix(hash(cell+vec2(0.,1.)),hash(cell+1.),f.x),f.y);
      }
      void main() {
        vec3 eye=normalize(cameraPosition-vWorld);
        vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
        vec2 p=vLocal.xz+vLocal.y*vec2(.43,.82)+uSeed;
        float edge=smoothstep(uRadius*.63,uRadius+.31,length(vLocal.xz));
        vec2 grain=vec2(p.x+.29*p.y,p.y-.29*p.x);
        float pool=granules(grain*vec2(.86,1.34));
        float rise=granules(grain*vec2(1.2,4.6)+pool*1.2);
        float wind=granules(grain*vec2(3.6,14.1)+rise*.85);
        float dust=granules(p*53.+wind);
        float ice=.54*pool+.26*rise+.14*wind+.06*dust;
        float snow=smoothstep(.33,.8,ice+.088*edge)*vSurface.x;
        // A pair of faults at different angles, distorted by local crystal
        // structure. Fade the hairline seams at their subpixel limit.
        vec2 warped=grain+.068*vec2(wind,rise)+.009*dust;
        float seam=abs(fract(dot(warped,vec2(.47,.66))+pool*.54+.5)-.5);
        float fork=abs(fract(dot(warped,vec2(-.96,.26))+rise*.26+.5)-.5);
        float px=max(.001,length(fwidth(p)));
        float narrow=1.-smoothstep(.005,.032,px);
        float fissure=(1.-smoothstep(.0,.004+px,seam))*smoothstep(.24,.59,rise);
        float branch=(1.-smoothstep(.0,.008+px,fork))*(1.-smoothstep(.0,.39,seam));
        float brightLip=(1.-smoothstep(.0,.014+px,abs(seam-.014)))*smoothstep(.24,.59,rise);
        vec3 deep=mix(vec3(.047,.27,.42),vec3(.13,.54,.68),vSurface.y);
        vec3 glaze=mix(deep,vec3(.52,.81,.93),clamp(ice*1.24+.16,0.,1.));
        glaze=mix(deep,glaze,vSurface.x);
        glaze+=vec3(.037,.085,.107)*wind+vec3(.03,.053,.076)*(dust-.5);
        vec3 snowcap=vec3(.837,.921,.97)+.12*(dust-.5);
        vec3 color=mix(glaze,snowcap,snow);
        color+=vec3(.12,.123,.105)*brightLip*narrow;
        color=mix(color,deep,(.45*fissure+.27*branch)*narrow);
        float diffuse=max(0.,dot(n,uSun));
        float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);
        // Resolve individual crystals at animal height. Gradually filter
        // them out below a pixel so tracking shots do not shimmer.
        vec2 crystalCell = grain*1320.;
        float frost = hash(floor(crystalCell));
        float facet = 1.-smoothstep(.07,.4,length(fract(crystalCell)-.5));
        float clarity = 1.-smoothstep(.18,.78,length(fwidth(crystalCell)));
        color += (frost-.5)*.026*clarity;
        vec3 crystal=normalize(n+vec3(wind-.5,0.,dust-.5)*.48);
        float glitter=pow(max(0.,dot(crystal,normalize(uSun+eye))),27.);
        float flake=smoothstep(.94,.99,frost)*smoothstep(.52,.77,dust)*narrow*facet*clarity;
        color*=vSurface.z*(.82+.17*diffuse+.12*rim);
        color+=vec3(.20,.22,.23)*(glitter*.48+flake*.89);
        color*=mix(vec3(.019,.085,.19),vec3(1.),uDay);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`});return new Ue(s,y)}class L1{heights={value:null};grid=new Et;values=new Float32Array;water;source;version=-1;fit(t){const a=t.getAttribute("seaElevation"),n=a??t.getAttribute("position");if(this.water!==t||this.source!==n||a&&this.values!==a.array){this.heights.value?.dispose(),this.water=t,this.source=n,this.version=-1;const{width:o,height:s,widthSegments:r,heightSegments:i}=t.parameters;this.grid.set(r,i,r/o,i/s),this.values=a?a.array:new Float32Array(n.count),this.heights.value=new ji(this.values,r+1,i+1,Hh,Xh)}if(this.version!==n.version){if(this.version=n.version,!a)for(let o=0;o<n.count;o++)this.values[o]=n.getZ(o);this.heights.value.needsUpdate=!0}}dispose(){this.heights.value?.dispose(),this.heights.value=null,this.water=void 0,this.source=void 0,this.values=new Float32Array}}const Pi=new WeakMap,j1=`
  vec3 origin=(instanceMatrix*vec4(position.xy,0.,1.)).xyz;
  vec3 vertical=instanceMatrix[2].xyz;
  vec2 gridPos=clamp(origin.xz*seaGrid.zw+.5*seaGrid.xy,vec2(0.),seaGrid.xy-.0001);
  ivec2 cell=ivec2(gridPos);
  vec2 offset=fract(gridPos);
  bool upper=offset.x+offset.y<=1.;
  float base=texelFetch(seaHeight,cell+(upper?ivec2(0):ivec2(1)),0).r;
  float right=texelFetch(seaHeight,cell+ivec2(1,0),0).r;
  float below=texelFetch(seaHeight,cell+ivec2(0,1),0).r;
  vec2 rise=upper?vec2(right,below)-base:base-vec2(below,right);
  float level=base+dot(rise,upper?offset:offset-1.);
  float delta=vertical.y-dot(rise*seaGrid.zw,vertical.xz);
  transformed.z=(level+.025-origin.y)/(delta>.001?delta:max(.0001,vertical.y));
  flowAtHull=stream;
  strengthAtHull=washPower;
`;function of(e,t,a){const n=e>1.2,o=n?3.75:2.86,s=n?.91:.67,r=-1.17*e,i=new Ca(o*2.36,o*1.02,23,11);i.translate(-o*.595-r,0,0);const c=i.getAttribute("position");c.setUsage(ot),i.setAttribute("color",new rt(new Float32Array(c.count*4).fill(1),4));const l=new wt({color:t?9023950:14743028,vertexColors:!0,transparent:!0,opacity:.28,depthWrite:!1,side:qt,forceSinglePass:!0}),u=new Et(0,0,o,s);l.customProgramCacheKey=()=>a?"vessel-grid-3":"vessel-wash-3",l.onBeforeCompile=h=>{a?(h.uniforms.seaGrid={value:a.grid},h.uniforms.seaHeight=a.heights):h.uniforms.washFlow={value:u},h.uniforms.washOrigin={value:r},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        varying vec2 washLocal;
        uniform float washOrigin;
        ${a?`attribute vec4 stream;
        attribute float washPower;
        varying vec4 flowAtHull;
        varying float strengthAtHull;
        uniform highp sampler2D seaHeight;
        uniform vec4 seaGrid;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        washLocal = position.xy + vec2(washOrigin,0.0);
        ${a?j1:""}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 washLocal;
        ${a?"varying vec4 flowAtHull; varying float strengthAtHull;":"uniform vec4 washFlow;"}

        float frothHash(vec2 p) {
          vec3 a = fract(vec3(p.x,p.y,p.x) * vec3(0.1031,0.1030,0.0973));
          a += dot(a,a.yzx + 33.33);
          return fract((a.x+a.y)*a.z);
        }
        float froth(vec2 p) {
          vec2 g = floor(p), f = fract(p);
          f = f*f*(3.0-2.0*f);
          return mix(mix(frothHash(g),frothHash(g+vec2(1.,0.)),f.x),
            mix(frothHash(g+vec2(0.,1.)),frothHash(g+vec2(1.,1.)),f.x),f.y);
        }
      `).replace("#include <opaque_fragment>",`
        ${a?"vec4 washFlow=flowAtHull; float power=strengthAtHull;":"float power=opacity;"}
        float elapsed = washFlow.x;
        float travel = washFlow.y;
        float len = washFlow.z;
        float halfBeam = washFlow.w*0.5;
        float d = .5 - washLocal.x/len;
        float aft = max(0.0,d-0.94);
        float z = abs(washLocal.y);
        float detail = 1.0-smoothstep(0.025,0.078,max(fwidth(washLocal.x),fwidth(washLocal.y)));
        // Skip distant corners before evaluating spray noise. Advect from
        // the steady clock, so beginning a turn never jumps the texture.
        if (d < -.032 || aft > 1.26 || z > halfBeam*(1.0+2.2*aft)+.53) discard;
        vec2 p = vec2(washLocal.x + elapsed*.52 + travel*.12,washLocal.y);
        float roll = froth(p * vec2(4.5,8.3));
        float eddy = froth((p + roll*.085) * vec2(11.0,23.0));
        float speck = detail > 0.0 ? froth((p + eddy*.032)*vec2(48.0,66.0)) : .5;
        float wave = .49*roll + .51*eddy + (speck-.5)*detail*.42;
        float width = halfBeam*.933 * (1.-pow(clamp(1.-d*3.6,0.,1.),1.55));
        width *= 1.-.33*smoothstep(.80,.99,d);
        float side = z-width;
        float edgeDist = side + (roll-.5)*.12 + (eddy-.5)*.08;
        float front = smoothstep(-.032,.04,d);
        float end = 1.0-smoothstep(.86,1.16,d);
        float shadow = front*end*(1.-smoothstep(-.08,.36,edgeDist));
        float streak = shadow > 0.0 ? froth(vec2(washLocal.x*12.+.84*eddy+.23*elapsed, z*27.)) : .0;
        float reflection = shadow * smoothstep(.42,.9,streak) * smoothstep(-.08,.14,side);
        vec3 ink = mix(vec3(.003,.023,.037),diffuseColor.rgb*.54,reflection);

        // White curl directly against the hull, breaking into a slanted bow
        // wave. The less concentrated wake arms peel away from the transom.
        float hull = front*end*(1.0-smoothstep(.008,.145,abs(edgeDist+.015)));
        float angle = abs(z - (len*.35*d + width*.54) + (wave-.5)*.16);
        float bow = front*(1.0-smoothstep(.16,.72,d))*(1.-smoothstep(.006,.16,angle));
        float vane = abs(z - halfBeam*(.64+2.2*aft) + (wave-.5)*(.11+aft*.2));
        float cutoff = 1.0-smoothstep(.35,1.05+.21*travel,aft);
        float arm = (1.0-smoothstep(.012,.108+.14*aft,vane)) * cutoff;
        float churn = (1.-smoothstep(.0,halfBeam*(1.0+1.8*aft),z)) * cutoff*cutoff;
        float run = smoothstep(.82,1.0,d)*(arm*.73+churn*.94);
        float bubbles = (0.11 + .89*smoothstep(.24,.76,wave));
        float foam = clamp((hull*.81+bow*.76+run)*bubbles,0.,1.);
        float haze = (hull*.15 + bow*.09 + run*.16);
        float white = clamp(foam*(.71+power*.94)+haze,0.,.92);
        float shade = shadow * (.70 - .23*roll);
        diffuseColor.a = shade*(1.-white)+white;
        if (diffuseColor.a < 0.004) discard;
        outgoingLight = mix(ink,diffuseColor.rgb*(.72+.28*wave),white / diffuseColor.a);
        #include <opaque_fragment>`)};const f=new Ue(i,l);return f.name="surface-vessel-wake",f.userData.washFlow=u,f.userData.washScale=e,f.renderOrder=4,f.rotation.x=-Math.PI/2,f.position.set(r,-.08,0),f}function I1(e,t,a,n){const o=e*.3,s=-e*.235,r=n?.619:t*.504;return{flying:!1,lamps:[{kind:"port",point:[-.058,a+.123,-r]},{kind:"starboard",point:[-.058,a+.123,r]},{kind:"masthead",point:[o,a+.388,0]},{kind:"masthead",point:[s,a+.766,0]},{kind:"aft",point:[n?-2.118:-e*.48,a+.084,0]},{kind:"maneuver",point:[s-.018,a+.893,0]}]}}function _1(e,t){const a=n=>e?[.253,.015,n*.226]:[t?-.205:-.357,.148,n*(t?.895:.789)];return{flying:!0,lamps:[{kind:"port",point:a(-1)},{kind:"starboard",point:a(1)},{kind:"aft",point:e?[-1.071,.317,0]:[-.767,.05,0]},{kind:"beacon",point:e?[-1.027,.388,0]:[-.18,.17,0]},{kind:"beacon",point:e?[.06,-.178,0]:[-.068,-.11,0]}]}}const $1={port:16719891,starboard:65382,masthead:16776177,aft:16776177,beacon:16717843,maneuver:16777215};function af(e,t,a=1){const n=[],o=[],s=[],r=ke.degToRad(e.flying?110:112.5);for(const{kind:g,point:m}of e.lamps){const x=g==="port"?-r:g==="starboard"?0:g==="masthead"?-r:-Math.PI,p=g==="port"?0:g==="starboard"||g==="masthead"?r:Math.PI;o.push(...m);const w=new _e($1[g]);s.push(w.r,w.g,w.b),n.push(x,p,g==="aft"?r:0,g==="beacon"?1:g==="maneuver"?2:0)}const i=a>1?new Eu:new ft,c=a>1?new io(new Float32Array(a*16),16).setUsage(ot):void 0;c&&i.setAttribute("lampFrame",c),i.setAttribute("position",new Qe(o,3)),i.setAttribute("color",new Qe(s,3)),i.setAttribute("sector",new Qe(n,4));const l={value:1},u={value:0},f=new Lu({transparent:!0,vertexColors:!0,depthWrite:!1,size:.39,fog:!0});f.customProgramCacheKey=()=>c?"lamp-formation-v2":"civilian-position-lamps-v2",f.onBeforeCompile=g=>{Object.assign(g.uniforms,{beacon:l,maneuver:u,steady:{value:t||e.flying?1:0}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
        ${c?"attribute mat4 lampFrame;":""}
        attribute vec4 sector;
        varying float lampPower;
        uniform float beacon, maneuver, steady;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${c?"transformed=(lampFrame*vec4(transformed,1.)).xyz;":"mat4 lampFrame=modelMatrix;"}`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vec3 towardEye=cameraPosition-lampFrame[3].xyz;
        float angle=atan(dot(towardEye,lampFrame[2].xyz),dot(towardEye,lampFrame[0].xyz));
        float inside=step(sector.x-.00001,angle)*step(angle,sector.y+.00001);
        if (sector.z>0.) inside=abs(angle)>sector.z?1.:0.;
        lampPower=inside*(sector.w==2.?maneuver:sector.w==1.?beacon:steady);
        gl_PointSize=clamp(gl_PointSize*length(lampFrame[0].xyz),10.,41.);
        if (lampPower<.002) gl_Position=vec4(2.,2.,2.,1.);`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
        varying float lampPower;`).replace("#include <opaque_fragment>",`
        float r=length(gl_PointCoord-.5)*2.;
        float center=1.-smoothstep(.085,.207,r);
        float bloom=.79*exp(-r*4.)*(1.-smoothstep(.71,1.,r));
        diffuseColor.a=lampPower*clamp(center+bloom,0.,1.);
        if(diffuseColor.a<.003) discard;
        outgoingLight*=1.6;
        #include <opaque_fragment>`)};const h=new Ja(i,f);return h.name=e.flying?"aircraft-position-lights":"underway-position-lights",h.renderOrder=6,h.userData.dreamEmissionExcluded=!0,{lights:h,beacon:l,maneuver:u,plan:e,underway:t,transforms:c}}function W1(e=typeof window>"u"?void 0:window,t=()=>performance.now()/1e3){let a=-1/0,n=[];function o(s){const r=s.detail,i=r?.id;if(r?.reason!=="playing"||i!=="starboard"&&i!=="port"&&i!=="astern"&&i!=="doubt"){n=[];return}a=t()+.04,n=Sh(i)}return e?.addEventListener("sea-whistle-state",o),{active(){if(!n.length)return!1;const s=t()-a;for(const r of n)if(s>=r.start&&s<r.start+r.length)return!0;return!1},dispose(){n=[],e?.removeEventListener("sea-whistle-state",o)}}}const G0=`
vec3 crystalCoat(vec3 body, vec3 incident, vec3 r, float grazing,
                 float brush, float cut, float footprint, float light, float strength, float key) {
  // Two oblique banks of light flank a darker internal reflection. The
  // local cut bends the inner reflection only. This keeps the clear outer
  // surface coherent across adjacent painted facets as the camera turns.
  float axis=r.y+.23*r.x-.14*r.z;
  float depth=axis+cut;
  float width=.04+min(footprint,.27);
  float shelf=1.-smoothstep(.018,.147+width,abs(depth-.34));
  float pool=1.-smoothstep(.05,.33+width,abs(depth+.41));
  float shoulder=1.-smoothstep(.0,.33,abs(depth-.81));
  float f=grazing*grazing;
  float rim=f*f*grazing;
  float fresnel=.04+.96*rim;

  // Green in transmission, blue at steep incidence. The same light mark
  // controlling microsurface roughness also supplies a small inner glow.
  vec3 tint=mix(vec3(.036,.55,.42),vec3(.082,.37,.77),f);
  vec3 core=body*vec3(.32,.56,.53)+incident*vec3(.058,.16,.16);
  core+=light*(tint*(.026+.20*brush+.18*pool)+vec3(.028,.19,.148)*shoulder);
  core+=shelf*(light*vec3(.102,.40,.32)+incident*vec3(.09,.31,.28));
  // A compact spectral split belongs to the glint alone. No postprocess
  // offsets on deck markings, the horizon, the eyes or the HUD.
  float glint=depth-.27;
  float sun=smoothstep(.934,.994,key);
  float flash=smoothstep(.989,1.,key);
  float split=.007+.009*f;
  vec3 d=abs(vec3(glint)+vec3(-split,0.,split));
  vec3 line=max(vec3(0.),1.-d/width);
  float scale=.04/width;
  // Let the bright inner line break into different strokes as the
  // lacquer turns toward the key. Broad faces retain the dark gaps.
  vec3 clear=line*line*scale*(.19+1.31*brush+.82*sun);
  clear+=vec3(1.,.91,.72)*(.33*sun+2.45*flash);
  float flank=1.-smoothstep(.0,.061+width,abs(depth+.64));
  clear+=vec3(.32,.92,1.)*(.52*flank+.28*shelf*brush);
  // As incidence turns oblique, the metal beneath the dielectric
  // approaches a silver mirror. Keep the clear surface highlight sharp.
  vec3 silver=vec3(.56,1.02,1.07)*light+incident*.48;
  core=.94*mix(core,silver,fresnel);
  // The red and blue shoulders of the inner rim separate only at
  // grazing angles. They follow the existing silhouette and MSAA.
  core+=light*vec3(.43,.115,.32)*rim*rim;
  core+=clear*(light*.78+incident*.48);
  return mix(body,core,strength);
}
`,Ze={bridgeGlass:18367062,lamp:50320005,topside:50331648,deck:67108864,submerged:83886080,canopy:102449748,stripe:132494178,vent:137381973,cabin:150994944,crate:167772160,bunting:184549376,airframe:201326592,wing:218103808,turbine:234881024,fan:251658240,airGlass:269824842,inlet:286598187,surveyWing:301989888,landingPad:321997649,spar:341932675},B1=`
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
`,N1=`
    vec3 incidentSky=vistaRadiance(vec3(east,abs(reflectedY),south))/light;
    float polish=1.-clamp(roughnessFactor,0.,1.);
    float share=(.31+.27*polish+.09*edge)*(.84+.16*detail);
    highSky=mix(highSky,incidentSky,share);
    horizon=mix(horizon,incidentSky,share*.78);
    // Below the horizon the reflected ray sees the ocean. The second
    // bounce is weaker and takes on the blue-green tint of the water.
    seaReturn+=incidentSky*vec3(.043,.074,.091)*(.72+.28*detail);
`,O1=`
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
`,q1=`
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
`,U1=e=>`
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
    vec3 aperture=mix(vec3(.36,.83,.96),marineSky,.21);${e?O1:""}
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
    vec3 seaReturn=mix(vec3(.013,.092,.173),marineSky,.055);${e?N1:""}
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
`,zl=`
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
`,nf=new WeakMap;function V1(e){return nf.get(e)?.()}function G1(e,t,a,n){const o={value:0};e.userData.causticClock=o;const s=a?"SUB":n?"SHIP":"AIR",r={value:new J(n?.bridgeX??0,n?.bridgeZ??0,n?.id??0)};function i(l){Object.assign(l.uniforms,{bridge:r,marineTime:o}),l.defines={...l.defines,["MARINE_"+s]:1}}let c;nf.set(e,()=>c||(c=new Ii({side:e.side,colorWrite:!1}),a||(c.customProgramCacheKey=()=>"marine-glow-depth-"+s,c.onBeforeCompile=l=>{i(l),l.vertexShader=`attribute float finishId; uniform vec3 bridge; uniform float marineTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+zl)}),c)),e.addEventListener("dispose",()=>{c?.dispose(),c=void 0}),e.customProgramCacheKey=()=>"maritime-finish-10-"+s+(ki(e)?"-vista":""),e.onBeforeCompile=l=>{i(l);const u=ki(e);u&&(l.uniforms.vistaProbe={value:u}),Object.assign(l.uniforms,{hullPlan:{value:new J(n?.length??1,n?.beam??1,n?.deckY??0)},marineNight:{value:t?1:0},marineSky:{value:e.userData.marineSky??new _e(10731224)}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
        attribute float finishId;
        attribute vec3 curveNormal;
        varying vec4 paintPoint;
        varying vec3 curveView;
        uniform vec3 bridge;
        uniform float marineTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${zl}
        #ifdef USE_INSTANCING
          // Every ship and aircraft uses a uniform model scale.
          curveView=normalMatrix*(mat3(instanceMatrix)*curveNormal)/max(.00001,length(instanceMatrix[0].xyz));
        #else
          curveView=normalMatrix*curveNormal;
        #endif
        paintPoint=vec4(position,finishId);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+B1+G0+(u?Pu:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${q1}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor+=weight*(.54-.37*brush);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        // Keep a band of sky light across the changes of plane of the loft.
        // The geometric normal still defines each cut of the silhouette.
        if(dot(curveView,curveView)>.002) {
          vec3 profile=normalize(curveView);
          if(dot(profile,normal)<0.) profile=-profile;
          normal=normalize(mix(normal,profile,.57));
        }`).replace("#include <opaque_fragment>",U1(!!u)+`
#include <opaque_fragment>`)}}const Ks=[[-.94,-.7],[-.7,-1],[.32,-.93],[.73,-.58],[1,0],[.73,.58],[.32,.93],[-.7,1],[-.94,.7]],Al=[[-1,-.73],[-.83,-1],[.64,-1],[.96,-.64],[1,.41],[.76,.72],[.29,.72],[.03,1],[-.91,1],[-1,.77]],it=[[-1,-.71],[-.83,-1],[.62,-1],[1,-.68],[1,.68],[.62,1],[-.83,1],[-1,.71]];function Ni(){const e=[],t=[],a=[],n=[],o=[],s=new Map,r=new _e,i=new Map;function c(p,w){let M=i.get(p);M||(M=new Map,i.set(p,M));const v=M.get(w);if(v!==void 0)return v;const z=e.length/3;M.set(w,z);const[y,d,S]=p;r.setHex(w&16777215);const b=.87+.09*Math.min(1,Math.max(0,d+.35))+.045*Math.cos(y*1.62-S*2.2);e.push(y,d,S),t.push(r.r*b,r.g*b,r.b*b),a.push(w>>>24);const k=s.get(p);return k?o.push(...k):o.push(0,0,0),z}function l(p,w,M,v){n.push(c(p,v),c(w,v),c(M,v))}function u(p,w,M,v=!1){const z=p.length,y=p.map((d,S)=>{const b=p[S>0?S-1:v?z-1:0],k=p[S<z-1?S+1:v?0:z-1],C=new J().fromArray(k).sub(new J().fromArray(b)).normalize(),A=Math.abs(C.y)>.9?new J(1,0,0):new J(0,1,0),F=new J().crossVectors(C,A).normalize(),P=new J().crossVectors(C,F);return[0,1,2].map(E=>{const D=Math.PI*2*E/3;return new J().fromArray(d).addScaledVector(F,w*Math.cos(D)).addScaledVector(P,w*Math.sin(D)).toArray()})});for(let d=0;d<(v?z:z-1);d++){const S=y[d],b=y[(d+1)%z];for(let k=0;k<3;k++){const C=(k+1)%3;l(S[k],S[C],b[k],M),l(S[C],b[C],b[k],M)}}}function f(p,w,M,v,z,y,d,S,b,k,C,A=!0){const F=(L,j)=>p.map(([_,N])=>[w+_*v*.5*j,L,M+N*z*.5*j]),P=F(y,S),E=F(d,b),D=[w,d,M],T=[w,y,M];for(let L=0;L<p.length;L++){const j=(L+1)%p.length;l(P[L],E[L],P[j],k),l(P[j],E[L],E[j],k),C!==void 0&&(p===Ka||p===it?L>0&&j!==0&&l(E[0],E[j],E[L],C):l(D,E[j],E[L],C)),A&&l(T,P[L],P[j],k)}}function h(p,w,M,v,z,y){const d=[p,z,M-v/2],S=[w,z,M-v/2],b=[w,z,M+v/2],k=[p,z,M+v/2];l(d,b,S,y),l(d,k,b,y)}function g(p,w,M,v,z,y=0){const d=p.map(([C,A,F,P])=>Array.from({length:w},(E,D)=>{const T=D/w*Math.PI*2;return[C,A+F*Math.cos(T),y+P*Math.sin(T)]}));d.forEach((C,A)=>C.forEach((F,P)=>{const E=d[Math.max(0,A-1)][P],D=d[Math.min(A+1,d.length-1)][P],T=new J().fromArray(D).sub(new J().fromArray(E)),L=new J().fromArray(C[(P+1)%w]).sub(new J().fromArray(C[(P+w-1)%w]));s.set(F,L.cross(T).normalize().toArray())}));for(let C=1;C<d.length;C++){const A=d[C-1],F=d[C];for(let P=0;P<w;P++){const E=(P+1)%w,D=Math.cos((P+.5)/w*Math.PI*2),T=D>.49?M:D<-.49?z:v;l(A[P],A[E],F[P],T),l(A[E],F[E],F[P],T)}}const S=d.length-1,b=[p[S][0],p[S][1],y],k=[p[0][0],p[0][1],y];for(let C=0;C<w;C++){const A=(C+1)%w;l(k,d[0][A],d[0][C],v),l(b,d[S][C],d[S][A],M)}}function m(p,w,M,v){const z=p.map(([d,S])=>[d,S,w-M/2]),y=p.map(([d,S])=>[d,S,w+M/2]);for(let d=1;d<p.length-1;d++)l(z[0],z[d+1],z[d],v),l(y[0],y[d],y[d+1],v);for(let d=0;d<p.length;d++){const S=(d+1)%p.length;l(y[d],z[d],y[S],v),l(y[S],z[d],z[S],v)}}function x(p,w,M=!1,v){const z=new ft;z.setAttribute("position",new Qe(e,3)),z.setAttribute("color",new Qe(t,3)),z.setAttribute("curveNormal",new Qe(o,3)),z.setAttribute("finishId",new u0(a,1)),z.setIndex(n),z.computeVertexNormals();const y=new Ue(z,new Ko({color:16251642,flatShading:!0,vertexColors:!0,roughness:.56,metalness:.09}));return G1(y.material,w,M,v),y.name=p,y}return{face:l,course:f,stripe:h,loft:g,fin:m,tube:u,finish:x}}const Ka=[[-1,-1],[1,-1],[1,1],[-1,1]],Pl=new WeakMap;function Oi(e,t,a){let n=Pl.get(e);n||Pl.set(e,n=new Map);let o=n.get(t);return o||(o=a(),o.geometry.userData.fleetPart=!0,n.set(t,o)),o.clone()}function sf(e,t,a,n,o="",s){if(s)return Oi(s,`hull:${o}:${e}:${t}:${a}:${n}`,()=>sf(e,t,a,n,o));const{face:r,course:i,stripe:c,tube:l,loft:u,finish:f}=Ni(),h=o==="expeditionary-aviation-dock",g=o==="stealth-littoral-corvette",m=o==="short-deck-aviation-ship"||o==="uncrewed-aviation-ship",x=o==="area-defense-destroyer",p=e&&!h,w=e?3.75:t?2.5:2.86,M=e?.91:t?.82:.67,v=h?.239:p?.2:t?.14:g?.067:.115,z=15132892,y=2109498,d=6388355,S=15893810,b=new _e(a).lerp(new _e(1979464),.49).getHex(),k=Ze.topside+(h?11680292:g?3492958:t?2511461:b),C=Ze.deck+(p?3952468:5399920),A=p?m?-.15:.19:h?.71:t?.4:g?.18:.035,F=p?.36:0,P=v+(p?.096:h?.185:0);function E(R,B,H,ue){const ie=Q=>R.map(([be,Fe,de])=>[be,Fe+B*Q,de]);l(ie(1),.00135,15265253,!0),ue&&l(ie(.48),9e-4,12899539,!0),R.forEach(([Q,be,Fe],de)=>{const[Me,,se]=R[(de+1)%R.length],we=Math.ceil(Math.hypot(Me-Q,se-Fe)/H);for(let ye=0;ye<we;ye++){const Le=Q+(Me-Q)*ye/we,Pe=Fe+(se-Fe)*ye/we;l([[Le,be,Pe],[Le,be+B,Pe]],.00125,12964302)}})}const D=[[-.95,-.64],[-.83,-.91],[-.59,-1],[.27,-1],[.53,-.89],[.77,-.56],[.93,-.23],[1.03,0],[.93,.23],[.77,.56],[.53,.89],[.27,1],[-.59,1],[-.83,.91],[-.95,.64]];i(D,0,0,w,M,-.4,-.195,.69,.93,8731176,void 0,!0),i(D,0,0,w,M,-.195,-.112,.93,.945,2308422,void 0,!1),i(D,0,0,w,M,-.112,v-.022,.945,1,k,void 0,!1),i(D,0,0,w,M,v-.022,v,1,1.006,g?y:10203577,C,!1);function T(R,B,H,ue,ie,Q,be,Fe,de=1,Me=Ka){i(Me,R,B,ie,Q,H,ue,1,de,be,Fe,!1)}function L(R,B,H,ue,ie,Q){c(R-H/2,R+H/2,B,ue,ie,Q)}for(const R of[-1,1]){const B=M*.5*R,H=e?[-.88,-.28,.32]:[-.54,-.21];for(const[ue,ie]of H.entries()){const Q=e?.47:.255,be=v-(e?.214:.15);if(T(ie,B-R*.008,be,v-.038,Q,.042,y,y),T(ie,B,v-.045,v-.018,Q+.04,.088,d,z),!(ue===0&&R>0))if(ue!==1)T(ie,B+.01*R,be+.016,be+.082,Q*.81,.084,S,16764065,.72,it);else for(const Fe of[-1,0,1])T(ie+Fe*Q*.28,B+.012*R,be,v-.043,.014,.023,d,void 0)}}function j(R,B){L(R,0,.66,.53,B+.003,Ze.landingPad)}const _=P+.004;if(p){i(Al,0,0,4.18,1.22,v,v+.068,.88,1,y,d),i(Al,0,0,4.22,1.235,v+.068,P,1,1,z,C,!0);for(const R of[-.445,.065])c(-1.94,1.81,R,.018,_,z),c(-1.9,1.71,R-.04,.012,_,z);for(let R=0;R<11;R++)c(-1.65+R*.312,-1.47+R*.312,-.205,.029,_,16366686);for(const R of[-1.81,1.79])for(let B=0;B<5;B++)L(R,-.37+B*.08,.19,.04,_,z);for(const R of[-1.28,1.14]){const B=R<0?.335:.245;L(R,B,.52,.3,_,Ze.stripe),L(R,B,.465,.244,_+.003,7440010),L(R,B,.01,.244,_+.006,y)}for(let R=0;R<8;R++)L(-1.63+R*.401,-.54,.056,.035,_,Ze.lamp);for(const R of[-1.468,-1.106]){const H=_+.003;T(R,.389,H+.003,H+.013,.062,.026,15244852,16763736,.94,it),T(R-.012,.389,H+.013,H+.022,.026,.023,Ze.bridgeGlass,z,.86,it);for(const ue of[-1,1])for(const ie of[-.02,.02]){const Q=.389+ue*.015,be=(se,we)=>[R+ie+.006*Math.cos(se*Math.PI/4),H+.006+.006*Math.sin(se*Math.PI/4),we],Fe=[R+ie,H+.006,Q],de=Array.from({length:8},(se,we)=>be(we,Q)),Me=Array.from({length:8},(se,we)=>be(we,Q-ue*.005));for(let se=0;se<8;se++){const we=(se+1)%8,ye=de[se],Le=de[we],Pe=Me[se],je=Me[we];r(Fe,ye,Le,y),r(ye,Le,Pe,y),r(Pe,Le,je,y)}}L(R+.014,.389,.021,.003,H+.0134,z)}for(let R=0;R<3;R++){const B=-.84+.047*R,H=.235;T(B,H,P,P+.023,.039,.031,Ze.crate+(R===1?4159877:12151625),16305289),L(B,H,.004,.03,P+.0234,z)}for(const R of[-1,1]){const B=R>0?-.93:-.14,H=R>0?1.48:2.81;T(B,.541*R,v+.012,v+.043,H,.086,Ze.vent,d),l([[B-H*.49,v+.063,.587*R],[B+H*.49,v+.063,.587*R]],.006,z)}}else if(h){j(-.71,v+.004),T(.57,0,v,P,1.57,.72,Ze.cabin+15525327,d,.88,it),T(.53,0,v+.107,v+.153,1.55,.698,Ze.bridgeGlass,z,.99,it),T(.46,0,v+.157,v+.175,1.46,.7,z,d);const R=v;for(const B of[-1,1])l([[-1.38,R,B*.29],[-1.56,R+.52,B*.286],[-1.04,R,B*.29]],.035,S),l([[-1.39,R,B*.29],[-1.36,R+.237,B*.29]],.014,y),l([[-1.55,R+.524,B*.295],[-1.55,R+.526,0]],.035,S),l([[-1.55,R+.5,B*.16],[-1.51,R+.205,B*.16]],.005,y),T(-.297,.216*B,R,R+.112,.137,.178,Ze.crate+(B>0?3111817:16228676),z,.98);T(-1.48,0,R+.1,R+.211,.3,.382,S,z,.83,it),T(-1.46,0,R+.209,R+.29,.188,.248,Ze.bridgeGlass,16352562,.72,it)}else if(t){T(-1.4,0,.19,.222,.69,.56,y,C);for(const R of[-1,1])l([[-1.03,.052,.21*R],[-1.61,.191,.21*R]],.018,d);j(-1.4,.226),L(-.64,0,.92,.64,_,y);for(const R of[-1,1])for(const[B,H]of[-.87,-.44].entries()){const ue=B===(R>0?0:1)?12215103:3832707;T(H,R*.15,_,_+.17,.404,.245,Ze.crate+ue,ue);for(const ie of[-.12,.12])L(H+ie,R*.15,.018,.24,_+.003+.17,13350277)}for(const R of[-1,1])l([[-.336,_,.31*R],[-.475,_+.46,.283*R],[-.657,_,.31*R]],.026,15444547),l([[-.477,_+.45,.285*R],[-.477,_+.45,0]],.032,15308078),l([[-.48,_+.42,R*.233],[-.89,_+.29,R*.226]],.006,y);l([[-.39,_+.373,0],[-.85,_+.42,0],[-1.02,_+.385,0]],.024,15181625),l([[-1.02,_+.38,0],[-1.02,_+.162,0]],.006,y)}else{j(-.93,_);const R=[[-1,-.98],[-.24,-.98],[.23,-.86],[.64,-.49],[1,0],[.64,.49],[.23,.86],[-.24,.98],[-1,.98]];T(.927,0,_-.006,_+.044,.966,.555,k,C,.973,R),T(.761,0,_+.044,_+.076,.38,.251,y,d,.92,it);for(const B of[-1,1])L(.766,B*.08,.26,.011,_+.078,z);g&&T(-.2,0,_,_+.153,.842,.473,4215136,5926002,.71,it)}const N=A,O=F,$=P,W=p?.78:g?.727:.83,V=p?.29:h?.525:.415;T(N,O,$,$+.152,W,V,Ze.cabin+(g?5333618:h?14407883:10793909),5335156,.88,it),T(N+.066,O,$+.152,$+.195,W*.82,V*.93,Ze.bridgeGlass,void 0,1.06,it),T(N+.066,O,$+.195,$+.218,W*.97,V*1.1,g?8953254:z,d,1,it),T(N+.09,O,$+.218,$+.29,W*.67,V*.88,Ze.bridgeGlass,void 0,1.07,it),T(N+.09,O,$+.29,$+.315,W*.82,V*1.05,g?d:z,9676456,.96,it);for(const R of[-1,1])T(N+.024,O+R*V*.478,$+.067,$+.132,W*.58,.032,Ze.vent,z),T(N+.27,O+R*V*.34,$+.315,$+.347,.044,.04,y,d);const G=N-(p?.505:g?.51:.5);T(G,O,$,$+.243,.255,V*.78,g?y:5465204,void 0,.76,it),T(G,O,$+.243,$+.282,.194,V*.59,g?8299431:S,void 0,1,it),T(G,O,$+.282,$+.329,.194,V*.59,Ze.vent,y,.92,it);const Y=N-.044;!g&&!p&&(T(N+.166,O,$+.305,$+.359,.081,.081,y,d,.9),u([[-.075,.36,.016,.015],[-.049,.365,.06,.059],[0,.37,.075,.077],[.049,.365,.06,.059],[.075,.36,.016,.015]].map(([R,B,H,ue])=>[N+.18+R,$+B,H,ue]),8,z,z,z,O)),T(Y,O,$+.315,$+.545,g||x?.297:.142,g||x?.188:.1,g?y:d,z,g?.62:.38),T(Y,O,$+.525,$+.7,.024,.024,y,z);for(const[R,B]of[.442,.545,.625].entries()){const H=.29-R*.079;T(Y,O,$+B,$+B+.021,H,.052,y,z);for(const ue of[-1,1])T(Y+ue*H*.42,O,$+B+.02,$+B+.068,.018,.016,Ze.spar,Ze.spar)}if(T(Y,O,$+.699,$+.723,.039,.035,d,z),h||E(it.map(([R,B])=>[N+.09+R*W*.37,$+.315,O+B*V*.48]),p?.009:.012,.128,!1),!p){E(D.map(([H,ue])=>[H*w*.491,v+(H>.3&&!h&&!t?.03:0),ue*M*.488]),h?.013:.016,h?.32:.221,!g&&!h);const R=w*.48,B=v+(!t&&!h?.045:0);l([[R,B,0],[R,B+.126,0]],.006,12044748),l([[R,B+.1,0],[R,B+.13,0]],.007,d);for(const H of[-1,1]){const ue=w*.414;if(T(ue,H*.066,B,B+.039,.064,.036,y,d),l([[ue-.045,B+.038,H*.066],[ue+.045,B+.038,H*.066]],.009,z),T(N+W*.343,O+H*V*.476,P+.013,P+.124,.056,.019,d,z),!t&&!h)for(const ie of[.76])l([[ie-.03,_+.078,H*.064],[ie-.03,_+.099,H*.064],[ie+.03,_+.099,H*.064],[ie+.03,_+.078,H*.064]],.0045,z)}}for(const R of[-1,1]){const B=O+R*V*.34;l([[N+.27,$+.342,B],[N+.322,$+.47,B]],.0045,6386308),l([[Y,$+.653,O],[N+.274,$+.381,B]],.003,2637129),l([[Y,$+.678,O],[G,$+.35,O+R*V*.21]],.0029,2307907),l([[G,$+.328,O+R*V*.21],[G,$+.36,O+R*V*.21]],.007,11649983),l([[Y,$+.522,O],[Y,$+.492,O+R*.18]],.0065,d),l([[Y,$+.492,O+R*.18],[Y,$+.588,O+R*.18]],.004,z)}l([[Y,$+.716,O],[Y,$+.832,O]],.0045,y);const re=(R,B)=>[Y-R*.027,$+(B?.818:.754)-.003*R+(R===6&&!B?.021:0),O],te=Array.from({length:7},(R,B)=>[re(B,!1),re(B,!0)]);for(let R=0;R<6;R++){const[B,H]=te[R],[ue,ie]=te[R+1],Q=Ze.bunting+(R===1?z:16088873);r(B,H,ie,Q),r(B,ie,ue,Q),r(B,ie,H,Q),r(B,ue,ie,Q)}const oe=I1(w,M,p?P:v,p);for(const{point:[R,B,H],kind:ue}of oe.lamps){if(ue==="maneuver")continue;const ie=p?P:v,Q=ue==="masthead"&&R<0,be=B+(Q?.117:0),Fe=Q?R-.018:R;if(ue==="masthead"){const de=p?.155:0,Me=B-.063;l([[Fe,ie,de],[Fe,Me,0],[Fe,be-.01,0]],.009,d),l([[Fe-.056,ie,p?.228:-.114],[Fe,Me,0],[Fe+.056,ie,p?.192:.114]],.0037,y),Q&&l([[Fe,B-.018,-.085],[Fe,B-.018,.085]],.006,z)}else l([[Fe,ie,H],[Fe,be-.01,H]],.006,d)}const le=f(e?"flight-deck-and-island":"hull-and-wheelhouse",n,!1,{length:w,beam:M,deckY:v,bridgeX:A,bridgeZ:F,id:h?52:m?24:p?18:g?73:t?65:x?41:39});return le.userData.navigationPlan=oe,le}function rf(e,t,a){if(a)return Oi(a,`sub:${e}:${t}`,()=>rf(e,t));const{loft:n,course:o,fin:s,tube:r,stripe:i,finish:c}=Ni(),l=e?1.2:1.04,u=Ze.submerged,f=e?16292156:13787442,h=1717313,g=3692387,m=11322044;n([[-l,0,.056,.055],[-l*.94,0,.079,.078],[-l*.79,0,.124,.126],[-l*.63,0,.173,.178],[-l*.42,0,.198,.204],[.07,0,.211,.22],[l*.55,.002,.21,.216],[l*.78,.008,.195,.202],[l*.88,.013,.164,.171],[l*.946,.013,.12,.131],[l*.99,.014,.059,.059],[l,.014,.019,.019]],28,u+3560036,u+2637905,u+1386041);for(const x of[.594,.639]){const p=(x-.55)/.23;n([[l*x,.004,.214-p*.015,.22-p*.014],[l*(x+.013),.004,.213-p*.015,.219-p*.014]],20,f,f,f)}n([[-l-.049,0,.064,.066],[-l-.04,0,.081,.082],[-l+.039,0,.071,.073]],14,g,g,g),n([[-l-.054,0,.055,.055],[-l-.05,0,.055,.055]],12,h,h,h),n([[-l-.067,0,.011,.011],[-l-.054,0,.024,.024]],10,f,f,f),o(Ks,0,0,1.36*l,.235,.132,.228,1.23,.81,2900553,2241343);for(const x of[-1,1])i(-.48*l,.26*l,x*.075,.01,.231,12833471);for(const x of[-.34*l,.41*l])o(it,x,0,.135,.124,.228,.239,1,.88,11648946,6455170,!1);o(it,.108,0,.53,.18,.21,.267,1.22,.946,g,h,!1),o(it,.112,0,.49,.173,.265,.36,1,.82,g,h,!1),o(it,.112,0,.402,.143,.36,.37,1,.99,f,f,!1),o(it,.112,0,.401,.14,.37,.396,1,.971,Ze.canopy,h,!1),o(it,.112,0,.39,.13,.396,.428,1,.92,2506316,9480103,!1);for(const x of[.017,.148]){const p=x<.1?.53:.485;o(Ka,x,0,.025,.019,.428,p,1,1,4216934,12897470,!1),o(Ka,x,0,.032,.022,p,p+.012,1,1,12222545,15716769,!1)}for(const x of[-1,1]){for(const p of[-.44,-.26,-.08,.1,.28,.46])r([[p,.224,x*.081],[p,.261,x*.081]],.0032,m);r([[-.49,.237,x*.081],[-.44,.261,x*.081],[.46,.261,x*.081],[.5,.232,x*.081]],.0034,m);for(const p of[-.039,-.008])r([[p,.257,x*.097],[p,.402,x*.076]],.004,h);for(const p of[.28,.31,.34,.37]){const w=x*(.097-(p-.257)*.15);r([[-.039,p,w],[-.008,p,w]],.0034,m)}for(const p of[.07,.139,.208])o(Ka,p,x*.064,.039,.009,.402,.417,1,1,Ze.canopy,h)}if(e){o(Ks,.128,0,.17,.64,.3,.331,.86,1,h,g);for(const x of[-1,1])i(.08,.14,x*.284,.024,.334,f)}else{o(Ks,.43,0,.17,.82,0,.041,.87,1,h,g);for(const x of[-1,1])i(.39,.452,x*.358,.026,.044,f)}for(const x of[-1,1]){const p=x*.112;n([[l*.793,.058,.025,.024],[l*.857,.058,.037,.036],[l*.906,.058,.03,.029]],8,g,g,g,p),n([[l*.906,.058,.021,.022],[l*.915,.058,.017,.017]],8,Ze.canopy,Ze.canopy,Ze.canopy,p)}return i(-.57*l,-.48*l,0,.062,.232,f),o(Ks,-l*.79,0,.245,.62,-.018,.015,.94,1,3429995,6523282),s([[-l*.91,.052],[-l*.68,.052],[-l*.77,.268],[-l*.88,.286]],0,.042,4941943),s([[-l*.88,-.25],[-l*.78,-.242],[-l*.69,-.055],[-l*.91,-.055]],0,.042,3295320),s([[-l*.885,.225],[-l*.754,.225],[-l*.768,.257],[-l*.884,.267]],0,.044,f),c("submersible-hull-and-sail",t,!0)}const Y1=[[-.49,-.99],[-.3,-1.02],[.22,-.17],[.3,0],[.22,.17],[-.3,1.02],[-.49,.99],[-.18,.12],[-.18,-.12]],H1=[[-.25,-1],[-.08,-1.05],[.18,-.11],[.18,.11],[-.08,1.05],[-.25,1],[-.12,0]],X1=[[-.3,-.65],[-.09,-.68],[.26,-.1],[.26,.1],[-.09,.68],[-.3,.65],[-.05,0]];function cf(e,t,a,n,o){if(o)return Oi(o,`air:${e}:${t}:${a}:${n}`,()=>cf(e,t,a,n));const{loft:s,course:r,fin:i,tube:c,stripe:l,face:u,finish:f}=Ni(),h=e.includes("uncrewed"),g=e.includes("rescue"),m=g?16077601:15631926,x=14606294,p=7506070,w=2375249,M=Ze.airframe+2311256,v=Ze.airframe+new _e(a).lerp(new _e(13818847),.65).getHex(),z=/surveillance|patrol|relay|refueling|support/.test(e);if(t){const d=g?Ze.airframe+15226906:h?M:v;s([[-1.042,.11,.026,.03],[-.989,.11,.05,.042],[-.872,.11,.048,.046],[-.505,.081,.075,.074],[-.298,.052,.132,.139],[-.21,.041,.177,.174],[-.103,.037,.196,.189],[.178,.039,.211,.202],[.312,.026,.198,.198],[.458,.002,.148,.168],[.567,-.018,.098,.115],[.617,-.03,.052,.062],[.63,-.026,.013,.016]],16,d,d,M),s([[.174,.116,.112,.192],[.25,.11,.136,.204],[.383,.102,.13,.196],[.5,.076,.11,.163],[.568,.042,.078,.11],[.596,.018,.044,.067]],14,Ze.airGlass,Ze.airGlass,w),c([[.201,.243,0],[.335,.25,0],[.477,.207,0],[.567,.136,0],[.608,.051,0]],.013,x);for(const S of[-1,1]){c([[.193,-.106,S*.165],[.191,.128,S*.205],[.199,.234,S*.085]],.012,x),c([[.433,.014,S*.19],[.402,.141,S*.192],[.401,.214,S*.073]],.0095,p),r(it,.021,S*.186,.264,.051,-.069,.143,.975,1,d,p);for(const b of[-.045,.087])r(it,b,S*.209,.111,.022,.038,.136,1,.97,Ze.canopy,w);c([[-.062,.003,S*.216],[.058,.003,S*.216]],.009,w),c([[-.046,-.036,S*.211],[.098,-.036,S*.211]],.018,m),c([[-.327,-.186,.217*S],[-.25,-.207,.217*S],[.319,-.207,.217*S],[.393,-.167,.217*S]],.023,w);for(const b of[-.089,.248])c([[b,-.188,S*.22],[b,-.089,S*.16],[b,-.066,S*.124]],.018,p);s([[-.244,.174,.039,.038],[-.195,.184,.07,.072],[-.022,.194,.072,.074],[.096,.192,.046,.051]],9,p,p,w,.117*S),s([[-.294,.188,.036,.041],[-.205,.175,.045,.044]],9,w,w,w,.117*S),r(Ka,.481,S*.076,.055,.042,-.108,-.088,1,.94,w,p)}r(it,.03,0,.217,.21,.169,.267,1,.75,p,w),r(it,.03,0,.075,.075,.245,.33,1,.7,w,p);for(const S of[-.744,-.675]){const b=S<-.7?.062:.067;s([[S,.098,b,b],[S+.045,.096,b+.004,b+.004]],10,m,m,m)}i([[-1.044,.056],[-.826,.091],[-.982,.361],[-1.069,.369]],0,.055,M),i([[-1.062,.309],[-.945,.309],[-.976,.357],[-1.065,.365]],0,.058,m),r(it,-.732,0,.113,.459,.092,.115,1,.94,w,x);for(const S of[-1,1])r(Ka,-.735,S*.194,.088,.049,.115,.12,1,1,m,m,!1);c([[-.974,.236,0],[-.974,.236,.075]],.023,p);for(let S=0;S<4;S++){const b=(E,D)=>[-.974+Math.cos(S*Math.PI/2)*E-Math.sin(S*Math.PI/2)*D,.236+Math.sin(S*Math.PI/2)*E+Math.cos(S*Math.PI/2)*D,.071],k=b(0,-.013),C=b(.168,-.019),A=b(.167,.011),F=b(0,.012),P=Ze.fan+(S%2===0?w:m);u(k,C,A,P),u(k,A,F,P),u(k,A,C,P),u(k,F,A,P)}r(it,-1.027,0,.035,.032,.362,.38,1,.75,w,p)}else{r(z?H1:Y1,0,0,1.7,z?1.84:1.65,-.025,.045,.96,1,M,(z?Ze.surveyWing:Ze.wing)+(h?6388620:10203068)),r(X1,-.5,0,.87,.88,.045,.08,.96,1,w,v);const S=h?Ze.airframe+4546424:v,b=z?.667:.832;if(s([[-.754,.052,.039,.044],[-.65,.034,.064,.075],[-.415,.028,.085,.112],[-.169,.032,.122,.147],[.05,.041,.14,.148],[.247,.043,.131,.135],[.434,.024,.099,.105],[.556,.017,.078,.086],[b-.044,.001,.026,.027],[b,0,.006,.006]],18,S,S,M),h||(s([[.013,.134,.044,.059],[.101,.146,.071,.081],[.193,.144,.089,.09],[.319,.126,.079,.078],[.402,.109,.052,.064],[.477,.083,.021,.032]],14,Ze.canopy,Ze.canopy,w),s([[.229,.141,.092,.092],[.244,.141,.091,.091]],12,p,p,w),c([[.036,.179,0],[.118,.225,0],[.2,.235,0],[.317,.211,0],[.455,.124,0]],.007,p)),z){i([[-.697,.046],[-.285,.061],[-.545,.354],[-.676,.358]],0,.051,M),i([[-.677,.271],[-.469,.271],[-.526,.333],[-.676,.335]],0,.053,m);for(const k of[-1,1])for(const C of[-.283,-.206,-.129,-.052,.025]){const A=.154+.089*Math.min(0,C);r(it,C,k*A,.028,.074,.047,.014,1,.98,Ze.canopy,p)}}else for(const k of[-1,1])i([[-.71,.038],[-.273,.042],[-.534,.327],[-.677,.331]],.137*k,.026,M),i([[-.681,.259],[-.48,.259],[-.531,.32],[-.675,.324]],.137*k,.029,m),i([[-.683,.218],[-.447,.218],[-.459,.235],[-.681,.235]],.137*k,.028,x);for(const k of[-1,1]){const C=(z?.352:.118)*k,A=z?-.068:.007,F=z?0:-.414;s([[F-.287,A,.052,.054],[F-.226,A,.065,.067],[F-.142,A,.086,.088],[F+.11,A,.088,.091],[F+.211,A,.067,.072]],12,p,p,w,C),s([[F+.207,A,.069,.074],[F+.224,A,.07,.074]],12,x,x,x,C),s([[F+.225,A,.058,.062],[F+.231,A,.052,.059]],12,Ze.inlet,Ze.inlet,Ze.inlet,C),s([[F-.328,A,.053,.053],[F-.273,A,.055,.057]],12,Ze.turbine+4477275,Ze.turbine+4477275,Ze.turbine+4477275,C),s([[F-.332,A,.045,.046],[F-.328,A,.046,.047]],10,1385515,1385515,1385515,C),z&&c([[F,A,C],[.071,.018,C]],.042,p)}for(const k of[-1,1]){const C=z?-.124:-.276,A=k*(z?.826:.72),F=N=>[z?.121+N:.162+N,.046,k*.17],P=N=>[C+N,.046,A],E=[F(0),F(-.022),P(.034),P(.063)];k<0&&E.reverse();const[D,T,L,j]=E;u(D,T,L,15068905),u(D,L,j,15068905),c([[C-.049,.046,A],[C-.081,.132,A+k*.069]],.014,p),l(C-.065,C+.057,A,.062,.047,15435067),l(C-.043,C+.082,A-k*.064,.037,.047,15787719);const _=p;r(it,C-.081,A+k*.069,.024,.024,.129,.144,1,.77,_,_,!1)}}const y=f(t?"rotorcraft-cabin-and-boom":"wing-and-canopy",n);return y.userData.navigationPlan=_1(t,z),y}function lf(e){if(e)return Oi(e,"rotor",()=>lf());const{course:t,finish:a}=Ni();t(it,0,0,.113,.113,-.028,.042,1,.71,3162449,8821919);for(const n of[0,Math.PI*2/3,Math.PI*4/3]){const o=Math.cos(n),s=Math.sin(n),r=(i,c,l)=>{const u=(i+c)/2,f=(c-i)/2,g=[[-f,-.035],[f,-.012],[f,.06],[-f,.044]].map(([m,x])=>[m*o-x*s,m*s+x*o]);t(g,u*o,u*s,2,2,0,.018,1,1,l,l)};r(.031,.109,9546415),r(.109,.681,2965837),r(.681,.73,14936539),r(.73,.83,15319427)}return a("three-blade-rotor",!1)}function K1(e,t){const a=Pi.get(e);if(a)return a.fit(t);const n=t.getAttribute("position"),o=e.geometry.getAttribute("position"),{width:s,height:r,widthSegments:i,heightSegments:c}=t.parameters;e.updateWorldMatrix(!0,!1);const l=e.matrixWorld.elements;if(!(Math.abs(l[9])<.001)){for(let u=0;u<o.count;u++){const f=o.getX(u),h=o.getY(u),g=l[0]*f+l[4]*h+l[12],m=l[1]*f+l[5]*h+l[13],x=l[2]*f+l[6]*h+l[14],p=ke.clamp((g/s+.5)*i,0,i-1e-6),w=ke.clamp((x/r+.5)*c,0,c-1e-6),M=Math.floor(p),v=Math.floor(w),z=p-M,y=w-v,d=v*(i+1)+M,S=d+i+1,b=d+1,k=S+1,C=z+y<=1,A=n.getZ(C?d:k),F=C?n.getZ(b)-A:A-n.getZ(S),P=C?n.getZ(S)-A:A-n.getZ(b),E=C?0:1,D=A+(z-E)*F+(y-E)*P,T=F*i/s*l[8]+P*c/r*l[10],L=l[9]-T;o.setZ(u,(D+.025-m)/(L>.001?L:l[9]))}o.needsUpdate=!0}}function Z1(e,t,a,n){const o=e.getAttribute("position"),s=e.getAttribute("color"),r=e.getAttribute("waveDetail"),i=1/Math.max(.08,t.peakToTrough*.5);for(let c=0;c<o.count;c++){const l=U0(t,o.getX(c),o.getY(c),n)*(r?.getX(c)??1),u=ke.clamp(l*i,-1,1),f=Math.max(0,u-.2),h=Math.max(0,u+.3)*.085+f*f*.25,g=1+Math.min(0,u)*.26;o.setZ(c,l),s.setXYZ(c,a.r*g+h*.53,a.g*g+h*.77,a.b*g+h*.87)}o.needsUpdate=s.needsUpdate=!0}function Q1(e,t){const a={value:0},{directionX:n,directionY:o}=t.components[0];return e.customProgramCacheKey=()=>"underwater-surface",e.onBeforeCompile=s=>{s.uniforms.crestTime=a,s.uniforms.waveDirection={value:new At(n,o)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 swellPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
swellPosition = transformed;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 swellPosition;
uniform float crestTime;
uniform vec2 waveDirection;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 across = vec2(-waveDirection.y, waveDirection.x);
        float u = dot(swellPosition.xy, waveDirection);
        float v = dot(swellPosition.xy, across);
        float bend = sin(v * 0.39 + u * 0.23) + 0.48 * sin(v * 0.9 - u * 0.51);
        float flow = u * 6.16 - crestTime * 0.84 + bend * 2.4;
        float width = max(fwidth(flow) * 0.159155, 0.008);
        float line = 1.0 - smoothstep(0.018, 0.065 + width, abs(fract(flow * 0.159155) - 0.5));
        float patches = sin(v * 0.77 + sin(u * 0.41)) + 0.73 * cos(u * 1.17 - v * 0.57) + 0.32 * sin(v * 2.03 + u);
        float resolve = 1.0 - smoothstep(0.028, 0.12, width);
        float fleck = line * smoothstep(1.43, 1.91, patches) * resolve * smoothstep(0.02, 0.32, swellPosition.z);
        float sheen = 0.04 * sin(u * 0.34 + bend * 0.81) + 0.025 * cos(v * 0.17 - u * 0.62);
        diffuseColor.rgb *= 1.0 + sheen;
        diffuseColor.rgb += (diffuseColor.rgb * 0.24 + vec3(0.015, 0.021, 0.023)) * fleck;
      `)},a}function J1(){const e=[],t=[],a=[[[-.81,-.08,0],[-.58,-.01,.045],[-.35,.09,.065],[-.08,.12,.035],[.16,.07,0]],[[.23,.08,0],[.38,.055,.036],[.62,-.015,.026],[.79,-.09,0]],[[-.55,-.15,0],[-.36,-.11,.023],[-.18,-.1,0]]];for(const o of a)for(const[s,[r,i,c]]of o.entries()){const l=e.length/3;e.push(r,i-c,0,r,i+c,0),s&&(o[s-1][2]>0&&t.push(l-2,l,l-1),c>0&&t.push(l,l+1,l-1))}const n=new ft;return n.setAttribute("position",new Qe(e,3)),n.setIndex(t),n}const ra={horizontalSegments:72,verticalSegments:10,veilCount:5,maxCurtains:7,maxVertices:52045},Fr={base:.9,textureContribution:.26,darknessContribution:.06};function Zs(e,t,a){const n=ra.verticalSegments+1,o=(ra.horizontalSegments+1)*n;return e*o+t*n+a}function ep(e){const t=ra.horizontalSegments,a=ra.verticalSegments,n=(t+1)*(a+1)*ra.veilCount,o=ra.maxVertices/ra.maxCurtains,s=new Float32Array(o*3),r=new Float32Array(o*2),i=new Uint8Array(o);let c=0;const l=[-2,-1,0,1,2];l.forEach((p,w)=>{for(let M=0;M<=t;M+=1){const v=M/t,z=v-.5,d=v*Math.PI*2+e.phase*.3,S=Math.pow(Math.max(0,Math.sin(v*Math.PI)),.48),b=Math.sin(d*1.8+e.phase*.22),k=(v-(.51+.1*Math.sin(e.phase)))/.121,C=Math.exp(-k*k),A=-e.width*.095*Math.sin(2.65*k)*C,F=z*e.width+e.lateralBend*(.42*Math.sin(2.45*d)+.21*b)+A,P=e.verticalSpan*(.23*Math.sin(d*1.16)+.1*Math.sin(d*2.9+b)+.035*Math.sin(d*5.5)+.21*C*Math.cos(2.1*k)),E=e.curvature*Math.sin(d*.84+e.phase*.19)+e.rippleDepth*Math.sin(2.45*d+b)+e.curvature*.4*C,D=e.verticalSpan*(.19+1.09*S)*(.92+.12*Math.cos(2.1*d)),T=p*e.thickness*(.14+.09*b);for(let L=0;L<=a;L+=1){const j=L/a,_=.8-j,N=F+_*e.verticalSkew*(.35+.38*b)+T*Math.sin(d),O=P+_*D,$=E+T+_*e.rippleDepth*.095,W=c++;s[3*W]=N,s[3*W+1]=O,s[3*W+2]=$,r[2*W]=v,r[2*W+1]=j,i[W]=w}}});const u=new Uint16Array(l.length*t*a*6),f=new Float32Array(o).fill(1),h=new Uint8Array(n);let g=0;function m(p,w,M){const v=g/3;if(h[M]){const z=c++;s[3*z]=s[3*M],s[3*z+1]=s[3*M+1],s[3*z+2]=s[3*M+2],r[2*z]=r[2*M],r[2*z+1]=r[2*M+1],i[z]=i[M],M=z}else h[M]=1;f[M]=.976+(v*17+e.layer*23)%9/8*.024,u[g++]=p,u[g++]=w,u[g++]=M}for(let p=0;p<l.length;p+=1)for(let w=0;w<t;w+=1)for(let M=0;M<a;M+=1){const v=Zs(p,w,M),z=Zs(p,w,M+1),y=Zs(p,w+1,M),d=Zs(p,w+1,M+1);(w+M+p)%2===0?(m(v,z,y),m(z,d,y)):(m(v,z,d),m(v,d,y))}const x=new ft;return x.name="fastnoise-domain-warp-spline-veils",x.setAttribute("position",new rt(s,3)),x.setAttribute("uv",new rt(r,2)),x.setAttribute("aVeilIndex",new rt(i,1)),x.setAttribute("aFacetShade",new rt(f,1)),x.setIndex(new rt(u,1)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere(),x}const tp=`
  // WebGL-safe vector grid following FastNoise Lite's BasicGrid domain-warp
  // organization: Hermite-smoothed cell vectors, progressively accumulated.
  vec2 fnlGridVector(vec2 cell, float seed) {
    // A unit vector from a polynomial hash avoids three trigonometric
    // evaluations for every corner of every warp octave.
    vec3 h = fract((cell.xyx + seed) * vec3(.1031,.1030,.0973));
    h += dot(h,h.yzx + 33.33);
    vec2 d = fract((h.xx + h.yz) * h.zy) * 2.0 - 1.0;
    return d * inversesqrt(max(.0001, dot(d,d)));
  }
  vec2 fnlBasicGridWarp(vec2 point, float seed) {
    vec2 cell = floor(point);
    vec2 local = fract(point);
    vec2 hermite = local * local * (3.0 - 2.0 * local);
    vec2 x0 = mix(fnlGridVector(cell, seed), fnlGridVector(cell + vec2(1.0, 0.0), seed), hermite.x);
    vec2 x1 = mix(fnlGridVector(cell + vec2(0.0, 1.0), seed), fnlGridVector(cell + vec2(1.0), seed), hermite.x);
    return mix(x0, x1, hermite.y);
  }
  vec2 fnlProgressiveDomainWarp(vec2 point, float seed, float time) {
    vec2 warped = point;
    float frequency = 0.72;
    float amplitude = 0.52;
    for (int octave = 0; octave < 3; octave++) {
      vec2 drift = vec2(time * (0.08 + float(octave) * 0.027), -time * (0.045 + float(octave) * 0.019));
      warped += fnlBasicGridWarp(warped * frequency + drift, seed + float(octave) * 19.19) * amplitude;
      frequency *= 1.91;
      amplitude *= 0.48;
    }
    return warped - point;
  }
`;function op(e,t){return new ht({name:"fastnoise-domain-warp-spline-aurora-material",uniforms:$n.merge([Wn.fog,{uColor:{value:new _e(e.color)},uAccentColor:{value:new _e(e.accentColor)},uLowerEdgeColor:{value:new _e(e.lowerEdgeColor)},uOpacity:{value:e.opacity},uTime:{value:0},uPhase:{value:e.phase},uWaveAmplitude:{value:e.waveAmplitude},uWaveSpeed:{value:e.waveSpeed},uDarkness:{value:t.darknessMultiplier},uProminence:{value:Yu(e.layer)}}]),vertexShader:`
      #include <common>
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uPhase;
      uniform float uWaveAmplitude;
      uniform float uWaveSpeed;
      uniform float uProminence;
      attribute float aFacetShade;
      attribute float aVeilIndex;
      varying vec2 vUv;
      flat varying float vFacetShade;
      varying float vVeilIndex;
      ${tp}
      void main() {
        vUv = uv;
        vFacetShade = aFacetShade;
        vVeilIndex = aVeilIndex;
        float time = uTime * uWaveSpeed;
        // Sample the route once along longitude. Every vertex on that ray
        // receives the same displacement, including its point of emission.
        vec2 warp = fnlProgressiveDomainWarp(vec2(uv.x * 3.6, uPhase), uPhase * 7.31, time);
        float sideEnvelope = sin(uv.x * 3.14159265);
        float travelingFold = sin(uv.x * 17.0 + time * 0.85 + uPhase);
        vec3 transformed = position;
        transformed.x += warp.x * uWaveAmplitude * .42 * sideEnvelope;
        transformed.y += (warp.y * .61 + travelingFold * .19) * uWaveAmplitude * sideEnvelope;
        // Carry the western return fold down toward the ice horizon. Keep
        // the foot darkening naturally where it passes behind islands.
        transformed.y -= (1.0 - smoothstep(.11,.54,uv.x)) * uProminence * 3.32;
        transformed.z += (warp.x * .86 + travelingFold * .42) * uWaveAmplitude * sideEnvelope;
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform vec3 uAccentColor;
      uniform vec3 uLowerEdgeColor;
      uniform float uOpacity;
      uniform float uDarkness;
      uniform float uTime;
      uniform float uPhase;
      uniform float uWaveSpeed;
      uniform float uProminence;
      varying vec2 vUv;
      flat varying float vFacetShade;
      varying float vVeilIndex;
      float rayHash(float cell) {
        float h = fract((cell + uPhase) * .1031);
        h *= h + 33.33;
        return fract(h * h * 2.0);
      }
      void main() {
        float time = uTime * uWaveSpeed;
        float u = vUv.x;
        float sideFade = smoothstep(0.0, 0.09, u) * (1.0 - smoothstep(0.90, 1.0, u));
        float curl = sin(u * 22.0 + uPhase * .63 + 1.5 * sin(u * 8.3 - time * .25));
        float fold = sin(u * 46.0 + curl * 1.9 + time * .33);
        float hem = .79 + .062 * curl + .023 * fold + .009 * sin(u * 117.0 + fold * 2.6 + time);
        float above = hem - vUv.y;
        float tailFade = smoothstep(-.038, .048, above);
        // Irregular groups of fine, magnetic-field-aligned beams. A ray's
        // width and height belong to its longitude, not to a noisy UV sheet.
        float packet = .5 + .5 * sin(u * 26.0 + 2.15 * sin(u * 10.0 + uPhase) - time * .48);
        float grainU = u + .009 * sin(u * 23.0 - time * .43) + .0023 * fold
          + above * (.012 * curl + .011 * sin(u * 16.0 + time * .29));
        float grid = grainU * 416.0 + time * .29;
        float cell = floor(grid);
        float seed = rayHash(cell);
        float center = .24 + .52 * seed;
        float width = .065 + .27 * pow(rayHash(cell + 83.0), 2.0);
        float aa = min(.48, fwidth(grid) * .45);
        float transverse = (fract(grid) - center) / (width + aa);
        float strand = exp(-transverse*transverse) * width / (width + aa);
        float fine = .5 + .5 * sin(grainU * 1900.0 + 2.4 * sin(grainU * 301.0));
        float individual = .18 + .82 * pow(rayHash(cell + 47.0), 1.47);
        float ribbons = .5 + .5 * sin(grainU * 113.0 + 2.5 * sin(grainU * 37.0 + uPhase));
        float rays = (.24 + .41 * ribbons + 1.49 * strand * individual) * (.74 + .26 * fine);
        float rayHeight = .31 + .28 * packet + .19 * ribbons + .16 * seed * individual;
        float reach = 1.0 - smoothstep(.045, rayHeight, max(above, 0.0));
        float rim = exp(-abs(above) * 35.0);
        float footGlow = exp(-abs(above) * 11.0);
        float centerWeight = 1.0 - smoothstep(0.0, 1.6, abs(vVeilIndex - 2.0));
        float opening = .38 + .62 * smoothstep(-.86, .74, sin(u * 12.0 + .72 * uPhase + .52 * curl));
        float core = rim * (.49 + .42 * packet);
        float column = tailFade * reach * (rays * (1.08 + .76 * packet) + .12);
        float glow = footGlow * .61;
        float light = (core + column + glow) * centerWeight + (glow + column * .42) * (1.0 - centerWeight) * .46;
        float edge = smoothstep(.005, .10, vUv.y) * (1.0 - smoothstep(.885, 1.0, vUv.y));
        float alpha = min(.93, uOpacity * sideFade * opening * uProminence * light) * edge;
        if (alpha < .0025) discard;
        float peak = smoothstep(.11, .57, above) * (.42 + .54 * packet);
        vec3 bodyColor = mix(uColor, uAccentColor, .06 + peak * .75);
        float highVeil = smoothstep(.18, .54, above + .08 * curl + .037 * ribbons);
        vec3 upperColor = mix(vec3(.33,.19,.88), vec3(.84,.18,.51), packet);
        bodyColor = mix(bodyColor,upperColor, highVeil*.80);
        float turningLight = smoothstep(.76, .995, .5 + .5 * sin(u * 22.0 + uPhase + .7 * curl));
        float lowerEdgeMix = smoothstep(.56, .805, vUv.y) * (.26 * footGlow + .74 * rim)
          * turningLight * .91;
        vec3 verticalColor = mix(bodyColor, uLowerEdgeColor, lowerEdgeMix);
        vec3 litHem = mix(verticalColor, vec3(.51, 1.0, .66), rim * .32 * (1.0 - turningLight));
        float luminance = clamp(.28 + .47 * rays * reach + .25 * rim, .28, 1.0);
        float colorEnergy = ${Fr.base.toFixed(2)}
          + luminance * ${Fr.textureContribution.toFixed(2)}
          + uDarkness * ${Fr.darknessContribution.toFixed(2)};
        gl_FragColor = vec4(litHem * colorEnergy * vFacetShade, alpha);
        #include <fog_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,fog:!0,side:qt,blending:Bn,toneMapped:!1})}function ap(e,t){const a=new Yt;a.name="fastnoise-domain-warp-aurora-engine";const n=t.visible?t.bands.slice(0,ra.maxCurtains).map((o,s)=>{const r=new Ue(ep(o),op(o,t));return r.name=`${t.hemisphere}-snaking-aurora-${s+1}`,r.position.set(o.x,o.height,o.depth),r.rotation.y=o.tilt,r.rotation.x=o.pitch,r.rotation.z=o.roll,r.renderOrder=-14,r.frustumCulled=!1,Object.assign(r.userData,{baseX:o.x,baseY:o.height,baseZ:o.depth,baseRotationX:o.pitch,baseRotationY:o.tilt,baseRotationZ:o.roll,baseOpacity:o.opacity,phase:o.phase,lowerEdgeColor:o.lowerEdgeColor,layer:o.layer,hemisphere:t.hemisphere,lateralDrift:o.lateralDrift,verticalDrift:o.verticalDrift,depthDrift:o.depthDrift,primaryPeriod:o.primaryPeriod,secondaryPeriod:o.secondaryPeriod,veilCount:ra.veilCount}),a.add(r),r}):[];return e.add(a),{root:a,curtains:n,plan:t,source:"fastnoise-lite-domain-warp-mit-adaptation"}}function np(e,t,a){if(!e)return;const n=a?0:Math.max(0,t);e.curtains.forEach((o,s)=>{const r=o.userData.phase,i=Math.sin(n/o.userData.primaryPeriod*Math.PI*2+r),c=Math.sin(n/o.userData.secondaryPeriod*Math.PI*2+r*.61+s*.37),l=Math.sin(n/(o.userData.primaryPeriod*.53)*Math.PI*2+r*1.29),u=i*.48+c*.33+l*.19;if(o.position.x=o.userData.baseX+(a?0:u*o.userData.lateralDrift),o.position.y=o.userData.baseY+(a?0:(c*.67+l*.33)*o.userData.verticalDrift),o.position.z=o.userData.baseZ+(a?0:(i*.48-c*.35+l*.17)*o.userData.depthDrift),o.rotation.y=o.userData.baseRotationY+(a?0:u*.018),o.rotation.x=o.userData.baseRotationX+(a?0:c*.021+l*.014),o.rotation.z=o.userData.baseRotationZ+(a?0:i*.018-c*.012),o.material instanceof ht){o.material.uniforms.uTime.value=n;const f=a?.94:.9+(u*.5+.5)*.1;o.material.uniforms.uOpacity.value=o.userData.baseOpacity*f}})}const Rt=Object.freeze({version:"ndcg-0.2-view-conditioned-native-color",sigmaRatios:Object.freeze([.012,.035,.075]),weights:Object.freeze([.65,.3,.05]),gain:.28,supportSigmas:3,taperStart:2.5,primaryPeriod:31,secondaryPeriod:47,luminanceKnee:.22,luminanceCeiling:.35});function sp(e){if(!Number.isFinite(e)||e<0||e>=Rt.supportSigmas)return 0;const t=Math.max(0,(e-Rt.taperStart)/.5),a=1-t*t*(3-2*t);return Math.exp(-.5*e*e)*a}function ip(e=.5){if(!Number.isFinite(e)||e<.25||e>.5)throw new RangeError("Invalid glow quadrature step");const t=[],a=Math.ceil(Rt.supportSigmas/e);let n=0;for(let o=-a;o<=a;o++)for(let s=-a;s<=a;s++){const r=sp(Math.hypot(s*e,o*e));r!==0&&(t.push({x:s*e,y:o*e,weight:r}),n+=r)}return Object.freeze(t.map(o=>Object.freeze({...o,weight:o.weight/n})))}const Xo=ip();function rp(e,t,a,n){if(n||!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(a))return 1;const o=Math.max(0,e);return 1+.02*Math.sin(o%Rt.primaryPeriod*Math.PI*2/Rt.primaryPeriod+t%(Math.PI*2))+.01*Math.sin(o%Rt.secondaryPeriod*Math.PI*2/Rt.secondaryPeriod+a%(Math.PI*2))}function cp(e,t,a,n){if(!Va(e)||!Va(t)||!Va(a)||!Va(n))return 0;const o=e*a*n/(2*t);return Number.isFinite(o)?o:0}function Cl(e,t,a){return(t.x-e.x)*(a.y-e.y)-(t.y-e.y)*(a.x-e.x)}const Va=e=>Number.isFinite(e)&&e>0,Tr=e=>Number.isFinite(e)&&e>=0,Rr=(e,t)=>e.x-t.x||e.y-t.y;function uf(){return{sorted:[],hull:[]}}function lp(e,t=uf()){if(e.length<3)return 0;const{sorted:a,hull:n}=t,o=e.length<=16;for(let l=0;l<e.length;l++){const u=e[l];if(!Number.isFinite(u.x)||!Number.isFinite(u.y))return 0;let f=l;if(o)for(;f>0&&Rr(u,a[f-1])<0;)a[f]=a[f-1],f--;a[f]=u}o||(a.length=e.length,a.sort(Rr));let s=0;for(let l=0;l<e.length;l++){const u=a[l];(s===0||Rr(u,a[s-1])!==0)&&(a[s++]=u)}if(s<3)return 0;let r=0;for(let l=0;l<s;l++){const u=a[l];for(;r>=2&&Cl(n[r-2],n[r-1],u)<=0;)r--;n[r++]=u}const i=r;for(let l=s-2;l>=0;l--){const u=a[l];for(;r>i&&Cl(n[r-2],n[r-1],u)<=0;)r--;n[r++]=u}let c=0;for(let l=1;l<r;l++){const u=n[l-1],f=n[l];c+=u.x*f.y-u.y*f.x}return Number.isFinite(c)?Math.abs(c)*.5:0}function up(e,t,a,n,o,s){if(!Va(e)||!Va(t)||!Va(s)||!Tr(a)||!Tr(n)||!Tr(o))return 0;const r=Math.max(a*n,a*o,n*o);if(!Number.isFinite(r)||r<=0)return 0;const i=s*Math.sqrt(t/r);return!Number.isFinite(i)||i<=0?0:Math.min(e,i)}const Dl=Object.freeze({frequencyHz:.24,amplitude:.1}),wi=Object.freeze({haloMeshesPerSubject:0,maxHaloMeshes:0,maxSourceTextureSize:2048,maxBufferPixels:8388608});function fp(e,t){return 1}function b0(e,t,a,n=1){if(!["ship","submarine","aircraft","creature"].includes(a))throw new RangeError("Unknown dream-emission kind");if(!["dawn","day","dusk","night"].includes(t))throw new RangeError("Unknown dream-emission time");if(!Number.isFinite(e))throw new RangeError("Invalid dream-emission seed");const o=ut(tt(e,a,"dream-emission")),s=t!=="day";return Object.freeze({kind:a,enabled:s,haloStrength:s?Rt.gain:0,primaryPeriod:Rt.primaryPeriod,secondaryPeriod:Rt.secondaryPeriod,primaryPhase:o()*Math.PI*2,secondaryPhase:o()*Math.PI*2})}function ff(e){return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0}function hp(e,t,a,n){const o=rp(t,e.primaryPhase,e.secondaryPhase,a),s=ff(n);if(a||!e.enabled||e.kind==="creature"||s===0||!Number.isFinite(t)||!Number.isFinite(e.primaryPhase)||!Number.isFinite(e.secondaryPhase))return o;const r=zh(Math.max(0,t),e.primaryPhase,Dl.frequencyHz);return o+r*Dl.amplitude*s}function Fl(e,t){const a=e.userData.dreamEmission;a&&(a.movementIntensity=a.profile.kind==="creature"?0:ff(t))}function Tl(e){let t=e;for(;t;){if(!t.visible||t.userData.dreamEmissionAuthorized===!1)return!1;t=t.parent}return!0}function dp(e,t){if(e===t.userData.ring||e===t.userData.wake||e.geometry instanceof en)return!0;let a=e;for(;a&&a!==t;){if(a.userData.dreamEmissionExcluded===!0||/(?:wake|reaction|dream-emission-aura|contact-marker)/i.test(a.name))return!0;a=a.parent}return!1}function M0(e,t){if(hf(e),!t.enabled||e.userData.dreamEmissionAuthorized===!1||![t.haloStrength,t.primaryPhase,t.secondaryPhase].every(Number.isFinite)||t.haloStrength<0||t.haloStrength>1)return;e.updateWorldMatrix(!0,!0);const a=e.matrixWorld.clone().invert(),n=new Ln,o=new yt,s=[];if(e.traverse(i=>{if(!(i instanceof Ue)||i instanceof Bt||i instanceof Kh||dp(i,e))return;const c=i.material;(c instanceof Ko||c instanceof wt)&&(i.morphTargetInfluences?.length||(s.push({mesh:i,material:c}),(!i.geometry.userData.fleetPart||!i.geometry.boundingBox)&&i.geometry.computeBoundingBox(),i.geometry.boundingBox&&(o.multiplyMatrices(a,i.matrixWorld),n.union(i.geometry.boundingBox.clone().applyMatrix4(o)))))}),!s.length||n.isEmpty())return;const r=n.clone();e.userData.dreamEmission={profile:t,parts:s,referenceBox:r,referenceSphere:r.getBoundingSphere(new Po),haloFactor:1,movementIntensity:0},e.userData.dreamEmissionHaloMeshes=0}function hf(e){e.userData.dreamEmission&&(delete e.userData.dreamEmission,delete e.userData.dreamEmissionHaloMeshes)}function pp(e,t,a){for(const n of e){const o=n.userData.dreamEmission;o&&(o.haloFactor=hp(o.profile,t,a,o.movementIntensity))}}const gn={maxGroups:6,maxIndividuals:48,maxBirds:24,maxPenguins:14,maxSeals:8,maxLargeAnimals:8},Rl={winter:1,spring:.55,summer:0,autumn:0},Qs={winter:0,spring:.45,summer:1,autumn:.7},El={winter:.08,spring:.82,summer:1,autumn:.52},Ll={winter:0,spring:.67,summer:1,autumn:.31},jl={winter:.43,spring:.89,summer:1,autumn:.64},Er={winter:.28,spring:.9,summer:1,autumn:.62},Il={winter:.32,spring:.82,summer:1,autumn:.74},xi={"pelagic-island-arc":{climate:"ocean",proximityToLand:"coastal",iceEdge:!1,candidates:[["dolphin",8],["shark",5],["turtle",5],["manta",5],["whale",4,Rl],["seabird",12]]},"western-tropical-passage":{climate:"ocean",proximityToLand:"coastal",iceEdge:!1,candidates:[["dolphin",8],["turtle",6],["shark",5],["whale",3,Rl],["seabird",12],["shorebird",7]]},"equatorial-convergence":{climate:"ocean",proximityToLand:"near-land",iceEdge:!1,candidates:[["dolphin",8],["turtle",5],["shark",4],["manta",6,{wet:1,dry:.72}],["seabird",10],["shorebird",9,{wet:.82,dry:1}]]},"temperate-strait":{climate:"ocean",proximityToLand:"near-land",iceEdge:!1,candidates:[["dolphin",8],["seal",4],["shark",4,{winter:.5,spring:.75}],["turtle",4,{winter:0,spring:.5,autumn:.75}],["seabird",11],["shorebird",8,{winter:.42,spring:.88,autumn:.78}]]},"boreal-ice-gate":{climate:"arctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["seal",8],["dolphin",7,{winter:0,spring:.5,autumn:.62}],["orca",5,{winter:.5,spring:.78}],["whale",4,Qs],["seabird",10,El],["shorebird",6,Ll]]},"polar-archipelago":{climate:"arctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["seal",8],["orca",6,{winter:0,spring:0,autumn:.48}],["whale",4,{...Qs,spring:0}],["seabird",11,El],["shorebird",5,Ll]]},"southern-ice-margin":{climate:"antarctic",proximityToLand:"offshore",iceEdge:!0,candidates:[["penguin",14,jl],["seal",8],["whale",5,Qs],["orca",6,Il],["seabird",13,Er]]},"austral-research-corridor":{climate:"antarctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["penguin",14,jl],["seal",8],["whale",4,Qs],["orca",5,Il],["seabird",12,Er],["shorebird",4,Er]]}},df={turtle:"sea turtles",manta:"manta rays",orca:"orcas",penguin:"penguins",seal:"seals",whale:"humpback whales",dolphin:"dolphins",shark:"sharks",seabird:"pelagic seabirds",shorebird:"coastal birds"},mp={turtle:"Sea turtle",manta:"Manta ray",orca:"Orca",whale:"Humpback",dolphin:"Dolphin",shark:"Shark",penguin:"Penguin",seal:"Seal",seabird:"Seabird",shorebird:"Shorebird"};function gp(e){return mp[e]}function bi(e,t,a){return Math.max(t,Math.min(a,Number.isFinite(e)?e:t))}function vp(e){return e==="antarctic"?xi["southern-ice-margin"]:e==="arctic"?xi["polar-archipelago"]:xi["pelagic-island-arc"]}function yp(e,t){if(e==="manta")return 0;const a=e==="seabird"||e==="shorebird";if(a&&t.storming)return 0;const n=a?{dawn:.86,day:1,dusk:.68,night:.1}:e==="penguin"?{dawn:.82,day:1,dusk:.76,night:.34}:{dawn:.9,day:1,dusk:.95,night:.72};let o=t.storming?e==="whale"||e==="dolphin"?.44:.24:1;t.precipitation!=="none"&&(o*=a?.38:.78),o*={clear:1,scattered:.96,broken:.82,overcast:a?.64:.88}[t.clouds],a?o*=1-bi((t.windSpeed-18)/32,0,.78):o*=1-bi((t.seaState-4)/7,0,.42),o*=.42+bi(t.visibility/11,0,1)*.58;const s=a||e==="penguin"?0:e==="shark"||e==="turtle"?.12:.36;return s+(1-s)*o*n[t.time]}function wp(e,t){return e==="seabird"||e==="shorebird"?t()<.56?"gliding":"circling":e==="penguin"?"commuting":e==="seal"?t()<.58?"commuting":"swimming":e==="whale"||e==="orca"||e==="turtle"?"surfacing":e==="shark"?"swimming":e==="dolphin"&&t()<.68?"porpoising":"swimming"}const xp={seabird:[.166,.064,1.56,.82],shorebird:[.205,.078,1.14,.64],whale:[.105,.029,1.34,.63],orca:[.147,.047,1.22,.51],shark:[.142,.038,1.03,.52],dolphin:[.134,.026,1.14,.47],seal:[.163,.06,.63,.29],penguin:[.199,.057,.49,.19],turtle:[.103,.043,.66,.24],manta:[.119,.039,.92,.36]},bp={turtle:[30,50],penguin:[40,100],seal:[65,155],manta:[36,105],shark:[65,190],dolphin:[42,105],whale:[75,205],orca:[50,165]};function Mp(e,t,a,n,o){const s=ut(tt(e,t,"members")),r=tt(e,t,"group-route"),i=ut(r),c=t==="seabird"||t==="shorebird",l=o+(i()-.5)*.25,f=(t==="turtle"||t==="seal"||t==="penguin"||t==="shorebird"?7:9.5)+i()*3,h=Math.cos(l)*f,g=c?5.5+i()*5:.08,m=Math.sin(l)*f,x=i()*Math.PI*2,p=t==="turtle"?.32:t==="shark"?.26:t==="manta"?.28:0,[w,M,v,z]=xp[t],y=w+i()*M,d=v+i()*z,S=.72+i()*.14,b=Xa[t][1]*vo,k=b*(c?1.16:t==="turtle"?1.92:t==="manta"?1.51:1.33),C=(c?Math.ceil((a-1)/2):(Math.min(3,a)-1)/2)*k,A=Math.max(d,C*1.35/(S*S)),F=i()<.5?-1:1,[P,E]=c?[0,0]:bp[t],D=(P+i()*(E-P))*vo,T=ut(tt(e,t,"resting-waypoints")),L=t==="penguin"&&n>1?Math.min(n-1,Math.max(1,Math.floor(n*.28))):0,j=new Set(Array.from({length:L?n:0},(N,O)=>({index:O,order:T()})).sort((N,O)=>N.order-O.order).slice(0,L).map(({index:N})=>N));let _=0;return Array.from({length:a},(N,O)=>{const $=Math.ceil(O/2),W=O===0?0:O%2?-1:1,V=-(c?$*1.04:Math.floor(O/3)*1.62)*b,G=(c?W*$:O%3-(Math.min(a,3)-1)/2)*k;return{id:`${t}-${O}`,memberIndex:O,groupSize:a,groupSeed:r,drillIndex:j.has(O)?-1:_++,drillCount:a-L,groupX:h,groupY:g,groupZ:m,routePhase:x-F*O*p,formationX:V,formationZ:G,x:h+V,y:g,z:m+G,depth:D+(s()-.5)*(c?0:.36*b),scale:g0(t,s()),heading:l,phase:x+O*.38+s()*.15,speed:y,radius:A,routeEccentricity:S,routeDirection:F,restingPose:j.has(O)}})}function kp(e){const t=xi[e.regionId],a=t?.climate===e.climate?t:vp(e.climate),n=ut(tt(e.seed,e.regionId,"wildlife-grounds"))()*Math.PI*2,o=[];let s=gn.maxIndividuals;a.candidates.forEach(([u,f,h],g)=>{if(s<=0||o.length>=gn.maxGroups)return;const m=u==="seabird"||u==="shorebird",x=u==="shorebird"&&a.proximityToLand==="coastal"?.62:1,p=h?.[e.season]??1,w=u==="penguin"?gn.maxPenguins:u==="seal"?gn.maxSeals:m?gn.maxBirds:gn.maxLargeAnimals,M=ut(tt(e.seed,e.regionId,u,"wildlife-plan")),v=M(),z=u==="turtle"||u==="shark"||u==="manta"?.74+M()*.26:1,y=Math.min(f,w)*bi(p*x*z,0,1),d=Math.min(s,Math.floor(y*yp(u,e)+v)),S=m?d:Math.min(s,Math.floor(y+v));if(!S)return;const b=e.storming||e.time==="night",k=u==="seal"&&(!a.iceEdge||b)||u==="dolphin"&&e.storming?"swimming":wp(u,M),C=n+g*Math.PI*2/a.candidates.length;o.push({id:`${u}-${g}`,kind:u,label:df[u],behavior:k,count:S,surfaceCount:d,members:Mp(e.seed,u,S,d,C)}),s-=S});const r=o.reduce((u,f)=>u+f.count,0),i=o.map(u=>`${u.count} ${u.label}`).join(", "),c=`${a.proximityToLand.replace("-"," ")}${a.iceEdge?" at an ice edge":""}`,l=r?`Across all views, the area supports ${r} animals (${i}). Their presence fits the accepted region, ${e.season} season, ${e.time}, weather, sea state, visibility, and ${c}. Wildlife is non-tactical scenery. It never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`:`No recognizable wildlife is visible in this view because the accepted region, ${e.season} season, ${e.time}, weather, sea state, visibility, and ${c} do not support a credible sighting. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`;return{seed:e.seed,regionId:e.regionId,proximityToLand:a.proximityToLand,iceEdge:a.iceEdge,groups:o,individualCount:r,description:l}}function Y0(e,t){if(t==="stars")return[];const a=[],n=t==="subsurface";for(const o of e.groups){const s=o.kind==="seabird"||o.kind==="shorebird",r=n?o.count:o.surfaceCount;if(!r||n&&(s||o.behavior==="resting"))continue;const i=o.kind==="penguin"&&n&&e.iceEdge,c=e.iceEdge&&(o.kind==="penguin"||o.kind==="seal")&&(o.behavior==="commuting"||o.behavior==="resting"),l=n?"subsurface":s?"air":c?"ice":"surface";for(let u=0;u<r;u++){const f=o.members[u];if(i&&f.restingPose)continue;const h=f.restingPose&&l==="ice",g=i?o.members[f.drillIndex??f.memberIndex]:f;a.push({...f,memberIndex:g.memberIndex,groupSize:i?f.drillCount??r:r,drillCount:(f.drillCount??o.count)-(o.count-r),formationX:g.formationX,formationZ:g.formationZ,x:g.x,z:g.z,restingPose:h,groupId:o.id,kind:o.kind,label:o.label,medium:l,behavior:n?"swimming":h?"resting":o.behavior})}}return a}function Sp(e,t){const a=Y0(e,t),n=new Map;a.forEach(r=>n.set(r.kind,(n.get(r.kind)??0)+1));const o=[...n.entries()].map(([r,i])=>`${i} ${df[r]}`).join(", "),s=`${e.proximityToLand.replace("-"," ")}${e.iceEdge?" at an ice edge":""}`;return a.length?`${a.length} environmental wildlife forms are visible in the ${t} view: ${o}. The sighting fits the accepted region and ${s}. Wildlife is non-tactical scenery: it never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`:`No recognizable wildlife is visible in the ${t} view. The scenario's validated ecological context remains ${s}. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`}function _l(e){return e.kind==="fish"?"The fish tilts into a playful bank, flashing its fins.":e.kind==="ray"?"The ray banks in greeting on a broad sweep of its wings.":e.kind==="manta"?"The manta ray dips one wing and banks through a long, sweeping glide.":e.kind==="turtle"?"The sea turtle raises its head and paddles forward with a pair of broad strokes.":e.kind==="orca"?e.medium==="surface"?"The orca rolls onto one flank, then slips under the waves.":"The orca banks past on a powerful sweep of its tail.":e.kind==="penguin"?e.restingPose&&e.medium==="ice"?"The resting penguin braces with its flippers, pushes itself upright, confusedly scratches its head with one flipper, then settles happily back down at its waypoint.":e.medium==="subsurface"?"The penguin darts through the water, loops back, and seems delighted by the attention.":"The penguin gives a bright little hop and flutters its flippers on the ice.":e.kind==="seal"?e.medium==="ice"?"The seal lifts a flipper, wiggles happily, and settles back onto the ice.":e.medium==="subsurface"?"The seal rolls through the water and loops back with an easy flick of its flippers.":"The seal bobs above the waves and answers with a cheerful little splash.":e.kind==="whale"?e.medium==="subsurface"?"The whale rolls gently through the water, its tail sweeping a broad, calm arc.":"The whale rises into a slow, joyful roll and leaves a low faceted splash among the waves.":e.kind==="dolphin"?e.medium==="subsurface"?"The dolphin darts ahead, turns neatly, and loops back through a trail of bubbles.":"The dolphin arcs playfully over the next wave and slips back into the water.":e.kind==="shark"?e.medium==="subsurface"?"The shark sweeps into a smooth turn, flicks its tail, and cruises back through the blue.":"The shark lifts its dorsal fin through the next wave, gives a lively tail flick, and slips safely below the surface again.":e.kind==="shorebird"?"The coastal bird gives an eager wing flutter and hops into a small sea breeze.":"The seabird banks toward the breeze, flutters brightly, and settles back into its glide."}const zp={Fusilier:{depth:.136,eye:.029,fork:.17,dorsal:1,back:2643370,flank:5229543,line:16767827,fin:16762191},"Bigeye scad":{depth:.117,eye:.044,fork:.18,dorsal:2,back:2316150,flank:8244153,line:16768900,fin:7322534},Mackerel:{depth:.094,eye:.021,fork:.17,dorsal:2,back:1669499,flank:6803148,line:3626100,fin:4482686},"Arctic cod":{depth:.112,eye:.031,fork:.11,dorsal:3,back:6378849,flank:11973804,line:16771019,fin:8421267},Lanternfish:{depth:.116,eye:.049,fork:.12,dorsal:1,back:2699604,flank:5467041,line:10208228,fin:7969995},Silverfish:{depth:.091,eye:.029,fork:.13,dorsal:2,back:5334153,flank:10079194,line:16121855,fin:9022154},Trevally:{depth:.17,eye:.025,fork:.2,dorsal:2,back:2709873,flank:7911353,line:14542782,fin:14197842},Tuna:{depth:.136,eye:.022,fork:.21,dorsal:2,back:1652597,flank:4423102,line:11719917,fin:15252057},"Sea bass":{depth:.126,eye:.024,fork:.13,dorsal:2,back:4154996,flank:7646127,line:14017988,fin:6784652},Cod:{depth:.131,eye:.023,fork:.085,dorsal:3,back:7888199,flank:11769453,line:16772543,fin:12161894},Toothfish:{depth:.127,eye:.028,fork:.08,dorsal:2,back:3618891,flank:7828615,line:11775405,fin:6250356},Icefish:{depth:.109,eye:.033,fork:.1,dorsal:2,back:7042176,flank:11586258,line:13952984,fin:11122124}};function Ap(e,t){const a=e&&zp[e];if(t||!a)return{...Cd(t),hinge:t?.13:.075,detail:0};const{depth:n,eye:o,fork:s,back:r,flank:i,line:c,fin:l,dorsal:u}=a,f=ss(),h=ss(),g=ss(),m=ss(),x=.036+.34*n,p=e==="Tuna"||e==="Mackerel",w=e==="Icefish"||e==="Toothfish";f.profile([[-.39,0,n*.18,x*.23],[-.26,0,n*.44,x*.48],[-.12,.003,n*.76,x*.78],[.049,.004,n,x],[.17,.003,n,x],[.28,0,n*.84,x*.83],[.364,-.009,n*(w?.43:.56),x*.55],[.436,w?.003:-.014,n*.11,x*.18]],(b,k)=>k>.73?r:k>.33?i:k>-.1&&b<.25?c:k<-.72?e==="Lanternfish"?7046563:16774110:12116459,12);for(const b of[-1,1])h.skin("y",[[0,-.045,0,.075,.016],[s*.44*b,-.111,0,s<.12?.096:.063,.012],[s*b,-.239,0,.017,.005]],(k,C)=>Math.abs(k)>=s?13757931:C<-.45?r:l,6);g.skin("z",[[0,.075,-.013,.057,.018],[.041,.023,-.028,.064,.016],[.105,p?-.151:-.09,-.074,.009,.006]],(b,k)=>k>.6?c:l,6);function M(b,k,C,A,F,P=f){P.skin("y",[[k,b,0,C,.011],[k+A,b-C*.55,0,C*.19,.003]],(E,D)=>D<0?F:l,5)}M(.065,n*.77,u>1?.083:.157,n*.75,r),u>1&&M(-.099,n*.58,.072,n*.53,r),u>2&&M(-.241,n*.38,.072,n*.43,r),M(-.132,-n*.53,.082,-n*.55,12771035);for(const b of[-1,1])m.eye(.277,.023,x*.78*b,o,b);if(p)for(let b=0;b<5;b++)for(const k of[-1,1])M(-.18-b*.035,k*n*(.54-b*.079),.017,k*.024,l,m);const v=g.geometry(),z=v.clone().scale(1,1,-1),y=z.getIndex().array;for(let b=0;b<y.length;b+=3)[y[b],y[b+1]]=[y[b+1],y[b]];const d=m.geometry(),S={body:ju([f.geometry(),d]),tail:h.geometry(),fin:v,right:z};for(const b of Object.values(S))b.userData.fleetPart=!0;return{...S,hinge:x*.72,detail:d.index.count}}function Pp(e,t){const a=t==="Mackerel"?1:t==="Lanternfish"?2:t==="Cod"||t==="Arctic cod"?3:e.detail?4:0;function n(s,r,i,c){const l=new Qe(new Float32Array(s.attributes.position.count*3),3);for(let u=0;u<l.count;u++)l.setXYZ(u,r,i,c);return s.setAttribute("swimJoint",l),s}const o=ju([n(e.tail,-.36,0,0),n(e.fin,0,e.hinge,0),n(e.right,0,-e.hinge,0),n(e.body,0,0,a)]);return e.detail&&(o.userData.distanceCount=o.index.count-e.detail),o}function Cp(e){const t=e.onBeforeCompile;e.customProgramCacheKey=()=>"swimming-wildlife-gouache",e.onBeforeCompile=(a,n)=>{t.call(e,a,n),a.vertexShader=a.vertexShader.replace("#include <common>",`
        #include <common>
        attribute vec3 swimJoint;
        attribute vec3 finAngles;
        attribute vec2 tailAngles;
        varying float finish;
        mat2 swimRotation(float a) {
          float c = cos(a), s = sin(a);
          return mat2(c, s, -s, c);
        }`).replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        finish = swimJoint.z;
        vec3 posed = position;
        if (swimJoint.x < 0.) {
          mat2 lift = swimRotation(tailAngles.y);
          mat2 swing = swimRotation(-tailAngles.x);
          objectNormal.xy = lift * objectNormal.xy;
          objectNormal.xz = swing * objectNormal.xz;
          posed.xy = lift * posed.xy;
          posed.xz = swing * posed.xz;
          posed.x += swimJoint.x;
        } else if (swimJoint.y != 0.) {
          mat2 feather = swimRotation(finAngles.z);
          mat2 flap = swimRotation(sign(swimJoint.y) * finAngles.x + finAngles.y);
          objectNormal.xy = feather * objectNormal.xy;
          objectNormal.yz = flap * objectNormal.yz;
          posed.xy = feather * posed.xy;
          posed.yz = flap * posed.yz;
          posed.z += swimJoint.y;
        }
        // The rear of the trunk follows the beat up to the tail joint.
        // Use the same deformation on both sides of the joint.
        if (posed.x < -.1 && swimJoint.y == 0.) {
          mat2 bend = swimRotation(-.21 * smoothstep(.1, .36, -posed.x) * tailAngles.x);
          posed.xz = bend * (posed.xz + vec2(.1,0.)) - vec2(.1,0.);
          objectNormal.xz = bend * objectNormal.xz;
        }`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed = posed;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
 varying float finish;`).replace("#include <opaque_fragment>",`
        if (finish > .5) {
          // Silver flanks carry the overhead light even at a distance.
          outgoingLight += (.18 + .82 * day) * (1. - detail) * abs(plane.z) * vec3(.17,.24,.3);
          if (detail > 0. && brushPoint.x > .13) {
            vec2 q = brushPoint.xy;
            float cheek = abs(q.x - .164 - 4.2 * q.y * q.y);
            float cover = (1.-smoothstep(.001,.005,cheek)) * (1.-smoothstep(.027,.08,abs(q.y)));
            float lip = (1.-smoothstep(.001,.005,abs(q.y+.012+.088*(q.x-.436)))) * smoothstep(.355,.402,q.x);
            outgoingLight *= 1.-detail*(.39*cover + .61*lip);
          }
        }
        if (detail > 0. && finish > .5 && finish < 3.5 && brushPoint.x > -.29 && brushPoint.x < .20) {
          vec2 p = brushPoint.xy;
          if (finish < 1.5) {
            float bar = sin(p.x*264. + sin(p.y*96.)*1.3);
            outgoingLight *= 1.-.69*smoothstep(.44,.8,bar)*smoothstep(.016,.04,p.y)*smoothstep(.01,.027,abs(brushPoint.z))*detail;
          } else if (finish < 2.5) {
            vec2 pore = vec2(fract(p.x*25.)-.5, (p.y+.078+.33*p.x*p.x)*25.);
            float glimmer = 1.-smoothstep(.10,.22,length(pore));
            outgoingLight += vec3(.20,.94,1.30)*glimmer*detail;
          } else {
            vec2 grid = p*vec2(49.,74.);
            float spot = brushDab(floor(grid));
            float mark = 1.-smoothstep(.2,.48,length(fract(grid)-.5));
            outgoingLight *= 1.-.42*mark*smoothstep(.67,.84,spot)*smoothstep(-.02,.04,p.y)*detail;
          }
        }
        #include <opaque_fragment>`)}}function Dp(e,t,a,n,o,s){const r=new ft;for(const[f,h]of Object.entries(t.attributes))r.setAttribute(f,h);r.setIndex(t.index);const i=new Iu(new Float32Array(n*5),5).setUsage(ot);r.setAttribute("finAngles",new Ha(i,3,0)),r.setAttribute("tailAngles",new Ha(i,2,3));const c=new Bt(r,a,n);c.name=o,c.instanceMatrix.setUsage(ot),c.matrixAutoUpdate=!1;const l=new Po(new J(0,-4,0),s?0:15);c.boundingSphere=l;const u={mesh:c,bounds:l,angles:i,school:s,longest:0,next:0,updated:NaN};if(s&&t.userData.distanceCount){const f=new J,h=new At;c.onBeforeRender=(g,m,x)=>{const p=-f.copy(l.center).applyMatrix4(x.matrixWorldInverse).z-l.radius,w=.5*g.getDrawingBufferSize(h).y*x.projectionMatrix.elements[5];r.setDrawRange(0,p*8>u.longest*w?t.userData.distanceCount:1/0)}}return e.add(c),u}const k0=32,Fn=Math.PI*2;function Js(e,t,a){return e<=t||e>=a?0:Math.sin((e-t)/(a-t)*Math.PI)**2}function ei(e,t,a){return e<=t||e>=a?0:Math.PI/(a-t)*Math.sin((e-t)/(a-t)*Fn)}function Lr(e,t,a){const n=Math.max(0,Math.min(1,(e-t)/(a-t)));return(a-t)*(n/2-Math.sin(Fn*n)/(Fn*2))}function pf(e){const t=e.schoolSize===void 0,a=Math.max(1,Math.min(48,Math.floor(e.schoolSize??10))),n=Math.max(0,Math.min(t?48:384,Math.floor(e.schoolCount))),o=Math.max(0,Math.min(t?8:16,Math.floor(e.solitaryCount)));return{schoolCount:n,solitaryCount:o,size:a,groups:Math.ceil(n/a)}}function mf(e){const{schoolCount:t,solitaryCount:a,groups:n,size:o}=pf(e),s=e.schoolSize===void 0||!!e.rayLabel;return Array.from({length:t+a},(r,i)=>{const c=i<t,l=i-t,u=c?Math.floor(i/o):n+l,f=c?i%o:0;return{groupId:c?`fish-school-${u}`:`foraging-individual-${l}`,memberIndex:f,routeIndex:u,school:c,kind:!c&&s&&l%3===0?"ray":"fish",medium:"subsurface"}})}function Fp(){return{time:NaN,clock:0,travel:0,headingRate:0,cosine:0,sine:0,x:0,z:0,dx:0,dz:0,spread:0,spreadRate:0,regroupRate:0,forageRate:0,turnRate:0,surgeRate:0,regroup:0,forage:0,turn:0,surge:0,phase:"cruise"}}function Tp(e,t,a){const n=new Ue(t.body,a);n.name="sea-life-body",e.add(n);const o=new Yt;o.name="sea-life-tail-joint",o.position.x=-.36;const s=new Ue(t.tail,a);o.add(s);const r=new Yt,i=new Yt;r.name="sea-life-left-fin-joint",i.name="sea-life-right-fin-joint",r.position.z=t.hinge,i.position.z=-r.position.z,r.add(new Ue(t.fin,a));const c=new Ue(t.right,a);return i.add(c),e.add(o,r,i),n.matrixAutoUpdate=s.matrixAutoUpdate=r.children[0].matrixAutoUpdate=c.matrixAutoUpdate=!1,{tail:o,leftFin:r,rightFin:i}}function Rp(e,t,a,n){return t?g0("ray",n):a&&e.fishLength?e.fishLength*(.85+.3*n)*vo/Xa.fish[2]:!a&&e.solitaryLabel==="Icefish"?(.45+.2*n)*vo/Xa.solitary[2]:!a&&e.solitaryLabel==="Sea bass"?(.6+.25*n)*vo/Xa.solitary[2]:g0(a?"fish":"solitary",n)}const S0=[[.355,-.015,.033],[.68,.077,-.103],[1.45,-.17,.21],[3.78,.51,-.63],[7.2,-.29,-.26],[9.5,1.5,.88],[11.6,-2.3,-.73],[14.5,.83,1.2],[16.8,-3.3,.56],[18.1,3.21,-.19]];function Ep(e,t,a,n){const o=ut(t),s=[],r=new Ko({color:new _e(a).lerp(new _e(16777215),.81),vertexColors:!0});Dd(r),n&&Cp(r);const i=[],{groups:c,solitaryCount:l,schoolCount:u,size:f}=pf(e),h=e.schoolSize===void 0,g=e.light==="night"?1:e.light==="dawn"||e.light==="dusk"?.5:0,m=e.key==="polar-trench"||e.key==="pelagic-deep";for(let z=0;z<c+l;z++){const y=z<c,S=(z-c)/Math.max(1,l)*Fn+.4,[b,k,C]=S0[z%S0.length],A=y?h?.55+o()*.16:.077+.024*z+o()*.024:.68+o()*.24,F=h?y?.139:.136:y?(.011+o()*.007)/A:.076,P=!h&&m&&z>=3?(1-g)*(e.fishLabel==="Lanternfish"?3.2:1.25):0,E=y?h?-2.1-z*.52:-2.5-b*.12+C-P:-2.8-o()*1.3-P;i.push({frame:Fp(),anchorSlot:y&&z<3&&!h?z:-1,depthFloor:(e.seabedY??-12)+1.1,x:y?h?z%2===0?-4.2:4.2:9.5-.671*b+.741*k:Math.cos(S)*10,y:Math.max((e.seabedY??-12)+1.1,E),z:y?h?(Math.floor(z/2)-.5)*7:10.5-.741*b-.671*k:Math.sin(S)*10,radius:A,eccentricity:h?.58+o()*.2:(z<2?.86:.67)+o()*.12,speed:F,clockOffset:o()*k0,headingOffset:o()*Fn,dive:h?.32:y?.019+A*.061:.103,waveHeight:h||!y?.012:.004,scullHeight:h||!y?.003:.0011})}const x=mf(e),p=new Map,w=new Map,M=new Map,v=x.reduce((z,y)=>z+ +(y.kind==="ray"),0);for(const{kind:z,school:y,memberIndex:d,routeIndex:S,groupId:b}of x){const k=i[S],C=z==="ray",A=Rp(e,C,y,o()),F=new Yt;F.name=C?"environmental-sea-ray":"environmental-school-fish",F.scale.setScalar(A);const P=C?e.rayLabel:y?e.fishLabel:e.solitaryLabel,E=P||z,D=p.get(E)??Ap(P,C);p.set(E,D);let T;if(n){const te=y?b:z;let oe=M.get(te);if(!oe){const le=w.get(E)??Pp(D,P);w.set(E,le);const R=y?Math.min(f,u-S*f):C?v:l-v;oe=Dp(n,le,r,R,te,y),M.set(te,oe)}T={draw:oe,index:oe.next++}}else T=Tp(F,D,r);const L=S%3,j=h?3:L===1?4:6,_=Math.floor(d/j),N=d%j-(j-1)/2,O=_/Math.max(1,Math.ceil(f/j)-1),$=L===0?.54+.6*Math.sin(O*Math.PI):L===1?.89:.65+.68*O,W=(e.fishLength??.27)*vo,V=((Math.ceil(f/j)-1)*.5-_)*2.87-(L===1?Math.abs(N):0)-(h?0:o()*.71),G=h?0:(N+_%2*.38+(o()-.5)*.29)*2.5*$,Y=h?0:(o()-.5)*(L===1?3:5)+.73*Math.sin(_),re={route:k,rig:T,row:_,offsetX:y?h?-_*.021:V*W:0,offsetZ:y?h?N*.015:G*W:0,offsetY:y&&!h?Y*W:0,phase:o()*Fn,lastTime:NaN,lastGreeting:NaN};if("draw"in T&&y){T.draw.longest=Math.max(T.draw.longest,A*Xa.fish[2]);const te=T.draw.bounds;te.radius=Math.max(te.radius,Math.hypot(re.offsetX,re.offsetZ)+Math.abs(re.offsetY)+.065)}F.userData.seaLife=re,F.userData.wildlifeTime=r.userData.wildlifeTime,F.userData.environmentalWildlife=!0,F.userData.groupId=b,F.userData.memberId=`${b}-${d}`,F.userData.memberIndex=d,F.userData.kind=z,F.userData.species=P,F.userData.medium="subsurface",F.userData.reactionStartedAt=Number.NEGATIVE_INFINITY,F.userData.schoolMember=y,F.userData.baseX=k.x,F.userData.baseY=k.y,F.userData.baseZ=k.z,F.userData.radius=k.radius+Math.hypot(re.offsetX,re.offsetZ),s.push(F)}return s.length===0&&r.dispose(),H0(s,0,!0),s}function Lp(e,t,a){const n=a.x-t.x,o=a.y-t.y,s=a.z-t.z,r=Math.hypot(n,s),i=Math.hypot(r,o);if(!e.length||!(r>1e-5)||!Number.isFinite(i))return;const c=-s/r,l=n/r,u=ke.clamp(i/9,.77,1.48),f=e[0].userData,h=f.motionState==="active-pose-frozen",g=f.seaLife.lastTime;let m=!1;for(const x of e){const p=x.userData.seaLife,{route:w,rig:M}=p;if(w.anchorSlot<0)continue;const[v,z,y]=S0[w.anchorSlot],d=z*u;w.x=t.x+n*v/i+c*d,w.z=t.z+s*v/i+l*d,w.y=ke.clamp(t.y+o*v/i+y,w.depthFloor,-1.26),w.frame.time=NaN,x.userData.baseX=w.x,x.userData.baseY=w.y,x.userData.baseZ=w.z,p.lastTime=NaN,"draw"in M&&(M.draw.updated=NaN),m=!0}if(m){for(const x of e)x.userData.seaLife.route.anchorSlot=-1;H0(e,g,h)}}function jp(e,t,a){const n=e.frame;if(n.time===t)return n;const o=t+e.clockOffset,s=o%k0,r=Math.floor(o/k0),i=Js(s,19,25),c=Js(s,25,32),l=Js(s,14,19),u=Js(s,1,13),f=a?1.38:2.44,h=o*f,g=ei(s,1,13),m=u*Math.sin(h)*(.48/f),x=.48*(u*Math.cos(h)+g*Math.sin(h)/f),p=r*35.7+s+2.1*Lr(s,14,19)+.3*Lr(s,19,25)-.7*Lr(s,25,32)+m,w=e.headingOffset+e.speed*p,M=-Math.sin(w),v=Math.cos(w)*e.eccentricity,z=1/Math.sqrt(M*M+v*v),y=M*z,d=-v*z,S=1-i*.4,b=ei(s,19,25),k=e.speed*(1+2.1*l+.3*i-.7*c+x),C=-e.eccentricity*k/(M*M+v*v);return n.time=t,n.clock=o,n.travel=p,n.headingRate=C,n.cosine=y,n.sine=d,n.x=e.x+Math.cos(w)*e.radius,n.z=e.z+Math.sin(w)*e.radius*e.eccentricity,n.dx=M*e.radius*k,n.dz=v*e.radius*k,n.spread=S,n.spreadRate=-.4*b,n.regroupRate=b,n.forageRate=ei(s,25,32),n.turnRate=ei(s,14,19),n.surgeRate=g,n.regroup=i,n.forage=c,n.turn=l,n.surge=u,n.phase=s<14?"cruise":s<19?"turn":s<25?"regroup":"forage",n}function H0(e,t,a){const n=a||!Number.isFinite(t)?0:Math.max(0,t);for(let o=0;o<e.length;o++){const s=e[o],r=s.userData.seaLife,{route:i,rig:c}=r,l=(t-s.userData.reactionStartedAt)/1.8,u=l>=0&&l<=1?a?1:Math.sin(l*Math.PI):0;if(s.userData.motionState=a?"active-pose-frozen":"coordinated-route-active",r.lastTime===n&&r.lastGreeting===u)continue;const f=s.userData.kind==="ray";s.userData.wildlifeTime.value=n;const h=jp(i,n,f),{clock:g,travel:m,headingRate:x,cosine:p,sine:w,spread:M,spreadRate:v,turn:z,regroup:y,forage:d,surge:S}=h,b=p*r.offsetX+w*r.offsetZ*M,k=-w*r.offsetX+p*r.offsetZ*M,C=h.dx+x*k+w*r.offsetZ*v,A=h.dz-x*b+p*r.offsetZ*v,F=g*1.44-r.row*.78,P=n*1.64+r.phase,E=f?.031:i.waveHeight,D=f?.011:i.scullHeight,T=E*S*Math.sin(F)+.48*r.offsetZ*z,L=D*(1.2-y-d);s.position.set(h.x+b,i.y-d*i.dive+r.offsetY*M+Math.sin(P)*L+T,h.z+k);const j=-i.dive*h.forageRate+r.offsetY*v+1.64*Math.cos(P)*L-D*(h.regroupRate+h.forageRate)*Math.sin(P)+E*(h.surgeRate*Math.sin(F)+1.44*S*Math.cos(F))+.48*r.offsetZ*h.turnRate,_=Math.atan2(j,Math.sqrt(C*C+A*A)),N=n*(f?1.31:5.18)+m*(f?1.04:3.1)+r.phase+.47*Math.sin(P),O=Math.sin(N),$=Math.sin(N-.93),W=$*(f?.23:.51+.18*z+.16*Math.cos(P)),V=f?$*.15:.028*O,G=.094*Math.cos(P),Y=O*(f?.63:.27)+u*.26,re=$*(f?.28:.14),te=u*.52+Math.atan(x*.56)+(f?.31:.12)*Math.sin(P)+.05*$;if(s.rotation.set(te,Math.atan2(-A,C),_,"YZX"),s.userData.behaviorPhase=h.phase,"draw"in c){const{draw:oe,index:le}=c;s.updateMatrix(),oe.mesh.setMatrixAt(le,s.matrix);const R=oe.angles.array,B=le*5;R[B]=Y,R[B+1]=G,R[B+2]=re,R[B+3]=W,R[B+4]=V,(oe.updated!==n||r.lastTime===n)&&(oe.updated=n,oe.angles.needsUpdate=!0,oe.mesh.instanceMatrix.needsUpdate=!0,oe.school&&oe.bounds.center.set(h.x,i.y-d*i.dive,h.z))}else c.tail.rotation.set(0,W,V),c.leftFin.rotation.set(Y+G,0,re),c.rightFin.rotation.set(-Y+G,0,re);r.lastTime=n,r.lastGreeting=u}}const oo=56,Oo=32,Ua=32,z0=32,vs=new Float32Array(z0**3);let Wa=2246822507;for(let e=0;e<vs.length;e++)Wa^=Wa<<13,Wa^=Wa>>>17,Wa^=Wa<<5,vs[e]=(Wa>>>0)/4294967296;function ti(e,t,a){const n=Math.floor(e),o=Math.floor(t),s=Math.floor(a),r=h=>h*h*(3-2*h),i=r(e-n),c=r(t-o),l=r(a-s),u=(h,g)=>{const m=((s+g&31)*z0+(o+h&31))*z0,x=vs[m+(n&31)];return x+(vs[m+(n+1&31)]-x)*i};return(u(0,0)*(1-c)+u(1,0)*c)*(1-l)+(u(0,1)*(1-c)+u(1,1)*c)*l}const oi=e=>Math.max(0,Math.min(1,e)),Qn=new Map;function Ip(e,t,a){const n=[t,e.shapeSeed,...a.toArray().map(w=>w.toFixed(4))].join("/"),o=Qn.get(n);if(o)return o;const s=e.shapeSeed%104729/104729*Math.PI*2,r=s*2.14,i=t==="stratus"||t==="nimbostratus",c=t==="cumulonimbus",l=Math.sin(s)<0?-1:1,u=w=>vs[e.shapeSeed+Math.imul(w,2731)&32767],f=Array.from({length:8+Math.floor(u(1)*7)},(w,M)=>{const v=M*6+13,z=M===0?-.13+.25*Math.sin(s):u(v)*1.56-.78,y=Math.max(.16,1-Math.abs(z+.16)*.89);return{u:z,z:M===0?-.08:u(v+1)*1.09-.53,radius:M===0?.31:.12+u(v+2)*.24,spread:M===0?.44:.22+.35*u(v+3),height:(M===0?.8:.21+u(v+4)*.71)*y*(c?1.29:i?.39:1)}}),h=(c?.96:.75)*(.73+.27*u(9)),g=new Float32Array(oo*Oo*Ua);for(let w=1;w<Ua-1;w++){const M=2*(w+.5)/Ua-1;for(let v=1;v<oo-1;v++){const z=2*(v+.5)/oo-1,y=z*l,d=M-.09*Math.sin(y*4+s),S=1-(z/.97)**2-(d/.88)**2;if(S<-.22)continue;const b=Math.sqrt(Math.max(0,S)),k=oi((y+.38)*1.06),C=-.207-b*.055+k*.045+.027*Math.sin(y*5+d*2-s),A=ti(y*4.6+r,r*.47,d*3.9);let F=-.063+.116*b+.19*(A-.5),P=0;for(const E of f){const D=1-((y-E.u)/E.radius)**2-((d-E.z)/E.spread)**2;D<=0||(P=Math.max(P,E.height*Math.sqrt(D)))}F+=P*h;for(let E=1;E<Oo-1;E++){const D=2*(E+.5)/Oo-1,T=1-(z*z+D*D+M*M);if(T<=.055||D>F+.32||D<C-.19)continue;const L=ti(y*4.7+r,D*3.1+r*.4,M*3.5),j=ti(y*12.4-r,D*8.1,M*8.7+r),_=ti(y*24.6,D*13.5+r,M*15.4),N=(L-.49)*.3+(j-.5)*.195+(_-.5)*.121,O=Math.min((F+N-D)*3.6,(D-C+N*.62)*4.4,S*.91+N+.7*(A-.59),(T-.055)*2.7),$=oi(.68+P*1.36+(A-.5)*1.13);g[(w*Oo+E)*oo+v]=oi(O*(2.6+L*.8))*$*(.87+.13*j)}}}const m=new Uint8Array(g.length*4),x=oo*Oo,p=[.068,.165,.33,.62].map(w=>{const M=Math.round(a.x*oo*.5*w),v=Math.round(a.y*Oo*.5*w),z=Math.round(a.z*Ua*.5*w);return{x:M,y:v,z,offset:M+v*oo+z*x}});for(let w=0;w<g.length;w++){if(g[w]===0)continue;const M=w%oo,v=Math.floor(w/oo)%Oo,z=Math.floor(w/x);let y=0;for(let F=0;F<p.length;F++){const P=p[F];if(M+P.x<0||M+P.x>=oo||v+P.y<0||v+P.y>=Oo||z+P.z<0||z+P.z>=Ua)break;y+=g[w+P.offset]*(.56+F*.22)}const d=(g[w-1]-g[w+1])*oo,S=(g[w-oo]-g[w+oo])*Oo,b=(g[w-x]-g[w+x])*Ua,k=Math.max(.7,Math.hypot(d,S,b)),C=oi((d*a.x+S*a.y+b*a.z)/k),A=g[w]*255;m[w*4]=Math.round(A),m[w*4+1]=Math.round(A*Math.exp(-y*1.25)),m[w*4+2]=Math.round(A*C),m[w*4+3]=Math.round(A*(.5+.5*S/k))}return Qn.size>=20&&Qn.delete(Qn.keys().next().value),Qn.set(n,m),m}function _p(e,t,a=new J(-.45,.78,.43).normalize()){const n=new _u(Ip(e,t,a),oo,Oo,Ua);return n.format=B0,n.minFilter=ua,n.magFilter=ua,n.unpackAlignment=1,n.needsUpdate=!0,n}const go=128,Mn=28,ai=go*go;let $l;function $p(){const e=new Float32Array(ai*Mn),t=new Uint8Array(e.length*2);let a=1257607707;const n=()=>(a^=a<<13,a^=a>>>17,a^=a<<5,(a>>>0)/4294967296),o=i=>i*i*(3-2*i),s=i=>Math.max(0,Math.min(1,i)),r=(i,c,l)=>{const u=i*i,f=new Float32Array(u*(c+1));for(let p=0;p<f.length;p++)f[p]=(n()*2-1)*l;const h=new Int32Array(go),g=new Int32Array(go),m=new Float32Array(go);for(let p=0;p<go;++p){const w=(p+.5)*i/go;h[p]=Math.floor(w),g[p]=(h[p]+1)%i,m[p]=o(w-h[p])}const x=new Float32Array(i);for(let p=0;p<Mn;++p){const w=(p+.5)*c/Mn,M=Math.floor(w)*u,v=o(w-Math.floor(w));for(let z=0;z<go;z++){const y=M+h[z]*i,d=M+g[z]*i;for(let b=0;b<i;++b){const k=f[y+b]+m[z]*(f[d+b]-f[y+b]),C=f[y+b+u]+m[z]*(f[d+b+u]-f[y+b+u]);x[b]=k+v*(C-k)}const S=p*ai+z*go;for(let b=0;b<go;b++){const k=x[h[b]];e[S+b]+=k+m[b]*(x[g[b]]-k)}}}};r(5,1,.265),r(9,1,.192),r(17,3,.14),r(38,6,.092),r(73,12,.055),r(111,21,.031);for(let i=0;i<ai;++i){let c=1;for(let l=Mn-1;l>=0;--l){const u=(l+.5)/Mn,f=.42*u**2+.4*u**7,h=.59*(1-u)**18,g=i+l*ai,m=.52+e[g]-f-h;t[2*g]=Math.round(s(m)*255),t[2*g+1]=Math.round(c*255),c*=1-.22*s((m-.5)*5)}}return t}function Wp(){$l??=$p();const e=new _u($l,go,go,Mn);return e.format=Zh,e.minFilter=e.magFilter=ua,e.wrapS=e.wrapT=En,e.unpackAlignment=1,e.needsUpdate=!0,e}const Bp=`
  uniform sampler2D uSheet;
  uniform highp sampler3D uDeck;
  uniform float uCover, uMist, uTime;
  uniform vec2 uOffset, uDrift;
  uniform vec3 uSun, uLit, uShade, uRim;
  varying vec3 vDirection;

  // Intersection with a curved deck. A flat ceiling becomes a row of
  // infinitely compressed pixels at low angles as the camera approaches sea level.
  float distanceTo(float rise, float altitude) {
    return 2.0 * altitude / (rise + sqrt(rise * rise + .051 * altitude));
  }

  void main() {
    vec3 ray = normalize(vDirection);
    float height = max(0.0, ray.y);
    float sunward = clamp(dot(ray,uSun),0.0,1.0);
    float forwardScatter = pow(sunward, 6.0);
    float lowSun = 1.0 - smoothstep(.15,.64,uSun.y);
    float storm = smoothstep(.55,.97,uCover);
    float twilight = smoothstep(.13,.63,uLit.r-uLit.b);
    vec2 wind = uDrift * (.003 * uTime);
    float base = distanceTo(height, 1.0);
    float extent = .88 + .39 * storm;
    float top = distanceTo(height, 1.0 + extent);

    // A much higher shear layer breaks up broad shafts of light. Its
    // longer filaments move independently of the deeper convective cells.
    vec2 high = mat2(.78,.63,-.63,.78) * ray.xz * base;
    vec2 plume = high * vec2(.024,.152) + uOffset - wind * .63;
    vec4 stream = texture2D(uSheet, plume);
    vec2 wakes = plume * vec2(1.56,3.7) + .18 * stream.ra;
    vec4 wisps = texture2D(uSheet, wakes);
    vec4 curls = texture2D(uSheet, wakes * vec2(2.23,3.62) + .13 * wisps.rr);
    float cirrus = smoothstep(.52, .68, stream.r * .47 + wisps.r * .32 + curls.r * .21);
    float streamer = smoothstep(.27,.78,curls.r+.23*(wisps.b-.5));
    vec3 veilColor = mix(uLit,uRim,.18 + .49 * forwardScatter + .27 * streamer);
    veilColor *= mix(vec3(1.), vec3(1.37,.68,.76), twilight * (1.0-forwardScatter));
    float veil = cirrus * (.14 + .16 * forwardScatter + .14 * streamer);

    vec2 sheetUV = ray.xz * (base + top) * .23 - wind * 3.0;
    vec4 fray = texture2D(uSheet, sheetUV);
    vec4 tuft = texture2D(uSheet, sheetUV * 3.47 + .064 * fray.ra);
    vec4 spine = texture2D(uSheet, sheetUV * 11.2 + .11 * tuft.rr);
    float erosion = dot(vec3(fray.r, tuft.r, spine.r) - .5, vec3(.19,.086,.041));
    vec2 warp = (fray.ra - .5) * .014 + (tuft.ra - .5) * .005;
    float shaft = smoothstep(.955, .999, sunward);
    float threshold = .631 - .32 * uCover + .072 * smoothstep(.22,.78,height)
      + .078 * shaft * (1.0 - storm);
    vec2 origin = uOffset - wind + warp;
    vec3 solarProbe = vec3(uSun.xz * .127, uSun.y / extent);
    // A grazing sun lights the upper rim while the underside receives
    // cool skylight. Use the same beam probes as the density pass.
    vec3 underside = uShade * mix(vec3(.81,.88,1.04),vec3(.27,.36,.49),storm);
    vec3 sunlight = uLit * mix(vec3(1.), vec3(1.14,.81,.79), twilight);
    vec3 lining = uRim * (1.07 + forwardScatter * .91);
    float path = (top - base) / 12.0;
    float transmission = 1.0;
    vec3 light = vec3(0.0);
    for(int i=0; i<12; ++i) {
      float d = base + path * (float(i) + .5 + erosion * 2.5);
      float level = (d * (height + .01275 * d) - 1.0) / extent;
      vec3 uv = vec3(origin + ray.xz * (.127*d) + .013 * level, level);
      vec2 field = texture(uDeck, uv).rg;
      float density = smoothstep(-.061, .118, field.r + erosion - threshold);
      if (density > .002) {
        float nearAir = texture(uDeck, uv + solarProbe * .19).r - threshold;
        float farAir = texture(uDeck, uv + solarProbe * .54).r - threshold;
        float beam = exp(-7.0 * max(0.0, nearAir) - 8.0 * max(0.0, farAir));
        float scatter = 1.0 - exp(-density * path * 5.1);
        float direct = beam * (.91 - .33 * storm) * (.66 + .30 * level);
        float ambient = .04 + .3 * field.g + .11 * level;
        float bounce = direct + ambient * (.91 - .4 * lowSun) - storm * .16;
        bounce += .61 * erosion + .12 * (fray.b - .5) + .095 * (tuft.g - .5);
        vec3 pigment = mix(underside,sunlight,smoothstep(.015,.99,bounce));
        float silver = beam * (1.0 - .73 * density) * (.21 + .79 * forwardScatter);
        pigment = mix(pigment,lining,silver);
        pigment += uRim * (shaft * shaft) * (.27 + .65 * beam) * (1.0 - storm);
        light += transmission * scatter * pigment;
        transmission *= 1.0 - scatter;
        if (transmission < .008) break;
      }
    }
    float alpha = 1.0 - transmission * (1.0 - veil);
    vec3 color = (light + transmission * veil * veilColor) / max(.001,alpha);
    float air = smoothstep(.008, .21 + .18 * uMist - storm * .076, height);
    alpha *= mix(.08 + .12 * storm,1.0,air) * (1.0 - .31*uMist);
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`,vt=256;let jr;function Np(){if(!jr){const t=new Uint8Array(vt*vt*4),a=new Float32Array(vt*vt),n=new Float32Array(vt*vt);let o=704062937;for(let i=0;i<n.length;i++)o^=o<<13,o^=o>>>17,o^=o<<5,n[i]=(o>>>0)/4294967295;const s=(i,c,l,u)=>{const f=i*l/vt,h=c*l/vt,g=Math.floor(f),m=Math.floor(h),x=(g+1)%l,p=(m+1)%l,w=ke.smoothstep(f-g,0,1),M=ke.smoothstep(h-m,0,1),v=ke.lerp(n[u+g+m*l],n[u+x+m*l],w),z=ke.lerp(n[u+g+p*l],n[u+x+p*l],w);return ke.lerp(v,z,M)};for(let i=0;i<vt;i++)for(let c=0;c<vt;c++){const l=i*vt+c,u=s(c,i,6,0),f=s(c,i,13,64)*.52+s(c,i,29,256)*.27+s(c,i,57,1100)*.14+s(c,i,123,4400)*.07;a[l]=.51*u+.49*f,t[l*4]=Math.round(a[l]*255),t[l*4+3]=Math.round(s(c,i,5,20100)*255)}const r=i=>Math.round(255*ke.clamp(.5+3.6*i,0,1));for(let i=0;i<vt;i++)for(let c=0;c<vt;c++){const l=i*vt+c;t[l*4+1]=r(a[i*vt+(c+vt-2)%vt]-a[i*vt+(c+2)%vt]),t[l*4+2]=r(a[(i+vt-2)%vt*vt+c]-a[(i+2)%vt*vt+c])}jr=t}const e=new ji(jr,vt,vt);return e.magFilter=ua,e.minFilter=Tu,e.generateMipmaps=!0,e.wrapS=e.wrapT=En,e.needsUpdate=!0,e}function Op(e,t,a,n,o){const s=e.clouds.regime,r={clear:0,cumulus:.31,altocumulus:.35,stratocumulus:.63,stratus:.84,nimbostratus:.92,cumulonimbus:.97}[s];if(!r)return null;const i=Np(),c=Wp(),l={value:0},u=new ht({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:_n,uniforms:{uDeck:{value:c},uSheet:{value:i},uTime:l,uSun:{value:t},uLit:{value:a},uShade:{value:n},uRim:{value:o},uOffset:{value:new At(e.seed%1031/1031,e.seed%907/907)},uDrift:{value:new At(e.clouds.driftX,e.clouds.driftZ)},uCover:{value:r},uMist:{value:ke.smoothstep(e.fog.horizonDensity,.008,.056)}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        vec3 viewRay = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * vec4(viewRay, 1.0);
      }
    `,fragmentShader:Bp});u.addEventListener("dispose",()=>{i.dispose(),c.dispose()});const f=new $u(208,48,16,0,Math.PI*2,0,Math.PI*.5),h=new Ue(f,u);return h.name="maritime-high-cloud-deck",h.frustumCulled=!1,h.renderOrder=-13,{mesh:h,time:l,sheetMap:i}}function qp(e,t){const a=new ht({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:_n,uniforms:{uHaze:{value:e},uWidth:{value:.085+2.2*t}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDirection;
      uniform vec3 uHaze;
      uniform float uWidth;
      void main() {
        float height = max(0.0, cameraPosition.y);
        float edge = -height / length(vec2(240.0, height));
        float altitude = normalize(vDirection).y - edge;
        float amount = 1.0 - smoothstep(.005, uWidth, altitude);
        gl_FragColor = vec4(uHaze, amount * amount);
        #include <colorspace_fragment>
      }
    `}),n=new Ue(new $u(180,48,10,0,Math.PI*2,1.31,.91),a);return n.name="maritime-horizon-haze",n.frustumCulled=!1,n.renderOrder=-19,n}const Up={groups:15},vn=Math.PI*2,Vp=ke.clamp;function Gp(e,t,a,n){const o=ut(e),s=[],r=[],i=[],c=Number.isFinite(t)?Vp(Math.floor(t),0,Up.groups):0;function l(w,M,v,z,y,d){const S=s.length/3;return s.push(w,M,v),r.push(z,y,d),S}function u(w,M,v){for(let z=0;z<v;z++){const y=(z+1)%v;i.push(w+z,M+z,w+y,w+y,M+z,M+y)}}function f(w,M,v,z,y){const d=Math.cos(v),S=Math.sin(v),b=z*(.3+.09*o()),k=-.21+o()*.23,C=o()*vn,A=43,F=15;let P=-1;for(let E=0;E<=A;E++){let D=function(oe,le,R,B){const H=T*z+le*.23*Math.sin(C+T*3.4),ue=G*oe;l(w+H*d-ue*S,_+(W-_)*le,M+H*S+ue*d,R,B,Y)};const T=2*E/A-1,L=(T-k)/.33,j=Math.sqrt(Math.max(0,1-L*L)),_=j>0?y*(.5*j+.038*Math.sin(L*8+C)):-.91,N=Math.max(0,1-Math.abs(T-.44)*1.85),O=.15*Math.max(0,Math.sin(T*22+C))**9,$=.74-.51*T*T+.45*N+.13*Math.sin(T*8+C)-O,W=Math.max(_+.17*y,y*($+.095*o())),V=.71+.24*Math.sin(T*4+C)+.17*o(),G=b*(.95-.58*T*T),Y=o(),re=s.length/3,te=1-.59*Math.sqrt(j);if(D(V*.95,0,0,te*.5),D(V*1.16,.15,.05,te*.76),D(V*.91,.26,0,te*.7),D(V,.46+.11*Y,.08*Y,.84),D(V*(.86+.15*Y),.64+.11*Y,.13+.28*Y,.93),D(V*.69,.81+.086*Y,.96,1),D(.14,1,1,1),D(-.27,.86+.13*o(),1,1),D(-.62,.78,.9,.84),D(-.79,.73,.19,.73),D(-.82,.36,.01,.71),D(-.92,.18,.09,.55),D(-.76,0,0,te*.4),D(-.34,.04,0,.1),D(.31,.02,0,.17),P>=0&&u(P,re,F),E===0||E===A){const oe=l(w+T*z*d,(_+W)*.5,M+T*z*S,.15,.78,Y);for(let le=0;le<F;le++){const R=re+le,B=re+(le+1)%F;E===A?i.push(oe,B,R):i.push(oe,R,B)}}P=re}}function h(w,M,v,z,y){const d=o()*vn,S=o()*vn,b=v*(.43+.37*o()),k=y?36:v>1?12:7,C=y?8:5,A=o()*vn,F=o()<.44,P=s.length/3,E=Array.from({length:k},(j,_)=>{const N=_/k*vn,O=.83+.15*o()+.095*Math.sin(N*3+d)+.049*Math.cos(N*5-d),$=v*O*Math.cos(N),W=-b*O*Math.sin(N),V=Math.max(0,Math.cos(N-A)),G=y&&!F?.34+.52*V+.087*Math.sin(N*6+d)+.15*o():.77+.1*Math.sin(N+d)+.09*o();return{dx:$*Math.cos(S)+W*Math.sin(S),dz:W*Math.cos(S)-$*Math.sin(S),top:z*G,wall:.76+o()*.18,ridge:o()}});for(let j=0;j<C;j++){const _=y?j:[0,1,4,5,7][j];for(const N of E){const O=N.top,$=[1.06,1,.92,.98,N.wall,N.wall*.89,.54,.24][_],W=[-.89,O*.13,O*.25,O*.41,O*.84,O,O*(.87+.24*N.ridge),O*.23+.77*z][_],V=[0,0,.05,.16,.14,.92,1,1][_],G=[.15,.71,.63,.87,.83,.96,.92,1][_];l(w+N.dx*$,W,M+N.dz*$,V,G,N.ridge)}j&&u(P+j*k,P+(j-1)*k,k)}const D=l(w,z,M,1,1,.73),T=P+(C-1)*k,L=l(w,-.93,M,0,.12,.15);for(let j=0;j<k;j++){const _=(j+1)%k;i.push(T+j,T+_,D,P+_,P+j,L)}}for(let w=0;w<c;w++){const M=-1.13+vn*w/c+(o()-.5)*.089,v=w%3===0||w===2,z=w===0?41:(v?44:29)+14*o(),y=Math.sin(M)*z,d=-Math.cos(M)*z,S=v?5.4+o()*2.4:1.3+2.05*o();w===0?f(y,d,M+.04,7.4,5.72):h(y,d,S,v?2.2+o()*3.5:.23+o()*.42,v);const b=v?7:3;for(let k=0;k<b;k++){const C=S*(1.1+1.02*o()),A=M+k*2.4+o()*.73,F=S*(.035+.17*o());h(y+Math.cos(A)*C,d+Math.sin(A)*C,F,Math.min(.41,F*(.46+.25*o())),!1)}}const g=new ft;g.setAttribute("position",new Qe(s,3)),g.setAttribute("aSurface",new Qe(r,3)),g.setIndex(i);const m=a.clone();m.y=Math.max(.33,m.y),m.normalize();const x=new ht({uniforms:$n.merge([Wn.fog,{uLight:{value:m},uNight:{value:n?1:0},uWhite:{value:new _e(n?11458548:16252927)},uBlue:{value:new _e(n?1322849:1331846)},uGreen:{value:new _e(n?695483:4183533)}}]),vertexShader:`
      #include <fog_pars_vertex>
      attribute vec3 aSurface;
      varying vec3 vSurface, vIce;
      void main(){
        vSurface = aSurface;
        vIce = position;
        vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec3 vSurface, vIce;
      uniform vec3 uLight, uWhite, uBlue, uGreen;
      uniform float uNight;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float slip(vec2 p) {
        vec2 cell = floor(p), f = smoothstep(0.0,1.0,fract(p));
        return mix(mix(hash(cell), hash(cell+vec2(1.,0.)),f.x),
          mix(hash(cell+vec2(0.,1.)),hash(cell+1.),f.x), f.y);
      }
      void main() {
        vec3 n = normalize(cross(dFdx(vIce), dFdy(vIce)));
        vec3 eye = normalize(cameraPosition - vIce);
        vec2 shelf = vec2(vIce.x - .94 * vIce.z, vIce.y + .18 * vIce.z);
        float fold = slip(shelf*vec2(1.49, .52) + .139 * vIce.zy);
        float shear = slip(shelf*vec2(3.73,.93) + .92 * fold + vIce.zx*.43);
        float fine = slip(shelf*vec2(11.1,5.7) + shear);
        float fill = .44 * fold + .36 * shear + .20 * fine;
        float crack = smoothstep(.54,.87,shear) * smoothstep(.39,.67,fold+.18*fine);
        float silt = slip(vec2(shelf.x*1.1, shelf.y*8.0 + 1.9*fold + shear));
        float snow = smoothstep(.22,.86,vSurface.x + (fill-.5)*.84 + .16 * n.y);
        float skylight = clamp(vSurface.y * (.8 + .22 * vSurface.z) + .29 * (fill-.5), .02,1.0);
        float diffuse = max(0.,dot(n,uLight));
        float rim = pow(1.0 - clamp(dot(n,eye),0.,1.),3.);
        float wash = 1.0-smoothstep(.0,.96, vIce.y + (fine-.5)*.28);
        vec3 ice = mix(uBlue, uGreen, clamp(.16+.39*fill+.52*wash-.33*crack,0.,1.));
        float glint = pow(max(0., dot(n,normalize(uLight+eye))), 23.);
        ice = mix(ice,uWhite,.012 + .085 * silt + .29 * diffuse + .17 * rim);
        vec3 surface = mix(ice,uWhite,snow);
        float reveal = .38 + .35 * diffuse + .18 * max(0.,n.y) + .22 * fill;
        vec3 light = surface * reveal * (.33 + .74 * skylight) * (1.0 - .17 * uNight);
        float through = max(0.,dot(-n,uLight)) * (.14 + .24 * fill);
        light += uGreen * (.058 + .41 * wash + through) * skylight + uWhite * glint * .16;
        light *= (1.0 - .49 * crack * (1.0 - snow)) * (1.0 - .29 * wash);
        // The shadow beneath the overhang stays blue even in a clear sky.
        light = mix(uBlue*.24, light, smoothstep(.03,.59,skylight));
        gl_FragColor = vec4(light,1.0);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,fog:!0,side:qt,toneMapped:!1}),p=new Ue(g,x);return p.name="glacial-slabs-and-fragments",p}function Yp(e,t,a,n,o,s,r,i){const c=t.dot(a);if(c<=0||t.lengthSq()-c*c>(s+o*r+c*i)**2){e.set(0,0,0,0);return}t.applyQuaternion(n).divideScalar(o),e.set(t.x,t.y,t.z,s/o)}function Hp(e,t,a,n){const{views:o,frame:s,plan:r}=e,i=6957e5/r.starDistance,c=new J,l=new ca,u=t.map((h,g)=>{const m=h.getObjectByName("mineral-globe");m.material.uniforms.stellarSlope.value=i;const x=g?r.moons[g-1]:void 0,p=x?.body??r.primary,w=o[g].direction.clone().multiplyScalar(o[g].distance),M=h.children.map(v=>({mesh:v,pass:v.renderOrder}));return{body:h,mask:a[g],orbit:x,physical:p,centre:w,parts:M,base:h.quaternion.clone(),direction:o[g].direction.clone(),range:o[g].distance,inverse:h.quaternion.clone().invert(),uniforms:m.material.uniforms}});function f(h){for(let g=1;g<u.length;g++){const m=u[g],{body:x,mask:p,centre:w,direction:M,uniforms:v}=m;Ah(w,s,m.orbit,h),m.range=w.length(),M.copy(w).divideScalar(m.range),l.setFromUnitVectors(o[g].direction,M),x.position.copy(M).multiplyScalar(250),x.quaternion.multiplyQuaternions(l,m.base),x.scale.setScalar(250*m.physical.radius/m.range),m.inverse.copy(x.quaternion).invert(),v.observer.value.copy(x.position).negate().applyQuaternion(m.inverse).divideScalar(x.scale.x),v.sunward.value.copy(n).applyQuaternion(m.inverse),p&&(p.position.copy(x.position),p.quaternion.copy(x.quaternion),p.scale.copy(x.scale))}for(let g=0;g<u.length;g++){const m=u[g];let x=0,p=0;for(let w=0;w<u.length;w++){if(g===w)continue;const M=u[w];(M.range<m.range||M.range===m.range&&w<g)&&x++;const v=p++===0?m.uniforms.eclipseA:m.uniforms.eclipseB;Yp(v.value,c.subVectors(M.centre,m.centre),n,m.inverse,m.physical.radius,M.physical.radius,Math.max(1.134,m.physical.ringOuter),i)}for(let w=0;w<m.parts.length;w++){const M=m.parts[w];M.mesh.renderOrder=M.pass-x*.045}}}return f(0),f}const Ga=14,X0=`
  uniform vec3 sunward, observer, dye, variation;
  uniform float bodyClock, visibility, spinRate, ringRate, stellarSlope;
  uniform vec4 ringProfile, eclipseA, eclipseB, climate;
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
  float transmission(vec3 point){
    return directLight(point,eclipseA)*directLight(point,eclipseB);
  }
  // Fit the profile to this system's allowed annulus. All three passes
  // use exactly the same radial coordinate and open lanes, even though
  // orbital speed depends on the actual distance to the planet.
  float laneRadius(float radius){return 1.17+(radius-1.17)*ringProfile.x;}
  float dust(float radius){
    float r=laneRadius(radius);
    float veil=smoothstep(1.17,1.36,r)*(1.-smoothstep(1.41,1.51,r));
    float core=smoothstep(1.35,1.39,r)*(1.-smoothstep(1.73,1.79,r));
    float gap=smoothstep(ringProfile.z,ringProfile.z+.017,abs(r-ringProfile.y));
    gap*=smoothstep(.004,.017,abs(r-ringProfile.w));
    float edge=smoothstep(1.79,1.84,r)*(1.-smoothstep(1.84,1.88,r));
    float ice=1.-smoothstep(.0,.012,abs(r-1.92));
    return gap*(.17*veil+core*(.48+.27*smoothstep(1.45,1.53,r)))+.38*edge+.36*ice;
  }
  vec4 pigment(vec3 rgb, float alpha){
    return sRGBTransferOETF(vec4(max(rgb,vec3(.004)),clamp(visibility*alpha,0.,1.)));
  }
`,Xp=`
  varying vec3 localPoint;
  flat varying vec3 facet;
  uniform float spinRate,bodyClock;
  uniform vec3 variation;
  uniform vec4 winds;
  flat varying vec2 spinPhase;
  flat varying vec2 windPhase;
  void main(){
    localPoint=position;
    facet=normal;
    // Both phases are constant over the draw. Computing them here avoids
    // repeating trigonometry for every sample of a magnified planet.
    float turn=spinRate*bodyClock+6.2831853*(variation.x-.5);
    float drift=bodyClock*winds.y;
    spinPhase=vec2(cos(turn),sin(turn));
    windPhase=vec2(cos(drift),sin(drift));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,Kp=X0+`
  flat varying vec3 facet;
  flat varying vec2 spinPhase;
  flat varying vec2 windPhase;
  uniform float surfaceKind;
  uniform bool hasBelt;
  uniform mat4 plates;
  uniform vec4 geology,winds,stormA,stormB;
  uniform vec3 lowColor,highColor,mineral;
  uniform vec4 impacts[${Ga}];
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
        for(int i=0;i<${Ga};i++){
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
    vec3 radiance=rock*diffuse+bounce;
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
      radiance+=gloss*(vec3(1.,.88,.65)*glint+
        reflection*(.19*fresnel+.087*phase*sea*sea));
    }
    if(!airless){
      radiance+=climate.w*path*(ice*(.078+.23*sunArc)+scatter*path*(.13+1.13*sunArc));
    }
    gl_FragColor=pigment(radiance/(1.+.16*radiance),1.);
  }
`,Zp=`
  varying vec3 localPoint;
  varying vec2 lane;
  void main(){
    localPoint=position;
    lane=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,Qp=X0+`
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
      float flow=ringRate*bodyClock*inversesqrt(r*r*r);
      float c=cos(flow),s=sin(flow);
      vec2 orbit=mat2(c,s,-s,c)*p.xz;
      float fleck=sin(4.3*orbit.x+6.7*orbit.y+variation.z*6.28);
      float laneR=laneRadius(r);
      float fineness=1.-smoothstep(.006,.022,fwidth(laneR));
      float thread=sin(297.*laneR+2.6*sin(94.*laneR)+.39*fleck);
      float filaments=.79+.15*fineness*thread+.085*sin(101.*laneR);
      vec3 ice=mix(frost,vec3(1.,.776,.495),.54+.27*sin(21.*r)+.065*fleck);
      float grazing=1.-abs(sunward.y);
      vec3 light=ice*(.71+.43*grazing)*mix(.16,1.,eclipse)+.04*dye;
      gl_FragColor=pigment(light,filaments*dust(r)*(.84+.12*eclipse));
    }
  }
`;function Wl(e,t,a,n,o,s){const r=[],i=[],c=[],l=Math.cos(t),u=Math.sin(t);function f(g,m){const x=r.length/3,p=1/a,w=Math.sqrt(1-p*p);for(let M=0;M<=m;M++){const v=Math.PI*((e?0:1)+(g?2:1)*M/m),z=Math.cos(v),y=Math.sin(v);for(const d of g?[.967,1.134]:[1.17,o])g?r.push(d*w*z,l*d*w*y+u*p,-u*d*w*y+l*p):r.push(d*z,0,-d*y),i.push(d,Number(g));if(M<m){const d=x+M*2;c.push(d,d+1,d+2,d+2,d+1,d+3)}}}n&&f(!1,84),e&&!s&&f(!0,96);const h=new ft;return h.setAttribute("position",new Qe(r,3)),h.setAttribute("uv",new Qe(i,2)),h.setIndex(c),h}const Jp={agate:0,ocean:1,caldera:2,frost:3,ochre:4,jet:5,basalt:6},em=new Float32Array(Ga*4);function tm(e){const t=ut(tt(e,"impacts")),a=new Float32Array(Ga*4),n=t()*Math.PI*2;for(let o=0;o<Ga;o++){const s=(o*5+2)%Ga,r=2*(s+.25+.5*t())/Ga-1,i=Math.sqrt(1-r*r),c=n+s*2.39996323+.83*(t()-.5),l=.077+.099*t()+(o<3?.19:0);a[4*o]=i*Math.cos(c),a[4*o+1]=r,a[4*o+2]=i*Math.sin(c),a[4*o+3]=1/l}return a}let ni;function gf(){return ni||(ni=new Pa(1,8),ni.computeVertexNormals()),new ft().copy(ni)}function om(e,t,a,n,o,s,r=!1,i,c=gf()){const l=ut(tt(n,"agate")),u=i?.ringed??!0,f=i?.terrain==="basalt",h=u?ke.clamp(i?.ringOuter??1.94,1.5,1.94):1.94,g=250*Math.sin(i?.angularRadius??ke.degToRad(7.4+2.1*l())),m=i?.axialTilt??.19+.36*l(),x=i?.roll??(l()<.5?-1:1)*(.12+.81*l()),p=e.clone().normalize();p.lengthSq()||p.set(0,0,-1);const w=Math.abs(p.y)>.9999?new J(0,0,1):new J(0,1,0),M=new Yt;M.name=(i?.terrain??"agate")+"-world",M.position.copy(p).multiplyScalar(250),M.scale.setScalar(g),M.quaternion.setFromRotationMatrix(new yt().lookAt(new J,p,w)),M.rotateZ(x),M.rotateX(m);const v=M.quaternion.clone().invert(),z=M.position.clone().negate().applyQuaternion(v).divideScalar(g),y=t.clone().normalize().applyQuaternion(v),d=1.49+.14*l(),S=new Et(.77/(h-1.17),d,.007+.024*l(),d+(l()<.5?-.1:.1)),b=i?.profile??Ph(n,i?.terrain??"agate"),k={surfaceKind:{value:Jp[i?.terrain??"agate"]},hasBelt:{value:u},lowColor:{value:b.low},highColor:{value:b.high},mineral:{value:b.mineral},plates:{value:b.plates},geology:{value:b.geology},climate:{value:b.climate},winds:{value:b.winds},stormA:{value:b.stormA},stormB:{value:b.stormB},stellarSlope:{value:.00465},eclipseA:{value:new Et(0,0,0,0)},eclipseB:{value:new Et(0,0,0,0)},ringProfile:{value:S},impacts:{value:f?tm(n):em},spinRate:{value:i?.spinRate??.0037},ringRate:{value:i?.ringRate??.008},observer:{value:z},sunward:{value:y},dye:{value:a.clone()},variation:{value:new J(l(),l(),l())},visibility:{value:ke.clamp(o,0,1)},bodyClock:s},C=(E,D)=>new ht({vertexShader:E,fragmentShader:D,uniforms:k,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:N0,blendSrc:Qh,blendDst:f0,blendSrcAlpha:kn,blendDstAlpha:f0}),A=u||!f?C(Zp,Qp):null;function F(E,D,T,L){const j=new Ue(D,T);j.name=E,j.renderOrder=L,M.add(j)}const P=r?-1:0;return A&&F(u?"far-dust-and-atmosphere":"atmosphere",Wl(!0,m,z.length(),u,h,f),A,-28.86+P),F("mineral-globe",c,C(Xp,Kp),-28.85+P),A&&u&&F("near-dust",Wl(!1,m,z.length(),!0,h,f),A,-28.84+P),M}function am(e,t,a,n,o){const s=gf();return e.map(r=>om(r.direction,t,r.dye,r.seed,a,n,o,r,s))}function nm(e){const t=new Yt;t.name=e.name+"-eclipse",t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale);const a={colorWrite:!1,depthWrite:!0,depthTest:!0,toneMapped:!1},n=`
    varying vec2 lane;
    void main(){
      lane=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w*.99996;
    }
  `,o=new ht({...a,vertexShader:n,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),s=e.getObjectByName("near-dust"),r=s?new ht({...a,vertexShader:n,alphaToCoverage:!0,uniforms:{ringProfile:s.material.uniforms.ringProfile},fragmentShader:X0+`
      varying vec2 lane;
      void main(){
        // Exclude the atmospheric annulus and the empty lanes. The
        // fractional cover of ice filters the rays through its fine gaps.
        if(lane.y>.5)discard;
        float opacity=dust(lane.x);
        if(opacity<.075)discard;
        gl_FragColor=vec4(1.,1.,1.,opacity);
      }
    `}):null;for(const i of e.children){if(!(i instanceof Ue)||i.name==="atmosphere")continue;const c=i.name==="mineral-globe",l=new Ue(i.geometry,c?o:r);l.name=i.name+"-eclipse",l.renderOrder=c?-28.4:-28.3,t.add(l)}return t}const Jn=fs;function sm(e){const t=e.memory.buffer,a=e.fleet_capacity(),n=e.fleet_slots();return{slots:n,points:new Float64Array(t,e.fleet_buffer(0),a*4),candidates:new Uint16Array(t,e.fleet_buffer(1),a*n)}}let Ir;function im(e){const t=e.length;if(!Jn||t<=64||t>Jn.fleet_capacity())return!1;Ir?.points.buffer!==Jn.memory.buffer&&(Ir=sm(Jn));const{points:a,candidates:n,slots:o}=Ir;for(let s=0;s<t;s++){const r=e[s],i=r.position;a[s*4]=i[0],a[s*4+1]=i[1],a[s*4+2]=i[2],a[s*4+3]=r.clearanceRadius}if(!Jn.fleet_clearance(t))return!1;for(let s=0;s<t;s++){const r=e[s],i=r.position;let c=r.visualScale;for(let l=s*o;l<(s+1)*o;l++){const u=n[l]-1;if(u<0)break;const f=e[u],h=f.position,g=Math.hypot(i[0]-h[0],i[1]-h[1],i[2]-h[2]);c=Math.min(c,g/((r.clearanceRadius+f.clearanceRadius)*1.08))}r.visualScale=c}return!0}const rm=new Set(["air-independent-submarine","long-endurance-submarine"]),cm=new Set(["fleet-aviation-ship","short-deck-aviation-ship","expeditionary-aviation-dock","uncrewed-aviation-ship"]),lm=Math.PI*(3-Math.sqrt(5));function Bl(e){if(e===void 0)return 0;if(!Number.isInteger(e)||e<0||e>99)throw new RangeError("Formation counts must be whole numbers from 0 to 99.");return e}function es(e,t,a,n,o){return{key:`${a}:${e}:${t}`,type:e,ordinal:t,domain:a,role:n,position:[0,0,0],heading:-.16,visualScale:1,clearanceRadius:o}}function _r(e,t,a,n,o,s=!1){e.forEach((r,i)=>{const c=o+i*Math.PI*2/e.length;r.position=s&&e.length===1?[0,n,0]:[Math.cos(c)*t,n,Math.sin(c)*a]})}function Nl(e,t,a,n,o){e.forEach((s,r)=>{const i=Math.sqrt(t**2+(r+.5)/e.length*(a**2-t**2)),c=o+r*lm;s.position=[Math.cos(c)*i,n+Math.sin(c*2)*.28,Math.sin(c)*i*.78],s.heading=-.16+Math.sin(c)*.12})}function Sn(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function A0(e){if(!e.length)return null;const t=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(const s of e)for(let r=0;r<3;r++)t[r]=Math.min(t[r],s.position[r]),a[r]=Math.max(a[r],s.position[r]);let n=a[1]-t[1]>a[0]-t[0]?1:0;a[2]-t[2]>a[n]-t[n]&&(n=2),e.sort((s,r)=>s.position[n]-r.position[n]);const o=Math.floor(e.length/2);return{member:e[o],axis:n,minimum:t,maximum:a,lower:A0(e.slice(0,o)),upper:A0(e.slice(o+1))}}function Ci(e,t,a,n){if(!e)return n;const[o,s,r]=t.position;if(Math.hypot(Math.max(0,e.minimum[0]-o,o-e.maximum[0]),Math.max(0,e.minimum[1]-s,s-e.maximum[1]),Math.max(0,e.minimum[2]-r,r-e.maximum[2]))/a>n)return n;e.member!==t&&(n=Math.min(n,Sn(t.position,e.member.position)/a));const c=t.position[e.axis]-e.member.position[e.axis];return n=Ci(c<=0?e.lower:e.upper,t,a,n),Math.abs(c)/a<=n&&(n=Ci(c<=0?e.upper:e.lower,t,a,n)),n}function um(e){if(e.length<=64){for(let n=0;n<e.length;n++)for(let o=n+1;o<e.length;o++){const s=Math.min(1,Sn(e[n].position,e[o].position)/((e[n].clearanceRadius+e[o].clearanceRadius)*1.08));e[n].visualScale=Math.min(e[n].visualScale,s),e[o].visualScale=Math.min(e[o].visualScale,s)}return}const t=new Map;for(const n of e){const o=t.get(n.clearanceRadius)??[];o.push(n),t.set(n.clearanceRadius,o)}const a=new Map([...t].map(([n,o])=>[n,A0(o)]));for(const n of e){n.visualScale=Ci(a.get(n.clearanceRadius),n,(n.clearanceRadius+n.clearanceRadius)*1.08,n.visualScale);for(const[o,s]of a)o!==n.clearanceRadius&&(n.visualScale=Ci(s,n,(n.clearanceRadius+o)*1.08,n.visualScale))}}function vf(e,t,a="solo"){const n=[],o=[],s=[],r=[],i=[];for(const l of Gu){const u=Bl(e[l.id]);for(let f=0;f<u;f++)rm.has(l.id)?s.push(es(l.id,f,"subsurface","undersea-screen",1.3)):cm.has(l.id)?n.push(es(l.id,f,"surface","aviation-core",2.6)):l.screenUnit?o.push(es(l.id,f,"surface","surface-screen",1.7)):n.push(es(l.id,f,"surface","support-core",1.7))}for(const l of m0){const u=Bl(t[l.id]),f=l.kind==="rotary"||l.kind==="uncrewed-vertical";for(let h=0;h<u;h++)(f?r:i).push(es(l.id,h,"air",f?"rotary-support":"fixed-wing-screen",l.kind.startsWith("uncrewed")?.88:1.1))}_r(n,3.5,3.2,.16,Math.PI*.82,!0),_r(o,8.3,7.3,.16,Math.PI*.1),_r(s,8.8,6.8,-4.25,Math.PI*.3),Nl(r,1.8,6.7,3.65,.6),Nl(i,3.2,9.2,6.45,1.4);const c=[...n,...o,...s,...r,...i];return a!=="solo"?Ch(c,a):(im(c)||um(c),c.forEach(l=>{l.clearanceRadius*=l.visualScale}),c)}const Ol=new WeakMap,fm=Object.freeze([0,0,0]);function P0(e){const t=Ol.get(e);if(t&&t.position===e.position&&t.heading===e.heading&&t.visualScale===e.visualScale)return t;const a=Object.freeze({position:e.position,velocity:fm,heading:e.heading,bank:0,pitch:0,visualScale:e.visualScale,speed:0,moving:!1,motionStrength:0});return Ol.set(e,a),a}function $r(e,t,a){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*a}function si(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ts(e,t){return Math.max(-t,Math.min(t,e))}function Wr(e,t){const a=Math.cos(t),n=Math.sin(t);return[e[0]*a-e[2]*n,e[1],e[0]*n+e[2]*a]}function ii(e,t,a,n,o,s,r,i,c,l){const u=a-e,f=t*n,h=10*u-6*f,g=-15*u+8*f,m=6*u-3*f,x=64*o**3*(1-o)**3,p=192*o**2-768*o**3+960*o**4-384*o**5,w=384*o-2304*o**2+3840*o**3-1920*o**4;i[r]=e+f*o+h*o**3+g*o**4+m*o**5+x*s,c[r]=(f+3*h*o**2+4*g*o**3+5*m*o**4+p*s)/n,l[r]=(6*h*o+12*g*o**2+20*m*o**3+w*s)/n**2}function Di(e){const t=_0(),a=[0,0,0],n=e.target.drill?Fh():void 0;return(o,s,r=0)=>{const i=yf(e,o,s,t,a,n);if(i!==t){for(let c=0;c<3;c++)t.position[c]=i.position[c],t.velocity[c]=i.velocity[c];t.heading=i.heading,t.bank=i.bank,t.pitch=i.pitch,t.visualScale=i.visualScale,t.speed=i.speed,t.moving=i.moving,t.motionStrength=i.motionStrength,t.advance=i.advance}return r&&(t.position[1]+=r),t}}function zn(e,t,a=!1){return yf(e,t,a)}function yf(e,t,a,n,o,s){const{target:r,from:i,duration:c,startedAt:l,bend:u}=e;if(a||e.frozen)return P0(r);if(r.drill)return Th(e,t,n,s);const f=r.role==="fixed-wing-screen",h=c>0&&t<l+c;if(!h&&!f)return P0(r);if(h&&t<=l)return i;const g=h?Math.max(0,Math.min(1,(t-l)/c)):1,m=e.localFrom??i,x=n??_0(),{position:p,velocity:w}=x,M=o??[0,0,0];if(h)if(e.polar){const k=e.polar;ii(k.fromRadius,k.radialVelocity,k.toRadius,c,g,0,0,p,w,M),ii(m.position[1],m.velocity[1],r.position[1],c,g,u[1],1,p,w,M),ii(k.fromAngle,k.angularVelocity,k.toAngle,c,g,0,2,p,w,M);const C=p[0],A=w[0],F=w[2],P=Math.cos(p[2]),E=Math.sin(p[2]),D=M[0]-C*F**2,T=2*A*F+C*M[2];p[0]=C*P,p[2]=C*E,w[0]=A*P-C*E*F,w[2]=A*E+C*P*F,M[0]=D*P-T*E,M[2]=D*E+T*P}else for(let k=0;k<3;k++)ii(m.position[k],m.velocity[k],r.position[k],c,g,u[k],k,p,w,M);else for(let k=0;k<3;k++)p[k]=r.position[k],w[k]=M[k]=0;if(f){const k=Ma,C=(t-(e.patrolOrigin??0))*k,A=Math.cos(C),F=Math.sin(C),P=p[0],E=p[2],D=M[0]-2*k*w[2]-k**2*P,T=M[2]+2*k*w[0]-k**2*E,L=w[0]-k*E,j=w[2]+k*P;M[0]=D*A-T*F,M[2]=D*F+T*A,w[0]=L*A-j*F,w[2]=L*F+j*A,p[0]=P*A-E*F,p[2]=P*F+E*A}const v=In(r.type),z=Math.hypot(w[0],w[1],w[2]),y=Math.hypot(w[0],w[2]);let d,S=0,b=0;if(r.domain!=="air"){const k=w[0]+Math.cos(r.heading)*cl,C=w[2]-Math.sin(r.heading)*cl;d=v.propulsion==="azimuth-thruster"?r.heading:Math.atan2(-C,k),b=r.domain==="subsurface"?ts(Math.atan2(w[1],Math.hypot(k,C)),.12):0}else if(f){d=y>1e-6?Math.atan2(-w[2],w[0]):i.heading;const k=y>1e-6?(w[2]*M[0]-w[0]*M[2])/y**2:0;S=ts(-Math.atan2(y*k,1.8),v.maxBank),b=ts(Math.atan2(w[1],y),.22)}else{const k=y>1e-5?Math.atan2(-w[2],w[0]):i.heading;d=$r(i.heading,k,si(g/.3)),d=$r(d,r.heading,si((g-.65)/.35));const C=M[0]*Math.cos(d)-M[2]*Math.sin(d),A=M[0]*Math.sin(d)+M[2]*Math.cos(d);b=ts(-Math.atan2(C,5),.22),S=ts(Math.atan2(A,5),v.maxBank)}if(h){const k=si(g/.12);d=$r(i.heading,d,k),S=i.bank+(S-i.bank)*k,b=i.pitch+(b-i.pitch)*k}return x.heading=d,x.bank=S,x.pitch=b,x.visualScale=i.visualScale+(r.visualScale-i.visualScale)*si(g),x.speed=z,x.moving=h||f,x.motionStrength=Math.min(1,z/v.relativeSpeed),n&&(x.advance=void 0),x}function hm(e,t,a,n=!1){if(t[0]?.drill)return Dh(e,t,a,n);e?.values().next().value?.target.drill&&(e=void 0);const o=new Map,s=[...e?.values()??[]].find(i=>i.target.role==="fixed-wing-screen"&&!i.frozen)?.patrolOrigin??a,r=t.flatMap(i=>{const c=e?.get(i.key);return c?[{target:i,sample:zn(c,a,n)}]:[]});for(const i of t){const c=e?.get(i.key);if(c&&Sn(c.target.position,i.position)<1e-6&&Math.abs(c.target.heading-i.heading)<1e-6&&Math.abs(c.target.visualScale-i.visualScale)<1e-6&&!n&&!c.frozen){o.set(i.key,c);continue}let u=c&&!n?zn(c,a):P0(i);if((!c||c.frozen)&&!n&&i.role==="fixed-wing-screen"&&(u=zn({target:i,from:u,startedAt:a,duration:0,bend:[0,0,0],patrolOrigin:s},a)),!c&&e?.size&&!n){const b=u.position,k=A=>A.target.clearanceRadius/A.target.visualScale*A.sample.visualScale,C=A=>r.some(F=>F.target.domain===i.domain&&Sn(A,F.sample.position)<i.clearanceRadius+k(F)+.3);if(C(b)){const A=Math.atan2(b[2],b[0]),F=r.find(j=>j.target.domain===i.domain&&Sn(b,j.sample.position)<i.clearanceRadius+k(j)+.3),P=F?Math.atan2(F.sample.position[2],F.sample.position[0]):A,E=F?Math.atan2(F.target.position[2],F.target.position[0]):A,D=Math.atan2(Math.sin(E-P),Math.cos(E-P)),T=D===0?-1:-Math.sign(D);let L;if(i.role==="aviation-core"||i.role==="support-core"){const j=Math.cos(A),_=Math.sin(A),N=Math.hypot(i.position[0],i.position[2]),O=r.flatMap($=>{if($.target.domain!==i.domain)return[];const[W,V,G]=$.sample.position,Y=W*j+G*_,re=W**2+G**2+(V-i.position[1])**2-Y**2,te=i.clearanceRadius+k($)+.3;return re>=te**2?[]:[Y+Math.sqrt(te**2-re)+.001]}).filter($=>$>N&&$<=9.2).sort(($,W)=>$-W);for(const $ of O){const W=[j*$,i.position[1],_*$];if(!C(W)){L=W;break}}}for(const j of i.domain==="air"?[10,8.8,7.2,5.5,3.5]:[9.2,8,6.7]){if(L)break;for(let _=1;_<=16&&!L;_++)for(const N of[T,-T]){const O=[Math.cos(A+N*_*Math.PI/12)*j,i.position[1],Math.sin(A+N*_*Math.PI/12)*j];if(!C(O)){L=O;break}}if(L)break}if(L&&(u={...u,position:L},i.role==="fixed-wing-screen")){const j={...i,position:Wr(L,-(a-s)*Ma)};u=zn({target:j,from:u,startedAt:a,duration:0,bend:[0,0,0],patrolOrigin:s},a)}}}c||r.push({target:i,sample:u});const f=i.role==="fixed-wing-screen",h=f?Wr(u.position,-(a-s)*Ma):u.position,g=f?Wr(u.velocity,-(a-s)*Ma):u.velocity,m=f?[g[0]+Ma*h[2],g[1],g[2]-Ma*h[0]]:g,x=Sn(h,i.position),p=In(i.type),w=!n&&(x>1e-6||Math.abs(u.visualScale-i.visualScale)>1e-6)?Math.max(p.minimumDuration,x*1.9/p.relativeSpeed,Math.sqrt(x*6/p.acceleration)):0,M=i.position[0]-h[0],v=i.position[2]-h[2],z=Math.hypot(M,v)||1,y=(tt(i.key)&1)===0?1:-1,d=Math.min(.48,x*.09)*y,S={target:i,from:u,startedAt:a,duration:w,bend:[-v/z*d,0,M/z*d],frozen:n,patrolOrigin:f?s:void 0,localFrom:f?{position:h,velocity:m}:void 0};if((i.role==="surface-screen"||i.role==="undersea-screen"||f)&&Math.hypot(h[0],h[2])>1){const b=Math.hypot(h[0],h[2]),k=Math.atan2(h[2],h[0]),C=Math.atan2(i.position[2],i.position[0]);let A=Math.atan2(Math.sin(C-k),Math.cos(C-k));if(f&&A<-1e-6&&(A+=Math.PI*2),S.polar={fromAngle:k,toAngle:k+A,fromRadius:b,toRadius:Math.hypot(i.position[0],i.position[2]),angularVelocity:(h[0]*m[2]-h[2]*m[0])/b**2,radialVelocity:(h[0]*m[0]+h[2]*m[2])/b},w>0){const F=Math.max(b,S.polar.toRadius),P=E=>{const D=Math.abs(E)*F+Math.abs(b-S.polar.toRadius),T=Math.max(w,D*1.9/p.relativeSpeed,Math.sqrt(D*6/p.acceleration));if(!f)return T;const L=Math.sqrt(1.8*Math.tan(p.maxBank)/F);return Math.max(T,E*1.9/Math.max(.04,L-Ma))};S.duration=P(A),f&&A<.5*S.polar.angularVelocity*S.duration&&(A+=Math.PI*2,S.polar.toAngle=k+A,S.duration=P(A))}}o.set(i.key,S)}for(const i of["surface-screen","undersea-screen","fixed-wing-screen"]){const c=[...o.values()].filter(u=>u.target.role===i&&u.startedAt===a&&u.duration>0&&u!==e?.get(u.target.key)),l=c.reduce((u,f)=>Math.max(u,f.duration),0);c.forEach(u=>{u.duration=l})}return o}function dm(e,t){const a=new Pa(1,t?1:4);a.rotateY(.39),a.rotateX(t?-.43:.15),a.rotateZ(-.16);const n=a.getAttribute("position"),o=new J,s=t?.034:.047;for(let r=0;r<n.count;r++){const{x:i,y:c,z:l}=o.fromBufferAttribute(n,r);o.set(i+s*Math.sin(11*c+7*l),c+s*Math.sin(7*i-13*l),l+s*Math.sin(9*c-8*i)).setLength(e),n.setXYZ(r,o.x,o.y,o.z)}return a.computeVertexNormals(),a}const pm=`
  #include <fog_pars_vertex>
  uniform float uRadius, uClock;
  varying vec2 vDisc;
  varying float vShellDepth;
  varying vec3 vFacet;
  varying float vLight, vCut;
  void main() {
    vec3 origin = modelMatrix[3].xyz;
    vec3 forward = normalize(cameraPosition - origin);
    vec3 east = normalize(cross(abs(forward.y) < .99999 ? vec3(0,1,0) : vec3(0,0,1), forward));
    vec3 north = cross(forward, east);
    vDisc = position.xy / uRadius;
    vShellDepth = position.z / uRadius;
    vFacet = normal;
    // Each face catches light at a slightly different time. Neither the
    // orbital direction nor the phase boundary is moved by the breath.
    vCut = .51*sin(dot(normal,vec3(18.3,9.8,-7.4)))
         + .49*sin(dot(normal,vec3(7.9,-13.5,15.8)));
    float phase = dot(normal,vec3(4.8,2.3,3.9));
    #ifdef CORONA
      // Adjacent planes share a phase at every common vertex. Light
      // eases across the facets without moving the silhouette itself.
      phase = dot(vDisc,vec2(1.6,-.92));
    #endif
    vLight = .61*sin(.203*uClock+phase) + .39*sin(.134*uClock-1.36*phase);
    vec4 mvPosition = viewMatrix * vec4(origin + east * position.x + north * position.y, 1.);
    gl_Position = projectionMatrix * mvPosition;
    // Behind the outer coast and translucent clouds, in front of the stars.
    #ifdef LUNAR
      gl_Position.z = gl_Position.w * DISC_DEPTH;
    #elif defined(USE_FOG)
      // Put the Sun beyond the 208-unit weather dome, including when
      // deck inspection adjusts the near clip plane. Keep the real
      // eye distance below for fog attenuation.
      gl_Position.z = gl_Position.w * min(.999998, -projectionMatrix[2][2] + projectionMatrix[3][2]/284.);
    #else
      // The unobstructed chart has stars at many parallax depths.
      // Only the solid photosphere should mask them.
      gl_Position.z = 0.;
    #endif
    #include <fog_vertex>
  }`,mm=`
  // Broad silver highlands and blue-grey lowlands cross multiple planes.
  // Use both the direction and the face normal to carry the tone over seams.
  float basin(vec2 p, vec2 center, vec2 extent) {
    vec2 d = (p-center)/extent;
    return exp(-dot(d,d));
  }
  void main() {
    vec3 n = vec3(vDisc,sqrt(max(0.,1.-dot(vDisc,vDisc))));
    float lightFacing = dot(n,uSun);
    if (lightFacing <= 0.0) discard;
    vec3 f = normalize(vFacet);
    vec2 p = mix(n.xy,f.xy,.64);
    p += .057*sin(p.yx*9.4+p.xy*5.8)+.046*vCut;
    float plain = .96*basin(p,vec2(-.26,.48),vec2(.32,.31))
                + 1.03*basin(p,vec2(-.65,.04),vec2(.26,.44))
                + .59*basin(p,vec2(-.41,.17),vec2(.36,.18))
                + .87*basin(p,vec2(.26,.42),vec2(.22,.20))
                + .86*basin(p,vec2(.43,.13),vec2(.20,.234))
                + .79*basin(p,vec2(.61,-.12),vec2(.18,.19))
                + .82*basin(p,vec2(.77,.30),vec2(.135,.12))
                + .84*basin(p,vec2(-.31,-.34),vec2(.23,.21))
                + .61*basin(p,vec2(-.59,-.43),vec2(.19,.16));
    float cut = dot(f-n,vec3(-.51,.68,.36));
    float albedo = smoothstep(.06,1.26,plain + .63*cut + .17*vCut + .074*vLight);
    vec3 slate = mix(vec3(.227,.35,.506),vec3(.338,.355,.544),.5+.45*vCut);
    vec3 silver = mix(uTint,slate,albedo*.83);
    float angle = max(.0,dot(f,uSun));
    float incidence = mix(lightFacing,angle,.51);
    float brightness = .54 + .46*sqrt(incidence);
    float shade = (1.-smoothstep(.0,.41,incidence))*(1.-max(.0,uSun.z));
    vec3 moon = silver * brightness * mix(vec3(1.),vec3(.68,.78,.97),shade);
    moon += vec3(.74,.84,1.) * (cut*.57 + .031*vLight + .039*vCut);
    gl_FragColor = vec4(moon,1.);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`;function gm(e,t,a){const n=[],o=(c,l,u)=>{const f=c%12*Math.PI/6;n.push(e*l*Math.cos(f),e*l*Math.sin(f),e*u)},s=c=>o(c,1,0),r=c=>{const l=c%12;o(l+.31,.62+.04*Math.cos(2*l),.78+.05*Math.sin(2*l))};if(a)for(let c=0;c<12;c++)s(c),o(c,t,0),o(c+1,t,0),s(c),o(c+1,t,0),s(c+1);else for(let c=0;c<12;c+=2)r(c),s(c),s(c+1),r(c),s(c+1),r(c+2),r(c+2),s(c+1),s(c+2),o(0,0,1),r(c),r(c+2);const i=new ft;return i.setAttribute("position",new Qe(n,3)),i.computeVertexNormals(),i}const vm=`
  void main() {
    // A peach disc against the brighter light outside. Low-angle light
    // warms the underside, with a few cooler planes along the crown.
    float plane = dot(vFacet,vec3(-.29,.46,.54));
    float light = .34 + .38*plane + .13*vDisc.y + .036*vLight + .035*vCut;
    vec3 limb = mix(vec3(1.,.63,.25),vec3(1.,.39,.19),uTwilight);
    vec3 color = mix(limb,uTint,clamp(light,0.,1.));
    color += vec3(.0,.105,.115)*max(.0,plane);
    gl_FragColor = vec4(color,1.);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,ym=`
  uniform float uExtent;
  uniform vec3 uCrown, uBase;
  void main() {
    vec2 p = vDisc/uExtent;
    float height = smoothstep(-.65,.87,p.y+.08*p.x);
    vec3 color = mix(uBase,uCrown,height);
    // An apothem along each face interpolates linearly from the Sun's
    // rim to the corona's outer edge. The vertices remain shared.
    vec2 q=abs(p);
    vec2 axes=vec2(max(q.x,q.y),min(q.x,q.y));
    float radius=max(dot(axes,vec2(1.,.26794919)),.73205081*(q.x+q.y));
    float nearCore=1.-smoothstep(1./uExtent,1.,radius);
    vec3 pearl=mix(vec3(1.,.97,.76),vec3(1.,.86,.94),height);
    color=mix(color,pearl,.38*nearCore);
    color+=vec3(.0,.028,.059)*vLight*(1.-nearCore);
    float transmission = 1.;
    #ifdef USE_FOG
      #ifdef FOG_EXP2
        transmission = exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);
      #else
        transmission = 1.-smoothstep(fogNear,fogFar,vFogDepth);
      #endif
    #endif
    float light = transmission*uStrength;
    gl_FragColor=vec4(color,light*(.33+.26*nearCore));
    #include <colorspace_fragment>
    gl_FragColor.rgb*=light*(.449+.30*nearCore+.014*vLight);
  }`,wm=`
  uniform float uExtent;
  void main() {
    float r = length(vDisc);
    vec2 direction = vDisc/max(.001,r);
    float lightFacing = .5+.5*uSun.z;
    if (lightFacing <= 0.0) discard;
    float nearest = dot(direction,uSun.xy)+.56*smoothstep(.63,.99,uSun.z);
    float phase = sqrt(lightFacing)*smoothstep(.0,.46,nearest);
    if (r<1. && dot(vec3(vDisc,sqrt(max(0.,1.-r*r))),uSun)<=0.) discard;
    float depth = max(.0,vShellDepth)/sqrt(uExtent*uExtent-1.);
    float cut = .82+.16*vFacet.y+.22*vFacet.x+.11*vLight;
    float extinction = min(1.,depth*depth*depth*depth);
    float strength = phase*uStrength*cut*extinction;
    #ifdef USE_FOG
      #ifdef FOG_EXP2
        strength *= exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);
      #else
        strength *= 1.-smoothstep(fogNear,fogFar,vFogDepth);
      #endif
    #endif
    vec3 tint = uTint*vec3(.58,.73,1.);
    gl_FragColor = vec4(tint,strength);
    #include <colorspace_fragment>
  }`;function wf(e){return e.appearance==="direct through the water surface"?1:e.label==="commanding"?1.03:1.45}function xf(e,t,a){const n=e.kind==="moon",o=e.theme==="light",s=new Yt,r={value:0};s.userData.clock=r;const i=t.appearance==="direct through the water surface"?1:t.label==="commanding"?1.55:1.45,c=t.bodyRadius*(n?i:wf(t)),l=!n&&(e.time==="dawn"||e.time==="dusk"),u=n?o?16774885:15988220:l?o?16772293:16768687:16774593,f={uClock:r,uRadius:{value:c},uStrength:{value:n?t.haloOpacity:Math.sqrt(t.haloOpacity/.34)},uTint:{value:new _e(u)},uExtent:{value:n?1.46:t.haloRadius/t.bodyRadius},...n?{uSun:{value:e.sun}}:{uCrown:{value:new _e(e.time==="dawn"?o?16763882:16762337:l?o?16762061:16757951:16772037)},uBase:{value:new _e(l?16776635:16776419)},uTwilight:{value:l?1:0}}};for(const h of[!0,!1]){const g=h?c*f.uExtent.value:c,m=n?h?wm:mm:h?ym:vm,x=n?h?"moon-illuminated-halo":"moon-illuminated-facets":h?"sun-corona":"sun-photosphere",p=new ht({name:x+"-material",defines:{LUNAR:n,CORONA:!n&&h,DISC_DEPTH:h?".99982":".99975"},uniforms:{...$n.clone(Wn.fog),...f},vertexShader:pm,fragmentShader:`
        #include <fog_pars_fragment>
        varying vec2 vDisc;
        varying float vShellDepth;
        varying vec3 vFacet;
        varying float vLight, vCut;
        uniform float uTwilight, uStrength;
        uniform vec3 uSun, uTint;
        ${m}`,transparent:h,depthTest:!0,depthWrite:!h&&!0,blending:h?n?Jh:N0:Bn,blendSrc:kn,blendDst:f0,fog:!0,toneMapped:!1}),w=n?dm(g,h):gm(c,f.uExtent.value,h),M=new Ue(w,p);M.name=x,M.renderOrder=h?-18:0,s.add(M)}return s}function xm(e,t,a,n="dark"){return xf({kind:"sun",time:e,theme:n},t)}function bm(e,t,a,n,o){const s=e.clone().normalize().negate(),r=Math.abs(s.y)<.99999?new J(0,1,0):new J(0,0,1);r.cross(s).normalize();const i=new J().crossVectors(s,r),c=t.clone().normalize(),l=new J(c.dot(r),c.dot(i),c.dot(s)).normalize(),u=xf({kind:"moon",sun:l,theme:a},n);return u.name="moon-illuminated-phase",u.userData.phaseRendering="illuminated-facets-only",u.userData.illuminationDirection=c,u.userData.illuminatedTowardObserver=l.z,u}const Mm={light:{dawn:[16112076,10401725,5602437],day:[14478317,11128530,5213073],dusk:[15387335,10263210,4940149],night:[3160914,6518665,2571088]},dark:{dawn:[6049881,10844784,3230809],day:[6716803,7904672,3562852],dusk:[4800082,9201778,2965842],night:[1054759,3426136,1451834]}},bf=["air-independent-submarine","long-endurance-submarine"],km=["fleet-aviation-ship","short-deck-aviation-ship","expeditionary-aviation-dock","uncrewed-aviation-ship"],C0=["rotary-surveillance-aircraft","maritime-mission-helicopter","mine-countermeasure-rotorcraft","shipborne-rescue-rotorcraft","heavy-utility-rotorcraft","uncrewed-surveillance-rotorcraft","uncrewed-logistics-aircraft"];function An(e){return e!=="subsurface"&&e!=="stars"}function Sm(e,t,a,n){const o=new Yt,s=bf.includes(e),r=km.includes(e),i=r?1.6:s?.75:1;if(s)o.add(rf(e==="long-endurance-submarine",a==="night",n));else{const l=e==="undersea-systems-tender"||e==="autonomous-mine-support-ship";o.add(sf(r,l,t,a==="night",e,n));const u=of(i,a==="night");return o.add(u),o.userData.wake=u,o}const c=new Ue(new en(.78*i,.803*i,48),new wt({color:a==="night"?8694197:11127233,transparent:!0,opacity:.38,depthWrite:!1,side:qt}));return c.rotation.x=-Math.PI/2,c.position.y=-.24,o.add(c),o.userData.ring=c,o}function zm(e,t,a,n){const o=new Yt,s=C0.includes(e),r=e.includes("uncrewed")?.78:1,i=cf(e,s,t,a==="night",n);if(i.scale.setScalar(r),o.add(i),s){const l=lf(n);l.scale.setScalar(r),l.position.set(.03*r,.32*r,0),o.add(l),o.userData.rotor=l}const c=new Ue(new en(.42*r,.46*r,32),new wt({color:11131343,transparent:!0,opacity:.58,side:qt}));return c.rotation.x=-Math.PI/2,c.position.y=-.25,o.add(c),o.userData.ring=c,o}function Am(e,t,a){const n=new Map;for(const r of t){if(r.medium!=="ice"||r.kind!=="penguin"&&r.kind!=="seal")continue;const i=n.get(r.groupId)??[];i.push(r),n.set(r.groupId,i)}const o=new Map;if(n.size===0)return o;let s=0;for(const[r,i]of n){const c=i[0].kind==="penguin"?Math.max(2.6,Math.sqrt(i.length)*.7):Math.max(2.1,Math.sqrt(i.length)*.8),l=c/Math.cos(Math.PI/8),u=.2*Math.PI+s/n.size*Math.PI*2,f={id:`wildlife-floe-${r}`,x:Math.cos(u)*18,z:Math.sin(u)*18,topY:.16,radius:c},h=E1(l,tt(i[0].groupSeed,r,a),e);h.name=f.id,h.position.set(f.x,f.topY-.12,f.z),h.rotation.y=s*.37,h.userData.wildlifeSupport=f,e.add(h),o.set(r,f),s+=1}return o}function ql(e,t){const a=new Yt;a.name="disclosed-contact";const n=t==="dark"?15770026:11095899,o=new wt({color:n,transparent:!0,opacity:.78,side:qt});if(e.domain==="air"){const i=new Ue(new td(.28,0),o);i.rotation.z=Math.PI/4;const c=new Ue(new Wu(.1,.025,1.05),o);a.add(i,c)}else if(e.domain==="surface"){const i=new Ue(new od(.36,0),o);i.scale.set(1.65,.34,.58),a.add(i)}else{const i=new Ue(new ad(.2,.72,3,6),o);i.rotation.z=Math.PI/2,i.scale.y=.55,a.add(i)}const s=new Ue(new en(.58,.64,24),new wt({color:n,transparent:!0,opacity:.43,side:qt}));s.rotation.x=-Math.PI/2,s.position.y=e.domain==="air"?-.42:-.3,a.add(s);const r=new Ue(new Bu(.2,.62,3),o);return r.position.y=e.domain==="air"?.76:.62,r.rotation.x=Math.PI,a.add(r),a.position.set(e.x,e.y,e.z),a.rotation.y=e.heading,a.scale.setScalar(e.scale),a}function Pm(e,t,a=.056,n=new J(-.58,.74,.34).normalize()){const o=new Pa(330,t==="night"?3:20),s=o.index?o.toNonIndexed():o;s!==o&&o.dispose();const r=s.getAttribute("position"),i=new Float32Array(r.count*3),c=ms(gs[e][t],e,t,a),[l,u,f]=c,h=t==="night"?null:_h(e,t,a,c,n),g=new _e(l),m=new _e(u),x=new _e(f),p=new _e;for(let M=0;M<r.count/3;M++){const v=.965+M*17%9/240;for(let z=0;z<3;z++){const y=M*3+z,d=r.getY(y)/330;h?(h(p,r.getX(y)/330,d,r.getZ(y)/330),p.multiplyScalar(.997+.003*v)):(p.copy(m).lerp(d>0?g:x,Math.abs(d)),p.multiplyScalar(.9+.1*v)),i[y*3]=p.r,i[y*3+1]=p.g,i[y*3+2]=p.b}}s.setAttribute("color",new rt(i,3));const w=new Ue(s,new wt({vertexColors:!0,side:_n,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));return $h(s,t),w.name="faceted-pastel-sky-canopy",w.renderOrder=-30,w.frustumCulled=!1,w}function Cm(e,t){const a=$n.clone(Wn.fog);return new ht({uniforms:{...a,uTime:{value:0},uColor:{value:new _e(t?15200751:12112087)},uOpacity:{value:e.precipitation.opacity},uFallSpeed:{value:e.precipitation.fallSpeed},uStreakLength:{value:e.precipitation.streakLength},uParticleSize:{value:e.precipitation.particleSize},uDrift:{value:new At(e.precipitation.driftX,e.precipitation.driftZ)},uCloudDrift:{value:new At(e.clouds.driftX,e.clouds.driftZ)}},vertexShader:t?`
      #include <common>
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uFallSpeed;
      uniform float uParticleSize;
      uniform vec2 uDrift;
      uniform vec2 uCloudDrift;
      attribute float aVariation;
      attribute float aDepthScale;
      varying float vOpacity;
      attribute float aCloudBase;
      attribute float aSourceDrift;
      void main() {
        vec3 transformed = position;
        float fallSpan = aCloudBase + 1.0;
        transformed.y = mod(position.y + 1.0 - uTime * uFallSpeed, fallSpan) - 1.0;
        float fallen = aCloudBase - transformed.y;
        transformed.x = mod(position.x + uTime * uCloudDrift.x * aSourceDrift + 42.0, 84.0) - 42.0
          + fallen * uDrift.x / max(1.0, uFallSpeed)
          + sin(uTime * (1.25 + aVariation * 1.35) + aVariation * 9.0) * (0.24 + aVariation * 0.48);
        transformed.z = mod(position.z + uTime * uCloudDrift.y * aSourceDrift + 52.0, 48.0) - 52.0
          + fallen * uDrift.y / max(1.0, uFallSpeed);
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = clamp(uParticleSize * aDepthScale * (.35 + aVariation * .48)
          * clamp(22.0 / max(4.0, -mvPosition.z), .58, 1.68), 1.25, 24.0);
        vOpacity = (.61 + .39 * aVariation) * smoothstep(0.0, .65, fallen)
          * smoothstep(-.05, .35, transformed.y);
        #include <fog_vertex>
      }
    `:`
      #include <common>
      #include <fog_pars_vertex>
      uniform float uTime;
      uniform float uFallSpeed;
      uniform float uStreakLength;
      uniform vec2 uDrift;
      uniform vec2 uCloudDrift;
      attribute float aEndpoint;
      varying float vOpacity, vEnd;
      attribute float aCloudBase;
      attribute float aSourceDrift;
      void main() {
        vec3 transformed = position;
        float fallSpan = aCloudBase + 1.0;
        float travelY = mod(position.y + 1.0 - uTime * uFallSpeed, fallSpan) - 1.0;
        float fallen = aCloudBase - travelY;
        transformed.x = mod(position.x + uTime * uCloudDrift.x * aSourceDrift + 42.0, 84.0) - 42.0
          + fallen * uDrift.x / max(1.0, uFallSpeed);
        transformed.z = mod(position.z + uTime * uCloudDrift.y * aSourceDrift + 52.0, 48.0) - 52.0
          + fallen * uDrift.y / max(1.0, uFallSpeed);
        float variation = fract(position.x * 7.1 + position.z * 11.7);
        vEnd = aEndpoint;
        vOpacity = (.40 + .57 * variation) * smoothstep(0.0, .75, fallen)
          * smoothstep(0.0, .6, travelY);
        transformed += aEndpoint * vec3(uDrift.x * .06, -uStreakLength * (.135 + .25 * variation), uDrift.y * .06);
        transformed.y = max(0.0, transformed.y + travelY - position.y);
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:t?`
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vOpacity;
      void main() {
        vec2 point = gl_PointCoord * 2.0 - 1.0;
        float feather = exp(-dot(point, point) * 3.9);
        gl_FragColor = vec4(uColor, uOpacity * vOpacity * feather);
        #include <colorspace_fragment>
        #include <fog_fragment>
        #ifdef USE_FOG
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uColor, .34);
          gl_FragColor.a *= 1.0 - .55 * fogFactor;
        #endif
      }
    `:`
      #include <common>
      #include <fog_pars_fragment>
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vOpacity, vEnd;
      void main() {
        float taper = (.32 + .68 * vEnd) * (1.0 - smoothstep(.83, 1.0, vEnd));
        gl_FragColor = vec4(uColor, uOpacity * vOpacity * taper);
        #include <colorspace_fragment>
        #include <fog_fragment>
        #ifdef USE_FOG
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uColor, .34);
          gl_FragColor.a *= 1.0 - .55 * fogFactor;
        #endif
      }
    `,transparent:!0,depthTest:!0,depthWrite:!1,blending:Bn,fog:!0})}function Mf(e,t){const a=e.shapeSeed%104729/104729*Math.PI*2,n=t==="stratus"||t==="nimbostratus";return new J(1.83+.38*Math.cos(a),n?1.2:(t==="cumulonimbus"?1.86:1.82)+.49*Math.sin(a),1.41)}function Dm(e,t){const a=new Pa(1,3),n=a.getAttribute("position"),o=a.getAttribute("normal").clone();a.setAttribute("aShellNormal",o);const s=new Float32Array(n.count),r=new J(-.45,.78,.43).normalize(),i=new J;for(let l=0;l<n.count;l+=3)i.set(o.getX(l)+o.getX(l+1)+o.getX(l+2),o.getY(l)+o.getY(l+1)+o.getY(l+2),o.getZ(l)+o.getZ(l+1)+o.getZ(l+2)).normalize(),s.fill(.96+.04*i.dot(r),l,l+3);a.setAttribute("aFacetShade",new rt(s,1));const c=Mf(e,t);return a.scale(c.x,c.y,c.z),a}const Ul={day:[16776175,7575481,16776690],dawn:[16766643,6317453,16773068],dusk:[16758921,6444936,16767128],night:[6848427,1647936,9942994]};function Fm(e,t,a,n){const o=e==="nimbostratus"||e==="cumulonimbus",s=a==="dusk"||a==="dawn",r=l0(a,n),i=t==="light",[c,l]=ms(gs[t][a],t,a,n),u=new _e(c).lerp(new _e(l),.45),f=a==="night"?i?.86:.39:i?1.04:.74,[h,g,m]=Ul[a].map((x,p)=>{const w=new _e(x);s&&w.lerp(new _e(Ul.day[p]).multiplyScalar(.62),1-r);const M=e==="cumulonimbus"?.34:o?.57:1;w.lerp(u,p===1?.32:p===0?.12:.04);const v=p===2&&a!=="night"?.38:0;return w.multiplyScalar(ke.lerp(f,1,v)*M)});return{lit:h,shade:g,rim:m}}function Tm(e,t,a,{lit:n,shade:o,rim:s},r){const i=Mf(e,t),c=new ht({uniforms:$n.merge([Wn.fog,{uLit:{value:n},uShadow:{value:o},uRim:{value:s},uSunDirection:{value:a},uExtent:{value:i},uOpacity:{value:e.opacity},uTime:{value:0},uPhase:{value:e.phase},uBreathAmplitude:{value:e.breathAmplitude},uBreathSpeed:{value:e.breathSpeed},uMorphAmplitude:{value:e.morphAmplitude},uMorphSpeed:{value:e.morphSpeed}}]),vertexShader:`
      #include <common>
      #include <fog_pars_vertex>
      uniform vec3 uExtent;
      uniform vec3 uSunDirection;
      uniform float uTime, uPhase, uBreathAmplitude, uBreathSpeed, uMorphAmplitude, uMorphSpeed;
      attribute float aFacetShade;
      attribute vec3 aShellNormal;
      varying vec3 vVaporPosition, vVaporRay;
      varying float vForward;
      varying float vFacet;
      void main() {
        float breath = 1.0 + uBreathAmplitude * sin(uTime * uBreathSpeed + uPhase);
        vec3 transformed = position * vec3(breath, 1.0 / breath, breath);
        transformed += aShellNormal * uMorphAmplitude * sin(uTime * uMorphSpeed + position.x * 2.1 + uPhase);
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        vVaporPosition = position / uExtent;
        vVaporRay = (inverse(modelViewMatrix) * vec4(mvPosition.xyz, 0.0)).xyz / uExtent;
        vec3 eyeRay = normalize((modelMatrix * vec4(transformed, 1.0)).xyz - cameraPosition);
        vForward = pow(max(0.0, dot(eyeRay, uSunDirection)), 4.0);
        vFacet = .48 + .54 * aFacetShade;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <fog_pars_fragment>
      uniform highp sampler3D uVapor;
      #ifdef WIND_DETAIL
        uniform sampler2D uSheet;
        uniform float uPhase;
      #endif
      uniform vec3 uLit, uShadow, uRim;
      uniform float uOpacity;
      varying vec3 vVaporPosition, vVaporRay;
      varying float vForward;
      varying float vFacet;
      void main() {
        vec3 ray = normalize(vVaporRay);
        // Traverse the bounded ellipsoid from the camera-facing surface.
        float along = dot(vVaporPosition, ray);
        float exitDistance = -along + sqrt(max(0.0, along * along + 1.0 - dot(vVaporPosition, vVaporPosition)));
        float stepLength = exitDistance / 12.0;
        vec3 position = vVaporPosition + ray * stepLength * .5;
        // Small wind curls break up the edge without increasing the
        // number of 3-D texture samples per ray. Share the high sheet.
        float shadeDetail = 1.0;
        float fray = 0.0;
        #ifdef WIND_DETAIL
          vec3 center = vVaporPosition - ray * along;
          vec2 uv = center.xy * vec2(.68, .33) + center.z * vec2(.57, -.23) + uPhase;
          vec4 curl = texture2D(uSheet, uv);
          vec4 fine = texture2D(uSheet, uv * 3.18 + curl.rr * .089);
          vec4 edge = texture2D(uSheet, uv * 9.36 + .12 * fine.rr);
          position.xy += (curl.ra - .5) * vec2(.075, .149) + (fine.ra - .5) * vec2(.04, .068);
          fray = (edge.r - .5) * .19 + (fine.r - .5) * .266 + (curl.r - .5) * .21;
          shadeDetail += (curl.g - .5) * .14 + (fine.g - .5) * .12;
        #endif
        vec3 light = vec3(0.0);
        float transmission = 1.0;
        for (int i = 0; i < 12; i++) {
          vec4 air = texture(uVapor, position * .5 + .5);
          vec3 irradiance = air.gba / max(.01, air.r);
          float sky = smoothstep(-.42, .53, position.y + .25 * (irradiance.b - .5));
          float exposed = clamp(.008 + .31 * sky + .78 * irradiance.r + .68 * fray, 0.0, 1.0);
          vec3 pigment = mix(uShadow, uLit, exposed);
          float rim = irradiance.r * (irradiance.g * .47 + vForward * .46);
          pigment = mix(pigment, uRim, rim);
          float density = max(0.0, air.r + fray * .9 * smoothstep(.0,.08,air.r));
          float scatter = 1.0 - exp(-density * stepLength * uOpacity * 6.8);
          light += transmission * scatter * pigment;
          transmission *= 1.0 - scatter;
          if (transmission < .008) break;
          position += ray * stepLength;
        }
        float alpha = 1.0 - transmission;
        if (alpha < .008) discard;
        // Preserve the moving, tessellated shell while integrating
        // soft light all the way from the underside to its sunward face.
        vec3 paint = light / alpha;
        paint = mix(paint,uRim,.094*vForward*(1.-alpha*.68));
        gl_FragColor = vec4(paint*vFacet*shadeDetail, alpha);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,transparent:!0,depthTest:!0,depthWrite:!1,side:$0,blending:Bn,fog:!0,toneMapped:!1}),l=a.clone().applyQuaternion(new ca().setFromEuler(new _i(e.pitch,e.yaw,0)).invert());l.divide(i).divide(new J(e.scaleX,e.scaleY,e.scaleZ)).normalize();const u=_p(e,t,l);return c.uniforms.uVapor={value:u},r&&(c.defines.WIND_DETAIL=1,c.uniforms.uSheet={value:r}),c.addEventListener("dispose",()=>u.dispose()),c}function Br(e,t=!1){e.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vShape, vRay;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vShape = ${t?"vec3(uv * 2.0 - 1.0, 0.0)":"position"};
      vRay = (inverse(modelViewMatrix) * vec4(mvPosition.xyz, 0.0)).xyz;`),a.fragmentShader=`varying vec3 vShape, vRay;
`+a.fragmentShader.replace("#include <opaque_fragment>",(t?`
      vec2 fade = 1.0 - smoothstep(vec2(.04, .21), vec2(1.0), abs(vShape.xy));
      diffuseColor.a *= fade.x * fade.y * (.85 + .15 * sin(vShape.x * 38.0 + vShape.y * 2.0));`:`
      float thickness = abs(dot(normalize(vShape), normalize(vRay)));
      diffuseColor.a *= smoothstep(.28, .96, thickness);`)+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t?"weather-veil":"weather-volume"}function Rm(e,t,a,n,o,s){const r=[],i=[],c=[];if(o==="subsurface"||o==="stars")return{fogBanks:r,cloudLayer:null,cloudMasses:i,precipitation:null,rainCurtains:c,stormLight:null};const l=ut(tt(t.seed,"atmosphere-geometry")),u=Fm(t.clouds.regime,a,n,t.fog.horizonDensity),f=s.clone();f.y=Math.max(n==="night"?.48:.07,f.y),f.normalize();const h=Op(t,f,u.lit,u.shade,u.rim);h&&e.add(h.mesh);const g=new Pa(1,2);t.fog.banks.forEach((v,z)=>{const y=new wt({color:a==="dark"?7505555:14016219,transparent:!0,opacity:v.opacity,depthTest:!0,depthWrite:!1,fog:!0});Br(y);const d=new Ue(g,y);d.name=`drifting-fog-bank-${z+1}`,d.position.set(v.x,v.y,v.z),d.scale.set(v.scaleX,v.scaleY,v.scaleZ),d.renderOrder=-8,d.userData.baseX=v.x,d.userData.baseY=v.y,d.userData.baseZ=v.z,d.userData.phase=v.phase,e.add(d),r.push(d)});let m=null;if(t.clouds.masses.length>0){const v=new Yt;m=v,v.name=`${t.clouds.regime}-cloud-layer`,v.frustumCulled=!1,t.clouds.masses.forEach((z,y)=>{const d=new Ue(Dm(z,t.clouds.regime),Tm(z,t.clouds.regime,f,u,h?.sheetMap));d.name=`${t.clouds.regime}-cohesive-cloud-${y+1}`,d.position.set(z.x,z.y,z.z),d.rotation.set(z.pitch,z.yaw,(l()-.5)*.035),d.scale.set(z.scaleX,z.scaleY,z.scaleZ),d.renderOrder=-12,d.frustumCulled=!1,d.userData.baseX=z.x,d.userData.baseY=z.y,d.userData.baseZ=z.z,d.userData.baseYaw=z.yaw,d.userData.basePitch=z.pitch,d.userData.phase=z.phase,d.userData.driftScale=z.driftScale,v.add(d),i.push(d)}),e.add(v)}let x=null;const p=An(o)?t.precipitation.particleCount:0;if(p>0){const v=t.precipitation.kind==="snow",z=new ft,y=Cm(t,v);if(v){const d=new Float32Array(p*3),S=new Float32Array(p),b=new Float32Array(p),k=new Float32Array(p),C=new Float32Array(p);for(let A=0;A<p;A++){const F=t.precipitation.cells[A%t.precipitation.cells.length];d[A*3]=F.x+(l()-.5)*F.spreadX*2,d[A*3+1]=l()*(F.cloudBaseY+1)-1,d[A*3+2]=F.z+(l()-.5)*F.spreadZ*2,S[A]=l();const P=l();C[A]=P<.12?1.45+l()*.8:P<.5?.92+l()*.48:.58+l()*.38,b[A]=F.cloudBaseY,k[A]=F.driftScale}z.setAttribute("position",new rt(d,3)),z.setAttribute("aVariation",new rt(S,1)),z.setAttribute("aDepthScale",new rt(C,1)),z.setAttribute("aCloudBase",new rt(b,1)),z.setAttribute("aSourceDrift",new rt(k,1)),x={object:new Ja(z,y),material:y}}else{const d=new Float32Array(p*2*3),S=new Float32Array(p*2),b=new Float32Array(p*2),k=new Float32Array(p*2);for(let C=0;C<p;C++){const A=t.precipitation.cells[C%t.precipitation.cells.length],F=A.x+(l()-.5)*A.spreadX*2,P=l()*(A.cloudBaseY+1)-1,E=A.z+(l()-.5)*A.spreadZ*2;d.set([F,P,E,F,P,E],C*6),S[C*2+1]=1,b[C*2]=A.cloudBaseY,b[C*2+1]=A.cloudBaseY,k[C*2]=A.driftScale,k[C*2+1]=A.driftScale}z.setAttribute("position",new rt(d,3)),z.setAttribute("aEndpoint",new rt(S,1)),z.setAttribute("aCloudBase",new rt(b,1)),z.setAttribute("aSourceDrift",new rt(k,1)),x={object:new O0(z,y),material:y}}x.object.name=`${t.precipitation.presentation}-${t.precipitation.kind}`,x.object.renderOrder=2,e.add(x.object)}const w=An(o)?t.precipitation.curtainCount:0;for(let v=0;v<w;v++){const z=t.precipitation.cells[v%t.precipitation.cells.length],y=new Ue(new Ca(z.spreadX*(1.9+t.precipitation.tier*.08),z.cloudBaseY+1),new wt({color:a==="dark"?7770270:10993350,transparent:!0,opacity:.035+t.precipitation.tier*.027,depthTest:!0,depthWrite:!1,side:qt,fog:!0}));Br(y.material,!0),y.name=`rain-curtain-${v+1}`,y.position.set(z.x,(z.cloudBaseY-1)/2,z.z),y.rotation.y=Math.atan2(t.precipitation.driftX,-t.precipitation.driftZ||1),y.renderOrder=-5,y.userData.baseX=y.position.x,y.userData.baseZ=y.position.z,y.userData.cloudIndex=z.cloudIndex,e.add(y),c.push(y)}let M=null;return t.stormLight.visible&&(M=new Ue(new Pa(5.5,1),new wt({color:t.stormLight.color,transparent:!0,opacity:t.stormLight.baseOpacity,depthTest:!0,depthWrite:!1,side:_n,blending:Bn,fog:!0})),Br(M.material),M.name="localized-cloud-interior-storm-light",M.position.set(12,10.5,-18),M.scale.set(1.8,.72,1.3),M.renderOrder=-7,e.add(M)),{fogBanks:r,cloudLayer:m,cloudMasses:i,precipitation:x,rainCurtains:c,stormLight:M,upperTime:h?.time}}function yn(e,t,a){return((e-t)%a+a)%a+t}function Em(e,t,a,n){const o=n?0:Math.max(0,a);e.upperTime&&(e.upperTime.value=o);for(let s=0;s<e.fogBanks.length;s++){const r=e.fogBanks[s];r.position.x=yn(r.userData.baseX+t.fog.driftX*o,-30,60),r.position.z=yn(r.userData.baseZ+t.fog.driftZ*o,-30,60),r.position.y=r.userData.baseY+(n?0:Math.sin(o*.055+r.userData.phase)*.06)}for(let s=0;s<e.cloudMasses.length;s++){const r=e.cloudMasses[s],i=r.userData.phase,c=r.userData.driftScale,l=Math.sin(o*t.clouds.speed*.54+i),u=Math.sin(o*t.clouds.speed*.31+i*1.47+s*.29);r.position.x=n?r.userData.baseX:yn(r.userData.baseX+t.clouds.driftX*o*c,-42,84),r.position.z=n?r.userData.baseZ:yn(r.userData.baseZ+t.clouds.driftZ*o*c,-52,48),r.position.y=r.userData.baseY+(n?0:(l*.68+u*.32)*.16),r.rotation.y=r.userData.baseYaw+(n?0:l*.018),r.rotation.x=r.userData.basePitch+(n?0:u*.009),r.material instanceof ht&&(r.material.uniforms.uTime.value=o)}e.precipitation&&(e.precipitation.material.uniforms.uTime.value=o);for(let s=0;s<e.rainCurtains.length;s++){const r=e.rainCurtains[s],i=e.cloudMasses[r.userData.cloudIndex];r.position.x=i?i.position.x+t.precipitation.driftX*.16:yn(r.userData.baseX+t.precipitation.driftX*o*.16,-24,48),r.position.z=i?i.position.z+t.precipitation.driftZ*.16:yn(r.userData.baseZ+t.precipitation.driftZ*o*.16,-28,48),r.material instanceof wt&&(r.material.opacity=.035+t.precipitation.tier*.027+(n?0:Math.sin(o*.17+s)*.008))}if(e.stormLight?.material instanceof wt){const s=Math.sin(o/t.stormLight.minCycleSeconds*Math.PI*2+t.stormLight.phase),r=Math.sin(o/(t.stormLight.minCycleSeconds*1.73)*Math.PI*2+t.stormLight.phase*.61),i=n?0:Math.max(0,Math.min(1,.5+s*.36+r*.14)),c=i*i*(3-2*i);e.stormLight.material.opacity=t.stormLight.baseOpacity+(t.stormLight.peakOpacity-t.stormLight.baseOpacity)*c}}const ri={surfaceVisible:!1,depthVisible:!1,opacity:0};function*Lm(e){const{scene:t,colors:a,theme:n,viewLayer:o,starfieldPlan:s,contactPlan:r,wavePlan:i,auroraPlan:c,atmospherePlan:l,time:u,climate:f,region:h,exerciseId:g,lifeProfile:m,wildlifePlan:x,displayedFleet:p,displayedAirWing:w,result:M}=e,v=e.solarDirection??new J(-.58,.74,.34).normalize(),z=e.painting??Wh(f,u),y=o==="subsurface"?null:Pm(n,u,l.fog.horizonDensity,v),d={chartSeed:s.seed,skySeed:e.skySeed??s.seed,theme:n,time:u,region:h,sun:v,moon:e.lunarDirection??new J(0,-1,0),fog:l.fog.horizonDensity,pigments:zu[z]};let S,b=0,k=!1;y&&t.add(y);const C=y?ll(e.paintTextures,d,y.material):null;if(yield,y&&C){if(xr(y.material,C.probe),t.fog){const[,je,We]=ms(gs[n][u],n,u,l.fog.horizonDensity);t.fog.color.setHex(We).lerp(new _e(je),.18),l.clouds.regime==="cumulonimbus"&&t.fog.color.multiplyScalar(.63),t.add(qp(t.fog.color,l.fog.horizonDensity))}const se=Cu(u,o,s.nebulae.length,l.fog.horizonDensity,l.clouds.regime),we=l.fog.horizonDensity<.016&&["clear","cumulus","altocumulus"].includes(l.clouds.regime);k=we&&u!=="night"&&(o==="air"||o==="surface");const ye=o==="stars"||o==="sky"||o==="surface"&&!k&&se>0;Rh(y.material,se,n==="light",Du(o,c.visible),e.paintTextures,e.onPaintReady,z,s.stars,u,l.clouds,e.skyRenderer??(f==="ocean"?"depth":"veils"),o==="sky"&&we,v,k,e.skySeed??s.seed,y,l.fog.horizonDensity,s.seed,ye),y.material.userData.paintable=ye&&y.children.length>0;const Le=o==="stars",Pe=1-ke.smoothstep(l.fog.horizonDensity,.009,.038);if(b=Le?1:Pe*(u==="night"?.63:u==="day"?.1:.29),b>.04){S=am(C.worlds,v,b,y.material.userData.skyClock,k);for(const je of S)y.add(je)}}yield;const A=s.stars.length||s.nebulae.length?Eh(t,s,{...ul,intensity:ul.intensity*{night:1,dusk:.35,dawn:.3,day:.06}[u]},Fu(o,u)):null;if(S&&C&&y){const se=A?.starBatches.length?S.map(nm):[];if(A)for(const Le of se)A.root.add(Le);const we=y.material.userData.skyClock,ye=S.length>1?Hp(C,S,se,v):null;if(C.comet){const Le=Lh(C.comet,b,we);k&&(Le.renderOrder-=1),y.add(Le);const Pe=se.length?jh(Le):void 0;Pe&&A?.root.add(Pe);const je=Ih(C.comet,C.plan,v,Le,Pe);we.sampleOrbit=We=>{ye?.(We),je(We)}}else ye&&(we.sampleOrbit=ye)}yield;const F=o==="stars"?1:i.gridSegments*(o==="surface"||o==="air"?2:1),P=new Ca(85,85,F,F),E=P.attributes.position;if(o==="surface"||o==="air"){const se=P.parameters.width/2,we=se*.8,ye=new Float32Array(E.count).fill(1);for(let Le=0;Le<E.count;Le++){const Pe=E.getX(Le),je=E.getY(Le),We=Math.max(Math.abs(Pe),Math.abs(je));if(We<=we)continue;const Z=(We-we)/(se-we),ae=1+Z*Z*(240/Math.hypot(Pe,je)-1);E.setXY(Le,Pe*ae,je*ae),ye[Le]=1-ke.smoothstep(We*ae,we,86)}P.setAttribute("waveDetail",new rt(ye,1))}E.setUsage(ot),P.setAttribute("color",new Qe(E.count*3,3).setUsage(ot)),Z1(P,i,new _e(a[2]),0),P.computeVertexNormals();const D=new Ko({color:16777215,roughness:o==="subsurface"?.46:.63,metalness:.05,transparent:!0,vertexColors:!0,flatShading:o==="subsurface",opacity:o==="subsurface"?.38:o==="sky"?.82:.96,depthWrite:o!=="subsurface",side:qt}),T=C??ll(e.paintTextures,d,D);xr(D,T.probe);const L=ms(gs[n][u],n,u,l.fog.horizonDensity),[,j,_]=L,N=new _e(j).lerp(new _e(_),.54),O=o==="stars"?{value:0}:o==="subsurface"?Q1(D,i):a1(D,i,u,{colors:L,atmosphere:l,light:e.waterLight,painting:z,aurora:c.visible?c.intensity:0},n==="light",e.paintTextures,e.onPaintReady),$=new Ue(P,D);$.name="low-poly-water",$.renderOrder=0,$.rotation.x=-Math.PI/2,$.receiveShadow=!0,$.visible=o!=="stars",t.add($);let W=null;if(i.foamPatches.length&&o!=="subsurface"&&o!=="stars"){const se=J1(),we=new wt({color:N.clone().lerp(new _e(15070697),u==="night"?.2:.58),transparent:!0,opacity:u==="night"?.35:.6,depthWrite:!1,side:qt});W=new Bt(se,we,i.foamPatches.length),W.instanceMatrix.setUsage(ot),W.name="low-poly-whitecaps",W.frustumCulled=!1,W.renderOrder=3,t.add(W)}let V=null;if(c.visible&&o!=="stars"&&o!=="subsurface"&&(V=ap(t,c)),l.stormLight.visible&&o!=="subsurface"&&o!=="stars"){const se=[[0,10.6],[.23,9.47],[.12,9.42],[.62,8.55],[.49,8.51],[.71,8.11],[.47,7.39],[.65,7.34],[.38,6.76],[.19,6.69],[-.09,5.81],[-.34,5.76],[-.5,5.29],[-.39,5.24],[-.73,4.72]],we=[],ye=je=>{for(let We=1;We<je.length;We++)we.push(...je[We-1],0,...je[We],0)};ye(se),ye([se[5],[1.1,7.87],[1.29,7.35],[1.61,7.12]]),ye([se[8],[0,6.48],[-.25,6.44],[-.69,5.95]]);const Le=new ft;Le.setAttribute("position",new Qe(we,3));const Pe=new O0(Le,new ed({color:15922687,transparent:!0,opacity:.62,depthWrite:!1}));Pe.position.set(12,0,-18),t.add(Pe)}let G=null,Y=[],re=null;if(o==="subsurface"){const se=ut(tt(g,h,f,"silt"));yield,re=yield*R1({currentSpeed:e.currentSpeed,scene:t,water:D,clock:O,profile:m,time:u,polar:f!=="ocean",lightTheme:n==="light",rockSeed:tt(g,h,f,"rocks"),light:e.waterLight});const we=520,ye=new Float32Array(we*3);for(let We=0;We<we;We++)ye[We*3]=(se()-.5)*42,ye[We*3+1]=-6+se()*5.4,ye[We*3+2]=(se()-.5)*42;const Le=new ft;Le.setAttribute("position",new rt(ye,3));const Pe=new Lu({color:n==="dark"?8826800:12112331,size:.063,transparent:!0,opacity:.45,depthWrite:!1});Pe.onBeforeCompile=We=>{We.fragmentShader=We.fragmentShader.replace("#include <opaque_fragment>",`
        diffuseColor.a *= 1.0 - smoothstep(0.05, 0.50, length(gl_PointCoord - 0.5));
        #include <opaque_fragment>
      `)},G=new Ja(Le,Pe),t.add(G);const je=f==="ocean"?n==="dark"?8235178:12046536:n==="dark"?9547452:12966104;Y=Ep(m,tt(g,h,f,"fauna"),je,t)}yield;const te=Y0(x,o),oe=Am(t,te,n);f!=="ocean"&&o!=="subsurface"&&o!=="stars"&&t.add(Gp(tt(g,h,f,"ice"),15-oe.size,v,u==="night"));const le=te.map(se=>{const we=Fd(se,n,t),ye=oe.get(se.groupId);return se.medium==="ice"&&ye&&(we.userData.support=ye,we.userData.baseX=ye.x,we.userData.baseY=ye.topY,we.userData.baseZ=ye.z,we.position.set(ye.x,ye.topY,ye.z)),t.add(we),we}),R=new hl(64,32,16777215,16777215);R.name="non-painting-surface-grid-reference",R.position.y=.06,R.visible=ri.surfaceVisible,R.material.transparent=!0,R.material.opacity=ri.opacity,R.material.colorWrite=!1,R.material.depthWrite=!1,t.add(R);const B=new hl(58,29,16777215,16777215);B.name="non-painting-depth-grid-reference",B.position.y=-6.18,B.visible=ri.depthVisible,B.material.transparent=!0,B.material.opacity=ri.opacity,B.material.colorWrite=!1,B.material.depthWrite=!1,t.add(B);const H=e.formationPlan??vf(p,w),ue=fp(l.fog.horizonDensity,l.precipitation.tier);function ie(se){for(const we of se.children)we instanceof Ue&&we.material instanceof Ko&&(we.material.userData.marineSky=N,xr(we.material,T.probe))}const Q=[];if(yield,o!=="stars")for(const se of H){if(se.domain==="air")continue;const{type:we}=se,ye=bf.includes(we);if(o==="subsurface"&&!ye)continue;const Le=Sm(we,M===!0?8630182:9084837,u,t);ie(Le),M0(Le,b0(tt(g,se.key),u,ye?"submarine":"ship",ue)),Le.position.fromArray(se.position),Le.rotation.y=se.heading,Le.scale.setScalar(se.visualScale),Le.userData.baseY=se.position[1],Le.userData.formationUnit=se,t.add(Le),Q.push(Le),Q.length%8===0&&(yield)}const be=[];if(o!=="subsurface"&&o!=="stars")for(const se of H){if(se.domain!=="air")continue;const{type:we}=se,ye=zm(we,M===!0?8635062:9549487,u,t);ie(ye),M0(ye,b0(tt(g,se.key),u,"aircraft",ue)),ye.position.fromArray(se.position),ye.rotation.y=se.heading,ye.scale.setScalar(se.visualScale),ye.userData.baseY=se.position[1],ye.userData.baseX=ye.position.x,ye.userData.formationUnit=se,t.add(ye),be.push(ye),be.length%8===0&&(yield)}yield;const Fe=new Map;if(o==="surface"||o==="air")for(const se of["surface","air"]){const we=Si(r,se);if(!we.length)continue;const ye=new Yt;ye.name=`disclosed-${se}-contacts`,ye.visible=se===o;for(const Le of we)ye.add(ql(Le,n));Fe.set(se,ye),t.add(ye)}else Si(r,o).forEach(se=>t.add(ql(se,n)));function de(se){for(const[we,ye]of Fe)ye.visible=we===se}const Me=Rm(t,l,n,u,o,v);return{setAboveWaterView:de,skyCanopy:y,water:$,waterGeometry:P,crestClock:O,wavePlan:i,foamMesh:W,auroraEngine:V,underseaSilt:G,seabed:re,seaCreatures:Y,wildlife:le,ships:Q,aircraft:be,atmosphere:Me,starfield:A}}const Nr=[{maximum:22.5,name:"new moon",glyph:"🌑"},{maximum:67.5,name:"waxing crescent",glyph:"🌒"},{maximum:112.5,name:"first quarter",glyph:"🌓"},{maximum:157.5,name:"waxing gibbous",glyph:"🌔"},{maximum:202.5,name:"full moon",glyph:"🌕"},{maximum:247.5,name:"waning gibbous",glyph:"🌖"},{maximum:292.5,name:"last quarter",glyph:"🌗"},{maximum:337.5,name:"waning crescent",glyph:"🌘"},{maximum:360,name:"new moon",glyph:"🌑"}];function jm(e,t,a){const n=t==="dawn"?6:t==="day"?13:t==="dusk"?18:23,o=Date.parse(`${e}T00:00:00.000Z`);return new Date(o+(n-a/15)*60*60*1e3)}function Vl(e,t,a){const n=Gd(e,t,a,!0,!0),o=Yd(t,a,n.ra,n.dec,"normal");return{altitude:o.altitude,azimuth:o.azimuth,aboveHorizon:o.altitude>=-.8}}function Im(e,t,a,n){const o=jm(e,t,n),s=new qd(a,n,0),r=Ud(o),i=Vd(kr.Moon,o).phase_fraction,c=Nr.find(l=>r<l.maximum)??Nr[Nr.length-1];return{date:o,localTimeLabel:`${e} · ${t==="dawn"?"06:00":t==="day"?"13:00":t==="dusk"?"18:00":"23:00"} local time`,observer:{latitude:a,longitude:n},sun:Vl(kr.Sun,o,s),moon:{...Vl(kr.Moon,o,s),phaseAngle:r,illumination:i,phaseName:c.name,phaseGlyph:c.glyph,waxing:r<180}}}function D0(e,t){const a=e*Math.PI/180,n=t*Math.PI/180,o=Math.cos(n);return{x:Math.sin(a)*o,y:Math.sin(n),z:-Math.cos(a)*o}}function _m(e,t=!1,a=12){const n=Math.max(6,Math.min(24,Math.floor(Number.isFinite(a)?a:12))),o=((Number.isFinite(e)?e:0)%360+360)%360,s=o*Math.PI/180;if((1-Math.cos(s))/2<5e-4)return"";const i=o>0&&o<180,c=i?1:-1,l=i?1:-1,u=[],f=g=>Math.round(g*1e3)/1e3,h=g=>f(t?-g:g);for(let g=0;g<=n;g+=1){const m=-1+g*2/n,x=Math.sqrt(Math.max(0,1-m*m));u.push([h(c*x),f(m)])}for(let g=n;g>=0;g-=1){const m=-1+g*2/n,x=Math.sqrt(Math.max(0,1-m*m)),p=l*Math.cos(s)*x;u.push([h(p),f(m)])}return u.map(([g,m],x)=>`${x===0?"M":"L"}${g} ${m}`).join(" ")+" Z"}function Gl(e){const t=["N","NE","E","SE","S","SW","W","NW"];return t[Math.round((e%360+360)%360/45)%t.length]}const Tn=1536,Go=15,Yo=48,Rn=Tn/Yo*Go*6;function $m(){const e=new Uint16Array(2*Yo*Rn);let t=0;for(let a=1;a<=Tn;a++)for(let n=1;n<=Go;n++){const o=a*(Go+1)+n;e[t++]=o-Go-2,e[t++]=o-1,e[t++]=o,e[t++]=o,e[t++]=o-Go-1,e[t++]=o-Go-2}return e.copyWithin(Yo*Rn,0,Yo*Rn),new rt(e,1)}function Wm(e){const t=e.geometry,a=t.getAttribute("position"),n=Tn/Yo,o=new J,s=Array.from({length:Yo},(c,l)=>{const u=new Ln,f=l*n*(Go+1),h=f+(n+1)*(Go+1);for(let g=f;g<h;g++)u.expandByPoint(o.fromBufferAttribute(a,g));return u.expandByScalar(.01)}),r=new yt,i=new ys;e.onBeforeRender=(c,l,u)=>{r.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(r);let f=-1,h=-1,g=0,m=0;for(let p=0;p<Yo;p++)i.intersectsBox(s[p])&&(f<0?f=p:p-h-1>m&&(m=p-h-1,g=p),h=p);if(f<0){t.setDrawRange(0,0);return}const x=f+Yo-h-1;x>=m&&(m=x,g=f),t.setDrawRange(g*Rn,(Yo-m)*Rn)}}function Bm(e,t,a,n,o){const s=ut(tt(e,"high coast")),r=t==="night",i=t==="dawn"||t==="dusk",c=new _e(r?793650:i?3157063:1917009),l=new _e(r?4279912:i?16163193:o?7508124:11060691),u=new _e(r?5333893:i?16236702:13689578),f=new Yt;f.name="outer-islands";const h=$m(),g=Nm(c,l,u,a,r,i,n,o),{smoothstep:m,clamp:x}=ke,p=new J,w=Math.PI*2;for(let M=0;M<3;M++){const v=[],z=[],y=142-36*M,d=Array.from({length:22},()=>[s()*w,.04+s()*.2,.018+s()*.153]);d.push([-.54,.23,.135],[-1.65,.2,.103]);const S=s()*w;for(let C=0;C<=Tn;C++){const A=C%Tn*w/Tn;let F=0;for(const[L,j,_]of d){const N=Math.abs(A-L),O=Math.min(N,Math.abs(N-w));F=Math.max(F,_*Math.max(0,1-O/(j*1.5)))}const P=Math.cos(A*13+S)*.012+Math.sin(A*33+S)*.007+Math.sin(A*93+S)*.005+Math.sin(A*271+S)*.0022+Math.sin(A*471-S*3)*.0016+Math.sin(A*661+S)*84e-5,E=m(Math.abs(A-4.925),.03,.33),D=(F+P)*(1-.23*M)*(.17+.83*E)-.005*M,T=Math.sin(A*57+S)+.55*Math.sin(A*148)+.29*Math.sin(A*329);for(let L=0;L<=Go;L++){const j=L/Go,_=Math.min(1,j*1.25)-Math.max(0,j-.8)*5.4,N=y*(1+.17*(j-.75)+.045*Math.sin(A*9+S)+.014*T),O=A+.023*Math.sin(19*A+S)*(1-j),$=y*(D*_+.004*Math.sin(85*O+j*5)+.003*T-.008);p.set(Math.sin(O)*N,$,-Math.cos(O)*N),v.push(p.x,p.y,p.z);const W=x(.37+.25*T+.2*Math.cos(O*28+S),.04,.96);z.push($/y,W,M*.5)}}const b=new ft;b.setAttribute("position",new Qe(v,3)),b.setAttribute("aRelief",new Qe(z,3)),b.setIndex(h),b.setDrawRange(0,Yo*Rn);const k=new Ue(b,g);Wm(k),f.add(k)}return f}function Nm(e,t,a,n,o,s,r,i){return new ht({uniforms:{uBlue:{value:e},uHaze:{value:t},uSnow:{value:a},uSun:{value:n},uSnowline:{value:r?.042:.126},uWeather:{value:i?.37:0},uGrazing:{value:s?1:0},uDay:{value:o?.19:1}},vertexShader:`
      attribute vec3 aRelief;
      varying vec3 vRelief, vTerrain;
      void main() {
        vTerrain = position;
        vRelief = aRelief;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 uBlue, uHaze, uSnow, uSun;
      uniform float uSnowline, uWeather, uGrazing, uDay;
      varying vec3 vRelief, vTerrain;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float noise2(vec2 p) {
        vec2 cell = floor(p), t = smoothstep(0.0,1.0,fract(p));
        return mix(mix(hash(cell), hash(cell+vec2(1.,0.)),t.x),
          mix(hash(cell+vec2(0.,1.)),hash(cell+1.0), t.x),t.y);
      }
      void main() {
        float elevation = vRelief.x, nearBand = vRelief.z;
        vec2 radial = normalize(vTerrain.xz);
        vec2 q = vec2(atan(radial.x,-radial.y), elevation);
        float slope = noise2(q*43.0) - .5;
        float gully = noise2(q*vec2(157.,50.) + slope*1.6);
        vec2 grit = q*vec2(408.,161.) + 2.3*gully + slope*3.;
        float talus = noise2(grit) * .67 + noise2(grit*2.43) * .33;
        float ridge = .62 * gully + .38 * talus;
        float facing = dot(radial, uSun.xz);
        float direct = dot(vec2(-radial.y, radial.x),uSun.xz);
        float face = smoothstep(.19,.91,vRelief.y*.62 + .74*ridge + .34*slope + .21*direct);
        float rim = pow(max(.0, facing),5.) * uGrazing;
        float snow = smoothstep(uSnowline - .019, uSnowline + .009,
          elevation + .049 * (ridge-.5) - .027 * slope + .026 * (talus-.5));
        vec3 rock = uBlue * (.41 + .8 * face + .19 * talus);
        rock += uSnow * (.041 + .069 * uGrazing) * uDay * face * face;
        rock = mix(rock, uSnow * (.16 + .57 * face), snow * (.54 + .36 * ridge));
        // Each ridge catches warm light while the intervening valleys
        // disappear into the cooler band of mist above the sea.
        float valley = exp(-max(.0,elevation) * 45.);
        float haze = .48 - .365*nearBand + uWeather + .27*valley + .13*rim;
        haze += (.032 + valley * .068) * (noise2(q*vec2(28.,281.))-.5);
        vec3 air = mix(uHaze, uSnow, .52 * rim);
        vec3 terrain = mix(rock, air, clamp(haze,.02,.93));
        gl_FragColor = vec4(terrain,1.0);
        #include <colorspace_fragment>
      }`,fog:!1,side:qt,toneMapped:!1})}const ka=fs,F0=4096,Or=new Array(4);let Om=0;function qm(e){return(e%24+24)%24}function kf(e,t){return .8*e-.6*t}function K0(e,t){const a=e-(t-11)*2.8,n=Math.min(1,t/2,(24-t)/2),o=(s,r)=>Math.exp(-s*s/(r*r));return n*n*(3.3*o(a,a>0?3.6:7.5)-.74*o(a-6.1,5.1)-.52*o(a+11,4.5)+1.32*o(a+16,5.2))}const Aa=(e,t,a)=>K0(kf(e,t),a);function Um(e){const a=e.components.map(o=>{const s=.22*o.directionX*o.frequency,r=.22*o.directionY*o.frequency;return{c:o,sx:Math.sin(s),cx:Math.cos(s),sy:Math.sin(r),cy:Math.cos(r)}}),n={height:0,x:0,y:0};return(o,s,r,i)=>{let c=0,l=0,u=0;for(const{c:f,sx:h,cx:g,sy:m,cy:x}of a){const p=(o*f.directionX+s*f.directionY)*f.frequency-r*f.angularSpeed+f.phase,w=Math.sin(p),M=Math.cos(p);c+=ps(w,M,f.steepness,f.amplitude),l+=ps(w*g+M*h,M*g-w*h,f.steepness,f.amplitude),u+=ps(w*x+M*m,M*x-w*m,f.steepness,f.amplitude)}return i!==void 0&&(c+=Aa(o,s,i),l+=Aa(o+.22,s,i),u+=Aa(o,s+.22,i)),n.height=c,n.x=(l-c)/.22,n.y=(u-c)/.22,n}}function ps(e,t,a,n){const o=Math.max(0,e);return n*(e+.36*a*e*t+.22*a*(o*o*o-.1875))}function Vm(e,t){const a=e.y,n=Math.cos(a),o=Math.sin(a),s=Math.atan(t.x*n+t.y*o)*.38,r=Math.atan(t.y*n-t.x*o)*.32;e.set(e.x+r,a,e.z+s,"YZX")}let ya;function Gm(e,t=!0){const a=e.index.array,n=e.attributes.position.array,o=e.attributes.normal,s=o.array;if(t&&ka&&n instanceof Float32Array&&s instanceof Float32Array&&n.length<=3*F0&&s.length===n.length&&a.length<=6*F0){const r=ka.memory.buffer;if((!ya||ya.vertices.buffer!==r||ya.vertices.length!==n.length||ya.faces.length!==a.length)&&(ya={faces:new Uint32Array(r,ka.ocean_buffer(5,0),a.length),vertices:new Float32Array(r,ka.ocean_buffer(6,0),n.length),out:new Float32Array(r,ka.ocean_buffer(7,0),s.length)}),ya.faces.set(a),ya.vertices.set(n),ka.ocean_normals(n.length/3,a.length)){s.set(ya.out),o.needsUpdate=!0;return}}s.fill(0);for(let r=0;r<a.length;r+=3){const i=a[r]*3,c=a[r+1]*3,l=a[r+2]*3,u=n[l]-n[c],f=n[l+1]-n[c+1],h=n[l+2]-n[c+2],g=n[i]-n[c],m=n[i+1]-n[c+1],x=n[i+2]-n[c+2],p=f*x-h*m,w=h*g-u*x,M=u*m-f*g;s[i]+=p,s[i+1]+=w,s[i+2]+=M,s[c]+=p,s[c+1]+=w,s[c+2]+=M,s[l]+=p,s[l+1]+=w,s[l+2]+=M}for(let r=0;r<s.length;r+=3){const i=s[r],c=s[r+1],l=s[r+2],u=1/(Math.sqrt(i*i+c*c+l*l)||1);s[r]=i*u,s[r+1]=c*u,s[r+2]=l*u}o.needsUpdate=!0}function Ym(e,t,a,n){const o=e.geometry,s=o.getAttribute("position"),r=new rt(new Float32Array(s.count),1).setUsage(ot);for(let h=0;h<s.count;h++)r.setX(h,s.getZ(h));o.setAttribute("seaElevation",r);const i=h=>`attribute float seaElevation;
`+h.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=seaElevation;`),c=e.material,l=c.onBeforeCompile,u=c.customProgramCacheKey(),f=n&&!o.hasAttribute("surge");if(c.customProgramCacheKey=()=>u+(f?"-wave-tint":"-wave-height"),c.onBeforeCompile=(h,g)=>{l.call(c,h,g),h.vertexShader=i(h.vertexShader),f&&(h.uniforms.oceanBase={value:a},h.uniforms.inverseAmplitude={value:1/Math.max(.08,t.peakToTrough*.5)},h.vertexShader=`uniform vec3 oceanBase; uniform float inverseAmplitude;
`+h.vertexShader.replace("#include <color_vertex>",`
        float ratio=clamp(seaElevation*inverseAmplitude,-1.,1.);
        float cap=max(0.,ratio-.2);
        float shine=max(0.,ratio+.3)*.085+cap*cap*.25;
        vColor=oceanBase*(1.+min(0.,ratio)*.26)+shine*vec3(.53,.77,.87);
        `))},c.depthWrite){const h=new Ii({side:c.side,colorWrite:!1});h.customProgramCacheKey=()=>"displaced-water-depth",h.onBeforeCompile=g=>{g.vertexShader=i(g.vertexShader)},e.customDepthMaterial=h,c.addEventListener("dispose",()=>h.dispose())}return Hm(o,t,a,n&&!f)}function Hm(e,t,a,n,o=!0){const s=e.getAttribute("position"),r=e.getAttribute("color"),i=e.getAttribute("waveDetail")?.array,c=e.getAttribute("surge"),l=e.getAttribute("seaElevation");if(o&&ka&&s.count>0&&s.count<=F0&&t.components.length<=3&&s.array instanceof Float32Array&&s.array.length===s.count*3&&(!n||r?.array.length===s.count*3)){let m=function(){const d=p.memory.buffer,S=(b,k=1)=>new Float32Array(d,p.ocean_buffer(b,w),k*s.count);return{position:S(0,3),detail:S(1),elevation:l?S(2):null,rise:c?S(3):null,tint:n?S(4,3):null}},x=function(){if(y.position.set(s.array),i?y.detail.set(i):y.detail.fill(1),!p.ocean_begin(w,s.count))throw new Error("Invalid ocean grid");for(const d of t.components)if(!p.ocean_wave(w,d.directionX,d.directionY,d.frequency,d.phase,d.angularSpeed,d.steepness,d.amplitude))throw new Error("Invalid wave count");Or[w]=M};const p=ka,w=Om++%Or.length,M=Symbol(),v=(c?1:0)|(n?2:0),z=1/Math.max(.08,t.peakToTrough*.5);let y=m();return x(),(d,S)=>{if(y.position.buffer!==p.memory.buffer&&(y=m()),Or[w]!==M&&x(),!p.ocean_step(w,d,S,v,z,a.r,a.g,a.b))throw new Error("Ocean grid was not prepared");s.array.set(y.position),y.elevation?(l.array.set(y.elevation),l.needsUpdate=!0):s.needsUpdate=!0,y.rise&&(c.array.set(y.rise),c.needsUpdate=!0),y.tint&&(r.array.set(y.tint),r.needsUpdate=!0)}}const u=new Float64Array(s.count),f=c?Float32Array.from(u,(m,x)=>kf(s.getX(x),s.getY(x))):null,h=t.components.map(m=>{const x=new Float64Array(s.count),p=new Float64Array(s.count);for(let w=0;w<s.count;w++){const M=(s.getX(w)*m.directionX+s.getY(w)*m.directionY)*m.frequency+m.phase;x[w]=Math.sin(M),p[w]=Math.cos(M)}return{c:m,sin:x,cos:p}}),g=1/Math.max(.08,t.peakToTrough*.5);return(m,x)=>{u.fill(0);for(const{c:p,sin:w,cos:M}of h){const v=Math.cos(p.angularSpeed*m),z=Math.sin(p.angularSpeed*m),y=p.steepness;for(let d=0;d<u.length;d++){const S=w[d]*v-M[d]*z;u[d]+=ps(S,M[d]*v+w[d]*z,y,p.amplitude)}}for(let p=0;p<s.count;p++){const w=i?.[p]??1,M=u[p]*w,v=f?K0(f[p],x)*w:0;if(c&&c.setX(p,v),s.setZ(p,M+v),l&&l.setX(p,M+v),!n)continue;const z=Math.min(1,Math.max(-1,M*g)),y=Math.max(0,z-.2),d=Math.max(0,z+.3)*.085+y*y*.25,S=1+Math.min(0,z)*.26;r.setXYZ(p,a.r*S+d*.53,a.g*S+d*.77,a.b*S+d*.87)}l?l.needsUpdate=!0:s.needsUpdate=!0,c&&(c.needsUpdate=!0),n&&(r.needsUpdate=!0)}}function Xm(e,t){const a={value:0},n=ut(7712);t!=="tsunami"&&(f=>{const h=new Ru(1,1,1,84,44,!0),g=new ht({uniforms:{t:a},transparent:!0,depthWrite:!1,side:qt,vertexShader:`
        uniform float t;
        varying vec2 v;
        varying vec3 n;
        void main() {
          float y=uv.y;
          float a=uv.x*6.283185;
          v=vec2(a,y);
          float r=${f?"0.28+0.32*exp(-21.*y)+3.25*pow(y,3.4)":"21.+y*7."};
          float center=${f?"1.":"0."};
          r*=1.+.10*sin(a*3.+8.*y-t*3.)+.066*sin(7.*a-9.*y+t*4.);
          vec3 p=vec3(r*sin(a),y*${f?"7.6":"10."},r*cos(a));
          p.xz+=center*vec2(-10.7+sin(y*4.+.5*t)*.72+3.*y,-8.9+cos(y*6.+t*.48)*.45);
          p.y+=${f?"-.48":"-.45+.66*sin(3.*a+t*.42)+.29*cos(7.*a-t*.33)"};
          n=vec3(sin(a),.4,cos(a));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,fragmentShader:`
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
          float a=v.x+${f?"1.2*t-3.8*v.y":".036*t-.21*v.y"};
          vec2 q=vec2(sin(a),cos(a))*${f?"(3.+v.y*2.)":"(11.+v.y*3.85)"}+vec2(.14*t,-.19*t);
          q+=vec2(cloud(q*.57),cloud(q*.85+23.)) * 1.48;
          float f=cloud(q)*.5+cloud(q*2.51)*.28+.15*cloud(q*6.2)+.07*cloud(q*13.);
          float light=dot(n,vec3(.55,0.,.7))*.5+.5;
          vec3 dark=vec3(.067,.105,.155),pale=vec3(.65,.73,.78);
          float alpha=smoothstep(.04,.33,v.y+(f-.46)*.54)*(1.-smoothstep(.6,1.,v.y));
          gl_FragColor=vec4(mix(dark,pale,clamp((.62*f+.28*light)${f?"":"*.78"},0.,1.)),alpha*${f?"(.68+.31*f)":"smoothstep(.05,.64,f)*.93"});
        }`}),m=new Ue(h,g);m.frustumCulled=!1,m.renderOrder=2,e.add(m)})(t==="waterspout");const s=t==="tsunami"?3600:2200,r=new ft,i=new Float32Array(s*4);for(let f=0;f<i.length;f++)i[f]=n();r.setAttribute("position",new rt(new Float32Array(s*3),3)),r.setAttribute("seed",new rt(i,4));const c={value:0},l=new ht({uniforms:{t:a,crest:c},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 seed;
      uniform float t,crest;
      varying float alpha;
      void main() {
        float f=fract(seed.w+t*(.54+seed.z*.63));
        float a=seed.x*6.283185+t*1.41;
        vec3 p;
        float s=sin(f*3.14159);
        ${t==="tsunami"?`
          float v=(seed.x-.5)*52.;
          float u=(t-11.)*2.8+(seed.z-.33)*2.15+1.12*f;
          float y=crest-.11+seed.y*s*.99-.42*f+.12*sin(v*5.+t*4.);
          p=vec3(.8*u-.6*v,y,.6*u+.8*v);
          alpha=s*.55*smoothstep(0.,1.8,crest);
        `:t==="waterspout"?`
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
      }`,fragmentShader:`
      varying float alpha;
      void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.84,.93,.99,alpha*(1.-smoothstep(.05,.5,r)));}
    `}),u=new Ja(r,l);return u.frustumCulled=!1,u.renderOrder=3,e.add(u),f=>{a.value=f,c.value=K0((f-11)*2.8,f)}}const ia=256;let Mi,Yl;function*Km(){let e=843291;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,a=new Uint8Array(ia*ia*4);for(let o=0;o<a.length;o+=4)a[o]=128,a[o+1]=128,a[o+3]=Math.round(255*t());function n(o,s,r,i,c,l,u){const f=Math.floor(s),h=Math.floor(r),g=Math.ceil(i),m=Math.ceil(c);for(let x=-m;x<=m;x++){const p=x/c,w=Math.round(l*x);for(let M=-g;M<=g;M++){const v=M/i,z=1-v*v-p*p;if(z<=0)continue;const y=((h+x&255)*ia+(f+w+M&255))*4+o,d=Math.min(1,z*3)*(.56+.44*t());a[y]=Math.max(0,Math.min(255,a[y]+u*d))}}}for(let o=0;o<740;o++){(o&15)===0&&(yield);const s=ia*t(),r=ia*t(),i=(t()-.5)*.9;n(0,s,r,5+t()*9,6+t()*14,i,(t()-.5)*78);for(let c=0;c<13;c++){const l=4+t()*8;n(1,s+t()*17-8,r+t()*17-8,.65+t()*1.28,l,i+.15*t(),(t()-.5)*144)}}yield;for(let o=0;o<38;o++){const s=ia*t(),r=ia*t();for(let i=0;i<15;i++){const c=(t()-.5)*31,l=(t()-.5)*19;n(2,s+c,r+l,1+t()*2.1,1.4+t()*2.6,.21+c*.03,122+t()*120)}}return a}function*Sf(){for(;!Mi;){const e=(Yl??=Km()).next();if(!e.done){yield;continue}Mi=e.value,Yl=void 0}return Mi}function Zm(){const e=Mi??Bi(Sf()),t=new ji(e,ia,ia,B0);return t.name="Deck watch · brush impressions",t.wrapS=t.wrapT=En,t.magFilter=ua,t.minFilter=nd,t.generateMipmaps=!0,t.needsUpdate=!0,t}const Qm=[[8665139,13654824,15956513,16227400,12167072,16772050],[2106168,3159630,3490407,3232364,5327716,6911367],[10449246,12749939,12494247,15051912,14337729,16772829],[2132595,4960909,8832592,9813051,13094234,6669235],[9004377,10197144,12623747,15308121,16760699,16113605],[10248512,13013857,12429725,15182967,15979415,16772041]],Jm=Qm.flat().map(e=>"vec3("+new _e(e).toArray().map(t=>t.toFixed(5)).join(",")+")"),e2=`
vec3 sailorFur(vec3 base) {
  const vec3 swatch[36]=vec3[36](${Jm.join(",")});
  int family=int(sailorForm.x);
  int index=int(clamp(crewEmotion.x*6.,0.,5.));
  vec3 colour=swatch[family*6+index];
  if(sailorForm.z==2.)return mix(base,colour*.41,.51);
  return colour;
}
`,t2=`
  // The colour masks move with the skin, not the camera. Blend the three
  // projections so marks cross tapered faces and rounded ears continuously.
  vec3 local=sailorLocal.xyz;
  float kind=floor(sailorPaint.x+.5);
  vec3 rest=abs(sailorAxis.xyz);
  vec3 weight=rest*rest;
  weight*=weight;
  weight/=max(.001,dot(weight,vec3(1.)));
  vec3 page=local*1.31+vec3(.17*sailorPaint.y,.12,.071*sailorPaint.y);
  vec4 pigment=texture2D(brushPrint,page.zy)*weight.x
              +texture2D(brushPrint,page.xz)*weight.y
              +texture2D(brushPrint,page.xy)*weight.z;
  float tooth=pigment.w-.5, grain=pigment.y-.5, wash=pigment.r-.5;
  float up=smoothstep(-.8,.9,normal.y);
  vec3 view=normalize(vViewPosition);
  float nv=clamp(dot(normal,view),0.,1.);
  float rim=(1.-nv)*(1.-nv);
  vec3 reflection=reflect(-view,normal);
  vec3 ray=reflection*mat3(viewMatrix);
  float footprint=fwidth(ray.y+.23*ray.x-.14*ray.z);
  bool fur=kind==1. || kind==7. || kind==10. || kind==11. || kind==13. || kind==16.;
  bool fabric=kind==3. || kind==4. || kind==5. || kind==15. || kind==17. || kind==18. || kind==28.;
  float highlights=clamp(dot(diffuseColor.rgb,vec3(.33,.53,.14))*3.,.0,1.);
  // Copper from the water and a cool skylight fill the planes turned away
  // from the sun. Keep the actual directional shadow on the lit planes.
  vec3 lantern=vec3(.54,.37,.23);
  vec3 sky=vec3(.30,.41,.65);
  vec3 sunlight=vec3(.88,.65,.40);
  vec3 sun=normalize(vec3(-.82,.4,.4));
  #if NUM_DIR_LIGHTS > 0
    sun=directionalLights[0].direction;
    sunlight=directionalLights[0].color*.38;
  #endif
  float daylight=clamp(length(sunlight),.19,1.);
  vec3 bounce=mix(lantern,sky,up)*(.43+.57*daylight);
  float wrap=smoothstep(-.6,.9,dot(normal,sun)+.26*grain);
  float warm=smoothstep(-.38,.68,dot(normal,normalize(vec3(-.74,.51,.63)))+.21*wash);
  vec3 base=diffuseColor.rgb;
  outgoingLight=reflectedLight.directDiffuse*1.08+base*(.63*bounce+vec3(.64,.334,.175)*warm*daylight);
  outgoingLight+=reflectedLight.indirectDiffuse*.76;
  // Soft, broken edge light on the down. Fibres catch the light past
  // the terminator, while the front of the coat stays matte.
  if(fur) {
    float fibre=.43*grain+.24*wash+.196*tooth;
    float dapple=pigment.b*smoothstep(.16,.7,abs(local.z)+.29-local.x*.8);
    float shaft=smoothstep(.31,.97,wrap+rim*.55+fibre*.35);
    vec3 sheen=mix(vec3(.23,.26,.36),sunlight,wrap);
    outgoingLight*=1.+fibre*.58+.20*dapple;
    outgoingLight+=sheen*(.66+fibre)*(.035*dapple+.09*shaft+rim*(.18+.87*shaft))*highlights;
    // Soft occlusion under the chin strap and the brim.
    if(kind==1.) {
      float fold=1.-smoothstep(.013,.068,abs(local.y-(sailorState.x==2.?.48:.503)));
      outgoingLight*=1.-fold*.29;
      outgoingLight*=.65+.35*smoothstep(.081,.30,local.y);
      float cheek=smoothstep(.54,.72,local.y)*(1.-smoothstep(.63,.84,local.y));
      float shade=1.-smoothstep(.028,.093,abs(abs(local.z)-.124));
      outgoingLight*=1.-.12*shade*cheek*step(.1,local.x);
    }
  } else if(fabric) {
    float detail=1.-smoothstep(.002,.008,fwidth(local.y));
    float weave=0.;
    if(detail>0.) {
      float angle=atan(local.z,local.x+.00001);
      float thread=sin(88.*angle+sin(local.y*239.));
      float stitch=sin(local.y*354.+.38*thread);
      weave=.088*detail*(thread+stitch);
    }
    outgoingLight*=1.+.56*grain+.26*wash+.21*tooth+weave;
    outgoingLight+=mix(sky,sunlight,wrap)*(.071+grain*.062)*rim;
    if((kind==17. || kind==18. || kind==4.) && (abs(sailorState.y-1.)<.5 || abs(sailorState.y-3.)<.5)) {
      // Wet oilskin picks up cool reflections along folds and seams.
      vec3 highlight=reflection;
      float spot=smoothstep(.81,.994,dot(highlight,normalize(vec3(-.32,.59,.74)))+.16*wash);
      outgoingLight+=mix(sky,sunlight,wrap)*(.23*spot+.29*rim*wrap);
    }
  } else {
    outgoingLight*=1.+.21*wash+.065*tooth;
  }
  if(kind==12. || kind==2. || kind==14.) {
    // A rounded cornea catches the window, sun and a slim band of sea.
    vec3 r=reflection;
    float key=smoothstep(.925,.977,dot(r,normalize(vec3(-.56,.69,.52))));
    float glimmer=smoothstep(.982,.998,dot(r,normalize(vec3(.49,.028,.75))));
    float sunspot=pow(max(0.,dot(sun,r)),43.);
    float edgeLight=1.-smoothstep(.018,.094,abs(r.y+.27));
    float blinking=kind==12.?1.-sailorLocal.w:1.;
    float polish=kind==14.?1.:kind==2.?.19:.89;
    outgoingLight+=blinking*polish*((vec3(.97,.92,.86)*key+vec3(.75,.86,1.)*glimmer)
      +sunspot*sunlight+sky*(rim*.24+edgeLight*.017)+lantern*smoothstep(.58,.98,-r.y)*.066);
  }
  // Preserve each animal's coat and the colour of its duty uniform.
  // Cheeks catch light away from the eyes. Never glaze facial features,
  // lamps, signal pennants, tools or badges as part of the body.
  float amount=0.;
  if(kind==1.) amount=.72*smoothstep(.20,.73,1.-nv);
  if(kind==7. || kind==10. || kind==13. || kind==16.) amount=.53+.23*rim;
  if(kind==3. || kind==4. || kind==17. || kind==19.) amount=.72+.17*rim;
  if(kind==5. || kind==18.) amount=.34;
  if(amount>0.) {
    float brush=clamp(.42+.78*wash+.57*grain+.44*pigment.b,0.,1.);
    float cut=.69*(local.y-.38)+.41*abs(local.z)+.067*wash;
    vec3 source=mix(vec3(.013,.067,.088),sky,smoothstep(-.31,.21,ray.y))*daylight;
    float keyLight=dot(reflection,sun);
    source+=sunlight*smoothstep(.89,.997,keyLight);
    vec3 glazed=crystalCoat(outgoingLight,source,ray,1.-nv,brush,cut,footprint,daylight,amount,keyLight);
    // A wash of reflected water sits over the woven colour, strongest
    // along sleeves, tail, and the changing curvature of the torso.
    outgoingLight=glazed+vec3(.23,.82,.76)*daylight*amount*rim*(.33+.62*brush);
  }
  // Roll off the highlights on cream fur and retain the brushwork on
  // the sunlit side even with an eight-bit render target.
  if(fur || fabric) {
    vec3 shoulder=max(outgoingLight-.57,vec3(0.));
    outgoingLight=min(outgoingLight,vec3(.57))+.46*(1.-exp(-shoulder*2.16));
  }
  outgoingLight+=sailorGlint;
`,o2={captain:{id:0,coat:1456473,cap:16775910,scarf:16760642},lookout:{id:1,coat:15313999,cap:1808792,scarf:1078654},signal:{id:2,coat:16766008,cap:16143392,scarf:14830098},engineer:{id:3,coat:1475960,cap:16758314,scarf:2633804},deckhand:{id:4,coat:2319524,cap:13776933,scarf:16339253},medic:{id:5,coat:6739634,cap:7856583,scarf:1533298}},a2=["fox","penguin","rabbit","tree frog","cat","pup"],n2=[15956513,3159630,16772829,9813051,16113605,16772041],s2={fair:0,rain:1,cold:2,storm:3,heat:4},ct={neutral:0,joy:1,grumpy:2,surprise:3,focus:4,worried:5,tired:6,relieved:7,angry:8},Ft=1517117,Wt=16772553,Gt=16760644,wn=16732457,qr=0,i2=1,r2=2,c2=4,l2=6,Hl=7,u2=8,Xl=12,xn=13,oa=14,ci=15,li=16,Ur=17,ui=18,f2=19,Kl=28,Zl=29,Ql=1,Vr=2,Jl=3,Gr=4,Yr=5,h2=6,fi=7,d2=8,hi=9,Hr=10,eu=11;function p2(e,t=!1,a,n="fair",o){const{id:s,coat:r,cap:i,scarf:c}=o2[e],l=a??s,u=a2[l],f=n2[l],h=e==="captain",g=e==="lookout",m=e==="signal",x=e==="engineer",p=e==="deckhand",w=e==="medic",M=n==="rain"||n==="storm",v=n==="cold",z=n==="heat",y=n==="storm",d=M||v,S=[],b=[],k=[],C=[],A=[],F=new _e;let P=qr;function E(Z,ae,xe,ee,he,fe=0){const K=b.length/3;return b.push(Z,ae,xe),t&&he===Ql&&(d||z)&&ae>.13&&ae<.48&&(ee=z?Wt:r),F.setHex(ee),k.push(F.r,F.g,F.b),C.push(P,he,s,Math.round(fe*256)),S.push(l,s2[n],ee===f?1:ee===15180384||ee===14391642||ee===6435115?2:0),K}function D(Z,ae,xe=0,ee=10,he=5){const fe=t?he:ee;let K=-1,ce=!1;for(const[ve,X,ne,pe,ge]of Z){const Ae=b.length/3,Te=!pe||!ge;for(let Be=0;Be<(Te?1:fe);Be++){const Ye=Be*Math.PI*2/fe;E(X+pe*Math.cos(Ye),ve,ne+ge*Math.sin(Ye),ae,xe)}if(K>=0)for(let Be=0;Be<fe;Be++){const Ye=(Be+1)%fe;ce||A.push(K+Be,Te?Ae:Ae+Be,K+Ye),Te||A.push(ce?K:K+Ye,Ae+Be,Ae+Ye)}K=Ae,ce=Te}}function T(Z,ae,xe,ee,he,fe,K,ce=0,ve=8){D((t?[-1,0,1]:ce===eu||ce===Xl||ce===li||ce===Vr?[-1,-.74,-.31,.31,.74,1]:[-1,-.47,.47,1]).map(ne=>{const pe=Math.sqrt(1-ne*ne);return[ae+ne*he,Z,xe,pe*ee,pe*fe]}),K,ce,ve,4)}function L(Z,ae,xe,ee,he=0,fe=xe,K=7){const ce=t?4:Math.max(4,Math.round(K*.72)),ve=new J().fromArray(ae).sub(new J().fromArray(Z)).normalize(),X=new J(0,1,0);Math.abs(ve.y)>.93&&X.set(1,0,0),X.cross(ve).normalize();const ne=new J().crossVectors(ve,X),pe=b.length/3;for(const ge of[Z,ae]){const Ae=he===Gr?Math.hypot(ge[0]-.024,ge[1]-.44,Math.abs(ge[2])-Q*.93):0;for(let Te=0;Te<ce;Te++){const Be=Math.PI*2*Te/ce,Ye=ge===Z?xe:fe,Ve=Ye*Math.cos(Be),qe=Ye*Math.sin(Be);E(ge[0]+Ve*X.x+qe*ne.x,ge[1]+Ve*X.y+qe*ne.y,ge[2]+Ve*X.z+qe*ne.z,ee,he,Ae)}}for(let ge=0;ge<ce;ge++){const Ae=pe+(ge+1)%ce,Te=pe+ge;A.push(Te,Ae,Te+ce,Te+ce,Ae,Ae+ce),ge>0&&ge<ce-1&&A.push(pe,Ae,Te,pe+ce,Te+ce,Ae+ce)}}function j(Z,ae,xe,ee,he,fe,K,ce=0){const ve=b.length/3;for(let X=0;X<8;X++)E(Z+(X&1?ee:-ee),ae+(X&2?he:-he),xe+(X&4?fe:-fe),K,ce);for(const[X,ne,pe,ge]of[[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4],[0,2,3,1],[4,5,7,6]])A.push(ve+X,ve+ne,ve+pe,ve+X,ve+pe,ve+ge)}const _=15051337,N=16767874,O=9192750,$=5451570,W=11981276,V=1401211,G=16177556;function Y(Z,ae,xe,ee,he,fe,K,ce,ve=0){const X=b.length/3;for(const ne of[-1,1])for(const[pe,ge]of[[ee-K,fe],[-ee+K,fe],[-ee,fe-K],[-ee,-fe+K],[-ee+K,-fe],[ee-K,-fe],[ee,-fe+K],[ee,fe-K]])E(Z+pe,ae+he*ne,xe+ge,ce,ve);for(let ne=0;ne<8;ne++){const pe=X+ne,ge=X+(ne+1)%8;A.push(pe,pe+8,ge,ge,pe+8,ge+8),ne>0&&ne<7&&A.push(X,pe,ge,X+8,ge+8,pe+8)}}function re(Z,ae,xe,ee=0){const he=Z.map(K=>new J(...K));let fe=new J(0,1,0);for(let K=0;K<he.length;K++){const ce=he[Math.max(0,K-1)],ve=he[Math.min(K+1,he.length-1)],X=new J().subVectors(ve,ce).normalize();Math.abs(fe.dot(X))>.985&&(fe=Math.abs(X.x)<.8?new J(1,0,0):new J(0,0,1));const ne=new J().crossVectors(X,fe).normalize();fe=new J().crossVectors(ne,X);const pe=b.length/3;for(const ge of[fe,ne,fe.clone().negate(),ne.clone().negate()]){const Ae=he[K].clone().addScaledVector(ge,ae);E(Ae.x,Ae.y,Ae.z,xe,ee)}if(K>0)for(let ge=0;ge<4;ge++){const Ae=pe+ge,Te=pe+(ge+1)%4;A.push(Ae-4,Te-4,Ae,Ae,Te-4,Te)}}}const te=l===0,oe=l===1,le=l===2,R=l===3,B=l===4,H=l===5,ue=te?6435115:oe?Gt:f,ie=(Z,ae,xe,ee,he=16,fe=7)=>D(t?ae:Z,xe,ee,he,fe);if(P=l2,te)ie([[.13,-.154,0,0,0],[.174,-.275,0,.139,.114],[.282,-.383,0,.148,.137],[.404,-.46,0,.118,.115],[.52,-.48,0,.069,.064],[.636,-.531,0,0,0]],[[.118,-.188,0,0,0],[.261,-.341,0,.195,.155],[.42,-.459,0,.12,.117],[.617,-.529,0,0,0]],f,fi,9,4);else if(B||H){const Z=[[.145,-.146,0,0,0],[.2,-.292,0,.107,.068],[.307,-.391,0,.071,.059],[.46,-.378,0,.055,.056],[.534,-.344,0,0,0]];ie(Z,[Z[0],Z[1],Z[2],Z[4]],H?14391642:f,fi,7,4)}else oe?D([[.109,-.189,0,0,0],[.165,-.292,0,.136,.103],[.226,-.195,0,0,0]],f,fi,7,4):R||T(-.254,.228,0,.108,.108,.102,Wt,fi);P=i2;const Q=R?.379:oe?.348:le?.273:.308,be=R?.324:le?.239:.283,Fe=B?.351:te?.322:H?.302:le?.274:oe?.283:.31,de=te?.382:oe?.255:H?.301:.272,Me=le?.786:R?.826:.893,se=le?.623:R?.756:.709,we=le?.565:R?.636:.641,ye=[[.066,-.013,0,0,0],[.094,-.015,0,be*.62,Q*.67],[.176,-.018,0,be*.92,Q*.94],[.314,.003,0,be*1.086,Q*1.04],[.472,.006,0,be,Q],[we-.068,.003,0,be*.886,Fe*.94],[we,.002,0,de,Fe],[se,.004,0,te?.281:.254,Fe*.954],[se+(Me-se)*.58,-.009,0,.204,Fe*.8],[Me-.013,-.017,0,.126,Fe*.48],[Me,-.014,0,0,0]],Le=b.length;if(ie(ye,[ye[0],ye[2],ye[3],ye[5],ye[7],ye[10]],f,Ql,16,7),te)for(let Z=Le;Z<b.length;Z+=3)b[Z+1]===we&&(b[Z]*=b[Z]<0?.62:1-.31*Math.min(1,Math.abs(b[Z+2])*6.3));oe?D([[.59,.261,0,0,0],[.645,.29,0,.109,.078],[.674,.26,0,.051,.057],[.687,.204,0,0,0]],Gt,Vr,7,4):R||T(de+.006,we+.01,0,te?.038:.022,te?.032:.021,te?.044:.026,B||le?10437702:2694953,Vr,9);for(const Z of[-1,1]){if(!t){const ae=R?.224:te?.257:oe?.229:B?.245:.235,xe=R?.766:se,ee=R?.242:oe?.123:te?.127:B?.096:.117,he=R?.046:H?.039:oe?.036:B?.026:te?.03:.033;if(T(ae,xe,ee*Z,he*.86,he*1.09,he,2167834,Xl,12),te||B)for(let fe=0;fe<2;fe++){const K=Fe-.041,ce=(B?.582:.588)+fe*.034,ve=(te?.064:.055)*(1-.18*fe);D([[ce-.036,.032,Z*(K-.025),0,0],[ce-.004,.04,Z*K,.055,.04],[ce+.023,.021,Z*(K+.01),.036,.029],[ce+.021,-.036,Z*(K+ve),0,0]],te?16770748:f,xn,6)}if(B)for(let fe=0;fe<3;fe++){const K=.634-.019*fe;L([.201,K,Z*.184],[.181-.029*fe,K+.025-.023*fe,Z*(.397-.021*fe)],.004,6832699,0,.0016,5)}}if(le||te||B){const ae=le?.661:.762,xe=le?.167:B?.285:.237,ee=1,he=le?.123:.179,fe=ae+(le?.134:.07),K=[[ae-.066,-.024,Z*he,0,0],[fe,-.024,Z*he,.087,le?.082:.104],[ee-.067,-.041,Z*xe,.058,le?.061:.046],[ee,-.062,Z*xe,0,0]];ie(K,[K[0],K[1],K[3]],f,Hr,8,4),t||D([[fe-.032,.061,he*Z,0,0],[fe+.005,.062,(he+.008)*Z,.012,.057],[ee-.068,.013,xe*Z,.014,.03],[ee-.022,-.027,xe*Z,0,0]],te?7484208:16031117,Hr,6)}else if(R)T(.103,.762,.242*Z,.124,.134,.128,f,eu,12);else if(H){const ae=[[.525,-.01,.361*Z,0,0],[.555,.011,.345*Z,.077,.069],[.664,-.027,.312*Z,.119,.089],[.79,-.069,.253*Z,.086,.072],[.84,-.086,.153*Z,0,0]];ie(ae,[ae[0],ae[2],ae[4]],15180384,Hr,8,4)}}for(const Z of[-1,1])if(m){const ae=b.length;if(t)T(0,.639,.27*Z,.077,.081,.045,Ft);else{const he=(fe,K,ce,ve,X=0)=>L([.004,.636,fe*Z],[.004,.636,K*Z],ce,ve,X,ce,13);he(.236,.292,.088,Ft),he(.29,.302,.09,W,21),he(.301,.327,.081,i),he(.326,.337,.059,10893349),he(.336,.342,.048,Ft),he(.341,.347,.023,N,21),re([[0,.66,.328*Z],[0,.745,.281*Z],[0,.793,.205*Z],[0,.802,.101*Z],[0,.79,0]],.018,Ft);for(const fe of[-1,1])L([0,.743,.283*Z],[.064*fe,.661,.314*Z],.011,W,21),L([.064*fe,.661,.31*Z],[.064*fe,.661,.336*Z],.014,_,21);Z>0&&(re([[.045,.607,.332],[.154,.541,.256],[.224,.508,.133],[.267,.515,.067]],.009,Ft),L([.256,.514,.095],[.274,.514,.036],.019,Ft,0,.022),L([.269,.514,.048],[.273,.514,.038],.023,_,21))}const xe=se-.623,ee=(R?.387:H?.374:Fe)-.274;for(let he=ae;he<b.length;he+=3)b[he+1]+=xe,b[he+2]+=ee*Z*Math.min(1,Math.abs(b[he+2])/.19),b[he]>.21&&(b[he]+=de-.272)}if(m&&!le&&!te&&!B){const Z=R?.823:.862,ae=[[Z-.046,-.027,0,0,0],[Z,-.027,0,.168,.162],[.923,-.026,0,.17,.154],[.976,-.023,0,.104,.103],[1,-.023,0,0,0]];ie(ae,[ae[0],ae[1],ae[4]],i,Yr,10,4)}if((M||z)&&!t){const Z=le?.747:R?.818:.849,ae=z?16507050:y?16756009:r,xe=z?.306:M?.258:.193;if(!m&&!x){const ee=b.length;D([[Z-.009,-.023,0,.164,.136],[Z-.005,-.044,0,xe,.245],[Z+.008,-.044,0,xe,.245],[Z+.021,-.023,0,.159,.142]],ae,ui,16);for(let he=ee;he<b.length;he+=3)b[he+1]-=.103*Math.max(0,-b[he]-.072);M&&D([[Z-.204,-.229,0,.043,.147],[Z-.164,-.234,0,.051,.184],[Z-.078,-.201,0,.066,.207],[Z,-.149,0,.075,.175]],ae,Ur,12)}}if(!m){const Z=b.length,ae=x?.805:.841,xe=1,ee=h?.144:x?.194:.168,he=h||x,fe=p?-.082:h?.044:-.031,K=[[ae-.039,0,fe,0,0],[ae,0,fe,ee,ee*.91],[ae+.042,0,fe,ee*1.03,ee*.94],[xe-.038,he?.02:-.041,fe,ee*(h?1.16:.82),ee*(h?1.08:.79)],[xe,0,fe,0,0]];if(ie(K,[K[0],K[1],K[3],K[4]],i,Yr,11,5),he&&T(.121,ae+.013,fe,.113,.016,.131,h?Ft:i,0,9),!t)if(g&&T(-.091,.975,-.036,.048,.025,.045,c,ci),h){const X=[];for(let ne=-5;ne<=5;ne++){const pe=ne*.23;X.push([.009+.149*Math.cos(pe),.888-.024*Math.cos(pe),fe+.143*Math.sin(pe)])}for(let ne=1;ne<X.length;ne++)L(X[ne-1],X[ne],.0064,16759889,oa,.0064,5);for(const ne of[X[0],X[10]])T(...ne,.012,.012,.013,Gt,oa);L([.169,.918,fe],[.189,.918,fe],.041,15177774,oa,.035,16),L([.189,.918,fe],[.193,.918,fe],.028,1263443,0,.028,14);for(const ne of[-1,1])L([.194,.918,fe],[.194,.918+.023*ne,fe],.009,Wt,oa,.001,5),L([.194,.918,fe],[.194,.918,fe+.021*ne],.009,Gt,oa,.001,5)}else if(x){D([[.814,0,fe,.192,.169],[.823,0,fe,.213,.195],[.834,0,fe,.201,.19],[.844,0,fe,.183,.171]],15110422,oa,16);for(const X of[-1,1])L([.149,.854,fe+.072*X],[.135,.942,fe+.054*X],.012,Gt,0,.016),L([.135,.942,fe+.054*X],[0,.985,fe+.043*X],.016,Gt,0,.012)}else D([[ae+.003,0,fe,.162,.151],[ae+.012,0,fe,.183,.169],[ae+.049,0,fe,.184,.17],[ae+.061,0,fe,.161,.145]],i,Yr,18),(p||g)&&(L([.169,ae+.034,fe],[.191,ae+.034,fe],.027,Gt,oa,.024,12),T(.192,ae+.034,fe,.004,.014,.014,r));const ce=le?.102:0,ve=1-ce*.22;for(let X=Z;X<b.length;X+=3)b[X+1]-=R&&!x?(1-b[X+1])*.225:ce,b[X+2]*=ve}P=qr;const Pe=(le?.46:.506)-(v?.035:M?.011:0),je=le?.265:R?.347:.304;if(!t&&d){const Z=v?.032:y?.023:.014,ae=be*1.09+Z,xe=Q*1.04+Z,ee=[[.149,-.011,0,be*.84,Q*.94],[.178,-.012,0,be*.98+Z,Q+Z],[.269,-.006,0,ae,xe],[.331,.003,0,ae+.005,xe+.006],[.429,.004,0,be*1.044+Z,Q*1.017+Z],[Pe-.014,.005,0,je,Q*1.03],[Pe+.003,0,0,je*.86,Q*.88]];if(v&&ee.splice(3,0,[.305,0,0,ae-.017,xe-.018]),D(ee,r,Ur,16),v)D([[Pe-.071,0,0,je*.92,Q],[Pe-.056,.006,0,je+.032,Q+.051],[Pe-.023,.008,0,je+.025,Q+.044],[Pe+.004,0,0,je*.83,Q]],c,ui,16),D([[Pe+.006,0,0,je*.98,Q*1.042],[Pe+.034,0,0,je+.016,Q+.03],[Pe+.061,0,0,je*.965,Q*1.065],[Pe+.069,0,0,je*.87,Q*.91]],Wt,xn,16);else if(y){for(const he of[-1,1]){const fe=he*Q*.48;D([[.229,ae*.76,fe,0,0],[.257,ae*.795,fe,.057,.09],[.386,ae*.775,fe,.062,.098],[.467,je*.807,fe,.043,.076],[.492,je*.743,fe,0,0]],wn,ui,8),L([ae*.932,.352,fe-.057],[ae*.932,.352,fe+.057],.012,Wt,21,.012,5)}j(ae+.011,.301,0,.012,.02,.096,Ft),Y(ae+.022,.301,0,.014,.028,.034,.008,_,21)}if(!p&&!y)for(const he of[.249,.342,.413]){const fe=ae-(he>.4?.016:0);L([fe-.008,he,0],[fe+.023,he,0],.015,Ft,0,.014,8),L([fe+.022,he,0],[fe+.026,he,0],.01,N,21,.008,8)}}else!t&&z&&D([[.256,0,0,be*1.073,Q*1.04],[.287,.001,0,be*1.124,Q*1.07],[.411,.003,0,be*1.094,Q*1.046],[Pe-.008,.003,0,je,Q*1.03]],r,Ur,16);if(t)T(.004,Pe,0,je*1.03,.057,Q*1.08,r,Jl);else if(D([[Pe-.049,.004,0,je*.97,Q*1.052],[Pe-.011,.005,0,je,Q*1.061],[Pe+.027,.004,0,je*.951,Q*1.026],[Pe+.037,0,0,je*.75,Q*.76]],r,Jl,16),(h||p||g)&&!d){T(je,Pe-.023,0,.043,.034,.046,c,ci,10);for(const Z of[-1,1])D([[Pe-.173+Z*.025,je+.054,.079*Z,0,0],[Pe-.131+Z*.02,je+.049,.059*Z,.013,.042],[Pe-.079,je+.03,.023*Z,.016,.029],[Pe-.022,je,.005*Z,0,0]],c,ci,7);L([je+.04,Pe-.024,0],[je+.046,Pe-.024,0],.016,Gt,oa,.014,10)}for(const Z of[0,1]){const ae=Z*2-1;P=r2+Z;const xe=(R?.216:.137)*ae;if(d){const X=oe?.135:.1,ne=oe?.089:.074;ie([[0,.031,xe,0,0],[.003,.031,xe,X,ne],[.041,.036,xe,X,ne],[.075,.009,xe,.071,.066],[.139,0,xe,.064,.068],[.145,0,xe,0,0]],[[0,.035,xe,0,0],[.04,.036,xe,X,ne],[.143,0,xe,0,0]],Ft,f2,8,4),t||L([0,.089,xe],[0,.113,xe],.074,v?Wt:Gt,v?xn:ui,.073,8)}else if(L([0,.035,xe],[0,.151,xe*.92],.044,ue,0,.065,6),T(.039,.04,xe,oe?.13:.085,.04,oe?.091:.063,ue,li,9),!t)for(let X=-1;X<=1;X++){const ne=oe?.056:.033;T((oe?.133:.091)-Math.abs(X)*.012,.025,xe+ne*X,oe?.058:.034,.023,oe?.038:.022,ue,xn,6)}P=c2+Z;const ee=[.024,.44,Q*.93*ae];let he=[.145,.274,(Q+.023)*ae];m&&(he=[.115,.438,.427*ae]),h&&Z&&(he=[.105,.608,.392]),x&&Z&&(he=[.29,.355,.293]);const fe=R?.242:oe?.123:te?.127:B?.096:.117,K=R?.766:se;g&&Z&&(P=Hl,he=[.33,K-.093,fe+.017]),p&&(he=[.32,.332,.183*ae]),w&&(he=Z?[.26,.388,.228]:[.172,.334,-.29]);const ce=d?v?c:Ft:oe?f:ue,ve=g&&Z?[.242,.425,.264]:[ee[0]*.4+he[0]*.6,ee[1]*.4+he[1]*.6,ee[2]*.4+he[2]*.6+.025*ae];if(t)L([.02,.44,Q*.76*ae],he,.086,d?r:ce,0,.05);else{const X=v?.086:M?.081:.072;L(ee,ve,X,r,Gr,X-.008,11),L(ve,he,X-.008,d?r:ce,d?Gr:li,d?.058:.048,10);const ne=ge=>[ve[0]+(he[0]-ve[0])*ge,ve[1]+(he[1]-ve[1])*ge,ve[2]+(he[2]-ve[2])*ge],pe=d?.47:0;if(L(ne(pe),ne(pe+(z?.28:.16)),X,z||v?Wt:h?Gt:c,h?oa:ci,X-.003,11),T(...he,.059,.058,.055,ce,li,10),h&&Z&&!d){T(he[0]+.053,he[1],he[2],.013,.029,.028,13922149,xn);for(let ge=-1;ge<=1;ge++){const Ae=he[1]+.044-.011*Math.abs(ge);T(he[0]+.02,Ae,he[2]+.034*ge,.037,.026,.022,ue,xn),T(he[0]+.055,Ae,he[2]+.034*ge,.009,.012,.011,16621709)}}}if(m&&o==="flags")if(L([.115,.438,.35*ae],[.164,.438,.747*ae],.014,O,24,.012),t)j(.15,.36,.655*ae,.012,.079,.09,ae>0?wn:Gt,Kl);else{L([.164,.438,.737*ae],[.167,.438,.766*ae],.018,_,21,.015);for(const X of[!1,!0]){const ne=b.length/3;for(let pe=0;pe<=4;pe++){const ge=.431-.047*pe;for(let Ae=0;Ae<3;Ae++){const Te=.534+.097*Ae;if(E(.135+.012*Ae+.016*Math.sin(pe*2.46+Ae*.54),ge+.009*Math.sin(pe+Ae),Te*ae,ae>0?wn:Gt,Kl),!pe||!Ae)continue;const Be=ne+pe*3+Ae;X?A.push(Be-1,Be-3,Be-4,Be-1,Be,Be-3):A.push(Be-4,Be-3,Be-1,Be-3,Be,Be-1)}}}}else if(m)if(t)L(he,[.153,.438,.681*ae],.022,wn,hi,.029);else{const X=(ne,pe,ge,Ae,Te=0)=>L([.115+.15*(ne-.427),.438,ne*ae],[.115+.15*(pe-.427),.438,pe*ae],ge,Ae,Te,ge,8);X(.346,.51,.025,Ft),X(.343,.363,.033,W,21),X(.477,.514,.034,V),X(.495,.504,.036,N,21),X(.512,.677,.027,wn,hi),X(.532,.546,.028,Wt,21),X(.65,.661,.028,Wt,21),X(.677,.688,.028,Ft),re([[.107,.438,.352*ae],[.114,.375,.361*ae],[.107,.361,.394*ae],[.117,.403,.432*ae]],.006,O)}if(h&&!Z){const X=ne=>[he[0]+.92*ne,he[1]+.31*ne,he[2]-.17*ne];if(L(X(-.153),X(.157),.044,Wt,25,.044,11),t)continue;for(const ne of[-1,1])L(X(.086*ne),X(.107*ne),.049,V,0,.049,10),L(X(.096*ne),X(.101*ne),.05,N,21,.05,10);L(X(.157),X(.16),.034,O),L(X(.16),X(.163),.028,G),L(X(.163),X(.166),.016,$),re([X(.09),[.246,.283,-.388],[.208,.232,-.402],[.179,.246,-.39],X(.09)],.005,_,21)}if(x&&Z&&t&&o==="lantern")L(he,[he[0],he[1]+.123,he[2]],.032,Ft,0,.044),T(he[0],he[1]+.16,he[2],.089,.087,.089,Gt,hi);else if(x&&Z&&t&&o==="clipboard")j(.342,.394,.228,.02,.135,.096,Wt,Zl);else if(x&&Z&&o==="lantern"){const[X,ne,pe]=he;L([X,ne-.046,pe],[X,ne+.094,pe],.032,Ft,0,.027),D([[ne+.062,X,pe,.023,.023],[ne+.092,X,pe,.072,.072],[ne+.111,X,pe,.074,.074],[ne+.219,X,pe,.066,.066],[ne+.235,X,pe,.052,.052]],Gt,hi,8),L([X,ne+.208,pe],[X,ne+.253,pe],.086,V,21,.047,10);{L([X,ne+.074,pe],[X,ne+.105,pe],.081,_,21,.079,10);for(const ge of[-1,1])L([X,ne+.093,pe+.077*ge],[X,ne+.21,pe+.069*ge],.009,_,21),L([X+.077*ge,ne+.093,pe],[X+.069*ge,ne+.21,pe],.007,_,21)}}else if(x&&Z&&o==="clipboard"){const X=b.length;Y(.342,.394,.228,.02,.135,.096,.014,O,24),Y(.363,.394,.228,.005,.113,.081,.004,Wt,Zl),j(.371,.504,.228,.011,.015,.05,_,21),j(.381,.505,.228,.005,.007,.031,Ft),L([.352,.488,.323],[.375,.322,.338],.009,Gt),L([.375,.322,.338],[.378,.295,.341],.009,Wt,0,.001);for(let ne=X;ne<b.length;ne+=3)b[ne]-=.21*(b[ne+1]-.394)}else if(x&&Z){const X=(ne,pe=0,ge=0)=>[he[0]+.446*ne+.716*pe+.537*ge,he[1]+.895*ne-.357*pe-.268*ge,he[2]-.6*pe+.8*ge];if(L(X(-.117),X(.169),.019,W,21,.025),t)for(const ne of[-1,1])L(X(.151),X(.219,.048*ne),.018,W,21);else{L(X(-.103),X(.084),.028,V,0,.028,9);for(const Ve of[-.105,-.083,.063,.083])L(X(Ve),X(Ve+.011),.029,_,21,.029);const ne=Array.from({length:11},(Ve,qe)=>X(-.137+.028*Math.cos(qe*.62832),.028*Math.sin(qe*.62832)));re(ne,.011,W,21);const pe=[[.109,-.015],[.155,-.068],[.201,-.072],[.234,-.045],[.184,-.032],[.164,.001],[.188,.037],[.244,.027],[.222,.067],[.168,.082],[.12,.032]],ge=b.length/3,Ae=pe.length;for(const Ve of[-1,1])for(const[qe,Ie]of pe)E(...X(qe,Ie,Ve*.022),W,21);const Te=pe.map(([Ve,qe])=>new At(qe,Ve)),Be=dl.isClockWise(Te),Ye=dl.triangulateShape(Te,[]);for(const[Ve,qe,Ie]of Ye)A.push(ge+Ie,ge+qe,ge+Ve,ge+Ae+Ve,ge+Ae+qe,ge+Ae+Ie);for(let Ve=0;Ve<Ae;Ve++){const qe=ge+Ve,Ie=ge+(Ve+1)%Ae;Be?A.push(qe,qe+Ae,Ie,Ie,qe+Ae,Ie+Ae):A.push(qe,Ie,qe+Ae,Ie,Ie+Ae,qe+Ae)}L(X(.138,0,-.035),X(.138,0,.035),.022,_,21,.022,10),L(X(.138,0,-.037),X(.138,0,.037),.012,Ft)}}}if(P=p?u2:qr,p&&o==="rope")if(t)T(.37,.318,0,.075,.141,.174,G,23);else{for(let Z=0;Z<5;Z++){const ae=[];for(let xe=0;xe<=16;xe++){const ee=xe*Math.PI/8;ae.push([.374+.009*Math.sin(ee*2+Z)-.007*Z,.307+(.151-.012*Z)*Math.cos(ee),(.2-.012*Z)*Math.sin(ee)])}re(ae,.022,G,23)}for(const Z of[-.022,0,.022])L([.358,.368,Z],[.358,.471,Z],.034,V,0,.027);re([[.388,.415,.047],[.406,.337,.09],[.39,.221,.074],[.407,.184,.028],[.405,.202,-.046]],.018,G,23)}else if(p&&o==="supplies")if(t)j(.371,.31,0,.093,.113,.163,11957054);else{Y(.371,.3,0,.1,.089,.169,.011,O,20);for(const Z of[.219,.28,.341,.402])Y(.371,Z,0,.11,.026,.178,.009,15248482,20);for(const Z of[-1,1]){j(.483,.309,.147*Z,.009,.121,.021,O,24);for(const ae of[.219,.402])L([.491,ae,.147*Z],[.497,ae,.147*Z],.011,_,21);T(.375,.401,.086*Z,.062,.059,.067,Z>0?wn:Gt,0,9),T(.382,.457,.069*Z,.021,.009,.037,5744723)}}else if(p&&t)j(.38,.32,0,.087,.107,.163,14261592,d2);else if(p){Y(.38,.312,0,.096,.097,.168,.017,13076294,20),Y(.38,.229,0,.099,.017,.171,.018,O,24),Y(.38,.401,0,.099,.023,.171,.018,15644008,20),Y(.38,.383,0,.1,.005,.172,.017,$);for(const Z of[-1,1]){const ae=.115*Z;j(.38,.322,ae,.102,.11,.019,V);for(const xe of[-.008,.008])re([[.283,.244,ae+xe],[.282,.422,ae+xe],[.298,.437,ae+xe],[.469,.437,ae+xe],[.488,.421,ae+xe],[.488,.228,ae+xe],[.475,.214,ae+xe],[.31,.214,ae+xe]],.006,G,23);j(.489,.286,ae,.007,.022,.025,_,21),j(.496,.286,ae,.003,.013,.016,O),j(.499,.289,ae,.003,.005,.017,N,21),re([[.305,.349,.167*Z],[.32,.353,.204*Z],[.406,.353,.204*Z],[.429,.349,.167*Z]],.009,$),j(.409,.301,.169*Z,.042,.025,.004,Wt,25)}j(.48,.321,0,.004,.049,.078,Wt,22),L([.484,.285,-.061],[.493,.285,-.061],.023,11284532,0,.022,12),L([.493,.285,-.061],[.495,.285,-.061],.013,15688516);for(let Z=0;Z<3;Z++){const ae=.061-.014*Z;re(Array.from({length:13},(xe,ee)=>{const he=ee*Math.PI/6;return[.38+ae*Math.cos(he),.435+.003*Z,ae*Math.sin(he)]}),.009,G,23)}j(.381,.439,.045,.013,.012,.033,O),re([[.439,.434,0],[.46,.433,-.046],[.481,.422,-.077],[.491,.374,-.099]],.008,G,23)}if(w&&t)j(.146,.249,-.324,.111,.094,.065,1792373,h2);else if(w){Y(.146,.231,-.323,.124,.092,.066,.021,O,24),Y(.146,.158,-.323,.126,.019,.067,.019,$),Y(.146,.306,-.323,.128,.035,.071,.018,V,24),Y(.146,.278,-.391,.105,.044,.009,.008,V,24),j(.146,.235,-.399,.1,.005,.005,11102780),L([.146,.27,-.4],[.146,.27,-.41],.05,Wt,26,.05,13),L([.269,.245,-.319],[.278,.245,-.319],.044,Wt,26,.044,13);for(const ae of[-.079,.079]){const xe=.146+ae;j(xe,.25,-.399,.014,.073,.008,$),j(xe,.23,-.407,.02,.018,.006,_,21),j(xe,.23,-.412,.012,.01,.004,O),j(xe,.23,-.416,.002,.012,.002,N,21),L([xe,.294,-.406],[xe,.294,-.412],.008,N,21)}re([[.061,.333,-.327],[.083,.371,-.327],[.209,.371,-.327],[.231,.333,-.327]],.012,$);const Z=[[.174,.335,-.348],[.244,.359,-.26],[.301,.407,-.108],[.302,.437,.004],[.254,.499,.135],[.13,.533,.219],[.023,.527,.273]];re(Z,.022,O,24),re(Z.map(([ae,xe,ee])=>[ae+.016,xe+.004,ee]),.0055,G),L([.295,.396,-.145],[.308,.411,-.091],.026,_,21)}if(g){const Z=b.length;if(P=Hl,t)L([.213,.71,.123],[.51,.71,.123],.049,Ft,0,.062,9),L([.462,.71,.123],[.535,.71,.123],.086,_,21);else{const ee=(he,fe,K,ce,ve=21,X=K)=>L([he,.71,.123],[fe,.71,.123],K,ce,ve,X,12);ee(.194,.234,.055,Ft,0,.05),ee(.233,.312,.04,_),ee(.247,.261,.047,N),ee(.296,.442,.052,O,24,.061);for(const he of[.292,.31,.392,.421])ee(he,he+.012,.061+(he-.292)*.05,_);ee(.428,.497,.07,V,0,.08),ee(.49,.538,.082,_),ee(.528,.543,.084,N),ee(.542,.546,.073,Ft,0),ee(.546,.552,.063,1459816,27,.057),T(.552,.728,.109,.005,.016,.018,10022632,21),T(.552,.741,.133,.004,.007,.007,Wt,21),re([[.301,.666,.162],[.321,.576,.209],[.384,.543,.205],[.445,.578,.19],[.475,.66,.17]],.008,$),L([.455,.763,.133],[.455,.8,.133],.029,_,21,.031,8),L([.455,.791,.133],[.455,.805,.133],.032,Ft,0,.031,10)}const ae=(R?.242:oe?.123:te?.127:B?.096:.117)-.123,xe=(R?.766:se)-.71;for(let ee=Z;ee<b.length;ee+=3)b[ee+1]+=xe,b[ee+2]+=ae}const We=new ft;return We.name="watch-"+e+"-"+u,We.setAttribute("position",new Qe(b,3)),We.setAttribute("color",new Qe(k,3)),We.setAttribute("sailorForm",new u0(S,3)),We.setAttribute("sailorPiece",new u0(C,4)),We.setIndex(A),We.computeVertexNormals(),We.computeBoundingBox(),We.computeBoundingSphere(),We.boundingSphere.radius+=.13,We}function zf(e){return e.replace("void main() {",`void main() {
    mat4 watchFrame=instanceMatrix;
    watchFrame[0].w=affineRow.x; watchFrame[1].w=affineRow.y; watchFrame[2].w=affineRow.z;
    #define instanceMatrix watchFrame
  `)}const Af=`
attribute vec4 sailorPiece;
attribute vec4 crewMotion;
attribute vec3 sailorForm;
attribute vec4 crewEmotion;
attribute vec4 crewAction;
uniform vec3 affineRow;
uniform float watchClock;
varying vec3 sailorAxis;
varying vec4 sailorLocal;
varying vec4 sailorPaint;
varying vec4 sailorState;

mat2 turnSailor(float a) {
  float c=cos(a), s=sin(a);
  return mat2(c,s,-s,c);
}
void sailorPose(inout vec3 p, inout vec3 n) {
  sailorAxis=n;
  float joint=sailorPiece.x, role=sailorPiece.z;
  float animal=sailorForm.x;
  float mood=crewEmotion.y, response=crewEmotion.z, brace=crewEmotion.w;
  float wind=crewAction.x, nodCue=crewAction.y, elevation=crewAction.z, gesture=crewAction.w;
  sailorState=vec4(animal,sailorForm.y,mood,response);
  float walking=crewMotion.x, work=crewMotion.z;
  float t=watchClock, seed=crewMotion.y;
  float pace=1.+.127*sin(seed*2.43);
  float phase=t*12.4*pace+seed;
  // Boots only follow the stride. Keep the same pivot math at rest so
  // even tiny silhouettes and their shadows round to the same position.
  sailorLocal=vec4(p,0.);
  sailorPaint=vec4(sailorPiece.yzw,0.);
  float stepWave=walking==0.?0.:sin(phase)*walking;
  if(joint==2. || joint==3.) {
    float side=joint==2.?-1.:1.;
    mat2 stride=walking==0.?mat2(1.):turnSailor(side*stepWave*.31);
    vec2 hip=vec2(0.,.135);
    p.xy=hip+stride*(p.xy-hip);
    p.y+=.018*abs(stepWave);
    p.x+=.099*side*stepWave;
    if(walking!=0.) p.y+=.066*walking*max(0.,side*cos(phase));
    n.xy=stride*n.xy;
    return;
  }
  float breathe=sin(t*2.7*pace+seed);
  float sweep=sin(t*1.82*pace+seed);
  float joy=mood==1.?response:0., startled=mood==3.?response:0.;
  float relief=mood==7.?response:0., fatigue=mood==6.?response:0.;
  float frown=(mood==2.||mood==8.)?response:0., worry=mood==5.?response:0.;
  float attention=mood==4.?response:0.;
  // Each triangle belongs to one finish. Only the facial markings,
  // eyeballs and corneas consume the eyelid and glance varyings.
  if(sailorPiece.y==1. || sailorPiece.y==11. || sailorPiece.y==12.) {
    float blinkTime=abs(fract(t*.283*pace+seed*.15915+.075*sin(1.49*t+seed))-.5);
    float blink=step(.0001,t)*(1.-smoothstep(.004,.032,blinkTime))*(1.-startled);
    float lid=max(blink,clamp(.97*joy+.47*frown+.24*attention+.73*fatigue+.8*relief,0.,1.));
    float glance=sin(1.45*t*pace+seed)*(1.-.73*attention)*step(.001,t);
    sailorLocal.w=lid;
    sailorPaint.w=glance;
    if(sailorPiece.y==12.) {
      float center=animal==3.?.766:animal==2.?.623:.709;
      float gap=animal==3.?.242:animal==1.?.123:animal==0.?.127:animal==4.?.096:.117;
      float dz=abs(p.z)-gap;
      float slope=.46*frown-.34*worry+.18*attention;
      p.y=center+(p.y-center)*(1.+.31*startled-.87*lid)
        +lid*(.01-12.*dz*dz)*(1.-1.7*fatigue)+slope*dz+.005*elevation*(1.-lid);
      p.z+=sign(p.z)*dz*(.19*lid+.2*startled)+.005*glance*(1.-lid);
      p.x-=.014*lid;
    }
  }
  if(sailorPiece.y==28.) {
    float flutter=clamp((.431-p.y)*5.2,0.,1.);
    float flap=sin(t*7.4+seed+p.y*28.+p.z*7.);
    p.x+=flutter*((.023+.029*brace)*flap-.073*wind);
    p.y+=flutter*(.041*brace+.009*flap);
  }
  if(sailorPiece.y==15. && joint==0.) {
    float flutter=1.-smoothstep(.344,.482,p.y);
    p.z+=flutter*(.022*sin(t*3.67+seed)+.013*sin(t*7.+seed)+.061*wind);
    p.x+=flutter*.035*(1.+sweep);
  }
  if(joint==1. || joint==7.) {
    // The lookout's telescope follows a long arc across the horizon.
    float interested=smoothstep(.49,.94,sin(t*.88*pace+seed))*(1.-.85*attention);
    float scan=.13*sweep+.055*sin(3.3*t+seed)+.19*interested;
    if(role==4.) scan+=.26*sin(t*1.74+seed);
    if(role==1.) scan+=work*.36*sin(t*.94+seed);
    scan*=1.-.7*startled-.38*brace-.57*attention;
    if(sailorPiece.y==10.) {
      float side=sign(p.z);
      float flick=smoothstep(.87,.992,sin(t*2.28+side+seed));
      float earAngle=.28*(worry+fatigue)+.21*frown+.33*brace-.14*startled;
      mat2 bend=turnSailor(side*(.24*flick+earAngle)+.14*wind);
      vec2 root=vec2(.767,.16*side);
      p.yz=root+bend*(p.yz-root); n.yz=bend*n.yz;
    }
    float nod=.043*breathe+.035*stepWave+.041*joy+.15*startled+.30*elevation
      -.145*nodCue-.089*brace-.095*frown-.093*fatigue;
    if(role==3.) nod-=.12*work+.13*interested;
    if(role==4. || role==5.) nod+=.123*interested-.056*breathe;
    // Keep the muzzle above the collar when the sailor braces. A short
    // rabbit chin and the raised lining of a parka leave less clearance.
    float dip=animal==2.?.112:animal==0.?.161:.22;
    nod=clamp(nod,-dip*(sailorForm.y==2.?.76:1.),.34);
    // Twist the continuous body above the collar. The belly stays planted
    // and the entire face, ears, hat and telescope share one rigid motion.
    float upper=joint==7. || sailorPiece.y!=1. ? 1. : smoothstep(.464,.618,p.y);
    mat2 yaw=turnSailor(scan*upper), tilt=turnSailor(nod*upper);
    mat2 lean=turnSailor(upper*(.066*sin(t*1.95+seed)+.082*joy));
    p.y-=.531;
    p.yz=lean*p.yz; n.yz=lean*n.yz;
    p.xz=yaw*p.xz; n.xz=yaw*n.xz;
    p.xy=tilt*p.xy; n.xy=tilt*n.xy;
    p.y+=.531;
  } else if(joint==6.) {
    mat2 wag=turnSailor((.22+.34*joy-.16*frown-.11*brace)*sin(4.1*t*pace+seed)+.21*stepWave);
    p.x+=.135;
    p.xz=wag*p.xz; n.xz=wag*n.xz;
    p.x-=.135;
  } else if(joint==4. || joint==5.) {
    float side=joint==4.?-1.:1.;
    float width=animal==3.?.379:animal==1.?.348:animal==2.?.273:.308;
    vec3 shoulder=vec3(.024,.44,width*.93*side);
    p-=shoulder;
    float swing=-side*.39*stepWave+.069*breathe;
    if(role==0. && side>0.) {
      float greeting=clamp(max(gesture,joy)*(1.-.68*brace),0.,1.);
      mat2 wave=turnSailor(mix(1.96,.28*sin(t*8.+seed),greeting));
      p.yz=wave*p.yz; n.yz=wave*n.yz;
      swing=-.17+.37*greeting*sin(t*6.+seed)+.21*startled;
    }
    if(role==2.) {
      float angle=-.53+.35*gesture+work*(.84+.61*sin(4.4*t*pace+side*.5+seed))-.41*walking;
      mat2 signalArm=turnSailor(-side*angle);
      p.yz=signalArm*p.yz; n.yz=signalArm*n.yz;
      swing=.07*sweep;
    }
    if(role==3. && side>0.) swing=-.13+work*.32*sin(t*5.3*pace+seed)+.33*gesture;
    if(role==1. && side<0.) swing+=.83*gesture;
    if(role==4.) swing=0.;
    if(role==5. && side>0.) swing=.17+.35*work*sweep+.43*gesture;
    mat2 lift=turnSailor(swing);
    p.xy=lift*p.xy; n.xy=lift*n.xy;
    p+=shoulder;
  }
  // The courier shifts the parcel with both hands. A single rotation
  // near the hips lets the crew lean into the wind without sliding.
  if(joint==8. || role==4. && (joint==4.||joint==5.))p.y+=.027*gesture;
  mat2 bracePose=turnSailor(-.127*brace+.06*startled-.04*fatigue);
  p.y-=.129;
  p.xy=bracePose*p.xy; n.xy=bracePose*n.xy;
  p.y+=.129;
  // Roll the weight from paw to paw instead of sliding the body.
  p.y+=.006*breathe+(walking==0.?0.:.023*walking*abs(sin(phase)))+.008*joy;
  mat2 rock=turnSailor(.05*stepWave+.012*breathe-.13*wind);
  p.yz=rock*p.yz; n.yz=rock*n.yz;
  p.z+=.014*stepWave;
}
`,m2=`
uniform sampler2D brushPrint;
varying vec3 sailorAxis;
varying vec4 sailorLocal;
varying vec4 sailorPaint;
varying vec4 sailorState;
float softDot(vec2 p, vec2 r, float aa) {
  float w=aa/max(.001,min(r.x,r.y));
  return 1.-smoothstep(1.-w,1.+w,length(p/r));
}
float band(float p, float halfWidth, float aa) {
  return 1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(p));
}
void sailorDye(inout vec3 dye, out vec3 gleam) {
  vec3 p=sailorLocal.xyz;
  // Perspective interpolation can shift constant ids by a fraction of an
  // ulp. Snap just the ids, keeping the sleeve distance continuous.
  float finish=floor(sailorPaint.x+.5), role=floor(sailorPaint.y+.5);
  float animal=floor(sailorState.x+.5), weather=floor(sailorState.y+.5);
  float mood=floor(sailorState.z+.5), response=sailorState.w;
  bool frog=animal==3., hare=animal==2., bird=animal==1., fox=animal==0.;
  bool kitten=animal==4., pup=animal==5.;
  float joy=mood==1.?response:0., startled=mood==3.?response:0.;
  float relief=mood==7.?response:0., fatigue=mood==6.?response:0.;
  float frown=(mood==2.||mood==8.)?response:0., worry=mood==5.?response:0.;
  float attention=mood==4.?response:0.;
  float z=abs(p.z);
  float aa=max(.00075,.45*length(fwidth(p)));
  float detail=1.-smoothstep(.014,.062,aa);
  vec3 gold=vec3(1.,.57,.08), wool=vec3(1.,.919,.764), blue=vec3(.009,.03,.072);
  gleam=vec3(0.);
  // The fur marks are part of the model. The tiny clusters are laid out
  // like short brush impressions, offset from one row to the next.
  if(finish==1. || finish==11.) {
    float lid=sailorLocal.w;
    float height=hare?.623:frog?.766:.709;
    float space=frog?.242:bird?.123:fox?.127:kitten?.096:.117;
    vec2 eye=vec2(z-space,p.y-height);
    vec3 coffee=vec3(.018,.009,.015);
    float flank=1.-smoothstep(.16,.225,z);
    if(finish==1.) {
      float bib=softDot(vec2(p.z,p.y-.327),vec2(frog?.28:bird?.285:.222,.264),aa);
      float cheek=0.;
      if(bird) {
        cheek=softDot(eye+vec2(.014,.052),vec2(.119,.165),aa);
        cheek=max(cheek,softDot(vec2(p.z,p.y-.546),vec2(.208,.153),aa));
      } else if(fox) {
        cheek=(1.-smoothstep(.637-aa,.64+aa,p.y-.042*smoothstep(.06,.243,z)))
          *smoothstep(.465,.579,p.y);
      } else if(kitten) {
        cheek=softDot(vec2(p.z,p.y-.598),vec2(.195,.094),aa);
        if(p.x>0.) dye*=1.-.32*smoothstep(.754,.81,p.y)*max(band(z-.072,.016,aa),band(z,.016,aa));
      }
      float cream=max(cheek,bib)*smoothstep(-.02,.09,p.x);
      dye=mix(dye,wool,cream);
      if(detail>.01) {
        vec2 plane=abs(p.x)>.175 ? p.zy : p.xy;
        vec2 grain=plane*vec2(24.+animal,19.+animal);
        grain.x+=.38*grain.y;
        vec2 key=floor(grain);
        float jitter=fract(52.982*fract(dot(key+animal*1.29,vec2(.06711,.00584))));
        float scatter=fract(jitter*7.312+.238);
        vec2 dab=fract(grain)-vec2(.31+.38*jitter,.26+.48*scatter);
        dab.x+=(.48-.55*jitter)*dab.y;
        float stamp=softDot(dab,vec2(.106+.174*scatter,.136+.19*jitter),aa*24.)*smoothstep(.19,.44,jitter);
        float furPatch=softDot(vec2(z-.087,p.y-.254+.29*z),vec2(.091,.108),.033)*flank;
        furPatch=max(furPatch,softDot(vec2(p.x-.063,p.y-.389-.37*p.x),vec2(.165,.084),.043)*(1.-flank));
        furPatch=max(furPatch,softDot(vec2(p.x+.006,p.y-.717+.27*p.x),vec2(.139,.066),.022)*(1.-flank));
        furPatch=max(furPatch,softDot(vec2(p.z+.074,p.y-.81),vec2(.091,.032),.022));
        vec3 mark=cream>.5 ? mix(dye,fox?vec3(.84,.233,.051):coffee,.264) :
          (animal>=4. || hare) ? dye*.69 : mix(dye,wool,.20);
        dye=mix(dye,mark,furPatch*stamp*detail);
      }
      // A little safety waistcoat and two teal overall straps stay open at
      // the front, leaving the belly fur visible as the arms reach out.
      if((role==2. || role==3.) && p.y<.494 && p.y>.19) {
        float edge=role==2. ? .165-.21*(p.y-.19) : .221-.19*(p.y-.19);
        float vest=role==2. ? smoothstep(edge-aa,edge+aa,z) : band(z-edge,.027,aa);
        float tape=role==2. ? band(p.y-.291,.023,aa) : band(p.y-.287,.014,aa);
        dye=mix(dye,mix(role==2.?gold:vec3(.014,.178,.162),wool,tape),p.x<0.?1.:vest);
      }
    }
    if(p.x>(frog?.114:.05) && p.y>.511) {
      if(!frog || finish==11.) {
        vec2 lens=eye;
        lens.x-=.004*sign(p.z)*sailorPaint.w;
        float slope=.46*frown-.34*worry+.18*attention;
        lens.y-=lid*(.01-12.*lens.x*lens.x)*(1.-1.7*fatigue)+slope*lens.x;
        float radius=frog?.044:pup?.035:kitten?.022:fox?.024:.029;
        float iris=softDot(lens,vec2(mix(radius,.038,lid),mix(radius*1.08,.0065,lid))*(1.+.23*startled),aa);
        if(frog || bird) dye=mix(dye,wool,softDot(eye,vec2(radius+.012,radius+.015),aa)*(1.-lid));
        dye=mix(dye,coffee,iris*.63);
        // The footprint filter has already made these marks exactly
        // transparent on distant faces. Preserve the broad iris and blush.
        if(detail>0.) {
          float glint=softDot(lens-vec2(.31*sign(p.z),.36)*radius,vec2(radius*.26),aa);
          gleam+=wool*iris*detail*glint*(1.-lid)*.12;
          float bend=.61*frown-.51*worry+.28*attention-.18*fatigue;
          float lift=.065+.014*startled-.027*frown-.014*attention-.013*fatigue;
          float brow=softDot(vec2(eye.x+.007,eye.y-lift-bend*eye.x),vec2(.033,.009+.003*frown),aa);
          float browAlpha=clamp(.56+.38*response,0.,1.);
          vec3 line=(fox && frown+worry<.25) ? wool : coffee;
          dye=mix(dye,line,brow*detail*browAlpha);
        }
      }
      if(finish==1.) {
        vec2 cheek=eye-vec2(frog?-.043:.036,frog?-.106:-.061);
        float blush=softDot(cheek,vec2(.044,.021),aa+.007);
        dye=mix(dye,vec3(1.,.266,.213),blush*(.28+.26*joy+.19*relief+.31*frown));
        if(detail>0. && (pup || hare)) {
          float strokes=band(abs(cheek.x-.74*cheek.y)-.014,.0045,aa)*band(cheek.y,.014,aa);
          dye=mix(dye,vec3(.96,.163,.117),strokes*detail);
        }
        if(detail>0. && kitten && eye.x>.085 && detail<.5) {
          float whisker=band(eye.y+.048-.18*eye.x,.0045,aa)+band(eye.y+.069+.13*eye.x,.004,aa);
          dye=mix(dye,coffee,.82*whisker*detail);
        }
        if(detail>0. && !bird && z<.095) {
          float smileY=hare?.541:frog?.594:fox?.604:.603;
          float span=frog?.078:kitten?.052:.048;
          float curve=.007+.015*joy+.01*relief-.03*frown-.024*worry-.009*fatigue-.007*attention;
          float arc=smileY+curve*(frog?1.55:1.)*pow(min(1.,z/span),2.);
          if(kitten || hare) arc+=.007*(1.-smoothstep(0.,.026,z));
          float smile=band(p.y-arc,frog?.007:.005,aa)*(1.-smoothstep(span-aa,span+aa,z));
          float nose=!frog ? band(p.z,.0035,aa)*band(p.y-smileY-.021,.019,aa) : 0.;
          float mouth=softDot(vec2(p.z,p.y-smileY),vec2(.041,.003+.028*joy),aa);
          mouth*=1.-smoothstep(arc-aa,arc+aa,p.y);
          float gasp=softDot(vec2(p.z,p.y-smileY+.004),vec2(.02,.025),aa);
          float lips=mix(max(nose,max(smile,mouth)),gasp,startled);
          dye=mix(dye,coffee,lips*detail);
          float tongue=softDot(vec2(p.z,p.y-smileY+.025),vec2(.032,.013),aa);
          dye=mix(dye,vec3(1.,.18,.19),tongue*mouth*detail);
        }
      }
    }
  } else if(finish==2. && bird) {
    dye=mix(dye,vec3(.812,.174,.013),1.-smoothstep(.641-aa,.641+aa,p.y));
    float seam=.637+(.009+.012*joy-.024*frown)*smoothstep(0.,.07,z);
    dye=mix(dye,vec3(.14,.025,.019),band(p.y-seam,.004+.009*joy+.013*startled,aa));
  } else if(finish==3. && detail>0.) {
    float hem=(hare?.438:.484)-(weather==2.?.035:weather==1.||weather==3.?.011:0.);
    dye=mix(dye,role==0.?gold:wool,band(p.y-hem,.006,aa)*detail);
  } else if(finish==4. && detail>0.) {
    // Service braid on the sleeve, counted from the shoulder so it stays
    // perpendicular to the arm as the signalling wands rise and fall.
    float reach=sailorPaint.z/256.;
    float bars=band(reach-.103,.006,aa);
    if(role==0. || role==1. || role==3.) bars=max(bars,band(reach-.079,.006,aa));
    if(role==0.) bars=max(bars,band(reach-.055,.006,aa));
    dye=mix(dye,role==0.?gold:wool,bars*detail);
  } else if(finish==5. && !(role==5. && p.x>.1)) {
    p.y+=hare?.102:frog && role!=3.?.18367*(1.-p.y):0.;
    if(role==0.) {
      dye=mix(dye,blue,1.-smoothstep(.897-aa,.897+aa,p.y));
      dye=mix(dye,gold,band(p.y-.879,.007,aa));
      if(p.x>.09) dye=mix(dye,gold,softDot(vec2(p.z-.044,p.y-.921),vec2(.034,.031),aa));
    }
    if(role==1. || role==4.) {
      dye*=.91+.09*detail*sin(32.*atan(p.x,p.z+.00001));
      dye*=1.-.31*band(p.y-.875,.028,aa);
    }
    if(role==3.) dye=mix(dye,wool,band(p.z,.027,aa));
  } else if(finish==6. || (finish==5. && role==5. && p.x>.1)) {
    if(finish==5.)p.y+=hare?.102:frog?.18367*(1.-p.y):0.;
    vec2 h=finish==6.?vec2(abs(p.x-.146),p.y-.249):vec2(abs(p.z+.031),p.y-.907);
    float heart=softDot(vec2(h.x-.023,h.y-.009),vec2(.025),aa);
    float tip=1.-smoothstep(.052-aa,.052+aa,h.x+abs(h.y+.012));
    dye=mix(dye,vec3(.97,.055,.069),max(heart,tip));
  } else if(finish==7.) {
    if(fox || kitten) dye=mix(dye,wool,smoothstep(.479-aa,.484+aa,p.y-.37*(p.x+.25)));
  } else if(finish==8.) {
    dye*=.48+.52*smoothstep(.23-aa,.23+aa,p.y);
    dye=mix(dye,vec3(.01,.108,.19),band(z-.112,.021,aa));
    if (p.x>.45) dye=mix(dye,wool,band(z,.075,aa)*band(p.y-.322,.052,aa));
  } else if(finish==17.) {
    // Quilting, reflective piping and hot-weather facing follow the coat.
    bool rain=weather==1. || weather==3.;
    if(p.y<.515) {
      if(weather==2.) {
        float seam=band(p.y-.305,.006,aa)+band(p.y-.197,.006,aa);
        dye*=1.-.23*seam;
      }
      if(weather==4.) dye=mix(dye,wool,.68+.26*band(p.z,.024,aa));
      if(rain) {
        float tape=band(p.y-.234,.017,aa);
        if(p.x<0.) tape=max(tape,band(z-.156,.019,aa));
        dye=mix(dye,wool,.84*tape);
        gleam+=vec3(.12,.19,.24)*tape;
      }
      if(p.x>.08) dye=mix(dye,blue,band(p.z,.01,aa)*.68);
    }
  } else if(finish==18.) {
    if(weather==2.) dye=mix(dye,wool,band(p.y-(hare?.383:.429),.007,aa));
  } else if(finish==19.) {
    dye=mix(dye,blue,1.-smoothstep(.018,.022,p.y));
  } else if(finish==28.) {
    float inset=band(p.y-.351,.04,aa)*band(z-.638,.045,aa);
    dye=mix(dye,p.z>0.?wool:blue,inset);
  } else if(finish==29.) {
    float ruled=band(fract(p.y*38.)-.5,.074,aa*38.);
    dye=mix(dye,blue,.64*ruled*band(p.z-.228,.059,aa)*detail);
  } else if(finish==20.) {
    // The parcel has folded seams, dark oiled edges and a fine canvas nap.
    float fold=band(p.y-.342-.62*(.164-z),.0035,aa)*smoothstep(.1,.167,z);
    dye*=1.-.26*fold-.16*band(z-.144,.006,aa);
    dye*=1.+.063*detail*sin((p.y+p.z*.5)*430.);
  } else if(finish==21.) {
    float brushed=.5+.5*sin(47.*p.y+32.*p.x-11.*p.z);
    gleam=dye*(.12+.28*brushed)+vec3(.12)*brushed*brushed;
  } else if(finish==22.) {
    // Hand-stamped gull and a pair of wavy cancellation marks.
    float gull=band(p.y-.332-.017*sin(z*45.),.005,aa)*band(z,.061,aa);
    float wave=band(abs(p.y-.304-.004*sin(p.z*93.))-.007,.0028,aa)*band(z,.057,aa);
    dye=mix(dye,vec3(.012,.17,.214),max(gull,wave)*detail);
  } else if(finish==23.) {
    float twist=.5+.5*sin(dot(vec3(286.,-221.,199.),p));
    dye*=1.-.27*twist*detail;
  } else if(finish==24.) {
    float edge=max(band(p.y-.289,.0025,aa),band(p.y-.173,.0025,aa));
    float stitch=band(fract((p.x+p.z)*51.)-.5,.27,aa*51.);
    dye=mix(dye,wool,edge*stitch*.84*detail);
    dye*=1.+.071*detail*cos(453.*p.x-207.*p.z);
  } else if(finish==25.) {
    float ruled=band(fract(p.y*75.)-.5,.14,aa*75.);
    dye=mix(dye,blue,ruled*.51*detail);
  } else if(finish==26.) {
    vec2 h=p.x>.25 ? vec2(abs(p.z+.319),p.y-.245) : vec2(abs(p.x-.146),p.y-.27);
    float heart=softDot(vec2(h.x-.015,h.y-.009),vec2(.017),aa);
    float tip=1.-smoothstep(.035-aa,.035+aa,h.x+abs(h.y+.002));
    dye=mix(dye,vec3(.92,.048,.083),max(heart,tip));
  } else if(finish==27.) {
    float r=length(p.yz-vec2(frog?.766:hare?.623:.709,frog?.242:bird?.123:fox?.127:kitten?.096:.117));
    dye=mix(dye,vec3(.047,.72,.75),.78*band(r-.046,.003,aa));
    gleam=dye*.39;
  } else if(finish==9.) gleam=vec3(.96,.091,.018);
}
`,T0=new WeakMap;function g2(e){const t=T0.get(e);if(!t)throw new TypeError("Expected a sailor material");if(t.depth)return t.depth;const a=new Ii({depthPacking:id});return a.customProgramCacheKey=()=>"watch-shadow-v4",a.onBeforeCompile=n=>{n.uniforms.affineRow={value:new Float32Array(3)},n.uniforms.watchClock=t.clock,n.vertexShader=Af+zf(n.vertexShader).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 sailorNormal=normal;
      sailorPose(transformed,sailorNormal);`)},t.depth=a,a}function v2(e){const t=new sd({vertexColors:!0}),a=Zm();return T0.set(t,{clock:e}),t.addEventListener("dispose",()=>{const n=T0.get(t);a.dispose(),n.depth?.dispose(),n.depth=void 0}),t.name="deck-watch",t.customProgramCacheKey=()=>"deck-watch-v6",t.onBeforeCompile=n=>{n.uniforms.affineRow={value:new Float32Array(3)},n.uniforms.watchClock=e,n.uniforms.brushPrint={value:a},n.vertexShader=Af+e2+zf(n.vertexShader).replace("#include <color_vertex>",`#include <color_vertex>
        if(sailorForm.z>0.) vColor.rgb=sailorFur(vColor.rgb);`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 sailorPoint=position;
        sailorPose(sailorPoint,objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=sailorPoint;`),n.fragmentShader=m2+G0+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 sailorGlint;
        sailorDye(diffuseColor.rgb,sailorGlint);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        vec3 facet=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        float cut=abs(sailorPaint.x-12.)<.5 ? .08 : .41;
        if(dot(facet,facet)>1.e-28) normal=normalize(mix(normal,normalize(facet),cut));`).replace("#include <opaque_fragment>",`
        ${t2}
        #include <opaque_fragment>`)},t}function y2(e,t,a,n,o,s){return o||s>=40?"storm":e==="arctic"||e==="antarctic"||n==="snow"?"cold":n==="rain"?"rain":t==="day"&&a==="summer"?"heat":"fair"}function w2(e,t,a){const n=ut(tt("watch",e,t)),o=[0,1,2,3,4,5];return Array.from({length:a},(s,r)=>{if(r%o.length===0)for(let i=o.length-1;i>0;i--){const c=Math.floor(n()*(i+1));[o[i],o[c]]=[o[c],o[i]]}return{species:o[r%o.length],dye:Math.fround(n()),temperament:n(),offset:Math.fround(n()*6.28),pace:.78+.39*n(),delay:.06+.48*n()}})}function x2(){return{mood:ct.neutral,strength:0,brace:0,lean:0,nod:0,gaze:0,gesture:0,yaw:0,work:0,glyph:0,cue:0,cueAt:-1/0}}const mo=ke.smoothstep;function b2(e,t){const a=t.offset,n=e*t.pace;return n+a*2.5+.72*Math.sin(n*.53+a)+.94*Math.sin(n*.24+2.8*a)}function R0(e,t,a,n={wind:0,gust:0,heel:0,sea:0}){return n.wind=Math.min(1,t.wind/55),n.gust=.66+.21*Math.sin(.94*a),n.heel=mo(Math.abs(e.heel),.024,.17),n.sea=.18*mo(t.seaState,3,8),n}function M2(e,t,a,n,o,s,r,i=R0(n,o,s)){const{temperament:c,offset:l,delay:u}=a,f=s*a.pace,h=mo(Math.sin(f*.95+l)+.48*Math.sin(.494*f-l),-.32,.84),g=mo(Math.cos(f*.59-l)+.4*Math.sin(f*.86+l),.35,1.2),m=o.weather==="storm",x=m||o.weather==="rain",p=t.duty==="sight"||t.duty==="bridge",w=t.duty==="boat"||t.duty==="care",M=t.duty==="flight",v=i.wind*(i.gust+.13*Math.cos(2.23*s+l)),z=i.heel;e.brace=Math.min(1,v*.79+z*.75+n.surge*.83+i.sea),e.lean=ke.clamp(Math.sin(n.windAngle-t.yaw)*v-4*n.heel,-1,1),e.work=t.role==="signal"?t.task:t.task*(.23+.77*h),e.nod=.14*h,e.gaze=p?.22*g:t.duty==="plant"?-.57*h:0,e.gesture=g*(t.role==="captain"?.18:.46),e.yaw=t.route?0:(.15+.27*Number(p))*(h-.58*g-.35),e.mood=h>.62?ct.focus:ct.neutral,e.strength=.66;let y=0;t.tool==="clipboard"&&(e.gaze=-.73*h,e.nod=.49*h,e.gesture=h),(t.tool==="rope"||t.tool==="supplies"||t.role==="deckhand")&&(e.gaze=-.36*(1-r),e.gesture=.7*(1-r),e.nod=.39*g*(1-r)),x?(e.mood=c<.22?ct.worried:c<.54||m?ct.grumpy:ct.focus,e.strength=m?.92:.64,e.gaze-=v*.29):o.weather==="cold"&&h<.21&&c<.52?e.mood=ct.tired:o.weather==="heat"&&c>.68&&g>.62&&(e.mood=ct.tired,e.nod=.34,e.gesture=.84);const d=s-n.selectedAt;if(n.highlighted&&d<3.6&&!o.reduced){const k=mo(d,.49,.92)*(1-mo(d,1.96,3.55));e.gesture=k,e.nod=k*(.65+.35*Math.sin(8*d)),d>.55&&d<2.99&&(e.mood=m?c>.5?ct.angry:ct.grumpy:x?ct.worried:c<.33&&d<1.54?ct.surprise:c>.82&&t.role!=="captain"?o.weather==="heat"?ct.tired:ct.grumpy:c>.57&&t.role!=="captain"?ct.relieved:ct.joy,e.strength=.97,y=1)}if(o.result!==null&&(e.mood=o.result?c<.51?ct.relieved:ct.joy:c<.38?ct.tired:ct.worried,e.strength=.94,e.gesture=o.result?.91:.08,e.gaze=o.result?.49:-.52,y=2),n.launch>0&&n.launch<16&&w){const k=mo(n.launch,0,.79)*(1-mo(n.launch,15.57,16)),C=n.launch<3.15||n.launch>12.95;e.yaw=n.turn*k,e.nod=.16*h,e.gaze=(n.aboard?.41:-.43)*k,e.work=(C?.97:.29)*k,e.gesture=C?.93:.38,e.mood=n.launch<1.46?ct.surprise:n.launch>14.1?ct.relieved:ct.focus,e.strength=.89,C&&(y=n.launch<3.15?3:4)}if(n.aircraft>.001&&(M||p)){const k=n.aircraft*(M?1:.69);e.yaw=n.bearing*k,e.gaze=n.aloft?.83*k:-.19*k,e.work=t.task+(1-t.task)*k,e.gesture=k,e.mood=M?ct.focus:ct.surprise,e.strength=.95,p&&(y=5)}else n.relief>0&&M&&!m&&(e.mood=ct.relieved,e.gesture=n.relief,e.gaze=.6*n.relief,e.strength=n.relief,y=6);const S=s-n.whistleAt-u;if(S>=0&&S<3.12&&(p||t.role==="signal"||n.warning)){const k=mo(S,0,.35)*(1-mo(S,2,3.1));e.gesture=k,e.nod=k,e.gaze=.37*k,e.yaw+=.57*k*(t.z>0?1:-1),e.mood=n.warning?ct.surprise:ct.focus,e.strength=.96,y=7}(n.surge>.18||m&&(n.flash>.76+u*.3||z>.81))&&(e.mood=n.surge>.56?ct.surprise:c<.31?ct.angry:c>.63?ct.worried:ct.grumpy,e.strength=1,e.nod=.62*z,e.gaze=Math.max(n.flash,n.surge)*.74,e.gesture=1,e.work*=.34,y=8),y!==e.cue&&(e.cue=y,y&&(s-e.cueAt>1.75||y===1||y===8)&&(e.cueAt=s));const b=s-e.cueAt-(y===1?.06:u);e.glyph=y&&e.mood!==ct.focus&&!o.reduced?mo(b,0,.18)*(1-mo(b,.83,1.27)):0}function Pf(e){switch(e){case"fleet-aviation-ship":case"short-deck-aviation-ship":case"uncrewed-aviation-ship":return[-1.42,.301,-.205];case"expeditionary-aviation-dock":return[-.71,.247,0];case"undersea-systems-tender":case"autonomous-mine-support-ship":return[-1.4,.23,0];case"stealth-littoral-corvette":return[-.93,.075,0];case"area-defense-destroyer":case"multirole-frigate":return[-.93,.123,0];default:return}}const Xr=1.45,Kr=3.3,k2=4,S2=7.25;function z2(e){const t=new Map,a={},n={},o=new Map;for(const i of e){if(i.domain==="subsurface")continue;const c=o.get(i.type)??[];c.push(i),o.set(i.type,c),(i.domain==="air"?n:a)[i.type]=c.length}if(!Object.keys(n).length||!Object.keys(a).length)return t;for(const i of o.values())i.sort((c,l)=>c.ordinal-l.ordinal);const{assignmentsByAircraft:s}=kd(Gu,m0,a,n),r=new Map;for(const i of m0){const c=o.get(i.id);if(!c)continue;const l=i.kind==="rotary"||i.kind==="uncrewed-vertical",u=l?.228:/surveillance|patrol|relay|refueling|support/.test(i.id)?.157:.1,f=l?.236:.224,h=f*u*(i.id.includes("uncrewed")?.78:1),{relativeSpeed:g}=In(i.id);let m=0;for(const[x,p]of Object.entries(s[i.id])){const w=o.get(x),M=Pf(x);if(!M){m+=p;continue}let v=r.get(x)??0;for(let z=0;z<p;z++,v++){const y=w[v%w.length],d=c[m++],S=Math.floor(v/w.length)*k2,b=y.heading,k=y.position[0]+Math.cos(b)*3.7*y.visualScale,C=y.position[2]-Math.sin(b)*3.7*y.visualScale;t.set(d.key,{aircraftKey:d.key,hostKey:y.key,vertical:l,deck:M,start:S,duration:S2,clearance:h,deckScale:f,course:b,waypointX:k,waypointZ:C,relativeSpeed:g})}r.set(x,v)}}return t}const wa=new J,Ba=new J,Zr=new J,os=new _i,Qr=new ca,di=e=>Math.atan2(Math.sin(e),Math.cos(e)),bn=(e,t,a)=>e+(t-e)*a;function A2(e,t,a,n,o,s=1,r){const i=n-e.start;if(i<0)return null;if(i>=e.duration)return a;t.matrixWorldAutoUpdate&&t.updateWorldMatrix(!0,!1),t.matrixWorld.decompose(wa,Qr,Zr),os.setFromQuaternion(Qr,"YZX");const[c,l,u]=e.deck,f=e.deckScale*Zr.x,h=Kr-Xr,g=Math.min(1,Math.max(0,(i-Xr)/h)),m=e.vertical?0:1.72-c,x=e.vertical?g:Math.max(0,(g-.76)/.24),p=e.vertical?1.04:.136,w=os.z+(e.vertical?0:.15*x*x*(3-2*x));wa.set(c+m*g*g,l+e.clearance+p*x*x,u).applyMatrix4(t.matrixWorld),Ba.set(2*m*g/h,2*p*x/(h*(e.vertical?1:.24)),0).multiply(Zr).applyQuaternion(Qr);const M=e.duration-Kr,v=Math.max(0,i-Kr)/M,z=1-v,y=v*v*v*(10+v*(-15+6*v)),d=s*30*v*v*z*z/M,S=v*z*z*z*(1+3*v)*M,b=s*z*z*(1+2*v-15*v*v),k=64*v*v*v*z*z*z,C=s*192*v*v*z*z*(1-2*v)/M,[A,F,P]=a.position;let E=os.y,D=0;if(v>0)if(e.vertical||a.advance!==void 0)E+=y*di(a.heading-E);else{const G=Ma*z*M/s,Y=Math.cos(G),re=Math.sin(G),te=a.heading-G,oe=A*Y-P*re-e.waypointX-1.2*Math.cos(te),le=P*Y+A*re-e.waypointZ+1.2*Math.sin(te),R=Math.atan2(-le,oe),B=ke.smoothstep(v,0,.54),H=ke.smoothstep(v,.42,.98),ue=di(R-e.course);E=e.course+(1-B)*di(E-e.course)+B*ue+H*(di(te-R)+G),D=-1.6*Math.sin(ue)}const T=D*Math.sin(e.course),L=D*Math.cos(e.course),j=Ba.x*b+(A-wa.x)*d+T*C+y*a.velocity[0],_=Ba.y*b+(F-wa.y)*d+y*a.velocity[1],N=Ba.z*b+(P-wa.z)*d+L*C+y*a.velocity[2],O=(a.advance??0)*y,$=r??_0(),{position:W,velocity:V}=$;return W[0]=bn(wa.x,A,y)+S*Ba.x+k*T,W[1]=bn(wa.y,F,y)+S*Ba.y,W[2]=bn(wa.z,P,y)+S*Ba.z+k*L,V[0]=j+(o?.velocity[0]??0)*(1-y),V[1]=_+(o?.velocity[1]??0)*(1-y),V[2]=N+(o?.velocity[2]??0)*(1-y),$.speed=Math.hypot(V[0],V[1],V[2]),$.heading=E,$.advance=O,$.pitch=bn(w,a.pitch,y)+(e.vertical?-.08:.14)*k,$.bank=bn(os.x,a.bank,y)+(e.vertical?0:.25)*k*Math.sin(os.y-E),$.visualScale=bn(f,a.visualScale,y),$.moving=i>Xr,$.motionStrength=Math.min(1,$.speed/e.relativeSpeed),$}function P2(e,t){const a=new Ca(1,1),n=new io(new Float32Array(t*2),2).setUsage(ot);a.setAttribute("reaction",n);const o=new ht({depthWrite:!1,transparent:!0,toneMapped:!1,vertexShader:`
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
    `,fragmentShader:`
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
    `}),s=new Bt(a,o,t);s.name="watch-reactions",s.userData.dreamEmissionExcluded=!0,s.frustumCulled=!1,s.renderOrder=9,s.instanceMatrix.setUsage(ot),s.count=0,s.visible=!1,e.add(s);const r=new yt,i=new J,c={start:0,count:0},l={start:0,count:0};return{begin(){s.count=0},add(u,f,h,g,m){const x=s.count++;i.copy(u).addScaledVector(f,h*(.683+.037*m)),r.elements[0]=h*.322,s.setMatrixAt(x,r.setPosition(i)),n.setXY(x,g,m)},end(){s.visible=s.count>0,s.visible&&(s.instanceMatrix.clearUpdateRanges(),n.clearUpdateRanges(),c.count=s.count*16,l.count=s.count*2,s.instanceMatrix.updateRanges.push(c),n.updateRanges.push(l),s.instanceMatrix.needsUpdate=n.needsUpdate=!0)}}}const Z0={captain:"Captain",lookout:"Lookout",signal:"Flight director",engineer:"Engineer",deckhand:"Deckhand",medic:"Medic"},C2={captain:"bridge",lookout:"sight",signal:"flight",engineer:"plant",deckhand:"stores",medic:"care"},D2={bridge:"Bridge",sight:"Lookouts",flight:"Flight deck",boat:"Boat handling",stores:"Stores and lines",plant:"Engineering",care:"Medical"};function Cf(e){const t=e==="fleet-aviation-ship",a=t||e==="short-deck-aviation-ship"||e==="uncrewed-aviation-ship",n=e==="expeditionary-aviation-dock",o=e==="undersea-systems-tender"||e==="autonomous-mine-support-ship",s=e==="stealth-littoral-corvette";return{full:t,flat:a,dock:n,support:o,low:s,modelLength:a||n?3.75:o?2.5:2.86,lengthMetres:t?310:a?252:n?226:o?121:s?115:e==="area-defense-destroyer"?167:148}}function Df(e){const{full:t,flat:a,dock:n,support:o,low:s,modelLength:r,lengthMetres:i}=Cf(e);function c(w,M,v,z,y,d,S=0,b=1){const k=r*y/i;return{role:w,x:M,y:v,z,height:k,yaw:d,route:S,task:b,id:w,title:Z0[w],duty:C2[w]}}const l=a?t?.19:-.15:n?.71:o?.4:s?.18:.035,u=a?.296:n?.239:o?.14:s?.067:.115,f=n?u+.185:u,h=c("captain",l+.105,f+.3153,a?.457:n?.174:.142,1.79,-.94),g=a?[h,c("lookout",1.66,.2963,.107,1.77,-.49),c("signal",-1.132,.2963,.112,1.68,-.98,0,.38),c("engineer",1.073,.3033,.288,1.66,-1.13),c("deckhand",.683,.2963,.419,1.59,-.2,.743),c("medic",-1.917,.2963,.187,1.68,-.93,0,.6)]:n?[h,c("lookout",1.472,u+3e-4,.032,1.7,-.51),c("medic",1.09,f+3e-4,.259,1.7,-.97),c("signal",-.427,u+3e-4,.325,1.66,-.93,0,.38),c("engineer",-1.284,u+3e-4,.204,1.63,-1.1),c("deckhand",.002,f+3e-4,.292,1.59,-.2,.369)]:o?[h,c("lookout",.918,u+3e-4,.024,1.7,-.54),c("signal",-.75,u+3e-4,.354,1.66,-.97,0,.38),c("engineer",-.241,u+.0043,.299,1.63,-1.05),c("deckhand",.014,u+3e-4,.271,1.56,-.2,.64)]:[h,c("lookout",1.025,u+.0483,.03,1.72,-.52),c("engineer",.635,u+.0803,.046,1.59,-1.04),c("signal",-.666,u+.0073,.219,1.68,-1.18,0,.38),c("deckhand",-.432,u+3e-4,.275,1.56,-.3,.765)];function m(w,M,v,z,y,d,S,b,k,C=0){const A=c(v,y,d+3e-4,S,v==="lookout"?1.72:v==="deckhand"?1.61:1.66,b,C,v==="signal"?.28:.85);g.push({...A,id:w,title:M,duty:z,tool:k})}const x=f+.315,p=a?.36:0;m("log","Log keeper","engineer","bridge",l+.153,x,p-.104,-1.06,"clipboard"),m("wing","Bridge lookout","lookout","sight",l+.012,x,p-(a?.108:n?.19:.146),1.28),a?(m("aft","Stern lookout","lookout","sight",-1.816,u,.14,-2.08),m("relay","Signal relay","signal","flight",-1.59,u,.152,-.75,"flags"),m("tug","Tractor mechanic","engineer","flight",-1.417,u+.007,.406,-2.87),m("tug-lamp","Lift inspector","engineer","flight",-1.07,u+.007,.343,-1.19,"lantern"),m("tally","Freight tally","engineer","stores",-.796,u,.197,-.99,"clipboard"),m("stow","Storekeeper","deckhand","stores",-.942,u,.276,-.64,"supplies",.087),m("stern-line","Stern lines","deckhand","boat",-1.818,u,.316,-.57,"rope",.242),m("davit","Davit watch","signal","boat",-.848,u,.504,-1.6,"flags"),m("rescue","Rescue party","medic","boat",-.777,u,.494,-1.52),m("line","Boat lines","deckhand","boat",-.947,u,.438,-1.73,"rope"),m("runner","Flight supplies","deckhand","flight",-.972,u,.128,-.55,"supplies",.452),m("hatch","Hatch inspection","engineer","plant",-.394,u,.157,-.72,"lantern"),m("assist","Assistant director","signal","flight",.62,u,.114,-.95),m("forward","Forward lines","deckhand","stores",.444,u,.16,-.69,"rope",.312),m("lift","Forward lift","engineer","plant",1.256,u+.007,.214,-1.06,"lantern"),m("bow-stores","Forward stores","deckhand","stores",.867,u,.089,-.52,"supplies",.45),m("relief","First aid","medic","care",1.555,u,.209,-.72),m("landing","Forward signal","signal","flight",1.718,u,.166,-1.22,"flags"),m("checks","Lift records","engineer","flight",1.015,u+.007,.327,-1.05,"clipboard"),m("bay","Hangar runner","deckhand","stores",-.664,u,.097,-.63,void 0,.255)):n?(m("aft","Stern lookout","lookout","sight",-1.598,u,.173,-2.39),m("relay","Signal relay","signal","flight",-1.123,u,-.155,1.12,"flags"),m("tug","Gantry crew","engineer","plant",-1.261,u,-.212,1.07),m("tug-lamp","Sling inspection","engineer","plant",-1.26,u,.114,-.73,"lantern"),m("tally","Freight tally","engineer","stores",-.399,u+.007,-.227,1.36,"clipboard"),m("stow","Storekeeper","deckhand","stores",-.395,u+.007,.157,-.81,"supplies"),m("davit","Davit watch","signal","boat",-.923,u,.359,-1.52,"flags"),m("rescue","Rescue party","medic","boat",-.816,u,.349,-1.63),m("line","Boat lines","deckhand","boat",-.96,u,.319,-.96,"rope",.271),m("runner","Stores runner","deckhand","stores",.022,f,-.284,.71,"supplies",.325),m("assist","Forward survey","engineer","bridge",1.165,f,.065,-.43,"clipboard"),m("hatch","Hatch inspection","engineer","plant",1.152,f,-.128,.72,"lantern"),m("forward","Forward lines","deckhand","stores",1.441,u,-.105,.82,"rope",.129),m("landing","Forward signal","signal","flight",1.476,u,.177,-1.24,"flags"),m("port","Port lookout","lookout","sight",1.031,f,-.248,.9)):o?(m("tally","Cargo survey","engineer","stores",-.42,u+.004,-.288,.97,"clipboard"),m("stow","Storekeeper","deckhand","stores",-.16,u,-.211,.34,"supplies",.308),m("line","Boat lines","deckhand","boat",-.582,u,.354,-1.42,"rope",.132),m("davit","Davit watch","signal","boat",-.383,u,.355,-1.07,"flags"),m("relay","Signal relay","signal","flight",-.74,u,-.349,1.65,"flags"),m("hatch","Hatch inspection","engineer","plant",.64,u,-.295,1.14,"lantern"),m("relief","First aid","medic","care",.547,u,-.289,1.31),m("runner","Cargo runner","deckhand","stores",.148,u,-.274,1.09,void 0,.299),m("tug","Crane mechanic","engineer","plant",-.773,u+.004,.302,-.62),m("aft","Stern lookout","lookout","sight",-.814,u,-.344,2.48),m("forward","Forward lines","deckhand","stores",.846,u,.115,-.54,"rope",.12)):(m("davit","Davit watch","signal","boat",-.555,u,.276,-1.24,"flags"),m("line","Boat lines","deckhand","boat",-.474,u,.279,-1.64,"rope"),m("hatch","Hatch inspection","engineer","plant",.89,u+.08,-.031,-2.86,"lantern"),m("tally","Stores audit","engineer","stores",.562,u+.048,.176,-1.33,"clipboard"),m("runner","Port runner","deckhand","stores",-.497,u,-.273,1.16,"supplies",.758),m("relay","Signal relay","signal","flight",-.676,u+.007,-.218,1.08,"flags"),m("relief","First aid","medic","care",.525,u+.048,-.195,.98),m("forward","Forward lines","deckhand","stores",.595,u+.048,-.169,1.13,"rope",.195),m("aft","Aft lookout","lookout","sight",-.581,u,-.211,2.23),m("pump","Pump engineer","engineer","plant",.465,u+.048,.189,-.91),m("bosun","Deck survey","engineer","boat",-.624,u,.282,-1.28,"clipboard"));for(const w of g)w.id==="log"&&(w.view=a?.46:n?.99:1.28),w.id==="lookout"&&(w.view=n?.58:o?.78:1.12),w.id==="hatch"&&(w.view=a?1.1:n||o?void 0:-1.49),w.id==="tally"&&a&&(w.view=1.35),w.id==="stow"&&(w.view=n?-.01:a?.45:void 0),w.id==="forward"&&a&&(w.view=.88);return g}function F2(e){if(e.kind!=="rescue"&&e.kind!=="landing")return[];const{modelLength:t,lengthMetres:a}=Cf(e.unit.type),n=t/(a*e.length);function o(s,r,i,c,l,u,f=1){return{role:s,x:r,y:i,z:c,height:l*n,yaw:u,route:0,task:f,id:s,title:Z0[s],duty:"boat"}}return e.kind==="rescue"?[o("lookout",.302,.1428,.019,1.7,-.81),o("medic",-.304,.1193,.023,1.68,-1.42,.64)]:[o("deckhand",.32,.1563,.035,1.59,-.97),o("engineer",-.085,.1563,.069,1.63,-1.34)]}function T2(e,t,a){if(a.x=e.x,a.yaw=e.yaw,a.stride=0,!e.route)return a;const n=e.route/(e.height*2.35)+1.4,o=t%(n*2),s=o>=n,r=o-(s?n:0),i=Math.min(1,r/(n-1.4)),c=i*i*(3-2*i);return a.x+=e.route*(s?1-c:c),a.yaw=-Math.PI*(s?1:0)+(s?1:-1)*Math.PI*ke.smoothstep(r,n-1.28,n-.17),a.stride=4*i*(1-i),a}class R2 extends io{constructor(t,a,n){super(t.array.subarray(a,a+n*12),12),this.data=t,this.offset=a}data;offset;isInterleavedBufferAttribute=!0}function Ff(e,t,a,n){for(let o=0;o<4;o++)e[t++]=a[n++],e[t++]=a[n++],e[t++]=a[n++],e[t++]=o===3?1:0}class E2 extends Bt{getMatrixAt(t,a){Ff(a.elements,0,this.instanceMatrix.array,t*12)}setMatrixAt(t,a){const n=this.instanceMatrix.array;for(let o=0;o<4;o++)for(let s=0;s<3;s++)n[t*12+o*3+s]=a.elements[o*4+s]}}function tu(e){const t=o=>new Iu(new Float32Array(e*o),o,1).setUsage(ot),a=t(12),n=t(12);return{matrices:a,cues:n}}function L2(e,t,a,n,o){const{role:s,count:r,small:i,species:c,tool:l,base:u}=t,f=p2(s,i,c,a,l),{matrices:h,cues:g}=o;f.setAttribute("crewMotion",new Ha(g,4,u*12)),f.setAttribute("crewEmotion",new Ha(g,4,u*12+4)),f.setAttribute("crewAction",new Ha(g,4,u*12+8));const m=new E2(f,n,0);return m.instanceMatrix=new R2(h,u*12,r),m.name="watch-"+s+(i?"-distant":""),m.userData.species=c,m.userData.dreamEmissionExcluded=!0,m.instanceMatrix.setUsage(ot),m.count=0,m.visible=!1,m.frustumCulled=!1,m.receiveShadow=!0,m.castShadow=!i,i||(m.customDepthMaterial=g2(n)),e.add(m),{mesh:m,pool:o,base:u,matrixRange:{start:u*12,count:0},cueRange:{start:u*12,count:0}}}function ou(e,t){const{matrices:a,cues:n}=e,o=a.updateRanges,s=n.updateRanges;o.length=s.length=0;let r=-1/0;for(let i=0;i<t.length;i++){const c=t[i],l=c.stream;if(!l)continue;const u=l.mesh.count;if(l.mesh.visible=u>0,!u)continue;const f=c.base-r;r=c.base+u,f<=2?(o[o.length-1].count+=(f+u)*12,s[s.length-1].count+=(f+u)*12):(l.matrixRange.count=u*12,l.cueRange.count=u*12,o.push(l.matrixRange),s.push(l.cueRange))}o.length&&(o.length===1&&o[0].count===a.array.length&&(o.length=s.length=0),a.needsUpdate=n.needsUpdate=!0)}function j2(e,t,a){e.clearUpdateRanges(),t<e.count&&(a.count=t*e.itemSize,e.updateRanges.push(a)),e.needsUpdate=!0}const I2={seed:0,weather:"fair",wind:0,windHeading:0,seaState:1,result:null,reduced:!1},au=e=>Math.atan2(Math.sin(e),Math.cos(e));function _2(e,t,a,n=I2){const o={value:0},s=new Map(a?.subjects.map(R=>[R.unit.key,R])),r=new Map,i=t.flatMap(R=>{const B=R.userData.formationUnit;if(B.domain!=="surface")return[];let H=r.get(B.type);H||r.set(B.type,H=Df(B.type));const ue=s.get(B.key),ie={ship:R,unit:B,stations:H,boat:ue,launch:null,lastFlight:-1/0,departedAt:-1/0,inView:!1};if(!ue)return[ie];const Q=F2(ue);return Q.length?[ie,{...ie,launch:ue,stations:Q}]:[ie]}),c=new Map;function l(R,B,H){const ue=H&&R.tool!=="flags"?void 0:R.tool,ie=R.role+":"+B+":"+ue+":"+H;let Q=c.get(ie);return Q||c.set(ie,Q={role:R.role,species:B,tool:ue,small:H,count:0,base:0}),Q.count++,Q}const u=[],f=new Map;let h=0;const g=i.map(R=>{const{unit:B,launch:H,stations:ue}=R;H||(h+=ue.length);const ie=H?.id??B.key+"/watch",Q=w2(n.seed,ie,ue.length),be=Pf(B.type),Fe=ue.map((de,Me)=>{const{role:se,title:we}=de,ye=Q[Me],Le=ie+"/"+de.id,Pe={id:Le,unit:B,role:se,title:we,aboard:!!H,point:new J,height:0,yaw:0,distance:0,visible:!1},je=be?au(Math.atan2(de.z-be[2],be[0]-de.x)-de.yaw):0,We=H?1.45+de.yaw:de.view??(se==="captain"?.43:de.route?void 0:1.52+de.yaw),Z={frame:R,station:de,subject:Pe,bearing:je,view:We,animal:ye,response:x2(),near:l(de,ye.species,!1),far:l(de,ye.species,!0)};return u.push(Pe),f.set(Le,Z),Z});return{frame:R,seats:Fe}}),m=[],x=[];let p=0,w=0;for(const R of c.values())R.small?(R.base=w,w+=R.count,x.push(R)):(R.base=p,p+=R.count,m.push(R));const M=[];let v,z,y;function d(R){y??=v2(o);const B=R.small?v??=tu(w):z??=tu(p),H=L2(e,R,n.weather,y,B);return M.push(H),R.stream=H,H}const S=u.length&&!n.reduced?P2(e,u.length):null,b={aircraft:0,launch:0,flash:0,selectedAt:-1/0,whistleAt:-1/0,warning:!1,turn:0,bearing:0,heel:0,surge:0,aloft:!1,windAngle:0,relief:0,aboard:!1,highlighted:!1},k=R0(b,n,0);let C=null;const A=u.length?P(u.length):null,F={start:0,count:0};function P(R){const B=new wt({color:1450288,transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});B.onBeforeCompile=ie=>{ie.vertexShader=`varying vec2 contact;
`+ie.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
contact=2.*uv-1.;`),ie.fragmentShader=`varying vec2 contact;
`+ie.fragmentShader.replace("#include <opaque_fragment>",`float heel=length(vec2(contact.x-.075,abs(contact.y)-.29)); diffuseColor.a*=.54*(1.-smoothstep(.03,.98,dot(contact,contact)))+.46*(1.-smoothstep(.11,.34,heel));
#include <opaque_fragment>`)};const H=new Ca(.93,1.02).rotateX(-Math.PI/2),ue=new Bt(H,B,R);return ue.name="watch-footprints",ue.userData.dreamEmissionExcluded=!0,ue.frustumCulled=!1,ue.instanceMatrix.setUsage(ot),e.add(ue),ue}const E=new yt,D=new yt,T=new J,L=new J,j={x:0,yaw:0,stride:0},_=new ys,N=new Po,O=new yt,$=new Map(g[0]?.seats.map(R=>[R.station.id,R])),W=Array.from(new Set(i[0]?.stations.map(R=>R.role)));let V=0,G=0,Y=!1;function re(R,B){Y=!0;for(let H=0;H<6;H++){const ue=_.planes[H].distanceToPoint(R);if(ue<-B)return!1;ue<B&&(Y=!1)}return!0}function te({ship:R,launch:B},H){if(!R.visible)return!1;if(B){if(!B.height||(N.center.setFromMatrixPosition(B.matrix),H&&!re(N.center,.66*B.height)))return!1;E.copy(B.matrix),V=B.height,G=B.heading}else{if(V=R.scale.x,!(V>0)||H&&!re(R.position,2.56*V))return!1;R.matrixAutoUpdate?E.compose(R.position,R.quaternion,R.scale):E.copy(R.matrix),G=R.rotation.y}return L.setFromMatrixColumn(E,1),!0}function oe({station:R,view:B,animal:H},ue,ie){R.route?T2(R,b2(ue,H),j):(j.x=R.x,j.yaw=R.yaw,j.stride=0);const Q=E.elements;return T.set(Q[0]*j.x+Q[4]*R.y+Q[8]*R.z+Q[12],Q[1]*j.x+Q[5]*R.y+Q[9]*R.z+Q[13],Q[2]*j.x+Q[6]*R.y+Q[10]*R.z+Q[14]),ie.point.copy(T).addScaledVector(L,R.height*.5),ie.height=R.height*V,ie.distance=ie.height*2.52,ie.yaw=G+(B??(R.z<0?Math.PI:0)+.86*Math.cos(j.yaw)*(R.z<0?-1:1)),ie}function le(R,B){if(!R||!te(R.frame,!1))return null;const H=R.target??={...R.subject,point:new J};return H.visible=R.subject.visible,oe(R,B,H)}return{count:h,roles:W,subjects:u,*prepare(){x.length&&!y&&(yield*Sf());for(const R of x)R.stream||(d(R),yield)},focus(R,B){return le($.get(R),B)},track(R,B){return le(f.get(R),B)},whistle(R,B){b.whistleAt=R,b.warning=B},update(R,B,H,ue,ie=null,Q=0,be=!1){if(!A)return;A.count=0,S?.begin(),o.value=H,ie!==C&&(C=ie,b.selectedAt=H),b.flash=Q,O.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),_.setFromProjectionMatrix(O,R.coordinateSystem,R.reversedDepth);const Fe=B*.5*R.projectionMatrix.elements[5],de=R.matrixWorldInverse.elements;for(const Me of M)Me.mesh.count=0;for(const{frame:Me,seats:se}of g){const{unit:we,ship:ye,launch:Le,boat:Pe}=Me;if(b.aircraft=ue.get(we.key)??0,b.aircraft>0&&(H-Me.lastFlight>.35&&(Me.departedAt=H),Me.lastFlight=H),!te(Me,!0)){if(Me.inView)for(const We of se)We.subject.visible=!1;Me.inView=!1;continue}Me.inView=!0;const je=D.extractRotation(E).elements;b.aloft=H-Me.departedAt>1.42,b.relief=1-ke.smoothstep(H-Me.lastFlight,.53,1.77),b.launch=Pe?.voyage??0,b.aboard=!!Le,b.windAngle=ke.degToRad(90-n.windHeading)-G,b.heel=Le?Le.matrix.elements[9]/V:ye.rotation.x,b.surge=be?ke.smoothstep(Math.abs(ye.position.y),.4,2.14):0,R0(b,n,H,k);for(const We of se){const{station:Z,animal:ae,response:xe}=We,ee=oe(We,H,We.subject),he=ee.height;if(Y?ee.visible=!0:(N.center.copy(ee.point),N.radius=.88*he,ee.visible=_.intersectsSphere(N)),!ee.visible)continue;const fe=de[2]*T.x+de[6]*T.y+de[10]*T.z+de[14],K=Fe*he<-fe*15,ce=K?We.far:We.near,{mesh:ve,pool:X,base:ne}=ce.stream??d(ce);if(b.highlighted=ee.id===C,b.bearing=We.bearing,Pe&&b.launch>0&&b.launch<16&&(Z.duty==="boat"||Z.duty==="care")){const Ie=Le?ye.position:Pe.point;b.turn=au(Math.atan2(T.z-Ie.z,Ie.x-T.x)-G-j.yaw)}M2(xe,Z,ae,b,n,H,j.stride,k);const pe=ve.count++,ge=j.yaw+xe.yaw,Ae=Math.cos(ge),Te=Math.sin(ge),Be=ve.instanceMatrix.array,Ye=12*pe;for(let Ie=0;Ie<3;Ie++)Be[Ye+Ie]=he*(je[Ie]*Ae-je[8+Ie]*Te),Be[Ye+3+Ie]=he*je[4+Ie],Be[Ye+6+Ie]=he*(je[Ie]*Te+je[8+Ie]*Ae);if(Be[Ye+9]=T.x,Be[Ye+10]=T.y,Be[Ye+11]=T.z,!K){const Ie=16*A.count++,Ke=A.instanceMatrix.array;Ff(Ke,Ie,Be,Ye),S&&xe.glyph>.005&&(b.highlighted||ae.temperament>.72)&&S.add(ee.point,L,Z.height,xe.mood,xe.glyph)}const Ve=(ne+pe)*12,qe=X.cues.array;qe[Ve]=j.stride,qe[Ve+1]=ae.offset,qe[Ve+2]=xe.work,qe[Ve+3]=he,qe[Ve+4]=ae.dye,qe[Ve+5]=xe.mood,qe[Ve+6]=xe.strength,qe[Ve+7]=xe.brace,qe[Ve+8]=xe.lean,qe[Ve+9]=xe.nod,qe[Ve+10]=xe.gaze,qe[Ve+11]=xe.gesture}}S?.end(),A.visible=A.count>0,A.visible&&j2(A.instanceMatrix,A.count,F),v&&ou(v,x),z&&ou(z,m)}}}function Tf(e){switch(e){case"expeditionary-aviation-dock":return"landing";case"undersea-systems-tender":return"inspection";case"autonomous-mine-support-ship":return"survey";default:return"rescue"}}function Jr(e){return{landing:"Landing craft",inspection:"Inspection sub",survey:"Survey launch",rescue:"Ship’s boat"}[Tf(e)]}const Zt=1783107,nu=1340042,to=16773583,Na=16737569,pi=16760629,us=11192782,Oa=1806227;function $2(e){const t=[],a=[],n=[],o=new _e,s=(f,h,g,m)=>(o.setHex(m),a.push(o.r,o.g,o.b),t.push(f,h,g)/3-1),r=(f,h,g,m)=>n.push(f,h,g,f,g,m);function i(f,h,g,m,x,p,w,M=1){const v=t.length/3;for(const z of[-1,1]){const y=(z===1?M:1)*.5;for(const[d,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])s(f+d*m*y,h+z*x*.5,g+S*p*y,w)}r(v,v+1,v+2,v+3),r(v+7,v+6,v+5,v+4);for(let z=0;z<4;z++){const y=v+z,d=v+(z+1)%4;r(y,y+4,d+4,d)}}function c(f,h,g,m,x,p,w=.2){const M=e==="inspection"&&x>.08?8:6;let v=0;const z=m<.09&&x>.1,y=z||w===1?[[-.5,1],[.5,1]]:[[-.5,w],[-.39,1],[.39,1],[.5,w]];for(const[d,S]of y){const b=t.length/3;for(let k=0;k<M;k++){const C=k*(2*Math.PI/M);s(f+d*m,h+Math.cos(C)*S*x,g+Math.sin(C)*S*x,p)}for(let k=0;k<M;k++){const C=(k+1)%M;d>-.5&&r(v+k,v+C,b+C,b+k),!z&&k>0&&k<M-1&&(d===-.5&&n.push(b,b+C,b+k),d===.5&&n.push(b,b+k,b+C))}v=b}}function l(f,h,g,m){i(f,h+.025,0,g,.05,m,to),i(f,h+.087,0,g,.081,m,nu,.84),i(f,h+.136,0,g*1.04,.021,m*1.14,to);for(const x of[-1,1])i(f-.038,h+.087,.457*m*x,.014,.08,.022,us),i(f+.455*g,h+.087,.438*m*x,.02,.08,.02,to);i(f-.036,h+.16,0,.061,.033,.049,Na)}if(e==="inspection"){c(.016,0,0,.878,.116,pi,.52);for(const f of[-.261,.238])c(f,0,0,.084,.121,Zt,.93),c(f+.021,0,0,.027,.124,to,1);c(.45,0,0,.115,.087,Zt,.58),c(.496,0,0,.052,.059,nu,.62),i(.045,.122,0,.188,.079,.107,Oa,.72),i(.026,.17,0,.087,.027,.085,to);for(const f of[-1,1]){const h=.124*f;c(-.376,0,h,.262,.064,Oa,.82),c(-.501,0,h,.035,.056,Zt,1),i(-.025,-.111,h*.67,.56,.032,.03,Zt),i(-.113,.005,h*.88,.19,.035,.082,Na)}}else{const f=e==="landing",h=e==="survey",g=f?Oa:h?pi:Na,m=f?[[-.46,-.146],[-.39,-.177],[.47,-.177],[.507,-.141],[.507,.141],[.47,.177],[-.39,.177],[-.46,.146]]:[[-.46,-.154],[.19,-.18],[.38,-.141],[.507,-.025],[.507,.025],[.38,.141],[.19,.18],[-.46,.154]];for(const[x,p,w,M,v]of[[-.134,-.022,.67,.947,Zt],[-.022,.078,.947,1,g],[.078,.098,1,1.02,Zt],[.098,.115,1.02,1,to]]){const z=x<-.1?s(0,x,0,v):-1,y=p>.1?s(0,p,0,f?Zt:us):-1,d=t.length/3,S=y<0?2:3;for(const[b,k]of m){const C=!f&&b>.3?(b-.3)*.173:0;s(b*w,x+C,k*w,v),s(b*M,p+C,k*M,v),y>=0&&s(b*M,p+C,k*M,f?Zt:us)}for(let b=0;b<m.length;b++){const k=d+b*S,C=d+(b+1)%m.length*S;r(k,k+1,C+1,C),z>=0&&n.push(z,k,C),y>=0&&n.push(y,C+2,k+2)}}if(f){l(-.296,.115,.248,.29);for(const x of[-1,1])i(.147,.13,x*.159,.677,.041,.039,Na),i(.147,.151,x*.159,.677,.006,.04,to),i(.083,.17,x*.159,.222,.041,.039,Na),i(.083,.192,x*.159,.223,.006,.042,to),i(.083,.172,.065*x,.185,.117,.117,x>0?pi:Oa),i(.083,.232,.065*x,.041,.008,.116,to);for(const x of[-.085,.32]){i(x,.133,.046,.113,.036,.175,Oa),i(x,.153,.046,.116,.006,.178,Zt);for(const p of[-1,1])i(x+p*.052,.157,.046,.006,.003,.174,pi)}i(.478,.157,0,.044,.115,.318,us);for(const x of[-.109,0,.109])i(.505,.163,x,.02,.119,.028,Zt)}else{l(h?-.093:-.038,.115,h?.35:.274,.228),i(-.456,.076,0,.088,.124,.135,Zt,.83);for(const x of[-1,1]){c(-.077,.077,x*.151,.733,.042,h?Oa:Na,.56);for(const p of[-.253,.116])i(p,.077,x*.167,.046,.085,.059,Zt)}if(h)i(.29,.144,0,.131,.045,.182,to,.82),i(-.222,.311,0,.019,.102,.021,Zt),i(-.222,.367,0,.043,.034,.166,to,.81);else{i(.162,.137,0,.078,.044,.208,Oa),i(.162,.162,0,.084,.008,.213,to),i(.303,.126,0,.183,.023,.208,to,.93),i(.303,.14,0,.163,.005,.178,Zt),i(-.306,.117,0,.166,.004,.222,Zt);for(const x of[-1,1])i(-.304,.118,.118*x,.17,.006,.012,to),i(.302,.138,.097*x,.148,.008,.011,Na)}}}const u=new ft;return u.setAttribute("position",new Qe(t,3)),u.setAttribute("color",new Qe(a,3)),u.setIndex(n),u.computeVertexNormals(),u}function W2(){const e=[],t=[],a=[];for(const o of[-1,1])for(let s=0;s<=18;s++){const r=s/18,i=.43-r*1.84,c=.017+.134*r,l=.07+.356*r+.051*Math.sin(r*3.7)+.016*Math.sin(r*30),u=Math.sin(Math.PI*r)**.7*(.62+.25*Math.sin(37*r)),f=e.length/3;for(const h of[-1,0,1])e.push(i,0,o*(l+h*c)),t.push(.75,.96,1,h===0?u:0);if(s)for(let h=f;h<=f+1;h++)a.push(h-3,h,h-2,h,h+1,h-2)}const n=new ft;return n.setAttribute("position",new Qe(e,3)),n.setAttribute("color",new Qe(t,4)),n.setIndex(a),n}function B2(){const e=[],t=[],a=[];for(let o=0;o<19;o++){const s=o/18,r=.19-s*1.32,i=Math.sin(o*2.4)*(.076+.132*s),c=(.024+.028*(1-s))*(1+.23*Math.sin(o*4.2)),l=e.length/3;e.push(r,.008,i),t.push(.82,.97,1,.61-.33*s);for(let u=0;u<6;u++){const f=u*Math.PI/3;e.push(r+c*Math.cos(f),0,i+c*Math.sin(f)),t.push(.46,.87,.94,.04),a.push(l,l+1+u,l+1+(u+1)%6)}}const n=new ft;return n.setAttribute("position",new Qe(e,3)),n.setAttribute("color",new Qe(t,4)),n.setIndex(a),n}function N2(e){const t=e.getAttribute("position"),{width:a,height:n,widthSegments:o,heightSegments:s}=e.parameters,r=o/a,i=s/n;return(c,l)=>{const u=ke.clamp(c*r+.5*o,0,o),f=ke.clamp(l*i+.5*s,0,s),h=Math.min(o-1,Math.floor(u)),g=Math.min(s-1,Math.floor(f)),m=u-h,x=f-g,p=g*(o+1)+h,w=t.getZ(p+1),M=t.getZ(p+o+1);return m+x<=1?t.getZ(p)*(1-m-x)+w*m+M*x:t.getZ(p+o+2)*(m+x-1)+w*(1-x)+M*(1-m)}}function O2(e,t,a){const n=t.type,o=Tf(n),s=o==="landing"||n==="fleet-aviation-ship"||n==="short-deck-aviation-ship"||n==="uncrewed-aviation-ship",r=o==="inspection"||o==="survey",i=s?.455:r?.41:.335,c=o==="landing"?.239:s?.2:r?.14:n==="stealth-littoral-corvette"?.067:.115,l=s?.361:.221,u=s?-.88:-.54,f=i+l*.201+(o==="survey"?.02:.012),h=i+(s?.529:.405),g={id:t.key+"/boat",unit:t,role:null,aboard:!1,kind:o,length:l,voyage:0,point:new J,height:0,yaw:0,heading:0,distance:0,visible:!1,matrix:new yt};return{ship:e,kind:o,edge:i,deck:c,x:u,rest:f,out:h,length:l,subject:g,delay:a%5*.3}}const xa=ke.smoothstep,mi=ke.lerp,q2=2*Math.PI;function U2(e,t,a){const n=[];for(const G of t){const Y=G.userData.formationUnit;Y?.domain==="surface"&&n.push(O2(G,Y,n.length))}const o=n.map(G=>G.subject),s=new Map(o.map(G=>[G.id,G]));function r(G){const Y=s.get(G);return Y&&Y.height>0?Y:null}if(!n.length)return{subjects:o,track:r,update(){},cull(){},focus:()=>null};function i(G,Y,re,te){const oe=new Bt(Y,re,te);return oe.name=G,oe.frustumCulled=!1,oe.userData.dreamEmissionExcluded=!0,oe.instanceMatrix.setUsage(ot),oe.count=0,e.add(oe),oe}const c=new Ko({flatShading:!0,vertexColors:!0,roughness:.34,metalness:.12,emissive:1320755,emissiveIntensity:.36});c.customProgramCacheKey=()=>"embarked-crystal-1",c.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 boatPoint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
boatPoint=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 boatPoint;
`+G0).replace("#include <opaque_fragment>",`
        vec3 returnRay=reflect(-geometryViewDir,normal);
        vec3 seaRay=returnRay*mat3(viewMatrix);
        float angle=1.-clamp(dot(normal,geometryViewDir),0.,1.);
        float keyLight=0., power=.56;
        #if NUM_DIR_LIGHTS > 0
          keyLight=dot(returnRay,directionalLights[0].direction);
          power=clamp(.4*directionalLights[0].color.g,.24,1.);
        #endif
        vec3 sky=mix(vec3(.015,.081,.091),vec3(.49,.68,.83),smoothstep(-.19,.7,seaRay.y));
        float cut=boatPoint.y+.47*boatPoint.x*boatPoint.x;
        // The orange and safety-yellow bands remain warm.
        float stain=smoothstep(.08,.54,diffuseColor.r-diffuseColor.b);
        outgoingLight=crystalCoat(outgoingLight,sky*power,seaRay,angle,
          .32,cut,fwidth(seaRay.y+.23*seaRay.x-.14*seaRay.z+cut),power,.78-.64*stain,keyLight);
        #include <opaque_fragment>`)};const l=new Map;for(const G of new Set(n.map(Y=>Y.kind))){const Y=n.filter(te=>te.kind===G).length,re=i("ship-boat-"+G,$2(G),c,Y);re.receiveShadow=!0,l.set(G,{mesh:re,slots:new Array(Y)})}const u=i("ship-boat-davits",new Wu(1,1,1),new Ko({roughness:.44,metalness:.33}),n.length*4),f=new _e(us),h=new _e(13547135);for(let G=0;G<n.length*4;G++)u.setColorAt(G,G%2?h:f);const g=new wt({transparent:!0,depthWrite:!1,vertexColors:!0,side:qt,forceSinglePass:!0}),m=i("ship-boat-wash",W2(),g,n.length);m.renderOrder=3;const x=l.get("inspection")?.mesh.instanceMatrix.count,p=x?i("ship-boat-bubbles",B2(),g,x):null;p&&(p.renderOrder=3);const w=new J,M=new J,v=new J,z=new J,y=new J,d=new J,S=new J,b=new J,k=new J,C=new J(0,1,0),A=new ca,F=new ca,P=new ca,E=new _i,D=new yt,T=[...l.values(),{mesh:u,slots:null},{mesh:m,slots:null}];p&&T.push({mesh:p,slots:null});const L=new yt,j=new ys,_=new Po,N=T.map(({mesh:G,slots:Y})=>(G.geometry.computeBoundingSphere(),{mesh:G,slots:Y,range:{start:0,count:0},stride:G===u?4:1}));function O(G){L.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),j.setFromProjectionMatrix(L,G.coordinateSystem,G.reversedDepth);for(const{mesh:Y,slots:re,range:te,stride:oe}of N){const le=Y.instanceMatrix,R=le.array,B=Y.geometry.boundingSphere,{x:H,y:ue,z:ie}=B.center;let Q=0;for(let be=0;be<Y.count;be+=oe){re&&(re[be].visible=!1);for(let Fe=be;Fe<be+oe;Fe++){const de=Fe*16;oe===4?_.center.set(R[de+12],R[de+13],R[de+14]):_.center.set(H*R[de]+ue*R[de+4]+ie*R[de+8]+R[de+12],H*R[de+1]+ue*R[de+5]+ie*R[de+9]+R[de+13],H*R[de+2]+ue*R[de+6]+ie*R[de+10]+R[de+14]);let Me=R[de+4]**2+R[de+5]**2+R[de+6]**2;if(oe!==4&&(Me=Math.max(Me,R[de]**2+R[de+1]**2+R[de+2]**2,R[de+8]**2+R[de+9]**2+R[de+10]**2)),_.radius=B.radius*Math.sqrt(Me),!!j.intersectsSphere(_)){re&&(re[be].visible=!0),Q!==be&&le.array.copyWithin(Q*16,be*16,(be+oe)*16),Q+=oe;break}}}Y.count=Q,Y.visible=Q>0,Q&&Q<le.count&&(te.count=Q*16,le.updateRanges.push(te))}}let $=!1;function W(G,Y,re){b.subVectors(Y,G);const te=b.length();k.lerpVectors(G,Y,.5),P.setFromUnitVectors(C,b.multiplyScalar(1/(te||1))),u.setMatrixAt(u.count++,D.compose(k,P,v.set(re,Math.max(re,te),re)))}function V(G,Y,re,te=!1){$=!1;for(const{mesh:R}of T)R.count=0;const oe=n.length===1;let le=!1;for(const R of n){const{ship:B,kind:H,edge:ue,deck:ie,x:Q,rest:be,out:Fe,length:de,delay:Me,subject:se}=R;if(se.height=0,se.visible=!1,!B.visible)continue;B.matrixWorldAutoUpdate&&(B.parent===e&&!le&&(e.updateWorldMatrix(!0,!1),le=!0),B.updateWorldMatrix(B.parent!==e,!1));const we=B.matrixWorld,ye=we.elements,Le=Math.sqrt(ye[0]*ye[0]+ye[1]*ye[1]+ye[2]*ye[2]);if(!(Le>0))continue;const Pe=Y===null||te&&H==="rescue"?0:re?5.3:Math.max(0,Math.min(16,Y-Me));se.voyage=Pe;const je=Math.min(Pe,16-Pe),We=xa(je,0,.93),Z=xa(je,.93,2.5),ae=xa(je,2.5,3.28),xe=mi(be,Fe,We),ee=ie-(de>.3?.155:.106);M.set(Q,ee,xe);let he=0;const fe=de*Le;if(Z<1&&A.setFromRotationMatrix(D.extractRotation(we)),Z>0){const ne=q2*xa(Pe,2.5,13.5),pe=oe?1.34:de>.3?.89:.49,ge=oe?.696:de>.3?.417:.238,Ae=Math.sin(ne),Te=Math.cos(ne);M.x+=pe*Ae,M.z+=ge*(1-Te),M.applyMatrix4(we);const Be=Math.atan2(-ye[2],ye[0])-Math.atan2(ge*Ae,pe*Te),Ye=Math.cos(Be),Ve=Math.sin(Be),qe=fe*.47,Ie=re?0:G,Ke=a(M.x,M.z,Ie),Ht=a(M.x+Ye*qe,M.z-Ve*qe,Ie),Co=a(M.x+Ve*qe,M.z+Ye*qe,Ie);he=H==="inspection"?xa(je,5.57,7.21):0;const yo=Math.atan2(Ht-Ke,qe),wo=Math.atan2((Ke-Co)*Math.cos(yo),qe);if(F.setFromEuler(E.set(wo,Be,yo,"YZX")),p&&he>0){const co=fe*xa(he,0,.18);k.set(M.x,Ke+.012*Le,M.z),v.set(co,.7*co,co*(1+.11*Math.sin(4*Ie))),p.setMatrixAt(p.count++,D.compose(k,F,v))}const ro=he*(1-he)*(Pe<8?-1:1);ro?A.setFromEuler(E.set(wo,Be,yo+ro,"YZX")):Z===1?A.copy(F):A.slerp(F,Z),M.y=mi(M.y,Ke-.29*Le*he,Z)}else M.applyMatrix4(we);const{mesh:K,slots:ce}=l.get(H);se.matrix.compose(M,A,v.setScalar(fe)),se.point.set(0,H==="inspection"?0:.069,0).applyMatrix4(se.matrix),se.height=fe,se.distance=fe*1.87,se.heading=Math.atan2(-se.matrix.elements[2],se.matrix.elements[0]),se.yaw=se.heading+.16,se.visible=!0,ce[K.count]=se,K.setMatrixAt(K.count++,se.matrix),$||(w.copy(M),$=!0);const ve=We*(1-xa(je,3.28,4.11));for(let ne=-1;ne<=1;ne+=2){const pe=de*(H==="rescue"?.414:.28)*ne;z.set(Q+pe,ie-.027,ue).applyMatrix4(we),y.set(Q+pe,ie-.027,mi(be,Fe,ve)).applyMatrix4(we),W(z,y,.012*Le);const ge=H==="landing"&&ne<0?.261:H==="rescue"&&ne>0?.136:.115;S.set(pe,ge*de,0).multiplyScalar(Le).applyQuaternion(A).add(M),d.set(Q+pe,ie-.042,mi(be,Fe,ve)).applyMatrix4(we),d.lerp(S,1-ae),W(y,d,.0039*Le)}const X=ae*(1-xa(he,0,.23));X>0&&(k.copy(M),k.y+=.012*Le,k.y+=.29*Le*he,m.setMatrixAt(m.count++,D.compose(k,F,v.set(fe*X,fe,fe*X))))}for(const{mesh:R}of T)R.instanceMatrix.clearUpdateRanges(),R.visible=R.count>0,R.visible&&(R.instanceMatrix.needsUpdate=!0)}return V(0,null,!1),{subjects:o,track:r,update:V,cull:O,focus:()=>$?w:null}}const aa=64,su=.024,iu=[16773590,10152174,16762240,3781608,16741197];function V2(e,t){const a=new ft,n=new rt(new Float32Array(t.length*aa*3),3).setUsage(ot),o=new rt(new Float32Array(t.length*aa*3),3),s=new rt(new Float32Array(t.length*aa).fill(1),1).setUsage(ot),r=new Float64Array(s.count).fill(-1/0),i=new J;a.setAttribute("position",n),a.setAttribute("color",o),a.setAttribute("age",s);const c=t.map((g,m)=>{const x=new _e(iu[m%iu.length]);for(let p=0;p<aa;p++)x.toArray(o.array,(m*aa+p)*3);return{unit:g,offset:m*aa,index:0,next:-1/0}}),l=new ht({vertexColors:!0,transparent:!0,depthWrite:!1,uniforms:{pixelHeight:{value:1}},vertexShader:`
      uniform float pixelHeight;
      attribute float age;
      varying float fade;
      varying vec3 tint;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * view;
        float diameter = .27 + .55*age;
        gl_PointSize = clamp(.5 * diameter * projectionMatrix[1][1] * pixelHeight / max(.1,-view.z), 1., 95.);
        fade = pow(max(0.,1. - age), 1.67);
        tint = color;
      }`,fragmentShader:`
      varying float fade;
      varying vec3 tint;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float alpha = (1. - smoothstep(.06, 1., dot(p,p))) * fade * .37;
        if(alpha < .005) discard;
        gl_FragColor = vec4(tint, alpha);
        #include <colorspace_fragment>
      }`}),u=new Ja(a,l);u.name="sea-trial-display-smoke",u.userData.dreamEmissionExcluded=!0,u.frustumCulled=!1,u.visible=!1;const f=new Et;u.onBeforeRender=g=>{l.uniforms.pixelHeight.value=g.getCurrentViewport(f).w},e.add(u);let h=-1/0;return(g,m,x)=>{const p=g-h;h=g;const w=u.visible;if(u.visible=!m&&t[0].group.visible&&Number.isFinite(g),!!u.visible){if(!w||!(p>=0&&p<.3)){r.fill(-1/0);for(const M of c)M.next=-1/0}for(const M of c){const{unit:v,offset:z}=M,y=x.get(v.key),d=Number.isFinite(p)?p*(y?.advance??0):0;for(let b=z;b<z+aa;b++){const k=Math.min(1,(g-r[b])/(su*aa));s.setX(b,k),k<1&&n.setXYZ(b,n.getX(b)-d,n.getY(b)+p*k*.19,n.getZ(b)+p*k*.11)}if(g<M.next||!y?.moving||!v.group.visible||v.group.userData.atDeck)continue;i.set(-.72,.02,0).multiply(v.group.scale).applyQuaternion(v.group.quaternion).add(v.group.position);const S=z+M.index;r[S]=g,n.setXYZ(S,i.x,i.y,i.z),s.setX(S,0),M.index=(M.index+1)%aa,M.next=Math.max(M.next+su,g+.001)}n.needsUpdate=s.needsUpdate=!0}}}function qi(e,t){let a=e;for(;a&&a!==t;){if(!a.visible)return!1;a=a.parent}return a===t&&t.visible}function as(e,t,a){const n=e.get(t);n?n.push(a):e.set(t,[a])}function Ho(e){const t=e instanceof Nu?e.stride:e.itemSize,a={start:0,count:0};let n=-1;return(o,s=!0)=>{!s&&n===o||(n=o,e.clearUpdateRanges(),o&&(o<e.count&&(a.count=o*t,e.updateRanges.push(a)),e.needsUpdate=!0))}}function Fi(e,t,a,n){const o=t*16;if(!n){for(let s=0;s<16;s++)if(e.array[o+s]!==Math.fround(a.elements[s])){n=!0;break}}return n&&a.toArray(e.array,o),n}function Ui(e,t,a){const n=t.map(o=>o.layers.mask);for(const o of t)o.layers.disableAll();return a.frustumCulled=!1,a.userData.dreamEmissionExcluded=!0,a.visible=!1,e.add(a),()=>{e.remove(a),t.forEach((o,s)=>{o.layers.mask=n[s]})}}function G2(e,t){const a=t[0],n=a.geometry instanceof en,o=n?a.geometry.clone():a.geometry,s=n?a.material.clone():a.material,r=n?new io(new Float32Array(t.length),1).setUsage(ot):void 0;r&&(o.setAttribute("ringAlpha",r),s.forceSinglePass=!0,s.opacity=1,s.customProgramCacheKey=()=>"formation-rings",s.onBeforeCompile=m=>{m.vertexShader=`attribute float ringAlpha; varying float opacityAtRing;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 opacityAtRing=ringAlpha;`),m.fragmentShader=`varying float opacityAtRing;
`+m.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a *= opacityAtRing;
#include <opaque_fragment>`)});const i=new Bt(o,s,t.length);i.instanceMatrix.setUsage(ot);const c=Ho(i.instanceMatrix),l=r&&Ho(r);i.name=n?"formation-rings":"formation-instances-"+a.name,i.castShadow=a.castShadow,i.receiveShadow=a.receiveShadow,i.renderOrder=a.renderOrder;const u=Ui(e,t,i),f=new Array(i.castShadow?t.length:0);let h=0,g=0;return i.castShadow&&(i.onBeforeShadow=()=>{i.count=g},i.onAfterShadow=()=>{i.count=h}),{castShadow:i.castShadow,refresh(m,x,p){let w=0,M=0,v=!1,z=!1;for(const y of t)if(!(!qi(y,e)||!y.material.visible)){if(!m.intersectsObject(y)){if(!i.castShadow||x===!1)continue;if(x){(!p||p.intersectsObject(y))&&(f[M++]=y);continue}}r&&r.getX(w)!==Math.fround(y.material.opacity)&&(r.setX(w,y.material.opacity),z=!0),v=Fi(i.instanceMatrix,w++,y.matrixWorld,v)}i.count=h=w;for(let y=0;y<M;y++)v=Fi(i.instanceMatrix,w++,f[y].matrixWorld,v);g=w,i.visible=w>0,c(g,v),l?.(h,z)},release(){u(),i.dispose(),n&&(o.dispose(),s.dispose())}}}function Y2(e,t,a){const{geometry:n,material:o,renderOrder:s}=of(t[0].userData.washScale,!1,a),r=new io(new Float32Array(4*t.length),4).setUsage(ot),i=new io(new Float32Array(t.length),1).setUsage(ot);n.setAttribute("stream",r),n.setAttribute("washPower",i),o.color.setHex(16777215);const c=new Bt(n,o,t.length);c.name="formation-wash",c.renderOrder=s,c.instanceMatrix.setUsage(ot),c.instanceColor=new io(new Float32Array(3*t.length),3).setUsage(ot);const l=Ho(c.instanceMatrix),u=Ho(c.instanceColor),f=Ho(r),h=Ho(i),g=c.instanceColor;for(const x of t)Pi.set(x,a);const m=Ui(e,t,c);return{refresh(x){let p=0,w=!1,M=!1,v=!1;for(const z of t){if(!qi(z,e)||!z.material.visible||!x.intersectsObject(z))continue;w=Fi(c.instanceMatrix,p,z.matrixWorld,w);const y=z.material.color;(g.getX(p)!==Math.fround(y.r)||g.getY(p)!==Math.fround(y.g)||g.getZ(p)!==Math.fround(y.b))&&(g.setXYZ(p,y.r,y.g,y.b),M=!0),z.userData.washFlow.toArray(r.array,p*4),i.getX(p)!==Math.fround(z.material.opacity)&&(i.setX(p,z.material.opacity),v=!0),p++}c.visible=p>0&&!!a.heights.value,c.count=p,l(p,w),u(p,M),f(p),h(p,v)},release(){for(const x of t)Pi.delete(x);m(),c.dispose(),o.dispose(),n.dispose()}}}function H2(e,t){const a=t[0],n=af(a.plan,a.underway,t.length),o=n.transforms,s=Ho(o),r=n.lights.geometry,i=Ui(e,t.map(c=>c.lights),n.lights);return{refresh(c){let l=0,u=!1;for(const f of t)!qi(f.lights,e)||!c.intersectsObject(f.lights)||(u=Fi(o,l++,f.lights.matrixWorld,u),n.beacon.value=f.beacon.value,n.maneuver.value=f.maneuver.value);r.instanceCount=l,n.lights.visible=l>0,s(l,u)},release(){i(),r.dispose(),n.lights.material.dispose()}}}function X2(e,t){const a=t.length*t[0].geometry.getAttribute("position").count,n=new ft,o=new Nu(new Float32Array(a*4),4).setUsage(ot),s=new Ha(o,3,0),r=new rt(new Float32Array(a*3),3),i=t[0].material.color.clone();for(let b=0;b<a;b++)r.setXYZ(b,i.r,i.g,i.b);let c=!1;const l=new rt(new(a>65535?Uint32Array:Uint16Array)(a*3),1).setUsage(ot);n.setAttribute("position",s),n.setAttribute("trailOpacity",new Ha(o,1,3)),n.setAttribute("color",r),n.setIndex(l);const u=Ho(o),f=Ho(r),h=Ho(l),g=n.boundingSphere=new Po,m=new wt({vertexColors:!0,transparent:!0,depthWrite:!1,side:qt,forceSinglePass:!0});m.customProgramCacheKey=()=>"formation-trail-opacity",m.onBeforeCompile=b=>{b.vertexShader=`attribute float trailOpacity; varying float trailFade;
`+b.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 trailFade=trailOpacity;`),b.fragmentShader=`varying float trailFade;
`+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=trailFade;`)};const x=new Ue(n,m);x.name="formation-travel-strips";const p=Ui(e,t,x),w=t.slice(),M=new Float64Array(t.length),v=new J,z=new Po,y=new yt,d=new Uint32Array(t.length);let S=0;return{refresh(b){g.makeEmpty();let k=0;for(const E of t){if(!qi(E,e)||!E.material.visible||(z.copy(E.geometry.boundingSphere).applyMatrix4(E.matrixWorld),!b.intersectsSphere(z)))continue;g.union(z);const D=b.planes[5].distanceToPoint(z.center);let T=k++;for(;T>0&&M[T-1]<D;)w[T]=w[T-1],M[T]=M[T-1],T--;w[T]=E,M[T]=D}x.visible=k>0;let C=0,A=0,F=!1,P=!1;for(let E=0;E<k;E++){const D=w[E],T=D.geometry.getAttribute("position"),{color:L,opacity:j}=D.material,_=D.geometry.drawRange.count,N=D.geometry.index.array,O=!D.matrixWorld.equals(y);if((E>=S||d[E]!==_)&&(d[E]=_,F=!0),F)for(let V=0;V<_;V++)l.array[A++]=N[V]+C;else A+=_;const $=_/3+2;if(L.equals(i)||(c=!0),c){const V=Math.fround(L.r),G=Math.fround(L.g),Y=Math.fround(L.b);for(let re=C;re<C+$;re++)r.getX(re)===V&&r.getY(re)===G&&r.getZ(re)===Y||(P=!0,r.setXYZ(re,V,G,Y))}const W=o.array;if(O)for(let V=0;V<$;V++)v.fromBufferAttribute(T,V).applyMatrix4(D.matrixWorld),s.setXYZ(C,v.x,v.y,v.z),W[C++*4+3]=j;else{const V=T.array;let G=C*4;for(let Y=0;Y<$*3;Y+=3)W[G++]=V[Y],W[G++]=V[Y+1],W[G++]=V[Y+2],W[G++]=j;C+=$}}u(C),c&&f(C,P),S=k,h(A,F),n.setDrawRange(0,A)},release(){p(),m.dispose(),n.dispose()}}}function K2(e,t){const a=new Map,n=new Map,o=new Map,s=[],r=new L1,i=[],c=[];e.traverse(v=>{v instanceof rd&&v.castShadow&&c.push(v),v instanceof Ue&&!(v instanceof Bt)&&!Array.isArray(v.material)&&v.geometry.userData.fleetPart&&v.layers.mask===1&&as(a,`${v.geometry.id}:${v.material.id}:${v.castShadow}:${v.receiveShadow}`,v)});for(const v of t){v.trail&&s.push(v.trail),v.wake?.userData.washScale&&as(o,String(v.wake.userData.washScale),v.wake);const z=v.navigation;z&&as(n,JSON.stringify(z.plan),z);const y=v.unit.group.userData.ring;y instanceof Ue&&y.geometry instanceof en&&y.material instanceof wt&&as(a,`marker:${JSON.stringify(y.geometry.parameters)}:${y.material.color.getHex()}:${y.material.depthWrite}`,y);for(const d of v.rings)as(a,`downwash:${d.material.color.getHex()}`,d)}let l=0;for(const v of o.values())l+=v.length;if(l>=8)for(const v of o.values())i.push(Y2(e,v,r));s.length>=8&&i.push(X2(e,s));for(const v of a.values())v.length>1&&i.push(G2(e,v));for(const v of n.values())v.length>1&&i.push(H2(e,v));const u=new ys,f=new yt,h=new yt,g=i.filter(v=>v.castShadow),m=c.length===1&&c[0]instanceof W0?c[0]:void 0,x=e.onBeforeRender;let p=!0,w;const M=function(v,z,y,d,S,b){x.call(e,v,z,y,d,S,b);const k=v.shadowMap?.enabled;f.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse);const C=!p&&h.equals(f);if(C&&w===k)return;let A;if(k&&g.length&&m?.castShadow&&(m.shadow.updateMatrices(m),A=m.shadow.getFrustum()),C){for(const F of g)F.refresh(u,k,A);w=k;return}w=k,h.copy(f),u.setFromProjectionMatrix(f,y.coordinateSystem,y.reversedDepth);for(const F of i)F.refresh(u,k,A);p=!1};return i.length&&(e.onBeforeRender=M),{invalidate(){p=!0},dispose(){e.onBeforeRender===M&&(e.onBeforeRender=x);for(const v of i)v.release();i.length=0,g.length=0,r.dispose()}}}const ws=Object.freeze({trailPoints:20,trailLifetime:1.6,trailSampleInterval:.09,maxRotorHeight:6.5,maxHistoryStep:4});function jn(e,t=1){return Number.isFinite(e)?Math.max(0,Math.min(t,e)):0}const Z2=new _e(15398641),Q2=Array.from({length:ws.trailPoints+1},(e,t)=>Float64Array.from({length:t},(a,n)=>n?Math.sin(n/(t-1)*Math.PI*.7):0)),J2=Float64Array.from({length:ws.trailPoints},(e,t)=>.88+Math.sin(t*1.7)*.12);function E0(e,t,a,n,o=0){const s=e.sampleSurfaceHeight?.(t,a,n);return s!==void 0&&Number.isFinite(s)?s:o}function eg({components:e},t){const a=new Float64Array(2*e.length);let n;return{tick(o){const s=jn(o,1e7);n=t?.();for(let r=0;r<e.length;r++){const i=e[r].angularSpeed*s;a[2*r]=Math.cos(i),a[2*r+1]=Math.sin(i)}},place(o){const s=o.phases??=new Float64Array(a.length),r=Math.max(-1e6,Math.min(1e6,o.position.x)),i=Math.max(-1e6,Math.min(1e6,-o.position.z));for(let c=0;c<e.length;c++){const l=e[c],u=(r*l.directionX+i*l.directionY)*l.frequency+l.phase;s[2*c]=Math.sin(u),s[2*c+1]=Math.cos(u)}},height(o){const s=o.phases;let r=0;for(let i=0;i<e.length;i++){const c=e[i],l=a[2*i],u=a[2*i+1],f=s[2*i],h=s[2*i+1];r+=ps(f*l-h*u,h*l+f*u,c.steepness,c.amplitude)}return n!==void 0&&(r+=Aa(o.position.x,-o.position.z,n)),r}}}function tg(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function og(e){const t=new _e(9549487);let a=!1;return e.traverse(n=>{if(a||!(n instanceof Ue)||n===e.userData.wake||n===e.userData.ring)return;const o=n.material;(o instanceof Ko||o instanceof wt)&&(t.copy(o.color),a=!0)}),t}function Rf(e){return new wt({color:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,side:qt,forceSinglePass:!0,fog:!0,blending:Bn})}function ag(e){const t=new ft,a=ws.trailPoints;t.setAttribute("position",new rt(new Float32Array(a*2*3),3).setUsage(ot));const n=new Uint16Array((a-1)*6);for(let s=0;s<a-1;s++){const r=s*2;n.set([r,r+1,r+2,r+1,r+3,r+2],s*6)}t.setIndex(new rt(n,1)),t.setDrawRange(0,0);const o=new Ue(t,Rf(e));return o.name="formation-travel-wake",o.userData.dreamEmissionExcluded=!0,t.boundingSphere=new Po,o.visible=!1,o}function ng(e,t,a={}){const n=new Yt;n.name="formation-environment-reaction",n.userData.dreamEmissionExcluded=!0,e.add(n);const o=t.map(c=>{const l=new Yt;l.name=`formation-reaction:${c.key}`,l.userData.dreamEmissionExcluded=!0,n.add(l);const u=c.group.userData.wake,f=u instanceof Ue&&u.material instanceof wt?u:void 0,h=f?.userData.washFlow;h&&(c.type==="undersea-systems-tender"||c.type==="autonomous-mine-support-ship")&&(h.z=2.5,h.w=.82);const g=c.group.children[0],m=g?.userData.navigationPlan,x=m&&c.domain!=="subsurface"?af(m,!!a.navigationLights):void 0;x&&(x.lights.scale.copy(g.scale),c.group.add(x.lights));const p=g instanceof Ue?g.material.userData?.causticClock:void 0,w=c.domain==="air"&&c.group.userData.rotor instanceof cd,M=og(c.group).lerp(new _e(c.domain==="air"?13098199:13690076),.35),v=In(c.type),z=c.domain==="air"?void 0:ag(M);z&&l.add(z);const y=w?Array.from({length:2},()=>{const d=new Ue(new en(.94,1,36),Rf(M));return d.name="rotor-surface-downwash-reaction",d.userData.dreamEmissionExcluded=!0,d.rotation.x=-Math.PI/2,d.visible=!1,l.add(d),d}):[];return{unit:c,profile:v,root:l,wake:f,causticClock:p,navigation:x,wakeScale:f?.scale.clone(),wakeColor:f?.material.color.clone(),wakeOpacity:a.surfaceWakeOpacity===void 0?f?.material.opacity??0:jn(a.surfaceWakeOpacity),trail:z,rings:y,history:[],recycledHistory:[],anchor:new J,lastAt:-1/0,visualScale:1,sternOffset:f?Math.abs(f.position.x)+.3:c.domain==="subsurface"?1.1:.63}}),s=o.some(c=>c.unit.domain==="surface"&&c.navigation)?W1():void 0,r=t.filter(c=>c.domain==="air"&&c.group.userData.formationUnit?.drill&&!c.group.userData.rotor),i=K2(e,o);return{group:n,units:o,options:a,field:a.wakePlan&&a.sampleSurfaceHeight&&t.some(c=>c.domain==="surface")?eg(a.wakePlan,a.wakeSurge):void 0,demonstration:s,smoke:r.length?V2(n,r):void 0,batches:i,dispose:()=>{s?.dispose(),i.dispose()}}}function L0(e){for(;e.history.length;)e.recycledHistory.push(e.history.pop());e.lastAt=-1/0,e.trail&&(e.trail.visible=!1,e.trail.geometry.setDrawRange(0,0),e.trail.material.opacity=0);for(const t of e.rings)t.visible=!1,t.material.opacity=0}function sg(e,t,a,n){const{trail:o,history:s,anchor:r,unit:i}=e;if(!o)return;const c=n.options,l=i.domain==="surface"?n.field:void 0,{trailLifetime:u,trailSampleInterval:f,trailPoints:h,maxHistoryStep:g}=ws,m=s[s.length-1];for(m&&(t<m.at||r.distanceToSquared(m.position)>g**2)&&L0(e);s.length&&t-s[0].at>u;)e.recycledHistory.push(s.shift());if(a>0&&t-e.lastAt>=f){const k=s[s.length-1];if(!k||r.distanceToSquared(k.position)>4e-4){const C=s.length>=h-1?s.shift():e.recycledHistory.pop()??{position:new J,at:0,strength:0};C.position.copy(r),l?.place(C),C.at=t,C.strength=a,s.push(C),e.lastAt=t}}const x=s[s.length-1],p=a>0&&x&&r.distanceToSquared(x.position)>1e-6,w=Math.min(h,s.length+(p?1:0));if(w<2||!x){o.visible=!1,o.geometry.setDrawRange(0,0);return}const M=o.geometry.getAttribute("position"),v=e.profile.propulsion==="waterjet"?.65:e.profile.propulsion==="pumpjet"?.6:e.profile.propulsion==="electric-screw"?.75:1,z=(i.domain==="surface"?.24:.11)*e.visualScale*v,y=Q2[w],d=o.geometry.boundingSphere;d.center.copy(x.position);let S=0;for(let k=0;k<w;k++){const C=k<s.length?s[k].position:r,A=s[Math.max(0,k-1)].position,F=k+1<s.length?s[k+1].position:r,P=F.x-A.x,E=F.z-A.z,D=Math.sqrt(P*P+E*E)||1,L=1-(k<s.length?jn((t-s[k].at)/u):0),j=z*y[k]*L,_=i.domain==="subsurface"?J2[k]:1,N=-E/D*j*_,O=P/D*j*_,$=k>=s.length||s[k].at===t,W=i.domain==="surface"&&!$?(l?l.height(s[k]):E0(c,C.x,C.z,t,C.y-.035))+.035:C.y,V=C.x-d.center.x,G=W-d.center.y,Y=C.z-d.center.z;S=Math.max(S,V*V+G*G+Y*Y),M.setXYZ(k*2,C.x+N,W,C.z+O),M.setXYZ(k*2+1,C.x-N,W,C.z-O)}d.radius=Math.sqrt(S)+z+1e-4,M.needsUpdate=!0,o.geometry.setDrawRange(0,(w-1)*6);const b=1-jn((t-x.at)/u);o.material.opacity=(i.domain==="surface"?.18:.14)*e.profile.disturbance*x.strength*b,o.visible=o.material.opacity>.001&&(i.domain!=="surface"||c.waterVisible!==!1)}function ig(e,t,a,n){e.batches.invalidate(),e.smoke?.(t,a,n);const o=!a&&e.demonstration?.active(),s=Number.isFinite(t),r=!a&&s?t:0,i=r?Math.pow(Math.max(0,Math.cos(r*Math.PI*2)),6):1,c=e.group.parent;e.field?.tick(r);let l=!1;for(const u of e.units){const{unit:f,wake:h,wakeScale:g,wakeColor:m,rings:x,anchor:p}=u,w=n.get(f.key),M=s&&!!w&&tg(f.group),v=!a&&M&&w?.moving?jn(w.motionStrength):0,z=M?r:0;if(u.navigation){const{lights:D,beacon:T,maneuver:L}=u.navigation;D.visible=M&&(!!e.options.navigationLights||f.domain==="air"||!!o),T.value=M?i:1,L.value=o?1:0}if(u.causticClock&&(u.causticClock.value=r),h&&g&&m){const D=v*u.profile.disturbance;h.scale.copy(g),h.userData.washFlow?(h.userData.washFlow.x=z,h.userData.washFlow.y=D):(h.scale.x*=1+D*.55,h.scale.y*=1+D*(u.profile.propulsion==="waterjet"?-.1:.15)),h.material.opacity=Math.min(.55,u.wakeOpacity+D*.12),h.material.color.copy(m).lerp(Z2,D*.1)}if(a||!M||e.options.waterVisible===!1&&f.domain!=="subsurface"){L0(u);continue}if(!x.length&&(!u.trail||!v&&!u.history.length))continue;if(f.group.matrixWorldAutoUpdate){const D=f.group.parent===c;D&&!l&&(c?.updateWorldMatrix(!0,!1),l=!0),f.group.updateWorldMatrix(!D,!1)}const y=f.group.matrixWorld.elements;u.visualScale=Math.hypot(y[0],y[1],y[2]);const d=-u.sternOffset,S=f.domain==="surface"?-.1:0;if(p.set(d*y[0]+S*y[4]+y[12],d*y[1]+S*y[5]+y[13],d*y[2]+S*y[6]+y[14]),!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.z)){L0(u);continue}if(u.trail&&(f.domain==="surface"&&(p.y=E0(e.options,p.x,p.z,t,p.y-.035)+.035),sg(u,t,v,e)),!x.length)continue;const b=y[12],k=y[13],C=y[14],A=E0(e.options,b,C,t),F=k-A,P=jn(1-Math.max(0,F)/ws.maxRotorHeight),E=(.38+.62*v)*u.profile.disturbance;for(let D=0;D<x.length;D++){const T=x[D],L=((t*.45+D*.5)%1+1)%1,j=(.9+L*1.35)*u.visualScale;T.position.set(b,A+.045,C),T.scale.set(j,j*.8,1),T.material.opacity=Math.sin(L*Math.PI)*.16*E*P,T.visible=F>0&&T.material.opacity>.001}}}function Ef(e,t){const{time:a,celestial:n,aircraftCount:o,subsurfaceOptics:s,completeStarfieldPlan:r,sight:i}=e,c=a==="night"?"moon":"sun",l=n[c],u=c==="moon"?n.moon.illumination:1,f=Td({body:c,viewLayer:t,supportedAircraftCount:o,aboveHorizon:l.aboveHorizon,subsurfaceTransmission:s.activeBodyVisible}),h=l.aboveHorizon&&u>=.002&&(t==="surface"||t==="sky"),g=Bh(r,{...i,viewLayer:t});return{activeBodyKind:c,activeBody:l,activeBodyBrightness:u,celestialProminence:f,celestialReflectionVisible:h,starfieldPlan:g}}function*ru(e,t,a,n,o=Ef(e,t)){const{starfieldSeed:s,season:r,currentSpeed:i,windHeading:c,windSpeed:l,seaState:u,extreme:f,live:h,painting:g,skyRenderer:m,skySeed:x,trials:p,storming:w,climate:M,time:v,region:z,regionId:y,displayedFleet:d,displayedAirWing:S,formationPlan:b,exerciseId:k,result:C,theme:A,celestial:F,subsurfaceOptics:P,reducedMotion:E,contactPlan:D,lifeProfile:T,wildlifePlan:L,wavePlan:j,auroraPlan:_,atmospherePlan:N}=e,{visibility:O,precipitation:$}=e.sight,{activeBodyKind:W,activeBody:V,activeBodyBrightness:G,celestialProminence:Y,celestialReflectionVisible:re,starfieldPlan:te}=o,oe=_.visible&&t!=="stars"&&t!=="subsurface",le={paint:null},R=Mm[A][v];yield;const B=t==="stars"?A==="dark"?2698059:5331064:t==="subsurface"?A==="dark"?1059640:3234920:R[0];n.background=new _e(B),n.fog=t==="stars"?null:new Ou(B,t==="subsurface"?.052:N.fog.horizonDensity);const H=new ld(t==="stars"?10262728:t==="subsurface"?5079440:R[1],t==="subsurface"?464674:v==="night"?1515566:14147800,t==="stars"?.72:t==="subsurface"?1.35:v==="night"?1.13:v==="day"?1.7:1.45);n.add(H);const ue=D0(F.sun.azimuth,F.sun.altitude),ie=new J(ue.x,ue.y,ue.z).normalize(),Q=t==="subsurface"?yl(ue):null,be=Q?new J(Q.x,Q.y,Q.z).normalize():ie,Fe=v==="dusk"||v==="dawn",de=new W0(Fe?16761225:v==="night"?11455231:16774620,v==="night"?.12+1.05*G:w?1.1:Fe?3.2:2.5);Fe&&t==="surface"&&H.groundColor.setHex(6640220),de.position.copy(ie).multiplyScalar(60),de.castShadow=!1,t!=="subsurface"&&t!=="stars"&&n.add(de);let Me=null;W==="sun"&&Y.renderInScene&&(Me=xm(v,Y,!1,A),n.add(Me));const se=D0(F.moon.azimuth,F.moon.altitude),we=new J(se.x,se.y,se.z).normalize(),ye=t==="subsurface"?yl(se):null,Le=ye?new J(ye.x,ye.y,ye.z).normalize():we;v==="night"&&(V.aboveHorizon?de.position.copy(we).multiplyScalar(60):de.intensity=0,oe&&H.color.lerp(new _e(5092515),.15*_.intensity));let Pe=null;W==="moon"&&Y.renderInScene&&(Pe=bm(we,ie,A,Y),n.add(Pe));const je=t==="subsurface"&&P.activeBodyVisible,{skyCanopy:We,setAboveWaterView:Z,water:ae,waterGeometry:xe,crestClock:ee,foamMesh:he,auroraEngine:fe,underseaSilt:K,seaCreatures:ce,seabed:ve,wildlife:X,ships:ne,aircraft:pe,atmosphere:ge,starfield:Ae}=yield*Lm({painting:g,skyRenderer:m,skySeed:x,solarDirection:ie,lunarDirection:we,waterLight:re||je?{direction:W==="sun"?be:Le,brightness:G*(je?P.transmittance:1)}:void 0,paintTextures:a,onPaintReady:()=>le.paint?.(),scene:n,colors:R,theme:A,viewLayer:t,starfieldPlan:te,contactPlan:D,wavePlan:j,auroraPlan:_,atmospherePlan:N,time:v,climate:M,region:z,exerciseId:k,lifeProfile:T,currentSpeed:i,wildlifePlan:L,displayedFleet:d,displayedAirWing:S,formationPlan:b,result:C});t==="surface"&&(p||M!=="ocean"||y!=="equatorial-convergence")&&n.add(Bm(y,v,ie,M!=="ocean",w)),yield;const Te=f==="tsunami",Be=f&&t!=="stars"&&t!=="subsurface"?Xm(n,f):null;if(Te){xe.setAttribute("surge",new rt(new Float32Array(xe.getAttribute("position").count),1).setUsage(ot));const q=ae.material;q.defines={...q.defines,SEA_SURGE:1}}const Ye=t==="surface"&&v!=="night"&&ie.y>0&&ne.length>0&&!w;if(Ye){const q=ne.length===1,me=q?3.1:15,Ee=q||window.matchMedia("(pointer:coarse)").matches?1024:2048;de.castShadow=!0,de.shadow.mapSize.set(Ee,Ee),de.shadow.bias=-7e-5,de.shadow.normalBias=q?.004:.012,Object.assign(de.shadow.camera,{left:-me,right:me,top:me,bottom:-me,near:20,far:92}),de.shadow.camera.updateProjectionMatrix(),n.add(de.target);for(const Oe of ne)Oe.traverse(Ne=>{Ne instanceof Ue&&Ne.material instanceof Ko&&!Ne.material.transparent&&(Ne.castShadow=!0,Ne.receiveShadow=!0)})}X.forEach((q,me)=>{M0(q,b0(tt(k,y,String(q.userData.memberId??me),"creature-glow"),v,"creature"))});const Ve=[...ne,...pe,...X],qe=[...ne,...pe];if(h)for(const q of ne){const me=q.userData.formationUnit,Ee=new Ue(new Bu(.25,.36,4),new wt({color:me.ordinal===0?7464447:16757829,fog:!1}));Ee.rotation.z=Math.PI,Ee.position.set(0,1.64,0),q.add(Ee)}const Ie={value:0},Ke=ng(n,qe.map(q=>{const me=q.userData.formationUnit;return{key:me.key,type:me.type,domain:me.domain,group:q}}),{waterVisible:ae.visible,navigationLights:v!=="day"||w||$!=="none"||O<=6,surfaceWakeOpacity:.2+j.whitecapFraction*.24,wakePlan:j,wakeSurge:Te?()=>Ie.value:void 0,sampleSurfaceHeight:(q,me,Ee)=>U0(j,q,-me,Ee)+(Te?Aa(q,-me,Ie.value):0)}),Ht=[],Co=new Set;for(const q of ne){const me=q.userData.wake;if(!me)continue;const Ee=Pi.get(me);Ee&&Co.has(Ee)||(Ee&&Co.add(Ee),Ht.push(me))}const yo=N2(xe),wo=U2(n,ne,yo),ro=y2(M,v,r,$,w||!!f,l),co=_2(n,ne,wo,{seed:tt(s,k,"shipmates"),weather:ro,wind:l,windHeading:c,seaState:u,result:C,reduced:E}),Zo=ae.visible?Ym(ae,j,new _e(R[2]),t==="subsurface"):null;function fa(){le.paint=null,Ke.dispose(),Ve.forEach(hf),Lf(n),de.dispose()}return{skyCanopy:We,setAboveWaterView:Z,water:ae,waterGeometry:xe,crestClock:ee,foamMesh:he,auroraEngine:fe,underseaSilt:K,seaCreatures:ce,seabed:ve,wildlife:X,ships:ne,aircraft:pe,atmosphere:ge,starfield:Ae,sunLight:de,sunAirDirection:ie,sunDirection:be,moonDirection:Le,sunDisk:Me,moonDisk:Pe,scene:n,shadows:Ye,surge:Te,oceanEvent:Be,dreamSubjects:Ve,formationSubjects:qe,formationEffects:Ke,surfaceHeight:yo,boats:wo,weather:ro,watch:co,wakes:Ht,moveOcean:Zo,refresh:le,surgeClock:Ie,dispose:fa}}function Lf(e){const t=new Set,a=n=>{t.has(n)||(t.add(n),n.dispose())};e.traverse(n=>{if(n instanceof Bt&&n.dispose(),n instanceof Ue||n instanceof Ja||n instanceof qu||n instanceof O0){a(n.geometry);const o=n.material;Array.isArray(o)?o.forEach(a):o&&a(o)}})}const rg=`
 varying vec2 coord;
 void main(){
   coord=.5+.5*position.xy;
   gl_Position=vec4(position.xy,-1.,1.);
 }`,cu=`
 uniform mat3 toPast,toFuture;
 varying vec3 p,f;
 void main() {
   vec3 ray=vec3(position.xy,1.);
   p=toPast*ray;
   f=toFuture*ray;
   gl_Position=vec4(position.xy,-1.,1.);
 }`,cg=`
 uniform sampler2D past,future;
 uniform vec2 inset,rows;
 uniform float fraction;
 varying vec3 p,f;
 void main() {
   vec2 a=.5+.5*p.xy/max(.0001,p.z);
   vec2 b=.5+.5*f.xy/max(.0001,f.z);
   vec2 d=.5-abs(a-.5)-inset;
   vec2 e=.5-abs(b-.5)-inset;
   float oldEdge=min(p.z,min(d.x,d.y));
   float newEdge=min(f.z,min(e.x,e.y));
   // The first chart can still be in progress. Neither bilinear tap may
   // depend on a recycled row, even during a near-vertical camera tilt.
   if(max(oldEdge,newEdge)<0. || (rows.y<2. && (b.y<rows.x || b.y>rows.y))) discard;
   float t=mix(1.,fraction,smoothstep(0.,.009,oldEdge))*smoothstep(0.,.009,newEdge);
   if(oldEdge<0.) t=1.;
   gl_FragColor=vec4(mix(texture2D(past,a).rgb,texture2D(future,b).rgb,t),1.);
 }`,lg=`
 uniform sampler2D past,future;
 uniform float fraction;
 varying vec3 p,f;
 void main() {
   // A uniform endpoint skips the unused page, including the entire
   // first interval and any camera lead beyond the second sample.
   vec3 x=textureLod(past,.5+.5*p.xy/p.z,0.).rgb;
   if(fraction>0.) x=mix(x,textureLod(future,.5+.5*f.xy/f.z,0.).rgb,fraction);
   gl_FragColor=vec4(x,1.);
 }`;function e0(e,t){return{target:new Cn(e,t,{depthBuffer:!1,generateMipmaps:!1}),eye:new $i,time:0}}function lu(e,t,a,n,o){const s=t.projectionMatrix.elements,r=a.projectionMatrix.elements,i=t.matrixWorld.elements,c=a.matrixWorld.elements;function l(g,m){return c[g]*i[m]+c[g+1]*i[m+1]+c[g+2]*i[m+2]}const u=r[0]*n,f=r[5]*o;e.set(u*l(0,0)/s[0],u*l(0,4)/s[5],-u*l(0,8),f*l(4,0)/s[0],f*l(4,4)/s[5],-f*l(4,8),-l(8,0)/s[0],-l(8,4)/s[5],l(8,8));const h=e.elements;for(let g=0;g<3;g++)h[g+6]+=h[g]*s[8]+h[g+3]*s[9];for(let g=0;g<9;g+=3)h[g]-=h[g+2]*r[8]*n,h[g+1]-=h[g+2]*r[9]*o;return e}function gi(e,t,a=-1,n=-1,o=1,s=1,r=-1,i=1){const c=e.elements;for(let l=0;l<4;l++){const u=l&1?i:r,f=l&2?o:a,h=c[2]*u+c[5]*f+c[8],g=c[1]*u+c[4]*f+c[7];if(h<=0||Math.abs(c[0]*u+c[3]*f+c[6])>h*(1-2*t.x)||g>h*(s-2*t.y)||g<h*(n+2*t.y))return!1}return!0}const na=new Float64Array(8),uu=new Float64Array(10),t0=new Float64Array(12);function fu(e,t,a,n,o,s,r,i){const c=n.elements,l=o>>1,u=o&1?1:-1,f=l===0?1-2*s.x:(o&1?i:-r)-2*s.y,h=u*c[l]-f*c[2],g=u*c[3+l]-f*c[5],m=u*c[6+l]-f*c[8]+1e-6;let x=e[t-2],p=e[t-1],w=x*h+p*g+m,M=0;for(let v=0;v<t;v+=2){const z=e[v],y=e[v+1],d=z*h+y*g+m;if(d>=0!=w>=0){const S=w/(w-d);a[M++]=x+S*(z-x),a[M++]=p+S*(y-p)}d>=0&&(a[M++]=z,a[M++]=y),x=z,p=y,w=d}return M}function ug(e,t,a,n,o,s,r=0,i=s,c=-1,l=1){if(r>=i)return!1;na[0]=na[6]=-1,na[2]=na[4]=1,na[1]=na[3]=2*r/s-1,na[5]=na[7]=2*i/s-1;let u=1,f=-1,h=1,g=-1;for(let p=0;p<4;p++){const w=fu(na,8,uu,t,p,n,c,l);if(w)for(let M=0;M<4;M++){const v=fu(uu,w,t0,a,M,n,c,l);for(let z=0;z<v;z+=2){const y=t0[z],d=t0[z+1];u=Math.min(u,y),f=Math.max(f,y),h=Math.min(h,d),g=Math.max(g,d)}}}if(u>f)return!1;const m=Math.max(0,Math.floor((.5+.5*u)*o)-2),x=Math.max(r,Math.floor((.5+.5*h)*s)-2);return e.set(m,x,Math.min(o,Math.ceil((.5+.5*f)*o)+2)-m,Math.min(i,Math.ceil((.5+.5*g)*s)+2)-x),!0}class fg{constructor(t,a,n,o){this.width=t,this.height=a,this.canopy=n,this.strips=t*a>6e6?9:5,this.wide=t+2*Math.ceil(t*.12);const s=Math.ceil((a+2*Math.ceil(a*.062))/(2*this.strips))*2;this.tall=s*this.strips,this.past=e0(this.wide,this.tall),this.future=e0(this.wide,this.tall),this.work=e0(this.wide,this.tall),this.uniforms.inset.value.set(.5/this.wide,.5/this.tall),this.safe.copy(this.uniforms.inset.value).addScalar(.0091),this.strip=new Cn(this.wide,s,{samples:o,depthBuffer:!1,generateMipmaps:!1}),this.blit=new Ue(this.geometry,new ht({vertexShader:rg,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{strip:{value:this.strip.texture}},fragmentShader:"uniform sampler2D strip; varying vec2 coord; void main(){gl_FragColor=texture2D(strip,coord);}"})),this.full.frustumCulled=this.blit.frustumCulled=this.image.frustumCulled=!1}width;height;canopy;past;future;work;strips;wide;tall;strip;geometry=new ft().setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3));blit;uniforms={past:{value:null},future:{value:null},toPast:{value:new pl},toFuture:{value:new pl},fraction:{value:0},inset:{value:new At},rows:{value:new At(0,1)}};image=new Ue(this.geometry,new ht({uniforms:this.uniforms,vertexShader:cu,fragmentShader:cg,depthTest:!1,depthWrite:!1,toneMapped:!1}));full=new Ue(this.geometry,new ht({uniforms:this.uniforms,vertexShader:cu,fragmentShader:lg,depthTest:!1,depthWrite:!1,toneMapped:!1}));area=new Et;fillEye=new $i;screen=new Wi;safe=new At;save=new J;reveal=new Et;fromBottom=!1;index=0;pages=0;previousTime=0;following=!1;stride=0;interval=1/120;direction=new J;displacement=new J;previousView=new ca;turn=new ca;bearing=new J;*warm(t,a){for(const n of[this.strip,this.work.target,this.future.target,this.past.target])t.initRenderTarget(n),n===this.work.target&&this.width*this.height>6e6?yield"linking":yield;try{t.setRenderTarget(this.strip),t.compile(this.canopy,a),t.setRenderTarget(this.work.target),t.compile(this.blit,this.screen)}finally{t.setRenderTarget(null)}t.compile(this.canopy,a),t.compile(this.image,this.screen),t.compile(this.full,this.screen),yield}prime(t,a){const{strip:n,work:o,canopy:s}=this,r=s.material.userData.skyClock.value;n.scissor.set(0,0,8,8),n.scissorTest=!0,o.target.scissor.set(0,this.tall-n.height,8,8),o.target.scissorTest=!0;try{this.advance(t,a,r,0);for(const{target:i}of[this.past,this.future])t.setRenderTarget(i),t.clear(!0,!1,!1)}finally{t.setRenderTarget(null),n.scissorTest=o.target.scissorTest=!1,this.restart()}}restart(){this.pages=this.index=this.previousTime=0}advance(t,a,n,o,s){const{work:r,canopy:i,strip:c}=this,l=i.material.userData.skyClock,u=r.eye;if(this.index===0){u.copy(a,!1);const g=(this.pages?this.strips*1.46-.5:2*this.strips-2)*this.interval,m=s?.(u,g)===!0;if(m&&!this.pages)u.quaternion.slerp(a.quaternion,.5),u.position.lerp(a.position,.5);else if(!m&&this.pages&&!this.following){this.turn.copy(this.previousView).invert().multiply(a.quaternion),this.turn.w<0&&this.turn.set(-this.turn.x,-this.turn.y,-this.turn.z,-this.turn.w);const x=2*Math.acos(Math.min(1,this.turn.w));x>1e-6&&x<1.25?(this.bearing.set(this.turn.x,this.turn.y,this.turn.z).normalize(),this.stride=this.stride>.48*x&&this.stride<2.1*x?.8*x+.2*this.stride:x,this.turn.setFromAxisAngle(this.bearing,Math.min(1.25,this.stride*1.66)),u.quaternion.multiply(this.turn),this.direction.set(0,0,o).applyQuaternion(u.quaternion),this.displacement.set(0,0,o).applyQuaternion(a.quaternion),u.position.add(this.direction.sub(this.displacement))):this.stride=0}else this.stride=0;this.following=m,this.previousView.copy(a.quaternion),u.updateMatrixWorld(),r.time=n+(this.strips*(this.pages?2:1)-1)*this.interval}const f=t.autoClear;this.save.copy(i.position);const h=this.fromBottom?this.index*c.height:this.tall-c.height*(this.index+1);try{l.value=r.time,i.position.copy(u.position),i.updateMatrixWorld(!0),c.viewport.set(0,-h,this.wide,this.tall);const g=u.projectionMatrix.elements,m=g[0],x=g[5],p=g[8],w=g[9];g[0]*=this.width/this.wide,g[8]*=this.width/this.wide,g[5]*=this.height/this.tall,g[9]*=this.height/this.tall;try{t.setRenderTarget(c),t.autoClear=!0;const M=i.material.userData.selectCloudStrip?.(u,c);try{t.render(i,u)}finally{M?.()}}finally{g[0]=m,g[5]=x,g[8]=p,g[9]=w}r.target.viewport.set(0,h,this.wide,c.height),t.setRenderTarget(r.target),t.autoClear=this.index===0,t.render(this.blit,this.screen)}finally{l.value=n,i.position.copy(this.save),i.updateMatrixWorld(!0),t.autoClear=f,t.setRenderTarget(null)}if(++this.index===this.strips){const g=this.past;this.past=this.future,this.future=r,this.work=g,this.pages=Math.min(this.pages+1,2),this.index=0}}draw(t,a,n,o,s,r){const{canopy:i,uniforms:c}=this,l=i.material.userData.skyClock.value,u=l-this.previousTime;(u>.15||u<0)&&(this.pages=0,this.index=0),u>0&&u<.05&&(this.interval+=.16*(u-this.interval)),this.previousTime=l,!this.pages&&!this.index&&(this.fromBottom=s),u!==0&&this.advance(t,a,l,n,r),a.updateMatrixWorld();const f=t.getScissorTest();let h=0,g=this.height;if(f){const D=t.getPixelRatio();t.getScissor(this.reveal),h=Math.max(0,Math.floor(this.reveal.y*D)),g=Math.min(g,Math.ceil((this.reveal.y+this.reveal.w)*D)+1)}const m=2*h/this.height-1,x=2*g/this.height-1;if(!this.pages&&!this.index)return o();const p=this.pages?2:2*this.index/this.strips,w=this.fromBottom?-1:1-p,M=this.fromBottom?p-1:1,v=c.inset.value;this.pages?c.rows.value.set(0,2):c.rows.value.set(.5+.5*w+v.y,.5+.5*M-v.y);const z=this.pages?this.future:this.work,y=this.pages<2?z:this.past,d=ke.clamp((l-y.time)/Math.max(.001,z.time-y.time),0,1);c.past.value=y.target.texture,c.future.value=z.target.texture,this.direction.subVectors(z.eye.position,y.eye.position);const S=this.direction.lengthSq(),b=this.displacement.subVectors(a.position,y.eye.position).dot(this.direction);c.fraction.value=S>1e-4?ke.lerp(d,ke.clamp(b/S,0,1),ke.smoothstep(S,1e-4,.16)):d;const k=lu(c.toPast.value,a,y.eye,this.width/this.wide,this.height/this.tall),C=lu(c.toFuture.value,a,z.eye,this.width/this.wide,this.height/this.tall),A=c.fraction.value,F=(A===1||gi(k,this.safe,m,w,x,M))&&(A===0||gi(C,this.safe,m,w,x,M));F&&c.fraction.value===1&&(c.past.value=c.future.value,k.copy(C),c.fraction.value=0);const P=!F&&!gi(k,v,m,w,x,M)&&!gi(C,v,m,w,x,M)&&ug(this.area,k,C,v,this.width,this.height,h,g,w,M),E=t.autoClear;try{if(this.image.material.depthWrite=this.image.material.depthTest=P,t.autoClear=!0,t.render(F?this.full:this.image,this.screen),t.autoClear=!1,P){i.traverse(hg);const D=this.area.z<this.width||this.area.w<g-h;D&&(f||t.getScissor(this.reveal),t.setScissor(this.area.multiplyScalar(1/t.getPixelRatio())),f||t.setScissorTest(!0));const T=i.material.userData.skyClock;this.pages||this.save.copy(i.position);try{this.pages||(this.fillEye.copy(a,!1),this.fillEye.position.copy(z.eye.position),T.value=z.time,i.position.copy(z.eye.position),i.updateMatrixWorld(!0)),t.render(i,this.pages?a:this.fillEye)}finally{this.pages||(T.value=l,i.position.copy(this.save),i.updateMatrixWorld(!0)),D&&(f||t.setScissorTest(!1),t.setScissor(this.reveal))}t.clearDepth()}i.visible=!1,o()}finally{P&&i.traverse(dg),i.visible=!0,t.autoClear=E}}dispose(){this.past.target.dispose(),this.future.target.dispose(),this.work.target.dispose(),this.strip.dispose(),this.geometry.dispose(),this.image.material.dispose(),this.full.material.dispose(),this.blit.material.dispose()}}function hg(e){e instanceof Ue&&(e.material.depthTest=!0)}function dg(e){e instanceof Ue&&(e.material.depthTest=!1)}const Ao=new WeakMap;function jf(e,t,a,n){let o=Ao.get(t);if(o&&(o.width!==a||o.height!==n)&&(o.dispose(),Ao.delete(t),o=void 0),!o){const s=Math.min(4,e.capabilities.maxSamples);o=new fg(a,n,t,s),Ao.set(t,o)}return o}function If(e){Ao.get(e)?.dispose(),Ao.delete(e)}function _f(e,t,a){return t*a>=12e5&&t*a<=12e6&&Math.max(t,a)*1.36<=e.capabilities.maxTextureSize}const hu=new WeakSet;function Q0(e){hu.has(e)||(hu.add(e),e.material.addEventListener("dispose",()=>If(e)))}function pg(e,t){const a=Ao.get(e);!a||Ao.has(t)||(Ao.delete(e),a.restart(),a.canopy=t,Q0(t),Ao.set(t,a))}function $f(e,t,a){const n=window.devicePixelRatio||1;if(a)return n;const o=window.matchMedia("(pointer: coarse)").matches?245e4:44e5;return Math.min(n,2.6,Math.sqrt(o/Math.max(1,e*t)))}function*mg(e,t,a,n=!1){const o=e.getSize(new At),s=$f(o.x,o.y,!n),r=Math.floor(o.x*s),i=Math.floor(o.y*s);_f(e,r,i)&&(Q0(a),yield*jf(e,a,r,i).warm(e,t))}function gg(e,t,a){t instanceof $i&&Ao.get(a)?.prime(e,t)}function vg(e,t,a,n,o,s){let r;const i=new At;Q0(t);function c(){r?.restart(),r=void 0}function l(){const u=a.background;a.background=null;try{o()}finally{a.background=u}}return{draw(u,f=!1){const{x:h,y:g}=e.getDrawingBufferSize(i);if(r??=Ao.get(t),r&&(h!==r.width||g!==r.height)&&(c(),If(t)),!t.children[0]?.visible||!_f(e,h,g))return o();r??=jf(e,t,h,g),r.draw(e,n,u,l,f,s)},dispose:c}}function du(e,t){const a=performance.now()+t;do{const n=e.next();if(n.done)return!0;if(n.value==="linking")return!1}while(performance.now()<a);return!1}function*o0(e,t){const a=e.info.programs?.length??0,n=t();n&&(yield*n);const o=e.info.programs?.slice(a)??[];if(!o.length)return;yield"linking";const s=e.getContext(),r=s.getExtension("KHR_parallel_shader_compile"),i=performance.now()+250;for(const c of o)if(c.program){for(;r&&performance.now()<i&&!s.getProgramParameter(c.program,r.COMPLETION_STATUS_KHR);)yield"linking";c.getUniforms(),c.getAttributes(),yield}}class yg{settings;entries=new Map;pending=new Map;preparing=new Map;previous;timer;frame;current(t){return this.settings===t}contextLost(){this.pause();for(const t of this.entries.keys())this.preparing.delete(t)}activate(t,a,n,o){if(this.pause(),this.settings!==t){const c=this.entries.get(a);this.entries.delete(a),this.dispose(),this.previous=c,this.settings=t}this.preparing.delete(a);const s=this.entries.get(a);if(s)return s;const r=this.pending.get(a),i=Bi(r?.stage??ru(t,a,n,new Sa,o));return this.previous?.skyCanopy&&i.skyCanopy?.material.userData.paintable&&!t.reducedMotion&&pg(this.previous.skyCanopy,i.skyCanopy),this.pending.delete(a),this.entries.set(a,i),i}*prepareLayer(t,a,n,o,s){const r=new Sa,i={scene:r,stage:ru(t,a,s,r)};this.pending.set(a,i);const c=yield*i.stage;this.pending.delete(a),this.entries.set(a,c),yield,yield*c.watch.prepare(),yield*o0(n,()=>{const u=n.shadowMap.enabled;n.shadowMap.enabled=c.shadows;try{n.compile(c.scene,o)}finally{n.shadowMap.enabled=u}}),(a==="stars"||a==="sky")&&(yield*s.upload(n));const l=c.skyCanopy;l&&l.material.userData.paintable&&!t.reducedMotion&&typeof window<"u"&&(yield*o0(n,()=>mg(n,o,l,a!=="stars")),yield,gg(n,o,l)),this.preparing.delete(a)}task(t,a,n,o,s){const r=this.preparing.get(a);if(r)return r;if(this.entries.has(a))return null;const i=this.prepareLayer(t,a,n,o,s);return this.preparing.set(a,i),i}select(t,a,n,o,s){if(this.settings!==t)return null;this.pause();const r=this.task(t,a,n,o,s);return r?()=>this.preparing.get(a)!==r||du(r,5):null}*prepareViews(t,a,n,o,s){yield*o0(a,()=>s.prepare(a));for(const r of["stars","sky","subsurface","surface"]){const i=this.task(t,r,a,n,o);i&&(yield*i)}}prepare(t,a,n,o){this.pause();const s=this.settings;if(!s||this.entries.size===4&&!this.preparing.size)return;const r=this.prepareViews(s,t,a,n,o),i=()=>{this.frame=void 0,!(document.hidden||t.getContext().isContextLost())&&(o.active||!du(r,s.live?1.5:3))&&(this.frame=requestAnimationFrame(i))};this.timer=window.setTimeout(()=>{this.timer=void 0,this.frame=requestAnimationFrame(i)},50)}pause(){this.timer!==void 0&&window.clearTimeout(this.timer),this.frame!==void 0&&cancelAnimationFrame(this.frame),this.timer=this.frame=void 0}presented(){this.previous?.dispose(),this.previous=void 0}dispose(){this.pause(),this.presented();for(const t of this.entries.values())t.dispose();this.entries.clear();for(const{scene:t}of this.pending.values())Lf(t);this.pending.clear(),this.preparing.clear(),this.settings=void 0}}function wg(e,t){const a=new yt;let n=!0;for(const o of t)if(o.parent===e){o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1;for(const s of o.children)!(s instanceof Ue)||!s.geometry.userData.fleetPart||o.userData.rotor===s||(s.updateMatrix(),s.matrixAutoUpdate=!1,s.matrix.equals(a)&&(s.matrixWorldAutoUpdate=!1,s.matrixWorld=o.matrixWorld))}return{begin(){e.matrixWorldAutoUpdate=!0,e.updateWorldMatrix(!0,!1),n=e.matrixWorld.equals(a),e.matrixWorldAutoUpdate=!1},publish(o){o.parent===e&&(o.matrix.compose(o.position,o.quaternion,o.scale),n?o.matrixWorld.copy(o.matrix):o.matrixWorld.multiplyMatrices(e.matrixWorld,o.matrix),o.matrixWorldNeedsUpdate=!0)}}}function xg(e){e.matrixWorldAutoUpdate=!0,e.updateMatrixWorld(),e.matrixWorldAutoUpdate=!1}function j0(e,t){return 1-Math.pow(1-e,t*60)}function Wf(e,t){let a,n;function o(){n!==void 0&&(clearTimeout(n),n=void 0)}function s(){o(),a?.dispose(),a=void 0}return{acquire(){return o(),a??=e()},idle(){a&&n===void 0&&(n=setTimeout(s,t))},dispose:s}}class pu{eye=new J;camera;halfWidth=0;halfHeight=0;x=0;y=0;tolerance=0;best=1/0;depth=1/0;hit=null;begin(t,a,n,o,s,r){this.camera=t,this.halfWidth=o*.5,this.halfHeight=s*.5,this.x=a-this.halfWidth,this.y=this.halfHeight-n,this.tolerance=r?22:10,this.hit=null,this.best=this.depth=1/0}consider(t,a,n,o=!1){const s=this.eye.copy(a).applyMatrix4(this.camera.matrixWorldInverse),r=-s.z;if(r<=this.camera.near||r>=this.camera.far||n<=0)return;const i=this.camera.projectionMatrix,c=n*i.elements[5]*this.halfHeight/r;s.applyMatrix4(i);const l=s.x*this.halfWidth-this.x,u=s.y*this.halfHeight-this.y,f=o?Math.min(c,this.tolerance*2):Math.max(c,this.tolerance),h=l*l+u*u;if(h>f*f)return;const g=o?4+h/(f*f):h<=c*c?h/(c*c):2+h/(f*f);g>this.best||g===this.best&&r>=this.depth||(this.best=g,this.depth=r,this.hit=t)}}function bg(e){const t=Math.min(.3,Math.max(.001,e*.34));return{minimum:t,near:Math.min(.025,t*.18)}}const Mg={penguin:"Penguin drills",seal:"Seal colony",seabird:"Seabird flight",shorebird:"Shorebird flight",dolphin:"Dolphin pod",whale:"Humpback pod",orca:"Orca pod",shark:"Sharks",turtle:"Sea turtles",manta:"Manta rays",fish:"Fish school",ray:"Rays"};function Bf(e,t){const a=new Map;return e.forEach((n,o)=>{const s=t(n),r=a.get(s);r?r.push(o):a.set(s,[o])}),a}function kg(e,t){const a=t?[...e,...mf(t)]:e,n=[],o=new Map;let s=a.length,r=0;for(const[i,c]of Bf(a,l=>l.groupId)){const{kind:l,medium:u}=a[c[0]],f=c.length;if(f>1){const h=l==="fish"?`${t?.fishLabel??"Fish"} school ${++r}`:l==="penguin"&&u!=="ice"?"Swimming penguins":l==="seal"&&u!=="ice"?"Swimming seals":Mg[l];n.push({index:s++,name:`${h} · ${f}`,kind:l,medium:u,groupId:i,group:!0,count:f})}for(const h of c){const g=l==="fish"?(f>1?t?.fishLabel:t?.solitaryLabel)??"Fish":l==="ray"?t?.rayLabel??"Ray":gp(l),m=(o.get(g)??0)+1;o.set(g,m);const x=e[h]?.restingPose?" · Resting":"",p=f>1||l==="fish"||l==="ray"?`${g} ${m}${x}`:g;n.push({index:h,name:p,kind:l,medium:u,groupId:i,group:!1,count:1})}}return n}function Sg(e,t){const a=e.find(o=>o.index===t)?.groupId,n=new Set(e.filter(o=>o.group&&o.kind==="fish").map(o=>o.groupId));return e.filter(o=>o.group||o.groupId===a||!n.has(o.groupId))}function zg(e,t=[]){const a=[...e,...t],n=[...Bf(a,i=>i.userData.groupId).values()].filter(i=>i.length>1),o=a.map(i=>({point:new J,radius:0,heading:0,animal:i,group:!1,count:1})),s=n.map(i=>({point:new J,radius:0,heading:0,group:!0,count:i.length,animal:a[i.find(c=>!a[c].userData.restingPose)??i[0]]}));function r(i){const c=o[i],{animal:l,point:u}=c,f=Xa[l.userData.kind];return u.set(f[4]*l.scale.x,0,0).applyQuaternion(l.quaternion).add(l.position),c.radius=f[3]*Math.abs(l.scale.x),c.heading=l.rotation.y,c}return{sample(i){if(!Number.isInteger(i)||i<0||i>=o.length+n.length)return null;if(i<o.length)return r(i);const c=i-o.length,l=n[c],u=s[c],f=u.point.set(0,0,0);for(let g=0;g<l.length;g++)f.add(r(l[g]).point);f.multiplyScalar(1/l.length);let h=0;for(let g=0;g<l.length;g++){const m=o[l[g]];h=Math.max(h,f.distanceTo(m.point)+m.radius)}return u.radius=h,u.heading=u.animal.rotation.y,u}}}function Ag(e,t,a,n=!1){const o=z2(e),s=new Map,r=new Map,i=new Map;for(const[c,l]of o){const u=a?.get(c),f=l.hostKey;if(n||u?.launch.hostKey===f){const h=n?t-l.duration:u.at,g=n?1:u.speed;s.set(c,{launch:l,at:h,speed:g}),r.set(f,Math.max(r.get(f)??t,h+4/g))}else i.set(f,(i.get(f)??0)+1)}for(const[c,l]of o){if(s.has(c))continue;const u=l.hostKey,f=Math.max(1,((i.get(u)-1)*4+l.duration)/13),h=r.get(u)??t;s.set(c,{launch:l,at:h,speed:f}),r.set(u,h+4/f)}return s}function J0(e,t){return t==="subsurface"?e.domain==="subsurface":t==="surface"||t==="air"?e.domain!=="subsurface":!1}function mu(e,t){e.position.fromArray(t.position);const a=e.rotation;(a.x!==t.bank||a.y!==t.heading||a.z!==t.pitch||a.order!=="YZX")&&a.set(t.bank,t.heading,t.pitch,"YZX"),e.scale.setScalar(t.visualScale),e.userData.baseY=t.position[1]}function Pg(e,t,a,n,o){const s=e.position.clone().sub(t).normalize(),r=new J().crossVectors(e.up,s).normalize(),i=new J().crossVectors(s,r).normalize(),c=new J,l=Math.tan(ke.degToRad(e.fov/2)),u=l*Math.max(.1,e.aspect);let f=e.position.distanceTo(t);for(const h of a.values()){if(!J0(h.target,o))continue;const g=In(h.target.type);if(g.handling==="fast-fixed-wing"||g.handling==="persistent-fixed-wing"){const p=Math.max(Math.hypot(h.from.position[0],h.from.position[2]),Math.hypot(h.target.position[0],h.target.position[2]))+h.target.clearanceRadius+1.1,w=Math.max(h.from.position[1],h.target.position[1]);for(const M of[-p,p])for(const v of[-p,p])c.set(M,w,v).sub(t),f=Math.max(f,c.dot(s)+Math.max(Math.abs(c.dot(r))/u,(Math.abs(c.dot(i))+h.target.clearanceRadius)/l))}const m=Math.max(0,h.startedAt+h.duration-n),x=m>0?Di(h):void 0;for(let p=0;p<=(m>0?16:0);p++){const w=x?x(n+m*p/16,!1):zn(h,n),M=h.target.clearanceRadius/h.target.visualScale*w.visualScale+1.1;c.fromArray(w.position).sub(t),f=Math.max(f,c.dot(s)+Math.max((Math.abs(c.dot(r))+M)/u,(Math.abs(c.dot(i))+M)/l))}}return f}function gu(e,t,a,n,o){const s=[...e.values()].filter(v=>v.target.domain===t),r=s[0].target.drill,i=t==="subsurface",c=t==="air",l=new J(0,i?-3.96:c?5.8:.51,0),u=r==="wheel"?.74:i?1.14:r==="wave"?1.02:1.33,f=i?1.42:r==="wheel"?.83:c?1.02:1.13,h=new Dn(1,f,u),g=new J().setFromSpherical(h),m=new J(g.z,0,-g.x).normalize(),x=new J().crossVectors(g,m),p=Math.tan(ke.degToRad(o/2)),w=p*Math.max(.1,n),M=new J;for(const v of s){const z=Math.max(0,v.startedAt+v.duration-a),y=Nh(t),d=v.target.clearanceRadius*1.06,S=d*(i?.32:.67),b=v.frozen?0:64,k=Di(v);for(let C=0;C<=b;C++){const A=k(a+C*(z+y)/64,!1);M.fromArray(A.position).sub(l);const F=(Math.abs(M.dot(m))+d)/(.89*w),P=(Math.abs(M.dot(x))+S)/(.71*p);h.radius=Math.max(h.radius,M.dot(g)+Math.max(F,P))}}return i&&(h.phi=Math.max(h.phi,Math.acos(Math.min(1,2.5/h.radius)))),{target:l,offset:h}}function a0(e,t,a,n){const o=e.domElement,s=Math.floor(t*n),r=Math.floor(a*n);s!==o.width&&r!==o.height&&s*o.height>2e6&&(o.height=1),e.setDrawingBufferSize(t,a,n),o.style.width=t+"px",o.style.height=a+"px"}const la=e=>e==="air"||e==="surface";function Nf(e,t,a=!1){const n=zi.indexOf(e)-zi.indexOf(t);if(!n||la(e)&&la(t))return null;const o=e==="subsurface"||t==="subsurface",s=a?o?.23:.18:.4+.055*Math.abs(n)+(o?.09:0);return{water:o,direction:Math.sign(n),seconds:s}}const Cg=`
  varying vec2 coord;
  uniform sampler2D previousFrame;
  uniform float progress, climb, throughWater, approach;
  void main(){
    float t=progress;
    // Start with visible travel on the very first refresh. The old
    // quadratic spent several high-refresh frames within the first pixel.
    float acceleration=t*(.24+t*(1.52-.76*t));
    vec2 uv=coord;
    float along=(uv.y-.5)*climb+.5;
    float ripple=0.;
    if(throughWater>.5){
      ripple=.014*sin(9.7*uv.x+4.*t)+.006*cos(21.*uv.x-5.*t)+.002*sin(43.*uv.x+9.*t);
    }
    float spread=mix(.56,.26,throughWater);
    float front=mix(1.+spread+.03,-spread-.03,t);
    float separation=along-front+ripple;
    float coverage=1.-smoothstep(-spread,spread,separation);
    // The display blend leaves zero coverage untouched. No fragment kill.
    float crossing=4.*coverage*(1.-coverage);
    // Elevation changes move the outgoing horizon down on the climb and up
    // on the descent. Limit sampling to the image before reaching its edge.
    float shift=acceleration*mix(.19,.34,throughWater);
    uv.y+=climb*shift;
    uv=.5+(uv-.5)*(1.-.045*acceleration);
    // A cold camera can take several frames to prepare. Continue the
    // initial push toward the arriving edge without sampling off the image.
    float push=approach*(1.-smoothstep(0.,.92,t));
    uv=vec2(.5,.5+.5*climb)+(uv-vec2(.5,.5+.5*climb))*(1.-push);
    if(throughWater>.5){
      float refraction=crossing*exp(-abs(separation)*13.);
      uv+=refraction*vec2(.005*sin(10.*coord.y+21.*coord.x+7.*t),ripple+.013*climb);
    }
    // No extra exposure, halo or colour correction over the star chart.
    vec3 colour=texture2D(previousFrame,clamp(uv,0.,1.)).rgb;
    if(throughWater>.5){
      colour=mix(colour,vec3(.47,.81,.86),.18*crossing);
    }
    gl_FragColor=vec4(colour,coverage);
  }
`;class Dg{mesh;camera=new Wi;screen=new Sa;size=new At;previousScissor=new Et;snapshot=Wf(()=>{const t=new h0(this.size.x,this.size.y);return t.minFilter=t.magFilter=ua,{image:t,checked:!1,dispose:()=>t.dispose()}},3e3);acquireSnapshot(){const t=this.snapshot.acquire(),{width:a,height:n}=t.image.image;return a===this.size.x&&n===this.size.y?t:(this.snapshot.dispose(),this.snapshot.acquire())}canCapture(t){const{x:a,y:n}=t.getDrawingBufferSize(this.size);return a>0&&n>0&&a<=t.capabilities.maxTextureSize&&n<=t.capabilities.maxTextureSize&&!t.getRenderTarget()&&!t.getContext().isContextLost()}copy(t){const a=this.acquireSnapshot(),n=t.getContext();try{return t.copyFramebufferToTexture(a.image),n.isContextLost()||!a.checked&&n.getError()!==n.NO_ERROR?null:(a.checked=!0,a.image)}catch{return null}}uniforms={previousFrame:{value:null},progress:{value:0},climb:{value:0},throughWater:{value:0},approach:{value:0}};start=0;duration=0;capturedAt=null;destination=null;constructor(){const t=new ft;t.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3)),this.mesh=new Ue(t,new ht({uniforms:this.uniforms,toneMapped:!1,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord; void main(){coord=.5+.5*position.xy; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Cg})),this.mesh.frustumCulled=!1,this.screen.add(this.mesh)}prepare(t){t.compile(this.screen,this.camera),!this.active&&this.canCapture(t)&&(!this.acquireSnapshot().checked&&!this.copy(t)?this.snapshot.dispose():this.snapshot.idle())}get active(){return!!this.uniforms.previousFrame.value}get startsAtBottom(){return this.active&&this.uniforms.climb.value<0}capture(t,a,n,o,s,r){const i=Nf(a,n,o);if(!i)return;const c=performance.now();if(!this.canCapture(t))return this.cancel();r();const l=this.copy(t);if(!l)return this.cancel();this.uniforms.previousFrame.value=l,this.uniforms.progress.value=0,this.uniforms.approach.value=0,this.uniforms.climb.value=i.direction,this.uniforms.throughWater.value=Number(i.water),this.destination=n,this.start=s,this.capturedAt=c,this.duration=i.seconds}arrive(t){this.capturedAt!==null&&(this.start-=Math.min(1/30,Math.max(0,t-this.capturedAt)/1e3),this.capturedAt=null)}push(t){this.active&&(this.uniforms.approach.value=Math.max(this.uniforms.approach.value,.066*(1-Math.exp(-t*2.8))))}approach(t,a,n,o){this.push(o),this.draw(t,a,n)}clip(t,a,n){if(a>=1||t.getRenderTarget()||t.getScissorTest())return!1;const{x:o,y:s}=t.getDrawingBufferSize(this.size),r=Math.min(s,Math.max(0,Math.ceil(a*s)+3)),i=t.getPixelRatio(),c=n?s-r:0;return t.getScissor(this.previousScissor),t.setScissor(0,c/i,(o+1)/i,(r+1)/i),t.setScissorTest(!0),!0}unclip(t){t.setScissorTest(!1),t.setScissor(this.previousScissor)}blend(t,a,n,o,s=!1){this.arrive(performance.now());const r=Math.max(0,(n-this.start)/this.duration),i=this.uniforms.throughWater.value,c=i?1.58:2.18,l=i?.008:.03,u=this.uniforms.climb.value>0;if(this.destination===a&&c*r<l-1e-4){this.draw(t,a,n);return}if((a==="stars"||s)&&this.destination===a&&this.clip(t,c*r-l,u))try{o()}finally{this.unclip(t)}else o();if(r<1&&this.clip(t,c*(1-r)-l,!u))try{this.draw(t,a,n)}finally{this.unclip(t)}else this.draw(t,a,n)}interrupt(t){if(!this.active||this.duration<=.11)return;const a=ke.clamp((t-this.start)/this.duration,0,1);this.duration=.11,this.start=t-a*this.duration}draw(t,a,n){if(!this.active)return;const o=Math.max(0,(n-this.start)/this.duration);if(this.destination!==a&&!(la(a)&&this.destination&&la(this.destination))){this.cancel();return}if(o>=1){this.detach(),this.snapshot.idle();return}this.uniforms.progress.value=o;const s=t.autoClear;t.autoClear=!1;try{t.render(this.screen,this.camera)}finally{t.autoClear=s}}detach(){this.uniforms.previousFrame.value=null,this.destination=null,this.capturedAt=null}cancel(){this.detach(),this.snapshot.dispose()}dispose(){this.cancel(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Ti=42;function Fg(e,t){const a=e&&t?e/t:1;return new $i(Ti,a,.1,450)}const n0=.3,s0=8,qa={subsurface:.46,surface:1,air:2.25,sky:4.2,stars:6.2},i0=[{lower:"subsurface",upper:"surface",inward:.61,outward:.72},{lower:"surface",upper:"air",inward:1.48,outward:1.85},{lower:"air",upper:"sky",inward:2.95,outward:3.4},{lower:"sky",upper:"stars",inward:4.8,outward:5.4}];function Ot(e,t){return{target:t.clone(),offset:new Dn().setFromVector3(e.clone().sub(t))}}function r0(e,t,a,n){const o=Math.min(1,Math.max(0,a)),s=ke.smootherstep(o,0,1),r=t.offset.theta-e.offset.theta,i=e.offset.radius,c=t.offset.radius,l=Math.min(i,c)>0?Math.max(i,c)/Math.min(i,c):1,u=ke.smoothstep(l,2,6),f=ke.lerp(i,c,s),h=u?ke.lerp(f,i*(c/i)**s,u):f;n.target.lerpVectors(e.target,t.target,u?(h-i)/(c-i):s),n.offset.set(h,ke.lerp(e.offset.phi,t.offset.phi,s),e.offset.theta+Math.atan2(Math.sin(r),Math.cos(r))*s)}function Tg(e,t,a,n){const o=t.target.clone(),s=t.offset.clone(),r=e.offset.theta-s.theta;if(s.theta+=ke.clamp(Math.atan2(Math.sin(r),Math.cos(r)),-.38,.38),s.radius*=n>0?.91:1.14,a==="subsurface")s.phi=Math.acos(ke.clamp((-1.26-o.y)/s.radius,-.8,.8)),o.y=Math.min(o.y,-1.26-s.radius*Math.cos(s.phi));else if(s.phi=ke.clamp(s.phi-.17*n,.08,3.07),a!=="stars"){const i=o.y+s.radius*Math.cos(s.phi);o.y+=Math.max(0,(a==="sky"?1.3:.56)-i)}return{target:o,offset:s}}function Rg(e,t,a,n){const o=e.domain==="subsurface",s=new J(...t);s.y+=o?.12:.28*e.visualScale;const r=(o?.56:n<.8?1.03:.64)*Math.max(.34,n)*Math.tan(ke.degToRad(Ti/2)),i=ke.clamp(e.clearanceRadius/r,o?4.6:4.25,38),c=o?Math.acos(Math.min(Math.cos(1.43),(-1.2-s.y)/i)):ke.degToRad(82);return{target:s,offset:new Dn(i,c,a+(o?.52:n<.8?1.22:.96))}}function Eg(e,t,a,n,o,s,r){const i=v=>v instanceof Node&&!!t.domElement?.contains(v);function c(v){if(v.ctrlKey||v.altKey||v.metaKey||!i(v.target))return;const z=v.deltaMode===WheelEvent.DOM_DELTA_LINE?16:v.deltaMode===WheelEvent.DOM_DELTA_PAGE?e.clientHeight:1;if(!v.shiftKey){if(!r||!v.deltaY)return;v.preventDefault(),v.stopPropagation(),r(v.deltaY*z);return}v.preventDefault(),v.stopPropagation();const y=a.wheelBurst,d=y&&v.timeStamp-y.time<210?y:{time:v.timeStamp,distance:0,stepped:!1},S=Math.abs(v.deltaY)>=Math.abs(v.deltaX)?v.deltaY:v.deltaX;d.distance+=S*z,d.time=v.timeStamp,a.wheelBurst=d,!d.stepped&&Math.abs(d.distance)>=44&&(d.stepped=!0,n(d.distance<0?-1:1))}let l=[],u=1,f=!1,h=0,g;function m(v){const z=Array.from(v.touches);u=o(),h=v.timeStamp,f=!1,l=z.length===2&&z.every(y=>i(y.target))?z.map(y=>({start:y,last:y})):[],l.length===2&&g===void 0&&(g=t.enableRotate,t.enableRotate=!1)}function x(v){if(l.length!==2||v.touches.length!==2)return;const[z,y]=l,d=Array.from(v.touches),S=d.find(A=>A.identifier===z.start.identifier),b=d.find(A=>A.identifier===y.start.identifier);if(!S||!b)return;const k=Math.hypot(z.start.clientX-y.start.clientX,z.start.clientY-y.start.clientY),C=Math.hypot(S.clientX-b.clientX,S.clientY-b.clientY);if(!(C<2||k<2)){if(!f){const A=S.clientY-z.start.clientY,F=b.clientY-y.start.clientY,P=S.clientX-z.start.clientX,E=b.clientX-y.start.clientX;if(A*F>=0&&Math.abs(A)+Math.abs(F)>1.5*(Math.abs(P)+Math.abs(E))){const D=Math.min(Math.hypot(P,A),Math.hypot(E,F))<3,T=Math.abs(z.start.clientY-y.start.clientY)>.65*k;if(!D||!T||v.timeStamp-h<100)return}if(Math.abs(C-k)<2)return;f=!0}s(u*k/C)}}function p(v){if(v.touches.length||w(),l.length!==2)return;for(const F of Array.from(v.changedTouches)){const P=l.find(({start:E})=>E.identifier===F.identifier);P&&(P.last=F)}if(v.touches.length)return;const[z,y]=l;l=[];const d=z.last.clientX-z.start.clientX,S=z.last.clientY-z.start.clientY,b=y.last.clientX-y.start.clientX,k=y.last.clientY-y.start.clientY,C=Math.hypot(z.start.clientX-y.start.clientX,z.start.clientY-y.start.clientY);if(Math.hypot(d-b,S-k)<=Math.max(18,C*.2)&&S*k>0&&Math.min(Math.abs(S),Math.abs(k))>=54&&Math.abs(d)<Math.abs(S)*.58&&Math.abs(b)<Math.abs(k)*.58)f&&s(u),n(S<0?-1:1);else if(C>=2){const F=Math.hypot(z.last.clientX-y.last.clientX,z.last.clientY-y.last.clientY);F>=2&&(f||Math.abs(F-C)>3)&&s(u*C/F)}}function w(){g!==void 0&&(t.enableRotate=g,g=void 0)}function M(){l=[],w()}return e.addEventListener("wheel",c,{capture:!0,passive:!1}),e.addEventListener("touchstart",m,{passive:!0}),e.addEventListener("touchmove",x,{passive:!0}),e.addEventListener("touchend",p,{passive:!0}),e.addEventListener("touchcancel",M),()=>{w(),e.removeEventListener("wheel",c,!0),e.removeEventListener("touchstart",m),e.removeEventListener("touchmove",x),e.removeEventListener("touchend",p),e.removeEventListener("touchcancel",M)}}function Lg(e){const{container:t,framingArea:a,fallback:n,camera:o,motion:s,memory:r,reduced:i}=e;let c=e.zoomLayer??e.layer;const l=c,u=So[l],f=r.views[l],h=[...s.keys()].join("|"),g=[...s.values()].map(({target:q})=>q),m=()=>g.filter(q=>J0(q,c)),x=q=>g.find(me=>me.domain===q&&me.key===f?.shipKey)??g.find(me=>me.domain===q),p=x("surface"),w=x("subsurface"),M=()=>c==="subsurface"&&w?w:p,v=Ot(new J(...u.camera),new J(...u.target)),z=r.last?.pose??f?.pose??v,y=new ud(o,e.activeCanvas??n);y.enablePan=!1,y.enableDamping=!i,y.dampingFactor=.18,y.rotateSpeed=.65,y.zoomSpeed=2,y.touches.TWO=null,y.minPolarAngle=u.minPolarAngle,y.maxPolarAngle=u.maxPolarAngle,y.minDistance=.3,y.maxDistance=1e3;let d=f?.manual??!1,S=f?.zoom??qa[l],b=null,k=l==="air",C="",A=!1;const F=o.near;let P=.032;function E(q,me=.094){A=q;const Ee=bg(me);P=Ee.minimum,y.minDistance=q?P:.3;const Oe=q?Ee.near:Math.min(F,Math.max(2e-4,y.getDistance()*.12));o.near!==Oe&&(o.near=Oe,o.updateProjectionMatrix())}let D=0,T=!1;const L=Ot(o.position,y.target),j=Ot(o.position,y.target);let _=null,N=0,O=!1,$=null,W=!1,V=1,G=25,Y=0,re;const te=Ot(o.position,y.target);let oe=0,le=0,R=-1,B=0;const H=Ot(o.position,y.target),ue=Ot(o.position,y.target);let ie=0;const Q=new J,be=new J,Fe=new J,de=new J;let Me=[];const se=e.skyTarget,we=se?.aboveHorizon?D0(se.azimuth,se.altitude):null;let ye;function Le(){y.domElement===n&&(ye=we?n.querySelectorAll(".fallback-sun")[0]:void 0,Me=Array.from(n.querySelectorAll("[data-unit-id]"),q=>({element:q,unit:s.get(q.dataset.unitId)?.target})),W&&Pe())}Le();function Pe(){o.updateMatrixWorld(),o.getWorldDirection(Q),Y=o.position.distanceTo(y.target);const q=Math.round(Y*10)/10,me={...Rd(Q.x,Q.y,Q.z),distance:q};if(e.onTelemetry(me),y.domElement===n){const Ee=t.clientWidth*.5,Oe=t.clientHeight*.5,Ne=Math.hypot(Q.x,Q.z),Ce=50+50*Q.y/(Ne*Math.tan(ke.degToRad(o.fov/2)));if(n.style.setProperty("--plot-horizon",`${ke.clamp(Ce,-100,100).toFixed(2)}%`),ye&&we){be.set(we.x,we.y,we.z).transformDirection(o.matrixWorldInverse);const at=-be.z;if(ye.hidden=at<.05,!ye.hidden){const xt=Number(ye.dataset.tangent)*(2*Oe)*o.projectionMatrix.elements[5]/at;be.applyMatrix4(o.projectionMatrix),ye.style.left=`${(1+be.x)*50}%`,ye.style.top=`${(1-be.y)*50}%`,ye.style.width=`${xt}px`}}for(const{element:at,unit:xt}of Me){if(!xt)continue;de.fromArray(xt.position),be.copy(de).project(o),Fe.set(Math.cos(xt.heading),0,-Math.sin(xt.heading)).add(de).project(o);const no=(Fe.x-be.x)*Ee,Lt=-(Fe.y-be.y)*Oe,nt=Math.atan2(Lt,no);at.style.left=`${(be.x+1)*50}%`,at.style.top=`${(1-be.y)*50}%`,at.style.visibility=be.z>=-1&&be.z<=1?"":"hidden";const jt=ke.clamp(Math.hypot(no,Lt)/20,.25,5);at.style.transform=`translate(-50%, -50%) rotate(${nt}rad) scale(${jt*xt.visualScale})`}}return me}function je(q){const me=So[c];if(y.minPolarAngle=Math.min(me.minPolarAngle,q.offset.phi),c==="subsurface"&&!A&&q.target.y<-1.2){const Ce=Math.acos(Math.min(1,(-1.2-q.target.y)/q.offset.radius));y.minPolarAngle=Math.max(y.minPolarAngle,Ce)}if(y.maxPolarAngle=Math.max(c==="sky"?3.095:me.maxPolarAngle,q.offset.phi),C.startsWith("inspect/seafloor/")&&(y.minPolarAngle=.12,y.maxPolarAngle=1.43),y.minDistance=Math.min(A?P:.3,q.offset.radius),!A){const Ce=Math.min(F,Math.max(2e-4,q.offset.radius*.12));o.near!==Ce&&(o.near=Ce,o.updateProjectionMatrix())}Y=q.offset.radius,y.target.copy(q.target);const{radius:Ee,phi:Oe,theta:Ne}=q.offset;o.position.setFromSphericalCoords(Ee,ke.clamp(Oe,y.minPolarAngle,y.maxPolarAngle),Ne).add(y.target),o.lookAt(y.target)}function We(){!N&&!i&&(N=O?-1:requestAnimationFrame(Z))}function Z(q){if(N=0,(_||b)&&($=null),_){_.time??=q-8;const me=Math.min(1,(q-_.time)/120),Ee=ke.lerp(_.from,_.to,1-(1-me)**3);me===1&&(_=null),Te(Ee),_&&We()}else if(b){b.time??=q,ie=q;const me=(q-b.time)/b.duration;r0(b.start,b.end,me,H),je(H),Pe(),me<1?We():(b=null,y.update())}else{const me=$===null?.016666666666666666:(q-$)/1e3;if($=q,me<=0)return We();y.dampingFactor=j0(.18,Math.min(.25,me));const Ee=y.update();y.dampingFactor=.18,Ee?We():$=null}}function ae(q,me,Ee){if(re=void 0,_=null,me&&!i){const Oe=Ot(o.position,y.target),Ne=Ee&&e.transferring?.()?Nf(Ee,c):null,Ce=Ne?Tg(Oe,q,c,Ne.direction):Oe;Ne&&je(Ce);const at=Ne?1e3*Ne.seconds+145:550;b={start:Ce,end:q,time:null,duration:at},We()}else b=null,je(q),y.update(),Pe(),e.onStillFrame()}function xe(q){const me=s.get(q.key),Ee=zn(me,e.elapsed(),i);return Rg(q,Ee.position,Ee.heading,V)}function ee(q){return ke.smoothstep(Math.log(q/G),Math.log(.7),Math.log(2.7))}function he(q){const me=e.skyTarget;if(!me?.aboveHorizon){const{camera:Ne,target:Ce}=So[q];return Ot(new J(...Ne),new J(...Ce))}const Ee=ke.clamp(me.altitude,q==="sky"?10:0,87),Oe=new Dn(15,Math.PI/2+ke.degToRad(Ee),-ke.degToRad(me.azimuth));return{offset:Oe,target:new J(0,1.3-15*Math.cos(Oe.phi),0)}}function fe(){const q=c,me=So[q],Ee=Ot(new J(...me.camera),new J(...me.target));if(e.trials&&q==="sky")return he(q);if(e.live&&q==="surface")return Ot(new J(0,12,Math.max(21,24/V)),new J(0,0,0));if(e.trials&&g[0]?.drill&&(q==="surface"||q==="subsurface"||q==="air")&&g.some(Ne=>Ne.domain===q))return gu(s,q,e.elapsed(),V,Ti);if(e.trials&&q==="surface"&&p){const Ne=xe(p);return Ne.offset.phi=ke.degToRad(V<.8?89.8:88.4),Ne.target.y+=Math.min(.62,Ne.offset.radius*.073),Ne}if(e.trials&&q==="air"){const Ne=g.find(Ce=>Ce.domain==="air");if(Ne){const Ce=xe(Ne);return Ce.offset.radius=Math.max(2.75,2.7/V),Ce.offset.phi=1.47,Ce.target.y+=.08,Ce}}if(q==="air"){const Ne=p?xe(p):Ot(new J(...So.surface.camera),new J(...So.surface.target)),Ce=G*2.25,at=ee(Ce)-ee(G);return Ne.target.y+=G*.09*at,Ne.offset.set(Ce,Ne.offset.phi-.66*at,r.last?.layer==="surface"?r.last.pose.offset.theta:Ne.offset.theta),K(Ne,!0)}const Oe=m().length;return q==="subsurface"&&Oe===1&&w?xe(w):q==="surface"&&Oe===1&&p?xe(p):K(Ee)}function K(q,me=!1){const Ee=c,Oe=So[Ee],Ne=m();if(!Ne.length)return q;const Ce=new Ln;for(const jt of Ne)Ce.expandByPoint(de.fromArray(jt.position));const at=me?q.target:Ce.getCenter(new J),xt=o.clone();xt.aspect=V;const no=me?q.offset.radius:Oe.minDistance,Lt=q.offset.clone(),nt=()=>(xt.position.setFromSpherical(Lt).setLength(no).add(at),Pg(xt,at,s,e.elapsed(),Ee));return Lt.radius=nt(),Ee==="subsurface"&&at.y+Lt.radius*Math.cos(Lt.phi)>-1.25&&(Lt.phi=Math.acos(ke.clamp((-1.55-at.y)/Lt.radius,-1,1)),Lt.radius=nt()),{target:at,offset:Lt}}function ce(){const q=t.clientWidth,me=t.clientHeight;if(!q||!me)return;const Ee=a.offsetLeft,Oe=a.offsetWidth||q;if(!(W&&q===oe&&me===le&&Ee===R&&Oe===B))if(oe=q,le=me,R=Ee,B=Oe,V=Oe/me,G=p?xe(p).offset.radius:25,o.aspect=q/me,X(),W)!d&&m().length?ae(fe(),!1):(Pe(),e.onStillFrame());else{W=!0,je(z);let Ne=f?.pose??v;(e.trials&&!(d&&f?.roster===h)||!d&&(!f||f.roster!==h))&&(Ne=fe());const Ce=r.last&&(r.last.layer!==l||r.last.pose!==Ne);ae(Ne,!!Ce,r.last?.layer)}}function ve(){$=null,e.onInterrupt?.(),T=!0,b=null,_=null,d=!0}function X(){if(!oe||!le)return;const q=1-ke.smoothstep(S,2.7,qa.sky),me=(oe/2-R-B/2)*q;me!==0?o.setViewOffset(oe,le,me,0,oe,le):o.clearViewOffset(),o.updateProjectionMatrix()}function ne(q){c!==q&&(k=!1,C="",c=q,e.onZoomLayer(q))}function pe(q){let me=c;if(S>q)for(const Ee of i0)me===Ee.lower&&S>=Ee.outward&&(me=Ee.upper);else for(let Ee=i0.length-1;Ee>=0;Ee--){const Oe=i0[Ee];me===Oe.upper&&S<=Oe.inward&&(me=Oe.lower)}ne(me)}function ge(q,me){if(w&&c==="subsurface"){const Qo=xe(w);return Qo.offset.radius*=q/qa.subsurface,Qo}const Ee=G*q,Oe=ee(Ee)-ee(G),Ne=me.offset.phi-.66*Oe,Ce=ke.smootherstep(Math.log(q),Math.log(2.25),Math.log(4.2)),at=ke.smootherstep(Math.log(q),Math.log(4.2),Math.log(6.2)),xt=w?0:1-ke.smoothstep(q,.46,.82),no=me.target.clone(),Lt=ke.lerp(ke.lerp(ke.lerp(Ne,1.48,xt),1.91,Ce),2.5,at),nt=me.target.y+G*.09*Oe+Ee*Math.cos(Ne);let jt=ke.lerp(nt,G*.95+5+1.8*q,Ce);return!w&&q<.82&&(jt=q<.62?ke.lerp(-3.75,-.35,ke.smoothstep(q,.39,.62)):ke.lerp(-.35,nt,ke.smoothstep(q,.62,.82))),no.y=jt-Ee*Math.cos(Lt),{target:no,offset:new Dn(Ee,Lt,me.offset.theta)}}function Ae(q,me){if(q=ke.clamp(q,n0,s0),Math.abs(S-q)<1e-7||me<=0)return;if(A){const xo=ke.clamp(me*q/S,P,Math.max(12,me));o.position.sub(y.target).setLength(xo).add(y.target),Y=xo,S=q;return}const Ee=p?xe(p):Ot(new J(...So.surface.camera),new J(...So.surface.target));if(!re){const xo=Ot(o.position,y.target);xo.offset.radius=me,re={pose:xo,level:S,routePose:ge(S,Ee)}}const Oe=re,Ne=Oe.routePose,Ce=S;S=q,pe(Ce);const at=ge(q,Ee),xt=!!w&&c==="subsurface",no=-1.2,nt=w&&Ne.target.y<no!==xt?0:xt?1:1-ke.smootherstep(Math.abs(Math.log2(q/Oe.level)),0,1),jt=at.offset.radius*(Oe.pose.offset.radius/Ne.offset.radius)**nt,Qo=ke.clamp(at.offset.phi+(Oe.pose.offset.phi-Ne.offset.phi)*nt,.08,3.06),Da=Oe.pose.target.y+Oe.pose.offset.radius*Math.cos(Oe.pose.offset.phi)-(Ne.target.y+Ne.offset.radius*Math.cos(Ne.offset.phi));if(te.offset.set(jt,Qo,Oe.pose.offset.theta),te.target.copy(at.target),te.target.x+=(Oe.pose.target.x-Ne.target.x)*nt,te.target.z+=(Oe.pose.target.z-Ne.target.z)*nt,xt){te.target.y+=(Oe.pose.target.y-Ne.target.y)*nt;const xo=Math.acos(ke.clamp((no-te.target.y)/jt,-1,1));te.offset.phi=Math.max(Qo,xo)}else te.target.y+=at.offset.radius*Math.cos(at.offset.phi)+Da*nt-jt*Math.cos(Qo);X(),je(te)}function Te(q){Ae(q,y.getDistance()),y.update(),Pe(),e.onStillFrame()}function Be(q){ve(),Te(q)}function Ye(q){const me=S,Ee=_?.to??me,Oe=ke.clamp(Ee*.95**(-.02*q),n0,s0);ve(),_={from:me,to:Oe,time:null},We()}function Ve(){const q=y.getDistance();if(!A&&c==="sky"&&o.position.y<1.3&&(y.target.y+=1.3-o.position.y,o.position.y=1.3),!b&&Y>0)if(Math.abs(q-Y)>1e-5){const me=ke.clamp(S*q/Y,n0,s0);if(Math.abs(me-S)>1e-7)Ae(me,Y);else{const Ee=Ot(o.position,y.target);Ee.offset.radius=Y,je(Ee)}}else re&&(Math.abs(y.getPolarAngle()-te.offset.phi)>1e-4||Math.abs(y.getAzimuthalAngle()-te.offset.theta)>1e-4)&&(re=void 0);Pe(),e.onStillFrame(),We()}function qe(){const q=M();if(!q||!W)return;if(e.trials&&q.drill&&(c==="surface"||c==="air"||c==="subsurface")){d=!1,S=qa[c],X(),ae(gu(s,c,e.elapsed(),V,Ti),!0),e.onKey("Framed all five performers.");return}d=!0;const me=q.domain==="subsurface"?"subsurface":"surface";S=qa[me],ne(me),X(),ae(xe(q),!0),e.onKey(`Focused on ${q.type.replaceAll("-"," ")}.`)}let Ie=null,Ke=null;function Ht(){Ie=null,Ke=null}function Co(q){const me=q.target;if(!M()||!q.isPrimary||q.button!==0||!(me instanceof Element)||!y.domElement?.contains(me)||me.closest(".wildlife-creature")){Ht();return}Ie=q}function yo(q){Ie?.pointerId===q.pointerId&&Math.hypot(q.clientX-Ie.clientX,q.clientY-Ie.clientY)>7&&Ht()}function wo(q){if(!Ie||Ie.pointerId!==q.pointerId)return;const me=Math.hypot(q.clientX-Ie.clientX,q.clientY-Ie.clientY);if(q.defaultPrevented||q.timeStamp-Ie.timeStamp>400||me>7){Ht();return}Ie=null,!A&&Ke&&Ke.pointerType===q.pointerType&&q.timeStamp-Ke.timeStamp<=350&&Math.hypot(Ke.clientX-q.clientX,Ke.clientY-q.clientY)<=22?(Ke=null,qe()):Ke=q}function ro(q){if(q.target!==t||q.ctrlKey||q.altKey||q.metaKey)return;if(A&&(q.key==="Escape"||q.key.toLowerCase()==="f")){q.preventDefault(),q.stopPropagation(),e.leaveSubject?.();return}if(M()&&q.key.toLowerCase()==="f"){q.preventDefault(),q.repeat||qe();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","_"].includes(q.key))return;q.preventDefault(),ve();const me=Ot(o.position,y.target),Ee=me.offset,Oe=q.key==="+"||q.key==="=",Ne=q.key==="-"||q.key==="_";Oe||Ne?Te(S*(Oe?1/1.13:1.13)):(q.key==="ArrowLeft"&&(Ee.theta-=.12),q.key==="ArrowRight"&&(Ee.theta+=.12),q.key==="ArrowUp"&&(Ee.phi-=.08),q.key==="ArrowDown"&&(Ee.phi+=.08),Ee.phi=ke.clamp(Ee.phi,y.minPolarAngle,y.maxPolarAngle),Ee.radius=ke.clamp(Ee.radius,y.minDistance,y.maxDistance),ae(me,!1));const Ce=Pe();e.onKey(`View ${Ce.heading} degrees ${Ce.direction}, elevation ${Ce.elevation} degrees, range ${Ce.distance.toFixed(1)}.`)}y.addEventListener("start",ve),y.addEventListener("change",Ve),t.addEventListener("keydown",ro),t.addEventListener("pointerdown",Co),t.addEventListener("pointermove",yo),t.addEventListener("pointerup",wo),t.addEventListener("pointercancel",Ht);const co=Eg(t,y,r,e.onLayerStep,()=>S,Be,i?void 0:Ye);function Zo(){if(!W)return;const q=Ot(o.position,y.target);A||(r.views[c]={pose:b?.end??q,zoom:S,roster:h,manual:d,shipKey:M()?.key}),r.last={layer:c,pose:q}}ce();const fa=new ResizeObserver(ce);return fa.observe(t),fa.observe(a),{connect(q){y.domElement!==q&&(y.disconnect(),y.connect(q),q===n?Le():Pe())},focus:qe,get automaticFlight(){return k},openingSightline(){const{target:q,offset:me}=fe();return{eye:new J().setFromSpherical(me).add(q),target:q}},switchAboveWater(q){if(!W||!la(q)||!la(c))return!1;Zo();const me=r.views[q];return c=q,k=q==="air",C="",E(!1),d=!!(me?.manual&&me.roster===h),S=d&&me?me.zoom:qa[q],X(),ae(d&&me?me.pose:fe(),!0),!0},trackAircraft(){k=!0},reframe(){C=""},recenter(){C="",E(!1),k=c==="air",d=!1,S=qa[c],X(),ae(fe(),!0)},follow(q,me,Ee,Oe,Ne,Ce){if(W){if(q!==C&&(C=q,E(q.startsWith("inspect/"),Ee),A&&(S=1),T=!1,L.target.copy(y.target),L.offset.setFromVector3(o.position.clone().sub(y.target)),D=Ce,b=null,_=null,re=void 0),T){b||(o.position.sub(y.target).add(me),y.target.copy(me));return}j.target.copy(me),j.offset.set(Ee/Math.min(1,Math.max(.34,V)),Oe,Ne),r0(L,j,i?1:(Ce-D)/.72,H),je(H),Pe()}},findBody(){ae(he(c),!0)},findAurora(){ae(Ot(new J(...So.sky.camera),new J(...So.sky.target)),!0)},track(q,me,Ee=1.32){if(!(!W||b&&!me))if(C&&(C="",E(!1),S=1),me){b=null;const Oe=q.clone();je({target:Oe,offset:new Dn(me/Math.min(1,Math.max(.34,V)),Ee,.82)}),Pe()}else o.position.sub(y.target).add(q),y.target.copy(q)},refreshFallback:Le,get orbitRadius(){return y.getDistance()},useRenderClock(q){O!==q&&(O=q,$=null,N&&(N>0&&cancelAnimationFrame(N),N=0,We()))},forecastSky(q,me){return!b||b.time===null?!1:(r0(b.start,b.end,(ie-b.time+me*1e3)/b.duration,ue),q.position.setFromSpherical(ue.offset).add(ue.target),q.lookAt(ue.target),!0)},beforeDisplayFrame(q){N===-1&&Z(q)},dispose(){Zo(),N>0&&cancelAnimationFrame(N),N=0,fa.disconnect(),co(),t.removeEventListener("keydown",ro),t.removeEventListener("pointerdown",Co),t.removeEventListener("pointermove",yo),t.removeEventListener("pointerup",wo),t.removeEventListener("pointercancel",Ht),y.removeEventListener("change",Ve),y.removeEventListener("start",ve),y.dispose(),n.style.removeProperty("--plot-horizon")}}}function c0({phaseAngle:e,southernHemisphere:t,size:a}){const n=`moon-lit-${ze.useId().replaceAll(":","")}`,o=_m(e,t),s=(e%360+360)%360,r=s>0&&s<180;return U.jsxs("svg",{className:`${a==="detail"?"phase-swatch":"low-poly-swatch"} moon-phase-swatch ${r?"waxing":"waning"}`,viewBox:"-1.08 -1.08 2.16 2.16","aria-hidden":"true",focusable:"false","data-dark-side":"transparent",children:[U.jsx("defs",{children:U.jsx("clipPath",{id:n,children:U.jsx("path",{d:o})})}),U.jsxs("g",{clipPath:`url(#${n})`,children:[U.jsx("rect",{x:"-1.08",y:"-1.08",width:"2.16",height:"2.16",className:"moon-phase-base"}),U.jsx("path",{d:"M-1.05 -.2 L-.08 -1.08 L.12 .08 L-.72 .62 Z",className:"moon-phase-facet cool"}),U.jsx("path",{d:"M-.08 -1.08 L1.08 -.46 L.12 .08 Z",className:"moon-phase-facet bright"}),U.jsx("path",{d:"M.12 .08 L1.08 -.46 L.8 1.08 L-.18 .76 Z",className:"moon-phase-facet pearl"})]})]})}function jg({celestial:e,bodyKind:t,time:a,scenarioDate:n,viewHeading:o,currentPhaseContentActive:s,opticalAppearance:r,open:i,onOpenChange:c}){const l=e[t],u=t==="moon"?"Moon":"Sun",f=(l.azimuth-o+540)%360-180,h=Math.round(Math.abs(f)),g=h<=3?"ON CURRENT BEARING":`TURN ${f>0?"RIGHT":"LEFT"} ${h}°`,m=a==="dawn"?"06:00":a==="day"?"13:00":a==="dusk"?"18:00":"23:00",x=`${Math.abs(e.observer.latitude)}°${e.observer.latitude<0?"S":"N"}, ${Math.abs(e.observer.longitude)}°${e.observer.longitude<0?"W":"E"}`,p=t==="moon"?`; ${Math.round(e.moon.illumination*100)} percent illuminated`:"",w=`${u} altitude ${Math.round(l.altitude)} degrees; azimuth ${Math.round(l.azimuth)} degrees ${Gl(l.azimuth)}; ${l.aboveHorizon?"above":"below"} the horizon${p}. ${r}. ${n} at ${m} local time. Observer ${x}.${l.aboveHorizon?"":` ${g}.`}`;return U.jsxs(U.Fragment,{children:[U.jsx("span",{id:"sky-model-note",className:"visually-hidden",children:w}),U.jsxs("div",{id:"plot-celestial",className:"sky-readout","data-expanded":i?"true":"false","data-current-phase":s?"true":"false",role:"group","aria-label":`${u} position recap`,children:[U.jsxs("button",{className:"sky-readout-toggle",type:"button","aria-expanded":i,"aria-controls":i?"sky-readout-details":void 0,"aria-label":`${i?"Close":"Show"} ${u} position recap`,onClick:()=>c(!i),children:[t==="moon"?U.jsx(c0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"compact"}):U.jsx("i",{className:"low-poly-swatch sun","aria-hidden":"true"}),U.jsxs("span",{className:"sky-readout-label-long",children:[u.toUpperCase()," ",l.aboveHorizon?"POSITION":"BELOW"]}),U.jsx("span",{className:"sky-readout-label-short",children:"SKY DATA"}),U.jsx("b",{"aria-hidden":"true",children:i?"−":"+"})]}),i&&U.jsxs("div",{id:"sky-readout-details",className:"sky-readout-details",children:[U.jsxs("div",{className:"sky-mini","aria-hidden":"true",children:[U.jsx("span",{children:"N"}),U.jsx("span",{children:"E"}),U.jsx("span",{children:"S"}),U.jsx("span",{children:"W"}),U.jsx("span",{children:"N"}),U.jsx("i",{}),U.jsx("b",{className:`${l.aboveHorizon?"":"below"}${e.observer.latitude<0?" southern":""}`,style:{left:`${l.azimuth/360*100}%`,bottom:`${Math.max(3,Math.min(91,l.altitude/90*88+3))}%`},children:t==="moon"?U.jsx(c0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"compact"}):U.jsx("i",{className:"low-poly-swatch sun"})})]}),t==="moon"&&U.jsx(c0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"detail"}),U.jsxs("div",{className:"sky-readout-copy",children:[U.jsx("strong",{children:t==="moon"?e.moon.phaseName:u}),U.jsxs("span",{children:[u," altitude ",Math.round(l.altitude),"° · azimuth ",Math.round(l.azimuth),"° ",Gl(l.azimuth)," · ",l.aboveHorizon?"above":"below"," horizon",t==="moon"?` · ${Math.round(e.moon.illumination*100)}% lit`:""]}),U.jsx("span",{children:r}),!l.aboveHorizon&&U.jsxs("span",{className:"sky-direction",children:[U.jsx("b",{"aria-hidden":"true",style:{transform:`rotate(${f}deg)`},children:"↑"}),g]}),U.jsxs("small",{children:[n," · ",m," local time · observer ",x]})]})]})]})]})}const Ig=`
  varying vec2 frameUV;
  void main(){
    frameUV = position.xy * .5 + .5;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,Of=`
  varying vec2 frameUV;
  uniform sampler2D zMap;
  uniform vec2 lens;
  // Perspective depth varies linearly in reciprocal distance. The two
  // coefficients turn it directly into signed defocus in focus-band units.
  float defocus(vec2 p) {
    return lens.x + texture2D(zMap, p).x * lens.y;
  }
`,_g=Of+`
  uniform sampler2D source;
  uniform vec2 strideUV;
  uniform bool secondPass;
  void main(){
    float side = sign(defocus(frameUV));
    vec3 colorSum = vec3(0.);
    float divisor = 0., glow = 0., spread = 0.;
    for(int i=-6; i<=6; ++i){
      float x = float(i);
      vec2 uv = frameUV + x*strideUV;
      vec4 pixel = texture2D(source,uv);
      float k = exp(-.066*x*x);
      float w = k * (i == 0 ? 1. : smoothstep(.55, 2.25, side * defocus(uv)));
      colorSum += w * pixel.rgb;
      divisor += w;
      float luma = dot(pixel.rgb,vec3(.2126,.7152,.0722));
      float peak = max(max(pixel.r,pixel.g),pixel.b);
      float light = smoothstep(.50, .97, mix(luma,peak,.32));
      glow += k * (secondPass ? pixel.a : light);
      spread += k;
    }
    gl_FragColor = vec4(colorSum / divisor, glow / spread);
  }
`,$g=Of+`
  uniform sampler2D sharp;
  uniform float strength;
  uniform sampler2D diffuseLight;
  void main(){
    vec4 original = texture2D(sharp, frameUV);
    vec4 soft = texture2D(diffuseLight, frameUV);
    float blur = strength * smoothstep(1.08, 5.0, abs(defocus(frameUV)));
    vec3 color = mix(original.rgb, soft.rgb * vec3(1.018,1.,.978), blur);
    color += strength*vec3(.134,.087,.049)*soft.a*(1.-color);
    gl_FragColor=vec4(color,original.a);
    #include <colorspace_fragment>
  }
`;class Wg{constructor(t){this.renderer=t;const a=t.getContext(),n=Math.min(4,t.capabilities.maxSamples),s=a.getInternalformatParameter(a.RENDERBUFFER,a.SRGB8_ALPHA8,a.SAMPLES)?.includes(n)?q0:Uu;this.frame=new Cn(1,1,{colorSpace:s,samples:n,depthTexture:new d0(1,1,Vu)}),this.horizontal=new Cn(1,1,{colorSpace:s,depthBuffer:!1}),this.vertical=new Cn(1,1,{colorSpace:s,depthBuffer:!1}),this.passes=[this.frame,this.horizontal,this.vertical];const r={vertexShader:Ig,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:p0},i={lens:{value:this.lens},zMap:{value:this.frame.depthTexture}};this.blur=new ht({...r,fragmentShader:_g,uniforms:{...i,source:{value:this.frame.texture},strideUV:{value:this.stride},secondPass:{value:!1}}}),this.composite=new ht({...r,fragmentShader:$g,uniforms:{...i,strength:{value:1},sharp:{value:this.frame.texture},diffuseLight:{value:this.vertical.texture}}});const c=new ft;c.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Ue(c,this.blur),this.quad.frustumCulled=!1,this.screen.add(this.quad)}renderer;frame;horizontal;vertical;passes;size=new At;lens=new At;stride=new At;blur;composite;screen=new Sa;camera=new Wi;quad;failed=!1;render(t,a,n,o){const s=this.renderer,{x:r,y:i}=s.getDrawingBufferSize(this.size);if(this.failed||s.getRenderTarget()||!(r&&i&&n>a.near&&o>0)){s.render(t,a);return}const c=this.frame.width!==r||this.frame.height!==i;this.frame.setSize(r,i),this.horizontal.setSize(Math.ceil(r/2),Math.ceil(i/2)),this.vertical.setSize(this.horizontal.width,this.horizontal.height);const l=n/o;this.composite.uniforms.strength.value=1-ke.smoothstep(l,12,21.5),this.lens.set(l*(1-n/a.near),l*n*(1/a.near-1/a.far));const u=ke.clamp(Math.min(r,i)*.00265,1.25,3.35),f=s.autoClear,h=s.getContext();try{s.autoClear=!0;for(const g of this.passes){if(s.setRenderTarget(g),c&&h.checkFramebufferStatus(h.FRAMEBUFFER)!==h.FRAMEBUFFER_COMPLETE){this.failed=!0;break}if(g===this.frame)s.render(t,a);else{const m=g===this.vertical;this.stride.set(m?0:u/r,m?u/i:0),this.blur.uniforms.secondPass.value=m,this.blur.uniforms.source.value=m?this.horizontal.texture:this.frame.texture,this.quad.material=this.blur,s.render(this.screen,this.camera)}}}finally{s.setRenderTarget(null),s.autoClear=f}this.failed?s.render(t,a):(this.quad.material=this.composite,s.render(this.screen,this.camera))}dispose(){this.frame.dispose(),this.horizontal.dispose(),this.vertical.dispose(),this.quad.geometry.dispose(),this.blur.dispose(),this.composite.dispose()}}const Bg=`
  varying vec2 vUv;
  void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,qf=`
  float viewDepth(float d, vec2 nearFar) {
    return nearFar.x * nearFar.y / (nearFar.y - d * (nearFar.y - nearFar.x));
  }
  bool blocked(float source, float destination, vec2 nearFar) {
    float z = viewDepth(source, nearFar);
    return z > viewDepth(destination, nearFar) + max(0.0001, z * 0.00001);
  }
`,Ng=`
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  flat varying vec3 vTile;
  uniform vec2 uNearFar;
  ${qf}
`,Og=`
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      float transmission = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
    #else
      float transmission = 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
    #endif
    gl_FragColor.rgb *= transmission;
  #endif
`,qg=`
  vec2 fullUv = (vTile.xy + gl_FragCoord.xy) / uFullSize;
  if (any(lessThan(fullUv, vec2(0.0))) || any(greaterThan(fullUv, vec2(1.0)))) discard;
  if (blocked(gl_FragCoord.z, texture2D(uSceneDepth, fullUv).r, uNearFar)) discard;
  // RGB with zero coverage is zero BEFORE convolution. Preserve native hues.
  gl_FragColor.a *= vTile.z;
  gl_FragColor.rgb *= gl_FragColor.a;
`,ns=128,Uf=`
  flat varying vec4 uSourceBounds;
  flat varying vec4 uSlopes;
  flat varying vec2 uCaptureRect;
  flat varying float uReference;
  flat varying vec3 uRadius, uMip, uUnit, uWide;
  flat varying float uGain;
  flat varying float uSourceNear;
  flat varying vec4 uClamp;
`,Ri=Xo.flatMap((e,t)=>t===0||e.y!==Xo[t-1].y?[t]:[]),I0=Math.max(...Xo.map(e=>Math.max(Math.abs(e.x),Math.abs(e.y)))),zt=Ri.length,za=1/(Xo[Ri[1]].y-Xo[0].y),Ya=-Xo[0].y*za,Ug=`
  attribute vec4 tileBounds;
  attribute vec4 tileData;
  attribute vec4 tileSlopes;
  attribute vec3 tileLight;
  uniform vec2 uSourceSize;
  uniform vec3 uSigmaRatios;
  uniform vec2 uFullSize;
  ${Uf}
  void main() {
    uSourceBounds = tileBounds;
    uSlopes=tileSlopes;
    uCaptureRect = tileData.xy;
    // The three radii, sparse levels, and valid texture rectangle
    // belong to the emitter. Their values are constant over this tile.
    uReference = tileLight.x;
    uRadius = uReference * uSigmaRatios;
    uUnit = ${za}. / max(uRadius,vec3(.001));
    uMip = max(ceil(log2((${2*I0}.*uRadius+1.02)/5.)),vec3(0.));
    // Spend extra occupancy reads only if they halve the cell size.
    // Nine cell widths plus both partial ends fit in five pairs.
    vec3 fine = max(ceil(log2((${2*I0}.*uRadius+1.02)/9.)),vec3(0.));
    uWide = uMip - fine;
    uMip = fine;
    float last=min(tileData.w,log2(min(uSourceSize.x,uSourceSize.y)));
    uMip = mix(vec3(-1.),uMip,lessThanEqual(uMip,vec3(last)));
    uClamp = (tileBounds-tileData.xyxy)/uSourceSize.xyxy;
    uGain = tileLight.y;
    uSourceNear = tileLight.z;
    vec2 low = floor(tileBounds.xy - tileData.z);
    vec2 high = ceil(tileBounds.zw + tileData.z);
    vec2 pixel = mix(low, high, position.xy);
    gl_Position = vec4(pixel * (2.0 / uFullSize) - 1.0, 0.0, 1.0);
  }
`,Za=4;function Vg(e){let t="",a=`
      vec4 xx=clamp(centerUv.x+uTapX[k]*sigma.x,uvMin.x,uvMax.x);
      float yy=clamp(centerUv.y+uTapY[k]*sigma.y,uvMin.y,uvMax.y);
      vec4 ww=uTapW[k]*uWeights[scaleIndex];`;for(let n=0;n<Za;n++)a+=`
      vec2 uv${n}=vec2(xx[${n}],yy);
      vec4 src${n}=textureLod(uEmission,uv${n},0.);`,e&&(a+=`
      float z${n}=textureLod(uSourceDepth,uv${n},0.).r;`),t+=`
      {
        bool lit=src${n}.a>0. ${e?`&& !blocked(z${n},destinationDepth,uNearFar)`:""};
        spread+=lit?src${n}.rgb*ww[${n}]:vec3(0.);
      }`;return a+t}const Ei=[],Qa=[];Ri.forEach((e,t)=>{Ei.push(Qa.length/Za);const n=(Ri[t+1]??Xo.length)-e,o=Math.ceil(n/Za);for(let s=0;s<o;s++){const r=e+Math.round(n*s/o),i=e+Math.round(n*(s+1)/o);for(let c=r;c<r+Za;c++)Qa.push(c<i?Xo[c]:{...Xo[i-1],weight:0})}});const Vf=Qa.length,Pn=Vf/Za,vu=Ei.map(e=>(1<<e)-1).concat(2**Pn-1);function yu(e){return`
      // Walk only groups that survive all support tests. Isolating the
      // lowest bit produces an exact power of two. The float exponent
      // gives its index in GLSL ES 3.00 without a search or logarithm.
      for(int hits=columns;hits!=0;hits&=hits-1){
        int k=(floatBitsToInt(float(hits & -hits))>>23)-127;
        ${Vg(e)}
      }`}const Li=Math.max(...Xo.map(e=>(Math.abs(e.x)+Math.abs(e.y))*za)),zo=2*Li+1;function ba(e,t){const a=e===0?zt:zo,n=e===0?Ya:Li;return Array.from({length:a+1},(o,s)=>{let r=0;for(let i=0;i<Vf;i++){const c=Qa[i],l=(c.x+e*c.y)*za+n;(t?l>=s:l<s)&&(r|=1<<Math.floor(i/Za))}return r})}const Gg=Float32Array.from(Qa,e=>e.x),Yg=Float32Array.from({length:Pn},(e,t)=>Qa[t*Za].y),Hg=Float32Array.from(Qa,e=>e.weight);function wu(e){const t=Array.from({length:e},(i,c)=>c),a=i=>i===0?"a":"a+"+2*i+".*stepUv",n=t.map(i=>t.map(c=>`textureLod(uEmission,vec2((${a(c)}).x,(${a(i)}).y),level).a`)),o=e-1;function s(i,c,l,u){return t.map(f=>{const h=f>0?`${c}[lower${u}[${f-1}]]`:"",g=f<o?`${l}[upper${u}[${f}]]`:"";return`int ${i}${f}=${[h,g].filter(Boolean).join("&")};`}).join(`
    `)}const r=t.slice(0,-1).map(i=>2*i+".").join(",");return`
    vec${o} offsets=vec${o}(${r})*cell;
    vec${o} xs=seam.x+offsets,ys=seam.y+offsets;
    ivec${o} lowerX=ivec${o}(clamp(ceil((xs-.51)*unit)+${Ya}.,0.,${zt}.));
    ivec${o} upperX=ivec${o}(clamp(floor((xs+.51)*unit)+${Ya+1}.,0.,${zt}.));
    ivec${o} lowerY=ivec${o}(clamp(ceil((ys-.51)*unit)+${Ya}.,0.,${zt}.));
    ivec${o} upperY=ivec${o}(clamp(floor((ys+.51)*unit)+${Ya+1}.,0.,${zt}.));
    ${s("x","left","right","X")}
    ${s("y","above","below","Y")}
    groups=${n.map((i,c)=>`(y${c} & (${i.map((l,u)=>`(x${u} & -int(${l}>0.))`).join("|")}))`).join(`
           |`)};
  `}const Xg=`
  precision highp float;
  uniform sampler2D uEmission;
  uniform sampler2D uSourceDepth;
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  uniform vec2 uSourceSize;
  uniform vec2 uNearFar;
  ${Uf}
  uniform vec3 uSigmaRatios;
  uniform vec3 uWeights;
  uniform vec4 uTapX[${Pn}];
  uniform float uTapY[${Pn}];
  uniform vec4 uTapW[${Pn}];
  ${qf}
  vec4 sourceAt(vec2 uv) {
    // The padded source bounds are wholly inside the capture crop, so the
    // following test also rejects every sample outside its valid viewport.
    // These bounds enclose every source part with a two-pixel raster/filter
    // margin. Outside them the capture is exactly clear; avoid a texture read
    // for each of the 327 taps as the projected halo grows during close zoom.
    vec2 sourcePixel = uCaptureRect.xy + uv * uSourceSize;
    if (any(lessThan(sourcePixel, uSourceBounds.xy)) ||
        any(greaterThan(sourcePixel, uSourceBounds.zw))) return vec4(0.0);
    return textureLod(uEmission, uv, 0.);
  }

  // A bilinear read at the shared corner of four cells covers the whole
  // 2x2 block. Nine reads cover 6x6 cells, 25 cover 10x10. One cell
  // of slack accounts for the starting position inside the first cell.
  // This mask can only skip empty regions. All visible light is accumulated
  // from the original level-zero color and depth textures, in tap order.
  bool emptyFootprint(float reach,float level,float unit,float wide,out int groups) {
    groups=-1;
    // Include both bilinear half-texels plus a guard against coordinate
    // rounding. All atlas dimensions and cell widths are powers of two.
    if (level < 0.) return false;
    float cell = float(1 << int(level));
    vec2 lo = gl_FragCoord.xy - uCaptureRect - reach - 0.51;
    vec2 corner = (floor(lo/cell)+1.0)*cell;
    vec2 a = corner/uSourceSize, stepUv=cell/uSourceSize;
    const int left[${zt+1}] = int[${zt+1}](${ba(0,!0).join(",")});
    const int right[${zt+1}] = int[${zt+1}](${ba(0,!1).join(",")});
    // Horizontal groups cannot cross a row boundary. The sentinels
    // at either end handle cuts outside the disk.
    const int below[${zt+1}] = int[${zt+1}](${vu.join(",")});
    const int above[${zt+1}] = int[${zt+1}](${Ei.map(e=>-1<<e).concat(0).join(",")});
    vec2 seam=corner+cell-(gl_FragCoord.xy-uCaptureRect);
    if(wide>0.) {
      ${wu(5)}
    } else {
      ${wu(3)}
    }
    return groups==0;
  }
  void main() {
    vec2 fullUv = gl_FragCoord.xy / uFullSize;
    vec2 centerUv = (gl_FragCoord.xy - uCaptureRect.xy) / uSourceSize;
    float destinationDepth = texture2D(uSceneDepth, fullUv).r;
    float coverage = sourceAt(centerUv).a;
    // The final composite discards every halo contribution at an opaque core.
    // Preserve that mask but do not evaluate 327 samples that cannot be shown.
    // If even the nearest conservative source bound lies behind this scene
    // pixel, every tap would fail the unchanged depth test. A generous margin
    // accounts for projected-depth storage and floating-point interpolation.
    float nearestSource = max(uNearFar.x, uSourceNear - max(0.001, uSourceNear * 0.0001));
    bool entirelyBlocked = nearestSource > viewDepth(destinationDepth, uNearFar)
      + max(0.0001, nearestSource * 0.00001);
    if (coverage >= 1.0 || entirelyBlocked) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, coverage);
      return;
    }
    // Every captured mesh is inside its own two-pixel clear border.
    // A clamped lookup on that border has zero coverage, including both
    // bilinear neighbours. Avoid recomputing four projected comparisons
    // and a pixel-space transform for every individual tap.
    vec2 uvMin=uClamp.xy,uvMax=uClamp.zw;
    vec3 spread = vec3(0.0);
    vec2 boundsDistance = max(max(uSourceBounds.xy - gl_FragCoord.xy,
      gl_FragCoord.xy - uSourceBounds.zw), vec2(0.0));
    float boundsDistanceSquared = dot(boundsDistance, boundsDistance);
    vec2 diag=gl_FragCoord.xx+gl_FragCoord.yy*vec2(1.,-1.);
    vec2 gaps=max(uSlopes.xy-diag,diag-uSlopes.zw);
    float diagDistance=max(gaps.x,gaps.y);
    for (int scaleIndex = 0; scaleIndex < 3; scaleIndex++) {
      float radius = uRadius[scaleIndex];
      // A conservative projected source rectangle plus the exact finite
      // kernel support. The two-pixel source margin includes raster/filter edges.
      float support = 3.0 * radius;
      // The kernel support is radial, including near the rectangle corners.
      // Do not run its samples where even the closest source bound is farther
      // away than that support. The kernel itself and its weights are unchanged.
      // The two diagonal axes are unnormalized. Round sqrt(2) up.
      if (boundsDistanceSquared > support * support || diagDistance>1.41422*support+.5) continue;
      float reach = ${I0.toFixed(1)} * radius;
      int groups;
      if (max(boundsDistance.x, boundsDistance.y) > reach + 0.5 || emptyFootprint(reach,uMip[scaleIndex],uUnit[scaleIndex],uWide[scaleIndex],groups)) continue;
      vec2 sigma = radius / uSourceSize;
      // Reject whole rows that cannot hit this subject, before reading
      // any of their color/depth texels. The extra half pixel covers
      // coordinate rounding, even on large or off-axis viewports.
      // The tiny lower bound keeps float-to-int conversion well-defined
      // for subpixel subjects. Keep boundary groups intact so the
      // remaining additions occur in the original order.
      const int firstGroup[${zt+1}] = int[${zt+1}](${Ei.join(",")},${Pn});
      float rowRadius = max(radius, 0.001);
      const int fromLeft[${zt+1}] = int[${zt+1}](${ba(0,!0).join(",")});
      const int fromRight[${zt+1}] = int[${zt+1}](${ba(0,!1).join(",")});
      vec2 low = (uSourceBounds.xy - gl_FragCoord.xy - 0.5) * ${za.toFixed(1)} / rowRadius;
      vec2 high = (uSourceBounds.zw - gl_FragCoord.xy + 0.5) * ${za.toFixed(1)} / rowRadius;
      ivec2 first = ivec2(clamp(ceil(low) + ${Ya.toFixed(1)}, 0., ${zt.toFixed(1)}));
      ivec2 last = ivec2(clamp(floor(high) + ${(Ya+1).toFixed(1)}, 0., ${zt.toFixed(1)}));
      int columns = groups & fromLeft[first.x] & fromRight[last.x];
      // A half-pixel of rounding on each axis gives a one-pixel guard
      // on the diagonals. Reject a group only if all four taps miss.
      const int riseLo[${zo+1}] = int[${zo+1}](${ba(1,!0).join(",")});
      const int riseHi[${zo+1}] = int[${zo+1}](${ba(1,!1).join(",")});
      const int fallLo[${zo+1}] = int[${zo+1}](${ba(-1,!0).join(",")});
      const int fallHi[${zo+1}] = int[${zo+1}](${ba(-1,!1).join(",")});
      vec2 lo=(uSlopes.xy-diag-1.)*${za}./rowRadius;
      vec2 hi=(uSlopes.zw-diag+1.)*${za}./rowRadius;
      ivec2 beginD=ivec2(clamp(ceil(lo)+${Li}.,0.,${zo}.));
      ivec2 endD=ivec2(clamp(floor(hi)+${Li+1}.,0.,${zo}.));
      columns &= riseLo[beginD.x] & riseHi[endD.x] & fallLo[beginD.y] & fallHi[endD.y];
      const int belowRow[${zt+1}] = int[${zt+1}](${vu.join(",")});
      columns &= (-1 << firstGroup[first.y]) & belowRow[last.y];
      // Clear destination depth always passes the occlusion test. Branch
      // once per band so these pixels never issue any source-depth reads.
      // A far object even one depth unit away from clear uses the full path.
      if(destinationDepth>=1.) {
        ${yu(!1)}
      } else {
        ${yu(!0)}
      }
    }
    gl_FragColor = vec4(spread * uGain, coverage);
  }
`,Kg=`
  uniform sampler2D uBase;
  uniform sampler2D uGlow;
  uniform vec2 uBaseOrigin;
  uniform vec2 uFullSize;
  uniform float uKnee;
  uniform float uCeiling;
  varying vec2 vUv;
  vec3 decodeDisplay(vec3 c) {
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
  }
  vec3 encodeDisplay(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055,
      step(vec3(0.0031308), c));
  }
  void main() {
    // This is the actual original display framebuffer, including custom scene
    // shaders. Treat it as encoded data rather than encoding the whole scene
    // again merely because an unrelated animal has registered emission.
    // A fractional DPR can round the viewport one pixel larger than the
    // floored drawing buffer. Address the copy in physical pixels, not vUv.
    vec2 pixelUv = gl_FragCoord.xy / uFullSize;
    vec4 base = texelFetch(uBase, ivec2(gl_FragCoord.xy - uBaseOrigin), 0);
    vec4 glow = texture2D(uGlow, pixelUv);
    float luminance = dot(glow.rgb, vec3(0.2126, 0.7152, 0.0722));
    if (luminance > uKnee) {
      float limited = uKnee + (uCeiling - uKnee) * (1.0 - exp(-(luminance - uKnee) / (uCeiling - uKnee)));
      glow.rgb *= limited / luminance;
    }
    // Alpha stores the maximum crisp-core coverage, not halo opacity.
    // Opaque source pixels remain exactly the baseline core, including detail.
    vec3 exterior = glow.rgb * (1.0 - clamp(glow.a, 0.0, 1.0));
    if (max(exterior.r, max(exterior.g, exterior.b)) <= 0.0) {
      gl_FragColor = base;
      return;
    }
    gl_FragColor = vec4(encodeDisplay(decodeDisplay(base.rgb) + exterior), base.a);
  }
`;function xu(e,t,a){const n=Math.ceil(a/4);return t>=e&&t<=a&&t-e<n*1.5?t:Math.min(a,Math.ceil(e/n)*n)}function vi(e,t,a=fd,n=!1){const o=new Cn(1,1,{type:a,format:B0,minFilter:ua,magFilter:ua,depthBuffer:e,stencilBuffer:n,samples:t});return o.texture.colorSpace=Uu,o.texture.generateMipmaps=!1,e&&(o.depthTexture=n?new d0(1,1,vd,void 0,void 0,void 0,void 0,void 0,void 0,yd):new d0(1,1,Vu),o.depthTexture.minFilter=gl,o.depthTexture.magFilter=gl),o}class Zg{constructor(t,a){this.renderer=t,this.supported=t.extensions.has("EXT_color_buffer_float")&&t.getContext().getContextAttributes()?.alpha===!0;const n=Math.min(4,t.capabilities.maxSamples),o=t.getContext().getContextAttributes()?.stencil===!0;this.base=vi(!0,n,wd,o),this.emission=vi(!0,n),this.accumulation=vi(!1,0),this.displayBase.colorSpace=ml,this.triangle=new ft,this.triangle.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3)),this.glowMaterial=new ht({vertexShader:Ug,fragmentShader:Xg,uniforms:{uEmission:{value:this.emission.texture},uSourceDepth:{value:this.emission.depthTexture},uSceneDepth:{value:this.base.depthTexture},uFullSize:{value:this.fullSize},uSourceSize:{value:this.sourceSize},uNearFar:{value:this.nearFar},uSigmaRatios:{value:new J().fromArray(Rt.sigmaRatios)},uWeights:{value:new J().fromArray(Rt.weights)},uTapX:{value:Gg},uTapY:{value:Yg},uTapW:{value:Hg}},depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1,blending:N0,blendSrc:kn,blendDst:kn,blendEquation:dd,blendSrcAlpha:kn,blendDstAlpha:kn,blendEquationAlpha:hd}),this.compositeMaterial=new ht({vertexShader:Bg,fragmentShader:Kg,uniforms:{uBase:{value:this.displayBase},uGlow:{value:this.accumulation.texture},uBaseOrigin:{value:this.copyOrigin},uFullSize:{value:this.fullSize},uKnee:{value:Rt.luminanceKnee},uCeiling:{value:Rt.luminanceCeiling}},depthTest:!1,depthWrite:!1,blending:p0,toneMapped:!1}),this.quads.setAttribute("position",new Qe([0,0,0,1,0,0,1,1,0,0,1,0],3)),this.quads.setIndex([0,1,2,0,2,3]),this.quads.setAttribute("tileBounds",this.bounds.setUsage(ot)),this.quads.setAttribute("tileData",this.tileData.setUsage(ot)),this.quads.setAttribute("tileLight",this.light.setUsage(ot)),this.quads.setAttribute("tileSlopes",this.slopes.setUsage(ot));const s=new Ue(this.quads,this.glowMaterial);s.frustumCulled=!1,this.pageScene.add(s),this.screenMesh=new Ue(this.triangle,this.compositeMaterial),this.screenMesh.frustumCulled=!1,this.screenScene.add(this.screenMesh),this.captureScene.matrixWorldAutoUpdate=!1,this.pageScene.matrixWorldAutoUpdate=!1,this.screenScene.matrixWorldAutoUpdate=!1,this.subjects=[],this.setSubjects(a)}renderer;status="off";renderedSubjects=0;skippedForBudget=0;subjects;captureMaterials=[];captureMaterialCount=0;base;emission;accumulation;displayBase=new h0(1,1);triangle;screenScene=new Sa;screenCamera=new Wi;captureScene=new Sa;batches=[];pageScene=new Sa;quads=new Eu;bounds=new io(new Float32Array(ns*4),4);tileData=new io(new Float32Array(ns*4),4);light=new io(new Float32Array(ns*3),3);slopes=new io(new Float32Array(ns*4),4);streams=[this.bounds,this.tileData,this.light,this.slopes];ranges=new WeakMap;upload(t,a){if(t.clearUpdateRanges(),a<t.count){let n=this.ranges.get(t);n||(n={start:0,count:0},this.ranges.set(t,n)),n.count=a*t.itemSize,t.updateRanges.push(n)}t.needsUpdate=!0}screenMesh;glowMaterial;compositeMaterial;supported;fullSize=new At;sourceSize=new At(1,1);nearFar=new At;captureRect=new Et;point=new J;partProjection=new yt;center=new J;worldScale=new J;referenceSize=new J;worldBox=new Ln;scratchBox=new Ln;previousViewport=new Et;previousScissor=new Et;previousClearColor=new _e;copyOrigin=new At;screenArea=new Et;displayCut=new Et;hull=uf();referencePoints=Array.from({length:8},()=>new At);disposed=!1;depths=[$0,_n,qt].map(t=>new Ii({side:t,colorWrite:!1}));hidden=new wt({visible:!1});depthSwaps=[];depthScene=null;prepareDepth(t){this.depthScene!==t&&(this.depthScene=t,this.depthSwaps.length=0,t.traverse(a=>{if(!(a instanceof Ue||a instanceof Ja||a instanceof qu))return;const n=a.material;if(!(Array.isArray(n)||!a.layers.mask)){if(!n.depthWrite||!n.depthTest)this.depthSwaps.push({mesh:a,original:n,depth:this.hidden});else if(a instanceof Ue&&n.visible&&!n.alphaTest&&!n.alphaHash&&!n.polygonOffset&&(n instanceof wt||n instanceof Ko)&&!("displacementMap"in n&&n.displacementMap)){const o=a.name==="low-poly-water",s=o?a.customDepthMaterial:V1(n);(s||o||n.onBeforeCompile===pd.prototype.onBeforeCompile)&&this.depthSwaps.push({mesh:a,original:n,depth:s??this.depths[n.side]})}}}));for(const{mesh:a,depth:n,original:o}of this.depthSwaps)a.material=o.visible?n:this.hidden}displayCopyVerified=!1;displayCopyFailed=!1;displayResolve="untried";sourceTargets=[];pendingSources=[];sourceTargetPixels=0;sourceUseSerial=0;setSubjects(t){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");this.clearSubjects();const a=new Map,n=new Set;for(const o of new Set(t)){const s=o.userData.dreamEmission;if(!s?.profile.enabled)continue;const r={root:o,runtime:s,parts:[],captureRect:new Et,sourceBounds:new Et,slopes:new Et,nearestDepth:0,reference:0,maskLimit:-1};this.subjects.push(r);for(const i of s.parts){const c=i.material;if(c.map||c.alphaMap||c.alphaTest)continue;const l=[i.mesh.geometry.id,c.side,+c.vertexColors,+c.fog].join("/"),u=a.get(l);u?(u.length===1&&n.add(u[0].source),n.add(i),u.push({subject:r,source:i})):a.set(l,[{subject:r,source:i}])}}for(const o of this.subjects)for(const s of o.runtime.parts){if(n.has(s))continue;o.scene||(o.scene=new Sa,o.scene.visible=!1,this.captureScene.add(o.scene));const{material:r,tile:i}=this.acquireCaptureMaterial(s),c=new Ue(s.mesh.geometry,r);c.matrixAutoUpdate=!1,c.frustumCulled=!1,o.scene.add(c),o.parts.push({source:s,visible:!1,proxy:c,material:r,tile:i})}for(const o of a.values()){if(o.length<2)continue;const s=o[0].source,{material:r}=this.acquireCaptureMaterial(s),i=new Bt(s.mesh.geometry,r,o.length);r.color.setRGB(1,1,1),r.opacity=1,i.instanceColor=new io(new Float32Array(o.length*3),3).setUsage(ot),i.instanceMatrix.setUsage(ot),i.frustumCulled=!1,i.boundingSphere=new Po,i.count=0,this.captureScene.add(i),this.batches.push(i);for(const{subject:c,source:l}of o)c.parts.push({source:l,visible:!1,batch:i})}}acquireCaptureMaterial(t){let a=this.captureMaterials[this.captureMaterialCount++];if(!a){const s=new wt({transparent:!0,blending:p0,depthWrite:!0,toneMapped:!1});a={material:s,tile:new Et},this.captureMaterials.push(a);const r=a;s.onBeforeCompile=i=>{r.uniforms=i.uniforms,i.uniforms.uSceneDepth={value:this.base.depthTexture},i.uniforms.uFullSize={value:this.fullSize},i.uniforms.uCaptureRect={value:r.tile},i.uniforms.uPageSize={value:this.sourceSize},i.vertexShader=i.vertexShader?.replace("#include <common>",`#include <common>
uniform vec2 uFullSize, uPageSize; uniform vec4 uCaptureRect; flat varying vec3 vTile;`).replace("#include <project_vertex>",`
            #ifdef USE_INSTANCING
              // The last row of an affine matrix is always (0,0,0,1).
              // Decode per-tile XY and opacity and restore homogeneous W.
              vTile=vec3(instanceMatrix[0].w,instanceMatrix[1].w,instanceMatrix[2].w);
              vec4 mvPosition=modelViewMatrix*vec4((instanceMatrix*vec4(transformed,1.)).xyz,1.);
              gl_Position=projectionMatrix*mvPosition;
            #else
              vTile=vec3(uCaptureRect.xy,1.);
              #include <project_vertex>
            #endif
            vec2 screen = (gl_Position.xy + gl_Position.w) * (0.5 * uFullSize);
            gl_Position.xy = (screen - vTile.xy * gl_Position.w) *
              (2.0 / uPageSize) - gl_Position.w;`),i.uniforms.uNearFar={value:this.nearFar},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${Ng}`).replace("#include <fog_fragment>",Og).replace("#include <opaque_fragment>",`#include <opaque_fragment>
${qg}`)},s.customProgramCacheKey=()=>"ndcg-atlas-source-v2"}const{material:n}=a,o=t.material;return n.color.copy(o.color),n.map=o.map,n.alphaMap=o.alphaMap,n.alphaTest=o.alphaTest,n.opacity=o.opacity,n.vertexColors=o.vertexColors,n.side=o.side,n.fog=o.fog,n.needsUpdate=!0,a}projectedReference(t,a){const{root:n,runtime:o}=t;this.center.copy(o.referenceSphere.center).applyMatrix4(n.matrixWorld).applyMatrix4(a.matrixWorldInverse),this.worldScale.setFromMatrixScale(n.matrixWorld);const s=Math.max(Math.abs(this.worldScale.x),Math.abs(this.worldScale.y),Math.abs(this.worldScale.z)),r=o.referenceSphere.radius*2*s,i=cp(r,-this.center.z,a.projectionMatrix.elements[5],this.fullSize.y);if(!i)return 0;o.referenceBox.getSize(this.referenceSize);const c=Math.abs(this.referenceSize.x*this.worldScale.x),l=Math.abs(this.referenceSize.y*this.worldScale.y),u=Math.abs(this.referenceSize.z*this.worldScale.z);for(let h=0;h<8;h++){if(this.point.set(h&1?o.referenceBox.max.x:o.referenceBox.min.x,h&2?o.referenceBox.max.y:o.referenceBox.min.y,h&4?o.referenceBox.max.z:o.referenceBox.min.z).applyMatrix4(n.matrixWorld).applyMatrix4(a.matrixWorldInverse),-this.point.z<=a.near)return 0;this.point.applyMatrix4(a.projectionMatrix),this.referencePoints[h].set((this.point.x*.5+.5)*this.fullSize.x,(this.point.y*.5+.5)*this.fullSize.y)}const f=lp(this.referencePoints,this.hull);return up(i,f,c,l,u,r)}prepareSubject(t,a){const n=t.root;if(!Tl(n))return 0;this.worldBox.makeEmpty();let o=0;t.maskLimit=4;for(const S of t.parts){const b=S.source.material;S.visible=Tl(S.source.mesh)&&b.visible&&b.opacity>0,S.batch||(S.proxy.visible=S.visible),S.visible&&((b.opacity<.5||b.map||b.alphaMap||b.vertexColors&&S.source.mesh.geometry.getAttribute("color")?.itemSize===4)&&(t.maskLimit=-1),o++,S.batch||(S.proxy.matrixWorld.copy(S.source.mesh.matrixWorld),S.material.color.copy(b.color),S.material.opacity=b.opacity),S.source.mesh.geometry.boundingBox&&(this.scratchBox.copy(S.source.mesh.geometry.boundingBox).applyMatrix4(S.source.mesh.matrixWorld),this.worldBox.union(this.scratchBox)))}if(!o||this.worldBox.isEmpty())return 0;const s=this.projectedReference(t,a);if(!Number.isFinite(s)||s<=0)return 0;let r=1/0,i=-1/0,c=1/0,l=-1/0,u=1/0;for(let S=0;S<8;S++){if(this.point.set(S&1?this.worldBox.max.x:this.worldBox.min.x,S&2?this.worldBox.max.y:this.worldBox.min.y,S&4?this.worldBox.max.z:this.worldBox.min.z).applyMatrix4(a.matrixWorldInverse),-this.point.z<=a.near)return this.skippedForBudget++,0;u=Math.min(u,-this.point.z),this.point.applyMatrix4(a.projectionMatrix);const b=(this.point.x*.5+.5)*this.fullSize.x,k=(this.point.y*.5+.5)*this.fullSize.y;r=Math.min(r,b),i=Math.max(i,b),c=Math.min(c,k),l=Math.max(l,k)}const f=Rt.supportSigmas*Rt.sigmaRatios[2]*s+2;if(r=Math.floor(r-f),c=Math.floor(c-f),i=Math.ceil(i+f),l=Math.ceil(l+f),i<=0||l<=0||r>=this.fullSize.x||c>=this.fullSize.y)return 0;const h=i-r,g=l-c,m=Math.min(wi.maxSourceTextureSize,this.renderer.capabilities.maxTextureSize);if(h>m||g>m)return this.skippedForBudget++,0;this.captureRect.set(r,c,h,g),t.captureRect.copy(this.captureRect);let x=1/0,p=1/0,w=-1/0,M=-1/0,v=1/0,z=-1/0,y=1/0,d=-1/0;for(const{source:S,visible:b}of t.parts){if(!b)continue;const k=S.mesh.geometry.boundingBox;if(k){this.partProjection.multiplyMatrices(a.matrixWorldInverse,S.mesh.matrixWorld).premultiply(a.projectionMatrix);for(let C=0;C<8;C++){this.point.set(C&1?k.max.x:k.min.x,C&2?k.max.y:k.min.y,C&4?k.max.z:k.min.z).applyMatrix4(this.partProjection);const A=(this.point.x*.5+.5)*this.fullSize.x,F=(this.point.y*.5+.5)*this.fullSize.y;v=Math.min(v,A+F),z=Math.max(z,A+F),y=Math.min(y,A-F),d=Math.max(d,A-F),x=Math.min(x,this.point.x),w=Math.max(w,this.point.x),p=Math.min(p,this.point.y),M=Math.max(M,this.point.y)}}}return t.sourceBounds.set((x*.5+.5)*this.fullSize.x-2,(p*.5+.5)*this.fullSize.y-2,(w*.5+.5)*this.fullSize.x+2,(M*.5+.5)*this.fullSize.y+2),t.slopes.set(v-4,y-4,z+4,d+4),t.nearestDepth=u,s}acquireSourceTarget(t,a){const n=t*a,o=wi.maxSourceTextureSize**2;if(n>o)return null;for(const i of this.sourceTargets)if(!(i.used||i.target.width!==t||i.target.height!==a))return i.used=!0,i.lastUsed=++this.sourceUseSerial,i;for(;this.sourceTargetPixels+n>o;){let i=-1;for(let l=0;l<this.sourceTargets.length;l++){const u=this.sourceTargets[l];!u.used&&(i<0||u.lastUsed<this.sourceTargets[i].lastUsed)&&(i=l)}if(i<0)return null;const[c]=this.sourceTargets.splice(i,1);this.sourceTargetPixels-=c.target.width*c.target.height,c.target.dispose()}const s=vi(!0,this.emission.samples);Math.max(t,a)<=512&&(s.texture.generateMipmaps=!0,s.texture.minFilter=md),s.setSize(t,a);const r={target:s,used:!0,lastUsed:++this.sourceUseSerial};return this.sourceTargets.push(r),this.sourceTargetPixels+=n,r}flushPage(t,a,n){const o=this.pendingSources.length;if(!o)return;const s=this.acquireSourceTarget(a,n);if(!s)throw new Error("Validated glow atlas exceeds allocation ceiling");const r=this.renderer;this.sourceSize.set(a,n);for(const i of this.batches)i.count=0,i.colorsChanged=!1;for(let i=0;i<o;i++){const c=this.pendingSources[i];this.tileData.setW(i,s.target.texture.generateMipmaps?c.maskLimit:-1);const l=this.tileData.getX(i),u=this.tileData.getY(i);c.scene&&(c.scene.visible=!0);for(const f of c.parts){if(!f.visible)continue;const h=f.batch;if(!h){f.tile.set(l,u,a,n);continue}const g=h.count++;h.setMatrixAt(g,f.source.mesh.matrixWorld);const m=h.instanceMatrix.array;m[g*16+3]=l,m[g*16+7]=u,m[g*16+11]=f.source.material.opacity;const x=f.source.material.color,p=h.instanceColor;(p.getX(g)!==Math.fround(x.r)||p.getY(g)!==Math.fround(x.g)||p.getZ(g)!==Math.fround(x.b))&&(p.setXYZ(g,x.r,x.g,x.b),h.colorsChanged=!0)}}for(const i of this.batches)i.visible=i.count>0,i.visible&&(this.upload(i.instanceMatrix,i.count),i.colorsChanged&&this.upload(i.instanceColor,i.count));try{r.setRenderTarget(s.target),r.autoClear=!0,r.render(this.captureScene,t),r.autoClear=!1,r.setRenderTarget(this.accumulation),this.renderedSubjects===0&&r.clear(!0,!1,!1),this.glowMaterial.uniforms.uEmission.value=s.target.texture,this.glowMaterial.uniforms.uSourceDepth.value=s.target.depthTexture,this.quads.instanceCount=o;for(const i of this.streams)this.upload(i,o);r.render(this.pageScene,this.screenCamera),this.renderedSubjects+=o}finally{for(const i of this.pendingSources)i.scene&&(i.scene.visible=!1);this.pendingSources.length=0,s.used=!1}}drawPages(t,a){this.captureScene.fog=t.fog;let n=0,o=0,s=0,r=0;const i=Math.min(512,this.renderer.capabilities.maxTextureSize);for(const c of this.subjects){const l=t.matrixWorldAutoUpdate?this.prepareSubject(c,a):c.reference;if(!l)continue;const u=c.sourceBounds,f=Math.max(c.captureRect.x,Math.floor(u.x)-1),h=Math.max(c.captureRect.y,Math.floor(u.y)-1),g=Math.min(c.captureRect.x+c.captureRect.z,Math.ceil(u.z)+1)-f,m=Math.min(c.captureRect.y+c.captureRect.w,Math.ceil(u.w)+1)-h;n+g>i&&(o+=s,n=0,s=0);const x=this.pendingSources.length;x&&(x>=ns||o+m>i||g>i||r>i)&&(this.flushPage(a,ke.ceilPowerOfTwo(r),ke.ceilPowerOfTwo(o+s)),n=o=s=r=0);const p=this.pendingSources.length,w=Rt.supportSigmas*Rt.sigmaRatios[2]*l;c.slopes.toArray(this.slopes.array,p*4),this.bounds.setXYZW(p,u.x,u.y,u.z,u.w),this.tileData.setXYZW(p,f-n,h-o,w,0),this.light.setXYZ(p,l,c.runtime.profile.haloStrength*c.runtime.haloFactor,c.nearestDepth),this.pendingSources.push(c),n+=g,s=Math.max(s,m),r=Math.max(r,n)}this.flushPage(a,ke.ceilPowerOfTwo(r),ke.ceilPowerOfTwo(o+s))}setBaseSamples(t){this.base.samples!==t&&(this.base.dispose(),this.base.samples=t)}resolveDisplay(t,a){if(this.displayResolve==="unsupported")return!1;const n=this.renderer,o=n.getContext();if(!("blitFramebuffer"in o)||this.displayResolve==="untried"&&(o.getParameter(o.SAMPLES)!==Math.min(4,n.capabilities.maxSamples)||o.getParameter(o.DEPTH_BITS)!==24))return this.displayResolve="unsupported",!1;n.render(t,a),this.setBaseSamples(0);const s=this.screenArea,r=s.x,i=s.y,c=r+s.z,l=i+s.w;n.setRenderTarget(this.base);try{o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.blitFramebuffer(r,i,c,l,r,i,c,l,o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT,o.NEAREST)}finally{n.setRenderTarget(null)}return this.displayResolve==="untried"&&(this.displayResolve=o.getError()===o.NO_ERROR?"supported":"unsupported"),!0}copyDisplay(){const t=this.screenArea,a=this.fullSize.x,n=this.fullSize.y,o=xu(t.z,this.displayBase.image.width,a),s=xu(t.w,this.displayBase.image.height,n);if(this.copyOrigin.set(Math.min(t.x,a-o),Math.min(t.y,n-s)),(this.displayBase.image.width!==o||this.displayBase.image.height!==s)&&(this.displayBase.dispose(),this.displayBase=new h0(o,s),this.displayBase.colorSpace=ml,this.displayCopyVerified=!1),this.compositeMaterial.uniforms.uBase.value=this.displayBase,this.renderer.copyFramebufferToTexture(this.displayBase,this.copyOrigin),!this.displayCopyVerified){const r=this.renderer.getContext();if(r.getError()!==r.NO_ERROR)return this.displayCopyFailed=!0,this.status="core-only-capability",!1;this.displayCopyVerified=!0}return!0}render(t,a,n){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");const o=this.renderer;if(this.renderedSubjects=0,this.skippedForBudget=0,o.getDrawingBufferSize(this.fullSize),this.fullSize.x<1||this.fullSize.y<1){this.status="off";return}const s=o.getRenderTarget()===null&&o.outputColorSpace===q0;if(!this.subjects.length||!this.supported||this.displayCopyFailed||!s||this.fullSize.x*this.fullSize.y>wi.maxBufferPixels){this.status=this.subjects.length?!this.supported||this.displayCopyFailed||!s?"core-only-capability":"core-only-budget":"off",o.render(t,a);return}const r=this.fullSize.x,i=this.fullSize.y,c=this.screenArea.set(0,0,r,i);if(!t.matrixWorldAutoUpdate){let x=1/0,p=-1/0,w=1/0,M=-1/0;for(const v of this.subjects){if(v.reference=this.prepareSubject(v,a),!v.reference)continue;const z=v.sourceBounds,y=Rt.supportSigmas*Rt.sigmaRatios[2]*v.reference+2;x=Math.min(x,z.x-y),w=Math.min(w,z.y-y),p=Math.max(p,z.z+y),M=Math.max(M,z.w+y)}if(x=Math.max(0,Math.floor(x)),w=Math.max(0,Math.floor(w)),p=Math.min(r,Math.ceil(p)),M=Math.min(i,Math.ceil(M)),x>=p||w>=M){this.status=this.skippedForBudget?"core-only-budget":"sampled-radial-native-color",o.render(t,a);return}c.set(x,w,p-x,M-w)}const l=o.getRenderTarget();o.getViewport(this.previousViewport),o.getScissor(this.previousScissor),o.getClearColor(this.previousClearColor);const u=o.getScissorTest(),f=o.getClearAlpha(),h=o.autoClear,g=o.toneMapping;this.status="sampled-radial-native-color";const m=c.z<r||c.w<i;if(this.base.setSize(r,i),this.accumulation.setSize(r,i),this.base.scissorTest=this.accumulation.scissorTest=m,m){this.base.scissor.copy(c);const x=Math.max(0,c.x-1),p=Math.max(0,c.y-1);this.accumulation.scissor.set(x,p,Math.min(r,c.x+c.z+1)-x,Math.min(i,c.y+c.w+1)-p)}this.nearFar.set(a.near,a.far);try{o.setScissorTest(!1);const x=this.resolveDisplay(t,a);if(o.autoClear=!0,o.toneMapping=gd,this.displayResolve!=="supported"){this.setBaseSamples(Math.min(4,o.capabilities.maxSamples)),o.setRenderTarget(this.base);const p=n?.visible,w=o.shadowMap?.enabled;w&&(o.shadowMap.enabled=!1),this.prepareDepth(t);try{n&&(n.visible=!1),o.render(t,a)}finally{for(const{mesh:M,original:v}of this.depthSwaps)M.material=v;w&&(o.shadowMap.enabled=!0),n&&p!==void 0&&(n.visible=p)}}if(o.setClearColor(0,0),o.autoClear=!1,this.drawPages(t,a),this.skippedForBudget>0&&(this.status=this.renderedSubjects>0?"partial-core-only-budget":"core-only-budget"),o.setScissorTest(!1),o.setRenderTarget(l),o.setViewport(this.previousViewport),o.toneMapping=g,o.autoClear=h,o.setClearColor(this.previousClearColor,f),x||o.render(t,a),this.renderedSubjects===0)return;if(this.displayResolve==="supported")this.copyOrigin.set(0,0),this.compositeMaterial.uniforms.uBase.value=this.base.texture;else if(!this.copyDisplay())return;if(o.autoClear=!1,m){const p=o.getPixelRatio?.()??1;o.setScissor(this.displayCut.copy(c).multiplyScalar(1/p)),o.setScissorTest(!0)}o.render(this.screenScene,this.screenCamera)}finally{for(const x of this.sourceTargets)x.used=!1;this.pendingSources.length=0,o.setRenderTarget(l),o.setViewport(this.previousViewport),o.setScissor(this.previousScissor),o.setScissorTest(u),o.setClearColor(this.previousClearColor,f),o.autoClear=h,o.toneMapping=g}}handleContextRestored(){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");this.displayCopyVerified=!1,this.displayCopyFailed=!1,this.displayResolve="untried",this.status="off"}clearSubjects(){for(const t of this.batches)t.dispose();this.batches.length=0,this.captureScene.clear(),this.captureScene.fog=null,this.depthScene=null,this.depthSwaps.length=0;for(const t of this.subjects)t.scene?.clear();for(let t=0;t<this.captureMaterialCount;t++){const a=this.captureMaterials[t];a.material.map=null,a.material.alphaMap=null,a.uniforms?.map&&(a.uniforms.map.value=null),a.uniforms?.alphaMap&&(a.uniforms.alphaMap.value=null)}this.captureMaterialCount=0,this.subjects.length=0,this.renderedSubjects=0,this.skippedForBudget=0,this.status="off"}dispose(){if(!this.disposed){this.disposed=!0,this.hidden.dispose(),this.depths.forEach(t=>t.dispose()),this.base.dispose(),this.emission.dispose(),this.accumulation.dispose(),this.displayBase.dispose(),this.glowMaterial.dispose(),this.compositeMaterial.dispose(),this.triangle.dispose();for(const t of this.sourceTargets)t.target.dispose();this.sourceTargets.length=0,this.pendingSources.length=0,this.sourceTargetPixels=0,this.clearSubjects();for(const{material:t}of this.captureMaterials)t.dispose();this.captureMaterials.length=0,this.screenScene.clear(),this.pageScene.clear(),this.quads.dispose()}}}function bu(e){let t=null;function a(n){t=requestAnimationFrame(a),e(n)}return{start(){t===null&&(t=requestAnimationFrame(a))},stop(){t!==null&&cancelAnimationFrame(t),t=null}}}function Qg(e,t){let a=null,n=null,o=null,s=!0;function r(){a&&e.deleteSync(a),n&&e.deleteSync(n),a=n=null,o=null}function i(l){if(!a)return!0;const u=e.clientWaitSync(a,0,0);return u===e.TIMEOUT_EXPIRED&&(o??=l,l-o<250)?!1:u===e.WAIT_FAILED||u===e.TIMEOUT_EXPIRED?(r(),s=!1,!0):(e.deleteSync(a),a=null,o=null,!0)}function c(l){(t==="stars"||t==="sky"||l)&&s?(a=n,n=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),n||(r(),s=!1)):n&&r()}return{ready:i,submit:c,clear:r}}class Jg{constructor(t=new xd){this.loader=t}loader;entries=new Map;bind(t,a,n,o){let s=this.entries.get(t);if(!s){const l=new Set,u=this.loader.load(t,f=>{const h=this.entries.get(t);if(h?.texture===f){h.loaded=!0;for(const g of l)g(f);l.clear()}},void 0,()=>{if(this.entries.get(t)?.texture===u){this.entries.delete(t);for(const f of l)f(null);l.clear(),u.dispose()}});n(u),s={texture:u,loaded:!1,waiting:l},this.entries.set(t,s)}if(s.loaded){o(s.texture);return}const{waiting:r}=s,i=()=>{r.delete(c),a.removeEventListener("dispose",i)},c=l=>{i(),l&&o(l)};r.add(c),a.addEventListener("dispose",i)}*upload(t){for(const a of this.entries.values())a.loaded&&(t.initTexture(a.texture),yield)}dispose(){for(const{texture:t,waiting:a}of this.entries.values()){for(const n of a)n(null);a.clear(),t.dispose()}this.entries.clear()}}function e3(e){if(!e)return;const t=e.getContext("2d");if(!t)return;const a=Number(e.dataset.phase),n=e.dataset.color,o=e.dataset.accent,s=e.dataset.lower,r=1024,i=220;e.width=r,e.height=i;const c=(m,x)=>{const p=parseInt(m.slice(1,3),16),w=parseInt(m.slice(3,5),16),M=parseInt(m.slice(5,7),16);return`rgba(${p},${w},${M},${x})`},l=m=>{const x=Math.sin(m*127.1+a*13.7)*4375.54;return x-Math.floor(x)},u=m=>{const x=(m-(.5+.07*Math.cos(a)))/.115,p=Math.exp(-x*x),w=r*(m-.096*Math.sin(2.6*x)*p),M=139+23*Math.sin(m*9.1+a)+12*Math.sin(m*20+a*.4)+7*Math.sin(m*30+1.8*Math.sin(m*11+a))-23*Math.cos(2.2*x)*p;return{x:w,y:M}},f=620;for(let m=0;m<2;m++)for(let x=0;x<=f;x++){const p=(x+.55*l(x))/f,{x:w,y:M}=u(p),v=.5+.5*Math.sin(21.6*p+1.7*Math.sin(p*9+a)),z=.35+.65*(.5+.5*Math.sin(13*p+a)),y=l(x+127)**2,d=m===0?11+16*v:18+56*v+59*y*(.3+.7*v)+12*Math.sin(29*p+a),S=(.08*Math.sin(18*p+a)-.035)*d,b=t.createLinearGradient(w,M-d,w,M+4);b.addColorStop(0,c(o,0)),b.addColorStop(.28,c(o,m===0?.015:(.035+.2*y)*z)),b.addColorStop(.72,c(n,m===0?.18:(.09+.41*y)*z)),b.addColorStop(.93,c(n,m===0?.36:(.23+.49*y)*z)),b.addColorStop(1,c(n,0)),t.strokeStyle=b,t.lineWidth=m===0?5.7:.65+2.25*l(x+83)**2,t.beginPath(),t.moveTo(w+S,M-d),t.quadraticCurveTo(w+S*.22,M-d*.33,w,M+4),t.stroke()}const h=t.createLinearGradient(0,0,r,0),g=.48+.1*Math.cos(a);h.addColorStop(0,c(n,.86)),h.addColorStop(g-.08,c(n,.88)),h.addColorStop(g,c(s,.96)),h.addColorStop(g+.07,c(n,.88)),h.addColorStop(1,c(n,.86));for(const[m,x]of[[10,c(n,.14)],[4.5,c(n,.48)],[1.85,h]]){t.beginPath();for(let p=0;p<=f;p++){const w=u(p/f);p===0?t.moveTo(w.x,w.y):t.lineTo(w.x,w.y)}t.strokeStyle=x,t.lineWidth=m,t.stroke()}}function yi(e,t){return $f(e.clientWidth,e.clientHeight,t==="stars")}const t3=`url(${Uh})`,o3=Object.freeze([]);function Mu(e,t){return e?t?`${t} unidentified ${e} contact marker${t===1?" is":"s are"} shown because the selected force has credited ${e}-detection capability. Markers communicate uncertainty, not exact identity or opposing composition.`:`No canonical disclosed ${e} estimate is available to render; sensing capability alone never creates a contact marker.`:"No contact markers are shown in this view."}function ku(e,t){return Object.keys(e).length===Object.keys(t).length&&Object.entries(t).every(([a,n])=>e[a]===n)}function a3({fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:n},o=500){const[s,r]=ze.useState(()=>({fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:n}));return ze.useEffect(()=>{const i=window.setTimeout(()=>r(c=>ku(c.fleet,e)&&ku(c.airWing,t)&&c.lowSignatureFleet===a&&c.lowSignatureAircraft===n?c:{fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:n}),o);return()=>window.clearTimeout(i)},[t,o,e,n,a]),s}function n3(){const[e,t]=ze.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return ze.useEffect(()=>{const a=window.matchMedia("(prefers-reduced-motion: reduce)"),n=()=>t(a.matches);return n(),a.addEventListener("change",n),()=>a.removeEventListener("change",n)},[]),e}function s3(e,t=960){if(e.length<=t)return e;const a=e.length/t;return Array.from({length:t},(n,o)=>e[Math.floor(o*a)])}function i3(e){const t=Math.hypot(e.x,e.y,e.z)||1,a=Math.atan2(e.x,-e.z),n=Math.asin(Math.max(-1,Math.min(1,e.y/t)));return{left:Math.max(1,Math.min(99,50+a/(Math.PI*2)*100)),top:Math.max(1,Math.min(99,50-n/Math.PI*100))}}function Su(e){const t=Math.sin((e+1)*12.9898)*43758.5453;return t-Math.floor(t)}function Ct(e,t,a){e.dataset[t]!==a&&(e.dataset[t]=a)}function r3(e,t){return{trackLostContext:o=>{o.preventDefault(),Ct(e,"webgl","unavailable"),delete e.dataset.renderedLayer,delete e.dataset.renderedTheme},trackRestoredContext:()=>{t.current+=1,Ct(e,"webgl","initializing")}}}function c3({extreme:e=null,climate:t,time:a,clouds:n,precipitation:o,seaState:s,visibility:r,season:i,scenarioDate:c,observerLatitude:l,observerLongitude:u,storming:f,lightningCapable:h,windHeading:g,windSpeed:m,currentHeading:x,currentSpeed:p,waveHeading:w,region:M,regionId:v,fleet:z,airWing:y,lowSignatureFleet:d,lowSignatureAircraft:S,exerciseId:b,result:k,theme:C,contactVisibility:A,disclosedContacts:F,visualActive:P=!0,currentPhaseContentActive:E=!1,trials:D=!1,trialHost:T,drill:L="solo",skyEdition:j=0,painting:_,skyRenderer:N,live:O,onTrialLayer:$}){const W=ze.useRef(null),V=ze.useRef(!P),G=ze.useRef(null);ze.useEffect(()=>{V.current=!P,G.current?.(V.current)},[P]);const Y=ze.useRef(()=>{}),re=ze.useRef(null),te=ze.useRef(null),oe=ze.useRef(null),le=ze.useRef(0),R=ze.useRef(0),B=ze.useRef(null),H=ze.useRef(null),ue=ze.useRef(!1),[ie,Q]=ze.useState(!1),be=ze.useRef({views:{}}),Fe=ze.useRef(null),de=ze.useRef(null),Me=ze.useRef(null),se=ze.useRef(null),we=ze.useRef(null),[ye,Le]=ze.useState(0),Pe=ze.useRef(null),je=ze.useRef(null),We=ze.useRef(null),Z=ze.useRef(null),ae=ze.useRef(0),xe=ze.useRef(0);ze.useEffect(()=>(xe.current=ae.current,window.dispatchEvent(new CustomEvent("sea-extreme",{detail:e})),()=>{window.dispatchEvent(new CustomEvent("sea-extreme",{detail:null}))}),[e]);const[ee,he]=ze.useState("surface"),fe=ze.useRef("surface"),K=ze.useRef(null),[ce,ve]=ze.useState(null),X=ze.useCallback(I=>{I&&K.current?.key===I.key&&Me.current?.navigation.reframe(),K.current=I,ve(I),I||Me.current?.navigation.recenter(),se.current?.()},[ve]),ne=ce?.kind==="wildlife"?ce.choice.index:-1,pe=ce?.kind==="crew"&&!ce.aboard?ce.id.slice(ce.id.lastIndexOf("/")+1):ce?.kind==="boat"?"boat":"",ge=ze.useRef(null),Ae=ze.useRef(null),Te=ze.useRef({key:"",at:0,run:0,launched:!1}),Be=(I=!1)=>{I||(K.current&&X(null),Me.current?.navigation.trackAircraft()),Te.current.launched=!0,Te.current.at=ae.current,Te.current.run++,se.current?.()},Ye=ze.useRef(!1);ze.useEffect(()=>{$?.(ee)},[ee,$]);const[Ve,qe]=ze.useState({layer:"surface"}),Ie=ee==="air"?"surface":ee,[Ke,Ht]=ze.useState({heading:0,elevation:0,direction:"N",distance:0}),Co=ze.useRef(Ke),[yo,wo]=ze.useState(""),ro=ze.useRef(null),[co,Zo]=ze.useState(!1),[fa,q]=ze.useState({identity:"",disclosure:null}),[me,Ee]=ze.useState({memberId:"",message:"",nonce:0}),[Oe]=ze.useState(()=>{const I=new Uint32Array(1);return typeof globalThis.crypto?.getRandomValues=="function"?globalThis.crypto.getRandomValues(I):I[0]=Math.floor(Math.random()*4294967295),tt(b,M,t,I[0])}),Ne=tt(Oe,b,v,c,a,j),Ce=n3(),{fleet:at,airWing:xt,lowSignatureFleet:no,lowSignatureAircraft:Lt}=a3({fleet:z,airWing:y,lowSignatureFleet:d,lowSignatureAircraft:S},D?0:500),nt=ze.useMemo(()=>vf(at,xt,D?L:void 0),[at,xt,D,L]);ze.useEffect(()=>{const I=K.current;if(D&&ee==="surface"&&I?.kind==="crew"&&nt.some(De=>I.id.startsWith(De.key+"/")))return;K.current=null;const Re=window.setTimeout(()=>{K.current||ve(null)},0);return()=>window.clearTimeout(Re)},[nt,ee,t,a,c,e,b,v,D]);const jt=D?nt.find(I=>I.domain==="surface")?.type:void 0,Qo=ze.useMemo(()=>jt?Df(jt):[],[jt]);ze.useEffect(()=>{ge.current=null},[jt,ee,L]);const Da=ee==="subsurface"&&nt.some(I=>I.domain==="subsurface")?"submarine":nt.some(I=>I.domain==="surface")?"ship":null,xo=ee==="subsurface",Gf=ze.useMemo(()=>{const I=nt.filter(De=>De.domain!=="air"&&(!xo||De.domain==="subsurface")),Re=xo?[]:nt.filter(De=>De.domain==="air");return U.jsxs(U.Fragment,{children:[I.map(De=>U.jsxs("i",{"data-unit-id":De.key,className:`fallback-ship fallback-${De.type} ship-${De.role}`,style:{left:`${50+De.position[0]*3.8}%`,top:`${61+De.position[2]*2.4}%`,transform:`translate(-50%, -50%) rotate(${-De.heading}rad) scale(${De.visualScale})`},children:[U.jsx("i",{className:"wake-port"}),U.jsx("i",{className:"wake-starboard"}),U.jsx("span",{className:"hull"}),U.jsx("span",{className:"deck"}),U.jsx("span",{className:"bridge"})]},De.key)),Re.map(De=>U.jsx("i",{"data-unit-id":De.key,className:`fallback-aircraft ${C0.includes(De.type)?"rotor":"wing"}`,style:{left:`${50+De.position[0]*3.8}%`,top:`${49-De.position[1]*3.6+De.position[2]*1.1}%`,transform:`translate(-50%, -50%) rotate(${-De.heading}rad) scale(${De.visualScale})`}},De.key))]})},[nt,xo]),ec=ze.useMemo(()=>Object.values(at).reduce((I,Re)=>I+Re,0),[at]),xs=ze.useMemo(()=>Object.values(xt).reduce((I,Re)=>I+Re,0),[xt]),Do=ze.useMemo(()=>Im(c,a,l,u),[c,a,l,u]),Ut=a==="night"?"moon":"sun",lo=Do[Ut],Fa=ze.useMemo(()=>Ed({body:Ut,bodyAboveHorizon:lo.aboveHorizon,bodyAltitude:lo.altitude,moonIllumination:Do.moon.illumination,time:a,clouds:n,precipitation:o,visibility:r,seaState:s}),[lo.aboveHorizon,lo.altitude,Ut,Do.moon.illumination,n,o,s,a,r]),Vi=ze.useMemo(()=>Ld({time:a,clouds:n,precipitation:o,visibility:r,aircraftCount:xs,vesselCount:ec,lowSignatureAircraft:Lt,lowSignatureVessels:no}),[a,n,o,r,xs,ec,Lt,no]),tc=ze.useMemo(()=>jd(Oe,Mr.fieldStars),[Oe]),oc=ze.useMemo(()=>Oh({seed:Oe,theme:C,placements:tc,visibleCount:Mr.fieldStars}),[tc,Oe,C]),Nt=ze.useMemo(()=>Id({seed:tt(b,M,t,c),seaState:s,storming:f,waveHeading:w,windHeading:g,windSpeed:m,currentHeading:x,currentSpeed:p}),[t,x,p,b,o,M,c,s,f,w,g,m]),Je=ze.useMemo(()=>_d({seed:tt(b,M,c,"atmosphere"),climate:t,clouds:n,precipitation:o,seaState:s,visibility:r,storming:f,lightningCapable:h,windHeading:g,windSpeed:m}),[t,n,b,h,o,M,c,s,f,a,r,g,m]),Fo=ze.useMemo(()=>$d({seed:tt(b,M,c),climate:t,latitude:l,season:i,time:a,clouds:n,precipitation:o,storming:f}),[t,n,b,l,o,M,c,i,f,a]),bo=Fo.visible&&ee!=="stars"&&ee!=="subsurface",bs=ze.useRef(null),bt=ze.useMemo(()=>Wd(t,M,b,v,i,a),[t,M,b,v,i,a]),tn=ze.useMemo(()=>V0(bt),[bt]),ac=bt.key==="reef-shelf"||bt.key==="pelagic-deep",Gi=ze.useRef(null),Yi=I=>{const Re=Gi.current?.(I);Re&&X(Re)},ha=ze.useMemo(()=>kp({seed:tt(b,v,"wildlife"),regionId:v,climate:t,season:i,time:a,clouds:n,precipitation:o,storming:f,windSpeed:m,seaState:s,visibility:r}),[t,n,b,o,v,s,i,f,a,r,m]),It=ze.useMemo(()=>Y0(ha,Ie),[Ie,ha]),Yf=ze.useMemo(()=>Sp(ha,ee),[ee,ha]),Ta=ze.useMemo(()=>kg(It,Ie==="subsurface"?bt:void 0),[It,bt,Ie]),Ms=ze.useMemo(()=>Sg(Ta,ne),[Ta,ne]),ks=bt.schoolCount/(bt.schoolSize??10),Ss=ce?.kind==="wildlife"&&!ce.choice.group?Ta.find(I=>I.group&&I.groupId===ce.choice.groupId):void 0,nc=I=>{const Re=nt.find(kt=>kt.domain==="surface");if(!I||!Re)return X(null);const De=I==="boat",lt=Qo.find(kt=>kt.id===I);if(!De&&!lt)return X(null);De&&(ge.current=ae.current);const Jo=Re.key+(De?"/boat":"/watch/"+I);X({kind:De?"boat":"crew",key:"inspect/"+Jo,id:Jo,aboard:!1,role:lt?.role??null,label:lt?.title??Jr(Re.type)})},Hi=I=>{const Re=Ta.find(De=>De.index===I);X(Re?{kind:"wildlife",key:"inspect/wildlife/"+I,choice:Re}:null)},sc=I=>{Y.current(I.id),Ee(Re=>({memberId:I.id,message:_l(I),nonce:Re.nonce+1}))},Hf=()=>{if(!It.length)return;const I=It.findIndex(Re=>Re.id===me.memberId);sc(It[(I+1)%It.length])},ic=F?.length?F:o3,{air:rc,surface:cc,subsurface:lc}=A,da=ze.useMemo(()=>Sd(tt(b,M,t,"unknown-contacts"),{air:rc,surface:cc,subsurface:lc},ic),[rc,t,ic,b,M,lc,cc]),Xi=ze.useMemo(()=>vl(ee),[ee]),zs=ze.useMemo(()=>Si(da,ee),[da,ee]),uc=ze.useMemo(()=>Mu(Xi,zs.length),[Xi,zs.length]),As=ze.useRef(null),on=ze.useMemo(()=>({starfieldSeed:Oe,season:i,currentSpeed:p,windHeading:g,windSpeed:m,seaState:s,extreme:e,live:!!O,painting:_,skyRenderer:N,skySeed:Ne,trials:D,storming:f,climate:t,time:a,region:M,regionId:v,displayedFleet:at,displayedAirWing:xt,formationPlan:nt,exerciseId:b,result:k,theme:C,celestial:Do,subsurfaceOptics:Fa,reducedMotion:Ce,contactPlan:da,lifeProfile:bt,wildlifePlan:ha,wavePlan:Nt,auroraPlan:Fo,atmospherePlan:Je,completeStarfieldPlan:oc,aircraftCount:xs,sight:{time:a,clouds:n,precipitation:o,visibility:r,seaState:s,maximumVisible:Vi.starCount,subsurfaceOptics:Fa}}),[Oe,i,p,g,m,s,e,O,_,N,Ne,D,f,t,a,M,v,at,xt,nt,b,k,C,Do,Fa,Ce,da,bt,ha,Nt,Fo,Je,oc,xs,n,o,r,Vi.starCount]),Ki=ze.useMemo(()=>Ef(on,Ie),[on,Ie]),{celestialProminence:so,celestialReflectionVisible:fc,starfieldPlan:Pt,activeBodyBrightness:Xf}=Ki,hc=ze.useMemo(()=>ie?[]:s3(Pt.stars),[ie,Pt.stars]),Kf=ze.useMemo(()=>hc.map((I,Re)=>{const De=i3(I),lt=I.population==="nebula"?.66+I.scale*1.55:.72+I.scale*1.15;return U.jsx("i",{className:`${I.population} ${I.depth} ${I.motion} ${I.prominence}`,style:{left:`${De.left}%`,top:`${De.top}%`,transform:`scale(${lt}) rotate(${I.rotation}rad)`,animationDelay:`${-Su(Re)*4.8}s`,animationDuration:`${2.4+Su(Re+97)*3.1}s`}},`${I.nebulaId??"field"}-${Re}`)}),[hc]),Zf=ze.useMemo(()=>qh(Pt),[Pt]),Nn=`${b}:${c}:${a}:${ee}:${E?"current":"planning"}`,To=fa.identity===Nn?fa.disclosure:null,an=(I,Re)=>{q(De=>Re?{identity:Nn,disclosure:I}:De.identity===Nn&&De.disclosure===I?{identity:Nn,disclosure:null}:De)},Zi=()=>{Zo(!1),q({identity:Nn,disclosure:null})},On=ze.useCallback((I,Re=!0)=>{je.current?.(fe.current,I,Re),I==="air"&&fe.current!=="air"&&!Te.current.launched&&(Te.current.launched=!0,Te.current.at=ae.current,Te.current.run++),fe.current=I,(I==="air"||I==="surface")&&We.current?.(I),he(I);const De=Si(da,I).length;wo(`View layer changed to ${I}. ${Mu(vl(I),De)}`)},[da]),Ra=ze.useCallback(I=>{if(K.current=null,ve(null),Ye.current=!1,Zo(!1),q({identity:"",disclosure:null}),W.current?.focus({preventScroll:!0}),I===fe.current){Me.current?.navigation.recenter();return}const Re=la(fe.current)&&la(I);On(I,!1),(!Re||!Me.current?.navigation.switchAboveWater(I))&&qe({layer:I})},[On,Zo,q,qe,ve]);ze.useEffect(()=>{const I=W.current,Re=de.current;if(!I||!Re||!Fe.current)return;const De=Z.current?.exerciseId===b?Z.current.state:void 0,lt=De&&Z.current?.plan===nt&&Z.current.reduced===Ce?De:hm(De,nt,ae.current,Ce);if(D){const Dt=nt.map(uo=>uo.key).join("|");Te.current.key!==Dt&&(Te.current.key=Dt,Te.current.launched=fe.current==="air",Te.current.at=ae.current,Te.current.run++)}Z.current={exerciseId:b,state:lt,plan:nt,reduced:Ce};const Jo=Fg(I.clientWidth,I.clientHeight);D&&la(fe.current)&&(Jo.near=.025);const kt=Lg({container:I,framingArea:Fe.current,fallback:Re,camera:Jo,activeCanvas:I.dataset.webgl==="ready"?re.current?.domElement:void 0,trials:D,skyTarget:lo,live:!!O,layer:Ve.layer,zoomLayer:fe.current,motion:lt,memory:be.current,reduced:Ce,leaveSubject:()=>X(null),onZoomLayer:On,onLayerStep:Dt=>Ra(wl(fe.current,Dt)),onInterrupt:()=>Pe.current?.interrupt(ae.current),transferring:()=>!!Pe.current?.active,elapsed:()=>ae.current,onStillFrame:()=>se.current?.(),onKey:wo,onTelemetry:Dt=>{const uo=Co.current;uo.heading===Dt.heading&&uo.elevation===Dt.elevation&&uo.distance===Dt.distance||(Co.current=Dt,Ht(Dt))}});return Me.current={camera:Jo,navigation:kt},D&&Ye.current&&fe.current==="stars"&&kt.findBody(),()=>{kt.dispose(),Me.current=null}},[X,D,O,b,lo,ha,nt,Ce,Ve,Ra,On]),ze.useEffect(()=>{Me.current?.navigation.refreshFallback()},[ee]),ze.useEffect(()=>{if(!Me.current||!Z.current||!W.current||!de.current||!Do||!lo)return;const I=W.current,Re=de.current,{camera:De,navigation:lt}=Me.current,Jo=Z.current.state,kt=Ie;let Dt=null,uo=()=>{};if(ue.current)return;let He=re.current;if(!He){const Se=document.createElement("canvas"),Ge=Se.getContext("webgl2",{antialias:!0,alpha:!0,stencil:!0});if(!Ge){ue.current=!0,Ct(I,"webgl","unavailable");return}try{He=new bd({canvas:Se,context:Ge,antialias:!0,alpha:!1})}catch{ue.current=!0,Ct(I,"webgl","unavailable");return}He.shadowMap.enabled=!1,He.outputColorSpace=q0,He.domElement.setAttribute("aria-hidden","true"),He.domElement.tabIndex=-1;const{trackLostContext:et,trackRestoredContext:dt}=r3(I,le);He.domElement.addEventListener("webglcontextlost",et),He.domElement.addEventListener("webglcontextrestored",dt),B.current=et,H.current=dt,I.appendChild(He.domElement),re.current=He}const mc=He.getSize(new At),Xt=Pe.current??=new Dg,Ji=oe.current??=new Jg,pa=As.current??=new yg,gc=we.current!==null&&we.current!==kt;let Ro=He.getContext().isContextLost();(!gc||Ce||Ro||!pa.current(on))&&Xt.cancel();const vc=Xt.active&&pa.select(on,kt,He,De,Ji);if(vc){const Se=He;lt.connect(Se.domElement);let Ge=0,et=0,dt=!1;const _t=()=>{dt||(dt=!0,pt.stop(),Le(Mo=>Mo+1))},st=()=>{pa.contextLost(),Xt.cancel(),Q(!1),_t()},pt=bu(Mo=>{if(Se.getContext().isContextLost())return st();et+=Math.min(1/20,Math.max(0,Mo-Ge)/1e3),Ge=Mo,Xt.approach(Se,fe.current,ae.current,et),vc()&&_t()}),_o=()=>{dt||document.hidden||V.current?pt.stop():(Ge=performance.now(),pt.start())};return je.current=(Mo,Vs,fn)=>{!Xt.active||document.hidden||V.current||dt||Xt.capture(Se,Mo,Vs,fn,ae.current,()=>{Xt.approach(Se,Mo,ae.current,et)})},G.current=_o,document.addEventListener("visibilitychange",_o),Se.domElement.addEventListener("webglcontextlost",st),_o(),()=>{pt.stop(),G.current=null,je.current=null,document.removeEventListener("visibilitychange",_o),Se.domElement.removeEventListener("webglcontextlost",st)}}we.current=kt;const er=yi(I,kt),yc=He.getPixelRatio()!==er||mc.x!==I.clientWidth||mc.y!==I.clientHeight;let Cs=I.clientWidth,Ds=I.clientHeight,Fs=yc&&Xt.active;yc&&!Fs&&a0(He,I.clientWidth,I.clientHeight,er);const Ts=Wf(()=>new Wg(He),2500);let tr,wc=()=>{},xc=()=>{};const or=()=>{As.current?.contextLost(),Xt.cancel(),Ts.dispose(),tr=void 0,Dt=null,Ro=!0,Q(!1),wc(),lt.connect(Re),Ct(I,"webgl","unavailable"),delete I.dataset.renderedLayer,delete I.dataset.renderedTheme},bc=Se=>{Se.preventDefault(),or()},Mc=()=>{Ro=!1,lt.connect(He.domElement),Ct(I,"webgl","initializing"),xc()};He.domElement.addEventListener("webglcontextlost",bc),He.domElement.addEventListener("webglcontextrestored",Mc),(Ro||!gc||I.dataset.webgl!=="ready")&&Ct(I,"webgl",Ro?"unavailable":"initializing"),lt.connect(Ro?Re:He.domElement);const Rs=pa.activate(on,kt,Ji,Ki),{skyCanopy:nn,setAboveWaterView:kc,water:ar,waterGeometry:Sc,crestClock:ah,foamMesh:nr,auroraEngine:nh,underseaSilt:sr,seaCreatures:Es,seabed:Eo,wildlife:ir,ships:Lo,aircraft:ma,atmosphere:zc,starfield:Ea,sunLight:ea,sunAirDirection:rr,sunDirection:sh,moonDirection:ih,sunDisk:Ls,moonDisk:js,scene:jo,shadows:sn,surge:qn,oceanEvent:rh,dreamSubjects:cr,formationSubjects:Is,formationEffects:ch,surfaceHeight:lh,boats:_s,weather:uh,watch:Un,wakes:Ac,moveOcean:Pc}=Rs;Rs.refresh.paint=()=>uo(),He.shadowMap.enabled=sn,sn&&(He.shadowMap.type=Md);let La=0;if(Eo&&(Gi.current=Se=>Eo.choice(Se?Eo.specimen(Se):-1),I.dataset.seafloorResidents=String(Eo.count)),Es.length){const Se=[b,v,L,...nt.map(Ge=>Ge.key)].join("/");bs.current?.key!==Se&&(bs.current={key:Se,...lt.openingSightline()}),Lp(Es,bs.current.eye,bs.current.target)}We.current=kc,(fe.current==="surface"||fe.current==="air")&&kc(fe.current);const Cc=Se=>{const{reason:Ge,id:et}=Se.detail;Ge==="playing"&&Un.whistle(ae.current,et==="doubt")};D&&window.addEventListener("sea-whistle-state",Cc),Ct(I,"watchWeather",uh),br(Ea,er,window.devicePixelRatio);const lr=zg(ir,Es),Vn=new J;let Io=0;const $s=ar.material.userData.seaWindow;let Dc=sn?ea.shadow.camera.right:0;const ur=new Map,fh=new Map(Lo.map(Se=>[Se.userData.formationUnit.key,Se])),hh=Ae.current?.exerciseId===b?Ae.current.plan:void 0,fr=Ag(nt,D?0:ae.current,D?void 0:hh,!D&&Ce);D||(Ae.current={exerciseId:b,plan:fr});const ja=ma.map(Se=>{const Ge=Se.userData.formationUnit,et=fr.get(Ge.key),dt=Di(Jo.get(Ge.key));return{unit:Ge,entry:et,ship:et&&fh.get(et.launch.hostKey),profile:In(Ge.type),sample:dt}});Ct(I,"watchkeepers",String(Un.count)),Ct(I,"embarked",String(fr.size)),Ct(I,"flightHost",ja[0]?.entry?.launch.hostKey??"");const Fc=te.current,fo=Fc??new Zg(He,[]);te.current=fo,Fc||(R.current=le.current);const Tc=()=>{R.current!==le.current&&(fo.handleContextRestored(),R.current=le.current)};Tc(),fo.setSubjects(cr);const rn=new pu,Ws=new pu,dh=(Se,Ge,et,dt)=>Ws.consider(Se,Ge,et,dt),ga={id:-1,x:0,y:0},ph=[...Un.subjects,..._s.subjects].map(Se=>({member:Se,target:{kind:Se.role?"crew":"boat",key:"inspect/"+Se.id,id:Se.id,label:Se.title??(Se.role?Z0[Se.role]:Jr(Se.unit.type)),role:Se.role,aboard:Se.aboard}})),mh=Ta.map(Se=>({kind:"wildlife",key:"inspect/wildlife/"+Se.index,choice:Se})),gh=ja.map(({unit:Se},Ge)=>({kind:"aircraft",key:"inspect/"+Se.key,index:Ge,label:(C0.includes(Se.type)?"Rotorcraft ":"Fixed-wing ")+(Se.ordinal+1)})),hr=new J,Rc=ja.map(({unit:Se})=>Se.type.includes("uncrewed")?.78:1),Ec=Se=>{const Ge=He.domElement.getBoundingClientRect();if(!Ge.width||!Ge.height)return null;rn.begin(De,Se.clientX-Ge.left,Se.clientY-Ge.top,Ge.width,Ge.height,Se.pointerType!=="mouse");for(const{member:et,target:dt}of ph)et.visible&&rn.consider(dt,et.point,et.height*(et.role?.62:.5));for(const et of mh){const dt=lr.sample(et.choice.index);dt?.animal.visible&&rn.consider(et,dt.point,dt.radius,dt.group)}for(let et=0;et<ma.length;et++){const dt=ma[et];if(!dt.visible)continue;const _t=Rc[et]*dt.scale.x;hr.copy(dt.position),hr.y+=.074*_t,rn.consider(gh[et],hr,.78*_t)}return!rn.hit&&Eo&&(Ws.begin(De,Se.clientX-Ge.left,Se.clientY-Ge.top,Ge.width,Ge.height,Se.pointerType!=="mouse"),Eo.pick(dh),Ws.hit!==null)?Eo.choice(Ws.hit):rn.hit},Lc=Se=>{Bd(Se,ae.current);const Ge={kind:Se.userData.kind,medium:Se.userData.medium,restingPose:!!Se.userData.restingPose};Ee(et=>({memberId:String(Se.userData.memberId),message:_l(Ge),nonce:et.nonce+1})),I.dataset.wildlifeLastReaction=String(Se.userData.kind),uo()};Y.current=Se=>{const Ge=ir.find(et=>et.userData.memberId===Se);Ge&&Lc(Ge)};let jc=-1/0;const Gn=()=>{ga.id=-1},Ic=Se=>{if(Se.button!==0||!Se.isPrimary)return Gn();ga.id=Se.pointerId,ga.x=Se.clientX,ga.y=Se.clientY},_c=Se=>Math.hypot(Se.clientX-ga.x,Se.clientY-ga.y)>7,$c=Se=>{if(Se.pointerId!==ga.id||(Gn(),_c(Se)))return;const Ge=Ec(Se);if(Ge){if(Se.preventDefault(),Ge.kind==="wildlife"&&!Ge.choice.group){const et=lr.sample(Ge.choice.index);et&&Lc(et.animal)}X(Ge)}},Wc=Se=>{Se.pointerId===ga.id&&_c(Se)&&Gn(),!(Se.buttons||Se.pointerType!=="mouse"||Se.timeStamp-jc<32)&&(jc=Se.timeStamp,He.domElement.style.cursor=Ec(Se)?"pointer":"grab")};He.domElement.addEventListener("pointerdown",Ic),He.domElement.addEventListener("pointercancel",Gn),He.domElement.addEventListener("pointerup",$c),He.domElement.addEventListener("pointermove",Wc);let Bc=-1/0;const Nc=new yt,cn=Nt.components[0],vh=new ca().setFromEuler(new _i(-Math.PI/2,0,Math.atan2(cn.directionY,cn.directionX)+Math.PI/2)),Oc=new J,qc=new J,Uc=new J,yh=Um(Nt);let dr=0;const Vc=new yt,Yn=new J,Bs=new Map,ln=new J;let Gc=0,Hn=1/0;const pr=wg(jo,Is),Yc=Lo.map(Se=>{const Ge=Se.userData.formationUnit,et=Jo.get(Ge.key),dt=Di(et),_t=!O&&!et.target.drill&&!et.duration?dt(0,Ce):null;return{unit:Ge,sample:_t?()=>_t:dt,liveIndex:O?Hd.findIndex(pt=>pt===Ge.type):-1}}),wh=cn.angularSpeed/Math.max(.1,cn.frequency);Ct(I,"formationUnits",String(Is.length));let Hc=-1,Xc=-1,mr=-1,gr=NaN,Kc="",Zc="",Qc="";const Jc=()=>fo.render(jo,De,Ea?.root),Ns=nn&&nn.material.userData.paintable&&!Ce?vg(He,nn,jo,De,Jc,lt.forecastSky):null,el=()=>{xg(jo),Hn<Io*10?(fl(Ea,De),Ts.acquire().render(jo,De,Hn,Io*.46)):(Ts.idle(),fl(Ea,De),Ns?Ns.draw(lt.orbitRadius,Xt.startsAtBottom):Jc())},tl=()=>{Xt.active?Xt.blend(He,fe.current,ae.current,el,(a==="day"||!cr.length)&&Hn>=Io*10):el()};je.current=(Se,Ge,et)=>{Ce||V.current||Ro||document.hidden||Dt===null||Xt.capture(He,Se,Ge,et,ae.current,()=>{const _t=(da.contacts.length?jo.getObjectsByProperty("name","disclosed-contact"):[]).filter(pt=>pt.visible);for(const pt of _t)pt.visible=!1;const st=De.position.y;De.position.y=Gc;try{tl()}finally{De.position.y=st;for(const pt of _t)pt.visible=!0}})};const Os=He.getContext(),vr=Qg(Os,kt),xh=[Os.DEPTH],ol=Se=>{if(V.current){Dt=null;return}if(Ro){Dt=null;return}if(He.getContext().isContextLost()){or();return}if(document.hidden||!I.clientWidth||!I.clientHeight){Dt=null;return}if(!un&&!vr.ready(Se)||(lt.beforeDisplayFrame(Se),fe.current!==kt&&!(kt==="surface"&&fe.current==="air")))return;if(Fs){Fs=!1;const $e=yi(I,kt);br(Ea,$e,window.devicePixelRatio),Cs=I.clientWidth,Ds=I.clientHeight,a0(He,Cs,Ds,$e),Xt.push(1/120)}const Ge=Dt===null?1/60:Math.min(.25,Math.max(0,Se-Dt)/1e3);!Ce&&Dt!==null&&(ae.current+=Ge),Dt=Ce&&!O?null:Se;const et=O?j0(.34,Ge):0,dt=O?j0(.16,Ge):0,_t=kt==="surface"&&fe.current==="air"?"air":kt,st=ae.current,pt=Ce?0:st;dr=Ce?9:st-xe.current,Rs.surgeClock.value=La=qm(dr),rh?.(qn?La:dr),pr.begin();let _o=0;for(let $e=0;$e<Lo.length;$e++){const Xe=Lo[$e],{unit:$t,liveIndex:Qt}=Yc[$e],Mt=Yc[$e].sample(st,Ce);if(O){const ko=O.current.boats[$t.ordinal*3+Qt];if(ko){const Ia=$t.ordinal===0?-1:1,ho=(ko.position-1)*4.65,Ys=Xe.userData.liveZ===void 0?ho:Xe.userData.liveZ+(ho-Xe.userData.liveZ)*et;Xe.userData.liveZ=Ys;const _a=(Ia<0?0:Math.PI)-Math.sign(ko.lane-ko.position)*(Ia<0?1:-1)*1.12,hn=Xe.userData.liveAngle??_a;Xe.userData.liveAngle=hn+dt*Math.atan2(Math.sin(_a-hn),Math.cos(_a-hn)),Mt.position[0]=Ia*(1.8+2.55*Qt),Mt.position[1]=0,Mt.position[2]=Ys,Mt.heading=Xe.userData.liveAngle,Mt.visualScale=.74}}Bs.set($t.key,Mt),Mt.moving&&(_o+=1),mu(Xe,Mt),Fl(Xe,Mt.motionStrength);const Tt=Xe;if(Tt.userData.baseY>=0&&ar.visible){const ko=yh(Tt.position.x,-Tt.position.z,pt,qn?La:void 0);Tt.position.y=Tt.userData.baseY*Tt.scale.y+ko.height,Vm(Tt.rotation,ko)}else Tt.position.y=Tt.userData.baseY+(Ce?0:Math.sin(st*.72+$e)*.035);pr.publish(Tt);const Jt=Tt.userData.ring;Jt&&(D||Tt.userData.wake)?Jt.visible=!1:Jt&&Jt.scale.setScalar(Ce?1:1+Math.sin(st*1.5+$e)*.07)}Io=0,ur.clear();const Mo=D&&!Te.current.launched,Vs=Mo?0:Ce?1/0:st-Te.current.at;let fn="none";for(let $e=0;$e<ma.length;$e++){const Xe=ma[$e],{unit:$t,entry:Qt,ship:Mt,profile:Tt}=ja[$e];if(Xe.visible=!!Mt&&!!Qt,!Mt||!Qt)continue;const{launch:Jt,at:ko,speed:Ia}=Qt,ho=((D?Vs:st)-ko)*Ia;if(ho<0){Xe.visible=!1;continue}const Ys=ho+Jt.start,_a=Xe.userData.rotor,hn=ja[$e].sample(st,Ce,_a&&!Ce?Math.sin(st*.82+$e)*.035:0),dn=A2(Jt,Mt,hn,Ys,Bs.get(Jt.hostKey),Ia,hn);if(Xe.visible=!!dn,!dn)continue;$e||(fn=ho<1.45?"deck":ho<Jt.duration?"launch":"flight");const rl=ho<3.3;if(Xe.userData.atDeck=rl,!Mo&&ho<4){const Mh=ke.smoothstep(ho,0,.69)*(1-ke.smoothstep(ho,3.3,4));ur.set(Jt.hostKey,Mh)}Xe.userData.ring&&(Xe.userData.ring.visible=!D&&!rl),dn.moving&&_o++,mu(Xe,dn),pr.publish(Xe),Bs.set($t.key,dn),Fl(Xe,dn.motionStrength),_a&&(_a.rotation.y=Ce||Mo?0:Math.max(0,ho)/Ia*8.5*Tt.propulsorRate)}Hc!==_o&&(Hc=_o,Ct(I,"formationMoving",String(_o))),Kc!==fn&&(Kc=fn,Ct(I,"departure",fn)),Pc?.(pt,La);const Xn=D?ge.current===null?null:st-ge.current:O?null:st%48;_s.update(pt,Xn,Ce,!D);const yr=Xn===null?"stowed":Ce?"deployed":Xn<2.5?"lowering":Xn<13.5?"underway":Xn<16?"recovering":"stowed";Zc!==yr&&(Zc=yr,Ct(I,"shipBoat",yr)),sn&&Lo.length===1&&(ea.target.position.copy(Lo[0].position),ea.position.copy(ea.target.position).addScaledVector(rr,60)),ig(ch,st,Ce,Bs),H0(Es,st,Ce),Nd(ir,Nt,st,Ce,lh);const mt=K.current;if($s&&($s.value=0),mt?.kind==="seafloor"&&Eo){const $e=Eo.track(mt.index,pt);$e&&lt.follow(mt.key,$e.point,$e.distance,$e.phi,$e.theta,st)}else if(mt?.kind==="wildlife"){const $e=lr.sample(mt.choice.index);if($e){const{point:Xe,radius:$t,heading:Qt,group:Mt}=$e,Tt=mt.choice.medium==="surface",Jt=mt.choice.medium==="ice"&&mt.choice.kind==="penguin",ko=Mt?Jt?.82:1.06:Tt?.97:Jt?1.32:1.22;lt.follow(mt.key,Xe,$t*(Mt?3.72:3.92),ko,Mt?.82:Qt+(Jt?.54:.69),st),$s&&Tt&&($s.value=1-ke.smoothstep(De.position.distanceTo(Xe),Math.max(.52,$t*5),Math.max(1.7,$t*10))),!Mt&&kt!=="subsurface"&&!Tt&&(Io=$t*2,Vn.copy(Xe))}}else if(mt?.kind==="crew"||mt?.kind==="boat"){const $e=mt.role?Un.track(mt.id,pt):_s.track(mt.id);$e&&(mt.role&&(Io=$e.height,Vn.copy($e.point)),lt.follow(mt.key,$e.point,$e.distance,mt.role?1.39:1.12,$e.yaw,st))}else if(mt?.kind==="aircraft"){const $e=ma[mt.index];if($e?.visible){const Xe=Rc[mt.index]*$e.scale.x;ln.copy($e.position),ln.y+=.074*Xe,lt.follow(mt.key,ln,Xe*2.12,1.22,$e.rotation.y+.84,st)}}else if(D&&L==="solo"&&_t==="air"&&lt.automaticFlight&&ma[0]?.visible){const $e=ma[0],Xe=ke.smoothstep(Vs,2.8,6.9),$t=ja[0].entry?.launch.vertical&&ja[0].entry.launch.deck[2]===0,Qt=ke.lerp($t?1.46:1.68,2.83,Xe),Mt=$t?.5+.32*Xe:2.48-.3*Xe;ln.copy($e.position),ln.y+=.074,lt.follow("air-"+Te.current.run,ln,Qt,1.245+.245*Xe,Mt,st)}Eo?.update(De,pt,mt?.kind==="seafloor"?mt.index:-1);const sl=De.position.y;if(qn&&_t==="surface"&&!mt){const $e=Aa(De.position.x,-De.position.z,La),Xe=Lo[0],$t=Xe?Aa(Xe.position.x,-Xe.position.z,La):0;De.position.y=Math.max($e+.65,sl+.84*$t+.16*$e)}if(Em(zc,Je,st,Ce),pp(cr,st,Ce),nn&&(nn.position.copy(De.position),nn.material.userData.skyClock.value=pt),Ls&&(Ls.userData.clock.value=pt),js&&(js.userData.clock.value=pt),jo.fog instanceof Ou&&kt!=="subsurface"){De.getWorldDirection(Uc);const $e=Math.asin(Math.max(-1,Math.min(1,Uc.y)))*180/Math.PI;jo.fog.density=Od(Je,$e,De.position.y),gr!==jo.fog.density&&(gr=jo.fog.density,Ct(I,"fogDensity",gr.toFixed(5)))}if(sr&&(sr.rotation.y=Ce?0:Math.sin(st*.045)*.035,sr.position.x=Ce?0:Math.sin(st*.08)*.12),Gh(Ea,st,Ce,De.position),ar.visible&&Pc){ah.value=pt;for(let $e=0;$e<Ac.length;$e++)K1(Ac[$e],Sc);sn&&(Ce||st-Bc>=.45)&&(Gm(Sc),Bc=st)}if(nr){for(let $e=0;$e<Nt.foamPatches.length;$e++){const Xe=Nt.foamPatches[$e],$t=pt*wh+Xe.phaseOffset*.31,Qt=ke.euclideanModulo(Xe.x+cn.directionX*$t+42,84)-42,Mt=ke.euclideanModulo(Xe.y+cn.directionY*$t+42,84)-42,Tt=U0(Nt,Qt,Mt,pt)+.035;Oc.set(Qt,Tt+(qn?Aa(Qt,Mt,La):0),-Mt),qc.set(Xe.scale*(1.3+Nt.whitecapFraction),Xe.scale*.42,1),Nc.compose(Oc,vh,qc),nr.setMatrixAt($e,Nc)}nr.instanceMatrix.needsUpdate=!0}np(nh,st,Ce),Ls&&Ls.position.copy(De.position).addScaledVector(sh,so.distance),js&&js.position.copy(De.position).addScaledVector(ih,so.distance),De.updateMatrixWorld(),_s.cull(De);const il=zc.stormLight?.material,wr=Je.stormLight;Un.update(De,He.domElement.height,pt,ur,mt?.kind==="crew"?mt.id:null,il instanceof wt?(il.opacity-wr.baseOpacity)/Math.max(.001,wr.peakOpacity-wr.baseOpacity):0,qn);let Gs=0;Vc.multiplyMatrices(De.projectionMatrix,De.matrixWorldInverse);for(const $e of Is)!$e.visible||!J0($e.userData.formationUnit,_t)||(Yn.copy($e.position).applyMatrix4(Vc),Math.abs(Yn.x)<=1&&Math.abs(Yn.y)<=1&&Yn.z>=-1&&Yn.z<=1&&(Gs+=1));Xc!==Gs&&(Xc=Gs,Ct(I,"formationVisible",String(Gs))),Hn=Io?De.position.distanceTo(Vn):1/0;const Kn=Hn<Io*10;if(sn){const $e=Kn?Io*5:Lo.length===1?3.1:15;if($e!==Dc){Dc=$e;const Xe=ea.shadow;Xe.bias=Kn?-4e-6:-7e-5,Xe.normalBias=Kn?Io*.0035:Lo.length===1?.004:.012,Object.assign(Xe.camera,{left:-$e,right:$e,bottom:-$e,top:$e}),Xe.camera.updateProjectionMatrix(),!Kn&&Lo.length>1&&(ea.target.position.set(0,0,0),ea.position.copy(rr).multiplyScalar(60))}Kn&&(ea.target.position.copy(Vn),ea.position.copy(Vn).addScaledVector(rr,60))}if(Gc=De.position.y,tl(),Os.invalidateFramebuffer(Os.FRAMEBUFFER,xh),De.position.y=sl,He.getContext().isContextLost()){or();return}un||vr.submit(fo.status==="sampled-radial-native-color"||fo.status==="partial-core-only-budget"||Is.length>=64),Qc!==fo.status&&(Qc=fo.status,Ct(I,"dreamGlowProfile",fo.status)),mr!==fo.renderedSubjects&&(mr=fo.renderedSubjects,Ct(I,"dreamGlowSources",String(mr))),tr!==_t&&(pa.presented(),tr=_t,Ct(I,"renderedLayer",_t),Ct(I,"renderedTheme",C),Ct(I,"webgl","ready"),(D||O)&&Q(!0))},qs=bu(ol);wc=qs.stop;const un=Ce&&!O;lt.useRenderClock(!un),un&&(uo=()=>ol(0),se.current=uo);function Us(){Dt=null,document.hidden||V.current||Ro?qs.stop():un?uo():qs.start(),document.hidden||V.current||Ro||un?pa.pause():pa.prepare(He,De,Ji,Xt)}xc=()=>{Ns?.dispose(),Tc(),Us()};const al=()=>Us();document.addEventListener("visibilitychange",al),G.current=Us,Us();const bh=()=>{if(Fs||!I.clientWidth||!I.clientHeight||Cs===I.clientWidth&&Ds===I.clientHeight&&He.getPixelRatio()===yi(I,kt))return;const Se=yi(I,kt);br(Ea,Se,window.devicePixelRatio),a0(He,I.clientWidth,I.clientHeight,Se),Cs=I.clientWidth,Ds=I.clientHeight,uo()},nl=new ResizeObserver(bh);return nl.observe(I),()=>{qs.stop(),lt.useRenderClock(!1),vr.clear(),nl.disconnect(),G.current=null,se.current=null,je.current=null,We.current=null,He.domElement.removeEventListener("pointerdown",Ic),He.domElement.removeEventListener("pointercancel",Gn),He.domElement.removeEventListener("pointerup",$c),He.domElement.removeEventListener("pointermove",Wc),He.domElement.removeEventListener("webglcontextlost",bc),He.domElement.removeEventListener("webglcontextrestored",Mc),document.removeEventListener("visibilitychange",al),He.domElement.style.removeProperty("cursor"),Y.current=()=>{},delete I.dataset.renderedLayer,delete I.dataset.renderedTheme,Gi.current=null,delete I.dataset.seafloorResidents,Rs.refresh.paint=null,Ns?.dispose(),Ts.dispose(),fo.clearSubjects(),delete I.dataset.dreamGlowProfile,delete I.dataset.dreamGlowSources,delete I.dataset.watchkeepers,delete I.dataset.watchWeather,D&&window.removeEventListener("sea-whistle-state",Cc),delete I.dataset.embarked,delete I.dataset.flightHost,delete I.dataset.departure,delete I.dataset.shipBoat,delete I.dataset.formationUnits,delete I.dataset.formationMoving,delete I.dataset.formationVisible,pa.pause()}},[X,on,Ki,m,Ta,e,O,L,D,t,a,v,at,xt,nt,b,C,Ie,Ve,Do,lo,so,Ce,da,Nt,Fo,Je,Ra,On,ye]),ze.useEffect(()=>()=>{const I=re.current,Re=W.current;if(As.current?.dispose(),As.current=null,te.current?.dispose(),te.current=null,Pe.current?.dispose(),Pe.current=null,oe.current?.dispose(),oe.current=null,I){const De=B.current,lt=H.current;De&&I.domElement.removeEventListener("webglcontextlost",De),lt&&I.domElement.removeEventListener("webglcontextrestored",lt),I.renderLists.dispose(),I.dispose(),I.forceContextLoss(),I.domElement.parentNode&&I.domElement.parentNode.removeChild(I.domElement)}re.current=null,B.current=null,H.current=null,le.current=0,R.current=0,ue.current=!1,Re&&delete Re.dataset.webgl},[]);const Qf=I=>{I.key!=="PageUp"&&I.key!=="PageDown"||(I.preventDefault(),Ra(wl(ee,I.key==="PageUp"?-1:1)))},Jf=ee==="subsurface"?Fa.activeBodyVisible?`${Ut==="sun"?"Sun":"Moon"} light is seen directly through the water surface—not as a reflection`:`${Ut==="sun"?"Sun":"Moon"} light does not pass the modeled water-and-weather sightline in this view`:lo.aboveHorizon?lo.aboveHorizon&&(ee==="surface"||ee==="air"||ee==="sky")?`The ${Ut} is direct; the broken facets on the water are its reflection`:`The ${Ut} is a direct sky sightline, not a reflection`:`The ${Ut} is not visible because it is below the horizon`,eh=l0(a,Je.fog.horizonDensity),dc=ke.degToRad(Do.sun.azimuth-Ke.heading),Qi=Cu(a,ee,Pt.nebulae.length,Je.fog.horizonDensity,Je.clouds.regime),pc=Au(C,a,Je.fog.horizonDensity),th=ee==="stars"?pc.transmission:C==="light"?.21:.06,oh=Du(ee,bo)*pc.exposure,Ps=ee!=="subsurface"?ms(gs[C][a],C,a,Je.fog.horizonDensity).map(I=>`#${I.toString(16).padStart(6,"0")}`):null;return U.jsxs("div",{"data-sea-event":e??void 0,className:`battlefield-canvas layer-${ee}`,"data-hud-open":To??"none","data-plot-menu":co?"open":"closed",onKeyDownCapture:I=>{I.key==="Escape"&&co&&ro.current?.offsetParent&&(I.stopPropagation(),Zi(),ro.current.focus())},"data-focused-subject":ce?.key,"data-starfield-seed":Pt.seed,"data-starfield-stars":Pt.stars.length,"data-starfield-near":Pt.counts.near,"data-starfield-far":Pt.counts.far,"data-starfield-still":Pt.counts.still,"data-starfield-swirling":Pt.counts.swirling,"data-starfield-field-stars":Pt.counts.field,"data-starfield-nebula-stars":Pt.counts.nebula,"data-sky-seed":Ne,"data-sky-painting":_,"data-sky-renderer":N,"data-trial-drill":D?L:void 0,"data-starfield-nebulae":Pt.nebulae.length,"data-starfield-meshes":Pt.stars.length>0?Mr.maxMeshes:0,"data-starfield-occlusion":"scene-depth","data-starfield-appearance":Pt.appearance,"data-starfield-animation":Ce?"still":"alive-bounded-wander","data-sky-canopy":ee==="subsurface"?"subsurface":"faceted-pastel-gradient","data-sky-twilight-warmth":ee==="subsurface"?"0":l0(a,Je.fog.horizonDensity).toFixed(3),"data-time":a,"data-dream-emission":a==="day"?"off":Ce?"still":"breathing","data-dream-emission-halo":a==="day"?"none":"shape-derived-radial-convolution","data-dream-emission-fallback":"core-only-reduced-profile","data-dream-emission-occlusion":"scene-depth-fog-waves","data-dream-emission-max-halo-meshes":wi.maxHaloMeshes,"data-dream-emission-halo-meshes":0,"data-weather-tier":Je.precipitation.tier,"data-fog-class":Je.fog.classification,"data-fog-banks":Je.fog.banks.length,"data-fog-density":Je.fog.horizonDensity.toFixed(5),"data-cloud-regime":Je.clouds.regime,"data-cloud-masses":Je.clouds.masses.length,"data-cloud-lobes":Je.clouds.lobeCount,"data-cloud-geometry":Je.clouds.masses.length?"cohesive-faceted-shells":"none","data-cloud-motion":Je.clouds.masses.length?Ce?"still":"bounded-drifting-breathing-morphing":"none","data-precipitation-presentation":Je.precipitation.presentation,"data-precipitation-source":"cloud-bases","data-precipitation-cells":Je.precipitation.cells.length,"data-precipitation-particle-size":Je.precipitation.particleSize.toFixed(2),"data-precipitation-fall-speed":Je.precipitation.fallSpeed.toFixed(2),"data-precipitation-streak-length":Je.precipitation.streakLength.toFixed(2),"data-precipitation-rendered":o!=="none"&&An(ee)?o:"none","data-precipitation-particles":An(ee)?Je.precipitation.particleCount:0,"data-rain-curtains":An(ee)?Je.precipitation.curtainCount:0,"data-storm-light":Je.stormLight.visible?"localized-non-flashing":"none","data-subsurface-aperture":Fa.surfaceApertureOpen?"open":"closed","data-celestial-visible":so.renderInScene?"true":"false","data-celestial-appearance":so.renderInScene?so.appearance:"not visible","data-celestial-reflection":fc?Ut:"none","data-moon-phase-geometry":Ut==="moon"?"illuminated-facets-only":"not-active","data-moon-dark-side":Ut==="moon"?"transparent":"not-active","data-wave-components":Nt.components.length,"data-wave-foam-patches":Nt.foamPatches.length,"data-wave-heading":Math.round(Nt.travelHeading),"data-wave-peak-to-trough":Nt.peakToTrough,"data-aurora":bo?Fo.hemisphere:"none","data-aurora-bands":bo?Fo.bands.length:0,"data-aurora-geometry":bo?"domain-warp-spline-multiveils":"none","data-aurora-engine":bo?"fastnoise-lite-domain-warp-mit-adaptation":"none","data-aurora-motion":bo?Ce?"still":"snaking-wavering-breathing":"none","data-aurora-darkness":Fo.darknessMultiplier.toFixed(2),"data-render-scheduling":Ce?"event-driven":"animated","data-contact-domain":Xi??"none","data-visible-unknown-contacts":zs.length,"data-habitat":Ie==="subsurface"?bt.key:void 0,"data-seafloor":Ie==="subsurface"?tn.habitat.name:void 0,"data-fish-species":Ie==="subsurface"?bt.fishLabel:void 0,"data-fish-schools":Ie==="subsurface"?ks:void 0,"data-fish-individuals":Ie==="subsurface"?bt.schoolCount+bt.solitaryCount:void 0,"data-wildlife-groups":new Set(It.map(I=>I.groupId)).size,"data-wildlife-individuals":It.length,"data-wildlife-proximity":ha.proximityToLand,"data-wildlife-status":"environmental-nontactical","data-wildlife-engine":It.length?"articulated-low-poly-wildlife":"none","data-wildlife-motion":It.length?Ce?"active-pose-frozen":"bounded-route-active":"none","data-wildlife-route":It.length?"coordinated-ecological-groups":"none","data-wildlife-resting-penguins":It.filter(I=>I.kind==="penguin"&&I.restingPose).length,"data-wildlife-interaction":It.length?"click-or-keyboard-greeting":"none","data-wildlife-last-reaction":me.memberId||"none",ref:W,role:"group",tabIndex:0,"aria-label":"Interactive three-dimensional tactical plot","aria-describedby":`battlefield-state-note sky-model-note environment-visual-note weather-visual-note contact-visual-note wave-visual-note${It.length?" wildlife-visual-note":""}${Pt.stars.length>0||Pt.nebulae.length>0?" starfield-visual-note":""}${bo?" aurora-visual-note":""}${ee==="subsurface"?" subsurface-optics-note":""}`,"aria-keyshortcuts":`ArrowLeft ArrowRight ArrowUp ArrowDown + - PageUp PageDown${Da?" F":""}`,onKeyDown:Qf,children:[U.jsx("div",{ref:Fe,className:"plot-framing-area","aria-hidden":"true",style:{position:"absolute",left:"var(--battlefield-safe-left, 0px)",right:"var(--battlefield-safe-right, 0px)",height:0,pointerEvents:"none"}}),U.jsx("div",{ref:de,className:"fallback-scene","aria-hidden":"true",children:U.jsxs("div",{className:"fallback-layers",children:[Ps&&U.jsx("div",{className:"fallback-warm-sky",style:{background:`radial-gradient(ellipse at ${50+85*Math.sin(dc)}% 95%, rgba(255,195,138,${eh*(.14+.18*Math.max(0,Math.cos(dc)))}), transparent 56%), linear-gradient(180deg, ${Ps[0]}, ${Ps[1]} 64%, ${Ps[2]})`}}),U.jsxs("div",{className:"fallback-stars",style:{opacity:Fu(ee,a)},children:[!ie&&Qi>0&&U.jsx("div",{className:"fallback-night-wash",style:{opacity:Qi*(1-th),filter:`brightness(${oh**(1/2.2)})`},children:U.jsx("div",{style:{backgroundImage:t3,transform:Vh(Ke.heading,Ke.elevation)}})}),Kf]}),Ut==="sun"&&so.renderInScene&&ee!=="subsurface"&&U.jsx("div",{className:"fallback-sun","data-tangent":wf(so)*so.haloRadius/so.distance,style:{opacity:ee==="stars"?1:Math.exp(-((so.distance*Je.fog.horizonDensity)**2))},children:U.jsx("i",{style:{width:`${100*so.bodyRadius/so.haloRadius}%`}})}),bo&&U.jsx("div",{className:"fallback-aurora",style:{mixBlendMode:"normal"},children:Fo.bands.map((I,Re)=>U.jsx("i",{style:{left:`${Math.max(-105,Math.min(78,-23+I.x*.94))}%`,top:`${Math.max(-22,37-I.height*(ee==="surface"?.81:.78))}%`,width:`${Math.max(128,I.width*1.63)}%`,minWidth:0,height:`${Math.max(23,I.verticalSpan*4.6)}%`,WebkitMaskImage:"linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",maskImage:"linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",WebkitMaskComposite:"source-in",maskComposite:"intersect","--aurora-color":`#${I.color.toString(16).padStart(6,"0")}`,"--aurora-accent":`#${I.accentColor.toString(16).padStart(6,"0")}`,"--aurora-lower-edge":`#${I.lowerEdgeColor.toString(16).padStart(6,"0")}`,"--aurora-opacity":Math.min(.94,I.opacity*1.85)*Yu(I.layer),"--aurora-duration":`${Math.round(I.primaryPeriod)}s`,"--aurora-phase":`${-I.phase*3}s`,"--aurora-depth":`${(Re-(Fo.bands.length-1)/2)*24}px`,"--aurora-tilt":`${I.tilt}rad`},children:U.jsx("canvas",{ref:e3,"data-phase":I.phase,"data-color":`#${I.color.toString(16).padStart(6,"0")}`,"data-accent":`#${I.accentColor.toString(16).padStart(6,"0")}`,"data-lower":`#${I.lowerEdgeColor.toString(16).padStart(6,"0")}`},I.phase)},Re))}),U.jsx("div",{className:`fallback-clouds ${Je.clouds.regime}`,children:Je.clouds.masses.map((I,Re)=>U.jsx("i",{style:{left:`${Math.max(-18,Math.min(92,46+I.x*1.75))}%`,top:`${Math.max(1,38-I.y*2.35)}%`,width:`${Math.max(11,I.scaleX*2.5)}%`,height:`${Math.max(5,I.scaleY*4.25)}%`,opacity:I.opacity,"--cloud-duration":`${Math.round(30+1/I.breathSpeed)}s`,"--cloud-drift-x":`${(Je.clouds.driftX>=0?1:-1)*(5+I.driftScale*3)}%`,"--cloud-phase":`${-I.phase*4}s`}},Re))}),U.jsx("div",{className:`fallback-fog ${Je.fog.classification}`,children:Je.fog.banks.map((I,Re)=>U.jsx("i",{style:{left:`${Math.max(-15,Math.min(95,50+I.x*1.8))}%`,top:`${46+Re*6}%`,width:`${Math.max(24,I.scaleX*4)}%`,opacity:I.opacity,animationDelay:`${-I.phase*2}s`}},Re))}),U.jsx("div",{className:"fallback-horizon"}),fc&&U.jsxs("div",{className:`fallback-celestial-reflection ${Ut}`,style:{opacity:Math.sqrt(Xf)},children:[U.jsx("i",{}),U.jsx("i",{}),U.jsx("i",{}),U.jsx("i",{}),U.jsx("i",{})]}),U.jsx("div",{className:`fallback-waves ${f?"storm":o}`,style:{"--wave-duration":`${Math.max(2.8,8/Nt.components[0].angularSpeed)}s`}}),f&&h&&U.jsx("i",{className:"fallback-lightning"}),U.jsx("div",{className:"fallback-grid",style:{transform:`rotateX(64deg) rotateZ(${-Ke.heading}deg)`}}),t!=="ocean"&&(ee==="air"||ee==="surface")&&Array.from({length:9},(I,Re)=>U.jsx("i",{className:`ice-floe ice-${Re+1}`},Re)),Gf,U.jsx("div",{className:"fallback-sea-life",children:Ie==="subsurface"&&Array.from({length:bt.solitaryCount+ks},(I,Re)=>U.jsx("i",{className:Re<bt.solitaryCount?"solitary":"schooling",style:{left:`${12+Re*23%76}%`,top:`${24+Re*17%57}%`,animationDelay:`${-(Re%9)*.7}s`}},Re))}),U.jsxs("div",{className:"fallback-wildlife",children:[It.map((I,Re)=>I.medium==="ice"&&U.jsx("b",{className:"wildlife-support",style:{left:`${Math.max(4,Math.min(94,50+I.x*2.1))}%`,top:`${59+Re*7%20}%`,transform:`translate(-24px, ${I.kind==="seal"?5:10}px)`}},`support-${I.id}`)),It.map((I,Re)=>U.jsx("i",{className:`wildlife-creature wildlife-${I.kind} wildlife-${I.medium}${I.restingPose?" wildlife-resting":""}${me.memberId===I.id?" reacting":""}`,onClick:()=>sc(I),style:{left:`${Math.max(4,Math.min(94,50+I.x*2.1))}%`,top:`${I.medium==="air"?Math.max(8,Math.min(52,55-I.y*3.8)):I.medium==="subsurface"?Math.max(38,Math.min(88,48+I.depth*8)):59+Re*7%20}%`,"--wildlife-scale":Math.max(.46,Math.min(.66,.42+I.scale*.45)).toFixed(2),"--wildlife-duration":`${Math.round(10+1/I.speed)}s`,"--wildlife-delay":`${(-I.phase*2).toFixed(1)}s`}},`${I.groupId}-${I.id}-${me.memberId===I.id?me.nonce:0}`))]}),zs.map((I,Re)=>U.jsx("i",{className:`fallback-contact contact-${I.domain}`,style:{left:`${Math.max(5,Math.min(94,50+I.x*2.9))}%`,top:`${I.domain==="air"?18+Re*13%24:I.domain==="surface"?42+Re*17%31:52+Re*19%30}%`,transform:`scale(${I.scale}) rotate(${I.heading}rad)`}},`${I.domain}-${Re}`)),o!=="none"&&An(ee)&&U.jsx("div",{className:`fallback-weather ${o} weather-tier-${Je.precipitation.tier} ${Je.precipitation.presentation}`,children:Je.precipitation.cells.map((I,Re)=>U.jsx("i",{style:{left:`${Math.max(-8,Math.min(94,46+I.x*1.75-I.spreadX*1.35))}%`,top:`${Math.max(8,Math.min(46,47-I.cloudBaseY*2.35))}%`,width:`${Math.max(13,I.spreadX*2.7)}%`,"--weather-flake-size":`${Math.max(2.6,Je.precipitation.particleSize*.72).toFixed(1)}px`,"--weather-density":`${Math.max(6,29-Je.precipitation.tier*4.2).toFixed(1)}px`,"--weather-phase":`${-(Re*.47+I.driftScale).toFixed(2)}s`}},Re))})]})}),ce&&!(D&&ee==="surface"&&jt&&pe)&&U.jsxs("div",{className:"subject-controls",children:[Ss&&U.jsxs("button",{type:"button",onClick:()=>Hi(Ss.index),"aria-label":"Follow "+Ss.name,children:[U.jsx(va,{name:"people"}),U.jsx("span",{children:Ss.name.split(" · ")[0]})]}),U.jsxs("button",{type:"button","aria-label":"Return to formation",onClick:()=>X(null),children:[U.jsx("span",{children:ce.kind==="wildlife"?ce.choice.name:ce.label}),U.jsx(va,{name:"close"})]})]}),D&&U.jsxs("div",{className:"trial-nav",children:[U.jsx(zd,{heading:Ke.heading,direction:Ke.direction}),U.jsx(Ad,{heading:Ke.heading,windHeading:g,speed:m,sea:s,elevation:Ke.elevation}),Ta.length>0&&(ee==="surface"||ee==="subsurface")&&U.jsxs("div",{className:"animal-controls",children:[U.jsxs("button",{className:"watch-life","aria-label":"Follow wildlife",type:"button",onClick:()=>{const I=Ms.findIndex(Re=>Re.index===ne);Hi(Ms[(I+1)%Ms.length].index)},children:[U.jsx(va,{name:"animal"}),"Wildlife"]}),U.jsxs("label",{className:"wildlife-choices",children:[U.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:U.jsx("path",{d:"m4 6 4 4 4-4"})}),U.jsxs("select",{"aria-label":"Choose wildlife",value:ne,onChange:I=>Hi(Number(I.target.value)),children:[U.jsx("option",{value:-1,children:"Return to formation"}),Ms.map(I=>U.jsx("option",{value:I.index,children:I.name},I.index))]})]})]}),ee==="subsurface"&&U.jsxs("div",{className:"animal-controls watch-controls seafloor-controls",children:[U.jsxs("button",{type:"button",className:"watch-life crew-button","aria-label":"Explore seafloor",onClick:()=>Yi(),children:[U.jsx(va,{name:"subsurface"}),"Seafloor"]}),U.jsxs("label",{className:"deck-picker",children:[U.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:U.jsx("path",{d:"m4 6 4 4 4-4"})}),U.jsxs("select",{"aria-label":"Seafloor life",value:ce?.kind==="seafloor"?ce.species??"site":"",onChange:I=>{const Re=I.target.value;Re?Yi(Re==="site"?void 0:Re):X(null)},children:[U.jsx("option",{value:"",children:"Return to formation"}),U.jsx("option",{value:"site",children:tn.habitat.name}),ac&&U.jsx("option",{value:"shoal",children:"Reef shoal"}),tn.kinds.map(I=>U.jsx("option",{value:I,children:Vo[I][0]},I))]})]})]}),ee==="surface"&&jt&&U.jsxs("div",{className:"animal-controls watch-controls",children:[U.jsxs("button",{className:"watch-life crew-button",type:"button","aria-label":pe?"Return to ship":"Follow deck crew",onClick:()=>nc(pe?"":"captain"),children:[U.jsx(va,{name:pe?"close":"people"}),pe&&ce&&ce.kind!=="wildlife"?ce.label:"Crew"]}),U.jsxs("label",{className:"deck-picker",children:[U.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:U.jsx("path",{d:"m4 6 4 4 4-4"})}),U.jsxs("select",{"aria-label":"Deck watch and departures",value:pe,onChange:I=>{I.target.value==="air"?(Be(),Ra("air")):I.target.value==="watch-flight"?Be(!0):I.target.value==="watch-boat"?ge.current=ae.current:nc(I.target.value)},children:[U.jsx("option",{value:"",children:"Return to ship"}),Object.entries(D2).map(([I,Re])=>U.jsx("optgroup",{label:Re,children:Qo.filter(De=>De.duty===I).map(({id:De,title:lt})=>U.jsx("option",{value:De,children:lt},De))},I)),ce?.kind==="crew"&&!Ce&&U.jsxs("optgroup",{label:"Stay with crew",children:[U.jsx("option",{value:"watch-flight",children:"Watch takeoff"}),U.jsx("option",{value:"watch-boat",children:"Watch boat launch"})]}),U.jsxs("optgroup",{label:"Departures",children:[U.jsx("option",{value:"air",children:"Launch aircraft"}),U.jsxs("option",{value:"boat",children:["Deploy ",Jr(jt).toLowerCase()]})]})]})]})]}),ee==="air"&&T&&!Ce&&U.jsxs("button",{className:"watch-life flight-again",type:"button","aria-label":"Replay launch from "+T,onClick:()=>Be(),children:[U.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:U.jsx("path",{d:"M3 11a9 9 0 1 1 2 7M3 4v7h7"})}),T]}),lo.aboveHorizon&&(ee==="sky"||ee==="stars")&&U.jsxs("button",{className:"watch-life find-body",type:"button",onClick:()=>{Ye.current=ee==="stars",Me.current?.navigation.findBody()},children:[U.jsx(va,{name:Ut==="sun"?"day":"moon"}),Ut==="sun"?"Find Sun":"Find Moon"]}),ee==="sky"&&bo&&U.jsxs("button",{className:"watch-life find-aurora",type:"button",onClick:()=>Me.current?.navigation.findAurora(),children:[U.jsx(va,{name:"wind"}),"Aurora"]}),U.jsx("div",{className:"trial-layers",role:"group","aria-label":"Camera",children:zi.slice().reverse().map(I=>U.jsxs("button",{type:"button","aria-pressed":ee===I,onClick:()=>{K.current=null,ve(null),Ye.current=!1,I===ee?Me.current?.navigation.recenter():Ra(I)},children:[U.jsx(va,{name:I}),I==="subsurface"?"Depths":I]},I))})]}),U.jsxs("button",{ref:ro,"aria-label":"Plot","aria-description":`Current layer: ${ee}`,type:"button",className:"mobile-plot-menu","aria-expanded":co,"aria-controls":["plot-bearing","plot-contact-key","plot-celestial",...ee==="stars"||ee==="subsurface"?["plot-environment"]:[]].join(" "),onClick:()=>co?Zi():Zo(!0),children:[U.jsx("small",{children:ee}),"Plot"]}),U.jsxs("details",{id:"plot-bearing",className:"plot-data-readout",open:To==="plot",children:[U.jsxs("summary",{id:"tactical-heading",onClick:I=>{I.preventDefault(),an("plot",To!=="plot")},children:[U.jsxs("span",{className:"hud-label-long",children:[ee.toUpperCase()," · PLOT"]}),U.jsx("span",{className:"hud-label-short",children:"VIEW"}),U.jsx("b",{"aria-hidden":"true"})]}),U.jsxs("div",{className:"plot-data-details",children:[U.jsx("strong",{children:"SIMULATION GRID N-04"}),U.jsx("div",{className:"depth-control",role:"group","aria-label":"Tactical plot view",children:zi.map(I=>U.jsx("button",{type:"button","aria-pressed":ee===I,onClick:()=>Ra(I),children:I},I))}),U.jsx("p",{className:"plot-gesture-help",children:"Zoom out from the depths through Surface, Air and Sky to Stars. Reverse the scroll or pinch to come back."}),U.jsxs("div",{className:"plot-data-telemetry",children:[U.jsx("i",{"aria-hidden":"true",children:U.jsx("b",{style:{transform:`rotate(${Ke.heading}deg)`}})}),U.jsxs("div",{children:[U.jsxs("span",{children:["VIEW · ",ee.toUpperCase()]}),U.jsxs("strong",{children:[String(Ke.heading).padStart(3,"0"),"° ",Ke.direction]}),U.jsxs("small",{children:["ELEVATION ",Ke.elevation>=0?"+":"",Ke.elevation,"° · RANGE ",Ke.distance.toFixed(1)]})]})]}),Da&&U.jsxs("button",{className:"plot-focus-action",type:"button",onClick:()=>{Zi(),W.current?.focus({preventScroll:!0}),Me.current?.navigation.focus()},children:["Focus ",Da," ",U.jsx("kbd",{"aria-hidden":"true",children:"F"})]})]})]}),U.jsxs("details",{id:"plot-contact-key",className:"legend",open:To==="contacts",children:[U.jsxs("summary",{onClick:I=>{I.preventDefault(),an("contacts",To!=="contacts")},children:[U.jsx("span",{className:"hud-label-long",children:"CONTACT KEY"}),U.jsx("span",{className:"hud-label-short",children:"KEY"}),U.jsx("b",{"aria-hidden":"true"})]}),U.jsxs("div",{className:"legend-items",children:[U.jsxs("span",{children:[U.jsx("i",{className:"friendly"})," FRIENDLY"]}),U.jsxs("span",{children:[U.jsx("i",{className:"unknown"})," UNKNOWN"]}),U.jsxs("span",{children:[U.jsx("i",{className:"objective"})," OBJECTIVE"]}),U.jsx("small",{children:uc})]})]}),U.jsx("p",{className:"visually-hidden","aria-live":"polite","aria-atomic":"true",children:yo}),Do&&lo&&U.jsx(jg,{celestial:Do,bodyKind:Ut,time:a,scenarioDate:c,viewHeading:Ke.heading,currentPhaseContentActive:E,opticalAppearance:Jf,open:To==="celestial",onOpenChange:I=>an("celestial",I)}),ee==="stars"&&U.jsxs("details",{id:"plot-environment",className:"environment-readout star-environment-readout",open:To==="environment",children:[U.jsxs("summary",{onClick:I=>{I.preventDefault(),an("environment",To!=="environment")},children:[U.jsx("strong",{className:"hud-label-long",children:"SKY LIGHTS"}),U.jsx("strong",{className:"hud-label-short",children:"STARS"}),U.jsx("b",{"aria-hidden":"true"})]}),U.jsxs("div",{className:"environment-readout-details",children:[U.jsxs("span",{children:[Pt.stars.length," VISIBLE LIGHTS · FULL STARFIELD"]}),U.jsx("small",{children:"Crystalline canopy · tactical contacts are omitted"})]})]}),ee==="subsurface"&&U.jsxs("details",{id:"plot-environment",className:"environment-readout life-environment-readout",open:To==="environment",children:[U.jsxs("summary",{onClick:I=>{I.preventDefault(),an("environment",To!=="environment")},children:[U.jsx("strong",{className:"hud-label-long",children:"SUBSURFACE DATA"}),U.jsx("strong",{className:"hud-label-short",children:"SUBSEA"}),U.jsx("b",{"aria-hidden":"true"})]}),U.jsxs("div",{className:"environment-readout-details",children:[U.jsxs("span",{children:[bt.fishLabel," · ",ks," schools · ",bt.schoolCount," fish · ",bt.solitaryCount," foragers · ",It.length," larger animals"]}),U.jsxs("label",{className:"bottom-survey",children:[U.jsx("span",{children:tn.habitat.name}),U.jsx("span",{"aria-hidden":"true",children:"⌄"}),U.jsxs("select",{"aria-label":"Explore seafloor",value:"",onChange:I=>{const Re=I.target.value;Re&&(an("environment",!1),Yi(Re==="site"?void 0:Re))},children:[U.jsx("option",{value:"",children:"Explore seafloor"}),U.jsx("option",{value:"site",children:tn.habitat.name}),ac&&U.jsx("option",{value:"shoal",children:"Reef shoal"}),tn.kinds.map(I=>U.jsx("option",{value:I,children:Vo[I][0]},I))]})]}),U.jsxs("small",{children:[bt.depthLabel," · wildlife is non-tactical scenery · ",Pt.stars.length," brightness-qualified celestial points · ",Fa.description]})]})]}),U.jsx("span",{id:"battlefield-state-note",className:"visually-hidden",children:`Viewing ${ee}. Heading ${Ke.heading} degrees ${Ke.direction}; elevation ${Ke.elevation} degrees. ${M}, ${t}, ${i}, ${a}. Weather: ${f?"storming with ":""}${o==="none"?Pd(n):`${Je.precipitation.presentation} ${o}`}. Wind travels toward ${g} degrees at ${m} knots; current travels toward ${x} degrees at ${p} knots; resulting waves travel toward ${Nt.travelHeading} degrees.${Je.stormLight.visible?" Static low-poly lightning geometry remains visible with localized, eased, non-flashing cloud-interior light.":""}${a==="day"?"":" Visible selected vessels, submarines, aircraft, and creatures retain crisp native-color silhouettes; supported WebGL rendering spreads their own colors softly into nearby darkness. Decorative modulation is disabled with reduced motion."}${bo?" Aurora is visible and described separately.":""}${ee==="stars"?` Sky conditions: ${Vi.clarity}. The complete crystalline canopy remains present in every Stars view.`:""}${ee==="subsurface"?` ${bt.depthLabel}. ${ks} schools of ${bt.fishLabel}, ${bt.schoolCount} fish in all, and ${bt.solitaryCount} foragers.`:""}`}),U.jsxs("span",{id:"environment-visual-note",className:"visually-hidden",children:["Scroll down or pinch your fingers together to rise from Subsurface through Surface, Air and Sky to Stars. Scroll up or spread your fingers to descend toward the ship and below the water. Change layers with Shift and scroll, a vertical two-finger swipe, Page Up and Page Down, or the labelled options in Plot. Drag or use arrow keys on the plot to rotate the current view.",Da&&` Double-click or double-tap the water, or press F on the plot, to frame your ${Da}.`]}),U.jsxs("span",{id:"weather-visual-note",className:"visually-hidden",children:[Je.description," ",a==="day"?"Dream emission is inactive in daylight.":"Visible vessels, submarines, aircraft, and creatures keep their native faceted cores. Supported WebGL rendering adds shape-derived, short-range colored light with depth and fog attenuation; reduced motion holds the light steady. The non-WebGL fallback preserves readable cores without decorative halos."]}),U.jsx("span",{id:"contact-visual-note",className:"visually-hidden",children:uc}),U.jsx("span",{id:"wave-visual-note",className:"visually-hidden",children:Nt.description}),It.length>0&&U.jsxs(U.Fragment,{children:[U.jsx("button",{type:"button",className:"wildlife-keyboard-greet",onClick:Hf,children:"Greet a visible animal"}),U.jsxs("span",{id:"wildlife-visual-note",className:"visually-hidden",children:[Yf," Each moving detail follows a bounded ecological route. Birds coordinate flapping and gliding in squadrons, and marine pods travel together. Upright penguin details autonomously cycle through forming ranks, marching, left and right turns, inspection, about-face, saluting, foraging, and standing rest. Animals lie down only on supporting ice; never the whole group of penguins. Greeting a resting penguin prompts a grounded recovery, confused head scratch, and return to rest without spinning. Reduced motion holds a stable articulated pose. Every response is habitat-appropriate and changes no gameplay state."]})]}),U.jsx("span",{id:"wildlife-reaction-status",className:"visually-hidden",role:"status","aria-live":"polite","aria-atomic":"true",children:me.message}),ee==="subsurface"&&U.jsx("span",{id:"subsurface-optics-note",className:"visually-hidden",children:Fa.description}),bo&&U.jsx("span",{id:"aurora-visual-note",className:"visually-hidden",children:Fo.description}),(Pt.stars.length>0||Pt.nebulae.length>0)&&U.jsxs("span",{id:"starfield-visual-note",className:"visually-hidden",children:[Zf,Qi>0&&" Clouds of interstellar dust and moving layers of brushwork cross the Milky Way behind the stars. Stars view reveals the full chart even in daylight."]})]})}const v3=ze.memo(c3);export{v3 as default};
