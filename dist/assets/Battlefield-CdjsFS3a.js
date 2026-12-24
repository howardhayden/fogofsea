import{r as Ae,j as q}from"./interface-runtime-j-Q777Kj.js";import{p as jh,s as Di,u as ml,a as Ih,v as Fi,b as Lu,c as Eu,d as ju,w as _h,e as $h,f as Wh,g as Bh,h as Nh,r as qh,F as Da,i as qs,j as Oh,k as Uh,l as gl,m as Ni,n as vl,o as Cr,q as Sn,S as zn,t as Iu,x as Vh,y as _u,z as Yh,A as yl,B as Gh,C as Hh,D as Xh,E as Kh,G as Zh,H as Qh,I as $u,J as gc,K as Jh,L as vc,M as ed,N as td,O as od,P as wl,Q as ad,R as sd,T as nd,U as id,V as Dr,W as Fr,X as rd,Y as cd,Z as ld,_ as xl}from"./navigationAudio-DraWcwow.js";import{B as ut,a as at,d as ot,S as ht,A as Wu,P as ja,V as Z,h as be,i as qi,R as Ws,L as Bu,j as ya,C as Ie,k as Rt,l as At,m as vt,n as Ut,F as Ze,o as ud,p as Ia,I as Ea,e as Io,q as Bs,r as Vc,D as Bt,s as Pn,t as po,M as qe,u as Os,c as bt,v as Nu,w as Yc,U as Us,x as Vs,y as fd,z as hd,E as qu,H as Ou,J as Oi,K as yc,g as na,G as Zt,N as Ys,O as dd,Q as is,W as Uu,X as Vu,Y as ts,Z as Yu,_ as Gc,$ as pd,a0 as Gu,a1 as ga,a2 as wc,a3 as Ds,a4 as md,a5 as Hc,a6 as Xc,a7 as gd,a8 as bl,T as vd,f as Hu,a9 as yd,aa as wd,ab as Xu,ac as Ui,ad as xd,ae as bd,af as Ml,ag as Md,ah as kd,ai as Ku,aj as Sd,ak as Zu,al as zd,am as Qu,an as Vi,ao as Es,ap as kl,aq as Yi,ar as Ta,as as js,at as xc,au as Ad,av as Kc,aw as Ju,ax as bc,ay as ef,az as Mc,aA as Pd,aB as Sl,aC as Cd,aD as Dd,aE as Fd,aF as Td,aG as Rd,aH as Ld,aI as Ed,aJ as zl,aK as jd,aL as Id,aM as _d,aN as $d}from"./three-renderer-BKAUQyqO.js";import{w as wn,P as tf,A as kc,c as Ti,e as Wd,a as Bd,b as Al,I as Sa,H as Nd,T as qd,d as Od}from"./index-D7yrgy7e.js";import{s as dt,a as st,b as dn,c as Zc,d as of,e as Ud,w as Vd,f as Yd,g as Gd,r as Pl,V as Ri,h as Lo,v as Hd,i as Xd,j as Kd,k as Zd,l as Qd,m as Jd,n as e1,o as t1,t as o1,u as a1,p as s1,q as Cl}from"./wildlife-C6fwhFDo.js";import{c as Dl}from"./liveSea-BCv21WZS.js";import"./sea-wasm-Ko6L7ZtZ.js";function n1(e,t,a){const{plan:s,frame:o}=e,n=s.siblings,r=new ut,i=new at(new Float32Array(3*n.length),3).setUsage(ot),c=new at(new Float32Array(3*n.length),3).setUsage(ot);r.setAttribute("position",i),r.setAttribute("radiance",c);const l=new ht({vertexShader:`
      attribute vec3 radiance;
      varying vec3 pigment;
      void main(){
        pigment=radiance;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z=gl_Position.w*.999998;
        gl_PointSize=3.+8.*sqrt(max(radiance.r,radiance.b));
      }`,fragmentShader:`
      varying vec3 pigment;
      void main(){
        vec2 p=abs(gl_PointCoord-.5)*2.;
        float r=max(p.x,p.y);
        gl_FragColor=vec4(pigment,1.-smoothstep(.31,.43,r)+.29*(1.-smoothstep(.44,1.,r)));
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Wu}),u=new ja(r,l);u.frustumCulled=!1,u.name="wandering-planets",u.renderOrder=-19,t.add(u);const f=new Z,h=new Z,y=new Z;return v=>{o.starVector(h,v);for(let k=0;k<n.length;k++){const p=n[k];jh(f,o,p,v);const w=f.length(),M=y.subVectors(f,h).length();f.divideScalar(w);const g=Math.acos(be.clamp(f.dot(y)/M,-1,1)),z=(Math.sin(g)+(Math.PI-g)*Math.cos(g))/Math.PI,m=p.body.density<2500,d=z*p.body.albedo*(p.body.radius/M)**2*h.lengthSq()/(w*w),S=a*Math.min(1.2,Math.sqrt(Math.max(0,d*12e8)));i.setXYZ(k,f.x*300,f.y*300,f.z*300),c.setXYZ(k,S*(m?.74:1),S*.9,S*(m?1:.65))}i.needsUpdate=c.needsUpdate=!0}}function i1(e,t,a,s,o,n){const{frame:r,plan:i}=e,c=s.intensity,l=new Z,u=new Z,f=new Z,h=new Z,y=new Z,v=new Z,k=new Z,p=r.x.clone().multiplyScalar(-i.observer.axis);p.y-=i.observer.body.radius;const w=new Z(0,-i.observer.body.radius,0),M=[{centre:p,r:i.primary.radius},...i.moons.map(m=>({centre:new Z,r:m.body.radius})),{centre:u,r:i.navigator.body.radius}],g=a?a.children[0].material.uniforms:null,z=g?.uTransit.value;return m=>{r.starVector(l,m),o.copy(l).normalize(),Di(u,r,i.navigator,m),n.copy(u).normalize();const d=t?n:o,S=t?u.length():l.length(),x=t?i.navigator.body.radius:i.starRadius;v.copy(d).negate(),h.set(0,1,0),Math.abs(v.y)>.99999&&h.set(0,0,1),h.cross(v).normalize(),y.crossVectors(v,h),f.subVectors(l,u).normalize(),t&&g&&g.uSun.value.set(f.dot(h),f.dot(y),f.dot(v)),z&&z.set(0,0,0);let b=1,C=1;for(let A=0;A<M.length;A++){const{centre:F,r:P}=M[A];if(F===u&&t)continue;A>0&&F!==u&&Di(F,r,i.moons[A-1],m);const R=F.dot(d);if(R>0&&R<S){const D=x*R/S,T=F.lengthSq()-R*R;if(T<(P+D)**2){const E=ml(D,P,Math.sqrt(Math.max(0,T)));z&&E<b&&z.set(F.dot(h)/D,F.dot(y)/D,P/D),b*=E}}}if(t)for(let A=0;A<M.length;A++){const F=A===M.length-1?w:M[A].centre,P=F===w?i.observer.body.radius:M[A].r;k.subVectors(F,u);const R=k.dot(f);if(R<=0)continue;const D=k.lengthSq()-R*R;D<(x+P)**2&&(C*=ml(x,P,Math.sqrt(Math.max(0,D))))}a&&g&&(a.visible=d.y>=0&&b>0,g.uEclipse.value=C),s.position.copy(s.target.position).addScaledVector(d,60),s.intensity=d.y<0?0:c*b*C}}function Gi(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}const co=256;let Fl;function*r1(){if(wn){const u=wn.ocean_spectrum;for(;;){yield;const f=u();if(f)return new Uint8Array(wn.memory.buffer,f,co*co*4).slice()}}const e=co*co,t=Array.from({length:4},()=>new Float32Array(e)),[a,s,o,n]=t,r=Float32Array.from({length:co},(u,f)=>Math.sin(f*2*Math.PI/co)),i=co-1,c=u=>u-Math.floor(u);for(let u=1;u<=64;u++){u%4===1&&(yield);const f=5*Math.pow(7,c(u*.754877666)),h=(c(u*.569840296)-.5)*1.93,y=Math.round(f*Math.cos(h)),v=Math.round(f*Math.sin(h)),k=Math.round(co*c(u*.414213562*u)),p=1/f;for(let w=0;w<co;w++)for(let M=0,g=w*v+k;M<co;M++,g+=y){const z=w*co+M,m=r[g&i]*p,d=r[g+co/4&i]*p;a[z]+=y*d,s[z]+=v*d,o[z]+=m,n[z]+=(y*y+v*v)*m}}const l=new Uint8Array(e*4);for(const[u,f]of t.entries()){yield;let h=0;for(let v=0;v<e;v++)h+=f[v]**2;const y=42/Math.sqrt(h/e);for(let v=0;v<e;v++)l[v*4+u]=Math.round(be.clamp(127.5+f[v]*y,0,255))}return l}function c1(){return Gi(af())}function*af(){const e=Fl??(yield*r1()),t=new qi(Fl??=e,co,co);return t.name="wind-wave-slopes-height-curvature",t.wrapS=t.wrapT=Ws,t.generateMipmaps=!0,t.minFilter=Bu,t.magFilter=ya,t.needsUpdate=!0,t}const l1=new URL(""+new URL("painted-swells-Boitv_Wj.webp",import.meta.url).href,import.meta.url).href,u1={day:[203567,282986,2734255,13956337,16772543],dawn:[661814,1525603,6205881,13951974,16763015],dusk:[988723,1914967,5605788,16768206,16755558],night:[199195,600132,1668227,9026518,13035263]},f1=`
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
`,h1=`
        vec3 swellNormal=normalize(vec3(-seaSlope.x,1.,seaSlope.y));
        vec3 toSwell=vec3(seaPoint.x,seaPoint.z,-seaPoint.y)-cameraPosition;
        vec3 incident=dot(toSwell,toSwell)<1.e-10 ? vec3(0.,-1.,0.) : normalize(toSwell);
        vec3 swellRay=reflect(incident,swellNormal);
        // A trough below the horizon receives the horizon colour. The
        // actual perturbed normal gates the return at the waterline.
        vec3 horizonRay=vec3(swellRay.x,max(.001,swellRay.y),swellRay.z);
        seaVista=vistaRadiance(normalize(horizonRay));
`,d1=`
    // Keep a broad reflected image under the painted light and sparkle.
    // Break it up with the fine ripples, retaining the full Schlick term.
    float skyWeight=(.29+.23*seaClear)*(.79+.21*detail);
    #ifdef SEA_SURGE
      // A breaking bore can turn its face away from the underlying swell.
      skyWeight*=1.-.84*smoothstep(.15,1.8,bore);
    #endif
    reflected=mix(reflected,seaVista,skyWeight);
`,p1=e=>`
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
    reflected = mix(reflected, seaZenith, smoothstep(0.12, 0.87, elevation));${e?d1:""}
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
`;function m1(e,t,a,s,o,n,r){const i={value:0},c=e.userData.seaWindow={value:0},[l,u=l]=t.components,f=P=>new Z(...t.components.map(P)),[h,y,v,k,p]=u1[a].map(P=>new Ie(P));o&&(h.lerp(y,.12),y.lerp(v,.07));const[w,M,g]=s.colors.map(P=>new Ie(P)),z=s.light?.direction??new Z(0,1,0),m=Math.sqrt(be.clamp(s.light?.brightness??0,0,1)),d=be.smoothstep(s.atmosphere.fog.horizonDensity,.006,.042),S={clear:1,cumulus:.86,altocumulus:.78,stratocumulus:.54,stratus:.31,nimbostratus:.22,cumulonimbus:.14}[s.atmosphere.clouds.regime],x=(1-.82*d)*S,b=m*x*(a==="night"?.47:1),C=c1();e.addEventListener("dispose",()=>C.dispose()),e.forceSinglePass=!0;const A=a==="night"&&x>.3,F={value:null};return A&&typeof document<"u"&&n.bind(Ih,e,P=>{P.wrapS=Ws},P=>{F.value=P,r?.()}),e.customProgramCacheKey=()=>(A?"ocean-reflected-sky-v2":"wind-driven-ocean-v1")+(Fi(e)?"-vista":""),e.onBeforeCompile=P=>{const R=Fi(e),D=R?`
varying vec3 seaVista;
`:"";if(R&&(P.uniforms.vistaProbe={value:R}),A){const[T,E,j,_]=Lu[s.painting??"tide"],{key:N,fill:O}=Eu(o?"light":"dark",a),$=W=>new Ie(W).multiply(N).add(O);P.defines={...P.defines,SEA_PAINTED_NIGHT:1},Object.assign(P.uniforms,{seaBrush:F,seaShift:{value:_},seaAurora:{value:s.aurora??0},seaInk:{value:$(T)},seaWash:{value:$(E)},seaFoil:{value:$(j)}})}Object.assign(P.uniforms,{seaTime:i,seaWindow:c,seaSpectrum:{value:C},seaKx:{value:f(T=>T.directionX*T.frequency)},seaKy:{value:f(T=>T.directionY*T.frequency)},seaSpeed:{value:f(T=>T.angularSpeed)},seaPhase:{value:f(T=>T.phase)},seaAmplitude:{value:f(T=>T.amplitude)},seaSteepness:{value:l.steepness},seaWind:{value:new At(u.directionX,u.directionY)},seaClear:{value:x},seaChop:{value:.54+l.steepness*.85+t.whitecapFraction*.26},seaWhitecaps:{value:t.whitecapFraction},seaInvHeight:{value:2/Math.max(.16,t.peakToTrough)},seaDeep:{value:h},seaBody:{value:y},seaShoulder:{value:v},seaCrest:{value:k},seaGlint:{value:p},seaSky:{value:M},seaZenith:{value:w},seaHorizon:{value:g},seaLuminary:{value:new Rt(z.x,-z.z,z.y,b)}}),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
`+f1+D+(R?ju:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
        seaPoint = transformed;
        #ifdef SEA_SURGE
          bore = surge;
        #endif
        seaSlope = swellSlope(position.xy) * (1.0 - smoothstep(34.0, 86.0, length(position.xy)));${R?h1:""}
      `),P.fragmentShader=P.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+D+p1(!!R)).replace("#include <map_fragment>","").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>",`outgoingLight = oceanRadiance(getShadowMask());
 diffuseColor.a *= 1.-.58*seaWindow*(1.-smoothstep(.62,2.6,length(vViewPosition)));
#include <opaque_fragment>`).replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          // Match the canopy's horizon haze before the outer mesh ends.
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(70.0, 168.0, length(seaPoint.xy)));
        #endif
      `)},typeof document<"u"&&n.bind(l1,e,P=>{P.wrapS=P.wrapT=Ws,P.anisotropy=4},P=>{e.map=P,e.needsUpdate=!0,r?.()}),i}const sf=Math.PI*2,Xo=96;function*g1(e,t){const a=[];for(const[s,o,n,r,i]of[[.006,.149,.079,.037,.022],[-.038,.099,.074,.049,-.018],[.075,.108,.063,.046,.033],[.013,.027,.065,.089,.024],[-.142,.118,.049,.08,-.028],[.177,.085,.034,.082,.025]]){yield;const c=e.residents.filter(u=>{const f=.009+.52*u.size;return!u.refuge&&Math.abs(u.x-e.x-s)<=n+.012+f&&Math.abs(u.z-e.z-o)<=r+Math.abs(i)+.001+f}),l=new Float64Array(Xo*3);for(let u=0;u<Xo;u++){u===Xo/2&&(yield);const f=u*sf/Xo,h=s+n*Math.cos(f)+.011*Math.sin(f*3),y=o+r*Math.sin(f)+i*Math.cos(f);let v=e.y+t(h,y);for(const k of c){const p=k.x-e.x-h,w=k.z-e.z-y,M=.009+.52*k.size;if(p*p+w*w>M*M)continue;const g=k.kind==="table"?.55:k.kind==="boulder"?.66:k.kind==="staghorn"?.82:1;v=Math.max(v,k.y+k.size*g)}l[3*u]=e.x+h,l[3*u+1]=v+.009,l[3*u+2]=e.z+y}for(const u of[-1,1])for(let f=0;f<Xo*2;f++){const h=3*((Xo*2+u*f)%Xo),y=(h+Xo*3-3*u)%(Xo*3),v=Math.hypot(l[h]-l[y],l[h+2]-l[y+2]);l[h+1]=Math.max(l[h+1],l[y+1]-.78*v)}a.push(l)}return a}function xs(e,t,a,s=!1){const o=e[(t+e.length-3)%e.length],n=e[t],r=e[(t+3)%e.length],i=e[(t+6)%e.length],c=r-o,l=2*o-5*n+4*r-i,u=3*(n-r)+i-o;return s?.5*(c+a*(2*l+3*u*a)):n+.5*a*(c+a*(l+a*u))}function v1(e,t,a,s,o){const{points:n,speed:r,offset:i,lane:c,drift:l}=t,u=a*r+i,f=(u+.157*Math.sin(4*u)+.048*Math.sin(7*u)+.015*Math.sin(e.phase+a*1.7))/sf,h=(f-Math.floor(f))*Xo,y=3*Math.floor(h),v=h-Math.floor(h),k=xs(n,y,v,!0),p=xs(n,y+1,v,!0),w=xs(n,y+2,v,!0),M=Math.max(1e-5,Math.hypot(k,w)),g=c+.001*Math.sin(2.35*a+e.phase);return s.set(xs(n,y,v)+g*w/M,xs(n,y+1,v)+l+.0019*Math.sin(e.phase+a*2),xs(n,y+2,v)-g*k/M),o&&(o.pitch=Math.atan2(p,M)*Math.sign(r)),Math.atan2(-w*r,k*r)}function y1(e){switch(e.kind){case"boulder":return .43*e.size;case"staghorn":return .235*e.size;case"table":return .162*e.size;case"fan":case"whip":return .14*e.size;default:return .32*e.size}}function w1(...e){return Gi(nf(...e))}function*nf(e,t,a,s){if(a<=0)return[];const o=[];for(const u of e.residents)u.y>t(u.x,u.z)+u.size*.19||u.size<.006||o.push(u);const n=new Float32Array(o.length),r=[];for(let u=0;u<o.length;u++){const f=o[u];n[u]=y1(f),f.size>=.012&&!f.stand&&!f.lookout&&(!s||f.z>e.z-.135)&&r.push(u)}const i=[],c=new Uint32Array(o.length);for(let u=0;u<r.length;u++){s&&(u&15)===0&&(yield);const f=r[u],h=o[f];let y=0;for(let v=0;v<o.length;v++){const k=o[v],p=.116+n[v];Math.abs(k.x-h.x)<p&&Math.abs(k.z-h.z)<p&&(c[y++]=v)}for(let v=u+1;v<r.length;v++){const k=r[v],p=o[k],w=p.x-h.x,M=p.z-h.z,g=w*w+M*M;if(g>.073*.073)continue;const z=Math.sqrt(g),m=z-n[f]-n[k];if(m<.0047||m>Math.min(.032,1.1*Math.max(h.size,p.size)))continue;const d=(n[f]+.5*m)/z,S=h.x+w*d,x=h.z+M*d,b=Math.min(.027,m);for(let C=-1;C<=1;C+=2){const A=C*w/z,F=-C*M/z;let P=!0,R=0;for(let T=0;T<y;T++){const E=c[T];if(E===f||E===k)continue;const j=o[E],_=j.x-S,N=j.z-x,O=n[E]+.34*b;if(Math.abs(_)>O+b*1.64||Math.abs(N)>O+b*1.64)continue;const $=_*F+N*A,W=_*A-N*F,V=$-Math.max(-.36*b,Math.min($,1.08*b));if(V*V+W*W<O*O){P=!1;break}$<0&&Math.abs(W)<O+.37*b&&(R=1)}if(!P)continue;const D=R*.51+A*.65+(s?2.3*(x-e.z):0)+.11*Math.min(3,(h.size+p.size)*.5/b);i.push({x:S,z:x,y:t(S,x),size:b,sin:F,cos:A,yaw:Math.atan2(F,A),left:C===1?h:p,right:C===1?p:h,floor:t,score:D})}}}i.sort((u,f)=>f.score-u.score);const l=[];if(s)for(const u of o.some(f=>f.kind==="boulder")?[.021,.009,.007]:[.009,.007]){let f=-1/0,h;for(const y of i){if(l.some(k=>(k.x-y.x)**2+(k.z-y.z)**2<84e-5))continue;const v=y.score-2.4*Math.abs(Math.log(y.size/u));v>f&&(h=y,f=v)}if(h&&l.push(h),l.length===a)return l}for(const u of i)if(!l.some(f=>(f.x-u.x)**2+(f.z-u.z)**2<Math.max(.021,(f.size+u.size)*.8)**2)&&(l.push(u),l.length===a))break;return l}const Li=2*Math.PI,Tl=2.3999632;function x1(e,t,a,s){const o=dt(st(e,t,"reef sand"))()*Li,n=a/s,r=s+1,i=new Float32Array(r*r);for(let l=0;l<r;l++)for(let u=0;u<r;u++){const f=u*n-a/2,h=l*n-a/2,y=Math.sin(91*f-42*h+o+1.3*Math.sin(26*h+f*12)),v=Math.max(0,Math.min(1,(a/2-Math.hypot(f,h))/.06));i[l*r+u]=v*(.0014+22e-5*y+47e-5*Math.cos(21*f+17*h))}function c(l,u){const f=Math.max(0,Math.min(1,l/a+.5))*s,h=Math.max(0,Math.min(1,u/a+.5))*s,y=Math.min(s-1,Math.floor(f)),v=Math.min(s-1,Math.floor(h)),k=f-y,p=h-v,w=y+v*r,M=i[w+r],g=i[w+1];return k+p<1?p*M+k*g+(1-k-p)*i[w]:(1-k)*M+(1-p)*g+(k+p-1)*i[w+r+1]}return{homes:[],height:c,phase:o}}function*b1(e){const{site:t,habitat:a,kinds:s,id:o,seed:n,relief:r,specimens:i,span:c,plant:l}=e,u=dt(st(n,o,"coral accretion")),f=o==="equatorial-convergence",h=o==="western-tropical-passage",{height:y,phase:v}=r,k=F=>F[Math.floor(u()*F.length)],p=(F,P,R,D)=>l(t,F,P,R,D/c(F)),w=(F,P)=>{const R=Math.sin(39*F+v)+Math.sin(39*P+16*F)+.68*Math.cos(67*P-41*F);return f?R>.44?"fan":R<-.88?"sponge":"soft":h&&R>-.28?"table":R<(h?-1.32:-.93)?"boulder":"staghorn"},M=f?"sponge":"boulder",g=(F,P)=>t.y+y(F-t.x,P-t.z);function z(F,P,R,D,T,E){const j=p(F,P,R,D);return j.tint=Math.max(.016,Math.min(.984,E+.12*(u()-.5))),j.y=T,j}const m=f?.81:1;function d(F,P,R,D){const T=.5+.48*Math.cos(27*F-19*P+v)*Math.sin(13*F+33*P),E=w(F,P),j=g(F,P)-.075*R;z(M,F,P,R,j,T);let _=j+R*(f?.38:.32);const N=Li*u();D&&(F+=.1*R*Math.cos(N),P+=.1*R*Math.sin(N),z(M,F,P,R*.89,_,T),_+=R*.27,P<t.z+.054&&Math.sin(34*F+v)+Math.cos(37*P)>.37&&(z(M,F,P,R*.76,_,T-.13),_+=R*.258)),z(E==="boulder"&&!f?"staghorn":E,F,P,R*(.61+u()*.34),_,T);const $=D?6:4;for(let W=0;W<$;W++){const V=N+Tl*W,G=R*(.2+.098*u()),Y=F+G*Math.cos(V),ie=P+G*Math.sin(V),oe=W===0||u()<.48?E:k(a.canopy),ee=R*(.39+.31*u())*m,ce=_-R*(.052+.2*W/$);if(z(oe,Y,ie,ee,ce,T+.24*Math.sin(V)),W%2===0){const L=u()<.57?oe:k(a.understory);z(L,Y+.21*ee*Math.cos(V),ie+.21*ee*Math.sin(V),ee*(.51+.4*u()),ce+.15*ee,T+.22*Math.cos(V))}}}for(let F=-5;F<=5;F++){yield;const P=v+F*2.19,R=.152+.036*Math.sin(P)+.018*u()-(F===0?.079:0);let D=0;for(let T=-.267;T<R;D++){const E=F*.056+.028*Math.sin(18*T+P)+.012*Math.cos(43*T+P)+.007*(u()-.5),j=(.054+.02*u())*(1-.44*Math.max(0,T+.06)/.25);if(E*E+T*T<.133){const _=T<.04||Math.sin(P+T*33)>.69;if(d(t.x+E,t.z+T,j,_),D%2===0||u()<.34){const N=(D%4===0?-1:1)*j*.52;d(t.x+E+N,t.z+T+.009,j*(.51+.34*u()),!1)}}T+=j*(.58+.18*u())}}yield;const S=t.residents.length;for(let F=0;F<S;F++){const P=t.residents[F];if(P.kind!==M||P.y>t.y+.003)continue;const R=Li*u();for(let D=0;D<3;D++){const T=R+D*Tl,E=P.x+Math.cos(T)*P.size*.448,j=P.z+Math.sin(T)*P.size*.448,_=k(D===2?a.apron:a.understory),N=Math.min(c(_),P.size*.48)*(.66+u()*.51);z(_,E,j,N,g(E,j)-N*.035,P.tint-.13)}}for(let F=0;F<14;F++){const P=v+1.74*F,R=t.x-.232+.035*F+.005*Math.sin(P),D=t.z+.155+.019*Math.sin(P*2),T=.022+.013*u();F%4!==2&&d(R,D,T,!1);for(let E=0;E<3;E++){const j=R+.012*Math.sin(P+E),_=D-.018+E*.019,N=f?k(a.canopy):h&&E===0?"table":"staghorn";z(N,j,_,.024+.015*u(),g(j,_)-.001,.43+.36*Math.sin(P))}}const x=s.filter(F=>F!==a.visitor&&!["crab","lobster","shrimp"].includes(F));x.sort((F,P)=>c(P)-c(F));let b=-.186;for(const F of x){const P=c(F),R=t.x+b+.65*P,D=t.z+.226+.012*Math.sin(28*b+v);b+=1.3*P+.012;const T=l(t,F,R,D,1,!1,F==="fan"?.18:.42);T.lookout=!0,F==="boulder"&&(T.y-=.09*P);for(let E=0;E<8;E++){const j=.11+E*.413,_=R+Math.cos(j)*P*.82,N=D-Math.sin(j)*P*.82,O=k(a.understory);p(O,_,N,Math.min(c(O),P*(.29+.33*u())))}i.set(F,T)}yield;const C=yield*nf(t,g,22,!0);yield,rf(e,t,C,u),yield,(yield*g1(t,y)).forEach((F,P)=>{const R=P<4?17:9,D=[1.18,3.58,3.72,.53,2.45,4.3][P];for(let T=0;T<R;T++){const E=p(a.visitor,t.x,t.z,c(a.visitor)*(.88+.46*u()));E.path={points:F,guide:P===0&&T===8,speed:(P%2?1:-1)*(.29+P*.021),offset:D+.085*T+.066*u(),lane:(u()-.5)*.012,drift:u()*.014}}})}function rf(e,t,a,s){const{habitat:o,plant:n,specimens:r,relief:i,site:c,span:l}=e;let u=-1/0;const f=o.fauna.filter(h=>h==="lobster"||h==="crab"||h==="shrimp").sort((h,y)=>l(y)-l(h));for(let h=0;h<a.length;h++){const y=a[h],v=f[(h+(t===c?0:i.homes.length))%f.length];i.homes.push(y);const k=!r.has(v),p=n(t,v,y.x,y.z,k?1:Math.min(1,.65*y.size/l(v)),!1,y.yaw-(v==="crab"?1:1.18));p.refuge={home:y,side:s()-.5,reach:.48,lift:0,period:7+s()*6,offset:k?.13:s()},k&&r.set(v,p);const w=y.size>.016?5:3;for(let M=0;M<w;M++){const g=n(t,o.visitor,y.x,y.z,.83+.4*s());if(g.refuge={home:y,side:(M%2?1:-1)*(.25+s()*.58),reach:1.08+s()*.98,lift:.43+s()*.79,offset:(M/w+.17*s()+h*.29)%1,period:3.8+s()*3.3},t===c&&M===1){const z=g.refuge,m=y.size*z.reach,d=y.size*z.side;let S=g.size*3;for(let b=0;b<t.residents.length;b++){const C=t.residents[b],A=C.x-y.x,F=C.z-y.z;if(C.refuge||A*A+F*F>(m*2+C.size+S)**2)continue;const P=A*y.sin+F*y.cos,R=Math.min(1,Math.max(0,P/m)),D=A*y.cos-F*y.sin-d*R*R,T=y.y+y.size*(.3+z.lift*R*R),E=Math.max(0,C.y-T,T-C.y-.75*C.size),j=Math.sqrt(D*D+(P-m*R)**2+E*E)-C.size*.44;S=Math.min(S,j)}const x=S/g.size+.28*y.cos-.28*Math.abs(z.side);x>u&&(u=x,r.set(o.visitor,g))}}}}function*M1(e,t){const a=dt(st(e.seed,e.id,"outer reef")),s=e.habitat.canopy;for(let o=1;o<t.length;o++){(o&31)===1&&(yield);const n=t[o];if(o>25&&(n.rx<.54||a()>.24))continue;const r=n.angle+a()*Li,i=.44*Math.min(n.rx,n.rz),c=n.x+i*Math.sin(r),l=n.z+i*Math.cos(r);for(let u=0;u<26;u++){const f=(u-12)*.009,h=.023*Math.sin(u*.84)+a()*.022,y=s[(o+Math.floor(u/3))%s.length],v=c+f*Math.cos(r)+h*Math.sin(r),k=l-f*Math.sin(r)+h*Math.cos(r);Math.hypot(v-n.x,k-n.z)<.64*Math.min(n.rx,n.rz)&&e.plant(n,y,v,k,.57+.72*a())}rf(e,n,w1(n,()=>n.y,1,!1),a)}}const zo=2.86/148,os={penguin:[.89,1.19,1.42,1.09,0],seal:[1.77,2.58,2.287,1.31,-.05],whale:[12.2,16.1,3.492,1.98,-.19],dolphin:[2.31,3.15,2.613,1.48,-.24],shark:[2.45,3.85,2.601,1.46,-.29],seabird:[1.72,2.52,2.41,1.36,0],shorebird:[.61,.93,2.41,1.36,0],turtle:[1.07,1.49,1.982,1.28,0],manta:[3.61,5.96,3.422,1.94,-.22],orca:[5.43,7.81,2.478,1.47,-.29],fish:[.37,.58,1.052,.59,-.09],ray:[1.46,2.31,1.706,.93,-.11],solitary:[.83,1.21,1.052,.59,-.09]};function Sc(e,t){const[a,s,o]=os[e];return(a+(s-a)*t)*zo/o}const ea={damsel:["Damselfish",.143],anthias:["Anthias",.166],wrasse:["Wrasse",.21],arcticCod:["Arctic cod",.18],notothen:["Antarctic rockcod",.26],staghorn:["Branching coral",1.75],table:["Table coral",2.3],boulder:["Boulder coral",2.5],fan:["Sea fan",1.15],sponge:["Tube sponge",.85],vase:["Glass sponge",1.25],whip:["Sea whip",1.35],soft:["Soft coral",.75],kelp:["Oarweed",4.1],sugar:["Sugar kelp",3.7],red:["Red algae",.54],grass:["Neptune grass",1.05],wrack:["Brown algae",.85],halimeda:["Halimeda",.34],crab:["Crab",.24],lobster:["Spiny lobster",.68],shrimp:["Shrimp",.18],star:["Sea star",.35],brittle:["Brittle star",.27],cucumber:["Sea cucumber",.32],urchin:["Sea urchin",.19],anemone:["Anemone",.29]},Rl={"pelagic-island-arc":{name:"Volcanic reef",visitor:"damsel",rock:6838131,sand:8893857,canopy:["boulder","staghorn","boulder","staghorn"],understory:["halimeda","sponge","boulder"],apron:["halimeda","urchin","cucumber"],fauna:["lobster","crab","anemone","shrimp","star","urchin","cucumber"]},"western-tropical-passage":{name:"Table reef",visitor:"damsel",rock:9528946,sand:10144697,canopy:["table","staghorn","table","fan","boulder"],understory:["soft","sponge","halimeda","staghorn"],apron:["cucumber","halimeda","star"],fauna:["anemone","lobster","crab","urchin","star","shrimp","cucumber"]},"equatorial-convergence":{name:"Channel wall",visitor:"anthias",rock:5850481,sand:5867932,canopy:["fan","whip","fan","sponge"],understory:["soft","sponge","whip"],apron:["brittle","star","cucumber"],fauna:["shrimp","anemone","brittle","crab","star","cucumber"]},"temperate-strait":{name:"Seagrass meadow",visitor:"wrasse",rock:8474727,sand:7904136,canopy:["wrack","fan","wrack","grass"],understory:["red","sponge","soft","wrack"],apron:["grass","grass","grass","cucumber"],fauna:["crab","anemone","urchin","shrimp","star","cucumber"]},"boreal-ice-gate":{name:"Kelp forest",visitor:"arcticCod",rock:5459567,sand:6065297,canopy:["kelp","sugar","kelp","kelp"],understory:["red","sugar","red","soft"],apron:["brittle","urchin","star"],fauna:["urchin","crab","anemone","star","brittle","shrimp"]},"polar-archipelago":{name:"Arctic kelp beds",visitor:"arcticCod",rock:5655398,sand:4880790,canopy:["sugar","sugar","kelp"],understory:["red","red","soft","sugar"],apron:["brittle","cucumber","star"],fauna:["anemone","star","urchin","shrimp","brittle","cucumber"]},"southern-ice-margin":{name:"Slope gardens",visitor:"notothen",rock:5261173,sand:4675705,canopy:["fan","whip","vase","fan"],understory:["vase","soft","whip"],apron:["cucumber","brittle","star"],fauna:["brittle","shrimp","anemone","star","cucumber","urchin"]},"austral-research-corridor":{name:"Sponge gardens",visitor:"notothen",rock:6378612,sand:5539995,canopy:["vase","vase","soft","fan"],understory:["soft","whip","vase"],apron:["star","cucumber","brittle"],fauna:["star","anemone","brittle","shrimp","urchin","cucumber"]}};function Qc(e){const t={"reef-shelf":"pelagic-island-arc","pelagic-deep":"equatorial-convergence","temperate-channel":"temperate-strait","polar-shelf":"boreal-ice-gate","polar-trench":"southern-ice-margin","glacial-sound":"austral-research-corridor"}[e.key],a=e.regionId&&Object.hasOwn(Rl,e.regionId)?e.regionId:t,s=Rl[a],o=[...new Set([...s.canopy,...s.understory,...s.fauna,...s.apron,s.visitor])];return{id:a,habitat:s,kinds:o}}const zc=72,Ac=184,Go=zc/Ac,sn=2*Math.PI;function pn(e,t){return Math.abs(e-1.65-1.1*Math.sin(t*.21))}function mn(e,t,a){const s=.09*Math.sin(.73*t+Math.cos(a*.56))+.09*Math.cos(1.28*a+t*.16)+.15*Math.sin(.24*t-.28*a);if(e.seabedY!==null)return e.seabedY+s;const o=Math.max(0,1-pn(t,a)/4.7);return(e.key==="polar-trench"?-8.45:-7.05)+s-15*o*o}function Tr(e,t,a){const s=Math.floor(t/Go)*Go,o=Math.floor(a/Go)*Go,n=(t-s)/Go,r=(a-o)/Go,i=mn(e,s,o+Go),c=mn(e,s+Go,o);return n+r<=1?i*r+c*n+(1-n-r)*mn(e,s,o):i*(1-n)+c*(1-r)+(n+r-1)*mn(e,s+Go,o+Go)}const xn=.86,Qo=104;function ei(e,t,a){const s=Math.max(0,Math.min(1,(.43-Math.hypot(e,t))/.1)),o=Math.max(0,Math.min(1,(t-.04)*28)),n=Math.max(0,Math.min(1,(.083-t)*4.3)),r=e+.051*Math.sin(t*25+e*7),i=.42+.19*Math.cos(38*r)+.26*Math.sin(41*t+15*e)+.13*Math.sin(88*r-37*t),c=.39*Math.sin(125*e+41*t)*Math.cos(94*t)+.22*Math.sin(55*t-86*e),l=a==="temperate-channel"?.36:a==="polar-shelf"?.56:a==="glacial-sound"?.73:1;return s*(.002+.002*(1-.88*o)*c+l*n*(.033+.106*i))}function k1(e,t,a){const s=xn/Qo,o=Math.floor(e/s)*s,n=Math.floor(t/s)*s,r=(e-o)/s,i=(t-n)/s,c=ei(o,n+s,a),l=ei(o+s,n,a);return r+i<1?i*c+r*l+(1-r-i)*ei(o,n,a):(1-r)*c+(1-i)*l+(r+i-1)*ei(o+s,n+s,a)}function*S1(e,t){const{id:a,habitat:s,kinds:o}=Qc(e),n=dt(st(t,a,"rock garden")),r=d=>d[Math.floor(n()*d.length)],i=[],c=[],l=new Map,u=e.seabedY===null,f=e.key==="polar-shelf",h=e.season==="summer",y=u?7.8:4.44,v=3.59;function k(d,S,x,b,C,A){const F=Tr(e,d,S),P=Math.min(-5.04,F+C),R={x:d,y:P,z:S,rx:x,rz:b,rise:P-F,angle:A,residents:[]};return i.push(R),R}function p(d,S,x,b,C,A=!1,F=n()*sn,P=!1){const R=C*ea[S][1]*zo,D=A?Tr(e,x,b):d.y+(d===w?z(x-y,b-v):0),T={kind:S,x,z:b,size:R,heading:F,stand:P,y:D-R*(s.fauna.includes(S)?.009:.041),phase:n()*sn,tint:n(),id:c.length};return d.residents.push(T),c.push(T),T}const w=k(y,v,.81,.76,.95,.08),M=a==="temperate-strait",g=e.key==="reef-shelf"||e.key==="pelagic-deep"?x1(t,a,xn,Qo):void 0,z=g?.height??((d,S)=>k1(d,S,e.key)),m=g&&{site:w,habitat:s,kinds:o,id:a,seed:t,relief:g,specimens:l,plant:p,span:d=>ea[d][1]*zo};if(m)yield,yield*b1(m);else{const d=f?1.28:1,S=f?.026:M?.019:.031;for(let D=0;D<13;D++)for(let T=-10;T<=10;T++){const E=(T+n()*.81-.4)*S,j=.045-.028*(D+n()*.73),_=Math.sin(17*j)*.052-.023;if(Math.abs(E-_)<.045&&D<7||E*E+j*j>.345*.345)continue;const N=E<-.084+.061*Math.cos(14*j),O=M&&!N?"grass":s.canopy[(Math.floor((E+.47)*8)+Math.floor(3*Math.sin(D*.23))+s.canopy.length)%s.canopy.length],$=r(s.understory),W=n()<.74||D>7;p(w,W?O:$,y+E,v+j,(.76+n()*.63)*d*(D<2?.74:1))}const x=o.filter(D=>D!==s.visitor).sort((D,T)=>ea[D][1]-ea[T][1]);let b=0;const C=x.map(D=>{const T=ea[D][1]*zo*(f?.42:.65)+.006;b+=T;const E=b;return b+=T,E});x.forEach((D,T)=>{const E=C[T]-b*.5,j=.115+Math.cos(19*E)*.027,_=p(w,D,y+E,v+j,1,!1,D==="fan"?.18:D==="crab"?-.53:.42);l.set(D,_)});for(let D=0;D<142;D++){const T=n()*sn,E=.16+n()*.215,j=E*Math.cos(T),_=E*Math.sin(T);_<.025||_<.18&&Math.abs(j)<b*.55||Math.abs(j)<.07&&_<.34||p(w,n()<.48?r(s.fauna):r(s.understory),y+j,v+_,.7+n()*.65)}for(let D=0;D<550;D++){const T=D*2.4,E=.38*Math.sqrt(n()),j=E*Math.cos(T),_=E*Math.sin(T);if(_>.05&&_<.18&&Math.abs(j)<b*.54||_>.18&&Math.abs(j)<.065&&n()>.3)continue;const N=M&&j>-.08?"grass":r(_>.13?s.apron:s.understory);p(w,n()<.26?r(s.fauna):N,y+j,v+_,.46+n()*.78)}const A=s.visitor,F=A==="notothen",P=F?8:M?11:f?18:28,R=dt(st(t,a,"reef-visitors"));for(let D=0;D<P;D++){const T=y+(R()-.5)*(F?.35:.21),E=v+(F?.085:.052)+(R()-.5)*.078,j=p(w,A,T,E,.76+R()*.46,!1,0);j.y=w.y+(F?.024:f?.145:.084)+R()*(F?.017:.046),D===0&&l.set(A,j)}if(M)for(let D=0;D<1950;D++){(D&511)===0&&(yield);const T=.091+.19*Math.sin(D*2.4)*Math.sqrt(n()),E=-.083+.193*Math.cos(D*2.4)*Math.sqrt(n());E<.075+.026*Math.cos(27*T)&&T*T+E*E<.34*.34&&p(w,"grass",y+T,v+E,.7+.72*n())}}yield;for(let d=0;d<25;d++){const S=d*2.4,x=.78+.92*(d/25)+n()*.14,b=y+Math.cos(S)*x,C=v+Math.sin(S)*x*.87;if(u&&pn(b,C)<4.2)continue;const A=.36+.27*n(),F=(1.07-.52*d/25)*(.58+.41*n()),P=k(b,C,A,A*.86,F,S);P.y=Math.min(P.y,w.y-.07-.34*d/25),P.rise=P.y-Tr(e,b,C);const R=r(s.canopy);for(let D=0;D<15;D++){const T=b+.49*A*Math.sin(2.4*D)*Math.sqrt(n()),E=C+.46*A*Math.cos(2.4*D)*Math.sqrt(n()),j=D%3===0?r(s.understory):R,_=(.061+.121*n())*(M?.72:1);p(P,j,T,E,_/(ea[j][1]*zo),!1,n()*sn,!0),D%4===0&&p(P,r(s.fauna),T+.02,E+.025,.78+.39*n())}}for(let d=-12;d<=12;d++)for(let S=-12;S<=12;S++){S===-12&&(yield);const x=1.88*(d+.72*(n()-.5)),b=1.88*(S+.72*(n()-.5));if(Math.hypot(x-y,b-v)<2.1||Math.hypot(x,b)>23||u&&pn(x,b)<4.45)continue;const A=.42*Math.sin(.57*x+.2*b)+.25*Math.cos(1.08*b-.23*x);if(n()>.76+A*.57)continue;const F=.58+.41*n()+.24*A,P=2+Math.floor(3*n()),R=2.1+.52*Math.sin(.38*x+.15*b),D=r(s.canopy);for(let T=0;T<P;T++){const E=R+.93*n()+T*2.4,j=T===0?0:F*(.75+.52*n()),_=F*(T===0?1:.29+.43*n()),N=_*(.62+.41*n()),O=x+Math.sin(E)*j,$=b+Math.cos(E)*j;if(u&&pn(O,$)<4.35||Math.hypot(O-y,$-v)<1.06)continue;const W=k(O,$,_,N,_*(.29+.62*n())+.032,R+n()*.42),V=n()<.72?D:r(s.canopy),G=T?5:10,Y=f&&!h?.86:1;for(let oe=0;oe<G;oe++){const ee=oe*2.4+n()*.33,ce=Math.sqrt(n())*.52*Math.min(_,N),L=O+Math.cos(ee)*ce,B=$+Math.sin(ee)*ce,X=oe===1?r(s.fauna):oe%4===3?r(s.understory):V;p(W,X,L,B,(.73+.66*n())*Y)}const ie=T?7:16;for(let oe=0;oe<ie;oe++){const ee=oe*2.4+.21*n(),ce=Math.sqrt((oe+.33)/ie),L=Math.cos(ee)*ce*.64*_,B=Math.sin(ee)*ce*.62*N,X=O+L*Math.cos(W.angle)+B*Math.sin(W.angle),ue=$+B*Math.cos(W.angle)-L*Math.sin(W.angle),ae=oe%4===0?r(s.canopy):V,te=(.21+.27*n())*Math.min(.7,_),Me=ae==="grass"||ae==="wrack"||ae==="whip"?te*.53:te;p(W,ae,X,ue,Me*Y/(ea[ae][1]*zo),!1,n()*sn,!0)}if(!T)for(let oe=0;oe<8;oe++){const ee=O+_*(1.11+n()*.49),ce=$+N*(n()-.5)*1.9;u&&pn(ee,ce)<4||p(W,r(s.apron),ee,ce,.72+.5*n(),!0)}}}return m&&(yield*M1(m,i)),{id:a,habitat:s,kinds:o,site:w,outcrops:i,residents:c,specimens:l,surface:z,homes:g?.homes??[]}}function z1(e,t){const a=dt(e),s=[],o=[],n=new Ie(5451607),r=new Ie(7423586),i=new Ie(16770743),c=t?[11557498,14847860,14522753,10906006]:[6721398,9088637,12813166,11433365];function l(f,h,y){const v=.85+.15*a();for(const k of[f,h,y])s.push(k.x,k.y,k.z),o.push(k.c.r*v,k.c.g*v,k.c.b*v)}for(let f=0;f<2;f++){const h=4-f,y=2*Math.PI/h,v=a()*2*Math.PI;for(let k=0;k<h;k++){const p=y*(1.01+a()*.56),w=v+k*y+.28*a(),M=f?-.31-.18*a():-.023+.053*a(),g=(a()-.5)*.24,z=(t?.39:.28)+.36*a(),m=new Ie(c[Math.floor(a()*c.length)]),d=m.clone().lerp(i,.48+.46*a()),S=4-k%2;let x=[];for(let b=0;b<=S+1;b++){const C=b===0||b===S+1,A=(b+(C?0:(a()-.5)*.42))/(S+1),F=w+A*p,P=Math.cos(F),R=Math.sin(F),D=(W,V,G)=>({x:W*P,y:V,z:W*R,c:G}),T=M+g*(A-.5)+.055*Math.sin(F*5)+.046*(a()-.5),E=.585+.16*f,j=.79+.28*f+.11*a(),_=j+.065+z*Math.sin(Math.PI*A)*(.63+.46*a()),N=T-.052+a()*.093,O=D(E,Math.min(-.13,T-.14),r),$=C?[O]:[O,D(j,T+.077,m),D(_-.047,N,d),D(_,N-.052-.04*a(),m),D(E+.08,T-.31,n)];for(let W=0;W<4&&b>0;W++)C||l(x[W]??x[0],$[W],$[W+1]),b>1&&l(x[W],$[W+1]??$[0],x[W+1]);x=$}}}const u=new ut;return u.setAttribute("position",new Ze(s,3)),u.setAttribute("color",new Ze(o,3)),u.computeVertexNormals(),u}function*A1(e,t,a,s){const o=t.id==="western-tropical-passage";if(!o&&t.id!=="pelagic-island-arc")return[];const n=dt(st(t.id,s,"reef banks")),r=[[],[],[]];for(let v=1;v<t.outcrops.length;v++)r[Math.floor(n()*r.length)].push(t.outcrops[v]);const i=new vt,c=new Z,l=new Ie(11589626),u=new Ie(16766119),f=new Ie,h=2*Math.PI*n(),y=[];for(const[v,k]of r.entries()){if(!k.length)continue;yield;const p=z1(st(s,"plates",v),o),w=new Ut(p,a,k.length);w.name="reef-bank-"+v;for(const[M,g]of k.entries()){i.makeRotationY(g.angle).scale(c.set(g.rx,g.rise,g.rz)).setPosition(g.x,g.y,g.z),w.setMatrixAt(M,i);const z=.5+.32*Math.cos(.83*g.x+.38*g.z+h)+.18*Math.sin(.73*g.z-.57*g.x);w.setColorAt(M,f.copy(l).lerp(u,z).multiplyScalar(.79+.21*n()))}e.add(w),y.push(w)}return y}function P1(){const e=[],t=new ud,a=new Z,s=new Z,o=new Z,n=new Z,r=new Z,i=new Z,c=[0,-.32,.32,-.65,.65,-1,1,-1.56,1.56,2.2,-2.2,Math.PI],l={id:-1,theta:0,phi:0},u=[new Z,new Z,new Z,new Z,new Z];function f(h,y,v,k,p,w){const M=w[k.id*2],g=w[k.id*2+1],z=h.x-k.x,m=h.z-k.z;if(t.origin.set(M*z-g*m,h.y-k.y,g*z+M*m).divideScalar(k.size),t.direction.set(M*y.x-g*y.z,y.y,g*y.x+M*y.z),p.boundingSphere||p.computeBoundingSphere(),!t.intersectsSphere(p.boundingSphere))return!1;const d=p.attributes.position,S=p.index?.count??d.count,x=(v/k.size)**2;for(let b=0;b<S;b+=3)if(o.fromBufferAttribute(d,p.index?p.index.getX(b):b),n.fromBufferAttribute(d,p.index?p.index.getX(b+1):b+1),r.fromBufferAttribute(d,p.index?p.index.getX(b+2):b+2),t.intersectTriangle(o,n,r,!1,i)&&i.distanceToSquared(t.origin)<x)return!0;return!1}return(h,y,v,k,p,w,M,g)=>{if(h.id===l.id)return l;l.id=h.id,l.theta=v,l.phi=k;const z=h.refuge.home,m=p*1.32;e.length=0;for(let S=0;S<w.length;S++){const x=w[S];(x.x-y.x)**2+(x.z-y.z)**2+(x.y-y.y)**2<(x.size*1.4+m+z.size)**2&&e.push(x)}u[0].copy(y),u[3].set(z.x,z.y+Math.min(y.y-z.y,z.size*.31),z.z),u[4].copy(u[3]).addScaledVector(s.set(z.sin,0,z.cos),z.size*.7);let d=1/0;for(let S=0;S<4;S++){const x=S===3?.38:k-.32*S;for(const b of c){let C=Math.abs(b)*.19+Math.abs(k-x)*.47;if(!(C>=d)){s.setFromSphericalCoords(1,x,v+b),a.set(s.z,0,-s.x).setLength(h.size*.31),u[1].addVectors(y,a),u[2].subVectors(y,a);for(let A=0;A<u.length&&C<d;A++)for(let F=0;F<e.length;F++){const P=e[F],R=u[A],D=P.x-R.x,T=P.y-R.y,E=P.z-R.z,j=D*s.x+T*s.y+E*s.z;if(j<-P.size*1.4||j>m+P.size*1.4)continue;const _=(D-p*s.x)**2+(T-p*s.y)**2+(E-p*s.z)**2;if(f(R,s,m,P,M(P.id,_<(7.4*P.size)**2),g)){C+=A===0?8:A<=2?2:1;break}}if(C<d&&(d=C,l.theta=v+b,l.phi=x),d===0)return l}}}return l}}const cf=e=>e*e*(3-2*e);function lf(e,t,a,s,o){const n=e.home,r=n.x+(n.cos*t+n.sin*s)*n.size,i=n.z+(n.cos*s-n.sin*t)*n.size;return o.set(r,n.floor(r,i)+a*n.size,i)}function C1(e,t,a,s){const o=a*.57+e.phase,n=(1+t.offset+a/t.period+.048*Math.sin(o))%1,r=cf(Math.max(0,Math.min(1,n/.3,(.79-n)/.123))),i=Math.sin(2.1*a+e.phase),c=-.284+(.31+t.reach)*r+.014*i,l=(.035+.092*r)*Math.sin(o*1.34)+.023*t.side,u=e.kind==="shrimp"?.046+.051*Math.pow(Math.max(0,i),6):.001;return lf(t,l,u,c,s)}function D1(e,t,a,s,o){const n=.52*a+e.phase,r=(1+t.offset+a/t.period+.042*Math.sin(n))%1,i=r<.5?4.2:-8.2,c=Math.max(0,Math.min(1,(r<.5?r:r-.825)*i)),l=cf(c),u=6*c*(1-c)*i*(1/t.period+.02184*Math.cos(n)),f=a*1.93+e.phase,h=a*1.34+t.offset*2*Math.PI,y=l*l,v=.102*Math.sin(f)+y*(t.side+.275*Math.sin(h)),k=-.19+t.reach*l+.067*Math.cos(f)+.126*Math.cos(h)*y,p=.302+.027*Math.sin(f)+y*(t.lift+.127*Math.cos(h));if(lf(t,v,p,k,s),k>.52){const z=t.home.floor(s.x,s.z)+e.size*.51,m=s.y-z,d=e.size*.48;m<d&&(s.y=m<=-d?z:z+(m+d)**2/(4*d))}const w=.19686*Math.cos(f)+2*l*u*(t.side+.275*Math.sin(h))+.3685*y*Math.cos(h),M=t.reach*u-.12931*Math.sin(f)+.252*l*u*Math.cos(h)-.16884*y*Math.sin(h),g=.05211*Math.cos(f)+2*l*u*(t.lift+.127*Math.cos(h))-.17018*y*Math.sin(h);return o&&(o.pitch=Math.max(-.62,Math.min(.62,Math.atan2(g,Math.hypot(w,M))))),t.home.yaw+Math.atan2(-M,w)}const bs=2*Math.PI,no=16773060,Rr=1514553,Mo=new Z(0,1,0),Ho=new Z(1,0,0),Va=new Z(0,0,1);function F1(e,t,a){const s=dt(t),o=s()>.5,n=[],r=[],i=[],c=new Map;function l(d){n.push(d[0],d[1],d[2]);let S=c.get(d[3]);S||(S=new Ie(d[3]),c.set(d[3],S)),r.push(S.r,S.g,S.b),i.push(d[4]??0)}function u(d,S,x){l(d),l(S),l(x)}const f=new Z,h=new Z,y=new Z;function v(d,S,x,b){let C=[];for(let A=0;A<d.length;A++){const F=d[Math.max(0,A-1)],P=d[Math.min(A+1,d.length-1)],[R,D,T,E,j,_=0,N=E]=d[A];f.set(P[0]-F[0],P[1]-F[1],P[2]-F[2]).normalize(),y.crossVectors(f,x).normalize(),h.crossVectors(y,f);const O=[];for(let $=0;$<S;$++){const W=E*Math.cos($*bs/S),V=N*Math.sin($*bs/S);O.push([R+W*h.x+V*y.x,D+W*h.y+V*y.y,T+W*h.z+V*y.z,b?b(A,$,j):j,_])}if(A)for(let $=0;$<S;$++){const W=($+1)%S;d[A-1][3]&&u(C[$],C[W],O[$]),E&&u(O[$],C[W],O[W])}C=O}}function k(d,S,x,b,C,A=b,F=b,P=0){v([[d,S-A,x,0,C,P],[d,S,x,b,C,P,F],[d,S+A,x,0,C,P]],4,Ho)}function p(d,S,x,b,C){v([[d,S-b,x,0,6046276],[d,S-.48*b,x,.87*b,3549506],[d,S+.31*b,x,b,Rr],[d,S+.78*b,x,.67*b,2107461],[d,S+b,x,0,4740482]],7,Ho),k(d+.54*b,S+.47*b,x+.64*b*C,b*.32,16776934)}function w(d,S,x){const b=[],C=[];for(const[A,F,P,R,D,T]of d)b.push([A-R*S,F,P-R*x,D,T]),C.push([A+R*S,F,P+R*x,D,T]);for(let A=1;A<d.length;A++)u(b[A-1],C[A-1],b[A]),d[A][3]&&u(b[A],C[A-1],C[A])}if(e==="crab"){const d=o?14373171:11225144,S=o?8466761:7615554,x=o?16746578:15562308;v([[0,.053,0,0,S],[0,.092,0,.17,16037760,0,.227],[0,.168,0,.207,d,0,.258],[0,.224,0,.176,x,0,.205],[0,.256,0,0,d]],a?16:6,Ho,(b,C,A)=>C%4===1?d:A);for(const b of[-1,1]){for(let F=0;F<4;F++){const P=.126-.084*F,R=(1.36-F)*.084,D=(.5-.038*Math.abs(F-1.45))*b,T=[[P,.116,.13*b,.034,S],[P+R,.164,D*.73,.032,x,.18],[P+R*1.28,.117,D*.91,.023,d,.48],[P+R*1.55,.048,D*.97,.015,no,.75],[P+R*1.86,0,D,0,S,1]];a?v(T,5,Ho):w([T[0],T[1],T[4]],1,0)}const C=[[.13,.124,.142*b,.042,S],[.226,.133,.284*b,.05,d,.06],[.303,.19,.292*b,.082,x,.1,.061],[.365,.201,.263*b,.071,d,.17,.051],[.403,.19,.225*b,.035,x,.22],[.414,.174,.168*b,0,no,.34]],A=[[.348,.224,.257*b,.036,d,.16],[.375,.266,.216*b,.03,x,.25],[.393,.258,.178*b,.023,no,.36],[.401,.224,.15*b,0,no,.45]];if(a){v(C,7,Mo),v(A,5,Mo),v([[.146,.172,.099*b,.032,x],[.189,.241,.108*b,.021,16757086]],6,Va),p(.191,.247,.109*b,.037,b),k(.2,.135,.026*b,.024,16100725,.029,.028),v([[.191,.174,.044*b,.006,S],[.247,.187,.055*b,.004,x,.49],[.282,.216,.087*b,0,no,1]],4,Va);for(let F=0;F<4;F++){const P=-.105+F*.058,R=(.086+.064*Math.sin(F*.91))*b,D=.257-.032*Math.hypot(P/.176,R/.205);k(P,D,R,.015,o?16764788:16758117,.008,.023),v([[P,.155,.224*b,.024,d],[P+.018,.171,(.253+.024*Math.sin(F*.9))*b,0,x]],4,Mo)}k(-.019,.248,.05*b,.024,d,.009,.022),k(.072,.241,.065*b,.014,no,.009,.024)}else v([C[0],C[2],C[5]],4,Mo),w([A[0],A[1],A[3]],1,0),k(.184,.225,.1*b,.033,Rr)}}if(e==="lobster"||e==="shrimp"){const d=e==="shrimp",S=d?o?16271940:15296082:o?8864560:3493720,x=d?16757365:15107903,b=d?14038085:5843523,C=d?16773336:16767614;for(let D=-2;D<=2;D++){const T=[[-.316,.071,.012*D,.017,S,.16],[-.411+.008*D*D,.037,.049*D,.012,x,.27,.038],[-.449+.011*D*D,.016,.056*D,.006,b,.34,.032],[-.462+.011*D*D,.012,.057*D,0,C,.36]];a?v(T,5,Mo):w(T.map(([E,j,_,N,O,$,W])=>[E,j,_,W??N,O,$]),0,1)}const A=d?.129:.031,F=[[-.369,.057,0,0,b,.24]];for(let D=0;D<6;D++){const T=D/5,E=-.337+T*.289,j=.075+.036*T+A*Math.sin(T*(d?2.41:2.03)),_=d?.031+.04*T:.042+.04*T;if(F.push([E,j,0,_,x,.19*(1-T),_*(d?.86:1.24)]),a&&F.push([E+.023,j+.006,0,_*.99,S,.17*(1-T),_*1.09],[E+.028,j+.007,0,_*.89,b,.16*(1-T),_]),d&&a&&D>0)for(const N of[-1,1])v([[E,j-.61*_,.024*N,.013,S,.1],[E-.037,j-.091,.029*N,.017,x,.33,.005],[E-.058,j-.112,.036*N,0,C,.65]],4,Va)}v(a?F:[F[0],F[2],F[5],F[6]],a?9:4,Mo,(D,T,E)=>T===0&&d||D%3===1&&T===2?C:E);const P=d?.168:.15,R=[[-.109,P,0,.044,b],[-.042,P,0,d?.082:.106,S,0,d?.063:.119],[.098,P,0,d?.079:.109,x,0,d?.065:.123],[.18,P-.005,0,d?.057:.074,S,0,.071],[.217,P+.017,0,0,C]];v(a?R:[R[0],R[2],R[4]],a?10:5,Mo,(D,T,E)=>T===0&&d?C:E),a&&v([[.142,P+.045,0,.032,S],[.244,P+.079,0,.018,x],[d?.357:.276,P+.106,0,0,C]],5,Va);for(const D of[-1,1]){const T=d?.152:.232;for(let j=0;j<5;j++){const _=.141-j*(d?.041:.051),N=(2-j)*.053+(d?.095:0),O=[[_,P-.037,.034*D,.018,b],[_+N*.43,.108,T*.78*D,d?.009:.019,S,.22],[_+N*.71,.063,T*D,d?.007:.013,C,.54],[_+N,0,T*.94*D,0,x,1]];a?v(O,4,Ho):w([O[0],O[1],O[3]],1,0)}const E=[[.15,P+.056,.052*D,.02,S],[.247,P+.133,.089*D,.016,x,.08],[.327,P+.181,.129*D,.011,b,.22],[.422,P+.211,.195*D,.008,C,.48],[.537,P+.193,.304*D,.005,x,.78],[.67,P+.106,.439*D,0,C,1]];if(d)for(const j of E)j[1]-=.105*(j[5]??0),j[2]*=.64,j[3]*=.65;if(a){v(E,4,Va),v([[.177,P,.05*D,.007,S],[.32,P+.036,.069*D,.005,C,.41],[.452,P-.012,.072*D,0,C,1]],4,Va),p(.18,P+.029,.064*D,.027,D);for(let j=0;j<5;j++){const _=.111-.042*j;d||v([[_,P+.064,.06*D,.021,S],[_+.027,P+.126,.078*D,0,C]],4,Va),k(_,P+.024,(d?.056:.109)*D,.011,C,.022,.012)}}else w([E[0],E[2],E[5]],0,1),k(.175,P+.042,.076*D,.029,Rr)}}if(e==="star"||e==="brittle"){const d=e==="brittle",S=d?.078:.16,x=d?o?9853305:10570814:o?15684151:16224307,b=d?16623704:16764526,C=d?4663633:12596550;for(let F=0;F<5;F++){const P=bs*F/5,R=Math.cos(P),D=Math.sin(P),T=.456+.065*s(),E=s()*bs,j=[],_=d?a?14:6:a?6:4;for(let N=0;N<=_;N++){const O=N/_,$=S*.45+(T-S*.45)*O,W=Math.sin(O*(d?7.6:2.4)+E)*O*(d?.103:.032),V=R*$-D*W,G=D*$+R*W,Y=(d?.024:.101)*(1-.9*O),ie=(d?.008:.006)+Y*(d?.84:.58),oe=d&&N%3===1?b:N===_?no:x,ee=(d?.74:.17)*O*O;if(j.push([V,ie,G,Y*.64,oe,ee,Y]),!(!a||N===0||N===_)){for(const ce of[-1,1]){const L=ce*Y;d?v([[V-D*L*.82,ie,G+R*L*.82,.004,x,ee],[V+R*L*.49-D*L*1.83,ie+.004,G+D*L*.49+R*L*1.83,0,no,ee]],3,Mo):k(V-D*L*.49,ie+Y*.48,G+R*L*.49,Y*.104,b,Y*.107,Y*.11,ee)}d||k(V,ie+Y*.64,G,Y*.156,no,Y*.11,Y*.156,ee)}}a||!d?v(j,a?d?4:7:3,Mo,(N,O,$)=>O===0&&!d?b:O===3?C:$):w(j,-D,R)}const A=d?.054:.135;if(v([[0,.002,0,0,C],[0,.028,0,S,x],[0,A*.83,0,S*.79,x],[0,A,0,0,b]],a?15:5,Ho,(F,P,R)=>P%3===1?b:R),a)for(let F=0;F<5;F++){const P=F*bs/5;k(.55*S*Math.cos(P),A*.91,.55*S*Math.sin(P),.086*S,no)}}if(e==="urchin"){const d=o?5317203:2108502,S=o?11159935:4353158,x=o?16757401:8182458;v([[0,0,0,0,d],[0,.126,0,.242,d],[0,.235,0,.23,d],[0,.332,0,.136,S],[0,.36,0,0,d]],a?15:5,Ho);const b=a?124:30;for(let C=0;C<b;C++){const A=-.327+1.32*(C+.45)/b,F=C*2.39996323,P=Math.cos(F)*Math.sqrt(1-A*A),R=Math.sin(F)*Math.sqrt(1-A*A),D=.389+.117*s(),T=C%5===0||C%7===0,E=[[.209*P,.168+.159*A,.209*R,a?.024:.064,d],[P*D*.72,.168+.72*A*D,R*D*.72,.013,T?x:S,.04],[P*D,.168+A*D,R*D,0,T?no:x,.096]];a?v(E,3,Mo):w([E[0],E[2]],-Math.sin(F),Math.cos(F))}}if(e==="cucumber"){const d=o?10043476:5795164,S=o?6561604:3358288,x=o?15829837:14920556,b=[],C=a?14:6;for(let A=0;A<=C;A++){const F=A/C,P=F*.88-.46,R=.07*Math.sin(Math.PI*F),D=Math.pow(Math.sin(F*Math.PI),.52),T=A===0||A===C?0:.043+.105*D,E=.088+.041*D+.016*Math.cos(F*8.2);if(b.push([P,E,R,T,d,.066*D,T*1.06]),!(!a||T===0)){for(let j=-2;j<=2;j++){const _=.608*j+.08*s(),N=Math.cos(_),O=Math.sin(_),$=.026+.037*s(),W=T*1.06;v([[P,E+N*T*.85,R+O*W*.85,.026,S,.066*D],[P-.006,E+N*(T+.012),R+O*(W+.012),.015,x,.1],[P-.018,E+N*(T+$),R+O*(W+$),0,no,.19]],4,Ho)}for(const j of[-1,1])v([[P,E*.58,R+.66*T*j,.019,d],[P,.007,R+.78*T*j,0,x,.29]],4,Ho)}}v(b,a?12:6,Mo,(A,F,P)=>F>=4&&F<=8?S:P);for(let A=0;A<(a?10:6);A++){const F=A*bs/(a?10:6),P=Math.cos(F),R=Math.sin(F),D=[[.355,.118+.039*P,.039*R,.015,S],[.449,.119+.088*P,.088*R,.011,x,.47],[.5,.116+.1*P,.1*R,0,no,.95]];a?(v(D,4,Mo),k(.47,.119+.095*P,.095*R,.017,no,.016,.016,.72)):w(D,0,1)}}if(e==="anemone"){const d=o?10107254:1404277,S=o?16149108:3193247,x=o?16757621:9168831,b=o?16772531:16762317;v([[0,0,0,0,d],[0,.012,0,.205,d],[0,.14,0,.159,S],[0,.241,0,.256,d,.07],[0,.283,0,.21,S,.1],[0,.271,0,.086,x,.1],[0,.307,0,.056,b,.1],[0,.255,0,0,d,.1]],a?18:5,Ho,(A,F,P)=>A>3&&F%3===1?x:P);const C=a?36:15;for(let A=0;A<C;A++){const F=A>=C*.59,P=A*2.39996323,R=Math.cos(P),D=Math.sin(P),T=(s()-.5)*.151,E=(F?.13:.359)+s()*(F?.12:.123),j=.394+s()*.225+(F?.121:0),_=F?.114:.218,N=a?F?.028:.035:.051,O=[[R*_,.246,D*_,N,d,.065],[R*_*1.17-D*T,.338,D*_*1.17+R*T,N*.94,S,.25],[R*E-D*T*.84,j*.84,D*E+R*T*.84,N*.62,x,.67],[R*E,j,D*E,N*.88,b,.95],[R*E*.985,j+.027,D*E*.985,0,b,1]];a?v(O,5,new Z(-D,0,R)):w([O[0],O[2],O[4]],-D,R)}}const M=new ut;M.setAttribute("position",new Ze(n,3)),M.setAttribute("color",new Ze(r,3)),M.setAttribute("flex",new Ze(i,1)),M.computeBoundingBox();const{min:g,max:z}=M.boundingBox,m=1/Math.max(z.x-g.x,z.z-g.z);return M.applyMatrix4(new vt().makeScale(m,m,m).setPosition(-(z.x+g.x)*.5*m,-g.y*m,-(z.z+g.z)*.5*m)),M.computeVertexNormals(),M}const T1={damsel:{depth:.194,width:.079,fork:.118,spread:.146,eye:.042,back:1471150,flank:3072957,band:4307447,fin:4704222,belly:12516321,flash:14352367},anthias:{depth:.148,width:.067,fork:.128,spread:.181,eye:.038,back:14037848,flank:16746039,band:16755778,fin:16204624,belly:16768430,flash:16767862},wrasse:{depth:.104,width:.052,fork:-.024,spread:.083,eye:.026,back:1659997,flank:3714949,band:16540972,fin:3840387,belly:16772031,flash:7402222},arcticCod:{depth:.089,width:.043,fork:.049,spread:.092,eye:.034,back:6510952,flank:9930116,band:10921377,fin:7825783,belly:15199194,flash:16773053},notothen:{depth:.122,width:.094,fork:-.027,spread:.101,eye:.036,back:3753539,flank:8554067,band:11835747,fin:9728077,belly:16768429,flash:14214547}};function R1(e,t,a){const s=T1[e],o=dt(t),{fork:n,spread:r,eye:i,back:c,flank:l,band:u,fin:f,belly:h,flash:y}=s,v=e==="damsel",k=e==="anthias",p=e==="wrasse",w=e==="notothen",M=e==="arcticCod",g=s.depth*(.95+.1*o()),z=s.width*(.94+.12*o()),m=dn(),d=M?.018:p?-.012:-.007,S=w?.94:p?.65:.79,x=[[-.291,.003,g*.22,z*.25],[-.224,.004,g*.31,z*.32],[-.164,.008,g*(v?.61:.49),z*.51],[-.054,.011,g*.78,z*.74],[.065,.009,g*.94,z*.89],[.164,.007,g,z],[.253,.009,g*(w?1:.93),z*.98],[.341,.009,g*S,z*(w?1:.84)],[.423,.005,g*(w?.58:.41),z*(w?.78:.57)],[.477,d-.008,g*.19,z*.28],[.5,d,g*.076,z*.14]],b=($,W)=>{if(W>.78)return c;if(W<-.52)return h;if(w&&$<.44&&W>-.4){const V=Math.sin(39*$+W*3.6)+.57*Math.cos(62*$-W*7.8);if(V>.46)return c;if(V<-.7)return y}if(p&&$<.35){if(!a&&W>0)return u;const V=.17*Math.sin(($-.01)*22);if(Math.abs(W-V)<.24)return u;if(W<V)return W<-.41?h:y}return $>.23&&$<.3&&W<.67&&(k||v)?u:W>.42?l:W<-.22?w?u:h:u};m.profile(a?x:[x[0],x[3],x[5],x[7],x[10]],b,a?16:6);const C=-.241,A=$=>-.5+(n>0?n*(1-Math.abs($)**1.86):-n*Math.abs($)**1.92),F=a?[-1,-.85,-.57,-.27,0,.27,.57,.85,1]:[-1,-.55,0,.55,1];m.skin("y",F.map($=>{const W=A($),V=C-(C-W-.014)*Math.abs($)**.83;return[r*$,(W+V)*.5,0,(V-W)*.5,.012-.01*Math.abs($)]}),($,W)=>Math.abs($)>.88*r?y:W<-.56?c:W>.24?f:l,a?6:4);function P($,W,V,G,Y,ie=0){const oe=W*g*G,ee=[oe,$,0,V,.012],ce=[oe+W*Y*.72,$-.027,0,V*.88,.007],L=[oe+W*Y,$-.043+ie,0,V*.44,.003];m.skin("y",a?[ee,ce,L]:[ee,L],(B,X)=>B===L[0]?k?u:y:X<-.5?c:f,a?6:3)}if(M?(P(.178,1,.077,.8,.064),P(.022,1,.071,.81,.046),P(-.146,1,.086,.43,.042),P(-.114,-1,.112,.35,.047),a&&P(.053,-1,.074,.66,.045)):(P(.041,1,.235,.55,g*(w?.69:.8)),a&&(w||k)&&P(.203,1,.056,.76,g*.81,.039),P(-.037,-1,.15,.47,g*.62)),a)for(const $ of[-1,1]){const W=w?.184:p?.085:.105,V=z*.84;m.skin("z",[[$*V,.183,-.012,.026,.027],[$*(V+W*.39),.108,-.022,.059,w?.07:.03],[$*(V+W*.81),.037,-.046,.063,w?.096:.032],[$*(V+W),-.027,-.06,.024,w?.076:.012]],(oe,ee,ce)=>Math.abs(oe)===V+W?y:ee<-.3||ce<-.49?f:w?u:l,6),m.skin("y",[[-.71*g,.146,.039*$,.037,.012],[-1.04*g,.085,.052*$,.034,.008],[-(k?1.71:1.19)*g,k?-.105:.014,.064*$,.009,.003]],oe=>Math.abs(oe)>1.14*g?y:f,4);const G=g*(w?.425:.3)+.005,Y=z*(w?.846:.724),ie=Y+.28*i;if(m.skin("z",[[(Y-.44*i)*$,.343,G,1.19*i,1.15*i],[ie*$,.343,G,1.14*i,1.11*i],[(Y+.34*i)*$,.346,G,.97*i,.94*i],[(Y+.64*i)*$,.346,G,.66*i,.66*i]],(oe,ee,ce)=>Math.abs(oe)<=ie?y:ce<-.34?4534342:991032,10),m.oval(.346+.26*i,G+.3*i,$*(Y+.659*i),i*.29,i*.28,i*.11,16775647,5),m.skin("y",[[-.44*g,.273,.84*z*$,.004,.004],[.011,.241,.99*z*$,.008,.005],[.45*g,.259,.886*z*$,.005,.004]],(oe,ee)=>ee>0?y:c,4),v||k||w)for(let oe=0;oe<4;oe++){const ee=.14-.054*oe,ce=oe%2?y:v?8449535:u,L=g*(.36+.075*Math.sin(oe*2))+.007,B=z*(.928-.05*oe)*$;m.skin("z",[[B-.006*$,ee,L,.011,.007],[B+.004*$,ee,L,.009,.006]],ce,4)}}a&&M&&m.skin("y",[[-.002,.468,0,.005,.003],[-.046,.462,0,.002,.001]],h,4);const R=m.geometry().toNonIndexed();R.deleteAttribute("eyeFold"),R.deleteAttribute("normal"),R.computeBoundingBox();const{min:D,max:T}=R.boundingBox,E=1/(T.x-D.x);R.applyMatrix4(new vt().makeScale(E,E,E).setPosition(-.5*E*(T.x+D.x),-.5*E*(T.y+D.y),-.5*E*(T.z+D.z)));const{color:j,position:_}=R.attributes,N=new Float32Array(j.count*3),O=new Float32Array(j.count);for(let $=0;$<j.count;$++)N[$*3]=j.getX($),N[$*3+1]=j.getY($),N[$*3+2]=j.getZ($),O[$]=Math.max(0,(-_.getX($)-.06)/.44)**1.56;return R.setAttribute("color",new at(N,3)),R.setAttribute("flex",new at(O,1)),R.computeVertexNormals(),R}const Lr=Math.PI*2,{sin:Ft,cos:Ko}=Math,da=(e=0,t=0,a=0)=>new Z(e,t,a),Xt=(e,t,a)=>da(Ko(e)*t,a,Ft(e)*t),L1={kelp:[4804653,5866309,11710004,15978853],sugar:[5388841,9004833,12752940,16768378],grass:[4547385,2459223,8303680,13823361],wrack:[5714210,8869156,12092720,15912537],red:[5839160,10429261,15093094,16753537],halimeda:[1402972,4560203,9291604,14347417]};function E1(e,t,a){const s=dt(t),[o,n,r,i]=L1[e].map(d=>new Ie(d)),c=Lr*s(),l=s()*.33;if(e==="kelp"||e==="sugar"){const d=.5+.5*Ft(c);n.lerp(new Ie(2318159),.65*d),r.lerp(new Ie(8627017),.76*d)}n.lerp(r,l),r.lerp(i,l*.67);const u=[],f=[],h=new Ie(9723950),y=da(),k=da(0,e==="grass"?.021:.053,0);function p(d,S,x){for(const{point:b,color:C}of[d,S,x])u.push(b.x,b.y,b.z),f.push(C.r,C.g,C.b)}function w(d,S,x,b,C,A){const F=S.clone().sub(d).normalize(),P=da(0,0,1).cross(F).normalize(),R=F.clone().cross(P);function D(E){const j=Lr*E/C,_=P.clone().multiplyScalar(Ko(j)).addScaledVector(R,Ft(j)),N=A.clone().multiplyScalar(.88+.12*Ko(j));return[{point:d.clone().addScaledVector(_,x),color:N},{point:S.clone().addScaledVector(_,b),color:N}]}let T=D(0);for(let E=1;E<=C;E++){const j=D(E);p(T[0],j[0],T[1]),p(T[1],j[0],j[1]),T=j}}if(w(y,k,.03,.019,a?6:3,o),a&&e!=="grass")for(let d=0;d<6;d++){const S=c+Lr*d/6,x=Xt(S,.038,.026);w(k,x,.012,.008,3,o),w(x,Xt(S+.25,.064+.019*Ft(3*S),.003),.008,.002,3,o)}function M(d,S,x,b=0){const C=[];for(let A=0;A<=d;A++){const F=A/d,{spine:P,angle:R,width:D,fold:T,tone:E}=x(F),j=Xt(R,D,0),_=Xt(R+Math.PI/2,D,0);let N;for(let O=0;O<=S;O++){const $=2*O/S-1,W=Math.abs($),V=b*(Ft(41*F+1.4*$+c)+.36*Ko(19*F-3*$)),G=P.clone().addScaledVector(j,$*(1+.22*V*W)).addScaledVector(_,T*(1-W)+W**3*V),Y=E.clone().lerp(i,a?(.09+.05*$+.06*V)*W:.05);O===S/2&&S>1&&Y.multiplyScalar(1.14);const ie={point:G,color:Y};A&&O&&N&&(p(N,C[O-1],C[O]),p(C[O],C[O-1],ie)),N=C[O],C[O]=ie}}}if(e==="kelp"){const d=Xt(c,.037,.24+.1*s());w(k,d,.019,.014,a?6:3,o.clone().lerp(n,.5));const S=d.clone().add(da(.043,.095,.012));M(a?4:1,a?4:1,b=>({spine:d.clone().lerp(S,b),angle:0,width:.014+.12*b,fold:.27*(1-b),tone:n.clone().lerp(r,.34*b)}));const x=7+Math.floor(3*s());for(let b=0;b<x;b++){const C=2*b/(x-1)-1,A=S.clone().add(da(.112*C,0,0)),F=(.73-.18*Math.abs(C))*(.83+.23*s()),P=.25+.34*s(),R=b*2.4+c,D=(.024+.024*s())*(a?1:1.15),T=s()*.34;M(a?13:4,a?2:1,E=>{const j=C*(.14*E+.14*E*E)+.032*E*Ft(7*E+R),_=F*E-P*E**3*(.24+.56*C*C),N=.127*E*Ft(R)+.16*E**2+.053*E*Ft(6*E+R);return{spine:A.clone().add(da(j,_,N)),angle:E*(.94*Ft(4*E+R)+.6*C),width:D*(.54+.55*Ft(2.8*E)-.41*E**7),fold:.24*E*Ko(5*E+R),tone:n.clone().lerp(r,.2+T+.41*Ft(2.41*E))}},.19)}}else if(e==="sugar")for(const d of[1,-1]){const S=d===1?1:.52+.24*s(),x=Xt(d*.76,.043,.126*S);w(k,x,.017,.012,a?5:3,o.clone().lerp(n,.4));const b=d*(.26+.36*s()),C=.095+.035*s(),A=c+d;M(a?30:12,a?6:1,F=>{const P=Xt(b,d*(.19*F+.085*F*F),.91*F-.05*F**4).add(da(.042*F*Ft(8*F+A),.004*F*Ko(41*F+A),.076*F*Ko(9*F+A))),R=(.13+.91*Ft(Math.PI*F)**.58+.1*F)*(1+.11*Ft(29*F+A));return{spine:x.clone().addScaledVector(P,S),angle:b+.54*Ft(6*F+A)+F*.75,width:C*R*S,fold:.12+.101*Ko(38*F+A),tone:n.clone().lerp(r,.26+.48*F+.14*Ft(14*F+A))}},.25)}else if(e==="grass")for(let d=-1;d<=1;d++){const S=da(d*.058,.013,.013*d);d&&(a?w(k,S,.012,.011,4,o):p({point:k,color:o},{point:S,color:o},{point:y,color:o}));for(let x=0;x<6;x++){const b=c+2.4*x+d*1.91,C=.1+.067*x+.13*s(),A=.7+.27*s()-.031*x,F=s();!a&&x%2||M(a?8:4,a?2:1,P=>({spine:S.clone().add(Xt(b+.17*Ft(5*P),C*P*P,A*P-.061*x*P**3)),width:(a?.013:.022)*(1-.4*P**12),angle:b+1.57+1.1*P*Ft(3*P+b),fold:.28,tone:o.clone().lerp(n,Math.min(1,P*5)).lerp(r,.23+.54*P).lerp(h,x>2?F*P**11:0)}))}}else if(e==="wrack")for(let d=0;d<4;d++){const S=c+d*2.4,x=.68+.24*s(),b=.13+.28*s(),C=A=>k.clone().add(Xt(S+.28*Ft(6*A+S),b*A**1.42,A*x));M(a?6:3,a?2:1,A=>({spine:C(A),angle:S+1.2*A,width:(a?.023:.036)*(1.1-.78*A),fold:.36,tone:o.clone().lerp(r,A)}));for(let A=0;A<6;A++){const F=C(.17+A*.133),P=S+A*2.4,R=.14+.095*s(),D=T=>F.clone().add(Xt(P,R*T*(1.28-.45*T),R*T*(.54+.36*T)));if(!(!a&&A===0)&&(M(a?4:1,1,T=>({spine:D(T),angle:P+.93+T,width:(a?.024:.042)*(1-.56*T),fold:0,tone:n.clone().lerp(r,.24+.68*T)})),!!a)){for(let T=0;T<4;T++){const E=D(.16+.19*T),j=P+(T%2?1:-1)*1.13;M(2,1,_=>({spine:E.clone().add(Xt(j,R*.43*_,R*.45*_)),angle:j+.82,width:.021*(1-.72*_),fold:0,tone:n.clone().lerp(i,.23+.36*_)}))}if(A>=3){const T=D(.65);w(D(.49),T,.004,.019,3,r),w(T,D(.8),.019,.004,3,r.clone().lerp(i,.43))}}}}else if(e==="red"){let d=function(S,x,b,C){const A=(.33-.05*C)*(.89+.25*s()),F=.087-.018*C,P=s()-.5,R=D=>S.clone().add(Xt(x,b*A*D,A*D)).add(Xt(x+1.57,.07*D*Ft(4*D+c+b),0));if(M(a?5:1,a?2:1,D=>({spine:R(D),angle:x+.61*P*D,width:F*(a?.31+.76*Ft((C===2?3.04:2.57)*D):.72+.15*D),fold:.32,tone:n.clone().lerp(r,.11+.3*C+.22*D)}),.32),C<2)for(const D of[-1,1])d(R(.95),x+.52*P,b*.68+D*(.43+.19*s()),C+1)};for(let S=0;S<4;S++)d(k,c+2.4*S,.3+.49*s(),0)}else{let d=function(S,x,b,C){const A=(.25-.026*C)*(.96+.24*s()),F=A*(.53+.17*s()),P=Xt(x,Ko(b),-Ft(b)),R=Xt(x,Ft(b),Ko(b)),D=(N,O)=>S.clone().addScaledVector(P,F*N).addScaledVector(R,A*O),T=n.clone().lerp(r,.13+.23*C),E={point:D(0,.49).add(Xt(x+1.57,.031,0)),color:T},_=(a?[[0,0],[.6,.06],[1,.5],[.9,.84],[.52,1],[0,.94],[-.52,1],[-.9,.84],[-1,.5],[-.6,.06]]:[[0,0],[1,.53],[.52,1],[-.52,1],[-1,.53]]).map(([N,O])=>({point:D(N,O),color:T.clone().lerp(i,.08+.24*O)}));if(a)for(let N=0;N<_.length;N++)p(E,_[N],_[(N+1)%_.length]);else for(let N=1;N<_.length-1;N++)p(_[0],_[N],_[N+1]);if(C<3)for(const N of[-1,1])C===2&&N===1||d(D(N*.52,1),x+.48*(s()-.5),b*.61+N*(.17+.33*s()),C+1)};for(let S=0;S<2;S++)d(k,c+S*1.35,.18+.36*s(),0)}let g=0;for(let d=1;d<u.length;d+=3)g=Math.max(g,u[d]);const z=new Float32Array(u.length/3);for(let d=0;d<u.length;d+=3)u[d]/=g,u[d+1]=Math.max(0,u[d+1]/g),u[d+2]/=g,z[d/3]=u[d+1]**1.5;const m=new ut;return m.setAttribute("position",new Ze(u,3)),m.setAttribute("color",new Ze(f,3)),m.setAttribute("flex",new at(z,1)),m.computeVertexNormals(),m.computeBoundingSphere(),m}const j1={staghorn:[[6369619,14637398,16751729,16772029],[5252963,11357099,15699140,14743807],[5584197,12282177,16761700,16773567]],table:[[6434885,13456732,16749673,16769968],[5123675,9913486,15435446,16767934],[2704988,3574931,8770992,16773024]],boulder:[[3885399,5670488,10077277,16772485],[3879257,5399961,4639162,16773022],[5779272,11817552,16750947,16767384]],fan:[[5514564,12399712,16411232,16764551],[4268114,9061276,14513605,16436707],[6828076,13261098,16755519,16771999]],sponge:[[7482161,14568228,16747568,16767595],[6367556,12004951,16745065,16759158],[7029290,12941858,16107064,16771734]],vase:[[4481141,8695742,13232342,16776419],[6050650,12233876,15850671,16775389],[5657200,10262963,13882072,16187373]],whip:[[6763322,12344119,16359248,16772543],[6500690,12670321,16357002,16772057],[5324107,12360567,16241818,16775901]],soft:[[7615815,13526110,16750192,16770743],[6502739,12940178,16233139,16773591],[6570048,14054454,16759123,16773561]]},Er=Math.PI*2,la=Math.PI*(3-Math.sqrt(5)),wt=(e,t,a)=>new Z(Math.cos(e)*t,a,Math.sin(e)*t),to=(e,t,a)=>e.clone().lerp(t,a);function uf(e,t,a,s=!1){const o=dt(t),n=dt(t^12854687),r=j1[e],[i,c,l,u]=r[Math.floor(o()*r.length)].map(W=>new Ie(W)),f=Er*o(),h=[],y=[],v=s?new Map:null,k=[];function p(W){if(v){const Y=v.get(W);if(Y!==void 0){k.push(Y);return}k.push(v.size),v.set(W,v.size)}const{p:V,c:G}=W;h.push(V.x,V.y,V.z),y.push(G.r,G.g,G.b)}function w(W,V,G){p(W),p(V),p(G)}function M(W,V){for(let G=0;G<W.length;G++){const Y=(G+1)%W.length;w(W[G],V[G],W[Y]),w(W[Y],V[G],V[Y])}}function g(W,V){for(let G=0;G<W.length;G++)w(W[G],V,W[(G+1)%W.length])}function z(W,V){return Array.from({length:W},(G,Y)=>V(Y*Er/W,Y))}function m(W,V,G,Y,ie,oe,ee=4,ce){const L=V.clone().sub(W).normalize(),B=(Math.abs(L.z)<.8?new Z(0,0,1):new Z(1,0,0)).cross(L).normalize(),X=B.clone().cross(L),ue=(Me,Fe,de)=>z(ee,ke=>({p:Me.clone().addScaledVector(B,Fe*Math.cos(ke)).addScaledVector(X,Fe*Math.sin(ke)),c:de})),ae=ue(W,G,ie);if(!Y)return g(ae,{p:V,c:oe});const te=ue(V,Y,oe);M(ae,te),ce&&g(te,{p:V.clone().addScaledVector(L,Y*.92),c:ce})}function d(){const W=new Z,V=(Y,ie,oe,ee,ce,L)=>{const B=(ue,ae,te)=>z(3,Me=>({p:wt(Me+f,ae,0).add(ue),c:te})),X=B(ie,ee,L);M(B(Y,oe,ce),X),w(X[0],X[2],X[1])},G=wt(f,.063,.54);a?m(W,G,.085,.024,i,l,5,u):V(W,G,.085,.028,i,u);for(let Y=0;Y<6;Y++){const ie=f+Er*(Y+.3*o())/6,oe=.22+.096*o(),ee=.167+.148*o(),ce=wt(ie,oe,ee),L=to(i,c,.5+.43*o()),B=to(l,u,.43+.38*o()),X=ce.clone().add(wt(ie-.56,.127+.055*o(),.162+.1*o())),ue=ce.clone().add(wt(ie+1.73,.122+.049*o(),.16+.18*o()));if(!a){m(W,ce,.087,.056,i,L,3),V(ce,X,.065,.025,L,B),V(ce,ue,.052,.019,c,u);continue}const ae=wt(ie-.22,oe*.52,ee*.7);m(W,ae,.076,.061,i,L,5),m(ae,ce,.067,.044,L,c,5);for(const te of[X,ue]){const Me=ce.clone().lerp(te,.55).add(wt(ie,.038,-.014));m(ce,Me,.048,.035,c,l,5),m(Me,te,.037,.016,l,B,5,u);for(let Fe=0;Fe<4;Fe++){const de=ce.clone().lerp(Me,.12+.27*Fe),ke=ie+Fe*la+.51*n(),se=de.clone().add(wt(ke,.072,.046+.069*n())),me=se.clone().add(wt(ke,.012,.039+.06*n()));m(de,se,.024,.017,c,l,3),m(se,me,.018,.01,l,B,3,u)}}for(let te=0;te<3;te++){const Me=te===0?ae:te===1?ce:G.clone().multiplyScalar(.52+.28*n()),Fe=Me.clone().add(wt(ie+1.2*te,.053,.092+.095*n()));m(Me,Fe,.036,.017,c,l,3,u);const de=Me.clone().lerp(Fe,.51);m(de,de.clone().add(wt(ie+te*1.63,.063,.081)),.02,.01,l,B,3,u)}}}function S(){const W=a?24:12;for(let V=0;V<3;V++){const G=f+V*la,Y=(V===0?.39:.32)*(.94+o()*.15),ie=.134+.108*V,oe=wt(G,.162+.035*o(),ie),ee=to(c,l,.09+.18*V),ce=to(i,c,.38+.29*V),L=de=>Y*(1+.16*Math.sin(3*de+G)+.106*Math.cos(5*de+f)+.066*Math.sin(8*de-f)),B=(de,ke)=>wt(de,ke*L(de),ke*(.027*Math.sin(2*de+G)+.029*Math.sin(de-G)+.02*Math.cos(4*de+G)+.042*ke)).add(oe),X=(de,ke,se,me)=>z(W,we=>({p:B(we,de).add(new Z(0,ke,0)),c:to(se,me,.5+.5*Math.sin(5*we+G))})),ue=X(1,-.006,l,u),ae={p:oe.clone().add(new Z(0,-.068,0)),c:i};if(m(new Z,oe.clone().add(new Z(0,-.043,0)),.087,.048,i,c,a?6:3),!a){const de=X(.87,-.038,ce,c).filter((ke,se)=>se%2===0);for(let ke=0;ke<de.length;ke++){const se=de[ke],me=de[(ke+1)%de.length],we=ue[2*ke+1];we.p.y+=.027+.017*Math.cos(2*ke+G),we.c=u,w(se,ue[2*ke],we),w(se,we,me),w(me,we,ue[(2*ke+2)%W])}g(de.reverse(),ae),g(ue,{p:oe,c:ce});continue}const te=X(.94,-.033,ce,c);g(te.slice().reverse(),ae),M(te,ue);const Me=X(.945,.011,u,l),Fe=X(.65,.009,ee,c);M(ue,Me),M(Me,Fe),g(Fe,{p:oe,c:ce});for(let de=0;de<32;de++){const ke=G+de*la,se=.93*Math.sqrt(de/32),me=B(ke,se),we=me.clone().add(wt(ke,.048*se*se,.026+.052*n()));me.y-=.012,m(me,we,.024,.011,ee,to(c,l,.23+.77*se),3,u)}}}function x(){const W=a?36:12,V=a?20:5,G=.5+.112*o(),Y=wt(f,.108,0);let ie;for(let oe=0;oe<V;oe++){const ee=oe/V,ce=z(W,L=>{const B=.084*Math.sin(3*L+f)+.044*Math.sin(5*L-f),X=ee*Math.PI*.5,ue=Math.cos(L)*Math.cos(X),ae=Math.sin(L)*Math.cos(X),te=4.3*ue+f,Me=4.9*ae+f*.75,Fe=.85*Math.sin(2*Me+.7*te)+.92*Math.cos(te+Me),de=14*X+1.6*Math.sin(2.1*te+.93*Math.sin(Me)-X*4)+1.66*Math.cos(Me+1.37*Math.sin(te+Me))+Fe,ke=Math.sin(de)*.5+.5,se=to(l,u,.42+.3*Math.cos(Me+te*.72)),me=ke>.49?to(c,se,(ke-.49)/.51):to(i,c,ke/.49),we=(.388+B+.101*Math.sin(Math.PI*ee)+.038*ke)*Math.cos(X),Te=(G+.037*ke+B*.89*Math.sin(ee*Math.PI))*Math.sin(X);return{p:wt(L,we,Te).addScaledVector(Y,ee),c:oe===0?i:me}});ie&&M(ie,ce),ie=ce}g(ie,{p:Y.clone().setY(G+.018),c})}function b(){const W=(o()-.5)*.36,V=new Z(0,.107,0);m(new Z,V,.048,.031,i,c,a?6:3);const G=a?12:8,Y=a?6:4,ie=(ee,ce)=>{const L=ee*1.185+.048*Math.sin(ee*8+ce*9+f),B=ce*(.608+.058*Math.cos(f+7*ee)+.034*Math.sin(21*ee));return new Z(Math.sin(L)*B+W*ce*ce,.105+Math.cos(L)*B,ce*(.069*Math.sin(f+3*ee+ce*2.5)+.028*Math.sin(ee*7+f)))},oe=(ee,ce,L,B,X)=>{if(a)return m(ee,ce,L,.74*L,B,X,3);const ue=new Z(ce.y-ee.y,ee.x-ce.x,0).normalize(),ae=(Fe,de,ke)=>({p:Fe.clone().addScaledVector(ue,de),c:ke}),te=ae(ee,L,B),Me=ae(ce,L*.7,X);w(te,Me,ae(ce,-L*.7,X)),w(te,ae(ce,-L*.7,X),ae(ee,-L,B))};for(let ee=0;ee<=G;ee++){const ce=2*ee/G-1;for(let L=0;L<Y;L++){const B=L/Y,X=(L+1)/Y,ue=ie(ce,B),ae=ie(ce,X),te=to(c,l,B),Me=X===1?u:to(c,l,X);if(oe(ue,ae,(a?.022:.026)*(1-.69*B),te,Me),ee<G&&L>0){const Fe=(ee+L)%2===0?.74:-.31;if(oe(ue,ie(ce+2/G,B+Fe/Y),a?.007:.012,te,Me),a){const de=ue.clone().lerp(ae,.24),ke=ie(ce+(n()>.5?1:-1)/G,X+.054);if(m(de,ke,.011,.004,te,l,3,u),L>2){const se=X+.079,me=ie(ce+.83/G,se);m(ue.clone().lerp(ae,.64),me,.007,0,l,u,3)}}}}}}function C(W){const V=W?1:a?6:4,G=W?a?24:9:a?9:5;for(let Y=0;Y<V;Y++){const ie=f+la*Y,oe=W||Y===0?0:.21+.037*o(),ee=W?.27+.065*o():Y===0?.153:.096+.045*o(),ce=W?.94:Y===0?.62:.31+.24*o(),L=W?.57+.12*o():.82,B=ae=>wt(ie,oe*(.53+.99*ae)+.04*ae*ae,ce*ae);let X;const ue=(ae,te,Me,Fe=!1)=>{const de=z(G,(ke,se)=>{const me=.075*Math.sin(ke*3+ie+ae)+.053*Math.sin(ke*5+ie),we=ee*te*(1+me),Te=W?Math.round(ae*14):Y,Ce=Fe&&(se+Te)%2===0?to(Me,u,.57):Me;return{p:B(ae).add(wt(ke,we,ae*ae*ce*.031*Math.sin(ke*3+f))),c:Ce}});X&&M(X,de),X=de};if(!a)ue(0,.65,i),W&&(ue(.31,1.02,c),ue(.64,1.07,l),ue(.87,.91,l)),ue(1,L,l),ue(.985,L*.72,u);else{if(ue(0,.63,i),W)for(let ae=1;ae<=13;ae++){const te=ae/14,Me=.63+.427*Math.sin(te*Math.PI)+.012*Math.cos(ae*2.6);ue(te,Me,to(c,l,te),!0)}else ue(.22,.96,c),ue(.54,.88,c,!0),ue(.82,1.03,l),ue(.92,.81,l,!0);ue(1,L,u),ue(.98,L*.76,l),ue(.86,L*.7,i)}g(X,{p:B(.61),c:i.clone().multiplyScalar(.23)})}}function A(){for(let W=0;W<3;W++){const V=f+la*W,G=.69+o()*.27,Y=oe=>wt(V,oe*(.206+.086*Math.sin(6*oe+V)),G*oe).add(wt(V+1.57,oe*.087*Math.sin(oe*7+f),0)),ie=a?14:6;for(let oe=0;oe<ie;oe++){const ee=oe/ie,ce=Y(ee),L=Y((oe+1)/ie),B=(a?.02:.025)*(1-.52*ee),X=to(c,l,ee),ue=ce.clone().lerp(L,oe===0?0:-.093);if(m(ue,L,B,.92*B,oe===0?i:X,oe+1===ie?u:X,a?5:3,oe+1===ie?u:void 0),a)for(let ae=0;ae<4;ae++){const te=ce.clone().lerp(L,ae*.21+.08);m(te,te.clone().add(wt(la*(oe*4+ae),.032,.012)),.011,0,X,u,3)}}}}function F(){for(let V=0;V<6;V++){const G=f+la*V,Y=V===0?.03:.176+.061*o(),ie=V===0?.46:.24+.18*o(),oe=wt(G,Y*.8,ie*.61),ee=wt(G,Y,ie),ce=to(c,l,.12+.36*o());m(wt(G,.052,0),oe,.088,.062,i,c,a?6:3),m(oe,ee,.069,.057,c,ce,a?6:3);for(let L=0;L<(a?5:3);L++){const B=G+L*la,X=ee.clone().add(wt(B,.082,.075+.092*n()));if(!a){m(ee,X,.046,0,ce,u,3);continue}const ue=ee.clone().lerp(X,.61);m(ee,ue,.04,.029,ce,l,5),m(ue,X,.032,.043,l,l,5,u);for(let ae=0;ae<4;ae++){const te=X.clone().add(wt(ae*la+B,.052,.042));m(X,te,.023,0,l,u,3)}}}}switch(e){case"staghorn":d();break;case"table":S();break;case"boulder":x();break;case"fan":b();break;case"sponge":C(!1);break;case"vase":C(!0);break;case"whip":A();break;case"soft":F();break}const P=new ut,R=new Ze(h,3);P.setAttribute("position",R),P.setAttribute("color",new Ze(y,3)),P.computeBoundingBox();const D=P.boundingBox,T=D.getSize(new Z),E=dt(t^3787642)(),j=e==="staghorn"?.703+.114*E:e==="table"?.457+.078*E:e==="boulder"?.548+.106*E:void 0,_=1/Math.max(T.x,j?0:T.y,T.z),N=j?j/T.y:_,O={staghorn:0,table:0,boulder:0,fan:.55,sponge:.08,vase:0,whip:1,soft:.41}[e],$=new Float32Array(R.count);for(let W=0;W<R.count;W++){const V=R.getY(W)-D.min.y;$[W]=O*(V/T.y)**2,R.setXYZ(W,R.getX(W)*_,V*N,R.getZ(W)*_)}return v?P.setIndex(k):(P.setAttribute("flex",new Ze($,1)),P.computeVertexNormals()),P.computeBoundingBox(),P.computeBoundingSphere(),P}function*I1(e,t,a,s,o){const n=dt(s),{site:r,habitat:i}=a,c=new Ie,l=new vt,u=new Z,f=new Ia(xn,xn,Qo,Qo);f.rotateX(-Math.PI/2);const h=f.getAttribute("position"),y=new Ze(new Float32Array(h.count*3),3),v=new Ie(i.rock),k=new Ie(i.sand),p=new Float32Array(h.count);yield;const w=xn/Qo;if(a.homes.length)for(const A of r.residents){if((A.id&511)===0&&(yield),A.refuge||A.path)continue;const P=A.size*.72/w,R=(A.x-r.x)/w+Qo*.5,D=(A.z-r.z)/w+Qo*.5,T=Math.max(0,Math.ceil(R-P)),E=Math.min(Qo,Math.floor(R+P));for(let j=Math.max(0,Math.ceil(D-P));j<=Math.min(Qo,D+P);j++)for(let _=T;_<=E;_++){const N=((_-R)**2+(j-D)**2)/(P*P);N<1&&(p[j*(Qo+1)+_]+=(1-N)**2)}}for(let A=0;A<h.count;A++){(A&1023)===0&&(yield);const F=h.getX(A),P=h.getZ(A),R=a.surface(F,P);h.setY(A,R-2e-5);const D=a.homes.length?.73-.27*Math.min(1,p[A]):t.key==="temperate-channel"&&F>-.08?.78:be.smoothstep(P+.047*Math.sin(46*F),.03,.24)*.47;c.copy(v).lerp(k,D).multiplyScalar((.9+n()*.18)*(.24+.76/(1+p[A]*.65))),y.setXYZ(A,c.r,c.g,c.b)}f.setAttribute("color",y),yield,f.computeVertexNormals();const M=new Ut(f,o,1);M.setMatrixAt(0,l.makeTranslation(r.x,r.y,r.z)),M.setColorAt(0,c.setHex(16777215)),M.name="reef-crest",e.add(M),yield;const g=new Ea(1,0),z=g.getAttribute("position"),m=new Ze(new Float32Array(z.count*3),3);for(let A=0;A<z.count;A++){const F=.78+z.getY(A)*.16;m.setXYZ(A,F,F,F)}g.setAttribute("color",m);const d=a.homes.filter(A=>Math.abs(A.x-r.x)<.42&&Math.abs(A.z-r.z)<.42),S=new Ut(g,o,a.outcrops.length*5+1800+d.length*48);let x=0;const b=(A,F,P,R,D)=>{u.set(R,D,R*(.49+.52*n())),l.makeRotationY(n()*6.28).scale(u).setPosition(A,F,P),S.setMatrixAt(x,l),S.setColorAt(x++,c)};for(const A of a.outcrops)for(let F=0;F<5;F++){const P=(.28+n()*.55)*A.rx,R=A.angle+2.13*F+n();c.copy(v).lerp(k,n()*.49),b(A.x+Math.sin(R)*A.rx*.87,A.y-A.rise*(.67+.14*n()),A.z+Math.cos(R)*A.rz*.87,P,A.rise*(.43+.28*n()))}const C=a.homes.length?Array.from(a.specimens.values()):[];for(let A=0;A<1800;A++){(A&127)===0&&(yield);const F=A*2.4,P=Math.sqrt(n())*.407,R=P*Math.cos(F),D=P*Math.sin(F),T=D>.056&&D<.2&&Math.abs(R)<.25;if(d.some(j=>Math.hypot(j.x-r.x-R,j.z-r.z-D)<j.size*1.48))continue;const E=T?17e-5+n()*77e-5:6e-4+.009*Math.pow(n(),3);C.some(j=>Math.hypot(j.x-r.x-R,j.z-r.z-D)<j.size*1.04+E)||(c.copy(v).lerp(k,n()).multiplyScalar(.63+n()*.88),b(r.x+R,r.y+a.surface(R,D),r.z+D,E,E*(.23+.63*n())))}yield;for(const A of d)for(let F=0;F<48;F++){const P=F*2.4,R=(.44+n()*.75)*A.size,D=A.x+R*Math.cos(P),T=A.z+R*Math.sin(P),E=(.007+.069*n()**2)*A.size;c.copy(k).lerp(v,n()).multiplyScalar(.56+n()*.94),b(D,A.floor(D,T),T,E,.49*E)}return S.name="reef-rubble",S.count=x,e.add(S),S}function bn(e){const t={start:0,count:0};return e.setUsage(ot),(a,s)=>{s<=a||(t.start=a*e.itemSize,t.count=(s-a)*e.itemSize,e.updateRanges[0]=t,e.updateRanges.length=1,e.needsUpdate=!0)}}function jr(e){e.frustumCulled=!1;const t=e.instanceMatrix.array.slice(),a=e.instanceColor.array.slice(),s=e.count,o=new Io,n=new Bs,r=new vt,i=new Float32Array(s*6);e.geometry.boundingBox||e.geometry.computeBoundingBox();const c=new Float32Array(s),l=new Int32Array(s).fill(-1);for(let v=0;v<s;v++){const k=v*16;n.copy(e.geometry.boundingBox).applyMatrix4(r.fromArray(t,k)),n.min.toArray(i,v*6),n.max.toArray(i,v*6+3),c[v]=Math.max(Math.hypot(t[k],t[k+2]),t[k+5],Math.hypot(t[k+8],t[k+10]))*(e.name==="shelf-outcrops"||e.name.startsWith("reef-bank")?2.9:1.05)}const u=e.instanceMatrix,f=e.instanceColor,h=bn(u),y=bn(f);return(v,k)=>{let p=0,w=s,M=0;for(let g=0;g<s;g++){const z=g*16;if(o.center.set(t[z+12],t[z+13],t[z+14]),o.radius=c[g],n.min.fromArray(i,g*6),n.max.fromArray(i,g*6+3),!!v.intersectsBox(n)&&!(o.center.distanceToSquared(k)>Math.min(576,900*900*o.radius*o.radius))){if(l[p]===g){p++;continue}l[p]=g,w=Math.min(w,p),M=p+1;for(let m=0;m<16;m++)u.array[16*p+m]=t[z+m];f.setXYZ(p,a[3*g],a[3*g+1],a[3*g+2]),p++}}e.count=p,e.visible=p>0,h(w,M),y(w,M)}}function _1(e,t){const a=new ht({transparent:!0,depthWrite:!1,side:Vc,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),s=new Ut(new Ia(1,1).rotateX(-Math.PI/2),a,t);return s.name="substrate-contact",s.instanceMatrix.setUsage(ot),s.frustumCulled=!1,s.renderOrder=-9,e.add(s),s}function Ir(e,t,a,s=!1,o=!1){return new ht({uniforms:{...e,daylight:{value:t},flow:{value:a}},defines:s?{BEDROCK:1}:o?{COLONY:1}:{},side:Bt,vertexColors:!0,vertexShader:`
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
    `})}function $1(e){const t=[],a=[],o=(h,y,v)=>Array.from({length:9},(k,p)=>{const w=p*Math.PI*2/9+.06*Math.sin(e+p*4.71),M=y*(1+.115*Math.sin(p*4+e)+.054*Math.cos(p*13.7+h));return new Z(Math.cos(w)*M,h+v*Math.sin(p*5.67+e),Math.sin(w)*M)}),n=(h,y,v,k)=>{for(const p of[h,y,v])t.push(p.x,p.y,p.z),a.push(k,k,k)},r=o(0,.797,0),i=o(-.24,1.03,.176),c=o(-.61,1.3,.233),l=o(-1.85,1.86,.11),u=new Z;for(let h=0;h<9;h++){const y=(h+1)%9;n(u,r[y],r[h],1);for(const[v,k]of[[r,i],[i,c],[c,l]])n(v[h],v[y],k[h],.82+.14*Math.cos(h*2.7)),n(v[y],k[y],k[h],.81+.11*Math.sin(h*2.5))}const f=new ut;return f.setAttribute("position",new Ze(t,3)),f.setAttribute("color",new Ze(a,3)),f.computeVertexNormals(),f}function W1(e,t,a){const s=new Ut($1(e),a,t);return s.name="shelf-outcrops",s}const Ll=512,gn=new Set(["kelp","sugar","red","wrack","grass","halimeda"]),Pc=new Set(["table","staghorn","boulder","whip","fan","soft","vase","sponge"]),Jo=new Set(["damsel","anthias","wrasse","arcticCod","notothen"]),vn=new Set(["crab","lobster","shrimp"]),El={kelp:.29,sugar:.28,red:.2,wrack:.15,grass:.21,halimeda:.09,fan:.072,soft:.12,whip:.13,anemone:.095,brittle:.033,star:.016,cucumber:.024};function B1(e,t,a){return Jo.has(e)?R1(e,t,a):gn.has(e)?E1(e,t,a):Pc.has(e)?uf(e,t,a):F1(e,t,a)}function ff(e,t,a,s){if(e.path)return v1(e,e.path,t,a,s);if(e.refuge)return D1(e,e.refuge,t,a,s);const o=e.kind==="notothen",n=t*(o?.24:.38)+.47*e.phase+e.id%2*3.14,r=.21*t+e.phase,i=o?.031:.118,c=o?.012:.053,l=.5+.5*Math.cos(1.9*r);return a.set(e.x+i*Math.cos(n),e.y+l*.009+.002*Math.sin(2*n),e.z+c*Math.sin(n)),Math.atan2(-c*Math.cos(n),-i*Math.sin(n))}function ti(e,t,a){if(a.set(e.x,e.y,e.z),Jo.has(e.kind))ff(e,t,a);else{if(e.refuge)return C1(e,e.refuge,t,a);if(vn.has(e.kind)){const s=t*.39+e.phase,o=e.size*(.43*Math.sin(s)+.18*Math.cos(s*1.71)),n=e.kind==="shrimp",r=e.heading+(e.kind==="crab"?Math.PI*.5:0);a.x+=o*Math.cos(r),a.z-=o*Math.sin(r),n&&(a.y+=e.size*(.17+.08*Math.sin(4.13*s)+.48*Math.pow(Math.max(0,Math.cos(s)),6)))}}return a}function*N1(e,t,a,s,o,n){const r=yield*S1(t,a);yield;const{site:i,outcrops:c,residents:l,specimens:u,habitat:f}=r,h=be.clamp(.72+n*.26,.65,1.5),y=Ir(s,o,h),v=Ir(s,o,h,!1,!0),k=W1(a,c.length,Ir(s,o,h,!0)),p=new vt,w=new Z,M=new Z,g=new Ie;for(const[J,le]of c.entries())w.set(le.rx,le.rise,le.rz),p.makeRotationY(le.angle).scale(w).setPosition(le.x,le.y,le.z),k.setMatrixAt(J,p),k.setColorAt(J,g.setHex(f.rock).multiplyScalar(.8+.28*Math.sin(J*5.1)));e.add(k),yield;const z=yield*I1(e,t,r,a,k.material);yield;const m=jr(k),d=jr(z);yield;const S=(yield*A1(e,r,k.material,a)).map(jr);yield;const x=new vt,b=_1(e,2048),C=bn(b.instanceMatrix),A=[],F=new Map,P=new Map,R=[],D=[],T=new Float32Array(l.length),E=new Float32Array(l.length),j=new Float32Array(l.length),_=new Float32Array(l.length),N=new Float32Array(l.length*2),O=16;for(let J=0;J<l.length;J++){(J&1023)===0&&(yield);const le=l[J],ve=le.kind;F.set(ve,(F.get(ve)??0)+1),le.stand&&P.set(ve,(P.get(ve)??0)+1),(Jo.has(ve)||vn.has(ve))&&D.push(le);const re=gn.has(ve)||Pc.has(ve);T[J]=gn.has(ve)?Math.min(.017,le.size*.51):le.size*(re?.91:1.31),E[J]=le.y+le.size*(f.fauna.includes(ve)?.023:.051),j[J]=(le.size*(le.stand?286:re?172:195))**2,_[J]=(le.size*(r.homes.length&&re?7.4:O))**2,N[2*J]=Math.cos(le.heading),N[2*J+1]=Math.sin(le.heading)}yield;const $=new Uint32Array(c.length+1);for(let J=0;J<c.length;J++){for(const le of c[J].residents)!Jo.has(le.kind)&&!vn.has(le.kind)&&R.push(le);$[J+1]=R.length}function W(J,le){const ve=P.get(J)??0,H=le?F.get(J)-ve:F.get(J)+Math.min(Ll,6*ve),re=Pc.has(J)&&!El[J],ne=st(a,J),pe=re?uf(J,ne,le,!0):B1(J,ne,le),ze=new Ut(pe,re?v:y,H);ze.name="seafloor-"+J+(le?"-near":"-far"),ze.frustumCulled=!1,ze.instanceMatrix.setUsage(ot);const je=new po(new Float32Array(H*3),3);je.setUsage(ot),ze.instanceColor=je,ze.count=0,e.add(ze);const Ee=Jo.has(J),Ne=Ee||vn.has(J),Ve={mesh:ze,colors:je,extras:0,mobile:Ne,swimmer:Ee,first:H,end:0,rate:Ee?-2:Ne?-1:El[J]??0,matrices:bn(ze.instanceMatrix),pigments:bn(je),ids:new Int32Array(H).fill(-1)};return A.push(Ve),Ve}const V=new Map;for(const J of r.kinds){yield;const le=W(J,!1);yield,V.set(J,[le,W(J,!0)])}yield;const G=new Io,Y=new Pn,ie=new vt,oe=l.map(J=>V.get(J.kind)),ee=new Int32Array(l.length),ce=new Int32Array(c.length);let L=0,B=0,X=0,ue=0,ae=-1;const te=l.filter(J=>!J.stand).length,Me=new Io,Fe=P1(),de=(J,le)=>oe[J][+le].mesh.geometry,ke=new Z,se={point:ke,distance:0,phi:1,theta:0},me=new Z;let we=0;const Te=-(c.length+1),Ce=l.find(J=>J.path?.guide);function _e(J){if(J===Te&&Ce)return{kind:"seafloor",key:"inspect/seafloor/shoal",species:"shoal",index:J,label:"Reef shoal"};const le=l[J];return{kind:"seafloor",key:"inspect/seafloor/"+J,index:J,species:le?.kind,label:le?ea[le.kind][0]:f.name}}function We(J,le){if(J===Te&&Ce)ti(Ce,le,ke),se.distance=.063,se.phi=1.28,se.theta=.025;else if(J<0){const ve=c[-J-1]??i,H=ve===i;ke.set(ve.x,ve.y+(t.key==="polar-shelf"?.059:.024),ve.z+(H?.013:0)),se.distance=H?t.key==="reef-shelf"?.49:.38:Math.min(1.16,ve.rx*1.41),se.theta=H?.13:ve.angle,se.phi=H?1.23:.75,H&&r.homes.length&&(ke.set(i.x,i.y+.046,i.z+.058),se.phi=1.255,se.theta=.046,se.distance=.253)}else{const ve=l[J];if(!ve)return null;const H=V.get(ve.kind)[1].mesh.geometry;H.boundingBox||H.computeBoundingBox();const re=H.boundingBox.max.y;if(ti(ve,le,ke),Jo.has(ve.kind)||(ke.y+=re*ve.size*.46),se.distance=ve.size*(gn.has(ve.kind)?1.98:1.84),se.theta=Jo.has(ve.kind)?.35:ve.heading+(vn.has(ve.kind)?.88:.17),se.phi=Jo.has(ve.kind)?1.31:re<.46?.75:1.12,ve.refuge){const ne=Jo.has(ve.kind);se.distance=ve.size*(ne?3.56:3.08);const pe=Fe(ve,ke,ve.refuge.home.yaw+(ne?.04:-.04),ne?1.36:1.19,se.distance,R,de,N);se.theta=pe.theta,se.phi=pe.phi}else ve.lookout&&(se.theta=.08,se.phi=re<.46||ve.size<.012?.47:.94)}return se}const Q={pitch:0},fe=new vt;function ye(J,le,ve,H){const re=J.mesh.count++,ne=J.mobile||le.stand&&ve!==le.size;if(!ne&&J.ids[re]===le.id)return;if(J.ids[re]=ne?-1:le.id,J.first=Math.min(J.first,re),J.end=re+1,J.swimmer)p.makeRotationY(H),(le.refuge||le.path)&&p.multiply(fe.makeRotationZ(Q.pitch)),p.scale(w.setScalar(ve)).setPosition(M),J.mesh.setMatrixAt(re,p);else{const ze=J.mesh.instanceMatrix.array,je=re*16,Ee=ve*(H===le.heading?N[le.id*2]:Math.cos(H)),Ne=ve*(H===le.heading?N[le.id*2+1]:Math.sin(H));ze[je]=Ee,ze[je+2]=-Ne,ze[je+5]=ve,ze[je+8]=Ne,ze[je+10]=Ee,ze[je+12]=M.x,ze[je+13]=M.y,ze[je+14]=M.z}let pe=le.tint;if(le.refuge){const ze=le.refuge.home,je=((M.x-ze.x)*ze.sin+(M.z-ze.z)*ze.cos)/ze.size;je<.4&&(pe=be.smoothstep(je,-.23,.4)-1)}J.colors.setXYZ(re,le.phase,J.rate,pe)}function ge(J,le,ve,H){const re=J.size,ne=J.id,pe=oe[ne],ze=pe[0].swimmer,je=ve===ne;let Ee=J.heading;if(H){if(!je){const Be=J.x-me.x,Ue=J.y-me.y,Mt=J.z-me.z;if(Be*Be+Ue*Ue+Mt*Mt>j[ne]*2+.24*.24*2)return}ze?Ee=ff(J,le,M,Q):ti(J,le,M)}else M.set(J.x,J.y,J.z);const Ne=M.distanceToSquared(me);if(!je&&(Ne>j[ne]||(Me.center.set(M.x,M.y+re*.38,M.z),Me.radius=re*.98,!Y.intersectsSphere(Me))))return;const Ve=pe[+(je||!J.stand&&Ne<_[ne])];if(J.stand&&Ne<1.21&&Ve.extras+6<=Ll){Ve.extras+=6;const Be=1-be.smoothstep(Ne,.4,1.21);ye(Ve,J,re*(1-.71*Be),Ee);for(let Ue=0;Ue<6;Ue++){const Mt=J.phase+2.4*Ue,Pt=re*(.23+.031*Ue);M.set(J.x+Pt*Math.cos(Mt),J.y,J.z+Pt*Math.sin(Mt)),ye(Ve,J,re*Be*(.28+.063*Math.cos(Mt)),Mt)}}else ye(Ve,J,re,Ee);if(!J.stand&&((je||Ne<(J.refuge||J.path?38025:8100)*re*re)&&(ee[L++]=ne),!ze&&Ne<2401*re*re&&b.count<b.instanceMatrix.count)){const Be=T[ne];p.makeRotationY(Ee).scale(w.set(Be,1,Be*.78)),p.setPosition(M.x,J.refuge?M.y+re*.015:E[ne],M.z),b.setMatrixAt(b.count++,p)}}function he(J,le,ve=-1){we=le,J.updateMatrixWorld(),me.copy(J.position),ie.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);const H=!ie.equals(x),re=H||ve!==ae;if(ae=ve,H){x.copy(ie),Y.setFromProjectionMatrix(ie),m(Y,me),d(Y,me);for(let ne=0;ne<S.length;ne++)S[ne](Y,me)}for(let ne=0;ne<A.length;ne++){const pe=A[ne];!re&&!pe.mobile||(pe.mesh.count=pe.extras=pe.end=0,pe.first=pe.ids.length)}if(re){b.count=L=X=0;for(let ne=0;ne<c.length;ne++){const pe=c[ne],je=G.center.set(pe.x,pe.y,pe.z).distanceToSquared(me);if(je>361||(G.radius=Math.max(pe.rx,pe.rz)+.4,!Y.intersectsSphere(G)))continue;je<180&&(ce[X++]=ne);const Ee=$[ne+1];for(let Ne=$[ne];Ne<Ee;Ne++)ge(R[Ne],le,ve,!1)}ue=b.count,B=L}else b.count=ue,L=B;for(let ne=0;ne<D.length;ne++)ge(D[ne],le,ve,!0);b.visible=b.count>0,C(re?0:ue,b.count);for(let ne=0;ne<A.length;ne++){const pe=A[ne];!re&&!pe.mobile||(pe.mesh.visible=pe.mesh.count>0,pe.matrices(pe.first,pe.end),pe.pigments(pe.first,pe.end))}}function K(J){for(let le=0;le<L;le++){const ve=l[ee[le]];ti(ve,we,M),Jo.has(ve.kind)||(M.y+=ve.size*(gn.has(ve.kind)?.42:.22)),J(ve.id,M,ve.size*.5,!1)}for(let le=0;le<X;le++){const ve=ce[le],H=c[ve];me.distanceToSquared(M.set(H.x,H.y,H.z))>H.rx*H.rx*2.8&&J(-ve-1,M,Math.min(H.rx,H.rz)*.71,!0)}}return{count:te,draws:A,choice:_e,track:We,pick:K,update:he,specimen:J=>J==="shoal"?Ce?Te:-1:u.get(J)?.id??-1,name:f.name,site:i,residents:l}}const Cc=`
  uniform sampler2D waves;
  uniform float seconds;
  uniform vec3 upperWater, midWater, deepWater;
  uniform vec4 beam;
`,q1=`
  ${Cc}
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
`;function*O1(e){const t=e.index.array,a=e.getAttribute("position").array,s=e.getAttribute("normal"),o=s.array;o.fill(0);for(let n=0;n<t.length;n+=3){n%12288===0&&(yield);const r=3*t[n],i=3*t[n+1],c=3*t[n+2],l=a[c]-a[i],u=a[c+1]-a[i+1],f=a[c+2]-a[i+2],h=a[r]-a[i],y=a[r+1]-a[i+1],v=a[r+2]-a[i+2],k=u*v-f*y,p=f*h-l*v,w=l*y-u*h;o[r]+=k,o[r+1]+=p,o[r+2]+=w,o[i]+=k,o[i+1]+=p,o[i+2]+=w,o[c]+=k,o[c+1]+=p,o[c+2]+=w}yield,e.normalizeNormals(),s.needsUpdate=!0}function*U1({scene:e,water:t,clock:a,profile:s,time:o,polar:n,lightTheme:r,rockSeed:i,currentSpeed:c=1,light:l}){const u={day:1,dawn:.68,dusk:.51,night:.18}[o]*(r?1.22:1),f=(d,S)=>new Ie(n?S:d).multiplyScalar(u),h=l?.direction??new Z(0,1,0),y=be.clamp(l?.brightness??0,0,1),v=yield*af();t.addEventListener("dispose",()=>v.dispose());const k={waves:{value:v},seconds:a,upperWater:{value:f(4966851,8505564)},midWater:{value:f(479334,868961)},deepWater:{value:f(134692,266017)},beam:{value:new Rt(h.x,h.y,h.z,y)}};e.fog&&e.fog.color.copy(k.midWater.value);const p=new qe(new Ea(280,2),new ht({uniforms:k,side:Os,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 sight;
      void main() {
        sight = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }
    `,fragmentShader:q1}));p.name="underwater-scattering",p.renderOrder=-30,p.frustumCulled=!1,e.add(p);const w=t.onBeforeCompile;t.forceSinglePass=!0,t.customProgramCacheKey=()=>"subsurface-light",t.onBeforeCompile=(d,S)=>{w.call(t,d,S),Object.assign(d.uniforms,k),d.fragmentShader=Cc+d.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 point = swellPosition.xy;
        vec4 ridges = texture2D(waves, point * 0.065 - 0.014 * seconds * waveDirection);
        vec4 wavelets = texture2D(waves, point * 0.225 + 0.18 * ridges.rg - 0.021 * seconds * waveDirection);
        float sunlight = smoothstep(0.42, 0.82, ridges.b * 0.63 + wavelets.b * 0.37);
        outgoingLight = outgoingLight * 0.26 + mix(midWater, upperWater, 0.15 + sunlight * (0.43 + 0.66 * beam.w));
        diffuseColor.a *= (1.0 - smoothstep(9.0, 27.0, length(vViewPosition))) * (0.74 + 0.42 * sunlight);
        #include <opaque_fragment>
      `)},yield;const M=new Ia(zc,zc,Ac,Ac);yield,M.rotateX(-Math.PI/2);const g=M.getAttribute("position");for(let d=0;d<g.count;d++)(d&2047)===0&&(yield),g.setY(d,mn(s,g.getX(d),g.getZ(d)));yield*O1(M);const z=new bt({color:new Ie(Qc(s).habitat.sand).multiplyScalar(.57*u),transparent:!0});z.onBeforeCompile=d=>{Object.assign(d.uniforms,k),d.vertexShader=`varying vec3 seafloor; varying float shoreTilt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        seafloor = (modelMatrix * vec4(position, 1.0)).xyz;
        shoreTilt = dot(normal, vec3(-0.65, 0.62, -0.44));
      `),d.fragmentShader=Cc+`varying vec3 seafloor; varying float shoreTilt;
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
      `)},z.customProgramCacheKey=()=>"rippled-seabed";const m=new qe(M,z);return m.renderOrder=-15,m.name="sand-and-caustics",e.add(m),yield,yield*N1(e,s,i,k,u,c)}function V1(e,t,a){const s=dt(t),o=e*Math.cos(Math.PI/8),n=new Nu(e,e*1.04,.24,8),r=[],i=[],c=[];function l(d,S,x,b,C,A){return r.push(d,S,x),i.push(b,C,A),r.length/3-1}function u(d,S,x){for(let b=0;b<x;b++){const C=(b+1)%x;c.push(d+b,S+b,S+C,d+b,S+C,d+C)}}const f=Math.PI*2,h=96,y=l(0,.12,0,1,.6,1),v=Array.from({length:h},(d,S)=>{const x=f*S/h,b=.5+.26*Math.sin(5*x)+.18*Math.cos(9*x)+.06*Math.sin(17*x),C=o/Math.cos(x%(f/8)-f/16),A=.066+.31*b+.13*s();return{x:Math.sin(x),z:Math.cos(x),base:C,reach:A,rise:.008+Math.pow(s(),3)*.114*b,cut:s()}}),k=6;for(let d=0;d<k;d++){const S=r.length/3;v.forEach(({x,z:b,base:C,reach:A,rise:F,cut:P},R)=>{const D=C+A*[0,.35,.76,.96,1.03,1.09][d],T=[.12,.12+F*.35,.12+F,.054+P*.047,-.008-.034*P,-.12][d];l(x*D,T,b*D,[1,.99,.8,.32,.11,.02][d],P,[1,.94,1,.9,.74,.44][d]),d===0&&c.push(y,S+R,S+(R+1)%h)}),d&&u(S-h,S,h)}const p=r.length/3-h,w=l(0,-.12,0,0,0,.18);for(let d=0;d<h;d++)c.push(p+(d+1)%h,p+d,w);for(let d=0;d<66;d++){const S=v[Math.floor(h*s())],x=d%3===0,b=S.base+S.reach*(x?1.36:.82)+(x?.73*s():0),C=S.x*b,A=S.z*b,F=Math.min((b-o)*.82,(x?.29:.18)*(.36+.64*s())),P=x?.011+s()*.043:.121+F*.38*s(),R=5+Math.floor(s()*3),D=r.length/3,T=s()*f;for(let j=0;j<2;j++)for(let _=0;_<R;_++){const N=T+f*_/R,O=F*(.76+s()*.35)*(j?.7:1),$=j?P+s()*F*.17:x?-.12:.032;l(C+Math.sin(N)*O,$,A+Math.cos(N)*O*.65,j?.83:.19,s(),j?.99:.55)}u(D+R,D,R);const E=l(C,P+F*.38,A,1,.94,1);for(let j=0;j<R;j++)c.push(E,D+R+j,D+R+(j+1)%R)}n.clearGroups(),n.deleteAttribute("normal"),n.deleteAttribute("uv"),n.setAttribute("position",new Ze(r,3)),n.setAttribute("stratum",new Ze(i,3)),n.setIndex(c);const M=a.children.find(d=>d instanceof Yc),g=M?.position.clone().normalize()??new Z(.36,.87,.32).normalize(),z=be.clamp((M?.intensity??2.5)*.4,.11,1),m=new ht({fog:!0,uniforms:Us.merge([Vs.fog,{uSun:{value:g},uSeed:{value:s()*35},uDay:{value:z},uRadius:{value:o}}]),vertexShader:`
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
      }`});return new qe(n,m)}class Y1{heights={value:null};grid=new Rt;values=new Float32Array;water;source;version=-1;fit(t){const a=t.getAttribute("seaElevation"),s=a??t.getAttribute("position");if(this.water!==t||this.source!==s||a&&this.values!==a.array){this.heights.value?.dispose(),this.water=t,this.source=s,this.version=-1;const{width:o,height:n,widthSegments:r,heightSegments:i}=t.parameters;this.grid.set(r,i,r/o,i/n),this.values=a?a.array:new Float32Array(s.count),this.heights.value=new qi(this.values,r+1,i+1,fd,hd)}if(this.version!==s.version){if(this.version=s.version,!a)for(let o=0;o<s.count;o++)this.values[o]=s.getZ(o);this.heights.value.needsUpdate=!0}}dispose(){this.heights.value?.dispose(),this.heights.value=null,this.water=void 0,this.source=void 0,this.values=new Float32Array}}const Ei=new WeakMap,G1=`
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
`;function hf(e,t,a){const s=e>1.2,o=s?3.75:2.86,n=s?.91:.67,r=-1.17*e,i=new Ia(o*2.36,o*1.02,23,11);i.translate(-o*.595-r,0,0);const c=i.getAttribute("position");c.setUsage(ot),i.setAttribute("color",new at(new Float32Array(c.count*4).fill(1),4));const l=new bt({color:t?9023950:14743028,vertexColors:!0,transparent:!0,opacity:.28,depthWrite:!1,side:Bt,forceSinglePass:!0}),u=new Rt(0,0,o,n);l.customProgramCacheKey=()=>a?"vessel-grid-3":"vessel-wash-3",l.onBeforeCompile=h=>{a?(h.uniforms.seaGrid={value:a.grid},h.uniforms.seaHeight=a.heights):h.uniforms.washFlow={value:u},h.uniforms.washOrigin={value:r},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        varying vec2 washLocal;
        uniform float washOrigin;
        ${a?`attribute vec4 stream;
        attribute float washPower;
        varying vec4 flowAtHull;
        varying float strengthAtHull;
        uniform highp sampler2D seaHeight;
        uniform vec4 seaGrid;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        washLocal = position.xy + vec2(washOrigin,0.0);
        ${a?G1:""}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)};const f=new qe(i,l);return f.name="surface-vessel-wake",f.userData.washFlow=u,f.userData.washScale=e,f.renderOrder=4,f.rotation.x=-Math.PI/2,f.position.set(r,-.08,0),f}function H1(e,t,a,s){const o=e*.3,n=-e*.235,r=s?.619:t*.504;return{flying:!1,lamps:[{kind:"port",point:[-.058,a+.123,-r]},{kind:"starboard",point:[-.058,a+.123,r]},{kind:"masthead",point:[o,a+.388,0]},{kind:"masthead",point:[n,a+.766,0]},{kind:"aft",point:[s?-2.118:-e*.48,a+.084,0]},{kind:"maneuver",point:[n-.018,a+.893,0]}]}}function X1(e,t){const a=s=>e?[.253,.015,s*.226]:[t?-.205:-.357,.148,s*(t?.895:.789)];return{flying:!0,lamps:[{kind:"port",point:a(-1)},{kind:"starboard",point:a(1)},{kind:"aft",point:e?[-1.071,.317,0]:[-.767,.05,0]},{kind:"beacon",point:e?[-1.027,.388,0]:[-.18,.17,0]},{kind:"beacon",point:e?[.06,-.178,0]:[-.068,-.11,0]}]}}const K1={port:16719891,starboard:65382,masthead:16776177,aft:16776177,beacon:16717843,maneuver:16777215};function df(e,t,a=1){const s=[],o=[],n=[],r=be.degToRad(e.flying?110:112.5);for(const{kind:y,point:v}of e.lamps){const k=y==="port"?-r:y==="starboard"?0:y==="masthead"?-r:-Math.PI,p=y==="port"?0:y==="starboard"||y==="masthead"?r:Math.PI;o.push(...v);const w=new Ie(K1[y]);n.push(w.r,w.g,w.b),s.push(k,p,y==="aft"?r:0,y==="beacon"?1:y==="maneuver"?2:0)}const i=a>1?new qu:new ut,c=a>1?new po(new Float32Array(a*16),16).setUsage(ot):void 0;c&&i.setAttribute("lampFrame",c),i.setAttribute("position",new Ze(o,3)),i.setAttribute("color",new Ze(n,3)),i.setAttribute("sector",new Ze(s,4));const l={value:1},u={value:0},f=new Ou({transparent:!0,vertexColors:!0,depthWrite:!1,size:.39,fog:!0});f.customProgramCacheKey=()=>c?"lamp-formation-v2":"civilian-position-lamps-v2",f.onBeforeCompile=y=>{Object.assign(y.uniforms,{beacon:l,maneuver:u,steady:{value:t||e.flying?1:0}}),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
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
        if (lampPower<.002) gl_Position=vec4(2.,2.,2.,1.);`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
        varying float lampPower;`).replace("#include <opaque_fragment>",`
        float r=length(gl_PointCoord-.5)*2.;
        float center=1.-smoothstep(.085,.207,r);
        float bloom=.79*exp(-r*4.)*(1.-smoothstep(.71,1.,r));
        diffuseColor.a=lampPower*clamp(center+bloom,0.,1.);
        if(diffuseColor.a<.003) discard;
        outgoingLight*=1.6;
        #include <opaque_fragment>`)};const h=new ja(i,f);return h.name=e.flying?"aircraft-position-lights":"underway-position-lights",h.renderOrder=6,h.userData.dreamEmissionExcluded=!0,{lights:h,beacon:l,maneuver:u,plan:e,underway:t,transforms:c}}function Z1(e=typeof window>"u"?void 0:window,t=()=>performance.now()/1e3){let a=-1/0,s=[];function o(n){const r=n.detail,i=r?.id;if(r?.reason!=="playing"||i!=="starboard"&&i!=="port"&&i!=="astern"&&i!=="doubt"){s=[];return}a=t()+.04,s=_h(i)}return e?.addEventListener("sea-whistle-state",o),{active(){if(!s.length)return!1;const n=t()-a;for(const r of s)if(n>=r.start&&n<r.start+r.length)return!0;return!1},dispose(){s=[],e?.removeEventListener("sea-whistle-state",o)}}}const Jc=`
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
`,Ke={bridgeGlass:18367062,lamp:50320005,topside:50331648,deck:67108864,submerged:83886080,canopy:102449748,stripe:132494178,vent:137381973,cabin:150994944,crate:167772160,bunting:184549376,airframe:201326592,wing:218103808,turbine:234881024,fan:251658240,airGlass:269824842,inlet:286598187,surveyWing:301989888,landingPad:321997649,spar:341932675},Q1=`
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
`,J1=`
    vec3 incidentSky=vistaRadiance(vec3(east,abs(reflectedY),south))/light;
    float polish=1.-clamp(roughnessFactor,0.,1.);
    float share=(.31+.27*polish+.09*edge)*(.84+.16*detail);
    highSky=mix(highSky,incidentSky,share);
    horizon=mix(horizon,incidentSky,share*.78);
    // Below the horizon the reflected ray sees the ocean. The second
    // bounce is weaker and takes on the blue-green tint of the water.
    seaReturn+=incidentSky*vec3(.043,.074,.091)*(.72+.28*detail);
`,ep=`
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
`,tp=`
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
`,op=e=>`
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
    vec3 aperture=mix(vec3(.36,.83,.96),marineSky,.21);${e?ep:""}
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
    vec3 seaReturn=mix(vec3(.013,.092,.173),marineSky,.055);${e?J1:""}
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
`,jl=`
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
`,pf=new WeakMap;function ap(e){return pf.get(e)?.()}function sp(e,t,a,s){const o={value:0};e.userData.causticClock=o;const n=a?"SUB":s?"SHIP":"AIR",r={value:new Z(s?.bridgeX??0,s?.bridgeZ??0,s?.id??0)};function i(l){Object.assign(l.uniforms,{bridge:r,marineTime:o}),l.defines={...l.defines,["MARINE_"+n]:1}}let c;pf.set(e,()=>c||(c=new Oi({side:e.side,colorWrite:!1}),a||(c.customProgramCacheKey=()=>"marine-glow-depth-"+n,c.onBeforeCompile=l=>{i(l),l.vertexShader=`attribute float finishId; uniform vec3 bridge; uniform float marineTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+jl)}),c)),e.addEventListener("dispose",()=>{c?.dispose(),c=void 0}),e.customProgramCacheKey=()=>"maritime-finish-10-"+n+(Fi(e)?"-vista":""),e.onBeforeCompile=l=>{i(l);const u=Fi(e);u&&(l.uniforms.vistaProbe={value:u}),Object.assign(l.uniforms,{hullPlan:{value:new Z(s?.length??1,s?.beam??1,s?.deckY??0)},marineNight:{value:t?1:0},marineSky:{value:e.userData.marineSky??new Ie(10731224)}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
        attribute float finishId;
        attribute vec3 curveNormal;
        varying vec4 paintPoint;
        varying vec3 curveView;
        uniform vec3 bridge;
        uniform float marineTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${jl}
        #ifdef USE_INSTANCING
          // Every ship and aircraft uses a uniform model scale.
          curveView=normalMatrix*(mat3(instanceMatrix)*curveNormal)/max(.00001,length(instanceMatrix[0].xyz));
        #else
          curveView=normalMatrix*curveNormal;
        #endif
        paintPoint=vec4(position,finishId);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+Q1+Jc+(u?ju:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${tp}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor+=weight*(.54-.37*brush);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        // Keep a band of sky light across the changes of plane of the loft.
        // The geometric normal still defines each cut of the silhouette.
        if(dot(curveView,curveView)>.002) {
          vec3 profile=normalize(curveView);
          if(dot(profile,normal)<0.) profile=-profile;
          normal=normalize(mix(normal,profile,.57));
        }`).replace("#include <opaque_fragment>",op(!!u)+`
#include <opaque_fragment>`)}}const oi=[[-.94,-.7],[-.7,-1],[.32,-.93],[.73,-.58],[1,0],[.73,.58],[.32,.93],[-.7,1],[-.94,.7]],Il=[[-1,-.73],[-.83,-1],[.64,-1],[.96,-.64],[1,.41],[.76,.72],[.29,.72],[.03,1],[-.91,1],[-1,.77]],it=[[-1,-.71],[-.83,-1],[.62,-1],[1,-.68],[1,.68],[.62,1],[-.83,1],[-1,.71]];function Hi(){const e=[],t=[],a=[],s=[],o=[],n=new Map,r=new Ie,i=new Map;function c(p,w){let M=i.get(p);M||(M=new Map,i.set(p,M));const g=M.get(w);if(g!==void 0)return g;const z=e.length/3;M.set(w,z);const[m,d,S]=p;r.setHex(w&16777215);const x=.87+.09*Math.min(1,Math.max(0,d+.35))+.045*Math.cos(m*1.62-S*2.2);e.push(m,d,S),t.push(r.r*x,r.g*x,r.b*x),a.push(w>>>24);const b=n.get(p);return b?o.push(...b):o.push(0,0,0),z}function l(p,w,M,g){s.push(c(p,g),c(w,g),c(M,g))}function u(p,w,M,g=!1){const z=p.length,m=p.map((d,S)=>{const x=p[S>0?S-1:g?z-1:0],b=p[S<z-1?S+1:g?0:z-1],C=new Z().fromArray(b).sub(new Z().fromArray(x)).normalize(),A=Math.abs(C.y)>.9?new Z(1,0,0):new Z(0,1,0),F=new Z().crossVectors(C,A).normalize(),P=new Z().crossVectors(C,F);return[0,1,2].map(R=>{const D=Math.PI*2*R/3;return new Z().fromArray(d).addScaledVector(F,w*Math.cos(D)).addScaledVector(P,w*Math.sin(D)).toArray()})});for(let d=0;d<(g?z:z-1);d++){const S=m[d],x=m[(d+1)%z];for(let b=0;b<3;b++){const C=(b+1)%3;l(S[b],S[C],x[b],M),l(S[C],x[C],x[b],M)}}}function f(p,w,M,g,z,m,d,S,x,b,C,A=!0){const F=(E,j)=>p.map(([_,N])=>[w+_*g*.5*j,E,M+N*z*.5*j]),P=F(m,S),R=F(d,x),D=[w,d,M],T=[w,m,M];for(let E=0;E<p.length;E++){const j=(E+1)%p.length;l(P[E],R[E],P[j],b),l(P[j],R[E],R[j],b),C!==void 0&&(p===as||p===it?E>0&&j!==0&&l(R[0],R[j],R[E],C):l(D,R[j],R[E],C)),A&&l(T,P[E],P[j],b)}}function h(p,w,M,g,z,m){const d=[p,z,M-g/2],S=[w,z,M-g/2],x=[w,z,M+g/2],b=[p,z,M+g/2];l(d,x,S,m),l(d,b,x,m)}function y(p,w,M,g,z,m=0){const d=p.map(([C,A,F,P])=>Array.from({length:w},(R,D)=>{const T=D/w*Math.PI*2;return[C,A+F*Math.cos(T),m+P*Math.sin(T)]}));d.forEach((C,A)=>C.forEach((F,P)=>{const R=d[Math.max(0,A-1)][P],D=d[Math.min(A+1,d.length-1)][P],T=new Z().fromArray(D).sub(new Z().fromArray(R)),E=new Z().fromArray(C[(P+1)%w]).sub(new Z().fromArray(C[(P+w-1)%w]));n.set(F,E.cross(T).normalize().toArray())}));for(let C=1;C<d.length;C++){const A=d[C-1],F=d[C];for(let P=0;P<w;P++){const R=(P+1)%w,D=Math.cos((P+.5)/w*Math.PI*2),T=D>.49?M:D<-.49?z:g;l(A[P],A[R],F[P],T),l(A[R],F[R],F[P],T)}}const S=d.length-1,x=[p[S][0],p[S][1],m],b=[p[0][0],p[0][1],m];for(let C=0;C<w;C++){const A=(C+1)%w;l(b,d[0][A],d[0][C],g),l(x,d[S][C],d[S][A],M)}}function v(p,w,M,g){const z=p.map(([d,S])=>[d,S,w-M/2]),m=p.map(([d,S])=>[d,S,w+M/2]);for(let d=1;d<p.length-1;d++)l(z[0],z[d+1],z[d],g),l(m[0],m[d],m[d+1],g);for(let d=0;d<p.length;d++){const S=(d+1)%p.length;l(m[d],z[d],m[S],g),l(m[S],z[d],z[S],g)}}function k(p,w,M=!1,g){const z=new ut;z.setAttribute("position",new Ze(e,3)),z.setAttribute("color",new Ze(t,3)),z.setAttribute("curveNormal",new Ze(o,3)),z.setAttribute("finishId",new yc(a,1)),z.setIndex(s),z.computeVertexNormals();const m=new qe(z,new na({color:16251642,flatShading:!0,vertexColors:!0,roughness:.56,metalness:.09}));return sp(m.material,w,M,g),m.name=p,m}return{face:l,course:f,stripe:h,loft:y,fin:v,tube:u,finish:k}}const as=[[-1,-1],[1,-1],[1,1],[-1,1]],_l=new WeakMap;function Xi(e,t,a){let s=_l.get(e);s||_l.set(e,s=new Map);let o=s.get(t);return o||(o=a(),o.geometry.userData.fleetPart=!0,s.set(t,o)),o.clone()}function mf(e,t,a,s,o="",n){if(n)return Xi(n,`hull:${o}:${e}:${t}:${a}:${s}`,()=>mf(e,t,a,s,o));const{face:r,course:i,stripe:c,tube:l,loft:u,finish:f}=Hi(),h=o==="expeditionary-aviation-dock",y=o==="stealth-littoral-corvette",v=o==="short-deck-aviation-ship"||o==="uncrewed-aviation-ship",k=o==="area-defense-destroyer",p=e&&!h,w=e?3.75:t?2.5:2.86,M=e?.91:t?.82:.67,g=h?.239:p?.2:t?.14:y?.067:.115,z=15132892,m=2109498,d=6388355,S=15893810,x=new Ie(a).lerp(new Ie(1979464),.49).getHex(),b=Ke.topside+(h?11680292:y?3492958:t?2511461:x),C=Ke.deck+(p?3952468:5399920),A=p?v?-.15:.19:h?.71:t?.4:y?.18:.035,F=p?.36:0,P=g+(p?.096:h?.185:0);function R(L,B,X,ue){const ae=te=>L.map(([Me,Fe,de])=>[Me,Fe+B*te,de]);l(ae(1),.00135,15265253,!0),ue&&l(ae(.48),9e-4,12899539,!0),L.forEach(([te,Me,Fe],de)=>{const[ke,,se]=L[(de+1)%L.length],me=Math.ceil(Math.hypot(ke-te,se-Fe)/X);for(let we=0;we<me;we++){const Te=te+(ke-te)*we/me,Ce=Fe+(se-Fe)*we/me;l([[Te,Me,Ce],[Te,Me+B,Ce]],.00125,12964302)}})}const D=[[-.95,-.64],[-.83,-.91],[-.59,-1],[.27,-1],[.53,-.89],[.77,-.56],[.93,-.23],[1.03,0],[.93,.23],[.77,.56],[.53,.89],[.27,1],[-.59,1],[-.83,.91],[-.95,.64]];i(D,0,0,w,M,-.4,-.195,.69,.93,8731176,void 0,!0),i(D,0,0,w,M,-.195,-.112,.93,.945,2308422,void 0,!1),i(D,0,0,w,M,-.112,g-.022,.945,1,b,void 0,!1),i(D,0,0,w,M,g-.022,g,1,1.006,y?m:10203577,C,!1);function T(L,B,X,ue,ae,te,Me,Fe,de=1,ke=as){i(ke,L,B,ae,te,X,ue,1,de,Me,Fe,!1)}function E(L,B,X,ue,ae,te){c(L-X/2,L+X/2,B,ue,ae,te)}for(const L of[-1,1]){const B=M*.5*L,X=e?[-.88,-.28,.32]:[-.54,-.21];for(const[ue,ae]of X.entries()){const te=e?.47:.255,Me=g-(e?.214:.15);if(T(ae,B-L*.008,Me,g-.038,te,.042,m,m),T(ae,B,g-.045,g-.018,te+.04,.088,d,z),!(ue===0&&L>0))if(ue!==1)T(ae,B+.01*L,Me+.016,Me+.082,te*.81,.084,S,16764065,.72,it);else for(const Fe of[-1,0,1])T(ae+Fe*te*.28,B+.012*L,Me,g-.043,.014,.023,d,void 0)}}function j(L,B){E(L,0,.66,.53,B+.003,Ke.landingPad)}const _=P+.004;if(p){i(Il,0,0,4.18,1.22,g,g+.068,.88,1,m,d),i(Il,0,0,4.22,1.235,g+.068,P,1,1,z,C,!0);for(const L of[-.445,.065])c(-1.94,1.81,L,.018,_,z),c(-1.9,1.71,L-.04,.012,_,z);for(let L=0;L<11;L++)c(-1.65+L*.312,-1.47+L*.312,-.205,.029,_,16366686);for(const L of[-1.81,1.79])for(let B=0;B<5;B++)E(L,-.37+B*.08,.19,.04,_,z);for(const L of[-1.28,1.14]){const B=L<0?.335:.245;E(L,B,.52,.3,_,Ke.stripe),E(L,B,.465,.244,_+.003,7440010),E(L,B,.01,.244,_+.006,m)}for(let L=0;L<8;L++)E(-1.63+L*.401,-.54,.056,.035,_,Ke.lamp);for(const L of[-1.468,-1.106]){const X=_+.003;T(L,.389,X+.003,X+.013,.062,.026,15244852,16763736,.94,it),T(L-.012,.389,X+.013,X+.022,.026,.023,Ke.bridgeGlass,z,.86,it);for(const ue of[-1,1])for(const ae of[-.02,.02]){const te=.389+ue*.015,Me=(se,me)=>[L+ae+.006*Math.cos(se*Math.PI/4),X+.006+.006*Math.sin(se*Math.PI/4),me],Fe=[L+ae,X+.006,te],de=Array.from({length:8},(se,me)=>Me(me,te)),ke=Array.from({length:8},(se,me)=>Me(me,te-ue*.005));for(let se=0;se<8;se++){const me=(se+1)%8,we=de[se],Te=de[me],Ce=ke[se],_e=ke[me];r(Fe,we,Te,m),r(we,Te,Ce,m),r(Ce,Te,_e,m)}}E(L+.014,.389,.021,.003,X+.0134,z)}for(let L=0;L<3;L++){const B=-.84+.047*L,X=.235;T(B,X,P,P+.023,.039,.031,Ke.crate+(L===1?4159877:12151625),16305289),E(B,X,.004,.03,P+.0234,z)}for(const L of[-1,1]){const B=L>0?-.93:-.14,X=L>0?1.48:2.81;T(B,.541*L,g+.012,g+.043,X,.086,Ke.vent,d),l([[B-X*.49,g+.063,.587*L],[B+X*.49,g+.063,.587*L]],.006,z)}}else if(h){j(-.71,g+.004),T(.57,0,g,P,1.57,.72,Ke.cabin+15525327,d,.88,it),T(.53,0,g+.107,g+.153,1.55,.698,Ke.bridgeGlass,z,.99,it),T(.46,0,g+.157,g+.175,1.46,.7,z,d);const L=g;for(const B of[-1,1])l([[-1.38,L,B*.29],[-1.56,L+.52,B*.286],[-1.04,L,B*.29]],.035,S),l([[-1.39,L,B*.29],[-1.36,L+.237,B*.29]],.014,m),l([[-1.55,L+.524,B*.295],[-1.55,L+.526,0]],.035,S),l([[-1.55,L+.5,B*.16],[-1.51,L+.205,B*.16]],.005,m),T(-.297,.216*B,L,L+.112,.137,.178,Ke.crate+(B>0?3111817:16228676),z,.98);T(-1.48,0,L+.1,L+.211,.3,.382,S,z,.83,it),T(-1.46,0,L+.209,L+.29,.188,.248,Ke.bridgeGlass,16352562,.72,it)}else if(t){T(-1.4,0,.19,.222,.69,.56,m,C);for(const L of[-1,1])l([[-1.03,.052,.21*L],[-1.61,.191,.21*L]],.018,d);j(-1.4,.226),E(-.64,0,.92,.64,_,m);for(const L of[-1,1])for(const[B,X]of[-.87,-.44].entries()){const ue=B===(L>0?0:1)?12215103:3832707;T(X,L*.15,_,_+.17,.404,.245,Ke.crate+ue,ue);for(const ae of[-.12,.12])E(X+ae,L*.15,.018,.24,_+.003+.17,13350277)}for(const L of[-1,1])l([[-.336,_,.31*L],[-.475,_+.46,.283*L],[-.657,_,.31*L]],.026,15444547),l([[-.477,_+.45,.285*L],[-.477,_+.45,0]],.032,15308078),l([[-.48,_+.42,L*.233],[-.89,_+.29,L*.226]],.006,m);l([[-.39,_+.373,0],[-.85,_+.42,0],[-1.02,_+.385,0]],.024,15181625),l([[-1.02,_+.38,0],[-1.02,_+.162,0]],.006,m)}else{j(-.93,_);const L=[[-1,-.98],[-.24,-.98],[.23,-.86],[.64,-.49],[1,0],[.64,.49],[.23,.86],[-.24,.98],[-1,.98]];T(.927,0,_-.006,_+.044,.966,.555,b,C,.973,L),T(.761,0,_+.044,_+.076,.38,.251,m,d,.92,it);for(const B of[-1,1])E(.766,B*.08,.26,.011,_+.078,z);y&&T(-.2,0,_,_+.153,.842,.473,4215136,5926002,.71,it)}const N=A,O=F,$=P,W=p?.78:y?.727:.83,V=p?.29:h?.525:.415;T(N,O,$,$+.152,W,V,Ke.cabin+(y?5333618:h?14407883:10793909),5335156,.88,it),T(N+.066,O,$+.152,$+.195,W*.82,V*.93,Ke.bridgeGlass,void 0,1.06,it),T(N+.066,O,$+.195,$+.218,W*.97,V*1.1,y?8953254:z,d,1,it),T(N+.09,O,$+.218,$+.29,W*.67,V*.88,Ke.bridgeGlass,void 0,1.07,it),T(N+.09,O,$+.29,$+.315,W*.82,V*1.05,y?d:z,9676456,.96,it);for(const L of[-1,1])T(N+.024,O+L*V*.478,$+.067,$+.132,W*.58,.032,Ke.vent,z),T(N+.27,O+L*V*.34,$+.315,$+.347,.044,.04,m,d);const G=N-(p?.505:y?.51:.5);T(G,O,$,$+.243,.255,V*.78,y?m:5465204,void 0,.76,it),T(G,O,$+.243,$+.282,.194,V*.59,y?8299431:S,void 0,1,it),T(G,O,$+.282,$+.329,.194,V*.59,Ke.vent,m,.92,it);const Y=N-.044;!y&&!p&&(T(N+.166,O,$+.305,$+.359,.081,.081,m,d,.9),u([[-.075,.36,.016,.015],[-.049,.365,.06,.059],[0,.37,.075,.077],[.049,.365,.06,.059],[.075,.36,.016,.015]].map(([L,B,X,ue])=>[N+.18+L,$+B,X,ue]),8,z,z,z,O)),T(Y,O,$+.315,$+.545,y||k?.297:.142,y||k?.188:.1,y?m:d,z,y?.62:.38),T(Y,O,$+.525,$+.7,.024,.024,m,z);for(const[L,B]of[.442,.545,.625].entries()){const X=.29-L*.079;T(Y,O,$+B,$+B+.021,X,.052,m,z);for(const ue of[-1,1])T(Y+ue*X*.42,O,$+B+.02,$+B+.068,.018,.016,Ke.spar,Ke.spar)}if(T(Y,O,$+.699,$+.723,.039,.035,d,z),h||R(it.map(([L,B])=>[N+.09+L*W*.37,$+.315,O+B*V*.48]),p?.009:.012,.128,!1),!p){R(D.map(([X,ue])=>[X*w*.491,g+(X>.3&&!h&&!t?.03:0),ue*M*.488]),h?.013:.016,h?.32:.221,!y&&!h);const L=w*.48,B=g+(!t&&!h?.045:0);l([[L,B,0],[L,B+.126,0]],.006,12044748),l([[L,B+.1,0],[L,B+.13,0]],.007,d);for(const X of[-1,1]){const ue=w*.414;if(T(ue,X*.066,B,B+.039,.064,.036,m,d),l([[ue-.045,B+.038,X*.066],[ue+.045,B+.038,X*.066]],.009,z),T(N+W*.343,O+X*V*.476,P+.013,P+.124,.056,.019,d,z),!t&&!h)for(const ae of[.76])l([[ae-.03,_+.078,X*.064],[ae-.03,_+.099,X*.064],[ae+.03,_+.099,X*.064],[ae+.03,_+.078,X*.064]],.0045,z)}}for(const L of[-1,1]){const B=O+L*V*.34;l([[N+.27,$+.342,B],[N+.322,$+.47,B]],.0045,6386308),l([[Y,$+.653,O],[N+.274,$+.381,B]],.003,2637129),l([[Y,$+.678,O],[G,$+.35,O+L*V*.21]],.0029,2307907),l([[G,$+.328,O+L*V*.21],[G,$+.36,O+L*V*.21]],.007,11649983),l([[Y,$+.522,O],[Y,$+.492,O+L*.18]],.0065,d),l([[Y,$+.492,O+L*.18],[Y,$+.588,O+L*.18]],.004,z)}l([[Y,$+.716,O],[Y,$+.832,O]],.0045,m);const ie=(L,B)=>[Y-L*.027,$+(B?.818:.754)-.003*L+(L===6&&!B?.021:0),O],oe=Array.from({length:7},(L,B)=>[ie(B,!1),ie(B,!0)]);for(let L=0;L<6;L++){const[B,X]=oe[L],[ue,ae]=oe[L+1],te=Ke.bunting+(L===1?z:16088873);r(B,X,ae,te),r(B,ae,ue,te),r(B,ae,X,te),r(B,ue,ae,te)}const ee=H1(w,M,p?P:g,p);for(const{point:[L,B,X],kind:ue}of ee.lamps){if(ue==="maneuver")continue;const ae=p?P:g,te=ue==="masthead"&&L<0,Me=B+(te?.117:0),Fe=te?L-.018:L;if(ue==="masthead"){const de=p?.155:0,ke=B-.063;l([[Fe,ae,de],[Fe,ke,0],[Fe,Me-.01,0]],.009,d),l([[Fe-.056,ae,p?.228:-.114],[Fe,ke,0],[Fe+.056,ae,p?.192:.114]],.0037,m),te&&l([[Fe,B-.018,-.085],[Fe,B-.018,.085]],.006,z)}else l([[Fe,ae,X],[Fe,Me-.01,X]],.006,d)}const ce=f(e?"flight-deck-and-island":"hull-and-wheelhouse",s,!1,{length:w,beam:M,deckY:g,bridgeX:A,bridgeZ:F,id:h?52:v?24:p?18:y?73:t?65:k?41:39});return ce.userData.navigationPlan=ee,ce}function gf(e,t,a){if(a)return Xi(a,`sub:${e}:${t}`,()=>gf(e,t));const{loft:s,course:o,fin:n,tube:r,stripe:i,finish:c}=Hi(),l=e?1.2:1.04,u=Ke.submerged,f=e?16292156:13787442,h=1717313,y=3692387,v=11322044;s([[-l,0,.056,.055],[-l*.94,0,.079,.078],[-l*.79,0,.124,.126],[-l*.63,0,.173,.178],[-l*.42,0,.198,.204],[.07,0,.211,.22],[l*.55,.002,.21,.216],[l*.78,.008,.195,.202],[l*.88,.013,.164,.171],[l*.946,.013,.12,.131],[l*.99,.014,.059,.059],[l,.014,.019,.019]],28,u+3560036,u+2637905,u+1386041);for(const k of[.594,.639]){const p=(k-.55)/.23;s([[l*k,.004,.214-p*.015,.22-p*.014],[l*(k+.013),.004,.213-p*.015,.219-p*.014]],20,f,f,f)}s([[-l-.049,0,.064,.066],[-l-.04,0,.081,.082],[-l+.039,0,.071,.073]],14,y,y,y),s([[-l-.054,0,.055,.055],[-l-.05,0,.055,.055]],12,h,h,h),s([[-l-.067,0,.011,.011],[-l-.054,0,.024,.024]],10,f,f,f),o(oi,0,0,1.36*l,.235,.132,.228,1.23,.81,2900553,2241343);for(const k of[-1,1])i(-.48*l,.26*l,k*.075,.01,.231,12833471);for(const k of[-.34*l,.41*l])o(it,k,0,.135,.124,.228,.239,1,.88,11648946,6455170,!1);o(it,.108,0,.53,.18,.21,.267,1.22,.946,y,h,!1),o(it,.112,0,.49,.173,.265,.36,1,.82,y,h,!1),o(it,.112,0,.402,.143,.36,.37,1,.99,f,f,!1),o(it,.112,0,.401,.14,.37,.396,1,.971,Ke.canopy,h,!1),o(it,.112,0,.39,.13,.396,.428,1,.92,2506316,9480103,!1);for(const k of[.017,.148]){const p=k<.1?.53:.485;o(as,k,0,.025,.019,.428,p,1,1,4216934,12897470,!1),o(as,k,0,.032,.022,p,p+.012,1,1,12222545,15716769,!1)}for(const k of[-1,1]){for(const p of[-.44,-.26,-.08,.1,.28,.46])r([[p,.224,k*.081],[p,.261,k*.081]],.0032,v);r([[-.49,.237,k*.081],[-.44,.261,k*.081],[.46,.261,k*.081],[.5,.232,k*.081]],.0034,v);for(const p of[-.039,-.008])r([[p,.257,k*.097],[p,.402,k*.076]],.004,h);for(const p of[.28,.31,.34,.37]){const w=k*(.097-(p-.257)*.15);r([[-.039,p,w],[-.008,p,w]],.0034,v)}for(const p of[.07,.139,.208])o(as,p,k*.064,.039,.009,.402,.417,1,1,Ke.canopy,h)}if(e){o(oi,.128,0,.17,.64,.3,.331,.86,1,h,y);for(const k of[-1,1])i(.08,.14,k*.284,.024,.334,f)}else{o(oi,.43,0,.17,.82,0,.041,.87,1,h,y);for(const k of[-1,1])i(.39,.452,k*.358,.026,.044,f)}for(const k of[-1,1]){const p=k*.112;s([[l*.793,.058,.025,.024],[l*.857,.058,.037,.036],[l*.906,.058,.03,.029]],8,y,y,y,p),s([[l*.906,.058,.021,.022],[l*.915,.058,.017,.017]],8,Ke.canopy,Ke.canopy,Ke.canopy,p)}return i(-.57*l,-.48*l,0,.062,.232,f),o(oi,-l*.79,0,.245,.62,-.018,.015,.94,1,3429995,6523282),n([[-l*.91,.052],[-l*.68,.052],[-l*.77,.268],[-l*.88,.286]],0,.042,4941943),n([[-l*.88,-.25],[-l*.78,-.242],[-l*.69,-.055],[-l*.91,-.055]],0,.042,3295320),n([[-l*.885,.225],[-l*.754,.225],[-l*.768,.257],[-l*.884,.267]],0,.044,f),c("submersible-hull-and-sail",t,!0)}const np=[[-.49,-.99],[-.3,-1.02],[.22,-.17],[.3,0],[.22,.17],[-.3,1.02],[-.49,.99],[-.18,.12],[-.18,-.12]],ip=[[-.25,-1],[-.08,-1.05],[.18,-.11],[.18,.11],[-.08,1.05],[-.25,1],[-.12,0]],rp=[[-.3,-.65],[-.09,-.68],[.26,-.1],[.26,.1],[-.09,.68],[-.3,.65],[-.05,0]];function vf(e,t,a,s,o){if(o)return Xi(o,`air:${e}:${t}:${a}:${s}`,()=>vf(e,t,a,s));const{loft:n,course:r,fin:i,tube:c,stripe:l,face:u,finish:f}=Hi(),h=e.includes("uncrewed"),y=e.includes("rescue"),v=y?16077601:15631926,k=14606294,p=7506070,w=2375249,M=Ke.airframe+2311256,g=Ke.airframe+new Ie(a).lerp(new Ie(13818847),.65).getHex(),z=/surveillance|patrol|relay|refueling|support/.test(e);if(t){const d=y?Ke.airframe+15226906:h?M:g;n([[-1.042,.11,.026,.03],[-.989,.11,.05,.042],[-.872,.11,.048,.046],[-.505,.081,.075,.074],[-.298,.052,.132,.139],[-.21,.041,.177,.174],[-.103,.037,.196,.189],[.178,.039,.211,.202],[.312,.026,.198,.198],[.458,.002,.148,.168],[.567,-.018,.098,.115],[.617,-.03,.052,.062],[.63,-.026,.013,.016]],16,d,d,M),n([[.174,.116,.112,.192],[.25,.11,.136,.204],[.383,.102,.13,.196],[.5,.076,.11,.163],[.568,.042,.078,.11],[.596,.018,.044,.067]],14,Ke.airGlass,Ke.airGlass,w),c([[.201,.243,0],[.335,.25,0],[.477,.207,0],[.567,.136,0],[.608,.051,0]],.013,k);for(const S of[-1,1]){c([[.193,-.106,S*.165],[.191,.128,S*.205],[.199,.234,S*.085]],.012,k),c([[.433,.014,S*.19],[.402,.141,S*.192],[.401,.214,S*.073]],.0095,p),r(it,.021,S*.186,.264,.051,-.069,.143,.975,1,d,p);for(const x of[-.045,.087])r(it,x,S*.209,.111,.022,.038,.136,1,.97,Ke.canopy,w);c([[-.062,.003,S*.216],[.058,.003,S*.216]],.009,w),c([[-.046,-.036,S*.211],[.098,-.036,S*.211]],.018,v),c([[-.327,-.186,.217*S],[-.25,-.207,.217*S],[.319,-.207,.217*S],[.393,-.167,.217*S]],.023,w);for(const x of[-.089,.248])c([[x,-.188,S*.22],[x,-.089,S*.16],[x,-.066,S*.124]],.018,p);n([[-.244,.174,.039,.038],[-.195,.184,.07,.072],[-.022,.194,.072,.074],[.096,.192,.046,.051]],9,p,p,w,.117*S),n([[-.294,.188,.036,.041],[-.205,.175,.045,.044]],9,w,w,w,.117*S),r(as,.481,S*.076,.055,.042,-.108,-.088,1,.94,w,p)}r(it,.03,0,.217,.21,.169,.267,1,.75,p,w),r(it,.03,0,.075,.075,.245,.33,1,.7,w,p);for(const S of[-.744,-.675]){const x=S<-.7?.062:.067;n([[S,.098,x,x],[S+.045,.096,x+.004,x+.004]],10,v,v,v)}i([[-1.044,.056],[-.826,.091],[-.982,.361],[-1.069,.369]],0,.055,M),i([[-1.062,.309],[-.945,.309],[-.976,.357],[-1.065,.365]],0,.058,v),r(it,-.732,0,.113,.459,.092,.115,1,.94,w,k);for(const S of[-1,1])r(as,-.735,S*.194,.088,.049,.115,.12,1,1,v,v,!1);c([[-.974,.236,0],[-.974,.236,.075]],.023,p);for(let S=0;S<4;S++){const x=(R,D)=>[-.974+Math.cos(S*Math.PI/2)*R-Math.sin(S*Math.PI/2)*D,.236+Math.sin(S*Math.PI/2)*R+Math.cos(S*Math.PI/2)*D,.071],b=x(0,-.013),C=x(.168,-.019),A=x(.167,.011),F=x(0,.012),P=Ke.fan+(S%2===0?w:v);u(b,C,A,P),u(b,A,F,P),u(b,A,C,P),u(b,F,A,P)}r(it,-1.027,0,.035,.032,.362,.38,1,.75,w,p)}else{r(z?ip:np,0,0,1.7,z?1.84:1.65,-.025,.045,.96,1,M,(z?Ke.surveyWing:Ke.wing)+(h?6388620:10203068)),r(rp,-.5,0,.87,.88,.045,.08,.96,1,w,g);const S=h?Ke.airframe+4546424:g,x=z?.667:.832;if(n([[-.754,.052,.039,.044],[-.65,.034,.064,.075],[-.415,.028,.085,.112],[-.169,.032,.122,.147],[.05,.041,.14,.148],[.247,.043,.131,.135],[.434,.024,.099,.105],[.556,.017,.078,.086],[x-.044,.001,.026,.027],[x,0,.006,.006]],18,S,S,M),h||(n([[.013,.134,.044,.059],[.101,.146,.071,.081],[.193,.144,.089,.09],[.319,.126,.079,.078],[.402,.109,.052,.064],[.477,.083,.021,.032]],14,Ke.canopy,Ke.canopy,w),n([[.229,.141,.092,.092],[.244,.141,.091,.091]],12,p,p,w),c([[.036,.179,0],[.118,.225,0],[.2,.235,0],[.317,.211,0],[.455,.124,0]],.007,p)),z){i([[-.697,.046],[-.285,.061],[-.545,.354],[-.676,.358]],0,.051,M),i([[-.677,.271],[-.469,.271],[-.526,.333],[-.676,.335]],0,.053,v);for(const b of[-1,1])for(const C of[-.283,-.206,-.129,-.052,.025]){const A=.154+.089*Math.min(0,C);r(it,C,b*A,.028,.074,.047,.014,1,.98,Ke.canopy,p)}}else for(const b of[-1,1])i([[-.71,.038],[-.273,.042],[-.534,.327],[-.677,.331]],.137*b,.026,M),i([[-.681,.259],[-.48,.259],[-.531,.32],[-.675,.324]],.137*b,.029,v),i([[-.683,.218],[-.447,.218],[-.459,.235],[-.681,.235]],.137*b,.028,k);for(const b of[-1,1]){const C=(z?.352:.118)*b,A=z?-.068:.007,F=z?0:-.414;n([[F-.287,A,.052,.054],[F-.226,A,.065,.067],[F-.142,A,.086,.088],[F+.11,A,.088,.091],[F+.211,A,.067,.072]],12,p,p,w,C),n([[F+.207,A,.069,.074],[F+.224,A,.07,.074]],12,k,k,k,C),n([[F+.225,A,.058,.062],[F+.231,A,.052,.059]],12,Ke.inlet,Ke.inlet,Ke.inlet,C),n([[F-.328,A,.053,.053],[F-.273,A,.055,.057]],12,Ke.turbine+4477275,Ke.turbine+4477275,Ke.turbine+4477275,C),n([[F-.332,A,.045,.046],[F-.328,A,.046,.047]],10,1385515,1385515,1385515,C),z&&c([[F,A,C],[.071,.018,C]],.042,p)}for(const b of[-1,1]){const C=z?-.124:-.276,A=b*(z?.826:.72),F=N=>[z?.121+N:.162+N,.046,b*.17],P=N=>[C+N,.046,A],R=[F(0),F(-.022),P(.034),P(.063)];b<0&&R.reverse();const[D,T,E,j]=R;u(D,T,E,15068905),u(D,E,j,15068905),c([[C-.049,.046,A],[C-.081,.132,A+b*.069]],.014,p),l(C-.065,C+.057,A,.062,.047,15435067),l(C-.043,C+.082,A-b*.064,.037,.047,15787719);const _=p;r(it,C-.081,A+b*.069,.024,.024,.129,.144,1,.77,_,_,!1)}}const m=f(t?"rotorcraft-cabin-and-boom":"wing-and-canopy",s);return m.userData.navigationPlan=X1(t,z),m}function yf(e){if(e)return Xi(e,"rotor",()=>yf());const{course:t,finish:a}=Hi();t(it,0,0,.113,.113,-.028,.042,1,.71,3162449,8821919);for(const s of[0,Math.PI*2/3,Math.PI*4/3]){const o=Math.cos(s),n=Math.sin(s),r=(i,c,l)=>{const u=(i+c)/2,f=(c-i)/2,y=[[-f,-.035],[f,-.012],[f,.06],[-f,.044]].map(([v,k])=>[v*o-k*n,v*n+k*o]);t(y,u*o,u*n,2,2,0,.018,1,1,l,l)};r(.031,.109,9546415),r(.109,.681,2965837),r(.681,.73,14936539),r(.73,.83,15319427)}return a("three-blade-rotor",!1)}function cp(e,t){const a=Ei.get(e);if(a)return a.fit(t);const s=t.getAttribute("position"),o=e.geometry.getAttribute("position"),{width:n,height:r,widthSegments:i,heightSegments:c}=t.parameters;e.updateWorldMatrix(!0,!1);const l=e.matrixWorld.elements;if(!(Math.abs(l[9])<.001)){for(let u=0;u<o.count;u++){const f=o.getX(u),h=o.getY(u),y=l[0]*f+l[4]*h+l[12],v=l[1]*f+l[5]*h+l[13],k=l[2]*f+l[6]*h+l[14],p=be.clamp((y/n+.5)*i,0,i-1e-6),w=be.clamp((k/r+.5)*c,0,c-1e-6),M=Math.floor(p),g=Math.floor(w),z=p-M,m=w-g,d=g*(i+1)+M,S=d+i+1,x=d+1,b=S+1,C=z+m<=1,A=s.getZ(C?d:b),F=C?s.getZ(x)-A:A-s.getZ(S),P=C?s.getZ(S)-A:A-s.getZ(x),R=C?0:1,D=A+(z-R)*F+(m-R)*P,T=F*i/n*l[8]+P*c/r*l[10],E=l[9]-T;o.setZ(u,(D+.025-v)/(E>.001?E:l[9]))}o.needsUpdate=!0}}function lp(e,t,a,s){const o=e.getAttribute("position"),n=e.getAttribute("color"),r=e.getAttribute("waveDetail"),i=1/Math.max(.08,t.peakToTrough*.5);for(let c=0;c<o.count;c++){const l=Zc(t,o.getX(c),o.getY(c),s)*(r?.getX(c)??1),u=be.clamp(l*i,-1,1),f=Math.max(0,u-.2),h=Math.max(0,u+.3)*.085+f*f*.25,y=1+Math.min(0,u)*.26;o.setZ(c,l),n.setXYZ(c,a.r*y+h*.53,a.g*y+h*.77,a.b*y+h*.87)}o.needsUpdate=n.needsUpdate=!0}function up(e,t){const a={value:0},{directionX:s,directionY:o}=t.components[0];return e.customProgramCacheKey=()=>"underwater-surface",e.onBeforeCompile=n=>{n.uniforms.crestTime=a,n.uniforms.waveDirection={value:new At(s,o)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 swellPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
swellPosition = transformed;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      `)},a}function fp(){const e=[],t=[],a=[[[-.81,-.08,0],[-.58,-.01,.045],[-.35,.09,.065],[-.08,.12,.035],[.16,.07,0]],[[.23,.08,0],[.38,.055,.036],[.62,-.015,.026],[.79,-.09,0]],[[-.55,-.15,0],[-.36,-.11,.023],[-.18,-.1,0]]];for(const o of a)for(const[n,[r,i,c]]of o.entries()){const l=e.length/3;e.push(r,i-c,0,r,i+c,0),n&&(o[n-1][2]>0&&t.push(l-2,l,l-1),c>0&&t.push(l,l+1,l-1))}const s=new ut;return s.setAttribute("position",new Ze(e,3)),s.setIndex(t),s}const ma={horizontalSegments:72,verticalSegments:10,veilCount:5,maxCurtains:7,maxVertices:52045},_r={base:.9,textureContribution:.26,darknessContribution:.06};function ai(e,t,a){const s=ma.verticalSegments+1,o=(ma.horizontalSegments+1)*s;return e*o+t*s+a}function hp(e){const t=ma.horizontalSegments,a=ma.verticalSegments,s=(t+1)*(a+1)*ma.veilCount,o=ma.maxVertices/ma.maxCurtains,n=new Float32Array(o*3),r=new Float32Array(o*2),i=new Uint8Array(o);let c=0;const l=[-2,-1,0,1,2];l.forEach((p,w)=>{for(let M=0;M<=t;M+=1){const g=M/t,z=g-.5,d=g*Math.PI*2+e.phase*.3,S=Math.pow(Math.max(0,Math.sin(g*Math.PI)),.48),x=Math.sin(d*1.8+e.phase*.22),b=(g-(.51+.1*Math.sin(e.phase)))/.121,C=Math.exp(-b*b),A=-e.width*.095*Math.sin(2.65*b)*C,F=z*e.width+e.lateralBend*(.42*Math.sin(2.45*d)+.21*x)+A,P=e.verticalSpan*(.23*Math.sin(d*1.16)+.1*Math.sin(d*2.9+x)+.035*Math.sin(d*5.5)+.21*C*Math.cos(2.1*b)),R=e.curvature*Math.sin(d*.84+e.phase*.19)+e.rippleDepth*Math.sin(2.45*d+x)+e.curvature*.4*C,D=e.verticalSpan*(.19+1.09*S)*(.92+.12*Math.cos(2.1*d)),T=p*e.thickness*(.14+.09*x);for(let E=0;E<=a;E+=1){const j=E/a,_=.8-j,N=F+_*e.verticalSkew*(.35+.38*x)+T*Math.sin(d),O=P+_*D,$=R+T+_*e.rippleDepth*.095,W=c++;n[3*W]=N,n[3*W+1]=O,n[3*W+2]=$,r[2*W]=g,r[2*W+1]=j,i[W]=w}}});const u=new Uint16Array(l.length*t*a*6),f=new Float32Array(o).fill(1),h=new Uint8Array(s);let y=0;function v(p,w,M){const g=y/3;if(h[M]){const z=c++;n[3*z]=n[3*M],n[3*z+1]=n[3*M+1],n[3*z+2]=n[3*M+2],r[2*z]=r[2*M],r[2*z+1]=r[2*M+1],i[z]=i[M],M=z}else h[M]=1;f[M]=.976+(g*17+e.layer*23)%9/8*.024,u[y++]=p,u[y++]=w,u[y++]=M}for(let p=0;p<l.length;p+=1)for(let w=0;w<t;w+=1)for(let M=0;M<a;M+=1){const g=ai(p,w,M),z=ai(p,w,M+1),m=ai(p,w+1,M),d=ai(p,w+1,M+1);(w+M+p)%2===0?(v(g,z,m),v(z,d,m)):(v(g,z,d),v(g,d,m))}const k=new ut;return k.name="fastnoise-domain-warp-spline-veils",k.setAttribute("position",new at(n,3)),k.setAttribute("uv",new at(r,2)),k.setAttribute("aVeilIndex",new at(i,1)),k.setAttribute("aFacetShade",new at(f,1)),k.setIndex(new at(u,1)),k.computeVertexNormals(),k.computeBoundingBox(),k.computeBoundingSphere(),k}const dp=`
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
`;function pp(e,t){return new ht({name:"fastnoise-domain-warp-spline-aurora-material",uniforms:Us.merge([Vs.fog,{uColor:{value:new Ie(e.color)},uAccentColor:{value:new Ie(e.accentColor)},uLowerEdgeColor:{value:new Ie(e.lowerEdgeColor)},uOpacity:{value:e.opacity},uTime:{value:0},uPhase:{value:e.phase},uWaveAmplitude:{value:e.waveAmplitude},uWaveSpeed:{value:e.waveSpeed},uDarkness:{value:t.darknessMultiplier},uProminence:{value:of(e.layer)}}]),vertexShader:`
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
      ${dp}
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
        float colorEnergy = ${_r.base.toFixed(2)}
          + luminance * ${_r.textureContribution.toFixed(2)}
          + uDarkness * ${_r.darknessContribution.toFixed(2)};
        gl_FragColor = vec4(litHem * colorEnergy * vFacetShade, alpha);
        #include <fog_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,fog:!0,side:Bt,blending:Ys,toneMapped:!1})}function mp(e,t){const a=new Zt;a.name="fastnoise-domain-warp-aurora-engine";const s=t.visible?t.bands.slice(0,ma.maxCurtains).map((o,n)=>{const r=new qe(hp(o),pp(o,t));return r.name=`${t.hemisphere}-snaking-aurora-${n+1}`,r.position.set(o.x,o.height,o.depth),r.rotation.y=o.tilt,r.rotation.x=o.pitch,r.rotation.z=o.roll,r.renderOrder=-14,r.frustumCulled=!1,Object.assign(r.userData,{baseX:o.x,baseY:o.height,baseZ:o.depth,baseRotationX:o.pitch,baseRotationY:o.tilt,baseRotationZ:o.roll,baseOpacity:o.opacity,phase:o.phase,lowerEdgeColor:o.lowerEdgeColor,layer:o.layer,hemisphere:t.hemisphere,lateralDrift:o.lateralDrift,verticalDrift:o.verticalDrift,depthDrift:o.depthDrift,primaryPeriod:o.primaryPeriod,secondaryPeriod:o.secondaryPeriod,veilCount:ma.veilCount}),a.add(r),r}):[];return e.add(a),{root:a,curtains:s,plan:t,source:"fastnoise-lite-domain-warp-mit-adaptation"}}function gp(e,t,a){if(!e)return;const s=a?0:Math.max(0,t);e.curtains.forEach((o,n)=>{const r=o.userData.phase,i=Math.sin(s/o.userData.primaryPeriod*Math.PI*2+r),c=Math.sin(s/o.userData.secondaryPeriod*Math.PI*2+r*.61+n*.37),l=Math.sin(s/(o.userData.primaryPeriod*.53)*Math.PI*2+r*1.29),u=i*.48+c*.33+l*.19;if(o.position.x=o.userData.baseX+(a?0:u*o.userData.lateralDrift),o.position.y=o.userData.baseY+(a?0:(c*.67+l*.33)*o.userData.verticalDrift),o.position.z=o.userData.baseZ+(a?0:(i*.48-c*.35+l*.17)*o.userData.depthDrift),o.rotation.y=o.userData.baseRotationY+(a?0:u*.018),o.rotation.x=o.userData.baseRotationX+(a?0:c*.021+l*.014),o.rotation.z=o.userData.baseRotationZ+(a?0:i*.018-c*.012),o.material instanceof ht){o.material.uniforms.uTime.value=s;const f=a?.94:.9+(u*.5+.5)*.1;o.material.uniforms.uOpacity.value=o.userData.baseOpacity*f}})}const $t=Object.freeze({version:"ndcg-0.2-view-conditioned-native-color",sigmaRatios:Object.freeze([.012,.035,.075]),weights:Object.freeze([.65,.3,.05]),gain:.28,supportSigmas:3,taperStart:2.5,primaryPeriod:31,secondaryPeriod:47,luminanceKnee:.22,luminanceCeiling:.35});function vp(e){if(!Number.isFinite(e)||e<0||e>=$t.supportSigmas)return 0;const t=Math.max(0,(e-$t.taperStart)/.5),a=1-t*t*(3-2*t);return Math.exp(-.5*e*e)*a}function yp(e=.5){if(!Number.isFinite(e)||e<.25||e>.5)throw new RangeError("Invalid glow quadrature step");const t=[],a=Math.ceil($t.supportSigmas/e);let s=0;for(let o=-a;o<=a;o++)for(let n=-a;n<=a;n++){const r=vp(Math.hypot(n*e,o*e));r!==0&&(t.push({x:n*e,y:o*e,weight:r}),s+=r)}return Object.freeze(t.map(o=>Object.freeze({...o,weight:o.weight/s})))}const sa=yp();function wp(e,t,a,s){if(s||!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(a))return 1;const o=Math.max(0,e);return 1+.02*Math.sin(o%$t.primaryPeriod*Math.PI*2/$t.primaryPeriod+t%(Math.PI*2))+.01*Math.sin(o%$t.secondaryPeriod*Math.PI*2/$t.secondaryPeriod+a%(Math.PI*2))}function xp(e,t,a,s){if(!Qa(e)||!Qa(t)||!Qa(a)||!Qa(s))return 0;const o=e*a*s/(2*t);return Number.isFinite(o)?o:0}function $l(e,t,a){return(t.x-e.x)*(a.y-e.y)-(t.y-e.y)*(a.x-e.x)}const Qa=e=>Number.isFinite(e)&&e>0,$r=e=>Number.isFinite(e)&&e>=0,Wr=(e,t)=>e.x-t.x||e.y-t.y;function wf(){return{sorted:[],hull:[]}}function bp(e,t=wf()){if(e.length<3)return 0;const{sorted:a,hull:s}=t,o=e.length<=16;for(let l=0;l<e.length;l++){const u=e[l];if(!Number.isFinite(u.x)||!Number.isFinite(u.y))return 0;let f=l;if(o)for(;f>0&&Wr(u,a[f-1])<0;)a[f]=a[f-1],f--;a[f]=u}o||(a.length=e.length,a.sort(Wr));let n=0;for(let l=0;l<e.length;l++){const u=a[l];(n===0||Wr(u,a[n-1])!==0)&&(a[n++]=u)}if(n<3)return 0;let r=0;for(let l=0;l<n;l++){const u=a[l];for(;r>=2&&$l(s[r-2],s[r-1],u)<=0;)r--;s[r++]=u}const i=r;for(let l=n-2;l>=0;l--){const u=a[l];for(;r>i&&$l(s[r-2],s[r-1],u)<=0;)r--;s[r++]=u}let c=0;for(let l=1;l<r;l++){const u=s[l-1],f=s[l];c+=u.x*f.y-u.y*f.x}return Number.isFinite(c)?Math.abs(c)*.5:0}function Mp(e,t,a,s,o,n){if(!Qa(e)||!Qa(t)||!Qa(n)||!$r(a)||!$r(s)||!$r(o))return 0;const r=Math.max(a*s,a*o,s*o);if(!Number.isFinite(r)||r<=0)return 0;const i=n*Math.sqrt(t/r);return!Number.isFinite(i)||i<=0?0:Math.min(e,i)}const Wl=Object.freeze({frequencyHz:.24,amplitude:.1}),zi=Object.freeze({haloMeshesPerSubject:0,maxHaloMeshes:0,maxSourceTextureSize:2048,maxBufferPixels:8388608});function kp(e,t){return 1}function Dc(e,t,a,s=1){if(!["ship","submarine","aircraft","creature"].includes(a))throw new RangeError("Unknown dream-emission kind");if(!["dawn","day","dusk","night"].includes(t))throw new RangeError("Unknown dream-emission time");if(!Number.isFinite(e))throw new RangeError("Invalid dream-emission seed");const o=dt(st(e,a,"dream-emission")),n=t!=="day";return Object.freeze({kind:a,enabled:n,haloStrength:n?$t.gain:0,primaryPeriod:$t.primaryPeriod,secondaryPeriod:$t.secondaryPeriod,primaryPhase:o()*Math.PI*2,secondaryPhase:o()*Math.PI*2})}function xf(e){return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0}function Sp(e,t,a,s){const o=wp(t,e.primaryPhase,e.secondaryPhase,a),n=xf(s);if(a||!e.enabled||e.kind==="creature"||n===0||!Number.isFinite(t)||!Number.isFinite(e.primaryPhase)||!Number.isFinite(e.secondaryPhase))return o;const r=$h(Math.max(0,t),e.primaryPhase,Wl.frequencyHz);return o+r*Wl.amplitude*n}function Bl(e,t){const a=e.userData.dreamEmission;a&&(a.movementIntensity=a.profile.kind==="creature"?0:xf(t))}function Nl(e){let t=e;for(;t;){if(!t.visible||t.userData.dreamEmissionAuthorized===!1)return!1;t=t.parent}return!0}function zp(e,t){if(e===t.userData.ring||e===t.userData.wake||e.geometry instanceof is)return!0;let a=e;for(;a&&a!==t;){if(a.userData.dreamEmissionExcluded===!0||/(?:wake|reaction|dream-emission-aura|contact-marker)/i.test(a.name))return!0;a=a.parent}return!1}function Fc(e,t){if(bf(e),!t.enabled||e.userData.dreamEmissionAuthorized===!1||![t.haloStrength,t.primaryPhase,t.secondaryPhase].every(Number.isFinite)||t.haloStrength<0||t.haloStrength>1)return;e.updateWorldMatrix(!0,!0);const a=e.matrixWorld.clone().invert(),s=new Bs,o=new vt,n=[];if(e.traverse(i=>{if(!(i instanceof qe)||i instanceof Ut||i instanceof dd||zp(i,e))return;const c=i.material;(c instanceof na||c instanceof bt)&&(i.morphTargetInfluences?.length||(n.push({mesh:i,material:c}),(!i.geometry.userData.fleetPart||!i.geometry.boundingBox)&&i.geometry.computeBoundingBox(),i.geometry.boundingBox&&(o.multiplyMatrices(a,i.matrixWorld),s.union(i.geometry.boundingBox.clone().applyMatrix4(o)))))}),!n.length||s.isEmpty())return;const r=s.clone();e.userData.dreamEmission={profile:t,parts:n,referenceBox:r,referenceSphere:r.getBoundingSphere(new Io),haloFactor:1,movementIntensity:0},e.userData.dreamEmissionHaloMeshes=0}function bf(e){e.userData.dreamEmission&&(delete e.userData.dreamEmission,delete e.userData.dreamEmissionHaloMeshes)}function Ap(e,t,a){for(const s of e){const o=s.userData.dreamEmission;o&&(o.haloFactor=Sp(o.profile,t,a,o.movementIntensity))}}const Ms={maxGroups:6,maxIndividuals:48,maxBirds:24,maxPenguins:14,maxSeals:8,maxLargeAnimals:8},ql={winter:1,spring:.55,summer:0,autumn:0},si={winter:0,spring:.45,summer:1,autumn:.7},Ol={winter:.08,spring:.82,summer:1,autumn:.52},Ul={winter:0,spring:.67,summer:1,autumn:.31},Vl={winter:.43,spring:.89,summer:1,autumn:.64},Br={winter:.28,spring:.9,summer:1,autumn:.62},Yl={winter:.32,spring:.82,summer:1,autumn:.74},Ai={"pelagic-island-arc":{climate:"ocean",proximityToLand:"coastal",iceEdge:!1,candidates:[["dolphin",8],["shark",5],["turtle",5],["manta",5],["whale",4,ql],["seabird",12]]},"western-tropical-passage":{climate:"ocean",proximityToLand:"coastal",iceEdge:!1,candidates:[["dolphin",8],["turtle",6],["shark",5],["whale",3,ql],["seabird",12],["shorebird",7]]},"equatorial-convergence":{climate:"ocean",proximityToLand:"near-land",iceEdge:!1,candidates:[["dolphin",8],["turtle",5],["shark",4],["manta",6,{wet:1,dry:.72}],["seabird",10],["shorebird",9,{wet:.82,dry:1}]]},"temperate-strait":{climate:"ocean",proximityToLand:"near-land",iceEdge:!1,candidates:[["dolphin",8],["seal",4],["shark",4,{winter:.5,spring:.75}],["turtle",4,{winter:0,spring:.5,autumn:.75}],["seabird",11],["shorebird",8,{winter:.42,spring:.88,autumn:.78}]]},"boreal-ice-gate":{climate:"arctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["seal",8],["dolphin",7,{winter:0,spring:.5,autumn:.62}],["orca",5,{winter:.5,spring:.78}],["whale",4,si],["seabird",10,Ol],["shorebird",6,Ul]]},"polar-archipelago":{climate:"arctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["seal",8],["orca",6,{winter:0,spring:0,autumn:.48}],["whale",4,{...si,spring:0}],["seabird",11,Ol],["shorebird",5,Ul]]},"southern-ice-margin":{climate:"antarctic",proximityToLand:"offshore",iceEdge:!0,candidates:[["penguin",14,Vl],["seal",8],["whale",5,si],["orca",6,Yl],["seabird",13,Br]]},"austral-research-corridor":{climate:"antarctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["penguin",14,Vl],["seal",8],["whale",4,si],["orca",5,Yl],["seabird",12,Br],["shorebird",4,Br]]}},Mf={turtle:"sea turtles",manta:"manta rays",orca:"orcas",penguin:"penguins",seal:"seals",whale:"humpback whales",dolphin:"dolphins",shark:"sharks",seabird:"pelagic seabirds",shorebird:"coastal birds"},Pp={turtle:"Sea turtle",manta:"Manta ray",orca:"Orca",whale:"Humpback",dolphin:"Dolphin",shark:"Shark",penguin:"Penguin",seal:"Seal",seabird:"Seabird",shorebird:"Shorebird"};function Cp(e){return Pp[e]}function Pi(e,t,a){return Math.max(t,Math.min(a,Number.isFinite(e)?e:t))}function Dp(e){return e==="antarctic"?Ai["southern-ice-margin"]:e==="arctic"?Ai["polar-archipelago"]:Ai["pelagic-island-arc"]}function Fp(e,t){if(e==="manta")return 0;const a=e==="seabird"||e==="shorebird";if(a&&t.storming)return 0;const s=a?{dawn:.86,day:1,dusk:.68,night:.1}:e==="penguin"?{dawn:.82,day:1,dusk:.76,night:.34}:{dawn:.9,day:1,dusk:.95,night:.72};let o=t.storming?e==="whale"||e==="dolphin"?.44:.24:1;t.precipitation!=="none"&&(o*=a?.38:.78),o*={clear:1,scattered:.96,broken:.82,overcast:a?.64:.88}[t.clouds],a?o*=1-Pi((t.windSpeed-18)/32,0,.78):o*=1-Pi((t.seaState-4)/7,0,.42),o*=.42+Pi(t.visibility/11,0,1)*.58;const n=a||e==="penguin"?0:e==="shark"||e==="turtle"?.12:.36;return n+(1-n)*o*s[t.time]}function Tp(e,t){return e==="seabird"||e==="shorebird"?t()<.56?"gliding":"circling":e==="penguin"?"commuting":e==="seal"?t()<.58?"commuting":"swimming":e==="whale"||e==="orca"||e==="turtle"?"surfacing":e==="shark"?"swimming":e==="dolphin"&&t()<.68?"porpoising":"swimming"}const Rp={seabird:[.166,.064,1.56,.82],shorebird:[.205,.078,1.14,.64],whale:[.105,.029,1.34,.63],orca:[.147,.047,1.22,.51],shark:[.142,.038,1.03,.52],dolphin:[.134,.026,1.14,.47],seal:[.163,.06,.63,.29],penguin:[.199,.057,.49,.19],turtle:[.103,.043,.66,.24],manta:[.119,.039,.92,.36]},Lp={turtle:[30,50],penguin:[40,100],seal:[65,155],manta:[36,105],shark:[65,190],dolphin:[42,105],whale:[75,205],orca:[50,165]};function Ep(e,t,a,s,o){const n=dt(st(e,t,"members")),r=st(e,t,"group-route"),i=dt(r),c=t==="seabird"||t==="shorebird",l=o+(i()-.5)*.25,f=(t==="turtle"||t==="seal"||t==="penguin"||t==="shorebird"?7:9.5)+i()*3,h=Math.cos(l)*f,y=c?5.5+i()*5:.08,v=Math.sin(l)*f,k=i()*Math.PI*2,p=t==="turtle"?.32:t==="shark"?.26:t==="manta"?.28:0,[w,M,g,z]=Rp[t],m=w+i()*M,d=g+i()*z,S=.72+i()*.14,x=os[t][1]*zo,b=x*(c?1.16:t==="turtle"?1.92:t==="manta"?1.51:1.33),C=(c?Math.ceil((a-1)/2):(Math.min(3,a)-1)/2)*b,A=Math.max(d,C*1.35/(S*S)),F=i()<.5?-1:1,[P,R]=c?[0,0]:Lp[t],D=(P+i()*(R-P))*zo,T=dt(st(e,t,"resting-waypoints")),E=t==="penguin"&&s>1?Math.min(s-1,Math.max(1,Math.floor(s*.28))):0,j=new Set(Array.from({length:E?s:0},(N,O)=>({index:O,order:T()})).sort((N,O)=>N.order-O.order).slice(0,E).map(({index:N})=>N));let _=0;return Array.from({length:a},(N,O)=>{const $=Math.ceil(O/2),W=O===0?0:O%2?-1:1,V=-(c?$*1.04:Math.floor(O/3)*1.62)*x,G=(c?W*$:O%3-(Math.min(a,3)-1)/2)*b;return{id:`${t}-${O}`,memberIndex:O,groupSize:a,groupSeed:r,drillIndex:j.has(O)?-1:_++,drillCount:a-E,groupX:h,groupY:y,groupZ:v,routePhase:k-F*O*p,formationX:V,formationZ:G,x:h+V,y,z:v+G,depth:D+(n()-.5)*(c?0:.36*x),scale:Sc(t,n()),heading:l,phase:k+O*.38+n()*.15,speed:m,radius:A,routeEccentricity:S,routeDirection:F,restingPose:j.has(O)}})}function jp(e){const t=Ai[e.regionId],a=t?.climate===e.climate?t:Dp(e.climate),s=dt(st(e.seed,e.regionId,"wildlife-grounds"))()*Math.PI*2,o=[];let n=Ms.maxIndividuals;a.candidates.forEach(([u,f,h],y)=>{if(n<=0||o.length>=Ms.maxGroups)return;const v=u==="seabird"||u==="shorebird",k=u==="shorebird"&&a.proximityToLand==="coastal"?.62:1,p=h?.[e.season]??1,w=u==="penguin"?Ms.maxPenguins:u==="seal"?Ms.maxSeals:v?Ms.maxBirds:Ms.maxLargeAnimals,M=dt(st(e.seed,e.regionId,u,"wildlife-plan")),g=M(),z=u==="turtle"||u==="shark"||u==="manta"?.74+M()*.26:1,m=Math.min(f,w)*Pi(p*k*z,0,1),d=Math.min(n,Math.floor(m*Fp(u,e)+g)),S=v?d:Math.min(n,Math.floor(m+g));if(!S)return;const x=e.storming||e.time==="night",b=u==="seal"&&(!a.iceEdge||x)||u==="dolphin"&&e.storming?"swimming":Tp(u,M),C=s+y*Math.PI*2/a.candidates.length;o.push({id:`${u}-${y}`,kind:u,label:Mf[u],behavior:b,count:S,surfaceCount:d,members:Ep(e.seed,u,S,d,C)}),n-=S});const r=o.reduce((u,f)=>u+f.count,0),i=o.map(u=>`${u.count} ${u.label}`).join(", "),c=`${a.proximityToLand.replace("-"," ")}${a.iceEdge?" at an ice edge":""}`,l=r?`Across all views, the area supports ${r} animals (${i}). Their presence fits the accepted region, ${e.season} season, ${e.time}, weather, sea state, visibility, and ${c}. Wildlife is non-tactical scenery. It never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`:`No recognizable wildlife is visible in this view because the accepted region, ${e.season} season, ${e.time}, weather, sea state, visibility, and ${c} do not support a credible sighting. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`;return{seed:e.seed,regionId:e.regionId,proximityToLand:a.proximityToLand,iceEdge:a.iceEdge,groups:o,individualCount:r,description:l}}function e0(e,t){if(t==="stars")return[];const a=[],s=t==="subsurface";for(const o of e.groups){const n=o.kind==="seabird"||o.kind==="shorebird",r=s?o.count:o.surfaceCount;if(!r||s&&(n||o.behavior==="resting"))continue;const i=o.kind==="penguin"&&s&&e.iceEdge,c=e.iceEdge&&(o.kind==="penguin"||o.kind==="seal")&&(o.behavior==="commuting"||o.behavior==="resting"),l=s?"subsurface":n?"air":c?"ice":"surface";for(let u=0;u<r;u++){const f=o.members[u];if(i&&f.restingPose)continue;const h=f.restingPose&&l==="ice",y=i?o.members[f.drillIndex??f.memberIndex]:f;a.push({...f,memberIndex:y.memberIndex,groupSize:i?f.drillCount??r:r,drillCount:(f.drillCount??o.count)-(o.count-r),formationX:y.formationX,formationZ:y.formationZ,x:y.x,z:y.z,restingPose:h,groupId:o.id,kind:o.kind,label:o.label,medium:l,behavior:s?"swimming":h?"resting":o.behavior})}}return a}function Ip(e,t){const a=e0(e,t),s=new Map;a.forEach(r=>s.set(r.kind,(s.get(r.kind)??0)+1));const o=[...s.entries()].map(([r,i])=>`${i} ${Mf[r]}`).join(", "),n=`${e.proximityToLand.replace("-"," ")}${e.iceEdge?" at an ice edge":""}`;return a.length?`${a.length} environmental wildlife forms are visible in the ${t} view: ${o}. The sighting fits the accepted region and ${n}. Wildlife is non-tactical scenery: it never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`:`No recognizable wildlife is visible in the ${t} view. The scenario's validated ecological context remains ${n}. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`}function Gl(e){return e.kind==="fish"?"The fish tilts into a playful bank, flashing its fins.":e.kind==="ray"?"The ray banks in greeting on a broad sweep of its wings.":e.kind==="manta"?"The manta ray dips one wing and banks through a long, sweeping glide.":e.kind==="turtle"?"The sea turtle raises its head and paddles forward with a pair of broad strokes.":e.kind==="orca"?e.medium==="surface"?"The orca rolls onto one flank, then slips under the waves.":"The orca banks past on a powerful sweep of its tail.":e.kind==="penguin"?e.restingPose&&e.medium==="ice"?"The resting penguin braces with its flippers, pushes itself upright, confusedly scratches its head with one flipper, then settles happily back down at its waypoint.":e.medium==="subsurface"?"The penguin darts through the water, loops back, and seems delighted by the attention.":"The penguin gives a bright little hop and flutters its flippers on the ice.":e.kind==="seal"?e.medium==="ice"?"The seal lifts a flipper, wiggles happily, and settles back onto the ice.":e.medium==="subsurface"?"The seal rolls through the water and loops back with an easy flick of its flippers.":"The seal bobs above the waves and answers with a cheerful little splash.":e.kind==="whale"?e.medium==="subsurface"?"The whale rolls gently through the water, its tail sweeping a broad, calm arc.":"The whale rises into a slow, joyful roll and leaves a low faceted splash among the waves.":e.kind==="dolphin"?e.medium==="subsurface"?"The dolphin darts ahead, turns neatly, and loops back through a trail of bubbles.":"The dolphin arcs playfully over the next wave and slips back into the water.":e.kind==="shark"?e.medium==="subsurface"?"The shark sweeps into a smooth turn, flicks its tail, and cruises back through the blue.":"The shark lifts its dorsal fin through the next wave, gives a lively tail flick, and slips safely below the surface again.":e.kind==="shorebird"?"The coastal bird gives an eager wing flutter and hops into a small sea breeze.":"The seabird banks toward the breeze, flutters brightly, and settles back into its glide."}const _p={Fusilier:{depth:.136,eye:.029,fork:.17,dorsal:1,back:2643370,flank:5229543,line:16767827,fin:16762191},"Bigeye scad":{depth:.117,eye:.044,fork:.18,dorsal:2,back:2316150,flank:8244153,line:16768900,fin:7322534},Mackerel:{depth:.094,eye:.021,fork:.17,dorsal:2,back:1669499,flank:6803148,line:3626100,fin:4482686},"Arctic cod":{depth:.112,eye:.031,fork:.11,dorsal:3,back:6378849,flank:11973804,line:16771019,fin:8421267},Lanternfish:{depth:.116,eye:.049,fork:.12,dorsal:1,back:2699604,flank:5467041,line:10208228,fin:7969995},Silverfish:{depth:.091,eye:.029,fork:.13,dorsal:2,back:5334153,flank:10079194,line:16121855,fin:9022154},Trevally:{depth:.17,eye:.025,fork:.2,dorsal:2,back:2709873,flank:7911353,line:14542782,fin:14197842},Tuna:{depth:.136,eye:.022,fork:.21,dorsal:2,back:1652597,flank:4423102,line:11719917,fin:15252057},"Sea bass":{depth:.126,eye:.024,fork:.13,dorsal:2,back:4154996,flank:7646127,line:14017988,fin:6784652},Cod:{depth:.131,eye:.023,fork:.085,dorsal:3,back:7888199,flank:11769453,line:16772543,fin:12161894},Toothfish:{depth:.127,eye:.028,fork:.08,dorsal:2,back:3618891,flank:7828615,line:11775405,fin:6250356},Icefish:{depth:.109,eye:.033,fork:.1,dorsal:2,back:7042176,flank:11586258,line:13952984,fin:11122124}};function $p(e,t){const a=e&&_p[e];if(t||!a)return{...Ud(t),hinge:t?.13:.075,detail:0};const{depth:s,eye:o,fork:n,back:r,flank:i,line:c,fin:l,dorsal:u}=a,f=dn(),h=dn(),y=dn(),v=dn(),k=.036+.34*s,p=e==="Tuna"||e==="Mackerel",w=e==="Icefish"||e==="Toothfish";f.profile([[-.39,0,s*.18,k*.23],[-.26,0,s*.44,k*.48],[-.12,.003,s*.76,k*.78],[.049,.004,s,k],[.17,.003,s,k],[.28,0,s*.84,k*.83],[.364,-.009,s*(w?.43:.56),k*.55],[.436,w?.003:-.014,s*.11,k*.18]],(x,b)=>b>.73?r:b>.33?i:b>-.1&&x<.25?c:b<-.72?e==="Lanternfish"?7046563:16774110:12116459,12);for(const x of[-1,1])h.skin("y",[[0,-.045,0,.075,.016],[n*.44*x,-.111,0,n<.12?.096:.063,.012],[n*x,-.239,0,.017,.005]],(b,C)=>Math.abs(b)>=n?13757931:C<-.45?r:l,6);y.skin("z",[[0,.075,-.013,.057,.018],[.041,.023,-.028,.064,.016],[.105,p?-.151:-.09,-.074,.009,.006]],(x,b)=>b>.6?c:l,6);function M(x,b,C,A,F,P=f){P.skin("y",[[b,x,0,C,.011],[b+A,x-C*.55,0,C*.19,.003]],(R,D)=>D<0?F:l,5)}M(.065,s*.77,u>1?.083:.157,s*.75,r),u>1&&M(-.099,s*.58,.072,s*.53,r),u>2&&M(-.241,s*.38,.072,s*.43,r),M(-.132,-s*.53,.082,-s*.55,12771035);for(const x of[-1,1])v.eye(.277,.023,k*.78*x,o,x);if(p)for(let x=0;x<5;x++)for(const b of[-1,1])M(-.18-x*.035,b*s*(.54-x*.079),.017,b*.024,l,v);const g=y.geometry(),z=g.clone().scale(1,1,-1),m=z.getIndex().array;for(let x=0;x<m.length;x+=3)[m[x],m[x+1]]=[m[x+1],m[x]];const d=v.geometry(),S={body:Uu([f.geometry(),d]),tail:h.geometry(),fin:g,right:z};for(const x of Object.values(S))x.userData.fleetPart=!0;return{...S,hinge:k*.72,detail:d.index.count}}function Wp(e,t){const a=t==="Mackerel"?1:t==="Lanternfish"?2:t==="Cod"||t==="Arctic cod"?3:e.detail?4:0;function s(n,r,i,c){const l=new Ze(new Float32Array(n.attributes.position.count*3),3);for(let u=0;u<l.count;u++)l.setXYZ(u,r,i,c);return n.setAttribute("swimJoint",l),n}const o=Uu([s(e.tail,-.36,0,0),s(e.fin,0,e.hinge,0),s(e.right,0,-e.hinge,0),s(e.body,0,0,a)]);return e.detail&&(o.userData.distanceCount=o.index.count-e.detail),o}function Bp(e){const t=e.onBeforeCompile;e.customProgramCacheKey=()=>"swimming-wildlife-gouache",e.onBeforeCompile=(a,s)=>{t.call(e,a,s),a.vertexShader=a.vertexShader.replace("#include <common>",`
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
        #include <opaque_fragment>`)}}function Np(e,t,a,s,o,n){const r=new ut;for(const[f,h]of Object.entries(t.attributes))r.setAttribute(f,h);r.setIndex(t.index);const i=new Vu(new Float32Array(s*5),5).setUsage(ot);r.setAttribute("finAngles",new ts(i,3,0)),r.setAttribute("tailAngles",new ts(i,2,3));const c=new Ut(r,a,s);c.name=o,c.instanceMatrix.setUsage(ot),c.matrixAutoUpdate=!1;const l=new Io(new Z(0,-4,0),n?0:15);c.boundingSphere=l;const u={mesh:c,bounds:l,angles:i,school:n,longest:0,next:0,updated:NaN};if(n&&t.userData.distanceCount){const f=new Z,h=new At;c.onBeforeRender=(y,v,k)=>{const p=-f.copy(l.center).applyMatrix4(k.matrixWorldInverse).z-l.radius,w=.5*y.getDrawingBufferSize(h).y*k.projectionMatrix.elements[5];r.setDrawRange(0,p*8>u.longest*w?t.userData.distanceCount:1/0)}}return e.add(c),u}const Tc=32,Is=Math.PI*2;function ni(e,t,a){return e<=t||e>=a?0:Math.sin((e-t)/(a-t)*Math.PI)**2}function ii(e,t,a){return e<=t||e>=a?0:Math.PI/(a-t)*Math.sin((e-t)/(a-t)*Is)}function Nr(e,t,a){const s=Math.max(0,Math.min(1,(e-t)/(a-t)));return(a-t)*(s/2-Math.sin(Is*s)/(Is*2))}function kf(e){const t=e.schoolSize===void 0,a=Math.max(1,Math.min(48,Math.floor(e.schoolSize??10))),s=Math.max(0,Math.min(t?48:384,Math.floor(e.schoolCount))),o=Math.max(0,Math.min(t?8:16,Math.floor(e.solitaryCount)));return{schoolCount:s,solitaryCount:o,size:a,groups:Math.ceil(s/a)}}function Sf(e){const{schoolCount:t,solitaryCount:a,groups:s,size:o}=kf(e),n=e.schoolSize===void 0||!!e.rayLabel;return Array.from({length:t+a},(r,i)=>{const c=i<t,l=i-t,u=c?Math.floor(i/o):s+l,f=c?i%o:0;return{groupId:c?`fish-school-${u}`:`foraging-individual-${l}`,memberIndex:f,routeIndex:u,school:c,kind:!c&&n&&l%3===0?"ray":"fish",medium:"subsurface"}})}function qp(){return{time:NaN,clock:0,travel:0,headingRate:0,cosine:0,sine:0,x:0,z:0,dx:0,dz:0,spread:0,spreadRate:0,regroupRate:0,forageRate:0,turnRate:0,surgeRate:0,regroup:0,forage:0,turn:0,surge:0,phase:"cruise"}}function Op(e,t,a){const s=new qe(t.body,a);s.name="sea-life-body",e.add(s);const o=new Zt;o.name="sea-life-tail-joint",o.position.x=-.36;const n=new qe(t.tail,a);o.add(n);const r=new Zt,i=new Zt;r.name="sea-life-left-fin-joint",i.name="sea-life-right-fin-joint",r.position.z=t.hinge,i.position.z=-r.position.z,r.add(new qe(t.fin,a));const c=new qe(t.right,a);return i.add(c),e.add(o,r,i),s.matrixAutoUpdate=n.matrixAutoUpdate=r.children[0].matrixAutoUpdate=c.matrixAutoUpdate=!1,{tail:o,leftFin:r,rightFin:i}}function Up(e,t,a,s){return t?Sc("ray",s):a&&e.fishLength?e.fishLength*(.85+.3*s)*zo/os.fish[2]:!a&&e.solitaryLabel==="Icefish"?(.45+.2*s)*zo/os.solitary[2]:!a&&e.solitaryLabel==="Sea bass"?(.6+.25*s)*zo/os.solitary[2]:Sc(a?"fish":"solitary",s)}const Rc=[[.355,-.015,.033],[.68,.077,-.103],[1.45,-.17,.21],[3.78,.51,-.63],[7.2,-.29,-.26],[9.5,1.5,.88],[11.6,-2.3,-.73],[14.5,.83,1.2],[16.8,-3.3,.56],[18.1,3.21,-.19]];function Vp(e,t,a,s){const o=dt(t),n=[],r=new na({color:new Ie(a).lerp(new Ie(16777215),.81),vertexColors:!0});Vd(r),s&&Bp(r);const i=[],{groups:c,solitaryCount:l,schoolCount:u,size:f}=kf(e),h=e.schoolSize===void 0,y=e.light==="night"?1:e.light==="dawn"||e.light==="dusk"?.5:0,v=e.key==="polar-trench"||e.key==="pelagic-deep";for(let z=0;z<c+l;z++){const m=z<c,S=(z-c)/Math.max(1,l)*Is+.4,[x,b,C]=Rc[z%Rc.length],A=m?h?.55+o()*.16:.077+.024*z+o()*.024:.68+o()*.24,F=h?m?.139:.136:m?(.011+o()*.007)/A:.076,P=!h&&v&&z>=3?(1-y)*(e.fishLabel==="Lanternfish"?3.2:1.25):0,R=m?h?-2.1-z*.52:-2.5-x*.12+C-P:-2.8-o()*1.3-P;i.push({frame:qp(),anchorSlot:m&&z<3&&!h?z:-1,depthFloor:(e.seabedY??-12)+1.1,x:m?h?z%2===0?-4.2:4.2:9.5-.671*x+.741*b:Math.cos(S)*10,y:Math.max((e.seabedY??-12)+1.1,R),z:m?h?(Math.floor(z/2)-.5)*7:10.5-.741*x-.671*b:Math.sin(S)*10,radius:A,eccentricity:h?.58+o()*.2:(z<2?.86:.67)+o()*.12,speed:F,clockOffset:o()*Tc,headingOffset:o()*Is,dive:h?.32:m?.019+A*.061:.103,waveHeight:h||!m?.012:.004,scullHeight:h||!m?.003:.0011})}const k=Sf(e),p=new Map,w=new Map,M=new Map,g=k.reduce((z,m)=>z+ +(m.kind==="ray"),0);for(const{kind:z,school:m,memberIndex:d,routeIndex:S,groupId:x}of k){const b=i[S],C=z==="ray",A=Up(e,C,m,o()),F=new Zt;F.name=C?"environmental-sea-ray":"environmental-school-fish",F.scale.setScalar(A);const P=C?e.rayLabel:m?e.fishLabel:e.solitaryLabel,R=P||z,D=p.get(R)??$p(P,C);p.set(R,D);let T;if(s){const oe=m?x:z;let ee=M.get(oe);if(!ee){const ce=w.get(R)??Wp(D,P);w.set(R,ce);const L=m?Math.min(f,u-S*f):C?g:l-g;ee=Np(s,ce,r,L,oe,m),M.set(oe,ee)}T={draw:ee,index:ee.next++}}else T=Op(F,D,r);const E=S%3,j=h?3:E===1?4:6,_=Math.floor(d/j),N=d%j-(j-1)/2,O=_/Math.max(1,Math.ceil(f/j)-1),$=E===0?.54+.6*Math.sin(O*Math.PI):E===1?.89:.65+.68*O,W=(e.fishLength??.27)*zo,V=((Math.ceil(f/j)-1)*.5-_)*2.87-(E===1?Math.abs(N):0)-(h?0:o()*.71),G=h?0:(N+_%2*.38+(o()-.5)*.29)*2.5*$,Y=h?0:(o()-.5)*(E===1?3:5)+.73*Math.sin(_),ie={route:b,rig:T,row:_,offsetX:m?h?-_*.021:V*W:0,offsetZ:m?h?N*.015:G*W:0,offsetY:m&&!h?Y*W:0,phase:o()*Is,lastTime:NaN,lastGreeting:NaN};if("draw"in T&&m){T.draw.longest=Math.max(T.draw.longest,A*os.fish[2]);const oe=T.draw.bounds;oe.radius=Math.max(oe.radius,Math.hypot(ie.offsetX,ie.offsetZ)+Math.abs(ie.offsetY)+.065)}F.userData.seaLife=ie,F.userData.wildlifeTime=r.userData.wildlifeTime,F.userData.environmentalWildlife=!0,F.userData.groupId=x,F.userData.memberId=`${x}-${d}`,F.userData.memberIndex=d,F.userData.kind=z,F.userData.species=P,F.userData.medium="subsurface",F.userData.reactionStartedAt=Number.NEGATIVE_INFINITY,F.userData.schoolMember=m,F.userData.baseX=b.x,F.userData.baseY=b.y,F.userData.baseZ=b.z,F.userData.radius=b.radius+Math.hypot(ie.offsetX,ie.offsetZ),n.push(F)}return n.length===0&&r.dispose(),t0(n,0,!0),n}function Yp(e,t,a){const s=a.x-t.x,o=a.y-t.y,n=a.z-t.z,r=Math.hypot(s,n),i=Math.hypot(r,o);if(!e.length||!(r>1e-5)||!Number.isFinite(i))return;const c=-n/r,l=s/r,u=be.clamp(i/9,.77,1.48),f=e[0].userData,h=f.motionState==="active-pose-frozen",y=f.seaLife.lastTime;let v=!1;for(const k of e){const p=k.userData.seaLife,{route:w,rig:M}=p;if(w.anchorSlot<0)continue;const[g,z,m]=Rc[w.anchorSlot],d=z*u;w.x=t.x+s*g/i+c*d,w.z=t.z+n*g/i+l*d,w.y=be.clamp(t.y+o*g/i+m,w.depthFloor,-1.26),w.frame.time=NaN,k.userData.baseX=w.x,k.userData.baseY=w.y,k.userData.baseZ=w.z,p.lastTime=NaN,"draw"in M&&(M.draw.updated=NaN),v=!0}if(v){for(const k of e)k.userData.seaLife.route.anchorSlot=-1;t0(e,y,h)}}function Gp(e,t,a){const s=e.frame;if(s.time===t)return s;const o=t+e.clockOffset,n=o%Tc,r=Math.floor(o/Tc),i=ni(n,19,25),c=ni(n,25,32),l=ni(n,14,19),u=ni(n,1,13),f=a?1.38:2.44,h=o*f,y=ii(n,1,13),v=u*Math.sin(h)*(.48/f),k=.48*(u*Math.cos(h)+y*Math.sin(h)/f),p=r*35.7+n+2.1*Nr(n,14,19)+.3*Nr(n,19,25)-.7*Nr(n,25,32)+v,w=e.headingOffset+e.speed*p,M=-Math.sin(w),g=Math.cos(w)*e.eccentricity,z=1/Math.sqrt(M*M+g*g),m=M*z,d=-g*z,S=1-i*.4,x=ii(n,19,25),b=e.speed*(1+2.1*l+.3*i-.7*c+k),C=-e.eccentricity*b/(M*M+g*g);return s.time=t,s.clock=o,s.travel=p,s.headingRate=C,s.cosine=m,s.sine=d,s.x=e.x+Math.cos(w)*e.radius,s.z=e.z+Math.sin(w)*e.radius*e.eccentricity,s.dx=M*e.radius*b,s.dz=g*e.radius*b,s.spread=S,s.spreadRate=-.4*x,s.regroupRate=x,s.forageRate=ii(n,25,32),s.turnRate=ii(n,14,19),s.surgeRate=y,s.regroup=i,s.forage=c,s.turn=l,s.surge=u,s.phase=n<14?"cruise":n<19?"turn":n<25?"regroup":"forage",s}function t0(e,t,a){const s=a||!Number.isFinite(t)?0:Math.max(0,t);for(let o=0;o<e.length;o++){const n=e[o],r=n.userData.seaLife,{route:i,rig:c}=r,l=(t-n.userData.reactionStartedAt)/1.8,u=l>=0&&l<=1?a?1:Math.sin(l*Math.PI):0;if(n.userData.motionState=a?"active-pose-frozen":"coordinated-route-active",r.lastTime===s&&r.lastGreeting===u)continue;const f=n.userData.kind==="ray";n.userData.wildlifeTime.value=s;const h=Gp(i,s,f),{clock:y,travel:v,headingRate:k,cosine:p,sine:w,spread:M,spreadRate:g,turn:z,regroup:m,forage:d,surge:S}=h,x=p*r.offsetX+w*r.offsetZ*M,b=-w*r.offsetX+p*r.offsetZ*M,C=h.dx+k*b+w*r.offsetZ*g,A=h.dz-k*x+p*r.offsetZ*g,F=y*1.44-r.row*.78,P=s*1.64+r.phase,R=f?.031:i.waveHeight,D=f?.011:i.scullHeight,T=R*S*Math.sin(F)+.48*r.offsetZ*z,E=D*(1.2-m-d);n.position.set(h.x+x,i.y-d*i.dive+r.offsetY*M+Math.sin(P)*E+T,h.z+b);const j=-i.dive*h.forageRate+r.offsetY*g+1.64*Math.cos(P)*E-D*(h.regroupRate+h.forageRate)*Math.sin(P)+R*(h.surgeRate*Math.sin(F)+1.44*S*Math.cos(F))+.48*r.offsetZ*h.turnRate,_=Math.atan2(j,Math.sqrt(C*C+A*A)),N=s*(f?1.31:5.18)+v*(f?1.04:3.1)+r.phase+.47*Math.sin(P),O=Math.sin(N),$=Math.sin(N-.93),W=$*(f?.23:.51+.18*z+.16*Math.cos(P)),V=f?$*.15:.028*O,G=.094*Math.cos(P),Y=O*(f?.63:.27)+u*.26,ie=$*(f?.28:.14),oe=u*.52+Math.atan(k*.56)+(f?.31:.12)*Math.sin(P)+.05*$;if(n.rotation.set(oe,Math.atan2(-A,C),_,"YZX"),n.userData.behaviorPhase=h.phase,"draw"in c){const{draw:ee,index:ce}=c;n.updateMatrix(),ee.mesh.setMatrixAt(ce,n.matrix);const L=ee.angles.array,B=ce*5;L[B]=Y,L[B+1]=G,L[B+2]=ie,L[B+3]=W,L[B+4]=V,(ee.updated!==s||r.lastTime===s)&&(ee.updated=s,ee.angles.needsUpdate=!0,ee.mesh.instanceMatrix.needsUpdate=!0,ee.school&&ee.bounds.center.set(h.x,i.y-d*i.dive,h.z))}else c.tail.rotation.set(0,W,V),c.leftFin.rotation.set(Y+G,0,ie),c.rightFin.rotation.set(-Y+G,0,ie);r.lastTime=s,r.lastGreeting=u}}const ro=56,Zo=32,Za=32,Lc=32,An=new Float32Array(Lc**3);let Ya=2246822507;for(let e=0;e<An.length;e++)Ya^=Ya<<13,Ya^=Ya>>>17,Ya^=Ya<<5,An[e]=(Ya>>>0)/4294967296;function ri(e,t,a){const s=Math.floor(e),o=Math.floor(t),n=Math.floor(a),r=h=>h*h*(3-2*h),i=r(e-s),c=r(t-o),l=r(a-n),u=(h,y)=>{const v=((n+y&31)*Lc+(o+h&31))*Lc,k=An[v+(s&31)];return k+(An[v+(s+1&31)]-k)*i};return(u(0,0)*(1-c)+u(1,0)*c)*(1-l)+(u(0,1)*(1-c)+u(1,1)*c)*l}const ci=e=>Math.max(0,Math.min(1,e)),nn=new Map;function Hp(e,t,a){const s=[t,e.shapeSeed,...a.toArray().map(w=>w.toFixed(4))].join("/"),o=nn.get(s);if(o)return o;const n=e.shapeSeed%104729/104729*Math.PI*2,r=n*2.14,i=t==="stratus"||t==="nimbostratus",c=t==="cumulonimbus",l=Math.sin(n)<0?-1:1,u=w=>An[e.shapeSeed+Math.imul(w,2731)&32767],f=Array.from({length:8+Math.floor(u(1)*7)},(w,M)=>{const g=M*6+13,z=M===0?-.13+.25*Math.sin(n):u(g)*1.56-.78,m=Math.max(.16,1-Math.abs(z+.16)*.89);return{u:z,z:M===0?-.08:u(g+1)*1.09-.53,radius:M===0?.31:.12+u(g+2)*.24,spread:M===0?.44:.22+.35*u(g+3),height:(M===0?.8:.21+u(g+4)*.71)*m*(c?1.29:i?.39:1)}}),h=(c?.96:.75)*(.73+.27*u(9)),y=new Float32Array(ro*Zo*Za);for(let w=1;w<Za-1;w++){const M=2*(w+.5)/Za-1;for(let g=1;g<ro-1;g++){const z=2*(g+.5)/ro-1,m=z*l,d=M-.09*Math.sin(m*4+n),S=1-(z/.97)**2-(d/.88)**2;if(S<-.22)continue;const x=Math.sqrt(Math.max(0,S)),b=ci((m+.38)*1.06),C=-.207-x*.055+b*.045+.027*Math.sin(m*5+d*2-n),A=ri(m*4.6+r,r*.47,d*3.9);let F=-.063+.116*x+.19*(A-.5),P=0;for(const R of f){const D=1-((m-R.u)/R.radius)**2-((d-R.z)/R.spread)**2;D<=0||(P=Math.max(P,R.height*Math.sqrt(D)))}F+=P*h;for(let R=1;R<Zo-1;R++){const D=2*(R+.5)/Zo-1,T=1-(z*z+D*D+M*M);if(T<=.055||D>F+.32||D<C-.19)continue;const E=ri(m*4.7+r,D*3.1+r*.4,M*3.5),j=ri(m*12.4-r,D*8.1,M*8.7+r),_=ri(m*24.6,D*13.5+r,M*15.4),N=(E-.49)*.3+(j-.5)*.195+(_-.5)*.121,O=Math.min((F+N-D)*3.6,(D-C+N*.62)*4.4,S*.91+N+.7*(A-.59),(T-.055)*2.7),$=ci(.68+P*1.36+(A-.5)*1.13);y[(w*Zo+R)*ro+g]=ci(O*(2.6+E*.8))*$*(.87+.13*j)}}}const v=new Uint8Array(y.length*4),k=ro*Zo,p=[.068,.165,.33,.62].map(w=>{const M=Math.round(a.x*ro*.5*w),g=Math.round(a.y*Zo*.5*w),z=Math.round(a.z*Za*.5*w);return{x:M,y:g,z,offset:M+g*ro+z*k}});for(let w=0;w<y.length;w++){if(y[w]===0)continue;const M=w%ro,g=Math.floor(w/ro)%Zo,z=Math.floor(w/k);let m=0;for(let F=0;F<p.length;F++){const P=p[F];if(M+P.x<0||M+P.x>=ro||g+P.y<0||g+P.y>=Zo||z+P.z<0||z+P.z>=Za)break;m+=y[w+P.offset]*(.56+F*.22)}const d=(y[w-1]-y[w+1])*ro,S=(y[w-ro]-y[w+ro])*Zo,x=(y[w-k]-y[w+k])*Za,b=Math.max(.7,Math.hypot(d,S,x)),C=ci((d*a.x+S*a.y+x*a.z)/b),A=y[w]*255;v[w*4]=Math.round(A),v[w*4+1]=Math.round(A*Math.exp(-m*1.25)),v[w*4+2]=Math.round(A*C),v[w*4+3]=Math.round(A*(.5+.5*S/b))}return nn.size>=20&&nn.delete(nn.keys().next().value),nn.set(s,v),v}function Xp(e,t,a=new Z(-.45,.78,.43).normalize()){const s=new Yu(Hp(e,t,a),ro,Zo,Za);return s.format=Gc,s.minFilter=ya,s.magFilter=ya,s.unpackAlignment=1,s.needsUpdate=!0,s}const So=128,Cs=28,li=So*So;let Hl;function Kp(){const e=new Float32Array(li*Cs),t=new Uint8Array(e.length*2);let a=1257607707;const s=()=>(a^=a<<13,a^=a>>>17,a^=a<<5,(a>>>0)/4294967296),o=i=>i*i*(3-2*i),n=i=>Math.max(0,Math.min(1,i)),r=(i,c,l)=>{const u=i*i,f=new Float32Array(u*(c+1));for(let p=0;p<f.length;p++)f[p]=(s()*2-1)*l;const h=new Int32Array(So),y=new Int32Array(So),v=new Float32Array(So);for(let p=0;p<So;++p){const w=(p+.5)*i/So;h[p]=Math.floor(w),y[p]=(h[p]+1)%i,v[p]=o(w-h[p])}const k=new Float32Array(i);for(let p=0;p<Cs;++p){const w=(p+.5)*c/Cs,M=Math.floor(w)*u,g=o(w-Math.floor(w));for(let z=0;z<So;z++){const m=M+h[z]*i,d=M+y[z]*i;for(let x=0;x<i;++x){const b=f[m+x]+v[z]*(f[d+x]-f[m+x]),C=f[m+x+u]+v[z]*(f[d+x+u]-f[m+x+u]);k[x]=b+g*(C-b)}const S=p*li+z*So;for(let x=0;x<So;x++){const b=k[h[x]];e[S+x]+=b+v[x]*(k[y[x]]-b)}}}};r(5,1,.265),r(9,1,.192),r(17,3,.14),r(38,6,.092),r(73,12,.055),r(111,21,.031);for(let i=0;i<li;++i){let c=1;for(let l=Cs-1;l>=0;--l){const u=(l+.5)/Cs,f=.42*u**2+.4*u**7,h=.59*(1-u)**18,y=i+l*li,v=.52+e[y]-f-h;t[2*y]=Math.round(n(v)*255),t[2*y+1]=Math.round(c*255),c*=1-.22*n((v-.5)*5)}}return t}function Zp(){Hl??=Kp();const e=new Yu(Hl,So,So,Cs);return e.format=pd,e.minFilter=e.magFilter=ya,e.wrapS=e.wrapT=Ws,e.unpackAlignment=1,e.needsUpdate=!0,e}const Qp=`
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
`,xt=256;let qr;function Jp(){if(!qr){const t=new Uint8Array(xt*xt*4),a=new Float32Array(xt*xt),s=new Float32Array(xt*xt);let o=704062937;for(let i=0;i<s.length;i++)o^=o<<13,o^=o>>>17,o^=o<<5,s[i]=(o>>>0)/4294967295;const n=(i,c,l,u)=>{const f=i*l/xt,h=c*l/xt,y=Math.floor(f),v=Math.floor(h),k=(y+1)%l,p=(v+1)%l,w=be.smoothstep(f-y,0,1),M=be.smoothstep(h-v,0,1),g=be.lerp(s[u+y+v*l],s[u+k+v*l],w),z=be.lerp(s[u+y+p*l],s[u+k+p*l],w);return be.lerp(g,z,M)};for(let i=0;i<xt;i++)for(let c=0;c<xt;c++){const l=i*xt+c,u=n(c,i,6,0),f=n(c,i,13,64)*.52+n(c,i,29,256)*.27+n(c,i,57,1100)*.14+n(c,i,123,4400)*.07;a[l]=.51*u+.49*f,t[l*4]=Math.round(a[l]*255),t[l*4+3]=Math.round(n(c,i,5,20100)*255)}const r=i=>Math.round(255*be.clamp(.5+3.6*i,0,1));for(let i=0;i<xt;i++)for(let c=0;c<xt;c++){const l=i*xt+c;t[l*4+1]=r(a[i*xt+(c+xt-2)%xt]-a[i*xt+(c+2)%xt]),t[l*4+2]=r(a[(i+xt-2)%xt*xt+c]-a[(i+2)%xt*xt+c])}qr=t}const e=new qi(qr,xt,xt);return e.magFilter=ya,e.minFilter=Bu,e.generateMipmaps=!0,e.wrapS=e.wrapT=Ws,e.needsUpdate=!0,e}function em(e,t,a,s,o){const n=e.clouds.regime,r={clear:0,cumulus:.31,altocumulus:.35,stratocumulus:.63,stratus:.84,nimbostratus:.92,cumulonimbus:.97}[n];if(!r)return null;const i=Jp(),c=Zp(),l={value:0},u=new ht({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Os,uniforms:{uDeck:{value:c},uSheet:{value:i},uTime:l,uSun:{value:t},uLit:{value:a},uShade:{value:s},uRim:{value:o},uOffset:{value:new At(e.seed%1031/1031,e.seed%907/907)},uDrift:{value:new At(e.clouds.driftX,e.clouds.driftZ)},uCover:{value:r},uMist:{value:be.smoothstep(e.fog.horizonDensity,.008,.056)}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        vec3 viewRay = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * vec4(viewRay, 1.0);
      }
    `,fragmentShader:Qp});u.addEventListener("dispose",()=>{i.dispose(),c.dispose()});const f=new Gu(208,48,16,0,Math.PI*2,0,Math.PI*.5),h=new qe(f,u);return h.name="maritime-high-cloud-deck",h.frustumCulled=!1,h.renderOrder=-13,{mesh:h,time:l,sheetMap:i}}function tm(e,t){const a=new ht({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Os,uniforms:{uHaze:{value:e},uWidth:{value:.085+2.2*t}},vertexShader:`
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
    `}),s=new qe(new Gu(180,48,10,0,Math.PI*2,1.31,.91),a);return s.name="maritime-horizon-haze",s.frustumCulled=!1,s.renderOrder=-19,s}const om={groups:15},ks=Math.PI*2,am=be.clamp;function sm(e,t,a,s){const o=dt(e),n=[],r=[],i=[],c=Number.isFinite(t)?am(Math.floor(t),0,om.groups):0;function l(w,M,g,z,m,d){const S=n.length/3;return n.push(w,M,g),r.push(z,m,d),S}function u(w,M,g){for(let z=0;z<g;z++){const m=(z+1)%g;i.push(w+z,M+z,w+m,w+m,M+z,M+m)}}function f(w,M,g,z,m){const d=Math.cos(g),S=Math.sin(g),x=z*(.3+.09*o()),b=-.21+o()*.23,C=o()*ks,A=43,F=15;let P=-1;for(let R=0;R<=A;R++){let D=function(ee,ce,L,B){const X=T*z+ce*.23*Math.sin(C+T*3.4),ue=G*ee;l(w+X*d-ue*S,_+(W-_)*ce,M+X*S+ue*d,L,B,Y)};const T=2*R/A-1,E=(T-b)/.33,j=Math.sqrt(Math.max(0,1-E*E)),_=j>0?m*(.5*j+.038*Math.sin(E*8+C)):-.91,N=Math.max(0,1-Math.abs(T-.44)*1.85),O=.15*Math.max(0,Math.sin(T*22+C))**9,$=.74-.51*T*T+.45*N+.13*Math.sin(T*8+C)-O,W=Math.max(_+.17*m,m*($+.095*o())),V=.71+.24*Math.sin(T*4+C)+.17*o(),G=x*(.95-.58*T*T),Y=o(),ie=n.length/3,oe=1-.59*Math.sqrt(j);if(D(V*.95,0,0,oe*.5),D(V*1.16,.15,.05,oe*.76),D(V*.91,.26,0,oe*.7),D(V,.46+.11*Y,.08*Y,.84),D(V*(.86+.15*Y),.64+.11*Y,.13+.28*Y,.93),D(V*.69,.81+.086*Y,.96,1),D(.14,1,1,1),D(-.27,.86+.13*o(),1,1),D(-.62,.78,.9,.84),D(-.79,.73,.19,.73),D(-.82,.36,.01,.71),D(-.92,.18,.09,.55),D(-.76,0,0,oe*.4),D(-.34,.04,0,.1),D(.31,.02,0,.17),P>=0&&u(P,ie,F),R===0||R===A){const ee=l(w+T*z*d,(_+W)*.5,M+T*z*S,.15,.78,Y);for(let ce=0;ce<F;ce++){const L=ie+ce,B=ie+(ce+1)%F;R===A?i.push(ee,B,L):i.push(ee,L,B)}}P=ie}}function h(w,M,g,z,m){const d=o()*ks,S=o()*ks,x=g*(.43+.37*o()),b=m?36:g>1?12:7,C=m?8:5,A=o()*ks,F=o()<.44,P=n.length/3,R=Array.from({length:b},(j,_)=>{const N=_/b*ks,O=.83+.15*o()+.095*Math.sin(N*3+d)+.049*Math.cos(N*5-d),$=g*O*Math.cos(N),W=-x*O*Math.sin(N),V=Math.max(0,Math.cos(N-A)),G=m&&!F?.34+.52*V+.087*Math.sin(N*6+d)+.15*o():.77+.1*Math.sin(N+d)+.09*o();return{dx:$*Math.cos(S)+W*Math.sin(S),dz:W*Math.cos(S)-$*Math.sin(S),top:z*G,wall:.76+o()*.18,ridge:o()}});for(let j=0;j<C;j++){const _=m?j:[0,1,4,5,7][j];for(const N of R){const O=N.top,$=[1.06,1,.92,.98,N.wall,N.wall*.89,.54,.24][_],W=[-.89,O*.13,O*.25,O*.41,O*.84,O,O*(.87+.24*N.ridge),O*.23+.77*z][_],V=[0,0,.05,.16,.14,.92,1,1][_],G=[.15,.71,.63,.87,.83,.96,.92,1][_];l(w+N.dx*$,W,M+N.dz*$,V,G,N.ridge)}j&&u(P+j*b,P+(j-1)*b,b)}const D=l(w,z,M,1,1,.73),T=P+(C-1)*b,E=l(w,-.93,M,0,.12,.15);for(let j=0;j<b;j++){const _=(j+1)%b;i.push(T+j,T+_,D,P+_,P+j,E)}}for(let w=0;w<c;w++){const M=-1.13+ks*w/c+(o()-.5)*.089,g=w%3===0||w===2,z=w===0?41:(g?44:29)+14*o(),m=Math.sin(M)*z,d=-Math.cos(M)*z,S=g?5.4+o()*2.4:1.3+2.05*o();w===0?f(m,d,M+.04,7.4,5.72):h(m,d,S,g?2.2+o()*3.5:.23+o()*.42,g);const x=g?7:3;for(let b=0;b<x;b++){const C=S*(1.1+1.02*o()),A=M+b*2.4+o()*.73,F=S*(.035+.17*o());h(m+Math.cos(A)*C,d+Math.sin(A)*C,F,Math.min(.41,F*(.46+.25*o())),!1)}}const y=new ut;y.setAttribute("position",new Ze(n,3)),y.setAttribute("aSurface",new Ze(r,3)),y.setIndex(i);const v=a.clone();v.y=Math.max(.33,v.y),v.normalize();const k=new ht({uniforms:Us.merge([Vs.fog,{uLight:{value:v},uNight:{value:s?1:0},uWhite:{value:new Ie(s?11458548:16252927)},uBlue:{value:new Ie(s?1322849:1331846)},uGreen:{value:new Ie(s?695483:4183533)}}]),vertexShader:`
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
      }`,fog:!0,side:Bt,toneMapped:!1}),p=new qe(y,k);return p.name="glacial-slabs-and-fragments",p}function Or(e,t,a,s,o,n,r,i,c=0){const l=t.dot(a);return l<=0||t.lengthSq()-l*l>(n*Math.max(1,c)+o*r+l*i)**2?(e.set(0,0,0,0),!1):(t.applyQuaternion(s).divideScalar(o),e.set(t.x,t.y,t.z,n/o),!0)}function nm(e,t,a){const{views:s,frame:o,plan:n,worlds:r}=e,i=new Z,c=new ga,l=new vt,u=new Z,f=new Z,h=new Z,y=new Z(0,-n.observer.body.radius,0),v=new Z,k=new Z,p=new Z,w=new Z,M=t.map((z,m)=>{const d=z.getObjectByName("mineral-globe"),S=m?n.moons[m-1]:void 0,x=S?.body??n.primary,b=s[m].direction.clone().multiplyScalar(s[m].distance),C=z.children.map(A=>({mesh:A,pass:A.renderOrder}));return{body:z,mask:a[m],orbit:S,physical:x,centre:b,parts:C,direction:s[m].direction.clone(),range:s[m].distance,inverse:z.quaternion.clone().invert(),uniforms:d.material.uniforms}});for(let z=1;z<M.length;z++)M[z].uniforms.externalProfile.value=M[0].uniforms.ringProfile.value;function g(z){o.starVector(k,z),Di(v,o,n.navigator,z);const m=(o.epoch+z)*n.observer.rate%(2*Math.PI);for(let d=0;d<M.length;d++){const S=M[d],x=r[d],{body:b,mask:C,centre:A,direction:F,uniforms:P}=S;S.orbit&&(Di(A,o,S.orbit,z),S.range=A.length(),F.copy(A).divideScalar(S.range)),Wh(w,o,x.inclination??0,x.node??0,z),u.crossVectors(F,w),u.lengthSq()<1e-14&&u.copy(o.x).projectOnPlane(w),u.normalize(),f.crossVectors(u,w),c.setFromUnitVectors(w,o.y),h.copy(u).applyQuaternion(c);const R=Math.atan2(-h.dot(o.z),h.dot(o.x));P.framePhase.value.set(R,m+R),b.position.copy(F).multiplyScalar(250),b.quaternion.setFromRotationMatrix(l.makeBasis(u,w,f)),b.scale.setScalar(250*S.physical.radius/S.range),S.inverse.copy(b.quaternion).invert(),P.observer.value.copy(b.position).negate().applyQuaternion(S.inverse).divideScalar(b.scale.x),C&&(C.position.copy(b.position),C.quaternion.copy(b.quaternion),C.scale.copy(b.scale))}for(let d=0;d<M.length;d++){const S=M[d],x=S.uniforms,b=Math.max(1.134,S.physical.ringOuter),C=S.physical.radius;p.subVectors(k,S.centre);const A=p.length();p.divideScalar(A);const F=n.starRadius/Math.sqrt(A*A-n.starRadius**2);x.stellarSlope.value=F,x.irradiance.value.copy(r[d].beam).multiplyScalar((n.starDistance/A)**2),x.sunward.value.copy(p).applyQuaternion(S.inverse),Or(x.oceanShade.value,i.subVectors(y,S.centre),p,S.inverse,C,n.observer.body.radius,b,F),Or(x.lunarShade.value,i.subVectors(v,S.centre),p,S.inverse,C,n.navigator.body.radius,b,F),x.beltPole.value.w=0;let P=0,R=0;for(let D=0;D<M.length;D++){if(d===D)continue;const T=M[D];(T.range<S.range||T.range===S.range&&D<d)&&P++;const E=R++===0?x.eclipseA:x.eclipseB,j=T.physical.ringOuter;Or(E.value,i.subVectors(T.centre,S.centre),p,S.inverse,C,T.physical.radius,b,F,j)&&j&&(w.set(0,1,0).applyQuaternion(T.body.quaternion).applyQuaternion(S.inverse),x.beltPole.value.set(w.x,w.y,w.z,j))}for(let D=0;D<S.parts.length;D++){const T=S.parts[D];T.mesh.renderOrder=T.pass-P*.045}}}return g(0),g}const Ja=14,o0=`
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
`,im=`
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
`,rm=o0+`
  flat varying vec3 facet;
  flat varying vec2 spinPhase;
  flat varying vec2 windPhase;
  uniform float surfaceKind;
  uniform bool hasBelt;
  uniform mat4 plates;
  uniform vec4 geology,winds,stormA,stormB;
  uniform vec3 lowColor,highColor,mineral;
  uniform vec4 impacts[${Ja}];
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
        for(int i=0;i<${Ja};i++){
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
`,cm=`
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
`,lm=o0+`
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
`;function Xl(e,t,a,s,o,n){const r=[],i=[],c=[],l=Math.cos(t),u=Math.sin(t);function f(y,v){const k=r.length/3,p=1/a,w=Math.sqrt(1-p*p);for(let M=0;M<=v;M++){const g=Math.PI*((e?0:1)+(y?2:1)*M/v),z=Math.cos(g),m=Math.sin(g);for(const d of y?[.967,1.134]:[1.17,o])y?r.push(d*w*z,l*d*w*m+u*p,-u*d*w*m+l*p):r.push(d*z,0,-d*m),i.push(d,Number(y));if(M<v){const d=k+M*2;c.push(d,d+1,d+2,d+2,d+1,d+3)}}}s&&f(!1,84),e&&!n&&f(!0,96);const h=new ut;return h.setAttribute("position",new Ze(r,3)),h.setAttribute("uv",new Ze(i,2)),h.setIndex(c),h}const um={agate:0,ocean:1,caldera:2,frost:3,ochre:4,jet:5,basalt:6},fm=new Float32Array(Ja*4);function hm(e){const t=dt(st(e,"impacts")),a=new Float32Array(Ja*4),s=t()*Math.PI*2;for(let o=0;o<Ja;o++){const n=(o*5+2)%Ja,r=2*(n+.25+.5*t())/Ja-1,i=Math.sqrt(1-r*r),c=s+n*2.39996323+.83*(t()-.5),l=.077+.099*t()+(o<3?.19:0);a[4*o]=i*Math.cos(c),a[4*o+1]=r,a[4*o+2]=i*Math.sin(c),a[4*o+3]=1/l}return a}let ui;function zf(){return ui||(ui=new Ea(1,8),ui.computeVertexNormals()),new ut().copy(ui)}function dm(e,t,a,s,o,n,r=!1,i,c=zf()){const l=dt(st(s,"agate")),u=i?.ringed??!0,f=i?.terrain==="basalt",h=u?be.clamp(i?.ringOuter??1.94,1.5,1.94):1.94,y=250*Math.sin(i?.angularRadius??be.degToRad(7.4+2.1*l())),v=i?.axialTilt??.19+.36*l(),k=i?.roll??(l()<.5?-1:1)*(.12+.81*l()),p=e.clone().normalize();p.lengthSq()||p.set(0,0,-1);const w=Math.abs(p.y)>.9999?new Z(0,0,1):new Z(0,1,0),M=new Zt;M.name=(i?.terrain??"agate")+"-world",M.position.copy(p).multiplyScalar(250),M.scale.setScalar(y),M.quaternion.setFromRotationMatrix(new vt().lookAt(new Z,p,w)),M.rotateZ(k),M.rotateX(v);const g=M.quaternion.clone().invert(),z=M.position.clone().negate().applyQuaternion(g).divideScalar(y),m=t.clone().normalize().applyQuaternion(g),d=1.49+.14*l(),S=new Rt(.77/(h-1.17),d,.007+.024*l(),d+(l()<.5?-.1:.1)),x=i?.profile??Bh(s,i?.terrain??"agate"),b=i?.epoch??0,C=i?.spinRate??.0037,A=i?.ringRate??.008,F={airBasis:{value:new Z(Math.cos(v),-Math.sin(v),1/Math.sqrt(1-1/z.lengthSq()))},framePhase:{value:new At},epochPhase:{value:new Z(b*C%(2*Math.PI),b*x.winds.y%(2*Math.PI),b*A)},oceanShade:{value:new Rt(0,0,0,0)},lunarShade:{value:new Rt(0,0,0,0)},beltPole:{value:new Rt(0,0,0,0)},externalProfile:{value:S},surfaceKind:{value:um[i?.terrain??"agate"]},hasBelt:{value:u},lowColor:{value:x.low},highColor:{value:x.high},mineral:{value:x.mineral},plates:{value:x.plates},geology:{value:x.geology},climate:{value:x.climate},winds:{value:x.winds},stormA:{value:x.stormA},stormB:{value:x.stormB},irradiance:{value:i?.beam?.clone()??new Ie(1,1,1)},stellarSlope:{value:.00465},eclipseA:{value:new Rt(0,0,0,0)},eclipseB:{value:new Rt(0,0,0,0)},ringProfile:{value:S},impacts:{value:f?hm(s):fm},spinRate:{value:C},ringRate:{value:A},observer:{value:z},sunward:{value:m},dye:{value:a.clone()},variation:{value:new Z(l(),l(),l())},visibility:{value:be.clamp(o,0,1)},bodyClock:n},P=(E,j)=>new ht({vertexShader:E,fragmentShader:j,uniforms:F,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Hc,blendSrc:md,blendDst:wc,blendSrcAlpha:Ds,blendDstAlpha:wc}),R=u||!f?P(cm,lm):null;R&&u&&(R.side=Bt);function D(E,j,_,N){const O=new qe(j,_);O.name=E,O.renderOrder=N,M.add(O)}const T=r?-1:0;return R&&D(u?"far-dust-and-atmosphere":"atmosphere",Xl(!0,v,z.length(),u,h,f),R,-28.86+T),D("mineral-globe",c,P(im,rm),-28.85+T),R&&u&&D("near-dust",Xl(!1,v,z.length(),!0,h,f),R,-28.84+T),M}function pm(e,t,a,s,o){const n=zf();return e.map(r=>dm(r.direction,t,r.dye,r.seed,a,s,o,r,n))}function mm(e){const t=new Zt;t.name=e.name+"-eclipse",t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale);const a={colorWrite:!1,depthWrite:!0,depthTest:!0,toneMapped:!1},s=`
    varying vec2 lane;
    void main(){
      lane=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w*.99996;
    }
  `,o=new ht({...a,vertexShader:s,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),n=e.getObjectByName("near-dust"),r=n?new ht({...a,vertexShader:s,alphaToCoverage:!0,side:Bt,uniforms:{ringProfile:n.material.uniforms.ringProfile},fragmentShader:o0+`
      varying vec2 lane;
      void main(){
        // Exclude the atmospheric annulus and the empty lanes. The
        // fractional cover of ice filters the rays through its fine gaps.
        if(lane.y>.5)discard;
        float opacity=dust(lane.x);
        if(opacity<.075)discard;
        gl_FragColor=vec4(1.,1.,1.,opacity);
      }
    `}):null;for(const i of e.children){if(!(i instanceof qe)||i.name==="atmosphere")continue;const c=i.name==="mineral-globe",l=new qe(i.geometry,c?o:r);l.name=i.name+"-eclipse",l.renderOrder=c?-28.4:-28.3,t.add(l)}return t}const rn=wn;function gm(e){const t=e.memory.buffer,a=e.fleet_capacity(),s=e.fleet_slots();return{slots:s,points:new Float64Array(t,e.fleet_buffer(0),a*4),candidates:new Uint16Array(t,e.fleet_buffer(1),a*s)}}let Ur;function vm(e){const t=e.length;if(!rn||t<=64||t>rn.fleet_capacity())return!1;Ur?.points.buffer!==rn.memory.buffer&&(Ur=gm(rn));const{points:a,candidates:s,slots:o}=Ur;for(let n=0;n<t;n++){const r=e[n],i=r.position;a[n*4]=i[0],a[n*4+1]=i[1],a[n*4+2]=i[2],a[n*4+3]=r.clearanceRadius}if(!rn.fleet_clearance(t))return!1;for(let n=0;n<t;n++){const r=e[n],i=r.position;let c=r.visualScale;for(let l=n*o;l<(n+1)*o;l++){const u=s[l]-1;if(u<0)break;const f=e[u],h=f.position,y=Math.hypot(i[0]-h[0],i[1]-h[1],i[2]-h[2]);c=Math.min(c,y/((r.clearanceRadius+f.clearanceRadius)*1.08))}r.visualScale=c}return!0}const ym=new Set(["air-independent-submarine","long-endurance-submarine"]),wm=new Set(["fleet-aviation-ship","short-deck-aviation-ship","expeditionary-aviation-dock","uncrewed-aviation-ship"]),xm=Math.PI*(3-Math.sqrt(5));function Kl(e){if(e===void 0)return 0;if(!Number.isInteger(e)||e<0||e>99)throw new RangeError("Formation counts must be whole numbers from 0 to 99.");return e}function cn(e,t,a,s,o){return{key:`${a}:${e}:${t}`,type:e,ordinal:t,domain:a,role:s,position:[0,0,0],heading:-.16,visualScale:1,clearanceRadius:o}}function Vr(e,t,a,s,o,n=!1){e.forEach((r,i)=>{const c=o+i*Math.PI*2/e.length;r.position=n&&e.length===1?[0,s,0]:[Math.cos(c)*t,s,Math.sin(c)*a]})}function Zl(e,t,a,s,o){e.forEach((n,r)=>{const i=Math.sqrt(t**2+(r+.5)/e.length*(a**2-t**2)),c=o+r*xm;n.position=[Math.cos(c)*i,s+Math.sin(c*2)*.28,Math.sin(c)*i*.78],n.heading=-.16+Math.sin(c)*.12})}function Fs(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function Ec(e){if(!e.length)return null;const t=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(const n of e)for(let r=0;r<3;r++)t[r]=Math.min(t[r],n.position[r]),a[r]=Math.max(a[r],n.position[r]);let s=a[1]-t[1]>a[0]-t[0]?1:0;a[2]-t[2]>a[s]-t[s]&&(s=2),e.sort((n,r)=>n.position[s]-r.position[s]);const o=Math.floor(e.length/2);return{member:e[o],axis:s,minimum:t,maximum:a,lower:Ec(e.slice(0,o)),upper:Ec(e.slice(o+1))}}function ji(e,t,a,s){if(!e)return s;const[o,n,r]=t.position;if(Math.hypot(Math.max(0,e.minimum[0]-o,o-e.maximum[0]),Math.max(0,e.minimum[1]-n,n-e.maximum[1]),Math.max(0,e.minimum[2]-r,r-e.maximum[2]))/a>s)return s;e.member!==t&&(s=Math.min(s,Fs(t.position,e.member.position)/a));const c=t.position[e.axis]-e.member.position[e.axis];return s=ji(c<=0?e.lower:e.upper,t,a,s),Math.abs(c)/a<=s&&(s=ji(c<=0?e.upper:e.lower,t,a,s)),s}function bm(e){if(e.length<=64){for(let s=0;s<e.length;s++)for(let o=s+1;o<e.length;o++){const n=Math.min(1,Fs(e[s].position,e[o].position)/((e[s].clearanceRadius+e[o].clearanceRadius)*1.08));e[s].visualScale=Math.min(e[s].visualScale,n),e[o].visualScale=Math.min(e[o].visualScale,n)}return}const t=new Map;for(const s of e){const o=t.get(s.clearanceRadius)??[];o.push(s),t.set(s.clearanceRadius,o)}const a=new Map([...t].map(([s,o])=>[s,Ec(o)]));for(const s of e){s.visualScale=ji(a.get(s.clearanceRadius),s,(s.clearanceRadius+s.clearanceRadius)*1.08,s.visualScale);for(const[o,n]of a)o!==s.clearanceRadius&&(s.visualScale=ji(n,s,(s.clearanceRadius+o)*1.08,s.visualScale))}}function Af(e,t,a="solo"){const s=[],o=[],n=[],r=[],i=[];for(const l of tf){const u=Kl(e[l.id]);for(let f=0;f<u;f++)ym.has(l.id)?n.push(cn(l.id,f,"subsurface","undersea-screen",1.3)):wm.has(l.id)?s.push(cn(l.id,f,"surface","aviation-core",2.6)):l.screenUnit?o.push(cn(l.id,f,"surface","surface-screen",1.7)):s.push(cn(l.id,f,"surface","support-core",1.7))}for(const l of kc){const u=Kl(t[l.id]),f=l.kind==="rotary"||l.kind==="uncrewed-vertical";for(let h=0;h<u;h++)(f?r:i).push(cn(l.id,h,"air",f?"rotary-support":"fixed-wing-screen",l.kind.startsWith("uncrewed")?.88:1.1))}Vr(s,3.5,3.2,.16,Math.PI*.82,!0),Vr(o,8.3,7.3,.16,Math.PI*.1),Vr(n,8.8,6.8,-4.25,Math.PI*.3),Zl(r,1.8,6.7,3.65,.6),Zl(i,3.2,9.2,6.45,1.4);const c=[...s,...o,...n,...r,...i];return a!=="solo"?Nh(c,a):(vm(c)||bm(c),c.forEach(l=>{l.clearanceRadius*=l.visualScale}),c)}const Ql=new WeakMap,Mm=Object.freeze([0,0,0]);function jc(e){const t=Ql.get(e);if(t&&t.position===e.position&&t.heading===e.heading&&t.visualScale===e.visualScale)return t;const a=Object.freeze({position:e.position,velocity:Mm,heading:e.heading,bank:0,pitch:0,visualScale:e.visualScale,speed:0,moving:!1,motionStrength:0});return Ql.set(e,a),a}function Yr(e,t,a){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*a}function fi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ln(e,t){return Math.max(-t,Math.min(t,e))}function Gr(e,t){const a=Math.cos(t),s=Math.sin(t);return[e[0]*a-e[2]*s,e[1],e[0]*s+e[2]*a]}function hi(e,t,a,s,o,n,r,i,c,l){const u=a-e,f=t*s,h=10*u-6*f,y=-15*u+8*f,v=6*u-3*f,k=64*o**3*(1-o)**3,p=192*o**2-768*o**3+960*o**4-384*o**5,w=384*o-2304*o**2+3840*o**3-1920*o**4;i[r]=e+f*o+h*o**3+y*o**4+v*o**5+k*n,c[r]=(f+3*h*o**2+4*y*o**3+5*v*o**4+p*n)/s,l[r]=(6*h*o+12*y*o**2+20*v*o**3+w*n)/s**2}function Ii(e){const t=Ni(),a=[0,0,0],s=e.target.drill?Oh():void 0;return(o,n,r=0)=>{const i=Pf(e,o,n,t,a,s);if(i!==t){for(let c=0;c<3;c++)t.position[c]=i.position[c],t.velocity[c]=i.velocity[c];t.heading=i.heading,t.bank=i.bank,t.pitch=i.pitch,t.visualScale=i.visualScale,t.speed=i.speed,t.moving=i.moving,t.motionStrength=i.motionStrength,t.advance=i.advance}return r&&(t.position[1]+=r),t}}function Ts(e,t,a=!1){return Pf(e,t,a)}function Pf(e,t,a,s,o,n){const{target:r,from:i,duration:c,startedAt:l,bend:u}=e;if(a||e.frozen)return jc(r);if(r.drill)return Uh(e,t,s,n);const f=r.role==="fixed-wing-screen",h=c>0&&t<l+c;if(!h&&!f)return jc(r);if(h&&t<=l)return i;const y=h?Math.max(0,Math.min(1,(t-l)/c)):1,v=e.localFrom??i,k=s??Ni(),{position:p,velocity:w}=k,M=o??[0,0,0];if(h)if(e.polar){const b=e.polar;hi(b.fromRadius,b.radialVelocity,b.toRadius,c,y,0,0,p,w,M),hi(v.position[1],v.velocity[1],r.position[1],c,y,u[1],1,p,w,M),hi(b.fromAngle,b.angularVelocity,b.toAngle,c,y,0,2,p,w,M);const C=p[0],A=w[0],F=w[2],P=Math.cos(p[2]),R=Math.sin(p[2]),D=M[0]-C*F**2,T=2*A*F+C*M[2];p[0]=C*P,p[2]=C*R,w[0]=A*P-C*R*F,w[2]=A*R+C*P*F,M[0]=D*P-T*R,M[2]=D*R+T*P}else for(let b=0;b<3;b++)hi(v.position[b],v.velocity[b],r.position[b],c,y,u[b],b,p,w,M);else for(let b=0;b<3;b++)p[b]=r.position[b],w[b]=M[b]=0;if(f){const b=Da,C=(t-(e.patrolOrigin??0))*b,A=Math.cos(C),F=Math.sin(C),P=p[0],R=p[2],D=M[0]-2*b*w[2]-b**2*P,T=M[2]+2*b*w[0]-b**2*R,E=w[0]-b*R,j=w[2]+b*P;M[0]=D*A-T*F,M[2]=D*F+T*A,w[0]=E*A-j*F,w[2]=E*F+j*A,p[0]=P*A-R*F,p[2]=P*F+R*A}const g=qs(r.type),z=Math.hypot(w[0],w[1],w[2]),m=Math.hypot(w[0],w[2]);let d,S=0,x=0;if(r.domain!=="air"){const b=w[0]+Math.cos(r.heading)*gl,C=w[2]-Math.sin(r.heading)*gl;d=g.propulsion==="azimuth-thruster"?r.heading:Math.atan2(-C,b),x=r.domain==="subsurface"?ln(Math.atan2(w[1],Math.hypot(b,C)),.12):0}else if(f){d=m>1e-6?Math.atan2(-w[2],w[0]):i.heading;const b=m>1e-6?(w[2]*M[0]-w[0]*M[2])/m**2:0;S=ln(-Math.atan2(m*b,1.8),g.maxBank),x=ln(Math.atan2(w[1],m),.22)}else{const b=m>1e-5?Math.atan2(-w[2],w[0]):i.heading;d=Yr(i.heading,b,fi(y/.3)),d=Yr(d,r.heading,fi((y-.65)/.35));const C=M[0]*Math.cos(d)-M[2]*Math.sin(d),A=M[0]*Math.sin(d)+M[2]*Math.cos(d);x=ln(-Math.atan2(C,5),.22),S=ln(Math.atan2(A,5),g.maxBank)}if(h){const b=fi(y/.12);d=Yr(i.heading,d,b),S=i.bank+(S-i.bank)*b,x=i.pitch+(x-i.pitch)*b}return k.heading=d,k.bank=S,k.pitch=x,k.visualScale=i.visualScale+(r.visualScale-i.visualScale)*fi(y),k.speed=z,k.moving=h||f,k.motionStrength=Math.min(1,z/g.relativeSpeed),s&&(k.advance=void 0),k}function km(e,t,a,s=!1){if(t[0]?.drill)return qh(e,t,a,s);e?.values().next().value?.target.drill&&(e=void 0);const o=new Map,n=[...e?.values()??[]].find(i=>i.target.role==="fixed-wing-screen"&&!i.frozen)?.patrolOrigin??a,r=t.flatMap(i=>{const c=e?.get(i.key);return c?[{target:i,sample:Ts(c,a,s)}]:[]});for(const i of t){const c=e?.get(i.key);if(c&&Fs(c.target.position,i.position)<1e-6&&Math.abs(c.target.heading-i.heading)<1e-6&&Math.abs(c.target.visualScale-i.visualScale)<1e-6&&!s&&!c.frozen){o.set(i.key,c);continue}let u=c&&!s?Ts(c,a):jc(i);if((!c||c.frozen)&&!s&&i.role==="fixed-wing-screen"&&(u=Ts({target:i,from:u,startedAt:a,duration:0,bend:[0,0,0],patrolOrigin:n},a)),!c&&e?.size&&!s){const x=u.position,b=A=>A.target.clearanceRadius/A.target.visualScale*A.sample.visualScale,C=A=>r.some(F=>F.target.domain===i.domain&&Fs(A,F.sample.position)<i.clearanceRadius+b(F)+.3);if(C(x)){const A=Math.atan2(x[2],x[0]),F=r.find(j=>j.target.domain===i.domain&&Fs(x,j.sample.position)<i.clearanceRadius+b(j)+.3),P=F?Math.atan2(F.sample.position[2],F.sample.position[0]):A,R=F?Math.atan2(F.target.position[2],F.target.position[0]):A,D=Math.atan2(Math.sin(R-P),Math.cos(R-P)),T=D===0?-1:-Math.sign(D);let E;if(i.role==="aviation-core"||i.role==="support-core"){const j=Math.cos(A),_=Math.sin(A),N=Math.hypot(i.position[0],i.position[2]),O=r.flatMap($=>{if($.target.domain!==i.domain)return[];const[W,V,G]=$.sample.position,Y=W*j+G*_,ie=W**2+G**2+(V-i.position[1])**2-Y**2,oe=i.clearanceRadius+b($)+.3;return ie>=oe**2?[]:[Y+Math.sqrt(oe**2-ie)+.001]}).filter($=>$>N&&$<=9.2).sort(($,W)=>$-W);for(const $ of O){const W=[j*$,i.position[1],_*$];if(!C(W)){E=W;break}}}for(const j of i.domain==="air"?[10,8.8,7.2,5.5,3.5]:[9.2,8,6.7]){if(E)break;for(let _=1;_<=16&&!E;_++)for(const N of[T,-T]){const O=[Math.cos(A+N*_*Math.PI/12)*j,i.position[1],Math.sin(A+N*_*Math.PI/12)*j];if(!C(O)){E=O;break}}if(E)break}if(E&&(u={...u,position:E},i.role==="fixed-wing-screen")){const j={...i,position:Gr(E,-(a-n)*Da)};u=Ts({target:j,from:u,startedAt:a,duration:0,bend:[0,0,0],patrolOrigin:n},a)}}}c||r.push({target:i,sample:u});const f=i.role==="fixed-wing-screen",h=f?Gr(u.position,-(a-n)*Da):u.position,y=f?Gr(u.velocity,-(a-n)*Da):u.velocity,v=f?[y[0]+Da*h[2],y[1],y[2]-Da*h[0]]:y,k=Fs(h,i.position),p=qs(i.type),w=!s&&(k>1e-6||Math.abs(u.visualScale-i.visualScale)>1e-6)?Math.max(p.minimumDuration,k*1.9/p.relativeSpeed,Math.sqrt(k*6/p.acceleration)):0,M=i.position[0]-h[0],g=i.position[2]-h[2],z=Math.hypot(M,g)||1,m=(st(i.key)&1)===0?1:-1,d=Math.min(.48,k*.09)*m,S={target:i,from:u,startedAt:a,duration:w,bend:[-g/z*d,0,M/z*d],frozen:s,patrolOrigin:f?n:void 0,localFrom:f?{position:h,velocity:v}:void 0};if((i.role==="surface-screen"||i.role==="undersea-screen"||f)&&Math.hypot(h[0],h[2])>1){const x=Math.hypot(h[0],h[2]),b=Math.atan2(h[2],h[0]),C=Math.atan2(i.position[2],i.position[0]);let A=Math.atan2(Math.sin(C-b),Math.cos(C-b));if(f&&A<-1e-6&&(A+=Math.PI*2),S.polar={fromAngle:b,toAngle:b+A,fromRadius:x,toRadius:Math.hypot(i.position[0],i.position[2]),angularVelocity:(h[0]*v[2]-h[2]*v[0])/x**2,radialVelocity:(h[0]*v[0]+h[2]*v[2])/x},w>0){const F=Math.max(x,S.polar.toRadius),P=R=>{const D=Math.abs(R)*F+Math.abs(x-S.polar.toRadius),T=Math.max(w,D*1.9/p.relativeSpeed,Math.sqrt(D*6/p.acceleration));if(!f)return T;const E=Math.sqrt(1.8*Math.tan(p.maxBank)/F);return Math.max(T,R*1.9/Math.max(.04,E-Da))};S.duration=P(A),f&&A<.5*S.polar.angularVelocity*S.duration&&(A+=Math.PI*2,S.polar.toAngle=b+A,S.duration=P(A))}}o.set(i.key,S)}for(const i of["surface-screen","undersea-screen","fixed-wing-screen"]){const c=[...o.values()].filter(u=>u.target.role===i&&u.startedAt===a&&u.duration>0&&u!==e?.get(u.target.key)),l=c.reduce((u,f)=>Math.max(u,f.duration),0);c.forEach(u=>{u.duration=l})}return o}function Sm(e,t){const a=new Ea(1,t?1:4);a.rotateY(.39),a.rotateX(t?-.43:.15),a.rotateZ(-.16);const s=a.getAttribute("position"),o=new Z,n=t?.034:.047;for(let r=0;r<s.count;r++){const{x:i,y:c,z:l}=o.fromBufferAttribute(s,r);o.set(i+n*Math.sin(11*c+7*l),c+n*Math.sin(7*i-13*l),l+n*Math.sin(9*c-8*i)).setLength(e),s.setXYZ(r,o.x,o.y,o.z)}return a.computeVertexNormals(),a}const zm=`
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
  }`,Am=`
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
  }`;function Pm(e,t,a){const s=[],o=(c,l,u)=>{const f=c%12*Math.PI/6;s.push(e*l*Math.cos(f),e*l*Math.sin(f),e*u)},n=c=>o(c,1,0),r=c=>{const l=c%12;o(l+.31,.62+.04*Math.cos(2*l),.78+.05*Math.sin(2*l))};if(a)for(let c=0;c<12;c++)n(c),o(c,t,0),o(c+1,t,0),n(c),o(c+1,t,0),n(c+1);else for(let c=0;c<12;c+=2)r(c),n(c),n(c+1),r(c),n(c+1),r(c+2),r(c+2),n(c+1),n(c+2),o(0,0,1),r(c),r(c+2);const i=new ut;return i.setAttribute("position",new Ze(s,3)),i.computeVertexNormals(),i}const Cm=`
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
  }`,Dm=`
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
  }`,Fm=`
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
  }`;function Cf(e){return e.appearance==="direct through the water surface"?1:e.label==="commanding"?1.03:1.45}function Df(e,t,a){const s=e.kind==="moon",o=e.theme==="light",n=new Zt,r={value:0};n.userData.clock=r;const i=t.appearance==="direct through the water surface"?1:t.label==="commanding"?1.55:1.45,c=t.bodyRadius*(s?i:Cf(t)),l=!s&&(e.time==="dawn"||e.time==="dusk"),u=s?o?16774885:15988220:l?o?16772293:16768687:16774593,f={uClock:r,uRadius:{value:c},uTransit:{value:new Z},uEclipse:{value:1},uStrength:{value:s?t.haloOpacity:Math.sqrt(t.haloOpacity/.34)},uTint:{value:new Ie(u)},uExtent:{value:s?1.46:t.haloRadius/t.bodyRadius},...s?{uSun:{value:e.sun}}:{uCrown:{value:new Ie(e.time==="dawn"?o?16763882:16762337:l?o?16762061:16757951:16772037)},uBase:{value:new Ie(l?16776635:16776419)},uTwilight:{value:l?1:0}}};for(const h of[!0,!1]){const y=h?c*f.uExtent.value:c,v=s?h?Fm:Am:h?Dm:Cm,k=s?h?"moon-illuminated-halo":"moon-illuminated-facets":h?"sun-corona":"sun-photosphere",p=new ht({name:k+"-material",defines:{LUNAR:s,CORONA:!s&&h,DISC_DEPTH:h?".99982":".99975"},uniforms:{...Us.clone(Vs.fog),...f},vertexShader:zm,fragmentShader:`
        #include <fog_pars_fragment>
        varying vec2 vDisc;
        varying float vShellDepth;
        varying vec3 vFacet;
        varying float vLight, vCut;
        uniform float uTwilight, uStrength;
        uniform vec3 uSun, uTint;
        uniform vec3 uTransit;
        uniform float uEclipse;
        #define main discLight
        ${v}
        #undef main
        void main(){
          if(uTransit.z>0. && distance(vDisc,uTransit.xy)<uTransit.z)discard;
          discLight();
          #ifdef LUNAR
            gl_FragColor.rgb*=mix(vec3(.34,.085,.057),vec3(1.),uEclipse);
          #endif
        }`,transparent:h,depthTest:!0,depthWrite:!h&&!0,blending:h?s?Wu:Hc:Ys,blendSrc:Ds,blendDst:wc,fog:!0,toneMapped:!1}),w=s?Sm(y,h):Pm(c,f.uExtent.value,h),M=new qe(w,p);M.name=k,M.renderOrder=h?-18:0,n.add(M)}return n}function Tm(e,t,a,s="dark"){return Df({kind:"sun",time:e,theme:s},t)}function Rm(e,t,a,s,o){const n=e.clone().normalize().negate(),r=Math.abs(n.y)<.99999?new Z(0,1,0):new Z(0,0,1);r.cross(n).normalize();const i=new Z().crossVectors(n,r),c=t.clone().normalize(),l=new Z(c.dot(r),c.dot(i),c.dot(n)).normalize(),u=Df({kind:"moon",sun:l,theme:a},s);return u.name="moon-illuminated-phase",u.userData.phaseRendering="illuminated-facets-only",u.userData.illuminationDirection=c,u.userData.illuminatedTowardObserver=l.z,u}const Lm={light:{dawn:[16112076,10401725,5602437],day:[14478317,11128530,5213073],dusk:[15387335,10263210,4940149],night:[3160914,6518665,2571088]},dark:{dawn:[6049881,10844784,3230809],day:[6716803,7904672,3562852],dusk:[4800082,9201778,2965842],night:[1054759,3426136,1451834]}},Ff=["air-independent-submarine","long-endurance-submarine"],Em=["fleet-aviation-ship","short-deck-aviation-ship","expeditionary-aviation-dock","uncrewed-aviation-ship"],Ic=["rotary-surveillance-aircraft","maritime-mission-helicopter","mine-countermeasure-rotorcraft","shipborne-rescue-rotorcraft","heavy-utility-rotorcraft","uncrewed-surveillance-rotorcraft","uncrewed-logistics-aircraft"];function Rs(e){return e!=="subsurface"&&e!=="stars"}function jm(e,t,a,s){const o=new Zt,n=Ff.includes(e),r=Em.includes(e),i=r?1.6:n?.75:1;if(n)o.add(gf(e==="long-endurance-submarine",a==="night",s));else{const l=e==="undersea-systems-tender"||e==="autonomous-mine-support-ship";o.add(mf(r,l,t,a==="night",e,s));const u=hf(i,a==="night");return o.add(u),o.userData.wake=u,o}const c=new qe(new is(.78*i,.803*i,48),new bt({color:a==="night"?8694197:11127233,transparent:!0,opacity:.38,depthWrite:!1,side:Bt}));return c.rotation.x=-Math.PI/2,c.position.y=-.24,o.add(c),o.userData.ring=c,o}function Im(e,t,a,s){const o=new Zt,n=Ic.includes(e),r=e.includes("uncrewed")?.78:1,i=vf(e,n,t,a==="night",s);if(i.scale.setScalar(r),o.add(i),n){const l=yf(s);l.scale.setScalar(r),l.position.set(.03*r,.32*r,0),o.add(l),o.userData.rotor=l}const c=new qe(new is(.42*r,.46*r,32),new bt({color:11131343,transparent:!0,opacity:.58,side:Bt}));return c.rotation.x=-Math.PI/2,c.position.y=-.25,o.add(c),o.userData.ring=c,o}function _m(e,t,a){const s=new Map;for(const r of t){if(r.medium!=="ice"||r.kind!=="penguin"&&r.kind!=="seal")continue;const i=s.get(r.groupId)??[];i.push(r),s.set(r.groupId,i)}const o=new Map;if(s.size===0)return o;let n=0;for(const[r,i]of s){const c=i[0].kind==="penguin"?Math.max(2.6,Math.sqrt(i.length)*.7):Math.max(2.1,Math.sqrt(i.length)*.8),l=c/Math.cos(Math.PI/8),u=.2*Math.PI+n/s.size*Math.PI*2,f={id:`wildlife-floe-${r}`,x:Math.cos(u)*18,z:Math.sin(u)*18,topY:.16,radius:c},h=V1(l,st(i[0].groupSeed,r,a),e);h.name=f.id,h.position.set(f.x,f.topY-.12,f.z),h.rotation.y=n*.37,h.userData.wildlifeSupport=f,e.add(h),o.set(r,f),n+=1}return o}function Jl(e,t){const a=new Zt;a.name="disclosed-contact";const s=t==="dark"?15770026:11095899,o=new bt({color:s,transparent:!0,opacity:.78,side:Bt});if(e.domain==="air"){const i=new qe(new vd(.28,0),o);i.rotation.z=Math.PI/4;const c=new qe(new Hu(.1,.025,1.05),o);a.add(i,c)}else if(e.domain==="surface"){const i=new qe(new yd(.36,0),o);i.scale.set(1.65,.34,.58),a.add(i)}else{const i=new qe(new wd(.2,.72,3,6),o);i.rotation.z=Math.PI/2,i.scale.y=.55,a.add(i)}const n=new qe(new is(.58,.64,24),new bt({color:s,transparent:!0,opacity:.43,side:Bt}));n.rotation.x=-Math.PI/2,n.position.y=e.domain==="air"?-.42:-.3,a.add(n);const r=new qe(new Xu(.2,.62,3),o);return r.position.y=e.domain==="air"?.76:.62,r.rotation.x=Math.PI,a.add(r),a.position.set(e.x,e.y,e.z),a.rotation.y=e.heading,a.scale.setScalar(e.scale),a}function $m(e,t,a=.056,s=new Z(-.58,.74,.34).normalize()){const o=new Ea(330,t==="night"?3:20),n=o.index?o.toNonIndexed():o;n!==o&&o.dispose();const r=n.getAttribute("position"),i=new Float32Array(r.count*3),c=Sn(zn[e][t],e,t,a),[l,u,f]=c,h=t==="night"?null:Kh(e,t,a,c,s),y=new Ie(l),v=new Ie(u),k=new Ie(f),p=new Ie;for(let M=0;M<r.count/3;M++){const g=.965+M*17%9/240;for(let z=0;z<3;z++){const m=M*3+z,d=r.getY(m)/330;h?(h(p,r.getX(m)/330,d,r.getZ(m)/330),p.multiplyScalar(.997+.003*g)):(p.copy(v).lerp(d>0?y:k,Math.abs(d)),p.multiplyScalar(.9+.1*g)),i[m*3]=p.r,i[m*3+1]=p.g,i[m*3+2]=p.b}}n.setAttribute("color",new at(i,3));const w=new qe(n,new bt({vertexColors:!0,side:Os,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));return Zh(n,t),w.name="faceted-pastel-sky-canopy",w.renderOrder=-30,w.frustumCulled=!1,w}function Wm(e,t){const a=Us.clone(Vs.fog);return new ht({uniforms:{...a,uTime:{value:0},uColor:{value:new Ie(t?15200751:12112087)},uOpacity:{value:e.precipitation.opacity},uFallSpeed:{value:e.precipitation.fallSpeed},uStreakLength:{value:e.precipitation.streakLength},uParticleSize:{value:e.precipitation.particleSize},uDrift:{value:new At(e.precipitation.driftX,e.precipitation.driftZ)},uCloudDrift:{value:new At(e.clouds.driftX,e.clouds.driftZ)}},vertexShader:t?`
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
    `,transparent:!0,depthTest:!0,depthWrite:!1,blending:Ys,fog:!0})}function Tf(e,t){const a=e.shapeSeed%104729/104729*Math.PI*2,s=t==="stratus"||t==="nimbostratus";return new Z(1.83+.38*Math.cos(a),s?1.2:(t==="cumulonimbus"?1.86:1.82)+.49*Math.sin(a),1.41)}function Bm(e,t){const a=new Ea(1,3),s=a.getAttribute("position"),o=a.getAttribute("normal").clone();a.setAttribute("aShellNormal",o);const n=new Float32Array(s.count),r=new Z(-.45,.78,.43).normalize(),i=new Z;for(let l=0;l<s.count;l+=3)i.set(o.getX(l)+o.getX(l+1)+o.getX(l+2),o.getY(l)+o.getY(l+1)+o.getY(l+2),o.getZ(l)+o.getZ(l+1)+o.getZ(l+2)).normalize(),n.fill(.96+.04*i.dot(r),l,l+3);a.setAttribute("aFacetShade",new at(n,1));const c=Tf(e,t);return a.scale(c.x,c.y,c.z),a}const eu={day:[16776175,7575481,16776690],dawn:[16766643,6317453,16773068],dusk:[16758921,6444936,16767128],night:[6848427,1647936,9942994]};function Nm(e,t,a,s){const o=e==="nimbostratus"||e==="cumulonimbus",n=a==="dusk"||a==="dawn",r=gc(a,s),i=t==="light",[c,l]=Sn(zn[t][a],t,a,s),u=new Ie(c).lerp(new Ie(l),.45),f=a==="night"?i?.86:.39:i?1.04:.74,[h,y,v]=eu[a].map((k,p)=>{const w=new Ie(k);n&&w.lerp(new Ie(eu.day[p]).multiplyScalar(.62),1-r);const M=e==="cumulonimbus"?.34:o?.57:1;w.lerp(u,p===1?.32:p===0?.12:.04);const g=p===2&&a!=="night"?.38:0;return w.multiplyScalar(be.lerp(f,1,g)*M)});return{lit:h,shade:y,rim:v}}function qm(e,t,a,{lit:s,shade:o,rim:n},r){const i=Tf(e,t),c=new ht({uniforms:Us.merge([Vs.fog,{uLit:{value:s},uShadow:{value:o},uRim:{value:n},uSunDirection:{value:a},uExtent:{value:i},uOpacity:{value:e.opacity},uTime:{value:0},uPhase:{value:e.phase},uBreathAmplitude:{value:e.breathAmplitude},uBreathSpeed:{value:e.breathSpeed},uMorphAmplitude:{value:e.morphAmplitude},uMorphSpeed:{value:e.morphSpeed}}]),vertexShader:`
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
    `,transparent:!0,depthTest:!0,depthWrite:!1,side:Vc,blending:Ys,fog:!0,toneMapped:!1}),l=a.clone().applyQuaternion(new ga().setFromEuler(new Ui(e.pitch,e.yaw,0)).invert());l.divide(i).divide(new Z(e.scaleX,e.scaleY,e.scaleZ)).normalize();const u=Xp(e,t,l);return c.uniforms.uVapor={value:u},r&&(c.defines.WIND_DETAIL=1,c.uniforms.uSheet={value:r}),c.addEventListener("dispose",()=>u.dispose()),c}function Hr(e,t=!1){e.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vShape, vRay;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vShape = ${t?"vec3(uv * 2.0 - 1.0, 0.0)":"position"};
      vRay = (inverse(modelViewMatrix) * vec4(mvPosition.xyz, 0.0)).xyz;`),a.fragmentShader=`varying vec3 vShape, vRay;
`+a.fragmentShader.replace("#include <opaque_fragment>",(t?`
      vec2 fade = 1.0 - smoothstep(vec2(.04, .21), vec2(1.0), abs(vShape.xy));
      diffuseColor.a *= fade.x * fade.y * (.85 + .15 * sin(vShape.x * 38.0 + vShape.y * 2.0));`:`
      float thickness = abs(dot(normalize(vShape), normalize(vRay)));
      diffuseColor.a *= smoothstep(.28, .96, thickness);`)+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t?"weather-veil":"weather-volume"}function Om(e,t,a,s,o,n){const r=[],i=[],c=[];if(o==="subsurface"||o==="stars")return{fogBanks:r,cloudLayer:null,cloudMasses:i,precipitation:null,rainCurtains:c,stormLight:null};const l=dt(st(t.seed,"atmosphere-geometry")),u=Nm(t.clouds.regime,a,s,t.fog.horizonDensity),f=n.clone();f.y=Math.max(s==="night"?.48:.07,f.y),f.normalize();const h=em(t,f,u.lit,u.shade,u.rim);h&&e.add(h.mesh);const y=new Ea(1,2);t.fog.banks.forEach((g,z)=>{const m=new bt({color:a==="dark"?7505555:14016219,transparent:!0,opacity:g.opacity,depthTest:!0,depthWrite:!1,fog:!0});Hr(m);const d=new qe(y,m);d.name=`drifting-fog-bank-${z+1}`,d.position.set(g.x,g.y,g.z),d.scale.set(g.scaleX,g.scaleY,g.scaleZ),d.renderOrder=-8,d.userData.baseX=g.x,d.userData.baseY=g.y,d.userData.baseZ=g.z,d.userData.phase=g.phase,e.add(d),r.push(d)});let v=null;if(t.clouds.masses.length>0){const g=new Zt;v=g,g.name=`${t.clouds.regime}-cloud-layer`,g.frustumCulled=!1,t.clouds.masses.forEach((z,m)=>{const d=new qe(Bm(z,t.clouds.regime),qm(z,t.clouds.regime,f,u,h?.sheetMap));d.name=`${t.clouds.regime}-cohesive-cloud-${m+1}`,d.position.set(z.x,z.y,z.z),d.rotation.set(z.pitch,z.yaw,(l()-.5)*.035),d.scale.set(z.scaleX,z.scaleY,z.scaleZ),d.renderOrder=-12,d.frustumCulled=!1,d.userData.baseX=z.x,d.userData.baseY=z.y,d.userData.baseZ=z.z,d.userData.baseYaw=z.yaw,d.userData.basePitch=z.pitch,d.userData.phase=z.phase,d.userData.driftScale=z.driftScale,g.add(d),i.push(d)}),e.add(g)}let k=null;const p=Rs(o)?t.precipitation.particleCount:0;if(p>0){const g=t.precipitation.kind==="snow",z=new ut,m=Wm(t,g);if(g){const d=new Float32Array(p*3),S=new Float32Array(p),x=new Float32Array(p),b=new Float32Array(p),C=new Float32Array(p);for(let A=0;A<p;A++){const F=t.precipitation.cells[A%t.precipitation.cells.length];d[A*3]=F.x+(l()-.5)*F.spreadX*2,d[A*3+1]=l()*(F.cloudBaseY+1)-1,d[A*3+2]=F.z+(l()-.5)*F.spreadZ*2,S[A]=l();const P=l();C[A]=P<.12?1.45+l()*.8:P<.5?.92+l()*.48:.58+l()*.38,x[A]=F.cloudBaseY,b[A]=F.driftScale}z.setAttribute("position",new at(d,3)),z.setAttribute("aVariation",new at(S,1)),z.setAttribute("aDepthScale",new at(C,1)),z.setAttribute("aCloudBase",new at(x,1)),z.setAttribute("aSourceDrift",new at(b,1)),k={object:new ja(z,m),material:m}}else{const d=new Float32Array(p*2*3),S=new Float32Array(p*2),x=new Float32Array(p*2),b=new Float32Array(p*2);for(let C=0;C<p;C++){const A=t.precipitation.cells[C%t.precipitation.cells.length],F=A.x+(l()-.5)*A.spreadX*2,P=l()*(A.cloudBaseY+1)-1,R=A.z+(l()-.5)*A.spreadZ*2;d.set([F,P,R,F,P,R],C*6),S[C*2+1]=1,x[C*2]=A.cloudBaseY,x[C*2+1]=A.cloudBaseY,b[C*2]=A.driftScale,b[C*2+1]=A.driftScale}z.setAttribute("position",new at(d,3)),z.setAttribute("aEndpoint",new at(S,1)),z.setAttribute("aCloudBase",new at(x,1)),z.setAttribute("aSourceDrift",new at(b,1)),k={object:new Xc(z,m),material:m}}k.object.name=`${t.precipitation.presentation}-${t.precipitation.kind}`,k.object.renderOrder=2,e.add(k.object)}const w=Rs(o)?t.precipitation.curtainCount:0;for(let g=0;g<w;g++){const z=t.precipitation.cells[g%t.precipitation.cells.length],m=new qe(new Ia(z.spreadX*(1.9+t.precipitation.tier*.08),z.cloudBaseY+1),new bt({color:a==="dark"?7770270:10993350,transparent:!0,opacity:.035+t.precipitation.tier*.027,depthTest:!0,depthWrite:!1,side:Bt,fog:!0}));Hr(m.material,!0),m.name=`rain-curtain-${g+1}`,m.position.set(z.x,(z.cloudBaseY-1)/2,z.z),m.rotation.y=Math.atan2(t.precipitation.driftX,-t.precipitation.driftZ||1),m.renderOrder=-5,m.userData.baseX=m.position.x,m.userData.baseZ=m.position.z,m.userData.cloudIndex=z.cloudIndex,e.add(m),c.push(m)}let M=null;return t.stormLight.visible&&(M=new qe(new Ea(5.5,1),new bt({color:t.stormLight.color,transparent:!0,opacity:t.stormLight.baseOpacity,depthTest:!0,depthWrite:!1,side:Os,blending:Ys,fog:!0})),Hr(M.material),M.name="localized-cloud-interior-storm-light",M.position.set(12,10.5,-18),M.scale.set(1.8,.72,1.3),M.renderOrder=-7,e.add(M)),{fogBanks:r,cloudLayer:v,cloudMasses:i,precipitation:k,rainCurtains:c,stormLight:M,upperTime:h?.time}}function Ss(e,t,a){return((e-t)%a+a)%a+t}function Um(e,t,a,s){const o=s?0:Math.max(0,a);e.upperTime&&(e.upperTime.value=o);for(let n=0;n<e.fogBanks.length;n++){const r=e.fogBanks[n];r.position.x=Ss(r.userData.baseX+t.fog.driftX*o,-30,60),r.position.z=Ss(r.userData.baseZ+t.fog.driftZ*o,-30,60),r.position.y=r.userData.baseY+(s?0:Math.sin(o*.055+r.userData.phase)*.06)}for(let n=0;n<e.cloudMasses.length;n++){const r=e.cloudMasses[n],i=r.userData.phase,c=r.userData.driftScale,l=Math.sin(o*t.clouds.speed*.54+i),u=Math.sin(o*t.clouds.speed*.31+i*1.47+n*.29);r.position.x=s?r.userData.baseX:Ss(r.userData.baseX+t.clouds.driftX*o*c,-42,84),r.position.z=s?r.userData.baseZ:Ss(r.userData.baseZ+t.clouds.driftZ*o*c,-52,48),r.position.y=r.userData.baseY+(s?0:(l*.68+u*.32)*.16),r.rotation.y=r.userData.baseYaw+(s?0:l*.018),r.rotation.x=r.userData.basePitch+(s?0:u*.009),r.material instanceof ht&&(r.material.uniforms.uTime.value=o)}e.precipitation&&(e.precipitation.material.uniforms.uTime.value=o);for(let n=0;n<e.rainCurtains.length;n++){const r=e.rainCurtains[n],i=e.cloudMasses[r.userData.cloudIndex];r.position.x=i?i.position.x+t.precipitation.driftX*.16:Ss(r.userData.baseX+t.precipitation.driftX*o*.16,-24,48),r.position.z=i?i.position.z+t.precipitation.driftZ*.16:Ss(r.userData.baseZ+t.precipitation.driftZ*o*.16,-28,48),r.material instanceof bt&&(r.material.opacity=.035+t.precipitation.tier*.027+(s?0:Math.sin(o*.17+n)*.008))}if(e.stormLight?.material instanceof bt){const n=Math.sin(o/t.stormLight.minCycleSeconds*Math.PI*2+t.stormLight.phase),r=Math.sin(o/(t.stormLight.minCycleSeconds*1.73)*Math.PI*2+t.stormLight.phase*.61),i=s?0:Math.max(0,Math.min(1,.5+n*.36+r*.14)),c=i*i*(3-2*i);e.stormLight.material.opacity=t.stormLight.baseOpacity+(t.stormLight.peakOpacity-t.stormLight.baseOpacity)*c}}const di={surfaceVisible:!1,depthVisible:!1,opacity:0};function*Vm(e){const{scene:t,colors:a,theme:s,viewLayer:o,starfieldPlan:n,contactPlan:r,wavePlan:i,auroraPlan:c,atmospherePlan:l,time:u,climate:f,region:h,exerciseId:y,lifeProfile:v,wildlifePlan:k,displayedFleet:p,displayedAirWing:w,result:M}=e,g=e.solarDirection??new Z(-.58,.74,.34).normalize(),z=e.painting??Qh(f,u),m=o==="subsurface"?null:$m(s,u,l.fog.horizonDensity,g),d={observation:e.observation,skyRotation:n.skyRotation,chartSeed:n.seed,skySeed:e.skySeed??n.seed,theme:s,time:u,region:h,sun:g,moon:e.lunarDirection??new Z(0,-1,0),fog:l.fog.horizonDensity,pigments:Lu[z]};let S,x=0,b=!1;m&&t.add(m);const C=m?vl(e.paintTextures,d,m.material):null;if(yield,m&&C){if(Cr(m.material,C.probe),t.fog){const[,_e,We]=Sn(zn[s][u],s,u,l.fog.horizonDensity);t.fog.color.setHex(We).lerp(new Ie(_e),.18),l.clouds.regime==="cumulonimbus"&&t.fog.color.multiplyScalar(.63),t.add(tm(t.fog.color,l.fog.horizonDensity))}const se=Iu(u,o,n.counts.nebula,l.fog.horizonDensity,l.clouds.regime),me=l.fog.horizonDensity<.016&&["clear","cumulus","altocumulus"].includes(l.clouds.regime);b=me&&u!=="night"&&(o==="air"||o==="surface");const we=o==="stars"||o==="sky"||o==="surface"&&!b&&se>0;Vh(m.material,se,s==="light",_u(o,c.visible),e.paintTextures,e.onPaintReady,z,n.stars,u,l.clouds,e.skyRenderer??(f==="ocean"?"depth":"veils"),o==="sky"&&me,g,b,e.skySeed??n.seed,m,l.fog.horizonDensity,n.seed,we,n,{axis:C.frame.y,rate:-C.plan.observer.rate,sunAt:C.frame.sunAt}),m.material.userData.paintable=we&&m.children.length>0;const Te=o==="stars",Ce=1-be.smoothstep(l.fog.horizonDensity,.009,.038);if(x=Te?1:Ce*(u==="night"?.63:u==="day"?.1:.29),x>.04){S=pm(C.worlds,g,x,m.material.userData.skyClock,b);for(const _e of S)m.add(_e)}}yield;const A=n.stars.length||n.nebulae.length?Yh(t,n,{...yl,intensity:yl.intensity*{night:1,dusk:.35,dawn:.3,day:.06}[u]},$u(o,u)):null;if(S&&C&&m){const se=A?.starBatches.length?S.map(mm):[];if(A)for(const Te of se)A.root.add(Te);const me=m.material.userData.skyClock,we=nm(C,S,se);if(C.comet){const Te=Gh(C.comet,x,me);b&&(Te.renderOrder-=1),m.add(Te);const Ce=se.length?Hh(Te):void 0;Ce&&A?.root.add(Ce);const _e=Xh(C.comet,C.plan,C.frame,Te,Ce);me.sampleOrbit=We=>{we?.(We),_e(We)}}else we&&(me.sampleOrbit=we)}yield;const F=o==="stars"?1:i.gridSegments*(o==="surface"||o==="air"?2:1),P=new Ia(85,85,F,F),R=P.attributes.position;if(o==="surface"||o==="air"){const se=P.parameters.width/2,me=se*.8,we=new Float32Array(R.count).fill(1);for(let Te=0;Te<R.count;Te++){const Ce=R.getX(Te),_e=R.getY(Te),We=Math.max(Math.abs(Ce),Math.abs(_e));if(We<=me)continue;const Q=(We-me)/(se-me),fe=1+Q*Q*(240/Math.hypot(Ce,_e)-1);R.setXY(Te,Ce*fe,_e*fe),we[Te]=1-be.smoothstep(We*fe,me,86)}P.setAttribute("waveDetail",new at(we,1))}R.setUsage(ot),P.setAttribute("color",new Ze(R.count*3,3).setUsage(ot)),lp(P,i,new Ie(a[2]),0),P.computeVertexNormals();const D=new na({color:16777215,roughness:o==="subsurface"?.46:.63,metalness:.05,transparent:!0,vertexColors:!0,flatShading:o==="subsurface",opacity:o==="subsurface"?.38:o==="sky"?.82:.96,depthWrite:o!=="subsurface",side:Bt}),T=C??vl(e.paintTextures,d,D);Cr(D,T.probe);const E=Sn(zn[s][u],s,u,l.fog.horizonDensity),[,j,_]=E,N=new Ie(j).lerp(new Ie(_),.54),O=o==="stars"?{value:0}:o==="subsurface"?up(D,i):m1(D,i,u,{colors:E,atmosphere:l,light:e.waterLight,painting:z,aurora:c.visible?c.intensity:0},s==="light",e.paintTextures,e.onPaintReady),$=new qe(P,D);$.name="low-poly-water",$.renderOrder=0,$.rotation.x=-Math.PI/2,$.receiveShadow=!0,$.visible=o!=="stars",t.add($);let W=null;if(i.foamPatches.length&&o!=="subsurface"&&o!=="stars"){const se=fp(),me=new bt({color:N.clone().lerp(new Ie(15070697),u==="night"?.2:.58),transparent:!0,opacity:u==="night"?.35:.6,depthWrite:!1,side:Bt});W=new Ut(se,me,i.foamPatches.length),W.instanceMatrix.setUsage(ot),W.name="low-poly-whitecaps",W.frustumCulled=!1,W.renderOrder=3,t.add(W)}let V=null;if(c.visible&&o!=="stars"&&o!=="subsurface"&&(V=mp(t,c)),l.stormLight.visible&&o!=="subsurface"&&o!=="stars"){const se=[[0,10.6],[.23,9.47],[.12,9.42],[.62,8.55],[.49,8.51],[.71,8.11],[.47,7.39],[.65,7.34],[.38,6.76],[.19,6.69],[-.09,5.81],[-.34,5.76],[-.5,5.29],[-.39,5.24],[-.73,4.72]],me=[],we=_e=>{for(let We=1;We<_e.length;We++)me.push(..._e[We-1],0,..._e[We],0)};we(se),we([se[5],[1.1,7.87],[1.29,7.35],[1.61,7.12]]),we([se[8],[0,6.48],[-.25,6.44],[-.69,5.95]]);const Te=new ut;Te.setAttribute("position",new Ze(me,3));const Ce=new Xc(Te,new gd({color:15922687,transparent:!0,opacity:.62,depthWrite:!1}));Ce.position.set(12,0,-18),t.add(Ce)}let G=null,Y=[],ie=null;if(o==="subsurface"){const se=dt(st(y,h,f,"silt"));yield,ie=yield*U1({currentSpeed:e.currentSpeed,scene:t,water:D,clock:O,profile:v,time:u,polar:f!=="ocean",lightTheme:s==="light",rockSeed:st(y,h,f,"rocks"),light:e.waterLight});const me=520,we=new Float32Array(me*3);for(let We=0;We<me;We++)we[We*3]=(se()-.5)*42,we[We*3+1]=-6+se()*5.4,we[We*3+2]=(se()-.5)*42;const Te=new ut;Te.setAttribute("position",new at(we,3));const Ce=new Ou({color:s==="dark"?8826800:12112331,size:.063,transparent:!0,opacity:.45,depthWrite:!1});Ce.onBeforeCompile=We=>{We.fragmentShader=We.fragmentShader.replace("#include <opaque_fragment>",`
        diffuseColor.a *= 1.0 - smoothstep(0.05, 0.50, length(gl_PointCoord - 0.5));
        #include <opaque_fragment>
      `)},G=new ja(Te,Ce),t.add(G);const _e=f==="ocean"?s==="dark"?8235178:12046536:s==="dark"?9547452:12966104;Y=Vp(v,st(y,h,f,"fauna"),_e,t)}yield;const oe=e0(k,o),ee=_m(t,oe,s);f!=="ocean"&&o!=="subsurface"&&o!=="stars"&&t.add(sm(st(y,h,f,"ice"),15-ee.size,g,u==="night"));const ce=oe.map(se=>{const me=Yd(se,s,t),we=ee.get(se.groupId);return se.medium==="ice"&&we&&(me.userData.support=we,me.userData.baseX=we.x,me.userData.baseY=we.topY,me.userData.baseZ=we.z,me.position.set(we.x,we.topY,we.z)),t.add(me),me}),L=new bl(64,32,16777215,16777215);L.name="non-painting-surface-grid-reference",L.position.y=.06,L.visible=di.surfaceVisible,L.material.transparent=!0,L.material.opacity=di.opacity,L.material.colorWrite=!1,L.material.depthWrite=!1,t.add(L);const B=new bl(58,29,16777215,16777215);B.name="non-painting-depth-grid-reference",B.position.y=-6.18,B.visible=di.depthVisible,B.material.transparent=!0,B.material.opacity=di.opacity,B.material.colorWrite=!1,B.material.depthWrite=!1,t.add(B);const X=e.formationPlan??Af(p,w),ue=kp(l.fog.horizonDensity,l.precipitation.tier);function ae(se){for(const me of se.children)me instanceof qe&&me.material instanceof na&&(me.material.userData.marineSky=N,Cr(me.material,T.probe))}const te=[];if(yield,o!=="stars")for(const se of X){if(se.domain==="air")continue;const{type:me}=se,we=Ff.includes(me);if(o==="subsurface"&&!we)continue;const Te=jm(me,M===!0?8630182:9084837,u,t);ae(Te),Fc(Te,Dc(st(y,se.key),u,we?"submarine":"ship",ue)),Te.position.fromArray(se.position),Te.rotation.y=se.heading,Te.scale.setScalar(se.visualScale),Te.userData.baseY=se.position[1],Te.userData.formationUnit=se,t.add(Te),te.push(Te),te.length%8===0&&(yield)}const Me=[];if(o!=="subsurface"&&o!=="stars")for(const se of X){if(se.domain!=="air")continue;const{type:me}=se,we=Im(me,M===!0?8635062:9549487,u,t);ae(we),Fc(we,Dc(st(y,se.key),u,"aircraft",ue)),we.position.fromArray(se.position),we.rotation.y=se.heading,we.scale.setScalar(se.visualScale),we.userData.baseY=se.position[1],we.userData.baseX=we.position.x,we.userData.formationUnit=se,t.add(we),Me.push(we),Me.length%8===0&&(yield)}yield;const Fe=new Map;if(o==="surface"||o==="air")for(const se of["surface","air"]){const me=Ti(r,se);if(!me.length)continue;const we=new Zt;we.name=`disclosed-${se}-contacts`,we.visible=se===o;for(const Te of me)we.add(Jl(Te,s));Fe.set(se,we),t.add(we)}else Ti(r,o).forEach(se=>t.add(Jl(se,s)));function de(se){for(const[me,we]of Fe)we.visible=me===se}const ke=Om(t,l,s,u,o,g);return{setAboveWaterView:de,seekLight:T.seekLight,skyCanopy:m,water:$,waterGeometry:P,crestClock:O,wavePlan:i,foamMesh:W,auroraEngine:V,underseaSilt:G,seabed:ie,seaCreatures:Y,wildlife:ce,ships:te,aircraft:Me,atmosphere:ke,starfield:A}}const _s=1536,ta=15,oa=48,$s=_s/oa*ta*6;function Ym(){const e=new Uint16Array(2*oa*$s);let t=0;for(let a=1;a<=_s;a++)for(let s=1;s<=ta;s++){const o=a*(ta+1)+s;e[t++]=o-ta-2,e[t++]=o-1,e[t++]=o,e[t++]=o,e[t++]=o-ta-1,e[t++]=o-ta-2}return e.copyWithin(oa*$s,0,oa*$s),new at(e,1)}function Gm(e){const t=e.geometry,a=t.getAttribute("position"),s=_s/oa,o=new Z,n=Array.from({length:oa},(c,l)=>{const u=new Bs,f=l*s*(ta+1),h=f+(s+1)*(ta+1);for(let y=f;y<h;y++)u.expandByPoint(o.fromBufferAttribute(a,y));return u.expandByScalar(.01)}),r=new vt,i=new Pn;e.onBeforeRender=(c,l,u)=>{r.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(r);let f=-1,h=-1,y=0,v=0;for(let p=0;p<oa;p++)i.intersectsBox(n[p])&&(f<0?f=p:p-h-1>v&&(v=p-h-1,y=p),h=p);if(f<0){t.setDrawRange(0,0);return}const k=f+oa-h-1;k>=v&&(v=k,y=f),t.setDrawRange(y*$s,(oa-v)*$s)}}function Hm(e,t,a,s,o){const n=dt(st(e,"high coast")),r=t==="night",i=t==="dawn"||t==="dusk",c=new Ie(r?793650:i?3157063:1917009),l=new Ie(r?4279912:i?16163193:o?7508124:11060691),u=new Ie(r?5333893:i?16236702:13689578),f=new Zt;f.name="outer-islands";const h=Ym(),y=Xm(c,l,u,a,r,i,s,o),{smoothstep:v,clamp:k}=be,p=new Z,w=Math.PI*2;for(let M=0;M<3;M++){const g=[],z=[],m=142-36*M,d=Array.from({length:22},()=>[n()*w,.04+n()*.2,.018+n()*.153]);d.push([-.54,.23,.135],[-1.65,.2,.103]);const S=n()*w;for(let C=0;C<=_s;C++){const A=C%_s*w/_s;let F=0;for(const[E,j,_]of d){const N=Math.abs(A-E),O=Math.min(N,Math.abs(N-w));F=Math.max(F,_*Math.max(0,1-O/(j*1.5)))}const P=Math.cos(A*13+S)*.012+Math.sin(A*33+S)*.007+Math.sin(A*93+S)*.005+Math.sin(A*271+S)*.0022+Math.sin(A*471-S*3)*.0016+Math.sin(A*661+S)*84e-5,R=v(Math.abs(A-4.925),.03,.33),D=(F+P)*(1-.23*M)*(.17+.83*R)-.005*M,T=Math.sin(A*57+S)+.55*Math.sin(A*148)+.29*Math.sin(A*329);for(let E=0;E<=ta;E++){const j=E/ta,_=Math.min(1,j*1.25)-Math.max(0,j-.8)*5.4,N=m*(1+.17*(j-.75)+.045*Math.sin(A*9+S)+.014*T),O=A+.023*Math.sin(19*A+S)*(1-j),$=m*(D*_+.004*Math.sin(85*O+j*5)+.003*T-.008);p.set(Math.sin(O)*N,$,-Math.cos(O)*N),g.push(p.x,p.y,p.z);const W=k(.37+.25*T+.2*Math.cos(O*28+S),.04,.96);z.push($/m,W,M*.5)}}const x=new ut;x.setAttribute("position",new Ze(g,3)),x.setAttribute("aRelief",new Ze(z,3)),x.setIndex(h),x.setDrawRange(0,oa*$s);const b=new qe(x,y);Gm(b),f.add(b)}return f}function Xm(e,t,a,s,o,n,r,i){return new ht({uniforms:{uBlue:{value:e},uHaze:{value:t},uSnow:{value:a},uSun:{value:s},uSnowline:{value:r?.042:.126},uWeather:{value:i?.37:0},uGrazing:{value:n?1:0},uDay:{value:o?.19:1}},vertexShader:`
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
      }`,fog:!1,side:Bt,toneMapped:!1})}const Fa=wn,_c=4096,Xr=new Array(4);let Km=0;function Zm(e){return(e%24+24)%24}function Rf(e,t){return .8*e-.6*t}function a0(e,t){const a=e-(t-11)*2.8,s=Math.min(1,t/2,(24-t)/2),o=(n,r)=>Math.exp(-n*n/(r*r));return s*s*(3.3*o(a,a>0?3.6:7.5)-.74*o(a-6.1,5.1)-.52*o(a+11,4.5)+1.32*o(a+16,5.2))}const La=(e,t,a)=>a0(Rf(e,t),a);function Qm(e){const a=e.components.map(o=>{const n=.22*o.directionX*o.frequency,r=.22*o.directionY*o.frequency;return{c:o,sx:Math.sin(n),cx:Math.cos(n),sy:Math.sin(r),cy:Math.cos(r)}}),s={height:0,x:0,y:0};return(o,n,r,i)=>{let c=0,l=0,u=0;for(const{c:f,sx:h,cx:y,sy:v,cy:k}of a){const p=(o*f.directionX+n*f.directionY)*f.frequency-r*f.angularSpeed+f.phase,w=Math.sin(p),M=Math.cos(p);c+=Mn(w,M,f.steepness,f.amplitude),l+=Mn(w*y+M*h,M*y-w*h,f.steepness,f.amplitude),u+=Mn(w*k+M*v,M*k-w*v,f.steepness,f.amplitude)}return i!==void 0&&(c+=La(o,n,i),l+=La(o+.22,n,i),u+=La(o,n+.22,i)),s.height=c,s.x=(l-c)/.22,s.y=(u-c)/.22,s}}function Mn(e,t,a,s){const o=Math.max(0,e);return s*(e+.36*a*e*t+.22*a*(o*o*o-.1875))}function Jm(e,t){const a=e.y,s=Math.cos(a),o=Math.sin(a),n=Math.atan(t.x*s+t.y*o)*.38,r=Math.atan(t.y*s-t.x*o)*.32;e.set(e.x+r,a,e.z+n,"YZX")}let za;function e2(e,t=!0){const a=e.index.array,s=e.attributes.position.array,o=e.attributes.normal,n=o.array;if(t&&Fa&&s instanceof Float32Array&&n instanceof Float32Array&&s.length<=3*_c&&n.length===s.length&&a.length<=6*_c){const r=Fa.memory.buffer;if((!za||za.vertices.buffer!==r||za.vertices.length!==s.length||za.faces.length!==a.length)&&(za={faces:new Uint32Array(r,Fa.ocean_buffer(5,0),a.length),vertices:new Float32Array(r,Fa.ocean_buffer(6,0),s.length),out:new Float32Array(r,Fa.ocean_buffer(7,0),n.length)}),za.faces.set(a),za.vertices.set(s),Fa.ocean_normals(s.length/3,a.length)){n.set(za.out),o.needsUpdate=!0;return}}n.fill(0);for(let r=0;r<a.length;r+=3){const i=a[r]*3,c=a[r+1]*3,l=a[r+2]*3,u=s[l]-s[c],f=s[l+1]-s[c+1],h=s[l+2]-s[c+2],y=s[i]-s[c],v=s[i+1]-s[c+1],k=s[i+2]-s[c+2],p=f*k-h*v,w=h*y-u*k,M=u*v-f*y;n[i]+=p,n[i+1]+=w,n[i+2]+=M,n[c]+=p,n[c+1]+=w,n[c+2]+=M,n[l]+=p,n[l+1]+=w,n[l+2]+=M}for(let r=0;r<n.length;r+=3){const i=n[r],c=n[r+1],l=n[r+2],u=1/(Math.sqrt(i*i+c*c+l*l)||1);n[r]=i*u,n[r+1]=c*u,n[r+2]=l*u}o.needsUpdate=!0}function t2(e,t,a,s){const o=e.geometry,n=o.getAttribute("position"),r=new at(new Float32Array(n.count),1).setUsage(ot);for(let h=0;h<n.count;h++)r.setX(h,n.getZ(h));o.setAttribute("seaElevation",r);const i=h=>`attribute float seaElevation;
`+h.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=seaElevation;`),c=e.material,l=c.onBeforeCompile,u=c.customProgramCacheKey(),f=s&&!o.hasAttribute("surge");if(c.customProgramCacheKey=()=>u+(f?"-wave-tint":"-wave-height"),c.onBeforeCompile=(h,y)=>{l.call(c,h,y),h.vertexShader=i(h.vertexShader),f&&(h.uniforms.oceanBase={value:a},h.uniforms.inverseAmplitude={value:1/Math.max(.08,t.peakToTrough*.5)},h.vertexShader=`uniform vec3 oceanBase; uniform float inverseAmplitude;
`+h.vertexShader.replace("#include <color_vertex>",`
        float ratio=clamp(seaElevation*inverseAmplitude,-1.,1.);
        float cap=max(0.,ratio-.2);
        float shine=max(0.,ratio+.3)*.085+cap*cap*.25;
        vColor=oceanBase*(1.+min(0.,ratio)*.26)+shine*vec3(.53,.77,.87);
        `))},c.depthWrite){const h=new Oi({side:c.side,colorWrite:!1});h.customProgramCacheKey=()=>"displaced-water-depth",h.onBeforeCompile=y=>{y.vertexShader=i(y.vertexShader)},e.customDepthMaterial=h,c.addEventListener("dispose",()=>h.dispose())}return o2(o,t,a,s&&!f)}function o2(e,t,a,s,o=!0){const n=e.getAttribute("position"),r=e.getAttribute("color"),i=e.getAttribute("waveDetail")?.array,c=e.getAttribute("surge"),l=e.getAttribute("seaElevation");if(o&&Fa&&n.count>0&&n.count<=_c&&t.components.length<=3&&n.array instanceof Float32Array&&n.array.length===n.count*3&&(!s||r?.array.length===n.count*3)){let v=function(){const d=p.memory.buffer,S=(x,b=1)=>new Float32Array(d,p.ocean_buffer(x,w),b*n.count);return{position:S(0,3),detail:S(1),elevation:l?S(2):null,rise:c?S(3):null,tint:s?S(4,3):null}},k=function(){if(m.position.set(n.array),i?m.detail.set(i):m.detail.fill(1),!p.ocean_begin(w,n.count))throw new Error("Invalid ocean grid");for(const d of t.components)if(!p.ocean_wave(w,d.directionX,d.directionY,d.frequency,d.phase,d.angularSpeed,d.steepness,d.amplitude))throw new Error("Invalid wave count");Xr[w]=M};const p=Fa,w=Km++%Xr.length,M=Symbol(),g=(c?1:0)|(s?2:0),z=1/Math.max(.08,t.peakToTrough*.5);let m=v();return k(),(d,S)=>{if(m.position.buffer!==p.memory.buffer&&(m=v()),Xr[w]!==M&&k(),!p.ocean_step(w,d,S,g,z,a.r,a.g,a.b))throw new Error("Ocean grid was not prepared");n.array.set(m.position),m.elevation?(l.array.set(m.elevation),l.needsUpdate=!0):n.needsUpdate=!0,m.rise&&(c.array.set(m.rise),c.needsUpdate=!0),m.tint&&(r.array.set(m.tint),r.needsUpdate=!0)}}const u=new Float64Array(n.count),f=c?Float32Array.from(u,(v,k)=>Rf(n.getX(k),n.getY(k))):null,h=t.components.map(v=>{const k=new Float64Array(n.count),p=new Float64Array(n.count);for(let w=0;w<n.count;w++){const M=(n.getX(w)*v.directionX+n.getY(w)*v.directionY)*v.frequency+v.phase;k[w]=Math.sin(M),p[w]=Math.cos(M)}return{c:v,sin:k,cos:p}}),y=1/Math.max(.08,t.peakToTrough*.5);return(v,k)=>{u.fill(0);for(const{c:p,sin:w,cos:M}of h){const g=Math.cos(p.angularSpeed*v),z=Math.sin(p.angularSpeed*v),m=p.steepness;for(let d=0;d<u.length;d++){const S=w[d]*g-M[d]*z;u[d]+=Mn(S,M[d]*g+w[d]*z,m,p.amplitude)}}for(let p=0;p<n.count;p++){const w=i?.[p]??1,M=u[p]*w,g=f?a0(f[p],k)*w:0;if(c&&c.setX(p,g),n.setZ(p,M+g),l&&l.setX(p,M+g),!s)continue;const z=Math.min(1,Math.max(-1,M*y)),m=Math.max(0,z-.2),d=Math.max(0,z+.3)*.085+m*m*.25,S=1+Math.min(0,z)*.26;r.setXYZ(p,a.r*S+d*.53,a.g*S+d*.77,a.b*S+d*.87)}l?l.needsUpdate=!0:n.needsUpdate=!0,c&&(c.needsUpdate=!0),s&&(r.needsUpdate=!0)}}function a2(e,t){const a={value:0},s=dt(7712);t!=="tsunami"&&(f=>{const h=new Nu(1,1,1,84,44,!0),y=new ht({uniforms:{t:a},transparent:!0,depthWrite:!1,side:Bt,vertexShader:`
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
        }`}),v=new qe(h,y);v.frustumCulled=!1,v.renderOrder=2,e.add(v)})(t==="waterspout");const n=t==="tsunami"?3600:2200,r=new ut,i=new Float32Array(n*4);for(let f=0;f<i.length;f++)i[f]=s();r.setAttribute("position",new at(new Float32Array(n*3),3)),r.setAttribute("seed",new at(i,4));const c={value:0},l=new ht({uniforms:{t:a,crest:c},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),u=new ja(r,l);return u.frustumCulled=!1,u.renderOrder=3,e.add(u),f=>{a.value=f,c.value=a0((f-11)*2.8,f)}}const pa=256;let Ci,tu;function*s2(){let e=843291;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,a=new Uint8Array(pa*pa*4);for(let o=0;o<a.length;o+=4)a[o]=128,a[o+1]=128,a[o+3]=Math.round(255*t());function s(o,n,r,i,c,l,u){const f=Math.floor(n),h=Math.floor(r),y=Math.ceil(i),v=Math.ceil(c);for(let k=-v;k<=v;k++){const p=k/c,w=Math.round(l*k);for(let M=-y;M<=y;M++){const g=M/i,z=1-g*g-p*p;if(z<=0)continue;const m=((h+k&255)*pa+(f+w+M&255))*4+o,d=Math.min(1,z*3)*(.56+.44*t());a[m]=Math.max(0,Math.min(255,a[m]+u*d))}}}for(let o=0;o<740;o++){(o&15)===0&&(yield);const n=pa*t(),r=pa*t(),i=(t()-.5)*.9;s(0,n,r,5+t()*9,6+t()*14,i,(t()-.5)*78);for(let c=0;c<13;c++){const l=4+t()*8;s(1,n+t()*17-8,r+t()*17-8,.65+t()*1.28,l,i+.15*t(),(t()-.5)*144)}}yield;for(let o=0;o<38;o++){const n=pa*t(),r=pa*t();for(let i=0;i<15;i++){const c=(t()-.5)*31,l=(t()-.5)*19;s(2,n+c,r+l,1+t()*2.1,1.4+t()*2.6,.21+c*.03,122+t()*120)}}return a}function*Lf(){for(;!Ci;){const e=(tu??=s2()).next();if(!e.done){yield;continue}Ci=e.value,tu=void 0}return Ci}function n2(){const e=Ci??Gi(Lf()),t=new qi(e,pa,pa,Gc);return t.name="Deck watch · brush impressions",t.wrapS=t.wrapT=Ws,t.magFilter=ya,t.minFilter=xd,t.generateMipmaps=!0,t.needsUpdate=!0,t}const i2=[[8665139,13654824,15956513,16227400,12167072,16772050],[2106168,3159630,3490407,3232364,5327716,6911367],[10449246,12749939,12494247,15051912,14337729,16772829],[2132595,4960909,8832592,9813051,13094234,6669235],[9004377,10197144,12623747,15308121,16760699,16113605],[10248512,13013857,12429725,15182967,15979415,16772041]],r2=i2.flat().map(e=>"vec3("+new Ie(e).toArray().map(t=>t.toFixed(5)).join(",")+")"),c2=`
vec3 sailorFur(vec3 base) {
  const vec3 swatch[36]=vec3[36](${r2.join(",")});
  int family=int(sailorForm.x);
  int index=int(clamp(crewEmotion.x*6.,0.,5.));
  vec3 colour=swatch[family*6+index];
  if(sailorForm.z==2.)return mix(base,colour*.41,.51);
  return colour;
}
`,l2=`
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
`,u2={captain:{id:0,coat:1456473,cap:16775910,scarf:16760642},lookout:{id:1,coat:15313999,cap:1808792,scarf:1078654},signal:{id:2,coat:16766008,cap:16143392,scarf:14830098},engineer:{id:3,coat:1475960,cap:16758314,scarf:2633804},deckhand:{id:4,coat:2319524,cap:13776933,scarf:16339253},medic:{id:5,coat:6739634,cap:7856583,scarf:1533298}},f2=["fox","penguin","rabbit","tree frog","cat","pup"],h2=[15956513,3159630,16772829,9813051,16113605,16772041],d2={fair:0,rain:1,cold:2,storm:3,heat:4},ct={neutral:0,joy:1,grumpy:2,surprise:3,focus:4,worried:5,tired:6,relieved:7,angry:8},_t=1517117,Ot=16772553,Kt=16760644,zs=16732457,Kr=0,p2=1,m2=2,g2=4,v2=6,ou=7,y2=8,au=12,As=13,ua=14,pi=15,mi=16,Zr=17,gi=18,w2=19,su=28,nu=29,iu=1,Qr=2,ru=3,Jr=4,ec=5,x2=6,vi=7,b2=8,yi=9,tc=10,cu=11;function M2(e,t=!1,a,s="fair",o){const{id:n,coat:r,cap:i,scarf:c}=u2[e],l=a??n,u=f2[l],f=h2[l],h=e==="captain",y=e==="lookout",v=e==="signal",k=e==="engineer",p=e==="deckhand",w=e==="medic",M=s==="rain"||s==="storm",g=s==="cold",z=s==="heat",m=s==="storm",d=M||g,S=[],x=[],b=[],C=[],A=[],F=new Ie;let P=Kr;function R(Q,fe,ye,ge,he,K=0){const J=x.length/3;return x.push(Q,fe,ye),t&&he===iu&&(d||z)&&fe>.13&&fe<.48&&(ge=z?Ot:r),F.setHex(ge),b.push(F.r,F.g,F.b),C.push(P,he,n,Math.round(K*256)),S.push(l,d2[s],ge===f?1:ge===15180384||ge===14391642||ge===6435115?2:0),J}function D(Q,fe,ye=0,ge=10,he=5){const K=t?he:ge;let J=-1,le=!1;for(const[ve,H,re,ne,pe]of Q){const ze=x.length/3,je=!ne||!pe;for(let Ee=0;Ee<(je?1:K);Ee++){const Ne=Ee*Math.PI*2/K;R(H+ne*Math.cos(Ne),ve,re+pe*Math.sin(Ne),fe,ye)}if(J>=0)for(let Ee=0;Ee<K;Ee++){const Ne=(Ee+1)%K;le||A.push(J+Ee,je?ze:ze+Ee,J+Ne),je||A.push(le?J:J+Ne,ze+Ee,ze+Ne)}J=ze,le=je}}function T(Q,fe,ye,ge,he,K,J,le=0,ve=8){D((t?[-1,0,1]:le===cu||le===au||le===mi||le===Qr?[-1,-.74,-.31,.31,.74,1]:[-1,-.47,.47,1]).map(re=>{const ne=Math.sqrt(1-re*re);return[fe+re*he,Q,ye,ne*ge,ne*K]}),J,le,ve,4)}function E(Q,fe,ye,ge,he=0,K=ye,J=7){const le=t?4:Math.max(4,Math.round(J*.72)),ve=new Z().fromArray(fe).sub(new Z().fromArray(Q)).normalize(),H=new Z(0,1,0);Math.abs(ve.y)>.93&&H.set(1,0,0),H.cross(ve).normalize();const re=new Z().crossVectors(ve,H),ne=x.length/3;for(const pe of[Q,fe]){const ze=he===Jr?Math.hypot(pe[0]-.024,pe[1]-.44,Math.abs(pe[2])-te*.93):0;for(let je=0;je<le;je++){const Ee=Math.PI*2*je/le,Ne=pe===Q?ye:K,Ve=Ne*Math.cos(Ee),Be=Ne*Math.sin(Ee);R(pe[0]+Ve*H.x+Be*re.x,pe[1]+Ve*H.y+Be*re.y,pe[2]+Ve*H.z+Be*re.z,ge,he,ze)}}for(let pe=0;pe<le;pe++){const ze=ne+(pe+1)%le,je=ne+pe;A.push(je,ze,je+le,je+le,ze,ze+le),pe>0&&pe<le-1&&A.push(ne,ze,je,ne+le,je+le,ze+le)}}function j(Q,fe,ye,ge,he,K,J,le=0){const ve=x.length/3;for(let H=0;H<8;H++)R(Q+(H&1?ge:-ge),fe+(H&2?he:-he),ye+(H&4?K:-K),J,le);for(const[H,re,ne,pe]of[[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4],[0,2,3,1],[4,5,7,6]])A.push(ve+H,ve+re,ve+ne,ve+H,ve+ne,ve+pe)}const _=15051337,N=16767874,O=9192750,$=5451570,W=11981276,V=1401211,G=16177556;function Y(Q,fe,ye,ge,he,K,J,le,ve=0){const H=x.length/3;for(const re of[-1,1])for(const[ne,pe]of[[ge-J,K],[-ge+J,K],[-ge,K-J],[-ge,-K+J],[-ge+J,-K],[ge-J,-K],[ge,-K+J],[ge,K-J]])R(Q+ne,fe+he*re,ye+pe,le,ve);for(let re=0;re<8;re++){const ne=H+re,pe=H+(re+1)%8;A.push(ne,ne+8,pe,pe,ne+8,pe+8),re>0&&re<7&&A.push(H,ne,pe,H+8,pe+8,ne+8)}}function ie(Q,fe,ye,ge=0){const he=Q.map(J=>new Z(...J));let K=new Z(0,1,0);for(let J=0;J<he.length;J++){const le=he[Math.max(0,J-1)],ve=he[Math.min(J+1,he.length-1)],H=new Z().subVectors(ve,le).normalize();Math.abs(K.dot(H))>.985&&(K=Math.abs(H.x)<.8?new Z(1,0,0):new Z(0,0,1));const re=new Z().crossVectors(H,K).normalize();K=new Z().crossVectors(re,H);const ne=x.length/3;for(const pe of[K,re,K.clone().negate(),re.clone().negate()]){const ze=he[J].clone().addScaledVector(pe,fe);R(ze.x,ze.y,ze.z,ye,ge)}if(J>0)for(let pe=0;pe<4;pe++){const ze=ne+pe,je=ne+(pe+1)%4;A.push(ze-4,je-4,ze,ze,je-4,je)}}}const oe=l===0,ee=l===1,ce=l===2,L=l===3,B=l===4,X=l===5,ue=oe?6435115:ee?Kt:f,ae=(Q,fe,ye,ge,he=16,K=7)=>D(t?fe:Q,ye,ge,he,K);if(P=v2,oe)ae([[.13,-.154,0,0,0],[.174,-.275,0,.139,.114],[.282,-.383,0,.148,.137],[.404,-.46,0,.118,.115],[.52,-.48,0,.069,.064],[.636,-.531,0,0,0]],[[.118,-.188,0,0,0],[.261,-.341,0,.195,.155],[.42,-.459,0,.12,.117],[.617,-.529,0,0,0]],f,vi,9,4);else if(B||X){const Q=[[.145,-.146,0,0,0],[.2,-.292,0,.107,.068],[.307,-.391,0,.071,.059],[.46,-.378,0,.055,.056],[.534,-.344,0,0,0]];ae(Q,[Q[0],Q[1],Q[2],Q[4]],X?14391642:f,vi,7,4)}else ee?D([[.109,-.189,0,0,0],[.165,-.292,0,.136,.103],[.226,-.195,0,0,0]],f,vi,7,4):L||T(-.254,.228,0,.108,.108,.102,Ot,vi);P=p2;const te=L?.379:ee?.348:ce?.273:.308,Me=L?.324:ce?.239:.283,Fe=B?.351:oe?.322:X?.302:ce?.274:ee?.283:.31,de=oe?.382:ee?.255:X?.301:.272,ke=ce?.786:L?.826:.893,se=ce?.623:L?.756:.709,me=ce?.565:L?.636:.641,we=[[.066,-.013,0,0,0],[.094,-.015,0,Me*.62,te*.67],[.176,-.018,0,Me*.92,te*.94],[.314,.003,0,Me*1.086,te*1.04],[.472,.006,0,Me,te],[me-.068,.003,0,Me*.886,Fe*.94],[me,.002,0,de,Fe],[se,.004,0,oe?.281:.254,Fe*.954],[se+(ke-se)*.58,-.009,0,.204,Fe*.8],[ke-.013,-.017,0,.126,Fe*.48],[ke,-.014,0,0,0]],Te=x.length;if(ae(we,[we[0],we[2],we[3],we[5],we[7],we[10]],f,iu,16,7),oe)for(let Q=Te;Q<x.length;Q+=3)x[Q+1]===me&&(x[Q]*=x[Q]<0?.62:1-.31*Math.min(1,Math.abs(x[Q+2])*6.3));ee?D([[.59,.261,0,0,0],[.645,.29,0,.109,.078],[.674,.26,0,.051,.057],[.687,.204,0,0,0]],Kt,Qr,7,4):L||T(de+.006,me+.01,0,oe?.038:.022,oe?.032:.021,oe?.044:.026,B||ce?10437702:2694953,Qr,9);for(const Q of[-1,1]){if(!t){const fe=L?.224:oe?.257:ee?.229:B?.245:.235,ye=L?.766:se,ge=L?.242:ee?.123:oe?.127:B?.096:.117,he=L?.046:X?.039:ee?.036:B?.026:oe?.03:.033;if(T(fe,ye,ge*Q,he*.86,he*1.09,he,2167834,au,12),oe||B)for(let K=0;K<2;K++){const J=Fe-.041,le=(B?.582:.588)+K*.034,ve=(oe?.064:.055)*(1-.18*K);D([[le-.036,.032,Q*(J-.025),0,0],[le-.004,.04,Q*J,.055,.04],[le+.023,.021,Q*(J+.01),.036,.029],[le+.021,-.036,Q*(J+ve),0,0]],oe?16770748:f,As,6)}if(B)for(let K=0;K<3;K++){const J=.634-.019*K;E([.201,J,Q*.184],[.181-.029*K,J+.025-.023*K,Q*(.397-.021*K)],.004,6832699,0,.0016,5)}}if(ce||oe||B){const fe=ce?.661:.762,ye=ce?.167:B?.285:.237,ge=1,he=ce?.123:.179,K=fe+(ce?.134:.07),J=[[fe-.066,-.024,Q*he,0,0],[K,-.024,Q*he,.087,ce?.082:.104],[ge-.067,-.041,Q*ye,.058,ce?.061:.046],[ge,-.062,Q*ye,0,0]];ae(J,[J[0],J[1],J[3]],f,tc,8,4),t||D([[K-.032,.061,he*Q,0,0],[K+.005,.062,(he+.008)*Q,.012,.057],[ge-.068,.013,ye*Q,.014,.03],[ge-.022,-.027,ye*Q,0,0]],oe?7484208:16031117,tc,6)}else if(L)T(.103,.762,.242*Q,.124,.134,.128,f,cu,12);else if(X){const fe=[[.525,-.01,.361*Q,0,0],[.555,.011,.345*Q,.077,.069],[.664,-.027,.312*Q,.119,.089],[.79,-.069,.253*Q,.086,.072],[.84,-.086,.153*Q,0,0]];ae(fe,[fe[0],fe[2],fe[4]],15180384,tc,8,4)}}for(const Q of[-1,1])if(v){const fe=x.length;if(t)T(0,.639,.27*Q,.077,.081,.045,_t);else{const he=(K,J,le,ve,H=0)=>E([.004,.636,K*Q],[.004,.636,J*Q],le,ve,H,le,13);he(.236,.292,.088,_t),he(.29,.302,.09,W,21),he(.301,.327,.081,i),he(.326,.337,.059,10893349),he(.336,.342,.048,_t),he(.341,.347,.023,N,21),ie([[0,.66,.328*Q],[0,.745,.281*Q],[0,.793,.205*Q],[0,.802,.101*Q],[0,.79,0]],.018,_t);for(const K of[-1,1])E([0,.743,.283*Q],[.064*K,.661,.314*Q],.011,W,21),E([.064*K,.661,.31*Q],[.064*K,.661,.336*Q],.014,_,21);Q>0&&(ie([[.045,.607,.332],[.154,.541,.256],[.224,.508,.133],[.267,.515,.067]],.009,_t),E([.256,.514,.095],[.274,.514,.036],.019,_t,0,.022),E([.269,.514,.048],[.273,.514,.038],.023,_,21))}const ye=se-.623,ge=(L?.387:X?.374:Fe)-.274;for(let he=fe;he<x.length;he+=3)x[he+1]+=ye,x[he+2]+=ge*Q*Math.min(1,Math.abs(x[he+2])/.19),x[he]>.21&&(x[he]+=de-.272)}if(v&&!ce&&!oe&&!B){const Q=L?.823:.862,fe=[[Q-.046,-.027,0,0,0],[Q,-.027,0,.168,.162],[.923,-.026,0,.17,.154],[.976,-.023,0,.104,.103],[1,-.023,0,0,0]];ae(fe,[fe[0],fe[1],fe[4]],i,ec,10,4)}if((M||z)&&!t){const Q=ce?.747:L?.818:.849,fe=z?16507050:m?16756009:r,ye=z?.306:M?.258:.193;if(!v&&!k){const ge=x.length;D([[Q-.009,-.023,0,.164,.136],[Q-.005,-.044,0,ye,.245],[Q+.008,-.044,0,ye,.245],[Q+.021,-.023,0,.159,.142]],fe,gi,16);for(let he=ge;he<x.length;he+=3)x[he+1]-=.103*Math.max(0,-x[he]-.072);M&&D([[Q-.204,-.229,0,.043,.147],[Q-.164,-.234,0,.051,.184],[Q-.078,-.201,0,.066,.207],[Q,-.149,0,.075,.175]],fe,Zr,12)}}if(!v){const Q=x.length,fe=k?.805:.841,ye=1,ge=h?.144:k?.194:.168,he=h||k,K=p?-.082:h?.044:-.031,J=[[fe-.039,0,K,0,0],[fe,0,K,ge,ge*.91],[fe+.042,0,K,ge*1.03,ge*.94],[ye-.038,he?.02:-.041,K,ge*(h?1.16:.82),ge*(h?1.08:.79)],[ye,0,K,0,0]];if(ae(J,[J[0],J[1],J[3],J[4]],i,ec,11,5),he&&T(.121,fe+.013,K,.113,.016,.131,h?_t:i,0,9),!t)if(y&&T(-.091,.975,-.036,.048,.025,.045,c,pi),h){const H=[];for(let re=-5;re<=5;re++){const ne=re*.23;H.push([.009+.149*Math.cos(ne),.888-.024*Math.cos(ne),K+.143*Math.sin(ne)])}for(let re=1;re<H.length;re++)E(H[re-1],H[re],.0064,16759889,ua,.0064,5);for(const re of[H[0],H[10]])T(...re,.012,.012,.013,Kt,ua);E([.169,.918,K],[.189,.918,K],.041,15177774,ua,.035,16),E([.189,.918,K],[.193,.918,K],.028,1263443,0,.028,14);for(const re of[-1,1])E([.194,.918,K],[.194,.918+.023*re,K],.009,Ot,ua,.001,5),E([.194,.918,K],[.194,.918,K+.021*re],.009,Kt,ua,.001,5)}else if(k){D([[.814,0,K,.192,.169],[.823,0,K,.213,.195],[.834,0,K,.201,.19],[.844,0,K,.183,.171]],15110422,ua,16);for(const H of[-1,1])E([.149,.854,K+.072*H],[.135,.942,K+.054*H],.012,Kt,0,.016),E([.135,.942,K+.054*H],[0,.985,K+.043*H],.016,Kt,0,.012)}else D([[fe+.003,0,K,.162,.151],[fe+.012,0,K,.183,.169],[fe+.049,0,K,.184,.17],[fe+.061,0,K,.161,.145]],i,ec,18),(p||y)&&(E([.169,fe+.034,K],[.191,fe+.034,K],.027,Kt,ua,.024,12),T(.192,fe+.034,K,.004,.014,.014,r));const le=ce?.102:0,ve=1-le*.22;for(let H=Q;H<x.length;H+=3)x[H+1]-=L&&!k?(1-x[H+1])*.225:le,x[H+2]*=ve}P=Kr;const Ce=(ce?.46:.506)-(g?.035:M?.011:0),_e=ce?.265:L?.347:.304;if(!t&&d){const Q=g?.032:m?.023:.014,fe=Me*1.09+Q,ye=te*1.04+Q,ge=[[.149,-.011,0,Me*.84,te*.94],[.178,-.012,0,Me*.98+Q,te+Q],[.269,-.006,0,fe,ye],[.331,.003,0,fe+.005,ye+.006],[.429,.004,0,Me*1.044+Q,te*1.017+Q],[Ce-.014,.005,0,_e,te*1.03],[Ce+.003,0,0,_e*.86,te*.88]];if(g&&ge.splice(3,0,[.305,0,0,fe-.017,ye-.018]),D(ge,r,Zr,16),g)D([[Ce-.071,0,0,_e*.92,te],[Ce-.056,.006,0,_e+.032,te+.051],[Ce-.023,.008,0,_e+.025,te+.044],[Ce+.004,0,0,_e*.83,te]],c,gi,16),D([[Ce+.006,0,0,_e*.98,te*1.042],[Ce+.034,0,0,_e+.016,te+.03],[Ce+.061,0,0,_e*.965,te*1.065],[Ce+.069,0,0,_e*.87,te*.91]],Ot,As,16);else if(m){for(const he of[-1,1]){const K=he*te*.48;D([[.229,fe*.76,K,0,0],[.257,fe*.795,K,.057,.09],[.386,fe*.775,K,.062,.098],[.467,_e*.807,K,.043,.076],[.492,_e*.743,K,0,0]],zs,gi,8),E([fe*.932,.352,K-.057],[fe*.932,.352,K+.057],.012,Ot,21,.012,5)}j(fe+.011,.301,0,.012,.02,.096,_t),Y(fe+.022,.301,0,.014,.028,.034,.008,_,21)}if(!p&&!m)for(const he of[.249,.342,.413]){const K=fe-(he>.4?.016:0);E([K-.008,he,0],[K+.023,he,0],.015,_t,0,.014,8),E([K+.022,he,0],[K+.026,he,0],.01,N,21,.008,8)}}else!t&&z&&D([[.256,0,0,Me*1.073,te*1.04],[.287,.001,0,Me*1.124,te*1.07],[.411,.003,0,Me*1.094,te*1.046],[Ce-.008,.003,0,_e,te*1.03]],r,Zr,16);if(t)T(.004,Ce,0,_e*1.03,.057,te*1.08,r,ru);else if(D([[Ce-.049,.004,0,_e*.97,te*1.052],[Ce-.011,.005,0,_e,te*1.061],[Ce+.027,.004,0,_e*.951,te*1.026],[Ce+.037,0,0,_e*.75,te*.76]],r,ru,16),(h||p||y)&&!d){T(_e,Ce-.023,0,.043,.034,.046,c,pi,10);for(const Q of[-1,1])D([[Ce-.173+Q*.025,_e+.054,.079*Q,0,0],[Ce-.131+Q*.02,_e+.049,.059*Q,.013,.042],[Ce-.079,_e+.03,.023*Q,.016,.029],[Ce-.022,_e,.005*Q,0,0]],c,pi,7);E([_e+.04,Ce-.024,0],[_e+.046,Ce-.024,0],.016,Kt,ua,.014,10)}for(const Q of[0,1]){const fe=Q*2-1;P=m2+Q;const ye=(L?.216:.137)*fe;if(d){const H=ee?.135:.1,re=ee?.089:.074;ae([[0,.031,ye,0,0],[.003,.031,ye,H,re],[.041,.036,ye,H,re],[.075,.009,ye,.071,.066],[.139,0,ye,.064,.068],[.145,0,ye,0,0]],[[0,.035,ye,0,0],[.04,.036,ye,H,re],[.143,0,ye,0,0]],_t,w2,8,4),t||E([0,.089,ye],[0,.113,ye],.074,g?Ot:Kt,g?As:gi,.073,8)}else if(E([0,.035,ye],[0,.151,ye*.92],.044,ue,0,.065,6),T(.039,.04,ye,ee?.13:.085,.04,ee?.091:.063,ue,mi,9),!t)for(let H=-1;H<=1;H++){const re=ee?.056:.033;T((ee?.133:.091)-Math.abs(H)*.012,.025,ye+re*H,ee?.058:.034,.023,ee?.038:.022,ue,As,6)}P=g2+Q;const ge=[.024,.44,te*.93*fe];let he=[.145,.274,(te+.023)*fe];v&&(he=[.115,.438,.427*fe]),h&&Q&&(he=[.105,.608,.392]),k&&Q&&(he=[.29,.355,.293]);const K=L?.242:ee?.123:oe?.127:B?.096:.117,J=L?.766:se;y&&Q&&(P=ou,he=[.33,J-.093,K+.017]),p&&(he=[.32,.332,.183*fe]),w&&(he=Q?[.26,.388,.228]:[.172,.334,-.29]);const le=d?g?c:_t:ee?f:ue,ve=y&&Q?[.242,.425,.264]:[ge[0]*.4+he[0]*.6,ge[1]*.4+he[1]*.6,ge[2]*.4+he[2]*.6+.025*fe];if(t)E([.02,.44,te*.76*fe],he,.086,d?r:le,0,.05);else{const H=g?.086:M?.081:.072;E(ge,ve,H,r,Jr,H-.008,11),E(ve,he,H-.008,d?r:le,d?Jr:mi,d?.058:.048,10);const re=pe=>[ve[0]+(he[0]-ve[0])*pe,ve[1]+(he[1]-ve[1])*pe,ve[2]+(he[2]-ve[2])*pe],ne=d?.47:0;if(E(re(ne),re(ne+(z?.28:.16)),H,z||g?Ot:h?Kt:c,h?ua:pi,H-.003,11),T(...he,.059,.058,.055,le,mi,10),h&&Q&&!d){T(he[0]+.053,he[1],he[2],.013,.029,.028,13922149,As);for(let pe=-1;pe<=1;pe++){const ze=he[1]+.044-.011*Math.abs(pe);T(he[0]+.02,ze,he[2]+.034*pe,.037,.026,.022,ue,As),T(he[0]+.055,ze,he[2]+.034*pe,.009,.012,.011,16621709)}}}if(v&&o==="flags")if(E([.115,.438,.35*fe],[.164,.438,.747*fe],.014,O,24,.012),t)j(.15,.36,.655*fe,.012,.079,.09,fe>0?zs:Kt,su);else{E([.164,.438,.737*fe],[.167,.438,.766*fe],.018,_,21,.015);for(const H of[!1,!0]){const re=x.length/3;for(let ne=0;ne<=4;ne++){const pe=.431-.047*ne;for(let ze=0;ze<3;ze++){const je=.534+.097*ze;if(R(.135+.012*ze+.016*Math.sin(ne*2.46+ze*.54),pe+.009*Math.sin(ne+ze),je*fe,fe>0?zs:Kt,su),!ne||!ze)continue;const Ee=re+ne*3+ze;H?A.push(Ee-1,Ee-3,Ee-4,Ee-1,Ee,Ee-3):A.push(Ee-4,Ee-3,Ee-1,Ee-3,Ee,Ee-1)}}}}else if(v)if(t)E(he,[.153,.438,.681*fe],.022,zs,yi,.029);else{const H=(re,ne,pe,ze,je=0)=>E([.115+.15*(re-.427),.438,re*fe],[.115+.15*(ne-.427),.438,ne*fe],pe,ze,je,pe,8);H(.346,.51,.025,_t),H(.343,.363,.033,W,21),H(.477,.514,.034,V),H(.495,.504,.036,N,21),H(.512,.677,.027,zs,yi),H(.532,.546,.028,Ot,21),H(.65,.661,.028,Ot,21),H(.677,.688,.028,_t),ie([[.107,.438,.352*fe],[.114,.375,.361*fe],[.107,.361,.394*fe],[.117,.403,.432*fe]],.006,O)}if(h&&!Q){const H=re=>[he[0]+.92*re,he[1]+.31*re,he[2]-.17*re];if(E(H(-.153),H(.157),.044,Ot,25,.044,11),t)continue;for(const re of[-1,1])E(H(.086*re),H(.107*re),.049,V,0,.049,10),E(H(.096*re),H(.101*re),.05,N,21,.05,10);E(H(.157),H(.16),.034,O),E(H(.16),H(.163),.028,G),E(H(.163),H(.166),.016,$),ie([H(.09),[.246,.283,-.388],[.208,.232,-.402],[.179,.246,-.39],H(.09)],.005,_,21)}if(k&&Q&&t&&o==="lantern")E(he,[he[0],he[1]+.123,he[2]],.032,_t,0,.044),T(he[0],he[1]+.16,he[2],.089,.087,.089,Kt,yi);else if(k&&Q&&t&&o==="clipboard")j(.342,.394,.228,.02,.135,.096,Ot,nu);else if(k&&Q&&o==="lantern"){const[H,re,ne]=he;E([H,re-.046,ne],[H,re+.094,ne],.032,_t,0,.027),D([[re+.062,H,ne,.023,.023],[re+.092,H,ne,.072,.072],[re+.111,H,ne,.074,.074],[re+.219,H,ne,.066,.066],[re+.235,H,ne,.052,.052]],Kt,yi,8),E([H,re+.208,ne],[H,re+.253,ne],.086,V,21,.047,10);{E([H,re+.074,ne],[H,re+.105,ne],.081,_,21,.079,10);for(const pe of[-1,1])E([H,re+.093,ne+.077*pe],[H,re+.21,ne+.069*pe],.009,_,21),E([H+.077*pe,re+.093,ne],[H+.069*pe,re+.21,ne],.007,_,21)}}else if(k&&Q&&o==="clipboard"){const H=x.length;Y(.342,.394,.228,.02,.135,.096,.014,O,24),Y(.363,.394,.228,.005,.113,.081,.004,Ot,nu),j(.371,.504,.228,.011,.015,.05,_,21),j(.381,.505,.228,.005,.007,.031,_t),E([.352,.488,.323],[.375,.322,.338],.009,Kt),E([.375,.322,.338],[.378,.295,.341],.009,Ot,0,.001);for(let re=H;re<x.length;re+=3)x[re]-=.21*(x[re+1]-.394)}else if(k&&Q){const H=(re,ne=0,pe=0)=>[he[0]+.446*re+.716*ne+.537*pe,he[1]+.895*re-.357*ne-.268*pe,he[2]-.6*ne+.8*pe];if(E(H(-.117),H(.169),.019,W,21,.025),t)for(const re of[-1,1])E(H(.151),H(.219,.048*re),.018,W,21);else{E(H(-.103),H(.084),.028,V,0,.028,9);for(const Ve of[-.105,-.083,.063,.083])E(H(Ve),H(Ve+.011),.029,_,21,.029);const re=Array.from({length:11},(Ve,Be)=>H(-.137+.028*Math.cos(Be*.62832),.028*Math.sin(Be*.62832)));ie(re,.011,W,21);const ne=[[.109,-.015],[.155,-.068],[.201,-.072],[.234,-.045],[.184,-.032],[.164,.001],[.188,.037],[.244,.027],[.222,.067],[.168,.082],[.12,.032]],pe=x.length/3,ze=ne.length;for(const Ve of[-1,1])for(const[Be,Ue]of ne)R(...H(Be,Ue,Ve*.022),W,21);const je=ne.map(([Ve,Be])=>new At(Be,Ve)),Ee=Ml.isClockWise(je),Ne=Ml.triangulateShape(je,[]);for(const[Ve,Be,Ue]of Ne)A.push(pe+Ue,pe+Be,pe+Ve,pe+ze+Ve,pe+ze+Be,pe+ze+Ue);for(let Ve=0;Ve<ze;Ve++){const Be=pe+Ve,Ue=pe+(Ve+1)%ze;Ee?A.push(Be,Be+ze,Ue,Ue,Be+ze,Ue+ze):A.push(Be,Ue,Be+ze,Ue,Ue+ze,Be+ze)}E(H(.138,0,-.035),H(.138,0,.035),.022,_,21,.022,10),E(H(.138,0,-.037),H(.138,0,.037),.012,_t)}}}if(P=p?y2:Kr,p&&o==="rope")if(t)T(.37,.318,0,.075,.141,.174,G,23);else{for(let Q=0;Q<5;Q++){const fe=[];for(let ye=0;ye<=16;ye++){const ge=ye*Math.PI/8;fe.push([.374+.009*Math.sin(ge*2+Q)-.007*Q,.307+(.151-.012*Q)*Math.cos(ge),(.2-.012*Q)*Math.sin(ge)])}ie(fe,.022,G,23)}for(const Q of[-.022,0,.022])E([.358,.368,Q],[.358,.471,Q],.034,V,0,.027);ie([[.388,.415,.047],[.406,.337,.09],[.39,.221,.074],[.407,.184,.028],[.405,.202,-.046]],.018,G,23)}else if(p&&o==="supplies")if(t)j(.371,.31,0,.093,.113,.163,11957054);else{Y(.371,.3,0,.1,.089,.169,.011,O,20);for(const Q of[.219,.28,.341,.402])Y(.371,Q,0,.11,.026,.178,.009,15248482,20);for(const Q of[-1,1]){j(.483,.309,.147*Q,.009,.121,.021,O,24);for(const fe of[.219,.402])E([.491,fe,.147*Q],[.497,fe,.147*Q],.011,_,21);T(.375,.401,.086*Q,.062,.059,.067,Q>0?zs:Kt,0,9),T(.382,.457,.069*Q,.021,.009,.037,5744723)}}else if(p&&t)j(.38,.32,0,.087,.107,.163,14261592,b2);else if(p){Y(.38,.312,0,.096,.097,.168,.017,13076294,20),Y(.38,.229,0,.099,.017,.171,.018,O,24),Y(.38,.401,0,.099,.023,.171,.018,15644008,20),Y(.38,.383,0,.1,.005,.172,.017,$);for(const Q of[-1,1]){const fe=.115*Q;j(.38,.322,fe,.102,.11,.019,V);for(const ye of[-.008,.008])ie([[.283,.244,fe+ye],[.282,.422,fe+ye],[.298,.437,fe+ye],[.469,.437,fe+ye],[.488,.421,fe+ye],[.488,.228,fe+ye],[.475,.214,fe+ye],[.31,.214,fe+ye]],.006,G,23);j(.489,.286,fe,.007,.022,.025,_,21),j(.496,.286,fe,.003,.013,.016,O),j(.499,.289,fe,.003,.005,.017,N,21),ie([[.305,.349,.167*Q],[.32,.353,.204*Q],[.406,.353,.204*Q],[.429,.349,.167*Q]],.009,$),j(.409,.301,.169*Q,.042,.025,.004,Ot,25)}j(.48,.321,0,.004,.049,.078,Ot,22),E([.484,.285,-.061],[.493,.285,-.061],.023,11284532,0,.022,12),E([.493,.285,-.061],[.495,.285,-.061],.013,15688516);for(let Q=0;Q<3;Q++){const fe=.061-.014*Q;ie(Array.from({length:13},(ye,ge)=>{const he=ge*Math.PI/6;return[.38+fe*Math.cos(he),.435+.003*Q,fe*Math.sin(he)]}),.009,G,23)}j(.381,.439,.045,.013,.012,.033,O),ie([[.439,.434,0],[.46,.433,-.046],[.481,.422,-.077],[.491,.374,-.099]],.008,G,23)}if(w&&t)j(.146,.249,-.324,.111,.094,.065,1792373,x2);else if(w){Y(.146,.231,-.323,.124,.092,.066,.021,O,24),Y(.146,.158,-.323,.126,.019,.067,.019,$),Y(.146,.306,-.323,.128,.035,.071,.018,V,24),Y(.146,.278,-.391,.105,.044,.009,.008,V,24),j(.146,.235,-.399,.1,.005,.005,11102780),E([.146,.27,-.4],[.146,.27,-.41],.05,Ot,26,.05,13),E([.269,.245,-.319],[.278,.245,-.319],.044,Ot,26,.044,13);for(const fe of[-.079,.079]){const ye=.146+fe;j(ye,.25,-.399,.014,.073,.008,$),j(ye,.23,-.407,.02,.018,.006,_,21),j(ye,.23,-.412,.012,.01,.004,O),j(ye,.23,-.416,.002,.012,.002,N,21),E([ye,.294,-.406],[ye,.294,-.412],.008,N,21)}ie([[.061,.333,-.327],[.083,.371,-.327],[.209,.371,-.327],[.231,.333,-.327]],.012,$);const Q=[[.174,.335,-.348],[.244,.359,-.26],[.301,.407,-.108],[.302,.437,.004],[.254,.499,.135],[.13,.533,.219],[.023,.527,.273]];ie(Q,.022,O,24),ie(Q.map(([fe,ye,ge])=>[fe+.016,ye+.004,ge]),.0055,G),E([.295,.396,-.145],[.308,.411,-.091],.026,_,21)}if(y){const Q=x.length;if(P=ou,t)E([.213,.71,.123],[.51,.71,.123],.049,_t,0,.062,9),E([.462,.71,.123],[.535,.71,.123],.086,_,21);else{const ge=(he,K,J,le,ve=21,H=J)=>E([he,.71,.123],[K,.71,.123],J,le,ve,H,12);ge(.194,.234,.055,_t,0,.05),ge(.233,.312,.04,_),ge(.247,.261,.047,N),ge(.296,.442,.052,O,24,.061);for(const he of[.292,.31,.392,.421])ge(he,he+.012,.061+(he-.292)*.05,_);ge(.428,.497,.07,V,0,.08),ge(.49,.538,.082,_),ge(.528,.543,.084,N),ge(.542,.546,.073,_t,0),ge(.546,.552,.063,1459816,27,.057),T(.552,.728,.109,.005,.016,.018,10022632,21),T(.552,.741,.133,.004,.007,.007,Ot,21),ie([[.301,.666,.162],[.321,.576,.209],[.384,.543,.205],[.445,.578,.19],[.475,.66,.17]],.008,$),E([.455,.763,.133],[.455,.8,.133],.029,_,21,.031,8),E([.455,.791,.133],[.455,.805,.133],.032,_t,0,.031,10)}const fe=(L?.242:ee?.123:oe?.127:B?.096:.117)-.123,ye=(L?.766:se)-.71;for(let ge=Q;ge<x.length;ge+=3)x[ge+1]+=ye,x[ge+2]+=fe}const We=new ut;return We.name="watch-"+e+"-"+u,We.setAttribute("position",new Ze(x,3)),We.setAttribute("color",new Ze(b,3)),We.setAttribute("sailorForm",new yc(S,3)),We.setAttribute("sailorPiece",new yc(C,4)),We.setIndex(A),We.computeVertexNormals(),We.computeBoundingBox(),We.computeBoundingSphere(),We.boundingSphere.radius+=.13,We}function Ef(e){return e.replace("void main() {",`void main() {
    mat4 watchFrame=instanceMatrix;
    watchFrame[0].w=affineRow.x; watchFrame[1].w=affineRow.y; watchFrame[2].w=affineRow.z;
    #define instanceMatrix watchFrame
  `)}const jf=`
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
`,k2=`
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
`,$c=new WeakMap;function S2(e){const t=$c.get(e);if(!t)throw new TypeError("Expected a sailor material");if(t.depth)return t.depth;const a=new Oi({depthPacking:Md});return a.customProgramCacheKey=()=>"watch-shadow-v4",a.onBeforeCompile=s=>{s.uniforms.affineRow={value:new Float32Array(3)},s.uniforms.watchClock=t.clock,s.vertexShader=jf+Ef(s.vertexShader).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 sailorNormal=normal;
      sailorPose(transformed,sailorNormal);`)},t.depth=a,a}function z2(e){const t=new bd({vertexColors:!0}),a=n2();return $c.set(t,{clock:e}),t.addEventListener("dispose",()=>{const s=$c.get(t);a.dispose(),s.depth?.dispose(),s.depth=void 0}),t.name="deck-watch",t.customProgramCacheKey=()=>"deck-watch-v6",t.onBeforeCompile=s=>{s.uniforms.affineRow={value:new Float32Array(3)},s.uniforms.watchClock=e,s.uniforms.brushPrint={value:a},s.vertexShader=jf+c2+Ef(s.vertexShader).replace("#include <color_vertex>",`#include <color_vertex>
        if(sailorForm.z>0.) vColor.rgb=sailorFur(vColor.rgb);`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 sailorPoint=position;
        sailorPose(sailorPoint,objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=sailorPoint;`),s.fragmentShader=k2+Jc+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 sailorGlint;
        sailorDye(diffuseColor.rgb,sailorGlint);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        vec3 facet=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        float cut=abs(sailorPaint.x-12.)<.5 ? .08 : .41;
        if(dot(facet,facet)>1.e-28) normal=normalize(mix(normal,normalize(facet),cut));`).replace("#include <opaque_fragment>",`
        ${l2}
        #include <opaque_fragment>`)},t}function A2(e,t,a,s,o,n){return o||n>=40?"storm":e==="arctic"||e==="antarctic"||s==="snow"?"cold":s==="rain"?"rain":t==="day"&&a==="summer"?"heat":"fair"}function P2(e,t,a){const s=dt(st("watch",e,t)),o=[0,1,2,3,4,5];return Array.from({length:a},(n,r)=>{if(r%o.length===0)for(let i=o.length-1;i>0;i--){const c=Math.floor(s()*(i+1));[o[i],o[c]]=[o[c],o[i]]}return{species:o[r%o.length],dye:Math.fround(s()),temperament:s(),offset:Math.fround(s()*6.28),pace:.78+.39*s(),delay:.06+.48*s()}})}function C2(){return{mood:ct.neutral,strength:0,brace:0,lean:0,nod:0,gaze:0,gesture:0,yaw:0,work:0,glyph:0,cue:0,cueAt:-1/0}}const ko=be.smoothstep;function D2(e,t){const a=t.offset,s=e*t.pace;return s+a*2.5+.72*Math.sin(s*.53+a)+.94*Math.sin(s*.24+2.8*a)}function Wc(e,t,a,s={wind:0,gust:0,heel:0,sea:0}){return s.wind=Math.min(1,t.wind/55),s.gust=.66+.21*Math.sin(.94*a),s.heel=ko(Math.abs(e.heel),.024,.17),s.sea=.18*ko(t.seaState,3,8),s}function F2(e,t,a,s,o,n,r,i=Wc(s,o,n)){const{temperament:c,offset:l,delay:u}=a,f=n*a.pace,h=ko(Math.sin(f*.95+l)+.48*Math.sin(.494*f-l),-.32,.84),y=ko(Math.cos(f*.59-l)+.4*Math.sin(f*.86+l),.35,1.2),v=o.weather==="storm",k=v||o.weather==="rain",p=t.duty==="sight"||t.duty==="bridge",w=t.duty==="boat"||t.duty==="care",M=t.duty==="flight",g=i.wind*(i.gust+.13*Math.cos(2.23*n+l)),z=i.heel;e.brace=Math.min(1,g*.79+z*.75+s.surge*.83+i.sea),e.lean=be.clamp(Math.sin(s.windAngle-t.yaw)*g-4*s.heel,-1,1),e.work=t.role==="signal"?t.task:t.task*(.23+.77*h),e.nod=.14*h,e.gaze=p?.22*y:t.duty==="plant"?-.57*h:0,e.gesture=y*(t.role==="captain"?.18:.46),e.yaw=t.route?0:(.15+.27*Number(p))*(h-.58*y-.35),e.mood=h>.62?ct.focus:ct.neutral,e.strength=.66;let m=0;t.tool==="clipboard"&&(e.gaze=-.73*h,e.nod=.49*h,e.gesture=h),(t.tool==="rope"||t.tool==="supplies"||t.role==="deckhand")&&(e.gaze=-.36*(1-r),e.gesture=.7*(1-r),e.nod=.39*y*(1-r)),k?(e.mood=c<.22?ct.worried:c<.54||v?ct.grumpy:ct.focus,e.strength=v?.92:.64,e.gaze-=g*.29):o.weather==="cold"&&h<.21&&c<.52?e.mood=ct.tired:o.weather==="heat"&&c>.68&&y>.62&&(e.mood=ct.tired,e.nod=.34,e.gesture=.84);const d=n-s.selectedAt;if(s.highlighted&&d<3.6&&!o.reduced){const b=ko(d,.49,.92)*(1-ko(d,1.96,3.55));e.gesture=b,e.nod=b*(.65+.35*Math.sin(8*d)),d>.55&&d<2.99&&(e.mood=v?c>.5?ct.angry:ct.grumpy:k?ct.worried:c<.33&&d<1.54?ct.surprise:c>.82&&t.role!=="captain"?o.weather==="heat"?ct.tired:ct.grumpy:c>.57&&t.role!=="captain"?ct.relieved:ct.joy,e.strength=.97,m=1)}if(o.result!==null&&(e.mood=o.result?c<.51?ct.relieved:ct.joy:c<.38?ct.tired:ct.worried,e.strength=.94,e.gesture=o.result?.91:.08,e.gaze=o.result?.49:-.52,m=2),s.launch>0&&s.launch<16&&w){const b=ko(s.launch,0,.79)*(1-ko(s.launch,15.57,16)),C=s.launch<3.15||s.launch>12.95;e.yaw=s.turn*b,e.nod=.16*h,e.gaze=(s.aboard?.41:-.43)*b,e.work=(C?.97:.29)*b,e.gesture=C?.93:.38,e.mood=s.launch<1.46?ct.surprise:s.launch>14.1?ct.relieved:ct.focus,e.strength=.89,C&&(m=s.launch<3.15?3:4)}if(s.aircraft>.001&&(M||p)){const b=s.aircraft*(M?1:.69);e.yaw=s.bearing*b,e.gaze=s.aloft?.83*b:-.19*b,e.work=t.task+(1-t.task)*b,e.gesture=b,e.mood=M?ct.focus:ct.surprise,e.strength=.95,p&&(m=5)}else s.relief>0&&M&&!v&&(e.mood=ct.relieved,e.gesture=s.relief,e.gaze=.6*s.relief,e.strength=s.relief,m=6);const S=n-s.whistleAt-u;if(S>=0&&S<3.12&&(p||t.role==="signal"||s.warning)){const b=ko(S,0,.35)*(1-ko(S,2,3.1));e.gesture=b,e.nod=b,e.gaze=.37*b,e.yaw+=.57*b*(t.z>0?1:-1),e.mood=s.warning?ct.surprise:ct.focus,e.strength=.96,m=7}(s.surge>.18||v&&(s.flash>.76+u*.3||z>.81))&&(e.mood=s.surge>.56?ct.surprise:c<.31?ct.angry:c>.63?ct.worried:ct.grumpy,e.strength=1,e.nod=.62*z,e.gaze=Math.max(s.flash,s.surge)*.74,e.gesture=1,e.work*=.34,m=8),m!==e.cue&&(e.cue=m,m&&(n-e.cueAt>1.75||m===1||m===8)&&(e.cueAt=n));const x=n-e.cueAt-(m===1?.06:u);e.glyph=m&&e.mood!==ct.focus&&!o.reduced?ko(x,0,.18)*(1-ko(x,.83,1.27)):0}function If(e){switch(e){case"fleet-aviation-ship":case"short-deck-aviation-ship":case"uncrewed-aviation-ship":return[-1.42,.301,-.205];case"expeditionary-aviation-dock":return[-.71,.247,0];case"undersea-systems-tender":case"autonomous-mine-support-ship":return[-1.4,.23,0];case"stealth-littoral-corvette":return[-.93,.075,0];case"area-defense-destroyer":case"multirole-frigate":return[-.93,.123,0];default:return}}const oc=1.45,ac=3.3,T2=4,R2=7.25;function L2(e){const t=new Map,a={},s={},o=new Map;for(const i of e){if(i.domain==="subsurface")continue;const c=o.get(i.type)??[];c.push(i),o.set(i.type,c),(i.domain==="air"?s:a)[i.type]=c.length}if(!Object.keys(s).length||!Object.keys(a).length)return t;for(const i of o.values())i.sort((c,l)=>c.ordinal-l.ordinal);const{assignmentsByAircraft:n}=Wd(tf,kc,a,s),r=new Map;for(const i of kc){const c=o.get(i.id);if(!c)continue;const l=i.kind==="rotary"||i.kind==="uncrewed-vertical",u=l?.228:/surveillance|patrol|relay|refueling|support/.test(i.id)?.157:.1,f=l?.236:.224,h=f*u*(i.id.includes("uncrewed")?.78:1),{relativeSpeed:y}=qs(i.id);let v=0;for(const[k,p]of Object.entries(n[i.id])){const w=o.get(k),M=If(k);if(!M){v+=p;continue}let g=r.get(k)??0;for(let z=0;z<p;z++,g++){const m=w[g%w.length],d=c[v++],S=Math.floor(g/w.length)*T2,x=m.heading,b=m.position[0]+Math.cos(x)*3.7*m.visualScale,C=m.position[2]-Math.sin(x)*3.7*m.visualScale;t.set(d.key,{aircraftKey:d.key,hostKey:m.key,vertical:l,deck:M,start:S,duration:R2,clearance:h,deckScale:f,course:x,waypointX:b,waypointZ:C,relativeSpeed:y})}r.set(k,g)}}return t}const Aa=new Z,Ga=new Z,sc=new Z,un=new Ui,nc=new ga,wi=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ps=(e,t,a)=>e+(t-e)*a;function E2(e,t,a,s,o,n=1,r){const i=s-e.start;if(i<0)return null;if(i>=e.duration)return a;t.matrixWorldAutoUpdate&&t.updateWorldMatrix(!0,!1),t.matrixWorld.decompose(Aa,nc,sc),un.setFromQuaternion(nc,"YZX");const[c,l,u]=e.deck,f=e.deckScale*sc.x,h=ac-oc,y=Math.min(1,Math.max(0,(i-oc)/h)),v=e.vertical?0:1.72-c,k=e.vertical?y:Math.max(0,(y-.76)/.24),p=e.vertical?1.04:.136,w=un.z+(e.vertical?0:.15*k*k*(3-2*k));Aa.set(c+v*y*y,l+e.clearance+p*k*k,u).applyMatrix4(t.matrixWorld),Ga.set(2*v*y/h,2*p*k/(h*(e.vertical?1:.24)),0).multiply(sc).applyQuaternion(nc);const M=e.duration-ac,g=Math.max(0,i-ac)/M,z=1-g,m=g*g*g*(10+g*(-15+6*g)),d=n*30*g*g*z*z/M,S=g*z*z*z*(1+3*g)*M,x=n*z*z*(1+2*g-15*g*g),b=64*g*g*g*z*z*z,C=n*192*g*g*z*z*(1-2*g)/M,[A,F,P]=a.position;let R=un.y,D=0;if(g>0)if(e.vertical||a.advance!==void 0)R+=m*wi(a.heading-R);else{const G=Da*z*M/n,Y=Math.cos(G),ie=Math.sin(G),oe=a.heading-G,ee=A*Y-P*ie-e.waypointX-1.2*Math.cos(oe),ce=P*Y+A*ie-e.waypointZ+1.2*Math.sin(oe),L=Math.atan2(-ce,ee),B=be.smoothstep(g,0,.54),X=be.smoothstep(g,.42,.98),ue=wi(L-e.course);R=e.course+(1-B)*wi(R-e.course)+B*ue+X*(wi(oe-L)+G),D=-1.6*Math.sin(ue)}const T=D*Math.sin(e.course),E=D*Math.cos(e.course),j=Ga.x*x+(A-Aa.x)*d+T*C+m*a.velocity[0],_=Ga.y*x+(F-Aa.y)*d+m*a.velocity[1],N=Ga.z*x+(P-Aa.z)*d+E*C+m*a.velocity[2],O=(a.advance??0)*m,$=r??Ni(),{position:W,velocity:V}=$;return W[0]=Ps(Aa.x,A,m)+S*Ga.x+b*T,W[1]=Ps(Aa.y,F,m)+S*Ga.y,W[2]=Ps(Aa.z,P,m)+S*Ga.z+b*E,V[0]=j+(o?.velocity[0]??0)*(1-m),V[1]=_+(o?.velocity[1]??0)*(1-m),V[2]=N+(o?.velocity[2]??0)*(1-m),$.speed=Math.hypot(V[0],V[1],V[2]),$.heading=R,$.advance=O,$.pitch=Ps(w,a.pitch,m)+(e.vertical?-.08:.14)*b,$.bank=Ps(un.x,a.bank,m)+(e.vertical?0:.25)*b*Math.sin(un.y-R),$.visualScale=Ps(f,a.visualScale,m),$.moving=i>oc,$.motionStrength=Math.min(1,$.speed/e.relativeSpeed),$}function j2(e,t){const a=new Ia(1,1),s=new po(new Float32Array(t*2),2).setUsage(ot);a.setAttribute("reaction",s);const o=new ht({depthWrite:!1,transparent:!0,toneMapped:!1,vertexShader:`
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
    `}),n=new Ut(a,o,t);n.name="watch-reactions",n.userData.dreamEmissionExcluded=!0,n.frustumCulled=!1,n.renderOrder=9,n.instanceMatrix.setUsage(ot),n.count=0,n.visible=!1,e.add(n);const r=new vt,i=new Z,c={start:0,count:0},l={start:0,count:0};return{begin(){n.count=0},add(u,f,h,y,v){const k=n.count++;i.copy(u).addScaledVector(f,h*(.683+.037*v)),r.elements[0]=h*.322,n.setMatrixAt(k,r.setPosition(i)),s.setXY(k,y,v)},end(){n.visible=n.count>0,n.visible&&(n.instanceMatrix.clearUpdateRanges(),s.clearUpdateRanges(),c.count=n.count*16,l.count=n.count*2,n.instanceMatrix.updateRanges.push(c),s.updateRanges.push(l),n.instanceMatrix.needsUpdate=s.needsUpdate=!0)}}}const s0={captain:"Captain",lookout:"Lookout",signal:"Flight director",engineer:"Engineer",deckhand:"Deckhand",medic:"Medic"},I2={captain:"bridge",lookout:"sight",signal:"flight",engineer:"plant",deckhand:"stores",medic:"care"},_2={bridge:"Bridge",sight:"Lookouts",flight:"Flight deck",boat:"Boat handling",stores:"Stores and lines",plant:"Engineering",care:"Medical"};function _f(e){const t=e==="fleet-aviation-ship",a=t||e==="short-deck-aviation-ship"||e==="uncrewed-aviation-ship",s=e==="expeditionary-aviation-dock",o=e==="undersea-systems-tender"||e==="autonomous-mine-support-ship",n=e==="stealth-littoral-corvette";return{full:t,flat:a,dock:s,support:o,low:n,modelLength:a||s?3.75:o?2.5:2.86,lengthMetres:t?310:a?252:s?226:o?121:n?115:e==="area-defense-destroyer"?167:148}}function $f(e){const{full:t,flat:a,dock:s,support:o,low:n,modelLength:r,lengthMetres:i}=_f(e);function c(w,M,g,z,m,d,S=0,x=1){const b=r*m/i;return{role:w,x:M,y:g,z,height:b,yaw:d,route:S,task:x,id:w,title:s0[w],duty:I2[w]}}const l=a?t?.19:-.15:s?.71:o?.4:n?.18:.035,u=a?.296:s?.239:o?.14:n?.067:.115,f=s?u+.185:u,h=c("captain",l+.105,f+.3153,a?.457:s?.174:.142,1.79,-.94),y=a?[h,c("lookout",1.66,.2963,.107,1.77,-.49),c("signal",-1.132,.2963,.112,1.68,-.98,0,.38),c("engineer",1.073,.3033,.288,1.66,-1.13),c("deckhand",.683,.2963,.419,1.59,-.2,.743),c("medic",-1.917,.2963,.187,1.68,-.93,0,.6)]:s?[h,c("lookout",1.472,u+3e-4,.032,1.7,-.51),c("medic",1.09,f+3e-4,.259,1.7,-.97),c("signal",-.427,u+3e-4,.325,1.66,-.93,0,.38),c("engineer",-1.284,u+3e-4,.204,1.63,-1.1),c("deckhand",.002,f+3e-4,.292,1.59,-.2,.369)]:o?[h,c("lookout",.918,u+3e-4,.024,1.7,-.54),c("signal",-.75,u+3e-4,.354,1.66,-.97,0,.38),c("engineer",-.241,u+.0043,.299,1.63,-1.05),c("deckhand",.014,u+3e-4,.271,1.56,-.2,.64)]:[h,c("lookout",1.025,u+.0483,.03,1.72,-.52),c("engineer",.635,u+.0803,.046,1.59,-1.04),c("signal",-.666,u+.0073,.219,1.68,-1.18,0,.38),c("deckhand",-.432,u+3e-4,.275,1.56,-.3,.765)];function v(w,M,g,z,m,d,S,x,b,C=0){const A=c(g,m,d+3e-4,S,g==="lookout"?1.72:g==="deckhand"?1.61:1.66,x,C,g==="signal"?.28:.85);y.push({...A,id:w,title:M,duty:z,tool:b})}const k=f+.315,p=a?.36:0;v("log","Log keeper","engineer","bridge",l+.153,k,p-.104,-1.06,"clipboard"),v("wing","Bridge lookout","lookout","sight",l+.012,k,p-(a?.108:s?.19:.146),1.28),a?(v("aft","Stern lookout","lookout","sight",-1.816,u,.14,-2.08),v("relay","Signal relay","signal","flight",-1.59,u,.152,-.75,"flags"),v("tug","Tractor mechanic","engineer","flight",-1.417,u+.007,.406,-2.87),v("tug-lamp","Lift inspector","engineer","flight",-1.07,u+.007,.343,-1.19,"lantern"),v("tally","Freight tally","engineer","stores",-.796,u,.197,-.99,"clipboard"),v("stow","Storekeeper","deckhand","stores",-.942,u,.276,-.64,"supplies",.087),v("stern-line","Stern lines","deckhand","boat",-1.818,u,.316,-.57,"rope",.242),v("davit","Davit watch","signal","boat",-.848,u,.504,-1.6,"flags"),v("rescue","Rescue party","medic","boat",-.777,u,.494,-1.52),v("line","Boat lines","deckhand","boat",-.947,u,.438,-1.73,"rope"),v("runner","Flight supplies","deckhand","flight",-.972,u,.128,-.55,"supplies",.452),v("hatch","Hatch inspection","engineer","plant",-.394,u,.157,-.72,"lantern"),v("assist","Assistant director","signal","flight",.62,u,.114,-.95),v("forward","Forward lines","deckhand","stores",.444,u,.16,-.69,"rope",.312),v("lift","Forward lift","engineer","plant",1.256,u+.007,.214,-1.06,"lantern"),v("bow-stores","Forward stores","deckhand","stores",.867,u,.089,-.52,"supplies",.45),v("relief","First aid","medic","care",1.555,u,.209,-.72),v("landing","Forward signal","signal","flight",1.718,u,.166,-1.22,"flags"),v("checks","Lift records","engineer","flight",1.015,u+.007,.327,-1.05,"clipboard"),v("bay","Hangar runner","deckhand","stores",-.664,u,.097,-.63,void 0,.255)):s?(v("aft","Stern lookout","lookout","sight",-1.598,u,.173,-2.39),v("relay","Signal relay","signal","flight",-1.123,u,-.155,1.12,"flags"),v("tug","Gantry crew","engineer","plant",-1.261,u,-.212,1.07),v("tug-lamp","Sling inspection","engineer","plant",-1.26,u,.114,-.73,"lantern"),v("tally","Freight tally","engineer","stores",-.399,u+.007,-.227,1.36,"clipboard"),v("stow","Storekeeper","deckhand","stores",-.395,u+.007,.157,-.81,"supplies"),v("davit","Davit watch","signal","boat",-.923,u,.359,-1.52,"flags"),v("rescue","Rescue party","medic","boat",-.816,u,.349,-1.63),v("line","Boat lines","deckhand","boat",-.96,u,.319,-.96,"rope",.271),v("runner","Stores runner","deckhand","stores",.022,f,-.284,.71,"supplies",.325),v("assist","Forward survey","engineer","bridge",1.165,f,.065,-.43,"clipboard"),v("hatch","Hatch inspection","engineer","plant",1.152,f,-.128,.72,"lantern"),v("forward","Forward lines","deckhand","stores",1.441,u,-.105,.82,"rope",.129),v("landing","Forward signal","signal","flight",1.476,u,.177,-1.24,"flags"),v("port","Port lookout","lookout","sight",1.031,f,-.248,.9)):o?(v("tally","Cargo survey","engineer","stores",-.42,u+.004,-.288,.97,"clipboard"),v("stow","Storekeeper","deckhand","stores",-.16,u,-.211,.34,"supplies",.308),v("line","Boat lines","deckhand","boat",-.582,u,.354,-1.42,"rope",.132),v("davit","Davit watch","signal","boat",-.383,u,.355,-1.07,"flags"),v("relay","Signal relay","signal","flight",-.74,u,-.349,1.65,"flags"),v("hatch","Hatch inspection","engineer","plant",.64,u,-.295,1.14,"lantern"),v("relief","First aid","medic","care",.547,u,-.289,1.31),v("runner","Cargo runner","deckhand","stores",.148,u,-.274,1.09,void 0,.299),v("tug","Crane mechanic","engineer","plant",-.773,u+.004,.302,-.62),v("aft","Stern lookout","lookout","sight",-.814,u,-.344,2.48),v("forward","Forward lines","deckhand","stores",.846,u,.115,-.54,"rope",.12)):(v("davit","Davit watch","signal","boat",-.555,u,.276,-1.24,"flags"),v("line","Boat lines","deckhand","boat",-.474,u,.279,-1.64,"rope"),v("hatch","Hatch inspection","engineer","plant",.89,u+.08,-.031,-2.86,"lantern"),v("tally","Stores audit","engineer","stores",.562,u+.048,.176,-1.33,"clipboard"),v("runner","Port runner","deckhand","stores",-.497,u,-.273,1.16,"supplies",.758),v("relay","Signal relay","signal","flight",-.676,u+.007,-.218,1.08,"flags"),v("relief","First aid","medic","care",.525,u+.048,-.195,.98),v("forward","Forward lines","deckhand","stores",.595,u+.048,-.169,1.13,"rope",.195),v("aft","Aft lookout","lookout","sight",-.581,u,-.211,2.23),v("pump","Pump engineer","engineer","plant",.465,u+.048,.189,-.91),v("bosun","Deck survey","engineer","boat",-.624,u,.282,-1.28,"clipboard"));for(const w of y)w.id==="log"&&(w.view=a?.46:s?.99:1.28),w.id==="lookout"&&(w.view=s?.58:o?.78:1.12),w.id==="hatch"&&(w.view=a?1.1:s||o?void 0:-1.49),w.id==="tally"&&a&&(w.view=1.35),w.id==="stow"&&(w.view=s?-.01:a?.45:void 0),w.id==="forward"&&a&&(w.view=.88);return y}function $2(e){if(e.kind!=="rescue"&&e.kind!=="landing")return[];const{modelLength:t,lengthMetres:a}=_f(e.unit.type),s=t/(a*e.length);function o(n,r,i,c,l,u,f=1){return{role:n,x:r,y:i,z:c,height:l*s,yaw:u,route:0,task:f,id:n,title:s0[n],duty:"boat"}}return e.kind==="rescue"?[o("lookout",.302,.1428,.019,1.7,-.81),o("medic",-.304,.1193,.023,1.68,-1.42,.64)]:[o("deckhand",.32,.1563,.035,1.59,-.97),o("engineer",-.085,.1563,.069,1.63,-1.34)]}function W2(e,t,a){if(a.x=e.x,a.yaw=e.yaw,a.stride=0,!e.route)return a;const s=e.route/(e.height*2.35)+1.4,o=t%(s*2),n=o>=s,r=o-(n?s:0),i=Math.min(1,r/(s-1.4)),c=i*i*(3-2*i);return a.x+=e.route*(n?1-c:c),a.yaw=-Math.PI*(n?1:0)+(n?1:-1)*Math.PI*be.smoothstep(r,s-1.28,s-.17),a.stride=4*i*(1-i),a}class B2 extends po{constructor(t,a,s){super(t.array.subarray(a,a+s*12),12),this.data=t,this.offset=a}data;offset;isInterleavedBufferAttribute=!0}function Wf(e,t,a,s){for(let o=0;o<4;o++)e[t++]=a[s++],e[t++]=a[s++],e[t++]=a[s++],e[t++]=o===3?1:0}class N2 extends Ut{getMatrixAt(t,a){Wf(a.elements,0,this.instanceMatrix.array,t*12)}setMatrixAt(t,a){const s=this.instanceMatrix.array;for(let o=0;o<4;o++)for(let n=0;n<3;n++)s[t*12+o*3+n]=a.elements[o*4+n]}}function lu(e){const t=o=>new Vu(new Float32Array(e*o),o,1).setUsage(ot),a=t(12),s=t(12);return{matrices:a,cues:s}}function q2(e,t,a,s,o){const{role:n,count:r,small:i,species:c,tool:l,base:u}=t,f=M2(n,i,c,a,l),{matrices:h,cues:y}=o;f.setAttribute("crewMotion",new ts(y,4,u*12)),f.setAttribute("crewEmotion",new ts(y,4,u*12+4)),f.setAttribute("crewAction",new ts(y,4,u*12+8));const v=new N2(f,s,0);return v.instanceMatrix=new B2(h,u*12,r),v.name="watch-"+n+(i?"-distant":""),v.userData.species=c,v.userData.dreamEmissionExcluded=!0,v.instanceMatrix.setUsage(ot),v.count=0,v.visible=!1,v.frustumCulled=!1,v.receiveShadow=!0,v.castShadow=!i,i||(v.customDepthMaterial=S2(s)),e.add(v),{mesh:v,pool:o,base:u,matrixRange:{start:u*12,count:0},cueRange:{start:u*12,count:0}}}function uu(e,t){const{matrices:a,cues:s}=e,o=a.updateRanges,n=s.updateRanges;o.length=n.length=0;let r=-1/0;for(let i=0;i<t.length;i++){const c=t[i],l=c.stream;if(!l)continue;const u=l.mesh.count;if(l.mesh.visible=u>0,!u)continue;const f=c.base-r;r=c.base+u,f<=2?(o[o.length-1].count+=(f+u)*12,n[n.length-1].count+=(f+u)*12):(l.matrixRange.count=u*12,l.cueRange.count=u*12,o.push(l.matrixRange),n.push(l.cueRange))}o.length&&(o.length===1&&o[0].count===a.array.length&&(o.length=n.length=0),a.needsUpdate=s.needsUpdate=!0)}function O2(e,t,a){e.clearUpdateRanges(),t<e.count&&(a.count=t*e.itemSize,e.updateRanges.push(a)),e.needsUpdate=!0}const U2={seed:0,weather:"fair",wind:0,windHeading:0,seaState:1,result:null,reduced:!1},fu=e=>Math.atan2(Math.sin(e),Math.cos(e));function V2(e,t,a,s=U2){const o={value:0},n=new Map(a?.subjects.map(L=>[L.unit.key,L])),r=new Map,i=t.flatMap(L=>{const B=L.userData.formationUnit;if(B.domain!=="surface")return[];let X=r.get(B.type);X||r.set(B.type,X=$f(B.type));const ue=n.get(B.key),ae={ship:L,unit:B,stations:X,boat:ue,launch:null,lastFlight:-1/0,departedAt:-1/0,inView:!1};if(!ue)return[ae];const te=$2(ue);return te.length?[ae,{...ae,launch:ue,stations:te}]:[ae]}),c=new Map;function l(L,B,X){const ue=X&&L.tool!=="flags"?void 0:L.tool,ae=L.role+":"+B+":"+ue+":"+X;let te=c.get(ae);return te||c.set(ae,te={role:L.role,species:B,tool:ue,small:X,count:0,base:0}),te.count++,te}const u=[],f=new Map;let h=0;const y=i.map(L=>{const{unit:B,launch:X,stations:ue}=L;X||(h+=ue.length);const ae=X?.id??B.key+"/watch",te=P2(s.seed,ae,ue.length),Me=If(B.type),Fe=ue.map((de,ke)=>{const{role:se,title:me}=de,we=te[ke],Te=ae+"/"+de.id,Ce={id:Te,unit:B,role:se,title:me,aboard:!!X,point:new Z,height:0,yaw:0,distance:0,visible:!1},_e=Me?fu(Math.atan2(de.z-Me[2],Me[0]-de.x)-de.yaw):0,We=X?1.45+de.yaw:de.view??(se==="captain"?.43:de.route?void 0:1.52+de.yaw),Q={frame:L,station:de,subject:Ce,bearing:_e,view:We,animal:we,response:C2(),near:l(de,we.species,!1),far:l(de,we.species,!0)};return u.push(Ce),f.set(Te,Q),Q});return{frame:L,seats:Fe}}),v=[],k=[];let p=0,w=0;for(const L of c.values())L.small?(L.base=w,w+=L.count,k.push(L)):(L.base=p,p+=L.count,v.push(L));const M=[];let g,z,m;function d(L){m??=z2(o);const B=L.small?g??=lu(w):z??=lu(p),X=q2(e,L,s.weather,m,B);return M.push(X),L.stream=X,X}const S=u.length&&!s.reduced?j2(e,u.length):null,x={aircraft:0,launch:0,flash:0,selectedAt:-1/0,whistleAt:-1/0,warning:!1,turn:0,bearing:0,heel:0,surge:0,aloft:!1,windAngle:0,relief:0,aboard:!1,highlighted:!1},b=Wc(x,s,0);let C=null;const A=u.length?P(u.length):null,F={start:0,count:0};function P(L){const B=new bt({color:1450288,transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});B.onBeforeCompile=ae=>{ae.vertexShader=`varying vec2 contact;
`+ae.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
contact=2.*uv-1.;`),ae.fragmentShader=`varying vec2 contact;
`+ae.fragmentShader.replace("#include <opaque_fragment>",`float heel=length(vec2(contact.x-.075,abs(contact.y)-.29)); diffuseColor.a*=.54*(1.-smoothstep(.03,.98,dot(contact,contact)))+.46*(1.-smoothstep(.11,.34,heel));
#include <opaque_fragment>`)};const X=new Ia(.93,1.02).rotateX(-Math.PI/2),ue=new Ut(X,B,L);return ue.name="watch-footprints",ue.userData.dreamEmissionExcluded=!0,ue.frustumCulled=!1,ue.instanceMatrix.setUsage(ot),e.add(ue),ue}const R=new vt,D=new vt,T=new Z,E=new Z,j={x:0,yaw:0,stride:0},_=new Pn,N=new Io,O=new vt,$=new Map(y[0]?.seats.map(L=>[L.station.id,L])),W=Array.from(new Set(i[0]?.stations.map(L=>L.role)));let V=0,G=0,Y=!1;function ie(L,B){Y=!0;for(let X=0;X<6;X++){const ue=_.planes[X].distanceToPoint(L);if(ue<-B)return!1;ue<B&&(Y=!1)}return!0}function oe({ship:L,launch:B},X){if(!L.visible)return!1;if(B){if(!B.height||(N.center.setFromMatrixPosition(B.matrix),X&&!ie(N.center,.66*B.height)))return!1;R.copy(B.matrix),V=B.height,G=B.heading}else{if(V=L.scale.x,!(V>0)||X&&!ie(L.position,2.56*V))return!1;L.matrixAutoUpdate?R.compose(L.position,L.quaternion,L.scale):R.copy(L.matrix),G=L.rotation.y}return E.setFromMatrixColumn(R,1),!0}function ee({station:L,view:B,animal:X},ue,ae){L.route?W2(L,D2(ue,X),j):(j.x=L.x,j.yaw=L.yaw,j.stride=0);const te=R.elements;return T.set(te[0]*j.x+te[4]*L.y+te[8]*L.z+te[12],te[1]*j.x+te[5]*L.y+te[9]*L.z+te[13],te[2]*j.x+te[6]*L.y+te[10]*L.z+te[14]),ae.point.copy(T).addScaledVector(E,L.height*.5),ae.height=L.height*V,ae.distance=ae.height*2.52,ae.yaw=G+(B??(L.z<0?Math.PI:0)+.86*Math.cos(j.yaw)*(L.z<0?-1:1)),ae}function ce(L,B){if(!L||!oe(L.frame,!1))return null;const X=L.target??={...L.subject,point:new Z};return X.visible=L.subject.visible,ee(L,B,X)}return{count:h,roles:W,subjects:u,*prepare(){k.length&&!m&&(yield*Lf());for(const L of k)L.stream||(d(L),yield)},focus(L,B){return ce($.get(L),B)},track(L,B){return ce(f.get(L),B)},whistle(L,B){x.whistleAt=L,x.warning=B},update(L,B,X,ue,ae=null,te=0,Me=!1){if(!A)return;A.count=0,S?.begin(),o.value=X,ae!==C&&(C=ae,x.selectedAt=X),x.flash=te,O.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),_.setFromProjectionMatrix(O,L.coordinateSystem,L.reversedDepth);const Fe=B*.5*L.projectionMatrix.elements[5],de=L.matrixWorldInverse.elements;for(const ke of M)ke.mesh.count=0;for(const{frame:ke,seats:se}of y){const{unit:me,ship:we,launch:Te,boat:Ce}=ke;if(x.aircraft=ue.get(me.key)??0,x.aircraft>0&&(X-ke.lastFlight>.35&&(ke.departedAt=X),ke.lastFlight=X),!oe(ke,!0)){if(ke.inView)for(const We of se)We.subject.visible=!1;ke.inView=!1;continue}ke.inView=!0;const _e=D.extractRotation(R).elements;x.aloft=X-ke.departedAt>1.42,x.relief=1-be.smoothstep(X-ke.lastFlight,.53,1.77),x.launch=Ce?.voyage??0,x.aboard=!!Te,x.windAngle=be.degToRad(90-s.windHeading)-G,x.heel=Te?Te.matrix.elements[9]/V:we.rotation.x,x.surge=Me?be.smoothstep(Math.abs(we.position.y),.4,2.14):0,Wc(x,s,X,b);for(const We of se){const{station:Q,animal:fe,response:ye}=We,ge=ee(We,X,We.subject),he=ge.height;if(Y?ge.visible=!0:(N.center.copy(ge.point),N.radius=.88*he,ge.visible=_.intersectsSphere(N)),!ge.visible)continue;const K=de[2]*T.x+de[6]*T.y+de[10]*T.z+de[14],J=Fe*he<-K*15,le=J?We.far:We.near,{mesh:ve,pool:H,base:re}=le.stream??d(le);if(x.highlighted=ge.id===C,x.bearing=We.bearing,Ce&&x.launch>0&&x.launch<16&&(Q.duty==="boat"||Q.duty==="care")){const Ue=Te?we.position:Ce.point;x.turn=fu(Math.atan2(T.z-Ue.z,Ue.x-T.x)-G-j.yaw)}F2(ye,Q,fe,x,s,X,j.stride,b);const ne=ve.count++,pe=j.yaw+ye.yaw,ze=Math.cos(pe),je=Math.sin(pe),Ee=ve.instanceMatrix.array,Ne=12*ne;for(let Ue=0;Ue<3;Ue++)Ee[Ne+Ue]=he*(_e[Ue]*ze-_e[8+Ue]*je),Ee[Ne+3+Ue]=he*_e[4+Ue],Ee[Ne+6+Ue]=he*(_e[Ue]*je+_e[8+Ue]*ze);if(Ee[Ne+9]=T.x,Ee[Ne+10]=T.y,Ee[Ne+11]=T.z,!J){const Ue=16*A.count++,Mt=A.instanceMatrix.array;Wf(Mt,Ue,Ee,Ne),S&&ye.glyph>.005&&(x.highlighted||fe.temperament>.72)&&S.add(ge.point,E,Q.height,ye.mood,ye.glyph)}const Ve=(re+ne)*12,Be=H.cues.array;Be[Ve]=j.stride,Be[Ve+1]=fe.offset,Be[Ve+2]=ye.work,Be[Ve+3]=he,Be[Ve+4]=fe.dye,Be[Ve+5]=ye.mood,Be[Ve+6]=ye.strength,Be[Ve+7]=ye.brace,Be[Ve+8]=ye.lean,Be[Ve+9]=ye.nod,Be[Ve+10]=ye.gaze,Be[Ve+11]=ye.gesture}}S?.end(),A.visible=A.count>0,A.visible&&O2(A.instanceMatrix,A.count,F),g&&uu(g,k),z&&uu(z,v)}}}function Bf(e){switch(e){case"expeditionary-aviation-dock":return"landing";case"undersea-systems-tender":return"inspection";case"autonomous-mine-support-ship":return"survey";default:return"rescue"}}function ic(e){return{landing:"Landing craft",inspection:"Inspection sub",survey:"Survey launch",rescue:"Ship’s boat"}[Bf(e)]}const oo=1783107,hu=1340042,io=16773583,Ha=16737569,xi=16760629,yn=11192782,Xa=1806227;function Y2(e){const t=[],a=[],s=[],o=new Ie,n=(f,h,y,v)=>(o.setHex(v),a.push(o.r,o.g,o.b),t.push(f,h,y)/3-1),r=(f,h,y,v)=>s.push(f,h,y,f,y,v);function i(f,h,y,v,k,p,w,M=1){const g=t.length/3;for(const z of[-1,1]){const m=(z===1?M:1)*.5;for(const[d,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])n(f+d*v*m,h+z*k*.5,y+S*p*m,w)}r(g,g+1,g+2,g+3),r(g+7,g+6,g+5,g+4);for(let z=0;z<4;z++){const m=g+z,d=g+(z+1)%4;r(m,m+4,d+4,d)}}function c(f,h,y,v,k,p,w=.2){const M=e==="inspection"&&k>.08?8:6;let g=0;const z=v<.09&&k>.1,m=z||w===1?[[-.5,1],[.5,1]]:[[-.5,w],[-.39,1],[.39,1],[.5,w]];for(const[d,S]of m){const x=t.length/3;for(let b=0;b<M;b++){const C=b*(2*Math.PI/M);n(f+d*v,h+Math.cos(C)*S*k,y+Math.sin(C)*S*k,p)}for(let b=0;b<M;b++){const C=(b+1)%M;d>-.5&&r(g+b,g+C,x+C,x+b),!z&&b>0&&b<M-1&&(d===-.5&&s.push(x,x+C,x+b),d===.5&&s.push(x,x+b,x+C))}g=x}}function l(f,h,y,v){i(f,h+.025,0,y,.05,v,io),i(f,h+.087,0,y,.081,v,hu,.84),i(f,h+.136,0,y*1.04,.021,v*1.14,io);for(const k of[-1,1])i(f-.038,h+.087,.457*v*k,.014,.08,.022,yn),i(f+.455*y,h+.087,.438*v*k,.02,.08,.02,io);i(f-.036,h+.16,0,.061,.033,.049,Ha)}if(e==="inspection"){c(.016,0,0,.878,.116,xi,.52);for(const f of[-.261,.238])c(f,0,0,.084,.121,oo,.93),c(f+.021,0,0,.027,.124,io,1);c(.45,0,0,.115,.087,oo,.58),c(.496,0,0,.052,.059,hu,.62),i(.045,.122,0,.188,.079,.107,Xa,.72),i(.026,.17,0,.087,.027,.085,io);for(const f of[-1,1]){const h=.124*f;c(-.376,0,h,.262,.064,Xa,.82),c(-.501,0,h,.035,.056,oo,1),i(-.025,-.111,h*.67,.56,.032,.03,oo),i(-.113,.005,h*.88,.19,.035,.082,Ha)}}else{const f=e==="landing",h=e==="survey",y=f?Xa:h?xi:Ha,v=f?[[-.46,-.146],[-.39,-.177],[.47,-.177],[.507,-.141],[.507,.141],[.47,.177],[-.39,.177],[-.46,.146]]:[[-.46,-.154],[.19,-.18],[.38,-.141],[.507,-.025],[.507,.025],[.38,.141],[.19,.18],[-.46,.154]];for(const[k,p,w,M,g]of[[-.134,-.022,.67,.947,oo],[-.022,.078,.947,1,y],[.078,.098,1,1.02,oo],[.098,.115,1.02,1,io]]){const z=k<-.1?n(0,k,0,g):-1,m=p>.1?n(0,p,0,f?oo:yn):-1,d=t.length/3,S=m<0?2:3;for(const[x,b]of v){const C=!f&&x>.3?(x-.3)*.173:0;n(x*w,k+C,b*w,g),n(x*M,p+C,b*M,g),m>=0&&n(x*M,p+C,b*M,f?oo:yn)}for(let x=0;x<v.length;x++){const b=d+x*S,C=d+(x+1)%v.length*S;r(b,b+1,C+1,C),z>=0&&s.push(z,b,C),m>=0&&s.push(m,C+2,b+2)}}if(f){l(-.296,.115,.248,.29);for(const k of[-1,1])i(.147,.13,k*.159,.677,.041,.039,Ha),i(.147,.151,k*.159,.677,.006,.04,io),i(.083,.17,k*.159,.222,.041,.039,Ha),i(.083,.192,k*.159,.223,.006,.042,io),i(.083,.172,.065*k,.185,.117,.117,k>0?xi:Xa),i(.083,.232,.065*k,.041,.008,.116,io);for(const k of[-.085,.32]){i(k,.133,.046,.113,.036,.175,Xa),i(k,.153,.046,.116,.006,.178,oo);for(const p of[-1,1])i(k+p*.052,.157,.046,.006,.003,.174,xi)}i(.478,.157,0,.044,.115,.318,yn);for(const k of[-.109,0,.109])i(.505,.163,k,.02,.119,.028,oo)}else{l(h?-.093:-.038,.115,h?.35:.274,.228),i(-.456,.076,0,.088,.124,.135,oo,.83);for(const k of[-1,1]){c(-.077,.077,k*.151,.733,.042,h?Xa:Ha,.56);for(const p of[-.253,.116])i(p,.077,k*.167,.046,.085,.059,oo)}if(h)i(.29,.144,0,.131,.045,.182,io,.82),i(-.222,.311,0,.019,.102,.021,oo),i(-.222,.367,0,.043,.034,.166,io,.81);else{i(.162,.137,0,.078,.044,.208,Xa),i(.162,.162,0,.084,.008,.213,io),i(.303,.126,0,.183,.023,.208,io,.93),i(.303,.14,0,.163,.005,.178,oo),i(-.306,.117,0,.166,.004,.222,oo);for(const k of[-1,1])i(-.304,.118,.118*k,.17,.006,.012,io),i(.302,.138,.097*k,.148,.008,.011,Ha)}}}const u=new ut;return u.setAttribute("position",new Ze(t,3)),u.setAttribute("color",new Ze(a,3)),u.setIndex(s),u.computeVertexNormals(),u}function G2(){const e=[],t=[],a=[];for(const o of[-1,1])for(let n=0;n<=18;n++){const r=n/18,i=.43-r*1.84,c=.017+.134*r,l=.07+.356*r+.051*Math.sin(r*3.7)+.016*Math.sin(r*30),u=Math.sin(Math.PI*r)**.7*(.62+.25*Math.sin(37*r)),f=e.length/3;for(const h of[-1,0,1])e.push(i,0,o*(l+h*c)),t.push(.75,.96,1,h===0?u:0);if(n)for(let h=f;h<=f+1;h++)a.push(h-3,h,h-2,h,h+1,h-2)}const s=new ut;return s.setAttribute("position",new Ze(e,3)),s.setAttribute("color",new Ze(t,4)),s.setIndex(a),s}function H2(){const e=[],t=[],a=[];for(let o=0;o<19;o++){const n=o/18,r=.19-n*1.32,i=Math.sin(o*2.4)*(.076+.132*n),c=(.024+.028*(1-n))*(1+.23*Math.sin(o*4.2)),l=e.length/3;e.push(r,.008,i),t.push(.82,.97,1,.61-.33*n);for(let u=0;u<6;u++){const f=u*Math.PI/3;e.push(r+c*Math.cos(f),0,i+c*Math.sin(f)),t.push(.46,.87,.94,.04),a.push(l,l+1+u,l+1+(u+1)%6)}}const s=new ut;return s.setAttribute("position",new Ze(e,3)),s.setAttribute("color",new Ze(t,4)),s.setIndex(a),s}function X2(e){const t=e.getAttribute("position"),{width:a,height:s,widthSegments:o,heightSegments:n}=e.parameters,r=o/a,i=n/s;return(c,l)=>{const u=be.clamp(c*r+.5*o,0,o),f=be.clamp(l*i+.5*n,0,n),h=Math.min(o-1,Math.floor(u)),y=Math.min(n-1,Math.floor(f)),v=u-h,k=f-y,p=y*(o+1)+h,w=t.getZ(p+1),M=t.getZ(p+o+1);return v+k<=1?t.getZ(p)*(1-v-k)+w*v+M*k:t.getZ(p+o+2)*(v+k-1)+w*(1-k)+M*(1-v)}}function K2(e,t,a){const s=t.type,o=Bf(s),n=o==="landing"||s==="fleet-aviation-ship"||s==="short-deck-aviation-ship"||s==="uncrewed-aviation-ship",r=o==="inspection"||o==="survey",i=n?.455:r?.41:.335,c=o==="landing"?.239:n?.2:r?.14:s==="stealth-littoral-corvette"?.067:.115,l=n?.361:.221,u=n?-.88:-.54,f=i+l*.201+(o==="survey"?.02:.012),h=i+(n?.529:.405),y={id:t.key+"/boat",unit:t,role:null,aboard:!1,kind:o,length:l,voyage:0,point:new Z,height:0,yaw:0,heading:0,distance:0,visible:!1,matrix:new vt};return{ship:e,kind:o,edge:i,deck:c,x:u,rest:f,out:h,length:l,subject:y,delay:a%5*.3}}const Pa=be.smoothstep,bi=be.lerp,Z2=2*Math.PI;function Q2(e,t,a){const s=[];for(const G of t){const Y=G.userData.formationUnit;Y?.domain==="surface"&&s.push(K2(G,Y,s.length))}const o=s.map(G=>G.subject),n=new Map(o.map(G=>[G.id,G]));function r(G){const Y=n.get(G);return Y&&Y.height>0?Y:null}if(!s.length)return{subjects:o,track:r,update(){},cull(){},focus:()=>null};function i(G,Y,ie,oe){const ee=new Ut(Y,ie,oe);return ee.name=G,ee.frustumCulled=!1,ee.userData.dreamEmissionExcluded=!0,ee.instanceMatrix.setUsage(ot),ee.count=0,e.add(ee),ee}const c=new na({flatShading:!0,vertexColors:!0,roughness:.34,metalness:.12,emissive:1320755,emissiveIntensity:.36});c.customProgramCacheKey=()=>"embarked-crystal-1",c.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 boatPoint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
boatPoint=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 boatPoint;
`+Jc).replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)};const l=new Map;for(const G of new Set(s.map(Y=>Y.kind))){const Y=s.filter(oe=>oe.kind===G).length,ie=i("ship-boat-"+G,Y2(G),c,Y);ie.receiveShadow=!0,l.set(G,{mesh:ie,slots:new Array(Y)})}const u=i("ship-boat-davits",new Hu(1,1,1),new na({roughness:.44,metalness:.33}),s.length*4),f=new Ie(yn),h=new Ie(13547135);for(let G=0;G<s.length*4;G++)u.setColorAt(G,G%2?h:f);const y=new bt({transparent:!0,depthWrite:!1,vertexColors:!0,side:Bt,forceSinglePass:!0}),v=i("ship-boat-wash",G2(),y,s.length);v.renderOrder=3;const k=l.get("inspection")?.mesh.instanceMatrix.count,p=k?i("ship-boat-bubbles",H2(),y,k):null;p&&(p.renderOrder=3);const w=new Z,M=new Z,g=new Z,z=new Z,m=new Z,d=new Z,S=new Z,x=new Z,b=new Z,C=new Z(0,1,0),A=new ga,F=new ga,P=new ga,R=new Ui,D=new vt,T=[...l.values(),{mesh:u,slots:null},{mesh:v,slots:null}];p&&T.push({mesh:p,slots:null});const E=new vt,j=new Pn,_=new Io,N=T.map(({mesh:G,slots:Y})=>(G.geometry.computeBoundingSphere(),{mesh:G,slots:Y,range:{start:0,count:0},stride:G===u?4:1}));function O(G){E.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),j.setFromProjectionMatrix(E,G.coordinateSystem,G.reversedDepth);for(const{mesh:Y,slots:ie,range:oe,stride:ee}of N){const ce=Y.instanceMatrix,L=ce.array,B=Y.geometry.boundingSphere,{x:X,y:ue,z:ae}=B.center;let te=0;for(let Me=0;Me<Y.count;Me+=ee){ie&&(ie[Me].visible=!1);for(let Fe=Me;Fe<Me+ee;Fe++){const de=Fe*16;ee===4?_.center.set(L[de+12],L[de+13],L[de+14]):_.center.set(X*L[de]+ue*L[de+4]+ae*L[de+8]+L[de+12],X*L[de+1]+ue*L[de+5]+ae*L[de+9]+L[de+13],X*L[de+2]+ue*L[de+6]+ae*L[de+10]+L[de+14]);let ke=L[de+4]**2+L[de+5]**2+L[de+6]**2;if(ee!==4&&(ke=Math.max(ke,L[de]**2+L[de+1]**2+L[de+2]**2,L[de+8]**2+L[de+9]**2+L[de+10]**2)),_.radius=B.radius*Math.sqrt(ke),!!j.intersectsSphere(_)){ie&&(ie[Me].visible=!0),te!==Me&&ce.array.copyWithin(te*16,Me*16,(Me+ee)*16),te+=ee;break}}}Y.count=te,Y.visible=te>0,te&&te<ce.count&&(oe.count=te*16,ce.updateRanges.push(oe))}}let $=!1;function W(G,Y,ie){x.subVectors(Y,G);const oe=x.length();b.lerpVectors(G,Y,.5),P.setFromUnitVectors(C,x.multiplyScalar(1/(oe||1))),u.setMatrixAt(u.count++,D.compose(b,P,g.set(ie,Math.max(ie,oe),ie)))}function V(G,Y,ie,oe=!1){$=!1;for(const{mesh:L}of T)L.count=0;const ee=s.length===1;let ce=!1;for(const L of s){const{ship:B,kind:X,edge:ue,deck:ae,x:te,rest:Me,out:Fe,length:de,delay:ke,subject:se}=L;if(se.height=0,se.visible=!1,!B.visible)continue;B.matrixWorldAutoUpdate&&(B.parent===e&&!ce&&(e.updateWorldMatrix(!0,!1),ce=!0),B.updateWorldMatrix(B.parent!==e,!1));const me=B.matrixWorld,we=me.elements,Te=Math.sqrt(we[0]*we[0]+we[1]*we[1]+we[2]*we[2]);if(!(Te>0))continue;const Ce=Y===null||oe&&X==="rescue"?0:ie?5.3:Math.max(0,Math.min(16,Y-ke));se.voyage=Ce;const _e=Math.min(Ce,16-Ce),We=Pa(_e,0,.93),Q=Pa(_e,.93,2.5),fe=Pa(_e,2.5,3.28),ye=bi(Me,Fe,We),ge=ae-(de>.3?.155:.106);M.set(te,ge,ye);let he=0;const K=de*Te;if(Q<1&&A.setFromRotationMatrix(D.extractRotation(me)),Q>0){const re=Z2*Pa(Ce,2.5,13.5),ne=ee?1.34:de>.3?.89:.49,pe=ee?.696:de>.3?.417:.238,ze=Math.sin(re),je=Math.cos(re);M.x+=ne*ze,M.z+=pe*(1-je),M.applyMatrix4(me);const Ee=Math.atan2(-we[2],we[0])-Math.atan2(pe*ze,ne*je),Ne=Math.cos(Ee),Ve=Math.sin(Ee),Be=K*.47,Ue=ie?0:G,Mt=a(M.x,M.z,Ue),Pt=a(M.x+Ne*Be,M.z-Ve*Be,Ue),mt=a(M.x+Ve*Be,M.z+Ne*Be,Ue);he=X==="inspection"?Pa(_e,5.57,7.21):0;const Ao=Math.atan2(Pt-Mt,Be),mo=Math.atan2((Mt-mt)*Math.cos(Ao),Be);if(F.setFromEuler(R.set(mo,Ee,Ao,"YZX")),p&&he>0){const Po=K*Pa(he,0,.18);b.set(M.x,Mt+.012*Te,M.z),g.set(Po,.7*Po,Po*(1+.11*Math.sin(4*Ue))),p.setMatrixAt(p.count++,D.compose(b,F,g))}const _o=he*(1-he)*(Ce<8?-1:1);_o?A.setFromEuler(R.set(mo,Ee,Ao+_o,"YZX")):Q===1?A.copy(F):A.slerp(F,Q),M.y=bi(M.y,Mt-.29*Te*he,Q)}else M.applyMatrix4(me);const{mesh:J,slots:le}=l.get(X);se.matrix.compose(M,A,g.setScalar(K)),se.point.set(0,X==="inspection"?0:.069,0).applyMatrix4(se.matrix),se.height=K,se.distance=K*1.87,se.heading=Math.atan2(-se.matrix.elements[2],se.matrix.elements[0]),se.yaw=se.heading+.16,se.visible=!0,le[J.count]=se,J.setMatrixAt(J.count++,se.matrix),$||(w.copy(M),$=!0);const ve=We*(1-Pa(_e,3.28,4.11));for(let re=-1;re<=1;re+=2){const ne=de*(X==="rescue"?.414:.28)*re;z.set(te+ne,ae-.027,ue).applyMatrix4(me),m.set(te+ne,ae-.027,bi(Me,Fe,ve)).applyMatrix4(me),W(z,m,.012*Te);const pe=X==="landing"&&re<0?.261:X==="rescue"&&re>0?.136:.115;S.set(ne,pe*de,0).multiplyScalar(Te).applyQuaternion(A).add(M),d.set(te+ne,ae-.042,bi(Me,Fe,ve)).applyMatrix4(me),d.lerp(S,1-fe),W(m,d,.0039*Te)}const H=fe*(1-Pa(he,0,.23));H>0&&(b.copy(M),b.y+=.012*Te,b.y+=.29*Te*he,v.setMatrixAt(v.count++,D.compose(b,F,g.set(K*H,K,K*H))))}for(const{mesh:L}of T)L.instanceMatrix.clearUpdateRanges(),L.visible=L.count>0,L.visible&&(L.instanceMatrix.needsUpdate=!0)}return V(0,null,!1),{subjects:o,track:r,update:V,cull:O,focus:()=>$?w:null}}const fa=64,du=.024,pu=[16773590,10152174,16762240,3781608,16741197];function J2(e,t){const a=new ut,s=new at(new Float32Array(t.length*fa*3),3).setUsage(ot),o=new at(new Float32Array(t.length*fa*3),3),n=new at(new Float32Array(t.length*fa).fill(1),1).setUsage(ot),r=new Float64Array(n.count).fill(-1/0),i=new Z;a.setAttribute("position",s),a.setAttribute("color",o),a.setAttribute("age",n);const c=t.map((y,v)=>{const k=new Ie(pu[v%pu.length]);for(let p=0;p<fa;p++)k.toArray(o.array,(v*fa+p)*3);return{unit:y,offset:v*fa,index:0,next:-1/0}}),l=new ht({vertexColors:!0,transparent:!0,depthWrite:!1,uniforms:{pixelHeight:{value:1}},vertexShader:`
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
      }`}),u=new ja(a,l);u.name="sea-trial-display-smoke",u.userData.dreamEmissionExcluded=!0,u.frustumCulled=!1,u.visible=!1;const f=new Rt;u.onBeforeRender=y=>{l.uniforms.pixelHeight.value=y.getCurrentViewport(f).w},e.add(u);let h=-1/0;return(y,v,k)=>{const p=y-h;h=y;const w=u.visible;if(u.visible=!v&&t[0].group.visible&&Number.isFinite(y),!!u.visible){if(!w||!(p>=0&&p<.3)){r.fill(-1/0);for(const M of c)M.next=-1/0}for(const M of c){const{unit:g,offset:z}=M,m=k.get(g.key),d=Number.isFinite(p)?p*(m?.advance??0):0;for(let x=z;x<z+fa;x++){const b=Math.min(1,(y-r[x])/(du*fa));n.setX(x,b),b<1&&s.setXYZ(x,s.getX(x)-d,s.getY(x)+p*b*.19,s.getZ(x)+p*b*.11)}if(y<M.next||!m?.moving||!g.group.visible||g.group.userData.atDeck)continue;i.set(-.72,.02,0).multiply(g.group.scale).applyQuaternion(g.group.quaternion).add(g.group.position);const S=z+M.index;r[S]=y,s.setXYZ(S,i.x,i.y,i.z),n.setX(S,0),M.index=(M.index+1)%fa,M.next=Math.max(M.next+du,y+.001)}s.needsUpdate=n.needsUpdate=!0}}}function Ki(e,t){let a=e;for(;a&&a!==t;){if(!a.visible)return!1;a=a.parent}return a===t&&t.visible}function fn(e,t,a){const s=e.get(t);s?s.push(a):e.set(t,[a])}function aa(e){const t=e instanceof Ku?e.stride:e.itemSize,a={start:0,count:0};let s=-1;return(o,n=!0)=>{!n&&s===o||(s=o,e.clearUpdateRanges(),o&&(o<e.count&&(a.count=o*t,e.updateRanges.push(a)),e.needsUpdate=!0))}}function _i(e,t,a,s){const o=t*16;if(!s){for(let n=0;n<16;n++)if(e.array[o+n]!==Math.fround(a.elements[n])){s=!0;break}}return s&&a.toArray(e.array,o),s}function Zi(e,t,a){const s=t.map(o=>o.layers.mask);for(const o of t)o.layers.disableAll();return a.frustumCulled=!1,a.userData.dreamEmissionExcluded=!0,a.visible=!1,e.add(a),()=>{e.remove(a),t.forEach((o,n)=>{o.layers.mask=s[n]})}}function eg(e,t){const a=t[0],s=a.geometry instanceof is,o=s?a.geometry.clone():a.geometry,n=s?a.material.clone():a.material,r=s?new po(new Float32Array(t.length),1).setUsage(ot):void 0;r&&(o.setAttribute("ringAlpha",r),n.forceSinglePass=!0,n.opacity=1,n.customProgramCacheKey=()=>"formation-rings",n.onBeforeCompile=v=>{v.vertexShader=`attribute float ringAlpha; varying float opacityAtRing;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 opacityAtRing=ringAlpha;`),v.fragmentShader=`varying float opacityAtRing;
`+v.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a *= opacityAtRing;
#include <opaque_fragment>`)});const i=new Ut(o,n,t.length);i.instanceMatrix.setUsage(ot);const c=aa(i.instanceMatrix),l=r&&aa(r);i.name=s?"formation-rings":"formation-instances-"+a.name,i.castShadow=a.castShadow,i.receiveShadow=a.receiveShadow,i.renderOrder=a.renderOrder;const u=Zi(e,t,i),f=new Array(i.castShadow?t.length:0);let h=0,y=0;return i.castShadow&&(i.onBeforeShadow=()=>{i.count=y},i.onAfterShadow=()=>{i.count=h}),{castShadow:i.castShadow,refresh(v,k,p){let w=0,M=0,g=!1,z=!1;for(const m of t)if(!(!Ki(m,e)||!m.material.visible)){if(!v.intersectsObject(m)){if(!i.castShadow||k===!1)continue;if(k){(!p||p.intersectsObject(m))&&(f[M++]=m);continue}}r&&r.getX(w)!==Math.fround(m.material.opacity)&&(r.setX(w,m.material.opacity),z=!0),g=_i(i.instanceMatrix,w++,m.matrixWorld,g)}i.count=h=w;for(let m=0;m<M;m++)g=_i(i.instanceMatrix,w++,f[m].matrixWorld,g);y=w,i.visible=w>0,c(y,g),l?.(h,z)},release(){u(),i.dispose(),s&&(o.dispose(),n.dispose())}}}function tg(e,t,a){const{geometry:s,material:o,renderOrder:n}=hf(t[0].userData.washScale,!1,a),r=new po(new Float32Array(4*t.length),4).setUsage(ot),i=new po(new Float32Array(t.length),1).setUsage(ot);s.setAttribute("stream",r),s.setAttribute("washPower",i),o.color.setHex(16777215);const c=new Ut(s,o,t.length);c.name="formation-wash",c.renderOrder=n,c.instanceMatrix.setUsage(ot),c.instanceColor=new po(new Float32Array(3*t.length),3).setUsage(ot);const l=aa(c.instanceMatrix),u=aa(c.instanceColor),f=aa(r),h=aa(i),y=c.instanceColor;for(const k of t)Ei.set(k,a);const v=Zi(e,t,c);return{refresh(k){let p=0,w=!1,M=!1,g=!1;for(const z of t){if(!Ki(z,e)||!z.material.visible||!k.intersectsObject(z))continue;w=_i(c.instanceMatrix,p,z.matrixWorld,w);const m=z.material.color;(y.getX(p)!==Math.fround(m.r)||y.getY(p)!==Math.fround(m.g)||y.getZ(p)!==Math.fround(m.b))&&(y.setXYZ(p,m.r,m.g,m.b),M=!0),z.userData.washFlow.toArray(r.array,p*4),i.getX(p)!==Math.fround(z.material.opacity)&&(i.setX(p,z.material.opacity),g=!0),p++}c.visible=p>0&&!!a.heights.value,c.count=p,l(p,w),u(p,M),f(p),h(p,g)},release(){for(const k of t)Ei.delete(k);v(),c.dispose(),o.dispose(),s.dispose()}}}function og(e,t){const a=t[0],s=df(a.plan,a.underway,t.length),o=s.transforms,n=aa(o),r=s.lights.geometry,i=Zi(e,t.map(c=>c.lights),s.lights);return{refresh(c){let l=0,u=!1;for(const f of t)!Ki(f.lights,e)||!c.intersectsObject(f.lights)||(u=_i(o,l++,f.lights.matrixWorld,u),s.beacon.value=f.beacon.value,s.maneuver.value=f.maneuver.value);r.instanceCount=l,s.lights.visible=l>0,n(l,u)},release(){i(),r.dispose(),s.lights.material.dispose()}}}function ag(e,t){const a=t.length*t[0].geometry.getAttribute("position").count,s=new ut,o=new Ku(new Float32Array(a*4),4).setUsage(ot),n=new ts(o,3,0),r=new at(new Float32Array(a*3),3),i=t[0].material.color.clone();for(let x=0;x<a;x++)r.setXYZ(x,i.r,i.g,i.b);let c=!1;const l=new at(new(a>65535?Uint32Array:Uint16Array)(a*3),1).setUsage(ot);s.setAttribute("position",n),s.setAttribute("trailOpacity",new ts(o,1,3)),s.setAttribute("color",r),s.setIndex(l);const u=aa(o),f=aa(r),h=aa(l),y=s.boundingSphere=new Io,v=new bt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Bt,forceSinglePass:!0});v.customProgramCacheKey=()=>"formation-trail-opacity",v.onBeforeCompile=x=>{x.vertexShader=`attribute float trailOpacity; varying float trailFade;
`+x.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 trailFade=trailOpacity;`),x.fragmentShader=`varying float trailFade;
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=trailFade;`)};const k=new qe(s,v);k.name="formation-travel-strips";const p=Zi(e,t,k),w=t.slice(),M=new Float64Array(t.length),g=new Z,z=new Io,m=new vt,d=new Uint32Array(t.length);let S=0;return{refresh(x){y.makeEmpty();let b=0;for(const R of t){if(!Ki(R,e)||!R.material.visible||(z.copy(R.geometry.boundingSphere).applyMatrix4(R.matrixWorld),!x.intersectsSphere(z)))continue;y.union(z);const D=x.planes[5].distanceToPoint(z.center);let T=b++;for(;T>0&&M[T-1]<D;)w[T]=w[T-1],M[T]=M[T-1],T--;w[T]=R,M[T]=D}k.visible=b>0;let C=0,A=0,F=!1,P=!1;for(let R=0;R<b;R++){const D=w[R],T=D.geometry.getAttribute("position"),{color:E,opacity:j}=D.material,_=D.geometry.drawRange.count,N=D.geometry.index.array,O=!D.matrixWorld.equals(m);if((R>=S||d[R]!==_)&&(d[R]=_,F=!0),F)for(let V=0;V<_;V++)l.array[A++]=N[V]+C;else A+=_;const $=_/3+2;if(E.equals(i)||(c=!0),c){const V=Math.fround(E.r),G=Math.fround(E.g),Y=Math.fround(E.b);for(let ie=C;ie<C+$;ie++)r.getX(ie)===V&&r.getY(ie)===G&&r.getZ(ie)===Y||(P=!0,r.setXYZ(ie,V,G,Y))}const W=o.array;if(O)for(let V=0;V<$;V++)g.fromBufferAttribute(T,V).applyMatrix4(D.matrixWorld),n.setXYZ(C,g.x,g.y,g.z),W[C++*4+3]=j;else{const V=T.array;let G=C*4;for(let Y=0;Y<$*3;Y+=3)W[G++]=V[Y],W[G++]=V[Y+1],W[G++]=V[Y+2],W[G++]=j;C+=$}}u(C),c&&f(C,P),S=b,h(A,F),s.setDrawRange(0,A)},release(){p(),v.dispose(),s.dispose()}}}function sg(e,t){const a=new Map,s=new Map,o=new Map,n=[],r=new Y1,i=[],c=[];e.traverse(g=>{g instanceof kd&&g.castShadow&&c.push(g),g instanceof qe&&!(g instanceof Ut)&&!Array.isArray(g.material)&&g.geometry.userData.fleetPart&&g.layers.mask===1&&fn(a,`${g.geometry.id}:${g.material.id}:${g.castShadow}:${g.receiveShadow}`,g)});for(const g of t){g.trail&&n.push(g.trail),g.wake?.userData.washScale&&fn(o,String(g.wake.userData.washScale),g.wake);const z=g.navigation;z&&fn(s,JSON.stringify(z.plan),z);const m=g.unit.group.userData.ring;m instanceof qe&&m.geometry instanceof is&&m.material instanceof bt&&fn(a,`marker:${JSON.stringify(m.geometry.parameters)}:${m.material.color.getHex()}:${m.material.depthWrite}`,m);for(const d of g.rings)fn(a,`downwash:${d.material.color.getHex()}`,d)}let l=0;for(const g of o.values())l+=g.length;if(l>=8)for(const g of o.values())i.push(tg(e,g,r));n.length>=8&&i.push(ag(e,n));for(const g of a.values())g.length>1&&i.push(eg(e,g));for(const g of s.values())g.length>1&&i.push(og(e,g));const u=new Pn,f=new vt,h=new vt,y=i.filter(g=>g.castShadow),v=c.length===1&&c[0]instanceof Yc?c[0]:void 0,k=e.onBeforeRender;let p=!0,w;const M=function(g,z,m,d,S,x){k.call(e,g,z,m,d,S,x);const b=g.shadowMap?.enabled;f.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);const C=!p&&h.equals(f);if(C&&w===b)return;let A;if(b&&y.length&&v?.castShadow&&(v.shadow.updateMatrices(v),A=v.shadow.getFrustum()),C){for(const F of y)F.refresh(u,b,A);w=b;return}w=b,h.copy(f),u.setFromProjectionMatrix(f,m.coordinateSystem,m.reversedDepth);for(const F of i)F.refresh(u,b,A);p=!1};return i.length&&(e.onBeforeRender=M),{invalidate(){p=!0},dispose(){e.onBeforeRender===M&&(e.onBeforeRender=k);for(const g of i)g.release();i.length=0,y.length=0,r.dispose()}}}const Cn=Object.freeze({trailPoints:20,trailLifetime:1.6,trailSampleInterval:.09,maxRotorHeight:6.5,maxHistoryStep:4});function Ns(e,t=1){return Number.isFinite(e)?Math.max(0,Math.min(t,e)):0}const ng=new Ie(15398641),ig=Array.from({length:Cn.trailPoints+1},(e,t)=>Float64Array.from({length:t},(a,s)=>s?Math.sin(s/(t-1)*Math.PI*.7):0)),rg=Float64Array.from({length:Cn.trailPoints},(e,t)=>.88+Math.sin(t*1.7)*.12);function Bc(e,t,a,s,o=0){const n=e.sampleSurfaceHeight?.(t,a,s);return n!==void 0&&Number.isFinite(n)?n:o}function cg({components:e},t){const a=new Float64Array(2*e.length);let s;return{tick(o){const n=Ns(o,1e7);s=t?.();for(let r=0;r<e.length;r++){const i=e[r].angularSpeed*n;a[2*r]=Math.cos(i),a[2*r+1]=Math.sin(i)}},place(o){const n=o.phases??=new Float64Array(a.length),r=Math.max(-1e6,Math.min(1e6,o.position.x)),i=Math.max(-1e6,Math.min(1e6,-o.position.z));for(let c=0;c<e.length;c++){const l=e[c],u=(r*l.directionX+i*l.directionY)*l.frequency+l.phase;n[2*c]=Math.sin(u),n[2*c+1]=Math.cos(u)}},height(o){const n=o.phases;let r=0;for(let i=0;i<e.length;i++){const c=e[i],l=a[2*i],u=a[2*i+1],f=n[2*i],h=n[2*i+1];r+=Mn(f*l-h*u,h*l+f*u,c.steepness,c.amplitude)}return s!==void 0&&(r+=La(o.position.x,-o.position.z,s)),r}}}function lg(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function ug(e){const t=new Ie(9549487);let a=!1;return e.traverse(s=>{if(a||!(s instanceof qe)||s===e.userData.wake||s===e.userData.ring)return;const o=s.material;(o instanceof na||o instanceof bt)&&(t.copy(o.color),a=!0)}),t}function Nf(e){return new bt({color:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,side:Bt,forceSinglePass:!0,fog:!0,blending:Ys})}function fg(e){const t=new ut,a=Cn.trailPoints;t.setAttribute("position",new at(new Float32Array(a*2*3),3).setUsage(ot));const s=new Uint16Array((a-1)*6);for(let n=0;n<a-1;n++){const r=n*2;s.set([r,r+1,r+2,r+1,r+3,r+2],n*6)}t.setIndex(new at(s,1)),t.setDrawRange(0,0);const o=new qe(t,Nf(e));return o.name="formation-travel-wake",o.userData.dreamEmissionExcluded=!0,t.boundingSphere=new Io,o.visible=!1,o}function hg(e,t,a={}){const s=new Zt;s.name="formation-environment-reaction",s.userData.dreamEmissionExcluded=!0,e.add(s);const o=t.map(c=>{const l=new Zt;l.name=`formation-reaction:${c.key}`,l.userData.dreamEmissionExcluded=!0,s.add(l);const u=c.group.userData.wake,f=u instanceof qe&&u.material instanceof bt?u:void 0,h=f?.userData.washFlow;h&&(c.type==="undersea-systems-tender"||c.type==="autonomous-mine-support-ship")&&(h.z=2.5,h.w=.82);const y=c.group.children[0],v=y?.userData.navigationPlan,k=v&&c.domain!=="subsurface"?df(v,!!a.navigationLights):void 0;k&&(k.lights.scale.copy(y.scale),c.group.add(k.lights));const p=y instanceof qe?y.material.userData?.causticClock:void 0,w=c.domain==="air"&&c.group.userData.rotor instanceof Sd,M=ug(c.group).lerp(new Ie(c.domain==="air"?13098199:13690076),.35),g=qs(c.type),z=c.domain==="air"?void 0:fg(M);z&&l.add(z);const m=w?Array.from({length:2},()=>{const d=new qe(new is(.94,1,36),Nf(M));return d.name="rotor-surface-downwash-reaction",d.userData.dreamEmissionExcluded=!0,d.rotation.x=-Math.PI/2,d.visible=!1,l.add(d),d}):[];return{unit:c,profile:g,root:l,wake:f,causticClock:p,navigation:k,wakeScale:f?.scale.clone(),wakeColor:f?.material.color.clone(),wakeOpacity:a.surfaceWakeOpacity===void 0?f?.material.opacity??0:Ns(a.surfaceWakeOpacity),trail:z,rings:m,history:[],recycledHistory:[],anchor:new Z,lastAt:-1/0,visualScale:1,sternOffset:f?Math.abs(f.position.x)+.3:c.domain==="subsurface"?1.1:.63}}),n=o.some(c=>c.unit.domain==="surface"&&c.navigation)?Z1():void 0,r=t.filter(c=>c.domain==="air"&&c.group.userData.formationUnit?.drill&&!c.group.userData.rotor),i=sg(e,o);return{group:s,units:o,options:a,field:a.wakePlan&&a.sampleSurfaceHeight&&t.some(c=>c.domain==="surface")?cg(a.wakePlan,a.wakeSurge):void 0,demonstration:n,smoke:r.length?J2(s,r):void 0,batches:i,dispose:()=>{n?.dispose(),i.dispose()}}}function Nc(e){for(;e.history.length;)e.recycledHistory.push(e.history.pop());e.lastAt=-1/0,e.trail&&(e.trail.visible=!1,e.trail.geometry.setDrawRange(0,0),e.trail.material.opacity=0);for(const t of e.rings)t.visible=!1,t.material.opacity=0}function dg(e,t,a,s){const{trail:o,history:n,anchor:r,unit:i}=e;if(!o)return;const c=s.options,l=i.domain==="surface"?s.field:void 0,{trailLifetime:u,trailSampleInterval:f,trailPoints:h,maxHistoryStep:y}=Cn,v=n[n.length-1];for(v&&(t<v.at||r.distanceToSquared(v.position)>y**2)&&Nc(e);n.length&&t-n[0].at>u;)e.recycledHistory.push(n.shift());if(a>0&&t-e.lastAt>=f){const b=n[n.length-1];if(!b||r.distanceToSquared(b.position)>4e-4){const C=n.length>=h-1?n.shift():e.recycledHistory.pop()??{position:new Z,at:0,strength:0};C.position.copy(r),l?.place(C),C.at=t,C.strength=a,n.push(C),e.lastAt=t}}const k=n[n.length-1],p=a>0&&k&&r.distanceToSquared(k.position)>1e-6,w=Math.min(h,n.length+(p?1:0));if(w<2||!k){o.visible=!1,o.geometry.setDrawRange(0,0);return}const M=o.geometry.getAttribute("position"),g=e.profile.propulsion==="waterjet"?.65:e.profile.propulsion==="pumpjet"?.6:e.profile.propulsion==="electric-screw"?.75:1,z=(i.domain==="surface"?.24:.11)*e.visualScale*g,m=ig[w],d=o.geometry.boundingSphere;d.center.copy(k.position);let S=0;for(let b=0;b<w;b++){const C=b<n.length?n[b].position:r,A=n[Math.max(0,b-1)].position,F=b+1<n.length?n[b+1].position:r,P=F.x-A.x,R=F.z-A.z,D=Math.sqrt(P*P+R*R)||1,E=1-(b<n.length?Ns((t-n[b].at)/u):0),j=z*m[b]*E,_=i.domain==="subsurface"?rg[b]:1,N=-R/D*j*_,O=P/D*j*_,$=b>=n.length||n[b].at===t,W=i.domain==="surface"&&!$?(l?l.height(n[b]):Bc(c,C.x,C.z,t,C.y-.035))+.035:C.y,V=C.x-d.center.x,G=W-d.center.y,Y=C.z-d.center.z;S=Math.max(S,V*V+G*G+Y*Y),M.setXYZ(b*2,C.x+N,W,C.z+O),M.setXYZ(b*2+1,C.x-N,W,C.z-O)}d.radius=Math.sqrt(S)+z+1e-4,M.needsUpdate=!0,o.geometry.setDrawRange(0,(w-1)*6);const x=1-Ns((t-k.at)/u);o.material.opacity=(i.domain==="surface"?.18:.14)*e.profile.disturbance*k.strength*x,o.visible=o.material.opacity>.001&&(i.domain!=="surface"||c.waterVisible!==!1)}function pg(e,t,a,s){e.batches.invalidate(),e.smoke?.(t,a,s);const o=!a&&e.demonstration?.active(),n=Number.isFinite(t),r=!a&&n?t:0,i=r?Math.pow(Math.max(0,Math.cos(r*Math.PI*2)),6):1,c=e.group.parent;e.field?.tick(r);let l=!1;for(const u of e.units){const{unit:f,wake:h,wakeScale:y,wakeColor:v,rings:k,anchor:p}=u,w=s.get(f.key),M=n&&!!w&&lg(f.group),g=!a&&M&&w?.moving?Ns(w.motionStrength):0,z=M?r:0;if(u.navigation){const{lights:D,beacon:T,maneuver:E}=u.navigation;D.visible=M&&(!!e.options.navigationLights||f.domain==="air"||!!o),T.value=M?i:1,E.value=o?1:0}if(u.causticClock&&(u.causticClock.value=r),h&&y&&v){const D=g*u.profile.disturbance;h.scale.copy(y),h.userData.washFlow?(h.userData.washFlow.x=z,h.userData.washFlow.y=D):(h.scale.x*=1+D*.55,h.scale.y*=1+D*(u.profile.propulsion==="waterjet"?-.1:.15)),h.material.opacity=Math.min(.55,u.wakeOpacity+D*.12),h.material.color.copy(v).lerp(ng,D*.1)}if(a||!M||e.options.waterVisible===!1&&f.domain!=="subsurface"){Nc(u);continue}if(!k.length&&(!u.trail||!g&&!u.history.length))continue;if(f.group.matrixWorldAutoUpdate){const D=f.group.parent===c;D&&!l&&(c?.updateWorldMatrix(!0,!1),l=!0),f.group.updateWorldMatrix(!D,!1)}const m=f.group.matrixWorld.elements;u.visualScale=Math.hypot(m[0],m[1],m[2]);const d=-u.sternOffset,S=f.domain==="surface"?-.1:0;if(p.set(d*m[0]+S*m[4]+m[12],d*m[1]+S*m[5]+m[13],d*m[2]+S*m[6]+m[14]),!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.z)){Nc(u);continue}if(u.trail&&(f.domain==="surface"&&(p.y=Bc(e.options,p.x,p.z,t,p.y-.035)+.035),dg(u,t,g,e)),!k.length)continue;const x=m[12],b=m[13],C=m[14],A=Bc(e.options,x,C,t),F=b-A,P=Ns(1-Math.max(0,F)/Cn.maxRotorHeight),R=(.38+.62*g)*u.profile.disturbance;for(let D=0;D<k.length;D++){const T=k[D],E=((t*.45+D*.5)%1+1)%1,j=(.9+E*1.35)*u.visualScale;T.position.set(x,A+.045,C),T.scale.set(j,j*.8,1),T.material.opacity=Math.sin(E*Math.PI)*.16*R*P,T.visible=F>0&&T.material.opacity>.001}}}function qf(e,t){const{time:a,celestial:s,aircraftCount:o,subsurfaceOptics:n,completeStarfieldPlan:r,sight:i}=e,c=a==="night"?"moon":"sun",l=s[c],u=c==="moon"?s.moon.illumination:1,f=Gd({body:c,viewLayer:t,supportedAircraftCount:o,aboveHorizon:l.aboveHorizon,subsurfaceTransmission:n.activeBodyVisible}),h=l.aboveHorizon&&u>=.002&&(t==="surface"||t==="sky"),y=Jh(r,{...i,viewLayer:t});return{activeBodyKind:c,activeBody:l,activeBodyBrightness:u,celestialProminence:f,celestialReflectionVisible:h,starfieldPlan:y}}function*mu(e,t,a,s,o=qf(e,t)){const{starfieldSeed:n,season:r,currentSpeed:i,windHeading:c,windSpeed:l,seaState:u,extreme:f,live:h,painting:y,skyRenderer:v,skySeed:k,trials:p,storming:w,climate:M,time:g,region:z,regionId:m,displayedFleet:d,displayedAirWing:S,formationPlan:x,exerciseId:b,result:C,theme:A,celestial:F,subsurfaceOptics:P,reducedMotion:R,contactPlan:D,lifeProfile:T,wildlifePlan:E,wavePlan:j,auroraPlan:_,atmospherePlan:N}=e,{visibility:O,precipitation:$}=e.sight,{activeBodyKind:W,activeBody:V,activeBodyBrightness:G,celestialProminence:Y,celestialReflectionVisible:ie,starfieldPlan:oe}=o,ee=_.visible&&t!=="stars"&&t!=="subsurface",ce={paint:null},L=Lm[A][g];yield;const B=t==="stars"?A==="dark"?2698059:5331064:t==="subsurface"?A==="dark"?1059640:3234920:L[0];s.background=new Ie(B),s.fog=t==="stars"?null:new Zu(B,t==="subsurface"?.052:N.fog.horizonDensity);const X=new zd(t==="stars"?10262728:t==="subsurface"?5079440:L[1],t==="subsurface"?464674:g==="night"?1515566:14147800,t==="stars"?.72:t==="subsurface"?1.35:g==="night"?1.13:g==="day"?1.7:1.45);s.add(X);const ue=vc(F.sun.azimuth,F.sun.altitude),ae=new Z(ue.x,ue.y,ue.z).normalize(),te=t==="subsurface"?Pl(ue):null,Me=te?new Z(te.x,te.y,te.z).normalize():ae,Fe=g==="dusk"||g==="dawn",de=new Yc(Fe?16761225:g==="night"?11455231:16774620,g==="night"?.12+1.05*G:w?1.1:Fe?3.2:2.5);Fe&&t==="surface"&&X.groundColor.setHex(6640220),de.position.copy(ae).multiplyScalar(60),e.observation&&de.color.multiply(ed(e.observation.plan)),de.castShadow=!1,t!=="subsurface"&&t!=="stars"&&s.add(de);let ke=null;W==="sun"&&Y.renderInScene&&(ke=Tm(g,Y,!1,A),s.add(ke));const se=vc(F.moon.azimuth,F.moon.altitude),me=new Z(se.x,se.y,se.z).normalize(),we=t==="subsurface"?Pl(se):null,Te=we?new Z(we.x,we.y,we.z).normalize():me;g==="night"&&(V.aboveHorizon?de.position.copy(me).multiplyScalar(60):de.intensity=0,ee&&X.color.lerp(new Ie(5092515),.15*_.intensity));let Ce=null;W==="moon"&&Y.renderInScene&&(Ce=Rm(me,ae,A,Y),s.add(Ce));const _e=t==="subsurface"&&P.activeBodyVisible,{skyCanopy:We,seekLight:Q,setAboveWaterView:fe,water:ye,waterGeometry:ge,crestClock:he,foamMesh:K,auroraEngine:J,underseaSilt:le,seaCreatures:ve,seabed:H,wildlife:re,ships:ne,aircraft:pe,atmosphere:ze,starfield:je}=yield*Vm({observation:e.observation,painting:y,skyRenderer:v,skySeed:k,solarDirection:ae,lunarDirection:me,waterLight:ie||_e?{direction:W==="sun"?Me:Te,brightness:G*(_e?P.transmittance:1)}:void 0,paintTextures:a,onPaintReady:()=>ce.paint?.(),scene:s,colors:L,theme:A,viewLayer:t,starfieldPlan:oe,contactPlan:D,wavePlan:j,auroraPlan:_,atmospherePlan:N,time:g,climate:M,region:z,exerciseId:b,lifeProfile:T,currentSpeed:i,wildlifePlan:E,displayedFleet:d,displayedAirWing:S,formationPlan:x,result:C}),Ee=e.observation,Ne=t==="stars"?1:g==="night"?.62:g==="day"?.06:.28,Ve=Ee&&je?.starBatches.length&&t!=="subsurface"?n1(Ee,je.root,Ne):null,Be=Ee&&t!=="subsurface"?i1(Ee,g==="night",Ce??ke,de,ae,me):null;function Ue(tt){if(Q(tt),Be?.(tt),Ve?.(tt),Ee&&je&&t!=="subsurface"){const{frame:rt}=Ee;for(const St of je.starBatches)St.mesh.quaternion.setFromAxisAngle(rt.y,-tt*rt.observer.rate)}}Ue(0),t==="surface"&&(p||M!=="ocean"||m!=="equatorial-convergence")&&s.add(Hm(m,g,ae,M!=="ocean",w)),yield;const Mt=f==="tsunami",Pt=f&&t!=="stars"&&t!=="subsurface"?a2(s,f):null;if(Mt){ge.setAttribute("surge",new at(new Float32Array(ge.getAttribute("position").count),1).setUsage(ot));const tt=ye.material;tt.defines={...tt.defines,SEA_SURGE:1}}const mt=t==="surface"&&g!=="night"&&ae.y>0&&ne.length>0&&!w;if(mt){const tt=ne.length===1,rt=tt?3.1:15,St=tt||window.matchMedia("(pointer:coarse)").matches?1024:2048;de.castShadow=!0,de.shadow.mapSize.set(St,St),de.shadow.bias=-7e-5,de.shadow.normalBias=tt?.004:.012,Object.assign(de.shadow.camera,{left:-rt,right:rt,top:rt,bottom:-rt,near:20,far:92}),de.shadow.camera.updateProjectionMatrix(),s.add(de.target);for(const Ge of ne)Ge.traverse(U=>{U instanceof qe&&U.material instanceof na&&!U.material.transparent&&(U.castShadow=!0,U.receiveShadow=!0)})}re.forEach((tt,rt)=>{Fc(tt,Dc(st(b,m,String(tt.userData.memberId??rt),"creature-glow"),g,"creature"))});const Ao=[...ne,...pe,...re],mo=[...ne,...pe];if(h)for(const tt of ne){const rt=tt.userData.formationUnit,St=new qe(new Xu(.25,.36,4),new bt({color:rt.ordinal===0?7464447:16757829,fog:!1}));St.rotation.z=Math.PI,St.position.set(0,1.64,0),tt.add(St)}const _o={value:0},Po=hg(s,mo.map(tt=>{const rt=tt.userData.formationUnit;return{key:rt.key,type:rt.type,domain:rt.domain,group:tt}}),{waterVisible:ye.visible,navigationLights:g!=="day"||w||$!=="none"||O<=6,surfaceWakeOpacity:.2+j.whitecapFraction*.24,wakePlan:j,wakeSurge:Mt?()=>_o.value:void 0,sampleSurfaceHeight:(tt,rt,St)=>Zc(j,tt,-rt,St)+(Mt?La(tt,-rt,_o.value):0)}),ia=[],Co=new Set;for(const tt of ne){const rt=tt.userData.wake;if(!rt)continue;const St=Ei.get(rt);St&&Co.has(St)||(St&&Co.add(St),ia.push(rt))}const Wt=X2(ge),ao=Q2(s,ne,Wt),lo=A2(M,g,r,$,w||!!f,l),Do=V2(s,ne,ao,{seed:st(n,b,"shipmates"),weather:lo,wind:l,windHeading:c,seaState:u,result:C,reduced:R}),_a=ye.visible?t2(ye,j,new Ie(L[2]),t==="subsurface"):null;function $a(){ce.paint=null,Po.dispose(),Ao.forEach(bf),Of(s),de.dispose()}return{skyCanopy:We,seekLight:Ue,setAboveWaterView:fe,water:ye,waterGeometry:ge,crestClock:he,foamMesh:K,auroraEngine:J,underseaSilt:le,seaCreatures:ve,seabed:H,wildlife:re,ships:ne,aircraft:pe,atmosphere:ze,starfield:je,sunLight:de,sunAirDirection:ae,sunDirection:Me,moonDirection:Te,sunDisk:ke,moonDisk:Ce,scene:s,shadows:mt,surge:Mt,oceanEvent:Pt,dreamSubjects:Ao,formationSubjects:mo,formationEffects:Po,surfaceHeight:Wt,boats:ao,weather:lo,watch:Do,wakes:ia,moveOcean:_a,refresh:ce,surgeClock:_o,dispose:$a}}function Of(e){const t=new Set,a=s=>{t.has(s)||(t.add(s),s.dispose())};e.traverse(s=>{if(s instanceof Ut&&s.dispose(),s instanceof qe||s instanceof ja||s instanceof Qu||s instanceof Xc){a(s.geometry);const o=s.material;Array.isArray(o)?o.forEach(a):o&&a(o)}})}const mg=`
 varying vec2 coord;
 void main(){
   coord=.5+.5*position.xy;
   gl_Position=vec4(position.xy,-1.,1.);
 }`,gu=`
 uniform mat3 toPast,toFuture;
 varying vec3 p,f;
 void main() {
   vec3 ray=vec3(position.xy,1.);
   p=toPast*ray;
   f=toFuture*ray;
   gl_Position=vec4(position.xy,-1.,1.);
 }`,gg=`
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
 }`,vg=`
 uniform sampler2D past,future;
 uniform float fraction;
 varying vec3 p,f;
 void main() {
   // A uniform endpoint skips the unused page, including the entire
   // first interval and any camera lead beyond the second sample.
   vec3 x=textureLod(past,.5+.5*p.xy/p.z,0.).rgb;
   if(fraction>0.) x=mix(x,textureLod(future,.5+.5*f.xy/f.z,0.).rgb,fraction);
   gl_FragColor=vec4(x,1.);
 }`;function rc(e,t){return{target:new Es(e,t,{depthBuffer:!1,generateMipmaps:!1}),eye:new Vi,time:0}}function vu(e,t,a,s,o){const n=t.projectionMatrix.elements,r=a.projectionMatrix.elements,i=t.matrixWorld.elements,c=a.matrixWorld.elements;function l(y,v){return c[y]*i[v]+c[y+1]*i[v+1]+c[y+2]*i[v+2]}const u=r[0]*s,f=r[5]*o;e.set(u*l(0,0)/n[0],u*l(0,4)/n[5],-u*l(0,8),f*l(4,0)/n[0],f*l(4,4)/n[5],-f*l(4,8),-l(8,0)/n[0],-l(8,4)/n[5],l(8,8));const h=e.elements;for(let y=0;y<3;y++)h[y+6]+=h[y]*n[8]+h[y+3]*n[9];for(let y=0;y<9;y+=3)h[y]-=h[y+2]*r[8]*s,h[y+1]-=h[y+2]*r[9]*o;return e}function Mi(e,t,a=-1,s=-1,o=1,n=1,r=-1,i=1){const c=e.elements;for(let l=0;l<4;l++){const u=l&1?i:r,f=l&2?o:a,h=c[2]*u+c[5]*f+c[8],y=c[1]*u+c[4]*f+c[7];if(h<=0||Math.abs(c[0]*u+c[3]*f+c[6])>h*(1-2*t.x)||y>h*(n-2*t.y)||y<h*(s+2*t.y))return!1}return!0}const ha=new Float64Array(8),yu=new Float64Array(10),cc=new Float64Array(12);function wu(e,t,a,s,o,n,r,i){const c=s.elements,l=o>>1,u=o&1?1:-1,f=l===0?1-2*n.x:(o&1?i:-r)-2*n.y,h=u*c[l]-f*c[2],y=u*c[3+l]-f*c[5],v=u*c[6+l]-f*c[8]+1e-6;let k=e[t-2],p=e[t-1],w=k*h+p*y+v,M=0;for(let g=0;g<t;g+=2){const z=e[g],m=e[g+1],d=z*h+m*y+v;if(d>=0!=w>=0){const S=w/(w-d);a[M++]=k+S*(z-k),a[M++]=p+S*(m-p)}d>=0&&(a[M++]=z,a[M++]=m),k=z,p=m,w=d}return M}function yg(e,t,a,s,o,n,r=0,i=n,c=-1,l=1){if(r>=i)return!1;ha[0]=ha[6]=-1,ha[2]=ha[4]=1,ha[1]=ha[3]=2*r/n-1,ha[5]=ha[7]=2*i/n-1;let u=1,f=-1,h=1,y=-1;for(let p=0;p<4;p++){const w=wu(ha,8,yu,t,p,s,c,l);if(w)for(let M=0;M<4;M++){const g=wu(yu,w,cc,a,M,s,c,l);for(let z=0;z<g;z+=2){const m=cc[z],d=cc[z+1];u=Math.min(u,m),f=Math.max(f,m),h=Math.min(h,d),y=Math.max(y,d)}}}if(u>f)return!1;const v=Math.max(0,Math.floor((.5+.5*u)*o)-2),k=Math.max(r,Math.floor((.5+.5*h)*n)-2);return e.set(v,k,Math.min(o,Math.ceil((.5+.5*f)*o)+2)-v,Math.min(i,Math.ceil((.5+.5*y)*n)+2)-k),!0}class wg{constructor(t,a,s,o){this.width=t,this.height=a,this.canopy=s,this.strips=t*a>6e6?9:5,this.wide=t+2*Math.ceil(t*.12);const n=Math.ceil((a+2*Math.ceil(a*.062))/(2*this.strips))*2;this.tall=n*this.strips,this.past=rc(this.wide,this.tall),this.future=rc(this.wide,this.tall),this.work=rc(this.wide,this.tall),this.uniforms.inset.value.set(.5/this.wide,.5/this.tall),this.safe.copy(this.uniforms.inset.value).addScalar(.0091),this.strip=new Es(this.wide,n,{samples:o,depthBuffer:!1,generateMipmaps:!1}),this.blit=new qe(this.geometry,new ht({vertexShader:mg,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{strip:{value:this.strip.texture}},fragmentShader:"uniform sampler2D strip; varying vec2 coord; void main(){gl_FragColor=texture2D(strip,coord);}"})),this.full.frustumCulled=this.blit.frustumCulled=this.image.frustumCulled=!1}width;height;canopy;past;future;work;strips;wide;tall;strip;geometry=new ut().setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3));blit;uniforms={past:{value:null},future:{value:null},toPast:{value:new kl},toFuture:{value:new kl},fraction:{value:0},inset:{value:new At},rows:{value:new At(0,1)}};image=new qe(this.geometry,new ht({uniforms:this.uniforms,vertexShader:gu,fragmentShader:gg,depthTest:!1,depthWrite:!1,toneMapped:!1}));full=new qe(this.geometry,new ht({uniforms:this.uniforms,vertexShader:gu,fragmentShader:vg,depthTest:!1,depthWrite:!1,toneMapped:!1}));area=new Rt;fillEye=new Vi;screen=new Yi;safe=new At;save=new Z;reveal=new Rt;fromBottom=!1;index=0;pages=0;previousTime=0;following=!1;stride=0;interval=1/120;direction=new Z;displacement=new Z;previousView=new ga;turn=new ga;bearing=new Z;*warm(t,a){for(const s of[this.strip,this.work.target,this.future.target,this.past.target])t.initRenderTarget(s),s===this.work.target&&this.width*this.height>6e6?yield"linking":yield;try{t.setRenderTarget(this.strip),t.compile(this.canopy,a),t.setRenderTarget(this.work.target),t.compile(this.blit,this.screen)}finally{t.setRenderTarget(null)}t.compile(this.canopy,a),t.compile(this.image,this.screen),t.compile(this.full,this.screen),yield}prime(t,a){const{strip:s,work:o,canopy:n}=this,r=n.material.userData.skyClock.value;s.scissor.set(0,0,8,8),s.scissorTest=!0,o.target.scissor.set(0,this.tall-s.height,8,8),o.target.scissorTest=!0;try{this.advance(t,a,r,0);for(const{target:i}of[this.past,this.future])t.setRenderTarget(i),t.clear(!0,!1,!1)}finally{t.setRenderTarget(null),s.scissorTest=o.target.scissorTest=!1,this.restart()}}restart(){this.pages=this.index=this.previousTime=0}advance(t,a,s,o,n){const{work:r,canopy:i,strip:c}=this,l=i.material.userData.skyClock,u=r.eye;if(this.index===0){u.copy(a,!1);const y=(this.pages?this.strips*1.46-.5:2*this.strips-2)*this.interval,v=n?.(u,y)===!0;if(v&&!this.pages)u.quaternion.slerp(a.quaternion,.5),u.position.lerp(a.position,.5);else if(!v&&this.pages&&!this.following){this.turn.copy(this.previousView).invert().multiply(a.quaternion),this.turn.w<0&&this.turn.set(-this.turn.x,-this.turn.y,-this.turn.z,-this.turn.w);const k=2*Math.acos(Math.min(1,this.turn.w));k>1e-6&&k<1.25?(this.bearing.set(this.turn.x,this.turn.y,this.turn.z).normalize(),this.stride=this.stride>.48*k&&this.stride<2.1*k?.8*k+.2*this.stride:k,this.turn.setFromAxisAngle(this.bearing,Math.min(1.25,this.stride*1.66)),u.quaternion.multiply(this.turn),this.direction.set(0,0,o).applyQuaternion(u.quaternion),this.displacement.set(0,0,o).applyQuaternion(a.quaternion),u.position.add(this.direction.sub(this.displacement))):this.stride=0}else this.stride=0;this.following=v,this.previousView.copy(a.quaternion),u.updateMatrixWorld(),r.time=s+(this.strips*(this.pages?2:1)-1)*this.interval}const f=t.autoClear;this.save.copy(i.position);const h=this.fromBottom?this.index*c.height:this.tall-c.height*(this.index+1);try{l.value=r.time,i.position.copy(u.position),i.updateMatrixWorld(!0),c.viewport.set(0,-h,this.wide,this.tall);const y=u.projectionMatrix.elements,v=y[0],k=y[5],p=y[8],w=y[9];y[0]*=this.width/this.wide,y[8]*=this.width/this.wide,y[5]*=this.height/this.tall,y[9]*=this.height/this.tall;try{t.setRenderTarget(c),t.autoClear=!0;const M=i.material.userData.selectCloudStrip?.(u,c);try{t.render(i,u)}finally{M?.()}}finally{y[0]=v,y[5]=k,y[8]=p,y[9]=w}r.target.viewport.set(0,h,this.wide,c.height),t.setRenderTarget(r.target),t.autoClear=this.index===0,t.render(this.blit,this.screen)}finally{l.value=s,i.position.copy(this.save),i.updateMatrixWorld(!0),t.autoClear=f,t.setRenderTarget(null)}if(++this.index===this.strips){const y=this.past;this.past=this.future,this.future=r,this.work=y,this.pages=Math.min(this.pages+1,2),this.index=0}}draw(t,a,s,o,n,r){const{canopy:i,uniforms:c}=this,l=i.material.userData.skyClock.value,u=l-this.previousTime;(u>.15||u<0)&&(this.pages=0,this.index=0),u>0&&u<.05&&(this.interval+=.16*(u-this.interval)),this.previousTime=l,!this.pages&&!this.index&&(this.fromBottom=n),u!==0&&this.advance(t,a,l,s,r),a.updateMatrixWorld();const f=t.getScissorTest();let h=0,y=this.height;if(f){const D=t.getPixelRatio();t.getScissor(this.reveal),h=Math.max(0,Math.floor(this.reveal.y*D)),y=Math.min(y,Math.ceil((this.reveal.y+this.reveal.w)*D)+1)}const v=2*h/this.height-1,k=2*y/this.height-1;if(!this.pages&&!this.index)return o();const p=this.pages?2:2*this.index/this.strips,w=this.fromBottom?-1:1-p,M=this.fromBottom?p-1:1,g=c.inset.value;this.pages?c.rows.value.set(0,2):c.rows.value.set(.5+.5*w+g.y,.5+.5*M-g.y);const z=this.pages?this.future:this.work,m=this.pages<2?z:this.past,d=be.clamp((l-m.time)/Math.max(.001,z.time-m.time),0,1);c.past.value=m.target.texture,c.future.value=z.target.texture,this.direction.subVectors(z.eye.position,m.eye.position);const S=this.direction.lengthSq(),x=this.displacement.subVectors(a.position,m.eye.position).dot(this.direction);c.fraction.value=S>1e-4?be.lerp(d,be.clamp(x/S,0,1),be.smoothstep(S,1e-4,.16)):d;const b=vu(c.toPast.value,a,m.eye,this.width/this.wide,this.height/this.tall),C=vu(c.toFuture.value,a,z.eye,this.width/this.wide,this.height/this.tall),A=c.fraction.value,F=(A===1||Mi(b,this.safe,v,w,k,M))&&(A===0||Mi(C,this.safe,v,w,k,M));F&&c.fraction.value===1&&(c.past.value=c.future.value,b.copy(C),c.fraction.value=0);const P=!F&&!Mi(b,g,v,w,k,M)&&!Mi(C,g,v,w,k,M)&&yg(this.area,b,C,g,this.width,this.height,h,y,w,M),R=t.autoClear;try{if(this.image.material.depthWrite=this.image.material.depthTest=P,t.autoClear=!0,t.render(F?this.full:this.image,this.screen),t.autoClear=!1,P){i.traverse(xg);const D=this.area.z<this.width||this.area.w<y-h;D&&(f||t.getScissor(this.reveal),t.setScissor(this.area.multiplyScalar(1/t.getPixelRatio())),f||t.setScissorTest(!0));const T=i.material.userData.skyClock;this.pages||this.save.copy(i.position);try{this.pages||(this.fillEye.copy(a,!1),this.fillEye.position.copy(z.eye.position),T.value=z.time,i.position.copy(z.eye.position),i.updateMatrixWorld(!0)),t.render(i,this.pages?a:this.fillEye)}finally{this.pages||(T.value=l,i.position.copy(this.save),i.updateMatrixWorld(!0)),D&&(f||t.setScissorTest(!1),t.setScissor(this.reveal))}t.clearDepth()}i.visible=!1,o()}finally{P&&i.traverse(bg),i.visible=!0,t.autoClear=R}}dispose(){this.past.target.dispose(),this.future.target.dispose(),this.work.target.dispose(),this.strip.dispose(),this.geometry.dispose(),this.image.material.dispose(),this.full.material.dispose(),this.blit.material.dispose()}}function xg(e){e instanceof qe&&(e.material.depthTest=!0)}function bg(e){e instanceof qe&&(e.material.depthTest=!1)}const jo=new WeakMap;function Uf(e,t,a,s){let o=jo.get(t);if(o&&(o.width!==a||o.height!==s)&&(o.dispose(),jo.delete(t),o=void 0),!o){const n=Math.min(4,e.capabilities.maxSamples);o=new wg(a,s,t,n),jo.set(t,o)}return o}function Vf(e){jo.get(e)?.dispose(),jo.delete(e)}function Yf(e,t,a){return t*a>=12e5&&t*a<=12e6&&Math.max(t,a)*1.36<=e.capabilities.maxTextureSize}const xu=new WeakSet;function n0(e){xu.has(e)||(xu.add(e),e.material.addEventListener("dispose",()=>Vf(e)))}function Mg(e,t){const a=jo.get(e);!a||jo.has(t)||(jo.delete(e),a.restart(),a.canopy=t,n0(t),jo.set(t,a))}function Gf(e,t,a){const s=window.devicePixelRatio||1;if(a)return s;const o=window.matchMedia("(pointer: coarse)").matches?245e4:44e5;return Math.min(s,2.6,Math.sqrt(o/Math.max(1,e*t)))}function*kg(e,t,a,s=!1){const o=e.getSize(new At),n=Gf(o.x,o.y,!s),r=Math.floor(o.x*n),i=Math.floor(o.y*n);Yf(e,r,i)&&(n0(a),yield*Uf(e,a,r,i).warm(e,t))}function Sg(e,t,a){t instanceof Vi&&jo.get(a)?.prime(e,t)}function zg(e,t,a,s,o,n){let r;const i=new At;n0(t);function c(){r?.restart(),r=void 0}function l(){const u=a.background;a.background=null;try{o()}finally{a.background=u}}return{draw(u,f=!1){const{x:h,y}=e.getDrawingBufferSize(i);if(r??=jo.get(t),r&&(h!==r.width||y!==r.height)&&(c(),Vf(t)),!t.children[0]?.visible||!Yf(e,h,y))return o();r??=Uf(e,t,h,y),r.draw(e,s,u,l,f,n)},dispose:c}}function bu(e,t){const a=performance.now()+t;do{const s=e.next();if(s.done)return!0;if(s.value==="linking")return!1}while(performance.now()<a);return!1}function*lc(e,t){const a=e.info.programs?.length??0,s=t();s&&(yield*s);const o=e.info.programs?.slice(a)??[];if(!o.length)return;yield"linking";const n=e.getContext(),r=n.getExtension("KHR_parallel_shader_compile"),i=performance.now()+250;for(const c of o)if(c.program){for(;r&&performance.now()<i&&!n.getProgramParameter(c.program,r.COMPLETION_STATUS_KHR);)yield"linking";c.getUniforms(),c.getAttributes(),yield}}class Ag{settings;entries=new Map;pending=new Map;preparing=new Map;previous;timer;frame;current(t){return this.settings===t}contextLost(){this.pause();for(const t of this.entries.keys())this.preparing.delete(t)}activate(t,a,s,o){if(this.pause(),this.settings!==t){const c=this.entries.get(a);this.entries.delete(a),this.dispose(),this.previous=c,this.settings=t}this.preparing.delete(a);const n=this.entries.get(a);if(n)return n;const r=this.pending.get(a),i=Gi(r?.stage??mu(t,a,s,new Ta,o));return this.previous?.skyCanopy&&i.skyCanopy?.material.userData.paintable&&!t.reducedMotion&&Mg(this.previous.skyCanopy,i.skyCanopy),this.pending.delete(a),this.entries.set(a,i),i}*prepareLayer(t,a,s,o,n){const r=new Ta,i={scene:r,stage:mu(t,a,n,r)};this.pending.set(a,i);const c=yield*i.stage;this.pending.delete(a),this.entries.set(a,c),yield,yield*c.watch.prepare(),yield*lc(s,()=>{const u=s.shadowMap.enabled;s.shadowMap.enabled=c.shadows;try{s.compile(c.scene,o)}finally{s.shadowMap.enabled=u}}),(a==="stars"||a==="sky")&&(yield*n.upload(s));const l=c.skyCanopy;l&&l.material.userData.paintable&&!t.reducedMotion&&typeof window<"u"&&(yield*lc(s,()=>kg(s,o,l,a!=="stars")),yield,Sg(s,o,l)),this.preparing.delete(a)}task(t,a,s,o,n){const r=this.preparing.get(a);if(r)return r;if(this.entries.has(a))return null;const i=this.prepareLayer(t,a,s,o,n);return this.preparing.set(a,i),i}select(t,a,s,o,n){if(this.settings!==t)return null;this.pause();const r=this.task(t,a,s,o,n);return r?()=>this.preparing.get(a)!==r||bu(r,5):null}*prepareViews(t,a,s,o,n){yield*lc(a,()=>n.prepare(a));for(const r of["stars","sky","subsurface","surface"]){const i=this.task(t,r,a,s,o);i&&(yield*i)}}prepare(t,a,s,o){this.pause();const n=this.settings;if(!n||this.entries.size===4&&!this.preparing.size)return;const r=this.prepareViews(n,t,a,s,o),i=()=>{this.frame=void 0,!(document.hidden||t.getContext().isContextLost())&&(o.active||!bu(r,n.live?1.5:3))&&(this.frame=requestAnimationFrame(i))};this.timer=window.setTimeout(()=>{this.timer=void 0,this.frame=requestAnimationFrame(i)},50)}pause(){this.timer!==void 0&&window.clearTimeout(this.timer),this.frame!==void 0&&cancelAnimationFrame(this.frame),this.timer=this.frame=void 0}presented(){this.previous?.dispose(),this.previous=void 0}dispose(){this.pause(),this.presented();for(const t of this.entries.values())t.dispose();this.entries.clear();for(const{scene:t}of this.pending.values())Of(t);this.pending.clear(),this.preparing.clear(),this.settings=void 0}}function Pg(e,t){const a=new vt;let s=!0;for(const o of t)if(o.parent===e){o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1;for(const n of o.children)!(n instanceof qe)||!n.geometry.userData.fleetPart||o.userData.rotor===n||(n.updateMatrix(),n.matrixAutoUpdate=!1,n.matrix.equals(a)&&(n.matrixWorldAutoUpdate=!1,n.matrixWorld=o.matrixWorld))}return{begin(){e.matrixWorldAutoUpdate=!0,e.updateWorldMatrix(!0,!1),s=e.matrixWorld.equals(a),e.matrixWorldAutoUpdate=!1},publish(o){o.parent===e&&(o.matrix.compose(o.position,o.quaternion,o.scale),s?o.matrixWorld.copy(o.matrix):o.matrixWorld.multiplyMatrices(e.matrixWorld,o.matrix),o.matrixWorldNeedsUpdate=!0)}}}function Cg(e){e.matrixWorldAutoUpdate=!0,e.updateMatrixWorld(),e.matrixWorldAutoUpdate=!1}function qc(e,t){return 1-Math.pow(1-e,t*60)}function Hf(e,t){let a,s;function o(){s!==void 0&&(clearTimeout(s),s=void 0)}function n(){o(),a?.dispose(),a=void 0}return{acquire(){return o(),a??=e()},idle(){a&&s===void 0&&(s=setTimeout(n,t))},dispose:n}}const Oc=4.65,Xf=1.8,Kf=2.55;function Zf(e,t,a){const s=Dl.findIndex(r=>r===t.type);if(s<0||t.ordinal<0||t.ordinal>1)return!1;const o=e.boats[t.ordinal*Dl.length+s];if(!o)return!1;const n=t.ordinal===0?-1:1;return a.position[0]=n*(Xf+Kf*s),a.position[1]=0,a.position[2]=(o.position-1)*Oc,a.heading=(n<0?0:Math.PI)+n*Math.sign(o.lane-o.position)*1.12,a.visualScale=.74,!0}function Dg(e,t,a){const s=Math.hypot(12,21),o=Oc*21/s,n=Xf+2*Kf+1.4,r=Oc*12/s+1.4;return Math.max(s,o+e*Math.max(2*n/Math.max(1,t),2*r/Math.max(32,a-6)))}class Mu{eye=new Z;camera;halfWidth=0;halfHeight=0;x=0;y=0;tolerance=0;best=1/0;depth=1/0;hit=null;begin(t,a,s,o,n,r){this.camera=t,this.halfWidth=o*.5,this.halfHeight=n*.5,this.x=a-this.halfWidth,this.y=this.halfHeight-s,this.tolerance=r?22:10,this.hit=null,this.best=this.depth=1/0}consider(t,a,s,o=!1){const n=this.eye.copy(a).applyMatrix4(this.camera.matrixWorldInverse),r=-n.z;if(r<=this.camera.near||r>=this.camera.far||s<=0)return;const i=this.camera.projectionMatrix,c=s*i.elements[5]*this.halfHeight/r;n.applyMatrix4(i);const l=n.x*this.halfWidth-this.x,u=n.y*this.halfHeight-this.y,f=o?Math.min(c,this.tolerance*2):Math.max(c,this.tolerance),h=l*l+u*u;if(h>f*f)return;const y=o?4+h/(f*f):h<=c*c?h/(c*c):2+h/(f*f);y>this.best||y===this.best&&r>=this.depth||(this.best=y,this.depth=r,this.hit=t)}}function Fg(e){const t=Math.min(.3,Math.max(.001,e*.34));return{minimum:t,near:Math.min(.025,t*.18)}}const Tg={penguin:"Penguin drills",seal:"Seal colony",seabird:"Seabird flight",shorebird:"Shorebird flight",dolphin:"Dolphin pod",whale:"Humpback pod",orca:"Orca pod",shark:"Sharks",turtle:"Sea turtles",manta:"Manta rays",fish:"Fish school",ray:"Rays"};function Qf(e,t){const a=new Map;return e.forEach((s,o)=>{const n=t(s),r=a.get(n);r?r.push(o):a.set(n,[o])}),a}function Rg(e,t){const a=t?[...e,...Sf(t)]:e,s=[],o=new Map;let n=a.length,r=0;for(const[i,c]of Qf(a,l=>l.groupId)){const{kind:l,medium:u}=a[c[0]],f=c.length;if(f>1){const h=l==="fish"?`${t?.fishLabel??"Fish"} school ${++r}`:l==="penguin"&&u!=="ice"?"Swimming penguins":l==="seal"&&u!=="ice"?"Swimming seals":Tg[l];s.push({index:n++,name:`${h} · ${f}`,kind:l,medium:u,groupId:i,group:!0,count:f})}for(const h of c){const y=l==="fish"?(f>1?t?.fishLabel:t?.solitaryLabel)??"Fish":l==="ray"?t?.rayLabel??"Ray":Cp(l),v=(o.get(y)??0)+1;o.set(y,v);const k=e[h]?.restingPose?" · Resting":"",p=f>1||l==="fish"||l==="ray"?`${y} ${v}${k}`:y;s.push({index:h,name:p,kind:l,medium:u,groupId:i,group:!1,count:1})}}return s}function Lg(e,t){const a=e.find(o=>o.index===t)?.groupId,s=new Set(e.filter(o=>o.group&&o.kind==="fish").map(o=>o.groupId));return e.filter(o=>o.group||o.groupId===a||!s.has(o.groupId))}function Eg(e,t=[]){const a=[...e,...t],s=[...Qf(a,i=>i.userData.groupId).values()].filter(i=>i.length>1),o=a.map(i=>({point:new Z,radius:0,heading:0,animal:i,group:!1,count:1})),n=s.map(i=>({point:new Z,radius:0,heading:0,group:!0,count:i.length,animal:a[i.find(c=>!a[c].userData.restingPose)??i[0]]}));function r(i){const c=o[i],{animal:l,point:u}=c,f=os[l.userData.kind];return u.set(f[4]*l.scale.x,0,0).applyQuaternion(l.quaternion).add(l.position),c.radius=f[3]*Math.abs(l.scale.x),c.heading=l.rotation.y,c}return{sample(i){if(!Number.isInteger(i)||i<0||i>=o.length+s.length)return null;if(i<o.length)return r(i);const c=i-o.length,l=s[c],u=n[c],f=u.point.set(0,0,0);for(let y=0;y<l.length;y++)f.add(r(l[y]).point);f.multiplyScalar(1/l.length);let h=0;for(let y=0;y<l.length;y++){const v=o[l[y]];h=Math.max(h,f.distanceTo(v.point)+v.radius)}return u.radius=h,u.heading=u.animal.rotation.y,u}}}function jg(e,t,a,s=!1){const o=L2(e),n=new Map,r=new Map,i=new Map;for(const[c,l]of o){const u=a?.get(c),f=l.hostKey;if(s||u?.launch.hostKey===f){const h=s?t-l.duration:u.at,y=s?1:u.speed;n.set(c,{launch:l,at:h,speed:y}),r.set(f,Math.max(r.get(f)??t,h+4/y))}else i.set(f,(i.get(f)??0)+1)}for(const[c,l]of o){if(n.has(c))continue;const u=l.hostKey,f=Math.max(1,((i.get(u)-1)*4+l.duration)/13),h=r.get(u)??t;n.set(c,{launch:l,at:h,speed:f}),r.set(u,h+4/f)}return n}function i0(e,t){return t==="subsurface"?e.domain==="subsurface":t==="surface"||t==="air"?e.domain!=="subsurface":!1}function ku(e,t){e.position.fromArray(t.position);const a=e.rotation;(a.x!==t.bank||a.y!==t.heading||a.z!==t.pitch||a.order!=="YZX")&&a.set(t.bank,t.heading,t.pitch,"YZX"),e.scale.setScalar(t.visualScale),e.userData.baseY=t.position[1]}function Ig(e,t,a,s,o){const n=e.position.clone().sub(t).normalize(),r=new Z().crossVectors(e.up,n).normalize(),i=new Z().crossVectors(n,r).normalize(),c=new Z,l=Math.tan(be.degToRad(e.fov/2)),u=l*Math.max(.1,e.aspect);let f=e.position.distanceTo(t);for(const h of a.values()){if(!i0(h.target,o))continue;const y=qs(h.target.type);if(y.handling==="fast-fixed-wing"||y.handling==="persistent-fixed-wing"){const p=Math.max(Math.hypot(h.from.position[0],h.from.position[2]),Math.hypot(h.target.position[0],h.target.position[2]))+h.target.clearanceRadius+1.1,w=Math.max(h.from.position[1],h.target.position[1]);for(const M of[-p,p])for(const g of[-p,p])c.set(M,w,g).sub(t),f=Math.max(f,c.dot(n)+Math.max(Math.abs(c.dot(r))/u,(Math.abs(c.dot(i))+h.target.clearanceRadius)/l))}const v=Math.max(0,h.startedAt+h.duration-s),k=v>0?Ii(h):void 0;for(let p=0;p<=(v>0?16:0);p++){const w=k?k(s+v*p/16,!1):Ts(h,s),M=h.target.clearanceRadius/h.target.visualScale*w.visualScale+1.1;c.fromArray(w.position).sub(t),f=Math.max(f,c.dot(n)+Math.max((Math.abs(c.dot(r))+M)/u,(Math.abs(c.dot(i))+M)/l))}}return f}function Su(e,t,a,s,o){const n=[...e.values()].filter(g=>g.target.domain===t),r=n[0].target.drill,i=t==="subsurface",c=t==="air",l=new Z(0,i?-3.96:c?5.8:.51,0),u=r==="wheel"?.74:i?1.14:r==="wave"?1.02:1.33,f=i?1.42:r==="wheel"?.83:c?1.02:1.13,h=new js(1,f,u),y=new Z().setFromSpherical(h),v=new Z(y.z,0,-y.x).normalize(),k=new Z().crossVectors(y,v),p=Math.tan(be.degToRad(o/2)),w=p*Math.max(.1,s),M=new Z;for(const g of n){const z=Math.max(0,g.startedAt+g.duration-a),m=td(t),d=g.target.clearanceRadius*1.06,S=d*(i?.32:.67),x=g.frozen?0:64,b=Ii(g);for(let C=0;C<=x;C++){const A=b(a+C*(z+m)/64,!1);M.fromArray(A.position).sub(l);const F=(Math.abs(M.dot(v))+d)/(.89*w),P=(Math.abs(M.dot(k))+S)/(.71*p);h.radius=Math.max(h.radius,M.dot(y)+Math.max(F,P))}}return i&&(h.phi=Math.max(h.phi,Math.acos(Math.min(1,2.5/h.radius)))),{target:l,offset:h}}function uc(e,t,a,s){const o=e.domElement,n=Math.floor(t*s),r=Math.floor(a*s);n!==o.width&&r!==o.height&&n*o.height>2e6&&(o.height=1),e.setDrawingBufferSize(t,a,s),o.style.width=t+"px",o.style.height=a+"px"}const va=e=>e==="air"||e==="surface";function Jf(e,t,a=!1){const s=Ri.indexOf(e)-Ri.indexOf(t);if(!s||va(e)&&va(t))return null;const o=e==="subsurface"||t==="subsurface",n=a?o?.23:.18:.4+.055*Math.abs(s)+(o?.09:0);return{water:o,direction:Math.sign(s),seconds:n}}const _g=`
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
`;class $g{mesh;camera=new Yi;screen=new Ta;size=new At;previousScissor=new Rt;snapshot=Hf(()=>{const t=new xc(this.size.x,this.size.y);return t.minFilter=t.magFilter=ya,{image:t,checked:!1,dispose:()=>t.dispose()}},3e3);acquireSnapshot(){const t=this.snapshot.acquire(),{width:a,height:s}=t.image.image;return a===this.size.x&&s===this.size.y?t:(this.snapshot.dispose(),this.snapshot.acquire())}canCapture(t){const{x:a,y:s}=t.getDrawingBufferSize(this.size);return a>0&&s>0&&a<=t.capabilities.maxTextureSize&&s<=t.capabilities.maxTextureSize&&!t.getRenderTarget()&&!t.getContext().isContextLost()}copy(t){const a=this.acquireSnapshot(),s=t.getContext();try{return t.copyFramebufferToTexture(a.image),s.isContextLost()||!a.checked&&s.getError()!==s.NO_ERROR?null:(a.checked=!0,a.image)}catch{return null}}uniforms={previousFrame:{value:null},progress:{value:0},climb:{value:0},throughWater:{value:0},approach:{value:0}};start=0;duration=0;capturedAt=null;destination=null;constructor(){const t=new ut;t.setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3)),this.mesh=new qe(t,new ht({uniforms:this.uniforms,toneMapped:!1,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord; void main(){coord=.5+.5*position.xy; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:_g})),this.mesh.frustumCulled=!1,this.screen.add(this.mesh)}prepare(t){t.compile(this.screen,this.camera),!this.active&&this.canCapture(t)&&(!this.acquireSnapshot().checked&&!this.copy(t)?this.snapshot.dispose():this.snapshot.idle())}get active(){return!!this.uniforms.previousFrame.value}get startsAtBottom(){return this.active&&this.uniforms.climb.value<0}capture(t,a,s,o,n,r){const i=Jf(a,s,o);if(!i)return;const c=performance.now();if(!this.canCapture(t))return this.cancel();r();const l=this.copy(t);if(!l)return this.cancel();this.uniforms.previousFrame.value=l,this.uniforms.progress.value=0,this.uniforms.approach.value=0,this.uniforms.climb.value=i.direction,this.uniforms.throughWater.value=Number(i.water),this.destination=s,this.start=n,this.capturedAt=c,this.duration=i.seconds}arrive(t){this.capturedAt!==null&&(this.start-=Math.min(1/30,Math.max(0,t-this.capturedAt)/1e3),this.capturedAt=null)}push(t){this.active&&(this.uniforms.approach.value=Math.max(this.uniforms.approach.value,.066*(1-Math.exp(-t*2.8))))}approach(t,a,s,o){this.push(o),this.draw(t,a,s)}clip(t,a,s){if(a>=1||t.getRenderTarget()||t.getScissorTest())return!1;const{x:o,y:n}=t.getDrawingBufferSize(this.size),r=Math.min(n,Math.max(0,Math.ceil(a*n)+3)),i=t.getPixelRatio(),c=s?n-r:0;return t.getScissor(this.previousScissor),t.setScissor(0,c/i,(o+1)/i,(r+1)/i),t.setScissorTest(!0),!0}unclip(t){t.setScissorTest(!1),t.setScissor(this.previousScissor)}blend(t,a,s,o,n=!1){this.arrive(performance.now());const r=Math.max(0,(s-this.start)/this.duration),i=this.uniforms.throughWater.value,c=i?1.58:2.18,l=i?.008:.03,u=this.uniforms.climb.value>0;if(this.destination===a&&c*r<l-1e-4){this.draw(t,a,s);return}if((a==="stars"||n)&&this.destination===a&&this.clip(t,c*r-l,u))try{o()}finally{this.unclip(t)}else o();if(r<1&&this.clip(t,c*(1-r)-l,!u))try{this.draw(t,a,s)}finally{this.unclip(t)}else this.draw(t,a,s)}interrupt(t){if(!this.active||this.duration<=.11)return;const a=be.clamp((t-this.start)/this.duration,0,1);this.duration=.11,this.start=t-a*this.duration}draw(t,a,s){if(!this.active)return;const o=Math.max(0,(s-this.start)/this.duration);if(this.destination!==a&&!(va(a)&&this.destination&&va(this.destination))){this.cancel();return}if(o>=1){this.detach(),this.snapshot.idle();return}this.uniforms.progress.value=o;const n=t.autoClear;t.autoClear=!1;try{t.render(this.screen,this.camera)}finally{t.autoClear=n}}detach(){this.uniforms.previousFrame.value=null,this.destination=null,this.capturedAt=null}cancel(){this.detach(),this.snapshot.dispose()}dispose(){this.cancel(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const kn=42;function Wg(e,t){const a=e&&t?e/t:1;return new Vi(kn,a,.1,450)}const fc=.3,hc=8,Ka={subsurface:.46,surface:1,air:2.25,sky:4.2,stars:6.2},dc=[{lower:"subsurface",upper:"surface",inward:.61,outward:.72},{lower:"surface",upper:"air",inward:1.48,outward:1.85},{lower:"air",upper:"sky",inward:2.95,outward:3.4},{lower:"sky",upper:"stars",inward:4.8,outward:5.4}];function Gt(e,t){return{target:t.clone(),offset:new js().setFromVector3(e.clone().sub(t))}}function pc(e,t,a,s){const o=Math.min(1,Math.max(0,a)),n=be.smootherstep(o,0,1),r=t.offset.theta-e.offset.theta,i=e.offset.radius,c=t.offset.radius,l=Math.min(i,c)>0?Math.max(i,c)/Math.min(i,c):1,u=be.smoothstep(l,2,6),f=be.lerp(i,c,n),h=u?be.lerp(f,i*(c/i)**n,u):f;s.target.lerpVectors(e.target,t.target,u?(h-i)/(c-i):n),s.offset.set(h,be.lerp(e.offset.phi,t.offset.phi,n),e.offset.theta+Math.atan2(Math.sin(r),Math.cos(r))*n)}function Bg(e,t,a,s){const o=t.target.clone(),n=t.offset.clone(),r=e.offset.theta-n.theta;if(n.theta+=be.clamp(Math.atan2(Math.sin(r),Math.cos(r)),-.38,.38),n.radius*=s>0?.91:1.14,a==="subsurface")n.phi=Math.acos(be.clamp((-1.26-o.y)/n.radius,-.8,.8)),o.y=Math.min(o.y,-1.26-n.radius*Math.cos(n.phi));else if(n.phi=be.clamp(n.phi-.17*s,.08,3.07),a!=="stars"){const i=o.y+n.radius*Math.cos(n.phi);o.y+=Math.max(0,(a==="sky"?1.3:.56)-i)}return{target:o,offset:n}}function Ng(e,t,a,s){const o=e.domain==="subsurface",n=new Z(...t);n.y+=o?.12:.28*e.visualScale;const r=(o?.56:s<.8?1.03:.64)*Math.max(.34,s)*Math.tan(be.degToRad(kn/2)),i=be.clamp(e.clearanceRadius/r,o?4.6:4.25,38),c=o?Math.acos(Math.min(Math.cos(1.43),(-1.2-n.y)/i)):be.degToRad(82);return{target:n,offset:new js(i,c,a+(o?.52:s<.8?1.22:.96))}}function qg(e,t,a,s,o,n,r){const i=g=>g instanceof Node&&!!t.domElement?.contains(g);function c(g){if(g.ctrlKey||g.altKey||g.metaKey||!i(g.target))return;const z=g.deltaMode===WheelEvent.DOM_DELTA_LINE?16:g.deltaMode===WheelEvent.DOM_DELTA_PAGE?e.clientHeight:1;if(!g.shiftKey){if(!r||!g.deltaY)return;g.preventDefault(),g.stopPropagation(),r(g.deltaY*z);return}g.preventDefault(),g.stopPropagation();const m=a.wheelBurst,d=m&&g.timeStamp-m.time<210?m:{time:g.timeStamp,distance:0,stepped:!1},S=Math.abs(g.deltaY)>=Math.abs(g.deltaX)?g.deltaY:g.deltaX;d.distance+=S*z,d.time=g.timeStamp,a.wheelBurst=d,!d.stepped&&Math.abs(d.distance)>=44&&(d.stepped=!0,s(d.distance<0?-1:1))}let l=[],u=1,f=!1,h=0,y;function v(g){const z=Array.from(g.touches);u=o(),h=g.timeStamp,f=!1,l=z.length===2&&z.every(m=>i(m.target))?z.map(m=>({start:m,last:m})):[],l.length===2&&y===void 0&&(y=t.enableRotate,t.enableRotate=!1)}function k(g){if(l.length!==2||g.touches.length!==2)return;const[z,m]=l,d=Array.from(g.touches),S=d.find(A=>A.identifier===z.start.identifier),x=d.find(A=>A.identifier===m.start.identifier);if(!S||!x)return;const b=Math.hypot(z.start.clientX-m.start.clientX,z.start.clientY-m.start.clientY),C=Math.hypot(S.clientX-x.clientX,S.clientY-x.clientY);if(!(C<2||b<2)){if(!f){const A=S.clientY-z.start.clientY,F=x.clientY-m.start.clientY,P=S.clientX-z.start.clientX,R=x.clientX-m.start.clientX;if(A*F>=0&&Math.abs(A)+Math.abs(F)>1.5*(Math.abs(P)+Math.abs(R))){const D=Math.min(Math.hypot(P,A),Math.hypot(R,F))<3,T=Math.abs(z.start.clientY-m.start.clientY)>.65*b;if(!D||!T||g.timeStamp-h<100)return}if(Math.abs(C-b)<2)return;f=!0}n(u*b/C)}}function p(g){if(g.touches.length||w(),l.length!==2)return;for(const F of Array.from(g.changedTouches)){const P=l.find(({start:R})=>R.identifier===F.identifier);P&&(P.last=F)}if(g.touches.length)return;const[z,m]=l;l=[];const d=z.last.clientX-z.start.clientX,S=z.last.clientY-z.start.clientY,x=m.last.clientX-m.start.clientX,b=m.last.clientY-m.start.clientY,C=Math.hypot(z.start.clientX-m.start.clientX,z.start.clientY-m.start.clientY);if(Math.hypot(d-x,S-b)<=Math.max(18,C*.2)&&S*b>0&&Math.min(Math.abs(S),Math.abs(b))>=54&&Math.abs(d)<Math.abs(S)*.58&&Math.abs(x)<Math.abs(b)*.58)f&&n(u),s(S<0?-1:1);else if(C>=2){const F=Math.hypot(z.last.clientX-m.last.clientX,z.last.clientY-m.last.clientY);F>=2&&(f||Math.abs(F-C)>3)&&n(u*C/F)}}function w(){y!==void 0&&(t.enableRotate=y,y=void 0)}function M(){l=[],w()}return e.addEventListener("wheel",c,{capture:!0,passive:!1}),e.addEventListener("touchstart",v,{passive:!0}),e.addEventListener("touchmove",k,{passive:!0}),e.addEventListener("touchend",p,{passive:!0}),e.addEventListener("touchcancel",M),()=>{w(),e.removeEventListener("wheel",c,!0),e.removeEventListener("touchstart",v),e.removeEventListener("touchmove",k),e.removeEventListener("touchend",p),e.removeEventListener("touchcancel",M)}}function Og(e){const{container:t,framingArea:a,fallback:s,camera:o,motion:n,memory:r,reduced:i}=e;let c=e.zoomLayer??e.layer;const l=c,u=Lo[l],f=r.views[l],h=[...n.keys()].join("|"),y=[...n.values()].map(({target:U})=>U),v=()=>y.filter(U=>i0(U,c)),k=U=>y.find(xe=>xe.domain===U&&xe.key===f?.shipKey)??y.find(xe=>xe.domain===U),p=k("surface"),w=k("subsurface"),M=()=>c==="subsurface"&&w?w:p,g=Gt(new Z(...u.camera),new Z(...u.target)),z=r.last?.pose??f?.pose??g,m=new Ad(o,e.activeCanvas??s);m.enablePan=!1,m.enableDamping=!i,m.dampingFactor=.18,m.rotateSpeed=.65,m.zoomSpeed=2,m.touches.TWO=null,m.minPolarAngle=u.minPolarAngle,m.maxPolarAngle=u.maxPolarAngle,m.minDistance=.3,m.maxDistance=1e3;let d=f?.manual??!1,S=f?.zoom??Ka[l],x=null,b=l==="air",C="",A=!1;const F=o.near;let P=.032;function R(U,xe=.094){A=U;const Le=Fg(xe);P=Le.minimum,m.minDistance=U?P:.3;const Oe=U?Le.near:Math.min(F,Math.max(2e-4,m.getDistance()*.12));o.near!==Oe&&(o.near=Oe,o.updateProjectionMatrix())}let D=0,T=!1;const E=Gt(o.position,m.target),j=Gt(o.position,m.target);let _=null,N=0,O=!1,$=null,W=!1,V=1,G=25,Y=0,ie;const oe=Gt(o.position,m.target);let ee=0,ce=0,L=-1,B=0;const X=e.live?.current,ue=X&&t.closest(".live-match"),ae=ue?.querySelector(".live-header"),te=ue?.querySelector(".live-center"),Me=ue?.querySelector(".live-orders");let Fe=0,de=0;const ke=Ni(),se=Gt(o.position,m.target),me=Gt(o.position,m.target);let we=0;const Te=new Z,Ce=new Z,_e=new Z,We=new Z;let Q=[];const fe=e.skyTarget,ye=fe?.aboveHorizon?vc(fe.azimuth,fe.altitude):null;let ge;function he(){m.domElement===s&&(ge=ye?s.querySelectorAll(".fallback-sun")[0]:void 0,Q=Array.from(s.querySelectorAll("[data-unit-id]"),U=>({element:U,unit:n.get(U.dataset.unitId)?.target})),W&&K())}he();function K(){o.updateMatrixWorld(),o.getWorldDirection(Te),Y=o.position.distanceTo(m.target);const U=Math.round(Y*10)/10,xe={...Hd(Te.x,Te.y,Te.z),distance:U};if(e.onTelemetry(xe),m.domElement===s){const Le=t.clientWidth*.5,Oe=t.clientHeight*.5,Re=Math.hypot(Te.x,Te.z),Ye=50*(Fe+de)/ce+50*Te.y/(Re*Math.tan(be.degToRad(o.fov/2)));if(s.style.setProperty("--plot-horizon",`${be.clamp(Ye,-100,100).toFixed(2)}%`),ge&&ye){Ce.set(ye.x,ye.y,ye.z).transformDirection(o.matrixWorldInverse);const lt=-Ce.z;if(ge.hidden=lt<.05,!ge.hidden){const jt=Number(ge.dataset.tangent)*(2*Oe)*o.projectionMatrix.elements[5]/lt;Ce.applyMatrix4(o.projectionMatrix),ge.style.left=`${(1+Ce.x)*50}%`,ge.style.top=`${(1-Ce.y)*50}%`,ge.style.width=`${jt}px`}}J(Le,Oe)}return xe}function J(U,xe){for(const{element:Le,unit:Oe}of Q){if(!Oe)continue;const Re=X&&Zf(X.state,Oe,ke)?ke:Oe;We.fromArray(Re.position),Ce.copy(We).project(o),_e.set(Math.cos(Re.heading),0,-Math.sin(Re.heading)).add(We).project(o);const Ye=(_e.x-Ce.x)*U,lt=-(_e.y-Ce.y)*xe,jt=Math.atan2(lt,Ye);Le.style.left=`${(Ce.x+1)*50}%`,Le.style.top=`${(1-Ce.y)*50}%`,Le.style.visibility=Ce.z>=-1&&Ce.z<=1?"":"hidden";const uo=be.clamp(Math.hypot(Ye,lt)/20,.25,5);Le.style.transform=`translate(-50%, -50%) rotate(${jt}rad) scale(${uo*Re.visualScale})`}}function le(){W&&m.domElement===s&&J(ee/2,ce/2)}X&&(X.paintFallback=le);function ve(U){const xe=Lo[c];if(m.minPolarAngle=Math.min(xe.minPolarAngle,U.offset.phi),c==="subsurface"&&!A&&U.target.y<-1.2){const Ye=Math.acos(Math.min(1,(-1.2-U.target.y)/U.offset.radius));m.minPolarAngle=Math.max(m.minPolarAngle,Ye)}if(m.maxPolarAngle=Math.max(c==="sky"?3.095:xe.maxPolarAngle,U.offset.phi),C.startsWith("inspect/seafloor/")&&(m.minPolarAngle=.12,m.maxPolarAngle=1.43),m.minDistance=Math.min(A?P:.3,U.offset.radius),!A){const Ye=Math.min(F,Math.max(2e-4,U.offset.radius*.12));o.near!==Ye&&(o.near=Ye,o.updateProjectionMatrix())}Y=U.offset.radius,m.target.copy(U.target);const{radius:Le,phi:Oe,theta:Re}=U.offset;o.position.setFromSphericalCoords(Le,be.clamp(Oe,m.minPolarAngle,m.maxPolarAngle),Re).add(m.target),o.lookAt(m.target)}function H(){!N&&!i&&(N=O?-1:requestAnimationFrame(re))}function re(U){if(N=0,(_||x)&&($=null),_){_.time??=U-8;const xe=Math.min(1,(U-_.time)/120),Le=be.lerp(_.from,_.to,1-(1-xe)**3);xe===1&&(_=null),mo(Le),_&&H()}else if(x){x.time??=U,we=U;const xe=(U-x.time)/x.duration;pc(x.start,x.end,xe,se),ve(se),K(),xe<1?H():(x=null,m.update())}else{const xe=$===null?.016666666666666666:(U-$)/1e3;if($=U,xe<=0)return H();m.dampingFactor=qc(.18,Math.min(.25,xe));const Le=m.update();m.dampingFactor=.18,Le?H():$=null}}function ne(U,xe,Le){if(ie=void 0,_=null,xe&&!i){const Oe=Gt(o.position,m.target),Re=Le&&e.transferring?.()?Jf(Le,c):null,Ye=Re?Bg(Oe,U,c,Re.direction):Oe;Re&&ve(Ye);const lt=Re?1e3*Re.seconds+145:550;x={start:Ye,end:U,time:null,duration:lt},H()}else x=null,ve(U),m.update(),K(),e.onStillFrame()}function pe(U){const xe=n.get(U.key),Le=Ts(xe,e.elapsed(),i);return Ng(U,Le.position,Le.heading,V)}function ze(U){return be.smoothstep(Math.log(U/G),Math.log(.7),Math.log(2.7))}function je(U){const xe=e.skyTarget;if(!xe?.aboveHorizon){const{camera:Re,target:Ye}=Lo[U];return Gt(new Z(...Re),new Z(...Ye))}const Le=be.clamp(xe.altitude,U==="sky"?10:0,87),Oe=new js(15,Math.PI/2+be.degToRad(Le),-be.degToRad(xe.azimuth));return{offset:Oe,target:new Z(0,1.3-15*Math.cos(Oe.phi),0)}}function Ee(){const U=c,xe=Lo[U],Le=Gt(new Z(...xe.camera),new Z(...xe.target));if(e.trials&&U==="sky")return je(U);if(e.live&&U==="surface"){const Re=ce/(2*Math.tan(be.degToRad(kn/2))),Ye=Dg(Re,B,de-Fe);return Gt(new Z(0,12,21).setLength(Ye),new Z)}if(e.trials&&y[0]?.drill&&(U==="surface"||U==="subsurface"||U==="air")&&y.some(Re=>Re.domain===U))return Su(n,U,e.elapsed(),V,kn);if(e.trials&&U==="surface"&&p){const Re=pe(p);return Re.offset.phi=be.degToRad(V<.8?89.8:88.4),Re.target.y+=Math.min(.62,Re.offset.radius*.073),Re}if(e.trials&&U==="air"){const Re=y.find(Ye=>Ye.domain==="air");if(Re){const Ye=pe(Re);return Ye.offset.radius=Math.max(2.75,2.7/V),Ye.offset.phi=1.47,Ye.target.y+=.08,Ye}}if(U==="air"){const Re=p?pe(p):Gt(new Z(...Lo.surface.camera),new Z(...Lo.surface.target)),Ye=G*2.25,lt=ze(Ye)-ze(G);return Re.target.y+=G*.09*lt,Re.offset.set(Ye,Re.offset.phi-.66*lt,r.last?.layer==="surface"?r.last.pose.offset.theta:Re.offset.theta),Ne(Re,!0)}const Oe=v().length;return U==="subsurface"&&Oe===1&&w?pe(w):U==="surface"&&Oe===1&&p?pe(p):Ne(Le)}function Ne(U,xe=!1){const Le=c,Oe=Lo[Le],Re=v();if(!Re.length)return U;const Ye=new Bs;for(const fo of Re)Ye.expandByPoint(We.fromArray(fo.position));const lt=xe?U.target:Ye.getCenter(new Z),jt=o.clone();jt.aspect=V;const uo=xe?U.offset.radius:Oe.minDistance,so=U.offset.clone(),Qt=()=>(jt.position.setFromSpherical(so).setLength(uo).add(lt),Ig(jt,lt,n,e.elapsed(),Le));return so.radius=Qt(),Le==="subsurface"&&lt.y+so.radius*Math.cos(so.phi)>-1.25&&(so.phi=Math.acos(be.clamp((-1.55-lt.y)/so.radius,-1,1)),so.radius=Qt()),{target:lt,offset:so}}function Ve(){const U=t.clientWidth,xe=t.clientHeight;if(!U||!xe)return;const Le=a.offsetLeft,Oe=a.offsetWidth||U,Re=Math.max(ae?ae.offsetTop+ae.offsetHeight:0,te?te.offsetTop+te.offsetHeight:0),Ye=Me?.offsetTop??xe;if(!(W&&U===ee&&xe===ce&&Le===L&&Oe===B&&Re===Fe&&Ye===de))if(Fe=Re,de=Ye,ee=U,ce=xe,L=Le,B=Oe,V=Oe/xe,G=p?pe(p).offset.radius:25,o.aspect=U/xe,Ue(),W)!d&&v().length?ne(Ee(),!1):(K(),e.onStillFrame());else{W=!0,ve(z);let lt=f?.pose??g;(X||e.trials&&!(d&&f?.roster===h)||!d&&(!f||f.roster!==h))&&(lt=Ee());const jt=r.last&&(r.last.layer!==l||r.last.pose!==lt);ne(lt,!X&&!!jt,r.last?.layer)}}function Be(){$=null,e.onInterrupt?.(),T=!0,x=null,_=null,d=!0}function Ue(){if(!ee||!ce)return;const U=1-be.smoothstep(S,2.7,Ka.sky),xe=(ee/2-L-B/2)*U,Le=(ce-Fe-de)/2;xe!==0||Le!==0?o.setViewOffset(ee,ce,xe,Le,ee,ce):o.clearViewOffset(),o.updateProjectionMatrix()}function Mt(U){c!==U&&(b=!1,C="",c=U,e.onZoomLayer(U))}function Pt(U){let xe=c;if(S>U)for(const Le of dc)xe===Le.lower&&S>=Le.outward&&(xe=Le.upper);else for(let Le=dc.length-1;Le>=0;Le--){const Oe=dc[Le];xe===Oe.upper&&S<=Oe.inward&&(xe=Oe.lower)}Mt(xe)}function mt(U,xe){if(w&&c==="subsurface"){const Fo=pe(w);return Fo.offset.radius*=U/Ka.subsurface,Fo}const Le=G*U,Oe=ze(Le)-ze(G),Re=xe.offset.phi-.66*Oe,Ye=be.smootherstep(Math.log(U),Math.log(2.25),Math.log(4.2)),lt=be.smootherstep(Math.log(U),Math.log(4.2),Math.log(6.2)),jt=w?0:1-be.smoothstep(U,.46,.82),uo=xe.target.clone(),so=be.lerp(be.lerp(be.lerp(Re,1.48,jt),1.91,Ye),2.5,lt),Qt=xe.target.y+G*.09*Oe+Le*Math.cos(Re);let fo=be.lerp(Qt,G*.95+5+1.8*U,Ye);return!w&&U<.82&&(fo=U<.62?be.lerp(-3.75,-.35,be.smoothstep(U,.39,.62)):be.lerp(-.35,Qt,be.smoothstep(U,.62,.82))),uo.y=fo-Le*Math.cos(so),{target:uo,offset:new js(Le,so,xe.offset.theta)}}function Ao(U,xe){if(U=be.clamp(U,fc,hc),Math.abs(S-U)<1e-7||xe<=0)return;if(A){const $o=be.clamp(xe*U/S,P,Math.max(12,xe));o.position.sub(m.target).setLength($o).add(m.target),Y=$o,S=U;return}const Le=p?pe(p):Gt(new Z(...Lo.surface.camera),new Z(...Lo.surface.target));if(!ie){const $o=Gt(o.position,m.target);$o.offset.radius=xe,ie={pose:$o,level:S,routePose:mt(S,Le)}}const Oe=ie,Re=Oe.routePose,Ye=S;S=U,Pt(Ye);const lt=mt(U,Le),jt=!!w&&c==="subsurface",uo=-1.2,Qt=w&&Re.target.y<uo!==jt?0:jt?1:1-be.smootherstep(Math.abs(Math.log2(U/Oe.level)),0,1),fo=lt.offset.radius*(Oe.pose.offset.radius/Re.offset.radius)**Qt,Fo=be.clamp(lt.offset.phi+(Oe.pose.offset.phi-Re.offset.phi)*Qt,.08,3.06),go=Oe.pose.target.y+Oe.pose.offset.radius*Math.cos(Oe.pose.offset.phi)-(Re.target.y+Re.offset.radius*Math.cos(Re.offset.phi));if(oe.offset.set(fo,Fo,Oe.pose.offset.theta),oe.target.copy(lt.target),oe.target.x+=(Oe.pose.target.x-Re.target.x)*Qt,oe.target.z+=(Oe.pose.target.z-Re.target.z)*Qt,jt){oe.target.y+=(Oe.pose.target.y-Re.target.y)*Qt;const $o=Math.acos(be.clamp((uo-oe.target.y)/fo,-1,1));oe.offset.phi=Math.max(Fo,$o)}else oe.target.y+=lt.offset.radius*Math.cos(lt.offset.phi)+go*Qt-fo*Math.cos(Fo);Ue(),ve(oe)}function mo(U){Ao(U,m.getDistance()),m.update(),K(),e.onStillFrame()}function _o(U){Be(),mo(U)}function Po(U){const xe=S,Le=_?.to??xe,Oe=be.clamp(Le*.95**(-.02*U),fc,hc);Be(),_={from:xe,to:Oe,time:null},H()}function ia(){const U=m.getDistance();if(!A&&c==="sky"&&o.position.y<1.3&&(m.target.y+=1.3-o.position.y,o.position.y=1.3),!x&&Y>0)if(Math.abs(U-Y)>1e-5){const xe=be.clamp(S*U/Y,fc,hc);if(Math.abs(xe-S)>1e-7)Ao(xe,Y);else{const Le=Gt(o.position,m.target);Le.offset.radius=Y,ve(Le)}}else ie&&(Math.abs(m.getPolarAngle()-oe.offset.phi)>1e-4||Math.abs(m.getAzimuthalAngle()-oe.offset.theta)>1e-4)&&(ie=void 0);K(),e.onStillFrame(),H()}function Co(){const U=M();if(!U||!W)return;if(e.trials&&U.drill&&(c==="surface"||c==="air"||c==="subsurface")){d=!1,S=Ka[c],Ue(),ne(Su(n,c,e.elapsed(),V,kn),!0),e.onKey("Framed all five performers.");return}d=!0;const xe=U.domain==="subsurface"?"subsurface":"surface";S=Ka[xe],Mt(xe),Ue(),ne(pe(U),!0),e.onKey(`Focused on ${U.type.replaceAll("-"," ")}.`)}let Wt=null,ao=null;function lo(){Wt=null,ao=null}function Do(U){const xe=U.target;if(!M()||!U.isPrimary||U.button!==0||!(xe instanceof Element)||!m.domElement?.contains(xe)||xe.closest(".wildlife-creature")){lo();return}Wt=U}function _a(U){Wt?.pointerId===U.pointerId&&Math.hypot(U.clientX-Wt.clientX,U.clientY-Wt.clientY)>7&&lo()}function $a(U){if(!Wt||Wt.pointerId!==U.pointerId)return;const xe=Math.hypot(U.clientX-Wt.clientX,U.clientY-Wt.clientY);if(U.defaultPrevented||U.timeStamp-Wt.timeStamp>400||xe>7){lo();return}Wt=null,!A&&ao&&ao.pointerType===U.pointerType&&U.timeStamp-ao.timeStamp<=350&&Math.hypot(ao.clientX-U.clientX,ao.clientY-U.clientY)<=22?(ao=null,Co()):ao=U}function tt(U){if(U.target!==t||U.ctrlKey||U.altKey||U.metaKey)return;if(A&&(U.key==="Escape"||U.key.toLowerCase()==="f")){U.preventDefault(),U.stopPropagation(),e.leaveSubject?.();return}if(M()&&U.key.toLowerCase()==="f"){U.preventDefault(),U.repeat||Co();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","_"].includes(U.key))return;U.preventDefault(),Be();const xe=Gt(o.position,m.target),Le=xe.offset,Oe=U.key==="+"||U.key==="=",Re=U.key==="-"||U.key==="_";Oe||Re?mo(S*(Oe?1/1.13:1.13)):(U.key==="ArrowLeft"&&(Le.theta-=.12),U.key==="ArrowRight"&&(Le.theta+=.12),U.key==="ArrowUp"&&(Le.phi-=.08),U.key==="ArrowDown"&&(Le.phi+=.08),Le.phi=be.clamp(Le.phi,m.minPolarAngle,m.maxPolarAngle),Le.radius=be.clamp(Le.radius,m.minDistance,m.maxDistance),ne(xe,!1));const Ye=K();e.onKey(`View ${Ye.heading} degrees ${Ye.direction}, elevation ${Ye.elevation} degrees, range ${Ye.distance.toFixed(1)}.`)}m.addEventListener("start",Be),m.addEventListener("change",ia),t.addEventListener("keydown",tt),t.addEventListener("pointerdown",Do),t.addEventListener("pointermove",_a),t.addEventListener("pointerup",$a),t.addEventListener("pointercancel",lo);const rt=qg(t,m,r,e.onLayerStep,()=>S,_o,i?void 0:Po);function St(){if(!W)return;const U=Gt(o.position,m.target);A||(r.views[c]={pose:x?.end??U,zoom:S,roster:h,manual:d,shipKey:M()?.key}),r.last={layer:c,pose:U}}Ve();const Ge=new ResizeObserver(Ve);Ge.observe(t),Ge.observe(a);for(const U of[ae,te,Me])U&&Ge.observe(U);return{connect(U){m.domElement!==U&&(m.disconnect(),m.connect(U),U===s?he():K())},focus:Co,get automaticFlight(){return b},openingSightline(){const{target:U,offset:xe}=Ee();return{eye:new Z().setFromSpherical(xe).add(U),target:U}},switchAboveWater(U){if(!W||!va(U)||!va(c))return!1;St();const xe=r.views[U];return c=U,b=U==="air",C="",R(!1),d=!!(xe?.manual&&xe.roster===h),S=d&&xe?xe.zoom:Ka[U],Ue(),ne(d&&xe?xe.pose:Ee(),!0),!0},trackAircraft(){b=!0},reframe(){C=""},recenter(){C="",R(!1),b=c==="air",d=!1,S=Ka[c],Ue(),ne(Ee(),!0)},follow(U,xe,Le,Oe,Re,Ye){if(W){if(U!==C&&(C=U,R(U.startsWith("inspect/"),Le),A&&(S=1),T=!1,E.target.copy(m.target),E.offset.setFromVector3(o.position.clone().sub(m.target)),D=Ye,x=null,_=null,ie=void 0),T){x||(o.position.sub(m.target).add(xe),m.target.copy(xe));return}j.target.copy(xe),j.offset.set(Le/Math.min(1,Math.max(.34,V)),Oe,Re),pc(E,j,i?1:(Ye-D)/.72,se),ve(se),K()}},findBody(){ne(je(c),!0)},findAurora(){ne(Gt(new Z(...Lo.sky.camera),new Z(...Lo.sky.target)),!0)},track(U,xe,Le=1.32){if(!(!W||x&&!xe))if(C&&(C="",R(!1),S=1),xe){x=null;const Oe=U.clone();ve({target:Oe,offset:new js(xe/Math.min(1,Math.max(.34,V)),Le,.82)}),K()}else o.position.sub(m.target).add(U),m.target.copy(U)},refreshFallback:he,get orbitRadius(){return m.getDistance()},useRenderClock(U){O!==U&&(O=U,$=null,N&&(N>0&&cancelAnimationFrame(N),N=0,H()))},forecastSky(U,xe){return!x||x.time===null?!1:(pc(x.start,x.end,(we-x.time+xe*1e3)/x.duration,me),U.position.setFromSpherical(me.offset).add(me.target),U.lookAt(me.target),!0)},beforeDisplayFrame(U){N===-1&&re(U)},dispose(){St(),N>0&&cancelAnimationFrame(N),N=0,Ge.disconnect(),X?.paintFallback===le&&delete X.paintFallback,rt(),t.removeEventListener("keydown",tt),t.removeEventListener("pointerdown",Do),t.removeEventListener("pointermove",_a),t.removeEventListener("pointerup",$a),t.removeEventListener("pointercancel",lo),m.removeEventListener("change",ia),m.removeEventListener("start",Be),m.dispose(),s.style.removeProperty("--plot-horizon")}}}function mc({phaseAngle:e,southernHemisphere:t,size:a}){const s=`moon-lit-${Ae.useId().replaceAll(":","")}`,o=od(e,t),n=(e%360+360)%360,r=n>0&&n<180;return q.jsxs("svg",{className:`${a==="detail"?"phase-swatch":"low-poly-swatch"} moon-phase-swatch ${r?"waxing":"waning"}`,viewBox:"-1.08 -1.08 2.16 2.16","aria-hidden":"true",focusable:"false","data-dark-side":"transparent",children:[q.jsx("defs",{children:q.jsx("clipPath",{id:s,children:q.jsx("path",{d:o})})}),q.jsxs("g",{clipPath:`url(#${s})`,children:[q.jsx("rect",{x:"-1.08",y:"-1.08",width:"2.16",height:"2.16",className:"moon-phase-base"}),q.jsx("path",{d:"M-1.05 -.2 L-.08 -1.08 L.12 .08 L-.72 .62 Z",className:"moon-phase-facet cool"}),q.jsx("path",{d:"M-.08 -1.08 L1.08 -.46 L.12 .08 Z",className:"moon-phase-facet bright"}),q.jsx("path",{d:"M.12 .08 L1.08 -.46 L.8 1.08 L-.18 .76 Z",className:"moon-phase-facet pearl"})]})]})}function Ug({celestial:e,bodyKind:t,time:a,scenarioDate:s,viewHeading:o,currentPhaseContentActive:n,opticalAppearance:r,open:i,onOpenChange:c}){const l=e[t],u=t==="moon"?"Moon":"Sun",f=(l.azimuth-o+540)%360-180,h=Math.round(Math.abs(f)),y=h<=3?"ON CURRENT BEARING":`TURN ${f>0?"RIGHT":"LEFT"} ${h}°`,v=e.clock??(a==="dawn"?"06:00":a==="day"?"13:00":a==="dusk"?"18:00":"23:00"),k=`${Math.abs(e.observer.latitude)}°${e.observer.latitude<0?"S":"N"}, ${Math.abs(e.observer.longitude)}°${e.observer.longitude<0?"W":"E"}`,p=t==="moon"?`; ${Math.round(e.moon.illumination*100)} percent illuminated`:"",w=`${u} altitude ${Math.round(l.altitude)} degrees; azimuth ${Math.round(l.azimuth)} degrees ${wl(l.azimuth)}; ${l.aboveHorizon?"above":"below"} the horizon${p}. ${r}. ${s} at ${v} local time. Observer ${k}.${l.aboveHorizon?"":` ${y}.`}`;return q.jsxs(q.Fragment,{children:[q.jsx("span",{id:"sky-model-note",className:"visually-hidden",children:w}),q.jsxs("div",{id:"plot-celestial",className:"sky-readout","data-expanded":i?"true":"false","data-current-phase":n?"true":"false",role:"group","aria-label":`${u} position recap`,children:[q.jsxs("button",{className:"sky-readout-toggle",type:"button","aria-expanded":i,"aria-controls":i?"sky-readout-details":void 0,"aria-label":`${i?"Close":"Show"} ${u} position recap`,onClick:()=>c(!i),children:[t==="moon"?q.jsx(mc,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"compact"}):q.jsx("i",{className:"low-poly-swatch sun","aria-hidden":"true"}),q.jsxs("span",{className:"sky-readout-label-long",children:[u.toUpperCase()," ",l.aboveHorizon?"POSITION":"BELOW"]}),q.jsx("span",{className:"sky-readout-label-short",children:"SKY DATA"}),q.jsx("b",{"aria-hidden":"true",children:i?"−":"+"})]}),i&&q.jsxs("div",{id:"sky-readout-details",className:"sky-readout-details",children:[q.jsxs("div",{className:"sky-mini","aria-hidden":"true",children:[q.jsx("span",{children:"N"}),q.jsx("span",{children:"E"}),q.jsx("span",{children:"S"}),q.jsx("span",{children:"W"}),q.jsx("span",{children:"N"}),q.jsx("i",{}),q.jsx("b",{className:`${l.aboveHorizon?"":"below"}${e.observer.latitude<0?" southern":""}`,style:{left:`${l.azimuth/360*100}%`,bottom:`${Math.max(3,Math.min(91,l.altitude/90*88+3))}%`},children:t==="moon"?q.jsx(mc,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"compact"}):q.jsx("i",{className:"low-poly-swatch sun"})})]}),t==="moon"&&q.jsx(mc,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"detail"}),q.jsxs("div",{className:"sky-readout-copy",children:[q.jsx("strong",{children:t==="moon"?e.moon.phaseName:u}),q.jsxs("span",{children:[u," altitude ",Math.round(l.altitude),"° · azimuth ",Math.round(l.azimuth),"° ",wl(l.azimuth)," · ",l.aboveHorizon?"above":"below"," horizon",t==="moon"?` · ${Math.round(e.moon.illumination*100)}% lit`:""]}),q.jsx("span",{children:r}),!l.aboveHorizon&&q.jsxs("span",{className:"sky-direction",children:[q.jsx("b",{"aria-hidden":"true",style:{transform:`rotate(${f}deg)`},children:"↑"}),y]}),q.jsxs("small",{children:[s," · ",v," local time · observer ",k]})]})]})]})]})}const Vg=`
  varying vec2 frameUV;
  void main(){
    frameUV = position.xy * .5 + .5;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,eh=`
  varying vec2 frameUV;
  uniform sampler2D zMap;
  uniform vec2 lens;
  // Perspective depth varies linearly in reciprocal distance. The two
  // coefficients turn it directly into signed defocus in focus-band units.
  float defocus(vec2 p) {
    return lens.x + texture2D(zMap, p).x * lens.y;
  }
`,Yg=eh+`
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
`,Gg=eh+`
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
`;class Hg{constructor(t){this.renderer=t;const a=t.getContext(),s=Math.min(4,t.capabilities.maxSamples),n=a.getInternalformatParameter(a.RENDERBUFFER,a.SRGB8_ALPHA8,a.SAMPLES)?.includes(s)?Kc:Ju;this.frame=new Es(1,1,{colorSpace:n,samples:s,depthTexture:new bc(1,1,ef)}),this.horizontal=new Es(1,1,{colorSpace:n,depthBuffer:!1}),this.vertical=new Es(1,1,{colorSpace:n,depthBuffer:!1}),this.passes=[this.frame,this.horizontal,this.vertical];const r={vertexShader:Vg,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Mc},i={lens:{value:this.lens},zMap:{value:this.frame.depthTexture}};this.blur=new ht({...r,fragmentShader:Yg,uniforms:{...i,source:{value:this.frame.texture},strideUV:{value:this.stride},secondPass:{value:!1}}}),this.composite=new ht({...r,fragmentShader:Gg,uniforms:{...i,strength:{value:1},sharp:{value:this.frame.texture},diffuseLight:{value:this.vertical.texture}}});const c=new ut;c.setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new qe(c,this.blur),this.quad.frustumCulled=!1,this.screen.add(this.quad)}renderer;frame;horizontal;vertical;passes;size=new At;lens=new At;stride=new At;blur;composite;screen=new Ta;camera=new Yi;quad;failed=!1;render(t,a,s,o){const n=this.renderer,{x:r,y:i}=n.getDrawingBufferSize(this.size);if(this.failed||n.getRenderTarget()||!(r&&i&&s>a.near&&o>0)){n.render(t,a);return}const c=this.frame.width!==r||this.frame.height!==i;this.frame.setSize(r,i),this.horizontal.setSize(Math.ceil(r/2),Math.ceil(i/2)),this.vertical.setSize(this.horizontal.width,this.horizontal.height);const l=s/o;this.composite.uniforms.strength.value=1-be.smoothstep(l,12,21.5),this.lens.set(l*(1-s/a.near),l*s*(1/a.near-1/a.far));const u=be.clamp(Math.min(r,i)*.00265,1.25,3.35),f=n.autoClear,h=n.getContext();try{n.autoClear=!0;for(const y of this.passes){if(n.setRenderTarget(y),c&&h.checkFramebufferStatus(h.FRAMEBUFFER)!==h.FRAMEBUFFER_COMPLETE){this.failed=!0;break}if(y===this.frame)n.render(t,a);else{const v=y===this.vertical;this.stride.set(v?0:u/r,v?u/i:0),this.blur.uniforms.secondPass.value=v,this.blur.uniforms.source.value=v?this.horizontal.texture:this.frame.texture,this.quad.material=this.blur,n.render(this.screen,this.camera)}}}finally{n.setRenderTarget(null),n.autoClear=f}this.failed?n.render(t,a):(this.quad.material=this.composite,n.render(this.screen,this.camera))}dispose(){this.frame.dispose(),this.horizontal.dispose(),this.vertical.dispose(),this.quad.geometry.dispose(),this.blur.dispose(),this.composite.dispose()}}const Xg=`
  varying vec2 vUv;
  void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,th=`
  float viewDepth(float d, vec2 nearFar) {
    return nearFar.x * nearFar.y / (nearFar.y - d * (nearFar.y - nearFar.x));
  }
  bool blocked(float source, float destination, vec2 nearFar) {
    float z = viewDepth(source, nearFar);
    return z > viewDepth(destination, nearFar) + max(0.0001, z * 0.00001);
  }
`,Kg=`
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  flat varying vec3 vTile;
  uniform vec2 uNearFar;
  ${th}
`,Zg=`
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      float transmission = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
    #else
      float transmission = 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
    #endif
    gl_FragColor.rgb *= transmission;
  #endif
`,Qg=`
  vec2 fullUv = (vTile.xy + gl_FragCoord.xy) / uFullSize;
  if (any(lessThan(fullUv, vec2(0.0))) || any(greaterThan(fullUv, vec2(1.0)))) discard;
  if (blocked(gl_FragCoord.z, texture2D(uSceneDepth, fullUv).r, uNearFar)) discard;
  // RGB with zero coverage is zero BEFORE convolution. Preserve native hues.
  gl_FragColor.a *= vTile.z;
  gl_FragColor.rgb *= gl_FragColor.a;
`,hn=128,oh=`
  flat varying vec4 uSourceBounds;
  flat varying vec4 uSlopes;
  flat varying vec2 uCaptureRect;
  flat varying float uReference;
  flat varying vec3 uRadius, uMip, uUnit, uWide;
  flat varying float uGain;
  flat varying float uSourceNear;
  flat varying vec4 uClamp;
`,$i=sa.flatMap((e,t)=>t===0||e.y!==sa[t-1].y?[t]:[]),Uc=Math.max(...sa.map(e=>Math.max(Math.abs(e.x),Math.abs(e.y)))),Tt=$i.length,Ra=1/(sa[$i[1]].y-sa[0].y),es=-sa[0].y*Ra,Jg=`
  attribute vec4 tileBounds;
  attribute vec4 tileData;
  attribute vec4 tileSlopes;
  attribute vec3 tileLight;
  uniform vec2 uSourceSize;
  uniform vec3 uSigmaRatios;
  uniform vec2 uFullSize;
  ${oh}
  void main() {
    uSourceBounds = tileBounds;
    uSlopes=tileSlopes;
    uCaptureRect = tileData.xy;
    // The three radii, sparse levels, and valid texture rectangle
    // belong to the emitter. Their values are constant over this tile.
    uReference = tileLight.x;
    uRadius = uReference * uSigmaRatios;
    uUnit = ${Ra}. / max(uRadius,vec3(.001));
    uMip = max(ceil(log2((${2*Uc}.*uRadius+1.02)/5.)),vec3(0.));
    // Spend extra occupancy reads only if they halve the cell size.
    // Nine cell widths plus both partial ends fit in five pairs.
    vec3 fine = max(ceil(log2((${2*Uc}.*uRadius+1.02)/9.)),vec3(0.));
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
`,ss=4;function e3(e){let t="",a=`
      vec4 xx=clamp(centerUv.x+uTapX[k]*sigma.x,uvMin.x,uvMax.x);
      float yy=clamp(centerUv.y+uTapY[k]*sigma.y,uvMin.y,uvMax.y);
      vec4 ww=uTapW[k]*uWeights[scaleIndex];`;for(let s=0;s<ss;s++)a+=`
      vec2 uv${s}=vec2(xx[${s}],yy);
      vec4 src${s}=textureLod(uEmission,uv${s},0.);`,e&&(a+=`
      float z${s}=textureLod(uSourceDepth,uv${s},0.).r;`),t+=`
      {
        bool lit=src${s}.a>0. ${e?`&& !blocked(z${s},destinationDepth,uNearFar)`:""};
        spread+=lit?src${s}.rgb*ww[${s}]:vec3(0.);
      }`;return a+t}const Wi=[],ns=[];$i.forEach((e,t)=>{Wi.push(ns.length/ss);const s=($i[t+1]??sa.length)-e,o=Math.ceil(s/ss);for(let n=0;n<o;n++){const r=e+Math.round(s*n/o),i=e+Math.round(s*(n+1)/o);for(let c=r;c<r+ss;c++)ns.push(c<i?sa[c]:{...sa[i-1],weight:0})}});const ah=ns.length,Ls=ah/ss,zu=Wi.map(e=>(1<<e)-1).concat(2**Ls-1);function Au(e){return`
      // Walk only groups that survive all support tests. Isolating the
      // lowest bit produces an exact power of two. The float exponent
      // gives its index in GLSL ES 3.00 without a search or logarithm.
      for(int hits=columns;hits!=0;hits&=hits-1){
        int k=(floatBitsToInt(float(hits & -hits))>>23)-127;
        ${e3(e)}
      }`}const Bi=Math.max(...sa.map(e=>(Math.abs(e.x)+Math.abs(e.y))*Ra)),Eo=2*Bi+1;function Ca(e,t){const a=e===0?Tt:Eo,s=e===0?es:Bi;return Array.from({length:a+1},(o,n)=>{let r=0;for(let i=0;i<ah;i++){const c=ns[i],l=(c.x+e*c.y)*Ra+s;(t?l>=n:l<n)&&(r|=1<<Math.floor(i/ss))}return r})}const t3=Float32Array.from(ns,e=>e.x),o3=Float32Array.from({length:Ls},(e,t)=>ns[t*ss].y),a3=Float32Array.from(ns,e=>e.weight);function Pu(e){const t=Array.from({length:e},(i,c)=>c),a=i=>i===0?"a":"a+"+2*i+".*stepUv",s=t.map(i=>t.map(c=>`textureLod(uEmission,vec2((${a(c)}).x,(${a(i)}).y),level).a`)),o=e-1;function n(i,c,l,u){return t.map(f=>{const h=f>0?`${c}[lower${u}[${f-1}]]`:"",y=f<o?`${l}[upper${u}[${f}]]`:"";return`int ${i}${f}=${[h,y].filter(Boolean).join("&")};`}).join(`
    `)}const r=t.slice(0,-1).map(i=>2*i+".").join(",");return`
    vec${o} offsets=vec${o}(${r})*cell;
    vec${o} xs=seam.x+offsets,ys=seam.y+offsets;
    ivec${o} lowerX=ivec${o}(clamp(ceil((xs-.51)*unit)+${es}.,0.,${Tt}.));
    ivec${o} upperX=ivec${o}(clamp(floor((xs+.51)*unit)+${es+1}.,0.,${Tt}.));
    ivec${o} lowerY=ivec${o}(clamp(ceil((ys-.51)*unit)+${es}.,0.,${Tt}.));
    ivec${o} upperY=ivec${o}(clamp(floor((ys+.51)*unit)+${es+1}.,0.,${Tt}.));
    ${n("x","left","right","X")}
    ${n("y","above","below","Y")}
    groups=${s.map((i,c)=>`(y${c} & (${i.map((l,u)=>`(x${u} & -int(${l}>0.))`).join("|")}))`).join(`
           |`)};
  `}const s3=`
  precision highp float;
  uniform sampler2D uEmission;
  uniform sampler2D uSourceDepth;
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  uniform vec2 uSourceSize;
  uniform vec2 uNearFar;
  ${oh}
  uniform vec3 uSigmaRatios;
  uniform vec3 uWeights;
  uniform vec4 uTapX[${Ls}];
  uniform float uTapY[${Ls}];
  uniform vec4 uTapW[${Ls}];
  ${th}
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
    const int left[${Tt+1}] = int[${Tt+1}](${Ca(0,!0).join(",")});
    const int right[${Tt+1}] = int[${Tt+1}](${Ca(0,!1).join(",")});
    // Horizontal groups cannot cross a row boundary. The sentinels
    // at either end handle cuts outside the disk.
    const int below[${Tt+1}] = int[${Tt+1}](${zu.join(",")});
    const int above[${Tt+1}] = int[${Tt+1}](${Wi.map(e=>-1<<e).concat(0).join(",")});
    vec2 seam=corner+cell-(gl_FragCoord.xy-uCaptureRect);
    if(wide>0.) {
      ${Pu(5)}
    } else {
      ${Pu(3)}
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
      float reach = ${Uc.toFixed(1)} * radius;
      int groups;
      if (max(boundsDistance.x, boundsDistance.y) > reach + 0.5 || emptyFootprint(reach,uMip[scaleIndex],uUnit[scaleIndex],uWide[scaleIndex],groups)) continue;
      vec2 sigma = radius / uSourceSize;
      // Reject whole rows that cannot hit this subject, before reading
      // any of their color/depth texels. The extra half pixel covers
      // coordinate rounding, even on large or off-axis viewports.
      // The tiny lower bound keeps float-to-int conversion well-defined
      // for subpixel subjects. Keep boundary groups intact so the
      // remaining additions occur in the original order.
      const int firstGroup[${Tt+1}] = int[${Tt+1}](${Wi.join(",")},${Ls});
      float rowRadius = max(radius, 0.001);
      const int fromLeft[${Tt+1}] = int[${Tt+1}](${Ca(0,!0).join(",")});
      const int fromRight[${Tt+1}] = int[${Tt+1}](${Ca(0,!1).join(",")});
      vec2 low = (uSourceBounds.xy - gl_FragCoord.xy - 0.5) * ${Ra.toFixed(1)} / rowRadius;
      vec2 high = (uSourceBounds.zw - gl_FragCoord.xy + 0.5) * ${Ra.toFixed(1)} / rowRadius;
      ivec2 first = ivec2(clamp(ceil(low) + ${es.toFixed(1)}, 0., ${Tt.toFixed(1)}));
      ivec2 last = ivec2(clamp(floor(high) + ${(es+1).toFixed(1)}, 0., ${Tt.toFixed(1)}));
      int columns = groups & fromLeft[first.x] & fromRight[last.x];
      // A half-pixel of rounding on each axis gives a one-pixel guard
      // on the diagonals. Reject a group only if all four taps miss.
      const int riseLo[${Eo+1}] = int[${Eo+1}](${Ca(1,!0).join(",")});
      const int riseHi[${Eo+1}] = int[${Eo+1}](${Ca(1,!1).join(",")});
      const int fallLo[${Eo+1}] = int[${Eo+1}](${Ca(-1,!0).join(",")});
      const int fallHi[${Eo+1}] = int[${Eo+1}](${Ca(-1,!1).join(",")});
      vec2 lo=(uSlopes.xy-diag-1.)*${Ra}./rowRadius;
      vec2 hi=(uSlopes.zw-diag+1.)*${Ra}./rowRadius;
      ivec2 beginD=ivec2(clamp(ceil(lo)+${Bi}.,0.,${Eo}.));
      ivec2 endD=ivec2(clamp(floor(hi)+${Bi+1}.,0.,${Eo}.));
      columns &= riseLo[beginD.x] & riseHi[endD.x] & fallLo[beginD.y] & fallHi[endD.y];
      const int belowRow[${Tt+1}] = int[${Tt+1}](${zu.join(",")});
      columns &= (-1 << firstGroup[first.y]) & belowRow[last.y];
      // Clear destination depth always passes the occlusion test. Branch
      // once per band so these pixels never issue any source-depth reads.
      // A far object even one depth unit away from clear uses the full path.
      if(destinationDepth>=1.) {
        ${Au(!1)}
      } else {
        ${Au(!0)}
      }
    }
    gl_FragColor = vec4(spread * uGain, coverage);
  }
`,n3=`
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
`;function Cu(e,t,a){const s=Math.ceil(a/4);return t>=e&&t<=a&&t-e<s*1.5?t:Math.min(a,Math.ceil(e/s)*s)}function ki(e,t,a=Pd,s=!1){const o=new Es(1,1,{type:a,format:Gc,minFilter:ya,magFilter:ya,depthBuffer:e,stencilBuffer:s,samples:t});return o.texture.colorSpace=Ju,o.texture.generateMipmaps=!1,e&&(o.depthTexture=s?new bc(1,1,Ld,void 0,void 0,void 0,void 0,void 0,void 0,Ed):new bc(1,1,ef),o.depthTexture.minFilter=zl,o.depthTexture.magFilter=zl),o}class i3{constructor(t,a){this.renderer=t,this.supported=t.extensions.has("EXT_color_buffer_float")&&t.getContext().getContextAttributes()?.alpha===!0;const s=Math.min(4,t.capabilities.maxSamples),o=t.getContext().getContextAttributes()?.stencil===!0;this.base=ki(!0,s,jd,o),this.emission=ki(!0,s),this.accumulation=ki(!1,0),this.displayBase.colorSpace=Sl,this.triangle=new ut,this.triangle.setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3)),this.glowMaterial=new ht({vertexShader:Jg,fragmentShader:s3,uniforms:{uEmission:{value:this.emission.texture},uSourceDepth:{value:this.emission.depthTexture},uSceneDepth:{value:this.base.depthTexture},uFullSize:{value:this.fullSize},uSourceSize:{value:this.sourceSize},uNearFar:{value:this.nearFar},uSigmaRatios:{value:new Z().fromArray($t.sigmaRatios)},uWeights:{value:new Z().fromArray($t.weights)},uTapX:{value:t3},uTapY:{value:o3},uTapW:{value:a3}},depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1,blending:Hc,blendSrc:Ds,blendDst:Ds,blendEquation:Dd,blendSrcAlpha:Ds,blendDstAlpha:Ds,blendEquationAlpha:Cd}),this.compositeMaterial=new ht({vertexShader:Xg,fragmentShader:n3,uniforms:{uBase:{value:this.displayBase},uGlow:{value:this.accumulation.texture},uBaseOrigin:{value:this.copyOrigin},uFullSize:{value:this.fullSize},uKnee:{value:$t.luminanceKnee},uCeiling:{value:$t.luminanceCeiling}},depthTest:!1,depthWrite:!1,blending:Mc,toneMapped:!1}),this.quads.setAttribute("position",new Ze([0,0,0,1,0,0,1,1,0,0,1,0],3)),this.quads.setIndex([0,1,2,0,2,3]),this.quads.setAttribute("tileBounds",this.bounds.setUsage(ot)),this.quads.setAttribute("tileData",this.tileData.setUsage(ot)),this.quads.setAttribute("tileLight",this.light.setUsage(ot)),this.quads.setAttribute("tileSlopes",this.slopes.setUsage(ot));const n=new qe(this.quads,this.glowMaterial);n.frustumCulled=!1,this.pageScene.add(n),this.screenMesh=new qe(this.triangle,this.compositeMaterial),this.screenMesh.frustumCulled=!1,this.screenScene.add(this.screenMesh),this.captureScene.matrixWorldAutoUpdate=!1,this.pageScene.matrixWorldAutoUpdate=!1,this.screenScene.matrixWorldAutoUpdate=!1,this.subjects=[],this.setSubjects(a)}renderer;status="off";renderedSubjects=0;skippedForBudget=0;subjects;captureMaterials=[];captureMaterialCount=0;base;emission;accumulation;displayBase=new xc(1,1);triangle;screenScene=new Ta;screenCamera=new Yi;captureScene=new Ta;batches=[];pageScene=new Ta;quads=new qu;bounds=new po(new Float32Array(hn*4),4);tileData=new po(new Float32Array(hn*4),4);light=new po(new Float32Array(hn*3),3);slopes=new po(new Float32Array(hn*4),4);streams=[this.bounds,this.tileData,this.light,this.slopes];ranges=new WeakMap;upload(t,a){if(t.clearUpdateRanges(),a<t.count){let s=this.ranges.get(t);s||(s={start:0,count:0},this.ranges.set(t,s)),s.count=a*t.itemSize,t.updateRanges.push(s)}t.needsUpdate=!0}screenMesh;glowMaterial;compositeMaterial;supported;fullSize=new At;sourceSize=new At(1,1);nearFar=new At;captureRect=new Rt;point=new Z;partProjection=new vt;center=new Z;worldScale=new Z;referenceSize=new Z;worldBox=new Bs;scratchBox=new Bs;previousViewport=new Rt;previousScissor=new Rt;previousClearColor=new Ie;copyOrigin=new At;screenArea=new Rt;displayCut=new Rt;hull=wf();referencePoints=Array.from({length:8},()=>new At);disposed=!1;depths=[Vc,Os,Bt].map(t=>new Oi({side:t,colorWrite:!1}));hidden=new bt({visible:!1});depthSwaps=[];depthScene=null;prepareDepth(t){this.depthScene!==t&&(this.depthScene=t,this.depthSwaps.length=0,t.traverse(a=>{if(!(a instanceof qe||a instanceof ja||a instanceof Qu))return;const s=a.material;if(!(Array.isArray(s)||!a.layers.mask)){if(!s.depthWrite||!s.depthTest)this.depthSwaps.push({mesh:a,original:s,depth:this.hidden});else if(a instanceof qe&&s.visible&&!s.alphaTest&&!s.alphaHash&&!s.polygonOffset&&(s instanceof bt||s instanceof na)&&!("displacementMap"in s&&s.displacementMap)){const o=a.name==="low-poly-water",n=o?a.customDepthMaterial:ap(s);(n||o||s.onBeforeCompile===Fd.prototype.onBeforeCompile)&&this.depthSwaps.push({mesh:a,original:s,depth:n??this.depths[s.side]})}}}));for(const{mesh:a,depth:s,original:o}of this.depthSwaps)a.material=o.visible?s:this.hidden}displayCopyVerified=!1;displayCopyFailed=!1;displayResolve="untried";sourceTargets=[];pendingSources=[];sourceTargetPixels=0;sourceUseSerial=0;setSubjects(t){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");this.clearSubjects();const a=new Map,s=new Set;for(const o of new Set(t)){const n=o.userData.dreamEmission;if(!n?.profile.enabled)continue;const r={root:o,runtime:n,parts:[],captureRect:new Rt,sourceBounds:new Rt,slopes:new Rt,nearestDepth:0,reference:0,maskLimit:-1};this.subjects.push(r);for(const i of n.parts){const c=i.material;if(c.map||c.alphaMap||c.alphaTest)continue;const l=[i.mesh.geometry.id,c.side,+c.vertexColors,+c.fog].join("/"),u=a.get(l);u?(u.length===1&&s.add(u[0].source),s.add(i),u.push({subject:r,source:i})):a.set(l,[{subject:r,source:i}])}}for(const o of this.subjects)for(const n of o.runtime.parts){if(s.has(n))continue;o.scene||(o.scene=new Ta,o.scene.visible=!1,this.captureScene.add(o.scene));const{material:r,tile:i}=this.acquireCaptureMaterial(n),c=new qe(n.mesh.geometry,r);c.matrixAutoUpdate=!1,c.frustumCulled=!1,o.scene.add(c),o.parts.push({source:n,visible:!1,proxy:c,material:r,tile:i})}for(const o of a.values()){if(o.length<2)continue;const n=o[0].source,{material:r}=this.acquireCaptureMaterial(n),i=new Ut(n.mesh.geometry,r,o.length);r.color.setRGB(1,1,1),r.opacity=1,i.instanceColor=new po(new Float32Array(o.length*3),3).setUsage(ot),i.instanceMatrix.setUsage(ot),i.frustumCulled=!1,i.boundingSphere=new Io,i.count=0,this.captureScene.add(i),this.batches.push(i);for(const{subject:c,source:l}of o)c.parts.push({source:l,visible:!1,batch:i})}}acquireCaptureMaterial(t){let a=this.captureMaterials[this.captureMaterialCount++];if(!a){const n=new bt({transparent:!0,blending:Mc,depthWrite:!0,toneMapped:!1});a={material:n,tile:new Rt},this.captureMaterials.push(a);const r=a;n.onBeforeCompile=i=>{r.uniforms=i.uniforms,i.uniforms.uSceneDepth={value:this.base.depthTexture},i.uniforms.uFullSize={value:this.fullSize},i.uniforms.uCaptureRect={value:r.tile},i.uniforms.uPageSize={value:this.sourceSize},i.vertexShader=i.vertexShader?.replace("#include <common>",`#include <common>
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
${Kg}`).replace("#include <fog_fragment>",Zg).replace("#include <opaque_fragment>",`#include <opaque_fragment>
${Qg}`)},n.customProgramCacheKey=()=>"ndcg-atlas-source-v2"}const{material:s}=a,o=t.material;return s.color.copy(o.color),s.map=o.map,s.alphaMap=o.alphaMap,s.alphaTest=o.alphaTest,s.opacity=o.opacity,s.vertexColors=o.vertexColors,s.side=o.side,s.fog=o.fog,s.needsUpdate=!0,a}projectedReference(t,a){const{root:s,runtime:o}=t;this.center.copy(o.referenceSphere.center).applyMatrix4(s.matrixWorld).applyMatrix4(a.matrixWorldInverse),this.worldScale.setFromMatrixScale(s.matrixWorld);const n=Math.max(Math.abs(this.worldScale.x),Math.abs(this.worldScale.y),Math.abs(this.worldScale.z)),r=o.referenceSphere.radius*2*n,i=xp(r,-this.center.z,a.projectionMatrix.elements[5],this.fullSize.y);if(!i)return 0;o.referenceBox.getSize(this.referenceSize);const c=Math.abs(this.referenceSize.x*this.worldScale.x),l=Math.abs(this.referenceSize.y*this.worldScale.y),u=Math.abs(this.referenceSize.z*this.worldScale.z);for(let h=0;h<8;h++){if(this.point.set(h&1?o.referenceBox.max.x:o.referenceBox.min.x,h&2?o.referenceBox.max.y:o.referenceBox.min.y,h&4?o.referenceBox.max.z:o.referenceBox.min.z).applyMatrix4(s.matrixWorld).applyMatrix4(a.matrixWorldInverse),-this.point.z<=a.near)return 0;this.point.applyMatrix4(a.projectionMatrix),this.referencePoints[h].set((this.point.x*.5+.5)*this.fullSize.x,(this.point.y*.5+.5)*this.fullSize.y)}const f=bp(this.referencePoints,this.hull);return Mp(i,f,c,l,u,r)}prepareSubject(t,a){const s=t.root;if(!Nl(s))return 0;this.worldBox.makeEmpty();let o=0;t.maskLimit=4;for(const S of t.parts){const x=S.source.material;S.visible=Nl(S.source.mesh)&&x.visible&&x.opacity>0,S.batch||(S.proxy.visible=S.visible),S.visible&&((x.opacity<.5||x.map||x.alphaMap||x.vertexColors&&S.source.mesh.geometry.getAttribute("color")?.itemSize===4)&&(t.maskLimit=-1),o++,S.batch||(S.proxy.matrixWorld.copy(S.source.mesh.matrixWorld),S.material.color.copy(x.color),S.material.opacity=x.opacity),S.source.mesh.geometry.boundingBox&&(this.scratchBox.copy(S.source.mesh.geometry.boundingBox).applyMatrix4(S.source.mesh.matrixWorld),this.worldBox.union(this.scratchBox)))}if(!o||this.worldBox.isEmpty())return 0;const n=this.projectedReference(t,a);if(!Number.isFinite(n)||n<=0)return 0;let r=1/0,i=-1/0,c=1/0,l=-1/0,u=1/0;for(let S=0;S<8;S++){if(this.point.set(S&1?this.worldBox.max.x:this.worldBox.min.x,S&2?this.worldBox.max.y:this.worldBox.min.y,S&4?this.worldBox.max.z:this.worldBox.min.z).applyMatrix4(a.matrixWorldInverse),-this.point.z<=a.near)return this.skippedForBudget++,0;u=Math.min(u,-this.point.z),this.point.applyMatrix4(a.projectionMatrix);const x=(this.point.x*.5+.5)*this.fullSize.x,b=(this.point.y*.5+.5)*this.fullSize.y;r=Math.min(r,x),i=Math.max(i,x),c=Math.min(c,b),l=Math.max(l,b)}const f=$t.supportSigmas*$t.sigmaRatios[2]*n+2;if(r=Math.floor(r-f),c=Math.floor(c-f),i=Math.ceil(i+f),l=Math.ceil(l+f),i<=0||l<=0||r>=this.fullSize.x||c>=this.fullSize.y)return 0;const h=i-r,y=l-c,v=Math.min(zi.maxSourceTextureSize,this.renderer.capabilities.maxTextureSize);if(h>v||y>v)return this.skippedForBudget++,0;this.captureRect.set(r,c,h,y),t.captureRect.copy(this.captureRect);let k=1/0,p=1/0,w=-1/0,M=-1/0,g=1/0,z=-1/0,m=1/0,d=-1/0;for(const{source:S,visible:x}of t.parts){if(!x)continue;const b=S.mesh.geometry.boundingBox;if(b){this.partProjection.multiplyMatrices(a.matrixWorldInverse,S.mesh.matrixWorld).premultiply(a.projectionMatrix);for(let C=0;C<8;C++){this.point.set(C&1?b.max.x:b.min.x,C&2?b.max.y:b.min.y,C&4?b.max.z:b.min.z).applyMatrix4(this.partProjection);const A=(this.point.x*.5+.5)*this.fullSize.x,F=(this.point.y*.5+.5)*this.fullSize.y;g=Math.min(g,A+F),z=Math.max(z,A+F),m=Math.min(m,A-F),d=Math.max(d,A-F),k=Math.min(k,this.point.x),w=Math.max(w,this.point.x),p=Math.min(p,this.point.y),M=Math.max(M,this.point.y)}}}return t.sourceBounds.set((k*.5+.5)*this.fullSize.x-2,(p*.5+.5)*this.fullSize.y-2,(w*.5+.5)*this.fullSize.x+2,(M*.5+.5)*this.fullSize.y+2),t.slopes.set(g-4,m-4,z+4,d+4),t.nearestDepth=u,n}acquireSourceTarget(t,a){const s=t*a,o=zi.maxSourceTextureSize**2;if(s>o)return null;for(const i of this.sourceTargets)if(!(i.used||i.target.width!==t||i.target.height!==a))return i.used=!0,i.lastUsed=++this.sourceUseSerial,i;for(;this.sourceTargetPixels+s>o;){let i=-1;for(let l=0;l<this.sourceTargets.length;l++){const u=this.sourceTargets[l];!u.used&&(i<0||u.lastUsed<this.sourceTargets[i].lastUsed)&&(i=l)}if(i<0)return null;const[c]=this.sourceTargets.splice(i,1);this.sourceTargetPixels-=c.target.width*c.target.height,c.target.dispose()}const n=ki(!0,this.emission.samples);Math.max(t,a)<=512&&(n.texture.generateMipmaps=!0,n.texture.minFilter=Td),n.setSize(t,a);const r={target:n,used:!0,lastUsed:++this.sourceUseSerial};return this.sourceTargets.push(r),this.sourceTargetPixels+=s,r}flushPage(t,a,s){const o=this.pendingSources.length;if(!o)return;const n=this.acquireSourceTarget(a,s);if(!n)throw new Error("Validated glow atlas exceeds allocation ceiling");const r=this.renderer;this.sourceSize.set(a,s);for(const i of this.batches)i.count=0,i.colorsChanged=!1;for(let i=0;i<o;i++){const c=this.pendingSources[i];this.tileData.setW(i,n.target.texture.generateMipmaps?c.maskLimit:-1);const l=this.tileData.getX(i),u=this.tileData.getY(i);c.scene&&(c.scene.visible=!0);for(const f of c.parts){if(!f.visible)continue;const h=f.batch;if(!h){f.tile.set(l,u,a,s);continue}const y=h.count++;h.setMatrixAt(y,f.source.mesh.matrixWorld);const v=h.instanceMatrix.array;v[y*16+3]=l,v[y*16+7]=u,v[y*16+11]=f.source.material.opacity;const k=f.source.material.color,p=h.instanceColor;(p.getX(y)!==Math.fround(k.r)||p.getY(y)!==Math.fround(k.g)||p.getZ(y)!==Math.fround(k.b))&&(p.setXYZ(y,k.r,k.g,k.b),h.colorsChanged=!0)}}for(const i of this.batches)i.visible=i.count>0,i.visible&&(this.upload(i.instanceMatrix,i.count),i.colorsChanged&&this.upload(i.instanceColor,i.count));try{r.setRenderTarget(n.target),r.autoClear=!0,r.render(this.captureScene,t),r.autoClear=!1,r.setRenderTarget(this.accumulation),this.renderedSubjects===0&&r.clear(!0,!1,!1),this.glowMaterial.uniforms.uEmission.value=n.target.texture,this.glowMaterial.uniforms.uSourceDepth.value=n.target.depthTexture,this.quads.instanceCount=o;for(const i of this.streams)this.upload(i,o);r.render(this.pageScene,this.screenCamera),this.renderedSubjects+=o}finally{for(const i of this.pendingSources)i.scene&&(i.scene.visible=!1);this.pendingSources.length=0,n.used=!1}}drawPages(t,a){this.captureScene.fog=t.fog;let s=0,o=0,n=0,r=0;const i=Math.min(512,this.renderer.capabilities.maxTextureSize);for(const c of this.subjects){const l=t.matrixWorldAutoUpdate?this.prepareSubject(c,a):c.reference;if(!l)continue;const u=c.sourceBounds,f=Math.max(c.captureRect.x,Math.floor(u.x)-1),h=Math.max(c.captureRect.y,Math.floor(u.y)-1),y=Math.min(c.captureRect.x+c.captureRect.z,Math.ceil(u.z)+1)-f,v=Math.min(c.captureRect.y+c.captureRect.w,Math.ceil(u.w)+1)-h;s+y>i&&(o+=n,s=0,n=0);const k=this.pendingSources.length;k&&(k>=hn||o+v>i||y>i||r>i)&&(this.flushPage(a,be.ceilPowerOfTwo(r),be.ceilPowerOfTwo(o+n)),s=o=n=r=0);const p=this.pendingSources.length,w=$t.supportSigmas*$t.sigmaRatios[2]*l;c.slopes.toArray(this.slopes.array,p*4),this.bounds.setXYZW(p,u.x,u.y,u.z,u.w),this.tileData.setXYZW(p,f-s,h-o,w,0),this.light.setXYZ(p,l,c.runtime.profile.haloStrength*c.runtime.haloFactor,c.nearestDepth),this.pendingSources.push(c),s+=y,n=Math.max(n,v),r=Math.max(r,s)}this.flushPage(a,be.ceilPowerOfTwo(r),be.ceilPowerOfTwo(o+n))}setBaseSamples(t){this.base.samples!==t&&(this.base.dispose(),this.base.samples=t)}resolveDisplay(t,a){if(this.displayResolve==="unsupported")return!1;const s=this.renderer,o=s.getContext();if(!("blitFramebuffer"in o)||this.displayResolve==="untried"&&(o.getParameter(o.SAMPLES)!==Math.min(4,s.capabilities.maxSamples)||o.getParameter(o.DEPTH_BITS)!==24))return this.displayResolve="unsupported",!1;s.render(t,a),this.setBaseSamples(0);const n=this.screenArea,r=n.x,i=n.y,c=r+n.z,l=i+n.w;s.setRenderTarget(this.base);try{o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.blitFramebuffer(r,i,c,l,r,i,c,l,o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT,o.NEAREST)}finally{s.setRenderTarget(null)}return this.displayResolve==="untried"&&(this.displayResolve=o.getError()===o.NO_ERROR?"supported":"unsupported"),!0}copyDisplay(){const t=this.screenArea,a=this.fullSize.x,s=this.fullSize.y,o=Cu(t.z,this.displayBase.image.width,a),n=Cu(t.w,this.displayBase.image.height,s);if(this.copyOrigin.set(Math.min(t.x,a-o),Math.min(t.y,s-n)),(this.displayBase.image.width!==o||this.displayBase.image.height!==n)&&(this.displayBase.dispose(),this.displayBase=new xc(o,n),this.displayBase.colorSpace=Sl,this.displayCopyVerified=!1),this.compositeMaterial.uniforms.uBase.value=this.displayBase,this.renderer.copyFramebufferToTexture(this.displayBase,this.copyOrigin),!this.displayCopyVerified){const r=this.renderer.getContext();if(r.getError()!==r.NO_ERROR)return this.displayCopyFailed=!0,this.status="core-only-capability",!1;this.displayCopyVerified=!0}return!0}render(t,a,s){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");const o=this.renderer;if(this.renderedSubjects=0,this.skippedForBudget=0,o.getDrawingBufferSize(this.fullSize),this.fullSize.x<1||this.fullSize.y<1){this.status="off";return}const n=o.getRenderTarget()===null&&o.outputColorSpace===Kc;if(!this.subjects.length||!this.supported||this.displayCopyFailed||!n||this.fullSize.x*this.fullSize.y>zi.maxBufferPixels){this.status=this.subjects.length?!this.supported||this.displayCopyFailed||!n?"core-only-capability":"core-only-budget":"off",o.render(t,a);return}const r=this.fullSize.x,i=this.fullSize.y,c=this.screenArea.set(0,0,r,i);if(!t.matrixWorldAutoUpdate){let k=1/0,p=-1/0,w=1/0,M=-1/0;for(const g of this.subjects){if(g.reference=this.prepareSubject(g,a),!g.reference)continue;const z=g.sourceBounds,m=$t.supportSigmas*$t.sigmaRatios[2]*g.reference+2;k=Math.min(k,z.x-m),w=Math.min(w,z.y-m),p=Math.max(p,z.z+m),M=Math.max(M,z.w+m)}if(k=Math.max(0,Math.floor(k)),w=Math.max(0,Math.floor(w)),p=Math.min(r,Math.ceil(p)),M=Math.min(i,Math.ceil(M)),k>=p||w>=M){this.status=this.skippedForBudget?"core-only-budget":"sampled-radial-native-color",o.render(t,a);return}c.set(k,w,p-k,M-w)}const l=o.getRenderTarget();o.getViewport(this.previousViewport),o.getScissor(this.previousScissor),o.getClearColor(this.previousClearColor);const u=o.getScissorTest(),f=o.getClearAlpha(),h=o.autoClear,y=o.toneMapping;this.status="sampled-radial-native-color";const v=c.z<r||c.w<i;if(this.base.setSize(r,i),this.accumulation.setSize(r,i),this.base.scissorTest=this.accumulation.scissorTest=v,v){this.base.scissor.copy(c);const k=Math.max(0,c.x-1),p=Math.max(0,c.y-1);this.accumulation.scissor.set(k,p,Math.min(r,c.x+c.z+1)-k,Math.min(i,c.y+c.w+1)-p)}this.nearFar.set(a.near,a.far);try{o.setScissorTest(!1);const k=this.resolveDisplay(t,a);if(o.autoClear=!0,o.toneMapping=Rd,this.displayResolve!=="supported"){this.setBaseSamples(Math.min(4,o.capabilities.maxSamples)),o.setRenderTarget(this.base);const p=s?.visible,w=o.shadowMap?.enabled;w&&(o.shadowMap.enabled=!1),this.prepareDepth(t);try{s&&(s.visible=!1),o.render(t,a)}finally{for(const{mesh:M,original:g}of this.depthSwaps)M.material=g;w&&(o.shadowMap.enabled=!0),s&&p!==void 0&&(s.visible=p)}}if(o.setClearColor(0,0),o.autoClear=!1,this.drawPages(t,a),this.skippedForBudget>0&&(this.status=this.renderedSubjects>0?"partial-core-only-budget":"core-only-budget"),o.setScissorTest(!1),o.setRenderTarget(l),o.setViewport(this.previousViewport),o.toneMapping=y,o.autoClear=h,o.setClearColor(this.previousClearColor,f),k||o.render(t,a),this.renderedSubjects===0)return;if(this.displayResolve==="supported")this.copyOrigin.set(0,0),this.compositeMaterial.uniforms.uBase.value=this.base.texture;else if(!this.copyDisplay())return;if(o.autoClear=!1,v){const p=o.getPixelRatio?.()??1;o.setScissor(this.displayCut.copy(c).multiplyScalar(1/p)),o.setScissorTest(!0)}o.render(this.screenScene,this.screenCamera)}finally{for(const k of this.sourceTargets)k.used=!1;this.pendingSources.length=0,o.setRenderTarget(l),o.setViewport(this.previousViewport),o.setScissor(this.previousScissor),o.setScissorTest(u),o.setClearColor(this.previousClearColor,f),o.autoClear=h,o.toneMapping=y}}handleContextRestored(){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");this.displayCopyVerified=!1,this.displayCopyFailed=!1,this.displayResolve="untried",this.status="off"}clearSubjects(){for(const t of this.batches)t.dispose();this.batches.length=0,this.captureScene.clear(),this.captureScene.fog=null,this.depthScene=null,this.depthSwaps.length=0;for(const t of this.subjects)t.scene?.clear();for(let t=0;t<this.captureMaterialCount;t++){const a=this.captureMaterials[t];a.material.map=null,a.material.alphaMap=null,a.uniforms?.map&&(a.uniforms.map.value=null),a.uniforms?.alphaMap&&(a.uniforms.alphaMap.value=null)}this.captureMaterialCount=0,this.subjects.length=0,this.renderedSubjects=0,this.skippedForBudget=0,this.status="off"}dispose(){if(!this.disposed){this.disposed=!0,this.hidden.dispose(),this.depths.forEach(t=>t.dispose()),this.base.dispose(),this.emission.dispose(),this.accumulation.dispose(),this.displayBase.dispose(),this.glowMaterial.dispose(),this.compositeMaterial.dispose(),this.triangle.dispose();for(const t of this.sourceTargets)t.target.dispose();this.sourceTargets.length=0,this.pendingSources.length=0,this.sourceTargetPixels=0,this.clearSubjects();for(const{material:t}of this.captureMaterials)t.dispose();this.captureMaterials.length=0,this.screenScene.clear(),this.pageScene.clear(),this.quads.dispose()}}}function Du(e){let t=null;function a(s){t=requestAnimationFrame(a),e(s)}return{start(){t===null&&(t=requestAnimationFrame(a))},stop(){t!==null&&cancelAnimationFrame(t),t=null}}}function r3(e,t){let a=null,s=null,o=null,n=!0;function r(){a&&e.deleteSync(a),s&&e.deleteSync(s),a=s=null,o=null}function i(l){if(!a)return!0;const u=e.clientWaitSync(a,0,0);return u===e.TIMEOUT_EXPIRED&&(o??=l,l-o<250)?!1:u===e.WAIT_FAILED||u===e.TIMEOUT_EXPIRED?(r(),n=!1,!0):(e.deleteSync(a),a=null,o=null,!0)}function c(l){(t==="stars"||t==="sky"||l)&&n?(a=s,s=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),s||(r(),n=!1)):s&&r()}return{ready:i,submit:c,clear:r}}class c3{constructor(t=new Id){this.loader=t}loader;entries=new Map;bind(t,a,s,o){let n=this.entries.get(t);if(!n){const l=new Set,u=this.loader.load(t,f=>{const h=this.entries.get(t);if(h?.texture===f){h.loaded=!0;for(const y of l)y(f);l.clear()}},void 0,()=>{if(this.entries.get(t)?.texture===u){this.entries.delete(t);for(const f of l)f(null);l.clear(),u.dispose()}});s(u),n={texture:u,loaded:!1,waiting:l},this.entries.set(t,n)}if(n.loaded){o(n.texture);return}const{waiting:r}=n,i=()=>{r.delete(c),a.removeEventListener("dispose",i)},c=l=>{i(),l&&o(l)};r.add(c),a.addEventListener("dispose",i)}*upload(t){for(const a of this.entries.values())a.loaded&&(t.initTexture(a.texture),yield)}dispose(){for(const{texture:t,waiting:a}of this.entries.values()){for(const s of a)s(null);a.clear(),t.dispose()}this.entries.clear()}}function l3(e){if(!e)return;const t=e.getContext("2d");if(!t)return;const a=Number(e.dataset.phase),s=e.dataset.color,o=e.dataset.accent,n=e.dataset.lower,r=1024,i=220;e.width=r,e.height=i;const c=(v,k)=>{const p=parseInt(v.slice(1,3),16),w=parseInt(v.slice(3,5),16),M=parseInt(v.slice(5,7),16);return`rgba(${p},${w},${M},${k})`},l=v=>{const k=Math.sin(v*127.1+a*13.7)*4375.54;return k-Math.floor(k)},u=v=>{const k=(v-(.5+.07*Math.cos(a)))/.115,p=Math.exp(-k*k),w=r*(v-.096*Math.sin(2.6*k)*p),M=139+23*Math.sin(v*9.1+a)+12*Math.sin(v*20+a*.4)+7*Math.sin(v*30+1.8*Math.sin(v*11+a))-23*Math.cos(2.2*k)*p;return{x:w,y:M}},f=620;for(let v=0;v<2;v++)for(let k=0;k<=f;k++){const p=(k+.55*l(k))/f,{x:w,y:M}=u(p),g=.5+.5*Math.sin(21.6*p+1.7*Math.sin(p*9+a)),z=.35+.65*(.5+.5*Math.sin(13*p+a)),m=l(k+127)**2,d=v===0?11+16*g:18+56*g+59*m*(.3+.7*g)+12*Math.sin(29*p+a),S=(.08*Math.sin(18*p+a)-.035)*d,x=t.createLinearGradient(w,M-d,w,M+4);x.addColorStop(0,c(o,0)),x.addColorStop(.28,c(o,v===0?.015:(.035+.2*m)*z)),x.addColorStop(.72,c(s,v===0?.18:(.09+.41*m)*z)),x.addColorStop(.93,c(s,v===0?.36:(.23+.49*m)*z)),x.addColorStop(1,c(s,0)),t.strokeStyle=x,t.lineWidth=v===0?5.7:.65+2.25*l(k+83)**2,t.beginPath(),t.moveTo(w+S,M-d),t.quadraticCurveTo(w+S*.22,M-d*.33,w,M+4),t.stroke()}const h=t.createLinearGradient(0,0,r,0),y=.48+.1*Math.cos(a);h.addColorStop(0,c(s,.86)),h.addColorStop(y-.08,c(s,.88)),h.addColorStop(y,c(n,.96)),h.addColorStop(y+.07,c(s,.88)),h.addColorStop(1,c(s,.86));for(const[v,k]of[[10,c(s,.14)],[4.5,c(s,.48)],[1.85,h]]){t.beginPath();for(let p=0;p<=f;p++){const w=u(p/f);p===0?t.moveTo(w.x,w.y):t.lineTo(w.x,w.y)}t.strokeStyle=k,t.lineWidth=v,t.stroke()}}function Si(e,t){return Gf(e.clientWidth,e.clientHeight,t==="stars")}const u3=`url(${rd})`,f3=Object.freeze([]);function Fu(e,t){return e?t?`${t} unidentified ${e} contact marker${t===1?" is":"s are"} shown because the selected force has credited ${e}-detection capability. Markers communicate uncertainty, not exact identity or opposing composition.`:`No canonical disclosed ${e} estimate is available to render; sensing capability alone never creates a contact marker.`:"No contact markers are shown in this view."}function Tu(e,t){return Object.keys(e).length===Object.keys(t).length&&Object.entries(t).every(([a,s])=>e[a]===s)}function h3({fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s},o=500){const[n,r]=Ae.useState(()=>({fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s}));return Ae.useEffect(()=>{const i=window.setTimeout(()=>r(c=>Tu(c.fleet,e)&&Tu(c.airWing,t)&&c.lowSignatureFleet===a&&c.lowSignatureAircraft===s?c:{fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s}),o);return()=>window.clearTimeout(i)},[t,o,e,s,a]),n}function d3(){const[e,t]=Ae.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return Ae.useEffect(()=>{const a=window.matchMedia("(prefers-reduced-motion: reduce)"),s=()=>t(a.matches);return s(),a.addEventListener("change",s),()=>a.removeEventListener("change",s)},[]),e}function p3(e,t=960){if(e.length<=t)return e;const a=e.length/t;return Array.from({length:t},(s,o)=>e[Math.floor(o*a)])}function m3(e){const t=Math.hypot(e.x,e.y,e.z)||1,a=Math.atan2(e.x,-e.z),s=Math.asin(Math.max(-1,Math.min(1,e.y/t)));return{left:Math.max(1,Math.min(99,50+a/(Math.PI*2)*100)),top:Math.max(1,Math.min(99,50-s/Math.PI*100))}}function Ru(e){const t=Math.sin((e+1)*12.9898)*43758.5453;return t-Math.floor(t)}function Et(e,t,a){e.dataset[t]!==a&&(e.dataset[t]=a)}function g3(e,t){return{trackLostContext:o=>{o.preventDefault(),Et(e,"webgl","unavailable"),delete e.dataset.renderedLayer,delete e.dataset.renderedTheme},trackRestoredContext:()=>{t.current+=1,Et(e,"webgl","initializing")}}}function v3({extreme:e=null,climate:t,time:a,clouds:s,precipitation:o,seaState:n,visibility:r,season:i,scenarioDate:c,observerLatitude:l,observerLongitude:u,storming:f,lightningCapable:h,windHeading:y,windSpeed:v,currentHeading:k,currentSpeed:p,waveHeading:w,region:M,regionId:g,fleet:z,airWing:m,lowSignatureFleet:d,lowSignatureAircraft:S,exerciseId:x,result:b,theme:C,contactVisibility:A,disclosedContacts:F,visualActive:P=!0,currentPhaseContentActive:R=!1,trials:D=!1,trialHost:T,drill:E="solo",skyEdition:j=0,matchSeed:_,phaseTarget:N,painting:O,skyRenderer:$,live:W,onTrialLayer:V}){const G=Ae.useRef(null),Y=Ae.useRef(!P),ie=Ae.useRef(null);Ae.useEffect(()=>{Y.current=!P,ie.current?.(Y.current)},[P]);const oe=Ae.useRef(()=>{}),ee=Ae.useRef(null),ce=Ae.useRef(null),L=Ae.useRef(null),B=Ae.useRef(0),X=Ae.useRef(0),ue=Ae.useRef(null),ae=Ae.useRef(null),te=Ae.useRef(!1),[Me,Fe]=Ae.useState(!1),de=Ae.useRef({views:{}}),ke=Ae.useRef(null),se=Ae.useRef(null),me=Ae.useRef(null),we=Ae.useRef(null),Te=Ae.useRef(null),[Ce,_e]=Ae.useState(0),We=Ae.useRef(null),Q=Ae.useRef(null),fe=Ae.useRef(null),ye=Ae.useRef(null),ge=Ae.useRef(0),he=Ae.useRef(0);Ae.useEffect(()=>(he.current=ge.current,window.dispatchEvent(new CustomEvent("sea-extreme",{detail:e})),()=>{window.dispatchEvent(new CustomEvent("sea-extreme",{detail:null}))}),[e]);const[K,J]=Ae.useState("surface"),le=Ae.useRef("surface"),ve=Ae.useRef(null),[H,re]=Ae.useState(null),ne=Ae.useCallback(I=>{I&&ve.current?.key===I.key&&me.current?.navigation.reframe(),ve.current=I,re(I),I||me.current?.navigation.recenter(),we.current?.()},[re]),pe=H?.kind==="wildlife"?H.choice.index:-1,ze=H?.kind==="crew"&&!H.aboard?H.id.slice(H.id.lastIndexOf("/")+1):H?.kind==="boat"?"boat":"",je=Ae.useRef(null),Ee=Ae.useRef(null),Ne=Ae.useRef({key:"",at:0,run:0,launched:!1}),Ve=(I=!1)=>{I||(ve.current&&ne(null),me.current?.navigation.trackAircraft()),Ne.current.launched=!0,Ne.current.at=ge.current,Ne.current.run++,we.current?.()},Be=Ae.useRef(!1);Ae.useEffect(()=>{V?.(K)},[K,V]);const[Ue,Mt]=Ae.useState({layer:"surface"}),Pt=K==="air"?"surface":K,[mt,Ao]=Ae.useState({heading:0,elevation:0,direction:"N",distance:0}),mo=Ae.useRef(mt),[_o,Po]=Ae.useState(""),ia=Ae.useRef(null),[Co,Wt]=Ae.useState(!1),[ao,lo]=Ae.useState({identity:"",disclosure:null}),[Do,_a]=Ae.useState({memberId:"",message:"",nonce:0}),[$a]=Ae.useState(()=>{const I=new Uint32Array(2);if(typeof globalThis.crypto?.getRandomValues=="function")globalThis.crypto.getRandomValues(I);else for(let De=0;De<I.length;De++)I[De]=Math.floor(Math.random()*2**32);return I}),tt=st("chart",_??$a[0],j),rt=st("sky",_??$a[1],j),St=Ae.useMemo(()=>ad(tt,rt),[tt,rt]),Ge=d3(),{fleet:U,airWing:xe,lowSignatureFleet:Le,lowSignatureAircraft:Oe}=h3({fleet:z,airWing:m,lowSignatureFleet:d,lowSignatureAircraft:S},D?0:500),Re=Ae.useMemo(()=>Af(U,xe,D?E:void 0),[U,xe,D,E]);Ae.useEffect(()=>{const I=ve.current;if(D&&K==="surface"&&I?.kind==="crew"&&Re.some(Pe=>I.id.startsWith(Pe.key+"/")))return;ve.current=null;const De=window.setTimeout(()=>{ve.current||re(null)},0);return()=>window.clearTimeout(De)},[Re,K,t,a,c,e,x,g,D]);const Ye=D?Re.find(I=>I.domain==="surface")?.type:void 0,lt=Ae.useMemo(()=>Ye?$f(Ye):[],[Ye]);Ae.useEffect(()=>{je.current=null},[Ye,K,E]);const jt=K==="subsurface"&&Re.some(I=>I.domain==="subsurface")?"submarine":Re.some(I=>I.domain==="surface")?"ship":null,uo=K==="subsurface",so=Ae.useMemo(()=>{const I=Re.filter(Pe=>Pe.domain!=="air"&&(!uo||Pe.domain==="subsurface")),De=uo?[]:Re.filter(Pe=>Pe.domain==="air");return q.jsxs(q.Fragment,{children:[I.map(Pe=>q.jsxs("i",{"data-unit-id":Pe.key,"data-side":W?Pe.ordinal:void 0,className:`fallback-ship fallback-${Pe.type} ship-${Pe.role}`,style:{left:`${50+Pe.position[0]*3.8}%`,top:`${61+Pe.position[2]*2.4}%`,transform:`translate(-50%, -50%) rotate(${-Pe.heading}rad) scale(${Pe.visualScale})`},children:[q.jsx("i",{className:"wake-port"}),q.jsx("i",{className:"wake-starboard"}),q.jsx("span",{className:"hull"}),q.jsx("span",{className:"deck"}),q.jsx("span",{className:"bridge"})]},Pe.key)),De.map(Pe=>q.jsx("i",{"data-unit-id":Pe.key,className:`fallback-aircraft ${Ic.includes(Pe.type)?"rotor":"wing"}`,style:{left:`${50+Pe.position[0]*3.8}%`,top:`${49-Pe.position[1]*3.6+Pe.position[2]*1.1}%`,transform:`translate(-50%, -50%) rotate(${-Pe.heading}rad) scale(${Pe.visualScale})`}},Pe.key))]})},[Re,uo,W]),Qt=Ae.useMemo(()=>Object.values(U).reduce((I,De)=>I+De,0),[U]),fo=Ae.useMemo(()=>Object.values(xe).reduce((I,De)=>I+De,0),[xe]),Fo=Ae.useMemo(()=>sd(St,c,a,l,u,N),[St,c,a,l,u,N]),{celestial:go,frame:{skyRotation:$o}}=Fo,Ht=a==="night"?"moon":"sun",vo=go[Ht],Wa=Ae.useMemo(()=>Xd({body:Ht,bodyAboveHorizon:vo.aboveHorizon,bodyAltitude:vo.altitude,moonIllumination:go.moon.illumination,time:a,clouds:s,precipitation:o,visibility:r,seaState:n}),[vo.aboveHorizon,vo.altitude,Ht,go.moon.illumination,s,o,n,a,r]),Qi=Ae.useMemo(()=>Kd({time:a,clouds:s,precipitation:o,visibility:r,aircraftCount:fo,vesselCount:Qt,lowSignatureAircraft:Oe,lowSignatureVessels:Le}),[a,s,o,r,fo,Qt,Oe,Le]),r0=Ae.useMemo(()=>Zd(tt,Fr.fieldStars),[tt]),c0=Ae.useMemo(()=>nd({seed:tt,skySeed:rt,skyRotation:$o,theme:C,placements:r0,visibleCount:Fr.fieldStars}),[r0,tt,rt,$o,C]),Vt=Ae.useMemo(()=>Qd({seed:st(x,M,t,c),seaState:n,storming:f,waveHeading:w,windHeading:y,windSpeed:v,currentHeading:k,currentSpeed:p}),[t,k,p,x,o,M,c,n,f,w,y,v]),Je=Ae.useMemo(()=>Jd({seed:st(x,M,c,"atmosphere"),climate:t,clouds:s,precipitation:o,seaState:n,visibility:r,storming:f,lightningCapable:h,windHeading:y,windSpeed:v}),[t,s,x,h,o,M,c,n,f,a,r,y,v]),Wo=Ae.useMemo(()=>e1({seed:st(x,M,c),climate:t,latitude:l,season:i,time:a,clouds:s,precipitation:o,storming:f}),[t,s,x,l,o,M,c,i,f,a]),To=Wo.visible&&K!=="stars"&&K!=="subsurface",Dn=Ae.useRef(null),zt=Ae.useMemo(()=>t1(t,M,x,g,i,a),[t,M,x,g,i,a]),rs=Ae.useMemo(()=>Qc(zt),[zt]),l0=zt.key==="reef-shelf"||zt.key==="pelagic-deep",Ji=Ae.useRef(null),er=I=>{const De=Ji.current?.(I);De&&ne(De)},wa=Ae.useMemo(()=>jp({seed:st(x,g,"wildlife"),regionId:g,climate:t,season:i,time:a,clouds:s,precipitation:o,storming:f,windSpeed:v,seaState:n,visibility:r}),[t,s,x,o,g,n,i,f,a,r,v]),Nt=Ae.useMemo(()=>e0(wa,Pt),[Pt,wa]),sh=Ae.useMemo(()=>Ip(wa,K),[K,wa]),Ba=Ae.useMemo(()=>Rg(Nt,Pt==="subsurface"?zt:void 0),[Nt,zt,Pt]),Fn=Ae.useMemo(()=>Lg(Ba,pe),[Ba,pe]),Tn=zt.schoolCount/(zt.schoolSize??10),Rn=H?.kind==="wildlife"&&!H.choice.group?Ba.find(I=>I.group&&I.groupId===H.choice.groupId):void 0,u0=I=>{const De=Re.find(Dt=>Dt.domain==="surface");if(!I||!De)return ne(null);const Pe=I==="boat",ft=lt.find(Dt=>Dt.id===I);if(!Pe&&!ft)return ne(null);Pe&&(je.current=ge.current);const ra=De.key+(Pe?"/boat":"/watch/"+I);ne({kind:Pe?"boat":"crew",key:"inspect/"+ra,id:ra,aboard:!1,role:ft?.role??null,label:ft?.title??ic(De.type)})},tr=I=>{const De=Ba.find(Pe=>Pe.index===I);ne(De?{kind:"wildlife",key:"inspect/wildlife/"+I,choice:De}:null)},f0=I=>{oe.current(I.id),_a(De=>({memberId:I.id,message:Gl(I),nonce:De.nonce+1}))},nh=()=>{if(!Nt.length)return;const I=Nt.findIndex(De=>De.id===Do.memberId);f0(Nt[(I+1)%Nt.length])},h0=F?.length?F:f3,{air:d0,surface:p0,subsurface:m0}=A,xa=Ae.useMemo(()=>Bd(st(x,M,t,"unknown-contacts"),{air:d0,surface:p0,subsurface:m0},h0),[d0,t,h0,x,M,m0,p0]),or=Ae.useMemo(()=>Al(K),[K]),Ln=Ae.useMemo(()=>Ti(xa,K),[xa,K]),g0=Ae.useMemo(()=>Fu(or,Ln.length),[or,Ln.length]),En=Ae.useRef(null),cs=Ae.useMemo(()=>({starfieldSeed:tt,season:i,currentSpeed:p,windHeading:y,windSpeed:v,seaState:n,extreme:e,live:!!W,painting:O,skyRenderer:$,skySeed:rt,trials:D,storming:f,climate:t,time:a,region:M,regionId:g,displayedFleet:U,displayedAirWing:xe,formationPlan:Re,exerciseId:x,result:b,theme:C,observation:Fo,celestial:go,subsurfaceOptics:Wa,reducedMotion:Ge,contactPlan:xa,lifeProfile:zt,wildlifePlan:wa,wavePlan:Vt,auroraPlan:Wo,atmospherePlan:Je,completeStarfieldPlan:c0,aircraftCount:fo,sight:{time:a,clouds:s,precipitation:o,visibility:r,seaState:n,maximumVisible:Qi.starCount,subsurfaceOptics:Wa}}),[tt,i,p,y,v,n,e,W,O,$,rt,D,f,t,a,M,g,U,xe,Re,x,b,C,Fo,go,Wa,Ge,xa,zt,wa,Vt,Wo,Je,c0,fo,s,o,r,Qi.starCount]),ar=Ae.useMemo(()=>qf(cs,Pt),[cs,Pt]),{celestialProminence:ho,celestialReflectionVisible:v0,starfieldPlan:Ct,activeBodyBrightness:ih}=ar,y0=Ae.useMemo(()=>Me?[]:p3(Ct.stars),[Me,Ct.stars]),rh=Ae.useMemo(()=>y0.map((I,De)=>{const Pe=m3(I),ft=I.population==="nebula"?.66+I.scale*1.55:.72+I.scale*1.15;return q.jsx("i",{className:`${I.population} ${I.depth} ${I.motion} ${I.prominence}`,style:{left:`${Pe.left}%`,top:`${Pe.top}%`,transform:`scale(${ft}) rotate(${I.rotation}rad)`,animationDelay:`${-Ru(De)*4.8}s`,animationDuration:`${2.4+Ru(De+97)*3.1}s`}},`${I.nebulaId??"field"}-${De}`)}),[y0]),ch=Ae.useMemo(()=>id(Ct),[Ct]),Gs=`${x}:${c}:${a}:${K}:${R?"current":"planning"}`,Bo=ao.identity===Gs?ao.disclosure:null,ls=(I,De)=>{lo(Pe=>De?{identity:Gs,disclosure:I}:Pe.identity===Gs&&Pe.disclosure===I?{identity:Gs,disclosure:null}:Pe)},sr=()=>{Wt(!1),lo({identity:Gs,disclosure:null})},Hs=Ae.useCallback((I,De=!0)=>{Q.current?.(le.current,I,De),I==="air"&&le.current!=="air"&&!Ne.current.launched&&(Ne.current.launched=!0,Ne.current.at=ge.current,Ne.current.run++),le.current=I,(I==="air"||I==="surface")&&fe.current?.(I),J(I);const Pe=Ti(xa,I).length;Po(`View layer changed to ${I}. ${Fu(Al(I),Pe)}`)},[xa]),Na=Ae.useCallback(I=>{if(ve.current=null,re(null),Be.current=!1,Wt(!1),lo({identity:"",disclosure:null}),G.current?.focus({preventScroll:!0}),I===le.current){me.current?.navigation.recenter();return}const De=va(le.current)&&va(I);Hs(I,!1),(!De||!me.current?.navigation.switchAboveWater(I))&&Mt({layer:I})},[Hs,Wt,lo,Mt,re]);Ae.useEffect(()=>{const I=G.current,De=se.current;if(!I||!De||!ke.current)return;const Pe=ye.current?.exerciseId===x?ye.current.state:void 0,ft=Pe&&ye.current?.plan===Re&&ye.current.reduced===Ge?Pe:km(Pe,Re,ge.current,Ge);if(D){const It=Re.map(yo=>yo.key).join("|");Ne.current.key!==It&&(Ne.current.key=It,Ne.current.launched=le.current==="air",Ne.current.at=ge.current,Ne.current.run++)}ye.current={exerciseId:x,state:ft,plan:Re,reduced:Ge};const ra=Wg(I.clientWidth,I.clientHeight);D&&va(le.current)&&(ra.near=.025);const Dt=Og({container:I,framingArea:ke.current,fallback:De,camera:ra,activeCanvas:I.dataset.webgl==="ready"?ee.current?.domElement:void 0,trials:D,skyTarget:vo,live:W,layer:Ue.layer,zoomLayer:le.current,motion:ft,memory:de.current,reduced:Ge,leaveSubject:()=>ne(null),onZoomLayer:Hs,onLayerStep:It=>Na(Cl(le.current,It)),onInterrupt:()=>We.current?.interrupt(ge.current),transferring:()=>!!We.current?.active,elapsed:()=>ge.current,onStillFrame:()=>we.current?.(),onKey:Po,onTelemetry:It=>{const yo=mo.current;yo.heading===It.heading&&yo.elevation===It.elevation&&yo.distance===It.distance||(mo.current=It,Ao(It))}});return me.current={camera:ra,navigation:Dt},D&&Be.current&&le.current==="stars"&&Dt.findBody(),()=>{Dt.dispose(),me.current=null}},[ne,D,W,x,vo,wa,Re,Ge,Ue,Na,Hs]),Ae.useEffect(()=>{me.current?.navigation.refreshFallback()},[K]),Ae.useEffect(()=>{if(!me.current||!ye.current||!G.current||!se.current||!go||!vo)return;const I=G.current,De=se.current,{camera:Pe,navigation:ft}=me.current,ra=ye.current.state,Dt=Pt;let It=null,yo=()=>{};if(te.current)return;let Xe=ee.current;if(!Xe){const Se=document.createElement("canvas"),He=Se.getContext("webgl2",{antialias:!0,alpha:!0,stencil:!0});if(!He){te.current=!0,Et(I,"webgl","unavailable");return}try{Xe=new _d({canvas:Se,context:He,antialias:!0,alpha:!1})}catch{te.current=!0,Et(I,"webgl","unavailable");return}Xe.shadowMap.enabled=!1,Xe.outputColorSpace=Kc,Xe.domElement.setAttribute("aria-hidden","true"),Xe.domElement.tabIndex=-1;const{trackLostContext:et,trackRestoredContext:pt}=g3(I,B);Xe.domElement.addEventListener("webglcontextlost",et),Xe.domElement.addEventListener("webglcontextrestored",pt),ue.current=et,ae.current=pt,I.appendChild(Xe.domElement),ee.current=Xe}const b0=Xe.getSize(new At),Jt=We.current??=new $g,ir=L.current??=new c3,ba=En.current??=new Ag,M0=Te.current!==null&&Te.current!==Dt;let No=Xe.getContext().isContextLost();(!M0||Ge||No||!ba.current(cs))&&Jt.cancel();const k0=Jt.active&&ba.select(cs,Dt,Xe,Pe,ir);if(k0){const Se=Xe;ft.connect(Se.domElement);let He=0,et=0,pt=!1;const qt=()=>{pt||(pt=!0,kt.stop(),_e(Ro=>Ro+1))},nt=()=>{ba.contextLost(),Jt.cancel(),Fe(!1),qt()},kt=Du(Ro=>{if(Se.getContext().isContextLost())return nt();et+=Math.min(1/20,Math.max(0,Ro-He)/1e3),He=Ro,Jt.approach(Se,le.current,ge.current,et),k0()&&qt()}),Yo=()=>{pt||document.hidden||Y.current?kt.stop():(He=performance.now(),kt.start())};return Q.current=(Ro,Qn,gs)=>{!Jt.active||document.hidden||Y.current||pt||Jt.capture(Se,Ro,Qn,gs,ge.current,()=>{Jt.approach(Se,Ro,ge.current,et)})},ie.current=Yo,document.addEventListener("visibilitychange",Yo),Se.domElement.addEventListener("webglcontextlost",nt),Yo(),()=>{kt.stop(),ie.current=null,Q.current=null,document.removeEventListener("visibilitychange",Yo),Se.domElement.removeEventListener("webglcontextlost",nt)}}Te.current=Dt;const rr=Si(I,Dt),S0=Xe.getPixelRatio()!==rr||b0.x!==I.clientWidth||b0.y!==I.clientHeight;let In=I.clientWidth,_n=I.clientHeight,$n=S0&&Jt.active;S0&&!$n&&uc(Xe,I.clientWidth,I.clientHeight,rr);const Wn=Hf(()=>new Hg(Xe),2500);let cr,z0=()=>{},A0=()=>{};const lr=()=>{En.current?.contextLost(),Jt.cancel(),Wn.dispose(),cr=void 0,It=null,No=!0,Fe(!1),z0(),ft.connect(De),Et(I,"webgl","unavailable"),delete I.dataset.renderedLayer,delete I.dataset.renderedTheme},P0=Se=>{Se.preventDefault(),lr()},C0=()=>{No=!1,ft.connect(Xe.domElement),Et(I,"webgl","initializing"),A0()};Xe.domElement.addEventListener("webglcontextlost",P0),Xe.domElement.addEventListener("webglcontextrestored",C0),(No||!M0||I.dataset.webgl!=="ready")&&Et(I,"webgl",No?"unavailable":"initializing"),ft.connect(No?De:Xe.domElement);const Xs=ba.activate(cs,Dt,ir,ar),{skyCanopy:us,setAboveWaterView:D0,water:ur,waterGeometry:F0,crestClock:ph,foamMesh:fr,auroraEngine:mh,underseaSilt:hr,seaCreatures:Bn,seabed:qo,wildlife:dr,ships:Oo,aircraft:Ma,atmosphere:T0,starfield:qa,sunLight:ca,sunAirDirection:pr,sunDirection:gh,moonDirection:vh,sunDisk:Nn,moonDisk:qn,scene:Uo,shadows:fs,surge:Ks,oceanEvent:yh,dreamSubjects:mr,formationSubjects:On,formationEffects:wh,surfaceHeight:xh,boats:Un,weather:bh,watch:Zs,wakes:R0,moveOcean:L0}=Xs;Xs.refresh.paint=()=>yo(),Xe.shadowMap.enabled=fs,fs&&(Xe.shadowMap.type=$d);let Oa=0;if(qo&&(Ji.current=Se=>qo.choice(Se?qo.specimen(Se):-1),I.dataset.seafloorResidents=String(qo.count)),Bn.length){const Se=[x,g,E,...Re.map(He=>He.key)].join("/");Dn.current?.key!==Se&&(Dn.current={key:Se,...ft.openingSightline()}),Yp(Bn,Dn.current.eye,Dn.current.target)}fe.current=D0,(le.current==="surface"||le.current==="air")&&D0(le.current);const E0=Se=>{const{reason:He,id:et}=Se.detail;He==="playing"&&Zs.whistle(ge.current,et==="doubt")};D&&window.addEventListener("sea-whistle-state",E0),Et(I,"watchWeather",bh),Dr(qa,rr,window.devicePixelRatio);const gr=Eg(dr,Bn),Qs=new Z;let Vo=0;const Vn=ur.material.userData.seaWindow;let j0=fs?ca.shadow.camera.right:0;const vr=new Map,Mh=new Map(Oo.map(Se=>[Se.userData.formationUnit.key,Se])),kh=Ee.current?.exerciseId===x?Ee.current.plan:void 0,yr=jg(Re,D?0:ge.current,D?void 0:kh,!D&&Ge);D||(Ee.current={exerciseId:x,plan:yr});const Ua=Ma.map(Se=>{const He=Se.userData.formationUnit,et=yr.get(He.key),pt=Ii(ra.get(He.key));return{unit:He,entry:et,ship:et&&Mh.get(et.launch.hostKey),profile:qs(He.type),sample:pt}});Et(I,"watchkeepers",String(Zs.count)),Et(I,"embarked",String(yr.size)),Et(I,"flightHost",Ua[0]?.entry?.launch.hostKey??"");const I0=ce.current,wo=I0??new i3(Xe,[]);ce.current=wo,I0||(X.current=B.current);const _0=()=>{X.current!==B.current&&(wo.handleContextRestored(),X.current=B.current)};_0(),wo.setSubjects(mr);const hs=new Mu,Yn=new Mu,Sh=(Se,He,et,pt)=>Yn.consider(Se,He,et,pt),ka={id:-1,x:0,y:0},zh=[...Zs.subjects,...Un.subjects].map(Se=>({member:Se,target:{kind:Se.role?"crew":"boat",key:"inspect/"+Se.id,id:Se.id,label:Se.title??(Se.role?s0[Se.role]:ic(Se.unit.type)),role:Se.role,aboard:Se.aboard}})),Ah=Ba.map(Se=>({kind:"wildlife",key:"inspect/wildlife/"+Se.index,choice:Se})),Ph=Ua.map(({unit:Se},He)=>({kind:"aircraft",key:"inspect/"+Se.key,index:He,label:(Ic.includes(Se.type)?"Rotorcraft ":"Fixed-wing ")+(Se.ordinal+1)})),wr=new Z,$0=Ua.map(({unit:Se})=>Se.type.includes("uncrewed")?.78:1),W0=Se=>{const He=Xe.domElement.getBoundingClientRect();if(!He.width||!He.height)return null;hs.begin(Pe,Se.clientX-He.left,Se.clientY-He.top,He.width,He.height,Se.pointerType!=="mouse");for(const{member:et,target:pt}of zh)et.visible&&hs.consider(pt,et.point,et.height*(et.role?.62:.5));for(const et of Ah){const pt=gr.sample(et.choice.index);pt?.animal.visible&&hs.consider(et,pt.point,pt.radius,pt.group)}for(let et=0;et<Ma.length;et++){const pt=Ma[et];if(!pt.visible)continue;const qt=$0[et]*pt.scale.x;wr.copy(pt.position),wr.y+=.074*qt,hs.consider(Ph[et],wr,.78*qt)}return!hs.hit&&qo&&(Yn.begin(Pe,Se.clientX-He.left,Se.clientY-He.top,He.width,He.height,Se.pointerType!=="mouse"),qo.pick(Sh),Yn.hit!==null)?qo.choice(Yn.hit):hs.hit},B0=Se=>{o1(Se,ge.current);const He={kind:Se.userData.kind,medium:Se.userData.medium,restingPose:!!Se.userData.restingPose};_a(et=>({memberId:String(Se.userData.memberId),message:Gl(He),nonce:et.nonce+1})),I.dataset.wildlifeLastReaction=String(Se.userData.kind),yo()};oe.current=Se=>{const He=dr.find(et=>et.userData.memberId===Se);He&&B0(He)};let N0=-1/0;const Js=()=>{ka.id=-1},q0=Se=>{if(Se.button!==0||!Se.isPrimary)return Js();ka.id=Se.pointerId,ka.x=Se.clientX,ka.y=Se.clientY},O0=Se=>Math.hypot(Se.clientX-ka.x,Se.clientY-ka.y)>7,U0=Se=>{if(Se.pointerId!==ka.id||(Js(),O0(Se)))return;const He=W0(Se);if(He){if(Se.preventDefault(),He.kind==="wildlife"&&!He.choice.group){const et=gr.sample(He.choice.index);et&&B0(et.animal)}ne(He)}},V0=Se=>{Se.pointerId===ka.id&&O0(Se)&&Js(),!(Se.buttons||Se.pointerType!=="mouse"||Se.timeStamp-N0<32)&&(N0=Se.timeStamp,Xe.domElement.style.cursor=W0(Se)?"pointer":"grab")};Xe.domElement.addEventListener("pointerdown",q0),Xe.domElement.addEventListener("pointercancel",Js),Xe.domElement.addEventListener("pointerup",U0),Xe.domElement.addEventListener("pointermove",V0);let Y0=-1/0;const G0=new vt,ds=Vt.components[0],Ch=new ga().setFromEuler(new Ui(-Math.PI/2,0,Math.atan2(ds.directionY,ds.directionX)+Math.PI/2)),H0=new Z,X0=new Z,K0=new Z,Dh=Qm(Vt);let xr=0;const Z0=new vt,en=new Z,Gn=new Map,ps=new Z;let Q0=0,tn=1/0;const br=Pg(Uo,On),J0=Oo.map(Se=>{const He=Se.userData.formationUnit,et=ra.get(He.key),pt=Ii(et),qt=!W&&!et.target.drill&&!et.duration?pt(0,Ge):null;return{unit:He,sample:qt?()=>qt:pt}}),Fh=ds.angularSpeed/Math.max(.1,ds.frequency);Et(I,"formationUnits",String(On.length));let el=-1,tl=-1,Mr=-1,kr=NaN,ol="",al="",sl="";const nl=()=>wo.render(Uo,Pe,qa?.root),Hn=us&&us.material.userData.paintable&&!Ge?zg(Xe,us,Uo,Pe,nl,ft.forecastSky):null,il=()=>{Cg(Uo),tn<Vo*10?(xl(qa,Pe),Wn.acquire().render(Uo,Pe,tn,Vo*.46)):(Wn.idle(),xl(qa,Pe),Hn?Hn.draw(ft.orbitRadius,Jt.startsAtBottom):nl())},rl=()=>{Jt.active?Jt.blend(Xe,le.current,ge.current,il,(a==="day"||!mr.length)&&tn>=Vo*10):il()};Q.current=(Se,He,et)=>{Ge||Y.current||No||document.hidden||It===null||Jt.capture(Xe,Se,He,et,ge.current,()=>{const qt=(xa.contacts.length?Uo.getObjectsByProperty("name","disclosed-contact"):[]).filter(kt=>kt.visible);for(const kt of qt)kt.visible=!1;const nt=Pe.position.y;Pe.position.y=Q0;try{rl()}finally{Pe.position.y=nt;for(const kt of qt)kt.visible=!0}})};const Xn=Xe.getContext(),Sr=r3(Xn,Dt),Th=[Xn.DEPTH],cl=Se=>{if(Y.current){It=null;return}if(No){It=null;return}if(Xe.getContext().isContextLost()){lr();return}if(document.hidden||!I.clientWidth||!I.clientHeight){It=null;return}if(!ms&&!Sr.ready(Se)||(ft.beforeDisplayFrame(Se),le.current!==Dt&&!(Dt==="surface"&&le.current==="air")))return;if($n){$n=!1;const $e=Si(I,Dt);Dr(qa,$e,window.devicePixelRatio),In=I.clientWidth,_n=I.clientHeight,uc(Xe,In,_n,$e),Jt.push(1/120)}const He=It===null?1/60:Math.min(.25,Math.max(0,Se-It)/1e3);!Ge&&It!==null&&(ge.current+=He),It=Ge&&!W?null:Se;const et=W?qc(.34,He):0,pt=W?qc(.16,He):0,qt=Dt==="surface"&&le.current==="air"?"air":Dt,nt=ge.current,kt=Ge?0:nt;xr=Ge?9:nt-he.current,Xs.surgeClock.value=Oa=Zm(xr),yh?.(Ks?Oa:xr),br.begin();let Yo=0;for(let $e=0;$e<Oo.length;$e++){const Qe=Oo[$e],{unit:Yt}=J0[$e],Lt=J0[$e].sample(nt,Ge);if(W&&Zf(W.current.state,Yt,Lt)){const eo=Lt.position[2],vs=Qe.userData.liveZ??eo;Lt.position[2]=Qe.userData.liveZ=vs+(eo-vs)*et;const ys=Qe.userData.liveAngle??Lt.heading,bo=Lt.heading-ys;Lt.heading=Qe.userData.liveAngle=ys+pt*Math.atan2(Math.sin(bo),Math.cos(bo))}Gn.set(Yt.key,Lt),Lt.moving&&(Yo+=1),ku(Qe,Lt),Bl(Qe,Lt.motionStrength);const gt=Qe;if(gt.userData.baseY>=0&&ur.visible){const eo=Dh(gt.position.x,-gt.position.z,kt,Ks?Oa:void 0);gt.position.y=gt.userData.baseY*gt.scale.y+eo.height,Jm(gt.rotation,eo)}else gt.position.y=gt.userData.baseY+(Ge?0:Math.sin(nt*.72+$e)*.035);br.publish(gt);const xo=gt.userData.ring;xo&&(D||gt.userData.wake)?xo.visible=!1:xo&&xo.scale.setScalar(Ge?1:1+Math.sin(nt*1.5+$e)*.07)}Vo=0,vr.clear();const Ro=D&&!Ne.current.launched,Qn=Ro?0:Ge?1/0:nt-Ne.current.at;let gs="none";for(let $e=0;$e<Ma.length;$e++){const Qe=Ma[$e],{unit:Yt,entry:Lt,ship:gt,profile:xo}=Ua[$e];if(Qe.visible=!!gt&&!!Lt,!gt||!Lt)continue;const{launch:eo,at:vs,speed:ys}=Lt,bo=((D?Qn:nt)-vs)*ys;if(bo<0){Qe.visible=!1;continue}const Lh=bo+eo.start,Pr=Qe.userData.rotor,dl=Ua[$e].sample(nt,Ge,Pr&&!Ge?Math.sin(nt*.82+$e)*.035:0),ws=E2(eo,gt,dl,Lh,Gn.get(eo.hostKey),ys,dl);if(Qe.visible=!!ws,!ws)continue;$e||(gs=bo<1.45?"deck":bo<eo.duration?"launch":"flight");const pl=bo<3.3;if(Qe.userData.atDeck=pl,!Ro&&bo<4){const Eh=be.smoothstep(bo,0,.69)*(1-be.smoothstep(bo,3.3,4));vr.set(eo.hostKey,Eh)}Qe.userData.ring&&(Qe.userData.ring.visible=!D&&!pl),ws.moving&&Yo++,ku(Qe,ws),br.publish(Qe),Gn.set(Yt.key,ws),Bl(Qe,ws.motionStrength),Pr&&(Pr.rotation.y=Ge||Ro?0:Math.max(0,bo)/ys*8.5*xo.propulsorRate)}el!==Yo&&(el=Yo,Et(I,"formationMoving",String(Yo))),ol!==gs&&(ol=gs,Et(I,"departure",gs)),L0?.(kt,Oa);const on=D?je.current===null?null:nt-je.current:W?null:nt%48;Un.update(kt,on,Ge,!D);const zr=on===null?"stowed":Ge?"deployed":on<2.5?"lowering":on<13.5?"underway":on<16?"recovering":"stowed";al!==zr&&(al=zr,Et(I,"shipBoat",zr)),fs&&Oo.length===1&&(ca.target.position.copy(Oo[0].position),ca.position.copy(ca.target.position).addScaledVector(pr,60)),pg(wh,nt,Ge,Gn),t0(Bn,nt,Ge),a1(dr,Vt,nt,Ge,xh);const yt=ve.current;if(Vn&&(Vn.value=0),yt?.kind==="seafloor"&&qo){const $e=qo.track(yt.index,kt);$e&&ft.follow(yt.key,$e.point,$e.distance,$e.phi,$e.theta,nt)}else if(yt?.kind==="wildlife"){const $e=gr.sample(yt.choice.index);if($e){const{point:Qe,radius:Yt,heading:Lt,group:gt}=$e,xo=yt.choice.medium==="surface",eo=yt.choice.medium==="ice"&&yt.choice.kind==="penguin",vs=gt?eo?.82:1.06:xo?.97:eo?1.32:1.22;ft.follow(yt.key,Qe,Yt*(gt?3.72:3.92),vs,gt?.82:Lt+(eo?.54:.69),nt),Vn&&xo&&(Vn.value=1-be.smoothstep(Pe.position.distanceTo(Qe),Math.max(.52,Yt*5),Math.max(1.7,Yt*10))),!gt&&Dt!=="subsurface"&&!xo&&(Vo=Yt*2,Qs.copy(Qe))}}else if(yt?.kind==="crew"||yt?.kind==="boat"){const $e=yt.role?Zs.track(yt.id,kt):Un.track(yt.id);$e&&(yt.role&&(Vo=$e.height,Qs.copy($e.point)),ft.follow(yt.key,$e.point,$e.distance,yt.role?1.39:1.12,$e.yaw,nt))}else if(yt?.kind==="aircraft"){const $e=Ma[yt.index];if($e?.visible){const Qe=$0[yt.index]*$e.scale.x;ps.copy($e.position),ps.y+=.074*Qe,ft.follow(yt.key,ps,Qe*2.12,1.22,$e.rotation.y+.84,nt)}}else if(D&&E==="solo"&&qt==="air"&&ft.automaticFlight&&Ma[0]?.visible){const $e=Ma[0],Qe=be.smoothstep(Qn,2.8,6.9),Yt=Ua[0].entry?.launch.vertical&&Ua[0].entry.launch.deck[2]===0,Lt=be.lerp(Yt?1.46:1.68,2.83,Qe),gt=Yt?.5+.32*Qe:2.48-.3*Qe;ps.copy($e.position),ps.y+=.074,ft.follow("air-"+Ne.current.run,ps,Lt,1.245+.245*Qe,gt,nt)}qo?.update(Pe,kt,yt?.kind==="seafloor"?yt.index:-1);const fl=Pe.position.y;if(Ks&&qt==="surface"&&!yt){const $e=La(Pe.position.x,-Pe.position.z,Oa),Qe=Oo[0],Yt=Qe?La(Qe.position.x,-Qe.position.z,Oa):0;Pe.position.y=Math.max($e+.65,fl+.84*Yt+.16*$e)}if(Um(T0,Je,nt,Ge),Ap(mr,nt,Ge),Xs.seekLight(kt),us&&(us.position.copy(Pe.position),us.material.userData.skyClock.value=kt),Nn&&(Nn.userData.clock.value=kt),qn&&(qn.userData.clock.value=kt),Uo.fog instanceof Zu&&Dt!=="subsurface"){Pe.getWorldDirection(K0);const $e=Math.asin(Math.max(-1,Math.min(1,K0.y)))*180/Math.PI;Uo.fog.density=s1(Je,$e,Pe.position.y),kr!==Uo.fog.density&&(kr=Uo.fog.density,Et(I,"fogDensity",kr.toFixed(5)))}if(hr&&(hr.rotation.y=Ge?0:Math.sin(nt*.045)*.035,hr.position.x=Ge?0:Math.sin(nt*.08)*.12),ld(qa,nt,Ge,Pe.position),ur.visible&&L0){ph.value=kt;for(let $e=0;$e<R0.length;$e++)cp(R0[$e],F0);fs&&(Ge||nt-Y0>=.45)&&(e2(F0),Y0=nt)}if(fr){for(let $e=0;$e<Vt.foamPatches.length;$e++){const Qe=Vt.foamPatches[$e],Yt=kt*Fh+Qe.phaseOffset*.31,Lt=be.euclideanModulo(Qe.x+ds.directionX*Yt+42,84)-42,gt=be.euclideanModulo(Qe.y+ds.directionY*Yt+42,84)-42,xo=Zc(Vt,Lt,gt,kt)+.035;H0.set(Lt,xo+(Ks?La(Lt,gt,Oa):0),-gt),X0.set(Qe.scale*(1.3+Vt.whitecapFraction),Qe.scale*.42,1),G0.compose(H0,Ch,X0),fr.setMatrixAt($e,G0)}fr.instanceMatrix.needsUpdate=!0}gp(mh,nt,Ge),Nn&&Nn.position.copy(Pe.position).addScaledVector(gh,ho.distance),qn&&qn.position.copy(Pe.position).addScaledVector(vh,ho.distance),Pe.updateMatrixWorld(),Un.cull(Pe);const hl=T0.stormLight?.material,Ar=Je.stormLight;Zs.update(Pe,Xe.domElement.height,kt,vr,yt?.kind==="crew"?yt.id:null,hl instanceof bt?(hl.opacity-Ar.baseOpacity)/Math.max(.001,Ar.peakOpacity-Ar.baseOpacity):0,Ks);let Jn=0;Z0.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse);for(const $e of On)!$e.visible||!i0($e.userData.formationUnit,qt)||(en.copy($e.position).applyMatrix4(Z0),Math.abs(en.x)<=1&&Math.abs(en.y)<=1&&en.z>=-1&&en.z<=1&&(Jn+=1));tl!==Jn&&(tl=Jn,Et(I,"formationVisible",String(Jn))),tn=Vo?Pe.position.distanceTo(Qs):1/0;const an=tn<Vo*10;if(fs){const $e=an?Vo*5:Oo.length===1?3.1:15;if($e!==j0){j0=$e;const Qe=ca.shadow;Qe.bias=an?-4e-6:-7e-5,Qe.normalBias=an?Vo*.0035:Oo.length===1?.004:.012,Object.assign(Qe.camera,{left:-$e,right:$e,bottom:-$e,top:$e}),Qe.camera.updateProjectionMatrix(),!an&&Oo.length>1&&(ca.target.position.set(0,0,0),ca.position.copy(pr).multiplyScalar(60))}an&&(ca.target.position.copy(Qs),ca.position.copy(Qs).addScaledVector(pr,60))}if(Q0=Pe.position.y,rl(),Xn.invalidateFramebuffer(Xn.FRAMEBUFFER,Th),Pe.position.y=fl,Xe.getContext().isContextLost()){lr();return}ms||Sr.submit(wo.status==="sampled-radial-native-color"||wo.status==="partial-core-only-budget"||On.length>=64),sl!==wo.status&&(sl=wo.status,Et(I,"dreamGlowProfile",wo.status)),Mr!==wo.renderedSubjects&&(Mr=wo.renderedSubjects,Et(I,"dreamGlowSources",String(Mr))),cr!==qt&&(ba.presented(),cr=qt,Et(I,"renderedLayer",qt),Et(I,"renderedTheme",C),Et(I,"webgl","ready"),(D||W)&&Fe(!0))},Kn=Du(cl);z0=Kn.stop;const ms=Ge&&!W;ft.useRenderClock(!ms),ms&&(yo=()=>cl(0),we.current=yo);function Zn(){It=null,document.hidden||Y.current||No?Kn.stop():ms?yo():Kn.start(),document.hidden||Y.current||No||ms?ba.pause():ba.prepare(Xe,Pe,ir,Jt)}A0=()=>{Hn?.dispose(),_0(),Zn()};const ll=()=>Zn();document.addEventListener("visibilitychange",ll),ie.current=Zn,Zn();const Rh=()=>{if($n||!I.clientWidth||!I.clientHeight||In===I.clientWidth&&_n===I.clientHeight&&Xe.getPixelRatio()===Si(I,Dt))return;const Se=Si(I,Dt);Dr(qa,Se,window.devicePixelRatio),uc(Xe,I.clientWidth,I.clientHeight,Se),In=I.clientWidth,_n=I.clientHeight,yo()},ul=new ResizeObserver(Rh);return ul.observe(I),()=>{Kn.stop(),ft.useRenderClock(!1),Sr.clear(),ul.disconnect(),ie.current=null,we.current=null,Q.current=null,fe.current=null,Xe.domElement.removeEventListener("pointerdown",q0),Xe.domElement.removeEventListener("pointercancel",Js),Xe.domElement.removeEventListener("pointerup",U0),Xe.domElement.removeEventListener("pointermove",V0),Xe.domElement.removeEventListener("webglcontextlost",P0),Xe.domElement.removeEventListener("webglcontextrestored",C0),document.removeEventListener("visibilitychange",ll),Xe.domElement.style.removeProperty("cursor"),oe.current=()=>{},delete I.dataset.renderedLayer,delete I.dataset.renderedTheme,Ji.current=null,delete I.dataset.seafloorResidents,Xs.refresh.paint=null,Hn?.dispose(),Wn.dispose(),wo.clearSubjects(),delete I.dataset.dreamGlowProfile,delete I.dataset.dreamGlowSources,delete I.dataset.watchkeepers,delete I.dataset.watchWeather,D&&window.removeEventListener("sea-whistle-state",E0),delete I.dataset.embarked,delete I.dataset.flightHost,delete I.dataset.departure,delete I.dataset.shipBoat,delete I.dataset.formationUnits,delete I.dataset.formationMoving,delete I.dataset.formationVisible,ba.pause()}},[ne,cs,ar,v,Ba,e,W,E,D,t,a,g,U,xe,Re,x,C,Pt,Ue,go,vo,ho,Ge,xa,Vt,Wo,Je,Na,Hs,Ce]),Ae.useEffect(()=>()=>{const I=ee.current,De=G.current;if(En.current?.dispose(),En.current=null,ce.current?.dispose(),ce.current=null,We.current?.dispose(),We.current=null,L.current?.dispose(),L.current=null,I){const Pe=ue.current,ft=ae.current;Pe&&I.domElement.removeEventListener("webglcontextlost",Pe),ft&&I.domElement.removeEventListener("webglcontextrestored",ft),I.renderLists.dispose(),I.dispose(),I.forceContextLoss(),I.domElement.parentNode&&I.domElement.parentNode.removeChild(I.domElement)}ee.current=null,ue.current=null,ae.current=null,B.current=0,X.current=0,te.current=!1,De&&delete De.dataset.webgl},[]);const lh=I=>{I.key!=="PageUp"&&I.key!=="PageDown"||(I.preventDefault(),Na(Cl(K,I.key==="PageUp"?-1:1)))},uh=K==="subsurface"?Wa.activeBodyVisible?`${Ht==="sun"?"Sun":"Moon"} light is seen directly through the water surface—not as a reflection`:`${Ht==="sun"?"Sun":"Moon"} light does not pass the modeled water-and-weather sightline in this view`:vo.aboveHorizon?vo.aboveHorizon&&(K==="surface"||K==="air"||K==="sky")?`The ${Ht} is direct; the broken facets on the water are its reflection`:`The ${Ht} is a direct sky sightline, not a reflection`:`The ${Ht} is not visible because it is below the horizon`,fh=gc(a,Je.fog.horizonDensity),w0=be.degToRad(go.sun.azimuth-mt.heading),nr=Iu(a,K,Ct.counts.nebula,Je.fog.horizonDensity,Je.clouds.regime),x0=Eu(C,a,Je.fog.horizonDensity),hh=K==="stars"?x0.transmission:C==="light"?.21:.06,dh=_u(K,To)*x0.exposure,jn=K!=="subsurface"?Sn(zn[C][a],C,a,Je.fog.horizonDensity).map(I=>`#${I.toString(16).padStart(6,"0")}`):null;return q.jsxs("div",{"data-sea-event":e??void 0,className:`battlefield-canvas layer-${K}`,"data-hud-open":Bo??"none","data-plot-menu":Co?"open":"closed",onKeyDownCapture:I=>{I.key==="Escape"&&Co&&ia.current?.offsetParent&&(I.stopPropagation(),sr(),ia.current.focus())},"data-focused-subject":H?.key,"data-starfield-seed":Ct.seed,"data-starfield-stars":Ct.stars.length,"data-starfield-near":Ct.counts.near,"data-starfield-far":Ct.counts.far,"data-starfield-still":Ct.counts.still,"data-starfield-swirling":Ct.counts.swirling,"data-starfield-field-stars":Ct.counts.field,"data-starfield-nebula-stars":Ct.counts.nebula,"data-sky-seed":rt,"data-system-id":tt+"-"+rt,"data-primary-radius":St.plan.primary.radius,"data-system-planets":1+St.plan.siblings.length,"data-system-moons":2+St.plan.moons.length,"data-sky-rotation":Ct.skyRotation?.elements.join(","),"data-sky-painting":O,"data-sky-renderer":$,"data-trial-drill":D?E:void 0,"data-starfield-nebulae":Ct.nebulae.length,"data-starfield-meshes":Ct.stars.length>0?Fr.maxMeshes:0,"data-starfield-occlusion":"scene-depth","data-starfield-appearance":Ct.appearance,"data-starfield-animation":Ge?"still":"alive-bounded-wander","data-sky-canopy":K==="subsurface"?"subsurface":"faceted-pastel-gradient","data-sky-twilight-warmth":K==="subsurface"?"0":gc(a,Je.fog.horizonDensity).toFixed(3),"data-time":a,"data-dream-emission":a==="day"?"off":Ge?"still":"breathing","data-dream-emission-halo":a==="day"?"none":"shape-derived-radial-convolution","data-dream-emission-fallback":"core-only-reduced-profile","data-dream-emission-occlusion":"scene-depth-fog-waves","data-dream-emission-max-halo-meshes":zi.maxHaloMeshes,"data-dream-emission-halo-meshes":0,"data-weather-tier":Je.precipitation.tier,"data-fog-class":Je.fog.classification,"data-fog-banks":Je.fog.banks.length,"data-fog-density":Je.fog.horizonDensity.toFixed(5),"data-cloud-regime":Je.clouds.regime,"data-cloud-masses":Je.clouds.masses.length,"data-cloud-lobes":Je.clouds.lobeCount,"data-cloud-geometry":Je.clouds.masses.length?"cohesive-faceted-shells":"none","data-cloud-motion":Je.clouds.masses.length?Ge?"still":"bounded-drifting-breathing-morphing":"none","data-precipitation-presentation":Je.precipitation.presentation,"data-precipitation-source":"cloud-bases","data-precipitation-cells":Je.precipitation.cells.length,"data-precipitation-particle-size":Je.precipitation.particleSize.toFixed(2),"data-precipitation-fall-speed":Je.precipitation.fallSpeed.toFixed(2),"data-precipitation-streak-length":Je.precipitation.streakLength.toFixed(2),"data-precipitation-rendered":o!=="none"&&Rs(K)?o:"none","data-precipitation-particles":Rs(K)?Je.precipitation.particleCount:0,"data-rain-curtains":Rs(K)?Je.precipitation.curtainCount:0,"data-storm-light":Je.stormLight.visible?"localized-non-flashing":"none","data-subsurface-aperture":Wa.surfaceApertureOpen?"open":"closed","data-celestial-visible":ho.renderInScene?"true":"false","data-celestial-appearance":ho.renderInScene?ho.appearance:"not visible","data-celestial-reflection":v0?Ht:"none","data-moon-phase-geometry":Ht==="moon"?"illuminated-facets-only":"not-active","data-moon-dark-side":Ht==="moon"?"transparent":"not-active","data-wave-components":Vt.components.length,"data-wave-foam-patches":Vt.foamPatches.length,"data-wave-heading":Math.round(Vt.travelHeading),"data-wave-peak-to-trough":Vt.peakToTrough,"data-aurora":To?Wo.hemisphere:"none","data-aurora-bands":To?Wo.bands.length:0,"data-aurora-geometry":To?"domain-warp-spline-multiveils":"none","data-aurora-engine":To?"fastnoise-lite-domain-warp-mit-adaptation":"none","data-aurora-motion":To?Ge?"still":"snaking-wavering-breathing":"none","data-aurora-darkness":Wo.darknessMultiplier.toFixed(2),"data-render-scheduling":Ge?"event-driven":"animated","data-contact-domain":or??"none","data-visible-unknown-contacts":Ln.length,"data-habitat":Pt==="subsurface"?zt.key:void 0,"data-seafloor":Pt==="subsurface"?rs.habitat.name:void 0,"data-fish-species":Pt==="subsurface"?zt.fishLabel:void 0,"data-fish-schools":Pt==="subsurface"?Tn:void 0,"data-fish-individuals":Pt==="subsurface"?zt.schoolCount+zt.solitaryCount:void 0,"data-wildlife-groups":new Set(Nt.map(I=>I.groupId)).size,"data-wildlife-individuals":Nt.length,"data-wildlife-proximity":wa.proximityToLand,"data-wildlife-status":"environmental-nontactical","data-wildlife-engine":Nt.length?"articulated-low-poly-wildlife":"none","data-wildlife-motion":Nt.length?Ge?"active-pose-frozen":"bounded-route-active":"none","data-wildlife-route":Nt.length?"coordinated-ecological-groups":"none","data-wildlife-resting-penguins":Nt.filter(I=>I.kind==="penguin"&&I.restingPose).length,"data-wildlife-interaction":Nt.length?"click-or-keyboard-greeting":"none","data-wildlife-last-reaction":Do.memberId||"none",ref:G,role:"group",tabIndex:0,"aria-label":"Interactive three-dimensional tactical plot","aria-describedby":`battlefield-state-note sky-model-note environment-visual-note weather-visual-note contact-visual-note wave-visual-note${Nt.length?" wildlife-visual-note":""}${Ct.stars.length>0||Ct.nebulae.length>0?" starfield-visual-note":""}${To?" aurora-visual-note":""}${K==="subsurface"?" subsurface-optics-note":""}`,"aria-keyshortcuts":`ArrowLeft ArrowRight ArrowUp ArrowDown + - PageUp PageDown${jt?" F":""}`,onKeyDown:lh,children:[q.jsx("div",{ref:ke,className:"plot-framing-area","aria-hidden":"true",style:{position:"absolute",left:"var(--battlefield-safe-left, 0px)",right:"var(--battlefield-safe-right, 0px)",height:0,pointerEvents:"none"}}),q.jsx("div",{ref:se,className:"fallback-scene","aria-hidden":"true",children:q.jsxs("div",{className:"fallback-layers",children:[jn&&q.jsx("div",{className:"fallback-warm-sky",style:{background:`radial-gradient(ellipse at ${50+85*Math.sin(w0)}% 95%, rgba(255,195,138,${fh*(.14+.18*Math.max(0,Math.cos(w0)))}), transparent 56%), linear-gradient(180deg, ${jn[0]}, ${jn[1]} 64%, ${jn[2]})`}}),q.jsxs("div",{className:"fallback-stars",style:{opacity:$u(K,a)},children:[!Me&&nr>0&&q.jsx("div",{className:"fallback-night-wash",style:{opacity:nr*(1-hh),filter:`brightness(${dh**(1/2.2)})`},children:q.jsx("div",{style:{backgroundImage:u3,transform:cd(mt.heading,mt.elevation)}})}),rh]}),Ht==="sun"&&ho.renderInScene&&K!=="subsurface"&&q.jsx("div",{className:"fallback-sun","data-tangent":Cf(ho)*ho.haloRadius/ho.distance,style:{opacity:K==="stars"?1:Math.exp(-((ho.distance*Je.fog.horizonDensity)**2))},children:q.jsx("i",{style:{width:`${100*ho.bodyRadius/ho.haloRadius}%`}})}),To&&q.jsx("div",{className:"fallback-aurora",style:{mixBlendMode:"normal"},children:Wo.bands.map((I,De)=>q.jsx("i",{style:{left:`${Math.max(-105,Math.min(78,-23+I.x*.94))}%`,top:`${Math.max(-22,37-I.height*(K==="surface"?.81:.78))}%`,width:`${Math.max(128,I.width*1.63)}%`,minWidth:0,height:`${Math.max(23,I.verticalSpan*4.6)}%`,WebkitMaskImage:"linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",maskImage:"linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",WebkitMaskComposite:"source-in",maskComposite:"intersect","--aurora-color":`#${I.color.toString(16).padStart(6,"0")}`,"--aurora-accent":`#${I.accentColor.toString(16).padStart(6,"0")}`,"--aurora-lower-edge":`#${I.lowerEdgeColor.toString(16).padStart(6,"0")}`,"--aurora-opacity":Math.min(.94,I.opacity*1.85)*of(I.layer),"--aurora-duration":`${Math.round(I.primaryPeriod)}s`,"--aurora-phase":`${-I.phase*3}s`,"--aurora-depth":`${(De-(Wo.bands.length-1)/2)*24}px`,"--aurora-tilt":`${I.tilt}rad`},children:q.jsx("canvas",{ref:l3,"data-phase":I.phase,"data-color":`#${I.color.toString(16).padStart(6,"0")}`,"data-accent":`#${I.accentColor.toString(16).padStart(6,"0")}`,"data-lower":`#${I.lowerEdgeColor.toString(16).padStart(6,"0")}`},I.phase)},De))}),q.jsx("div",{className:`fallback-clouds ${Je.clouds.regime}`,children:Je.clouds.masses.map((I,De)=>q.jsx("i",{style:{left:`${Math.max(-18,Math.min(92,46+I.x*1.75))}%`,top:`${Math.max(1,38-I.y*2.35)}%`,width:`${Math.max(11,I.scaleX*2.5)}%`,height:`${Math.max(5,I.scaleY*4.25)}%`,opacity:I.opacity,"--cloud-duration":`${Math.round(30+1/I.breathSpeed)}s`,"--cloud-drift-x":`${(Je.clouds.driftX>=0?1:-1)*(5+I.driftScale*3)}%`,"--cloud-phase":`${-I.phase*4}s`}},De))}),q.jsx("div",{className:`fallback-fog ${Je.fog.classification}`,children:Je.fog.banks.map((I,De)=>q.jsx("i",{style:{left:`${Math.max(-15,Math.min(95,50+I.x*1.8))}%`,top:`${46+De*6}%`,width:`${Math.max(24,I.scaleX*4)}%`,opacity:I.opacity,animationDelay:`${-I.phase*2}s`}},De))}),q.jsx("div",{className:"fallback-horizon"}),v0&&q.jsxs("div",{className:`fallback-celestial-reflection ${Ht}`,style:{opacity:Math.sqrt(ih)},children:[q.jsx("i",{}),q.jsx("i",{}),q.jsx("i",{}),q.jsx("i",{}),q.jsx("i",{})]}),q.jsx("div",{className:`fallback-waves ${f?"storm":o}`,style:{"--wave-duration":`${Math.max(2.8,8/Vt.components[0].angularSpeed)}s`}}),f&&h&&q.jsx("i",{className:"fallback-lightning"}),q.jsx("div",{className:"fallback-grid",style:{transform:`rotateX(64deg) rotateZ(${-mt.heading}deg)`}}),t!=="ocean"&&(K==="air"||K==="surface")&&Array.from({length:9},(I,De)=>q.jsx("i",{className:`ice-floe ice-${De+1}`},De)),so,q.jsx("div",{className:"fallback-sea-life",children:Pt==="subsurface"&&Array.from({length:zt.solitaryCount+Tn},(I,De)=>q.jsx("i",{className:De<zt.solitaryCount?"solitary":"schooling",style:{left:`${12+De*23%76}%`,top:`${24+De*17%57}%`,animationDelay:`${-(De%9)*.7}s`}},De))}),q.jsxs("div",{className:"fallback-wildlife",children:[Nt.map((I,De)=>I.medium==="ice"&&q.jsx("b",{className:"wildlife-support",style:{left:`${Math.max(4,Math.min(94,50+I.x*2.1))}%`,top:`${59+De*7%20}%`,transform:`translate(-24px, ${I.kind==="seal"?5:10}px)`}},`support-${I.id}`)),Nt.map((I,De)=>q.jsx("i",{className:`wildlife-creature wildlife-${I.kind} wildlife-${I.medium}${I.restingPose?" wildlife-resting":""}${Do.memberId===I.id?" reacting":""}`,onClick:()=>f0(I),style:{left:`${Math.max(4,Math.min(94,50+I.x*2.1))}%`,top:`${I.medium==="air"?Math.max(8,Math.min(52,55-I.y*3.8)):I.medium==="subsurface"?Math.max(38,Math.min(88,48+I.depth*8)):59+De*7%20}%`,"--wildlife-scale":Math.max(.46,Math.min(.66,.42+I.scale*.45)).toFixed(2),"--wildlife-duration":`${Math.round(10+1/I.speed)}s`,"--wildlife-delay":`${(-I.phase*2).toFixed(1)}s`}},`${I.groupId}-${I.id}-${Do.memberId===I.id?Do.nonce:0}`))]}),Ln.map((I,De)=>q.jsx("i",{className:`fallback-contact contact-${I.domain}`,style:{left:`${Math.max(5,Math.min(94,50+I.x*2.9))}%`,top:`${I.domain==="air"?18+De*13%24:I.domain==="surface"?42+De*17%31:52+De*19%30}%`,transform:`scale(${I.scale}) rotate(${I.heading}rad)`}},`${I.domain}-${De}`)),o!=="none"&&Rs(K)&&q.jsx("div",{className:`fallback-weather ${o} weather-tier-${Je.precipitation.tier} ${Je.precipitation.presentation}`,children:Je.precipitation.cells.map((I,De)=>q.jsx("i",{style:{left:`${Math.max(-8,Math.min(94,46+I.x*1.75-I.spreadX*1.35))}%`,top:`${Math.max(8,Math.min(46,47-I.cloudBaseY*2.35))}%`,width:`${Math.max(13,I.spreadX*2.7)}%`,"--weather-flake-size":`${Math.max(2.6,Je.precipitation.particleSize*.72).toFixed(1)}px`,"--weather-density":`${Math.max(6,29-Je.precipitation.tier*4.2).toFixed(1)}px`,"--weather-phase":`${-(De*.47+I.driftScale).toFixed(2)}s`}},De))})]})}),H&&!(D&&K==="surface"&&Ye&&ze)&&q.jsxs("div",{className:"subject-controls",children:[Rn&&q.jsxs("button",{type:"button",onClick:()=>tr(Rn.index),"aria-label":"Follow "+Rn.name,children:[q.jsx(Sa,{name:"people"}),q.jsx("span",{children:Rn.name.split(" · ")[0]})]}),q.jsxs("button",{type:"button","aria-label":"Return to formation",onClick:()=>ne(null),children:[q.jsx("span",{children:H.kind==="wildlife"?H.choice.name:H.label}),q.jsx(Sa,{name:"close"})]})]}),D&&q.jsxs("div",{className:"trial-nav",children:[q.jsx(Nd,{heading:mt.heading,direction:mt.direction}),q.jsx(qd,{heading:mt.heading,windHeading:y,speed:v,sea:n,elevation:mt.elevation}),Ba.length>0&&(K==="surface"||K==="subsurface")&&q.jsxs("div",{className:"animal-controls",children:[q.jsxs("button",{className:"watch-life","aria-label":"Follow wildlife",type:"button",onClick:()=>{const I=Fn.findIndex(De=>De.index===pe);tr(Fn[(I+1)%Fn.length].index)},children:[q.jsx(Sa,{name:"animal"}),"Wildlife"]}),q.jsxs("label",{className:"wildlife-choices",children:[q.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:q.jsx("path",{d:"m4 6 4 4 4-4"})}),q.jsxs("select",{"aria-label":"Choose wildlife",value:pe,onChange:I=>tr(Number(I.target.value)),children:[q.jsx("option",{value:-1,children:"Return to formation"}),Fn.map(I=>q.jsx("option",{value:I.index,children:I.name},I.index))]})]})]}),K==="subsurface"&&q.jsxs("div",{className:"animal-controls watch-controls seafloor-controls",children:[q.jsxs("button",{type:"button",className:"watch-life crew-button","aria-label":"Explore seafloor",onClick:()=>er(),children:[q.jsx(Sa,{name:"subsurface"}),"Seafloor"]}),q.jsxs("label",{className:"deck-picker",children:[q.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:q.jsx("path",{d:"m4 6 4 4 4-4"})}),q.jsxs("select",{"aria-label":"Seafloor life",value:H?.kind==="seafloor"?H.species??"site":"",onChange:I=>{const De=I.target.value;De?er(De==="site"?void 0:De):ne(null)},children:[q.jsx("option",{value:"",children:"Return to formation"}),q.jsx("option",{value:"site",children:rs.habitat.name}),l0&&q.jsx("option",{value:"shoal",children:"Reef shoal"}),rs.kinds.map(I=>q.jsx("option",{value:I,children:ea[I][0]},I))]})]})]}),K==="surface"&&Ye&&q.jsxs("div",{className:"animal-controls watch-controls",children:[q.jsxs("button",{className:"watch-life crew-button",type:"button","aria-label":ze?"Return to ship":"Follow deck crew",onClick:()=>u0(ze?"":"captain"),children:[q.jsx(Sa,{name:ze?"close":"people"}),ze&&H&&H.kind!=="wildlife"?H.label:"Crew"]}),q.jsxs("label",{className:"deck-picker",children:[q.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:q.jsx("path",{d:"m4 6 4 4 4-4"})}),q.jsxs("select",{"aria-label":"Deck watch and departures",value:ze,onChange:I=>{I.target.value==="air"?(Ve(),Na("air")):I.target.value==="watch-flight"?Ve(!0):I.target.value==="watch-boat"?je.current=ge.current:u0(I.target.value)},children:[q.jsx("option",{value:"",children:"Return to ship"}),Object.entries(_2).map(([I,De])=>q.jsx("optgroup",{label:De,children:lt.filter(Pe=>Pe.duty===I).map(({id:Pe,title:ft})=>q.jsx("option",{value:Pe,children:ft},Pe))},I)),H?.kind==="crew"&&!Ge&&q.jsxs("optgroup",{label:"Stay with crew",children:[q.jsx("option",{value:"watch-flight",children:"Watch takeoff"}),q.jsx("option",{value:"watch-boat",children:"Watch boat launch"})]}),q.jsxs("optgroup",{label:"Departures",children:[q.jsx("option",{value:"air",children:"Launch aircraft"}),q.jsxs("option",{value:"boat",children:["Deploy ",ic(Ye).toLowerCase()]})]})]})]})]}),K==="air"&&T&&!Ge&&q.jsxs("button",{className:"watch-life flight-again",type:"button","aria-label":"Replay launch from "+T,onClick:()=>Ve(),children:[q.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:q.jsx("path",{d:"M3 11a9 9 0 1 1 2 7M3 4v7h7"})}),T]}),vo.aboveHorizon&&(K==="sky"||K==="stars")&&q.jsxs("button",{className:"watch-life find-body",type:"button",onClick:()=>{Be.current=K==="stars",me.current?.navigation.findBody()},children:[q.jsx(Sa,{name:Ht==="sun"?"day":"moon"}),Ht==="sun"?"Find Sun":"Find Moon"]}),K==="sky"&&To&&q.jsxs("button",{className:"watch-life find-aurora",type:"button",onClick:()=>me.current?.navigation.findAurora(),children:[q.jsx(Sa,{name:"wind"}),"Aurora"]}),q.jsx("div",{className:"trial-layers",role:"group","aria-label":"Camera",children:Ri.slice().reverse().map(I=>q.jsxs("button",{type:"button","aria-pressed":K===I,onClick:()=>{ve.current=null,re(null),Be.current=!1,I===K?me.current?.navigation.recenter():Na(I)},children:[q.jsx(Sa,{name:I}),I==="subsurface"?"Depths":I]},I))})]}),q.jsxs("button",{ref:ia,"aria-label":"Plot","aria-description":`Current layer: ${K}`,type:"button",className:"mobile-plot-menu","aria-expanded":Co,"aria-controls":["plot-bearing","plot-contact-key","plot-celestial",...K==="stars"||K==="subsurface"?["plot-environment"]:[]].join(" "),onClick:()=>Co?sr():Wt(!0),children:[q.jsx("small",{children:K}),"Plot"]}),q.jsxs("details",{id:"plot-bearing",className:"plot-data-readout",open:Bo==="plot",children:[q.jsxs("summary",{id:"tactical-heading",onClick:I=>{I.preventDefault(),ls("plot",Bo!=="plot")},children:[q.jsxs("span",{className:"hud-label-long",children:[K.toUpperCase()," · PLOT"]}),q.jsx("span",{className:"hud-label-short",children:"VIEW"}),q.jsx("b",{"aria-hidden":"true"})]}),q.jsxs("div",{className:"plot-data-details",children:[q.jsx("strong",{children:"SIMULATION GRID N-04"}),q.jsx("div",{className:"depth-control",role:"group","aria-label":"Tactical plot view",children:Ri.map(I=>q.jsx("button",{type:"button","aria-pressed":K===I,onClick:()=>Na(I),children:I},I))}),q.jsx("p",{className:"plot-gesture-help",children:"Zoom out from the depths through Surface, Air and Sky to Stars. Reverse the scroll or pinch to come back."}),q.jsxs("div",{className:"plot-data-telemetry",children:[q.jsx("i",{"aria-hidden":"true",children:q.jsx("b",{style:{transform:`rotate(${mt.heading}deg)`}})}),q.jsxs("div",{children:[q.jsxs("span",{children:["VIEW · ",K.toUpperCase()]}),q.jsxs("strong",{children:[String(mt.heading).padStart(3,"0"),"° ",mt.direction]}),q.jsxs("small",{children:["ELEVATION ",mt.elevation>=0?"+":"",mt.elevation,"° · RANGE ",mt.distance.toFixed(1)]})]})]}),jt&&q.jsxs("button",{className:"plot-focus-action",type:"button",onClick:()=>{sr(),G.current?.focus({preventScroll:!0}),me.current?.navigation.focus()},children:["Focus ",jt," ",q.jsx("kbd",{"aria-hidden":"true",children:"F"})]})]})]}),q.jsxs("details",{id:"plot-contact-key",className:"legend",open:Bo==="contacts",children:[q.jsxs("summary",{onClick:I=>{I.preventDefault(),ls("contacts",Bo!=="contacts")},children:[q.jsx("span",{className:"hud-label-long",children:"CONTACT KEY"}),q.jsx("span",{className:"hud-label-short",children:"KEY"}),q.jsx("b",{"aria-hidden":"true"})]}),q.jsxs("div",{className:"legend-items",children:[q.jsxs("span",{children:[q.jsx("i",{className:"friendly"})," FRIENDLY"]}),q.jsxs("span",{children:[q.jsx("i",{className:"unknown"})," UNKNOWN"]}),q.jsxs("span",{children:[q.jsx("i",{className:"objective"})," OBJECTIVE"]}),q.jsx("small",{children:g0})]})]}),q.jsx("p",{className:"visually-hidden","aria-live":"polite","aria-atomic":"true",children:_o}),go&&vo&&q.jsx(Ug,{celestial:go,bodyKind:Ht,time:a,scenarioDate:Fo.calendarDate,viewHeading:mt.heading,currentPhaseContentActive:R,opticalAppearance:uh,open:Bo==="celestial",onOpenChange:I=>ls("celestial",I)}),K==="stars"&&q.jsxs("details",{id:"plot-environment",className:"environment-readout star-environment-readout",open:Bo==="environment",children:[q.jsxs("summary",{onClick:I=>{I.preventDefault(),ls("environment",Bo!=="environment")},children:[q.jsx("strong",{className:"hud-label-long",children:"SKY LIGHTS"}),q.jsx("strong",{className:"hud-label-short",children:"STARS"}),q.jsx("b",{"aria-hidden":"true"})]}),q.jsxs("div",{className:"environment-readout-details",children:[q.jsxs("span",{children:[Ct.stars.length," VISIBLE LIGHTS · FULL STARFIELD"]}),q.jsx("small",{children:"Crystalline canopy · tactical contacts are omitted"})]})]}),K==="subsurface"&&q.jsxs("details",{id:"plot-environment",className:"environment-readout life-environment-readout",open:Bo==="environment",children:[q.jsxs("summary",{onClick:I=>{I.preventDefault(),ls("environment",Bo!=="environment")},children:[q.jsx("strong",{className:"hud-label-long",children:"SUBSURFACE DATA"}),q.jsx("strong",{className:"hud-label-short",children:"SUBSEA"}),q.jsx("b",{"aria-hidden":"true"})]}),q.jsxs("div",{className:"environment-readout-details",children:[q.jsxs("span",{children:[zt.fishLabel," · ",Tn," schools · ",zt.schoolCount," fish · ",zt.solitaryCount," foragers · ",Nt.length," larger animals"]}),q.jsxs("label",{className:"bottom-survey",children:[q.jsx("span",{children:rs.habitat.name}),q.jsx("span",{"aria-hidden":"true",children:"⌄"}),q.jsxs("select",{"aria-label":"Explore seafloor",value:"",onChange:I=>{const De=I.target.value;De&&(ls("environment",!1),er(De==="site"?void 0:De))},children:[q.jsx("option",{value:"",children:"Explore seafloor"}),q.jsx("option",{value:"site",children:rs.habitat.name}),l0&&q.jsx("option",{value:"shoal",children:"Reef shoal"}),rs.kinds.map(I=>q.jsx("option",{value:I,children:ea[I][0]},I))]})]}),q.jsxs("small",{children:[zt.depthLabel," · wildlife is non-tactical scenery · ",Ct.stars.length," brightness-qualified celestial points · ",Wa.description]})]})]}),q.jsx("span",{id:"battlefield-state-note",className:"visually-hidden",children:`Viewing ${K}. Heading ${mt.heading} degrees ${mt.direction}; elevation ${mt.elevation} degrees. ${M}, ${t}, ${i}, ${a}. Weather: ${f?"storming with ":""}${o==="none"?Od(s):`${Je.precipitation.presentation} ${o}`}. Wind travels toward ${y} degrees at ${v} knots; current travels toward ${k} degrees at ${p} knots; resulting waves travel toward ${Vt.travelHeading} degrees.${Je.stormLight.visible?" Static low-poly lightning geometry remains visible with localized, eased, non-flashing cloud-interior light.":""}${a==="day"?"":" Visible selected vessels, submarines, aircraft, and creatures retain crisp native-color silhouettes; supported WebGL rendering spreads their own colors softly into nearby darkness. Decorative modulation is disabled with reduced motion."}${To?" Aurora is visible and described separately.":""}${K==="stars"?` Sky conditions: ${Qi.clarity}. The complete crystalline canopy remains present in every Stars view.`:""}${K==="subsurface"?` ${zt.depthLabel}. ${Tn} schools of ${zt.fishLabel}, ${zt.schoolCount} fish in all, and ${zt.solitaryCount} foragers.`:""}`}),q.jsxs("span",{id:"environment-visual-note",className:"visually-hidden",children:["Scroll down or pinch your fingers together to rise from Subsurface through Surface, Air and Sky to Stars. Scroll up or spread your fingers to descend toward the ship and below the water. Change layers with Shift and scroll, a vertical two-finger swipe, Page Up and Page Down, or the labelled options in Plot. Drag or use arrow keys on the plot to rotate the current view.",jt&&` Double-click or double-tap the water, or press F on the plot, to frame your ${jt}.`]}),q.jsxs("span",{id:"weather-visual-note",className:"visually-hidden",children:[Je.description," ",a==="day"?"Dream emission is inactive in daylight.":"Visible vessels, submarines, aircraft, and creatures keep their native faceted cores. Supported WebGL rendering adds shape-derived, short-range colored light with depth and fog attenuation; reduced motion holds the light steady. The non-WebGL fallback preserves readable cores without decorative halos."]}),q.jsx("span",{id:"contact-visual-note",className:"visually-hidden",children:g0}),q.jsx("span",{id:"wave-visual-note",className:"visually-hidden",children:Vt.description}),Nt.length>0&&q.jsxs(q.Fragment,{children:[q.jsx("button",{type:"button",className:"wildlife-keyboard-greet",onClick:nh,children:"Greet a visible animal"}),q.jsxs("span",{id:"wildlife-visual-note",className:"visually-hidden",children:[sh," Each moving detail follows a bounded ecological route. Birds coordinate flapping and gliding in squadrons, and marine pods travel together. Upright penguin details autonomously cycle through forming ranks, marching, left and right turns, inspection, about-face, saluting, foraging, and standing rest. Animals lie down only on supporting ice; never the whole group of penguins. Greeting a resting penguin prompts a grounded recovery, confused head scratch, and return to rest without spinning. Reduced motion holds a stable articulated pose. Every response is habitat-appropriate and changes no gameplay state."]})]}),q.jsx("span",{id:"wildlife-reaction-status",className:"visually-hidden",role:"status","aria-live":"polite","aria-atomic":"true",children:Do.message}),K==="subsurface"&&q.jsx("span",{id:"subsurface-optics-note",className:"visually-hidden",children:Wa.description}),To&&q.jsx("span",{id:"aurora-visual-note",className:"visually-hidden",children:Wo.description}),(Ct.stars.length>0||Ct.nebulae.length>0)&&q.jsxs("span",{id:"starfield-visual-note",className:"visually-hidden",children:[ch,nr>0&&" Clouds of interstellar dust and moving layers of brushwork cross the Milky Way behind the stars. Stars view reveals the full chart even in daylight."]})]})}const z3=Ae.memo(v3);export{z3 as default};
