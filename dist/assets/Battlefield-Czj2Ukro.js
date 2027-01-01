import{r as Ae,j as V}from"./interface-runtime-j-Q777Kj.js";import{p as _h,s as Ti,u as gl,a as $h,v as Ri,b as Eu,c as ju,d as Iu,w as Wh,e as Bh,f as Nh,g as Oh,h as qh,r as Uh,F as Fa,i as qs,j as Vh,k as Yh,l as vl,m as qi,n as yl,o as Fr,q as An,S as Pn,t as _u,x as Gh,y as $u,z as Hh,A as wl,B as Xh,C as Kh,D as Zh,E as Qh,G as Jh,H as ed,I as Wu,J as v0,K as td,L as y0,M as od,N as ad,O as sd,P as xl,Q as nd,R as id,T as rd,U as cd,V as Tr,W as Rr,X as ld,Y as ud,Z as fd,_ as bl}from"./navigationAudio-BJMbbeUX.js";import{B as pt,a as ct,d as nt,S as gt,A as Bu,P as Ia,V as J,h as be,i as Ui,R as Bs,L as Nu,j as wa,C as Ee,k as Et,l as Dt,m as bt,n as Yt,F as Ke,o as hd,p as _a,I as ja,e as $o,q as Ns,r as Y0,D as Ot,s as Dn,t as vo,M as We,u as Us,c as zt,v as Ou,w as G0,U as Vs,x as Ys,y as dd,z as pd,E as qu,H as Uu,J as Vi,K as w0,g as ia,G as Jt,N as Gs,O as md,Q as cs,W as Vu,X as Yu,Y as as,Z as Gu,_ as H0,$ as gd,a0 as Hu,a1 as va,a2 as x0,a3 as Fs,a4 as vd,a5 as X0,a6 as K0,a7 as yd,a8 as Ml,T as wd,f as Xu,a9 as xd,aa as bd,ab as Ku,ac as Yi,ad as Md,ae as kd,af as kl,ag as Sd,ah as zd,ai as Zu,aj as Ad,ak as Qu,al as Pd,am as Ju,an as Gi,ao as js,ap as Sl,aq as Hi,ar as Ra,as as Is,at as b0,au as Cd,av as Z0,aw as ef,ax as M0,ay as tf,az as k0,aA as Dd,aB as zl,aC as Fd,aD as Td,aE as Rd,aF as Ld,aG as Ed,aH as jd,aI as Id,aJ as Al,aK as _d,aL as $d,aM as Wd,aN as Bd}from"./three-renderer-BKAUQyqO.js";import{w as bn,P as of,A as S0,c as Li,e as Nd,a as Od,b as Pl,I as za,H as qd,T as Ud,d as Vd}from"./index-c9Bmr6PQ.js";import{s as vt,a as it,b as mn,c as Q0,d as af,e as Yd,w as Gd,f as Hd,g as Xd,r as Cl,V as Ei,h as Eo,v as Kd,i as Zd,j as Qd,k as Jd,l as e1,m as t1,n as o1,o as a1,t as s1,u as n1,p as i1,q as Dl}from"./wildlife-C6fwhFDo.js";import{c as Fl}from"./liveSea-DiUzjSpw.js";import"./sea-wasm-Ko6L7ZtZ.js";function r1(e,t,a){const{plan:s,frame:o}=e,n=s.siblings,r=new pt,i=new ct(new Float32Array(3*n.length),3).setUsage(nt),c=new ct(new Float32Array(3*n.length),3).setUsage(nt);r.setAttribute("position",i),r.setAttribute("radiance",c);const l=new gt({vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Bu}),u=new Ia(r,l);u.frustumCulled=!1,u.name="wandering-planets",u.renderOrder=-19,t.add(u);const f=new J,h=new J,y=new J;return w=>{o.starVector(h,w);for(let x=0;x<n.length;x++){const p=n[x];_h(f,o,p,w);const v=f.length(),b=y.subVectors(f,h).length();f.divideScalar(v);const m=Math.acos(be.clamp(f.dot(y)/b,-1,1)),z=(Math.sin(m)+(Math.PI-m)*Math.cos(m))/Math.PI,g=p.body.density<2500,d=z*p.body.albedo*(p.body.radius/b)**2*h.lengthSq()/(v*v),k=a*Math.min(1.2,Math.sqrt(Math.max(0,d*12e8)));i.setXYZ(x,f.x*300,f.y*300,f.z*300),c.setXYZ(x,k*(g?.74:1),k*.9,k*(g?1:.65))}i.needsUpdate=c.needsUpdate=!0}}function c1(e,t,a,s,o,n){const{frame:r,plan:i}=e,c=s.intensity,l=new J,u=new J,f=new J,h=new J,y=new J,w=new J,x=new J,p=r.x.clone().multiplyScalar(-i.observer.axis);p.y-=i.observer.body.radius;const v=new J(0,-i.observer.body.radius,0),b=[{centre:p,r:i.primary.radius},...i.moons.map(g=>({centre:new J,r:g.body.radius})),{centre:u,r:i.navigator.body.radius}],m=a?a.children[0].material.uniforms:null,z=m?.uTransit.value;return g=>{r.starVector(l,g),o.copy(l).normalize(),Ti(u,r,i.navigator,g),n.copy(u).normalize();const d=t?n:o,k=t?u.length():l.length(),S=t?i.navigator.body.radius:i.starRadius;w.copy(d).negate(),h.set(0,1,0),Math.abs(w.y)>.99999&&h.set(0,0,1),h.cross(w).normalize(),y.crossVectors(w,h),f.subVectors(l,u).normalize(),t&&m&&m.uSun.value.set(f.dot(h),f.dot(y),f.dot(w)),z&&z.set(0,0,0);let M=1,P=1;for(let A=0;A<b.length;A++){const{centre:F,r:C}=b[A];if(F===u&&t)continue;A>0&&F!==u&&Ti(F,r,i.moons[A-1],g);const R=F.dot(d);if(R>0&&R<k){const D=S*R/k,T=F.lengthSq()-R*R;if(T<(C+D)**2){const I=gl(D,C,Math.sqrt(Math.max(0,T)));z&&I<M&&z.set(F.dot(h)/D,F.dot(y)/D,C/D),M*=I}}}if(t)for(let A=0;A<b.length;A++){const F=A===b.length-1?v:b[A].centre,C=F===v?i.observer.body.radius:b[A].r;x.subVectors(F,u);const R=x.dot(f);if(R<=0)continue;const D=x.lengthSq()-R*R;D<(S+C)**2&&(P*=gl(S,C,Math.sqrt(Math.max(0,D))))}a&&m&&(a.visible=d.y>=0&&M>0,m.uEclipse.value=P),s.position.copy(s.target.position).addScaledVector(d,60),s.intensity=d.y<0?0:c*M*P}}function Xi(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}const fo=256;let Tl;function*l1(){if(bn){const u=bn.ocean_spectrum;for(;;){yield;const f=u();if(f)return new Uint8Array(bn.memory.buffer,f,fo*fo*4).slice()}}const e=fo*fo,t=Array.from({length:4},()=>new Float32Array(e)),[a,s,o,n]=t,r=Float32Array.from({length:fo},(u,f)=>Math.sin(f*2*Math.PI/fo)),i=fo-1,c=u=>u-Math.floor(u);for(let u=1;u<=64;u++){u%4===1&&(yield);const f=5*Math.pow(7,c(u*.754877666)),h=(c(u*.569840296)-.5)*1.93,y=Math.round(f*Math.cos(h)),w=Math.round(f*Math.sin(h)),x=Math.round(fo*c(u*.414213562*u)),p=1/f;for(let v=0;v<fo;v++)for(let b=0,m=v*w+x;b<fo;b++,m+=y){const z=v*fo+b,g=r[m&i]*p,d=r[m+fo/4&i]*p;a[z]+=y*d,s[z]+=w*d,o[z]+=g,n[z]+=(y*y+w*w)*g}}const l=new Uint8Array(e*4);for(const[u,f]of t.entries()){yield;let h=0;for(let w=0;w<e;w++)h+=f[w]**2;const y=42/Math.sqrt(h/e);for(let w=0;w<e;w++)l[w*4+u]=Math.round(be.clamp(127.5+f[w]*y,0,255))}return l}function u1(){return Xi(sf())}function*sf(){const e=Tl??(yield*l1()),t=new Ui(Tl??=e,fo,fo);return t.name="wind-wave-slopes-height-curvature",t.wrapS=t.wrapT=Bs,t.generateMipmaps=!0,t.minFilter=Nu,t.magFilter=wa,t.needsUpdate=!0,t}const f1=new URL(""+new URL("painted-swells-Boitv_Wj.webp",import.meta.url).href,import.meta.url).href,h1={day:[203567,282986,2734255,13956337,16772543],dawn:[661814,1525603,6205881,13951974,16763015],dusk:[988723,1914967,5605788,16768206,16755558],night:[199195,600132,1668227,9026518,13035263]},d1=`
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
`,p1=`
        vec3 swellNormal=normalize(vec3(-seaSlope.x,1.,seaSlope.y));
        vec3 toSwell=vec3(seaPoint.x,seaPoint.z,-seaPoint.y)-cameraPosition;
        vec3 incident=dot(toSwell,toSwell)<1.e-10 ? vec3(0.,-1.,0.) : normalize(toSwell);
        vec3 swellRay=reflect(incident,swellNormal);
        // A trough below the horizon receives the horizon colour. The
        // actual perturbed normal gates the return at the waterline.
        vec3 horizonRay=vec3(swellRay.x,max(.001,swellRay.y),swellRay.z);
        seaVista=vistaRadiance(normalize(horizonRay));
`,m1=`
    // Keep a broad reflected image under the painted light and sparkle.
    // Break it up with the fine ripples, retaining the full Schlick term.
    float skyWeight=(.29+.23*seaClear)*(.79+.21*detail);
    #ifdef SEA_SURGE
      // A breaking bore can turn its face away from the underlying swell.
      skyWeight*=1.-.84*smoothstep(.15,1.8,bore);
    #endif
    reflected=mix(reflected,seaVista,skyWeight);
`,g1=e=>`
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
    reflected = mix(reflected, seaZenith, smoothstep(0.12, 0.87, elevation));${e?m1:""}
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
`;function v1(e,t,a,s,o,n,r){const i={value:0},c=e.userData.seaWindow={value:0},[l,u=l]=t.components,f=C=>new J(...t.components.map(C)),[h,y,w,x,p]=h1[a].map(C=>new Ee(C));o&&(h.lerp(y,.12),y.lerp(w,.07));const[v,b,m]=s.colors.map(C=>new Ee(C)),z=s.light?.direction??new J(0,1,0),g=Math.sqrt(be.clamp(s.light?.brightness??0,0,1)),d=be.smoothstep(s.atmosphere.fog.horizonDensity,.006,.042),k={clear:1,cumulus:.86,altocumulus:.78,stratocumulus:.54,stratus:.31,nimbostratus:.22,cumulonimbus:.14}[s.atmosphere.clouds.regime],S=(1-.82*d)*k,M=g*S*(a==="night"?.47:1),P=u1();e.addEventListener("dispose",()=>P.dispose()),e.forceSinglePass=!0;const A=a==="night"&&S>.3,F={value:null};return A&&typeof document<"u"&&n.bind($h,e,C=>{C.wrapS=Bs},C=>{F.value=C,r?.()}),e.customProgramCacheKey=()=>(A?"ocean-reflected-sky-v2":"wind-driven-ocean-v1")+(Ri(e)?"-vista":""),e.onBeforeCompile=C=>{const R=Ri(e),D=R?`
varying vec3 seaVista;
`:"";if(R&&(C.uniforms.vistaProbe={value:R}),A){const[T,I,$,E]=Eu[s.painting??"tide"],{key:q,fill:Z}=ju(o?"light":"dark",a),W=B=>new Ee(B).multiply(q).add(Z);C.defines={...C.defines,SEA_PAINTED_NIGHT:1},Object.assign(C.uniforms,{seaBrush:F,seaShift:{value:E},seaAurora:{value:s.aurora??0},seaInk:{value:W(T)},seaWash:{value:W(I)},seaFoil:{value:W($)}})}Object.assign(C.uniforms,{seaTime:i,seaWindow:c,seaSpectrum:{value:P},seaKx:{value:f(T=>T.directionX*T.frequency)},seaKy:{value:f(T=>T.directionY*T.frequency)},seaSpeed:{value:f(T=>T.angularSpeed)},seaPhase:{value:f(T=>T.phase)},seaAmplitude:{value:f(T=>T.amplitude)},seaSteepness:{value:l.steepness},seaWind:{value:new Dt(u.directionX,u.directionY)},seaClear:{value:S},seaChop:{value:.54+l.steepness*.85+t.whitecapFraction*.26},seaWhitecaps:{value:t.whitecapFraction},seaInvHeight:{value:2/Math.max(.16,t.peakToTrough)},seaDeep:{value:h},seaBody:{value:y},seaShoulder:{value:w},seaCrest:{value:x},seaGlint:{value:p},seaSky:{value:b},seaZenith:{value:v},seaHorizon:{value:m},seaLuminary:{value:new Et(z.x,-z.z,z.y,M)}}),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
`+d1+D+(R?Iu:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
        seaPoint = transformed;
        #ifdef SEA_SURGE
          bore = surge;
        #endif
        seaSlope = swellSlope(position.xy) * (1.0 - smoothstep(34.0, 86.0, length(position.xy)));${R?p1:""}
      `),C.fragmentShader=C.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+D+g1(!!R)).replace("#include <map_fragment>","").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>",`outgoingLight = oceanRadiance(getShadowMask());
 diffuseColor.a *= 1.-.58*seaWindow*(1.-smoothstep(.62,2.6,length(vViewPosition)));
#include <opaque_fragment>`).replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          // Match the canopy's horizon haze before the outer mesh ends.
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(70.0, 168.0, length(seaPoint.xy)));
        #endif
      `)},typeof document<"u"&&n.bind(f1,e,C=>{C.wrapS=C.wrapT=Bs,C.anisotropy=4},C=>{e.map=C,e.needsUpdate=!0,r?.()}),i}const nf=Math.PI*2,Ko=96;function*y1(e,t){const a=[];for(const[s,o,n,r,i]of[[.006,.149,.079,.037,.022],[-.038,.099,.074,.049,-.018],[.075,.108,.063,.046,.033],[.013,.027,.065,.089,.024],[-.142,.118,.049,.08,-.028],[.177,.085,.034,.082,.025]]){yield;const c=e.residents.filter(u=>{const f=.009+.52*u.size;return!u.refuge&&Math.abs(u.x-e.x-s)<=n+.012+f&&Math.abs(u.z-e.z-o)<=r+Math.abs(i)+.001+f}),l=new Float64Array(Ko*3);for(let u=0;u<Ko;u++){u===Ko/2&&(yield);const f=u*nf/Ko,h=s+n*Math.cos(f)+.011*Math.sin(f*3),y=o+r*Math.sin(f)+i*Math.cos(f);let w=e.y+t(h,y);for(const x of c){const p=x.x-e.x-h,v=x.z-e.z-y,b=.009+.52*x.size;if(p*p+v*v>b*b)continue;const m=x.kind==="table"?.55:x.kind==="boulder"?.66:x.kind==="staghorn"?.82:1;w=Math.max(w,x.y+x.size*m)}l[3*u]=e.x+h,l[3*u+1]=w+.009,l[3*u+2]=e.z+y}for(const u of[-1,1])for(let f=0;f<Ko*2;f++){const h=3*((Ko*2+u*f)%Ko),y=(h+Ko*3-3*u)%(Ko*3),w=Math.hypot(l[h]-l[y],l[h+2]-l[y+2]);l[h+1]=Math.max(l[h+1],l[y+1]-.78*w)}a.push(l)}return a}function Ms(e,t,a,s=!1){const o=e[(t+e.length-3)%e.length],n=e[t],r=e[(t+3)%e.length],i=e[(t+6)%e.length],c=r-o,l=2*o-5*n+4*r-i,u=3*(n-r)+i-o;return s?.5*(c+a*(2*l+3*u*a)):n+.5*a*(c+a*(l+a*u))}function w1(e,t,a,s,o){const{points:n,speed:r,offset:i,lane:c,drift:l}=t,u=a*r+i,f=(u+.157*Math.sin(4*u)+.048*Math.sin(7*u)+.015*Math.sin(e.phase+a*1.7))/nf,h=(f-Math.floor(f))*Ko,y=3*Math.floor(h),w=h-Math.floor(h),x=Ms(n,y,w,!0),p=Ms(n,y+1,w,!0),v=Ms(n,y+2,w,!0),b=Math.max(1e-5,Math.hypot(x,v)),m=c+.001*Math.sin(2.35*a+e.phase);return s.set(Ms(n,y,w)+m*v/b,Ms(n,y+1,w)+l+.0019*Math.sin(e.phase+a*2),Ms(n,y+2,w)-m*x/b),o&&(o.pitch=Math.atan2(p,b)*Math.sign(r)),Math.atan2(-v*r,x*r)}function x1(e){switch(e.kind){case"boulder":return .43*e.size;case"staghorn":return .235*e.size;case"table":return .162*e.size;case"fan":case"whip":return .14*e.size;default:return .32*e.size}}function b1(...e){return Xi(rf(...e))}function*rf(e,t,a,s){if(a<=0)return[];const o=[];for(const u of e.residents)u.y>t(u.x,u.z)+u.size*.19||u.size<.006||o.push(u);const n=new Float32Array(o.length),r=[];for(let u=0;u<o.length;u++){const f=o[u];n[u]=x1(f),f.size>=.012&&!f.stand&&!f.lookout&&(!s||f.z>e.z-.135)&&r.push(u)}const i=[],c=new Uint32Array(o.length);for(let u=0;u<r.length;u++){s&&(u&15)===0&&(yield);const f=r[u],h=o[f];let y=0;for(let w=0;w<o.length;w++){const x=o[w],p=.116+n[w];Math.abs(x.x-h.x)<p&&Math.abs(x.z-h.z)<p&&(c[y++]=w)}for(let w=u+1;w<r.length;w++){const x=r[w],p=o[x],v=p.x-h.x,b=p.z-h.z,m=v*v+b*b;if(m>.073*.073)continue;const z=Math.sqrt(m),g=z-n[f]-n[x];if(g<.0047||g>Math.min(.032,1.1*Math.max(h.size,p.size)))continue;const d=(n[f]+.5*g)/z,k=h.x+v*d,S=h.z+b*d,M=Math.min(.027,g);for(let P=-1;P<=1;P+=2){const A=P*v/z,F=-P*b/z;let C=!0,R=0;for(let T=0;T<y;T++){const I=c[T];if(I===f||I===x)continue;const $=o[I],E=$.x-k,q=$.z-S,Z=n[I]+.34*M;if(Math.abs(E)>Z+M*1.64||Math.abs(q)>Z+M*1.64)continue;const W=E*F+q*A,B=E*A-q*F,X=W-Math.max(-.36*M,Math.min(W,1.08*M));if(X*X+B*B<Z*Z){C=!1;break}W<0&&Math.abs(B)<Z+.37*M&&(R=1)}if(!C)continue;const D=R*.51+A*.65+(s?2.3*(S-e.z):0)+.11*Math.min(3,(h.size+p.size)*.5/M);i.push({x:k,z:S,y:t(k,S),size:M,sin:F,cos:A,yaw:Math.atan2(F,A),left:P===1?h:p,right:P===1?p:h,floor:t,score:D})}}}i.sort((u,f)=>f.score-u.score);const l=[];if(s)for(const u of o.some(f=>f.kind==="boulder")?[.021,.009,.007]:[.009,.007]){let f=-1/0,h;for(const y of i){if(l.some(x=>(x.x-y.x)**2+(x.z-y.z)**2<84e-5))continue;const w=y.score-2.4*Math.abs(Math.log(y.size/u));w>f&&(h=y,f=w)}if(h&&l.push(h),l.length===a)return l}for(const u of i)if(!l.some(f=>(f.x-u.x)**2+(f.z-u.z)**2<Math.max(.021,(f.size+u.size)*.8)**2)&&(l.push(u),l.length===a))break;return l}const ji=2*Math.PI,Rl=2.3999632;function M1(e,t,a,s){const o=vt(it(e,t,"reef sand"))()*ji,n=a/s,r=s+1,i=new Float32Array(r*r);for(let l=0;l<r;l++)for(let u=0;u<r;u++){const f=u*n-a/2,h=l*n-a/2,y=Math.sin(91*f-42*h+o+1.3*Math.sin(26*h+f*12)),w=Math.max(0,Math.min(1,(a/2-Math.hypot(f,h))/.06));i[l*r+u]=w*(.0014+22e-5*y+47e-5*Math.cos(21*f+17*h))}function c(l,u){const f=Math.max(0,Math.min(1,l/a+.5))*s,h=Math.max(0,Math.min(1,u/a+.5))*s,y=Math.min(s-1,Math.floor(f)),w=Math.min(s-1,Math.floor(h)),x=f-y,p=h-w,v=y+w*r,b=i[v+r],m=i[v+1];return x+p<1?p*b+x*m+(1-x-p)*i[v]:(1-x)*b+(1-p)*m+(x+p-1)*i[v+r+1]}return{homes:[],height:c,phase:o}}function*k1(e){const{site:t,habitat:a,kinds:s,id:o,seed:n,relief:r,specimens:i,span:c,plant:l}=e,u=vt(it(n,o,"coral accretion")),f=o==="equatorial-convergence",h=o==="western-tropical-passage",{height:y,phase:w}=r,x=F=>F[Math.floor(u()*F.length)],p=(F,C,R,D)=>l(t,F,C,R,D/c(F)),v=(F,C)=>{const R=Math.sin(39*F+w)+Math.sin(39*C+16*F)+.68*Math.cos(67*C-41*F);return f?R>.44?"fan":R<-.88?"sponge":"soft":h&&R>-.28?"table":R<(h?-1.32:-.93)?"boulder":"staghorn"},b=f?"sponge":"boulder",m=(F,C)=>t.y+y(F-t.x,C-t.z);function z(F,C,R,D,T,I){const $=p(F,C,R,D);return $.tint=Math.max(.016,Math.min(.984,I+.12*(u()-.5))),$.y=T,$}const g=f?.81:1;function d(F,C,R,D){const T=.5+.48*Math.cos(27*F-19*C+w)*Math.sin(13*F+33*C),I=v(F,C),$=m(F,C)-.075*R;z(b,F,C,R,$,T);let E=$+R*(f?.38:.32);const q=ji*u();D&&(F+=.1*R*Math.cos(q),C+=.1*R*Math.sin(q),z(b,F,C,R*.89,E,T),E+=R*.27,C<t.z+.054&&Math.sin(34*F+w)+Math.cos(37*C)>.37&&(z(b,F,C,R*.76,E,T-.13),E+=R*.258)),z(I==="boulder"&&!f?"staghorn":I,F,C,R*(.61+u()*.34),E,T);const W=D?6:4;for(let B=0;B<W;B++){const X=q+Rl*B,K=R*(.2+.098*u()),U=F+K*Math.cos(X),ne=C+K*Math.sin(X),H=B===0||u()<.48?I:x(a.canopy),oe=R*(.39+.31*u())*g,ce=E-R*(.052+.2*B/W);if(z(H,U,ne,oe,ce,T+.24*Math.sin(X)),B%2===0){const L=u()<.57?H:x(a.understory);z(L,U+.21*oe*Math.cos(X),ne+.21*oe*Math.sin(X),oe*(.51+.4*u()),ce+.15*oe,T+.22*Math.cos(X))}}}for(let F=-5;F<=5;F++){yield;const C=w+F*2.19,R=.152+.036*Math.sin(C)+.018*u()-(F===0?.079:0);let D=0;for(let T=-.267;T<R;D++){const I=F*.056+.028*Math.sin(18*T+C)+.012*Math.cos(43*T+C)+.007*(u()-.5),$=(.054+.02*u())*(1-.44*Math.max(0,T+.06)/.25);if(I*I+T*T<.133){const E=T<.04||Math.sin(C+T*33)>.69;if(d(t.x+I,t.z+T,$,E),D%2===0||u()<.34){const q=(D%4===0?-1:1)*$*.52;d(t.x+I+q,t.z+T+.009,$*(.51+.34*u()),!1)}}T+=$*(.58+.18*u())}}yield;const k=t.residents.length;for(let F=0;F<k;F++){const C=t.residents[F];if(C.kind!==b||C.y>t.y+.003)continue;const R=ji*u();for(let D=0;D<3;D++){const T=R+D*Rl,I=C.x+Math.cos(T)*C.size*.448,$=C.z+Math.sin(T)*C.size*.448,E=x(D===2?a.apron:a.understory),q=Math.min(c(E),C.size*.48)*(.66+u()*.51);z(E,I,$,q,m(I,$)-q*.035,C.tint-.13)}}for(let F=0;F<14;F++){const C=w+1.74*F,R=t.x-.232+.035*F+.005*Math.sin(C),D=t.z+.155+.019*Math.sin(C*2),T=.022+.013*u();F%4!==2&&d(R,D,T,!1);for(let I=0;I<3;I++){const $=R+.012*Math.sin(C+I),E=D-.018+I*.019,q=f?x(a.canopy):h&&I===0?"table":"staghorn";z(q,$,E,.024+.015*u(),m($,E)-.001,.43+.36*Math.sin(C))}}const S=s.filter(F=>F!==a.visitor&&!["crab","lobster","shrimp"].includes(F));S.sort((F,C)=>c(C)-c(F));let M=-.186;for(const F of S){const C=c(F),R=t.x+M+.65*C,D=t.z+.226+.012*Math.sin(28*M+w);M+=1.3*C+.012;const T=l(t,F,R,D,1,!1,F==="fan"?.18:.42);T.lookout=!0,F==="boulder"&&(T.y-=.09*C);for(let I=0;I<8;I++){const $=.11+I*.413,E=R+Math.cos($)*C*.82,q=D-Math.sin($)*C*.82,Z=x(a.understory);p(Z,E,q,Math.min(c(Z),C*(.29+.33*u())))}i.set(F,T)}yield;const P=yield*rf(t,m,22,!0);yield,cf(e,t,P,u),yield,(yield*y1(t,y)).forEach((F,C)=>{const R=C<4?17:9,D=[1.18,3.58,3.72,.53,2.45,4.3][C];for(let T=0;T<R;T++){const I=p(a.visitor,t.x,t.z,c(a.visitor)*(.88+.46*u()));I.path={points:F,guide:C===0&&T===8,speed:(C%2?1:-1)*(.29+C*.021),offset:D+.085*T+.066*u(),lane:(u()-.5)*.012,drift:u()*.014}}})}function cf(e,t,a,s){const{habitat:o,plant:n,specimens:r,relief:i,site:c,span:l}=e;let u=-1/0;const f=o.fauna.filter(h=>h==="lobster"||h==="crab"||h==="shrimp").sort((h,y)=>l(y)-l(h));for(let h=0;h<a.length;h++){const y=a[h],w=f[(h+(t===c?0:i.homes.length))%f.length];i.homes.push(y);const x=!r.has(w),p=n(t,w,y.x,y.z,x?1:Math.min(1,.65*y.size/l(w)),!1,y.yaw-(w==="crab"?1:1.18));p.refuge={home:y,side:s()-.5,reach:.48,lift:0,period:7+s()*6,offset:x?.13:s()},x&&r.set(w,p);const v=y.size>.016?5:3;for(let b=0;b<v;b++){const m=n(t,o.visitor,y.x,y.z,.83+.4*s());if(m.refuge={home:y,side:(b%2?1:-1)*(.25+s()*.58),reach:1.08+s()*.98,lift:.43+s()*.79,offset:(b/v+.17*s()+h*.29)%1,period:3.8+s()*3.3},t===c&&b===1){const z=m.refuge,g=y.size*z.reach,d=y.size*z.side;let k=m.size*3;for(let M=0;M<t.residents.length;M++){const P=t.residents[M],A=P.x-y.x,F=P.z-y.z;if(P.refuge||A*A+F*F>(g*2+P.size+k)**2)continue;const C=A*y.sin+F*y.cos,R=Math.min(1,Math.max(0,C/g)),D=A*y.cos-F*y.sin-d*R*R,T=y.y+y.size*(.3+z.lift*R*R),I=Math.max(0,P.y-T,T-P.y-.75*P.size),$=Math.sqrt(D*D+(C-g*R)**2+I*I)-P.size*.44;k=Math.min(k,$)}const S=k/m.size+.28*y.cos-.28*Math.abs(z.side);S>u&&(u=S,r.set(o.visitor,m))}}}}function*S1(e,t){const a=vt(it(e.seed,e.id,"outer reef")),s=e.habitat.canopy;for(let o=1;o<t.length;o++){(o&31)===1&&(yield);const n=t[o];if(o>25&&(n.rx<.54||a()>.24))continue;const r=n.angle+a()*ji,i=.44*Math.min(n.rx,n.rz),c=n.x+i*Math.sin(r),l=n.z+i*Math.cos(r);for(let u=0;u<26;u++){const f=(u-12)*.009,h=.023*Math.sin(u*.84)+a()*.022,y=s[(o+Math.floor(u/3))%s.length],w=c+f*Math.cos(r)+h*Math.sin(r),x=l-f*Math.sin(r)+h*Math.cos(r);Math.hypot(w-n.x,x-n.z)<.64*Math.min(n.rx,n.rz)&&e.plant(n,y,w,x,.57+.72*a())}cf(e,n,b1(n,()=>n.y,1,!1),a)}}const Po=2.86/148,ss={penguin:[.89,1.19,1.42,1.09,0],seal:[1.77,2.58,2.287,1.31,-.05],whale:[12.2,16.1,3.492,1.98,-.19],dolphin:[2.31,3.15,2.613,1.48,-.24],shark:[2.45,3.85,2.601,1.46,-.29],seabird:[1.72,2.52,2.41,1.36,0],shorebird:[.61,.93,2.41,1.36,0],turtle:[1.07,1.49,1.982,1.28,0],manta:[3.61,5.96,3.422,1.94,-.22],orca:[5.43,7.81,2.478,1.47,-.29],fish:[.37,.58,1.052,.59,-.09],ray:[1.46,2.31,1.706,.93,-.11],solitary:[.83,1.21,1.052,.59,-.09]};function z0(e,t){const[a,s,o]=ss[e];return(a+(s-a)*t)*Po/o}const ta={damsel:["Damselfish",.143],anthias:["Anthias",.166],wrasse:["Wrasse",.21],arcticCod:["Arctic cod",.18],notothen:["Antarctic rockcod",.26],staghorn:["Branching coral",1.75],table:["Table coral",2.3],boulder:["Boulder coral",2.5],fan:["Sea fan",1.15],sponge:["Tube sponge",.85],vase:["Glass sponge",1.25],whip:["Sea whip",1.35],soft:["Soft coral",.75],kelp:["Oarweed",4.1],sugar:["Sugar kelp",3.7],red:["Red algae",.54],grass:["Neptune grass",1.05],wrack:["Brown algae",.85],halimeda:["Halimeda",.34],crab:["Crab",.24],lobster:["Spiny lobster",.68],shrimp:["Shrimp",.18],star:["Sea star",.35],brittle:["Brittle star",.27],cucumber:["Sea cucumber",.32],urchin:["Sea urchin",.19],anemone:["Anemone",.29]},Ll={"pelagic-island-arc":{name:"Volcanic reef",visitor:"damsel",rock:6838131,sand:8893857,canopy:["boulder","staghorn","boulder","staghorn"],understory:["halimeda","sponge","boulder"],apron:["halimeda","urchin","cucumber"],fauna:["lobster","crab","anemone","shrimp","star","urchin","cucumber"]},"western-tropical-passage":{name:"Table reef",visitor:"damsel",rock:9528946,sand:10144697,canopy:["table","staghorn","table","fan","boulder"],understory:["soft","sponge","halimeda","staghorn"],apron:["cucumber","halimeda","star"],fauna:["anemone","lobster","crab","urchin","star","shrimp","cucumber"]},"equatorial-convergence":{name:"Channel wall",visitor:"anthias",rock:5850481,sand:5867932,canopy:["fan","whip","fan","sponge"],understory:["soft","sponge","whip"],apron:["brittle","star","cucumber"],fauna:["shrimp","anemone","brittle","crab","star","cucumber"]},"temperate-strait":{name:"Seagrass meadow",visitor:"wrasse",rock:8474727,sand:7904136,canopy:["wrack","fan","wrack","grass"],understory:["red","sponge","soft","wrack"],apron:["grass","grass","grass","cucumber"],fauna:["crab","anemone","urchin","shrimp","star","cucumber"]},"boreal-ice-gate":{name:"Kelp forest",visitor:"arcticCod",rock:5459567,sand:6065297,canopy:["kelp","sugar","kelp","kelp"],understory:["red","sugar","red","soft"],apron:["brittle","urchin","star"],fauna:["urchin","crab","anemone","star","brittle","shrimp"]},"polar-archipelago":{name:"Arctic kelp beds",visitor:"arcticCod",rock:5655398,sand:4880790,canopy:["sugar","sugar","kelp"],understory:["red","red","soft","sugar"],apron:["brittle","cucumber","star"],fauna:["anemone","star","urchin","shrimp","brittle","cucumber"]},"southern-ice-margin":{name:"Slope gardens",visitor:"notothen",rock:5261173,sand:4675705,canopy:["fan","whip","vase","fan"],understory:["vase","soft","whip"],apron:["cucumber","brittle","star"],fauna:["brittle","shrimp","anemone","star","cucumber","urchin"]},"austral-research-corridor":{name:"Sponge gardens",visitor:"notothen",rock:6378612,sand:5539995,canopy:["vase","vase","soft","fan"],understory:["soft","whip","vase"],apron:["star","cucumber","brittle"],fauna:["star","anemone","brittle","shrimp","urchin","cucumber"]}};function J0(e){const t={"reef-shelf":"pelagic-island-arc","pelagic-deep":"equatorial-convergence","temperate-channel":"temperate-strait","polar-shelf":"boreal-ice-gate","polar-trench":"southern-ice-margin","glacial-sound":"austral-research-corridor"}[e.key],a=e.regionId&&Object.hasOwn(Ll,e.regionId)?e.regionId:t,s=Ll[a],o=[...new Set([...s.canopy,...s.understory,...s.fauna,...s.apron,s.visitor])];return{id:a,habitat:s,kinds:o}}const A0=72,P0=184,Ho=A0/P0,nn=2*Math.PI;function gn(e,t){return Math.abs(e-1.65-1.1*Math.sin(t*.21))}function vn(e,t,a){const s=.09*Math.sin(.73*t+Math.cos(a*.56))+.09*Math.cos(1.28*a+t*.16)+.15*Math.sin(.24*t-.28*a);if(e.seabedY!==null)return e.seabedY+s;const o=Math.max(0,1-gn(t,a)/4.7);return(e.key==="polar-trench"?-8.45:-7.05)+s-15*o*o}function Lr(e,t,a){const s=Math.floor(t/Ho)*Ho,o=Math.floor(a/Ho)*Ho,n=(t-s)/Ho,r=(a-o)/Ho,i=vn(e,s,o+Ho),c=vn(e,s+Ho,o);return n+r<=1?i*r+c*n+(1-n-r)*vn(e,s,o):i*(1-n)+c*(1-r)+(n+r-1)*vn(e,s+Ho,o+Ho)}const Mn=.86,Jo=104;function oi(e,t,a){const s=Math.max(0,Math.min(1,(.43-Math.hypot(e,t))/.1)),o=Math.max(0,Math.min(1,(t-.04)*28)),n=Math.max(0,Math.min(1,(.083-t)*4.3)),r=e+.051*Math.sin(t*25+e*7),i=.42+.19*Math.cos(38*r)+.26*Math.sin(41*t+15*e)+.13*Math.sin(88*r-37*t),c=.39*Math.sin(125*e+41*t)*Math.cos(94*t)+.22*Math.sin(55*t-86*e),l=a==="temperate-channel"?.36:a==="polar-shelf"?.56:a==="glacial-sound"?.73:1;return s*(.002+.002*(1-.88*o)*c+l*n*(.033+.106*i))}function z1(e,t,a){const s=Mn/Jo,o=Math.floor(e/s)*s,n=Math.floor(t/s)*s,r=(e-o)/s,i=(t-n)/s,c=oi(o,n+s,a),l=oi(o+s,n,a);return r+i<1?i*c+r*l+(1-r-i)*oi(o,n,a):(1-r)*c+(1-i)*l+(r+i-1)*oi(o+s,n+s,a)}function*A1(e,t){const{id:a,habitat:s,kinds:o}=J0(e),n=vt(it(t,a,"rock garden")),r=d=>d[Math.floor(n()*d.length)],i=[],c=[],l=new Map,u=e.seabedY===null,f=e.key==="polar-shelf",h=e.season==="summer",y=u?7.8:4.44,w=3.59;function x(d,k,S,M,P,A){const F=Lr(e,d,k),C=Math.min(-5.04,F+P),R={x:d,y:C,z:k,rx:S,rz:M,rise:C-F,angle:A,residents:[]};return i.push(R),R}function p(d,k,S,M,P,A=!1,F=n()*nn,C=!1){const R=P*ta[k][1]*Po,D=A?Lr(e,S,M):d.y+(d===v?z(S-y,M-w):0),T={kind:k,x:S,z:M,size:R,heading:F,stand:C,y:D-R*(s.fauna.includes(k)?.009:.041),phase:n()*nn,tint:n(),id:c.length};return d.residents.push(T),c.push(T),T}const v=x(y,w,.81,.76,.95,.08),b=a==="temperate-strait",m=e.key==="reef-shelf"||e.key==="pelagic-deep"?M1(t,a,Mn,Jo):void 0,z=m?.height??((d,k)=>z1(d,k,e.key)),g=m&&{site:v,habitat:s,kinds:o,id:a,seed:t,relief:m,specimens:l,plant:p,span:d=>ta[d][1]*Po};if(g)yield,yield*k1(g);else{const d=f?1.28:1,k=f?.026:b?.019:.031;for(let D=0;D<13;D++)for(let T=-10;T<=10;T++){const I=(T+n()*.81-.4)*k,$=.045-.028*(D+n()*.73),E=Math.sin(17*$)*.052-.023;if(Math.abs(I-E)<.045&&D<7||I*I+$*$>.345*.345)continue;const q=I<-.084+.061*Math.cos(14*$),Z=b&&!q?"grass":s.canopy[(Math.floor((I+.47)*8)+Math.floor(3*Math.sin(D*.23))+s.canopy.length)%s.canopy.length],W=r(s.understory),B=n()<.74||D>7;p(v,B?Z:W,y+I,w+$,(.76+n()*.63)*d*(D<2?.74:1))}const S=o.filter(D=>D!==s.visitor).sort((D,T)=>ta[D][1]-ta[T][1]);let M=0;const P=S.map(D=>{const T=ta[D][1]*Po*(f?.42:.65)+.006;M+=T;const I=M;return M+=T,I});S.forEach((D,T)=>{const I=P[T]-M*.5,$=.115+Math.cos(19*I)*.027,E=p(v,D,y+I,w+$,1,!1,D==="fan"?.18:D==="crab"?-.53:.42);l.set(D,E)});for(let D=0;D<142;D++){const T=n()*nn,I=.16+n()*.215,$=I*Math.cos(T),E=I*Math.sin(T);E<.025||E<.18&&Math.abs($)<M*.55||Math.abs($)<.07&&E<.34||p(v,n()<.48?r(s.fauna):r(s.understory),y+$,w+E,.7+n()*.65)}for(let D=0;D<550;D++){const T=D*2.4,I=.38*Math.sqrt(n()),$=I*Math.cos(T),E=I*Math.sin(T);if(E>.05&&E<.18&&Math.abs($)<M*.54||E>.18&&Math.abs($)<.065&&n()>.3)continue;const q=b&&$>-.08?"grass":r(E>.13?s.apron:s.understory);p(v,n()<.26?r(s.fauna):q,y+$,w+E,.46+n()*.78)}const A=s.visitor,F=A==="notothen",C=F?8:b?11:f?18:28,R=vt(it(t,a,"reef-visitors"));for(let D=0;D<C;D++){const T=y+(R()-.5)*(F?.35:.21),I=w+(F?.085:.052)+(R()-.5)*.078,$=p(v,A,T,I,.76+R()*.46,!1,0);$.y=v.y+(F?.024:f?.145:.084)+R()*(F?.017:.046),D===0&&l.set(A,$)}if(b)for(let D=0;D<1950;D++){(D&511)===0&&(yield);const T=.091+.19*Math.sin(D*2.4)*Math.sqrt(n()),I=-.083+.193*Math.cos(D*2.4)*Math.sqrt(n());I<.075+.026*Math.cos(27*T)&&T*T+I*I<.34*.34&&p(v,"grass",y+T,w+I,.7+.72*n())}}yield;for(let d=0;d<25;d++){const k=d*2.4,S=.78+.92*(d/25)+n()*.14,M=y+Math.cos(k)*S,P=w+Math.sin(k)*S*.87;if(u&&gn(M,P)<4.2)continue;const A=.36+.27*n(),F=(1.07-.52*d/25)*(.58+.41*n()),C=x(M,P,A,A*.86,F,k);C.y=Math.min(C.y,v.y-.07-.34*d/25),C.rise=C.y-Lr(e,M,P);const R=r(s.canopy);for(let D=0;D<15;D++){const T=M+.49*A*Math.sin(2.4*D)*Math.sqrt(n()),I=P+.46*A*Math.cos(2.4*D)*Math.sqrt(n()),$=D%3===0?r(s.understory):R,E=(.061+.121*n())*(b?.72:1);p(C,$,T,I,E/(ta[$][1]*Po),!1,n()*nn,!0),D%4===0&&p(C,r(s.fauna),T+.02,I+.025,.78+.39*n())}}for(let d=-12;d<=12;d++)for(let k=-12;k<=12;k++){k===-12&&(yield);const S=1.88*(d+.72*(n()-.5)),M=1.88*(k+.72*(n()-.5));if(Math.hypot(S-y,M-w)<2.1||Math.hypot(S,M)>23||u&&gn(S,M)<4.45)continue;const A=.42*Math.sin(.57*S+.2*M)+.25*Math.cos(1.08*M-.23*S);if(n()>.76+A*.57)continue;const F=.58+.41*n()+.24*A,C=2+Math.floor(3*n()),R=2.1+.52*Math.sin(.38*S+.15*M),D=r(s.canopy);for(let T=0;T<C;T++){const I=R+.93*n()+T*2.4,$=T===0?0:F*(.75+.52*n()),E=F*(T===0?1:.29+.43*n()),q=E*(.62+.41*n()),Z=S+Math.sin(I)*$,W=M+Math.cos(I)*$;if(u&&gn(Z,W)<4.35||Math.hypot(Z-y,W-w)<1.06)continue;const B=x(Z,W,E,q,E*(.29+.62*n())+.032,R+n()*.42),X=n()<.72?D:r(s.canopy),K=T?5:10,U=f&&!h?.86:1;for(let H=0;H<K;H++){const oe=H*2.4+n()*.33,ce=Math.sqrt(n())*.52*Math.min(E,q),L=Z+Math.cos(oe)*ce,N=W+Math.sin(oe)*ce,Q=H===1?r(s.fauna):H%4===3?r(s.understory):X;p(B,Q,L,N,(.73+.66*n())*U)}const ne=T?7:16;for(let H=0;H<ne;H++){const oe=H*2.4+.21*n(),ce=Math.sqrt((H+.33)/ne),L=Math.cos(oe)*ce*.64*E,N=Math.sin(oe)*ce*.62*q,Q=Z+L*Math.cos(B.angle)+N*Math.sin(B.angle),le=W+N*Math.cos(B.angle)-L*Math.sin(B.angle),re=H%4===0?r(s.canopy):X,he=(.21+.27*n())*Math.min(.7,E),we=re==="grass"||re==="wrack"||re==="whip"?he*.53:he;p(B,re,Q,le,we*U/(ta[re][1]*Po),!1,n()*nn,!0)}if(!T)for(let H=0;H<8;H++){const oe=Z+E*(1.11+n()*.49),ce=W+q*(n()-.5)*1.9;u&&gn(oe,ce)<4||p(B,r(s.apron),oe,ce,.72+.5*n(),!0)}}}return g&&(yield*S1(g,i)),{id:a,habitat:s,kinds:o,site:v,outcrops:i,residents:c,specimens:l,surface:z,homes:m?.homes??[]}}function P1(e,t){const a=vt(e),s=[],o=[],n=new Ee(5451607),r=new Ee(7423586),i=new Ee(16770743),c=t?[11557498,14847860,14522753,10906006]:[6721398,9088637,12813166,11433365];function l(f,h,y){const w=.85+.15*a();for(const x of[f,h,y])s.push(x.x,x.y,x.z),o.push(x.c.r*w,x.c.g*w,x.c.b*w)}for(let f=0;f<2;f++){const h=4-f,y=2*Math.PI/h,w=a()*2*Math.PI;for(let x=0;x<h;x++){const p=y*(1.01+a()*.56),v=w+x*y+.28*a(),b=f?-.31-.18*a():-.023+.053*a(),m=(a()-.5)*.24,z=(t?.39:.28)+.36*a(),g=new Ee(c[Math.floor(a()*c.length)]),d=g.clone().lerp(i,.48+.46*a()),k=4-x%2;let S=[];for(let M=0;M<=k+1;M++){const P=M===0||M===k+1,A=(M+(P?0:(a()-.5)*.42))/(k+1),F=v+A*p,C=Math.cos(F),R=Math.sin(F),D=(B,X,K)=>({x:B*C,y:X,z:B*R,c:K}),T=b+m*(A-.5)+.055*Math.sin(F*5)+.046*(a()-.5),I=.585+.16*f,$=.79+.28*f+.11*a(),E=$+.065+z*Math.sin(Math.PI*A)*(.63+.46*a()),q=T-.052+a()*.093,Z=D(I,Math.min(-.13,T-.14),r),W=P?[Z]:[Z,D($,T+.077,g),D(E-.047,q,d),D(E,q-.052-.04*a(),g),D(I+.08,T-.31,n)];for(let B=0;B<4&&M>0;B++)P||l(S[B]??S[0],W[B],W[B+1]),M>1&&l(S[B],W[B+1]??W[0],S[B+1]);S=W}}}const u=new pt;return u.setAttribute("position",new Ke(s,3)),u.setAttribute("color",new Ke(o,3)),u.computeVertexNormals(),u}function*C1(e,t,a,s){const o=t.id==="western-tropical-passage";if(!o&&t.id!=="pelagic-island-arc")return[];const n=vt(it(t.id,s,"reef banks")),r=[[],[],[]];for(let w=1;w<t.outcrops.length;w++)r[Math.floor(n()*r.length)].push(t.outcrops[w]);const i=new bt,c=new J,l=new Ee(11589626),u=new Ee(16766119),f=new Ee,h=2*Math.PI*n(),y=[];for(const[w,x]of r.entries()){if(!x.length)continue;yield;const p=P1(it(s,"plates",w),o),v=new Yt(p,a,x.length);v.name="reef-bank-"+w;for(const[b,m]of x.entries()){i.makeRotationY(m.angle).scale(c.set(m.rx,m.rise,m.rz)).setPosition(m.x,m.y,m.z),v.setMatrixAt(b,i);const z=.5+.32*Math.cos(.83*m.x+.38*m.z+h)+.18*Math.sin(.73*m.z-.57*m.x);v.setColorAt(b,f.copy(l).lerp(u,z).multiplyScalar(.79+.21*n()))}e.add(v),y.push(v)}return y}function D1(){const e=[],t=new hd,a=new J,s=new J,o=new J,n=new J,r=new J,i=new J,c=[0,-.32,.32,-.65,.65,-1,1,-1.56,1.56,2.2,-2.2,Math.PI],l={id:-1,theta:0,phi:0},u=[new J,new J,new J,new J,new J];function f(h,y,w,x,p,v){const b=v[x.id*2],m=v[x.id*2+1],z=h.x-x.x,g=h.z-x.z;if(t.origin.set(b*z-m*g,h.y-x.y,m*z+b*g).divideScalar(x.size),t.direction.set(b*y.x-m*y.z,y.y,m*y.x+b*y.z),p.boundingSphere||p.computeBoundingSphere(),!t.intersectsSphere(p.boundingSphere))return!1;const d=p.attributes.position,k=p.index?.count??d.count,S=(w/x.size)**2;for(let M=0;M<k;M+=3)if(o.fromBufferAttribute(d,p.index?p.index.getX(M):M),n.fromBufferAttribute(d,p.index?p.index.getX(M+1):M+1),r.fromBufferAttribute(d,p.index?p.index.getX(M+2):M+2),t.intersectTriangle(o,n,r,!1,i)&&i.distanceToSquared(t.origin)<S)return!0;return!1}return(h,y,w,x,p,v,b,m)=>{if(h.id===l.id)return l;l.id=h.id,l.theta=w,l.phi=x;const z=h.refuge.home,g=p*1.32;e.length=0;for(let k=0;k<v.length;k++){const S=v[k];(S.x-y.x)**2+(S.z-y.z)**2+(S.y-y.y)**2<(S.size*1.4+g+z.size)**2&&e.push(S)}u[0].copy(y),u[3].set(z.x,z.y+Math.min(y.y-z.y,z.size*.31),z.z),u[4].copy(u[3]).addScaledVector(s.set(z.sin,0,z.cos),z.size*.7);let d=1/0;for(let k=0;k<4;k++){const S=k===3?.38:x-.32*k;for(const M of c){let P=Math.abs(M)*.19+Math.abs(x-S)*.47;if(!(P>=d)){s.setFromSphericalCoords(1,S,w+M),a.set(s.z,0,-s.x).setLength(h.size*.31),u[1].addVectors(y,a),u[2].subVectors(y,a);for(let A=0;A<u.length&&P<d;A++)for(let F=0;F<e.length;F++){const C=e[F],R=u[A],D=C.x-R.x,T=C.y-R.y,I=C.z-R.z,$=D*s.x+T*s.y+I*s.z;if($<-C.size*1.4||$>g+C.size*1.4)continue;const E=(D-p*s.x)**2+(T-p*s.y)**2+(I-p*s.z)**2;if(f(R,s,g,C,b(C.id,E<(7.4*C.size)**2),m)){P+=A===0?8:A<=2?2:1;break}}if(P<d&&(d=P,l.theta=w+M,l.phi=S),d===0)return l}}}return l}}const lf=e=>e*e*(3-2*e);function uf(e,t,a,s,o){const n=e.home,r=n.x+(n.cos*t+n.sin*s)*n.size,i=n.z+(n.cos*s-n.sin*t)*n.size;return o.set(r,n.floor(r,i)+a*n.size,i)}function F1(e,t,a,s){const o=a*.57+e.phase,n=(1+t.offset+a/t.period+.048*Math.sin(o))%1,r=lf(Math.max(0,Math.min(1,n/.3,(.79-n)/.123))),i=Math.sin(2.1*a+e.phase),c=-.284+(.31+t.reach)*r+.014*i,l=(.035+.092*r)*Math.sin(o*1.34)+.023*t.side,u=e.kind==="shrimp"?.046+.051*Math.pow(Math.max(0,i),6):.001;return uf(t,l,u,c,s)}function T1(e,t,a,s,o){const n=.52*a+e.phase,r=(1+t.offset+a/t.period+.042*Math.sin(n))%1,i=r<.5?4.2:-8.2,c=Math.max(0,Math.min(1,(r<.5?r:r-.825)*i)),l=lf(c),u=6*c*(1-c)*i*(1/t.period+.02184*Math.cos(n)),f=a*1.93+e.phase,h=a*1.34+t.offset*2*Math.PI,y=l*l,w=.102*Math.sin(f)+y*(t.side+.275*Math.sin(h)),x=-.19+t.reach*l+.067*Math.cos(f)+.126*Math.cos(h)*y,p=.302+.027*Math.sin(f)+y*(t.lift+.127*Math.cos(h));if(uf(t,w,p,x,s),x>.52){const z=t.home.floor(s.x,s.z)+e.size*.51,g=s.y-z,d=e.size*.48;g<d&&(s.y=g<=-d?z:z+(g+d)**2/(4*d))}const v=.19686*Math.cos(f)+2*l*u*(t.side+.275*Math.sin(h))+.3685*y*Math.cos(h),b=t.reach*u-.12931*Math.sin(f)+.252*l*u*Math.cos(h)-.16884*y*Math.sin(h),m=.05211*Math.cos(f)+2*l*u*(t.lift+.127*Math.cos(h))-.17018*y*Math.sin(h);return o&&(o.pitch=Math.max(-.62,Math.min(.62,Math.atan2(m,Math.hypot(v,b))))),t.home.yaw+Math.atan2(-b,v)}const ks=2*Math.PI,co=16773060,Er=1514553,So=new J(0,1,0),Xo=new J(1,0,0),Ya=new J(0,0,1);function R1(e,t,a){const s=vt(t),o=s()>.5,n=[],r=[],i=[],c=new Map;function l(d){n.push(d[0],d[1],d[2]);let k=c.get(d[3]);k||(k=new Ee(d[3]),c.set(d[3],k)),r.push(k.r,k.g,k.b),i.push(d[4]??0)}function u(d,k,S){l(d),l(k),l(S)}const f=new J,h=new J,y=new J;function w(d,k,S,M){let P=[];for(let A=0;A<d.length;A++){const F=d[Math.max(0,A-1)],C=d[Math.min(A+1,d.length-1)],[R,D,T,I,$,E=0,q=I]=d[A];f.set(C[0]-F[0],C[1]-F[1],C[2]-F[2]).normalize(),y.crossVectors(f,S).normalize(),h.crossVectors(y,f);const Z=[];for(let W=0;W<k;W++){const B=I*Math.cos(W*ks/k),X=q*Math.sin(W*ks/k);Z.push([R+B*h.x+X*y.x,D+B*h.y+X*y.y,T+B*h.z+X*y.z,M?M(A,W,$):$,E])}if(A)for(let W=0;W<k;W++){const B=(W+1)%k;d[A-1][3]&&u(P[W],P[B],Z[W]),I&&u(Z[W],P[B],Z[B])}P=Z}}function x(d,k,S,M,P,A=M,F=M,C=0){w([[d,k-A,S,0,P,C],[d,k,S,M,P,C,F],[d,k+A,S,0,P,C]],4,Xo)}function p(d,k,S,M,P){w([[d,k-M,S,0,6046276],[d,k-.48*M,S,.87*M,3549506],[d,k+.31*M,S,M,Er],[d,k+.78*M,S,.67*M,2107461],[d,k+M,S,0,4740482]],7,Xo),x(d+.54*M,k+.47*M,S+.64*M*P,M*.32,16776934)}function v(d,k,S){const M=[],P=[];for(const[A,F,C,R,D,T]of d)M.push([A-R*k,F,C-R*S,D,T]),P.push([A+R*k,F,C+R*S,D,T]);for(let A=1;A<d.length;A++)u(M[A-1],P[A-1],M[A]),d[A][3]&&u(M[A],P[A-1],P[A])}if(e==="crab"){const d=o?14373171:11225144,k=o?8466761:7615554,S=o?16746578:15562308;w([[0,.053,0,0,k],[0,.092,0,.17,16037760,0,.227],[0,.168,0,.207,d,0,.258],[0,.224,0,.176,S,0,.205],[0,.256,0,0,d]],a?16:6,Xo,(M,P,A)=>P%4===1?d:A);for(const M of[-1,1]){for(let F=0;F<4;F++){const C=.126-.084*F,R=(1.36-F)*.084,D=(.5-.038*Math.abs(F-1.45))*M,T=[[C,.116,.13*M,.034,k],[C+R,.164,D*.73,.032,S,.18],[C+R*1.28,.117,D*.91,.023,d,.48],[C+R*1.55,.048,D*.97,.015,co,.75],[C+R*1.86,0,D,0,k,1]];a?w(T,5,Xo):v([T[0],T[1],T[4]],1,0)}const P=[[.13,.124,.142*M,.042,k],[.226,.133,.284*M,.05,d,.06],[.303,.19,.292*M,.082,S,.1,.061],[.365,.201,.263*M,.071,d,.17,.051],[.403,.19,.225*M,.035,S,.22],[.414,.174,.168*M,0,co,.34]],A=[[.348,.224,.257*M,.036,d,.16],[.375,.266,.216*M,.03,S,.25],[.393,.258,.178*M,.023,co,.36],[.401,.224,.15*M,0,co,.45]];if(a){w(P,7,So),w(A,5,So),w([[.146,.172,.099*M,.032,S],[.189,.241,.108*M,.021,16757086]],6,Ya),p(.191,.247,.109*M,.037,M),x(.2,.135,.026*M,.024,16100725,.029,.028),w([[.191,.174,.044*M,.006,k],[.247,.187,.055*M,.004,S,.49],[.282,.216,.087*M,0,co,1]],4,Ya);for(let F=0;F<4;F++){const C=-.105+F*.058,R=(.086+.064*Math.sin(F*.91))*M,D=.257-.032*Math.hypot(C/.176,R/.205);x(C,D,R,.015,o?16764788:16758117,.008,.023),w([[C,.155,.224*M,.024,d],[C+.018,.171,(.253+.024*Math.sin(F*.9))*M,0,S]],4,So)}x(-.019,.248,.05*M,.024,d,.009,.022),x(.072,.241,.065*M,.014,co,.009,.024)}else w([P[0],P[2],P[5]],4,So),v([A[0],A[1],A[3]],1,0),x(.184,.225,.1*M,.033,Er)}}if(e==="lobster"||e==="shrimp"){const d=e==="shrimp",k=d?o?16271940:15296082:o?8864560:3493720,S=d?16757365:15107903,M=d?14038085:5843523,P=d?16773336:16767614;for(let D=-2;D<=2;D++){const T=[[-.316,.071,.012*D,.017,k,.16],[-.411+.008*D*D,.037,.049*D,.012,S,.27,.038],[-.449+.011*D*D,.016,.056*D,.006,M,.34,.032],[-.462+.011*D*D,.012,.057*D,0,P,.36]];a?w(T,5,So):v(T.map(([I,$,E,q,Z,W,B])=>[I,$,E,B??q,Z,W]),0,1)}const A=d?.129:.031,F=[[-.369,.057,0,0,M,.24]];for(let D=0;D<6;D++){const T=D/5,I=-.337+T*.289,$=.075+.036*T+A*Math.sin(T*(d?2.41:2.03)),E=d?.031+.04*T:.042+.04*T;if(F.push([I,$,0,E,S,.19*(1-T),E*(d?.86:1.24)]),a&&F.push([I+.023,$+.006,0,E*.99,k,.17*(1-T),E*1.09],[I+.028,$+.007,0,E*.89,M,.16*(1-T),E]),d&&a&&D>0)for(const q of[-1,1])w([[I,$-.61*E,.024*q,.013,k,.1],[I-.037,$-.091,.029*q,.017,S,.33,.005],[I-.058,$-.112,.036*q,0,P,.65]],4,Ya)}w(a?F:[F[0],F[2],F[5],F[6]],a?9:4,So,(D,T,I)=>T===0&&d||D%3===1&&T===2?P:I);const C=d?.168:.15,R=[[-.109,C,0,.044,M],[-.042,C,0,d?.082:.106,k,0,d?.063:.119],[.098,C,0,d?.079:.109,S,0,d?.065:.123],[.18,C-.005,0,d?.057:.074,k,0,.071],[.217,C+.017,0,0,P]];w(a?R:[R[0],R[2],R[4]],a?10:5,So,(D,T,I)=>T===0&&d?P:I),a&&w([[.142,C+.045,0,.032,k],[.244,C+.079,0,.018,S],[d?.357:.276,C+.106,0,0,P]],5,Ya);for(const D of[-1,1]){const T=d?.152:.232;for(let $=0;$<5;$++){const E=.141-$*(d?.041:.051),q=(2-$)*.053+(d?.095:0),Z=[[E,C-.037,.034*D,.018,M],[E+q*.43,.108,T*.78*D,d?.009:.019,k,.22],[E+q*.71,.063,T*D,d?.007:.013,P,.54],[E+q,0,T*.94*D,0,S,1]];a?w(Z,4,Xo):v([Z[0],Z[1],Z[3]],1,0)}const I=[[.15,C+.056,.052*D,.02,k],[.247,C+.133,.089*D,.016,S,.08],[.327,C+.181,.129*D,.011,M,.22],[.422,C+.211,.195*D,.008,P,.48],[.537,C+.193,.304*D,.005,S,.78],[.67,C+.106,.439*D,0,P,1]];if(d)for(const $ of I)$[1]-=.105*($[5]??0),$[2]*=.64,$[3]*=.65;if(a){w(I,4,Ya),w([[.177,C,.05*D,.007,k],[.32,C+.036,.069*D,.005,P,.41],[.452,C-.012,.072*D,0,P,1]],4,Ya),p(.18,C+.029,.064*D,.027,D);for(let $=0;$<5;$++){const E=.111-.042*$;d||w([[E,C+.064,.06*D,.021,k],[E+.027,C+.126,.078*D,0,P]],4,Ya),x(E,C+.024,(d?.056:.109)*D,.011,P,.022,.012)}}else v([I[0],I[2],I[5]],0,1),x(.175,C+.042,.076*D,.029,Er)}}if(e==="star"||e==="brittle"){const d=e==="brittle",k=d?.078:.16,S=d?o?9853305:10570814:o?15684151:16224307,M=d?16623704:16764526,P=d?4663633:12596550;for(let F=0;F<5;F++){const C=ks*F/5,R=Math.cos(C),D=Math.sin(C),T=.456+.065*s(),I=s()*ks,$=[],E=d?a?14:6:a?6:4;for(let q=0;q<=E;q++){const Z=q/E,W=k*.45+(T-k*.45)*Z,B=Math.sin(Z*(d?7.6:2.4)+I)*Z*(d?.103:.032),X=R*W-D*B,K=D*W+R*B,U=(d?.024:.101)*(1-.9*Z),ne=(d?.008:.006)+U*(d?.84:.58),H=d&&q%3===1?M:q===E?co:S,oe=(d?.74:.17)*Z*Z;if($.push([X,ne,K,U*.64,H,oe,U]),!(!a||q===0||q===E)){for(const ce of[-1,1]){const L=ce*U;d?w([[X-D*L*.82,ne,K+R*L*.82,.004,S,oe],[X+R*L*.49-D*L*1.83,ne+.004,K+D*L*.49+R*L*1.83,0,co,oe]],3,So):x(X-D*L*.49,ne+U*.48,K+R*L*.49,U*.104,M,U*.107,U*.11,oe)}d||x(X,ne+U*.64,K,U*.156,co,U*.11,U*.156,oe)}}a||!d?w($,a?d?4:7:3,So,(q,Z,W)=>Z===0&&!d?M:Z===3?P:W):v($,-D,R)}const A=d?.054:.135;if(w([[0,.002,0,0,P],[0,.028,0,k,S],[0,A*.83,0,k*.79,S],[0,A,0,0,M]],a?15:5,Xo,(F,C,R)=>C%3===1?M:R),a)for(let F=0;F<5;F++){const C=F*ks/5;x(.55*k*Math.cos(C),A*.91,.55*k*Math.sin(C),.086*k,co)}}if(e==="urchin"){const d=o?5317203:2108502,k=o?11159935:4353158,S=o?16757401:8182458;w([[0,0,0,0,d],[0,.126,0,.242,d],[0,.235,0,.23,d],[0,.332,0,.136,k],[0,.36,0,0,d]],a?15:5,Xo);const M=a?124:30;for(let P=0;P<M;P++){const A=-.327+1.32*(P+.45)/M,F=P*2.39996323,C=Math.cos(F)*Math.sqrt(1-A*A),R=Math.sin(F)*Math.sqrt(1-A*A),D=.389+.117*s(),T=P%5===0||P%7===0,I=[[.209*C,.168+.159*A,.209*R,a?.024:.064,d],[C*D*.72,.168+.72*A*D,R*D*.72,.013,T?S:k,.04],[C*D,.168+A*D,R*D,0,T?co:S,.096]];a?w(I,3,So):v([I[0],I[2]],-Math.sin(F),Math.cos(F))}}if(e==="cucumber"){const d=o?10043476:5795164,k=o?6561604:3358288,S=o?15829837:14920556,M=[],P=a?14:6;for(let A=0;A<=P;A++){const F=A/P,C=F*.88-.46,R=.07*Math.sin(Math.PI*F),D=Math.pow(Math.sin(F*Math.PI),.52),T=A===0||A===P?0:.043+.105*D,I=.088+.041*D+.016*Math.cos(F*8.2);if(M.push([C,I,R,T,d,.066*D,T*1.06]),!(!a||T===0)){for(let $=-2;$<=2;$++){const E=.608*$+.08*s(),q=Math.cos(E),Z=Math.sin(E),W=.026+.037*s(),B=T*1.06;w([[C,I+q*T*.85,R+Z*B*.85,.026,k,.066*D],[C-.006,I+q*(T+.012),R+Z*(B+.012),.015,S,.1],[C-.018,I+q*(T+W),R+Z*(B+W),0,co,.19]],4,Xo)}for(const $ of[-1,1])w([[C,I*.58,R+.66*T*$,.019,d],[C,.007,R+.78*T*$,0,S,.29]],4,Xo)}}w(M,a?12:6,So,(A,F,C)=>F>=4&&F<=8?k:C);for(let A=0;A<(a?10:6);A++){const F=A*ks/(a?10:6),C=Math.cos(F),R=Math.sin(F),D=[[.355,.118+.039*C,.039*R,.015,k],[.449,.119+.088*C,.088*R,.011,S,.47],[.5,.116+.1*C,.1*R,0,co,.95]];a?(w(D,4,So),x(.47,.119+.095*C,.095*R,.017,co,.016,.016,.72)):v(D,0,1)}}if(e==="anemone"){const d=o?10107254:1404277,k=o?16149108:3193247,S=o?16757621:9168831,M=o?16772531:16762317;w([[0,0,0,0,d],[0,.012,0,.205,d],[0,.14,0,.159,k],[0,.241,0,.256,d,.07],[0,.283,0,.21,k,.1],[0,.271,0,.086,S,.1],[0,.307,0,.056,M,.1],[0,.255,0,0,d,.1]],a?18:5,Xo,(A,F,C)=>A>3&&F%3===1?S:C);const P=a?36:15;for(let A=0;A<P;A++){const F=A>=P*.59,C=A*2.39996323,R=Math.cos(C),D=Math.sin(C),T=(s()-.5)*.151,I=(F?.13:.359)+s()*(F?.12:.123),$=.394+s()*.225+(F?.121:0),E=F?.114:.218,q=a?F?.028:.035:.051,Z=[[R*E,.246,D*E,q,d,.065],[R*E*1.17-D*T,.338,D*E*1.17+R*T,q*.94,k,.25],[R*I-D*T*.84,$*.84,D*I+R*T*.84,q*.62,S,.67],[R*I,$,D*I,q*.88,M,.95],[R*I*.985,$+.027,D*I*.985,0,M,1]];a?w(Z,5,new J(-D,0,R)):v([Z[0],Z[2],Z[4]],-D,R)}}const b=new pt;b.setAttribute("position",new Ke(n,3)),b.setAttribute("color",new Ke(r,3)),b.setAttribute("flex",new Ke(i,1)),b.computeBoundingBox();const{min:m,max:z}=b.boundingBox,g=1/Math.max(z.x-m.x,z.z-m.z);return b.applyMatrix4(new bt().makeScale(g,g,g).setPosition(-(z.x+m.x)*.5*g,-m.y*g,-(z.z+m.z)*.5*g)),b.computeVertexNormals(),b}const L1={damsel:{depth:.194,width:.079,fork:.118,spread:.146,eye:.042,back:1471150,flank:3072957,band:4307447,fin:4704222,belly:12516321,flash:14352367},anthias:{depth:.148,width:.067,fork:.128,spread:.181,eye:.038,back:14037848,flank:16746039,band:16755778,fin:16204624,belly:16768430,flash:16767862},wrasse:{depth:.104,width:.052,fork:-.024,spread:.083,eye:.026,back:1659997,flank:3714949,band:16540972,fin:3840387,belly:16772031,flash:7402222},arcticCod:{depth:.089,width:.043,fork:.049,spread:.092,eye:.034,back:6510952,flank:9930116,band:10921377,fin:7825783,belly:15199194,flash:16773053},notothen:{depth:.122,width:.094,fork:-.027,spread:.101,eye:.036,back:3753539,flank:8554067,band:11835747,fin:9728077,belly:16768429,flash:14214547}};function E1(e,t,a){const s=L1[e],o=vt(t),{fork:n,spread:r,eye:i,back:c,flank:l,band:u,fin:f,belly:h,flash:y}=s,w=e==="damsel",x=e==="anthias",p=e==="wrasse",v=e==="notothen",b=e==="arcticCod",m=s.depth*(.95+.1*o()),z=s.width*(.94+.12*o()),g=mn(),d=b?.018:p?-.012:-.007,k=v?.94:p?.65:.79,S=[[-.291,.003,m*.22,z*.25],[-.224,.004,m*.31,z*.32],[-.164,.008,m*(w?.61:.49),z*.51],[-.054,.011,m*.78,z*.74],[.065,.009,m*.94,z*.89],[.164,.007,m,z],[.253,.009,m*(v?1:.93),z*.98],[.341,.009,m*k,z*(v?1:.84)],[.423,.005,m*(v?.58:.41),z*(v?.78:.57)],[.477,d-.008,m*.19,z*.28],[.5,d,m*.076,z*.14]],M=(W,B)=>{if(B>.78)return c;if(B<-.52)return h;if(v&&W<.44&&B>-.4){const X=Math.sin(39*W+B*3.6)+.57*Math.cos(62*W-B*7.8);if(X>.46)return c;if(X<-.7)return y}if(p&&W<.35){if(!a&&B>0)return u;const X=.17*Math.sin((W-.01)*22);if(Math.abs(B-X)<.24)return u;if(B<X)return B<-.41?h:y}return W>.23&&W<.3&&B<.67&&(x||w)?u:B>.42?l:B<-.22?v?u:h:u};g.profile(a?S:[S[0],S[3],S[5],S[7],S[10]],M,a?16:6);const P=-.241,A=W=>-.5+(n>0?n*(1-Math.abs(W)**1.86):-n*Math.abs(W)**1.92),F=a?[-1,-.85,-.57,-.27,0,.27,.57,.85,1]:[-1,-.55,0,.55,1];g.skin("y",F.map(W=>{const B=A(W),X=P-(P-B-.014)*Math.abs(W)**.83;return[r*W,(B+X)*.5,0,(X-B)*.5,.012-.01*Math.abs(W)]}),(W,B)=>Math.abs(W)>.88*r?y:B<-.56?c:B>.24?f:l,a?6:4);function C(W,B,X,K,U,ne=0){const H=B*m*K,oe=[H,W,0,X,.012],ce=[H+B*U*.72,W-.027,0,X*.88,.007],L=[H+B*U,W-.043+ne,0,X*.44,.003];g.skin("y",a?[oe,ce,L]:[oe,L],(N,Q)=>N===L[0]?x?u:y:Q<-.5?c:f,a?6:3)}if(b?(C(.178,1,.077,.8,.064),C(.022,1,.071,.81,.046),C(-.146,1,.086,.43,.042),C(-.114,-1,.112,.35,.047),a&&C(.053,-1,.074,.66,.045)):(C(.041,1,.235,.55,m*(v?.69:.8)),a&&(v||x)&&C(.203,1,.056,.76,m*.81,.039),C(-.037,-1,.15,.47,m*.62)),a)for(const W of[-1,1]){const B=v?.184:p?.085:.105,X=z*.84;g.skin("z",[[W*X,.183,-.012,.026,.027],[W*(X+B*.39),.108,-.022,.059,v?.07:.03],[W*(X+B*.81),.037,-.046,.063,v?.096:.032],[W*(X+B),-.027,-.06,.024,v?.076:.012]],(H,oe,ce)=>Math.abs(H)===X+B?y:oe<-.3||ce<-.49?f:v?u:l,6),g.skin("y",[[-.71*m,.146,.039*W,.037,.012],[-1.04*m,.085,.052*W,.034,.008],[-(x?1.71:1.19)*m,x?-.105:.014,.064*W,.009,.003]],H=>Math.abs(H)>1.14*m?y:f,4);const K=m*(v?.425:.3)+.005,U=z*(v?.846:.724),ne=U+.28*i;if(g.skin("z",[[(U-.44*i)*W,.343,K,1.19*i,1.15*i],[ne*W,.343,K,1.14*i,1.11*i],[(U+.34*i)*W,.346,K,.97*i,.94*i],[(U+.64*i)*W,.346,K,.66*i,.66*i]],(H,oe,ce)=>Math.abs(H)<=ne?y:ce<-.34?4534342:991032,10),g.oval(.346+.26*i,K+.3*i,W*(U+.659*i),i*.29,i*.28,i*.11,16775647,5),g.skin("y",[[-.44*m,.273,.84*z*W,.004,.004],[.011,.241,.99*z*W,.008,.005],[.45*m,.259,.886*z*W,.005,.004]],(H,oe)=>oe>0?y:c,4),w||x||v)for(let H=0;H<4;H++){const oe=.14-.054*H,ce=H%2?y:w?8449535:u,L=m*(.36+.075*Math.sin(H*2))+.007,N=z*(.928-.05*H)*W;g.skin("z",[[N-.006*W,oe,L,.011,.007],[N+.004*W,oe,L,.009,.006]],ce,4)}}a&&b&&g.skin("y",[[-.002,.468,0,.005,.003],[-.046,.462,0,.002,.001]],h,4);const R=g.geometry().toNonIndexed();R.deleteAttribute("eyeFold"),R.deleteAttribute("normal"),R.computeBoundingBox();const{min:D,max:T}=R.boundingBox,I=1/(T.x-D.x);R.applyMatrix4(new bt().makeScale(I,I,I).setPosition(-.5*I*(T.x+D.x),-.5*I*(T.y+D.y),-.5*I*(T.z+D.z)));const{color:$,position:E}=R.attributes,q=new Float32Array($.count*3),Z=new Float32Array($.count);for(let W=0;W<$.count;W++)q[W*3]=$.getX(W),q[W*3+1]=$.getY(W),q[W*3+2]=$.getZ(W),Z[W]=Math.max(0,(-E.getX(W)-.06)/.44)**1.56;return R.setAttribute("color",new ct(q,3)),R.setAttribute("flex",new ct(Z,1)),R.computeVertexNormals(),R}const jr=Math.PI*2,{sin:Rt,cos:Zo}=Math,pa=(e=0,t=0,a=0)=>new J(e,t,a),Zt=(e,t,a)=>pa(Zo(e)*t,a,Rt(e)*t),j1={kelp:[4804653,5866309,11710004,15978853],sugar:[5388841,9004833,12752940,16768378],grass:[4547385,2459223,8303680,13823361],wrack:[5714210,8869156,12092720,15912537],red:[5839160,10429261,15093094,16753537],halimeda:[1402972,4560203,9291604,14347417]};function I1(e,t,a){const s=vt(t),[o,n,r,i]=j1[e].map(d=>new Ee(d)),c=jr*s(),l=s()*.33;if(e==="kelp"||e==="sugar"){const d=.5+.5*Rt(c);n.lerp(new Ee(2318159),.65*d),r.lerp(new Ee(8627017),.76*d)}n.lerp(r,l),r.lerp(i,l*.67);const u=[],f=[],h=new Ee(9723950),y=pa(),x=pa(0,e==="grass"?.021:.053,0);function p(d,k,S){for(const{point:M,color:P}of[d,k,S])u.push(M.x,M.y,M.z),f.push(P.r,P.g,P.b)}function v(d,k,S,M,P,A){const F=k.clone().sub(d).normalize(),C=pa(0,0,1).cross(F).normalize(),R=F.clone().cross(C);function D(I){const $=jr*I/P,E=C.clone().multiplyScalar(Zo($)).addScaledVector(R,Rt($)),q=A.clone().multiplyScalar(.88+.12*Zo($));return[{point:d.clone().addScaledVector(E,S),color:q},{point:k.clone().addScaledVector(E,M),color:q}]}let T=D(0);for(let I=1;I<=P;I++){const $=D(I);p(T[0],$[0],T[1]),p(T[1],$[0],$[1]),T=$}}if(v(y,x,.03,.019,a?6:3,o),a&&e!=="grass")for(let d=0;d<6;d++){const k=c+jr*d/6,S=Zt(k,.038,.026);v(x,S,.012,.008,3,o),v(S,Zt(k+.25,.064+.019*Rt(3*k),.003),.008,.002,3,o)}function b(d,k,S,M=0){const P=[];for(let A=0;A<=d;A++){const F=A/d,{spine:C,angle:R,width:D,fold:T,tone:I}=S(F),$=Zt(R,D,0),E=Zt(R+Math.PI/2,D,0);let q;for(let Z=0;Z<=k;Z++){const W=2*Z/k-1,B=Math.abs(W),X=M*(Rt(41*F+1.4*W+c)+.36*Zo(19*F-3*W)),K=C.clone().addScaledVector($,W*(1+.22*X*B)).addScaledVector(E,T*(1-B)+B**3*X),U=I.clone().lerp(i,a?(.09+.05*W+.06*X)*B:.05);Z===k/2&&k>1&&U.multiplyScalar(1.14);const ne={point:K,color:U};A&&Z&&q&&(p(q,P[Z-1],P[Z]),p(P[Z],P[Z-1],ne)),q=P[Z],P[Z]=ne}}}if(e==="kelp"){const d=Zt(c,.037,.24+.1*s());v(x,d,.019,.014,a?6:3,o.clone().lerp(n,.5));const k=d.clone().add(pa(.043,.095,.012));b(a?4:1,a?4:1,M=>({spine:d.clone().lerp(k,M),angle:0,width:.014+.12*M,fold:.27*(1-M),tone:n.clone().lerp(r,.34*M)}));const S=7+Math.floor(3*s());for(let M=0;M<S;M++){const P=2*M/(S-1)-1,A=k.clone().add(pa(.112*P,0,0)),F=(.73-.18*Math.abs(P))*(.83+.23*s()),C=.25+.34*s(),R=M*2.4+c,D=(.024+.024*s())*(a?1:1.15),T=s()*.34;b(a?13:4,a?2:1,I=>{const $=P*(.14*I+.14*I*I)+.032*I*Rt(7*I+R),E=F*I-C*I**3*(.24+.56*P*P),q=.127*I*Rt(R)+.16*I**2+.053*I*Rt(6*I+R);return{spine:A.clone().add(pa($,E,q)),angle:I*(.94*Rt(4*I+R)+.6*P),width:D*(.54+.55*Rt(2.8*I)-.41*I**7),fold:.24*I*Zo(5*I+R),tone:n.clone().lerp(r,.2+T+.41*Rt(2.41*I))}},.19)}}else if(e==="sugar")for(const d of[1,-1]){const k=d===1?1:.52+.24*s(),S=Zt(d*.76,.043,.126*k);v(x,S,.017,.012,a?5:3,o.clone().lerp(n,.4));const M=d*(.26+.36*s()),P=.095+.035*s(),A=c+d;b(a?30:12,a?6:1,F=>{const C=Zt(M,d*(.19*F+.085*F*F),.91*F-.05*F**4).add(pa(.042*F*Rt(8*F+A),.004*F*Zo(41*F+A),.076*F*Zo(9*F+A))),R=(.13+.91*Rt(Math.PI*F)**.58+.1*F)*(1+.11*Rt(29*F+A));return{spine:S.clone().addScaledVector(C,k),angle:M+.54*Rt(6*F+A)+F*.75,width:P*R*k,fold:.12+.101*Zo(38*F+A),tone:n.clone().lerp(r,.26+.48*F+.14*Rt(14*F+A))}},.25)}else if(e==="grass")for(let d=-1;d<=1;d++){const k=pa(d*.058,.013,.013*d);d&&(a?v(x,k,.012,.011,4,o):p({point:x,color:o},{point:k,color:o},{point:y,color:o}));for(let S=0;S<6;S++){const M=c+2.4*S+d*1.91,P=.1+.067*S+.13*s(),A=.7+.27*s()-.031*S,F=s();!a&&S%2||b(a?8:4,a?2:1,C=>({spine:k.clone().add(Zt(M+.17*Rt(5*C),P*C*C,A*C-.061*S*C**3)),width:(a?.013:.022)*(1-.4*C**12),angle:M+1.57+1.1*C*Rt(3*C+M),fold:.28,tone:o.clone().lerp(n,Math.min(1,C*5)).lerp(r,.23+.54*C).lerp(h,S>2?F*C**11:0)}))}}else if(e==="wrack")for(let d=0;d<4;d++){const k=c+d*2.4,S=.68+.24*s(),M=.13+.28*s(),P=A=>x.clone().add(Zt(k+.28*Rt(6*A+k),M*A**1.42,A*S));b(a?6:3,a?2:1,A=>({spine:P(A),angle:k+1.2*A,width:(a?.023:.036)*(1.1-.78*A),fold:.36,tone:o.clone().lerp(r,A)}));for(let A=0;A<6;A++){const F=P(.17+A*.133),C=k+A*2.4,R=.14+.095*s(),D=T=>F.clone().add(Zt(C,R*T*(1.28-.45*T),R*T*(.54+.36*T)));if(!(!a&&A===0)&&(b(a?4:1,1,T=>({spine:D(T),angle:C+.93+T,width:(a?.024:.042)*(1-.56*T),fold:0,tone:n.clone().lerp(r,.24+.68*T)})),!!a)){for(let T=0;T<4;T++){const I=D(.16+.19*T),$=C+(T%2?1:-1)*1.13;b(2,1,E=>({spine:I.clone().add(Zt($,R*.43*E,R*.45*E)),angle:$+.82,width:.021*(1-.72*E),fold:0,tone:n.clone().lerp(i,.23+.36*E)}))}if(A>=3){const T=D(.65);v(D(.49),T,.004,.019,3,r),v(T,D(.8),.019,.004,3,r.clone().lerp(i,.43))}}}}else if(e==="red"){let d=function(k,S,M,P){const A=(.33-.05*P)*(.89+.25*s()),F=.087-.018*P,C=s()-.5,R=D=>k.clone().add(Zt(S,M*A*D,A*D)).add(Zt(S+1.57,.07*D*Rt(4*D+c+M),0));if(b(a?5:1,a?2:1,D=>({spine:R(D),angle:S+.61*C*D,width:F*(a?.31+.76*Rt((P===2?3.04:2.57)*D):.72+.15*D),fold:.32,tone:n.clone().lerp(r,.11+.3*P+.22*D)}),.32),P<2)for(const D of[-1,1])d(R(.95),S+.52*C,M*.68+D*(.43+.19*s()),P+1)};for(let k=0;k<4;k++)d(x,c+2.4*k,.3+.49*s(),0)}else{let d=function(k,S,M,P){const A=(.25-.026*P)*(.96+.24*s()),F=A*(.53+.17*s()),C=Zt(S,Zo(M),-Rt(M)),R=Zt(S,Rt(M),Zo(M)),D=(q,Z)=>k.clone().addScaledVector(C,F*q).addScaledVector(R,A*Z),T=n.clone().lerp(r,.13+.23*P),I={point:D(0,.49).add(Zt(S+1.57,.031,0)),color:T},E=(a?[[0,0],[.6,.06],[1,.5],[.9,.84],[.52,1],[0,.94],[-.52,1],[-.9,.84],[-1,.5],[-.6,.06]]:[[0,0],[1,.53],[.52,1],[-.52,1],[-1,.53]]).map(([q,Z])=>({point:D(q,Z),color:T.clone().lerp(i,.08+.24*Z)}));if(a)for(let q=0;q<E.length;q++)p(I,E[q],E[(q+1)%E.length]);else for(let q=1;q<E.length-1;q++)p(E[0],E[q],E[q+1]);if(P<3)for(const q of[-1,1])P===2&&q===1||d(D(q*.52,1),S+.48*(s()-.5),M*.61+q*(.17+.33*s()),P+1)};for(let k=0;k<2;k++)d(x,c+k*1.35,.18+.36*s(),0)}let m=0;for(let d=1;d<u.length;d+=3)m=Math.max(m,u[d]);const z=new Float32Array(u.length/3);for(let d=0;d<u.length;d+=3)u[d]/=m,u[d+1]=Math.max(0,u[d+1]/m),u[d+2]/=m,z[d/3]=u[d+1]**1.5;const g=new pt;return g.setAttribute("position",new Ke(u,3)),g.setAttribute("color",new Ke(f,3)),g.setAttribute("flex",new ct(z,1)),g.computeVertexNormals(),g.computeBoundingSphere(),g}const _1={staghorn:[[6369619,14637398,16751729,16772029],[5252963,11357099,15699140,14743807],[5584197,12282177,16761700,16773567]],table:[[6434885,13456732,16749673,16769968],[5123675,9913486,15435446,16767934],[2704988,3574931,8770992,16773024]],boulder:[[3885399,5670488,10077277,16772485],[3879257,5399961,4639162,16773022],[5779272,11817552,16750947,16767384]],fan:[[5514564,12399712,16411232,16764551],[4268114,9061276,14513605,16436707],[6828076,13261098,16755519,16771999]],sponge:[[7482161,14568228,16747568,16767595],[6367556,12004951,16745065,16759158],[7029290,12941858,16107064,16771734]],vase:[[4481141,8695742,13232342,16776419],[6050650,12233876,15850671,16775389],[5657200,10262963,13882072,16187373]],whip:[[6763322,12344119,16359248,16772543],[6500690,12670321,16357002,16772057],[5324107,12360567,16241818,16775901]],soft:[[7615815,13526110,16750192,16770743],[6502739,12940178,16233139,16773591],[6570048,14054454,16759123,16773561]]},Ir=Math.PI*2,ua=Math.PI*(3-Math.sqrt(5)),kt=(e,t,a)=>new J(Math.cos(e)*t,a,Math.sin(e)*t),ao=(e,t,a)=>e.clone().lerp(t,a);function ff(e,t,a,s=!1){const o=vt(t),n=vt(t^12854687),r=_1[e],[i,c,l,u]=r[Math.floor(o()*r.length)].map(B=>new Ee(B)),f=Ir*o(),h=[],y=[],w=s?new Map:null,x=[];function p(B){if(w){const U=w.get(B);if(U!==void 0){x.push(U);return}x.push(w.size),w.set(B,w.size)}const{p:X,c:K}=B;h.push(X.x,X.y,X.z),y.push(K.r,K.g,K.b)}function v(B,X,K){p(B),p(X),p(K)}function b(B,X){for(let K=0;K<B.length;K++){const U=(K+1)%B.length;v(B[K],X[K],B[U]),v(B[U],X[K],X[U])}}function m(B,X){for(let K=0;K<B.length;K++)v(B[K],X,B[(K+1)%B.length])}function z(B,X){return Array.from({length:B},(K,U)=>X(U*Ir/B,U))}function g(B,X,K,U,ne,H,oe=4,ce){const L=X.clone().sub(B).normalize(),N=(Math.abs(L.z)<.8?new J(0,0,1):new J(1,0,0)).cross(L).normalize(),Q=N.clone().cross(L),le=(we,Pe,fe)=>z(oe,pe=>({p:we.clone().addScaledVector(N,Pe*Math.cos(pe)).addScaledVector(Q,Pe*Math.sin(pe)),c:fe})),re=le(B,K,ne);if(!U)return m(re,{p:X,c:H});const he=le(X,U,H);b(re,he),ce&&m(he,{p:X.clone().addScaledVector(L,U*.92),c:ce})}function d(){const B=new J,X=(U,ne,H,oe,ce,L)=>{const N=(le,re,he)=>z(3,we=>({p:kt(we+f,re,0).add(le),c:he})),Q=N(ne,oe,L);b(N(U,H,ce),Q),v(Q[0],Q[2],Q[1])},K=kt(f,.063,.54);a?g(B,K,.085,.024,i,l,5,u):X(B,K,.085,.028,i,u);for(let U=0;U<6;U++){const ne=f+Ir*(U+.3*o())/6,H=.22+.096*o(),oe=.167+.148*o(),ce=kt(ne,H,oe),L=ao(i,c,.5+.43*o()),N=ao(l,u,.43+.38*o()),Q=ce.clone().add(kt(ne-.56,.127+.055*o(),.162+.1*o())),le=ce.clone().add(kt(ne+1.73,.122+.049*o(),.16+.18*o()));if(!a){g(B,ce,.087,.056,i,L,3),X(ce,Q,.065,.025,L,N),X(ce,le,.052,.019,c,u);continue}const re=kt(ne-.22,H*.52,oe*.7);g(B,re,.076,.061,i,L,5),g(re,ce,.067,.044,L,c,5);for(const he of[Q,le]){const we=ce.clone().lerp(he,.55).add(kt(ne,.038,-.014));g(ce,we,.048,.035,c,l,5),g(we,he,.037,.016,l,N,5,u);for(let Pe=0;Pe<4;Pe++){const fe=ce.clone().lerp(we,.12+.27*Pe),pe=ne+Pe*ua+.51*n(),ie=fe.clone().add(kt(pe,.072,.046+.069*n())),de=ie.clone().add(kt(pe,.012,.039+.06*n()));g(fe,ie,.024,.017,c,l,3),g(ie,de,.018,.01,l,N,3,u)}}for(let he=0;he<3;he++){const we=he===0?re:he===1?ce:K.clone().multiplyScalar(.52+.28*n()),Pe=we.clone().add(kt(ne+1.2*he,.053,.092+.095*n()));g(we,Pe,.036,.017,c,l,3,u);const fe=we.clone().lerp(Pe,.51);g(fe,fe.clone().add(kt(ne+he*1.63,.063,.081)),.02,.01,l,N,3,u)}}}function k(){const B=a?24:12;for(let X=0;X<3;X++){const K=f+X*ua,U=(X===0?.39:.32)*(.94+o()*.15),ne=.134+.108*X,H=kt(K,.162+.035*o(),ne),oe=ao(c,l,.09+.18*X),ce=ao(i,c,.38+.29*X),L=fe=>U*(1+.16*Math.sin(3*fe+K)+.106*Math.cos(5*fe+f)+.066*Math.sin(8*fe-f)),N=(fe,pe)=>kt(fe,pe*L(fe),pe*(.027*Math.sin(2*fe+K)+.029*Math.sin(fe-K)+.02*Math.cos(4*fe+K)+.042*pe)).add(H),Q=(fe,pe,ie,de)=>z(B,ve=>({p:N(ve,fe).add(new J(0,pe,0)),c:ao(ie,de,.5+.5*Math.sin(5*ve+K))})),le=Q(1,-.006,l,u),re={p:H.clone().add(new J(0,-.068,0)),c:i};if(g(new J,H.clone().add(new J(0,-.043,0)),.087,.048,i,c,a?6:3),!a){const fe=Q(.87,-.038,ce,c).filter((pe,ie)=>ie%2===0);for(let pe=0;pe<fe.length;pe++){const ie=fe[pe],de=fe[(pe+1)%fe.length],ve=le[2*pe+1];ve.p.y+=.027+.017*Math.cos(2*pe+K),ve.c=u,v(ie,le[2*pe],ve),v(ie,ve,de),v(de,ve,le[(2*pe+2)%B])}m(fe.reverse(),re),m(le,{p:H,c:ce});continue}const he=Q(.94,-.033,ce,c);m(he.slice().reverse(),re),b(he,le);const we=Q(.945,.011,u,l),Pe=Q(.65,.009,oe,c);b(le,we),b(we,Pe),m(Pe,{p:H,c:ce});for(let fe=0;fe<32;fe++){const pe=K+fe*ua,ie=.93*Math.sqrt(fe/32),de=N(pe,ie),ve=de.clone().add(kt(pe,.048*ie*ie,.026+.052*n()));de.y-=.012,g(de,ve,.024,.011,oe,ao(c,l,.23+.77*ie),3,u)}}}function S(){const B=a?36:12,X=a?20:5,K=.5+.112*o(),U=kt(f,.108,0);let ne;for(let H=0;H<X;H++){const oe=H/X,ce=z(B,L=>{const N=.084*Math.sin(3*L+f)+.044*Math.sin(5*L-f),Q=oe*Math.PI*.5,le=Math.cos(L)*Math.cos(Q),re=Math.sin(L)*Math.cos(Q),he=4.3*le+f,we=4.9*re+f*.75,Pe=.85*Math.sin(2*we+.7*he)+.92*Math.cos(he+we),fe=14*Q+1.6*Math.sin(2.1*he+.93*Math.sin(we)-Q*4)+1.66*Math.cos(we+1.37*Math.sin(he+we))+Pe,pe=Math.sin(fe)*.5+.5,ie=ao(l,u,.42+.3*Math.cos(we+he*.72)),de=pe>.49?ao(c,ie,(pe-.49)/.51):ao(i,c,pe/.49),ve=(.388+N+.101*Math.sin(Math.PI*oe)+.038*pe)*Math.cos(Q),Ce=(K+.037*pe+N*.89*Math.sin(oe*Math.PI))*Math.sin(Q);return{p:kt(L,ve,Ce).addScaledVector(U,oe),c:H===0?i:de}});ne&&b(ne,ce),ne=ce}m(ne,{p:U.clone().setY(K+.018),c})}function M(){const B=(o()-.5)*.36,X=new J(0,.107,0);g(new J,X,.048,.031,i,c,a?6:3);const K=a?12:8,U=a?6:4,ne=(oe,ce)=>{const L=oe*1.185+.048*Math.sin(oe*8+ce*9+f),N=ce*(.608+.058*Math.cos(f+7*oe)+.034*Math.sin(21*oe));return new J(Math.sin(L)*N+B*ce*ce,.105+Math.cos(L)*N,ce*(.069*Math.sin(f+3*oe+ce*2.5)+.028*Math.sin(oe*7+f)))},H=(oe,ce,L,N,Q)=>{if(a)return g(oe,ce,L,.74*L,N,Q,3);const le=new J(ce.y-oe.y,oe.x-ce.x,0).normalize(),re=(Pe,fe,pe)=>({p:Pe.clone().addScaledVector(le,fe),c:pe}),he=re(oe,L,N),we=re(ce,L*.7,Q);v(he,we,re(ce,-L*.7,Q)),v(he,re(ce,-L*.7,Q),re(oe,-L,N))};for(let oe=0;oe<=K;oe++){const ce=2*oe/K-1;for(let L=0;L<U;L++){const N=L/U,Q=(L+1)/U,le=ne(ce,N),re=ne(ce,Q),he=ao(c,l,N),we=Q===1?u:ao(c,l,Q);if(H(le,re,(a?.022:.026)*(1-.69*N),he,we),oe<K&&L>0){const Pe=(oe+L)%2===0?.74:-.31;if(H(le,ne(ce+2/K,N+Pe/U),a?.007:.012,he,we),a){const fe=le.clone().lerp(re,.24),pe=ne(ce+(n()>.5?1:-1)/K,Q+.054);if(g(fe,pe,.011,.004,he,l,3,u),L>2){const ie=Q+.079,de=ne(ce+.83/K,ie);g(le.clone().lerp(re,.64),de,.007,0,l,u,3)}}}}}}function P(B){const X=B?1:a?6:4,K=B?a?24:9:a?9:5;for(let U=0;U<X;U++){const ne=f+ua*U,H=B||U===0?0:.21+.037*o(),oe=B?.27+.065*o():U===0?.153:.096+.045*o(),ce=B?.94:U===0?.62:.31+.24*o(),L=B?.57+.12*o():.82,N=re=>kt(ne,H*(.53+.99*re)+.04*re*re,ce*re);let Q;const le=(re,he,we,Pe=!1)=>{const fe=z(K,(pe,ie)=>{const de=.075*Math.sin(pe*3+ne+re)+.053*Math.sin(pe*5+ne),ve=oe*he*(1+de),Ce=B?Math.round(re*14):U,je=Pe&&(ie+Ce)%2===0?ao(we,u,.57):we;return{p:N(re).add(kt(pe,ve,re*re*ce*.031*Math.sin(pe*3+f))),c:je}});Q&&b(Q,fe),Q=fe};if(!a)le(0,.65,i),B&&(le(.31,1.02,c),le(.64,1.07,l),le(.87,.91,l)),le(1,L,l),le(.985,L*.72,u);else{if(le(0,.63,i),B)for(let re=1;re<=13;re++){const he=re/14,we=.63+.427*Math.sin(he*Math.PI)+.012*Math.cos(re*2.6);le(he,we,ao(c,l,he),!0)}else le(.22,.96,c),le(.54,.88,c,!0),le(.82,1.03,l),le(.92,.81,l,!0);le(1,L,u),le(.98,L*.76,l),le(.86,L*.7,i)}m(Q,{p:N(.61),c:i.clone().multiplyScalar(.23)})}}function A(){for(let B=0;B<3;B++){const X=f+ua*B,K=.69+o()*.27,U=H=>kt(X,H*(.206+.086*Math.sin(6*H+X)),K*H).add(kt(X+1.57,H*.087*Math.sin(H*7+f),0)),ne=a?14:6;for(let H=0;H<ne;H++){const oe=H/ne,ce=U(oe),L=U((H+1)/ne),N=(a?.02:.025)*(1-.52*oe),Q=ao(c,l,oe),le=ce.clone().lerp(L,H===0?0:-.093);if(g(le,L,N,.92*N,H===0?i:Q,H+1===ne?u:Q,a?5:3,H+1===ne?u:void 0),a)for(let re=0;re<4;re++){const he=ce.clone().lerp(L,re*.21+.08);g(he,he.clone().add(kt(ua*(H*4+re),.032,.012)),.011,0,Q,u,3)}}}}function F(){for(let X=0;X<6;X++){const K=f+ua*X,U=X===0?.03:.176+.061*o(),ne=X===0?.46:.24+.18*o(),H=kt(K,U*.8,ne*.61),oe=kt(K,U,ne),ce=ao(c,l,.12+.36*o());g(kt(K,.052,0),H,.088,.062,i,c,a?6:3),g(H,oe,.069,.057,c,ce,a?6:3);for(let L=0;L<(a?5:3);L++){const N=K+L*ua,Q=oe.clone().add(kt(N,.082,.075+.092*n()));if(!a){g(oe,Q,.046,0,ce,u,3);continue}const le=oe.clone().lerp(Q,.61);g(oe,le,.04,.029,ce,l,5),g(le,Q,.032,.043,l,l,5,u);for(let re=0;re<4;re++){const he=Q.clone().add(kt(re*ua+N,.052,.042));g(Q,he,.023,0,l,u,3)}}}}switch(e){case"staghorn":d();break;case"table":k();break;case"boulder":S();break;case"fan":M();break;case"sponge":P(!1);break;case"vase":P(!0);break;case"whip":A();break;case"soft":F();break}const C=new pt,R=new Ke(h,3);C.setAttribute("position",R),C.setAttribute("color",new Ke(y,3)),C.computeBoundingBox();const D=C.boundingBox,T=D.getSize(new J),I=vt(t^3787642)(),$=e==="staghorn"?.703+.114*I:e==="table"?.457+.078*I:e==="boulder"?.548+.106*I:void 0,E=1/Math.max(T.x,$?0:T.y,T.z),q=$?$/T.y:E,Z={staghorn:0,table:0,boulder:0,fan:.55,sponge:.08,vase:0,whip:1,soft:.41}[e],W=new Float32Array(R.count);for(let B=0;B<R.count;B++){const X=R.getY(B)-D.min.y;W[B]=Z*(X/T.y)**2,R.setXYZ(B,R.getX(B)*E,X*q,R.getZ(B)*E)}return w?C.setIndex(x):(C.setAttribute("flex",new Ke(W,1)),C.computeVertexNormals()),C.computeBoundingBox(),C.computeBoundingSphere(),C}function*$1(e,t,a,s,o){const n=vt(s),{site:r,habitat:i}=a,c=new Ee,l=new bt,u=new J,f=new _a(Mn,Mn,Jo,Jo);f.rotateX(-Math.PI/2);const h=f.getAttribute("position"),y=new Ke(new Float32Array(h.count*3),3),w=new Ee(i.rock),x=new Ee(i.sand),p=new Float32Array(h.count);yield;const v=Mn/Jo;if(a.homes.length)for(const A of r.residents){if((A.id&511)===0&&(yield),A.refuge||A.path)continue;const C=A.size*.72/v,R=(A.x-r.x)/v+Jo*.5,D=(A.z-r.z)/v+Jo*.5,T=Math.max(0,Math.ceil(R-C)),I=Math.min(Jo,Math.floor(R+C));for(let $=Math.max(0,Math.ceil(D-C));$<=Math.min(Jo,D+C);$++)for(let E=T;E<=I;E++){const q=((E-R)**2+($-D)**2)/(C*C);q<1&&(p[$*(Jo+1)+E]+=(1-q)**2)}}for(let A=0;A<h.count;A++){(A&1023)===0&&(yield);const F=h.getX(A),C=h.getZ(A),R=a.surface(F,C);h.setY(A,R-2e-5);const D=a.homes.length?.73-.27*Math.min(1,p[A]):t.key==="temperate-channel"&&F>-.08?.78:be.smoothstep(C+.047*Math.sin(46*F),.03,.24)*.47;c.copy(w).lerp(x,D).multiplyScalar((.9+n()*.18)*(.24+.76/(1+p[A]*.65))),y.setXYZ(A,c.r,c.g,c.b)}f.setAttribute("color",y),yield,f.computeVertexNormals();const b=new Yt(f,o,1);b.setMatrixAt(0,l.makeTranslation(r.x,r.y,r.z)),b.setColorAt(0,c.setHex(16777215)),b.name="reef-crest",e.add(b),yield;const m=new ja(1,0),z=m.getAttribute("position"),g=new Ke(new Float32Array(z.count*3),3);for(let A=0;A<z.count;A++){const F=.78+z.getY(A)*.16;g.setXYZ(A,F,F,F)}m.setAttribute("color",g);const d=a.homes.filter(A=>Math.abs(A.x-r.x)<.42&&Math.abs(A.z-r.z)<.42),k=new Yt(m,o,a.outcrops.length*5+1800+d.length*48);let S=0;const M=(A,F,C,R,D)=>{u.set(R,D,R*(.49+.52*n())),l.makeRotationY(n()*6.28).scale(u).setPosition(A,F,C),k.setMatrixAt(S,l),k.setColorAt(S++,c)};for(const A of a.outcrops)for(let F=0;F<5;F++){const C=(.28+n()*.55)*A.rx,R=A.angle+2.13*F+n();c.copy(w).lerp(x,n()*.49),M(A.x+Math.sin(R)*A.rx*.87,A.y-A.rise*(.67+.14*n()),A.z+Math.cos(R)*A.rz*.87,C,A.rise*(.43+.28*n()))}const P=a.homes.length?Array.from(a.specimens.values()):[];for(let A=0;A<1800;A++){(A&127)===0&&(yield);const F=A*2.4,C=Math.sqrt(n())*.407,R=C*Math.cos(F),D=C*Math.sin(F),T=D>.056&&D<.2&&Math.abs(R)<.25;if(d.some($=>Math.hypot($.x-r.x-R,$.z-r.z-D)<$.size*1.48))continue;const I=T?17e-5+n()*77e-5:6e-4+.009*Math.pow(n(),3);P.some($=>Math.hypot($.x-r.x-R,$.z-r.z-D)<$.size*1.04+I)||(c.copy(w).lerp(x,n()).multiplyScalar(.63+n()*.88),M(r.x+R,r.y+a.surface(R,D),r.z+D,I,I*(.23+.63*n())))}yield;for(const A of d)for(let F=0;F<48;F++){const C=F*2.4,R=(.44+n()*.75)*A.size,D=A.x+R*Math.cos(C),T=A.z+R*Math.sin(C),I=(.007+.069*n()**2)*A.size;c.copy(x).lerp(w,n()).multiplyScalar(.56+n()*.94),M(D,A.floor(D,T),T,I,.49*I)}return k.name="reef-rubble",k.count=S,e.add(k),k}function kn(e){const t={start:0,count:0};return e.setUsage(nt),(a,s)=>{s<=a||(t.start=a*e.itemSize,t.count=(s-a)*e.itemSize,e.updateRanges[0]=t,e.updateRanges.length=1,e.needsUpdate=!0)}}function _r(e){e.frustumCulled=!1;const t=e.instanceMatrix.array.slice(),a=e.instanceColor.array.slice(),s=e.count,o=new $o,n=new Ns,r=new bt,i=new Float32Array(s*6);e.geometry.boundingBox||e.geometry.computeBoundingBox();const c=new Float32Array(s),l=new Int32Array(s).fill(-1);for(let w=0;w<s;w++){const x=w*16;n.copy(e.geometry.boundingBox).applyMatrix4(r.fromArray(t,x)),n.min.toArray(i,w*6),n.max.toArray(i,w*6+3),c[w]=Math.max(Math.hypot(t[x],t[x+2]),t[x+5],Math.hypot(t[x+8],t[x+10]))*(e.name==="shelf-outcrops"||e.name.startsWith("reef-bank")?2.9:1.05)}const u=e.instanceMatrix,f=e.instanceColor,h=kn(u),y=kn(f);return(w,x)=>{let p=0,v=s,b=0;for(let m=0;m<s;m++){const z=m*16;if(o.center.set(t[z+12],t[z+13],t[z+14]),o.radius=c[m],n.min.fromArray(i,m*6),n.max.fromArray(i,m*6+3),!!w.intersectsBox(n)&&!(o.center.distanceToSquared(x)>Math.min(576,900*900*o.radius*o.radius))){if(l[p]===m){p++;continue}l[p]=m,v=Math.min(v,p),b=p+1;for(let g=0;g<16;g++)u.array[16*p+g]=t[z+g];f.setXYZ(p,a[3*m],a[3*m+1],a[3*m+2]),p++}}e.count=p,e.visible=p>0,h(v,b),y(v,b)}}function W1(e,t){const a=new gt({transparent:!0,depthWrite:!1,side:Y0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),s=new Yt(new _a(1,1).rotateX(-Math.PI/2),a,t);return s.name="substrate-contact",s.instanceMatrix.setUsage(nt),s.frustumCulled=!1,s.renderOrder=-9,e.add(s),s}function $r(e,t,a,s=!1,o=!1){return new gt({uniforms:{...e,daylight:{value:t},flow:{value:a}},defines:s?{BEDROCK:1}:o?{COLONY:1}:{},side:Ot,vertexColors:!0,vertexShader:`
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
    `})}function B1(e){const t=[],a=[],o=(h,y,w)=>Array.from({length:9},(x,p)=>{const v=p*Math.PI*2/9+.06*Math.sin(e+p*4.71),b=y*(1+.115*Math.sin(p*4+e)+.054*Math.cos(p*13.7+h));return new J(Math.cos(v)*b,h+w*Math.sin(p*5.67+e),Math.sin(v)*b)}),n=(h,y,w,x)=>{for(const p of[h,y,w])t.push(p.x,p.y,p.z),a.push(x,x,x)},r=o(0,.797,0),i=o(-.24,1.03,.176),c=o(-.61,1.3,.233),l=o(-1.85,1.86,.11),u=new J;for(let h=0;h<9;h++){const y=(h+1)%9;n(u,r[y],r[h],1);for(const[w,x]of[[r,i],[i,c],[c,l]])n(w[h],w[y],x[h],.82+.14*Math.cos(h*2.7)),n(w[y],x[y],x[h],.81+.11*Math.sin(h*2.5))}const f=new pt;return f.setAttribute("position",new Ke(t,3)),f.setAttribute("color",new Ke(a,3)),f.computeVertexNormals(),f}function N1(e,t,a){const s=new Yt(B1(e),a,t);return s.name="shelf-outcrops",s}const El=512,yn=new Set(["kelp","sugar","red","wrack","grass","halimeda"]),C0=new Set(["table","staghorn","boulder","whip","fan","soft","vase","sponge"]),ea=new Set(["damsel","anthias","wrasse","arcticCod","notothen"]),wn=new Set(["crab","lobster","shrimp"]),jl={kelp:.29,sugar:.28,red:.2,wrack:.15,grass:.21,halimeda:.09,fan:.072,soft:.12,whip:.13,anemone:.095,brittle:.033,star:.016,cucumber:.024};function O1(e,t,a){return ea.has(e)?E1(e,t,a):yn.has(e)?I1(e,t,a):C0.has(e)?ff(e,t,a):R1(e,t,a)}function hf(e,t,a,s){if(e.path)return w1(e,e.path,t,a,s);if(e.refuge)return T1(e,e.refuge,t,a,s);const o=e.kind==="notothen",n=t*(o?.24:.38)+.47*e.phase+e.id%2*3.14,r=.21*t+e.phase,i=o?.031:.118,c=o?.012:.053,l=.5+.5*Math.cos(1.9*r);return a.set(e.x+i*Math.cos(n),e.y+l*.009+.002*Math.sin(2*n),e.z+c*Math.sin(n)),Math.atan2(-c*Math.cos(n),-i*Math.sin(n))}function ai(e,t,a){if(a.set(e.x,e.y,e.z),ea.has(e.kind))hf(e,t,a);else{if(e.refuge)return F1(e,e.refuge,t,a);if(wn.has(e.kind)){const s=t*.39+e.phase,o=e.size*(.43*Math.sin(s)+.18*Math.cos(s*1.71)),n=e.kind==="shrimp",r=e.heading+(e.kind==="crab"?Math.PI*.5:0);a.x+=o*Math.cos(r),a.z-=o*Math.sin(r),n&&(a.y+=e.size*(.17+.08*Math.sin(4.13*s)+.48*Math.pow(Math.max(0,Math.cos(s)),6)))}}return a}function*q1(e,t,a,s,o,n){const r=yield*A1(t,a);yield;const{site:i,outcrops:c,residents:l,specimens:u,habitat:f}=r,h=be.clamp(.72+n*.26,.65,1.5),y=$r(s,o,h),w=$r(s,o,h,!1,!0),x=N1(a,c.length,$r(s,o,h,!0)),p=new bt,v=new J,b=new J,m=new Ee;for(const[me,j]of c.entries())v.set(j.rx,j.rise,j.rz),p.makeRotationY(j.angle).scale(v).setPosition(j.x,j.y,j.z),x.setMatrixAt(me,p),x.setColorAt(me,m.setHex(f.rock).multiplyScalar(.8+.28*Math.sin(me*5.1)));e.add(x),yield;const z=yield*$1(e,t,r,a,x.material);yield;const g=_r(x),d=_r(z);yield;const k=(yield*C1(e,r,x.material,a)).map(_r);yield;const S=new bt,M=W1(e,2048),P=kn(M.instanceMatrix),A=[],F=new Map,C=new Map,R=[],D=[],T=new Float32Array(l.length),I=new Float32Array(l.length),$=new Float32Array(l.length),E=new Float32Array(l.length),q=new Float32Array(l.length*2),Z=16;for(let me=0;me<l.length;me++){(me&1023)===0&&(yield);const j=l[me],O=j.kind;F.set(O,(F.get(O)??0)+1),j.stand&&C.set(O,(C.get(O)??0)+1),(ea.has(O)||wn.has(O))&&D.push(j);const se=yn.has(O)||C0.has(O);T[me]=yn.has(O)?Math.min(.017,j.size*.51):j.size*(se?.91:1.31),I[me]=j.y+j.size*(f.fauna.includes(O)?.023:.051),$[me]=(j.size*(j.stand?286:se?172:195))**2,E[me]=(j.size*(r.homes.length&&se?7.4:Z))**2,q[2*me]=Math.cos(j.heading),q[2*me+1]=Math.sin(j.heading)}yield;const W=new Uint32Array(c.length+1);for(let me=0;me<c.length;me++){for(const j of c[me].residents)!ea.has(j.kind)&&!wn.has(j.kind)&&R.push(j);W[me+1]=R.length}function B(me,j){const O=C.get(me)??0,ee=j?F.get(me)-O:F.get(me)+Math.min(El,6*O),se=C0.has(me)&&!jl[me],Y=it(a,me),ae=se?ff(me,Y,j,!0):O1(me,Y,j),ye=new Yt(ae,se?w:y,ee);ye.name="seafloor-"+me+(j?"-near":"-far"),ye.frustumCulled=!1,ye.instanceMatrix.setUsage(nt);const te=new vo(new Float32Array(ee*3),3);te.setUsage(nt),ye.instanceColor=te,ye.count=0,e.add(ye);const ge=ea.has(me),ue=ge||wn.has(me),ke={mesh:ye,colors:te,extras:0,mobile:ue,swimmer:ge,first:ee,end:0,rate:ge?-2:ue?-1:jl[me]??0,matrices:kn(ye.instanceMatrix),pigments:kn(te),ids:new Int32Array(ee).fill(-1)};return A.push(ke),ke}const X=new Map;for(const me of r.kinds){yield;const j=B(me,!1);yield,X.set(me,[j,B(me,!0)])}yield;const K=new $o,U=new Dn,ne=new bt,H=l.map(me=>X.get(me.kind)),oe=new Int32Array(l.length),ce=new Int32Array(c.length);let L=0,N=0,Q=0,le=0,re=-1;const he=l.filter(me=>!me.stand).length,we=new $o,Pe=D1(),fe=(me,j)=>H[me][+j].mesh.geometry,pe=new J,ie={point:pe,distance:0,phi:1,theta:0},de=new J;let ve=0;const Ce=-(c.length+1),je=l.find(me=>me.path?.guide);function Ge(me){if(me===Ce&&je)return{kind:"seafloor",key:"inspect/seafloor/shoal",species:"shoal",index:me,label:"Reef shoal"};const j=l[me];return{kind:"seafloor",key:"inspect/seafloor/"+me,index:me,species:j?.kind,label:j?ta[j.kind][0]:f.name}}function Oe(me,j){if(me===Ce&&je)ai(je,j,pe),ie.distance=.063,ie.phi=1.28,ie.theta=.025;else if(me<0){const O=c[-me-1]??i,ee=O===i;pe.set(O.x,O.y+(t.key==="polar-shelf"?.059:.024),O.z+(ee?.013:0)),ie.distance=ee?t.key==="reef-shelf"?.49:.38:Math.min(1.16,O.rx*1.41),ie.theta=ee?.13:O.angle,ie.phi=ee?1.23:.75,ee&&r.homes.length&&(pe.set(i.x,i.y+.046,i.z+.058),ie.phi=1.255,ie.theta=.046,ie.distance=.253)}else{const O=l[me];if(!O)return null;const ee=X.get(O.kind)[1].mesh.geometry;ee.boundingBox||ee.computeBoundingBox();const se=ee.boundingBox.max.y;if(ai(O,j,pe),ea.has(O.kind)||(pe.y+=se*O.size*.46),ie.distance=O.size*(yn.has(O.kind)?1.98:1.84),ie.theta=ea.has(O.kind)?.35:O.heading+(wn.has(O.kind)?.88:.17),ie.phi=ea.has(O.kind)?1.31:se<.46?.75:1.12,O.refuge){const Y=ea.has(O.kind);ie.distance=O.size*(Y?3.56:3.08);const ae=Pe(O,pe,O.refuge.home.yaw+(Y?.04:-.04),Y?1.36:1.19,ie.distance,R,fe,q);ie.theta=ae.theta,ie.phi=ae.phi}else O.lookout&&(ie.theta=.08,ie.phi=se<.46||O.size<.012?.47:.94)}return ie}const rt={pitch:0},ot=new bt;function tt(me,j,O,ee){const se=me.mesh.count++,Y=me.mobile||j.stand&&O!==j.size;if(!Y&&me.ids[se]===j.id)return;if(me.ids[se]=Y?-1:j.id,me.first=Math.min(me.first,se),me.end=se+1,me.swimmer)p.makeRotationY(ee),(j.refuge||j.path)&&p.multiply(ot.makeRotationZ(rt.pitch)),p.scale(v.setScalar(O)).setPosition(b),me.mesh.setMatrixAt(se,p);else{const ye=me.mesh.instanceMatrix.array,te=se*16,ge=O*(ee===j.heading?q[j.id*2]:Math.cos(ee)),ue=O*(ee===j.heading?q[j.id*2+1]:Math.sin(ee));ye[te]=ge,ye[te+2]=-ue,ye[te+5]=O,ye[te+8]=ue,ye[te+10]=ge,ye[te+12]=b.x,ye[te+13]=b.y,ye[te+14]=b.z}let ae=j.tint;if(j.refuge){const ye=j.refuge.home,te=((b.x-ye.x)*ye.sin+(b.z-ye.z)*ye.cos)/ye.size;te<.4&&(ae=be.smoothstep(te,-.23,.4)-1)}me.colors.setXYZ(se,j.phase,me.rate,ae)}function Ie(me,j,O,ee){const se=me.size,Y=me.id,ae=H[Y],ye=ae[0].swimmer,te=O===Y;let ge=me.heading;if(ee){if(!te){const ze=me.x-de.x,Te=me.y-de.y,$e=me.z-de.z;if(ze*ze+Te*Te+$e*$e>$[Y]*2+.24*.24*2)return}ye?ge=hf(me,j,b,rt):ai(me,j,b)}else b.set(me.x,me.y,me.z);const ue=b.distanceToSquared(de);if(!te&&(ue>$[Y]||(we.center.set(b.x,b.y+se*.38,b.z),we.radius=se*.98,!U.intersectsSphere(we))))return;const ke=ae[+(te||!me.stand&&ue<E[Y])];if(me.stand&&ue<1.21&&ke.extras+6<=El){ke.extras+=6;const ze=1-be.smoothstep(ue,.4,1.21);tt(ke,me,se*(1-.71*ze),ge);for(let Te=0;Te<6;Te++){const $e=me.phase+2.4*Te,Qe=se*(.23+.031*Te);b.set(me.x+Qe*Math.cos($e),me.y,me.z+Qe*Math.sin($e)),tt(ke,me,se*ze*(.28+.063*Math.cos($e)),$e)}}else tt(ke,me,se,ge);if(!me.stand&&((te||ue<(me.refuge||me.path?38025:8100)*se*se)&&(oe[L++]=Y),!ye&&ue<2401*se*se&&M.count<M.instanceMatrix.count)){const ze=T[Y];p.makeRotationY(ge).scale(v.set(ze,1,ze*.78)),p.setPosition(b.x,me.refuge?b.y+se*.015:I[Y],b.z),M.setMatrixAt(M.count++,p)}}function Ue(me,j,O=-1){ve=j,me.updateMatrixWorld(),de.copy(me.position),ne.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse);const ee=!ne.equals(S),se=ee||O!==re;if(re=O,ee){S.copy(ne),U.setFromProjectionMatrix(ne),g(U,de),d(U,de);for(let Y=0;Y<k.length;Y++)k[Y](U,de)}for(let Y=0;Y<A.length;Y++){const ae=A[Y];!se&&!ae.mobile||(ae.mesh.count=ae.extras=ae.end=0,ae.first=ae.ids.length)}if(se){M.count=L=Q=0;for(let Y=0;Y<c.length;Y++){const ae=c[Y],te=K.center.set(ae.x,ae.y,ae.z).distanceToSquared(de);if(te>361||(K.radius=Math.max(ae.rx,ae.rz)+.4,!U.intersectsSphere(K)))continue;te<180&&(ce[Q++]=Y);const ge=W[Y+1];for(let ue=W[Y];ue<ge;ue++)Ie(R[ue],j,O,!1)}le=M.count,N=L}else M.count=le,L=N;for(let Y=0;Y<D.length;Y++)Ie(D[Y],j,O,!0);M.visible=M.count>0,P(se?0:le,M.count);for(let Y=0;Y<A.length;Y++){const ae=A[Y];!se&&!ae.mobile||(ae.mesh.visible=ae.mesh.count>0,ae.matrices(ae.first,ae.end),ae.pigments(ae.first,ae.end))}}function Me(me){for(let j=0;j<L;j++){const O=l[oe[j]];ai(O,ve,b),ea.has(O.kind)||(b.y+=O.size*(yn.has(O.kind)?.42:.22)),me(O.id,b,O.size*.5,!1)}for(let j=0;j<Q;j++){const O=ce[j],ee=c[O];de.distanceToSquared(b.set(ee.x,ee.y,ee.z))>ee.rx*ee.rx*2.8&&me(-O-1,b,Math.min(ee.rx,ee.rz)*.71,!0)}}return{count:he,draws:A,choice:Ge,track:Oe,pick:Me,update:Ue,specimen:me=>me==="shoal"?je?Ce:-1:u.get(me)?.id??-1,name:f.name,site:i,residents:l}}const D0=`
  uniform sampler2D waves;
  uniform float seconds;
  uniform vec3 upperWater, midWater, deepWater;
  uniform vec4 beam;
`,U1=`
  ${D0}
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
`;function*V1(e){const t=e.index.array,a=e.getAttribute("position").array,s=e.getAttribute("normal"),o=s.array;o.fill(0);for(let n=0;n<t.length;n+=3){n%12288===0&&(yield);const r=3*t[n],i=3*t[n+1],c=3*t[n+2],l=a[c]-a[i],u=a[c+1]-a[i+1],f=a[c+2]-a[i+2],h=a[r]-a[i],y=a[r+1]-a[i+1],w=a[r+2]-a[i+2],x=u*w-f*y,p=f*h-l*w,v=l*y-u*h;o[r]+=x,o[r+1]+=p,o[r+2]+=v,o[i]+=x,o[i+1]+=p,o[i+2]+=v,o[c]+=x,o[c+1]+=p,o[c+2]+=v}yield,e.normalizeNormals(),s.needsUpdate=!0}function*Y1({scene:e,water:t,clock:a,profile:s,time:o,polar:n,lightTheme:r,rockSeed:i,currentSpeed:c=1,light:l}){const u={day:1,dawn:.68,dusk:.51,night:.18}[o]*(r?1.22:1),f=(d,k)=>new Ee(n?k:d).multiplyScalar(u),h=l?.direction??new J(0,1,0),y=be.clamp(l?.brightness??0,0,1),w=yield*sf();t.addEventListener("dispose",()=>w.dispose());const x={waves:{value:w},seconds:a,upperWater:{value:f(4966851,8505564)},midWater:{value:f(479334,868961)},deepWater:{value:f(134692,266017)},beam:{value:new Et(h.x,h.y,h.z,y)}};e.fog&&e.fog.color.copy(x.midWater.value);const p=new We(new ja(280,2),new gt({uniforms:x,side:Us,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 sight;
      void main() {
        sight = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }
    `,fragmentShader:U1}));p.name="underwater-scattering",p.renderOrder=-30,p.frustumCulled=!1,e.add(p);const v=t.onBeforeCompile;t.forceSinglePass=!0,t.customProgramCacheKey=()=>"subsurface-light",t.onBeforeCompile=(d,k)=>{v.call(t,d,k),Object.assign(d.uniforms,x),d.fragmentShader=D0+d.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 point = swellPosition.xy;
        vec4 ridges = texture2D(waves, point * 0.065 - 0.014 * seconds * waveDirection);
        vec4 wavelets = texture2D(waves, point * 0.225 + 0.18 * ridges.rg - 0.021 * seconds * waveDirection);
        float sunlight = smoothstep(0.42, 0.82, ridges.b * 0.63 + wavelets.b * 0.37);
        outgoingLight = outgoingLight * 0.26 + mix(midWater, upperWater, 0.15 + sunlight * (0.43 + 0.66 * beam.w));
        diffuseColor.a *= (1.0 - smoothstep(9.0, 27.0, length(vViewPosition))) * (0.74 + 0.42 * sunlight);
        #include <opaque_fragment>
      `)},yield;const b=new _a(A0,A0,P0,P0);yield,b.rotateX(-Math.PI/2);const m=b.getAttribute("position");for(let d=0;d<m.count;d++)(d&2047)===0&&(yield),m.setY(d,vn(s,m.getX(d),m.getZ(d)));yield*V1(b);const z=new zt({color:new Ee(J0(s).habitat.sand).multiplyScalar(.57*u),transparent:!0});z.onBeforeCompile=d=>{Object.assign(d.uniforms,x),d.vertexShader=`varying vec3 seafloor; varying float shoreTilt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        seafloor = (modelMatrix * vec4(position, 1.0)).xyz;
        shoreTilt = dot(normal, vec3(-0.65, 0.62, -0.44));
      `),d.fragmentShader=D0+`varying vec3 seafloor; varying float shoreTilt;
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
      `)},z.customProgramCacheKey=()=>"rippled-seabed";const g=new We(b,z);return g.renderOrder=-15,g.name="sand-and-caustics",e.add(g),yield,yield*q1(e,s,i,x,u,c)}function G1(e,t,a){const s=vt(t),o=e*Math.cos(Math.PI/8),n=new Ou(e,e*1.04,.24,8),r=[],i=[],c=[];function l(d,k,S,M,P,A){return r.push(d,k,S),i.push(M,P,A),r.length/3-1}function u(d,k,S){for(let M=0;M<S;M++){const P=(M+1)%S;c.push(d+M,k+M,k+P,d+M,k+P,d+P)}}const f=Math.PI*2,h=96,y=l(0,.12,0,1,.6,1),w=Array.from({length:h},(d,k)=>{const S=f*k/h,M=.5+.26*Math.sin(5*S)+.18*Math.cos(9*S)+.06*Math.sin(17*S),P=o/Math.cos(S%(f/8)-f/16),A=.066+.31*M+.13*s();return{x:Math.sin(S),z:Math.cos(S),base:P,reach:A,rise:.008+Math.pow(s(),3)*.114*M,cut:s()}}),x=6;for(let d=0;d<x;d++){const k=r.length/3;w.forEach(({x:S,z:M,base:P,reach:A,rise:F,cut:C},R)=>{const D=P+A*[0,.35,.76,.96,1.03,1.09][d],T=[.12,.12+F*.35,.12+F,.054+C*.047,-.008-.034*C,-.12][d];l(S*D,T,M*D,[1,.99,.8,.32,.11,.02][d],C,[1,.94,1,.9,.74,.44][d]),d===0&&c.push(y,k+R,k+(R+1)%h)}),d&&u(k-h,k,h)}const p=r.length/3-h,v=l(0,-.12,0,0,0,.18);for(let d=0;d<h;d++)c.push(p+(d+1)%h,p+d,v);for(let d=0;d<66;d++){const k=w[Math.floor(h*s())],S=d%3===0,M=k.base+k.reach*(S?1.36:.82)+(S?.73*s():0),P=k.x*M,A=k.z*M,F=Math.min((M-o)*.82,(S?.29:.18)*(.36+.64*s())),C=S?.011+s()*.043:.121+F*.38*s(),R=5+Math.floor(s()*3),D=r.length/3,T=s()*f;for(let $=0;$<2;$++)for(let E=0;E<R;E++){const q=T+f*E/R,Z=F*(.76+s()*.35)*($?.7:1),W=$?C+s()*F*.17:S?-.12:.032;l(P+Math.sin(q)*Z,W,A+Math.cos(q)*Z*.65,$?.83:.19,s(),$?.99:.55)}u(D+R,D,R);const I=l(P,C+F*.38,A,1,.94,1);for(let $=0;$<R;$++)c.push(I,D+R+$,D+R+($+1)%R)}n.clearGroups(),n.deleteAttribute("normal"),n.deleteAttribute("uv"),n.setAttribute("position",new Ke(r,3)),n.setAttribute("stratum",new Ke(i,3)),n.setIndex(c);const b=a.children.find(d=>d instanceof G0),m=b?.position.clone().normalize()??new J(.36,.87,.32).normalize(),z=be.clamp((b?.intensity??2.5)*.4,.11,1),g=new gt({fog:!0,uniforms:Vs.merge([Ys.fog,{uSun:{value:m},uSeed:{value:s()*35},uDay:{value:z},uRadius:{value:o}}]),vertexShader:`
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
      }`});return new We(n,g)}class H1{heights={value:null};grid=new Et;values=new Float32Array;water;source;version=-1;fit(t){const a=t.getAttribute("seaElevation"),s=a??t.getAttribute("position");if(this.water!==t||this.source!==s||a&&this.values!==a.array){this.heights.value?.dispose(),this.water=t,this.source=s,this.version=-1;const{width:o,height:n,widthSegments:r,heightSegments:i}=t.parameters;this.grid.set(r,i,r/o,i/n),this.values=a?a.array:new Float32Array(s.count),this.heights.value=new Ui(this.values,r+1,i+1,dd,pd)}if(this.version!==s.version){if(this.version=s.version,!a)for(let o=0;o<s.count;o++)this.values[o]=s.getZ(o);this.heights.value.needsUpdate=!0}}dispose(){this.heights.value?.dispose(),this.heights.value=null,this.water=void 0,this.source=void 0,this.values=new Float32Array}}const Ii=new WeakMap,X1=`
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
`;function df(e,t,a){const s=e>1.2,o=s?3.75:2.86,n=s?.91:.67,r=-1.17*e,i=new _a(o*2.36,o*1.02,23,11);i.translate(-o*.595-r,0,0);const c=i.getAttribute("position");c.setUsage(nt),i.setAttribute("color",new ct(new Float32Array(c.count*4).fill(1),4));const l=new zt({color:t?9023950:14743028,vertexColors:!0,transparent:!0,opacity:.28,depthWrite:!1,side:Ot,forceSinglePass:!0}),u=new Et(0,0,o,n);l.customProgramCacheKey=()=>a?"vessel-grid-3":"vessel-wash-3",l.onBeforeCompile=h=>{a?(h.uniforms.seaGrid={value:a.grid},h.uniforms.seaHeight=a.heights):h.uniforms.washFlow={value:u},h.uniforms.washOrigin={value:r},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        varying vec2 washLocal;
        uniform float washOrigin;
        ${a?`attribute vec4 stream;
        attribute float washPower;
        varying vec4 flowAtHull;
        varying float strengthAtHull;
        uniform highp sampler2D seaHeight;
        uniform vec4 seaGrid;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        washLocal = position.xy + vec2(washOrigin,0.0);
        ${a?X1:""}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)};const f=new We(i,l);return f.name="surface-vessel-wake",f.userData.washFlow=u,f.userData.washScale=e,f.renderOrder=4,f.rotation.x=-Math.PI/2,f.position.set(r,-.08,0),f}function K1(e,t,a,s){const o=e*.3,n=-e*.235,r=s?.619:t*.504;return{flying:!1,lamps:[{kind:"port",point:[-.058,a+.123,-r]},{kind:"starboard",point:[-.058,a+.123,r]},{kind:"masthead",point:[o,a+.388,0]},{kind:"masthead",point:[n,a+.766,0]},{kind:"aft",point:[s?-2.118:-e*.48,a+.084,0]},{kind:"maneuver",point:[n-.018,a+.893,0]}]}}function Z1(e,t){const a=s=>e?[.253,.015,s*.226]:[t?-.205:-.357,.148,s*(t?.895:.789)];return{flying:!0,lamps:[{kind:"port",point:a(-1)},{kind:"starboard",point:a(1)},{kind:"aft",point:e?[-1.071,.317,0]:[-.767,.05,0]},{kind:"beacon",point:e?[-1.027,.388,0]:[-.18,.17,0]},{kind:"beacon",point:e?[.06,-.178,0]:[-.068,-.11,0]}]}}const Q1={port:16719891,starboard:65382,masthead:16776177,aft:16776177,beacon:16717843,maneuver:16777215};function pf(e,t,a=1){const s=[],o=[],n=[],r=be.degToRad(e.flying?110:112.5);for(const{kind:y,point:w}of e.lamps){const x=y==="port"?-r:y==="starboard"?0:y==="masthead"?-r:-Math.PI,p=y==="port"?0:y==="starboard"||y==="masthead"?r:Math.PI;o.push(...w);const v=new Ee(Q1[y]);n.push(v.r,v.g,v.b),s.push(x,p,y==="aft"?r:0,y==="beacon"?1:y==="maneuver"?2:0)}const i=a>1?new qu:new pt,c=a>1?new vo(new Float32Array(a*16),16).setUsage(nt):void 0;c&&i.setAttribute("lampFrame",c),i.setAttribute("position",new Ke(o,3)),i.setAttribute("color",new Ke(n,3)),i.setAttribute("sector",new Ke(s,4));const l={value:1},u={value:0},f=new Uu({transparent:!0,vertexColors:!0,depthWrite:!1,size:.39,fog:!0});f.customProgramCacheKey=()=>c?"lamp-formation-v2":"civilian-position-lamps-v2",f.onBeforeCompile=y=>{Object.assign(y.uniforms,{beacon:l,maneuver:u,steady:{value:t||e.flying?1:0}}),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)};const h=new Ia(i,f);return h.name=e.flying?"aircraft-position-lights":"underway-position-lights",h.renderOrder=6,h.userData.dreamEmissionExcluded=!0,{lights:h,beacon:l,maneuver:u,plan:e,underway:t,transforms:c}}function J1(e=typeof window>"u"?void 0:window,t=()=>performance.now()/1e3){let a=-1/0,s=[];function o(n){const r=n.detail,i=r?.id;if(r?.reason!=="playing"||i!=="starboard"&&i!=="port"&&i!=="astern"&&i!=="doubt"){s=[];return}a=t()+.04,s=Wh(i)}return e?.addEventListener("sea-whistle-state",o),{active(){if(!s.length)return!1;const n=t()-a;for(const r of s)if(n>=r.start&&n<r.start+r.length)return!0;return!1},dispose(){s=[],e?.removeEventListener("sea-whistle-state",o)}}}const ec=`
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
`,Xe={bridgeGlass:18367062,lamp:50320005,topside:50331648,deck:67108864,submerged:83886080,canopy:102449748,stripe:132494178,vent:137381973,cabin:150994944,crate:167772160,bunting:184549376,airframe:201326592,wing:218103808,turbine:234881024,fan:251658240,airGlass:269824842,inlet:286598187,surveyWing:301989888,landingPad:321997649,spar:341932675},ep=`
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
`,tp=`
    vec3 incidentSky=vistaRadiance(vec3(east,abs(reflectedY),south))/light;
    float polish=1.-clamp(roughnessFactor,0.,1.);
    float share=(.31+.27*polish+.09*edge)*(.84+.16*detail);
    highSky=mix(highSky,incidentSky,share);
    horizon=mix(horizon,incidentSky,share*.78);
    // Below the horizon the reflected ray sees the ocean. The second
    // bounce is weaker and takes on the blue-green tint of the water.
    seaReturn+=incidentSky*vec3(.043,.074,.091)*(.72+.28*detail);
`,op=`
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
`,ap=`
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
`,sp=e=>`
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
    vec3 aperture=mix(vec3(.36,.83,.96),marineSky,.21);${e?op:""}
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
    vec3 seaReturn=mix(vec3(.013,.092,.173),marineSky,.055);${e?tp:""}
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
`,Il=`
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
`,mf=new WeakMap;function np(e){return mf.get(e)?.()}function ip(e,t,a,s){const o={value:0};e.userData.causticClock=o;const n=a?"SUB":s?"SHIP":"AIR",r={value:new J(s?.bridgeX??0,s?.bridgeZ??0,s?.id??0)};function i(l){Object.assign(l.uniforms,{bridge:r,marineTime:o}),l.defines={...l.defines,["MARINE_"+n]:1}}let c;mf.set(e,()=>c||(c=new Vi({side:e.side,colorWrite:!1}),a||(c.customProgramCacheKey=()=>"marine-glow-depth-"+n,c.onBeforeCompile=l=>{i(l),l.vertexShader=`attribute float finishId; uniform vec3 bridge; uniform float marineTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Il)}),c)),e.addEventListener("dispose",()=>{c?.dispose(),c=void 0}),e.customProgramCacheKey=()=>"maritime-finish-10-"+n+(Ri(e)?"-vista":""),e.onBeforeCompile=l=>{i(l);const u=Ri(e);u&&(l.uniforms.vistaProbe={value:u}),Object.assign(l.uniforms,{hullPlan:{value:new J(s?.length??1,s?.beam??1,s?.deckY??0)},marineNight:{value:t?1:0},marineSky:{value:e.userData.marineSky??new Ee(10731224)}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
        attribute float finishId;
        attribute vec3 curveNormal;
        varying vec4 paintPoint;
        varying vec3 curveView;
        uniform vec3 bridge;
        uniform float marineTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${Il}
        #ifdef USE_INSTANCING
          // Every ship and aircraft uses a uniform model scale.
          curveView=normalMatrix*(mat3(instanceMatrix)*curveNormal)/max(.00001,length(instanceMatrix[0].xyz));
        #else
          curveView=normalMatrix*curveNormal;
        #endif
        paintPoint=vec4(position,finishId);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+ep+ec+(u?Iu:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${ap}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor+=weight*(.54-.37*brush);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        // Keep a band of sky light across the changes of plane of the loft.
        // The geometric normal still defines each cut of the silhouette.
        if(dot(curveView,curveView)>.002) {
          vec3 profile=normalize(curveView);
          if(dot(profile,normal)<0.) profile=-profile;
          normal=normalize(mix(normal,profile,.57));
        }`).replace("#include <opaque_fragment>",sp(!!u)+`
#include <opaque_fragment>`)}}const si=[[-.94,-.7],[-.7,-1],[.32,-.93],[.73,-.58],[1,0],[.73,.58],[.32,.93],[-.7,1],[-.94,.7]],_l=[[-1,-.73],[-.83,-1],[.64,-1],[.96,-.64],[1,.41],[.76,.72],[.29,.72],[.03,1],[-.91,1],[-1,.77]],ut=[[-1,-.71],[-.83,-1],[.62,-1],[1,-.68],[1,.68],[.62,1],[-.83,1],[-1,.71]];function Ki(){const e=[],t=[],a=[],s=[],o=[],n=new Map,r=new Ee,i=new Map;function c(p,v){let b=i.get(p);b||(b=new Map,i.set(p,b));const m=b.get(v);if(m!==void 0)return m;const z=e.length/3;b.set(v,z);const[g,d,k]=p;r.setHex(v&16777215);const S=.87+.09*Math.min(1,Math.max(0,d+.35))+.045*Math.cos(g*1.62-k*2.2);e.push(g,d,k),t.push(r.r*S,r.g*S,r.b*S),a.push(v>>>24);const M=n.get(p);return M?o.push(...M):o.push(0,0,0),z}function l(p,v,b,m){s.push(c(p,m),c(v,m),c(b,m))}function u(p,v,b,m=!1){const z=p.length,g=p.map((d,k)=>{const S=p[k>0?k-1:m?z-1:0],M=p[k<z-1?k+1:m?0:z-1],P=new J().fromArray(M).sub(new J().fromArray(S)).normalize(),A=Math.abs(P.y)>.9?new J(1,0,0):new J(0,1,0),F=new J().crossVectors(P,A).normalize(),C=new J().crossVectors(P,F);return[0,1,2].map(R=>{const D=Math.PI*2*R/3;return new J().fromArray(d).addScaledVector(F,v*Math.cos(D)).addScaledVector(C,v*Math.sin(D)).toArray()})});for(let d=0;d<(m?z:z-1);d++){const k=g[d],S=g[(d+1)%z];for(let M=0;M<3;M++){const P=(M+1)%3;l(k[M],k[P],S[M],b),l(k[P],S[P],S[M],b)}}}function f(p,v,b,m,z,g,d,k,S,M,P,A=!0){const F=(I,$)=>p.map(([E,q])=>[v+E*m*.5*$,I,b+q*z*.5*$]),C=F(g,k),R=F(d,S),D=[v,d,b],T=[v,g,b];for(let I=0;I<p.length;I++){const $=(I+1)%p.length;l(C[I],R[I],C[$],M),l(C[$],R[I],R[$],M),P!==void 0&&(p===ns||p===ut?I>0&&$!==0&&l(R[0],R[$],R[I],P):l(D,R[$],R[I],P)),A&&l(T,C[I],C[$],M)}}function h(p,v,b,m,z,g){const d=[p,z,b-m/2],k=[v,z,b-m/2],S=[v,z,b+m/2],M=[p,z,b+m/2];l(d,S,k,g),l(d,M,S,g)}function y(p,v,b,m,z,g=0){const d=p.map(([P,A,F,C])=>Array.from({length:v},(R,D)=>{const T=D/v*Math.PI*2;return[P,A+F*Math.cos(T),g+C*Math.sin(T)]}));d.forEach((P,A)=>P.forEach((F,C)=>{const R=d[Math.max(0,A-1)][C],D=d[Math.min(A+1,d.length-1)][C],T=new J().fromArray(D).sub(new J().fromArray(R)),I=new J().fromArray(P[(C+1)%v]).sub(new J().fromArray(P[(C+v-1)%v]));n.set(F,I.cross(T).normalize().toArray())}));for(let P=1;P<d.length;P++){const A=d[P-1],F=d[P];for(let C=0;C<v;C++){const R=(C+1)%v,D=Math.cos((C+.5)/v*Math.PI*2),T=D>.49?b:D<-.49?z:m;l(A[C],A[R],F[C],T),l(A[R],F[R],F[C],T)}}const k=d.length-1,S=[p[k][0],p[k][1],g],M=[p[0][0],p[0][1],g];for(let P=0;P<v;P++){const A=(P+1)%v;l(M,d[0][A],d[0][P],m),l(S,d[k][P],d[k][A],b)}}function w(p,v,b,m){const z=p.map(([d,k])=>[d,k,v-b/2]),g=p.map(([d,k])=>[d,k,v+b/2]);for(let d=1;d<p.length-1;d++)l(z[0],z[d+1],z[d],m),l(g[0],g[d],g[d+1],m);for(let d=0;d<p.length;d++){const k=(d+1)%p.length;l(g[d],z[d],g[k],m),l(g[k],z[d],z[k],m)}}function x(p,v,b=!1,m){const z=new pt;z.setAttribute("position",new Ke(e,3)),z.setAttribute("color",new Ke(t,3)),z.setAttribute("curveNormal",new Ke(o,3)),z.setAttribute("finishId",new w0(a,1)),z.setIndex(s),z.computeVertexNormals();const g=new We(z,new ia({color:16251642,flatShading:!0,vertexColors:!0,roughness:.56,metalness:.09}));return ip(g.material,v,b,m),g.name=p,g}return{face:l,course:f,stripe:h,loft:y,fin:w,tube:u,finish:x}}const ns=[[-1,-1],[1,-1],[1,1],[-1,1]],$l=new WeakMap;function Zi(e,t,a){let s=$l.get(e);s||$l.set(e,s=new Map);let o=s.get(t);return o||(o=a(),o.geometry.userData.fleetPart=!0,s.set(t,o)),o.clone()}function gf(e,t,a,s,o="",n){if(n)return Zi(n,`hull:${o}:${e}:${t}:${a}:${s}`,()=>gf(e,t,a,s,o));const{face:r,course:i,stripe:c,tube:l,loft:u,finish:f}=Ki(),h=o==="expeditionary-aviation-dock",y=o==="stealth-littoral-corvette",w=o==="short-deck-aviation-ship"||o==="uncrewed-aviation-ship",x=o==="area-defense-destroyer",p=e&&!h,v=e?3.75:t?2.5:2.86,b=e?.91:t?.82:.67,m=h?.239:p?.2:t?.14:y?.067:.115,z=15132892,g=2109498,d=6388355,k=15893810,S=new Ee(a).lerp(new Ee(1979464),.49).getHex(),M=Xe.topside+(h?11680292:y?3492958:t?2511461:S),P=Xe.deck+(p?3952468:5399920),A=p?w?-.15:.19:h?.71:t?.4:y?.18:.035,F=p?.36:0,C=m+(p?.096:h?.185:0);function R(L,N,Q,le){const re=he=>L.map(([we,Pe,fe])=>[we,Pe+N*he,fe]);l(re(1),.00135,15265253,!0),le&&l(re(.48),9e-4,12899539,!0),L.forEach(([he,we,Pe],fe)=>{const[pe,,ie]=L[(fe+1)%L.length],de=Math.ceil(Math.hypot(pe-he,ie-Pe)/Q);for(let ve=0;ve<de;ve++){const Ce=he+(pe-he)*ve/de,je=Pe+(ie-Pe)*ve/de;l([[Ce,we,je],[Ce,we+N,je]],.00125,12964302)}})}const D=[[-.95,-.64],[-.83,-.91],[-.59,-1],[.27,-1],[.53,-.89],[.77,-.56],[.93,-.23],[1.03,0],[.93,.23],[.77,.56],[.53,.89],[.27,1],[-.59,1],[-.83,.91],[-.95,.64]];i(D,0,0,v,b,-.4,-.195,.69,.93,8731176,void 0,!0),i(D,0,0,v,b,-.195,-.112,.93,.945,2308422,void 0,!1),i(D,0,0,v,b,-.112,m-.022,.945,1,M,void 0,!1),i(D,0,0,v,b,m-.022,m,1,1.006,y?g:10203577,P,!1);function T(L,N,Q,le,re,he,we,Pe,fe=1,pe=ns){i(pe,L,N,re,he,Q,le,1,fe,we,Pe,!1)}function I(L,N,Q,le,re,he){c(L-Q/2,L+Q/2,N,le,re,he)}for(const L of[-1,1]){const N=b*.5*L,Q=e?[-.88,-.28,.32]:[-.54,-.21];for(const[le,re]of Q.entries()){const he=e?.47:.255,we=m-(e?.214:.15);if(T(re,N-L*.008,we,m-.038,he,.042,g,g),T(re,N,m-.045,m-.018,he+.04,.088,d,z),!(le===0&&L>0))if(le!==1)T(re,N+.01*L,we+.016,we+.082,he*.81,.084,k,16764065,.72,ut);else for(const Pe of[-1,0,1])T(re+Pe*he*.28,N+.012*L,we,m-.043,.014,.023,d,void 0)}}function $(L,N){I(L,0,.66,.53,N+.003,Xe.landingPad)}const E=C+.004;if(p){i(_l,0,0,4.18,1.22,m,m+.068,.88,1,g,d),i(_l,0,0,4.22,1.235,m+.068,C,1,1,z,P,!0);for(const L of[-.445,.065])c(-1.94,1.81,L,.018,E,z),c(-1.9,1.71,L-.04,.012,E,z);for(let L=0;L<11;L++)c(-1.65+L*.312,-1.47+L*.312,-.205,.029,E,16366686);for(const L of[-1.81,1.79])for(let N=0;N<5;N++)I(L,-.37+N*.08,.19,.04,E,z);for(const L of[-1.28,1.14]){const N=L<0?.335:.245;I(L,N,.52,.3,E,Xe.stripe),I(L,N,.465,.244,E+.003,7440010),I(L,N,.01,.244,E+.006,g)}for(let L=0;L<8;L++)I(-1.63+L*.401,-.54,.056,.035,E,Xe.lamp);for(const L of[-1.468,-1.106]){const Q=E+.003;T(L,.389,Q+.003,Q+.013,.062,.026,15244852,16763736,.94,ut),T(L-.012,.389,Q+.013,Q+.022,.026,.023,Xe.bridgeGlass,z,.86,ut);for(const le of[-1,1])for(const re of[-.02,.02]){const he=.389+le*.015,we=(ie,de)=>[L+re+.006*Math.cos(ie*Math.PI/4),Q+.006+.006*Math.sin(ie*Math.PI/4),de],Pe=[L+re,Q+.006,he],fe=Array.from({length:8},(ie,de)=>we(de,he)),pe=Array.from({length:8},(ie,de)=>we(de,he-le*.005));for(let ie=0;ie<8;ie++){const de=(ie+1)%8,ve=fe[ie],Ce=fe[de],je=pe[ie],Ge=pe[de];r(Pe,ve,Ce,g),r(ve,Ce,je,g),r(je,Ce,Ge,g)}}I(L+.014,.389,.021,.003,Q+.0134,z)}for(let L=0;L<3;L++){const N=-.84+.047*L,Q=.235;T(N,Q,C,C+.023,.039,.031,Xe.crate+(L===1?4159877:12151625),16305289),I(N,Q,.004,.03,C+.0234,z)}for(const L of[-1,1]){const N=L>0?-.93:-.14,Q=L>0?1.48:2.81;T(N,.541*L,m+.012,m+.043,Q,.086,Xe.vent,d),l([[N-Q*.49,m+.063,.587*L],[N+Q*.49,m+.063,.587*L]],.006,z)}}else if(h){$(-.71,m+.004),T(.57,0,m,C,1.57,.72,Xe.cabin+15525327,d,.88,ut),T(.53,0,m+.107,m+.153,1.55,.698,Xe.bridgeGlass,z,.99,ut),T(.46,0,m+.157,m+.175,1.46,.7,z,d);const L=m;for(const N of[-1,1])l([[-1.38,L,N*.29],[-1.56,L+.52,N*.286],[-1.04,L,N*.29]],.035,k),l([[-1.39,L,N*.29],[-1.36,L+.237,N*.29]],.014,g),l([[-1.55,L+.524,N*.295],[-1.55,L+.526,0]],.035,k),l([[-1.55,L+.5,N*.16],[-1.51,L+.205,N*.16]],.005,g),T(-.297,.216*N,L,L+.112,.137,.178,Xe.crate+(N>0?3111817:16228676),z,.98);T(-1.48,0,L+.1,L+.211,.3,.382,k,z,.83,ut),T(-1.46,0,L+.209,L+.29,.188,.248,Xe.bridgeGlass,16352562,.72,ut)}else if(t){T(-1.4,0,.19,.222,.69,.56,g,P);for(const L of[-1,1])l([[-1.03,.052,.21*L],[-1.61,.191,.21*L]],.018,d);$(-1.4,.226),I(-.64,0,.92,.64,E,g);for(const L of[-1,1])for(const[N,Q]of[-.87,-.44].entries()){const le=N===(L>0?0:1)?12215103:3832707;T(Q,L*.15,E,E+.17,.404,.245,Xe.crate+le,le);for(const re of[-.12,.12])I(Q+re,L*.15,.018,.24,E+.003+.17,13350277)}for(const L of[-1,1])l([[-.336,E,.31*L],[-.475,E+.46,.283*L],[-.657,E,.31*L]],.026,15444547),l([[-.477,E+.45,.285*L],[-.477,E+.45,0]],.032,15308078),l([[-.48,E+.42,L*.233],[-.89,E+.29,L*.226]],.006,g);l([[-.39,E+.373,0],[-.85,E+.42,0],[-1.02,E+.385,0]],.024,15181625),l([[-1.02,E+.38,0],[-1.02,E+.162,0]],.006,g)}else{$(-.93,E);const L=[[-1,-.98],[-.24,-.98],[.23,-.86],[.64,-.49],[1,0],[.64,.49],[.23,.86],[-.24,.98],[-1,.98]];T(.927,0,E-.006,E+.044,.966,.555,M,P,.973,L),T(.761,0,E+.044,E+.076,.38,.251,g,d,.92,ut);for(const N of[-1,1])I(.766,N*.08,.26,.011,E+.078,z);y&&T(-.2,0,E,E+.153,.842,.473,4215136,5926002,.71,ut)}const q=A,Z=F,W=C,B=p?.78:y?.727:.83,X=p?.29:h?.525:.415;T(q,Z,W,W+.152,B,X,Xe.cabin+(y?5333618:h?14407883:10793909),5335156,.88,ut),T(q+.066,Z,W+.152,W+.195,B*.82,X*.93,Xe.bridgeGlass,void 0,1.06,ut),T(q+.066,Z,W+.195,W+.218,B*.97,X*1.1,y?8953254:z,d,1,ut),T(q+.09,Z,W+.218,W+.29,B*.67,X*.88,Xe.bridgeGlass,void 0,1.07,ut),T(q+.09,Z,W+.29,W+.315,B*.82,X*1.05,y?d:z,9676456,.96,ut);for(const L of[-1,1])T(q+.024,Z+L*X*.478,W+.067,W+.132,B*.58,.032,Xe.vent,z),T(q+.27,Z+L*X*.34,W+.315,W+.347,.044,.04,g,d);const K=q-(p?.505:y?.51:.5);T(K,Z,W,W+.243,.255,X*.78,y?g:5465204,void 0,.76,ut),T(K,Z,W+.243,W+.282,.194,X*.59,y?8299431:k,void 0,1,ut),T(K,Z,W+.282,W+.329,.194,X*.59,Xe.vent,g,.92,ut);const U=q-.044;!y&&!p&&(T(q+.166,Z,W+.305,W+.359,.081,.081,g,d,.9),u([[-.075,.36,.016,.015],[-.049,.365,.06,.059],[0,.37,.075,.077],[.049,.365,.06,.059],[.075,.36,.016,.015]].map(([L,N,Q,le])=>[q+.18+L,W+N,Q,le]),8,z,z,z,Z)),T(U,Z,W+.315,W+.545,y||x?.297:.142,y||x?.188:.1,y?g:d,z,y?.62:.38),T(U,Z,W+.525,W+.7,.024,.024,g,z);for(const[L,N]of[.442,.545,.625].entries()){const Q=.29-L*.079;T(U,Z,W+N,W+N+.021,Q,.052,g,z);for(const le of[-1,1])T(U+le*Q*.42,Z,W+N+.02,W+N+.068,.018,.016,Xe.spar,Xe.spar)}if(T(U,Z,W+.699,W+.723,.039,.035,d,z),h||R(ut.map(([L,N])=>[q+.09+L*B*.37,W+.315,Z+N*X*.48]),p?.009:.012,.128,!1),!p){R(D.map(([Q,le])=>[Q*v*.491,m+(Q>.3&&!h&&!t?.03:0),le*b*.488]),h?.013:.016,h?.32:.221,!y&&!h);const L=v*.48,N=m+(!t&&!h?.045:0);l([[L,N,0],[L,N+.126,0]],.006,12044748),l([[L,N+.1,0],[L,N+.13,0]],.007,d);for(const Q of[-1,1]){const le=v*.414;if(T(le,Q*.066,N,N+.039,.064,.036,g,d),l([[le-.045,N+.038,Q*.066],[le+.045,N+.038,Q*.066]],.009,z),T(q+B*.343,Z+Q*X*.476,C+.013,C+.124,.056,.019,d,z),!t&&!h)for(const re of[.76])l([[re-.03,E+.078,Q*.064],[re-.03,E+.099,Q*.064],[re+.03,E+.099,Q*.064],[re+.03,E+.078,Q*.064]],.0045,z)}}for(const L of[-1,1]){const N=Z+L*X*.34;l([[q+.27,W+.342,N],[q+.322,W+.47,N]],.0045,6386308),l([[U,W+.653,Z],[q+.274,W+.381,N]],.003,2637129),l([[U,W+.678,Z],[K,W+.35,Z+L*X*.21]],.0029,2307907),l([[K,W+.328,Z+L*X*.21],[K,W+.36,Z+L*X*.21]],.007,11649983),l([[U,W+.522,Z],[U,W+.492,Z+L*.18]],.0065,d),l([[U,W+.492,Z+L*.18],[U,W+.588,Z+L*.18]],.004,z)}l([[U,W+.716,Z],[U,W+.832,Z]],.0045,g);const ne=(L,N)=>[U-L*.027,W+(N?.818:.754)-.003*L+(L===6&&!N?.021:0),Z],H=Array.from({length:7},(L,N)=>[ne(N,!1),ne(N,!0)]);for(let L=0;L<6;L++){const[N,Q]=H[L],[le,re]=H[L+1],he=Xe.bunting+(L===1?z:16088873);r(N,Q,re,he),r(N,re,le,he),r(N,re,Q,he),r(N,le,re,he)}const oe=K1(v,b,p?C:m,p);for(const{point:[L,N,Q],kind:le}of oe.lamps){if(le==="maneuver")continue;const re=p?C:m,he=le==="masthead"&&L<0,we=N+(he?.117:0),Pe=he?L-.018:L;if(le==="masthead"){const fe=p?.155:0,pe=N-.063;l([[Pe,re,fe],[Pe,pe,0],[Pe,we-.01,0]],.009,d),l([[Pe-.056,re,p?.228:-.114],[Pe,pe,0],[Pe+.056,re,p?.192:.114]],.0037,g),he&&l([[Pe,N-.018,-.085],[Pe,N-.018,.085]],.006,z)}else l([[Pe,re,Q],[Pe,we-.01,Q]],.006,d)}const ce=f(e?"flight-deck-and-island":"hull-and-wheelhouse",s,!1,{length:v,beam:b,deckY:m,bridgeX:A,bridgeZ:F,id:h?52:w?24:p?18:y?73:t?65:x?41:39});return ce.userData.navigationPlan=oe,ce}function vf(e,t,a){if(a)return Zi(a,`sub:${e}:${t}`,()=>vf(e,t));const{loft:s,course:o,fin:n,tube:r,stripe:i,finish:c}=Ki(),l=e?1.2:1.04,u=Xe.submerged,f=e?16292156:13787442,h=1717313,y=3692387,w=11322044;s([[-l,0,.056,.055],[-l*.94,0,.079,.078],[-l*.79,0,.124,.126],[-l*.63,0,.173,.178],[-l*.42,0,.198,.204],[.07,0,.211,.22],[l*.55,.002,.21,.216],[l*.78,.008,.195,.202],[l*.88,.013,.164,.171],[l*.946,.013,.12,.131],[l*.99,.014,.059,.059],[l,.014,.019,.019]],28,u+3560036,u+2637905,u+1386041);for(const x of[.594,.639]){const p=(x-.55)/.23;s([[l*x,.004,.214-p*.015,.22-p*.014],[l*(x+.013),.004,.213-p*.015,.219-p*.014]],20,f,f,f)}s([[-l-.049,0,.064,.066],[-l-.04,0,.081,.082],[-l+.039,0,.071,.073]],14,y,y,y),s([[-l-.054,0,.055,.055],[-l-.05,0,.055,.055]],12,h,h,h),s([[-l-.067,0,.011,.011],[-l-.054,0,.024,.024]],10,f,f,f),o(si,0,0,1.36*l,.235,.132,.228,1.23,.81,2900553,2241343);for(const x of[-1,1])i(-.48*l,.26*l,x*.075,.01,.231,12833471);for(const x of[-.34*l,.41*l])o(ut,x,0,.135,.124,.228,.239,1,.88,11648946,6455170,!1);o(ut,.108,0,.53,.18,.21,.267,1.22,.946,y,h,!1),o(ut,.112,0,.49,.173,.265,.36,1,.82,y,h,!1),o(ut,.112,0,.402,.143,.36,.37,1,.99,f,f,!1),o(ut,.112,0,.401,.14,.37,.396,1,.971,Xe.canopy,h,!1),o(ut,.112,0,.39,.13,.396,.428,1,.92,2506316,9480103,!1);for(const x of[.017,.148]){const p=x<.1?.53:.485;o(ns,x,0,.025,.019,.428,p,1,1,4216934,12897470,!1),o(ns,x,0,.032,.022,p,p+.012,1,1,12222545,15716769,!1)}for(const x of[-1,1]){for(const p of[-.44,-.26,-.08,.1,.28,.46])r([[p,.224,x*.081],[p,.261,x*.081]],.0032,w);r([[-.49,.237,x*.081],[-.44,.261,x*.081],[.46,.261,x*.081],[.5,.232,x*.081]],.0034,w);for(const p of[-.039,-.008])r([[p,.257,x*.097],[p,.402,x*.076]],.004,h);for(const p of[.28,.31,.34,.37]){const v=x*(.097-(p-.257)*.15);r([[-.039,p,v],[-.008,p,v]],.0034,w)}for(const p of[.07,.139,.208])o(ns,p,x*.064,.039,.009,.402,.417,1,1,Xe.canopy,h)}if(e){o(si,.128,0,.17,.64,.3,.331,.86,1,h,y);for(const x of[-1,1])i(.08,.14,x*.284,.024,.334,f)}else{o(si,.43,0,.17,.82,0,.041,.87,1,h,y);for(const x of[-1,1])i(.39,.452,x*.358,.026,.044,f)}for(const x of[-1,1]){const p=x*.112;s([[l*.793,.058,.025,.024],[l*.857,.058,.037,.036],[l*.906,.058,.03,.029]],8,y,y,y,p),s([[l*.906,.058,.021,.022],[l*.915,.058,.017,.017]],8,Xe.canopy,Xe.canopy,Xe.canopy,p)}return i(-.57*l,-.48*l,0,.062,.232,f),o(si,-l*.79,0,.245,.62,-.018,.015,.94,1,3429995,6523282),n([[-l*.91,.052],[-l*.68,.052],[-l*.77,.268],[-l*.88,.286]],0,.042,4941943),n([[-l*.88,-.25],[-l*.78,-.242],[-l*.69,-.055],[-l*.91,-.055]],0,.042,3295320),n([[-l*.885,.225],[-l*.754,.225],[-l*.768,.257],[-l*.884,.267]],0,.044,f),c("submersible-hull-and-sail",t,!0)}const rp=[[-.49,-.99],[-.3,-1.02],[.22,-.17],[.3,0],[.22,.17],[-.3,1.02],[-.49,.99],[-.18,.12],[-.18,-.12]],cp=[[-.25,-1],[-.08,-1.05],[.18,-.11],[.18,.11],[-.08,1.05],[-.25,1],[-.12,0]],lp=[[-.3,-.65],[-.09,-.68],[.26,-.1],[.26,.1],[-.09,.68],[-.3,.65],[-.05,0]];function yf(e,t,a,s,o){if(o)return Zi(o,`air:${e}:${t}:${a}:${s}`,()=>yf(e,t,a,s));const{loft:n,course:r,fin:i,tube:c,stripe:l,face:u,finish:f}=Ki(),h=e.includes("uncrewed"),y=e.includes("rescue"),w=y?16077601:15631926,x=14606294,p=7506070,v=2375249,b=Xe.airframe+2311256,m=Xe.airframe+new Ee(a).lerp(new Ee(13818847),.65).getHex(),z=/surveillance|patrol|relay|refueling|support/.test(e);if(t){const d=y?Xe.airframe+15226906:h?b:m;n([[-1.042,.11,.026,.03],[-.989,.11,.05,.042],[-.872,.11,.048,.046],[-.505,.081,.075,.074],[-.298,.052,.132,.139],[-.21,.041,.177,.174],[-.103,.037,.196,.189],[.178,.039,.211,.202],[.312,.026,.198,.198],[.458,.002,.148,.168],[.567,-.018,.098,.115],[.617,-.03,.052,.062],[.63,-.026,.013,.016]],16,d,d,b),n([[.174,.116,.112,.192],[.25,.11,.136,.204],[.383,.102,.13,.196],[.5,.076,.11,.163],[.568,.042,.078,.11],[.596,.018,.044,.067]],14,Xe.airGlass,Xe.airGlass,v),c([[.201,.243,0],[.335,.25,0],[.477,.207,0],[.567,.136,0],[.608,.051,0]],.013,x);for(const k of[-1,1]){c([[.193,-.106,k*.165],[.191,.128,k*.205],[.199,.234,k*.085]],.012,x),c([[.433,.014,k*.19],[.402,.141,k*.192],[.401,.214,k*.073]],.0095,p),r(ut,.021,k*.186,.264,.051,-.069,.143,.975,1,d,p);for(const S of[-.045,.087])r(ut,S,k*.209,.111,.022,.038,.136,1,.97,Xe.canopy,v);c([[-.062,.003,k*.216],[.058,.003,k*.216]],.009,v),c([[-.046,-.036,k*.211],[.098,-.036,k*.211]],.018,w),c([[-.327,-.186,.217*k],[-.25,-.207,.217*k],[.319,-.207,.217*k],[.393,-.167,.217*k]],.023,v);for(const S of[-.089,.248])c([[S,-.188,k*.22],[S,-.089,k*.16],[S,-.066,k*.124]],.018,p);n([[-.244,.174,.039,.038],[-.195,.184,.07,.072],[-.022,.194,.072,.074],[.096,.192,.046,.051]],9,p,p,v,.117*k),n([[-.294,.188,.036,.041],[-.205,.175,.045,.044]],9,v,v,v,.117*k),r(ns,.481,k*.076,.055,.042,-.108,-.088,1,.94,v,p)}r(ut,.03,0,.217,.21,.169,.267,1,.75,p,v),r(ut,.03,0,.075,.075,.245,.33,1,.7,v,p);for(const k of[-.744,-.675]){const S=k<-.7?.062:.067;n([[k,.098,S,S],[k+.045,.096,S+.004,S+.004]],10,w,w,w)}i([[-1.044,.056],[-.826,.091],[-.982,.361],[-1.069,.369]],0,.055,b),i([[-1.062,.309],[-.945,.309],[-.976,.357],[-1.065,.365]],0,.058,w),r(ut,-.732,0,.113,.459,.092,.115,1,.94,v,x);for(const k of[-1,1])r(ns,-.735,k*.194,.088,.049,.115,.12,1,1,w,w,!1);c([[-.974,.236,0],[-.974,.236,.075]],.023,p);for(let k=0;k<4;k++){const S=(R,D)=>[-.974+Math.cos(k*Math.PI/2)*R-Math.sin(k*Math.PI/2)*D,.236+Math.sin(k*Math.PI/2)*R+Math.cos(k*Math.PI/2)*D,.071],M=S(0,-.013),P=S(.168,-.019),A=S(.167,.011),F=S(0,.012),C=Xe.fan+(k%2===0?v:w);u(M,P,A,C),u(M,A,F,C),u(M,A,P,C),u(M,F,A,C)}r(ut,-1.027,0,.035,.032,.362,.38,1,.75,v,p)}else{r(z?cp:rp,0,0,1.7,z?1.84:1.65,-.025,.045,.96,1,b,(z?Xe.surveyWing:Xe.wing)+(h?6388620:10203068)),r(lp,-.5,0,.87,.88,.045,.08,.96,1,v,m);const k=h?Xe.airframe+4546424:m,S=z?.667:.832;if(n([[-.754,.052,.039,.044],[-.65,.034,.064,.075],[-.415,.028,.085,.112],[-.169,.032,.122,.147],[.05,.041,.14,.148],[.247,.043,.131,.135],[.434,.024,.099,.105],[.556,.017,.078,.086],[S-.044,.001,.026,.027],[S,0,.006,.006]],18,k,k,b),h||(n([[.013,.134,.044,.059],[.101,.146,.071,.081],[.193,.144,.089,.09],[.319,.126,.079,.078],[.402,.109,.052,.064],[.477,.083,.021,.032]],14,Xe.canopy,Xe.canopy,v),n([[.229,.141,.092,.092],[.244,.141,.091,.091]],12,p,p,v),c([[.036,.179,0],[.118,.225,0],[.2,.235,0],[.317,.211,0],[.455,.124,0]],.007,p)),z){i([[-.697,.046],[-.285,.061],[-.545,.354],[-.676,.358]],0,.051,b),i([[-.677,.271],[-.469,.271],[-.526,.333],[-.676,.335]],0,.053,w);for(const M of[-1,1])for(const P of[-.283,-.206,-.129,-.052,.025]){const A=.154+.089*Math.min(0,P);r(ut,P,M*A,.028,.074,.047,.014,1,.98,Xe.canopy,p)}}else for(const M of[-1,1])i([[-.71,.038],[-.273,.042],[-.534,.327],[-.677,.331]],.137*M,.026,b),i([[-.681,.259],[-.48,.259],[-.531,.32],[-.675,.324]],.137*M,.029,w),i([[-.683,.218],[-.447,.218],[-.459,.235],[-.681,.235]],.137*M,.028,x);for(const M of[-1,1]){const P=(z?.352:.118)*M,A=z?-.068:.007,F=z?0:-.414;n([[F-.287,A,.052,.054],[F-.226,A,.065,.067],[F-.142,A,.086,.088],[F+.11,A,.088,.091],[F+.211,A,.067,.072]],12,p,p,v,P),n([[F+.207,A,.069,.074],[F+.224,A,.07,.074]],12,x,x,x,P),n([[F+.225,A,.058,.062],[F+.231,A,.052,.059]],12,Xe.inlet,Xe.inlet,Xe.inlet,P),n([[F-.328,A,.053,.053],[F-.273,A,.055,.057]],12,Xe.turbine+4477275,Xe.turbine+4477275,Xe.turbine+4477275,P),n([[F-.332,A,.045,.046],[F-.328,A,.046,.047]],10,1385515,1385515,1385515,P),z&&c([[F,A,P],[.071,.018,P]],.042,p)}for(const M of[-1,1]){const P=z?-.124:-.276,A=M*(z?.826:.72),F=q=>[z?.121+q:.162+q,.046,M*.17],C=q=>[P+q,.046,A],R=[F(0),F(-.022),C(.034),C(.063)];M<0&&R.reverse();const[D,T,I,$]=R;u(D,T,I,15068905),u(D,I,$,15068905),c([[P-.049,.046,A],[P-.081,.132,A+M*.069]],.014,p),l(P-.065,P+.057,A,.062,.047,15435067),l(P-.043,P+.082,A-M*.064,.037,.047,15787719);const E=p;r(ut,P-.081,A+M*.069,.024,.024,.129,.144,1,.77,E,E,!1)}}const g=f(t?"rotorcraft-cabin-and-boom":"wing-and-canopy",s);return g.userData.navigationPlan=Z1(t,z),g}function wf(e){if(e)return Zi(e,"rotor",()=>wf());const{course:t,finish:a}=Ki();t(ut,0,0,.113,.113,-.028,.042,1,.71,3162449,8821919);for(const s of[0,Math.PI*2/3,Math.PI*4/3]){const o=Math.cos(s),n=Math.sin(s),r=(i,c,l)=>{const u=(i+c)/2,f=(c-i)/2,y=[[-f,-.035],[f,-.012],[f,.06],[-f,.044]].map(([w,x])=>[w*o-x*n,w*n+x*o]);t(y,u*o,u*n,2,2,0,.018,1,1,l,l)};r(.031,.109,9546415),r(.109,.681,2965837),r(.681,.73,14936539),r(.73,.83,15319427)}return a("three-blade-rotor",!1)}function up(e,t){const a=Ii.get(e);if(a)return a.fit(t);const s=t.getAttribute("position"),o=e.geometry.getAttribute("position"),{width:n,height:r,widthSegments:i,heightSegments:c}=t.parameters;e.updateWorldMatrix(!0,!1);const l=e.matrixWorld.elements;if(!(Math.abs(l[9])<.001)){for(let u=0;u<o.count;u++){const f=o.getX(u),h=o.getY(u),y=l[0]*f+l[4]*h+l[12],w=l[1]*f+l[5]*h+l[13],x=l[2]*f+l[6]*h+l[14],p=be.clamp((y/n+.5)*i,0,i-1e-6),v=be.clamp((x/r+.5)*c,0,c-1e-6),b=Math.floor(p),m=Math.floor(v),z=p-b,g=v-m,d=m*(i+1)+b,k=d+i+1,S=d+1,M=k+1,P=z+g<=1,A=s.getZ(P?d:M),F=P?s.getZ(S)-A:A-s.getZ(k),C=P?s.getZ(k)-A:A-s.getZ(S),R=P?0:1,D=A+(z-R)*F+(g-R)*C,T=F*i/n*l[8]+C*c/r*l[10],I=l[9]-T;o.setZ(u,(D+.025-w)/(I>.001?I:l[9]))}o.needsUpdate=!0}}function fp(e,t,a,s){const o=e.getAttribute("position"),n=e.getAttribute("color"),r=e.getAttribute("waveDetail"),i=1/Math.max(.08,t.peakToTrough*.5);for(let c=0;c<o.count;c++){const l=Q0(t,o.getX(c),o.getY(c),s)*(r?.getX(c)??1),u=be.clamp(l*i,-1,1),f=Math.max(0,u-.2),h=Math.max(0,u+.3)*.085+f*f*.25,y=1+Math.min(0,u)*.26;o.setZ(c,l),n.setXYZ(c,a.r*y+h*.53,a.g*y+h*.77,a.b*y+h*.87)}o.needsUpdate=n.needsUpdate=!0}function hp(e,t){const a={value:0},{directionX:s,directionY:o}=t.components[0];return e.customProgramCacheKey=()=>"underwater-surface",e.onBeforeCompile=n=>{n.uniforms.crestTime=a,n.uniforms.waveDirection={value:new Dt(s,o)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      `)},a}function dp(){const e=[],t=[],a=[[[-.81,-.08,0],[-.58,-.01,.045],[-.35,.09,.065],[-.08,.12,.035],[.16,.07,0]],[[.23,.08,0],[.38,.055,.036],[.62,-.015,.026],[.79,-.09,0]],[[-.55,-.15,0],[-.36,-.11,.023],[-.18,-.1,0]]];for(const o of a)for(const[n,[r,i,c]]of o.entries()){const l=e.length/3;e.push(r,i-c,0,r,i+c,0),n&&(o[n-1][2]>0&&t.push(l-2,l,l-1),c>0&&t.push(l,l+1,l-1))}const s=new pt;return s.setAttribute("position",new Ke(e,3)),s.setIndex(t),s}const ga={horizontalSegments:72,verticalSegments:10,veilCount:5,maxCurtains:7,maxVertices:52045},Wr={base:.9,textureContribution:.26,darknessContribution:.06};function ni(e,t,a){const s=ga.verticalSegments+1,o=(ga.horizontalSegments+1)*s;return e*o+t*s+a}function pp(e){const t=ga.horizontalSegments,a=ga.verticalSegments,s=(t+1)*(a+1)*ga.veilCount,o=ga.maxVertices/ga.maxCurtains,n=new Float32Array(o*3),r=new Float32Array(o*2),i=new Uint8Array(o);let c=0;const l=[-2,-1,0,1,2];l.forEach((p,v)=>{for(let b=0;b<=t;b+=1){const m=b/t,z=m-.5,d=m*Math.PI*2+e.phase*.3,k=Math.pow(Math.max(0,Math.sin(m*Math.PI)),.48),S=Math.sin(d*1.8+e.phase*.22),M=(m-(.51+.1*Math.sin(e.phase)))/.121,P=Math.exp(-M*M),A=-e.width*.095*Math.sin(2.65*M)*P,F=z*e.width+e.lateralBend*(.42*Math.sin(2.45*d)+.21*S)+A,C=e.verticalSpan*(.23*Math.sin(d*1.16)+.1*Math.sin(d*2.9+S)+.035*Math.sin(d*5.5)+.21*P*Math.cos(2.1*M)),R=e.curvature*Math.sin(d*.84+e.phase*.19)+e.rippleDepth*Math.sin(2.45*d+S)+e.curvature*.4*P,D=e.verticalSpan*(.19+1.09*k)*(.92+.12*Math.cos(2.1*d)),T=p*e.thickness*(.14+.09*S);for(let I=0;I<=a;I+=1){const $=I/a,E=.8-$,q=F+E*e.verticalSkew*(.35+.38*S)+T*Math.sin(d),Z=C+E*D,W=R+T+E*e.rippleDepth*.095,B=c++;n[3*B]=q,n[3*B+1]=Z,n[3*B+2]=W,r[2*B]=m,r[2*B+1]=$,i[B]=v}}});const u=new Uint16Array(l.length*t*a*6),f=new Float32Array(o).fill(1),h=new Uint8Array(s);let y=0;function w(p,v,b){const m=y/3;if(h[b]){const z=c++;n[3*z]=n[3*b],n[3*z+1]=n[3*b+1],n[3*z+2]=n[3*b+2],r[2*z]=r[2*b],r[2*z+1]=r[2*b+1],i[z]=i[b],b=z}else h[b]=1;f[b]=.976+(m*17+e.layer*23)%9/8*.024,u[y++]=p,u[y++]=v,u[y++]=b}for(let p=0;p<l.length;p+=1)for(let v=0;v<t;v+=1)for(let b=0;b<a;b+=1){const m=ni(p,v,b),z=ni(p,v,b+1),g=ni(p,v+1,b),d=ni(p,v+1,b+1);(v+b+p)%2===0?(w(m,z,g),w(z,d,g)):(w(m,z,d),w(m,d,g))}const x=new pt;return x.name="fastnoise-domain-warp-spline-veils",x.setAttribute("position",new ct(n,3)),x.setAttribute("uv",new ct(r,2)),x.setAttribute("aVeilIndex",new ct(i,1)),x.setAttribute("aFacetShade",new ct(f,1)),x.setIndex(new ct(u,1)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere(),x}const mp=`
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
`;function gp(e,t){return new gt({name:"fastnoise-domain-warp-spline-aurora-material",uniforms:Vs.merge([Ys.fog,{uColor:{value:new Ee(e.color)},uAccentColor:{value:new Ee(e.accentColor)},uLowerEdgeColor:{value:new Ee(e.lowerEdgeColor)},uOpacity:{value:e.opacity},uTime:{value:0},uPhase:{value:e.phase},uWaveAmplitude:{value:e.waveAmplitude},uWaveSpeed:{value:e.waveSpeed},uDarkness:{value:t.darknessMultiplier},uProminence:{value:af(e.layer)}}]),vertexShader:`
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
      ${mp}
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
        float colorEnergy = ${Wr.base.toFixed(2)}
          + luminance * ${Wr.textureContribution.toFixed(2)}
          + uDarkness * ${Wr.darknessContribution.toFixed(2)};
        gl_FragColor = vec4(litHem * colorEnergy * vFacetShade, alpha);
        #include <fog_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,fog:!0,side:Ot,blending:Gs,toneMapped:!1})}function vp(e,t){const a=new Jt;a.name="fastnoise-domain-warp-aurora-engine";const s=t.visible?t.bands.slice(0,ga.maxCurtains).map((o,n)=>{const r=new We(pp(o),gp(o,t));return r.name=`${t.hemisphere}-snaking-aurora-${n+1}`,r.position.set(o.x,o.height,o.depth),r.rotation.y=o.tilt,r.rotation.x=o.pitch,r.rotation.z=o.roll,r.renderOrder=-14,r.frustumCulled=!1,Object.assign(r.userData,{baseX:o.x,baseY:o.height,baseZ:o.depth,baseRotationX:o.pitch,baseRotationY:o.tilt,baseRotationZ:o.roll,baseOpacity:o.opacity,phase:o.phase,lowerEdgeColor:o.lowerEdgeColor,layer:o.layer,hemisphere:t.hemisphere,lateralDrift:o.lateralDrift,verticalDrift:o.verticalDrift,depthDrift:o.depthDrift,primaryPeriod:o.primaryPeriod,secondaryPeriod:o.secondaryPeriod,veilCount:ga.veilCount}),a.add(r),r}):[];return e.add(a),{root:a,curtains:s,plan:t,source:"fastnoise-lite-domain-warp-mit-adaptation"}}function yp(e,t,a){if(!e)return;const s=a?0:Math.max(0,t);e.curtains.forEach((o,n)=>{const r=o.userData.phase,i=Math.sin(s/o.userData.primaryPeriod*Math.PI*2+r),c=Math.sin(s/o.userData.secondaryPeriod*Math.PI*2+r*.61+n*.37),l=Math.sin(s/(o.userData.primaryPeriod*.53)*Math.PI*2+r*1.29),u=i*.48+c*.33+l*.19;if(o.position.x=o.userData.baseX+(a?0:u*o.userData.lateralDrift),o.position.y=o.userData.baseY+(a?0:(c*.67+l*.33)*o.userData.verticalDrift),o.position.z=o.userData.baseZ+(a?0:(i*.48-c*.35+l*.17)*o.userData.depthDrift),o.rotation.y=o.userData.baseRotationY+(a?0:u*.018),o.rotation.x=o.userData.baseRotationX+(a?0:c*.021+l*.014),o.rotation.z=o.userData.baseRotationZ+(a?0:i*.018-c*.012),o.material instanceof gt){o.material.uniforms.uTime.value=s;const f=a?.94:.9+(u*.5+.5)*.1;o.material.uniforms.uOpacity.value=o.userData.baseOpacity*f}})}const Bt=Object.freeze({version:"ndcg-0.2-view-conditioned-native-color",sigmaRatios:Object.freeze([.012,.035,.075]),weights:Object.freeze([.65,.3,.05]),gain:.28,supportSigmas:3,taperStart:2.5,primaryPeriod:31,secondaryPeriod:47,luminanceKnee:.22,luminanceCeiling:.35});function wp(e){if(!Number.isFinite(e)||e<0||e>=Bt.supportSigmas)return 0;const t=Math.max(0,(e-Bt.taperStart)/.5),a=1-t*t*(3-2*t);return Math.exp(-.5*e*e)*a}function xp(e=.5){if(!Number.isFinite(e)||e<.25||e>.5)throw new RangeError("Invalid glow quadrature step");const t=[],a=Math.ceil(Bt.supportSigmas/e);let s=0;for(let o=-a;o<=a;o++)for(let n=-a;n<=a;n++){const r=wp(Math.hypot(n*e,o*e));r!==0&&(t.push({x:n*e,y:o*e,weight:r}),s+=r)}return Object.freeze(t.map(o=>Object.freeze({...o,weight:o.weight/s})))}const na=xp();function bp(e,t,a,s){if(s||!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(a))return 1;const o=Math.max(0,e);return 1+.02*Math.sin(o%Bt.primaryPeriod*Math.PI*2/Bt.primaryPeriod+t%(Math.PI*2))+.01*Math.sin(o%Bt.secondaryPeriod*Math.PI*2/Bt.secondaryPeriod+a%(Math.PI*2))}function Mp(e,t,a,s){if(!es(e)||!es(t)||!es(a)||!es(s))return 0;const o=e*a*s/(2*t);return Number.isFinite(o)?o:0}function Wl(e,t,a){return(t.x-e.x)*(a.y-e.y)-(t.y-e.y)*(a.x-e.x)}const es=e=>Number.isFinite(e)&&e>0,Br=e=>Number.isFinite(e)&&e>=0,Nr=(e,t)=>e.x-t.x||e.y-t.y;function xf(){return{sorted:[],hull:[]}}function kp(e,t=xf()){if(e.length<3)return 0;const{sorted:a,hull:s}=t,o=e.length<=16;for(let l=0;l<e.length;l++){const u=e[l];if(!Number.isFinite(u.x)||!Number.isFinite(u.y))return 0;let f=l;if(o)for(;f>0&&Nr(u,a[f-1])<0;)a[f]=a[f-1],f--;a[f]=u}o||(a.length=e.length,a.sort(Nr));let n=0;for(let l=0;l<e.length;l++){const u=a[l];(n===0||Nr(u,a[n-1])!==0)&&(a[n++]=u)}if(n<3)return 0;let r=0;for(let l=0;l<n;l++){const u=a[l];for(;r>=2&&Wl(s[r-2],s[r-1],u)<=0;)r--;s[r++]=u}const i=r;for(let l=n-2;l>=0;l--){const u=a[l];for(;r>i&&Wl(s[r-2],s[r-1],u)<=0;)r--;s[r++]=u}let c=0;for(let l=1;l<r;l++){const u=s[l-1],f=s[l];c+=u.x*f.y-u.y*f.x}return Number.isFinite(c)?Math.abs(c)*.5:0}function Sp(e,t,a,s,o,n){if(!es(e)||!es(t)||!es(n)||!Br(a)||!Br(s)||!Br(o))return 0;const r=Math.max(a*s,a*o,s*o);if(!Number.isFinite(r)||r<=0)return 0;const i=n*Math.sqrt(t/r);return!Number.isFinite(i)||i<=0?0:Math.min(e,i)}const Bl=Object.freeze({frequencyHz:.24,amplitude:.1}),Pi=Object.freeze({haloMeshesPerSubject:0,maxHaloMeshes:0,maxSourceTextureSize:2048,maxBufferPixels:8388608});function zp(e,t){return 1}function F0(e,t,a,s=1){if(!["ship","submarine","aircraft","creature"].includes(a))throw new RangeError("Unknown dream-emission kind");if(!["dawn","day","dusk","night"].includes(t))throw new RangeError("Unknown dream-emission time");if(!Number.isFinite(e))throw new RangeError("Invalid dream-emission seed");const o=vt(it(e,a,"dream-emission")),n=t!=="day";return Object.freeze({kind:a,enabled:n,haloStrength:n?Bt.gain:0,primaryPeriod:Bt.primaryPeriod,secondaryPeriod:Bt.secondaryPeriod,primaryPhase:o()*Math.PI*2,secondaryPhase:o()*Math.PI*2})}function bf(e){return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0}function Ap(e,t,a,s){const o=bp(t,e.primaryPhase,e.secondaryPhase,a),n=bf(s);if(a||!e.enabled||e.kind==="creature"||n===0||!Number.isFinite(t)||!Number.isFinite(e.primaryPhase)||!Number.isFinite(e.secondaryPhase))return o;const r=Bh(Math.max(0,t),e.primaryPhase,Bl.frequencyHz);return o+r*Bl.amplitude*n}function Nl(e,t){const a=e.userData.dreamEmission;a&&(a.movementIntensity=a.profile.kind==="creature"?0:bf(t))}function Ol(e){let t=e;for(;t;){if(!t.visible||t.userData.dreamEmissionAuthorized===!1)return!1;t=t.parent}return!0}function Pp(e,t){if(e===t.userData.ring||e===t.userData.wake||e.geometry instanceof cs)return!0;let a=e;for(;a&&a!==t;){if(a.userData.dreamEmissionExcluded===!0||/(?:wake|reaction|dream-emission-aura|contact-marker)/i.test(a.name))return!0;a=a.parent}return!1}function T0(e,t){if(Mf(e),!t.enabled||e.userData.dreamEmissionAuthorized===!1||![t.haloStrength,t.primaryPhase,t.secondaryPhase].every(Number.isFinite)||t.haloStrength<0||t.haloStrength>1)return;e.updateWorldMatrix(!0,!0);const a=e.matrixWorld.clone().invert(),s=new Ns,o=new bt,n=[];if(e.traverse(i=>{if(!(i instanceof We)||i instanceof Yt||i instanceof md||Pp(i,e))return;const c=i.material;(c instanceof ia||c instanceof zt)&&(i.morphTargetInfluences?.length||(n.push({mesh:i,material:c}),(!i.geometry.userData.fleetPart||!i.geometry.boundingBox)&&i.geometry.computeBoundingBox(),i.geometry.boundingBox&&(o.multiplyMatrices(a,i.matrixWorld),s.union(i.geometry.boundingBox.clone().applyMatrix4(o)))))}),!n.length||s.isEmpty())return;const r=s.clone();e.userData.dreamEmission={profile:t,parts:n,referenceBox:r,referenceSphere:r.getBoundingSphere(new $o),haloFactor:1,movementIntensity:0},e.userData.dreamEmissionHaloMeshes=0}function Mf(e){e.userData.dreamEmission&&(delete e.userData.dreamEmission,delete e.userData.dreamEmissionHaloMeshes)}function Cp(e,t,a){for(const s of e){const o=s.userData.dreamEmission;o&&(o.haloFactor=Ap(o.profile,t,a,o.movementIntensity))}}const Ss={maxGroups:6,maxIndividuals:48,maxBirds:24,maxPenguins:14,maxSeals:8,maxLargeAnimals:8},ql={winter:1,spring:.55,summer:0,autumn:0},ii={winter:0,spring:.45,summer:1,autumn:.7},Ul={winter:.08,spring:.82,summer:1,autumn:.52},Vl={winter:0,spring:.67,summer:1,autumn:.31},Yl={winter:.43,spring:.89,summer:1,autumn:.64},Or={winter:.28,spring:.9,summer:1,autumn:.62},Gl={winter:.32,spring:.82,summer:1,autumn:.74},Ci={"pelagic-island-arc":{climate:"ocean",proximityToLand:"coastal",iceEdge:!1,candidates:[["dolphin",8],["shark",5],["turtle",5],["manta",5],["whale",4,ql],["seabird",12]]},"western-tropical-passage":{climate:"ocean",proximityToLand:"coastal",iceEdge:!1,candidates:[["dolphin",8],["turtle",6],["shark",5],["whale",3,ql],["seabird",12],["shorebird",7]]},"equatorial-convergence":{climate:"ocean",proximityToLand:"near-land",iceEdge:!1,candidates:[["dolphin",8],["turtle",5],["shark",4],["manta",6,{wet:1,dry:.72}],["seabird",10],["shorebird",9,{wet:.82,dry:1}]]},"temperate-strait":{climate:"ocean",proximityToLand:"near-land",iceEdge:!1,candidates:[["dolphin",8],["seal",4],["shark",4,{winter:.5,spring:.75}],["turtle",4,{winter:0,spring:.5,autumn:.75}],["seabird",11],["shorebird",8,{winter:.42,spring:.88,autumn:.78}]]},"boreal-ice-gate":{climate:"arctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["seal",8],["dolphin",7,{winter:0,spring:.5,autumn:.62}],["orca",5,{winter:.5,spring:.78}],["whale",4,ii],["seabird",10,Ul],["shorebird",6,Vl]]},"polar-archipelago":{climate:"arctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["seal",8],["orca",6,{winter:0,spring:0,autumn:.48}],["whale",4,{...ii,spring:0}],["seabird",11,Ul],["shorebird",5,Vl]]},"southern-ice-margin":{climate:"antarctic",proximityToLand:"offshore",iceEdge:!0,candidates:[["penguin",14,Yl],["seal",8],["whale",5,ii],["orca",6,Gl],["seabird",13,Or]]},"austral-research-corridor":{climate:"antarctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["penguin",14,Yl],["seal",8],["whale",4,ii],["orca",5,Gl],["seabird",12,Or],["shorebird",4,Or]]}},kf={turtle:"sea turtles",manta:"manta rays",orca:"orcas",penguin:"penguins",seal:"seals",whale:"humpback whales",dolphin:"dolphins",shark:"sharks",seabird:"pelagic seabirds",shorebird:"coastal birds"},Dp={turtle:"Sea turtle",manta:"Manta ray",orca:"Orca",whale:"Humpback",dolphin:"Dolphin",shark:"Shark",penguin:"Penguin",seal:"Seal",seabird:"Seabird",shorebird:"Shorebird"};function Fp(e){return Dp[e]}function Di(e,t,a){return Math.max(t,Math.min(a,Number.isFinite(e)?e:t))}function Tp(e){return e==="antarctic"?Ci["southern-ice-margin"]:e==="arctic"?Ci["polar-archipelago"]:Ci["pelagic-island-arc"]}function Rp(e,t){if(e==="manta")return 0;const a=e==="seabird"||e==="shorebird";if(a&&t.storming)return 0;const s=a?{dawn:.86,day:1,dusk:.68,night:.1}:e==="penguin"?{dawn:.82,day:1,dusk:.76,night:.34}:{dawn:.9,day:1,dusk:.95,night:.72};let o=t.storming?e==="whale"||e==="dolphin"?.44:.24:1;t.precipitation!=="none"&&(o*=a?.38:.78),o*={clear:1,scattered:.96,broken:.82,overcast:a?.64:.88}[t.clouds],a?o*=1-Di((t.windSpeed-18)/32,0,.78):o*=1-Di((t.seaState-4)/7,0,.42),o*=.42+Di(t.visibility/11,0,1)*.58;const n=a||e==="penguin"?0:e==="shark"||e==="turtle"?.12:.36;return n+(1-n)*o*s[t.time]}function Lp(e,t){return e==="seabird"||e==="shorebird"?t()<.56?"gliding":"circling":e==="penguin"?"commuting":e==="seal"?t()<.58?"commuting":"swimming":e==="whale"||e==="orca"||e==="turtle"?"surfacing":e==="shark"?"swimming":e==="dolphin"&&t()<.68?"porpoising":"swimming"}const Ep={seabird:[.166,.064,1.56,.82],shorebird:[.205,.078,1.14,.64],whale:[.105,.029,1.34,.63],orca:[.147,.047,1.22,.51],shark:[.142,.038,1.03,.52],dolphin:[.134,.026,1.14,.47],seal:[.163,.06,.63,.29],penguin:[.199,.057,.49,.19],turtle:[.103,.043,.66,.24],manta:[.119,.039,.92,.36]},jp={turtle:[30,50],penguin:[40,100],seal:[65,155],manta:[36,105],shark:[65,190],dolphin:[42,105],whale:[75,205],orca:[50,165]};function Ip(e,t,a,s,o){const n=vt(it(e,t,"members")),r=it(e,t,"group-route"),i=vt(r),c=t==="seabird"||t==="shorebird",l=o+(i()-.5)*.25,f=(t==="turtle"||t==="seal"||t==="penguin"||t==="shorebird"?7:9.5)+i()*3,h=Math.cos(l)*f,y=c?5.5+i()*5:.08,w=Math.sin(l)*f,x=i()*Math.PI*2,p=t==="turtle"?.32:t==="shark"?.26:t==="manta"?.28:0,[v,b,m,z]=Ep[t],g=v+i()*b,d=m+i()*z,k=.72+i()*.14,S=ss[t][1]*Po,M=S*(c?1.16:t==="turtle"?1.92:t==="manta"?1.51:1.33),P=(c?Math.ceil((a-1)/2):(Math.min(3,a)-1)/2)*M,A=Math.max(d,P*1.35/(k*k)),F=i()<.5?-1:1,[C,R]=c?[0,0]:jp[t],D=(C+i()*(R-C))*Po,T=vt(it(e,t,"resting-waypoints")),I=t==="penguin"&&s>1?Math.min(s-1,Math.max(1,Math.floor(s*.28))):0,$=new Set(Array.from({length:I?s:0},(q,Z)=>({index:Z,order:T()})).sort((q,Z)=>q.order-Z.order).slice(0,I).map(({index:q})=>q));let E=0;return Array.from({length:a},(q,Z)=>{const W=Math.ceil(Z/2),B=Z===0?0:Z%2?-1:1,X=-(c?W*1.04:Math.floor(Z/3)*1.62)*S,K=(c?B*W:Z%3-(Math.min(a,3)-1)/2)*M;return{id:`${t}-${Z}`,memberIndex:Z,groupSize:a,groupSeed:r,drillIndex:$.has(Z)?-1:E++,drillCount:a-I,groupX:h,groupY:y,groupZ:w,routePhase:x-F*Z*p,formationX:X,formationZ:K,x:h+X,y,z:w+K,depth:D+(n()-.5)*(c?0:.36*S),scale:z0(t,n()),heading:l,phase:x+Z*.38+n()*.15,speed:g,radius:A,routeEccentricity:k,routeDirection:F,restingPose:$.has(Z)}})}function _p(e){const t=Ci[e.regionId],a=t?.climate===e.climate?t:Tp(e.climate),s=vt(it(e.seed,e.regionId,"wildlife-grounds"))()*Math.PI*2,o=[];let n=Ss.maxIndividuals;a.candidates.forEach(([u,f,h],y)=>{if(n<=0||o.length>=Ss.maxGroups)return;const w=u==="seabird"||u==="shorebird",x=u==="shorebird"&&a.proximityToLand==="coastal"?.62:1,p=h?.[e.season]??1,v=u==="penguin"?Ss.maxPenguins:u==="seal"?Ss.maxSeals:w?Ss.maxBirds:Ss.maxLargeAnimals,b=vt(it(e.seed,e.regionId,u,"wildlife-plan")),m=b(),z=u==="turtle"||u==="shark"||u==="manta"?.74+b()*.26:1,g=Math.min(f,v)*Di(p*x*z,0,1),d=Math.min(n,Math.floor(g*Rp(u,e)+m)),k=w?d:Math.min(n,Math.floor(g+m));if(!k)return;const S=e.storming||e.time==="night",M=u==="seal"&&(!a.iceEdge||S)||u==="dolphin"&&e.storming?"swimming":Lp(u,b),P=s+y*Math.PI*2/a.candidates.length;o.push({id:`${u}-${y}`,kind:u,label:kf[u],behavior:M,count:k,surfaceCount:d,members:Ip(e.seed,u,k,d,P)}),n-=k});const r=o.reduce((u,f)=>u+f.count,0),i=o.map(u=>`${u.count} ${u.label}`).join(", "),c=`${a.proximityToLand.replace("-"," ")}${a.iceEdge?" at an ice edge":""}`,l=r?`Across all views, the area supports ${r} animals (${i}). Their presence fits the accepted region, ${e.season} season, ${e.time}, weather, sea state, visibility, and ${c}. Wildlife is non-tactical scenery. It never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`:`No recognizable wildlife is visible in this view because the accepted region, ${e.season} season, ${e.time}, weather, sea state, visibility, and ${c} do not support a credible sighting. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`;return{seed:e.seed,regionId:e.regionId,proximityToLand:a.proximityToLand,iceEdge:a.iceEdge,groups:o,individualCount:r,description:l}}function tc(e,t){if(t==="stars")return[];const a=[],s=t==="subsurface";for(const o of e.groups){const n=o.kind==="seabird"||o.kind==="shorebird",r=s?o.count:o.surfaceCount;if(!r||s&&(n||o.behavior==="resting"))continue;const i=o.kind==="penguin"&&s&&e.iceEdge,c=e.iceEdge&&(o.kind==="penguin"||o.kind==="seal")&&(o.behavior==="commuting"||o.behavior==="resting"),l=s?"subsurface":n?"air":c?"ice":"surface";for(let u=0;u<r;u++){const f=o.members[u];if(i&&f.restingPose)continue;const h=f.restingPose&&l==="ice",y=i?o.members[f.drillIndex??f.memberIndex]:f;a.push({...f,memberIndex:y.memberIndex,groupSize:i?f.drillCount??r:r,drillCount:(f.drillCount??o.count)-(o.count-r),formationX:y.formationX,formationZ:y.formationZ,x:y.x,z:y.z,restingPose:h,groupId:o.id,kind:o.kind,label:o.label,medium:l,behavior:s?"swimming":h?"resting":o.behavior})}}return a}function $p(e,t){const a=tc(e,t),s=new Map;a.forEach(r=>s.set(r.kind,(s.get(r.kind)??0)+1));const o=[...s.entries()].map(([r,i])=>`${i} ${kf[r]}`).join(", "),n=`${e.proximityToLand.replace("-"," ")}${e.iceEdge?" at an ice edge":""}`;return a.length?`${a.length} environmental wildlife forms are visible in the ${t} view: ${o}. The sighting fits the accepted region and ${n}. Wildlife is non-tactical scenery: it never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`:`No recognizable wildlife is visible in the ${t} view. The scenario's validated ecological context remains ${n}. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`}function Hl(e){return e.kind==="fish"?"The fish tilts into a playful bank, flashing its fins.":e.kind==="ray"?"The ray banks in greeting on a broad sweep of its wings.":e.kind==="manta"?"The manta ray dips one wing and banks through a long, sweeping glide.":e.kind==="turtle"?"The sea turtle raises its head and paddles forward with a pair of broad strokes.":e.kind==="orca"?e.medium==="surface"?"The orca rolls onto one flank, then slips under the waves.":"The orca banks past on a powerful sweep of its tail.":e.kind==="penguin"?e.restingPose&&e.medium==="ice"?"The resting penguin braces with its flippers, pushes itself upright, confusedly scratches its head with one flipper, then settles happily back down at its waypoint.":e.medium==="subsurface"?"The penguin darts through the water, loops back, and seems delighted by the attention.":"The penguin gives a bright little hop and flutters its flippers on the ice.":e.kind==="seal"?e.medium==="ice"?"The seal lifts a flipper, wiggles happily, and settles back onto the ice.":e.medium==="subsurface"?"The seal rolls through the water and loops back with an easy flick of its flippers.":"The seal bobs above the waves and answers with a cheerful little splash.":e.kind==="whale"?e.medium==="subsurface"?"The whale rolls gently through the water, its tail sweeping a broad, calm arc.":"The whale rises into a slow, joyful roll and leaves a low faceted splash among the waves.":e.kind==="dolphin"?e.medium==="subsurface"?"The dolphin darts ahead, turns neatly, and loops back through a trail of bubbles.":"The dolphin arcs playfully over the next wave and slips back into the water.":e.kind==="shark"?e.medium==="subsurface"?"The shark sweeps into a smooth turn, flicks its tail, and cruises back through the blue.":"The shark lifts its dorsal fin through the next wave, gives a lively tail flick, and slips safely below the surface again.":e.kind==="shorebird"?"The coastal bird gives an eager wing flutter and hops into a small sea breeze.":"The seabird banks toward the breeze, flutters brightly, and settles back into its glide."}const Wp={Fusilier:{depth:.136,eye:.029,fork:.17,dorsal:1,back:2643370,flank:5229543,line:16767827,fin:16762191},"Bigeye scad":{depth:.117,eye:.044,fork:.18,dorsal:2,back:2316150,flank:8244153,line:16768900,fin:7322534},Mackerel:{depth:.094,eye:.021,fork:.17,dorsal:2,back:1669499,flank:6803148,line:3626100,fin:4482686},"Arctic cod":{depth:.112,eye:.031,fork:.11,dorsal:3,back:6378849,flank:11973804,line:16771019,fin:8421267},Lanternfish:{depth:.116,eye:.049,fork:.12,dorsal:1,back:2699604,flank:5467041,line:10208228,fin:7969995},Silverfish:{depth:.091,eye:.029,fork:.13,dorsal:2,back:5334153,flank:10079194,line:16121855,fin:9022154},Trevally:{depth:.17,eye:.025,fork:.2,dorsal:2,back:2709873,flank:7911353,line:14542782,fin:14197842},Tuna:{depth:.136,eye:.022,fork:.21,dorsal:2,back:1652597,flank:4423102,line:11719917,fin:15252057},"Sea bass":{depth:.126,eye:.024,fork:.13,dorsal:2,back:4154996,flank:7646127,line:14017988,fin:6784652},Cod:{depth:.131,eye:.023,fork:.085,dorsal:3,back:7888199,flank:11769453,line:16772543,fin:12161894},Toothfish:{depth:.127,eye:.028,fork:.08,dorsal:2,back:3618891,flank:7828615,line:11775405,fin:6250356},Icefish:{depth:.109,eye:.033,fork:.1,dorsal:2,back:7042176,flank:11586258,line:13952984,fin:11122124}};function Bp(e,t){const a=e&&Wp[e];if(t||!a)return{...Yd(t),hinge:t?.13:.075,detail:0};const{depth:s,eye:o,fork:n,back:r,flank:i,line:c,fin:l,dorsal:u}=a,f=mn(),h=mn(),y=mn(),w=mn(),x=.036+.34*s,p=e==="Tuna"||e==="Mackerel",v=e==="Icefish"||e==="Toothfish";f.profile([[-.39,0,s*.18,x*.23],[-.26,0,s*.44,x*.48],[-.12,.003,s*.76,x*.78],[.049,.004,s,x],[.17,.003,s,x],[.28,0,s*.84,x*.83],[.364,-.009,s*(v?.43:.56),x*.55],[.436,v?.003:-.014,s*.11,x*.18]],(S,M)=>M>.73?r:M>.33?i:M>-.1&&S<.25?c:M<-.72?e==="Lanternfish"?7046563:16774110:12116459,12);for(const S of[-1,1])h.skin("y",[[0,-.045,0,.075,.016],[n*.44*S,-.111,0,n<.12?.096:.063,.012],[n*S,-.239,0,.017,.005]],(M,P)=>Math.abs(M)>=n?13757931:P<-.45?r:l,6);y.skin("z",[[0,.075,-.013,.057,.018],[.041,.023,-.028,.064,.016],[.105,p?-.151:-.09,-.074,.009,.006]],(S,M)=>M>.6?c:l,6);function b(S,M,P,A,F,C=f){C.skin("y",[[M,S,0,P,.011],[M+A,S-P*.55,0,P*.19,.003]],(R,D)=>D<0?F:l,5)}b(.065,s*.77,u>1?.083:.157,s*.75,r),u>1&&b(-.099,s*.58,.072,s*.53,r),u>2&&b(-.241,s*.38,.072,s*.43,r),b(-.132,-s*.53,.082,-s*.55,12771035);for(const S of[-1,1])w.eye(.277,.023,x*.78*S,o,S);if(p)for(let S=0;S<5;S++)for(const M of[-1,1])b(-.18-S*.035,M*s*(.54-S*.079),.017,M*.024,l,w);const m=y.geometry(),z=m.clone().scale(1,1,-1),g=z.getIndex().array;for(let S=0;S<g.length;S+=3)[g[S],g[S+1]]=[g[S+1],g[S]];const d=w.geometry(),k={body:Vu([f.geometry(),d]),tail:h.geometry(),fin:m,right:z};for(const S of Object.values(k))S.userData.fleetPart=!0;return{...k,hinge:x*.72,detail:d.index.count}}function Np(e,t){const a=t==="Mackerel"?1:t==="Lanternfish"?2:t==="Cod"||t==="Arctic cod"?3:e.detail?4:0;function s(n,r,i,c){const l=new Ke(new Float32Array(n.attributes.position.count*3),3);for(let u=0;u<l.count;u++)l.setXYZ(u,r,i,c);return n.setAttribute("swimJoint",l),n}const o=Vu([s(e.tail,-.36,0,0),s(e.fin,0,e.hinge,0),s(e.right,0,-e.hinge,0),s(e.body,0,0,a)]);return e.detail&&(o.userData.distanceCount=o.index.count-e.detail),o}function Op(e){const t=e.onBeforeCompile;e.customProgramCacheKey=()=>"swimming-wildlife-gouache",e.onBeforeCompile=(a,s)=>{t.call(e,a,s),a.vertexShader=a.vertexShader.replace("#include <common>",`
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
        #include <opaque_fragment>`)}}function qp(e,t,a,s,o,n){const r=new pt;for(const[f,h]of Object.entries(t.attributes))r.setAttribute(f,h);r.setIndex(t.index);const i=new Yu(new Float32Array(s*5),5).setUsage(nt);r.setAttribute("finAngles",new as(i,3,0)),r.setAttribute("tailAngles",new as(i,2,3));const c=new Yt(r,a,s);c.name=o,c.instanceMatrix.setUsage(nt),c.matrixAutoUpdate=!1;const l=new $o(new J(0,-4,0),n?0:15);c.boundingSphere=l;const u={mesh:c,bounds:l,angles:i,school:n,longest:0,next:0,updated:NaN};if(n&&t.userData.distanceCount){const f=new J,h=new Dt;c.onBeforeRender=(y,w,x)=>{const p=-f.copy(l.center).applyMatrix4(x.matrixWorldInverse).z-l.radius,v=.5*y.getDrawingBufferSize(h).y*x.projectionMatrix.elements[5];r.setDrawRange(0,p*8>u.longest*v?t.userData.distanceCount:1/0)}}return e.add(c),u}const R0=32,_s=Math.PI*2;function ri(e,t,a){return e<=t||e>=a?0:Math.sin((e-t)/(a-t)*Math.PI)**2}function ci(e,t,a){return e<=t||e>=a?0:Math.PI/(a-t)*Math.sin((e-t)/(a-t)*_s)}function qr(e,t,a){const s=Math.max(0,Math.min(1,(e-t)/(a-t)));return(a-t)*(s/2-Math.sin(_s*s)/(_s*2))}function Sf(e){const t=e.schoolSize===void 0,a=Math.max(1,Math.min(48,Math.floor(e.schoolSize??10))),s=Math.max(0,Math.min(t?48:384,Math.floor(e.schoolCount))),o=Math.max(0,Math.min(t?8:16,Math.floor(e.solitaryCount)));return{schoolCount:s,solitaryCount:o,size:a,groups:Math.ceil(s/a)}}function zf(e){const{schoolCount:t,solitaryCount:a,groups:s,size:o}=Sf(e),n=e.schoolSize===void 0||!!e.rayLabel;return Array.from({length:t+a},(r,i)=>{const c=i<t,l=i-t,u=c?Math.floor(i/o):s+l,f=c?i%o:0;return{groupId:c?`fish-school-${u}`:`foraging-individual-${l}`,memberIndex:f,routeIndex:u,school:c,kind:!c&&n&&l%3===0?"ray":"fish",medium:"subsurface"}})}function Up(){return{time:NaN,clock:0,travel:0,headingRate:0,cosine:0,sine:0,x:0,z:0,dx:0,dz:0,spread:0,spreadRate:0,regroupRate:0,forageRate:0,turnRate:0,surgeRate:0,regroup:0,forage:0,turn:0,surge:0,phase:"cruise"}}function Vp(e,t,a){const s=new We(t.body,a);s.name="sea-life-body",e.add(s);const o=new Jt;o.name="sea-life-tail-joint",o.position.x=-.36;const n=new We(t.tail,a);o.add(n);const r=new Jt,i=new Jt;r.name="sea-life-left-fin-joint",i.name="sea-life-right-fin-joint",r.position.z=t.hinge,i.position.z=-r.position.z,r.add(new We(t.fin,a));const c=new We(t.right,a);return i.add(c),e.add(o,r,i),s.matrixAutoUpdate=n.matrixAutoUpdate=r.children[0].matrixAutoUpdate=c.matrixAutoUpdate=!1,{tail:o,leftFin:r,rightFin:i}}function Yp(e,t,a,s){return t?z0("ray",s):a&&e.fishLength?e.fishLength*(.85+.3*s)*Po/ss.fish[2]:!a&&e.solitaryLabel==="Icefish"?(.45+.2*s)*Po/ss.solitary[2]:!a&&e.solitaryLabel==="Sea bass"?(.6+.25*s)*Po/ss.solitary[2]:z0(a?"fish":"solitary",s)}const L0=[[.355,-.015,.033],[.68,.077,-.103],[1.45,-.17,.21],[3.78,.51,-.63],[7.2,-.29,-.26],[9.5,1.5,.88],[11.6,-2.3,-.73],[14.5,.83,1.2],[16.8,-3.3,.56],[18.1,3.21,-.19]];function Gp(e,t,a,s){const o=vt(t),n=[],r=new ia({color:new Ee(a).lerp(new Ee(16777215),.81),vertexColors:!0});Gd(r),s&&Op(r);const i=[],{groups:c,solitaryCount:l,schoolCount:u,size:f}=Sf(e),h=e.schoolSize===void 0,y=e.light==="night"?1:e.light==="dawn"||e.light==="dusk"?.5:0,w=e.key==="polar-trench"||e.key==="pelagic-deep";for(let z=0;z<c+l;z++){const g=z<c,k=(z-c)/Math.max(1,l)*_s+.4,[S,M,P]=L0[z%L0.length],A=g?h?.55+o()*.16:.077+.024*z+o()*.024:.68+o()*.24,F=h?g?.139:.136:g?(.011+o()*.007)/A:.076,C=!h&&w&&z>=3?(1-y)*(e.fishLabel==="Lanternfish"?3.2:1.25):0,R=g?h?-2.1-z*.52:-2.5-S*.12+P-C:-2.8-o()*1.3-C;i.push({frame:Up(),anchorSlot:g&&z<3&&!h?z:-1,depthFloor:(e.seabedY??-12)+1.1,x:g?h?z%2===0?-4.2:4.2:9.5-.671*S+.741*M:Math.cos(k)*10,y:Math.max((e.seabedY??-12)+1.1,R),z:g?h?(Math.floor(z/2)-.5)*7:10.5-.741*S-.671*M:Math.sin(k)*10,radius:A,eccentricity:h?.58+o()*.2:(z<2?.86:.67)+o()*.12,speed:F,clockOffset:o()*R0,headingOffset:o()*_s,dive:h?.32:g?.019+A*.061:.103,waveHeight:h||!g?.012:.004,scullHeight:h||!g?.003:.0011})}const x=zf(e),p=new Map,v=new Map,b=new Map,m=x.reduce((z,g)=>z+ +(g.kind==="ray"),0);for(const{kind:z,school:g,memberIndex:d,routeIndex:k,groupId:S}of x){const M=i[k],P=z==="ray",A=Yp(e,P,g,o()),F=new Jt;F.name=P?"environmental-sea-ray":"environmental-school-fish",F.scale.setScalar(A);const C=P?e.rayLabel:g?e.fishLabel:e.solitaryLabel,R=C||z,D=p.get(R)??Bp(C,P);p.set(R,D);let T;if(s){const H=g?S:z;let oe=b.get(H);if(!oe){const ce=v.get(R)??Np(D,C);v.set(R,ce);const L=g?Math.min(f,u-k*f):P?m:l-m;oe=qp(s,ce,r,L,H,g),b.set(H,oe)}T={draw:oe,index:oe.next++}}else T=Vp(F,D,r);const I=k%3,$=h?3:I===1?4:6,E=Math.floor(d/$),q=d%$-($-1)/2,Z=E/Math.max(1,Math.ceil(f/$)-1),W=I===0?.54+.6*Math.sin(Z*Math.PI):I===1?.89:.65+.68*Z,B=(e.fishLength??.27)*Po,X=((Math.ceil(f/$)-1)*.5-E)*2.87-(I===1?Math.abs(q):0)-(h?0:o()*.71),K=h?0:(q+E%2*.38+(o()-.5)*.29)*2.5*W,U=h?0:(o()-.5)*(I===1?3:5)+.73*Math.sin(E),ne={route:M,rig:T,row:E,offsetX:g?h?-E*.021:X*B:0,offsetZ:g?h?q*.015:K*B:0,offsetY:g&&!h?U*B:0,phase:o()*_s,lastTime:NaN,lastGreeting:NaN};if("draw"in T&&g){T.draw.longest=Math.max(T.draw.longest,A*ss.fish[2]);const H=T.draw.bounds;H.radius=Math.max(H.radius,Math.hypot(ne.offsetX,ne.offsetZ)+Math.abs(ne.offsetY)+.065)}F.userData.seaLife=ne,F.userData.wildlifeTime=r.userData.wildlifeTime,F.userData.environmentalWildlife=!0,F.userData.groupId=S,F.userData.memberId=`${S}-${d}`,F.userData.memberIndex=d,F.userData.kind=z,F.userData.species=C,F.userData.medium="subsurface",F.userData.reactionStartedAt=Number.NEGATIVE_INFINITY,F.userData.schoolMember=g,F.userData.baseX=M.x,F.userData.baseY=M.y,F.userData.baseZ=M.z,F.userData.radius=M.radius+Math.hypot(ne.offsetX,ne.offsetZ),n.push(F)}return n.length===0&&r.dispose(),oc(n,0,!0),n}function Hp(e,t,a){const s=a.x-t.x,o=a.y-t.y,n=a.z-t.z,r=Math.hypot(s,n),i=Math.hypot(r,o);if(!e.length||!(r>1e-5)||!Number.isFinite(i))return;const c=-n/r,l=s/r,u=be.clamp(i/9,.77,1.48),f=e[0].userData,h=f.motionState==="active-pose-frozen",y=f.seaLife.lastTime;let w=!1;for(const x of e){const p=x.userData.seaLife,{route:v,rig:b}=p;if(v.anchorSlot<0)continue;const[m,z,g]=L0[v.anchorSlot],d=z*u;v.x=t.x+s*m/i+c*d,v.z=t.z+n*m/i+l*d,v.y=be.clamp(t.y+o*m/i+g,v.depthFloor,-1.26),v.frame.time=NaN,x.userData.baseX=v.x,x.userData.baseY=v.y,x.userData.baseZ=v.z,p.lastTime=NaN,"draw"in b&&(b.draw.updated=NaN),w=!0}if(w){for(const x of e)x.userData.seaLife.route.anchorSlot=-1;oc(e,y,h)}}function Xp(e,t,a){const s=e.frame;if(s.time===t)return s;const o=t+e.clockOffset,n=o%R0,r=Math.floor(o/R0),i=ri(n,19,25),c=ri(n,25,32),l=ri(n,14,19),u=ri(n,1,13),f=a?1.38:2.44,h=o*f,y=ci(n,1,13),w=u*Math.sin(h)*(.48/f),x=.48*(u*Math.cos(h)+y*Math.sin(h)/f),p=r*35.7+n+2.1*qr(n,14,19)+.3*qr(n,19,25)-.7*qr(n,25,32)+w,v=e.headingOffset+e.speed*p,b=-Math.sin(v),m=Math.cos(v)*e.eccentricity,z=1/Math.sqrt(b*b+m*m),g=b*z,d=-m*z,k=1-i*.4,S=ci(n,19,25),M=e.speed*(1+2.1*l+.3*i-.7*c+x),P=-e.eccentricity*M/(b*b+m*m);return s.time=t,s.clock=o,s.travel=p,s.headingRate=P,s.cosine=g,s.sine=d,s.x=e.x+Math.cos(v)*e.radius,s.z=e.z+Math.sin(v)*e.radius*e.eccentricity,s.dx=b*e.radius*M,s.dz=m*e.radius*M,s.spread=k,s.spreadRate=-.4*S,s.regroupRate=S,s.forageRate=ci(n,25,32),s.turnRate=ci(n,14,19),s.surgeRate=y,s.regroup=i,s.forage=c,s.turn=l,s.surge=u,s.phase=n<14?"cruise":n<19?"turn":n<25?"regroup":"forage",s}function oc(e,t,a){const s=a||!Number.isFinite(t)?0:Math.max(0,t);for(let o=0;o<e.length;o++){const n=e[o],r=n.userData.seaLife,{route:i,rig:c}=r,l=(t-n.userData.reactionStartedAt)/1.8,u=l>=0&&l<=1?a?1:Math.sin(l*Math.PI):0;if(n.userData.motionState=a?"active-pose-frozen":"coordinated-route-active",r.lastTime===s&&r.lastGreeting===u)continue;const f=n.userData.kind==="ray";n.userData.wildlifeTime.value=s;const h=Xp(i,s,f),{clock:y,travel:w,headingRate:x,cosine:p,sine:v,spread:b,spreadRate:m,turn:z,regroup:g,forage:d,surge:k}=h,S=p*r.offsetX+v*r.offsetZ*b,M=-v*r.offsetX+p*r.offsetZ*b,P=h.dx+x*M+v*r.offsetZ*m,A=h.dz-x*S+p*r.offsetZ*m,F=y*1.44-r.row*.78,C=s*1.64+r.phase,R=f?.031:i.waveHeight,D=f?.011:i.scullHeight,T=R*k*Math.sin(F)+.48*r.offsetZ*z,I=D*(1.2-g-d);n.position.set(h.x+S,i.y-d*i.dive+r.offsetY*b+Math.sin(C)*I+T,h.z+M);const $=-i.dive*h.forageRate+r.offsetY*m+1.64*Math.cos(C)*I-D*(h.regroupRate+h.forageRate)*Math.sin(C)+R*(h.surgeRate*Math.sin(F)+1.44*k*Math.cos(F))+.48*r.offsetZ*h.turnRate,E=Math.atan2($,Math.sqrt(P*P+A*A)),q=s*(f?1.31:5.18)+w*(f?1.04:3.1)+r.phase+.47*Math.sin(C),Z=Math.sin(q),W=Math.sin(q-.93),B=W*(f?.23:.51+.18*z+.16*Math.cos(C)),X=f?W*.15:.028*Z,K=.094*Math.cos(C),U=Z*(f?.63:.27)+u*.26,ne=W*(f?.28:.14),H=u*.52+Math.atan(x*.56)+(f?.31:.12)*Math.sin(C)+.05*W;if(n.rotation.set(H,Math.atan2(-A,P),E,"YZX"),n.userData.behaviorPhase=h.phase,"draw"in c){const{draw:oe,index:ce}=c;n.updateMatrix(),oe.mesh.setMatrixAt(ce,n.matrix);const L=oe.angles.array,N=ce*5;L[N]=U,L[N+1]=K,L[N+2]=ne,L[N+3]=B,L[N+4]=X,(oe.updated!==s||r.lastTime===s)&&(oe.updated=s,oe.angles.needsUpdate=!0,oe.mesh.instanceMatrix.needsUpdate=!0,oe.school&&oe.bounds.center.set(h.x,i.y-d*i.dive,h.z))}else c.tail.rotation.set(0,B,X),c.leftFin.rotation.set(U+K,0,ne),c.rightFin.rotation.set(-U+K,0,ne);r.lastTime=s,r.lastGreeting=u}}const uo=56,Qo=32,Ja=32,E0=32,Cn=new Float32Array(E0**3);let Ga=2246822507;for(let e=0;e<Cn.length;e++)Ga^=Ga<<13,Ga^=Ga>>>17,Ga^=Ga<<5,Cn[e]=(Ga>>>0)/4294967296;function li(e,t,a){const s=Math.floor(e),o=Math.floor(t),n=Math.floor(a),r=h=>h*h*(3-2*h),i=r(e-s),c=r(t-o),l=r(a-n),u=(h,y)=>{const w=((n+y&31)*E0+(o+h&31))*E0,x=Cn[w+(s&31)];return x+(Cn[w+(s+1&31)]-x)*i};return(u(0,0)*(1-c)+u(1,0)*c)*(1-l)+(u(0,1)*(1-c)+u(1,1)*c)*l}const ui=e=>Math.max(0,Math.min(1,e)),rn=new Map;function Kp(e,t,a){const s=[t,e.shapeSeed,...a.toArray().map(v=>v.toFixed(4))].join("/"),o=rn.get(s);if(o)return o;const n=e.shapeSeed%104729/104729*Math.PI*2,r=n*2.14,i=t==="stratus"||t==="nimbostratus",c=t==="cumulonimbus",l=Math.sin(n)<0?-1:1,u=v=>Cn[e.shapeSeed+Math.imul(v,2731)&32767],f=Array.from({length:8+Math.floor(u(1)*7)},(v,b)=>{const m=b*6+13,z=b===0?-.13+.25*Math.sin(n):u(m)*1.56-.78,g=Math.max(.16,1-Math.abs(z+.16)*.89);return{u:z,z:b===0?-.08:u(m+1)*1.09-.53,radius:b===0?.31:.12+u(m+2)*.24,spread:b===0?.44:.22+.35*u(m+3),height:(b===0?.8:.21+u(m+4)*.71)*g*(c?1.29:i?.39:1)}}),h=(c?.96:.75)*(.73+.27*u(9)),y=new Float32Array(uo*Qo*Ja);for(let v=1;v<Ja-1;v++){const b=2*(v+.5)/Ja-1;for(let m=1;m<uo-1;m++){const z=2*(m+.5)/uo-1,g=z*l,d=b-.09*Math.sin(g*4+n),k=1-(z/.97)**2-(d/.88)**2;if(k<-.22)continue;const S=Math.sqrt(Math.max(0,k)),M=ui((g+.38)*1.06),P=-.207-S*.055+M*.045+.027*Math.sin(g*5+d*2-n),A=li(g*4.6+r,r*.47,d*3.9);let F=-.063+.116*S+.19*(A-.5),C=0;for(const R of f){const D=1-((g-R.u)/R.radius)**2-((d-R.z)/R.spread)**2;D<=0||(C=Math.max(C,R.height*Math.sqrt(D)))}F+=C*h;for(let R=1;R<Qo-1;R++){const D=2*(R+.5)/Qo-1,T=1-(z*z+D*D+b*b);if(T<=.055||D>F+.32||D<P-.19)continue;const I=li(g*4.7+r,D*3.1+r*.4,b*3.5),$=li(g*12.4-r,D*8.1,b*8.7+r),E=li(g*24.6,D*13.5+r,b*15.4),q=(I-.49)*.3+($-.5)*.195+(E-.5)*.121,Z=Math.min((F+q-D)*3.6,(D-P+q*.62)*4.4,k*.91+q+.7*(A-.59),(T-.055)*2.7),W=ui(.68+C*1.36+(A-.5)*1.13);y[(v*Qo+R)*uo+m]=ui(Z*(2.6+I*.8))*W*(.87+.13*$)}}}const w=new Uint8Array(y.length*4),x=uo*Qo,p=[.068,.165,.33,.62].map(v=>{const b=Math.round(a.x*uo*.5*v),m=Math.round(a.y*Qo*.5*v),z=Math.round(a.z*Ja*.5*v);return{x:b,y:m,z,offset:b+m*uo+z*x}});for(let v=0;v<y.length;v++){if(y[v]===0)continue;const b=v%uo,m=Math.floor(v/uo)%Qo,z=Math.floor(v/x);let g=0;for(let F=0;F<p.length;F++){const C=p[F];if(b+C.x<0||b+C.x>=uo||m+C.y<0||m+C.y>=Qo||z+C.z<0||z+C.z>=Ja)break;g+=y[v+C.offset]*(.56+F*.22)}const d=(y[v-1]-y[v+1])*uo,k=(y[v-uo]-y[v+uo])*Qo,S=(y[v-x]-y[v+x])*Ja,M=Math.max(.7,Math.hypot(d,k,S)),P=ui((d*a.x+k*a.y+S*a.z)/M),A=y[v]*255;w[v*4]=Math.round(A),w[v*4+1]=Math.round(A*Math.exp(-g*1.25)),w[v*4+2]=Math.round(A*P),w[v*4+3]=Math.round(A*(.5+.5*k/M))}return rn.size>=20&&rn.delete(rn.keys().next().value),rn.set(s,w),w}function Zp(e,t,a=new J(-.45,.78,.43).normalize()){const s=new Gu(Kp(e,t,a),uo,Qo,Ja);return s.format=H0,s.minFilter=wa,s.magFilter=wa,s.unpackAlignment=1,s.needsUpdate=!0,s}const Ao=128,Ds=28,fi=Ao*Ao;let Xl;function Qp(){const e=new Float32Array(fi*Ds),t=new Uint8Array(e.length*2);let a=1257607707;const s=()=>(a^=a<<13,a^=a>>>17,a^=a<<5,(a>>>0)/4294967296),o=i=>i*i*(3-2*i),n=i=>Math.max(0,Math.min(1,i)),r=(i,c,l)=>{const u=i*i,f=new Float32Array(u*(c+1));for(let p=0;p<f.length;p++)f[p]=(s()*2-1)*l;const h=new Int32Array(Ao),y=new Int32Array(Ao),w=new Float32Array(Ao);for(let p=0;p<Ao;++p){const v=(p+.5)*i/Ao;h[p]=Math.floor(v),y[p]=(h[p]+1)%i,w[p]=o(v-h[p])}const x=new Float32Array(i);for(let p=0;p<Ds;++p){const v=(p+.5)*c/Ds,b=Math.floor(v)*u,m=o(v-Math.floor(v));for(let z=0;z<Ao;z++){const g=b+h[z]*i,d=b+y[z]*i;for(let S=0;S<i;++S){const M=f[g+S]+w[z]*(f[d+S]-f[g+S]),P=f[g+S+u]+w[z]*(f[d+S+u]-f[g+S+u]);x[S]=M+m*(P-M)}const k=p*fi+z*Ao;for(let S=0;S<Ao;S++){const M=x[h[S]];e[k+S]+=M+w[S]*(x[y[S]]-M)}}}};r(5,1,.265),r(9,1,.192),r(17,3,.14),r(38,6,.092),r(73,12,.055),r(111,21,.031);for(let i=0;i<fi;++i){let c=1;for(let l=Ds-1;l>=0;--l){const u=(l+.5)/Ds,f=.42*u**2+.4*u**7,h=.59*(1-u)**18,y=i+l*fi,w=.52+e[y]-f-h;t[2*y]=Math.round(n(w)*255),t[2*y+1]=Math.round(c*255),c*=1-.22*n((w-.5)*5)}}return t}function Jp(){Xl??=Qp();const e=new Gu(Xl,Ao,Ao,Ds);return e.format=gd,e.minFilter=e.magFilter=wa,e.wrapS=e.wrapT=Bs,e.unpackAlignment=1,e.needsUpdate=!0,e}const em=`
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
`,St=256;let Ur;function tm(){if(!Ur){const t=new Uint8Array(St*St*4),a=new Float32Array(St*St),s=new Float32Array(St*St);let o=704062937;for(let i=0;i<s.length;i++)o^=o<<13,o^=o>>>17,o^=o<<5,s[i]=(o>>>0)/4294967295;const n=(i,c,l,u)=>{const f=i*l/St,h=c*l/St,y=Math.floor(f),w=Math.floor(h),x=(y+1)%l,p=(w+1)%l,v=be.smoothstep(f-y,0,1),b=be.smoothstep(h-w,0,1),m=be.lerp(s[u+y+w*l],s[u+x+w*l],v),z=be.lerp(s[u+y+p*l],s[u+x+p*l],v);return be.lerp(m,z,b)};for(let i=0;i<St;i++)for(let c=0;c<St;c++){const l=i*St+c,u=n(c,i,6,0),f=n(c,i,13,64)*.52+n(c,i,29,256)*.27+n(c,i,57,1100)*.14+n(c,i,123,4400)*.07;a[l]=.51*u+.49*f,t[l*4]=Math.round(a[l]*255),t[l*4+3]=Math.round(n(c,i,5,20100)*255)}const r=i=>Math.round(255*be.clamp(.5+3.6*i,0,1));for(let i=0;i<St;i++)for(let c=0;c<St;c++){const l=i*St+c;t[l*4+1]=r(a[i*St+(c+St-2)%St]-a[i*St+(c+2)%St]),t[l*4+2]=r(a[(i+St-2)%St*St+c]-a[(i+2)%St*St+c])}Ur=t}const e=new Ui(Ur,St,St);return e.magFilter=wa,e.minFilter=Nu,e.generateMipmaps=!0,e.wrapS=e.wrapT=Bs,e.needsUpdate=!0,e}function om(e,t,a,s,o){const n=e.clouds.regime,r={clear:0,cumulus:.31,altocumulus:.35,stratocumulus:.63,stratus:.84,nimbostratus:.92,cumulonimbus:.97}[n];if(!r)return null;const i=tm(),c=Jp(),l={value:0},u=new gt({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Us,uniforms:{uDeck:{value:c},uSheet:{value:i},uTime:l,uSun:{value:t},uLit:{value:a},uShade:{value:s},uRim:{value:o},uOffset:{value:new Dt(e.seed%1031/1031,e.seed%907/907)},uDrift:{value:new Dt(e.clouds.driftX,e.clouds.driftZ)},uCover:{value:r},uMist:{value:be.smoothstep(e.fog.horizonDensity,.008,.056)}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        vec3 viewRay = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * vec4(viewRay, 1.0);
      }
    `,fragmentShader:em});u.addEventListener("dispose",()=>{i.dispose(),c.dispose()});const f=new Hu(208,48,16,0,Math.PI*2,0,Math.PI*.5),h=new We(f,u);return h.name="maritime-high-cloud-deck",h.frustumCulled=!1,h.renderOrder=-13,{mesh:h,time:l,sheetMap:i}}function am(e,t){const a=new gt({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Us,uniforms:{uHaze:{value:e},uWidth:{value:.085+2.2*t}},vertexShader:`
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
    `}),s=new We(new Hu(180,48,10,0,Math.PI*2,1.31,.91),a);return s.name="maritime-horizon-haze",s.frustumCulled=!1,s.renderOrder=-19,s}const sm={groups:15},zs=Math.PI*2,nm=be.clamp;function im(e,t,a,s){const o=vt(e),n=[],r=[],i=[],c=Number.isFinite(t)?nm(Math.floor(t),0,sm.groups):0;function l(v,b,m,z,g,d){const k=n.length/3;return n.push(v,b,m),r.push(z,g,d),k}function u(v,b,m){for(let z=0;z<m;z++){const g=(z+1)%m;i.push(v+z,b+z,v+g,v+g,b+z,b+g)}}function f(v,b,m,z,g){const d=Math.cos(m),k=Math.sin(m),S=z*(.3+.09*o()),M=-.21+o()*.23,P=o()*zs,A=43,F=15;let C=-1;for(let R=0;R<=A;R++){let D=function(oe,ce,L,N){const Q=T*z+ce*.23*Math.sin(P+T*3.4),le=K*oe;l(v+Q*d-le*k,E+(B-E)*ce,b+Q*k+le*d,L,N,U)};const T=2*R/A-1,I=(T-M)/.33,$=Math.sqrt(Math.max(0,1-I*I)),E=$>0?g*(.5*$+.038*Math.sin(I*8+P)):-.91,q=Math.max(0,1-Math.abs(T-.44)*1.85),Z=.15*Math.max(0,Math.sin(T*22+P))**9,W=.74-.51*T*T+.45*q+.13*Math.sin(T*8+P)-Z,B=Math.max(E+.17*g,g*(W+.095*o())),X=.71+.24*Math.sin(T*4+P)+.17*o(),K=S*(.95-.58*T*T),U=o(),ne=n.length/3,H=1-.59*Math.sqrt($);if(D(X*.95,0,0,H*.5),D(X*1.16,.15,.05,H*.76),D(X*.91,.26,0,H*.7),D(X,.46+.11*U,.08*U,.84),D(X*(.86+.15*U),.64+.11*U,.13+.28*U,.93),D(X*.69,.81+.086*U,.96,1),D(.14,1,1,1),D(-.27,.86+.13*o(),1,1),D(-.62,.78,.9,.84),D(-.79,.73,.19,.73),D(-.82,.36,.01,.71),D(-.92,.18,.09,.55),D(-.76,0,0,H*.4),D(-.34,.04,0,.1),D(.31,.02,0,.17),C>=0&&u(C,ne,F),R===0||R===A){const oe=l(v+T*z*d,(E+B)*.5,b+T*z*k,.15,.78,U);for(let ce=0;ce<F;ce++){const L=ne+ce,N=ne+(ce+1)%F;R===A?i.push(oe,N,L):i.push(oe,L,N)}}C=ne}}function h(v,b,m,z,g){const d=o()*zs,k=o()*zs,S=m*(.43+.37*o()),M=g?36:m>1?12:7,P=g?8:5,A=o()*zs,F=o()<.44,C=n.length/3,R=Array.from({length:M},($,E)=>{const q=E/M*zs,Z=.83+.15*o()+.095*Math.sin(q*3+d)+.049*Math.cos(q*5-d),W=m*Z*Math.cos(q),B=-S*Z*Math.sin(q),X=Math.max(0,Math.cos(q-A)),K=g&&!F?.34+.52*X+.087*Math.sin(q*6+d)+.15*o():.77+.1*Math.sin(q+d)+.09*o();return{dx:W*Math.cos(k)+B*Math.sin(k),dz:B*Math.cos(k)-W*Math.sin(k),top:z*K,wall:.76+o()*.18,ridge:o()}});for(let $=0;$<P;$++){const E=g?$:[0,1,4,5,7][$];for(const q of R){const Z=q.top,W=[1.06,1,.92,.98,q.wall,q.wall*.89,.54,.24][E],B=[-.89,Z*.13,Z*.25,Z*.41,Z*.84,Z,Z*(.87+.24*q.ridge),Z*.23+.77*z][E],X=[0,0,.05,.16,.14,.92,1,1][E],K=[.15,.71,.63,.87,.83,.96,.92,1][E];l(v+q.dx*W,B,b+q.dz*W,X,K,q.ridge)}$&&u(C+$*M,C+($-1)*M,M)}const D=l(v,z,b,1,1,.73),T=C+(P-1)*M,I=l(v,-.93,b,0,.12,.15);for(let $=0;$<M;$++){const E=($+1)%M;i.push(T+$,T+E,D,C+E,C+$,I)}}for(let v=0;v<c;v++){const b=-1.13+zs*v/c+(o()-.5)*.089,m=v%3===0||v===2,z=v===0?41:(m?44:29)+14*o(),g=Math.sin(b)*z,d=-Math.cos(b)*z,k=m?5.4+o()*2.4:1.3+2.05*o();v===0?f(g,d,b+.04,7.4,5.72):h(g,d,k,m?2.2+o()*3.5:.23+o()*.42,m);const S=m?7:3;for(let M=0;M<S;M++){const P=k*(1.1+1.02*o()),A=b+M*2.4+o()*.73,F=k*(.035+.17*o());h(g+Math.cos(A)*P,d+Math.sin(A)*P,F,Math.min(.41,F*(.46+.25*o())),!1)}}const y=new pt;y.setAttribute("position",new Ke(n,3)),y.setAttribute("aSurface",new Ke(r,3)),y.setIndex(i);const w=a.clone();w.y=Math.max(.33,w.y),w.normalize();const x=new gt({uniforms:Vs.merge([Ys.fog,{uLight:{value:w},uNight:{value:s?1:0},uWhite:{value:new Ee(s?11458548:16252927)},uBlue:{value:new Ee(s?1322849:1331846)},uGreen:{value:new Ee(s?695483:4183533)}}]),vertexShader:`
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
      }`,fog:!0,side:Ot,toneMapped:!1}),p=new We(y,x);return p.name="glacial-slabs-and-fragments",p}function Vr(e,t,a,s,o,n,r,i,c=0){const l=t.dot(a);return l<=0||t.lengthSq()-l*l>(n*Math.max(1,c)+o*r+l*i)**2?(e.set(0,0,0,0),!1):(t.applyQuaternion(s).divideScalar(o),e.set(t.x,t.y,t.z,n/o),!0)}function rm(e,t,a){const{views:s,frame:o,plan:n,worlds:r}=e,i=new J,c=new va,l=new bt,u=new J,f=new J,h=new J,y=new J(0,-n.observer.body.radius,0),w=new J,x=new J,p=new J,v=new J,b=t.map((z,g)=>{const d=z.getObjectByName("mineral-globe"),k=g?n.moons[g-1]:void 0,S=k?.body??n.primary,M=s[g].direction.clone().multiplyScalar(s[g].distance),P=z.children.map(A=>({mesh:A,pass:A.renderOrder}));return{body:z,mask:a[g],orbit:k,physical:S,centre:M,parts:P,direction:s[g].direction.clone(),range:s[g].distance,inverse:z.quaternion.clone().invert(),uniforms:d.material.uniforms}});for(let z=1;z<b.length;z++)b[z].uniforms.externalProfile.value=b[0].uniforms.ringProfile.value;function m(z){o.starVector(x,z),Ti(w,o,n.navigator,z);const g=(o.epoch+z)*n.observer.rate%(2*Math.PI);for(let d=0;d<b.length;d++){const k=b[d],S=r[d],{body:M,mask:P,centre:A,direction:F,uniforms:C}=k;k.orbit&&(Ti(A,o,k.orbit,z),k.range=A.length(),F.copy(A).divideScalar(k.range)),Nh(v,o,S.inclination??0,S.node??0,z),u.crossVectors(F,v),u.lengthSq()<1e-14&&u.copy(o.x).projectOnPlane(v),u.normalize(),f.crossVectors(u,v),c.setFromUnitVectors(v,o.y),h.copy(u).applyQuaternion(c);const R=Math.atan2(-h.dot(o.z),h.dot(o.x));C.framePhase.value.set(R,g+R),M.position.copy(F).multiplyScalar(250),M.quaternion.setFromRotationMatrix(l.makeBasis(u,v,f)),M.scale.setScalar(250*k.physical.radius/k.range),k.inverse.copy(M.quaternion).invert(),C.observer.value.copy(M.position).negate().applyQuaternion(k.inverse).divideScalar(M.scale.x),P&&(P.position.copy(M.position),P.quaternion.copy(M.quaternion),P.scale.copy(M.scale))}for(let d=0;d<b.length;d++){const k=b[d],S=k.uniforms,M=Math.max(1.134,k.physical.ringOuter),P=k.physical.radius;p.subVectors(x,k.centre);const A=p.length();p.divideScalar(A);const F=n.starRadius/Math.sqrt(A*A-n.starRadius**2);S.stellarSlope.value=F,S.irradiance.value.copy(r[d].beam).multiplyScalar((n.starDistance/A)**2),S.sunward.value.copy(p).applyQuaternion(k.inverse),Vr(S.oceanShade.value,i.subVectors(y,k.centre),p,k.inverse,P,n.observer.body.radius,M,F),Vr(S.lunarShade.value,i.subVectors(w,k.centre),p,k.inverse,P,n.navigator.body.radius,M,F),S.beltPole.value.w=0;let C=0,R=0;for(let D=0;D<b.length;D++){if(d===D)continue;const T=b[D];(T.range<k.range||T.range===k.range&&D<d)&&C++;const I=R++===0?S.eclipseA:S.eclipseB,$=T.physical.ringOuter;Vr(I.value,i.subVectors(T.centre,k.centre),p,k.inverse,P,T.physical.radius,M,F,$)&&$&&(v.set(0,1,0).applyQuaternion(T.body.quaternion).applyQuaternion(k.inverse),S.beltPole.value.set(v.x,v.y,v.z,$))}for(let D=0;D<k.parts.length;D++){const T=k.parts[D];T.mesh.renderOrder=T.pass-C*.045}}}return m(0),m}const ts=14,ac=`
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
`,cm=`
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
`,lm=ac+`
  flat varying vec3 facet;
  flat varying vec2 spinPhase;
  flat varying vec2 windPhase;
  uniform float surfaceKind;
  uniform bool hasBelt;
  uniform mat4 plates;
  uniform vec4 geology,winds,stormA,stormB;
  uniform vec3 lowColor,highColor,mineral;
  uniform vec4 impacts[${ts}];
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
        for(int i=0;i<${ts};i++){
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
`,um=`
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
`,fm=ac+`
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
`;function Kl(e,t,a,s,o,n){const r=[],i=[],c=[],l=Math.cos(t),u=Math.sin(t);function f(y,w){const x=r.length/3,p=1/a,v=Math.sqrt(1-p*p);for(let b=0;b<=w;b++){const m=Math.PI*((e?0:1)+(y?2:1)*b/w),z=Math.cos(m),g=Math.sin(m);for(const d of y?[.967,1.134]:[1.17,o])y?r.push(d*v*z,l*d*v*g+u*p,-u*d*v*g+l*p):r.push(d*z,0,-d*g),i.push(d,Number(y));if(b<w){const d=x+b*2;c.push(d,d+1,d+2,d+2,d+1,d+3)}}}s&&f(!1,84),e&&!n&&f(!0,96);const h=new pt;return h.setAttribute("position",new Ke(r,3)),h.setAttribute("uv",new Ke(i,2)),h.setIndex(c),h}const hm={agate:0,ocean:1,caldera:2,frost:3,ochre:4,jet:5,basalt:6},dm=new Float32Array(ts*4);function pm(e){const t=vt(it(e,"impacts")),a=new Float32Array(ts*4),s=t()*Math.PI*2;for(let o=0;o<ts;o++){const n=(o*5+2)%ts,r=2*(n+.25+.5*t())/ts-1,i=Math.sqrt(1-r*r),c=s+n*2.39996323+.83*(t()-.5),l=.077+.099*t()+(o<3?.19:0);a[4*o]=i*Math.cos(c),a[4*o+1]=r,a[4*o+2]=i*Math.sin(c),a[4*o+3]=1/l}return a}let hi;function Af(){return hi||(hi=new ja(1,8),hi.computeVertexNormals()),new pt().copy(hi)}function mm(e,t,a,s,o,n,r=!1,i,c=Af()){const l=vt(it(s,"agate")),u=i?.ringed??!0,f=i?.terrain==="basalt",h=u?be.clamp(i?.ringOuter??1.94,1.5,1.94):1.94,y=250*Math.sin(i?.angularRadius??be.degToRad(7.4+2.1*l())),w=i?.axialTilt??.19+.36*l(),x=i?.roll??(l()<.5?-1:1)*(.12+.81*l()),p=e.clone().normalize();p.lengthSq()||p.set(0,0,-1);const v=Math.abs(p.y)>.9999?new J(0,0,1):new J(0,1,0),b=new Jt;b.name=(i?.terrain??"agate")+"-world",b.position.copy(p).multiplyScalar(250),b.scale.setScalar(y),b.quaternion.setFromRotationMatrix(new bt().lookAt(new J,p,v)),b.rotateZ(x),b.rotateX(w);const m=b.quaternion.clone().invert(),z=b.position.clone().negate().applyQuaternion(m).divideScalar(y),g=t.clone().normalize().applyQuaternion(m),d=1.49+.14*l(),k=new Et(.77/(h-1.17),d,.007+.024*l(),d+(l()<.5?-.1:.1)),S=i?.profile??Oh(s,i?.terrain??"agate"),M=i?.epoch??0,P=i?.spinRate??.0037,A=i?.ringRate??.008,F={airBasis:{value:new J(Math.cos(w),-Math.sin(w),1/Math.sqrt(1-1/z.lengthSq()))},framePhase:{value:new Dt},epochPhase:{value:new J(M*P%(2*Math.PI),M*S.winds.y%(2*Math.PI),M*A)},oceanShade:{value:new Et(0,0,0,0)},lunarShade:{value:new Et(0,0,0,0)},beltPole:{value:new Et(0,0,0,0)},externalProfile:{value:k},surfaceKind:{value:hm[i?.terrain??"agate"]},hasBelt:{value:u},lowColor:{value:S.low},highColor:{value:S.high},mineral:{value:S.mineral},plates:{value:S.plates},geology:{value:S.geology},climate:{value:S.climate},winds:{value:S.winds},stormA:{value:S.stormA},stormB:{value:S.stormB},irradiance:{value:i?.beam?.clone()??new Ee(1,1,1)},stellarSlope:{value:.00465},eclipseA:{value:new Et(0,0,0,0)},eclipseB:{value:new Et(0,0,0,0)},ringProfile:{value:k},impacts:{value:f?pm(s):dm},spinRate:{value:P},ringRate:{value:A},observer:{value:z},sunward:{value:g},dye:{value:a.clone()},variation:{value:new J(l(),l(),l())},visibility:{value:be.clamp(o,0,1)},bodyClock:n},C=(I,$)=>new gt({vertexShader:I,fragmentShader:$,uniforms:F,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:X0,blendSrc:vd,blendDst:x0,blendSrcAlpha:Fs,blendDstAlpha:x0}),R=u||!f?C(um,fm):null;R&&u&&(R.side=Ot);function D(I,$,E,q){const Z=new We($,E);Z.name=I,Z.renderOrder=q,b.add(Z)}const T=r?-1:0;return R&&D(u?"far-dust-and-atmosphere":"atmosphere",Kl(!0,w,z.length(),u,h,f),R,-28.86+T),D("mineral-globe",c,C(cm,lm),-28.85+T),R&&u&&D("near-dust",Kl(!1,w,z.length(),!0,h,f),R,-28.84+T),b}function gm(e,t,a,s,o){const n=Af();return e.map(r=>mm(r.direction,t,r.dye,r.seed,a,s,o,r,n))}function vm(e){const t=new Jt;t.name=e.name+"-eclipse",t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale);const a={colorWrite:!1,depthWrite:!0,depthTest:!0,toneMapped:!1},s=`
    varying vec2 lane;
    void main(){
      lane=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w*.99996;
    }
  `,o=new gt({...a,vertexShader:s,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),n=e.getObjectByName("near-dust"),r=n?new gt({...a,vertexShader:s,alphaToCoverage:!0,side:Ot,uniforms:{ringProfile:n.material.uniforms.ringProfile},fragmentShader:ac+`
      varying vec2 lane;
      void main(){
        // Exclude the atmospheric annulus and the empty lanes. The
        // fractional cover of ice filters the rays through its fine gaps.
        if(lane.y>.5)discard;
        float opacity=dust(lane.x);
        if(opacity<.075)discard;
        gl_FragColor=vec4(1.,1.,1.,opacity);
      }
    `}):null;for(const i of e.children){if(!(i instanceof We)||i.name==="atmosphere")continue;const c=i.name==="mineral-globe",l=new We(i.geometry,c?o:r);l.name=i.name+"-eclipse",l.renderOrder=c?-28.4:-28.3,t.add(l)}return t}const cn=bn;function ym(e){const t=e.memory.buffer,a=e.fleet_capacity(),s=e.fleet_slots();return{slots:s,points:new Float64Array(t,e.fleet_buffer(0),a*4),candidates:new Uint16Array(t,e.fleet_buffer(1),a*s)}}let Yr;function wm(e){const t=e.length;if(!cn||t<=64||t>cn.fleet_capacity())return!1;Yr?.points.buffer!==cn.memory.buffer&&(Yr=ym(cn));const{points:a,candidates:s,slots:o}=Yr;for(let n=0;n<t;n++){const r=e[n],i=r.position;a[n*4]=i[0],a[n*4+1]=i[1],a[n*4+2]=i[2],a[n*4+3]=r.clearanceRadius}if(!cn.fleet_clearance(t))return!1;for(let n=0;n<t;n++){const r=e[n],i=r.position;let c=r.visualScale;for(let l=n*o;l<(n+1)*o;l++){const u=s[l]-1;if(u<0)break;const f=e[u],h=f.position,y=Math.hypot(i[0]-h[0],i[1]-h[1],i[2]-h[2]);c=Math.min(c,y/((r.clearanceRadius+f.clearanceRadius)*1.08))}r.visualScale=c}return!0}const xm=new Set(["air-independent-submarine","long-endurance-submarine"]),bm=new Set(["fleet-aviation-ship","short-deck-aviation-ship","expeditionary-aviation-dock","uncrewed-aviation-ship"]),Mm=Math.PI*(3-Math.sqrt(5));function Zl(e){if(e===void 0)return 0;if(!Number.isInteger(e)||e<0||e>99)throw new RangeError("Formation counts must be whole numbers from 0 to 99.");return e}function ln(e,t,a,s,o){return{key:`${a}:${e}:${t}`,type:e,ordinal:t,domain:a,role:s,position:[0,0,0],heading:-.16,visualScale:1,clearanceRadius:o}}function Gr(e,t,a,s,o,n=!1){e.forEach((r,i)=>{const c=o+i*Math.PI*2/e.length;r.position=n&&e.length===1?[0,s,0]:[Math.cos(c)*t,s,Math.sin(c)*a]})}function Ql(e,t,a,s,o){e.forEach((n,r)=>{const i=Math.sqrt(t**2+(r+.5)/e.length*(a**2-t**2)),c=o+r*Mm;n.position=[Math.cos(c)*i,s+Math.sin(c*2)*.28,Math.sin(c)*i*.78],n.heading=-.16+Math.sin(c)*.12})}function Ts(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function j0(e){if(!e.length)return null;const t=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(const n of e)for(let r=0;r<3;r++)t[r]=Math.min(t[r],n.position[r]),a[r]=Math.max(a[r],n.position[r]);let s=a[1]-t[1]>a[0]-t[0]?1:0;a[2]-t[2]>a[s]-t[s]&&(s=2),e.sort((n,r)=>n.position[s]-r.position[s]);const o=Math.floor(e.length/2);return{member:e[o],axis:s,minimum:t,maximum:a,lower:j0(e.slice(0,o)),upper:j0(e.slice(o+1))}}function _i(e,t,a,s){if(!e)return s;const[o,n,r]=t.position;if(Math.hypot(Math.max(0,e.minimum[0]-o,o-e.maximum[0]),Math.max(0,e.minimum[1]-n,n-e.maximum[1]),Math.max(0,e.minimum[2]-r,r-e.maximum[2]))/a>s)return s;e.member!==t&&(s=Math.min(s,Ts(t.position,e.member.position)/a));const c=t.position[e.axis]-e.member.position[e.axis];return s=_i(c<=0?e.lower:e.upper,t,a,s),Math.abs(c)/a<=s&&(s=_i(c<=0?e.upper:e.lower,t,a,s)),s}function km(e){if(e.length<=64){for(let s=0;s<e.length;s++)for(let o=s+1;o<e.length;o++){const n=Math.min(1,Ts(e[s].position,e[o].position)/((e[s].clearanceRadius+e[o].clearanceRadius)*1.08));e[s].visualScale=Math.min(e[s].visualScale,n),e[o].visualScale=Math.min(e[o].visualScale,n)}return}const t=new Map;for(const s of e){const o=t.get(s.clearanceRadius)??[];o.push(s),t.set(s.clearanceRadius,o)}const a=new Map([...t].map(([s,o])=>[s,j0(o)]));for(const s of e){s.visualScale=_i(a.get(s.clearanceRadius),s,(s.clearanceRadius+s.clearanceRadius)*1.08,s.visualScale);for(const[o,n]of a)o!==s.clearanceRadius&&(s.visualScale=_i(n,s,(s.clearanceRadius+o)*1.08,s.visualScale))}}function Pf(e,t,a="solo"){const s=[],o=[],n=[],r=[],i=[];for(const l of of){const u=Zl(e[l.id]);for(let f=0;f<u;f++)xm.has(l.id)?n.push(ln(l.id,f,"subsurface","undersea-screen",1.3)):bm.has(l.id)?s.push(ln(l.id,f,"surface","aviation-core",2.6)):l.screenUnit?o.push(ln(l.id,f,"surface","surface-screen",1.7)):s.push(ln(l.id,f,"surface","support-core",1.7))}for(const l of S0){const u=Zl(t[l.id]),f=l.kind==="rotary"||l.kind==="uncrewed-vertical";for(let h=0;h<u;h++)(f?r:i).push(ln(l.id,h,"air",f?"rotary-support":"fixed-wing-screen",l.kind.startsWith("uncrewed")?.88:1.1))}Gr(s,3.5,3.2,.16,Math.PI*.82,!0),Gr(o,8.3,7.3,.16,Math.PI*.1),Gr(n,8.8,6.8,-4.25,Math.PI*.3),Ql(r,1.8,6.7,3.65,.6),Ql(i,3.2,9.2,6.45,1.4);const c=[...s,...o,...n,...r,...i];return a!=="solo"?qh(c,a):(wm(c)||km(c),c.forEach(l=>{l.clearanceRadius*=l.visualScale}),c)}const Jl=new WeakMap,Sm=Object.freeze([0,0,0]);function I0(e){const t=Jl.get(e);if(t&&t.position===e.position&&t.heading===e.heading&&t.visualScale===e.visualScale)return t;const a=Object.freeze({position:e.position,velocity:Sm,heading:e.heading,bank:0,pitch:0,visualScale:e.visualScale,speed:0,moving:!1,motionStrength:0});return Jl.set(e,a),a}function Hr(e,t,a){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*a}function di(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function un(e,t){return Math.max(-t,Math.min(t,e))}function Xr(e,t){const a=Math.cos(t),s=Math.sin(t);return[e[0]*a-e[2]*s,e[1],e[0]*s+e[2]*a]}function pi(e,t,a,s,o,n,r,i,c,l){const u=a-e,f=t*s,h=10*u-6*f,y=-15*u+8*f,w=6*u-3*f,x=64*o**3*(1-o)**3,p=192*o**2-768*o**3+960*o**4-384*o**5,v=384*o-2304*o**2+3840*o**3-1920*o**4;i[r]=e+f*o+h*o**3+y*o**4+w*o**5+x*n,c[r]=(f+3*h*o**2+4*y*o**3+5*w*o**4+p*n)/s,l[r]=(6*h*o+12*y*o**2+20*w*o**3+v*n)/s**2}function $i(e){const t=qi(),a=[0,0,0],s=e.target.drill?Vh():void 0;return(o,n,r=0)=>{const i=Cf(e,o,n,t,a,s);if(i!==t){for(let c=0;c<3;c++)t.position[c]=i.position[c],t.velocity[c]=i.velocity[c];t.heading=i.heading,t.bank=i.bank,t.pitch=i.pitch,t.visualScale=i.visualScale,t.speed=i.speed,t.moving=i.moving,t.motionStrength=i.motionStrength,t.advance=i.advance}return r&&(t.position[1]+=r),t}}function Rs(e,t,a=!1){return Cf(e,t,a)}function Cf(e,t,a,s,o,n){const{target:r,from:i,duration:c,startedAt:l,bend:u}=e;if(a||e.frozen)return I0(r);if(r.drill)return Yh(e,t,s,n);const f=r.role==="fixed-wing-screen",h=c>0&&t<l+c;if(!h&&!f)return I0(r);if(h&&t<=l)return i;const y=h?Math.max(0,Math.min(1,(t-l)/c)):1,w=e.localFrom??i,x=s??qi(),{position:p,velocity:v}=x,b=o??[0,0,0];if(h)if(e.polar){const M=e.polar;pi(M.fromRadius,M.radialVelocity,M.toRadius,c,y,0,0,p,v,b),pi(w.position[1],w.velocity[1],r.position[1],c,y,u[1],1,p,v,b),pi(M.fromAngle,M.angularVelocity,M.toAngle,c,y,0,2,p,v,b);const P=p[0],A=v[0],F=v[2],C=Math.cos(p[2]),R=Math.sin(p[2]),D=b[0]-P*F**2,T=2*A*F+P*b[2];p[0]=P*C,p[2]=P*R,v[0]=A*C-P*R*F,v[2]=A*R+P*C*F,b[0]=D*C-T*R,b[2]=D*R+T*C}else for(let M=0;M<3;M++)pi(w.position[M],w.velocity[M],r.position[M],c,y,u[M],M,p,v,b);else for(let M=0;M<3;M++)p[M]=r.position[M],v[M]=b[M]=0;if(f){const M=Fa,P=(t-(e.patrolOrigin??0))*M,A=Math.cos(P),F=Math.sin(P),C=p[0],R=p[2],D=b[0]-2*M*v[2]-M**2*C,T=b[2]+2*M*v[0]-M**2*R,I=v[0]-M*R,$=v[2]+M*C;b[0]=D*A-T*F,b[2]=D*F+T*A,v[0]=I*A-$*F,v[2]=I*F+$*A,p[0]=C*A-R*F,p[2]=C*F+R*A}const m=qs(r.type),z=Math.hypot(v[0],v[1],v[2]),g=Math.hypot(v[0],v[2]);let d,k=0,S=0;if(r.domain!=="air"){const M=v[0]+Math.cos(r.heading)*vl,P=v[2]-Math.sin(r.heading)*vl;d=m.propulsion==="azimuth-thruster"?r.heading:Math.atan2(-P,M),S=r.domain==="subsurface"?un(Math.atan2(v[1],Math.hypot(M,P)),.12):0}else if(f){d=g>1e-6?Math.atan2(-v[2],v[0]):i.heading;const M=g>1e-6?(v[2]*b[0]-v[0]*b[2])/g**2:0;k=un(-Math.atan2(g*M,1.8),m.maxBank),S=un(Math.atan2(v[1],g),.22)}else{const M=g>1e-5?Math.atan2(-v[2],v[0]):i.heading;d=Hr(i.heading,M,di(y/.3)),d=Hr(d,r.heading,di((y-.65)/.35));const P=b[0]*Math.cos(d)-b[2]*Math.sin(d),A=b[0]*Math.sin(d)+b[2]*Math.cos(d);S=un(-Math.atan2(P,5),.22),k=un(Math.atan2(A,5),m.maxBank)}if(h){const M=di(y/.12);d=Hr(i.heading,d,M),k=i.bank+(k-i.bank)*M,S=i.pitch+(S-i.pitch)*M}return x.heading=d,x.bank=k,x.pitch=S,x.visualScale=i.visualScale+(r.visualScale-i.visualScale)*di(y),x.speed=z,x.moving=h||f,x.motionStrength=Math.min(1,z/m.relativeSpeed),s&&(x.advance=void 0),x}function zm(e,t,a,s=!1){if(t[0]?.drill)return Uh(e,t,a,s);e?.values().next().value?.target.drill&&(e=void 0);const o=new Map,n=[...e?.values()??[]].find(i=>i.target.role==="fixed-wing-screen"&&!i.frozen)?.patrolOrigin??a,r=t.flatMap(i=>{const c=e?.get(i.key);return c?[{target:i,sample:Rs(c,a,s)}]:[]});for(const i of t){const c=e?.get(i.key);if(c&&Ts(c.target.position,i.position)<1e-6&&Math.abs(c.target.heading-i.heading)<1e-6&&Math.abs(c.target.visualScale-i.visualScale)<1e-6&&!s&&!c.frozen){o.set(i.key,c);continue}let u=c&&!s?Rs(c,a):I0(i);if((!c||c.frozen)&&!s&&i.role==="fixed-wing-screen"&&(u=Rs({target:i,from:u,startedAt:a,duration:0,bend:[0,0,0],patrolOrigin:n},a)),!c&&e?.size&&!s){const S=u.position,M=A=>A.target.clearanceRadius/A.target.visualScale*A.sample.visualScale,P=A=>r.some(F=>F.target.domain===i.domain&&Ts(A,F.sample.position)<i.clearanceRadius+M(F)+.3);if(P(S)){const A=Math.atan2(S[2],S[0]),F=r.find($=>$.target.domain===i.domain&&Ts(S,$.sample.position)<i.clearanceRadius+M($)+.3),C=F?Math.atan2(F.sample.position[2],F.sample.position[0]):A,R=F?Math.atan2(F.target.position[2],F.target.position[0]):A,D=Math.atan2(Math.sin(R-C),Math.cos(R-C)),T=D===0?-1:-Math.sign(D);let I;if(i.role==="aviation-core"||i.role==="support-core"){const $=Math.cos(A),E=Math.sin(A),q=Math.hypot(i.position[0],i.position[2]),Z=r.flatMap(W=>{if(W.target.domain!==i.domain)return[];const[B,X,K]=W.sample.position,U=B*$+K*E,ne=B**2+K**2+(X-i.position[1])**2-U**2,H=i.clearanceRadius+M(W)+.3;return ne>=H**2?[]:[U+Math.sqrt(H**2-ne)+.001]}).filter(W=>W>q&&W<=9.2).sort((W,B)=>W-B);for(const W of Z){const B=[$*W,i.position[1],E*W];if(!P(B)){I=B;break}}}for(const $ of i.domain==="air"?[10,8.8,7.2,5.5,3.5]:[9.2,8,6.7]){if(I)break;for(let E=1;E<=16&&!I;E++)for(const q of[T,-T]){const Z=[Math.cos(A+q*E*Math.PI/12)*$,i.position[1],Math.sin(A+q*E*Math.PI/12)*$];if(!P(Z)){I=Z;break}}if(I)break}if(I&&(u={...u,position:I},i.role==="fixed-wing-screen")){const $={...i,position:Xr(I,-(a-n)*Fa)};u=Rs({target:$,from:u,startedAt:a,duration:0,bend:[0,0,0],patrolOrigin:n},a)}}}c||r.push({target:i,sample:u});const f=i.role==="fixed-wing-screen",h=f?Xr(u.position,-(a-n)*Fa):u.position,y=f?Xr(u.velocity,-(a-n)*Fa):u.velocity,w=f?[y[0]+Fa*h[2],y[1],y[2]-Fa*h[0]]:y,x=Ts(h,i.position),p=qs(i.type),v=!s&&(x>1e-6||Math.abs(u.visualScale-i.visualScale)>1e-6)?Math.max(p.minimumDuration,x*1.9/p.relativeSpeed,Math.sqrt(x*6/p.acceleration)):0,b=i.position[0]-h[0],m=i.position[2]-h[2],z=Math.hypot(b,m)||1,g=(it(i.key)&1)===0?1:-1,d=Math.min(.48,x*.09)*g,k={target:i,from:u,startedAt:a,duration:v,bend:[-m/z*d,0,b/z*d],frozen:s,patrolOrigin:f?n:void 0,localFrom:f?{position:h,velocity:w}:void 0};if((i.role==="surface-screen"||i.role==="undersea-screen"||f)&&Math.hypot(h[0],h[2])>1){const S=Math.hypot(h[0],h[2]),M=Math.atan2(h[2],h[0]),P=Math.atan2(i.position[2],i.position[0]);let A=Math.atan2(Math.sin(P-M),Math.cos(P-M));if(f&&A<-1e-6&&(A+=Math.PI*2),k.polar={fromAngle:M,toAngle:M+A,fromRadius:S,toRadius:Math.hypot(i.position[0],i.position[2]),angularVelocity:(h[0]*w[2]-h[2]*w[0])/S**2,radialVelocity:(h[0]*w[0]+h[2]*w[2])/S},v>0){const F=Math.max(S,k.polar.toRadius),C=R=>{const D=Math.abs(R)*F+Math.abs(S-k.polar.toRadius),T=Math.max(v,D*1.9/p.relativeSpeed,Math.sqrt(D*6/p.acceleration));if(!f)return T;const I=Math.sqrt(1.8*Math.tan(p.maxBank)/F);return Math.max(T,R*1.9/Math.max(.04,I-Fa))};k.duration=C(A),f&&A<.5*k.polar.angularVelocity*k.duration&&(A+=Math.PI*2,k.polar.toAngle=M+A,k.duration=C(A))}}o.set(i.key,k)}for(const i of["surface-screen","undersea-screen","fixed-wing-screen"]){const c=[...o.values()].filter(u=>u.target.role===i&&u.startedAt===a&&u.duration>0&&u!==e?.get(u.target.key)),l=c.reduce((u,f)=>Math.max(u,f.duration),0);c.forEach(u=>{u.duration=l})}return o}function Am(e,t){const a=new ja(1,t?1:4);a.rotateY(.39),a.rotateX(t?-.43:.15),a.rotateZ(-.16);const s=a.getAttribute("position"),o=new J,n=t?.034:.047;for(let r=0;r<s.count;r++){const{x:i,y:c,z:l}=o.fromBufferAttribute(s,r);o.set(i+n*Math.sin(11*c+7*l),c+n*Math.sin(7*i-13*l),l+n*Math.sin(9*c-8*i)).setLength(e),s.setXYZ(r,o.x,o.y,o.z)}return a.computeVertexNormals(),a}const Pm=`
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
  }`,Cm=`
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
  }`;function Dm(e,t,a){const s=[],o=(c,l,u)=>{const f=c%12*Math.PI/6;s.push(e*l*Math.cos(f),e*l*Math.sin(f),e*u)},n=c=>o(c,1,0),r=c=>{const l=c%12;o(l+.31,.62+.04*Math.cos(2*l),.78+.05*Math.sin(2*l))};if(a)for(let c=0;c<12;c++)n(c),o(c,t,0),o(c+1,t,0),n(c),o(c+1,t,0),n(c+1);else for(let c=0;c<12;c+=2)r(c),n(c),n(c+1),r(c),n(c+1),r(c+2),r(c+2),n(c+1),n(c+2),o(0,0,1),r(c),r(c+2);const i=new pt;return i.setAttribute("position",new Ke(s,3)),i.computeVertexNormals(),i}const Fm=`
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
  }`,Tm=`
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
  }`,Rm=`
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
  }`;function Df(e){return e.appearance==="direct through the water surface"?1:e.label==="commanding"?1.03:1.45}function Ff(e,t,a){const s=e.kind==="moon",o=e.theme==="light",n=new Jt,r={value:0};n.userData.clock=r;const i=t.appearance==="direct through the water surface"?1:t.label==="commanding"?1.55:1.45,c=t.bodyRadius*(s?i:Df(t)),l=!s&&(e.time==="dawn"||e.time==="dusk"),u=s?o?16774885:15988220:l?o?16772293:16768687:16774593,f={uClock:r,uRadius:{value:c},uTransit:{value:new J},uEclipse:{value:1},uStrength:{value:s?t.haloOpacity:Math.sqrt(t.haloOpacity/.34)},uTint:{value:new Ee(u)},uExtent:{value:s?1.46:t.haloRadius/t.bodyRadius},...s?{uSun:{value:e.sun}}:{uCrown:{value:new Ee(e.time==="dawn"?o?16763882:16762337:l?o?16762061:16757951:16772037)},uBase:{value:new Ee(l?16776635:16776419)},uTwilight:{value:l?1:0}}};for(const h of[!0,!1]){const y=h?c*f.uExtent.value:c,w=s?h?Rm:Cm:h?Tm:Fm,x=s?h?"moon-illuminated-halo":"moon-illuminated-facets":h?"sun-corona":"sun-photosphere",p=new gt({name:x+"-material",defines:{LUNAR:s,CORONA:!s&&h,DISC_DEPTH:h?".99982":".99975"},uniforms:{...Vs.clone(Ys.fog),...f},vertexShader:Pm,fragmentShader:`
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
        ${w}
        #undef main
        void main(){
          if(uTransit.z>0. && distance(vDisc,uTransit.xy)<uTransit.z)discard;
          discLight();
          #ifdef LUNAR
            gl_FragColor.rgb*=mix(vec3(.34,.085,.057),vec3(1.),uEclipse);
          #endif
        }`,transparent:h,depthTest:!0,depthWrite:!h&&!0,blending:h?s?Bu:X0:Gs,blendSrc:Fs,blendDst:x0,fog:!0,toneMapped:!1}),v=s?Am(y,h):Dm(c,f.uExtent.value,h),b=new We(v,p);b.name=x,b.renderOrder=h?-18:0,n.add(b)}return n}function Lm(e,t,a,s="dark"){return Ff({kind:"sun",time:e,theme:s},t)}function Em(e,t,a,s,o){const n=e.clone().normalize().negate(),r=Math.abs(n.y)<.99999?new J(0,1,0):new J(0,0,1);r.cross(n).normalize();const i=new J().crossVectors(n,r),c=t.clone().normalize(),l=new J(c.dot(r),c.dot(i),c.dot(n)).normalize(),u=Ff({kind:"moon",sun:l,theme:a},s);return u.name="moon-illuminated-phase",u.userData.phaseRendering="illuminated-facets-only",u.userData.illuminationDirection=c,u.userData.illuminatedTowardObserver=l.z,u}const jm={light:{dawn:[16112076,10401725,5602437],day:[14478317,11128530,5213073],dusk:[15387335,10263210,4940149],night:[3160914,6518665,2571088]},dark:{dawn:[6049881,10844784,3230809],day:[6716803,7904672,3562852],dusk:[4800082,9201778,2965842],night:[1054759,3426136,1451834]}},Tf=["air-independent-submarine","long-endurance-submarine"],Im=["fleet-aviation-ship","short-deck-aviation-ship","expeditionary-aviation-dock","uncrewed-aviation-ship"],_0=["rotary-surveillance-aircraft","maritime-mission-helicopter","mine-countermeasure-rotorcraft","shipborne-rescue-rotorcraft","heavy-utility-rotorcraft","uncrewed-surveillance-rotorcraft","uncrewed-logistics-aircraft"];function Ls(e){return e!=="subsurface"&&e!=="stars"}function _m(e,t,a,s){const o=new Jt,n=Tf.includes(e),r=Im.includes(e),i=r?1.6:n?.75:1;if(n)o.add(vf(e==="long-endurance-submarine",a==="night",s));else{const l=e==="undersea-systems-tender"||e==="autonomous-mine-support-ship";o.add(gf(r,l,t,a==="night",e,s));const u=df(i,a==="night");return o.add(u),o.userData.wake=u,o}const c=new We(new cs(.78*i,.803*i,48),new zt({color:a==="night"?8694197:11127233,transparent:!0,opacity:.38,depthWrite:!1,side:Ot}));return c.rotation.x=-Math.PI/2,c.position.y=-.24,o.add(c),o.userData.ring=c,o}function $m(e,t,a,s){const o=new Jt,n=_0.includes(e),r=e.includes("uncrewed")?.78:1,i=yf(e,n,t,a==="night",s);if(i.scale.setScalar(r),o.add(i),n){const l=wf(s);l.scale.setScalar(r),l.position.set(.03*r,.32*r,0),o.add(l),o.userData.rotor=l}const c=new We(new cs(.42*r,.46*r,32),new zt({color:11131343,transparent:!0,opacity:.58,side:Ot}));return c.rotation.x=-Math.PI/2,c.position.y=-.25,o.add(c),o.userData.ring=c,o}function Wm(e,t,a){const s=new Map;for(const r of t){if(r.medium!=="ice"||r.kind!=="penguin"&&r.kind!=="seal")continue;const i=s.get(r.groupId)??[];i.push(r),s.set(r.groupId,i)}const o=new Map;if(s.size===0)return o;let n=0;for(const[r,i]of s){const c=i[0].kind==="penguin"?Math.max(2.6,Math.sqrt(i.length)*.7):Math.max(2.1,Math.sqrt(i.length)*.8),l=c/Math.cos(Math.PI/8),u=.2*Math.PI+n/s.size*Math.PI*2,f={id:`wildlife-floe-${r}`,x:Math.cos(u)*18,z:Math.sin(u)*18,topY:.16,radius:c},h=G1(l,it(i[0].groupSeed,r,a),e);h.name=f.id,h.position.set(f.x,f.topY-.12,f.z),h.rotation.y=n*.37,h.userData.wildlifeSupport=f,e.add(h),o.set(r,f),n+=1}return o}function eu(e,t){const a=new Jt;a.name="disclosed-contact";const s=t==="dark"?15770026:11095899,o=new zt({color:s,transparent:!0,opacity:.78,side:Ot});if(e.domain==="air"){const i=new We(new wd(.28,0),o);i.rotation.z=Math.PI/4;const c=new We(new Xu(.1,.025,1.05),o);a.add(i,c)}else if(e.domain==="surface"){const i=new We(new xd(.36,0),o);i.scale.set(1.65,.34,.58),a.add(i)}else{const i=new We(new bd(.2,.72,3,6),o);i.rotation.z=Math.PI/2,i.scale.y=.55,a.add(i)}const n=new We(new cs(.58,.64,24),new zt({color:s,transparent:!0,opacity:.43,side:Ot}));n.rotation.x=-Math.PI/2,n.position.y=e.domain==="air"?-.42:-.3,a.add(n);const r=new We(new Ku(.2,.62,3),o);return r.position.y=e.domain==="air"?.76:.62,r.rotation.x=Math.PI,a.add(r),a.position.set(e.x,e.y,e.z),a.rotation.y=e.heading,a.scale.setScalar(e.scale),a}function Bm(e,t,a=.056,s=new J(-.58,.74,.34).normalize()){const o=new ja(330,t==="night"?3:20),n=o.index?o.toNonIndexed():o;n!==o&&o.dispose();const r=n.getAttribute("position"),i=new Float32Array(r.count*3),c=An(Pn[e][t],e,t,a),[l,u,f]=c,h=t==="night"?null:Qh(e,t,a,c,s),y=new Ee(l),w=new Ee(u),x=new Ee(f),p=new Ee;for(let b=0;b<r.count/3;b++){const m=.965+b*17%9/240;for(let z=0;z<3;z++){const g=b*3+z,d=r.getY(g)/330;h?(h(p,r.getX(g)/330,d,r.getZ(g)/330),p.multiplyScalar(.997+.003*m)):(p.copy(w).lerp(d>0?y:x,Math.abs(d)),p.multiplyScalar(.9+.1*m)),i[g*3]=p.r,i[g*3+1]=p.g,i[g*3+2]=p.b}}n.setAttribute("color",new ct(i,3));const v=new We(n,new zt({vertexColors:!0,side:Us,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));return Jh(n,t),v.name="faceted-pastel-sky-canopy",v.renderOrder=-30,v.frustumCulled=!1,v}function Nm(e,t){const a=Vs.clone(Ys.fog);return new gt({uniforms:{...a,uTime:{value:0},uColor:{value:new Ee(t?15200751:12112087)},uOpacity:{value:e.precipitation.opacity},uFallSpeed:{value:e.precipitation.fallSpeed},uStreakLength:{value:e.precipitation.streakLength},uParticleSize:{value:e.precipitation.particleSize},uDrift:{value:new Dt(e.precipitation.driftX,e.precipitation.driftZ)},uCloudDrift:{value:new Dt(e.clouds.driftX,e.clouds.driftZ)}},vertexShader:t?`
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
    `,transparent:!0,depthTest:!0,depthWrite:!1,blending:Gs,fog:!0})}function Rf(e,t){const a=e.shapeSeed%104729/104729*Math.PI*2,s=t==="stratus"||t==="nimbostratus";return new J(1.83+.38*Math.cos(a),s?1.2:(t==="cumulonimbus"?1.86:1.82)+.49*Math.sin(a),1.41)}function Om(e,t){const a=new ja(1,3),s=a.getAttribute("position"),o=a.getAttribute("normal").clone();a.setAttribute("aShellNormal",o);const n=new Float32Array(s.count),r=new J(-.45,.78,.43).normalize(),i=new J;for(let l=0;l<s.count;l+=3)i.set(o.getX(l)+o.getX(l+1)+o.getX(l+2),o.getY(l)+o.getY(l+1)+o.getY(l+2),o.getZ(l)+o.getZ(l+1)+o.getZ(l+2)).normalize(),n.fill(.96+.04*i.dot(r),l,l+3);a.setAttribute("aFacetShade",new ct(n,1));const c=Rf(e,t);return a.scale(c.x,c.y,c.z),a}const tu={day:[16776175,7575481,16776690],dawn:[16766643,6317453,16773068],dusk:[16758921,6444936,16767128],night:[6848427,1647936,9942994]};function qm(e,t,a,s){const o=e==="nimbostratus"||e==="cumulonimbus",n=a==="dusk"||a==="dawn",r=v0(a,s),i=t==="light",[c,l]=An(Pn[t][a],t,a,s),u=new Ee(c).lerp(new Ee(l),.45),f=a==="night"?i?.86:.39:i?1.04:.74,[h,y,w]=tu[a].map((x,p)=>{const v=new Ee(x);n&&v.lerp(new Ee(tu.day[p]).multiplyScalar(.62),1-r);const b=e==="cumulonimbus"?.34:o?.57:1;v.lerp(u,p===1?.32:p===0?.12:.04);const m=p===2&&a!=="night"?.38:0;return v.multiplyScalar(be.lerp(f,1,m)*b)});return{lit:h,shade:y,rim:w}}function Um(e,t,a,{lit:s,shade:o,rim:n},r){const i=Rf(e,t),c=new gt({uniforms:Vs.merge([Ys.fog,{uLit:{value:s},uShadow:{value:o},uRim:{value:n},uSunDirection:{value:a},uExtent:{value:i},uOpacity:{value:e.opacity},uTime:{value:0},uPhase:{value:e.phase},uBreathAmplitude:{value:e.breathAmplitude},uBreathSpeed:{value:e.breathSpeed},uMorphAmplitude:{value:e.morphAmplitude},uMorphSpeed:{value:e.morphSpeed}}]),vertexShader:`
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
    `,transparent:!0,depthTest:!0,depthWrite:!1,side:Y0,blending:Gs,fog:!0,toneMapped:!1}),l=a.clone().applyQuaternion(new va().setFromEuler(new Yi(e.pitch,e.yaw,0)).invert());l.divide(i).divide(new J(e.scaleX,e.scaleY,e.scaleZ)).normalize();const u=Zp(e,t,l);return c.uniforms.uVapor={value:u},r&&(c.defines.WIND_DETAIL=1,c.uniforms.uSheet={value:r}),c.addEventListener("dispose",()=>u.dispose()),c}function Kr(e,t=!1){e.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vShape, vRay;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vShape = ${t?"vec3(uv * 2.0 - 1.0, 0.0)":"position"};
      vRay = (inverse(modelViewMatrix) * vec4(mvPosition.xyz, 0.0)).xyz;`),a.fragmentShader=`varying vec3 vShape, vRay;
`+a.fragmentShader.replace("#include <opaque_fragment>",(t?`
      vec2 fade = 1.0 - smoothstep(vec2(.04, .21), vec2(1.0), abs(vShape.xy));
      diffuseColor.a *= fade.x * fade.y * (.85 + .15 * sin(vShape.x * 38.0 + vShape.y * 2.0));`:`
      float thickness = abs(dot(normalize(vShape), normalize(vRay)));
      diffuseColor.a *= smoothstep(.28, .96, thickness);`)+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t?"weather-veil":"weather-volume"}function Vm(e,t,a,s,o,n){const r=[],i=[],c=[];if(o==="subsurface"||o==="stars")return{fogBanks:r,cloudLayer:null,cloudMasses:i,precipitation:null,rainCurtains:c,stormLight:null};const l=vt(it(t.seed,"atmosphere-geometry")),u=qm(t.clouds.regime,a,s,t.fog.horizonDensity),f=n.clone();f.y=Math.max(s==="night"?.48:.07,f.y),f.normalize();const h=om(t,f,u.lit,u.shade,u.rim);h&&e.add(h.mesh);const y=new ja(1,2);t.fog.banks.forEach((m,z)=>{const g=new zt({color:a==="dark"?7505555:14016219,transparent:!0,opacity:m.opacity,depthTest:!0,depthWrite:!1,fog:!0});Kr(g);const d=new We(y,g);d.name=`drifting-fog-bank-${z+1}`,d.position.set(m.x,m.y,m.z),d.scale.set(m.scaleX,m.scaleY,m.scaleZ),d.renderOrder=-8,d.userData.baseX=m.x,d.userData.baseY=m.y,d.userData.baseZ=m.z,d.userData.phase=m.phase,e.add(d),r.push(d)});let w=null;if(t.clouds.masses.length>0){const m=new Jt;w=m,m.name=`${t.clouds.regime}-cloud-layer`,m.frustumCulled=!1,t.clouds.masses.forEach((z,g)=>{const d=new We(Om(z,t.clouds.regime),Um(z,t.clouds.regime,f,u,h?.sheetMap));d.name=`${t.clouds.regime}-cohesive-cloud-${g+1}`,d.position.set(z.x,z.y,z.z),d.rotation.set(z.pitch,z.yaw,(l()-.5)*.035),d.scale.set(z.scaleX,z.scaleY,z.scaleZ),d.renderOrder=-12,d.frustumCulled=!1,d.userData.baseX=z.x,d.userData.baseY=z.y,d.userData.baseZ=z.z,d.userData.baseYaw=z.yaw,d.userData.basePitch=z.pitch,d.userData.phase=z.phase,d.userData.driftScale=z.driftScale,m.add(d),i.push(d)}),e.add(m)}let x=null;const p=Ls(o)?t.precipitation.particleCount:0;if(p>0){const m=t.precipitation.kind==="snow",z=new pt,g=Nm(t,m);if(m){const d=new Float32Array(p*3),k=new Float32Array(p),S=new Float32Array(p),M=new Float32Array(p),P=new Float32Array(p);for(let A=0;A<p;A++){const F=t.precipitation.cells[A%t.precipitation.cells.length];d[A*3]=F.x+(l()-.5)*F.spreadX*2,d[A*3+1]=l()*(F.cloudBaseY+1)-1,d[A*3+2]=F.z+(l()-.5)*F.spreadZ*2,k[A]=l();const C=l();P[A]=C<.12?1.45+l()*.8:C<.5?.92+l()*.48:.58+l()*.38,S[A]=F.cloudBaseY,M[A]=F.driftScale}z.setAttribute("position",new ct(d,3)),z.setAttribute("aVariation",new ct(k,1)),z.setAttribute("aDepthScale",new ct(P,1)),z.setAttribute("aCloudBase",new ct(S,1)),z.setAttribute("aSourceDrift",new ct(M,1)),x={object:new Ia(z,g),material:g}}else{const d=new Float32Array(p*2*3),k=new Float32Array(p*2),S=new Float32Array(p*2),M=new Float32Array(p*2);for(let P=0;P<p;P++){const A=t.precipitation.cells[P%t.precipitation.cells.length],F=A.x+(l()-.5)*A.spreadX*2,C=l()*(A.cloudBaseY+1)-1,R=A.z+(l()-.5)*A.spreadZ*2;d.set([F,C,R,F,C,R],P*6),k[P*2+1]=1,S[P*2]=A.cloudBaseY,S[P*2+1]=A.cloudBaseY,M[P*2]=A.driftScale,M[P*2+1]=A.driftScale}z.setAttribute("position",new ct(d,3)),z.setAttribute("aEndpoint",new ct(k,1)),z.setAttribute("aCloudBase",new ct(S,1)),z.setAttribute("aSourceDrift",new ct(M,1)),x={object:new K0(z,g),material:g}}x.object.name=`${t.precipitation.presentation}-${t.precipitation.kind}`,x.object.renderOrder=2,e.add(x.object)}const v=Ls(o)?t.precipitation.curtainCount:0;for(let m=0;m<v;m++){const z=t.precipitation.cells[m%t.precipitation.cells.length],g=new We(new _a(z.spreadX*(1.9+t.precipitation.tier*.08),z.cloudBaseY+1),new zt({color:a==="dark"?7770270:10993350,transparent:!0,opacity:.035+t.precipitation.tier*.027,depthTest:!0,depthWrite:!1,side:Ot,fog:!0}));Kr(g.material,!0),g.name=`rain-curtain-${m+1}`,g.position.set(z.x,(z.cloudBaseY-1)/2,z.z),g.rotation.y=Math.atan2(t.precipitation.driftX,-t.precipitation.driftZ||1),g.renderOrder=-5,g.userData.baseX=g.position.x,g.userData.baseZ=g.position.z,g.userData.cloudIndex=z.cloudIndex,e.add(g),c.push(g)}let b=null;return t.stormLight.visible&&(b=new We(new ja(5.5,1),new zt({color:t.stormLight.color,transparent:!0,opacity:t.stormLight.baseOpacity,depthTest:!0,depthWrite:!1,side:Us,blending:Gs,fog:!0})),Kr(b.material),b.name="localized-cloud-interior-storm-light",b.position.set(12,10.5,-18),b.scale.set(1.8,.72,1.3),b.renderOrder=-7,e.add(b)),{fogBanks:r,cloudLayer:w,cloudMasses:i,precipitation:x,rainCurtains:c,stormLight:b,upperTime:h?.time}}function As(e,t,a){return((e-t)%a+a)%a+t}function Ym(e,t,a,s){const o=s?0:Math.max(0,a);e.upperTime&&(e.upperTime.value=o);for(let n=0;n<e.fogBanks.length;n++){const r=e.fogBanks[n];r.position.x=As(r.userData.baseX+t.fog.driftX*o,-30,60),r.position.z=As(r.userData.baseZ+t.fog.driftZ*o,-30,60),r.position.y=r.userData.baseY+(s?0:Math.sin(o*.055+r.userData.phase)*.06)}for(let n=0;n<e.cloudMasses.length;n++){const r=e.cloudMasses[n],i=r.userData.phase,c=r.userData.driftScale,l=Math.sin(o*t.clouds.speed*.54+i),u=Math.sin(o*t.clouds.speed*.31+i*1.47+n*.29);r.position.x=s?r.userData.baseX:As(r.userData.baseX+t.clouds.driftX*o*c,-42,84),r.position.z=s?r.userData.baseZ:As(r.userData.baseZ+t.clouds.driftZ*o*c,-52,48),r.position.y=r.userData.baseY+(s?0:(l*.68+u*.32)*.16),r.rotation.y=r.userData.baseYaw+(s?0:l*.018),r.rotation.x=r.userData.basePitch+(s?0:u*.009),r.material instanceof gt&&(r.material.uniforms.uTime.value=o)}e.precipitation&&(e.precipitation.material.uniforms.uTime.value=o);for(let n=0;n<e.rainCurtains.length;n++){const r=e.rainCurtains[n],i=e.cloudMasses[r.userData.cloudIndex];r.position.x=i?i.position.x+t.precipitation.driftX*.16:As(r.userData.baseX+t.precipitation.driftX*o*.16,-24,48),r.position.z=i?i.position.z+t.precipitation.driftZ*.16:As(r.userData.baseZ+t.precipitation.driftZ*o*.16,-28,48),r.material instanceof zt&&(r.material.opacity=.035+t.precipitation.tier*.027+(s?0:Math.sin(o*.17+n)*.008))}if(e.stormLight?.material instanceof zt){const n=Math.sin(o/t.stormLight.minCycleSeconds*Math.PI*2+t.stormLight.phase),r=Math.sin(o/(t.stormLight.minCycleSeconds*1.73)*Math.PI*2+t.stormLight.phase*.61),i=s?0:Math.max(0,Math.min(1,.5+n*.36+r*.14)),c=i*i*(3-2*i);e.stormLight.material.opacity=t.stormLight.baseOpacity+(t.stormLight.peakOpacity-t.stormLight.baseOpacity)*c}}const mi={surfaceVisible:!1,depthVisible:!1,opacity:0};function*Gm(e){const{scene:t,colors:a,theme:s,viewLayer:o,starfieldPlan:n,contactPlan:r,wavePlan:i,auroraPlan:c,atmospherePlan:l,time:u,climate:f,region:h,exerciseId:y,lifeProfile:w,wildlifePlan:x,displayedFleet:p,displayedAirWing:v,result:b}=e,m=e.solarDirection??new J(-.58,.74,.34).normalize(),z=e.painting??ed(f,u),g=o==="subsurface"?null:Bm(s,u,l.fog.horizonDensity,m),d={observation:e.observation,skyRotation:n.skyRotation,chartSeed:n.seed,skySeed:e.skySeed??n.seed,theme:s,time:u,region:h,sun:m,moon:e.lunarDirection??new J(0,-1,0),fog:l.fog.horizonDensity,pigments:Eu[z]};let k,S=0,M=!1;g&&t.add(g);const P=g?yl(e.paintTextures,d,g.material):null;if(yield,g&&P){if(Fr(g.material,P.probe),t.fog){const[,Ge,Oe]=An(Pn[s][u],s,u,l.fog.horizonDensity);t.fog.color.setHex(Oe).lerp(new Ee(Ge),.18),l.clouds.regime==="cumulonimbus"&&t.fog.color.multiplyScalar(.63),t.add(am(t.fog.color,l.fog.horizonDensity))}const ie=_u(u,o,n.counts.nebula,l.fog.horizonDensity,l.clouds.regime),de=l.fog.horizonDensity<.016&&["clear","cumulus","altocumulus"].includes(l.clouds.regime);M=de&&u!=="night"&&(o==="air"||o==="surface");const ve=o==="stars"||o==="sky"||o==="surface"&&!M&&ie>0;Gh(g.material,ie,s==="light",$u(o,c.visible),e.paintTextures,e.onPaintReady,z,n.stars,u,l.clouds,e.skyRenderer??(f==="ocean"?"depth":"veils"),o==="sky"&&de,m,M,e.skySeed??n.seed,g,l.fog.horizonDensity,n.seed,ve,n,{axis:P.frame.y,rate:-P.plan.observer.rate,sunAt:P.frame.sunAt}),g.material.userData.paintable=ve&&g.children.length>0;const Ce=o==="stars",je=1-be.smoothstep(l.fog.horizonDensity,.009,.038);if(S=Ce?1:je*(u==="night"?.63:u==="day"?.1:.29),S>.04){k=gm(P.worlds,m,S,g.material.userData.skyClock,M);for(const Ge of k)g.add(Ge)}}yield;const A=n.stars.length||n.nebulae.length?Hh(t,n,{...wl,intensity:wl.intensity*{night:1,dusk:.35,dawn:.3,day:.06}[u]},Wu(o,u)):null;if(k&&P&&g){const ie=A?.starBatches.length?k.map(vm):[];if(A)for(const Ce of ie)A.root.add(Ce);const de=g.material.userData.skyClock,ve=rm(P,k,ie);if(P.comet){const Ce=Xh(P.comet,S,de);M&&(Ce.renderOrder-=1),g.add(Ce);const je=ie.length?Kh(Ce):void 0;je&&A?.root.add(je);const Ge=Zh(P.comet,P.plan,P.frame,Ce,je);de.sampleOrbit=Oe=>{ve?.(Oe),Ge(Oe)}}else ve&&(de.sampleOrbit=ve)}yield;const F=o==="stars"?1:i.gridSegments*(o==="surface"||o==="air"?2:1),C=new _a(85,85,F,F),R=C.attributes.position;if(o==="surface"||o==="air"){const ie=C.parameters.width/2,de=ie*.8,ve=new Float32Array(R.count).fill(1);for(let Ce=0;Ce<R.count;Ce++){const je=R.getX(Ce),Ge=R.getY(Ce),Oe=Math.max(Math.abs(je),Math.abs(Ge));if(Oe<=de)continue;const rt=(Oe-de)/(ie-de),ot=1+rt*rt*(240/Math.hypot(je,Ge)-1);R.setXY(Ce,je*ot,Ge*ot),ve[Ce]=1-be.smoothstep(Oe*ot,de,86)}C.setAttribute("waveDetail",new ct(ve,1))}R.setUsage(nt),C.setAttribute("color",new Ke(R.count*3,3).setUsage(nt)),fp(C,i,new Ee(a[2]),0),C.computeVertexNormals();const D=new ia({color:16777215,roughness:o==="subsurface"?.46:.63,metalness:.05,transparent:!0,vertexColors:!0,flatShading:o==="subsurface",opacity:o==="subsurface"?.38:o==="sky"?.82:.96,depthWrite:o!=="subsurface",side:Ot}),T=P??yl(e.paintTextures,d,D);Fr(D,T.probe);const I=An(Pn[s][u],s,u,l.fog.horizonDensity),[,$,E]=I,q=new Ee($).lerp(new Ee(E),.54),Z=o==="stars"?{value:0}:o==="subsurface"?hp(D,i):v1(D,i,u,{colors:I,atmosphere:l,light:e.waterLight,painting:z,aurora:c.visible?c.intensity:0},s==="light",e.paintTextures,e.onPaintReady),W=new We(C,D);W.name="low-poly-water",W.renderOrder=0,W.rotation.x=-Math.PI/2,W.receiveShadow=!0,W.visible=o!=="stars",t.add(W);let B=null;if(i.foamPatches.length&&o!=="subsurface"&&o!=="stars"){const ie=dp(),de=new zt({color:q.clone().lerp(new Ee(15070697),u==="night"?.2:.58),transparent:!0,opacity:u==="night"?.35:.6,depthWrite:!1,side:Ot});B=new Yt(ie,de,i.foamPatches.length),B.instanceMatrix.setUsage(nt),B.name="low-poly-whitecaps",B.frustumCulled=!1,B.renderOrder=3,t.add(B)}let X=null;if(c.visible&&o!=="stars"&&o!=="subsurface"&&(X=vp(t,c)),l.stormLight.visible&&o!=="subsurface"&&o!=="stars"){const ie=[[0,10.6],[.23,9.47],[.12,9.42],[.62,8.55],[.49,8.51],[.71,8.11],[.47,7.39],[.65,7.34],[.38,6.76],[.19,6.69],[-.09,5.81],[-.34,5.76],[-.5,5.29],[-.39,5.24],[-.73,4.72]],de=[],ve=Ge=>{for(let Oe=1;Oe<Ge.length;Oe++)de.push(...Ge[Oe-1],0,...Ge[Oe],0)};ve(ie),ve([ie[5],[1.1,7.87],[1.29,7.35],[1.61,7.12]]),ve([ie[8],[0,6.48],[-.25,6.44],[-.69,5.95]]);const Ce=new pt;Ce.setAttribute("position",new Ke(de,3));const je=new K0(Ce,new yd({color:15922687,transparent:!0,opacity:.62,depthWrite:!1}));je.position.set(12,0,-18),t.add(je)}let K=null,U=[],ne=null;if(o==="subsurface"){const ie=vt(it(y,h,f,"silt"));yield,ne=yield*Y1({currentSpeed:e.currentSpeed,scene:t,water:D,clock:Z,profile:w,time:u,polar:f!=="ocean",lightTheme:s==="light",rockSeed:it(y,h,f,"rocks"),light:e.waterLight});const de=520,ve=new Float32Array(de*3);for(let Oe=0;Oe<de;Oe++)ve[Oe*3]=(ie()-.5)*42,ve[Oe*3+1]=-6+ie()*5.4,ve[Oe*3+2]=(ie()-.5)*42;const Ce=new pt;Ce.setAttribute("position",new ct(ve,3));const je=new Uu({color:s==="dark"?8826800:12112331,size:.063,transparent:!0,opacity:.45,depthWrite:!1});je.onBeforeCompile=Oe=>{Oe.fragmentShader=Oe.fragmentShader.replace("#include <opaque_fragment>",`
        diffuseColor.a *= 1.0 - smoothstep(0.05, 0.50, length(gl_PointCoord - 0.5));
        #include <opaque_fragment>
      `)},K=new Ia(Ce,je),t.add(K);const Ge=f==="ocean"?s==="dark"?8235178:12046536:s==="dark"?9547452:12966104;U=Gp(w,it(y,h,f,"fauna"),Ge,t)}yield;const H=tc(x,o),oe=Wm(t,H,s);f!=="ocean"&&o!=="subsurface"&&o!=="stars"&&t.add(im(it(y,h,f,"ice"),15-oe.size,m,u==="night"));const ce=H.map(ie=>{const de=Hd(ie,s,t),ve=oe.get(ie.groupId);return ie.medium==="ice"&&ve&&(de.userData.support=ve,de.userData.baseX=ve.x,de.userData.baseY=ve.topY,de.userData.baseZ=ve.z,de.position.set(ve.x,ve.topY,ve.z)),t.add(de),de}),L=new Ml(64,32,16777215,16777215);L.name="non-painting-surface-grid-reference",L.position.y=.06,L.visible=mi.surfaceVisible,L.material.transparent=!0,L.material.opacity=mi.opacity,L.material.colorWrite=!1,L.material.depthWrite=!1,t.add(L);const N=new Ml(58,29,16777215,16777215);N.name="non-painting-depth-grid-reference",N.position.y=-6.18,N.visible=mi.depthVisible,N.material.transparent=!0,N.material.opacity=mi.opacity,N.material.colorWrite=!1,N.material.depthWrite=!1,t.add(N);const Q=e.formationPlan??Pf(p,v),le=zp(l.fog.horizonDensity,l.precipitation.tier);function re(ie){for(const de of ie.children)de instanceof We&&de.material instanceof ia&&(de.material.userData.marineSky=q,Fr(de.material,T.probe))}const he=[];if(yield,o!=="stars")for(const ie of Q){if(ie.domain==="air")continue;const{type:de}=ie,ve=Tf.includes(de);if(o==="subsurface"&&!ve)continue;const Ce=_m(de,b===!0?8630182:9084837,u,t);re(Ce),T0(Ce,F0(it(y,ie.key),u,ve?"submarine":"ship",le)),Ce.position.fromArray(ie.position),Ce.rotation.y=ie.heading,Ce.scale.setScalar(ie.visualScale),Ce.userData.baseY=ie.position[1],Ce.userData.formationUnit=ie,t.add(Ce),he.push(Ce),he.length%8===0&&(yield)}const we=[];if(o!=="subsurface"&&o!=="stars")for(const ie of Q){if(ie.domain!=="air")continue;const{type:de}=ie,ve=$m(de,b===!0?8635062:9549487,u,t);re(ve),T0(ve,F0(it(y,ie.key),u,"aircraft",le)),ve.position.fromArray(ie.position),ve.rotation.y=ie.heading,ve.scale.setScalar(ie.visualScale),ve.userData.baseY=ie.position[1],ve.userData.baseX=ve.position.x,ve.userData.formationUnit=ie,t.add(ve),we.push(ve),we.length%8===0&&(yield)}yield;const Pe=new Map;if(o==="surface"||o==="air")for(const ie of["surface","air"]){const de=Li(r,ie);if(!de.length)continue;const ve=new Jt;ve.name=`disclosed-${ie}-contacts`,ve.visible=ie===o;for(const Ce of de)ve.add(eu(Ce,s));Pe.set(ie,ve),t.add(ve)}else Li(r,o).forEach(ie=>t.add(eu(ie,s)));function fe(ie){for(const[de,ve]of Pe)ve.visible=de===ie}const pe=Vm(t,l,s,u,o,m);return{setAboveWaterView:fe,seekLight:T.seekLight,skyCanopy:g,water:W,waterGeometry:C,crestClock:Z,wavePlan:i,foamMesh:B,auroraEngine:X,underseaSilt:K,seabed:ne,seaCreatures:U,wildlife:ce,ships:he,aircraft:we,atmosphere:pe,starfield:A}}const $s=1536,oa=15,aa=48,Ws=$s/aa*oa*6;function Hm(){const e=new Uint16Array(2*aa*Ws);let t=0;for(let a=1;a<=$s;a++)for(let s=1;s<=oa;s++){const o=a*(oa+1)+s;e[t++]=o-oa-2,e[t++]=o-1,e[t++]=o,e[t++]=o,e[t++]=o-oa-1,e[t++]=o-oa-2}return e.copyWithin(aa*Ws,0,aa*Ws),new ct(e,1)}function Xm(e){const t=e.geometry,a=t.getAttribute("position"),s=$s/aa,o=new J,n=Array.from({length:aa},(c,l)=>{const u=new Ns,f=l*s*(oa+1),h=f+(s+1)*(oa+1);for(let y=f;y<h;y++)u.expandByPoint(o.fromBufferAttribute(a,y));return u.expandByScalar(.01)}),r=new bt,i=new Dn;e.onBeforeRender=(c,l,u)=>{r.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(r);let f=-1,h=-1,y=0,w=0;for(let p=0;p<aa;p++)i.intersectsBox(n[p])&&(f<0?f=p:p-h-1>w&&(w=p-h-1,y=p),h=p);if(f<0){t.setDrawRange(0,0);return}const x=f+aa-h-1;x>=w&&(w=x,y=f),t.setDrawRange(y*Ws,(aa-w)*Ws)}}function Km(e,t,a,s,o){const n=vt(it(e,"high coast")),r=t==="night",i=t==="dawn"||t==="dusk",c=new Ee(r?793650:i?3157063:1917009),l=new Ee(r?4279912:i?16163193:o?7508124:11060691),u=new Ee(r?5333893:i?16236702:13689578),f=new Jt;f.name="outer-islands";const h=Hm(),y=Zm(c,l,u,a,r,i,s,o),{smoothstep:w,clamp:x}=be,p=new J,v=Math.PI*2;for(let b=0;b<3;b++){const m=[],z=[],g=142-36*b,d=Array.from({length:22},()=>[n()*v,.04+n()*.2,.018+n()*.153]);d.push([-.54,.23,.135],[-1.65,.2,.103]);const k=n()*v;for(let P=0;P<=$s;P++){const A=P%$s*v/$s;let F=0;for(const[I,$,E]of d){const q=Math.abs(A-I),Z=Math.min(q,Math.abs(q-v));F=Math.max(F,E*Math.max(0,1-Z/($*1.5)))}const C=Math.cos(A*13+k)*.012+Math.sin(A*33+k)*.007+Math.sin(A*93+k)*.005+Math.sin(A*271+k)*.0022+Math.sin(A*471-k*3)*.0016+Math.sin(A*661+k)*84e-5,R=w(Math.abs(A-4.925),.03,.33),D=(F+C)*(1-.23*b)*(.17+.83*R)-.005*b,T=Math.sin(A*57+k)+.55*Math.sin(A*148)+.29*Math.sin(A*329);for(let I=0;I<=oa;I++){const $=I/oa,E=Math.min(1,$*1.25)-Math.max(0,$-.8)*5.4,q=g*(1+.17*($-.75)+.045*Math.sin(A*9+k)+.014*T),Z=A+.023*Math.sin(19*A+k)*(1-$),W=g*(D*E+.004*Math.sin(85*Z+$*5)+.003*T-.008);p.set(Math.sin(Z)*q,W,-Math.cos(Z)*q),m.push(p.x,p.y,p.z);const B=x(.37+.25*T+.2*Math.cos(Z*28+k),.04,.96);z.push(W/g,B,b*.5)}}const S=new pt;S.setAttribute("position",new Ke(m,3)),S.setAttribute("aRelief",new Ke(z,3)),S.setIndex(h),S.setDrawRange(0,aa*Ws);const M=new We(S,y);Xm(M),f.add(M)}return f}function Zm(e,t,a,s,o,n,r,i){return new gt({uniforms:{uBlue:{value:e},uHaze:{value:t},uSnow:{value:a},uSun:{value:s},uSnowline:{value:r?.042:.126},uWeather:{value:i?.37:0},uGrazing:{value:n?1:0},uDay:{value:o?.19:1}},vertexShader:`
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
      }`,fog:!1,side:Ot,toneMapped:!1})}const Ta=bn,$0=4096,Zr=new Array(4);let Qm=0;function Jm(e){return(e%24+24)%24}function Lf(e,t){return .8*e-.6*t}function sc(e,t){const a=e-(t-11)*2.8,s=Math.min(1,t/2,(24-t)/2),o=(n,r)=>Math.exp(-n*n/(r*r));return s*s*(3.3*o(a,a>0?3.6:7.5)-.74*o(a-6.1,5.1)-.52*o(a+11,4.5)+1.32*o(a+16,5.2))}const Ea=(e,t,a)=>sc(Lf(e,t),a);function e2(e){const a=e.components.map(o=>{const n=.22*o.directionX*o.frequency,r=.22*o.directionY*o.frequency;return{c:o,sx:Math.sin(n),cx:Math.cos(n),sy:Math.sin(r),cy:Math.cos(r)}}),s={height:0,x:0,y:0};return(o,n,r,i)=>{let c=0,l=0,u=0;for(const{c:f,sx:h,cx:y,sy:w,cy:x}of a){const p=(o*f.directionX+n*f.directionY)*f.frequency-r*f.angularSpeed+f.phase,v=Math.sin(p),b=Math.cos(p);c+=Sn(v,b,f.steepness,f.amplitude),l+=Sn(v*y+b*h,b*y-v*h,f.steepness,f.amplitude),u+=Sn(v*x+b*w,b*x-v*w,f.steepness,f.amplitude)}return i!==void 0&&(c+=Ea(o,n,i),l+=Ea(o+.22,n,i),u+=Ea(o,n+.22,i)),s.height=c,s.x=(l-c)/.22,s.y=(u-c)/.22,s}}function Sn(e,t,a,s){const o=Math.max(0,e);return s*(e+.36*a*e*t+.22*a*(o*o*o-.1875))}function t2(e,t){const a=e.y,s=Math.cos(a),o=Math.sin(a),n=Math.atan(t.x*s+t.y*o)*.38,r=Math.atan(t.y*s-t.x*o)*.32;e.set(e.x+r,a,e.z+n,"YZX")}let Aa;function o2(e,t=!0){const a=e.index.array,s=e.attributes.position.array,o=e.attributes.normal,n=o.array;if(t&&Ta&&s instanceof Float32Array&&n instanceof Float32Array&&s.length<=3*$0&&n.length===s.length&&a.length<=6*$0){const r=Ta.memory.buffer;if((!Aa||Aa.vertices.buffer!==r||Aa.vertices.length!==s.length||Aa.faces.length!==a.length)&&(Aa={faces:new Uint32Array(r,Ta.ocean_buffer(5,0),a.length),vertices:new Float32Array(r,Ta.ocean_buffer(6,0),s.length),out:new Float32Array(r,Ta.ocean_buffer(7,0),n.length)}),Aa.faces.set(a),Aa.vertices.set(s),Ta.ocean_normals(s.length/3,a.length)){n.set(Aa.out),o.needsUpdate=!0;return}}n.fill(0);for(let r=0;r<a.length;r+=3){const i=a[r]*3,c=a[r+1]*3,l=a[r+2]*3,u=s[l]-s[c],f=s[l+1]-s[c+1],h=s[l+2]-s[c+2],y=s[i]-s[c],w=s[i+1]-s[c+1],x=s[i+2]-s[c+2],p=f*x-h*w,v=h*y-u*x,b=u*w-f*y;n[i]+=p,n[i+1]+=v,n[i+2]+=b,n[c]+=p,n[c+1]+=v,n[c+2]+=b,n[l]+=p,n[l+1]+=v,n[l+2]+=b}for(let r=0;r<n.length;r+=3){const i=n[r],c=n[r+1],l=n[r+2],u=1/(Math.sqrt(i*i+c*c+l*l)||1);n[r]=i*u,n[r+1]=c*u,n[r+2]=l*u}o.needsUpdate=!0}function a2(e,t,a,s){const o=e.geometry,n=o.getAttribute("position"),r=new ct(new Float32Array(n.count),1).setUsage(nt);for(let h=0;h<n.count;h++)r.setX(h,n.getZ(h));o.setAttribute("seaElevation",r);const i=h=>`attribute float seaElevation;
`+h.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=seaElevation;`),c=e.material,l=c.onBeforeCompile,u=c.customProgramCacheKey(),f=s&&!o.hasAttribute("surge");if(c.customProgramCacheKey=()=>u+(f?"-wave-tint":"-wave-height"),c.onBeforeCompile=(h,y)=>{l.call(c,h,y),h.vertexShader=i(h.vertexShader),f&&(h.uniforms.oceanBase={value:a},h.uniforms.inverseAmplitude={value:1/Math.max(.08,t.peakToTrough*.5)},h.vertexShader=`uniform vec3 oceanBase; uniform float inverseAmplitude;
`+h.vertexShader.replace("#include <color_vertex>",`
        float ratio=clamp(seaElevation*inverseAmplitude,-1.,1.);
        float cap=max(0.,ratio-.2);
        float shine=max(0.,ratio+.3)*.085+cap*cap*.25;
        vColor=oceanBase*(1.+min(0.,ratio)*.26)+shine*vec3(.53,.77,.87);
        `))},c.depthWrite){const h=new Vi({side:c.side,colorWrite:!1});h.customProgramCacheKey=()=>"displaced-water-depth",h.onBeforeCompile=y=>{y.vertexShader=i(y.vertexShader)},e.customDepthMaterial=h,c.addEventListener("dispose",()=>h.dispose())}return s2(o,t,a,s&&!f)}function s2(e,t,a,s,o=!0){const n=e.getAttribute("position"),r=e.getAttribute("color"),i=e.getAttribute("waveDetail")?.array,c=e.getAttribute("surge"),l=e.getAttribute("seaElevation");if(o&&Ta&&n.count>0&&n.count<=$0&&t.components.length<=3&&n.array instanceof Float32Array&&n.array.length===n.count*3&&(!s||r?.array.length===n.count*3)){let w=function(){const d=p.memory.buffer,k=(S,M=1)=>new Float32Array(d,p.ocean_buffer(S,v),M*n.count);return{position:k(0,3),detail:k(1),elevation:l?k(2):null,rise:c?k(3):null,tint:s?k(4,3):null}},x=function(){if(g.position.set(n.array),i?g.detail.set(i):g.detail.fill(1),!p.ocean_begin(v,n.count))throw new Error("Invalid ocean grid");for(const d of t.components)if(!p.ocean_wave(v,d.directionX,d.directionY,d.frequency,d.phase,d.angularSpeed,d.steepness,d.amplitude))throw new Error("Invalid wave count");Zr[v]=b};const p=Ta,v=Qm++%Zr.length,b=Symbol(),m=(c?1:0)|(s?2:0),z=1/Math.max(.08,t.peakToTrough*.5);let g=w();return x(),(d,k)=>{if(g.position.buffer!==p.memory.buffer&&(g=w()),Zr[v]!==b&&x(),!p.ocean_step(v,d,k,m,z,a.r,a.g,a.b))throw new Error("Ocean grid was not prepared");n.array.set(g.position),g.elevation?(l.array.set(g.elevation),l.needsUpdate=!0):n.needsUpdate=!0,g.rise&&(c.array.set(g.rise),c.needsUpdate=!0),g.tint&&(r.array.set(g.tint),r.needsUpdate=!0)}}const u=new Float64Array(n.count),f=c?Float32Array.from(u,(w,x)=>Lf(n.getX(x),n.getY(x))):null,h=t.components.map(w=>{const x=new Float64Array(n.count),p=new Float64Array(n.count);for(let v=0;v<n.count;v++){const b=(n.getX(v)*w.directionX+n.getY(v)*w.directionY)*w.frequency+w.phase;x[v]=Math.sin(b),p[v]=Math.cos(b)}return{c:w,sin:x,cos:p}}),y=1/Math.max(.08,t.peakToTrough*.5);return(w,x)=>{u.fill(0);for(const{c:p,sin:v,cos:b}of h){const m=Math.cos(p.angularSpeed*w),z=Math.sin(p.angularSpeed*w),g=p.steepness;for(let d=0;d<u.length;d++){const k=v[d]*m-b[d]*z;u[d]+=Sn(k,b[d]*m+v[d]*z,g,p.amplitude)}}for(let p=0;p<n.count;p++){const v=i?.[p]??1,b=u[p]*v,m=f?sc(f[p],x)*v:0;if(c&&c.setX(p,m),n.setZ(p,b+m),l&&l.setX(p,b+m),!s)continue;const z=Math.min(1,Math.max(-1,b*y)),g=Math.max(0,z-.2),d=Math.max(0,z+.3)*.085+g*g*.25,k=1+Math.min(0,z)*.26;r.setXYZ(p,a.r*k+d*.53,a.g*k+d*.77,a.b*k+d*.87)}l?l.needsUpdate=!0:n.needsUpdate=!0,c&&(c.needsUpdate=!0),s&&(r.needsUpdate=!0)}}function n2(e,t){const a={value:0},s=vt(7712);t!=="tsunami"&&(f=>{const h=new Ou(1,1,1,84,44,!0),y=new gt({uniforms:{t:a},transparent:!0,depthWrite:!1,side:Ot,vertexShader:`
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
        }`}),w=new We(h,y);w.frustumCulled=!1,w.renderOrder=2,e.add(w)})(t==="waterspout");const n=t==="tsunami"?3600:2200,r=new pt,i=new Float32Array(n*4);for(let f=0;f<i.length;f++)i[f]=s();r.setAttribute("position",new ct(new Float32Array(n*3),3)),r.setAttribute("seed",new ct(i,4));const c={value:0},l=new gt({uniforms:{t:a,crest:c},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),u=new Ia(r,l);return u.frustumCulled=!1,u.renderOrder=3,e.add(u),f=>{a.value=f,c.value=sc((f-11)*2.8,f)}}const ma=256;let Fi,ou;function*i2(){let e=843291;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,a=new Uint8Array(ma*ma*4);for(let o=0;o<a.length;o+=4)a[o]=128,a[o+1]=128,a[o+3]=Math.round(255*t());function s(o,n,r,i,c,l,u){const f=Math.floor(n),h=Math.floor(r),y=Math.ceil(i),w=Math.ceil(c);for(let x=-w;x<=w;x++){const p=x/c,v=Math.round(l*x);for(let b=-y;b<=y;b++){const m=b/i,z=1-m*m-p*p;if(z<=0)continue;const g=((h+x&255)*ma+(f+v+b&255))*4+o,d=Math.min(1,z*3)*(.56+.44*t());a[g]=Math.max(0,Math.min(255,a[g]+u*d))}}}for(let o=0;o<740;o++){(o&15)===0&&(yield);const n=ma*t(),r=ma*t(),i=(t()-.5)*.9;s(0,n,r,5+t()*9,6+t()*14,i,(t()-.5)*78);for(let c=0;c<13;c++){const l=4+t()*8;s(1,n+t()*17-8,r+t()*17-8,.65+t()*1.28,l,i+.15*t(),(t()-.5)*144)}}yield;for(let o=0;o<38;o++){const n=ma*t(),r=ma*t();for(let i=0;i<15;i++){const c=(t()-.5)*31,l=(t()-.5)*19;s(2,n+c,r+l,1+t()*2.1,1.4+t()*2.6,.21+c*.03,122+t()*120)}}return a}function*Ef(){for(;!Fi;){const e=(ou??=i2()).next();if(!e.done){yield;continue}Fi=e.value,ou=void 0}return Fi}function r2(){const e=Fi??Xi(Ef()),t=new Ui(e,ma,ma,H0);return t.name="Deck watch · brush impressions",t.wrapS=t.wrapT=Bs,t.magFilter=wa,t.minFilter=Md,t.generateMipmaps=!0,t.needsUpdate=!0,t}const c2=[[8665139,13654824,15956513,16227400,12167072,16772050],[2106168,3159630,3490407,3232364,5327716,6911367],[10449246,12749939,12494247,15051912,14337729,16772829],[2132595,4960909,8832592,9813051,13094234,6669235],[9004377,10197144,12623747,15308121,16760699,16113605],[10248512,13013857,12429725,15182967,15979415,16772041]],l2=c2.flat().map(e=>"vec3("+new Ee(e).toArray().map(t=>t.toFixed(5)).join(",")+")"),u2=`
vec3 sailorFur(vec3 base) {
  const vec3 swatch[36]=vec3[36](${l2.join(",")});
  int family=int(sailorForm.x);
  int index=int(clamp(crewEmotion.x*6.,0.,5.));
  vec3 colour=swatch[family*6+index];
  if(sailorForm.z==2.)return mix(base,colour*.41,.51);
  return colour;
}
`,f2=`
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
`,h2={captain:{id:0,coat:1456473,cap:16775910,scarf:16760642},lookout:{id:1,coat:15313999,cap:1808792,scarf:1078654},signal:{id:2,coat:16766008,cap:16143392,scarf:14830098},engineer:{id:3,coat:1475960,cap:16758314,scarf:2633804},deckhand:{id:4,coat:2319524,cap:13776933,scarf:16339253},medic:{id:5,coat:6739634,cap:7856583,scarf:1533298}},d2=["fox","penguin","rabbit","tree frog","cat","pup"],p2=[15956513,3159630,16772829,9813051,16113605,16772041],m2={fair:0,rain:1,cold:2,storm:3,heat:4},ht={neutral:0,joy:1,grumpy:2,surprise:3,focus:4,worried:5,tired:6,relieved:7,angry:8},Wt=1517117,Vt=16772553,Qt=16760644,Ps=16732457,Qr=0,g2=1,v2=2,y2=4,w2=6,au=7,x2=8,su=12,Ha=13,fa=14,gi=15,vi=16,Jr=17,yi=18,b2=19,nu=28,iu=29,ru=1,wi=2,cu=3,e0=4,t0=5,M2=6,fn=7,k2=8,xi=9,jo=10,o0=11;function S2(e,t=!1,a,s="fair",o,n="classic"){const{id:r,coat:i,cap:c,scarf:l}=h2[e],u=a??r,f=d2[u],h=u===0,y=u===1,w=u===2,x=u===3,p=u===4,v=u===5,b=n!=="classic"&&(h||x||v),m=b&&n==="arctic",z=b?v?m?3953261:16103522:h?m?13427948:16083495:m?11389768:2210207:p2[u],g=v?m?2241357:8471354:m?2638438:5320247,d=b?h?g:v?m?16768416:16770495:m?16299351:9036222:h?6435115:y?Qt:z,k=e==="captain",S=e==="lookout",M=e==="signal",P=e==="engineer",A=e==="deckhand",F=e==="medic",C=s==="rain"||s==="storm",R=s==="cold",D=s==="heat",T=s==="storm",I=C||R,$=[],E=[],q=[],Z=[],W=[],B=new Ee;let X=Qr;function K(j,O,ee,se,Y,ae=0){const ye=E.length/3;E.push(j,O,ee),t&&Y===ru&&(I||D)&&O>.13&&O<.48&&(se=D?Vt:i),B.setHex(se),q.push(B.r,B.g,B.b),Z.push(X,Y,r,Math.round(ae*256));const te=b?m?4:3:se===z?1:se===15180384||se===14391642||se===6435115?2:0;return $.push(u,m2[s],te),ye}function U(j,O,ee=0,se=10,Y=5){const ae=t?Y:se;let ye=-1,te=!1;for(const[ge,ue,ke,ze,Te]of j){const $e=E.length/3,Qe=!ze||!Te;for(let Be=0;Be<(Qe?1:ae);Be++){const at=Be*Math.PI*2/ae;K(ue+ze*Math.cos(at),ge,ke+Te*Math.sin(at),O,ee)}if(ye>=0)for(let Be=0;Be<ae;Be++){const at=(Be+1)%ae;te||W.push(ye+Be,Qe?$e:$e+Be,ye+at),Qe||W.push(te?ye:ye+at,$e+Be,$e+at)}ye=$e,te=Qe}}function ne(j,O,ee,se,Y,ae,ye,te=0,ge=8){U((t?[-1,0,1]:te===o0||te===su||te===vi||te===wi?[-1,-.74,-.31,.31,.74,1]:[-1,-.47,.47,1]).map(ke=>{const ze=Math.sqrt(1-ke*ke);return[O+ke*Y,j,ee,ze*se,ze*ae]}),ye,te,ge,4)}function H(j,O,ee,se,Y=0,ae=ee,ye=7){const te=t?4:Math.max(4,Math.round(ye*.72)),ge=new J().fromArray(O).sub(new J().fromArray(j)).normalize(),ue=new J(0,1,0);Math.abs(ge.y)>.93&&ue.set(1,0,0),ue.cross(ge).normalize();const ke=new J().crossVectors(ge,ue),ze=E.length/3;for(const Te of[j,O]){const $e=Y===e0?Math.hypot(Te[0]-.024,Te[1]-.44,Math.abs(Te[2])-pe*.93):0;for(let Qe=0;Qe<te;Qe++){const Be=Math.PI*2*Qe/te,at=Te===j?ee:ae,yt=at*Math.cos(Be),no=at*Math.sin(Be);K(Te[0]+yt*ue.x+no*ke.x,Te[1]+yt*ue.y+no*ke.y,Te[2]+yt*ue.z+no*ke.z,se,Y,$e)}}for(let Te=0;Te<te;Te++){const $e=ze+(Te+1)%te,Qe=ze+Te;W.push(Qe,$e,Qe+te,Qe+te,$e,$e+te),Te>0&&Te<te-1&&W.push(ze,$e,Qe,ze+te,Qe+te,$e+te)}}function oe(j,O,ee,se,Y,ae,ye,te=0){const ge=E.length/3;for(let ue=0;ue<8;ue++)K(j+(ue&1?se:-se),O+(ue&2?Y:-Y),ee+(ue&4?ae:-ae),ye,te);for(const[ue,ke,ze,Te]of[[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4],[0,2,3,1],[4,5,7,6]])W.push(ge+ue,ge+ke,ge+ze,ge+ue,ge+ze,ge+Te)}const ce=15051337,L=16767874,N=9192750,Q=5451570,le=11981276,re=1401211,he=16177556;function we(j,O,ee,se,Y,ae,ye,te,ge=0){const ue=E.length/3;for(const ke of[-1,1])for(const[ze,Te]of[[se-ye,ae],[-se+ye,ae],[-se,ae-ye],[-se,-ae+ye],[-se+ye,-ae],[se-ye,-ae],[se,-ae+ye],[se,ae-ye]])K(j+ze,O+Y*ke,ee+Te,te,ge);for(let ke=0;ke<8;ke++){const ze=ue+ke,Te=ue+(ke+1)%8;W.push(ze,ze+8,Te,Te,ze+8,Te+8),ke>0&&ke<7&&W.push(ue,ze,Te,ue+8,Te+8,ze+8)}}function Pe(j,O,ee,se=0){const Y=j.map(ye=>new J(...ye));let ae=new J(0,1,0);for(let ye=0;ye<Y.length;ye++){const te=Y[Math.max(0,ye-1)],ge=Y[Math.min(ye+1,Y.length-1)],ue=new J().subVectors(ge,te).normalize();Math.abs(ae.dot(ue))>.985&&(ae=Math.abs(ue.x)<.8?new J(1,0,0):new J(0,0,1));const ke=new J().crossVectors(ue,ae).normalize();ae=new J().crossVectors(ke,ue);const ze=E.length/3;for(const Te of[ae,ke,ae.clone().negate(),ke.clone().negate()]){const $e=Y[ye].clone().addScaledVector(Te,O);K($e.x,$e.y,$e.z,ee,se)}if(ye>0)for(let Te=0;Te<4;Te++){const $e=ze+Te,Qe=ze+(Te+1)%4;W.push($e-4,Qe-4,$e,$e,Qe-4,Qe)}}}const fe=(j,O,ee,se,Y=16,ae=7)=>U(t?O:j,ee,se,Y,ae);if(X=w2,b&&h){const j=[[.146,-.185,0,0,0],[.18,-.298,-.064,.117,.121],[.243,-.364,-.177,.14,.17],[.32,-.41,-.285,.17,.213],[.424,-.451,-.372,.159,.191],[.525,-.454,-.432,.13,.153],[.604,-.422,-.484,.102,.113],[.683,-.399,-.504,.059,.061],[.748,-.347,-.512,0,0]];fe(j,[j[0],j[3],j[5],j[8]],z,fn,10,4)}else if(h)fe([[.13,-.154,0,0,0],[.174,-.275,0,.139,.114],[.282,-.383,0,.148,.137],[.404,-.46,0,.118,.115],[.52,-.48,0,.069,.064],[.636,-.531,0,0,0]],[[.118,-.188,0,0,0],[.261,-.341,0,.195,.155],[.42,-.459,0,.12,.117],[.617,-.529,0,0,0]],z,fn,9,4);else if(p||v){const j=[[.145,-.146,0,0,0],[.2,-.292,0,.107,.068],[.307,-.391,0,.071,.059],[.46,-.378,0,.055,.056],[.534,-.344,0,0,0]];fe(j,[j[0],j[1],j[2],j[4]],v?b?g:14391642:z,fn,7,4)}else y?U([[.109,-.189,0,0,0],[.165,-.292,0,.136,.103],[.226,-.195,0,0,0]],z,fn,7,4):x||ne(-.254,.228,0,.108,.108,.102,Vt,fn);X=g2;const pe=x?.379:y?.348:w?.273:.308,ie=x?.324:w?.239:.283,de=b?h?m?.321:.334:v?m?.321:.319:m?.349:.362:p?.351:h?.322:v?.302:w?.274:y?.283:.31,ve=b?h?m?.379:.408:v?m?.346:.362:.315:h?.382:y?.255:v?.301:.272,Ce=w?.786:x?b?.828:.826:.893,je=b?x?.738:v?.706:.702:w?.623:x?.756:.709,Ge=b?x?.64:v?.643:.645:w?.565:x?.636:.641,Oe=x?m?.771:.766:je,rt=b?x?m?.207:.187:m?h?.122:.123:.133:x?.242:y?.123:h?.127:p?.096:.117,ot=[[.066,-.013,0,0,0],[.094,-.015,0,ie*.62,pe*.67],[.176,-.018,0,ie*.92,pe*.94],[.314,.003,0,ie*1.086,pe*1.04],[.472,.006,0,ie,pe],[Ge-.068,.003,0,ie*.886,de*.94],[Ge,.002,0,ve,de],[je,.004,0,h?.281:.254,de*.954],[je+(Ce-je)*.58,-.009,0,.204,de*.8],[Ce-.013,-.017,0,.126,de*.48],[Ce,-.014,0,0,0]];b&&(ot[5]=[.572,.003,0,x?.314:v?.291:.262,de*(x?1:.951)],ot[7]=[je,.004,0,x?.25:h?.294:.281,de*(v?.991:.943)],ot[8]=[je+(Ce-je)*.56,-.002,0,x?.194:.233,de*(v?.858:.805)],ot[6][3]=x?.304:v?.344:ve,v&&ot.splice(6,0,[.603,0,0,.333,.322]),h&&ot.splice(6,0,[.603,.003,0,.334,.33]));const tt=E.length;if(fe(ot,[ot[0],ot[2],ot[3],ot[5],ot[ot.length-4],ot[ot.length-1]],z,ru,b?20:16,7),b&&!x)for(let j=tt;j<E.length;j+=3){const O=Math.abs(E[j+2]),ee=E[j+1];(ee===Ge||ee===.603)&&(E[j]<0?E[j]*=h?.65:.75:h?E[j]-=(ee===Ge?.124:.078)*Math.min(1,O/.156)*Math.min(1,E[j]*5):E[j]-=.051*Math.min(1,O*O/.023)*Math.min(1,E[j]*5))}else if(h)for(let j=tt;j<E.length;j+=3)E[j+1]===Ge&&(E[j]*=E[j]<0?.62:1-.31*Math.min(1,Math.abs(E[j+2])*6.3));if(b&&!x){const j=h?ve:.347,O=h?.041:.047,ee=[[.626,j+.008,0,0,0],[.639,j+.011,0,.026,O*.71],[.657,j+.008,0,.036,O],[.673,j-.002,0,.027,O*.89],[.678,j-.006,0,0,0]];fe(ee,[ee[0],ee[2],ee[4]],2892337,wi,10,4)}else y?U([[.59,.261,0,0,0],[.645,.29,0,.109,.078],[.674,.26,0,.051,.057],[.687,.204,0,0,0]],Qt,wi,7,4):x||ne(ve+.006,Ge+.01,0,h?.038:.022,h?.032:.021,h?.044:.026,p||w?10437702:2694953,wi,9);for(const j of[-1,1]){if(!t){const O=b?x?m?.255:.276:h?m?.268:.26:m?.254:.249:x?.224:h?.257:y?.229:p?.245:.235,ee=b?x?m?.052:.057:v?.04:.036:x?.046:v?.039:y?.036:p?.026:h?.03:.033;if(ne(O,Oe,rt*j,ee*.86,ee*1.09,ee,2167834,su,12),h&&!b||p)for(let se=0;se<2;se++){const Y=de-.041,ae=(p?.582:.588)+se*.034,ye=(h?.064:.055)*(1-.18*se);U([[ae-.036,.032,j*(Y-.025),0,0],[ae-.004,.04,j*Y,.055,.04],[ae+.023,.021,j*(Y+.01),.036,.029],[ae+.021,-.036,j*(Y+ye),0,0]],h?16770748:z,Ha,6)}if(p)for(let se=0;se<3;se++){const Y=.634-.019*se;H([.201,Y,j*.184],[.181-.029*se,Y+.025-.023*se,j*(.397-.021*se)],.004,6832699,0,.0016,5)}}if(b&&h){const O=m?.019:0,ee=m?.312:.349,se=[[.711,-.058,.153*j,0,0],[.789,-.042,.218*j,.082,.092],[.846,-.032,.236*j,.092,.109],[.918,-.056,(ee-.068)*j,.075,.082],[1.013+O,-.088,(ee-.023)*j,.049,.045],[1.072+O,-.092,(ee-.008)*j,.024,.021],[1.09+O,-.085,ee*j,0,0]];if(fe(se,[se[0],se[2],se[6]],z,jo,8,4),t)continue;const Y=m?16028296:16750983;U([[.804,.033,.212*j,0,0],[.847,.056,.243*j,.018,.067],[.907,.023,(ee-.056)*j,.023,.049],[.969,-.016,(ee-.036)*j,.017,.028],[1.029+O,-.045,(ee-.018)*j,0,0]],Y,jo,6);for(let ae=0;ae<2;ae++){const ye=.56+.054*ae,te=(ae?.411:.368)-(m?.012:0);U([[ye-.048,.056,.23*j,0,0],[ye-.019,.053,.266*j,.111,.067],[ye+.006,.045,.303*j,.11,.068],[ye+.033,.016,(te-.037)*j,.074,.037],[ye+.071,-.025,te*j,0,0]],16773078,Ha,6)}}else if(b&&v){const O=j>0,ee=m?g:O?10572855:7420978;if(t){const se=m?[.682,-.051,.344*j,0,0]:O?[.546,.032,.364*j,0,0]:[.719,-.043,.188*j,0,0],Y=m?[.906,-.077,.214*j,0,0]:O?[.877,-.079,.184*j,0,0]:[.997,-.084,.275*j,0,0];U([se,[m?.804:O?.669:.863,0,(O&&!m?.338:.278)*j,.112,.085],Y],ee,jo,8,4)}else!m&&!O?(U([[.719,-.043,.188*j,0,0],[.805,-.035,.231*j,.096,.091],[.871,-.041,.254*j,.085,.091],[.942,-.067,.272*j,.072,.065],[.984,-.085,.276*j,.038,.038],[.997,-.084,.275*j,0,0]],ee,jo,12),U([[.797,.05,.222*j,0,0],[.842,.057,.248*j,.014,.051],[.918,.01,.272*j,.017,.039],[.959,-.024,.277*j,0,0]],15438466,jo,9)):m?(U([[.682,-.051,.344*j,0,0],[.721,-.015,.345*j,.077,.045],[.804,-.022,.309*j,.098,.082],[.876,-.049,.246*j,.081,.075],[.898,-.068,.223*j,.041,.049],[.906,-.077,.214*j,0,0]],g,jo,8),U([[.713,.087,.317*j,0,0],[.741,.095,.322*j,.039,.053],[.815,.08,.289*j,.059,.091],[.882,.013,.242*j,.066,.044],[.902,-.008,.218*j,0,0]],3491942,jo,8)):U([[.546,.032,.364*j,0,0],[.567,.024,.36*j,.07,.044],[.624,.006,.358*j,.119,.078],[.704,-.024,.336*j,.115,.078],[.797,-.042,.277*j,.096,.07],[.865,-.086,.204*j,.044,.036],[.877,-.079,.184*j,0,0]],ee,jo,11)}else if(b&&x)ne(m?.156:.171,Oe,rt*j,.116,m?.123:.137,m?.12:.139,z,o0,16);else if(w||h||p){const O=w?.661:.762,ee=w?.167:p?.285:.237,se=1,Y=w?.123:.179,ae=O+(w?.134:.07),ye=[[O-.066,-.024,j*Y,0,0],[ae,-.024,j*Y,.087,w?.082:.104],[se-.067,-.041,j*ee,.058,w?.061:.046],[se,-.062,j*ee,0,0]];fe(ye,[ye[0],ye[1],ye[3]],z,jo,8,4),t||U([[ae-.032,.061,Y*j,0,0],[ae+.005,.062,(Y+.008)*j,.012,.057],[se-.068,.013,ee*j,.014,.03],[se-.022,-.027,ee*j,0,0]],h?7484208:16031117,jo,6)}else if(x)ne(.103,.762,.242*j,.124,.134,.128,z,o0,12);else if(v){const O=[[.525,-.01,.361*j,0,0],[.555,.011,.345*j,.077,.069],[.664,-.027,.312*j,.119,.089],[.79,-.069,.253*j,.086,.072],[.84,-.086,.153*j,0,0]];fe(O,[O[0],O[2],O[4]],15180384,jo,8,4)}}for(const j of[-1,1])if(M){const O=E.length;if(t)ne(0,.639,.27*j,.077,.081,.045,Wt);else{const Y=(ae,ye,te,ge,ue=0)=>H([.004,.636,ae*j],[.004,.636,ye*j],te,ge,ue,te,13);Y(.236,.292,.088,Wt),Y(.29,.302,.09,le,21),Y(.301,.327,.081,c),Y(.326,.337,.059,10893349),Y(.336,.342,.048,Wt),Y(.341,.347,.023,L,21),Pe([[0,.66,.328*j],[0,.745,.281*j],[0,.793,.205*j],[0,.802,.101*j],[0,.79,0]],.018,Wt);for(const ae of[-1,1])H([0,.743,.283*j],[.064*ae,.661,.314*j],.011,le,21),H([.064*ae,.661,.31*j],[.064*ae,.661,.336*j],.014,ce,21);j>0&&(Pe([[.045,.607,.332],[.154,.541,.256],[.224,.508,.133],[.267,.515,.067]],.009,Wt),H([.256,.514,.095],[.274,.514,.036],.019,Wt,0,.022),H([.269,.514,.048],[.273,.514,.038],.023,ce,21))}const ee=je-.623,se=(x?.387:v?.374:de)-.274;for(let Y=O;Y<E.length;Y+=3)E[Y+1]+=ee,E[Y+2]+=se*j*Math.min(1,Math.abs(E[Y+2])/.19),E[Y]>.21&&(E[Y]+=ve-.272)}if(M&&!w&&!h&&!p){const j=x?.823:.862,O=[[j-.046,-.027,0,0,0],[j,-.027,0,.168,.162],[.923,-.026,0,.17,.154],[.976,-.023,0,.104,.103],[1,-.023,0,0,0]];fe(O,[O[0],O[1],O[4]],c,t0,10,4)}if((C||D)&&!t){const j=w?.747:x?.818:.849,O=D?16507050:T?16756009:i,ee=D?.306:C?.258:.193;if(!M&&!P){const se=E.length;U([[j-.009,-.023,0,.164,.136],[j-.005,-.044,0,ee,.245],[j+.008,-.044,0,ee,.245],[j+.021,-.023,0,.159,.142]],O,yi,16);for(let Y=se;Y<E.length;Y+=3)E[Y+1]-=.103*Math.max(0,-E[Y]-.072);C&&U([[j-.204,-.229,0,.043,.147],[j-.164,-.234,0,.051,.184],[j-.078,-.201,0,.066,.207],[j,-.149,0,.075,.175]],O,Jr,12)}}if(!M){const j=E.length,O=P?.805:.841,ee=1,se=k?.144:P?.194:.168,Y=k||P,ae=A?-.082:k?.044:-.031,ye=[[O-.039,0,ae,0,0],[O,0,ae,se,se*.91],[O+.042,0,ae,se*1.03,se*.94],[ee-.038,Y?.02:-.041,ae,se*(k?1.16:.82),se*(k?1.08:.79)],[ee,0,ae,0,0]];if(fe(ye,[ye[0],ye[1],ye[3],ye[4]],c,t0,11,5),Y&&ne(.121,O+.013,ae,.113,.016,.131,k?Wt:c,0,9),!t)if(S&&ne(-.091,.975,-.036,.048,.025,.045,l,gi),k){const ue=[];for(let ke=-5;ke<=5;ke++){const ze=ke*.23;ue.push([.009+.149*Math.cos(ze),.888-.024*Math.cos(ze),ae+.143*Math.sin(ze)])}for(let ke=1;ke<ue.length;ke++)H(ue[ke-1],ue[ke],.0064,16759889,fa,.0064,5);for(const ke of[ue[0],ue[10]])ne(...ke,.012,.012,.013,Qt,fa);H([.169,.918,ae],[.189,.918,ae],.041,15177774,fa,.035,16),H([.189,.918,ae],[.193,.918,ae],.028,1263443,0,.028,14);for(const ke of[-1,1])H([.194,.918,ae],[.194,.918+.023*ke,ae],.009,Vt,fa,.001,5),H([.194,.918,ae],[.194,.918,ae+.021*ke],.009,Qt,fa,.001,5)}else if(P){U([[.814,0,ae,.192,.169],[.823,0,ae,.213,.195],[.834,0,ae,.201,.19],[.844,0,ae,.183,.171]],15110422,fa,16);for(const ue of[-1,1])H([.149,.854,ae+.072*ue],[.135,.942,ae+.054*ue],.012,Qt,0,.016),H([.135,.942,ae+.054*ue],[0,.985,ae+.043*ue],.016,Qt,0,.012)}else U([[O+.003,0,ae,.162,.151],[O+.012,0,ae,.183,.169],[O+.049,0,ae,.184,.17],[O+.061,0,ae,.161,.145]],c,t0,18),(A||S)&&(H([.169,O+.034,ae],[.191,O+.034,ae],.027,Qt,fa,.024,12),ne(.192,O+.034,ae,.004,.014,.014,i));const te=w?.102:0,ge=1-te*.22;for(let ue=j;ue<E.length;ue+=3)E[ue+1]-=x&&!P?(1-E[ue+1])*.225:te,E[ue+2]*=ge,b&&x&&(E[ue+1]+=.007*Math.min(1,(1-E[ue+1])*18),E[ue+2]*=.79,E[ue]-=.009),b&&h&&(E[ue+1]+=.012)}X=Qr;const Ie=(w?.46:.506)-(R?.035:C?.011:0),Ue=w?.265:x?.347:.304;if(!t&&I){const j=R?.032:T?.023:.014,O=ie*1.09+j,ee=pe*1.04+j,se=[[.149,-.011,0,ie*.84,pe*.94],[.178,-.012,0,ie*.98+j,pe+j],[.269,-.006,0,O,ee],[.331,.003,0,O+.005,ee+.006],[.429,.004,0,ie*1.044+j,pe*1.017+j],[Ie-.014,.005,0,Ue,pe*1.03],[Ie+.003,0,0,Ue*.86,pe*.88]];if(R&&se.splice(3,0,[.305,0,0,O-.017,ee-.018]),U(se,i,Jr,16),R)U([[Ie-.071,0,0,Ue*.92,pe],[Ie-.056,.006,0,Ue+.032,pe+.051],[Ie-.023,.008,0,Ue+.025,pe+.044],[Ie+.004,0,0,Ue*.83,pe]],l,yi,16),U([[Ie+.006,0,0,Ue*.98,pe*1.042],[Ie+.034,0,0,Ue+.016,pe+.03],[Ie+.061,0,0,Ue*.965,pe*1.065],[Ie+.069,0,0,Ue*.87,pe*.91]],Vt,Ha,16);else if(T){for(const Y of[-1,1]){const ae=Y*pe*.48;U([[.229,O*.76,ae,0,0],[.257,O*.795,ae,.057,.09],[.386,O*.775,ae,.062,.098],[.467,Ue*.807,ae,.043,.076],[.492,Ue*.743,ae,0,0]],Ps,yi,8),H([O*.932,.352,ae-.057],[O*.932,.352,ae+.057],.012,Vt,21,.012,5)}oe(O+.011,.301,0,.012,.02,.096,Wt),we(O+.022,.301,0,.014,.028,.034,.008,ce,21)}if(!A&&!T)for(const Y of[.249,.342,.413]){const ae=O-(Y>.4?.016:0);H([ae-.008,Y,0],[ae+.023,Y,0],.015,Wt,0,.014,8),H([ae+.022,Y,0],[ae+.026,Y,0],.01,L,21,.008,8)}}else!t&&D&&U([[.256,0,0,ie*1.073,pe*1.04],[.287,.001,0,ie*1.124,pe*1.07],[.411,.003,0,ie*1.094,pe*1.046],[Ie-.008,.003,0,Ue,pe*1.03]],i,Jr,16);if(t)ne(.004,Ie,0,Ue*1.03,.057,pe*1.08,i,cu);else if(U([[Ie-.049,.004,0,Ue*.97,pe*1.052],[Ie-.011,.005,0,Ue,pe*1.061],[Ie+.027,.004,0,Ue*.951,pe*1.026],[Ie+.037,0,0,Ue*.75,pe*.76]],i,cu,16),(k||A||S)&&!I){ne(Ue,Ie-.023,0,.043,.034,.046,l,gi,10);for(const j of[-1,1])U([[Ie-.173+j*.025,Ue+.054,.079*j,0,0],[Ie-.131+j*.02,Ue+.049,.059*j,.013,.042],[Ie-.079,Ue+.03,.023*j,.016,.029],[Ie-.022,Ue,.005*j,0,0]],l,gi,7);H([Ue+.04,Ie-.024,0],[Ue+.046,Ie-.024,0],.016,Qt,fa,.014,10)}for(const j of[0,1]){const O=j*2-1;X=v2+j;const ee=(x?.216:.137)*O;if(I){const te=y?.135:.1,ge=y?.089:.074;fe([[0,.031,ee,0,0],[.003,.031,ee,te,ge],[.041,.036,ee,te,ge],[.075,.009,ee,.071,.066],[.139,0,ee,.064,.068],[.145,0,ee,0,0]],[[0,.035,ee,0,0],[.04,.036,ee,te,ge],[.143,0,ee,0,0]],Wt,b2,8,4),t||H([0,.089,ee],[0,.113,ee],.074,R?Vt:Qt,R?Ha:yi,.073,8)}else if(H([0,.035,ee],[0,.151,ee*.92],.044,d,0,.065,6),ne(.039,.04,ee,y?.13:.085,.04,y?.091:.063,d,vi,9),!t)if(b&&x){U([[.004,.078,ee,.048,.045],[.014,.078,ee,.066,.084],[.032,.066,ee,.067,.077],[.05,.052,ee,.047,.052],[.065,.033,ee,0,0]],z,0,12);for(let te=-1;te<=1;te++)H([.053,.031,ee+te*.03],[.149-.022*Math.abs(te),.023,ee+te*.064],.024,z,0,.02),ne(.143-.022*Math.abs(te),.022,ee+te*.064,.032,.021,.026,m?16231222:16757561,0,9)}else for(let te=-1;te<=1;te++){const ge=y?.056:.033;ne((y?.133:.091)-Math.abs(te)*.012,.025,ee+ge*te,y?.058:.034,.023,y?.038:.022,d,Ha,6)}X=y2+j;const se=[.024,.44,pe*.93*O];let Y=[.145,.274,(pe+.023)*O];M&&(Y=[.115,.438,.427*O]),k&&j&&(Y=b?[.145,.621,.414]:[.105,.608,.392]),P&&j&&(Y=[.29,.355,.293]),S&&j&&(X=au,Y=[.33,Oe-.093,rt+.017]),A&&(Y=[.32,.332,.183*O]),F&&(Y=j?[.26,.388,.228]:[.172,.334,-.29]);const ae=I?R?l:Wt:y?z:d,ye=S&&j?[.242,.425,.264]:[se[0]*.4+Y[0]*.6,se[1]*.4+Y[1]*.6,se[2]*.4+Y[2]*.6+.025*O];if(t)H([.02,.44,pe*.76*O],Y,.086,I?i:ae,0,.05);else{const te=R?.086:C?.081:.072;H(se,ye,te,i,e0,te-.008,11),H(ye,Y,te-.008,I?i:ae,I?e0:vi,I?.058:.048,10);const ge=ke=>[ye[0]+(Y[0]-ye[0])*ke,ye[1]+(Y[1]-ye[1])*ke,ye[2]+(Y[2]-ye[2])*ke],ue=I?.47:0;if(H(ge(ue),ge(ue+(D?.28:.16)),te,D||R?Vt:k?Qt:l,k?fa:gi,te-.003,11),ne(...Y,.059,.058,.055,ae,vi,10),k&&j&&!I){ne(Y[0]+.053,Y[1],Y[2],.013,.029,.028,13922149,Ha);for(let ke=-1;ke<=1;ke++){const ze=Y[1]+.044-.011*Math.abs(ke);ne(Y[0]+.02,ze,Y[2]+.034*ke,.037,.026,.022,d,Ha),ne(Y[0]+.055,ze,Y[2]+.034*ke,.009,.012,.011,16621709)}}}if(M&&o==="flags")if(H([.115,.438,.35*O],[.164,.438,.747*O],.014,N,24,.012),t)oe(.15,.36,.655*O,.012,.079,.09,O>0?Ps:Qt,nu);else{H([.164,.438,.737*O],[.167,.438,.766*O],.018,ce,21,.015);for(const te of[!1,!0]){const ge=E.length/3;for(let ue=0;ue<=4;ue++){const ke=.431-.047*ue;for(let ze=0;ze<3;ze++){const Te=.534+.097*ze;if(K(.135+.012*ze+.016*Math.sin(ue*2.46+ze*.54),ke+.009*Math.sin(ue+ze),Te*O,O>0?Ps:Qt,nu),!ue||!ze)continue;const $e=ge+ue*3+ze;te?W.push($e-1,$e-3,$e-4,$e-1,$e,$e-3):W.push($e-4,$e-3,$e-1,$e-3,$e,$e-1)}}}}else if(M)if(t)H(Y,[.153,.438,.681*O],.022,Ps,xi,.029);else{const te=(ge,ue,ke,ze,Te=0)=>H([.115+.15*(ge-.427),.438,ge*O],[.115+.15*(ue-.427),.438,ue*O],ke,ze,Te,ke,b?6:8);te(.346,.51,.025,Wt),te(.343,.363,.033,le,21),te(.477,.514,.034,re),te(.495,.504,.036,L,21),te(.512,.677,.027,Ps,xi),te(.532,.546,.028,Vt,21),te(.65,.661,.028,Vt,21),te(.677,.688,.028,Wt),Pe([[.107,.438,.352*O],[.114,.375,.361*O],[.107,.361,.394*O],[.117,.403,.432*O]],.006,N)}if(k&&!j){const te=ge=>[Y[0]+.92*ge,Y[1]+.31*ge,Y[2]-.17*ge];if(H(te(-.153),te(.157),.044,Vt,25,.044,11),t)continue;for(const ge of[-1,1])H(te(.086*ge),te(.107*ge),.049,re,0,.049,10),H(te(.096*ge),te(.101*ge),.05,L,21,.05,10);H(te(.157),te(.16),.034,N),H(te(.16),te(.163),.028,he),H(te(.163),te(.166),.016,Q),Pe([te(.09),[.246,.283,-.388],[.208,.232,-.402],[.179,.246,-.39],te(.09)],.005,ce,21)}if(P&&j&&t&&o==="lantern")H(Y,[Y[0],Y[1]+.123,Y[2]],.032,Wt,0,.044),ne(Y[0],Y[1]+.16,Y[2],.089,.087,.089,Qt,xi);else if(P&&j&&t&&o==="clipboard")oe(.342,.394,.228,.02,.135,.096,Vt,iu);else if(P&&j&&o==="lantern"){const[te,ge,ue]=Y;H([te,ge-.046,ue],[te,ge+.094,ue],.032,Wt,0,.027),U([[ge+.062,te,ue,.023,.023],[ge+.092,te,ue,.072,.072],[ge+.111,te,ue,.074,.074],[ge+.219,te,ue,.066,.066],[ge+.235,te,ue,.052,.052]],Qt,xi,8),H([te,ge+.208,ue],[te,ge+.253,ue],.086,re,21,.047,10);{H([te,ge+.074,ue],[te,ge+.105,ue],.081,ce,21,.079,10);for(const ke of[-1,1])H([te,ge+.093,ue+.077*ke],[te,ge+.21,ue+.069*ke],.009,ce,21),H([te+.077*ke,ge+.093,ue],[te+.069*ke,ge+.21,ue],.007,ce,21)}}else if(P&&j&&o==="clipboard"){const te=E.length;we(.342,.394,.228,.02,.135,.096,.014,N,24),we(.363,.394,.228,.005,.113,.081,.004,Vt,iu),oe(.371,.504,.228,.011,.015,.05,ce,21),oe(.381,.505,.228,.005,.007,.031,Wt),H([.352,.488,.323],[.375,.322,.338],.009,Qt),H([.375,.322,.338],[.378,.295,.341],.009,Vt,0,.001);for(let ge=te;ge<E.length;ge+=3)E[ge]-=.21*(E[ge+1]-.394)}else if(P&&j){const te=(ge,ue=0,ke=0)=>[Y[0]+.446*ge+.716*ue+.537*ke,Y[1]+.895*ge-.357*ue-.268*ke,Y[2]-.6*ue+.8*ke];if(H(te(-.117),te(.169),.019,le,21,.025),t)for(const ge of[-1,1])H(te(.151),te(.219,.048*ge),.018,le,21);else{H(te(-.103),te(.084),.028,re,0,.028,9);for(const Be of[-.105,-.083,.063,.083])H(te(Be),te(Be+.011),.029,ce,21,.029);const ge=Array.from({length:11},(Be,at)=>te(-.137+.028*Math.cos(at*.62832),.028*Math.sin(at*.62832)));Pe(ge,.011,le,21);const ue=[[.109,-.015],[.155,-.068],[.201,-.072],[.234,-.045],[.184,-.032],[.164,.001],[.188,.037],[.244,.027],[.222,.067],[.168,.082],[.12,.032]],ke=E.length/3,ze=ue.length;for(const Be of[-1,1])for(const[at,yt]of ue)K(...te(at,yt,Be*.022),le,21);const Te=ue.map(([Be,at])=>new Dt(at,Be)),$e=kl.isClockWise(Te),Qe=kl.triangulateShape(Te,[]);for(const[Be,at,yt]of Qe)W.push(ke+yt,ke+at,ke+Be,ke+ze+Be,ke+ze+at,ke+ze+yt);for(let Be=0;Be<ze;Be++){const at=ke+Be,yt=ke+(Be+1)%ze;$e?W.push(at,at+ze,yt,yt,at+ze,yt+ze):W.push(at,yt,at+ze,yt,yt+ze,at+ze)}H(te(.138,0,-.035),te(.138,0,.035),.022,ce,21,.022,10),H(te(.138,0,-.037),te(.138,0,.037),.012,Wt)}}}if(X=A?x2:Qr,A&&o==="rope")if(t)ne(.37,.318,0,.075,.141,.174,he,23);else{const j=b?14:16;for(let O=0;O<5;O++){const ee=[];for(let se=0;se<=j;se++){const Y=se*Math.PI/(j/2);ee.push([.374+.009*Math.sin(Y*2+O)-.007*O,.307+(.151-.012*O)*Math.cos(Y),(.2-.012*O)*Math.sin(Y)])}Pe(ee,.022,he,23)}for(const O of[-.022,0,.022])H([.358,.368,O],[.358,.471,O],.034,re,0,.027);Pe([[.388,.415,.047],[.406,.337,.09],[.39,.221,.074],[.407,.184,.028],[.405,.202,-.046]],.018,he,23)}else if(A&&o==="supplies")if(t)oe(.371,.31,0,.093,.113,.163,11957054);else{we(.371,.3,0,.1,.089,.169,.011,N,20);for(const j of[.219,.28,.341,.402])we(.371,j,0,.11,.026,.178,.009,15248482,20);for(const j of[-1,1]){oe(.483,.309,.147*j,.009,.121,.021,N,24);for(const O of[.219,.402])H([.491,O,.147*j],[.497,O,.147*j],.011,ce,21);ne(.375,.401,.086*j,.062,.059,.067,j>0?Ps:Qt,0,9),ne(.382,.457,.069*j,.021,.009,.037,5744723)}}else if(A&&t)oe(.38,.32,0,.087,.107,.163,14261592,k2);else if(A){we(.38,.312,0,.096,.097,.168,.017,13076294,20),we(.38,.229,0,.099,.017,.171,.018,N,24),we(.38,.401,0,.099,.023,.171,.018,15644008,20),we(.38,.383,0,.1,.005,.172,.017,Q);for(const O of[-1,1]){const ee=.115*O;oe(.38,.322,ee,.102,.11,.019,re);for(const se of b?[0]:[-.008,.008])Pe([[.283,.244,ee+se],[.282,.422,ee+se],[.298,.437,ee+se],[.469,.437,ee+se],[.488,.421,ee+se],[.488,.228,ee+se],[.475,.214,ee+se],[.31,.214,ee+se]],.006,he,23);oe(.489,.286,ee,.007,.022,.025,ce,21),oe(.496,.286,ee,.003,.013,.016,N),oe(.499,.289,ee,.003,.005,.017,L,21),Pe([[.305,.349,.167*O],[.32,.353,.204*O],[.406,.353,.204*O],[.429,.349,.167*O]],.009,Q),oe(.409,.301,.169*O,.042,.025,.004,Vt,25)}oe(.48,.321,0,.004,.049,.078,Vt,22),H([.484,.285,-.061],[.493,.285,-.061],.023,11284532,0,.022,12),H([.493,.285,-.061],[.495,.285,-.061],.013,15688516);const j=b?8:12;for(let O=0;O<3;O++){const ee=.061-.014*O;Pe(Array.from({length:j+1},(se,Y)=>{const ae=Y*Math.PI/(j/2);return[.38+ee*Math.cos(ae),.435+.003*O,ee*Math.sin(ae)]}),.009,he,23)}oe(.381,.439,.045,.013,.012,.033,N),Pe([[.439,.434,0],[.46,.433,-.046],[.481,.422,-.077],[.491,.374,-.099]],.008,he,23)}if(F&&t)oe(.146,.249,-.324,.111,.094,.065,1792373,M2);else if(F){we(.146,.231,-.323,.124,.092,.066,.021,N,24),we(.146,.158,-.323,.126,.019,.067,.019,Q),we(.146,.306,-.323,.128,.035,.071,.018,re,24),we(.146,.278,-.391,.105,.044,.009,.008,re,24),oe(.146,.235,-.399,.1,.005,.005,11102780),H([.146,.27,-.4],[.146,.27,-.41],.05,Vt,26,.05,13),H([.269,.245,-.319],[.278,.245,-.319],.044,Vt,26,.044,13);for(const O of[-.079,.079]){const ee=.146+O;oe(ee,.25,-.399,.014,.073,.008,Q),oe(ee,.23,-.407,.02,.018,.006,ce,21),oe(ee,.23,-.412,.012,.01,.004,N),oe(ee,.23,-.416,.002,.012,.002,L,21),H([ee,.294,-.406],[ee,.294,-.412],.008,L,21)}Pe([[.061,.333,-.327],[.083,.371,-.327],[.209,.371,-.327],[.231,.333,-.327]],.012,Q);const j=[[.174,.335,-.348],[.244,.359,-.26],[.301,.407,-.108],[.302,.437,.004],[.254,.499,.135],[.13,.533,.219],[.023,.527,.273]];Pe(j,.022,N,24),Pe(j.map(([O,ee,se])=>[O+.016,ee+.004,se]),.0055,he),H([.295,.396,-.145],[.308,.411,-.091],.026,ce,21)}if(S){const j=E.length;if(X=au,t)H([.213,.71,.123],[.51,.71,.123],.049,Wt,0,.062,9),H([.462,.71,.123],[.535,.71,.123],.086,ce,21);else{const se=(Y,ae,ye,te,ge=21,ue=ye)=>H([Y,.71,.123],[ae,.71,.123],ye,te,ge,ue,12);se(.194,.234,.055,Wt,0,.05),se(.233,.312,.04,ce),se(.247,.261,.047,L),se(.296,.442,.052,N,24,.061);for(const Y of[.292,.31,.392,.421])se(Y,Y+.012,.061+(Y-.292)*.05,ce);se(.428,.497,.07,re,0,.08),se(.49,.538,.082,ce),se(.528,.543,.084,L),se(.542,.546,.073,Wt,0),se(.546,.552,.063,1459816,27,.057),ne(.552,.728,.109,.005,.016,.018,10022632,21),ne(.552,.741,.133,.004,.007,.007,Vt,21),Pe([[.301,.666,.162],[.321,.576,.209],[.384,.543,.205],[.445,.578,.19],[.475,.66,.17]],.008,Q),H([.455,.763,.133],[.455,.8,.133],.029,ce,21,.031,8),H([.455,.791,.133],[.455,.805,.133],.032,Wt,0,.031,10)}const O=rt-.123,ee=Oe-.71;for(let se=j;se<E.length;se+=3)E[se+1]+=ee,E[se+2]+=O}const Me=new pt;Me.name="watch-"+e+"-"+f+(b?"-"+n:"");const me=b&&h?m?1.109:1.09:1;if(me!==1)for(let j=0;j<E.length;j++)E[j]/=me;return Me.setAttribute("position",new Ke(E,3)),Me.setAttribute("color",new Ke(q,3)),Me.setAttribute("sailorForm",new w0($,3)),Me.setAttribute("sailorPiece",new w0(Z,4)),Me.setIndex(W),Me.computeVertexNormals(),Me.computeBoundingBox(),Me.computeBoundingSphere(),Me.boundingSphere.radius+=.13+(me-1),Me}function jf(e){return e.replace("void main() {",`void main() {
    mat4 watchFrame=instanceMatrix;
    watchFrame[0].w=affineRow.x; watchFrame[1].w=affineRow.y; watchFrame[2].w=affineRow.z;
    #define instanceMatrix watchFrame
  `)}const If=`
vec2 watchEye(float animal, bool styled, bool arctic) {
  if(styled) {
    if(animal==3.) return arctic ? vec2(.207,.771) : vec2(.187,.766);
    if(animal==0.) return vec2(arctic?.122:.133,.702);
    return vec2(arctic?.123:.133,.706);
  }
  float gap=animal==3.?.242:animal==1.?.123:animal==0.?.127:animal==4.?.096:.117;
  return vec2(gap,animal==3.?.766:animal==2.?.623:.709);
}
`,_f=`
${If}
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
  bool styled=sailorForm.z>=3., arctic=sailorForm.z==4.;
  if(styled && animal==0.) p*=arctic ? 1.109 : 1.09;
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
  // Only the sleeve needs the cuff distance. Other finishes can pass
  // their coat code in the same varying for the face and tail paint.
  if(sailorPiece.y!=4.) sailorPaint.z=sailorForm.z;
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
      vec2 pivot=watchEye(animal,styled,arctic);
      float center=pivot.y, dz=abs(p.z)-pivot.x;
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
`,z2=`
${If}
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
  bool styled=finish!=4. && sailorPaint.z>2.5, arctic=styled && sailorPaint.z>3.5;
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
    vec2 eye=vec2(z,p.y)-watchEye(animal,styled,arctic);
    vec3 coffee=vec3(.018,.009,.015);
    float flank=1.-smoothstep(.16,.225,z);
    if(finish==11. && frog && styled) {
      float dist=length(eye*vec2(1.,.94))+(arctic?.006:0.);
      vec3 irisBand=arctic?vec3(.036,.238,.19):vec3(.008,.185,.21);
      dye=mix(dye,irisBand,1.-smoothstep(.092-aa,.092+aa,dist));
      dye=mix(dye,arctic?vec3(1.,.91,.54):vec3(1.,.74,.25),1.-smoothstep(.082-aa,.082+aa,dist));
      dye=mix(dye,vec3(.015,.116,.14),1.-smoothstep(.072-aa,.072+aa,dist));
    }
    if(finish==1.) {
      float bib=softDot(vec2(p.z,p.y-.327),vec2(frog?.28:bird?.285:.222,.264),aa);
      float cheek=0.;
      if(bird) {
        cheek=softDot(eye+vec2(.014,.052),vec2(.119,.165),aa);
        cheek=max(cheek,softDot(vec2(p.z,p.y-.546),vec2(.208,.153),aa));
      } else if(styled && fox) {
        float wake=.625+(arctic?.012:0.)+.042*smoothstep(.151,.322,z)+.022*(1.-smoothstep(.0,.102,z));
        cheek=(1.-smoothstep(wake-aa,wake+aa,p.y))*smoothstep(.464,.515,p.y);
        float mask=1.-smoothstep(.065-aa,.065+aa,abs(p.y-.70-.036*smoothstep(.16,.306,z)));
        if(arctic) dye=mix(dye,vec3(.044,.111,.209),mask*smoothstep(.02,.087,z)*smoothstep(-.11,.17,p.x));
        float plume=1.-smoothstep(.003-aa,.003+aa,abs(p.y-.785+.015*cos(26.*z))-.017*(1.-smoothstep(.012,.121,z)));
        plume*=1.-smoothstep(.109,.121,z);
        if (!arctic) cheek=max(cheek,plume);
        if(arctic) cheek=max(cheek,1.-smoothstep(.049-aa,.049+aa,z+.39*abs(p.y-.692)));
      } else if (styled && pup) {
        float rim=.625+.036*exp(-pow(abs(z-.057)*16.,2.));
        cheek=max((1.-smoothstep(rim-aa,rim+aa,p.y))*smoothstep(.415,.526,p.y),softDot(vec2(z-.052,p.y-.617),vec2(.085,.065),aa));
        float stripe=(arctic?.034:.028)+.037*smoothstep(.72,.833,p.y)+.048*(1.-smoothstep(.63,.702,p.y));
        cheek=max(cheek,band(p.z-(arctic?.0:.016)*sin((p.y-.644)*23.),stripe,aa));
        if(!arctic) {
          float saddlePatch=softDot(vec2(p.z+.152-.25*(p.y-.699),p.y-.752),vec2(.112,.141),aa);
          dye=mix(dye,vec3(.223,.061,.033),saddlePatch*smoothstep(-.1,.07,p.x));
        } else {
          float side=softDot(vec2(z-.216,p.y-.607),vec2(.121,.071),aa);
          dye=mix(dye,vec3(.97,.477,.151),side);
        }
      } else if (styled && frog) {
        float edge=(arctic?.656:.648)-.036*smoothstep(.069,.322,z)+.006*cos(z*29.);
        cheek=(1.-smoothstep(edge-aa,edge+aa,p.y))*smoothstep(.41,.491,p.y);
        float surf=band(p.y-edge-.013,.006,aa)*smoothstep(.14,.265,z);
        dye=mix(dye,vec3(.047,.303,.338),surf);
        float cove=softDot(vec2(z-.268,p.y-.671),vec2(.067,.031),aa);
        dye=mix(dye,arctic?vec3(.986,.283,.035):vec3(.048,.33,.287),.81*cove);
        for (int k=0;k<3;k++){
          float u=float(k);
          float dotA=softDot(vec2(z-.232-u*.034,p.y-.66-u*.009),vec2(.014-.0027*u),aa);
          dye=mix(dye,(arctic?vec3(1.,.934,.44):vec3(1.,.85,.38)),dotA);
        }
        float nostril=softDot(vec2(z-.034,p.y-.675-.12*(z-.034)),vec2(.008,.006),aa);
        dye=mix(dye,vec3(.012,.117,.116),nostril*smoothstep(.14,.24,p.x));
      } else if(fox) {
        cheek=(1.-smoothstep(.637-aa,.64+aa,p.y-.042*smoothstep(.06,.243,z)))
          *smoothstep(.465,.579,p.y);
      } else if(kitten) {
        cheek=softDot(vec2(p.z,p.y-.598),vec2(.195,.094),aa);
        if(p.x>0.) dye*=1.-.32*smoothstep(.754,.81,p.y)*max(band(z-.072,.016,aa),band(z,.016,aa));
      }
      float cream=max(cheek,bib)*smoothstep(-.02,.09,p.x);
      dye=mix(dye,fox&&arctic?vec3(.965,.99,1.):frog&&styled?vec3(1.,.9,.601):wool,cream);
      if(styled && (pup||fox) && p.x>.1) {
        for (int k=0;k<3;k++){
          float u=float(k);
          vec2 center=vec2(.076+u*.017,.621-.011*mod(u,2.)+.002*u);
          if(fox) center+=vec2(.093,.001+u*.01);
          float spot=softDot(vec2(z,p.y)-center,vec2(.0065-u*.0005),aa);
          dye=mix(dye,fox?vec3(.73,.232,.065):vec3(.233,.076,.029),.83*spot);
        }
      }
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
        dye=mix(dye,mark,furPatch*stamp*detail*(styled && p.y>.54?.08:1.));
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
      if(!frog || (finish==11. && (!styled || p.x>.167))) {
        vec2 lens=eye;
        lens.x-=.004*sign(p.z)*sailorPaint.w;
        float slope=.46*frown-.34*worry+.18*attention;
        lens.y-=lid*(.01-12.*lens.x*lens.x)*(1.-1.7*fatigue)+slope*lens.x;
        float radius=styled ? (frog ? (arctic?.048:.053) : pup?.031:.029)
          : frog?.044:pup?.035:kitten?.022:fox?.024:.029;
        float iris=softDot(lens,vec2(mix(radius,.038,lid),mix(radius*1.08,.0065,lid))*(1.+.23*startled),aa);
        if((frog && !styled) || bird) dye=mix(dye,wool,softDot(eye,vec2(radius+.012,radius+.015),aa)*(1.-lid));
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
          if(styled && pup) {
            vec3 hair=arctic?vec3(.96,.457,.126):p.z<0.?wool:coffee;
            brow=softDot(vec2(eye.x+.004,eye.y-lift-bend*eye.x),vec2(.032,.015),aa);
            dye=mix(dye,hair,brow*detail*.91);
          } else if(!styled || !frog) dye=mix(dye,fox&&arctic?vec3(.033,.088,.155):line,brow*detail*browAlpha);
        }
      }
      if(finish==1.) {
        vec2 cheek=eye-vec2(frog?-.043:.036,frog?-.106:-.061);
        float blush=softDot(cheek,vec2(.044,.021),aa+.007);
        dye=mix(dye,vec3(1.,.266,.213),blush*(.28+.26*joy+.19*relief+.31*frown));
        if(detail>0. && ((pup && !styled) || hare)) {
          float strokes=band(abs(cheek.x-.74*cheek.y)-.014,.0045,aa)*band(cheek.y,.014,aa);
          dye=mix(dye,vec3(.96,.163,.117),strokes*detail);
        }
        if(detail>0. && kitten && eye.x>.085 && detail<.5) {
          float whisker=band(eye.y+.048-.18*eye.x,.0045,aa)+band(eye.y+.069+.13*eye.x,.004,aa);
          dye=mix(dye,coffee,.82*whisker*detail);
        }
        if(detail>0. && !bird && z<(styled?.163:.095)) {
          float smileY=hare?.541:frog?.594:fox?.604:.603;
          float span=frog?.078:kitten?.052:.048;
          if(styled) {
            smileY=frog?.612:fox?.607:.599;
            span=frog?(arctic?.077:.107):fox?.061:.057;
          }
          float curve=.007+.015*joy+.01*relief-.03*frown-.024*worry-.009*fatigue-.007*attention;
          float arc=smileY+curve*(frog?1.55:1.)*pow(min(1.,z/span),2.);
          if(styled && frog) arc+=.012*smoothstep(.038,span,z)+.003*sin(25.*p.z);
          if(styled && (fox || pup)) arc+=.008*(1.-smoothstep(.0,.025,z))+.007*smoothstep(.025,span,z);
          if(kitten || hare) arc+=.007*(1.-smoothstep(0.,.026,z));
          float smile=band(p.y-arc,frog?.007:.005,aa)*(1.-smoothstep(span-aa,span+aa,z));
          float nose=!frog && !(styled && pup) ? band(p.z,.0035,aa)*band(p.y-smileY-.021,.019,aa) : 0.;
          float mouth=softDot(vec2(p.z,p.y-smileY),vec2(.041,.003+.028*joy),aa);
          mouth*=1.-smoothstep(arc-aa,arc+aa,p.y);
          float gasp=softDot(vec2(p.z,p.y-smileY+.004),vec2(.02,.025),aa);
          if(styled && pup && !arctic) {
            float pant=softDot(vec2(p.z,p.y-.592),vec2(.036,.024),aa)*(1.-smoothstep(arc-aa,arc+aa,p.y));
            mouth=max(mouth,pant);
          }
          float lips=mix(max(nose,max(smile,mouth)),gasp,startled);
          dye=mix(dye,coffee,lips*detail);
          float tongue=softDot(vec2(p.z,p.y-smileY+.025),styled?vec2(.029,.016):vec2(.032,.013),aa);
          dye=mix(dye,vec3(1.,.18,.19),tongue*mouth*detail);
        }
      }
    }
  } else if(finish==10. && styled && fox) {
    float cap=smoothstep(.972-aa,.972+aa,p.y-.40*(z-.26));
    if(p.x<-.022 || p.y>1.0 || z>.325)
      dye=mix(dye,arctic?vec3(.034,.088,.155):vec3(.062,.021,.026),cap);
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
    if(styled && fox) {
      float edge=p.y+.31*(z-.41)-.033*cos((p.x+.4)*22.);
      float tip=smoothstep(.492-aa,.492+aa,edge);
      dye=mix(dye,arctic?vec3(.11,.244,.337):vec3(.25,.041,.028),band(edge-.439,.016,aa));
      dye=mix(dye,arctic?vec3(.97,.99,1.):wool,tip);
    } else if(fox || kitten) dye=mix(dye,wool,smoothstep(.479-aa,.484+aa,p.y-.37*(p.x+.25)));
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
`,W0=new WeakMap;function A2(e){const t=W0.get(e);if(!t)throw new TypeError("Expected a sailor material");if(t.depth)return t.depth;const a=new Vi({depthPacking:Sd});return a.customProgramCacheKey=()=>"watch-shadow-v5",a.onBeforeCompile=s=>{s.uniforms.affineRow={value:new Float32Array(3)},s.uniforms.watchClock=t.clock,s.vertexShader=_f+jf(s.vertexShader).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 sailorNormal=normal;
      sailorPose(transformed,sailorNormal);`)},t.depth=a,a}function P2(e){const t=new kd({vertexColors:!0}),a=r2();return W0.set(t,{clock:e}),t.addEventListener("dispose",()=>{const s=W0.get(t);a.dispose(),s.depth?.dispose(),s.depth=void 0}),t.name="deck-watch",t.customProgramCacheKey=()=>"deck-watch-v7",t.onBeforeCompile=s=>{s.uniforms.affineRow={value:new Float32Array(3)},s.uniforms.watchClock=e,s.uniforms.brushPrint={value:a},s.vertexShader=_f+u2+jf(s.vertexShader).replace("#include <color_vertex>",`#include <color_vertex>
        if(sailorForm.z>0. && sailorForm.z<3.) vColor.rgb=sailorFur(vColor.rgb);`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 sailorPoint=position;
        sailorPose(sailorPoint,objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=sailorPoint;`),s.fragmentShader=z2+ec+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 sailorGlint;
        sailorDye(diffuseColor.rgb,sailorGlint);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        vec3 facet=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        float cut=abs(sailorPaint.x-12.)<.5 ? .08 : .41;
        if(dot(facet,facet)>1.e-28) normal=normalize(mix(normal,normalize(facet),cut));`).replace("#include <opaque_fragment>",`
        ${f2}
        #include <opaque_fragment>`)},t}function C2(e,t,a,s,o,n){return o||n>=40?"storm":e==="arctic"||e==="antarctic"||s==="snow"?"cold":s==="rain"?"rain":t==="day"&&a==="summer"?"heat":"fair"}const D2=[0,3,5],lu=["classic","harbor","arctic"];function F2(e,t,a){const s=vt(it("watch",e,t)),o=it("watch-variant",e,t),n=[0,1,2,3,4,5];return Array.from({length:a},(r,i)=>{if(i%n.length===0)for(let f=n.length-1;f>0;f--){const h=Math.floor(s()*(f+1));[n[f],n[h]]=[n[h],n[f]]}const c=n[i%n.length],l=D2.indexOf(c),u=l<0?"classic":lu[(o+l+Math.floor(i/n.length))%lu.length];return{species:c,variant:u,dye:Math.fround(s()),temperament:s(),offset:Math.fround(s()*6.28),pace:.78+.39*s(),delay:.06+.48*s()}})}function T2(){return{mood:ht.neutral,strength:0,brace:0,lean:0,nod:0,gaze:0,gesture:0,yaw:0,work:0,glyph:0,cue:0,cueAt:-1/0}}const zo=be.smoothstep;function R2(e,t){const a=t.offset,s=e*t.pace;return s+a*2.5+.72*Math.sin(s*.53+a)+.94*Math.sin(s*.24+2.8*a)}function B0(e,t,a,s={wind:0,gust:0,heel:0,sea:0}){return s.wind=Math.min(1,t.wind/55),s.gust=.66+.21*Math.sin(.94*a),s.heel=zo(Math.abs(e.heel),.024,.17),s.sea=.18*zo(t.seaState,3,8),s}function L2(e,t,a,s,o,n,r,i=B0(s,o,n)){const{temperament:c,offset:l,delay:u}=a,f=n*a.pace,h=zo(Math.sin(f*.95+l)+.48*Math.sin(.494*f-l),-.32,.84),y=zo(Math.cos(f*.59-l)+.4*Math.sin(f*.86+l),.35,1.2),w=o.weather==="storm",x=w||o.weather==="rain",p=t.duty==="sight"||t.duty==="bridge",v=t.duty==="boat"||t.duty==="care",b=t.duty==="flight",m=i.wind*(i.gust+.13*Math.cos(2.23*n+l)),z=i.heel;e.brace=Math.min(1,m*.79+z*.75+s.surge*.83+i.sea),e.lean=be.clamp(Math.sin(s.windAngle-t.yaw)*m-4*s.heel,-1,1),e.work=t.role==="signal"?t.task:t.task*(.23+.77*h),e.nod=.14*h,e.gaze=p?.22*y:t.duty==="plant"?-.57*h:0,e.gesture=y*(t.role==="captain"?.18:.46),e.yaw=t.route?0:(.15+.27*Number(p))*(h-.58*y-.35),e.mood=h>.62?ht.focus:ht.neutral,e.strength=.66;let g=0;t.tool==="clipboard"&&(e.gaze=-.73*h,e.nod=.49*h,e.gesture=h),(t.tool==="rope"||t.tool==="supplies"||t.role==="deckhand")&&(e.gaze=-.36*(1-r),e.gesture=.7*(1-r),e.nod=.39*y*(1-r)),x?(e.mood=c<.22?ht.worried:c<.54||w?ht.grumpy:ht.focus,e.strength=w?.92:.64,e.gaze-=m*.29):o.weather==="cold"&&h<.21&&c<.52?e.mood=ht.tired:o.weather==="heat"&&c>.68&&y>.62&&(e.mood=ht.tired,e.nod=.34,e.gesture=.84);const d=n-s.selectedAt;if(s.highlighted&&d<3.6&&!o.reduced){const M=zo(d,.49,.92)*(1-zo(d,1.96,3.55));e.gesture=M,e.nod=M*(.65+.35*Math.sin(8*d)),d>.55&&d<2.99&&(e.mood=w?c>.5?ht.angry:ht.grumpy:x?ht.worried:c<.33&&d<1.54?ht.surprise:c>.82&&t.role!=="captain"?o.weather==="heat"?ht.tired:ht.grumpy:c>.57&&t.role!=="captain"?ht.relieved:ht.joy,e.strength=.97,g=1)}if(o.result!==null&&(e.mood=o.result?c<.51?ht.relieved:ht.joy:c<.38?ht.tired:ht.worried,e.strength=.94,e.gesture=o.result?.91:.08,e.gaze=o.result?.49:-.52,g=2),s.launch>0&&s.launch<16&&v){const M=zo(s.launch,0,.79)*(1-zo(s.launch,15.57,16)),P=s.launch<3.15||s.launch>12.95;e.yaw=s.turn*M,e.nod=.16*h,e.gaze=(s.aboard?.41:-.43)*M,e.work=(P?.97:.29)*M,e.gesture=P?.93:.38,e.mood=s.launch<1.46?ht.surprise:s.launch>14.1?ht.relieved:ht.focus,e.strength=.89,P&&(g=s.launch<3.15?3:4)}if(s.aircraft>.001&&(b||p)){const M=s.aircraft*(b?1:.69);e.yaw=s.bearing*M,e.gaze=s.aloft?.83*M:-.19*M,e.work=t.task+(1-t.task)*M,e.gesture=M,e.mood=b?ht.focus:ht.surprise,e.strength=.95,p&&(g=5)}else s.relief>0&&b&&!w&&(e.mood=ht.relieved,e.gesture=s.relief,e.gaze=.6*s.relief,e.strength=s.relief,g=6);const k=n-s.whistleAt-u;if(k>=0&&k<3.12&&(p||t.role==="signal"||s.warning)){const M=zo(k,0,.35)*(1-zo(k,2,3.1));e.gesture=M,e.nod=M,e.gaze=.37*M,e.yaw+=.57*M*(t.z>0?1:-1),e.mood=s.warning?ht.surprise:ht.focus,e.strength=.96,g=7}(s.surge>.18||w&&(s.flash>.76+u*.3||z>.81))&&(e.mood=s.surge>.56?ht.surprise:c<.31?ht.angry:c>.63?ht.worried:ht.grumpy,e.strength=1,e.nod=.62*z,e.gaze=Math.max(s.flash,s.surge)*.74,e.gesture=1,e.work*=.34,g=8),g!==e.cue&&(e.cue=g,g&&(n-e.cueAt>1.75||g===1||g===8)&&(e.cueAt=n));const S=n-e.cueAt-(g===1?.06:u);e.glyph=g&&e.mood!==ht.focus&&!o.reduced?zo(S,0,.18)*(1-zo(S,.83,1.27)):0}function $f(e){switch(e){case"fleet-aviation-ship":case"short-deck-aviation-ship":case"uncrewed-aviation-ship":return[-1.42,.301,-.205];case"expeditionary-aviation-dock":return[-.71,.247,0];case"undersea-systems-tender":case"autonomous-mine-support-ship":return[-1.4,.23,0];case"stealth-littoral-corvette":return[-.93,.075,0];case"area-defense-destroyer":case"multirole-frigate":return[-.93,.123,0];default:return}}const a0=1.45,s0=3.3,E2=4,j2=7.25;function I2(e){const t=new Map,a={},s={},o=new Map;for(const i of e){if(i.domain==="subsurface")continue;const c=o.get(i.type)??[];c.push(i),o.set(i.type,c),(i.domain==="air"?s:a)[i.type]=c.length}if(!Object.keys(s).length||!Object.keys(a).length)return t;for(const i of o.values())i.sort((c,l)=>c.ordinal-l.ordinal);const{assignmentsByAircraft:n}=Nd(of,S0,a,s),r=new Map;for(const i of S0){const c=o.get(i.id);if(!c)continue;const l=i.kind==="rotary"||i.kind==="uncrewed-vertical",u=l?.228:/surveillance|patrol|relay|refueling|support/.test(i.id)?.157:.1,f=l?.236:.224,h=f*u*(i.id.includes("uncrewed")?.78:1),{relativeSpeed:y}=qs(i.id);let w=0;for(const[x,p]of Object.entries(n[i.id])){const v=o.get(x),b=$f(x);if(!b){w+=p;continue}let m=r.get(x)??0;for(let z=0;z<p;z++,m++){const g=v[m%v.length],d=c[w++],k=Math.floor(m/v.length)*E2,S=g.heading,M=g.position[0]+Math.cos(S)*3.7*g.visualScale,P=g.position[2]-Math.sin(S)*3.7*g.visualScale;t.set(d.key,{aircraftKey:d.key,hostKey:g.key,vertical:l,deck:b,start:k,duration:j2,clearance:h,deckScale:f,course:S,waypointX:M,waypointZ:P,relativeSpeed:y})}r.set(x,m)}}return t}const Pa=new J,Xa=new J,n0=new J,hn=new Yi,i0=new va,bi=e=>Math.atan2(Math.sin(e),Math.cos(e)),Cs=(e,t,a)=>e+(t-e)*a;function _2(e,t,a,s,o,n=1,r){const i=s-e.start;if(i<0)return null;if(i>=e.duration)return a;t.matrixWorldAutoUpdate&&t.updateWorldMatrix(!0,!1),t.matrixWorld.decompose(Pa,i0,n0),hn.setFromQuaternion(i0,"YZX");const[c,l,u]=e.deck,f=e.deckScale*n0.x,h=s0-a0,y=Math.min(1,Math.max(0,(i-a0)/h)),w=e.vertical?0:1.72-c,x=e.vertical?y:Math.max(0,(y-.76)/.24),p=e.vertical?1.04:.136,v=hn.z+(e.vertical?0:.15*x*x*(3-2*x));Pa.set(c+w*y*y,l+e.clearance+p*x*x,u).applyMatrix4(t.matrixWorld),Xa.set(2*w*y/h,2*p*x/(h*(e.vertical?1:.24)),0).multiply(n0).applyQuaternion(i0);const b=e.duration-s0,m=Math.max(0,i-s0)/b,z=1-m,g=m*m*m*(10+m*(-15+6*m)),d=n*30*m*m*z*z/b,k=m*z*z*z*(1+3*m)*b,S=n*z*z*(1+2*m-15*m*m),M=64*m*m*m*z*z*z,P=n*192*m*m*z*z*(1-2*m)/b,[A,F,C]=a.position;let R=hn.y,D=0;if(m>0)if(e.vertical||a.advance!==void 0)R+=g*bi(a.heading-R);else{const K=Fa*z*b/n,U=Math.cos(K),ne=Math.sin(K),H=a.heading-K,oe=A*U-C*ne-e.waypointX-1.2*Math.cos(H),ce=C*U+A*ne-e.waypointZ+1.2*Math.sin(H),L=Math.atan2(-ce,oe),N=be.smoothstep(m,0,.54),Q=be.smoothstep(m,.42,.98),le=bi(L-e.course);R=e.course+(1-N)*bi(R-e.course)+N*le+Q*(bi(H-L)+K),D=-1.6*Math.sin(le)}const T=D*Math.sin(e.course),I=D*Math.cos(e.course),$=Xa.x*S+(A-Pa.x)*d+T*P+g*a.velocity[0],E=Xa.y*S+(F-Pa.y)*d+g*a.velocity[1],q=Xa.z*S+(C-Pa.z)*d+I*P+g*a.velocity[2],Z=(a.advance??0)*g,W=r??qi(),{position:B,velocity:X}=W;return B[0]=Cs(Pa.x,A,g)+k*Xa.x+M*T,B[1]=Cs(Pa.y,F,g)+k*Xa.y,B[2]=Cs(Pa.z,C,g)+k*Xa.z+M*I,X[0]=$+(o?.velocity[0]??0)*(1-g),X[1]=E+(o?.velocity[1]??0)*(1-g),X[2]=q+(o?.velocity[2]??0)*(1-g),W.speed=Math.hypot(X[0],X[1],X[2]),W.heading=R,W.advance=Z,W.pitch=Cs(v,a.pitch,g)+(e.vertical?-.08:.14)*M,W.bank=Cs(hn.x,a.bank,g)+(e.vertical?0:.25)*M*Math.sin(hn.y-R),W.visualScale=Cs(f,a.visualScale,g),W.moving=i>a0,W.motionStrength=Math.min(1,W.speed/e.relativeSpeed),W}function $2(e,t){const a=new _a(1,1),s=new vo(new Float32Array(t*2),2).setUsage(nt);a.setAttribute("reaction",s);const o=new gt({depthWrite:!1,transparent:!0,toneMapped:!1,vertexShader:`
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
    `}),n=new Yt(a,o,t);n.name="watch-reactions",n.userData.dreamEmissionExcluded=!0,n.frustumCulled=!1,n.renderOrder=9,n.instanceMatrix.setUsage(nt),n.count=0,n.visible=!1,e.add(n);const r=new bt,i=new J,c={start:0,count:0},l={start:0,count:0};return{begin(){n.count=0},add(u,f,h,y,w){const x=n.count++;i.copy(u).addScaledVector(f,h*(.683+.037*w)),r.elements[0]=h*.322,n.setMatrixAt(x,r.setPosition(i)),s.setXY(x,y,w)},end(){n.visible=n.count>0,n.visible&&(n.instanceMatrix.clearUpdateRanges(),s.clearUpdateRanges(),c.count=n.count*16,l.count=n.count*2,n.instanceMatrix.updateRanges.push(c),s.updateRanges.push(l),n.instanceMatrix.needsUpdate=s.needsUpdate=!0)}}}const nc={captain:"Captain",lookout:"Lookout",signal:"Flight director",engineer:"Engineer",deckhand:"Deckhand",medic:"Medic"},W2={captain:"bridge",lookout:"sight",signal:"flight",engineer:"plant",deckhand:"stores",medic:"care"},B2={bridge:"Bridge",sight:"Lookouts",flight:"Flight deck",boat:"Boat handling",stores:"Stores and lines",plant:"Engineering",care:"Medical"};function Wf(e){const t=e==="fleet-aviation-ship",a=t||e==="short-deck-aviation-ship"||e==="uncrewed-aviation-ship",s=e==="expeditionary-aviation-dock",o=e==="undersea-systems-tender"||e==="autonomous-mine-support-ship",n=e==="stealth-littoral-corvette";return{full:t,flat:a,dock:s,support:o,low:n,modelLength:a||s?3.75:o?2.5:2.86,lengthMetres:t?310:a?252:s?226:o?121:n?115:e==="area-defense-destroyer"?167:148}}function Bf(e){const{full:t,flat:a,dock:s,support:o,low:n,modelLength:r,lengthMetres:i}=Wf(e);function c(v,b,m,z,g,d,k=0,S=1){const M=r*g/i;return{role:v,x:b,y:m,z,height:M,yaw:d,route:k,task:S,id:v,title:nc[v],duty:W2[v]}}const l=a?t?.19:-.15:s?.71:o?.4:n?.18:.035,u=a?.296:s?.239:o?.14:n?.067:.115,f=s?u+.185:u,h=c("captain",l+.105,f+.3153,a?.457:s?.174:.142,1.79,-.94),y=a?[h,c("lookout",1.66,.2963,.107,1.77,-.49),c("signal",-1.132,.2963,.112,1.68,-.98,0,.38),c("engineer",1.073,.3033,.288,1.66,-1.13),c("deckhand",.683,.2963,.419,1.59,-.2,.743),c("medic",-1.917,.2963,.187,1.68,-.93,0,.6)]:s?[h,c("lookout",1.472,u+3e-4,.032,1.7,-.51),c("medic",1.09,f+3e-4,.259,1.7,-.97),c("signal",-.427,u+3e-4,.325,1.66,-.93,0,.38),c("engineer",-1.284,u+3e-4,.204,1.63,-1.1),c("deckhand",.002,f+3e-4,.292,1.59,-.2,.369)]:o?[h,c("lookout",.918,u+3e-4,.024,1.7,-.54),c("signal",-.75,u+3e-4,.354,1.66,-.97,0,.38),c("engineer",-.241,u+.0043,.299,1.63,-1.05),c("deckhand",.014,u+3e-4,.271,1.56,-.2,.64)]:[h,c("lookout",1.025,u+.0483,.03,1.72,-.52),c("engineer",.635,u+.0803,.046,1.59,-1.04),c("signal",-.666,u+.0073,.219,1.68,-1.18,0,.38),c("deckhand",-.432,u+3e-4,.275,1.56,-.3,.765)];function w(v,b,m,z,g,d,k,S,M,P=0){const A=c(m,g,d+3e-4,k,m==="lookout"?1.72:m==="deckhand"?1.61:1.66,S,P,m==="signal"?.28:.85);y.push({...A,id:v,title:b,duty:z,tool:M})}const x=f+.315,p=a?.36:0;w("log","Log keeper","engineer","bridge",l+.153,x,p-.104,-1.06,"clipboard"),w("wing","Bridge lookout","lookout","sight",l+.012,x,p-(a?.108:s?.19:.146),1.28),a?(w("aft","Stern lookout","lookout","sight",-1.816,u,.14,-2.08),w("relay","Signal relay","signal","flight",-1.59,u,.152,-.75,"flags"),w("tug","Tractor mechanic","engineer","flight",-1.417,u+.007,.406,-2.87),w("tug-lamp","Lift inspector","engineer","flight",-1.07,u+.007,.343,-1.19,"lantern"),w("tally","Freight tally","engineer","stores",-.796,u,.197,-.99,"clipboard"),w("stow","Storekeeper","deckhand","stores",-.942,u,.276,-.64,"supplies",.087),w("stern-line","Stern lines","deckhand","boat",-1.818,u,.316,-.57,"rope",.242),w("davit","Davit watch","signal","boat",-.848,u,.504,-1.6,"flags"),w("rescue","Rescue party","medic","boat",-.777,u,.494,-1.52),w("line","Boat lines","deckhand","boat",-.947,u,.438,-1.73,"rope"),w("runner","Flight supplies","deckhand","flight",-.972,u,.128,-.55,"supplies",.452),w("hatch","Hatch inspection","engineer","plant",-.394,u,.157,-.72,"lantern"),w("assist","Assistant director","signal","flight",.62,u,.114,-.95),w("forward","Forward lines","deckhand","stores",.444,u,.16,-.69,"rope",.312),w("lift","Forward lift","engineer","plant",1.256,u+.007,.214,-1.06,"lantern"),w("bow-stores","Forward stores","deckhand","stores",.867,u,.089,-.52,"supplies",.45),w("relief","First aid","medic","care",1.555,u,.209,-.72),w("landing","Forward signal","signal","flight",1.718,u,.166,-1.22,"flags"),w("checks","Lift records","engineer","flight",1.015,u+.007,.327,-1.05,"clipboard"),w("bay","Hangar runner","deckhand","stores",-.664,u,.097,-.63,void 0,.255)):s?(w("aft","Stern lookout","lookout","sight",-1.598,u,.173,-2.39),w("relay","Signal relay","signal","flight",-1.123,u,-.155,1.12,"flags"),w("tug","Gantry crew","engineer","plant",-1.261,u,-.212,1.07),w("tug-lamp","Sling inspection","engineer","plant",-1.26,u,.114,-.73,"lantern"),w("tally","Freight tally","engineer","stores",-.399,u+.007,-.227,1.36,"clipboard"),w("stow","Storekeeper","deckhand","stores",-.395,u+.007,.157,-.81,"supplies"),w("davit","Davit watch","signal","boat",-.923,u,.359,-1.52,"flags"),w("rescue","Rescue party","medic","boat",-.816,u,.349,-1.63),w("line","Boat lines","deckhand","boat",-.96,u,.319,-.96,"rope",.271),w("runner","Stores runner","deckhand","stores",.022,f,-.284,.71,"supplies",.325),w("assist","Forward survey","engineer","bridge",1.165,f,.065,-.43,"clipboard"),w("hatch","Hatch inspection","engineer","plant",1.152,f,-.128,.72,"lantern"),w("forward","Forward lines","deckhand","stores",1.441,u,-.105,.82,"rope",.129),w("landing","Forward signal","signal","flight",1.476,u,.177,-1.24,"flags"),w("port","Port lookout","lookout","sight",1.031,f,-.248,.9)):o?(w("tally","Cargo survey","engineer","stores",-.42,u+.004,-.288,.97,"clipboard"),w("stow","Storekeeper","deckhand","stores",-.16,u,-.211,.34,"supplies",.308),w("line","Boat lines","deckhand","boat",-.582,u,.354,-1.42,"rope",.132),w("davit","Davit watch","signal","boat",-.383,u,.355,-1.07,"flags"),w("relay","Signal relay","signal","flight",-.74,u,-.349,1.65,"flags"),w("hatch","Hatch inspection","engineer","plant",.64,u,-.295,1.14,"lantern"),w("relief","First aid","medic","care",.547,u,-.289,1.31),w("runner","Cargo runner","deckhand","stores",.148,u,-.274,1.09,void 0,.299),w("tug","Crane mechanic","engineer","plant",-.773,u+.004,.302,-.62),w("aft","Stern lookout","lookout","sight",-.814,u,-.344,2.48),w("forward","Forward lines","deckhand","stores",.846,u,.115,-.54,"rope",.12)):(w("davit","Davit watch","signal","boat",-.555,u,.276,-1.24,"flags"),w("line","Boat lines","deckhand","boat",-.474,u,.279,-1.64,"rope"),w("hatch","Hatch inspection","engineer","plant",.89,u+.08,-.031,-2.86,"lantern"),w("tally","Stores audit","engineer","stores",.562,u+.048,.176,-1.33,"clipboard"),w("runner","Port runner","deckhand","stores",-.497,u,-.273,1.16,"supplies",.758),w("relay","Signal relay","signal","flight",-.676,u+.007,-.218,1.08,"flags"),w("relief","First aid","medic","care",.525,u+.048,-.195,.98),w("forward","Forward lines","deckhand","stores",.595,u+.048,-.169,1.13,"rope",.195),w("aft","Aft lookout","lookout","sight",-.581,u,-.211,2.23),w("pump","Pump engineer","engineer","plant",.465,u+.048,.189,-.91),w("bosun","Deck survey","engineer","boat",-.624,u,.282,-1.28,"clipboard"));for(const v of y)v.id==="log"&&(v.view=a?.46:s?.99:1.28),v.id==="lookout"&&(v.view=s?.58:o?.78:1.12),v.id==="hatch"&&(v.view=a?1.1:s||o?void 0:-1.49),v.id==="tally"&&a&&(v.view=1.35),v.id==="stow"&&(v.view=s?-.01:a?.45:void 0),v.id==="forward"&&a&&(v.view=.88);return y}function N2(e){if(e.kind!=="rescue"&&e.kind!=="landing")return[];const{modelLength:t,lengthMetres:a}=Wf(e.unit.type),s=t/(a*e.length);function o(n,r,i,c,l,u,f=1){return{role:n,x:r,y:i,z:c,height:l*s,yaw:u,route:0,task:f,id:n,title:nc[n],duty:"boat"}}return e.kind==="rescue"?[o("lookout",.302,.1428,.019,1.7,-.81),o("medic",-.304,.1193,.023,1.68,-1.42,.64)]:[o("deckhand",.32,.1563,.035,1.59,-.97),o("engineer",-.085,.1563,.069,1.63,-1.34)]}function O2(e,t,a){if(a.x=e.x,a.yaw=e.yaw,a.stride=0,!e.route)return a;const s=e.route/(e.height*2.35)+1.4,o=t%(s*2),n=o>=s,r=o-(n?s:0),i=Math.min(1,r/(s-1.4)),c=i*i*(3-2*i);return a.x+=e.route*(n?1-c:c),a.yaw=-Math.PI*(n?1:0)+(n?1:-1)*Math.PI*be.smoothstep(r,s-1.28,s-.17),a.stride=4*i*(1-i),a}class q2 extends vo{constructor(t,a,s){super(t.array.subarray(a,a+s*12),12),this.data=t,this.offset=a}data;offset;isInterleavedBufferAttribute=!0}function Nf(e,t,a,s){for(let o=0;o<4;o++)e[t++]=a[s++],e[t++]=a[s++],e[t++]=a[s++],e[t++]=o===3?1:0}class U2 extends Yt{getMatrixAt(t,a){Nf(a.elements,0,this.instanceMatrix.array,t*12)}setMatrixAt(t,a){const s=this.instanceMatrix.array;for(let o=0;o<4;o++)for(let n=0;n<3;n++)s[t*12+o*3+n]=a.elements[o*4+n]}}function uu(e){const t=o=>new Yu(new Float32Array(e*o),o,1).setUsage(nt),a=t(12),s=t(12);return{matrices:a,cues:s}}function V2(e,t,a,s,o){const{role:n,count:r,small:i,species:c,variant:l,tool:u,base:f}=t,h=S2(n,i,c,a,u,l),{matrices:y,cues:w}=o;h.setAttribute("crewMotion",new as(w,4,f*12)),h.setAttribute("crewEmotion",new as(w,4,f*12+4)),h.setAttribute("crewAction",new as(w,4,f*12+8));const x=new U2(h,s,0);return x.instanceMatrix=new q2(y,f*12,r),x.name="watch-"+n+(i?"-distant":""),x.userData.species=c,x.userData.variant=l,x.userData.dreamEmissionExcluded=!0,x.instanceMatrix.setUsage(nt),x.count=0,x.visible=!1,x.frustumCulled=!1,x.receiveShadow=!0,x.castShadow=!i,i||(x.customDepthMaterial=A2(s)),e.add(x),{mesh:x,pool:o,base:f,matrixRange:{start:f*12,count:0},cueRange:{start:f*12,count:0}}}function fu(e,t){const{matrices:a,cues:s}=e,o=a.updateRanges,n=s.updateRanges;o.length=n.length=0;let r=-1/0;for(let i=0;i<t.length;i++){const c=t[i],l=c.stream;if(!l)continue;const u=l.mesh.count;if(l.mesh.visible=u>0,!u)continue;const f=c.base-r;r=c.base+u,f<=2?(o[o.length-1].count+=(f+u)*12,n[n.length-1].count+=(f+u)*12):(l.matrixRange.count=u*12,l.cueRange.count=u*12,o.push(l.matrixRange),n.push(l.cueRange))}o.length&&(o.length===1&&o[0].count===a.array.length&&(o.length=n.length=0),a.needsUpdate=s.needsUpdate=!0)}function Y2(e,t,a){e.clearUpdateRanges(),t<e.count&&(a.count=t*e.itemSize,e.updateRanges.push(a)),e.needsUpdate=!0}const G2={seed:0,weather:"fair",wind:0,windHeading:0,seaState:1,result:null,reduced:!1},hu=e=>Math.atan2(Math.sin(e),Math.cos(e));function H2(e,t,a,s=G2){const o={value:0},n=new Map(a?.subjects.map(L=>[L.unit.key,L])),r=new Map,i=t.flatMap(L=>{const N=L.userData.formationUnit;if(N.domain!=="surface")return[];let Q=r.get(N.type);Q||r.set(N.type,Q=Bf(N.type));const le=n.get(N.key),re={ship:L,unit:N,stations:Q,boat:le,launch:null,lastFlight:-1/0,departedAt:-1/0,inView:!1};if(!le)return[re];const he=N2(le);return he.length?[re,{...re,launch:le,stations:he}]:[re]}),c=new Map;function l(L,{species:N,variant:Q},le){const re=le&&L.tool!=="flags"?void 0:L.tool,he=L.role+":"+N+":"+Q+":"+re+":"+le;let we=c.get(he);return we||c.set(he,we={role:L.role,species:N,variant:Q,tool:re,small:le,count:0,base:0}),we.count++,we}const u=[],f=new Map;let h=0;const y=i.map(L=>{const{unit:N,launch:Q,stations:le}=L;Q||(h+=le.length);const re=Q?.id??N.key+"/watch",he=F2(s.seed,re,le.length),we=$f(N.type),Pe=le.map((fe,pe)=>{const{role:ie,title:de}=fe,ve=he[pe],Ce=re+"/"+fe.id,je={id:Ce,unit:N,role:ie,title:de,aboard:!!Q,point:new J,height:0,yaw:0,distance:0,visible:!1},Ge=we?hu(Math.atan2(fe.z-we[2],we[0]-fe.x)-fe.yaw):0,Oe=Q?1.45+fe.yaw:fe.view??(ie==="captain"?.43:fe.route?void 0:1.52+fe.yaw),rt={frame:L,station:fe,subject:je,bearing:Ge,view:Oe,animal:ve,response:T2(),near:l(fe,ve,!1),far:l(fe,ve,!0)};return u.push(je),f.set(Ce,rt),rt});return{frame:L,seats:Pe}}),w=[],x=[];let p=0,v=0;for(const L of c.values())L.small?(L.base=v,v+=L.count,x.push(L)):(L.base=p,p+=L.count,w.push(L));const b=[];let m,z,g;function d(L){g??=P2(o);const N=L.small?m??=uu(v):z??=uu(p),Q=V2(e,L,s.weather,g,N);return b.push(Q),L.stream=Q,Q}const k=u.length&&!s.reduced?$2(e,u.length):null,S={aircraft:0,launch:0,flash:0,selectedAt:-1/0,whistleAt:-1/0,warning:!1,turn:0,bearing:0,heel:0,surge:0,aloft:!1,windAngle:0,relief:0,aboard:!1,highlighted:!1},M=B0(S,s,0);let P=null;const A=u.length?C(u.length):null,F={start:0,count:0};function C(L){const N=new zt({color:1450288,transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});N.onBeforeCompile=re=>{re.vertexShader=`varying vec2 contact;
`+re.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
contact=2.*uv-1.;`),re.fragmentShader=`varying vec2 contact;
`+re.fragmentShader.replace("#include <opaque_fragment>",`float heel=length(vec2(contact.x-.075,abs(contact.y)-.29)); diffuseColor.a*=.54*(1.-smoothstep(.03,.98,dot(contact,contact)))+.46*(1.-smoothstep(.11,.34,heel));
#include <opaque_fragment>`)};const Q=new _a(.93,1.02).rotateX(-Math.PI/2),le=new Yt(Q,N,L);return le.name="watch-footprints",le.userData.dreamEmissionExcluded=!0,le.frustumCulled=!1,le.instanceMatrix.setUsage(nt),e.add(le),le}const R=new bt,D=new bt,T=new J,I=new J,$={x:0,yaw:0,stride:0},E=new Dn,q=new $o,Z=new bt,W=new Map(y[0]?.seats.map(L=>[L.station.id,L])),B=Array.from(new Set(i[0]?.stations.map(L=>L.role)));let X=0,K=0,U=!1;function ne(L,N){U=!0;for(let Q=0;Q<6;Q++){const le=E.planes[Q].distanceToPoint(L);if(le<-N)return!1;le<N&&(U=!1)}return!0}function H({ship:L,launch:N},Q){if(!L.visible)return!1;if(N){if(!N.height||(q.center.setFromMatrixPosition(N.matrix),Q&&!ne(q.center,.66*N.height)))return!1;R.copy(N.matrix),X=N.height,K=N.heading}else{if(X=L.scale.x,!(X>0)||Q&&!ne(L.position,2.56*X))return!1;L.matrixAutoUpdate?R.compose(L.position,L.quaternion,L.scale):R.copy(L.matrix),K=L.rotation.y}return I.setFromMatrixColumn(R,1),!0}function oe({station:L,view:N,animal:Q},le,re){L.route?O2(L,R2(le,Q),$):($.x=L.x,$.yaw=L.yaw,$.stride=0);const he=R.elements;return T.set(he[0]*$.x+he[4]*L.y+he[8]*L.z+he[12],he[1]*$.x+he[5]*L.y+he[9]*L.z+he[13],he[2]*$.x+he[6]*L.y+he[10]*L.z+he[14]),re.point.copy(T).addScaledVector(I,L.height*.5),re.height=L.height*X,re.distance=re.height*2.52,re.yaw=K+(N??(L.z<0?Math.PI:0)+.86*Math.cos($.yaw)*(L.z<0?-1:1)),re}function ce(L,N){if(!L||!H(L.frame,!1))return null;const Q=L.target??={...L.subject,point:new J};return Q.visible=L.subject.visible,oe(L,N,Q)}return{count:h,roles:B,subjects:u,*prepare(){x.length&&!g&&(yield*Ef());for(const L of x)L.stream||(d(L),yield)},focus(L,N){return ce(W.get(L),N)},track(L,N){return ce(f.get(L),N)},whistle(L,N){S.whistleAt=L,S.warning=N},update(L,N,Q,le,re=null,he=0,we=!1){if(!A)return;A.count=0,k?.begin(),o.value=Q,re!==P&&(P=re,S.selectedAt=Q),S.flash=he,Z.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),E.setFromProjectionMatrix(Z,L.coordinateSystem,L.reversedDepth);const Pe=N*.5*L.projectionMatrix.elements[5],fe=L.matrixWorldInverse.elements;for(const pe of b)pe.mesh.count=0;for(const{frame:pe,seats:ie}of y){const{unit:de,ship:ve,launch:Ce,boat:je}=pe;if(S.aircraft=le.get(de.key)??0,S.aircraft>0&&(Q-pe.lastFlight>.35&&(pe.departedAt=Q),pe.lastFlight=Q),!H(pe,!0)){if(pe.inView)for(const Oe of ie)Oe.subject.visible=!1;pe.inView=!1;continue}pe.inView=!0;const Ge=D.extractRotation(R).elements;S.aloft=Q-pe.departedAt>1.42,S.relief=1-be.smoothstep(Q-pe.lastFlight,.53,1.77),S.launch=je?.voyage??0,S.aboard=!!Ce,S.windAngle=be.degToRad(90-s.windHeading)-K,S.heel=Ce?Ce.matrix.elements[9]/X:ve.rotation.x,S.surge=we?be.smoothstep(Math.abs(ve.position.y),.4,2.14):0,B0(S,s,Q,M);for(const Oe of ie){const{station:rt,animal:ot,response:tt}=Oe,Ie=oe(Oe,Q,Oe.subject),Ue=Ie.height;if(U?Ie.visible=!0:(q.center.copy(Ie.point),q.radius=.88*Ue,Ie.visible=E.intersectsSphere(q)),!Ie.visible)continue;const Me=fe[2]*T.x+fe[6]*T.y+fe[10]*T.z+fe[14],me=Pe*Ue<-Me*15,j=me?Oe.far:Oe.near,{mesh:O,pool:ee,base:se}=j.stream??d(j);if(S.highlighted=Ie.id===P,S.bearing=Oe.bearing,je&&S.launch>0&&S.launch<16&&(rt.duty==="boat"||rt.duty==="care")){const Te=Ce?ve.position:je.point;S.turn=hu(Math.atan2(T.z-Te.z,Te.x-T.x)-K-$.yaw)}L2(tt,rt,ot,S,s,Q,$.stride,M);const Y=O.count++,ae=$.yaw+tt.yaw,ye=Math.cos(ae),te=Math.sin(ae),ge=O.instanceMatrix.array,ue=12*Y;for(let Te=0;Te<3;Te++)ge[ue+Te]=Ue*(Ge[Te]*ye-Ge[8+Te]*te),ge[ue+3+Te]=Ue*Ge[4+Te],ge[ue+6+Te]=Ue*(Ge[Te]*te+Ge[8+Te]*ye);if(ge[ue+9]=T.x,ge[ue+10]=T.y,ge[ue+11]=T.z,!me){const Te=16*A.count++,$e=A.instanceMatrix.array;Nf($e,Te,ge,ue),k&&tt.glyph>.005&&(S.highlighted||ot.temperament>.72)&&k.add(Ie.point,I,rt.height,tt.mood,tt.glyph)}const ke=(se+Y)*12,ze=ee.cues.array;ze[ke]=$.stride,ze[ke+1]=ot.offset,ze[ke+2]=tt.work,ze[ke+3]=Ue,ze[ke+4]=ot.dye,ze[ke+5]=tt.mood,ze[ke+6]=tt.strength,ze[ke+7]=tt.brace,ze[ke+8]=tt.lean,ze[ke+9]=tt.nod,ze[ke+10]=tt.gaze,ze[ke+11]=tt.gesture}}k?.end(),A.visible=A.count>0,A.visible&&Y2(A.instanceMatrix,A.count,F),m&&fu(m,x),z&&fu(z,w)}}}function Of(e){switch(e){case"expeditionary-aviation-dock":return"landing";case"undersea-systems-tender":return"inspection";case"autonomous-mine-support-ship":return"survey";default:return"rescue"}}function r0(e){return{landing:"Landing craft",inspection:"Inspection sub",survey:"Survey launch",rescue:"Ship’s boat"}[Of(e)]}const so=1783107,du=1340042,lo=16773583,Ka=16737569,Mi=16760629,xn=11192782,Za=1806227;function X2(e){const t=[],a=[],s=[],o=new Ee,n=(f,h,y,w)=>(o.setHex(w),a.push(o.r,o.g,o.b),t.push(f,h,y)/3-1),r=(f,h,y,w)=>s.push(f,h,y,f,y,w);function i(f,h,y,w,x,p,v,b=1){const m=t.length/3;for(const z of[-1,1]){const g=(z===1?b:1)*.5;for(const[d,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])n(f+d*w*g,h+z*x*.5,y+k*p*g,v)}r(m,m+1,m+2,m+3),r(m+7,m+6,m+5,m+4);for(let z=0;z<4;z++){const g=m+z,d=m+(z+1)%4;r(g,g+4,d+4,d)}}function c(f,h,y,w,x,p,v=.2){const b=e==="inspection"&&x>.08?8:6;let m=0;const z=w<.09&&x>.1,g=z||v===1?[[-.5,1],[.5,1]]:[[-.5,v],[-.39,1],[.39,1],[.5,v]];for(const[d,k]of g){const S=t.length/3;for(let M=0;M<b;M++){const P=M*(2*Math.PI/b);n(f+d*w,h+Math.cos(P)*k*x,y+Math.sin(P)*k*x,p)}for(let M=0;M<b;M++){const P=(M+1)%b;d>-.5&&r(m+M,m+P,S+P,S+M),!z&&M>0&&M<b-1&&(d===-.5&&s.push(S,S+P,S+M),d===.5&&s.push(S,S+M,S+P))}m=S}}function l(f,h,y,w){i(f,h+.025,0,y,.05,w,lo),i(f,h+.087,0,y,.081,w,du,.84),i(f,h+.136,0,y*1.04,.021,w*1.14,lo);for(const x of[-1,1])i(f-.038,h+.087,.457*w*x,.014,.08,.022,xn),i(f+.455*y,h+.087,.438*w*x,.02,.08,.02,lo);i(f-.036,h+.16,0,.061,.033,.049,Ka)}if(e==="inspection"){c(.016,0,0,.878,.116,Mi,.52);for(const f of[-.261,.238])c(f,0,0,.084,.121,so,.93),c(f+.021,0,0,.027,.124,lo,1);c(.45,0,0,.115,.087,so,.58),c(.496,0,0,.052,.059,du,.62),i(.045,.122,0,.188,.079,.107,Za,.72),i(.026,.17,0,.087,.027,.085,lo);for(const f of[-1,1]){const h=.124*f;c(-.376,0,h,.262,.064,Za,.82),c(-.501,0,h,.035,.056,so,1),i(-.025,-.111,h*.67,.56,.032,.03,so),i(-.113,.005,h*.88,.19,.035,.082,Ka)}}else{const f=e==="landing",h=e==="survey",y=f?Za:h?Mi:Ka,w=f?[[-.46,-.146],[-.39,-.177],[.47,-.177],[.507,-.141],[.507,.141],[.47,.177],[-.39,.177],[-.46,.146]]:[[-.46,-.154],[.19,-.18],[.38,-.141],[.507,-.025],[.507,.025],[.38,.141],[.19,.18],[-.46,.154]];for(const[x,p,v,b,m]of[[-.134,-.022,.67,.947,so],[-.022,.078,.947,1,y],[.078,.098,1,1.02,so],[.098,.115,1.02,1,lo]]){const z=x<-.1?n(0,x,0,m):-1,g=p>.1?n(0,p,0,f?so:xn):-1,d=t.length/3,k=g<0?2:3;for(const[S,M]of w){const P=!f&&S>.3?(S-.3)*.173:0;n(S*v,x+P,M*v,m),n(S*b,p+P,M*b,m),g>=0&&n(S*b,p+P,M*b,f?so:xn)}for(let S=0;S<w.length;S++){const M=d+S*k,P=d+(S+1)%w.length*k;r(M,M+1,P+1,P),z>=0&&s.push(z,M,P),g>=0&&s.push(g,P+2,M+2)}}if(f){l(-.296,.115,.248,.29);for(const x of[-1,1])i(.147,.13,x*.159,.677,.041,.039,Ka),i(.147,.151,x*.159,.677,.006,.04,lo),i(.083,.17,x*.159,.222,.041,.039,Ka),i(.083,.192,x*.159,.223,.006,.042,lo),i(.083,.172,.065*x,.185,.117,.117,x>0?Mi:Za),i(.083,.232,.065*x,.041,.008,.116,lo);for(const x of[-.085,.32]){i(x,.133,.046,.113,.036,.175,Za),i(x,.153,.046,.116,.006,.178,so);for(const p of[-1,1])i(x+p*.052,.157,.046,.006,.003,.174,Mi)}i(.478,.157,0,.044,.115,.318,xn);for(const x of[-.109,0,.109])i(.505,.163,x,.02,.119,.028,so)}else{l(h?-.093:-.038,.115,h?.35:.274,.228),i(-.456,.076,0,.088,.124,.135,so,.83);for(const x of[-1,1]){c(-.077,.077,x*.151,.733,.042,h?Za:Ka,.56);for(const p of[-.253,.116])i(p,.077,x*.167,.046,.085,.059,so)}if(h)i(.29,.144,0,.131,.045,.182,lo,.82),i(-.222,.311,0,.019,.102,.021,so),i(-.222,.367,0,.043,.034,.166,lo,.81);else{i(.162,.137,0,.078,.044,.208,Za),i(.162,.162,0,.084,.008,.213,lo),i(.303,.126,0,.183,.023,.208,lo,.93),i(.303,.14,0,.163,.005,.178,so),i(-.306,.117,0,.166,.004,.222,so);for(const x of[-1,1])i(-.304,.118,.118*x,.17,.006,.012,lo),i(.302,.138,.097*x,.148,.008,.011,Ka)}}}const u=new pt;return u.setAttribute("position",new Ke(t,3)),u.setAttribute("color",new Ke(a,3)),u.setIndex(s),u.computeVertexNormals(),u}function K2(){const e=[],t=[],a=[];for(const o of[-1,1])for(let n=0;n<=18;n++){const r=n/18,i=.43-r*1.84,c=.017+.134*r,l=.07+.356*r+.051*Math.sin(r*3.7)+.016*Math.sin(r*30),u=Math.sin(Math.PI*r)**.7*(.62+.25*Math.sin(37*r)),f=e.length/3;for(const h of[-1,0,1])e.push(i,0,o*(l+h*c)),t.push(.75,.96,1,h===0?u:0);if(n)for(let h=f;h<=f+1;h++)a.push(h-3,h,h-2,h,h+1,h-2)}const s=new pt;return s.setAttribute("position",new Ke(e,3)),s.setAttribute("color",new Ke(t,4)),s.setIndex(a),s}function Z2(){const e=[],t=[],a=[];for(let o=0;o<19;o++){const n=o/18,r=.19-n*1.32,i=Math.sin(o*2.4)*(.076+.132*n),c=(.024+.028*(1-n))*(1+.23*Math.sin(o*4.2)),l=e.length/3;e.push(r,.008,i),t.push(.82,.97,1,.61-.33*n);for(let u=0;u<6;u++){const f=u*Math.PI/3;e.push(r+c*Math.cos(f),0,i+c*Math.sin(f)),t.push(.46,.87,.94,.04),a.push(l,l+1+u,l+1+(u+1)%6)}}const s=new pt;return s.setAttribute("position",new Ke(e,3)),s.setAttribute("color",new Ke(t,4)),s.setIndex(a),s}function Q2(e){const t=e.getAttribute("position"),{width:a,height:s,widthSegments:o,heightSegments:n}=e.parameters,r=o/a,i=n/s;return(c,l)=>{const u=be.clamp(c*r+.5*o,0,o),f=be.clamp(l*i+.5*n,0,n),h=Math.min(o-1,Math.floor(u)),y=Math.min(n-1,Math.floor(f)),w=u-h,x=f-y,p=y*(o+1)+h,v=t.getZ(p+1),b=t.getZ(p+o+1);return w+x<=1?t.getZ(p)*(1-w-x)+v*w+b*x:t.getZ(p+o+2)*(w+x-1)+v*(1-x)+b*(1-w)}}function J2(e,t,a){const s=t.type,o=Of(s),n=o==="landing"||s==="fleet-aviation-ship"||s==="short-deck-aviation-ship"||s==="uncrewed-aviation-ship",r=o==="inspection"||o==="survey",i=n?.455:r?.41:.335,c=o==="landing"?.239:n?.2:r?.14:s==="stealth-littoral-corvette"?.067:.115,l=n?.361:.221,u=n?-.88:-.54,f=i+l*.201+(o==="survey"?.02:.012),h=i+(n?.529:.405),y={id:t.key+"/boat",unit:t,role:null,aboard:!1,kind:o,length:l,voyage:0,point:new J,height:0,yaw:0,heading:0,distance:0,visible:!1,matrix:new bt};return{ship:e,kind:o,edge:i,deck:c,x:u,rest:f,out:h,length:l,subject:y,delay:a%5*.3}}const Ca=be.smoothstep,ki=be.lerp,eg=2*Math.PI;function tg(e,t,a){const s=[];for(const K of t){const U=K.userData.formationUnit;U?.domain==="surface"&&s.push(J2(K,U,s.length))}const o=s.map(K=>K.subject),n=new Map(o.map(K=>[K.id,K]));function r(K){const U=n.get(K);return U&&U.height>0?U:null}if(!s.length)return{subjects:o,track:r,update(){},cull(){},focus:()=>null};function i(K,U,ne,H){const oe=new Yt(U,ne,H);return oe.name=K,oe.frustumCulled=!1,oe.userData.dreamEmissionExcluded=!0,oe.instanceMatrix.setUsage(nt),oe.count=0,e.add(oe),oe}const c=new ia({flatShading:!0,vertexColors:!0,roughness:.34,metalness:.12,emissive:1320755,emissiveIntensity:.36});c.customProgramCacheKey=()=>"embarked-crystal-1",c.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 boatPoint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
boatPoint=position;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 boatPoint;
`+ec).replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)};const l=new Map;for(const K of new Set(s.map(U=>U.kind))){const U=s.filter(H=>H.kind===K).length,ne=i("ship-boat-"+K,X2(K),c,U);ne.receiveShadow=!0,l.set(K,{mesh:ne,slots:new Array(U)})}const u=i("ship-boat-davits",new Xu(1,1,1),new ia({roughness:.44,metalness:.33}),s.length*4),f=new Ee(xn),h=new Ee(13547135);for(let K=0;K<s.length*4;K++)u.setColorAt(K,K%2?h:f);const y=new zt({transparent:!0,depthWrite:!1,vertexColors:!0,side:Ot,forceSinglePass:!0}),w=i("ship-boat-wash",K2(),y,s.length);w.renderOrder=3;const x=l.get("inspection")?.mesh.instanceMatrix.count,p=x?i("ship-boat-bubbles",Z2(),y,x):null;p&&(p.renderOrder=3);const v=new J,b=new J,m=new J,z=new J,g=new J,d=new J,k=new J,S=new J,M=new J,P=new J(0,1,0),A=new va,F=new va,C=new va,R=new Yi,D=new bt,T=[...l.values(),{mesh:u,slots:null},{mesh:w,slots:null}];p&&T.push({mesh:p,slots:null});const I=new bt,$=new Dn,E=new $o,q=T.map(({mesh:K,slots:U})=>(K.geometry.computeBoundingSphere(),{mesh:K,slots:U,range:{start:0,count:0},stride:K===u?4:1}));function Z(K){I.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$.setFromProjectionMatrix(I,K.coordinateSystem,K.reversedDepth);for(const{mesh:U,slots:ne,range:H,stride:oe}of q){const ce=U.instanceMatrix,L=ce.array,N=U.geometry.boundingSphere,{x:Q,y:le,z:re}=N.center;let he=0;for(let we=0;we<U.count;we+=oe){ne&&(ne[we].visible=!1);for(let Pe=we;Pe<we+oe;Pe++){const fe=Pe*16;oe===4?E.center.set(L[fe+12],L[fe+13],L[fe+14]):E.center.set(Q*L[fe]+le*L[fe+4]+re*L[fe+8]+L[fe+12],Q*L[fe+1]+le*L[fe+5]+re*L[fe+9]+L[fe+13],Q*L[fe+2]+le*L[fe+6]+re*L[fe+10]+L[fe+14]);let pe=L[fe+4]**2+L[fe+5]**2+L[fe+6]**2;if(oe!==4&&(pe=Math.max(pe,L[fe]**2+L[fe+1]**2+L[fe+2]**2,L[fe+8]**2+L[fe+9]**2+L[fe+10]**2)),E.radius=N.radius*Math.sqrt(pe),!!$.intersectsSphere(E)){ne&&(ne[we].visible=!0),he!==we&&ce.array.copyWithin(he*16,we*16,(we+oe)*16),he+=oe;break}}}U.count=he,U.visible=he>0,he&&he<ce.count&&(H.count=he*16,ce.updateRanges.push(H))}}let W=!1;function B(K,U,ne){S.subVectors(U,K);const H=S.length();M.lerpVectors(K,U,.5),C.setFromUnitVectors(P,S.multiplyScalar(1/(H||1))),u.setMatrixAt(u.count++,D.compose(M,C,m.set(ne,Math.max(ne,H),ne)))}function X(K,U,ne,H=!1){W=!1;for(const{mesh:L}of T)L.count=0;const oe=s.length===1;let ce=!1;for(const L of s){const{ship:N,kind:Q,edge:le,deck:re,x:he,rest:we,out:Pe,length:fe,delay:pe,subject:ie}=L;if(ie.height=0,ie.visible=!1,!N.visible)continue;N.matrixWorldAutoUpdate&&(N.parent===e&&!ce&&(e.updateWorldMatrix(!0,!1),ce=!0),N.updateWorldMatrix(N.parent!==e,!1));const de=N.matrixWorld,ve=de.elements,Ce=Math.sqrt(ve[0]*ve[0]+ve[1]*ve[1]+ve[2]*ve[2]);if(!(Ce>0))continue;const je=U===null||H&&Q==="rescue"?0:ne?5.3:Math.max(0,Math.min(16,U-pe));ie.voyage=je;const Ge=Math.min(je,16-je),Oe=Ca(Ge,0,.93),rt=Ca(Ge,.93,2.5),ot=Ca(Ge,2.5,3.28),tt=ki(we,Pe,Oe),Ie=re-(fe>.3?.155:.106);b.set(he,Ie,tt);let Ue=0;const Me=fe*Ce;if(rt<1&&A.setFromRotationMatrix(D.extractRotation(de)),rt>0){const se=eg*Ca(je,2.5,13.5),Y=oe?1.34:fe>.3?.89:.49,ae=oe?.696:fe>.3?.417:.238,ye=Math.sin(se),te=Math.cos(se);b.x+=Y*ye,b.z+=ae*(1-te),b.applyMatrix4(de);const ge=Math.atan2(-ve[2],ve[0])-Math.atan2(ae*ye,Y*te),ue=Math.cos(ge),ke=Math.sin(ge),ze=Me*.47,Te=ne?0:K,$e=a(b.x,b.z,Te),Qe=a(b.x+ue*ze,b.z-ke*ze,Te),Be=a(b.x+ke*ze,b.z+ue*ze,Te);Ue=Q==="inspection"?Ca(Ge,5.57,7.21):0;const at=Math.atan2(Qe-$e,ze),yt=Math.atan2(($e-Be)*Math.cos(at),ze);if(F.setFromEuler(R.set(yt,ge,at,"YZX")),p&&Ue>0){const Co=Me*Ca(Ue,0,.18);M.set(b.x,$e+.012*Ce,b.z),m.set(Co,.7*Co,Co*(1+.11*Math.sin(4*Te))),p.setMatrixAt(p.count++,D.compose(M,F,m))}const no=Ue*(1-Ue)*(je<8?-1:1);no?A.setFromEuler(R.set(yt,ge,at+no,"YZX")):rt===1?A.copy(F):A.slerp(F,rt),b.y=ki(b.y,$e-.29*Ce*Ue,rt)}else b.applyMatrix4(de);const{mesh:me,slots:j}=l.get(Q);ie.matrix.compose(b,A,m.setScalar(Me)),ie.point.set(0,Q==="inspection"?0:.069,0).applyMatrix4(ie.matrix),ie.height=Me,ie.distance=Me*1.87,ie.heading=Math.atan2(-ie.matrix.elements[2],ie.matrix.elements[0]),ie.yaw=ie.heading+.16,ie.visible=!0,j[me.count]=ie,me.setMatrixAt(me.count++,ie.matrix),W||(v.copy(b),W=!0);const O=Oe*(1-Ca(Ge,3.28,4.11));for(let se=-1;se<=1;se+=2){const Y=fe*(Q==="rescue"?.414:.28)*se;z.set(he+Y,re-.027,le).applyMatrix4(de),g.set(he+Y,re-.027,ki(we,Pe,O)).applyMatrix4(de),B(z,g,.012*Ce);const ae=Q==="landing"&&se<0?.261:Q==="rescue"&&se>0?.136:.115;k.set(Y,ae*fe,0).multiplyScalar(Ce).applyQuaternion(A).add(b),d.set(he+Y,re-.042,ki(we,Pe,O)).applyMatrix4(de),d.lerp(k,1-ot),B(g,d,.0039*Ce)}const ee=ot*(1-Ca(Ue,0,.23));ee>0&&(M.copy(b),M.y+=.012*Ce,M.y+=.29*Ce*Ue,w.setMatrixAt(w.count++,D.compose(M,F,m.set(Me*ee,Me,Me*ee))))}for(const{mesh:L}of T)L.instanceMatrix.clearUpdateRanges(),L.visible=L.count>0,L.visible&&(L.instanceMatrix.needsUpdate=!0)}return X(0,null,!1),{subjects:o,track:r,update:X,cull:Z,focus:()=>W?v:null}}const ha=64,pu=.024,mu=[16773590,10152174,16762240,3781608,16741197];function og(e,t){const a=new pt,s=new ct(new Float32Array(t.length*ha*3),3).setUsage(nt),o=new ct(new Float32Array(t.length*ha*3),3),n=new ct(new Float32Array(t.length*ha).fill(1),1).setUsage(nt),r=new Float64Array(n.count).fill(-1/0),i=new J;a.setAttribute("position",s),a.setAttribute("color",o),a.setAttribute("age",n);const c=t.map((y,w)=>{const x=new Ee(mu[w%mu.length]);for(let p=0;p<ha;p++)x.toArray(o.array,(w*ha+p)*3);return{unit:y,offset:w*ha,index:0,next:-1/0}}),l=new gt({vertexColors:!0,transparent:!0,depthWrite:!1,uniforms:{pixelHeight:{value:1}},vertexShader:`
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
      }`}),u=new Ia(a,l);u.name="sea-trial-display-smoke",u.userData.dreamEmissionExcluded=!0,u.frustumCulled=!1,u.visible=!1;const f=new Et;u.onBeforeRender=y=>{l.uniforms.pixelHeight.value=y.getCurrentViewport(f).w},e.add(u);let h=-1/0;return(y,w,x)=>{const p=y-h;h=y;const v=u.visible;if(u.visible=!w&&t[0].group.visible&&Number.isFinite(y),!!u.visible){if(!v||!(p>=0&&p<.3)){r.fill(-1/0);for(const b of c)b.next=-1/0}for(const b of c){const{unit:m,offset:z}=b,g=x.get(m.key),d=Number.isFinite(p)?p*(g?.advance??0):0;for(let S=z;S<z+ha;S++){const M=Math.min(1,(y-r[S])/(pu*ha));n.setX(S,M),M<1&&s.setXYZ(S,s.getX(S)-d,s.getY(S)+p*M*.19,s.getZ(S)+p*M*.11)}if(y<b.next||!g?.moving||!m.group.visible||m.group.userData.atDeck)continue;i.set(-.72,.02,0).multiply(m.group.scale).applyQuaternion(m.group.quaternion).add(m.group.position);const k=z+b.index;r[k]=y,s.setXYZ(k,i.x,i.y,i.z),n.setX(k,0),b.index=(b.index+1)%ha,b.next=Math.max(b.next+pu,y+.001)}s.needsUpdate=n.needsUpdate=!0}}}function Qi(e,t){let a=e;for(;a&&a!==t;){if(!a.visible)return!1;a=a.parent}return a===t&&t.visible}function dn(e,t,a){const s=e.get(t);s?s.push(a):e.set(t,[a])}function sa(e){const t=e instanceof Zu?e.stride:e.itemSize,a={start:0,count:0};let s=-1;return(o,n=!0)=>{!n&&s===o||(s=o,e.clearUpdateRanges(),o&&(o<e.count&&(a.count=o*t,e.updateRanges.push(a)),e.needsUpdate=!0))}}function Wi(e,t,a,s){const o=t*16;if(!s){for(let n=0;n<16;n++)if(e.array[o+n]!==Math.fround(a.elements[n])){s=!0;break}}return s&&a.toArray(e.array,o),s}function Ji(e,t,a){const s=t.map(o=>o.layers.mask);for(const o of t)o.layers.disableAll();return a.frustumCulled=!1,a.userData.dreamEmissionExcluded=!0,a.visible=!1,e.add(a),()=>{e.remove(a),t.forEach((o,n)=>{o.layers.mask=s[n]})}}function ag(e,t){const a=t[0],s=a.geometry instanceof cs,o=s?a.geometry.clone():a.geometry,n=s?a.material.clone():a.material,r=s?new vo(new Float32Array(t.length),1).setUsage(nt):void 0;r&&(o.setAttribute("ringAlpha",r),n.forceSinglePass=!0,n.opacity=1,n.customProgramCacheKey=()=>"formation-rings",n.onBeforeCompile=w=>{w.vertexShader=`attribute float ringAlpha; varying float opacityAtRing;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 opacityAtRing=ringAlpha;`),w.fragmentShader=`varying float opacityAtRing;
`+w.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a *= opacityAtRing;
#include <opaque_fragment>`)});const i=new Yt(o,n,t.length);i.instanceMatrix.setUsage(nt);const c=sa(i.instanceMatrix),l=r&&sa(r);i.name=s?"formation-rings":"formation-instances-"+a.name,i.castShadow=a.castShadow,i.receiveShadow=a.receiveShadow,i.renderOrder=a.renderOrder;const u=Ji(e,t,i),f=new Array(i.castShadow?t.length:0);let h=0,y=0;return i.castShadow&&(i.onBeforeShadow=()=>{i.count=y},i.onAfterShadow=()=>{i.count=h}),{castShadow:i.castShadow,refresh(w,x,p){let v=0,b=0,m=!1,z=!1;for(const g of t)if(!(!Qi(g,e)||!g.material.visible)){if(!w.intersectsObject(g)){if(!i.castShadow||x===!1)continue;if(x){(!p||p.intersectsObject(g))&&(f[b++]=g);continue}}r&&r.getX(v)!==Math.fround(g.material.opacity)&&(r.setX(v,g.material.opacity),z=!0),m=Wi(i.instanceMatrix,v++,g.matrixWorld,m)}i.count=h=v;for(let g=0;g<b;g++)m=Wi(i.instanceMatrix,v++,f[g].matrixWorld,m);y=v,i.visible=v>0,c(y,m),l?.(h,z)},release(){u(),i.dispose(),s&&(o.dispose(),n.dispose())}}}function sg(e,t,a){const{geometry:s,material:o,renderOrder:n}=df(t[0].userData.washScale,!1,a),r=new vo(new Float32Array(4*t.length),4).setUsage(nt),i=new vo(new Float32Array(t.length),1).setUsage(nt);s.setAttribute("stream",r),s.setAttribute("washPower",i),o.color.setHex(16777215);const c=new Yt(s,o,t.length);c.name="formation-wash",c.renderOrder=n,c.instanceMatrix.setUsage(nt),c.instanceColor=new vo(new Float32Array(3*t.length),3).setUsage(nt);const l=sa(c.instanceMatrix),u=sa(c.instanceColor),f=sa(r),h=sa(i),y=c.instanceColor;for(const x of t)Ii.set(x,a);const w=Ji(e,t,c);return{refresh(x){let p=0,v=!1,b=!1,m=!1;for(const z of t){if(!Qi(z,e)||!z.material.visible||!x.intersectsObject(z))continue;v=Wi(c.instanceMatrix,p,z.matrixWorld,v);const g=z.material.color;(y.getX(p)!==Math.fround(g.r)||y.getY(p)!==Math.fround(g.g)||y.getZ(p)!==Math.fround(g.b))&&(y.setXYZ(p,g.r,g.g,g.b),b=!0),z.userData.washFlow.toArray(r.array,p*4),i.getX(p)!==Math.fround(z.material.opacity)&&(i.setX(p,z.material.opacity),m=!0),p++}c.visible=p>0&&!!a.heights.value,c.count=p,l(p,v),u(p,b),f(p),h(p,m)},release(){for(const x of t)Ii.delete(x);w(),c.dispose(),o.dispose(),s.dispose()}}}function ng(e,t){const a=t[0],s=pf(a.plan,a.underway,t.length),o=s.transforms,n=sa(o),r=s.lights.geometry,i=Ji(e,t.map(c=>c.lights),s.lights);return{refresh(c){let l=0,u=!1;for(const f of t)!Qi(f.lights,e)||!c.intersectsObject(f.lights)||(u=Wi(o,l++,f.lights.matrixWorld,u),s.beacon.value=f.beacon.value,s.maneuver.value=f.maneuver.value);r.instanceCount=l,s.lights.visible=l>0,n(l,u)},release(){i(),r.dispose(),s.lights.material.dispose()}}}function ig(e,t){const a=t.length*t[0].geometry.getAttribute("position").count,s=new pt,o=new Zu(new Float32Array(a*4),4).setUsage(nt),n=new as(o,3,0),r=new ct(new Float32Array(a*3),3),i=t[0].material.color.clone();for(let S=0;S<a;S++)r.setXYZ(S,i.r,i.g,i.b);let c=!1;const l=new ct(new(a>65535?Uint32Array:Uint16Array)(a*3),1).setUsage(nt);s.setAttribute("position",n),s.setAttribute("trailOpacity",new as(o,1,3)),s.setAttribute("color",r),s.setIndex(l);const u=sa(o),f=sa(r),h=sa(l),y=s.boundingSphere=new $o,w=new zt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ot,forceSinglePass:!0});w.customProgramCacheKey=()=>"formation-trail-opacity",w.onBeforeCompile=S=>{S.vertexShader=`attribute float trailOpacity; varying float trailFade;
`+S.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 trailFade=trailOpacity;`),S.fragmentShader=`varying float trailFade;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=trailFade;`)};const x=new We(s,w);x.name="formation-travel-strips";const p=Ji(e,t,x),v=t.slice(),b=new Float64Array(t.length),m=new J,z=new $o,g=new bt,d=new Uint32Array(t.length);let k=0;return{refresh(S){y.makeEmpty();let M=0;for(const R of t){if(!Qi(R,e)||!R.material.visible||(z.copy(R.geometry.boundingSphere).applyMatrix4(R.matrixWorld),!S.intersectsSphere(z)))continue;y.union(z);const D=S.planes[5].distanceToPoint(z.center);let T=M++;for(;T>0&&b[T-1]<D;)v[T]=v[T-1],b[T]=b[T-1],T--;v[T]=R,b[T]=D}x.visible=M>0;let P=0,A=0,F=!1,C=!1;for(let R=0;R<M;R++){const D=v[R],T=D.geometry.getAttribute("position"),{color:I,opacity:$}=D.material,E=D.geometry.drawRange.count,q=D.geometry.index.array,Z=!D.matrixWorld.equals(g);if((R>=k||d[R]!==E)&&(d[R]=E,F=!0),F)for(let X=0;X<E;X++)l.array[A++]=q[X]+P;else A+=E;const W=E/3+2;if(I.equals(i)||(c=!0),c){const X=Math.fround(I.r),K=Math.fround(I.g),U=Math.fround(I.b);for(let ne=P;ne<P+W;ne++)r.getX(ne)===X&&r.getY(ne)===K&&r.getZ(ne)===U||(C=!0,r.setXYZ(ne,X,K,U))}const B=o.array;if(Z)for(let X=0;X<W;X++)m.fromBufferAttribute(T,X).applyMatrix4(D.matrixWorld),n.setXYZ(P,m.x,m.y,m.z),B[P++*4+3]=$;else{const X=T.array;let K=P*4;for(let U=0;U<W*3;U+=3)B[K++]=X[U],B[K++]=X[U+1],B[K++]=X[U+2],B[K++]=$;P+=W}}u(P),c&&f(P,C),k=M,h(A,F),s.setDrawRange(0,A)},release(){p(),w.dispose(),s.dispose()}}}function rg(e,t){const a=new Map,s=new Map,o=new Map,n=[],r=new H1,i=[],c=[];e.traverse(m=>{m instanceof zd&&m.castShadow&&c.push(m),m instanceof We&&!(m instanceof Yt)&&!Array.isArray(m.material)&&m.geometry.userData.fleetPart&&m.layers.mask===1&&dn(a,`${m.geometry.id}:${m.material.id}:${m.castShadow}:${m.receiveShadow}`,m)});for(const m of t){m.trail&&n.push(m.trail),m.wake?.userData.washScale&&dn(o,String(m.wake.userData.washScale),m.wake);const z=m.navigation;z&&dn(s,JSON.stringify(z.plan),z);const g=m.unit.group.userData.ring;g instanceof We&&g.geometry instanceof cs&&g.material instanceof zt&&dn(a,`marker:${JSON.stringify(g.geometry.parameters)}:${g.material.color.getHex()}:${g.material.depthWrite}`,g);for(const d of m.rings)dn(a,`downwash:${d.material.color.getHex()}`,d)}let l=0;for(const m of o.values())l+=m.length;if(l>=8)for(const m of o.values())i.push(sg(e,m,r));n.length>=8&&i.push(ig(e,n));for(const m of a.values())m.length>1&&i.push(ag(e,m));for(const m of s.values())m.length>1&&i.push(ng(e,m));const u=new Dn,f=new bt,h=new bt,y=i.filter(m=>m.castShadow),w=c.length===1&&c[0]instanceof G0?c[0]:void 0,x=e.onBeforeRender;let p=!0,v;const b=function(m,z,g,d,k,S){x.call(e,m,z,g,d,k,S);const M=m.shadowMap?.enabled;f.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);const P=!p&&h.equals(f);if(P&&v===M)return;let A;if(M&&y.length&&w?.castShadow&&(w.shadow.updateMatrices(w),A=w.shadow.getFrustum()),P){for(const F of y)F.refresh(u,M,A);v=M;return}v=M,h.copy(f),u.setFromProjectionMatrix(f,g.coordinateSystem,g.reversedDepth);for(const F of i)F.refresh(u,M,A);p=!1};return i.length&&(e.onBeforeRender=b),{invalidate(){p=!0},dispose(){e.onBeforeRender===b&&(e.onBeforeRender=x);for(const m of i)m.release();i.length=0,y.length=0,r.dispose()}}}const Fn=Object.freeze({trailPoints:20,trailLifetime:1.6,trailSampleInterval:.09,maxRotorHeight:6.5,maxHistoryStep:4});function Os(e,t=1){return Number.isFinite(e)?Math.max(0,Math.min(t,e)):0}const cg=new Ee(15398641),lg=Array.from({length:Fn.trailPoints+1},(e,t)=>Float64Array.from({length:t},(a,s)=>s?Math.sin(s/(t-1)*Math.PI*.7):0)),ug=Float64Array.from({length:Fn.trailPoints},(e,t)=>.88+Math.sin(t*1.7)*.12);function N0(e,t,a,s,o=0){const n=e.sampleSurfaceHeight?.(t,a,s);return n!==void 0&&Number.isFinite(n)?n:o}function fg({components:e},t){const a=new Float64Array(2*e.length);let s;return{tick(o){const n=Os(o,1e7);s=t?.();for(let r=0;r<e.length;r++){const i=e[r].angularSpeed*n;a[2*r]=Math.cos(i),a[2*r+1]=Math.sin(i)}},place(o){const n=o.phases??=new Float64Array(a.length),r=Math.max(-1e6,Math.min(1e6,o.position.x)),i=Math.max(-1e6,Math.min(1e6,-o.position.z));for(let c=0;c<e.length;c++){const l=e[c],u=(r*l.directionX+i*l.directionY)*l.frequency+l.phase;n[2*c]=Math.sin(u),n[2*c+1]=Math.cos(u)}},height(o){const n=o.phases;let r=0;for(let i=0;i<e.length;i++){const c=e[i],l=a[2*i],u=a[2*i+1],f=n[2*i],h=n[2*i+1];r+=Sn(f*l-h*u,h*l+f*u,c.steepness,c.amplitude)}return s!==void 0&&(r+=Ea(o.position.x,-o.position.z,s)),r}}}function hg(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function dg(e){const t=new Ee(9549487);let a=!1;return e.traverse(s=>{if(a||!(s instanceof We)||s===e.userData.wake||s===e.userData.ring)return;const o=s.material;(o instanceof ia||o instanceof zt)&&(t.copy(o.color),a=!0)}),t}function qf(e){return new zt({color:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,side:Ot,forceSinglePass:!0,fog:!0,blending:Gs})}function pg(e){const t=new pt,a=Fn.trailPoints;t.setAttribute("position",new ct(new Float32Array(a*2*3),3).setUsage(nt));const s=new Uint16Array((a-1)*6);for(let n=0;n<a-1;n++){const r=n*2;s.set([r,r+1,r+2,r+1,r+3,r+2],n*6)}t.setIndex(new ct(s,1)),t.setDrawRange(0,0);const o=new We(t,qf(e));return o.name="formation-travel-wake",o.userData.dreamEmissionExcluded=!0,t.boundingSphere=new $o,o.visible=!1,o}function mg(e,t,a={}){const s=new Jt;s.name="formation-environment-reaction",s.userData.dreamEmissionExcluded=!0,e.add(s);const o=t.map(c=>{const l=new Jt;l.name=`formation-reaction:${c.key}`,l.userData.dreamEmissionExcluded=!0,s.add(l);const u=c.group.userData.wake,f=u instanceof We&&u.material instanceof zt?u:void 0,h=f?.userData.washFlow;h&&(c.type==="undersea-systems-tender"||c.type==="autonomous-mine-support-ship")&&(h.z=2.5,h.w=.82);const y=c.group.children[0],w=y?.userData.navigationPlan,x=w&&c.domain!=="subsurface"?pf(w,!!a.navigationLights):void 0;x&&(x.lights.scale.copy(y.scale),c.group.add(x.lights));const p=y instanceof We?y.material.userData?.causticClock:void 0,v=c.domain==="air"&&c.group.userData.rotor instanceof Ad,b=dg(c.group).lerp(new Ee(c.domain==="air"?13098199:13690076),.35),m=qs(c.type),z=c.domain==="air"?void 0:pg(b);z&&l.add(z);const g=v?Array.from({length:2},()=>{const d=new We(new cs(.94,1,36),qf(b));return d.name="rotor-surface-downwash-reaction",d.userData.dreamEmissionExcluded=!0,d.rotation.x=-Math.PI/2,d.visible=!1,l.add(d),d}):[];return{unit:c,profile:m,root:l,wake:f,causticClock:p,navigation:x,wakeScale:f?.scale.clone(),wakeColor:f?.material.color.clone(),wakeOpacity:a.surfaceWakeOpacity===void 0?f?.material.opacity??0:Os(a.surfaceWakeOpacity),trail:z,rings:g,history:[],recycledHistory:[],anchor:new J,lastAt:-1/0,visualScale:1,sternOffset:f?Math.abs(f.position.x)+.3:c.domain==="subsurface"?1.1:.63}}),n=o.some(c=>c.unit.domain==="surface"&&c.navigation)?J1():void 0,r=t.filter(c=>c.domain==="air"&&c.group.userData.formationUnit?.drill&&!c.group.userData.rotor),i=rg(e,o);return{group:s,units:o,options:a,field:a.wakePlan&&a.sampleSurfaceHeight&&t.some(c=>c.domain==="surface")?fg(a.wakePlan,a.wakeSurge):void 0,demonstration:n,smoke:r.length?og(s,r):void 0,batches:i,dispose:()=>{n?.dispose(),i.dispose()}}}function O0(e){for(;e.history.length;)e.recycledHistory.push(e.history.pop());e.lastAt=-1/0,e.trail&&(e.trail.visible=!1,e.trail.geometry.setDrawRange(0,0),e.trail.material.opacity=0);for(const t of e.rings)t.visible=!1,t.material.opacity=0}function gg(e,t,a,s){const{trail:o,history:n,anchor:r,unit:i}=e;if(!o)return;const c=s.options,l=i.domain==="surface"?s.field:void 0,{trailLifetime:u,trailSampleInterval:f,trailPoints:h,maxHistoryStep:y}=Fn,w=n[n.length-1];for(w&&(t<w.at||r.distanceToSquared(w.position)>y**2)&&O0(e);n.length&&t-n[0].at>u;)e.recycledHistory.push(n.shift());if(a>0&&t-e.lastAt>=f){const M=n[n.length-1];if(!M||r.distanceToSquared(M.position)>4e-4){const P=n.length>=h-1?n.shift():e.recycledHistory.pop()??{position:new J,at:0,strength:0};P.position.copy(r),l?.place(P),P.at=t,P.strength=a,n.push(P),e.lastAt=t}}const x=n[n.length-1],p=a>0&&x&&r.distanceToSquared(x.position)>1e-6,v=Math.min(h,n.length+(p?1:0));if(v<2||!x){o.visible=!1,o.geometry.setDrawRange(0,0);return}const b=o.geometry.getAttribute("position"),m=e.profile.propulsion==="waterjet"?.65:e.profile.propulsion==="pumpjet"?.6:e.profile.propulsion==="electric-screw"?.75:1,z=(i.domain==="surface"?.24:.11)*e.visualScale*m,g=lg[v],d=o.geometry.boundingSphere;d.center.copy(x.position);let k=0;for(let M=0;M<v;M++){const P=M<n.length?n[M].position:r,A=n[Math.max(0,M-1)].position,F=M+1<n.length?n[M+1].position:r,C=F.x-A.x,R=F.z-A.z,D=Math.sqrt(C*C+R*R)||1,I=1-(M<n.length?Os((t-n[M].at)/u):0),$=z*g[M]*I,E=i.domain==="subsurface"?ug[M]:1,q=-R/D*$*E,Z=C/D*$*E,W=M>=n.length||n[M].at===t,B=i.domain==="surface"&&!W?(l?l.height(n[M]):N0(c,P.x,P.z,t,P.y-.035))+.035:P.y,X=P.x-d.center.x,K=B-d.center.y,U=P.z-d.center.z;k=Math.max(k,X*X+K*K+U*U),b.setXYZ(M*2,P.x+q,B,P.z+Z),b.setXYZ(M*2+1,P.x-q,B,P.z-Z)}d.radius=Math.sqrt(k)+z+1e-4,b.needsUpdate=!0,o.geometry.setDrawRange(0,(v-1)*6);const S=1-Os((t-x.at)/u);o.material.opacity=(i.domain==="surface"?.18:.14)*e.profile.disturbance*x.strength*S,o.visible=o.material.opacity>.001&&(i.domain!=="surface"||c.waterVisible!==!1)}function vg(e,t,a,s){e.batches.invalidate(),e.smoke?.(t,a,s);const o=!a&&e.demonstration?.active(),n=Number.isFinite(t),r=!a&&n?t:0,i=r?Math.pow(Math.max(0,Math.cos(r*Math.PI*2)),6):1,c=e.group.parent;e.field?.tick(r);let l=!1;for(const u of e.units){const{unit:f,wake:h,wakeScale:y,wakeColor:w,rings:x,anchor:p}=u,v=s.get(f.key),b=n&&!!v&&hg(f.group),m=!a&&b&&v?.moving?Os(v.motionStrength):0,z=b?r:0;if(u.navigation){const{lights:D,beacon:T,maneuver:I}=u.navigation;D.visible=b&&(!!e.options.navigationLights||f.domain==="air"||!!o),T.value=b?i:1,I.value=o?1:0}if(u.causticClock&&(u.causticClock.value=r),h&&y&&w){const D=m*u.profile.disturbance;h.scale.copy(y),h.userData.washFlow?(h.userData.washFlow.x=z,h.userData.washFlow.y=D):(h.scale.x*=1+D*.55,h.scale.y*=1+D*(u.profile.propulsion==="waterjet"?-.1:.15)),h.material.opacity=Math.min(.55,u.wakeOpacity+D*.12),h.material.color.copy(w).lerp(cg,D*.1)}if(a||!b||e.options.waterVisible===!1&&f.domain!=="subsurface"){O0(u);continue}if(!x.length&&(!u.trail||!m&&!u.history.length))continue;if(f.group.matrixWorldAutoUpdate){const D=f.group.parent===c;D&&!l&&(c?.updateWorldMatrix(!0,!1),l=!0),f.group.updateWorldMatrix(!D,!1)}const g=f.group.matrixWorld.elements;u.visualScale=Math.hypot(g[0],g[1],g[2]);const d=-u.sternOffset,k=f.domain==="surface"?-.1:0;if(p.set(d*g[0]+k*g[4]+g[12],d*g[1]+k*g[5]+g[13],d*g[2]+k*g[6]+g[14]),!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.z)){O0(u);continue}if(u.trail&&(f.domain==="surface"&&(p.y=N0(e.options,p.x,p.z,t,p.y-.035)+.035),gg(u,t,m,e)),!x.length)continue;const S=g[12],M=g[13],P=g[14],A=N0(e.options,S,P,t),F=M-A,C=Os(1-Math.max(0,F)/Fn.maxRotorHeight),R=(.38+.62*m)*u.profile.disturbance;for(let D=0;D<x.length;D++){const T=x[D],I=((t*.45+D*.5)%1+1)%1,$=(.9+I*1.35)*u.visualScale;T.position.set(S,A+.045,P),T.scale.set($,$*.8,1),T.material.opacity=Math.sin(I*Math.PI)*.16*R*C,T.visible=F>0&&T.material.opacity>.001}}}function Uf(e,t){const{time:a,celestial:s,aircraftCount:o,subsurfaceOptics:n,completeStarfieldPlan:r,sight:i}=e,c=a==="night"?"moon":"sun",l=s[c],u=c==="moon"?s.moon.illumination:1,f=Xd({body:c,viewLayer:t,supportedAircraftCount:o,aboveHorizon:l.aboveHorizon,subsurfaceTransmission:n.activeBodyVisible}),h=l.aboveHorizon&&u>=.002&&(t==="surface"||t==="sky"),y=td(r,{...i,viewLayer:t});return{activeBodyKind:c,activeBody:l,activeBodyBrightness:u,celestialProminence:f,celestialReflectionVisible:h,starfieldPlan:y}}function*gu(e,t,a,s,o=Uf(e,t)){const{starfieldSeed:n,season:r,currentSpeed:i,windHeading:c,windSpeed:l,seaState:u,extreme:f,live:h,painting:y,skyRenderer:w,skySeed:x,trials:p,storming:v,climate:b,time:m,region:z,regionId:g,displayedFleet:d,displayedAirWing:k,formationPlan:S,exerciseId:M,result:P,theme:A,celestial:F,subsurfaceOptics:C,reducedMotion:R,contactPlan:D,lifeProfile:T,wildlifePlan:I,wavePlan:$,auroraPlan:E,atmospherePlan:q}=e,{visibility:Z,precipitation:W}=e.sight,{activeBodyKind:B,activeBody:X,activeBodyBrightness:K,celestialProminence:U,celestialReflectionVisible:ne,starfieldPlan:H}=o,oe=E.visible&&t!=="stars"&&t!=="subsurface",ce={paint:null},L=jm[A][m];yield;const N=t==="stars"?A==="dark"?2698059:5331064:t==="subsurface"?A==="dark"?1059640:3234920:L[0];s.background=new Ee(N),s.fog=t==="stars"?null:new Qu(N,t==="subsurface"?.052:q.fog.horizonDensity);const Q=new Pd(t==="stars"?10262728:t==="subsurface"?5079440:L[1],t==="subsurface"?464674:m==="night"?1515566:14147800,t==="stars"?.72:t==="subsurface"?1.35:m==="night"?1.13:m==="day"?1.7:1.45);s.add(Q);const le=y0(F.sun.azimuth,F.sun.altitude),re=new J(le.x,le.y,le.z).normalize(),he=t==="subsurface"?Cl(le):null,we=he?new J(he.x,he.y,he.z).normalize():re,Pe=m==="dusk"||m==="dawn",fe=new G0(Pe?16761225:m==="night"?11455231:16774620,m==="night"?.12+1.05*K:v?1.1:Pe?3.2:2.5);Pe&&t==="surface"&&Q.groundColor.setHex(6640220),fe.position.copy(re).multiplyScalar(60),e.observation&&fe.color.multiply(od(e.observation.plan)),fe.castShadow=!1,t!=="subsurface"&&t!=="stars"&&s.add(fe);let pe=null;B==="sun"&&U.renderInScene&&(pe=Lm(m,U,!1,A),s.add(pe));const ie=y0(F.moon.azimuth,F.moon.altitude),de=new J(ie.x,ie.y,ie.z).normalize(),ve=t==="subsurface"?Cl(ie):null,Ce=ve?new J(ve.x,ve.y,ve.z).normalize():de;m==="night"&&(X.aboveHorizon?fe.position.copy(de).multiplyScalar(60):fe.intensity=0,oe&&Q.color.lerp(new Ee(5092515),.15*E.intensity));let je=null;B==="moon"&&U.renderInScene&&(je=Em(de,re,A,U),s.add(je));const Ge=t==="subsurface"&&C.activeBodyVisible,{skyCanopy:Oe,seekLight:rt,setAboveWaterView:ot,water:tt,waterGeometry:Ie,crestClock:Ue,foamMesh:Me,auroraEngine:me,underseaSilt:j,seaCreatures:O,seabed:ee,wildlife:se,ships:Y,aircraft:ae,atmosphere:ye,starfield:te}=yield*Gm({observation:e.observation,painting:y,skyRenderer:w,skySeed:x,solarDirection:re,lunarDirection:de,waterLight:ne||Ge?{direction:B==="sun"?we:Ce,brightness:K*(Ge?C.transmittance:1)}:void 0,paintTextures:a,onPaintReady:()=>ce.paint?.(),scene:s,colors:L,theme:A,viewLayer:t,starfieldPlan:H,contactPlan:D,wavePlan:$,auroraPlan:E,atmospherePlan:q,time:m,climate:b,region:z,exerciseId:M,lifeProfile:T,currentSpeed:i,wildlifePlan:I,displayedFleet:d,displayedAirWing:k,formationPlan:S,result:P}),ge=e.observation,ue=t==="stars"?1:m==="night"?.62:m==="day"?.06:.28,ke=ge&&te?.starBatches.length&&t!=="subsurface"?r1(ge,te.root,ue):null,ze=ge&&t!=="subsurface"?c1(ge,m==="night",je??pe,fe,re,de):null;function Te(st){if(rt(st),ze?.(st),ke?.(st),ge&&te&&t!=="subsurface"){const{frame:ft}=ge;for(const Pt of te.starBatches)Pt.mesh.quaternion.setFromAxisAngle(ft.y,-st*ft.observer.rate)}}Te(0),t==="surface"&&(p||b!=="ocean"||g!=="equatorial-convergence")&&s.add(Km(g,m,re,b!=="ocean",v)),yield;const $e=f==="tsunami",Qe=f&&t!=="stars"&&t!=="subsurface"?n2(s,f):null;if($e){Ie.setAttribute("surge",new ct(new Float32Array(Ie.getAttribute("position").count),1).setUsage(nt));const st=tt.material;st.defines={...st.defines,SEA_SURGE:1}}const Be=t==="surface"&&m!=="night"&&re.y>0&&Y.length>0&&!v;if(Be){const st=Y.length===1,ft=st?3.1:15,Pt=st||window.matchMedia("(pointer:coarse)").matches?1024:2048;fe.castShadow=!0,fe.shadow.mapSize.set(Pt,Pt),fe.shadow.bias=-7e-5,fe.shadow.normalBias=st?.004:.012,Object.assign(fe.shadow.camera,{left:-ft,right:ft,top:ft,bottom:-ft,near:20,far:92}),fe.shadow.camera.updateProjectionMatrix(),s.add(fe.target);for(const Ve of Y)Ve.traverse(G=>{G instanceof We&&G.material instanceof ia&&!G.material.transparent&&(G.castShadow=!0,G.receiveShadow=!0)})}se.forEach((st,ft)=>{T0(st,F0(it(M,g,String(st.userData.memberId??ft),"creature-glow"),m,"creature"))});const at=[...Y,...ae,...se],yt=[...Y,...ae];if(h)for(const st of Y){const ft=st.userData.formationUnit,Pt=new We(new Ku(.25,.36,4),new zt({color:ft.ordinal===0?7464447:16757829,fog:!1}));Pt.rotation.z=Math.PI,Pt.position.set(0,1.64,0),st.add(Pt)}const no={value:0},Co=mg(s,yt.map(st=>{const ft=st.userData.formationUnit;return{key:ft.key,type:ft.type,domain:ft.domain,group:st}}),{waterVisible:tt.visible,navigationLights:m!=="day"||v||W!=="none"||Z<=6,surfaceWakeOpacity:.2+$.whitecapFraction*.24,wakePlan:$,wakeSurge:$e?()=>no.value:void 0,sampleSurfaceHeight:(st,ft,Pt)=>Q0($,st,-ft,Pt)+($e?Ea(st,-ft,no.value):0)}),ra=[],Do=new Set;for(const st of Y){const ft=st.userData.wake;if(!ft)continue;const Pt=Ii.get(ft);Pt&&Do.has(Pt)||(Pt&&Do.add(Pt),ra.push(ft))}const Nt=Q2(Ie),io=tg(s,Y,Nt),ho=C2(b,m,r,W,v||!!f,l),Fo=H2(s,Y,io,{seed:it(n,M,"shipmates"),weather:ho,wind:l,windHeading:c,seaState:u,result:P,reduced:R}),$a=tt.visible?a2(tt,$,new Ee(L[2]),t==="subsurface"):null;function Wa(){ce.paint=null,Co.dispose(),at.forEach(Mf),Vf(s),fe.dispose()}return{skyCanopy:Oe,seekLight:Te,setAboveWaterView:ot,water:tt,waterGeometry:Ie,crestClock:Ue,foamMesh:Me,auroraEngine:me,underseaSilt:j,seaCreatures:O,seabed:ee,wildlife:se,ships:Y,aircraft:ae,atmosphere:ye,starfield:te,sunLight:fe,sunAirDirection:re,sunDirection:we,moonDirection:Ce,sunDisk:pe,moonDisk:je,scene:s,shadows:Be,surge:$e,oceanEvent:Qe,dreamSubjects:at,formationSubjects:yt,formationEffects:Co,surfaceHeight:Nt,boats:io,weather:ho,watch:Fo,wakes:ra,moveOcean:$a,refresh:ce,surgeClock:no,dispose:Wa}}function Vf(e){const t=new Set,a=s=>{t.has(s)||(t.add(s),s.dispose())};e.traverse(s=>{if(s instanceof Yt&&s.dispose(),s instanceof We||s instanceof Ia||s instanceof Ju||s instanceof K0){a(s.geometry);const o=s.material;Array.isArray(o)?o.forEach(a):o&&a(o)}})}const yg=`
 varying vec2 coord;
 void main(){
   coord=.5+.5*position.xy;
   gl_Position=vec4(position.xy,-1.,1.);
 }`,vu=`
 uniform mat3 toPast,toFuture;
 varying vec3 p,f;
 void main() {
   vec3 ray=vec3(position.xy,1.);
   p=toPast*ray;
   f=toFuture*ray;
   gl_Position=vec4(position.xy,-1.,1.);
 }`,wg=`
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
 }`,xg=`
 uniform sampler2D past,future;
 uniform float fraction;
 varying vec3 p,f;
 void main() {
   // A uniform endpoint skips the unused page, including the entire
   // first interval and any camera lead beyond the second sample.
   vec3 x=textureLod(past,.5+.5*p.xy/p.z,0.).rgb;
   if(fraction>0.) x=mix(x,textureLod(future,.5+.5*f.xy/f.z,0.).rgb,fraction);
   gl_FragColor=vec4(x,1.);
 }`;function c0(e,t){return{target:new js(e,t,{depthBuffer:!1,generateMipmaps:!1}),eye:new Gi,time:0}}function yu(e,t,a,s,o){const n=t.projectionMatrix.elements,r=a.projectionMatrix.elements,i=t.matrixWorld.elements,c=a.matrixWorld.elements;function l(y,w){return c[y]*i[w]+c[y+1]*i[w+1]+c[y+2]*i[w+2]}const u=r[0]*s,f=r[5]*o;e.set(u*l(0,0)/n[0],u*l(0,4)/n[5],-u*l(0,8),f*l(4,0)/n[0],f*l(4,4)/n[5],-f*l(4,8),-l(8,0)/n[0],-l(8,4)/n[5],l(8,8));const h=e.elements;for(let y=0;y<3;y++)h[y+6]+=h[y]*n[8]+h[y+3]*n[9];for(let y=0;y<9;y+=3)h[y]-=h[y+2]*r[8]*s,h[y+1]-=h[y+2]*r[9]*o;return e}function Si(e,t,a=-1,s=-1,o=1,n=1,r=-1,i=1){const c=e.elements;for(let l=0;l<4;l++){const u=l&1?i:r,f=l&2?o:a,h=c[2]*u+c[5]*f+c[8],y=c[1]*u+c[4]*f+c[7];if(h<=0||Math.abs(c[0]*u+c[3]*f+c[6])>h*(1-2*t.x)||y>h*(n-2*t.y)||y<h*(s+2*t.y))return!1}return!0}const da=new Float64Array(8),wu=new Float64Array(10),l0=new Float64Array(12);function xu(e,t,a,s,o,n,r,i){const c=s.elements,l=o>>1,u=o&1?1:-1,f=l===0?1-2*n.x:(o&1?i:-r)-2*n.y,h=u*c[l]-f*c[2],y=u*c[3+l]-f*c[5],w=u*c[6+l]-f*c[8]+1e-6;let x=e[t-2],p=e[t-1],v=x*h+p*y+w,b=0;for(let m=0;m<t;m+=2){const z=e[m],g=e[m+1],d=z*h+g*y+w;if(d>=0!=v>=0){const k=v/(v-d);a[b++]=x+k*(z-x),a[b++]=p+k*(g-p)}d>=0&&(a[b++]=z,a[b++]=g),x=z,p=g,v=d}return b}function bg(e,t,a,s,o,n,r=0,i=n,c=-1,l=1){if(r>=i)return!1;da[0]=da[6]=-1,da[2]=da[4]=1,da[1]=da[3]=2*r/n-1,da[5]=da[7]=2*i/n-1;let u=1,f=-1,h=1,y=-1;for(let p=0;p<4;p++){const v=xu(da,8,wu,t,p,s,c,l);if(v)for(let b=0;b<4;b++){const m=xu(wu,v,l0,a,b,s,c,l);for(let z=0;z<m;z+=2){const g=l0[z],d=l0[z+1];u=Math.min(u,g),f=Math.max(f,g),h=Math.min(h,d),y=Math.max(y,d)}}}if(u>f)return!1;const w=Math.max(0,Math.floor((.5+.5*u)*o)-2),x=Math.max(r,Math.floor((.5+.5*h)*n)-2);return e.set(w,x,Math.min(o,Math.ceil((.5+.5*f)*o)+2)-w,Math.min(i,Math.ceil((.5+.5*y)*n)+2)-x),!0}class Mg{constructor(t,a,s,o){this.width=t,this.height=a,this.canopy=s,this.strips=t*a>6e6?9:5,this.wide=t+2*Math.ceil(t*.12);const n=Math.ceil((a+2*Math.ceil(a*.062))/(2*this.strips))*2;this.tall=n*this.strips,this.past=c0(this.wide,this.tall),this.future=c0(this.wide,this.tall),this.work=c0(this.wide,this.tall),this.uniforms.inset.value.set(.5/this.wide,.5/this.tall),this.safe.copy(this.uniforms.inset.value).addScalar(.0091),this.strip=new js(this.wide,n,{samples:o,depthBuffer:!1,generateMipmaps:!1}),this.blit=new We(this.geometry,new gt({vertexShader:yg,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{strip:{value:this.strip.texture}},fragmentShader:"uniform sampler2D strip; varying vec2 coord; void main(){gl_FragColor=texture2D(strip,coord);}"})),this.full.frustumCulled=this.blit.frustumCulled=this.image.frustumCulled=!1}width;height;canopy;past;future;work;strips;wide;tall;strip;geometry=new pt().setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));blit;uniforms={past:{value:null},future:{value:null},toPast:{value:new Sl},toFuture:{value:new Sl},fraction:{value:0},inset:{value:new Dt},rows:{value:new Dt(0,1)}};image=new We(this.geometry,new gt({uniforms:this.uniforms,vertexShader:vu,fragmentShader:wg,depthTest:!1,depthWrite:!1,toneMapped:!1}));full=new We(this.geometry,new gt({uniforms:this.uniforms,vertexShader:vu,fragmentShader:xg,depthTest:!1,depthWrite:!1,toneMapped:!1}));area=new Et;fillEye=new Gi;screen=new Hi;safe=new Dt;save=new J;reveal=new Et;fromBottom=!1;index=0;pages=0;previousTime=0;following=!1;stride=0;interval=1/120;direction=new J;displacement=new J;previousView=new va;turn=new va;bearing=new J;*warm(t,a){for(const s of[this.strip,this.work.target,this.future.target,this.past.target])t.initRenderTarget(s),s===this.work.target&&this.width*this.height>6e6?yield"linking":yield;try{t.setRenderTarget(this.strip),t.compile(this.canopy,a),t.setRenderTarget(this.work.target),t.compile(this.blit,this.screen)}finally{t.setRenderTarget(null)}t.compile(this.canopy,a),t.compile(this.image,this.screen),t.compile(this.full,this.screen),yield}prime(t,a){const{strip:s,work:o,canopy:n}=this,r=n.material.userData.skyClock.value;s.scissor.set(0,0,8,8),s.scissorTest=!0,o.target.scissor.set(0,this.tall-s.height,8,8),o.target.scissorTest=!0;try{this.advance(t,a,r,0);for(const{target:i}of[this.past,this.future])t.setRenderTarget(i),t.clear(!0,!1,!1)}finally{t.setRenderTarget(null),s.scissorTest=o.target.scissorTest=!1,this.restart()}}restart(){this.pages=this.index=this.previousTime=0}advance(t,a,s,o,n){const{work:r,canopy:i,strip:c}=this,l=i.material.userData.skyClock,u=r.eye;if(this.index===0){u.copy(a,!1);const y=(this.pages?this.strips*1.46-.5:2*this.strips-2)*this.interval,w=n?.(u,y)===!0;if(w&&!this.pages)u.quaternion.slerp(a.quaternion,.5),u.position.lerp(a.position,.5);else if(!w&&this.pages&&!this.following){this.turn.copy(this.previousView).invert().multiply(a.quaternion),this.turn.w<0&&this.turn.set(-this.turn.x,-this.turn.y,-this.turn.z,-this.turn.w);const x=2*Math.acos(Math.min(1,this.turn.w));x>1e-6&&x<1.25?(this.bearing.set(this.turn.x,this.turn.y,this.turn.z).normalize(),this.stride=this.stride>.48*x&&this.stride<2.1*x?.8*x+.2*this.stride:x,this.turn.setFromAxisAngle(this.bearing,Math.min(1.25,this.stride*1.66)),u.quaternion.multiply(this.turn),this.direction.set(0,0,o).applyQuaternion(u.quaternion),this.displacement.set(0,0,o).applyQuaternion(a.quaternion),u.position.add(this.direction.sub(this.displacement))):this.stride=0}else this.stride=0;this.following=w,this.previousView.copy(a.quaternion),u.updateMatrixWorld(),r.time=s+(this.strips*(this.pages?2:1)-1)*this.interval}const f=t.autoClear;this.save.copy(i.position);const h=this.fromBottom?this.index*c.height:this.tall-c.height*(this.index+1);try{l.value=r.time,i.position.copy(u.position),i.updateMatrixWorld(!0),c.viewport.set(0,-h,this.wide,this.tall);const y=u.projectionMatrix.elements,w=y[0],x=y[5],p=y[8],v=y[9];y[0]*=this.width/this.wide,y[8]*=this.width/this.wide,y[5]*=this.height/this.tall,y[9]*=this.height/this.tall;try{t.setRenderTarget(c),t.autoClear=!0;const b=i.material.userData.selectCloudStrip?.(u,c);try{t.render(i,u)}finally{b?.()}}finally{y[0]=w,y[5]=x,y[8]=p,y[9]=v}r.target.viewport.set(0,h,this.wide,c.height),t.setRenderTarget(r.target),t.autoClear=this.index===0,t.render(this.blit,this.screen)}finally{l.value=s,i.position.copy(this.save),i.updateMatrixWorld(!0),t.autoClear=f,t.setRenderTarget(null)}if(++this.index===this.strips){const y=this.past;this.past=this.future,this.future=r,this.work=y,this.pages=Math.min(this.pages+1,2),this.index=0}}draw(t,a,s,o,n,r){const{canopy:i,uniforms:c}=this,l=i.material.userData.skyClock.value,u=l-this.previousTime;(u>.15||u<0)&&(this.pages=0,this.index=0),u>0&&u<.05&&(this.interval+=.16*(u-this.interval)),this.previousTime=l,!this.pages&&!this.index&&(this.fromBottom=n),u!==0&&this.advance(t,a,l,s,r),a.updateMatrixWorld();const f=t.getScissorTest();let h=0,y=this.height;if(f){const D=t.getPixelRatio();t.getScissor(this.reveal),h=Math.max(0,Math.floor(this.reveal.y*D)),y=Math.min(y,Math.ceil((this.reveal.y+this.reveal.w)*D)+1)}const w=2*h/this.height-1,x=2*y/this.height-1;if(!this.pages&&!this.index)return o();const p=this.pages?2:2*this.index/this.strips,v=this.fromBottom?-1:1-p,b=this.fromBottom?p-1:1,m=c.inset.value;this.pages?c.rows.value.set(0,2):c.rows.value.set(.5+.5*v+m.y,.5+.5*b-m.y);const z=this.pages?this.future:this.work,g=this.pages<2?z:this.past,d=be.clamp((l-g.time)/Math.max(.001,z.time-g.time),0,1);c.past.value=g.target.texture,c.future.value=z.target.texture,this.direction.subVectors(z.eye.position,g.eye.position);const k=this.direction.lengthSq(),S=this.displacement.subVectors(a.position,g.eye.position).dot(this.direction);c.fraction.value=k>1e-4?be.lerp(d,be.clamp(S/k,0,1),be.smoothstep(k,1e-4,.16)):d;const M=yu(c.toPast.value,a,g.eye,this.width/this.wide,this.height/this.tall),P=yu(c.toFuture.value,a,z.eye,this.width/this.wide,this.height/this.tall),A=c.fraction.value,F=(A===1||Si(M,this.safe,w,v,x,b))&&(A===0||Si(P,this.safe,w,v,x,b));F&&c.fraction.value===1&&(c.past.value=c.future.value,M.copy(P),c.fraction.value=0);const C=!F&&!Si(M,m,w,v,x,b)&&!Si(P,m,w,v,x,b)&&bg(this.area,M,P,m,this.width,this.height,h,y,v,b),R=t.autoClear;try{if(this.image.material.depthWrite=this.image.material.depthTest=C,t.autoClear=!0,t.render(F?this.full:this.image,this.screen),t.autoClear=!1,C){i.traverse(kg);const D=this.area.z<this.width||this.area.w<y-h;D&&(f||t.getScissor(this.reveal),t.setScissor(this.area.multiplyScalar(1/t.getPixelRatio())),f||t.setScissorTest(!0));const T=i.material.userData.skyClock;this.pages||this.save.copy(i.position);try{this.pages||(this.fillEye.copy(a,!1),this.fillEye.position.copy(z.eye.position),T.value=z.time,i.position.copy(z.eye.position),i.updateMatrixWorld(!0)),t.render(i,this.pages?a:this.fillEye)}finally{this.pages||(T.value=l,i.position.copy(this.save),i.updateMatrixWorld(!0)),D&&(f||t.setScissorTest(!1),t.setScissor(this.reveal))}t.clearDepth()}i.visible=!1,o()}finally{C&&i.traverse(Sg),i.visible=!0,t.autoClear=R}}dispose(){this.past.target.dispose(),this.future.target.dispose(),this.work.target.dispose(),this.strip.dispose(),this.geometry.dispose(),this.image.material.dispose(),this.full.material.dispose(),this.blit.material.dispose()}}function kg(e){e instanceof We&&(e.material.depthTest=!0)}function Sg(e){e instanceof We&&(e.material.depthTest=!1)}const _o=new WeakMap;function Yf(e,t,a,s){let o=_o.get(t);if(o&&(o.width!==a||o.height!==s)&&(o.dispose(),_o.delete(t),o=void 0),!o){const n=Math.min(4,e.capabilities.maxSamples);o=new Mg(a,s,t,n),_o.set(t,o)}return o}function Gf(e){_o.get(e)?.dispose(),_o.delete(e)}function Hf(e,t,a){return t*a>=12e5&&t*a<=12e6&&Math.max(t,a)*1.36<=e.capabilities.maxTextureSize}const bu=new WeakSet;function ic(e){bu.has(e)||(bu.add(e),e.material.addEventListener("dispose",()=>Gf(e)))}function zg(e,t){const a=_o.get(e);!a||_o.has(t)||(_o.delete(e),a.restart(),a.canopy=t,ic(t),_o.set(t,a))}function Xf(e,t,a){const s=window.devicePixelRatio||1;if(a)return s;const o=window.matchMedia("(pointer: coarse)").matches?245e4:44e5;return Math.min(s,2.6,Math.sqrt(o/Math.max(1,e*t)))}function*Ag(e,t,a,s=!1){const o=e.getSize(new Dt),n=Xf(o.x,o.y,!s),r=Math.floor(o.x*n),i=Math.floor(o.y*n);Hf(e,r,i)&&(ic(a),yield*Yf(e,a,r,i).warm(e,t))}function Pg(e,t,a){t instanceof Gi&&_o.get(a)?.prime(e,t)}function Cg(e,t,a,s,o,n){let r;const i=new Dt;ic(t);function c(){r?.restart(),r=void 0}function l(){const u=a.background;a.background=null;try{o()}finally{a.background=u}}return{draw(u,f=!1){const{x:h,y}=e.getDrawingBufferSize(i);if(r??=_o.get(t),r&&(h!==r.width||y!==r.height)&&(c(),Gf(t)),!t.children[0]?.visible||!Hf(e,h,y))return o();r??=Yf(e,t,h,y),r.draw(e,s,u,l,f,n)},dispose:c}}function Mu(e,t){const a=performance.now()+t;do{const s=e.next();if(s.done)return!0;if(s.value==="linking")return!1}while(performance.now()<a);return!1}function*u0(e,t){const a=e.info.programs?.length??0,s=t();s&&(yield*s);const o=e.info.programs?.slice(a)??[];if(!o.length)return;yield"linking";const n=e.getContext(),r=n.getExtension("KHR_parallel_shader_compile"),i=performance.now()+250;for(const c of o)if(c.program){for(;r&&performance.now()<i&&!n.getProgramParameter(c.program,r.COMPLETION_STATUS_KHR);)yield"linking";c.getUniforms(),c.getAttributes(),yield}}class Dg{settings;entries=new Map;pending=new Map;preparing=new Map;previous;timer;frame;current(t){return this.settings===t}contextLost(){this.pause();for(const t of this.entries.keys())this.preparing.delete(t)}activate(t,a,s,o){if(this.pause(),this.settings!==t){const c=this.entries.get(a);this.entries.delete(a),this.dispose(),this.previous=c,this.settings=t}this.preparing.delete(a);const n=this.entries.get(a);if(n)return n;const r=this.pending.get(a),i=Xi(r?.stage??gu(t,a,s,new Ra,o));return this.previous?.skyCanopy&&i.skyCanopy?.material.userData.paintable&&!t.reducedMotion&&zg(this.previous.skyCanopy,i.skyCanopy),this.pending.delete(a),this.entries.set(a,i),i}*prepareLayer(t,a,s,o,n){const r=new Ra,i={scene:r,stage:gu(t,a,n,r)};this.pending.set(a,i);const c=yield*i.stage;this.pending.delete(a),this.entries.set(a,c),yield,yield*c.watch.prepare(),yield*u0(s,()=>{const u=s.shadowMap.enabled;s.shadowMap.enabled=c.shadows;try{s.compile(c.scene,o)}finally{s.shadowMap.enabled=u}}),(a==="stars"||a==="sky")&&(yield*n.upload(s));const l=c.skyCanopy;l&&l.material.userData.paintable&&!t.reducedMotion&&typeof window<"u"&&(yield*u0(s,()=>Ag(s,o,l,a!=="stars")),yield,Pg(s,o,l)),this.preparing.delete(a)}task(t,a,s,o,n){const r=this.preparing.get(a);if(r)return r;if(this.entries.has(a))return null;const i=this.prepareLayer(t,a,s,o,n);return this.preparing.set(a,i),i}select(t,a,s,o,n){if(this.settings!==t)return null;this.pause();const r=this.task(t,a,s,o,n);return r?()=>this.preparing.get(a)!==r||Mu(r,5):null}*prepareViews(t,a,s,o,n){yield*u0(a,()=>n.prepare(a));for(const r of["stars","sky","subsurface","surface"]){const i=this.task(t,r,a,s,o);i&&(yield*i)}}prepare(t,a,s,o){this.pause();const n=this.settings;if(!n||this.entries.size===4&&!this.preparing.size)return;const r=this.prepareViews(n,t,a,s,o),i=()=>{this.frame=void 0,!(document.hidden||t.getContext().isContextLost())&&(o.active||!Mu(r,n.live?1.5:3))&&(this.frame=requestAnimationFrame(i))};this.timer=window.setTimeout(()=>{this.timer=void 0,this.frame=requestAnimationFrame(i)},50)}pause(){this.timer!==void 0&&window.clearTimeout(this.timer),this.frame!==void 0&&cancelAnimationFrame(this.frame),this.timer=this.frame=void 0}presented(){this.previous?.dispose(),this.previous=void 0}dispose(){this.pause(),this.presented();for(const t of this.entries.values())t.dispose();this.entries.clear();for(const{scene:t}of this.pending.values())Vf(t);this.pending.clear(),this.preparing.clear(),this.settings=void 0}}function Fg(e,t){const a=new bt;let s=!0;for(const o of t)if(o.parent===e){o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1;for(const n of o.children)!(n instanceof We)||!n.geometry.userData.fleetPart||o.userData.rotor===n||(n.updateMatrix(),n.matrixAutoUpdate=!1,n.matrix.equals(a)&&(n.matrixWorldAutoUpdate=!1,n.matrixWorld=o.matrixWorld))}return{begin(){e.matrixWorldAutoUpdate=!0,e.updateWorldMatrix(!0,!1),s=e.matrixWorld.equals(a),e.matrixWorldAutoUpdate=!1},publish(o){o.parent===e&&(o.matrix.compose(o.position,o.quaternion,o.scale),s?o.matrixWorld.copy(o.matrix):o.matrixWorld.multiplyMatrices(e.matrixWorld,o.matrix),o.matrixWorldNeedsUpdate=!0)}}}function Tg(e){e.matrixWorldAutoUpdate=!0,e.updateMatrixWorld(),e.matrixWorldAutoUpdate=!1}function q0(e,t){return 1-Math.pow(1-e,t*60)}function Kf(e,t){let a,s;function o(){s!==void 0&&(clearTimeout(s),s=void 0)}function n(){o(),a?.dispose(),a=void 0}return{acquire(){return o(),a??=e()},idle(){a&&s===void 0&&(s=setTimeout(n,t))},dispose:n}}const U0=4.65,Zf=1.8,Qf=2.55;function Jf(e,t,a){const s=Fl.findIndex(r=>r===t.type);if(s<0||t.ordinal<0||t.ordinal>1)return!1;const o=e.boats[t.ordinal*Fl.length+s];if(!o)return!1;const n=t.ordinal===0?-1:1;return a.position[0]=n*(Zf+Qf*s),a.position[1]=0,a.position[2]=(o.position-1)*U0,a.heading=(n<0?0:Math.PI)+n*Math.sign(o.lane-o.position)*1.12,a.visualScale=.74,!0}function Rg(e,t,a){const s=Math.hypot(12,21),o=U0*21/s,n=Zf+2*Qf+1.4,r=U0*12/s+1.4;return Math.max(s,o+e*Math.max(2*n/Math.max(1,t),2*r/Math.max(32,a-6)))}class ku{eye=new J;camera;halfWidth=0;halfHeight=0;x=0;y=0;tolerance=0;best=1/0;depth=1/0;hit=null;begin(t,a,s,o,n,r){this.camera=t,this.halfWidth=o*.5,this.halfHeight=n*.5,this.x=a-this.halfWidth,this.y=this.halfHeight-s,this.tolerance=r?22:10,this.hit=null,this.best=this.depth=1/0}consider(t,a,s,o=!1){const n=this.eye.copy(a).applyMatrix4(this.camera.matrixWorldInverse),r=-n.z;if(r<=this.camera.near||r>=this.camera.far||s<=0)return;const i=this.camera.projectionMatrix,c=s*i.elements[5]*this.halfHeight/r;n.applyMatrix4(i);const l=n.x*this.halfWidth-this.x,u=n.y*this.halfHeight-this.y,f=o?Math.min(c,this.tolerance*2):Math.max(c,this.tolerance),h=l*l+u*u;if(h>f*f)return;const y=o?4+h/(f*f):h<=c*c?h/(c*c):2+h/(f*f);y>this.best||y===this.best&&r>=this.depth||(this.best=y,this.depth=r,this.hit=t)}}function Lg(e){const t=Math.min(.3,Math.max(.001,e*.34));return{minimum:t,near:Math.min(.025,t*.18)}}const Eg={penguin:"Penguin drills",seal:"Seal colony",seabird:"Seabird flight",shorebird:"Shorebird flight",dolphin:"Dolphin pod",whale:"Humpback pod",orca:"Orca pod",shark:"Sharks",turtle:"Sea turtles",manta:"Manta rays",fish:"Fish school",ray:"Rays"};function eh(e,t){const a=new Map;return e.forEach((s,o)=>{const n=t(s),r=a.get(n);r?r.push(o):a.set(n,[o])}),a}function jg(e,t){const a=t?[...e,...zf(t)]:e,s=[],o=new Map;let n=a.length,r=0;for(const[i,c]of eh(a,l=>l.groupId)){const{kind:l,medium:u}=a[c[0]],f=c.length;if(f>1){const h=l==="fish"?`${t?.fishLabel??"Fish"} school ${++r}`:l==="penguin"&&u!=="ice"?"Swimming penguins":l==="seal"&&u!=="ice"?"Swimming seals":Eg[l];s.push({index:n++,name:`${h} · ${f}`,kind:l,medium:u,groupId:i,group:!0,count:f})}for(const h of c){const y=l==="fish"?(f>1?t?.fishLabel:t?.solitaryLabel)??"Fish":l==="ray"?t?.rayLabel??"Ray":Fp(l),w=(o.get(y)??0)+1;o.set(y,w);const x=e[h]?.restingPose?" · Resting":"",p=f>1||l==="fish"||l==="ray"?`${y} ${w}${x}`:y;s.push({index:h,name:p,kind:l,medium:u,groupId:i,group:!1,count:1})}}return s}function Ig(e,t){const a=e.find(o=>o.index===t)?.groupId,s=new Set(e.filter(o=>o.group&&o.kind==="fish").map(o=>o.groupId));return e.filter(o=>o.group||o.groupId===a||!s.has(o.groupId))}function _g(e,t=[]){const a=[...e,...t],s=[...eh(a,i=>i.userData.groupId).values()].filter(i=>i.length>1),o=a.map(i=>({point:new J,radius:0,heading:0,animal:i,group:!1,count:1})),n=s.map(i=>({point:new J,radius:0,heading:0,group:!0,count:i.length,animal:a[i.find(c=>!a[c].userData.restingPose)??i[0]]}));function r(i){const c=o[i],{animal:l,point:u}=c,f=ss[l.userData.kind];return u.set(f[4]*l.scale.x,0,0).applyQuaternion(l.quaternion).add(l.position),c.radius=f[3]*Math.abs(l.scale.x),c.heading=l.rotation.y,c}return{sample(i){if(!Number.isInteger(i)||i<0||i>=o.length+s.length)return null;if(i<o.length)return r(i);const c=i-o.length,l=s[c],u=n[c],f=u.point.set(0,0,0);for(let y=0;y<l.length;y++)f.add(r(l[y]).point);f.multiplyScalar(1/l.length);let h=0;for(let y=0;y<l.length;y++){const w=o[l[y]];h=Math.max(h,f.distanceTo(w.point)+w.radius)}return u.radius=h,u.heading=u.animal.rotation.y,u}}}function $g(e,t,a,s=!1){const o=I2(e),n=new Map,r=new Map,i=new Map;for(const[c,l]of o){const u=a?.get(c),f=l.hostKey;if(s||u?.launch.hostKey===f){const h=s?t-l.duration:u.at,y=s?1:u.speed;n.set(c,{launch:l,at:h,speed:y}),r.set(f,Math.max(r.get(f)??t,h+4/y))}else i.set(f,(i.get(f)??0)+1)}for(const[c,l]of o){if(n.has(c))continue;const u=l.hostKey,f=Math.max(1,((i.get(u)-1)*4+l.duration)/13),h=r.get(u)??t;n.set(c,{launch:l,at:h,speed:f}),r.set(u,h+4/f)}return n}function rc(e,t){return t==="subsurface"?e.domain==="subsurface":t==="surface"||t==="air"?e.domain!=="subsurface":!1}function Su(e,t){e.position.fromArray(t.position);const a=e.rotation;(a.x!==t.bank||a.y!==t.heading||a.z!==t.pitch||a.order!=="YZX")&&a.set(t.bank,t.heading,t.pitch,"YZX"),e.scale.setScalar(t.visualScale),e.userData.baseY=t.position[1]}function Wg(e,t,a,s,o){const n=e.position.clone().sub(t).normalize(),r=new J().crossVectors(e.up,n).normalize(),i=new J().crossVectors(n,r).normalize(),c=new J,l=Math.tan(be.degToRad(e.fov/2)),u=l*Math.max(.1,e.aspect);let f=e.position.distanceTo(t);for(const h of a.values()){if(!rc(h.target,o))continue;const y=qs(h.target.type);if(y.handling==="fast-fixed-wing"||y.handling==="persistent-fixed-wing"){const p=Math.max(Math.hypot(h.from.position[0],h.from.position[2]),Math.hypot(h.target.position[0],h.target.position[2]))+h.target.clearanceRadius+1.1,v=Math.max(h.from.position[1],h.target.position[1]);for(const b of[-p,p])for(const m of[-p,p])c.set(b,v,m).sub(t),f=Math.max(f,c.dot(n)+Math.max(Math.abs(c.dot(r))/u,(Math.abs(c.dot(i))+h.target.clearanceRadius)/l))}const w=Math.max(0,h.startedAt+h.duration-s),x=w>0?$i(h):void 0;for(let p=0;p<=(w>0?16:0);p++){const v=x?x(s+w*p/16,!1):Rs(h,s),b=h.target.clearanceRadius/h.target.visualScale*v.visualScale+1.1;c.fromArray(v.position).sub(t),f=Math.max(f,c.dot(n)+Math.max((Math.abs(c.dot(r))+b)/u,(Math.abs(c.dot(i))+b)/l))}}return f}function zu(e,t,a,s,o){const n=[...e.values()].filter(m=>m.target.domain===t),r=n[0].target.drill,i=t==="subsurface",c=t==="air",l=new J(0,i?-3.96:c?5.8:.51,0),u=r==="wheel"?.74:i?1.14:r==="wave"?1.02:1.33,f=i?1.42:r==="wheel"?.83:c?1.02:1.13,h=new Is(1,f,u),y=new J().setFromSpherical(h),w=new J(y.z,0,-y.x).normalize(),x=new J().crossVectors(y,w),p=Math.tan(be.degToRad(o/2)),v=p*Math.max(.1,s),b=new J;for(const m of n){const z=Math.max(0,m.startedAt+m.duration-a),g=ad(t),d=m.target.clearanceRadius*1.06,k=d*(i?.32:.67),S=m.frozen?0:64,M=$i(m);for(let P=0;P<=S;P++){const A=M(a+P*(z+g)/64,!1);b.fromArray(A.position).sub(l);const F=(Math.abs(b.dot(w))+d)/(.89*v),C=(Math.abs(b.dot(x))+k)/(.71*p);h.radius=Math.max(h.radius,b.dot(y)+Math.max(F,C))}}return i&&(h.phi=Math.max(h.phi,Math.acos(Math.min(1,2.5/h.radius)))),{target:l,offset:h}}function f0(e,t,a,s){const o=e.domElement,n=Math.floor(t*s),r=Math.floor(a*s);n!==o.width&&r!==o.height&&n*o.height>2e6&&(o.height=1),e.setDrawingBufferSize(t,a,s),o.style.width=t+"px",o.style.height=a+"px"}const ya=e=>e==="air"||e==="surface";function th(e,t,a=!1){const s=Ei.indexOf(e)-Ei.indexOf(t);if(!s||ya(e)&&ya(t))return null;const o=e==="subsurface"||t==="subsurface",n=a?o?.23:.18:.4+.055*Math.abs(s)+(o?.09:0);return{water:o,direction:Math.sign(s),seconds:n}}const Bg=`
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
`;class Ng{mesh;camera=new Hi;screen=new Ra;size=new Dt;previousScissor=new Et;snapshot=Kf(()=>{const t=new b0(this.size.x,this.size.y);return t.minFilter=t.magFilter=wa,{image:t,checked:!1,dispose:()=>t.dispose()}},3e3);acquireSnapshot(){const t=this.snapshot.acquire(),{width:a,height:s}=t.image.image;return a===this.size.x&&s===this.size.y?t:(this.snapshot.dispose(),this.snapshot.acquire())}canCapture(t){const{x:a,y:s}=t.getDrawingBufferSize(this.size);return a>0&&s>0&&a<=t.capabilities.maxTextureSize&&s<=t.capabilities.maxTextureSize&&!t.getRenderTarget()&&!t.getContext().isContextLost()}copy(t){const a=this.acquireSnapshot(),s=t.getContext();try{return t.copyFramebufferToTexture(a.image),s.isContextLost()||!a.checked&&s.getError()!==s.NO_ERROR?null:(a.checked=!0,a.image)}catch{return null}}uniforms={previousFrame:{value:null},progress:{value:0},climb:{value:0},throughWater:{value:0},approach:{value:0}};start=0;duration=0;capturedAt=null;destination=null;constructor(){const t=new pt;t.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3)),this.mesh=new We(t,new gt({uniforms:this.uniforms,toneMapped:!1,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord; void main(){coord=.5+.5*position.xy; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Bg})),this.mesh.frustumCulled=!1,this.screen.add(this.mesh)}prepare(t){t.compile(this.screen,this.camera),!this.active&&this.canCapture(t)&&(!this.acquireSnapshot().checked&&!this.copy(t)?this.snapshot.dispose():this.snapshot.idle())}get active(){return!!this.uniforms.previousFrame.value}get startsAtBottom(){return this.active&&this.uniforms.climb.value<0}capture(t,a,s,o,n,r){const i=th(a,s,o);if(!i)return;const c=performance.now();if(!this.canCapture(t))return this.cancel();r();const l=this.copy(t);if(!l)return this.cancel();this.uniforms.previousFrame.value=l,this.uniforms.progress.value=0,this.uniforms.approach.value=0,this.uniforms.climb.value=i.direction,this.uniforms.throughWater.value=Number(i.water),this.destination=s,this.start=n,this.capturedAt=c,this.duration=i.seconds}arrive(t){this.capturedAt!==null&&(this.start-=Math.min(1/30,Math.max(0,t-this.capturedAt)/1e3),this.capturedAt=null)}push(t){this.active&&(this.uniforms.approach.value=Math.max(this.uniforms.approach.value,.066*(1-Math.exp(-t*2.8))))}approach(t,a,s,o){this.push(o),this.draw(t,a,s)}clip(t,a,s){if(a>=1||t.getRenderTarget()||t.getScissorTest())return!1;const{x:o,y:n}=t.getDrawingBufferSize(this.size),r=Math.min(n,Math.max(0,Math.ceil(a*n)+3)),i=t.getPixelRatio(),c=s?n-r:0;return t.getScissor(this.previousScissor),t.setScissor(0,c/i,(o+1)/i,(r+1)/i),t.setScissorTest(!0),!0}unclip(t){t.setScissorTest(!1),t.setScissor(this.previousScissor)}blend(t,a,s,o,n=!1){this.arrive(performance.now());const r=Math.max(0,(s-this.start)/this.duration),i=this.uniforms.throughWater.value,c=i?1.58:2.18,l=i?.008:.03,u=this.uniforms.climb.value>0;if(this.destination===a&&c*r<l-1e-4){this.draw(t,a,s);return}if((a==="stars"||n)&&this.destination===a&&this.clip(t,c*r-l,u))try{o()}finally{this.unclip(t)}else o();if(r<1&&this.clip(t,c*(1-r)-l,!u))try{this.draw(t,a,s)}finally{this.unclip(t)}else this.draw(t,a,s)}interrupt(t){if(!this.active||this.duration<=.11)return;const a=be.clamp((t-this.start)/this.duration,0,1);this.duration=.11,this.start=t-a*this.duration}draw(t,a,s){if(!this.active)return;const o=Math.max(0,(s-this.start)/this.duration);if(this.destination!==a&&!(ya(a)&&this.destination&&ya(this.destination))){this.cancel();return}if(o>=1){this.detach(),this.snapshot.idle();return}this.uniforms.progress.value=o;const n=t.autoClear;t.autoClear=!1;try{t.render(this.screen,this.camera)}finally{t.autoClear=n}}detach(){this.uniforms.previousFrame.value=null,this.destination=null,this.capturedAt=null}cancel(){this.detach(),this.snapshot.dispose()}dispose(){this.cancel(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const zn=42;function Og(e,t){const a=e&&t?e/t:1;return new Gi(zn,a,.1,450)}const h0=.3,d0=8,Qa={subsurface:.46,surface:1,air:2.25,sky:4.2,stars:6.2},p0=[{lower:"subsurface",upper:"surface",inward:.61,outward:.72},{lower:"surface",upper:"air",inward:1.48,outward:1.85},{lower:"air",upper:"sky",inward:2.95,outward:3.4},{lower:"sky",upper:"stars",inward:4.8,outward:5.4}];function Xt(e,t){return{target:t.clone(),offset:new Is().setFromVector3(e.clone().sub(t))}}function m0(e,t,a,s){const o=Math.min(1,Math.max(0,a)),n=be.smootherstep(o,0,1),r=t.offset.theta-e.offset.theta,i=e.offset.radius,c=t.offset.radius,l=Math.min(i,c)>0?Math.max(i,c)/Math.min(i,c):1,u=be.smoothstep(l,2,6),f=be.lerp(i,c,n),h=u?be.lerp(f,i*(c/i)**n,u):f;s.target.lerpVectors(e.target,t.target,u?(h-i)/(c-i):n),s.offset.set(h,be.lerp(e.offset.phi,t.offset.phi,n),e.offset.theta+Math.atan2(Math.sin(r),Math.cos(r))*n)}function qg(e,t,a,s){const o=t.target.clone(),n=t.offset.clone(),r=e.offset.theta-n.theta;if(n.theta+=be.clamp(Math.atan2(Math.sin(r),Math.cos(r)),-.38,.38),n.radius*=s>0?.91:1.14,a==="subsurface")n.phi=Math.acos(be.clamp((-1.26-o.y)/n.radius,-.8,.8)),o.y=Math.min(o.y,-1.26-n.radius*Math.cos(n.phi));else if(n.phi=be.clamp(n.phi-.17*s,.08,3.07),a!=="stars"){const i=o.y+n.radius*Math.cos(n.phi);o.y+=Math.max(0,(a==="sky"?1.3:.56)-i)}return{target:o,offset:n}}function Ug(e,t,a,s){const o=e.domain==="subsurface",n=new J(...t);n.y+=o?.12:.28*e.visualScale;const r=(o?.56:s<.8?1.03:.64)*Math.max(.34,s)*Math.tan(be.degToRad(zn/2)),i=be.clamp(e.clearanceRadius/r,o?4.6:4.25,38),c=o?Math.acos(Math.min(Math.cos(1.43),(-1.2-n.y)/i)):be.degToRad(82);return{target:n,offset:new Is(i,c,a+(o?.52:s<.8?1.22:.96))}}function Vg(e,t,a,s,o,n,r){const i=m=>m instanceof Node&&!!t.domElement?.contains(m);function c(m){if(m.ctrlKey||m.altKey||m.metaKey||!i(m.target))return;const z=m.deltaMode===WheelEvent.DOM_DELTA_LINE?16:m.deltaMode===WheelEvent.DOM_DELTA_PAGE?e.clientHeight:1;if(!m.shiftKey){if(!r||!m.deltaY)return;m.preventDefault(),m.stopPropagation(),r(m.deltaY*z);return}m.preventDefault(),m.stopPropagation();const g=a.wheelBurst,d=g&&m.timeStamp-g.time<210?g:{time:m.timeStamp,distance:0,stepped:!1},k=Math.abs(m.deltaY)>=Math.abs(m.deltaX)?m.deltaY:m.deltaX;d.distance+=k*z,d.time=m.timeStamp,a.wheelBurst=d,!d.stepped&&Math.abs(d.distance)>=44&&(d.stepped=!0,s(d.distance<0?-1:1))}let l=[],u=1,f=!1,h=0,y;function w(m){const z=Array.from(m.touches);u=o(),h=m.timeStamp,f=!1,l=z.length===2&&z.every(g=>i(g.target))?z.map(g=>({start:g,last:g})):[],l.length===2&&y===void 0&&(y=t.enableRotate,t.enableRotate=!1)}function x(m){if(l.length!==2||m.touches.length!==2)return;const[z,g]=l,d=Array.from(m.touches),k=d.find(A=>A.identifier===z.start.identifier),S=d.find(A=>A.identifier===g.start.identifier);if(!k||!S)return;const M=Math.hypot(z.start.clientX-g.start.clientX,z.start.clientY-g.start.clientY),P=Math.hypot(k.clientX-S.clientX,k.clientY-S.clientY);if(!(P<2||M<2)){if(!f){const A=k.clientY-z.start.clientY,F=S.clientY-g.start.clientY,C=k.clientX-z.start.clientX,R=S.clientX-g.start.clientX;if(A*F>=0&&Math.abs(A)+Math.abs(F)>1.5*(Math.abs(C)+Math.abs(R))){const D=Math.min(Math.hypot(C,A),Math.hypot(R,F))<3,T=Math.abs(z.start.clientY-g.start.clientY)>.65*M;if(!D||!T||m.timeStamp-h<100)return}if(Math.abs(P-M)<2)return;f=!0}n(u*M/P)}}function p(m){if(m.touches.length||v(),l.length!==2)return;for(const F of Array.from(m.changedTouches)){const C=l.find(({start:R})=>R.identifier===F.identifier);C&&(C.last=F)}if(m.touches.length)return;const[z,g]=l;l=[];const d=z.last.clientX-z.start.clientX,k=z.last.clientY-z.start.clientY,S=g.last.clientX-g.start.clientX,M=g.last.clientY-g.start.clientY,P=Math.hypot(z.start.clientX-g.start.clientX,z.start.clientY-g.start.clientY);if(Math.hypot(d-S,k-M)<=Math.max(18,P*.2)&&k*M>0&&Math.min(Math.abs(k),Math.abs(M))>=54&&Math.abs(d)<Math.abs(k)*.58&&Math.abs(S)<Math.abs(M)*.58)f&&n(u),s(k<0?-1:1);else if(P>=2){const F=Math.hypot(z.last.clientX-g.last.clientX,z.last.clientY-g.last.clientY);F>=2&&(f||Math.abs(F-P)>3)&&n(u*P/F)}}function v(){y!==void 0&&(t.enableRotate=y,y=void 0)}function b(){l=[],v()}return e.addEventListener("wheel",c,{capture:!0,passive:!1}),e.addEventListener("touchstart",w,{passive:!0}),e.addEventListener("touchmove",x,{passive:!0}),e.addEventListener("touchend",p,{passive:!0}),e.addEventListener("touchcancel",b),()=>{v(),e.removeEventListener("wheel",c,!0),e.removeEventListener("touchstart",w),e.removeEventListener("touchmove",x),e.removeEventListener("touchend",p),e.removeEventListener("touchcancel",b)}}function Yg(e){const{container:t,framingArea:a,fallback:s,camera:o,motion:n,memory:r,reduced:i}=e;let c=e.zoomLayer??e.layer;const l=c,u=Eo[l],f=r.views[l],h=[...n.keys()].join("|"),y=[...n.values()].map(({target:G})=>G),w=()=>y.filter(G=>rc(G,c)),x=G=>y.find(xe=>xe.domain===G&&xe.key===f?.shipKey)??y.find(xe=>xe.domain===G),p=x("surface"),v=x("subsurface"),b=()=>c==="subsurface"&&v?v:p,m=Xt(new J(...u.camera),new J(...u.target)),z=r.last?.pose??f?.pose??m,g=new Cd(o,e.activeCanvas??s);g.enablePan=!1,g.enableDamping=!i,g.dampingFactor=.18,g.rotateSpeed=.65,g.zoomSpeed=2,g.touches.TWO=null,g.minPolarAngle=u.minPolarAngle,g.maxPolarAngle=u.maxPolarAngle,g.minDistance=.3,g.maxDistance=1e3;let d=f?.manual??!1,k=f?.zoom??Qa[l],S=null,M=l==="air",P="",A=!1;const F=o.near;let C=.032;function R(G,xe=.094){A=G;const Le=Lg(xe);C=Le.minimum,g.minDistance=G?C:.3;const Ne=G?Le.near:Math.min(F,Math.max(2e-4,g.getDistance()*.12));o.near!==Ne&&(o.near=Ne,o.updateProjectionMatrix())}let D=0,T=!1;const I=Xt(o.position,g.target),$=Xt(o.position,g.target);let E=null,q=0,Z=!1,W=null,B=!1,X=1,K=25,U=0,ne;const H=Xt(o.position,g.target);let oe=0,ce=0,L=-1,N=0;const Q=e.live?.current,le=Q&&t.closest(".live-match"),re=le?.querySelector(".live-header"),he=le?.querySelector(".live-center"),we=le?.querySelector(".live-orders");let Pe=0,fe=0;const pe=qi(),ie=Xt(o.position,g.target),de=Xt(o.position,g.target);let ve=0;const Ce=new J,je=new J,Ge=new J,Oe=new J;let rt=[];const ot=e.skyTarget,tt=ot?.aboveHorizon?y0(ot.azimuth,ot.altitude):null;let Ie;function Ue(){g.domElement===s&&(Ie=tt?s.querySelectorAll(".fallback-sun")[0]:void 0,rt=Array.from(s.querySelectorAll("[data-unit-id]"),G=>({element:G,unit:n.get(G.dataset.unitId)?.target})),B&&Me())}Ue();function Me(){o.updateMatrixWorld(),o.getWorldDirection(Ce),U=o.position.distanceTo(g.target);const G=Math.round(U*10)/10,xe={...Kd(Ce.x,Ce.y,Ce.z),distance:G};if(e.onTelemetry(xe),g.domElement===s){const Le=t.clientWidth*.5,Ne=t.clientHeight*.5,Re=Math.hypot(Ce.x,Ce.z),qe=50*(Pe+fe)/ce+50*Ce.y/(Re*Math.tan(be.degToRad(o.fov/2)));if(s.style.setProperty("--plot-horizon",`${be.clamp(qe,-100,100).toFixed(2)}%`),Ie&&tt){je.set(tt.x,tt.y,tt.z).transformDirection(o.matrixWorldInverse);const dt=-je.z;if(Ie.hidden=dt<.05,!Ie.hidden){const _t=Number(Ie.dataset.tangent)*(2*Ne)*o.projectionMatrix.elements[5]/dt;je.applyMatrix4(o.projectionMatrix),Ie.style.left=`${(1+je.x)*50}%`,Ie.style.top=`${(1-je.y)*50}%`,Ie.style.width=`${_t}px`}}me(Le,Ne)}return xe}function me(G,xe){for(const{element:Le,unit:Ne}of rt){if(!Ne)continue;const Re=Q&&Jf(Q.state,Ne,pe)?pe:Ne;Oe.fromArray(Re.position),je.copy(Oe).project(o),Ge.set(Math.cos(Re.heading),0,-Math.sin(Re.heading)).add(Oe).project(o);const qe=(Ge.x-je.x)*G,dt=-(Ge.y-je.y)*xe,_t=Math.atan2(dt,qe);Le.style.left=`${(je.x+1)*50}%`,Le.style.top=`${(1-je.y)*50}%`,Le.style.visibility=je.z>=-1&&je.z<=1?"":"hidden";const po=be.clamp(Math.hypot(qe,dt)/20,.25,5);Le.style.transform=`translate(-50%, -50%) rotate(${_t}rad) scale(${po*Re.visualScale})`}}function j(){B&&g.domElement===s&&me(oe/2,ce/2)}Q&&(Q.paintFallback=j);function O(G){const xe=Eo[c];if(g.minPolarAngle=Math.min(xe.minPolarAngle,G.offset.phi),c==="subsurface"&&!A&&G.target.y<-1.2){const qe=Math.acos(Math.min(1,(-1.2-G.target.y)/G.offset.radius));g.minPolarAngle=Math.max(g.minPolarAngle,qe)}if(g.maxPolarAngle=Math.max(c==="sky"?3.095:xe.maxPolarAngle,G.offset.phi),P.startsWith("inspect/seafloor/")&&(g.minPolarAngle=.12,g.maxPolarAngle=1.43),g.minDistance=Math.min(A?C:.3,G.offset.radius),!A){const qe=Math.min(F,Math.max(2e-4,G.offset.radius*.12));o.near!==qe&&(o.near=qe,o.updateProjectionMatrix())}U=G.offset.radius,g.target.copy(G.target);const{radius:Le,phi:Ne,theta:Re}=G.offset;o.position.setFromSphericalCoords(Le,be.clamp(Ne,g.minPolarAngle,g.maxPolarAngle),Re).add(g.target),o.lookAt(g.target)}function ee(){!q&&!i&&(q=Z?-1:requestAnimationFrame(se))}function se(G){if(q=0,(E||S)&&(W=null),E){E.time??=G-8;const xe=Math.min(1,(G-E.time)/120),Le=be.lerp(E.from,E.to,1-(1-xe)**3);xe===1&&(E=null),yt(Le),E&&ee()}else if(S){S.time??=G,ve=G;const xe=(G-S.time)/S.duration;m0(S.start,S.end,xe,ie),O(ie),Me(),xe<1?ee():(S=null,g.update())}else{const xe=W===null?.016666666666666666:(G-W)/1e3;if(W=G,xe<=0)return ee();g.dampingFactor=q0(.18,Math.min(.25,xe));const Le=g.update();g.dampingFactor=.18,Le?ee():W=null}}function Y(G,xe,Le){if(ne=void 0,E=null,xe&&!i){const Ne=Xt(o.position,g.target),Re=Le&&e.transferring?.()?th(Le,c):null,qe=Re?qg(Ne,G,c,Re.direction):Ne;Re&&O(qe);const dt=Re?1e3*Re.seconds+145:550;S={start:qe,end:G,time:null,duration:dt},ee()}else S=null,O(G),g.update(),Me(),e.onStillFrame()}function ae(G){const xe=n.get(G.key),Le=Rs(xe,e.elapsed(),i);return Ug(G,Le.position,Le.heading,X)}function ye(G){return be.smoothstep(Math.log(G/K),Math.log(.7),Math.log(2.7))}function te(G){const xe=e.skyTarget;if(!xe?.aboveHorizon){const{camera:Re,target:qe}=Eo[G];return Xt(new J(...Re),new J(...qe))}const Le=be.clamp(xe.altitude,G==="sky"?10:0,87),Ne=new Is(15,Math.PI/2+be.degToRad(Le),-be.degToRad(xe.azimuth));return{offset:Ne,target:new J(0,1.3-15*Math.cos(Ne.phi),0)}}function ge(){const G=c,xe=Eo[G],Le=Xt(new J(...xe.camera),new J(...xe.target));if(e.trials&&G==="sky")return te(G);if(e.live&&G==="surface"){const Re=ce/(2*Math.tan(be.degToRad(zn/2))),qe=Rg(Re,N,fe-Pe);return Xt(new J(0,12,21).setLength(qe),new J)}if(e.trials&&y[0]?.drill&&(G==="surface"||G==="subsurface"||G==="air")&&y.some(Re=>Re.domain===G))return zu(n,G,e.elapsed(),X,zn);if(e.trials&&G==="surface"&&p){const Re=ae(p);return Re.offset.phi=be.degToRad(X<.8?89.8:88.4),Re.target.y+=Math.min(.62,Re.offset.radius*.073),Re}if(e.trials&&G==="air"){const Re=y.find(qe=>qe.domain==="air");if(Re){const qe=ae(Re);return qe.offset.radius=Math.max(2.75,2.7/X),qe.offset.phi=1.47,qe.target.y+=.08,qe}}if(G==="air"){const Re=p?ae(p):Xt(new J(...Eo.surface.camera),new J(...Eo.surface.target)),qe=K*2.25,dt=ye(qe)-ye(K);return Re.target.y+=K*.09*dt,Re.offset.set(qe,Re.offset.phi-.66*dt,r.last?.layer==="surface"?r.last.pose.offset.theta:Re.offset.theta),ue(Re,!0)}const Ne=w().length;return G==="subsurface"&&Ne===1&&v?ae(v):G==="surface"&&Ne===1&&p?ae(p):ue(Le)}function ue(G,xe=!1){const Le=c,Ne=Eo[Le],Re=w();if(!Re.length)return G;const qe=new Ns;for(const mo of Re)qe.expandByPoint(Oe.fromArray(mo.position));const dt=xe?G.target:qe.getCenter(new J),_t=o.clone();_t.aspect=X;const po=xe?G.offset.radius:Ne.minDistance,ro=G.offset.clone(),eo=()=>(_t.position.setFromSpherical(ro).setLength(po).add(dt),Wg(_t,dt,n,e.elapsed(),Le));return ro.radius=eo(),Le==="subsurface"&&dt.y+ro.radius*Math.cos(ro.phi)>-1.25&&(ro.phi=Math.acos(be.clamp((-1.55-dt.y)/ro.radius,-1,1)),ro.radius=eo()),{target:dt,offset:ro}}function ke(){const G=t.clientWidth,xe=t.clientHeight;if(!G||!xe)return;const Le=a.offsetLeft,Ne=a.offsetWidth||G,Re=Math.max(re?re.offsetTop+re.offsetHeight:0,he?he.offsetTop+he.offsetHeight:0),qe=we?.offsetTop??xe;if(!(B&&G===oe&&xe===ce&&Le===L&&Ne===N&&Re===Pe&&qe===fe))if(Pe=Re,fe=qe,oe=G,ce=xe,L=Le,N=Ne,X=Ne/xe,K=p?ae(p).offset.radius:25,o.aspect=G/xe,Te(),B)!d&&w().length?Y(ge(),!1):(Me(),e.onStillFrame());else{B=!0,O(z);let dt=f?.pose??m;(Q||e.trials&&!(d&&f?.roster===h)||!d&&(!f||f.roster!==h))&&(dt=ge());const _t=r.last&&(r.last.layer!==l||r.last.pose!==dt);Y(dt,!Q&&!!_t,r.last?.layer)}}function ze(){W=null,e.onInterrupt?.(),T=!0,S=null,E=null,d=!0}function Te(){if(!oe||!ce)return;const G=1-be.smoothstep(k,2.7,Qa.sky),xe=(oe/2-L-N/2)*G,Le=(ce-Pe-fe)/2;xe!==0||Le!==0?o.setViewOffset(oe,ce,xe,Le,oe,ce):o.clearViewOffset(),o.updateProjectionMatrix()}function $e(G){c!==G&&(M=!1,P="",c=G,e.onZoomLayer(G))}function Qe(G){let xe=c;if(k>G)for(const Le of p0)xe===Le.lower&&k>=Le.outward&&(xe=Le.upper);else for(let Le=p0.length-1;Le>=0;Le--){const Ne=p0[Le];xe===Ne.upper&&k<=Ne.inward&&(xe=Ne.lower)}$e(xe)}function Be(G,xe){if(v&&c==="subsurface"){const To=ae(v);return To.offset.radius*=G/Qa.subsurface,To}const Le=K*G,Ne=ye(Le)-ye(K),Re=xe.offset.phi-.66*Ne,qe=be.smootherstep(Math.log(G),Math.log(2.25),Math.log(4.2)),dt=be.smootherstep(Math.log(G),Math.log(4.2),Math.log(6.2)),_t=v?0:1-be.smoothstep(G,.46,.82),po=xe.target.clone(),ro=be.lerp(be.lerp(be.lerp(Re,1.48,_t),1.91,qe),2.5,dt),eo=xe.target.y+K*.09*Ne+Le*Math.cos(Re);let mo=be.lerp(eo,K*.95+5+1.8*G,qe);return!v&&G<.82&&(mo=G<.62?be.lerp(-3.75,-.35,be.smoothstep(G,.39,.62)):be.lerp(-.35,eo,be.smoothstep(G,.62,.82))),po.y=mo-Le*Math.cos(ro),{target:po,offset:new Is(Le,ro,xe.offset.theta)}}function at(G,xe){if(G=be.clamp(G,h0,d0),Math.abs(k-G)<1e-7||xe<=0)return;if(A){const Wo=be.clamp(xe*G/k,C,Math.max(12,xe));o.position.sub(g.target).setLength(Wo).add(g.target),U=Wo,k=G;return}const Le=p?ae(p):Xt(new J(...Eo.surface.camera),new J(...Eo.surface.target));if(!ne){const Wo=Xt(o.position,g.target);Wo.offset.radius=xe,ne={pose:Wo,level:k,routePose:Be(k,Le)}}const Ne=ne,Re=Ne.routePose,qe=k;k=G,Qe(qe);const dt=Be(G,Le),_t=!!v&&c==="subsurface",po=-1.2,eo=v&&Re.target.y<po!==_t?0:_t?1:1-be.smootherstep(Math.abs(Math.log2(G/Ne.level)),0,1),mo=dt.offset.radius*(Ne.pose.offset.radius/Re.offset.radius)**eo,To=be.clamp(dt.offset.phi+(Ne.pose.offset.phi-Re.offset.phi)*eo,.08,3.06),yo=Ne.pose.target.y+Ne.pose.offset.radius*Math.cos(Ne.pose.offset.phi)-(Re.target.y+Re.offset.radius*Math.cos(Re.offset.phi));if(H.offset.set(mo,To,Ne.pose.offset.theta),H.target.copy(dt.target),H.target.x+=(Ne.pose.target.x-Re.target.x)*eo,H.target.z+=(Ne.pose.target.z-Re.target.z)*eo,_t){H.target.y+=(Ne.pose.target.y-Re.target.y)*eo;const Wo=Math.acos(be.clamp((po-H.target.y)/mo,-1,1));H.offset.phi=Math.max(To,Wo)}else H.target.y+=dt.offset.radius*Math.cos(dt.offset.phi)+yo*eo-mo*Math.cos(To);Te(),O(H)}function yt(G){at(G,g.getDistance()),g.update(),Me(),e.onStillFrame()}function no(G){ze(),yt(G)}function Co(G){const xe=k,Le=E?.to??xe,Ne=be.clamp(Le*.95**(-.02*G),h0,d0);ze(),E={from:xe,to:Ne,time:null},ee()}function ra(){const G=g.getDistance();if(!A&&c==="sky"&&o.position.y<1.3&&(g.target.y+=1.3-o.position.y,o.position.y=1.3),!S&&U>0)if(Math.abs(G-U)>1e-5){const xe=be.clamp(k*G/U,h0,d0);if(Math.abs(xe-k)>1e-7)at(xe,U);else{const Le=Xt(o.position,g.target);Le.offset.radius=U,O(Le)}}else ne&&(Math.abs(g.getPolarAngle()-H.offset.phi)>1e-4||Math.abs(g.getAzimuthalAngle()-H.offset.theta)>1e-4)&&(ne=void 0);Me(),e.onStillFrame(),ee()}function Do(){const G=b();if(!G||!B)return;if(e.trials&&G.drill&&(c==="surface"||c==="air"||c==="subsurface")){d=!1,k=Qa[c],Te(),Y(zu(n,c,e.elapsed(),X,zn),!0),e.onKey("Framed all five performers.");return}d=!0;const xe=G.domain==="subsurface"?"subsurface":"surface";k=Qa[xe],$e(xe),Te(),Y(ae(G),!0),e.onKey(`Focused on ${G.type.replaceAll("-"," ")}.`)}let Nt=null,io=null;function ho(){Nt=null,io=null}function Fo(G){const xe=G.target;if(!b()||!G.isPrimary||G.button!==0||!(xe instanceof Element)||!g.domElement?.contains(xe)||xe.closest(".wildlife-creature")){ho();return}Nt=G}function $a(G){Nt?.pointerId===G.pointerId&&Math.hypot(G.clientX-Nt.clientX,G.clientY-Nt.clientY)>7&&ho()}function Wa(G){if(!Nt||Nt.pointerId!==G.pointerId)return;const xe=Math.hypot(G.clientX-Nt.clientX,G.clientY-Nt.clientY);if(G.defaultPrevented||G.timeStamp-Nt.timeStamp>400||xe>7){ho();return}Nt=null,!A&&io&&io.pointerType===G.pointerType&&G.timeStamp-io.timeStamp<=350&&Math.hypot(io.clientX-G.clientX,io.clientY-G.clientY)<=22?(io=null,Do()):io=G}function st(G){if(G.target!==t||G.ctrlKey||G.altKey||G.metaKey)return;if(A&&(G.key==="Escape"||G.key.toLowerCase()==="f")){G.preventDefault(),G.stopPropagation(),e.leaveSubject?.();return}if(b()&&G.key.toLowerCase()==="f"){G.preventDefault(),G.repeat||Do();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","_"].includes(G.key))return;G.preventDefault(),ze();const xe=Xt(o.position,g.target),Le=xe.offset,Ne=G.key==="+"||G.key==="=",Re=G.key==="-"||G.key==="_";Ne||Re?yt(k*(Ne?1/1.13:1.13)):(G.key==="ArrowLeft"&&(Le.theta-=.12),G.key==="ArrowRight"&&(Le.theta+=.12),G.key==="ArrowUp"&&(Le.phi-=.08),G.key==="ArrowDown"&&(Le.phi+=.08),Le.phi=be.clamp(Le.phi,g.minPolarAngle,g.maxPolarAngle),Le.radius=be.clamp(Le.radius,g.minDistance,g.maxDistance),Y(xe,!1));const qe=Me();e.onKey(`View ${qe.heading} degrees ${qe.direction}, elevation ${qe.elevation} degrees, range ${qe.distance.toFixed(1)}.`)}g.addEventListener("start",ze),g.addEventListener("change",ra),t.addEventListener("keydown",st),t.addEventListener("pointerdown",Fo),t.addEventListener("pointermove",$a),t.addEventListener("pointerup",Wa),t.addEventListener("pointercancel",ho);const ft=Vg(t,g,r,e.onLayerStep,()=>k,no,i?void 0:Co);function Pt(){if(!B)return;const G=Xt(o.position,g.target);A||(r.views[c]={pose:S?.end??G,zoom:k,roster:h,manual:d,shipKey:b()?.key}),r.last={layer:c,pose:G}}ke();const Ve=new ResizeObserver(ke);Ve.observe(t),Ve.observe(a);for(const G of[re,he,we])G&&Ve.observe(G);return{connect(G){g.domElement!==G&&(g.disconnect(),g.connect(G),G===s?Ue():Me())},focus:Do,get automaticFlight(){return M},openingSightline(){const{target:G,offset:xe}=ge();return{eye:new J().setFromSpherical(xe).add(G),target:G}},switchAboveWater(G){if(!B||!ya(G)||!ya(c))return!1;Pt();const xe=r.views[G];return c=G,M=G==="air",P="",R(!1),d=!!(xe?.manual&&xe.roster===h),k=d&&xe?xe.zoom:Qa[G],Te(),Y(d&&xe?xe.pose:ge(),!0),!0},trackAircraft(){M=!0},reframe(){P=""},recenter(){P="",R(!1),M=c==="air",d=!1,k=Qa[c],Te(),Y(ge(),!0)},follow(G,xe,Le,Ne,Re,qe){if(B){if(G!==P&&(P=G,R(G.startsWith("inspect/"),Le),A&&(k=1),T=!1,I.target.copy(g.target),I.offset.setFromVector3(o.position.clone().sub(g.target)),D=qe,S=null,E=null,ne=void 0),T){S||(o.position.sub(g.target).add(xe),g.target.copy(xe));return}$.target.copy(xe),$.offset.set(Le/Math.min(1,Math.max(.34,X)),Ne,Re),m0(I,$,i?1:(qe-D)/.72,ie),O(ie),Me()}},findBody(){Y(te(c),!0)},findAurora(){Y(Xt(new J(...Eo.sky.camera),new J(...Eo.sky.target)),!0)},track(G,xe,Le=1.32){if(!(!B||S&&!xe))if(P&&(P="",R(!1),k=1),xe){S=null;const Ne=G.clone();O({target:Ne,offset:new Is(xe/Math.min(1,Math.max(.34,X)),Le,.82)}),Me()}else o.position.sub(g.target).add(G),g.target.copy(G)},refreshFallback:Ue,get orbitRadius(){return g.getDistance()},useRenderClock(G){Z!==G&&(Z=G,W=null,q&&(q>0&&cancelAnimationFrame(q),q=0,ee()))},forecastSky(G,xe){return!S||S.time===null?!1:(m0(S.start,S.end,(ve-S.time+xe*1e3)/S.duration,de),G.position.setFromSpherical(de.offset).add(de.target),G.lookAt(de.target),!0)},beforeDisplayFrame(G){q===-1&&se(G)},dispose(){Pt(),q>0&&cancelAnimationFrame(q),q=0,Ve.disconnect(),Q?.paintFallback===j&&delete Q.paintFallback,ft(),t.removeEventListener("keydown",st),t.removeEventListener("pointerdown",Fo),t.removeEventListener("pointermove",$a),t.removeEventListener("pointerup",Wa),t.removeEventListener("pointercancel",ho),g.removeEventListener("change",ra),g.removeEventListener("start",ze),g.dispose(),s.style.removeProperty("--plot-horizon")}}}function g0({phaseAngle:e,southernHemisphere:t,size:a}){const s=`moon-lit-${Ae.useId().replaceAll(":","")}`,o=sd(e,t),n=(e%360+360)%360,r=n>0&&n<180;return V.jsxs("svg",{className:`${a==="detail"?"phase-swatch":"low-poly-swatch"} moon-phase-swatch ${r?"waxing":"waning"}`,viewBox:"-1.08 -1.08 2.16 2.16","aria-hidden":"true",focusable:"false","data-dark-side":"transparent",children:[V.jsx("defs",{children:V.jsx("clipPath",{id:s,children:V.jsx("path",{d:o})})}),V.jsxs("g",{clipPath:`url(#${s})`,children:[V.jsx("rect",{x:"-1.08",y:"-1.08",width:"2.16",height:"2.16",className:"moon-phase-base"}),V.jsx("path",{d:"M-1.05 -.2 L-.08 -1.08 L.12 .08 L-.72 .62 Z",className:"moon-phase-facet cool"}),V.jsx("path",{d:"M-.08 -1.08 L1.08 -.46 L.12 .08 Z",className:"moon-phase-facet bright"}),V.jsx("path",{d:"M.12 .08 L1.08 -.46 L.8 1.08 L-.18 .76 Z",className:"moon-phase-facet pearl"})]})]})}function Gg({celestial:e,bodyKind:t,time:a,scenarioDate:s,viewHeading:o,currentPhaseContentActive:n,opticalAppearance:r,open:i,onOpenChange:c}){const l=e[t],u=t==="moon"?"Moon":"Sun",f=(l.azimuth-o+540)%360-180,h=Math.round(Math.abs(f)),y=h<=3?"ON CURRENT BEARING":`TURN ${f>0?"RIGHT":"LEFT"} ${h}°`,w=e.clock??(a==="dawn"?"06:00":a==="day"?"13:00":a==="dusk"?"18:00":"23:00"),x=`${Math.abs(e.observer.latitude)}°${e.observer.latitude<0?"S":"N"}, ${Math.abs(e.observer.longitude)}°${e.observer.longitude<0?"W":"E"}`,p=t==="moon"?`; ${Math.round(e.moon.illumination*100)} percent illuminated`:"",v=`${u} altitude ${Math.round(l.altitude)} degrees; azimuth ${Math.round(l.azimuth)} degrees ${xl(l.azimuth)}; ${l.aboveHorizon?"above":"below"} the horizon${p}. ${r}. ${s} at ${w} local time. Observer ${x}.${l.aboveHorizon?"":` ${y}.`}`;return V.jsxs(V.Fragment,{children:[V.jsx("span",{id:"sky-model-note",className:"visually-hidden",children:v}),V.jsxs("div",{id:"plot-celestial",className:"sky-readout","data-expanded":i?"true":"false","data-current-phase":n?"true":"false",role:"group","aria-label":`${u} position recap`,children:[V.jsxs("button",{className:"sky-readout-toggle",type:"button","aria-expanded":i,"aria-controls":i?"sky-readout-details":void 0,"aria-label":`${i?"Close":"Show"} ${u} position recap`,onClick:()=>c(!i),children:[t==="moon"?V.jsx(g0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"compact"}):V.jsx("i",{className:"low-poly-swatch sun","aria-hidden":"true"}),V.jsxs("span",{className:"sky-readout-label-long",children:[u.toUpperCase()," ",l.aboveHorizon?"POSITION":"BELOW"]}),V.jsx("span",{className:"sky-readout-label-short",children:"SKY DATA"}),V.jsx("b",{"aria-hidden":"true",children:i?"−":"+"})]}),i&&V.jsxs("div",{id:"sky-readout-details",className:"sky-readout-details",children:[V.jsxs("div",{className:"sky-mini","aria-hidden":"true",children:[V.jsx("span",{children:"N"}),V.jsx("span",{children:"E"}),V.jsx("span",{children:"S"}),V.jsx("span",{children:"W"}),V.jsx("span",{children:"N"}),V.jsx("i",{}),V.jsx("b",{className:`${l.aboveHorizon?"":"below"}${e.observer.latitude<0?" southern":""}`,style:{left:`${l.azimuth/360*100}%`,bottom:`${Math.max(3,Math.min(91,l.altitude/90*88+3))}%`},children:t==="moon"?V.jsx(g0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"compact"}):V.jsx("i",{className:"low-poly-swatch sun"})})]}),t==="moon"&&V.jsx(g0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"detail"}),V.jsxs("div",{className:"sky-readout-copy",children:[V.jsx("strong",{children:t==="moon"?e.moon.phaseName:u}),V.jsxs("span",{children:[u," altitude ",Math.round(l.altitude),"° · azimuth ",Math.round(l.azimuth),"° ",xl(l.azimuth)," · ",l.aboveHorizon?"above":"below"," horizon",t==="moon"?` · ${Math.round(e.moon.illumination*100)}% lit`:""]}),V.jsx("span",{children:r}),!l.aboveHorizon&&V.jsxs("span",{className:"sky-direction",children:[V.jsx("b",{"aria-hidden":"true",style:{transform:`rotate(${f}deg)`},children:"↑"}),y]}),V.jsxs("small",{children:[s," · ",w," local time · observer ",x]})]})]})]})]})}const Hg=`
  varying vec2 frameUV;
  void main(){
    frameUV = position.xy * .5 + .5;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,oh=`
  varying vec2 frameUV;
  uniform sampler2D zMap;
  uniform vec2 lens;
  // Perspective depth varies linearly in reciprocal distance. The two
  // coefficients turn it directly into signed defocus in focus-band units.
  float defocus(vec2 p) {
    return lens.x + texture2D(zMap, p).x * lens.y;
  }
`,Xg=oh+`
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
`,Kg=oh+`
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
`;class Zg{constructor(t){this.renderer=t;const a=t.getContext(),s=Math.min(4,t.capabilities.maxSamples),n=a.getInternalformatParameter(a.RENDERBUFFER,a.SRGB8_ALPHA8,a.SAMPLES)?.includes(s)?Z0:ef;this.frame=new js(1,1,{colorSpace:n,samples:s,depthTexture:new M0(1,1,tf)}),this.horizontal=new js(1,1,{colorSpace:n,depthBuffer:!1}),this.vertical=new js(1,1,{colorSpace:n,depthBuffer:!1}),this.passes=[this.frame,this.horizontal,this.vertical];const r={vertexShader:Hg,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:k0},i={lens:{value:this.lens},zMap:{value:this.frame.depthTexture}};this.blur=new gt({...r,fragmentShader:Xg,uniforms:{...i,source:{value:this.frame.texture},strideUV:{value:this.stride},secondPass:{value:!1}}}),this.composite=new gt({...r,fragmentShader:Kg,uniforms:{...i,strength:{value:1},sharp:{value:this.frame.texture},diffuseLight:{value:this.vertical.texture}}});const c=new pt;c.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new We(c,this.blur),this.quad.frustumCulled=!1,this.screen.add(this.quad)}renderer;frame;horizontal;vertical;passes;size=new Dt;lens=new Dt;stride=new Dt;blur;composite;screen=new Ra;camera=new Hi;quad;failed=!1;render(t,a,s,o){const n=this.renderer,{x:r,y:i}=n.getDrawingBufferSize(this.size);if(this.failed||n.getRenderTarget()||!(r&&i&&s>a.near&&o>0)){n.render(t,a);return}const c=this.frame.width!==r||this.frame.height!==i;this.frame.setSize(r,i),this.horizontal.setSize(Math.ceil(r/2),Math.ceil(i/2)),this.vertical.setSize(this.horizontal.width,this.horizontal.height);const l=s/o;this.composite.uniforms.strength.value=1-be.smoothstep(l,12,21.5),this.lens.set(l*(1-s/a.near),l*s*(1/a.near-1/a.far));const u=be.clamp(Math.min(r,i)*.00265,1.25,3.35),f=n.autoClear,h=n.getContext();try{n.autoClear=!0;for(const y of this.passes){if(n.setRenderTarget(y),c&&h.checkFramebufferStatus(h.FRAMEBUFFER)!==h.FRAMEBUFFER_COMPLETE){this.failed=!0;break}if(y===this.frame)n.render(t,a);else{const w=y===this.vertical;this.stride.set(w?0:u/r,w?u/i:0),this.blur.uniforms.secondPass.value=w,this.blur.uniforms.source.value=w?this.horizontal.texture:this.frame.texture,this.quad.material=this.blur,n.render(this.screen,this.camera)}}}finally{n.setRenderTarget(null),n.autoClear=f}this.failed?n.render(t,a):(this.quad.material=this.composite,n.render(this.screen,this.camera))}dispose(){this.frame.dispose(),this.horizontal.dispose(),this.vertical.dispose(),this.quad.geometry.dispose(),this.blur.dispose(),this.composite.dispose()}}const Qg=`
  varying vec2 vUv;
  void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,ah=`
  float viewDepth(float d, vec2 nearFar) {
    return nearFar.x * nearFar.y / (nearFar.y - d * (nearFar.y - nearFar.x));
  }
  bool blocked(float source, float destination, vec2 nearFar) {
    float z = viewDepth(source, nearFar);
    return z > viewDepth(destination, nearFar) + max(0.0001, z * 0.00001);
  }
`,Jg=`
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  flat varying vec3 vTile;
  uniform vec2 uNearFar;
  ${ah}
`,e3=`
  #ifdef USE_FOG
    #ifdef FOG_EXP2
      float transmission = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
    #else
      float transmission = 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
    #endif
    gl_FragColor.rgb *= transmission;
  #endif
`,t3=`
  vec2 fullUv = (vTile.xy + gl_FragCoord.xy) / uFullSize;
  if (any(lessThan(fullUv, vec2(0.0))) || any(greaterThan(fullUv, vec2(1.0)))) discard;
  if (blocked(gl_FragCoord.z, texture2D(uSceneDepth, fullUv).r, uNearFar)) discard;
  // RGB with zero coverage is zero BEFORE convolution. Preserve native hues.
  gl_FragColor.a *= vTile.z;
  gl_FragColor.rgb *= gl_FragColor.a;
`,pn=128,sh=`
  flat varying vec4 uSourceBounds;
  flat varying vec4 uSlopes;
  flat varying vec2 uCaptureRect;
  flat varying float uReference;
  flat varying vec3 uRadius, uMip, uUnit, uWide;
  flat varying float uGain;
  flat varying float uSourceNear;
  flat varying vec4 uClamp;
`,Bi=na.flatMap((e,t)=>t===0||e.y!==na[t-1].y?[t]:[]),V0=Math.max(...na.map(e=>Math.max(Math.abs(e.x),Math.abs(e.y)))),Lt=Bi.length,La=1/(na[Bi[1]].y-na[0].y),os=-na[0].y*La,o3=`
  attribute vec4 tileBounds;
  attribute vec4 tileData;
  attribute vec4 tileSlopes;
  attribute vec3 tileLight;
  uniform vec2 uSourceSize;
  uniform vec3 uSigmaRatios;
  uniform vec2 uFullSize;
  ${sh}
  void main() {
    uSourceBounds = tileBounds;
    uSlopes=tileSlopes;
    uCaptureRect = tileData.xy;
    // The three radii, sparse levels, and valid texture rectangle
    // belong to the emitter. Their values are constant over this tile.
    uReference = tileLight.x;
    uRadius = uReference * uSigmaRatios;
    uUnit = ${La}. / max(uRadius,vec3(.001));
    uMip = max(ceil(log2((${2*V0}.*uRadius+1.02)/5.)),vec3(0.));
    // Spend extra occupancy reads only if they halve the cell size.
    // Nine cell widths plus both partial ends fit in five pairs.
    vec3 fine = max(ceil(log2((${2*V0}.*uRadius+1.02)/9.)),vec3(0.));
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
`,is=4;function a3(e){let t="",a=`
      vec4 xx=clamp(centerUv.x+uTapX[k]*sigma.x,uvMin.x,uvMax.x);
      float yy=clamp(centerUv.y+uTapY[k]*sigma.y,uvMin.y,uvMax.y);
      vec4 ww=uTapW[k]*uWeights[scaleIndex];`;for(let s=0;s<is;s++)a+=`
      vec2 uv${s}=vec2(xx[${s}],yy);
      vec4 src${s}=textureLod(uEmission,uv${s},0.);`,e&&(a+=`
      float z${s}=textureLod(uSourceDepth,uv${s},0.).r;`),t+=`
      {
        bool lit=src${s}.a>0. ${e?`&& !blocked(z${s},destinationDepth,uNearFar)`:""};
        spread+=lit?src${s}.rgb*ww[${s}]:vec3(0.);
      }`;return a+t}const Ni=[],rs=[];Bi.forEach((e,t)=>{Ni.push(rs.length/is);const s=(Bi[t+1]??na.length)-e,o=Math.ceil(s/is);for(let n=0;n<o;n++){const r=e+Math.round(s*n/o),i=e+Math.round(s*(n+1)/o);for(let c=r;c<r+is;c++)rs.push(c<i?na[c]:{...na[i-1],weight:0})}});const nh=rs.length,Es=nh/is,Au=Ni.map(e=>(1<<e)-1).concat(2**Es-1);function Pu(e){return`
      // Walk only groups that survive all support tests. Isolating the
      // lowest bit produces an exact power of two. The float exponent
      // gives its index in GLSL ES 3.00 without a search or logarithm.
      for(int hits=columns;hits!=0;hits&=hits-1){
        int k=(floatBitsToInt(float(hits & -hits))>>23)-127;
        ${a3(e)}
      }`}const Oi=Math.max(...na.map(e=>(Math.abs(e.x)+Math.abs(e.y))*La)),Io=2*Oi+1;function Da(e,t){const a=e===0?Lt:Io,s=e===0?os:Oi;return Array.from({length:a+1},(o,n)=>{let r=0;for(let i=0;i<nh;i++){const c=rs[i],l=(c.x+e*c.y)*La+s;(t?l>=n:l<n)&&(r|=1<<Math.floor(i/is))}return r})}const s3=Float32Array.from(rs,e=>e.x),n3=Float32Array.from({length:Es},(e,t)=>rs[t*is].y),i3=Float32Array.from(rs,e=>e.weight);function Cu(e){const t=Array.from({length:e},(i,c)=>c),a=i=>i===0?"a":"a+"+2*i+".*stepUv",s=t.map(i=>t.map(c=>`textureLod(uEmission,vec2((${a(c)}).x,(${a(i)}).y),level).a`)),o=e-1;function n(i,c,l,u){return t.map(f=>{const h=f>0?`${c}[lower${u}[${f-1}]]`:"",y=f<o?`${l}[upper${u}[${f}]]`:"";return`int ${i}${f}=${[h,y].filter(Boolean).join("&")};`}).join(`
    `)}const r=t.slice(0,-1).map(i=>2*i+".").join(",");return`
    vec${o} offsets=vec${o}(${r})*cell;
    vec${o} xs=seam.x+offsets,ys=seam.y+offsets;
    ivec${o} lowerX=ivec${o}(clamp(ceil((xs-.51)*unit)+${os}.,0.,${Lt}.));
    ivec${o} upperX=ivec${o}(clamp(floor((xs+.51)*unit)+${os+1}.,0.,${Lt}.));
    ivec${o} lowerY=ivec${o}(clamp(ceil((ys-.51)*unit)+${os}.,0.,${Lt}.));
    ivec${o} upperY=ivec${o}(clamp(floor((ys+.51)*unit)+${os+1}.,0.,${Lt}.));
    ${n("x","left","right","X")}
    ${n("y","above","below","Y")}
    groups=${s.map((i,c)=>`(y${c} & (${i.map((l,u)=>`(x${u} & -int(${l}>0.))`).join("|")}))`).join(`
           |`)};
  `}const r3=`
  precision highp float;
  uniform sampler2D uEmission;
  uniform sampler2D uSourceDepth;
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  uniform vec2 uSourceSize;
  uniform vec2 uNearFar;
  ${sh}
  uniform vec3 uSigmaRatios;
  uniform vec3 uWeights;
  uniform vec4 uTapX[${Es}];
  uniform float uTapY[${Es}];
  uniform vec4 uTapW[${Es}];
  ${ah}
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
    const int left[${Lt+1}] = int[${Lt+1}](${Da(0,!0).join(",")});
    const int right[${Lt+1}] = int[${Lt+1}](${Da(0,!1).join(",")});
    // Horizontal groups cannot cross a row boundary. The sentinels
    // at either end handle cuts outside the disk.
    const int below[${Lt+1}] = int[${Lt+1}](${Au.join(",")});
    const int above[${Lt+1}] = int[${Lt+1}](${Ni.map(e=>-1<<e).concat(0).join(",")});
    vec2 seam=corner+cell-(gl_FragCoord.xy-uCaptureRect);
    if(wide>0.) {
      ${Cu(5)}
    } else {
      ${Cu(3)}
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
      float reach = ${V0.toFixed(1)} * radius;
      int groups;
      if (max(boundsDistance.x, boundsDistance.y) > reach + 0.5 || emptyFootprint(reach,uMip[scaleIndex],uUnit[scaleIndex],uWide[scaleIndex],groups)) continue;
      vec2 sigma = radius / uSourceSize;
      // Reject whole rows that cannot hit this subject, before reading
      // any of their color/depth texels. The extra half pixel covers
      // coordinate rounding, even on large or off-axis viewports.
      // The tiny lower bound keeps float-to-int conversion well-defined
      // for subpixel subjects. Keep boundary groups intact so the
      // remaining additions occur in the original order.
      const int firstGroup[${Lt+1}] = int[${Lt+1}](${Ni.join(",")},${Es});
      float rowRadius = max(radius, 0.001);
      const int fromLeft[${Lt+1}] = int[${Lt+1}](${Da(0,!0).join(",")});
      const int fromRight[${Lt+1}] = int[${Lt+1}](${Da(0,!1).join(",")});
      vec2 low = (uSourceBounds.xy - gl_FragCoord.xy - 0.5) * ${La.toFixed(1)} / rowRadius;
      vec2 high = (uSourceBounds.zw - gl_FragCoord.xy + 0.5) * ${La.toFixed(1)} / rowRadius;
      ivec2 first = ivec2(clamp(ceil(low) + ${os.toFixed(1)}, 0., ${Lt.toFixed(1)}));
      ivec2 last = ivec2(clamp(floor(high) + ${(os+1).toFixed(1)}, 0., ${Lt.toFixed(1)}));
      int columns = groups & fromLeft[first.x] & fromRight[last.x];
      // A half-pixel of rounding on each axis gives a one-pixel guard
      // on the diagonals. Reject a group only if all four taps miss.
      const int riseLo[${Io+1}] = int[${Io+1}](${Da(1,!0).join(",")});
      const int riseHi[${Io+1}] = int[${Io+1}](${Da(1,!1).join(",")});
      const int fallLo[${Io+1}] = int[${Io+1}](${Da(-1,!0).join(",")});
      const int fallHi[${Io+1}] = int[${Io+1}](${Da(-1,!1).join(",")});
      vec2 lo=(uSlopes.xy-diag-1.)*${La}./rowRadius;
      vec2 hi=(uSlopes.zw-diag+1.)*${La}./rowRadius;
      ivec2 beginD=ivec2(clamp(ceil(lo)+${Oi}.,0.,${Io}.));
      ivec2 endD=ivec2(clamp(floor(hi)+${Oi+1}.,0.,${Io}.));
      columns &= riseLo[beginD.x] & riseHi[endD.x] & fallLo[beginD.y] & fallHi[endD.y];
      const int belowRow[${Lt+1}] = int[${Lt+1}](${Au.join(",")});
      columns &= (-1 << firstGroup[first.y]) & belowRow[last.y];
      // Clear destination depth always passes the occlusion test. Branch
      // once per band so these pixels never issue any source-depth reads.
      // A far object even one depth unit away from clear uses the full path.
      if(destinationDepth>=1.) {
        ${Pu(!1)}
      } else {
        ${Pu(!0)}
      }
    }
    gl_FragColor = vec4(spread * uGain, coverage);
  }
`,c3=`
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
`;function Du(e,t,a){const s=Math.ceil(a/4);return t>=e&&t<=a&&t-e<s*1.5?t:Math.min(a,Math.ceil(e/s)*s)}function zi(e,t,a=Dd,s=!1){const o=new js(1,1,{type:a,format:H0,minFilter:wa,magFilter:wa,depthBuffer:e,stencilBuffer:s,samples:t});return o.texture.colorSpace=ef,o.texture.generateMipmaps=!1,e&&(o.depthTexture=s?new M0(1,1,jd,void 0,void 0,void 0,void 0,void 0,void 0,Id):new M0(1,1,tf),o.depthTexture.minFilter=Al,o.depthTexture.magFilter=Al),o}class l3{constructor(t,a){this.renderer=t,this.supported=t.extensions.has("EXT_color_buffer_float")&&t.getContext().getContextAttributes()?.alpha===!0;const s=Math.min(4,t.capabilities.maxSamples),o=t.getContext().getContextAttributes()?.stencil===!0;this.base=zi(!0,s,_d,o),this.emission=zi(!0,s),this.accumulation=zi(!1,0),this.displayBase.colorSpace=zl,this.triangle=new pt,this.triangle.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3)),this.glowMaterial=new gt({vertexShader:o3,fragmentShader:r3,uniforms:{uEmission:{value:this.emission.texture},uSourceDepth:{value:this.emission.depthTexture},uSceneDepth:{value:this.base.depthTexture},uFullSize:{value:this.fullSize},uSourceSize:{value:this.sourceSize},uNearFar:{value:this.nearFar},uSigmaRatios:{value:new J().fromArray(Bt.sigmaRatios)},uWeights:{value:new J().fromArray(Bt.weights)},uTapX:{value:s3},uTapY:{value:n3},uTapW:{value:i3}},depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1,blending:X0,blendSrc:Fs,blendDst:Fs,blendEquation:Td,blendSrcAlpha:Fs,blendDstAlpha:Fs,blendEquationAlpha:Fd}),this.compositeMaterial=new gt({vertexShader:Qg,fragmentShader:c3,uniforms:{uBase:{value:this.displayBase},uGlow:{value:this.accumulation.texture},uBaseOrigin:{value:this.copyOrigin},uFullSize:{value:this.fullSize},uKnee:{value:Bt.luminanceKnee},uCeiling:{value:Bt.luminanceCeiling}},depthTest:!1,depthWrite:!1,blending:k0,toneMapped:!1}),this.quads.setAttribute("position",new Ke([0,0,0,1,0,0,1,1,0,0,1,0],3)),this.quads.setIndex([0,1,2,0,2,3]),this.quads.setAttribute("tileBounds",this.bounds.setUsage(nt)),this.quads.setAttribute("tileData",this.tileData.setUsage(nt)),this.quads.setAttribute("tileLight",this.light.setUsage(nt)),this.quads.setAttribute("tileSlopes",this.slopes.setUsage(nt));const n=new We(this.quads,this.glowMaterial);n.frustumCulled=!1,this.pageScene.add(n),this.screenMesh=new We(this.triangle,this.compositeMaterial),this.screenMesh.frustumCulled=!1,this.screenScene.add(this.screenMesh),this.captureScene.matrixWorldAutoUpdate=!1,this.pageScene.matrixWorldAutoUpdate=!1,this.screenScene.matrixWorldAutoUpdate=!1,this.subjects=[],this.setSubjects(a)}renderer;status="off";renderedSubjects=0;skippedForBudget=0;subjects;captureMaterials=[];captureMaterialCount=0;base;emission;accumulation;displayBase=new b0(1,1);triangle;screenScene=new Ra;screenCamera=new Hi;captureScene=new Ra;batches=[];pageScene=new Ra;quads=new qu;bounds=new vo(new Float32Array(pn*4),4);tileData=new vo(new Float32Array(pn*4),4);light=new vo(new Float32Array(pn*3),3);slopes=new vo(new Float32Array(pn*4),4);streams=[this.bounds,this.tileData,this.light,this.slopes];ranges=new WeakMap;upload(t,a){if(t.clearUpdateRanges(),a<t.count){let s=this.ranges.get(t);s||(s={start:0,count:0},this.ranges.set(t,s)),s.count=a*t.itemSize,t.updateRanges.push(s)}t.needsUpdate=!0}screenMesh;glowMaterial;compositeMaterial;supported;fullSize=new Dt;sourceSize=new Dt(1,1);nearFar=new Dt;captureRect=new Et;point=new J;partProjection=new bt;center=new J;worldScale=new J;referenceSize=new J;worldBox=new Ns;scratchBox=new Ns;previousViewport=new Et;previousScissor=new Et;previousClearColor=new Ee;copyOrigin=new Dt;screenArea=new Et;displayCut=new Et;hull=xf();referencePoints=Array.from({length:8},()=>new Dt);disposed=!1;depths=[Y0,Us,Ot].map(t=>new Vi({side:t,colorWrite:!1}));hidden=new zt({visible:!1});depthSwaps=[];depthScene=null;prepareDepth(t){this.depthScene!==t&&(this.depthScene=t,this.depthSwaps.length=0,t.traverse(a=>{if(!(a instanceof We||a instanceof Ia||a instanceof Ju))return;const s=a.material;if(!(Array.isArray(s)||!a.layers.mask)){if(!s.depthWrite||!s.depthTest)this.depthSwaps.push({mesh:a,original:s,depth:this.hidden});else if(a instanceof We&&s.visible&&!s.alphaTest&&!s.alphaHash&&!s.polygonOffset&&(s instanceof zt||s instanceof ia)&&!("displacementMap"in s&&s.displacementMap)){const o=a.name==="low-poly-water",n=o?a.customDepthMaterial:np(s);(n||o||s.onBeforeCompile===Rd.prototype.onBeforeCompile)&&this.depthSwaps.push({mesh:a,original:s,depth:n??this.depths[s.side]})}}}));for(const{mesh:a,depth:s,original:o}of this.depthSwaps)a.material=o.visible?s:this.hidden}displayCopyVerified=!1;displayCopyFailed=!1;displayResolve="untried";sourceTargets=[];pendingSources=[];sourceTargetPixels=0;sourceUseSerial=0;setSubjects(t){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");this.clearSubjects();const a=new Map,s=new Set;for(const o of new Set(t)){const n=o.userData.dreamEmission;if(!n?.profile.enabled)continue;const r={root:o,runtime:n,parts:[],captureRect:new Et,sourceBounds:new Et,slopes:new Et,nearestDepth:0,reference:0,maskLimit:-1};this.subjects.push(r);for(const i of n.parts){const c=i.material;if(c.map||c.alphaMap||c.alphaTest)continue;const l=[i.mesh.geometry.id,c.side,+c.vertexColors,+c.fog].join("/"),u=a.get(l);u?(u.length===1&&s.add(u[0].source),s.add(i),u.push({subject:r,source:i})):a.set(l,[{subject:r,source:i}])}}for(const o of this.subjects)for(const n of o.runtime.parts){if(s.has(n))continue;o.scene||(o.scene=new Ra,o.scene.visible=!1,this.captureScene.add(o.scene));const{material:r,tile:i}=this.acquireCaptureMaterial(n),c=new We(n.mesh.geometry,r);c.matrixAutoUpdate=!1,c.frustumCulled=!1,o.scene.add(c),o.parts.push({source:n,visible:!1,proxy:c,material:r,tile:i})}for(const o of a.values()){if(o.length<2)continue;const n=o[0].source,{material:r}=this.acquireCaptureMaterial(n),i=new Yt(n.mesh.geometry,r,o.length);r.color.setRGB(1,1,1),r.opacity=1,i.instanceColor=new vo(new Float32Array(o.length*3),3).setUsage(nt),i.instanceMatrix.setUsage(nt),i.frustumCulled=!1,i.boundingSphere=new $o,i.count=0,this.captureScene.add(i),this.batches.push(i);for(const{subject:c,source:l}of o)c.parts.push({source:l,visible:!1,batch:i})}}acquireCaptureMaterial(t){let a=this.captureMaterials[this.captureMaterialCount++];if(!a){const n=new zt({transparent:!0,blending:k0,depthWrite:!0,toneMapped:!1});a={material:n,tile:new Et},this.captureMaterials.push(a);const r=a;n.onBeforeCompile=i=>{r.uniforms=i.uniforms,i.uniforms.uSceneDepth={value:this.base.depthTexture},i.uniforms.uFullSize={value:this.fullSize},i.uniforms.uCaptureRect={value:r.tile},i.uniforms.uPageSize={value:this.sourceSize},i.vertexShader=i.vertexShader?.replace("#include <common>",`#include <common>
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
${Jg}`).replace("#include <fog_fragment>",e3).replace("#include <opaque_fragment>",`#include <opaque_fragment>
${t3}`)},n.customProgramCacheKey=()=>"ndcg-atlas-source-v2"}const{material:s}=a,o=t.material;return s.color.copy(o.color),s.map=o.map,s.alphaMap=o.alphaMap,s.alphaTest=o.alphaTest,s.opacity=o.opacity,s.vertexColors=o.vertexColors,s.side=o.side,s.fog=o.fog,s.needsUpdate=!0,a}projectedReference(t,a){const{root:s,runtime:o}=t;this.center.copy(o.referenceSphere.center).applyMatrix4(s.matrixWorld).applyMatrix4(a.matrixWorldInverse),this.worldScale.setFromMatrixScale(s.matrixWorld);const n=Math.max(Math.abs(this.worldScale.x),Math.abs(this.worldScale.y),Math.abs(this.worldScale.z)),r=o.referenceSphere.radius*2*n,i=Mp(r,-this.center.z,a.projectionMatrix.elements[5],this.fullSize.y);if(!i)return 0;o.referenceBox.getSize(this.referenceSize);const c=Math.abs(this.referenceSize.x*this.worldScale.x),l=Math.abs(this.referenceSize.y*this.worldScale.y),u=Math.abs(this.referenceSize.z*this.worldScale.z);for(let h=0;h<8;h++){if(this.point.set(h&1?o.referenceBox.max.x:o.referenceBox.min.x,h&2?o.referenceBox.max.y:o.referenceBox.min.y,h&4?o.referenceBox.max.z:o.referenceBox.min.z).applyMatrix4(s.matrixWorld).applyMatrix4(a.matrixWorldInverse),-this.point.z<=a.near)return 0;this.point.applyMatrix4(a.projectionMatrix),this.referencePoints[h].set((this.point.x*.5+.5)*this.fullSize.x,(this.point.y*.5+.5)*this.fullSize.y)}const f=kp(this.referencePoints,this.hull);return Sp(i,f,c,l,u,r)}prepareSubject(t,a){const s=t.root;if(!Ol(s))return 0;this.worldBox.makeEmpty();let o=0;t.maskLimit=4;for(const k of t.parts){const S=k.source.material;k.visible=Ol(k.source.mesh)&&S.visible&&S.opacity>0,k.batch||(k.proxy.visible=k.visible),k.visible&&((S.opacity<.5||S.map||S.alphaMap||S.vertexColors&&k.source.mesh.geometry.getAttribute("color")?.itemSize===4)&&(t.maskLimit=-1),o++,k.batch||(k.proxy.matrixWorld.copy(k.source.mesh.matrixWorld),k.material.color.copy(S.color),k.material.opacity=S.opacity),k.source.mesh.geometry.boundingBox&&(this.scratchBox.copy(k.source.mesh.geometry.boundingBox).applyMatrix4(k.source.mesh.matrixWorld),this.worldBox.union(this.scratchBox)))}if(!o||this.worldBox.isEmpty())return 0;const n=this.projectedReference(t,a);if(!Number.isFinite(n)||n<=0)return 0;let r=1/0,i=-1/0,c=1/0,l=-1/0,u=1/0;for(let k=0;k<8;k++){if(this.point.set(k&1?this.worldBox.max.x:this.worldBox.min.x,k&2?this.worldBox.max.y:this.worldBox.min.y,k&4?this.worldBox.max.z:this.worldBox.min.z).applyMatrix4(a.matrixWorldInverse),-this.point.z<=a.near)return this.skippedForBudget++,0;u=Math.min(u,-this.point.z),this.point.applyMatrix4(a.projectionMatrix);const S=(this.point.x*.5+.5)*this.fullSize.x,M=(this.point.y*.5+.5)*this.fullSize.y;r=Math.min(r,S),i=Math.max(i,S),c=Math.min(c,M),l=Math.max(l,M)}const f=Bt.supportSigmas*Bt.sigmaRatios[2]*n+2;if(r=Math.floor(r-f),c=Math.floor(c-f),i=Math.ceil(i+f),l=Math.ceil(l+f),i<=0||l<=0||r>=this.fullSize.x||c>=this.fullSize.y)return 0;const h=i-r,y=l-c,w=Math.min(Pi.maxSourceTextureSize,this.renderer.capabilities.maxTextureSize);if(h>w||y>w)return this.skippedForBudget++,0;this.captureRect.set(r,c,h,y),t.captureRect.copy(this.captureRect);let x=1/0,p=1/0,v=-1/0,b=-1/0,m=1/0,z=-1/0,g=1/0,d=-1/0;for(const{source:k,visible:S}of t.parts){if(!S)continue;const M=k.mesh.geometry.boundingBox;if(M){this.partProjection.multiplyMatrices(a.matrixWorldInverse,k.mesh.matrixWorld).premultiply(a.projectionMatrix);for(let P=0;P<8;P++){this.point.set(P&1?M.max.x:M.min.x,P&2?M.max.y:M.min.y,P&4?M.max.z:M.min.z).applyMatrix4(this.partProjection);const A=(this.point.x*.5+.5)*this.fullSize.x,F=(this.point.y*.5+.5)*this.fullSize.y;m=Math.min(m,A+F),z=Math.max(z,A+F),g=Math.min(g,A-F),d=Math.max(d,A-F),x=Math.min(x,this.point.x),v=Math.max(v,this.point.x),p=Math.min(p,this.point.y),b=Math.max(b,this.point.y)}}}return t.sourceBounds.set((x*.5+.5)*this.fullSize.x-2,(p*.5+.5)*this.fullSize.y-2,(v*.5+.5)*this.fullSize.x+2,(b*.5+.5)*this.fullSize.y+2),t.slopes.set(m-4,g-4,z+4,d+4),t.nearestDepth=u,n}acquireSourceTarget(t,a){const s=t*a,o=Pi.maxSourceTextureSize**2;if(s>o)return null;for(const i of this.sourceTargets)if(!(i.used||i.target.width!==t||i.target.height!==a))return i.used=!0,i.lastUsed=++this.sourceUseSerial,i;for(;this.sourceTargetPixels+s>o;){let i=-1;for(let l=0;l<this.sourceTargets.length;l++){const u=this.sourceTargets[l];!u.used&&(i<0||u.lastUsed<this.sourceTargets[i].lastUsed)&&(i=l)}if(i<0)return null;const[c]=this.sourceTargets.splice(i,1);this.sourceTargetPixels-=c.target.width*c.target.height,c.target.dispose()}const n=zi(!0,this.emission.samples);Math.max(t,a)<=512&&(n.texture.generateMipmaps=!0,n.texture.minFilter=Ld),n.setSize(t,a);const r={target:n,used:!0,lastUsed:++this.sourceUseSerial};return this.sourceTargets.push(r),this.sourceTargetPixels+=s,r}flushPage(t,a,s){const o=this.pendingSources.length;if(!o)return;const n=this.acquireSourceTarget(a,s);if(!n)throw new Error("Validated glow atlas exceeds allocation ceiling");const r=this.renderer;this.sourceSize.set(a,s);for(const i of this.batches)i.count=0,i.colorsChanged=!1;for(let i=0;i<o;i++){const c=this.pendingSources[i];this.tileData.setW(i,n.target.texture.generateMipmaps?c.maskLimit:-1);const l=this.tileData.getX(i),u=this.tileData.getY(i);c.scene&&(c.scene.visible=!0);for(const f of c.parts){if(!f.visible)continue;const h=f.batch;if(!h){f.tile.set(l,u,a,s);continue}const y=h.count++;h.setMatrixAt(y,f.source.mesh.matrixWorld);const w=h.instanceMatrix.array;w[y*16+3]=l,w[y*16+7]=u,w[y*16+11]=f.source.material.opacity;const x=f.source.material.color,p=h.instanceColor;(p.getX(y)!==Math.fround(x.r)||p.getY(y)!==Math.fround(x.g)||p.getZ(y)!==Math.fround(x.b))&&(p.setXYZ(y,x.r,x.g,x.b),h.colorsChanged=!0)}}for(const i of this.batches)i.visible=i.count>0,i.visible&&(this.upload(i.instanceMatrix,i.count),i.colorsChanged&&this.upload(i.instanceColor,i.count));try{r.setRenderTarget(n.target),r.autoClear=!0,r.render(this.captureScene,t),r.autoClear=!1,r.setRenderTarget(this.accumulation),this.renderedSubjects===0&&r.clear(!0,!1,!1),this.glowMaterial.uniforms.uEmission.value=n.target.texture,this.glowMaterial.uniforms.uSourceDepth.value=n.target.depthTexture,this.quads.instanceCount=o;for(const i of this.streams)this.upload(i,o);r.render(this.pageScene,this.screenCamera),this.renderedSubjects+=o}finally{for(const i of this.pendingSources)i.scene&&(i.scene.visible=!1);this.pendingSources.length=0,n.used=!1}}drawPages(t,a){this.captureScene.fog=t.fog;let s=0,o=0,n=0,r=0;const i=Math.min(512,this.renderer.capabilities.maxTextureSize);for(const c of this.subjects){const l=t.matrixWorldAutoUpdate?this.prepareSubject(c,a):c.reference;if(!l)continue;const u=c.sourceBounds,f=Math.max(c.captureRect.x,Math.floor(u.x)-1),h=Math.max(c.captureRect.y,Math.floor(u.y)-1),y=Math.min(c.captureRect.x+c.captureRect.z,Math.ceil(u.z)+1)-f,w=Math.min(c.captureRect.y+c.captureRect.w,Math.ceil(u.w)+1)-h;s+y>i&&(o+=n,s=0,n=0);const x=this.pendingSources.length;x&&(x>=pn||o+w>i||y>i||r>i)&&(this.flushPage(a,be.ceilPowerOfTwo(r),be.ceilPowerOfTwo(o+n)),s=o=n=r=0);const p=this.pendingSources.length,v=Bt.supportSigmas*Bt.sigmaRatios[2]*l;c.slopes.toArray(this.slopes.array,p*4),this.bounds.setXYZW(p,u.x,u.y,u.z,u.w),this.tileData.setXYZW(p,f-s,h-o,v,0),this.light.setXYZ(p,l,c.runtime.profile.haloStrength*c.runtime.haloFactor,c.nearestDepth),this.pendingSources.push(c),s+=y,n=Math.max(n,w),r=Math.max(r,s)}this.flushPage(a,be.ceilPowerOfTwo(r),be.ceilPowerOfTwo(o+n))}setBaseSamples(t){this.base.samples!==t&&(this.base.dispose(),this.base.samples=t)}resolveDisplay(t,a){if(this.displayResolve==="unsupported")return!1;const s=this.renderer,o=s.getContext();if(!("blitFramebuffer"in o)||this.displayResolve==="untried"&&(o.getParameter(o.SAMPLES)!==Math.min(4,s.capabilities.maxSamples)||o.getParameter(o.DEPTH_BITS)!==24))return this.displayResolve="unsupported",!1;s.render(t,a),this.setBaseSamples(0);const n=this.screenArea,r=n.x,i=n.y,c=r+n.z,l=i+n.w;s.setRenderTarget(this.base);try{o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.blitFramebuffer(r,i,c,l,r,i,c,l,o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT,o.NEAREST)}finally{s.setRenderTarget(null)}return this.displayResolve==="untried"&&(this.displayResolve=o.getError()===o.NO_ERROR?"supported":"unsupported"),!0}copyDisplay(){const t=this.screenArea,a=this.fullSize.x,s=this.fullSize.y,o=Du(t.z,this.displayBase.image.width,a),n=Du(t.w,this.displayBase.image.height,s);if(this.copyOrigin.set(Math.min(t.x,a-o),Math.min(t.y,s-n)),(this.displayBase.image.width!==o||this.displayBase.image.height!==n)&&(this.displayBase.dispose(),this.displayBase=new b0(o,n),this.displayBase.colorSpace=zl,this.displayCopyVerified=!1),this.compositeMaterial.uniforms.uBase.value=this.displayBase,this.renderer.copyFramebufferToTexture(this.displayBase,this.copyOrigin),!this.displayCopyVerified){const r=this.renderer.getContext();if(r.getError()!==r.NO_ERROR)return this.displayCopyFailed=!0,this.status="core-only-capability",!1;this.displayCopyVerified=!0}return!0}render(t,a,s){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");const o=this.renderer;if(this.renderedSubjects=0,this.skippedForBudget=0,o.getDrawingBufferSize(this.fullSize),this.fullSize.x<1||this.fullSize.y<1){this.status="off";return}const n=o.getRenderTarget()===null&&o.outputColorSpace===Z0;if(!this.subjects.length||!this.supported||this.displayCopyFailed||!n||this.fullSize.x*this.fullSize.y>Pi.maxBufferPixels){this.status=this.subjects.length?!this.supported||this.displayCopyFailed||!n?"core-only-capability":"core-only-budget":"off",o.render(t,a);return}const r=this.fullSize.x,i=this.fullSize.y,c=this.screenArea.set(0,0,r,i);if(!t.matrixWorldAutoUpdate){let x=1/0,p=-1/0,v=1/0,b=-1/0;for(const m of this.subjects){if(m.reference=this.prepareSubject(m,a),!m.reference)continue;const z=m.sourceBounds,g=Bt.supportSigmas*Bt.sigmaRatios[2]*m.reference+2;x=Math.min(x,z.x-g),v=Math.min(v,z.y-g),p=Math.max(p,z.z+g),b=Math.max(b,z.w+g)}if(x=Math.max(0,Math.floor(x)),v=Math.max(0,Math.floor(v)),p=Math.min(r,Math.ceil(p)),b=Math.min(i,Math.ceil(b)),x>=p||v>=b){this.status=this.skippedForBudget?"core-only-budget":"sampled-radial-native-color",o.render(t,a);return}c.set(x,v,p-x,b-v)}const l=o.getRenderTarget();o.getViewport(this.previousViewport),o.getScissor(this.previousScissor),o.getClearColor(this.previousClearColor);const u=o.getScissorTest(),f=o.getClearAlpha(),h=o.autoClear,y=o.toneMapping;this.status="sampled-radial-native-color";const w=c.z<r||c.w<i;if(this.base.setSize(r,i),this.accumulation.setSize(r,i),this.base.scissorTest=this.accumulation.scissorTest=w,w){this.base.scissor.copy(c);const x=Math.max(0,c.x-1),p=Math.max(0,c.y-1);this.accumulation.scissor.set(x,p,Math.min(r,c.x+c.z+1)-x,Math.min(i,c.y+c.w+1)-p)}this.nearFar.set(a.near,a.far);try{o.setScissorTest(!1);const x=this.resolveDisplay(t,a);if(o.autoClear=!0,o.toneMapping=Ed,this.displayResolve!=="supported"){this.setBaseSamples(Math.min(4,o.capabilities.maxSamples)),o.setRenderTarget(this.base);const p=s?.visible,v=o.shadowMap?.enabled;v&&(o.shadowMap.enabled=!1),this.prepareDepth(t);try{s&&(s.visible=!1),o.render(t,a)}finally{for(const{mesh:b,original:m}of this.depthSwaps)b.material=m;v&&(o.shadowMap.enabled=!0),s&&p!==void 0&&(s.visible=p)}}if(o.setClearColor(0,0),o.autoClear=!1,this.drawPages(t,a),this.skippedForBudget>0&&(this.status=this.renderedSubjects>0?"partial-core-only-budget":"core-only-budget"),o.setScissorTest(!1),o.setRenderTarget(l),o.setViewport(this.previousViewport),o.toneMapping=y,o.autoClear=h,o.setClearColor(this.previousClearColor,f),x||o.render(t,a),this.renderedSubjects===0)return;if(this.displayResolve==="supported")this.copyOrigin.set(0,0),this.compositeMaterial.uniforms.uBase.value=this.base.texture;else if(!this.copyDisplay())return;if(o.autoClear=!1,w){const p=o.getPixelRatio?.()??1;o.setScissor(this.displayCut.copy(c).multiplyScalar(1/p)),o.setScissorTest(!0)}o.render(this.screenScene,this.screenCamera)}finally{for(const x of this.sourceTargets)x.used=!1;this.pendingSources.length=0,o.setRenderTarget(l),o.setViewport(this.previousViewport),o.setScissor(this.previousScissor),o.setScissorTest(u),o.setClearColor(this.previousClearColor,f),o.autoClear=h,o.toneMapping=y}}handleContextRestored(){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");this.displayCopyVerified=!1,this.displayCopyFailed=!1,this.displayResolve="untried",this.status="off"}clearSubjects(){for(const t of this.batches)t.dispose();this.batches.length=0,this.captureScene.clear(),this.captureScene.fog=null,this.depthScene=null,this.depthSwaps.length=0;for(const t of this.subjects)t.scene?.clear();for(let t=0;t<this.captureMaterialCount;t++){const a=this.captureMaterials[t];a.material.map=null,a.material.alphaMap=null,a.uniforms?.map&&(a.uniforms.map.value=null),a.uniforms?.alphaMap&&(a.uniforms.alphaMap.value=null)}this.captureMaterialCount=0,this.subjects.length=0,this.renderedSubjects=0,this.skippedForBudget=0,this.status="off"}dispose(){if(!this.disposed){this.disposed=!0,this.hidden.dispose(),this.depths.forEach(t=>t.dispose()),this.base.dispose(),this.emission.dispose(),this.accumulation.dispose(),this.displayBase.dispose(),this.glowMaterial.dispose(),this.compositeMaterial.dispose(),this.triangle.dispose();for(const t of this.sourceTargets)t.target.dispose();this.sourceTargets.length=0,this.pendingSources.length=0,this.sourceTargetPixels=0,this.clearSubjects();for(const{material:t}of this.captureMaterials)t.dispose();this.captureMaterials.length=0,this.screenScene.clear(),this.pageScene.clear(),this.quads.dispose()}}}function Fu(e){let t=null;function a(s){t=requestAnimationFrame(a),e(s)}return{start(){t===null&&(t=requestAnimationFrame(a))},stop(){t!==null&&cancelAnimationFrame(t),t=null}}}function u3(e,t){let a=null,s=null,o=null,n=!0;function r(){a&&e.deleteSync(a),s&&e.deleteSync(s),a=s=null,o=null}function i(l){if(!a)return!0;const u=e.clientWaitSync(a,0,0);return u===e.TIMEOUT_EXPIRED&&(o??=l,l-o<250)?!1:u===e.WAIT_FAILED||u===e.TIMEOUT_EXPIRED?(r(),n=!1,!0):(e.deleteSync(a),a=null,o=null,!0)}function c(l){(t==="stars"||t==="sky"||l)&&n?(a=s,s=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),s||(r(),n=!1)):s&&r()}return{ready:i,submit:c,clear:r}}class f3{constructor(t=new $d){this.loader=t}loader;entries=new Map;bind(t,a,s,o){let n=this.entries.get(t);if(!n){const l=new Set,u=this.loader.load(t,f=>{const h=this.entries.get(t);if(h?.texture===f){h.loaded=!0;for(const y of l)y(f);l.clear()}},void 0,()=>{if(this.entries.get(t)?.texture===u){this.entries.delete(t);for(const f of l)f(null);l.clear(),u.dispose()}});s(u),n={texture:u,loaded:!1,waiting:l},this.entries.set(t,n)}if(n.loaded){o(n.texture);return}const{waiting:r}=n,i=()=>{r.delete(c),a.removeEventListener("dispose",i)},c=l=>{i(),l&&o(l)};r.add(c),a.addEventListener("dispose",i)}*upload(t){for(const a of this.entries.values())a.loaded&&(t.initTexture(a.texture),yield)}dispose(){for(const{texture:t,waiting:a}of this.entries.values()){for(const s of a)s(null);a.clear(),t.dispose()}this.entries.clear()}}function h3(e){if(!e)return;const t=e.getContext("2d");if(!t)return;const a=Number(e.dataset.phase),s=e.dataset.color,o=e.dataset.accent,n=e.dataset.lower,r=1024,i=220;e.width=r,e.height=i;const c=(w,x)=>{const p=parseInt(w.slice(1,3),16),v=parseInt(w.slice(3,5),16),b=parseInt(w.slice(5,7),16);return`rgba(${p},${v},${b},${x})`},l=w=>{const x=Math.sin(w*127.1+a*13.7)*4375.54;return x-Math.floor(x)},u=w=>{const x=(w-(.5+.07*Math.cos(a)))/.115,p=Math.exp(-x*x),v=r*(w-.096*Math.sin(2.6*x)*p),b=139+23*Math.sin(w*9.1+a)+12*Math.sin(w*20+a*.4)+7*Math.sin(w*30+1.8*Math.sin(w*11+a))-23*Math.cos(2.2*x)*p;return{x:v,y:b}},f=620;for(let w=0;w<2;w++)for(let x=0;x<=f;x++){const p=(x+.55*l(x))/f,{x:v,y:b}=u(p),m=.5+.5*Math.sin(21.6*p+1.7*Math.sin(p*9+a)),z=.35+.65*(.5+.5*Math.sin(13*p+a)),g=l(x+127)**2,d=w===0?11+16*m:18+56*m+59*g*(.3+.7*m)+12*Math.sin(29*p+a),k=(.08*Math.sin(18*p+a)-.035)*d,S=t.createLinearGradient(v,b-d,v,b+4);S.addColorStop(0,c(o,0)),S.addColorStop(.28,c(o,w===0?.015:(.035+.2*g)*z)),S.addColorStop(.72,c(s,w===0?.18:(.09+.41*g)*z)),S.addColorStop(.93,c(s,w===0?.36:(.23+.49*g)*z)),S.addColorStop(1,c(s,0)),t.strokeStyle=S,t.lineWidth=w===0?5.7:.65+2.25*l(x+83)**2,t.beginPath(),t.moveTo(v+k,b-d),t.quadraticCurveTo(v+k*.22,b-d*.33,v,b+4),t.stroke()}const h=t.createLinearGradient(0,0,r,0),y=.48+.1*Math.cos(a);h.addColorStop(0,c(s,.86)),h.addColorStop(y-.08,c(s,.88)),h.addColorStop(y,c(n,.96)),h.addColorStop(y+.07,c(s,.88)),h.addColorStop(1,c(s,.86));for(const[w,x]of[[10,c(s,.14)],[4.5,c(s,.48)],[1.85,h]]){t.beginPath();for(let p=0;p<=f;p++){const v=u(p/f);p===0?t.moveTo(v.x,v.y):t.lineTo(v.x,v.y)}t.strokeStyle=x,t.lineWidth=w,t.stroke()}}function Ai(e,t){return Xf(e.clientWidth,e.clientHeight,t==="stars")}const d3=`url(${ld})`,p3=Object.freeze([]);function Tu(e,t){return e?t?`${t} unidentified ${e} contact marker${t===1?" is":"s are"} shown because the selected force has credited ${e}-detection capability. Markers communicate uncertainty, not exact identity or opposing composition.`:`No canonical disclosed ${e} estimate is available to render; sensing capability alone never creates a contact marker.`:"No contact markers are shown in this view."}function Ru(e,t){return Object.keys(e).length===Object.keys(t).length&&Object.entries(t).every(([a,s])=>e[a]===s)}function m3({fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s},o=500){const[n,r]=Ae.useState(()=>({fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s}));return Ae.useEffect(()=>{const i=window.setTimeout(()=>r(c=>Ru(c.fleet,e)&&Ru(c.airWing,t)&&c.lowSignatureFleet===a&&c.lowSignatureAircraft===s?c:{fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s}),o);return()=>window.clearTimeout(i)},[t,o,e,s,a]),n}function g3(){const[e,t]=Ae.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return Ae.useEffect(()=>{const a=window.matchMedia("(prefers-reduced-motion: reduce)"),s=()=>t(a.matches);return s(),a.addEventListener("change",s),()=>a.removeEventListener("change",s)},[]),e}function v3(e,t=960){if(e.length<=t)return e;const a=e.length/t;return Array.from({length:t},(s,o)=>e[Math.floor(o*a)])}function y3(e){const t=Math.hypot(e.x,e.y,e.z)||1,a=Math.atan2(e.x,-e.z),s=Math.asin(Math.max(-1,Math.min(1,e.y/t)));return{left:Math.max(1,Math.min(99,50+a/(Math.PI*2)*100)),top:Math.max(1,Math.min(99,50-s/Math.PI*100))}}function Lu(e){const t=Math.sin((e+1)*12.9898)*43758.5453;return t-Math.floor(t)}function It(e,t,a){e.dataset[t]!==a&&(e.dataset[t]=a)}function w3(e,t){return{trackLostContext:o=>{o.preventDefault(),It(e,"webgl","unavailable"),delete e.dataset.renderedLayer,delete e.dataset.renderedTheme},trackRestoredContext:()=>{t.current+=1,It(e,"webgl","initializing")}}}function x3({extreme:e=null,climate:t,time:a,clouds:s,precipitation:o,seaState:n,visibility:r,season:i,scenarioDate:c,observerLatitude:l,observerLongitude:u,storming:f,lightningCapable:h,windHeading:y,windSpeed:w,currentHeading:x,currentSpeed:p,waveHeading:v,region:b,regionId:m,fleet:z,airWing:g,lowSignatureFleet:d,lowSignatureAircraft:k,exerciseId:S,result:M,theme:P,contactVisibility:A,disclosedContacts:F,visualActive:C=!0,currentPhaseContentActive:R=!1,trials:D=!1,trialHost:T,drill:I="solo",skyEdition:$=0,matchSeed:E,phaseTarget:q,painting:Z,skyRenderer:W,live:B,onTrialLayer:X}){const K=Ae.useRef(null),U=Ae.useRef(!C),ne=Ae.useRef(null);Ae.useEffect(()=>{U.current=!C,ne.current?.(U.current)},[C]);const H=Ae.useRef(()=>{}),oe=Ae.useRef(null),ce=Ae.useRef(null),L=Ae.useRef(null),N=Ae.useRef(0),Q=Ae.useRef(0),le=Ae.useRef(null),re=Ae.useRef(null),he=Ae.useRef(!1),[we,Pe]=Ae.useState(!1),fe=Ae.useRef({views:{}}),pe=Ae.useRef(null),ie=Ae.useRef(null),de=Ae.useRef(null),ve=Ae.useRef(null),Ce=Ae.useRef(null),[je,Ge]=Ae.useState(0),Oe=Ae.useRef(null),rt=Ae.useRef(null),ot=Ae.useRef(null),tt=Ae.useRef(null),Ie=Ae.useRef(0),Ue=Ae.useRef(0);Ae.useEffect(()=>(Ue.current=Ie.current,window.dispatchEvent(new CustomEvent("sea-extreme",{detail:e})),()=>{window.dispatchEvent(new CustomEvent("sea-extreme",{detail:null}))}),[e]);const[Me,me]=Ae.useState("surface"),j=Ae.useRef("surface"),O=Ae.useRef(null),[ee,se]=Ae.useState(null),Y=Ae.useCallback(_=>{_&&O.current?.key===_.key&&de.current?.navigation.reframe(),O.current=_,se(_),_||de.current?.navigation.recenter(),ve.current?.()},[se]),ae=ee?.kind==="wildlife"?ee.choice.index:-1,ye=ee?.kind==="crew"&&!ee.aboard?ee.id.slice(ee.id.lastIndexOf("/")+1):ee?.kind==="boat"?"boat":"",te=Ae.useRef(null),ge=Ae.useRef(null),ue=Ae.useRef({key:"",at:0,run:0,launched:!1}),ke=(_=!1)=>{_||(O.current&&Y(null),de.current?.navigation.trackAircraft()),ue.current.launched=!0,ue.current.at=Ie.current,ue.current.run++,ve.current?.()},ze=Ae.useRef(!1);Ae.useEffect(()=>{X?.(Me)},[Me,X]);const[Te,$e]=Ae.useState({layer:"surface"}),Qe=Me==="air"?"surface":Me,[Be,at]=Ae.useState({heading:0,elevation:0,direction:"N",distance:0}),yt=Ae.useRef(Be),[no,Co]=Ae.useState(""),ra=Ae.useRef(null),[Do,Nt]=Ae.useState(!1),[io,ho]=Ae.useState({identity:"",disclosure:null}),[Fo,$a]=Ae.useState({memberId:"",message:"",nonce:0}),[Wa]=Ae.useState(()=>{const _=new Uint32Array(2);if(typeof globalThis.crypto?.getRandomValues=="function")globalThis.crypto.getRandomValues(_);else for(let Fe=0;Fe<_.length;Fe++)_[Fe]=Math.floor(Math.random()*2**32);return _}),st=it("chart",E??Wa[0],$),ft=it("sky",E??Wa[1],$),Pt=Ae.useMemo(()=>nd(st,ft),[st,ft]),Ve=g3(),{fleet:G,airWing:xe,lowSignatureFleet:Le,lowSignatureAircraft:Ne}=m3({fleet:z,airWing:g,lowSignatureFleet:d,lowSignatureAircraft:k},D?0:500),Re=Ae.useMemo(()=>Pf(G,xe,D?I:void 0),[G,xe,D,I]);Ae.useEffect(()=>{const _=O.current;if(D&&Me==="surface"&&_?.kind==="crew"&&Re.some(De=>_.id.startsWith(De.key+"/")))return;O.current=null;const Fe=window.setTimeout(()=>{O.current||se(null)},0);return()=>window.clearTimeout(Fe)},[Re,Me,t,a,c,e,S,m,D]);const qe=D?Re.find(_=>_.domain==="surface")?.type:void 0,dt=Ae.useMemo(()=>qe?Bf(qe):[],[qe]);Ae.useEffect(()=>{te.current=null},[qe,Me,I]);const _t=Me==="subsurface"&&Re.some(_=>_.domain==="subsurface")?"submarine":Re.some(_=>_.domain==="surface")?"ship":null,po=Me==="subsurface",ro=Ae.useMemo(()=>{const _=Re.filter(De=>De.domain!=="air"&&(!po||De.domain==="subsurface")),Fe=po?[]:Re.filter(De=>De.domain==="air");return V.jsxs(V.Fragment,{children:[_.map(De=>V.jsxs("i",{"data-unit-id":De.key,"data-side":B?De.ordinal:void 0,className:`fallback-ship fallback-${De.type} ship-${De.role}`,style:{left:`${50+De.position[0]*3.8}%`,top:`${61+De.position[2]*2.4}%`,transform:`translate(-50%, -50%) rotate(${-De.heading}rad) scale(${De.visualScale})`},children:[V.jsx("i",{className:"wake-port"}),V.jsx("i",{className:"wake-starboard"}),V.jsx("span",{className:"hull"}),V.jsx("span",{className:"deck"}),V.jsx("span",{className:"bridge"})]},De.key)),Fe.map(De=>V.jsx("i",{"data-unit-id":De.key,className:`fallback-aircraft ${_0.includes(De.type)?"rotor":"wing"}`,style:{left:`${50+De.position[0]*3.8}%`,top:`${49-De.position[1]*3.6+De.position[2]*1.1}%`,transform:`translate(-50%, -50%) rotate(${-De.heading}rad) scale(${De.visualScale})`}},De.key))]})},[Re,po,B]),eo=Ae.useMemo(()=>Object.values(G).reduce((_,Fe)=>_+Fe,0),[G]),mo=Ae.useMemo(()=>Object.values(xe).reduce((_,Fe)=>_+Fe,0),[xe]),To=Ae.useMemo(()=>id(Pt,c,a,l,u,q),[Pt,c,a,l,u,q]),{celestial:yo,frame:{skyRotation:Wo}}=To,Kt=a==="night"?"moon":"sun",wo=yo[Kt],Ba=Ae.useMemo(()=>Zd({body:Kt,bodyAboveHorizon:wo.aboveHorizon,bodyAltitude:wo.altitude,moonIllumination:yo.moon.illumination,time:a,clouds:s,precipitation:o,visibility:r,seaState:n}),[wo.aboveHorizon,wo.altitude,Kt,yo.moon.illumination,s,o,n,a,r]),er=Ae.useMemo(()=>Qd({time:a,clouds:s,precipitation:o,visibility:r,aircraftCount:mo,vesselCount:eo,lowSignatureAircraft:Ne,lowSignatureVessels:Le}),[a,s,o,r,mo,eo,Ne,Le]),cc=Ae.useMemo(()=>Jd(st,Rr.fieldStars),[st]),lc=Ae.useMemo(()=>rd({seed:st,skySeed:ft,skyRotation:Wo,theme:P,placements:cc,visibleCount:Rr.fieldStars}),[cc,st,ft,Wo,P]),Gt=Ae.useMemo(()=>e1({seed:it(S,b,t,c),seaState:n,storming:f,waveHeading:v,windHeading:y,windSpeed:w,currentHeading:x,currentSpeed:p}),[t,x,p,S,o,b,c,n,f,v,y,w]),Je=Ae.useMemo(()=>t1({seed:it(S,b,c,"atmosphere"),climate:t,clouds:s,precipitation:o,seaState:n,visibility:r,storming:f,lightningCapable:h,windHeading:y,windSpeed:w}),[t,s,S,h,o,b,c,n,f,a,r,y,w]),Bo=Ae.useMemo(()=>o1({seed:it(S,b,c),climate:t,latitude:l,season:i,time:a,clouds:s,precipitation:o,storming:f}),[t,s,S,l,o,b,c,i,f,a]),Ro=Bo.visible&&Me!=="stars"&&Me!=="subsurface",Tn=Ae.useRef(null),Ct=Ae.useMemo(()=>a1(t,b,S,m,i,a),[t,b,S,m,i,a]),ls=Ae.useMemo(()=>J0(Ct),[Ct]),uc=Ct.key==="reef-shelf"||Ct.key==="pelagic-deep",tr=Ae.useRef(null),or=_=>{const Fe=tr.current?.(_);Fe&&Y(Fe)},xa=Ae.useMemo(()=>_p({seed:it(S,m,"wildlife"),regionId:m,climate:t,season:i,time:a,clouds:s,precipitation:o,storming:f,windSpeed:w,seaState:n,visibility:r}),[t,s,S,o,m,n,i,f,a,r,w]),qt=Ae.useMemo(()=>tc(xa,Qe),[Qe,xa]),ih=Ae.useMemo(()=>$p(xa,Me),[Me,xa]),Na=Ae.useMemo(()=>jg(qt,Qe==="subsurface"?Ct:void 0),[qt,Ct,Qe]),Rn=Ae.useMemo(()=>Ig(Na,ae),[Na,ae]),Ln=Ct.schoolCount/(Ct.schoolSize??10),En=ee?.kind==="wildlife"&&!ee.choice.group?Na.find(_=>_.group&&_.groupId===ee.choice.groupId):void 0,fc=_=>{const Fe=Re.find(Tt=>Tt.domain==="surface");if(!_||!Fe)return Y(null);const De=_==="boat",mt=dt.find(Tt=>Tt.id===_);if(!De&&!mt)return Y(null);De&&(te.current=Ie.current);const ca=Fe.key+(De?"/boat":"/watch/"+_);Y({kind:De?"boat":"crew",key:"inspect/"+ca,id:ca,aboard:!1,role:mt?.role??null,label:mt?.title??r0(Fe.type)})},ar=_=>{const Fe=Na.find(De=>De.index===_);Y(Fe?{kind:"wildlife",key:"inspect/wildlife/"+_,choice:Fe}:null)},hc=_=>{H.current(_.id),$a(Fe=>({memberId:_.id,message:Hl(_),nonce:Fe.nonce+1}))},rh=()=>{if(!qt.length)return;const _=qt.findIndex(Fe=>Fe.id===Fo.memberId);hc(qt[(_+1)%qt.length])},dc=F?.length?F:p3,{air:pc,surface:mc,subsurface:gc}=A,ba=Ae.useMemo(()=>Od(it(S,b,t,"unknown-contacts"),{air:pc,surface:mc,subsurface:gc},dc),[pc,t,dc,S,b,gc,mc]),sr=Ae.useMemo(()=>Pl(Me),[Me]),jn=Ae.useMemo(()=>Li(ba,Me),[ba,Me]),vc=Ae.useMemo(()=>Tu(sr,jn.length),[sr,jn.length]),In=Ae.useRef(null),us=Ae.useMemo(()=>({starfieldSeed:st,season:i,currentSpeed:p,windHeading:y,windSpeed:w,seaState:n,extreme:e,live:!!B,painting:Z,skyRenderer:W,skySeed:ft,trials:D,storming:f,climate:t,time:a,region:b,regionId:m,displayedFleet:G,displayedAirWing:xe,formationPlan:Re,exerciseId:S,result:M,theme:P,observation:To,celestial:yo,subsurfaceOptics:Ba,reducedMotion:Ve,contactPlan:ba,lifeProfile:Ct,wildlifePlan:xa,wavePlan:Gt,auroraPlan:Bo,atmospherePlan:Je,completeStarfieldPlan:lc,aircraftCount:mo,sight:{time:a,clouds:s,precipitation:o,visibility:r,seaState:n,maximumVisible:er.starCount,subsurfaceOptics:Ba}}),[st,i,p,y,w,n,e,B,Z,W,ft,D,f,t,a,b,m,G,xe,Re,S,M,P,To,yo,Ba,Ve,ba,Ct,xa,Gt,Bo,Je,lc,mo,s,o,r,er.starCount]),nr=Ae.useMemo(()=>Uf(us,Qe),[us,Qe]),{celestialProminence:go,celestialReflectionVisible:yc,starfieldPlan:Ft,activeBodyBrightness:ch}=nr,wc=Ae.useMemo(()=>we?[]:v3(Ft.stars),[we,Ft.stars]),lh=Ae.useMemo(()=>wc.map((_,Fe)=>{const De=y3(_),mt=_.population==="nebula"?.66+_.scale*1.55:.72+_.scale*1.15;return V.jsx("i",{className:`${_.population} ${_.depth} ${_.motion} ${_.prominence}`,style:{left:`${De.left}%`,top:`${De.top}%`,transform:`scale(${mt}) rotate(${_.rotation}rad)`,animationDelay:`${-Lu(Fe)*4.8}s`,animationDuration:`${2.4+Lu(Fe+97)*3.1}s`}},`${_.nebulaId??"field"}-${Fe}`)}),[wc]),uh=Ae.useMemo(()=>cd(Ft),[Ft]),Hs=`${S}:${c}:${a}:${Me}:${R?"current":"planning"}`,No=io.identity===Hs?io.disclosure:null,fs=(_,Fe)=>{ho(De=>Fe?{identity:Hs,disclosure:_}:De.identity===Hs&&De.disclosure===_?{identity:Hs,disclosure:null}:De)},ir=()=>{Nt(!1),ho({identity:Hs,disclosure:null})},Xs=Ae.useCallback((_,Fe=!0)=>{rt.current?.(j.current,_,Fe),_==="air"&&j.current!=="air"&&!ue.current.launched&&(ue.current.launched=!0,ue.current.at=Ie.current,ue.current.run++),j.current=_,(_==="air"||_==="surface")&&ot.current?.(_),me(_);const De=Li(ba,_).length;Co(`View layer changed to ${_}. ${Tu(Pl(_),De)}`)},[ba]),Oa=Ae.useCallback(_=>{if(O.current=null,se(null),ze.current=!1,Nt(!1),ho({identity:"",disclosure:null}),K.current?.focus({preventScroll:!0}),_===j.current){de.current?.navigation.recenter();return}const Fe=ya(j.current)&&ya(_);Xs(_,!1),(!Fe||!de.current?.navigation.switchAboveWater(_))&&$e({layer:_})},[Xs,Nt,ho,$e,se]);Ae.useEffect(()=>{const _=K.current,Fe=ie.current;if(!_||!Fe||!pe.current)return;const De=tt.current?.exerciseId===S?tt.current.state:void 0,mt=De&&tt.current?.plan===Re&&tt.current.reduced===Ve?De:zm(De,Re,Ie.current,Ve);if(D){const $t=Re.map(xo=>xo.key).join("|");ue.current.key!==$t&&(ue.current.key=$t,ue.current.launched=j.current==="air",ue.current.at=Ie.current,ue.current.run++)}tt.current={exerciseId:S,state:mt,plan:Re,reduced:Ve};const ca=Og(_.clientWidth,_.clientHeight);D&&ya(j.current)&&(ca.near=.025);const Tt=Yg({container:_,framingArea:pe.current,fallback:Fe,camera:ca,activeCanvas:_.dataset.webgl==="ready"?oe.current?.domElement:void 0,trials:D,skyTarget:wo,live:B,layer:Te.layer,zoomLayer:j.current,motion:mt,memory:fe.current,reduced:Ve,leaveSubject:()=>Y(null),onZoomLayer:Xs,onLayerStep:$t=>Oa(Dl(j.current,$t)),onInterrupt:()=>Oe.current?.interrupt(Ie.current),transferring:()=>!!Oe.current?.active,elapsed:()=>Ie.current,onStillFrame:()=>ve.current?.(),onKey:Co,onTelemetry:$t=>{const xo=yt.current;xo.heading===$t.heading&&xo.elevation===$t.elevation&&xo.distance===$t.distance||(yt.current=$t,at($t))}});return de.current={camera:ca,navigation:Tt},D&&ze.current&&j.current==="stars"&&Tt.findBody(),()=>{Tt.dispose(),de.current=null}},[Y,D,B,S,wo,xa,Re,Ve,Te,Oa,Xs]),Ae.useEffect(()=>{de.current?.navigation.refreshFallback()},[Me]),Ae.useEffect(()=>{if(!de.current||!tt.current||!K.current||!ie.current||!yo||!wo)return;const _=K.current,Fe=ie.current,{camera:De,navigation:mt}=de.current,ca=tt.current.state,Tt=Qe;let $t=null,xo=()=>{};if(he.current)return;let He=oe.current;if(!He){const Se=document.createElement("canvas"),Ye=Se.getContext("webgl2",{antialias:!0,alpha:!0,stencil:!0});if(!Ye){he.current=!0,It(_,"webgl","unavailable");return}try{He=new Wd({canvas:Se,context:Ye,antialias:!0,alpha:!1})}catch{he.current=!0,It(_,"webgl","unavailable");return}He.shadowMap.enabled=!1,He.outputColorSpace=Z0,He.domElement.setAttribute("aria-hidden","true"),He.domElement.tabIndex=-1;const{trackLostContext:et,trackRestoredContext:wt}=w3(_,N);He.domElement.addEventListener("webglcontextlost",et),He.domElement.addEventListener("webglcontextrestored",wt),le.current=et,re.current=wt,_.appendChild(He.domElement),oe.current=He}const Mc=He.getSize(new Dt),to=Oe.current??=new Ng,cr=L.current??=new f3,Ma=In.current??=new Dg,kc=Ce.current!==null&&Ce.current!==Tt;let Oo=He.getContext().isContextLost();(!kc||Ve||Oo||!Ma.current(us))&&to.cancel();const Sc=to.active&&Ma.select(us,Tt,He,De,cr);if(Sc){const Se=He;mt.connect(Se.domElement);let Ye=0,et=0,wt=!1;const Ut=()=>{wt||(wt=!0,At.stop(),Ge(Lo=>Lo+1))},lt=()=>{Ma.contextLost(),to.cancel(),Pe(!1),Ut()},At=Fu(Lo=>{if(Se.getContext().isContextLost())return lt();et+=Math.min(1/20,Math.max(0,Lo-Ye)/1e3),Ye=Lo,to.approach(Se,j.current,Ie.current,et),Sc()&&Ut()}),Go=()=>{wt||document.hidden||U.current?At.stop():(Ye=performance.now(),At.start())};return rt.current=(Lo,ei,ys)=>{!to.active||document.hidden||U.current||wt||to.capture(Se,Lo,ei,ys,Ie.current,()=>{to.approach(Se,Lo,Ie.current,et)})},ne.current=Go,document.addEventListener("visibilitychange",Go),Se.domElement.addEventListener("webglcontextlost",lt),Go(),()=>{At.stop(),ne.current=null,rt.current=null,document.removeEventListener("visibilitychange",Go),Se.domElement.removeEventListener("webglcontextlost",lt)}}Ce.current=Tt;const lr=Ai(_,Tt),zc=He.getPixelRatio()!==lr||Mc.x!==_.clientWidth||Mc.y!==_.clientHeight;let $n=_.clientWidth,Wn=_.clientHeight,Bn=zc&&to.active;zc&&!Bn&&f0(He,_.clientWidth,_.clientHeight,lr);const Nn=Kf(()=>new Zg(He),2500);let ur,Ac=()=>{},Pc=()=>{};const fr=()=>{In.current?.contextLost(),to.cancel(),Nn.dispose(),ur=void 0,$t=null,Oo=!0,Pe(!1),Ac(),mt.connect(Fe),It(_,"webgl","unavailable"),delete _.dataset.renderedLayer,delete _.dataset.renderedTheme},Cc=Se=>{Se.preventDefault(),fr()},Dc=()=>{Oo=!1,mt.connect(He.domElement),It(_,"webgl","initializing"),Pc()};He.domElement.addEventListener("webglcontextlost",Cc),He.domElement.addEventListener("webglcontextrestored",Dc),(Oo||!kc||_.dataset.webgl!=="ready")&&It(_,"webgl",Oo?"unavailable":"initializing"),mt.connect(Oo?Fe:He.domElement);const Ks=Ma.activate(us,Tt,cr,nr),{skyCanopy:hs,setAboveWaterView:Fc,water:hr,waterGeometry:Tc,crestClock:gh,foamMesh:dr,auroraEngine:vh,underseaSilt:pr,seaCreatures:On,seabed:qo,wildlife:mr,ships:Uo,aircraft:ka,atmosphere:Rc,starfield:qa,sunLight:la,sunAirDirection:gr,sunDirection:yh,moonDirection:wh,sunDisk:qn,moonDisk:Un,scene:Vo,shadows:ds,surge:Zs,oceanEvent:xh,dreamSubjects:vr,formationSubjects:Vn,formationEffects:bh,surfaceHeight:Mh,boats:Yn,weather:kh,watch:Qs,wakes:Lc,moveOcean:Ec}=Ks;Ks.refresh.paint=()=>xo(),He.shadowMap.enabled=ds,ds&&(He.shadowMap.type=Bd);let Ua=0;if(qo&&(tr.current=Se=>qo.choice(Se?qo.specimen(Se):-1),_.dataset.seafloorResidents=String(qo.count)),On.length){const Se=[S,m,I,...Re.map(Ye=>Ye.key)].join("/");Tn.current?.key!==Se&&(Tn.current={key:Se,...mt.openingSightline()}),Hp(On,Tn.current.eye,Tn.current.target)}ot.current=Fc,(j.current==="surface"||j.current==="air")&&Fc(j.current);const jc=Se=>{const{reason:Ye,id:et}=Se.detail;Ye==="playing"&&Qs.whistle(Ie.current,et==="doubt")};D&&window.addEventListener("sea-whistle-state",jc),It(_,"watchWeather",kh),Tr(qa,lr,window.devicePixelRatio);const yr=_g(mr,On),Js=new J;let Yo=0;const Gn=hr.material.userData.seaWindow;let Ic=ds?la.shadow.camera.right:0;const wr=new Map,Sh=new Map(Uo.map(Se=>[Se.userData.formationUnit.key,Se])),zh=ge.current?.exerciseId===S?ge.current.plan:void 0,xr=$g(Re,D?0:Ie.current,D?void 0:zh,!D&&Ve);D||(ge.current={exerciseId:S,plan:xr});const Va=ka.map(Se=>{const Ye=Se.userData.formationUnit,et=xr.get(Ye.key),wt=$i(ca.get(Ye.key));return{unit:Ye,entry:et,ship:et&&Sh.get(et.launch.hostKey),profile:qs(Ye.type),sample:wt}});It(_,"watchkeepers",String(Qs.count)),It(_,"embarked",String(xr.size)),It(_,"flightHost",Va[0]?.entry?.launch.hostKey??"");const _c=ce.current,bo=_c??new l3(He,[]);ce.current=bo,_c||(Q.current=N.current);const $c=()=>{Q.current!==N.current&&(bo.handleContextRestored(),Q.current=N.current)};$c(),bo.setSubjects(vr);const ps=new ku,Hn=new ku,Ah=(Se,Ye,et,wt)=>Hn.consider(Se,Ye,et,wt),Sa={id:-1,x:0,y:0},Ph=[...Qs.subjects,...Yn.subjects].map(Se=>({member:Se,target:{kind:Se.role?"crew":"boat",key:"inspect/"+Se.id,id:Se.id,label:Se.title??(Se.role?nc[Se.role]:r0(Se.unit.type)),role:Se.role,aboard:Se.aboard}})),Ch=Na.map(Se=>({kind:"wildlife",key:"inspect/wildlife/"+Se.index,choice:Se})),Dh=Va.map(({unit:Se},Ye)=>({kind:"aircraft",key:"inspect/"+Se.key,index:Ye,label:(_0.includes(Se.type)?"Rotorcraft ":"Fixed-wing ")+(Se.ordinal+1)})),br=new J,Wc=Va.map(({unit:Se})=>Se.type.includes("uncrewed")?.78:1),Bc=Se=>{const Ye=He.domElement.getBoundingClientRect();if(!Ye.width||!Ye.height)return null;ps.begin(De,Se.clientX-Ye.left,Se.clientY-Ye.top,Ye.width,Ye.height,Se.pointerType!=="mouse");for(const{member:et,target:wt}of Ph)et.visible&&ps.consider(wt,et.point,et.height*(et.role?.62:.5));for(const et of Ch){const wt=yr.sample(et.choice.index);wt?.animal.visible&&ps.consider(et,wt.point,wt.radius,wt.group)}for(let et=0;et<ka.length;et++){const wt=ka[et];if(!wt.visible)continue;const Ut=Wc[et]*wt.scale.x;br.copy(wt.position),br.y+=.074*Ut,ps.consider(Dh[et],br,.78*Ut)}return!ps.hit&&qo&&(Hn.begin(De,Se.clientX-Ye.left,Se.clientY-Ye.top,Ye.width,Ye.height,Se.pointerType!=="mouse"),qo.pick(Ah),Hn.hit!==null)?qo.choice(Hn.hit):ps.hit},Nc=Se=>{s1(Se,Ie.current);const Ye={kind:Se.userData.kind,medium:Se.userData.medium,restingPose:!!Se.userData.restingPose};$a(et=>({memberId:String(Se.userData.memberId),message:Hl(Ye),nonce:et.nonce+1})),_.dataset.wildlifeLastReaction=String(Se.userData.kind),xo()};H.current=Se=>{const Ye=mr.find(et=>et.userData.memberId===Se);Ye&&Nc(Ye)};let Oc=-1/0;const en=()=>{Sa.id=-1},qc=Se=>{if(Se.button!==0||!Se.isPrimary)return en();Sa.id=Se.pointerId,Sa.x=Se.clientX,Sa.y=Se.clientY},Uc=Se=>Math.hypot(Se.clientX-Sa.x,Se.clientY-Sa.y)>7,Vc=Se=>{if(Se.pointerId!==Sa.id||(en(),Uc(Se)))return;const Ye=Bc(Se);if(Ye){if(Se.preventDefault(),Ye.kind==="wildlife"&&!Ye.choice.group){const et=yr.sample(Ye.choice.index);et&&Nc(et.animal)}Y(Ye)}},Yc=Se=>{Se.pointerId===Sa.id&&Uc(Se)&&en(),!(Se.buttons||Se.pointerType!=="mouse"||Se.timeStamp-Oc<32)&&(Oc=Se.timeStamp,He.domElement.style.cursor=Bc(Se)?"pointer":"grab")};He.domElement.addEventListener("pointerdown",qc),He.domElement.addEventListener("pointercancel",en),He.domElement.addEventListener("pointerup",Vc),He.domElement.addEventListener("pointermove",Yc);let Gc=-1/0;const Hc=new bt,ms=Gt.components[0],Fh=new va().setFromEuler(new Yi(-Math.PI/2,0,Math.atan2(ms.directionY,ms.directionX)+Math.PI/2)),Xc=new J,Kc=new J,Zc=new J,Th=e2(Gt);let Mr=0;const Qc=new bt,tn=new J,Xn=new Map,gs=new J;let Jc=0,on=1/0;const kr=Fg(Vo,Vn),el=Uo.map(Se=>{const Ye=Se.userData.formationUnit,et=ca.get(Ye.key),wt=$i(et),Ut=!B&&!et.target.drill&&!et.duration?wt(0,Ve):null;return{unit:Ye,sample:Ut?()=>Ut:wt}}),Rh=ms.angularSpeed/Math.max(.1,ms.frequency);It(_,"formationUnits",String(Vn.length));let tl=-1,ol=-1,Sr=-1,zr=NaN,al="",sl="",nl="";const il=()=>bo.render(Vo,De,qa?.root),Kn=hs&&hs.material.userData.paintable&&!Ve?Cg(He,hs,Vo,De,il,mt.forecastSky):null,rl=()=>{Tg(Vo),on<Yo*10?(bl(qa,De),Nn.acquire().render(Vo,De,on,Yo*.46)):(Nn.idle(),bl(qa,De),Kn?Kn.draw(mt.orbitRadius,to.startsAtBottom):il())},cl=()=>{to.active?to.blend(He,j.current,Ie.current,rl,(a==="day"||!vr.length)&&on>=Yo*10):rl()};rt.current=(Se,Ye,et)=>{Ve||U.current||Oo||document.hidden||$t===null||to.capture(He,Se,Ye,et,Ie.current,()=>{const Ut=(ba.contacts.length?Vo.getObjectsByProperty("name","disclosed-contact"):[]).filter(At=>At.visible);for(const At of Ut)At.visible=!1;const lt=De.position.y;De.position.y=Jc;try{cl()}finally{De.position.y=lt;for(const At of Ut)At.visible=!0}})};const Zn=He.getContext(),Ar=u3(Zn,Tt),Lh=[Zn.DEPTH],ll=Se=>{if(U.current){$t=null;return}if(Oo){$t=null;return}if(He.getContext().isContextLost()){fr();return}if(document.hidden||!_.clientWidth||!_.clientHeight){$t=null;return}if(!vs&&!Ar.ready(Se)||(mt.beforeDisplayFrame(Se),j.current!==Tt&&!(Tt==="surface"&&j.current==="air")))return;if(Bn){Bn=!1;const _e=Ai(_,Tt);Tr(qa,_e,window.devicePixelRatio),$n=_.clientWidth,Wn=_.clientHeight,f0(He,$n,Wn,_e),to.push(1/120)}const Ye=$t===null?1/60:Math.min(.25,Math.max(0,Se-$t)/1e3);!Ve&&$t!==null&&(Ie.current+=Ye),$t=Ve&&!B?null:Se;const et=B?q0(.34,Ye):0,wt=B?q0(.16,Ye):0,Ut=Tt==="surface"&&j.current==="air"?"air":Tt,lt=Ie.current,At=Ve?0:lt;Mr=Ve?9:lt-Ue.current,Ks.surgeClock.value=Ua=Jm(Mr),xh?.(Zs?Ua:Mr),kr.begin();let Go=0;for(let _e=0;_e<Uo.length;_e++){const Ze=Uo[_e],{unit:Ht}=el[_e],jt=el[_e].sample(lt,Ve);if(B&&Jf(B.current.state,Ht,jt)){const oo=jt.position[2],ws=Ze.userData.liveZ??oo;jt.position[2]=Ze.userData.liveZ=ws+(oo-ws)*et;const xs=Ze.userData.liveAngle??jt.heading,ko=jt.heading-xs;jt.heading=Ze.userData.liveAngle=xs+wt*Math.atan2(Math.sin(ko),Math.cos(ko))}Xn.set(Ht.key,jt),jt.moving&&(Go+=1),Su(Ze,jt),Nl(Ze,jt.motionStrength);const xt=Ze;if(xt.userData.baseY>=0&&hr.visible){const oo=Th(xt.position.x,-xt.position.z,At,Zs?Ua:void 0);xt.position.y=xt.userData.baseY*xt.scale.y+oo.height,t2(xt.rotation,oo)}else xt.position.y=xt.userData.baseY+(Ve?0:Math.sin(lt*.72+_e)*.035);kr.publish(xt);const Mo=xt.userData.ring;Mo&&(D||xt.userData.wake)?Mo.visible=!1:Mo&&Mo.scale.setScalar(Ve?1:1+Math.sin(lt*1.5+_e)*.07)}Yo=0,wr.clear();const Lo=D&&!ue.current.launched,ei=Lo?0:Ve?1/0:lt-ue.current.at;let ys="none";for(let _e=0;_e<ka.length;_e++){const Ze=ka[_e],{unit:Ht,entry:jt,ship:xt,profile:Mo}=Va[_e];if(Ze.visible=!!xt&&!!jt,!xt||!jt)continue;const{launch:oo,at:ws,speed:xs}=jt,ko=((D?ei:lt)-ws)*xs;if(ko<0){Ze.visible=!1;continue}const jh=ko+oo.start,Dr=Ze.userData.rotor,pl=Va[_e].sample(lt,Ve,Dr&&!Ve?Math.sin(lt*.82+_e)*.035:0),bs=_2(oo,xt,pl,jh,Xn.get(oo.hostKey),xs,pl);if(Ze.visible=!!bs,!bs)continue;_e||(ys=ko<1.45?"deck":ko<oo.duration?"launch":"flight");const ml=ko<3.3;if(Ze.userData.atDeck=ml,!Lo&&ko<4){const Ih=be.smoothstep(ko,0,.69)*(1-be.smoothstep(ko,3.3,4));wr.set(oo.hostKey,Ih)}Ze.userData.ring&&(Ze.userData.ring.visible=!D&&!ml),bs.moving&&Go++,Su(Ze,bs),kr.publish(Ze),Xn.set(Ht.key,bs),Nl(Ze,bs.motionStrength),Dr&&(Dr.rotation.y=Ve||Lo?0:Math.max(0,ko)/xs*8.5*Mo.propulsorRate)}tl!==Go&&(tl=Go,It(_,"formationMoving",String(Go))),al!==ys&&(al=ys,It(_,"departure",ys)),Ec?.(At,Ua);const an=D?te.current===null?null:lt-te.current:B?null:lt%48;Yn.update(At,an,Ve,!D);const Pr=an===null?"stowed":Ve?"deployed":an<2.5?"lowering":an<13.5?"underway":an<16?"recovering":"stowed";sl!==Pr&&(sl=Pr,It(_,"shipBoat",Pr)),ds&&Uo.length===1&&(la.target.position.copy(Uo[0].position),la.position.copy(la.target.position).addScaledVector(gr,60)),vg(bh,lt,Ve,Xn),oc(On,lt,Ve),n1(mr,Gt,lt,Ve,Mh);const Mt=O.current;if(Gn&&(Gn.value=0),Mt?.kind==="seafloor"&&qo){const _e=qo.track(Mt.index,At);_e&&mt.follow(Mt.key,_e.point,_e.distance,_e.phi,_e.theta,lt)}else if(Mt?.kind==="wildlife"){const _e=yr.sample(Mt.choice.index);if(_e){const{point:Ze,radius:Ht,heading:jt,group:xt}=_e,Mo=Mt.choice.medium==="surface",oo=Mt.choice.medium==="ice"&&Mt.choice.kind==="penguin",ws=xt?oo?.82:1.06:Mo?.97:oo?1.32:1.22;mt.follow(Mt.key,Ze,Ht*(xt?3.72:3.92),ws,xt?.82:jt+(oo?.54:.69),lt),Gn&&Mo&&(Gn.value=1-be.smoothstep(De.position.distanceTo(Ze),Math.max(.52,Ht*5),Math.max(1.7,Ht*10))),!xt&&Tt!=="subsurface"&&!Mo&&(Yo=Ht*2,Js.copy(Ze))}}else if(Mt?.kind==="crew"||Mt?.kind==="boat"){const _e=Mt.role?Qs.track(Mt.id,At):Yn.track(Mt.id);_e&&(Mt.role&&(Yo=_e.height,Js.copy(_e.point)),mt.follow(Mt.key,_e.point,_e.distance,Mt.role?1.39:1.12,_e.yaw,lt))}else if(Mt?.kind==="aircraft"){const _e=ka[Mt.index];if(_e?.visible){const Ze=Wc[Mt.index]*_e.scale.x;gs.copy(_e.position),gs.y+=.074*Ze,mt.follow(Mt.key,gs,Ze*2.12,1.22,_e.rotation.y+.84,lt)}}else if(D&&I==="solo"&&Ut==="air"&&mt.automaticFlight&&ka[0]?.visible){const _e=ka[0],Ze=be.smoothstep(ei,2.8,6.9),Ht=Va[0].entry?.launch.vertical&&Va[0].entry.launch.deck[2]===0,jt=be.lerp(Ht?1.46:1.68,2.83,Ze),xt=Ht?.5+.32*Ze:2.48-.3*Ze;gs.copy(_e.position),gs.y+=.074,mt.follow("air-"+ue.current.run,gs,jt,1.245+.245*Ze,xt,lt)}qo?.update(De,At,Mt?.kind==="seafloor"?Mt.index:-1);const hl=De.position.y;if(Zs&&Ut==="surface"&&!Mt){const _e=Ea(De.position.x,-De.position.z,Ua),Ze=Uo[0],Ht=Ze?Ea(Ze.position.x,-Ze.position.z,Ua):0;De.position.y=Math.max(_e+.65,hl+.84*Ht+.16*_e)}if(Ym(Rc,Je,lt,Ve),Cp(vr,lt,Ve),Ks.seekLight(At),hs&&(hs.position.copy(De.position),hs.material.userData.skyClock.value=At),qn&&(qn.userData.clock.value=At),Un&&(Un.userData.clock.value=At),Vo.fog instanceof Qu&&Tt!=="subsurface"){De.getWorldDirection(Zc);const _e=Math.asin(Math.max(-1,Math.min(1,Zc.y)))*180/Math.PI;Vo.fog.density=i1(Je,_e,De.position.y),zr!==Vo.fog.density&&(zr=Vo.fog.density,It(_,"fogDensity",zr.toFixed(5)))}if(pr&&(pr.rotation.y=Ve?0:Math.sin(lt*.045)*.035,pr.position.x=Ve?0:Math.sin(lt*.08)*.12),fd(qa,lt,Ve,De.position),hr.visible&&Ec){gh.value=At;for(let _e=0;_e<Lc.length;_e++)up(Lc[_e],Tc);ds&&(Ve||lt-Gc>=.45)&&(o2(Tc),Gc=lt)}if(dr){for(let _e=0;_e<Gt.foamPatches.length;_e++){const Ze=Gt.foamPatches[_e],Ht=At*Rh+Ze.phaseOffset*.31,jt=be.euclideanModulo(Ze.x+ms.directionX*Ht+42,84)-42,xt=be.euclideanModulo(Ze.y+ms.directionY*Ht+42,84)-42,Mo=Q0(Gt,jt,xt,At)+.035;Xc.set(jt,Mo+(Zs?Ea(jt,xt,Ua):0),-xt),Kc.set(Ze.scale*(1.3+Gt.whitecapFraction),Ze.scale*.42,1),Hc.compose(Xc,Fh,Kc),dr.setMatrixAt(_e,Hc)}dr.instanceMatrix.needsUpdate=!0}yp(vh,lt,Ve),qn&&qn.position.copy(De.position).addScaledVector(yh,go.distance),Un&&Un.position.copy(De.position).addScaledVector(wh,go.distance),De.updateMatrixWorld(),Yn.cull(De);const dl=Rc.stormLight?.material,Cr=Je.stormLight;Qs.update(De,He.domElement.height,At,wr,Mt?.kind==="crew"?Mt.id:null,dl instanceof zt?(dl.opacity-Cr.baseOpacity)/Math.max(.001,Cr.peakOpacity-Cr.baseOpacity):0,Zs);let ti=0;Qc.multiplyMatrices(De.projectionMatrix,De.matrixWorldInverse);for(const _e of Vn)!_e.visible||!rc(_e.userData.formationUnit,Ut)||(tn.copy(_e.position).applyMatrix4(Qc),Math.abs(tn.x)<=1&&Math.abs(tn.y)<=1&&tn.z>=-1&&tn.z<=1&&(ti+=1));ol!==ti&&(ol=ti,It(_,"formationVisible",String(ti))),on=Yo?De.position.distanceTo(Js):1/0;const sn=on<Yo*10;if(ds){const _e=sn?Yo*5:Uo.length===1?3.1:15;if(_e!==Ic){Ic=_e;const Ze=la.shadow;Ze.bias=sn?-4e-6:-7e-5,Ze.normalBias=sn?Yo*.0035:Uo.length===1?.004:.012,Object.assign(Ze.camera,{left:-_e,right:_e,bottom:-_e,top:_e}),Ze.camera.updateProjectionMatrix(),!sn&&Uo.length>1&&(la.target.position.set(0,0,0),la.position.copy(gr).multiplyScalar(60))}sn&&(la.target.position.copy(Js),la.position.copy(Js).addScaledVector(gr,60))}if(Jc=De.position.y,cl(),Zn.invalidateFramebuffer(Zn.FRAMEBUFFER,Lh),De.position.y=hl,He.getContext().isContextLost()){fr();return}vs||Ar.submit(bo.status==="sampled-radial-native-color"||bo.status==="partial-core-only-budget"||Vn.length>=64),nl!==bo.status&&(nl=bo.status,It(_,"dreamGlowProfile",bo.status)),Sr!==bo.renderedSubjects&&(Sr=bo.renderedSubjects,It(_,"dreamGlowSources",String(Sr))),ur!==Ut&&(Ma.presented(),ur=Ut,It(_,"renderedLayer",Ut),It(_,"renderedTheme",P),It(_,"webgl","ready"),(D||B)&&Pe(!0))},Qn=Fu(ll);Ac=Qn.stop;const vs=Ve&&!B;mt.useRenderClock(!vs),vs&&(xo=()=>ll(0),ve.current=xo);function Jn(){$t=null,document.hidden||U.current||Oo?Qn.stop():vs?xo():Qn.start(),document.hidden||U.current||Oo||vs?Ma.pause():Ma.prepare(He,De,cr,to)}Pc=()=>{Kn?.dispose(),$c(),Jn()};const ul=()=>Jn();document.addEventListener("visibilitychange",ul),ne.current=Jn,Jn();const Eh=()=>{if(Bn||!_.clientWidth||!_.clientHeight||$n===_.clientWidth&&Wn===_.clientHeight&&He.getPixelRatio()===Ai(_,Tt))return;const Se=Ai(_,Tt);Tr(qa,Se,window.devicePixelRatio),f0(He,_.clientWidth,_.clientHeight,Se),$n=_.clientWidth,Wn=_.clientHeight,xo()},fl=new ResizeObserver(Eh);return fl.observe(_),()=>{Qn.stop(),mt.useRenderClock(!1),Ar.clear(),fl.disconnect(),ne.current=null,ve.current=null,rt.current=null,ot.current=null,He.domElement.removeEventListener("pointerdown",qc),He.domElement.removeEventListener("pointercancel",en),He.domElement.removeEventListener("pointerup",Vc),He.domElement.removeEventListener("pointermove",Yc),He.domElement.removeEventListener("webglcontextlost",Cc),He.domElement.removeEventListener("webglcontextrestored",Dc),document.removeEventListener("visibilitychange",ul),He.domElement.style.removeProperty("cursor"),H.current=()=>{},delete _.dataset.renderedLayer,delete _.dataset.renderedTheme,tr.current=null,delete _.dataset.seafloorResidents,Ks.refresh.paint=null,Kn?.dispose(),Nn.dispose(),bo.clearSubjects(),delete _.dataset.dreamGlowProfile,delete _.dataset.dreamGlowSources,delete _.dataset.watchkeepers,delete _.dataset.watchWeather,D&&window.removeEventListener("sea-whistle-state",jc),delete _.dataset.embarked,delete _.dataset.flightHost,delete _.dataset.departure,delete _.dataset.shipBoat,delete _.dataset.formationUnits,delete _.dataset.formationMoving,delete _.dataset.formationVisible,Ma.pause()}},[Y,us,nr,w,Na,e,B,I,D,t,a,m,G,xe,Re,S,P,Qe,Te,yo,wo,go,Ve,ba,Gt,Bo,Je,Oa,Xs,je]),Ae.useEffect(()=>()=>{const _=oe.current,Fe=K.current;if(In.current?.dispose(),In.current=null,ce.current?.dispose(),ce.current=null,Oe.current?.dispose(),Oe.current=null,L.current?.dispose(),L.current=null,_){const De=le.current,mt=re.current;De&&_.domElement.removeEventListener("webglcontextlost",De),mt&&_.domElement.removeEventListener("webglcontextrestored",mt),_.renderLists.dispose(),_.dispose(),_.forceContextLoss(),_.domElement.parentNode&&_.domElement.parentNode.removeChild(_.domElement)}oe.current=null,le.current=null,re.current=null,N.current=0,Q.current=0,he.current=!1,Fe&&delete Fe.dataset.webgl},[]);const fh=_=>{_.key!=="PageUp"&&_.key!=="PageDown"||(_.preventDefault(),Oa(Dl(Me,_.key==="PageUp"?-1:1)))},hh=Me==="subsurface"?Ba.activeBodyVisible?`${Kt==="sun"?"Sun":"Moon"} light is seen directly through the water surface—not as a reflection`:`${Kt==="sun"?"Sun":"Moon"} light does not pass the modeled water-and-weather sightline in this view`:wo.aboveHorizon?wo.aboveHorizon&&(Me==="surface"||Me==="air"||Me==="sky")?`The ${Kt} is direct; the broken facets on the water are its reflection`:`The ${Kt} is a direct sky sightline, not a reflection`:`The ${Kt} is not visible because it is below the horizon`,dh=v0(a,Je.fog.horizonDensity),xc=be.degToRad(yo.sun.azimuth-Be.heading),rr=_u(a,Me,Ft.counts.nebula,Je.fog.horizonDensity,Je.clouds.regime),bc=ju(P,a,Je.fog.horizonDensity),ph=Me==="stars"?bc.transmission:P==="light"?.21:.06,mh=$u(Me,Ro)*bc.exposure,_n=Me!=="subsurface"?An(Pn[P][a],P,a,Je.fog.horizonDensity).map(_=>`#${_.toString(16).padStart(6,"0")}`):null;return V.jsxs("div",{"data-sea-event":e??void 0,className:`battlefield-canvas layer-${Me}`,"data-hud-open":No??"none","data-plot-menu":Do?"open":"closed",onKeyDownCapture:_=>{_.key==="Escape"&&Do&&ra.current?.offsetParent&&(_.stopPropagation(),ir(),ra.current.focus())},"data-focused-subject":ee?.key,"data-starfield-seed":Ft.seed,"data-starfield-stars":Ft.stars.length,"data-starfield-near":Ft.counts.near,"data-starfield-far":Ft.counts.far,"data-starfield-still":Ft.counts.still,"data-starfield-swirling":Ft.counts.swirling,"data-starfield-field-stars":Ft.counts.field,"data-starfield-nebula-stars":Ft.counts.nebula,"data-sky-seed":ft,"data-system-id":st+"-"+ft,"data-primary-radius":Pt.plan.primary.radius,"data-system-planets":1+Pt.plan.siblings.length,"data-system-moons":2+Pt.plan.moons.length,"data-sky-rotation":Ft.skyRotation?.elements.join(","),"data-sky-painting":Z,"data-sky-renderer":W,"data-trial-drill":D?I:void 0,"data-starfield-nebulae":Ft.nebulae.length,"data-starfield-meshes":Ft.stars.length>0?Rr.maxMeshes:0,"data-starfield-occlusion":"scene-depth","data-starfield-appearance":Ft.appearance,"data-starfield-animation":Ve?"still":"alive-bounded-wander","data-sky-canopy":Me==="subsurface"?"subsurface":"faceted-pastel-gradient","data-sky-twilight-warmth":Me==="subsurface"?"0":v0(a,Je.fog.horizonDensity).toFixed(3),"data-time":a,"data-dream-emission":a==="day"?"off":Ve?"still":"breathing","data-dream-emission-halo":a==="day"?"none":"shape-derived-radial-convolution","data-dream-emission-fallback":"core-only-reduced-profile","data-dream-emission-occlusion":"scene-depth-fog-waves","data-dream-emission-max-halo-meshes":Pi.maxHaloMeshes,"data-dream-emission-halo-meshes":0,"data-weather-tier":Je.precipitation.tier,"data-fog-class":Je.fog.classification,"data-fog-banks":Je.fog.banks.length,"data-fog-density":Je.fog.horizonDensity.toFixed(5),"data-cloud-regime":Je.clouds.regime,"data-cloud-masses":Je.clouds.masses.length,"data-cloud-lobes":Je.clouds.lobeCount,"data-cloud-geometry":Je.clouds.masses.length?"cohesive-faceted-shells":"none","data-cloud-motion":Je.clouds.masses.length?Ve?"still":"bounded-drifting-breathing-morphing":"none","data-precipitation-presentation":Je.precipitation.presentation,"data-precipitation-source":"cloud-bases","data-precipitation-cells":Je.precipitation.cells.length,"data-precipitation-particle-size":Je.precipitation.particleSize.toFixed(2),"data-precipitation-fall-speed":Je.precipitation.fallSpeed.toFixed(2),"data-precipitation-streak-length":Je.precipitation.streakLength.toFixed(2),"data-precipitation-rendered":o!=="none"&&Ls(Me)?o:"none","data-precipitation-particles":Ls(Me)?Je.precipitation.particleCount:0,"data-rain-curtains":Ls(Me)?Je.precipitation.curtainCount:0,"data-storm-light":Je.stormLight.visible?"localized-non-flashing":"none","data-subsurface-aperture":Ba.surfaceApertureOpen?"open":"closed","data-celestial-visible":go.renderInScene?"true":"false","data-celestial-appearance":go.renderInScene?go.appearance:"not visible","data-celestial-reflection":yc?Kt:"none","data-moon-phase-geometry":Kt==="moon"?"illuminated-facets-only":"not-active","data-moon-dark-side":Kt==="moon"?"transparent":"not-active","data-wave-components":Gt.components.length,"data-wave-foam-patches":Gt.foamPatches.length,"data-wave-heading":Math.round(Gt.travelHeading),"data-wave-peak-to-trough":Gt.peakToTrough,"data-aurora":Ro?Bo.hemisphere:"none","data-aurora-bands":Ro?Bo.bands.length:0,"data-aurora-geometry":Ro?"domain-warp-spline-multiveils":"none","data-aurora-engine":Ro?"fastnoise-lite-domain-warp-mit-adaptation":"none","data-aurora-motion":Ro?Ve?"still":"snaking-wavering-breathing":"none","data-aurora-darkness":Bo.darknessMultiplier.toFixed(2),"data-render-scheduling":Ve?"event-driven":"animated","data-contact-domain":sr??"none","data-visible-unknown-contacts":jn.length,"data-habitat":Qe==="subsurface"?Ct.key:void 0,"data-seafloor":Qe==="subsurface"?ls.habitat.name:void 0,"data-fish-species":Qe==="subsurface"?Ct.fishLabel:void 0,"data-fish-schools":Qe==="subsurface"?Ln:void 0,"data-fish-individuals":Qe==="subsurface"?Ct.schoolCount+Ct.solitaryCount:void 0,"data-wildlife-groups":new Set(qt.map(_=>_.groupId)).size,"data-wildlife-individuals":qt.length,"data-wildlife-proximity":xa.proximityToLand,"data-wildlife-status":"environmental-nontactical","data-wildlife-engine":qt.length?"articulated-low-poly-wildlife":"none","data-wildlife-motion":qt.length?Ve?"active-pose-frozen":"bounded-route-active":"none","data-wildlife-route":qt.length?"coordinated-ecological-groups":"none","data-wildlife-resting-penguins":qt.filter(_=>_.kind==="penguin"&&_.restingPose).length,"data-wildlife-interaction":qt.length?"click-or-keyboard-greeting":"none","data-wildlife-last-reaction":Fo.memberId||"none",ref:K,role:"group",tabIndex:0,"aria-label":"Interactive three-dimensional tactical plot","aria-describedby":`battlefield-state-note sky-model-note environment-visual-note weather-visual-note contact-visual-note wave-visual-note${qt.length?" wildlife-visual-note":""}${Ft.stars.length>0||Ft.nebulae.length>0?" starfield-visual-note":""}${Ro?" aurora-visual-note":""}${Me==="subsurface"?" subsurface-optics-note":""}`,"aria-keyshortcuts":`ArrowLeft ArrowRight ArrowUp ArrowDown + - PageUp PageDown${_t?" F":""}`,onKeyDown:fh,children:[V.jsx("div",{ref:pe,className:"plot-framing-area","aria-hidden":"true",style:{position:"absolute",left:"var(--battlefield-safe-left, 0px)",right:"var(--battlefield-safe-right, 0px)",height:0,pointerEvents:"none"}}),V.jsx("div",{ref:ie,className:"fallback-scene","aria-hidden":"true",children:V.jsxs("div",{className:"fallback-layers",children:[_n&&V.jsx("div",{className:"fallback-warm-sky",style:{background:`radial-gradient(ellipse at ${50+85*Math.sin(xc)}% 95%, rgba(255,195,138,${dh*(.14+.18*Math.max(0,Math.cos(xc)))}), transparent 56%), linear-gradient(180deg, ${_n[0]}, ${_n[1]} 64%, ${_n[2]})`}}),V.jsxs("div",{className:"fallback-stars",style:{opacity:Wu(Me,a)},children:[!we&&rr>0&&V.jsx("div",{className:"fallback-night-wash",style:{opacity:rr*(1-ph),filter:`brightness(${mh**(1/2.2)})`},children:V.jsx("div",{style:{backgroundImage:d3,transform:ud(Be.heading,Be.elevation)}})}),lh]}),Kt==="sun"&&go.renderInScene&&Me!=="subsurface"&&V.jsx("div",{className:"fallback-sun","data-tangent":Df(go)*go.haloRadius/go.distance,style:{opacity:Me==="stars"?1:Math.exp(-((go.distance*Je.fog.horizonDensity)**2))},children:V.jsx("i",{style:{width:`${100*go.bodyRadius/go.haloRadius}%`}})}),Ro&&V.jsx("div",{className:"fallback-aurora",style:{mixBlendMode:"normal"},children:Bo.bands.map((_,Fe)=>V.jsx("i",{style:{left:`${Math.max(-105,Math.min(78,-23+_.x*.94))}%`,top:`${Math.max(-22,37-_.height*(Me==="surface"?.81:.78))}%`,width:`${Math.max(128,_.width*1.63)}%`,minWidth:0,height:`${Math.max(23,_.verticalSpan*4.6)}%`,WebkitMaskImage:"linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",maskImage:"linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",WebkitMaskComposite:"source-in",maskComposite:"intersect","--aurora-color":`#${_.color.toString(16).padStart(6,"0")}`,"--aurora-accent":`#${_.accentColor.toString(16).padStart(6,"0")}`,"--aurora-lower-edge":`#${_.lowerEdgeColor.toString(16).padStart(6,"0")}`,"--aurora-opacity":Math.min(.94,_.opacity*1.85)*af(_.layer),"--aurora-duration":`${Math.round(_.primaryPeriod)}s`,"--aurora-phase":`${-_.phase*3}s`,"--aurora-depth":`${(Fe-(Bo.bands.length-1)/2)*24}px`,"--aurora-tilt":`${_.tilt}rad`},children:V.jsx("canvas",{ref:h3,"data-phase":_.phase,"data-color":`#${_.color.toString(16).padStart(6,"0")}`,"data-accent":`#${_.accentColor.toString(16).padStart(6,"0")}`,"data-lower":`#${_.lowerEdgeColor.toString(16).padStart(6,"0")}`},_.phase)},Fe))}),V.jsx("div",{className:`fallback-clouds ${Je.clouds.regime}`,children:Je.clouds.masses.map((_,Fe)=>V.jsx("i",{style:{left:`${Math.max(-18,Math.min(92,46+_.x*1.75))}%`,top:`${Math.max(1,38-_.y*2.35)}%`,width:`${Math.max(11,_.scaleX*2.5)}%`,height:`${Math.max(5,_.scaleY*4.25)}%`,opacity:_.opacity,"--cloud-duration":`${Math.round(30+1/_.breathSpeed)}s`,"--cloud-drift-x":`${(Je.clouds.driftX>=0?1:-1)*(5+_.driftScale*3)}%`,"--cloud-phase":`${-_.phase*4}s`}},Fe))}),V.jsx("div",{className:`fallback-fog ${Je.fog.classification}`,children:Je.fog.banks.map((_,Fe)=>V.jsx("i",{style:{left:`${Math.max(-15,Math.min(95,50+_.x*1.8))}%`,top:`${46+Fe*6}%`,width:`${Math.max(24,_.scaleX*4)}%`,opacity:_.opacity,animationDelay:`${-_.phase*2}s`}},Fe))}),V.jsx("div",{className:"fallback-horizon"}),yc&&V.jsxs("div",{className:`fallback-celestial-reflection ${Kt}`,style:{opacity:Math.sqrt(ch)},children:[V.jsx("i",{}),V.jsx("i",{}),V.jsx("i",{}),V.jsx("i",{}),V.jsx("i",{})]}),V.jsx("div",{className:`fallback-waves ${f?"storm":o}`,style:{"--wave-duration":`${Math.max(2.8,8/Gt.components[0].angularSpeed)}s`}}),f&&h&&V.jsx("i",{className:"fallback-lightning"}),V.jsx("div",{className:"fallback-grid",style:{transform:`rotateX(64deg) rotateZ(${-Be.heading}deg)`}}),t!=="ocean"&&(Me==="air"||Me==="surface")&&Array.from({length:9},(_,Fe)=>V.jsx("i",{className:`ice-floe ice-${Fe+1}`},Fe)),ro,V.jsx("div",{className:"fallback-sea-life",children:Qe==="subsurface"&&Array.from({length:Ct.solitaryCount+Ln},(_,Fe)=>V.jsx("i",{className:Fe<Ct.solitaryCount?"solitary":"schooling",style:{left:`${12+Fe*23%76}%`,top:`${24+Fe*17%57}%`,animationDelay:`${-(Fe%9)*.7}s`}},Fe))}),V.jsxs("div",{className:"fallback-wildlife",children:[qt.map((_,Fe)=>_.medium==="ice"&&V.jsx("b",{className:"wildlife-support",style:{left:`${Math.max(4,Math.min(94,50+_.x*2.1))}%`,top:`${59+Fe*7%20}%`,transform:`translate(-24px, ${_.kind==="seal"?5:10}px)`}},`support-${_.id}`)),qt.map((_,Fe)=>V.jsx("i",{className:`wildlife-creature wildlife-${_.kind} wildlife-${_.medium}${_.restingPose?" wildlife-resting":""}${Fo.memberId===_.id?" reacting":""}`,onClick:()=>hc(_),style:{left:`${Math.max(4,Math.min(94,50+_.x*2.1))}%`,top:`${_.medium==="air"?Math.max(8,Math.min(52,55-_.y*3.8)):_.medium==="subsurface"?Math.max(38,Math.min(88,48+_.depth*8)):59+Fe*7%20}%`,"--wildlife-scale":Math.max(.46,Math.min(.66,.42+_.scale*.45)).toFixed(2),"--wildlife-duration":`${Math.round(10+1/_.speed)}s`,"--wildlife-delay":`${(-_.phase*2).toFixed(1)}s`}},`${_.groupId}-${_.id}-${Fo.memberId===_.id?Fo.nonce:0}`))]}),jn.map((_,Fe)=>V.jsx("i",{className:`fallback-contact contact-${_.domain}`,style:{left:`${Math.max(5,Math.min(94,50+_.x*2.9))}%`,top:`${_.domain==="air"?18+Fe*13%24:_.domain==="surface"?42+Fe*17%31:52+Fe*19%30}%`,transform:`scale(${_.scale}) rotate(${_.heading}rad)`}},`${_.domain}-${Fe}`)),o!=="none"&&Ls(Me)&&V.jsx("div",{className:`fallback-weather ${o} weather-tier-${Je.precipitation.tier} ${Je.precipitation.presentation}`,children:Je.precipitation.cells.map((_,Fe)=>V.jsx("i",{style:{left:`${Math.max(-8,Math.min(94,46+_.x*1.75-_.spreadX*1.35))}%`,top:`${Math.max(8,Math.min(46,47-_.cloudBaseY*2.35))}%`,width:`${Math.max(13,_.spreadX*2.7)}%`,"--weather-flake-size":`${Math.max(2.6,Je.precipitation.particleSize*.72).toFixed(1)}px`,"--weather-density":`${Math.max(6,29-Je.precipitation.tier*4.2).toFixed(1)}px`,"--weather-phase":`${-(Fe*.47+_.driftScale).toFixed(2)}s`}},Fe))})]})}),ee&&!(D&&Me==="surface"&&qe&&ye)&&V.jsxs("div",{className:"subject-controls",children:[En&&V.jsxs("button",{type:"button",onClick:()=>ar(En.index),"aria-label":"Follow "+En.name,children:[V.jsx(za,{name:"people"}),V.jsx("span",{children:En.name.split(" · ")[0]})]}),V.jsxs("button",{type:"button","aria-label":"Return to formation",onClick:()=>Y(null),children:[V.jsx("span",{children:ee.kind==="wildlife"?ee.choice.name:ee.label}),V.jsx(za,{name:"close"})]})]}),D&&V.jsxs("div",{className:"trial-nav",children:[V.jsx(qd,{heading:Be.heading,direction:Be.direction}),V.jsx(Ud,{heading:Be.heading,windHeading:y,speed:w,sea:n,elevation:Be.elevation}),Na.length>0&&(Me==="surface"||Me==="subsurface")&&V.jsxs("div",{className:"animal-controls",children:[V.jsxs("button",{className:"watch-life","aria-label":"Follow wildlife",type:"button",onClick:()=>{const _=Rn.findIndex(Fe=>Fe.index===ae);ar(Rn[(_+1)%Rn.length].index)},children:[V.jsx(za,{name:"animal"}),"Wildlife"]}),V.jsxs("label",{className:"wildlife-choices",children:[V.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:V.jsx("path",{d:"m4 6 4 4 4-4"})}),V.jsxs("select",{"aria-label":"Choose wildlife",value:ae,onChange:_=>ar(Number(_.target.value)),children:[V.jsx("option",{value:-1,children:"Return to formation"}),Rn.map(_=>V.jsx("option",{value:_.index,children:_.name},_.index))]})]})]}),Me==="subsurface"&&V.jsxs("div",{className:"animal-controls watch-controls seafloor-controls",children:[V.jsxs("button",{type:"button",className:"watch-life crew-button","aria-label":"Explore seafloor",onClick:()=>or(),children:[V.jsx(za,{name:"subsurface"}),"Seafloor"]}),V.jsxs("label",{className:"deck-picker",children:[V.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:V.jsx("path",{d:"m4 6 4 4 4-4"})}),V.jsxs("select",{"aria-label":"Seafloor life",value:ee?.kind==="seafloor"?ee.species??"site":"",onChange:_=>{const Fe=_.target.value;Fe?or(Fe==="site"?void 0:Fe):Y(null)},children:[V.jsx("option",{value:"",children:"Return to formation"}),V.jsx("option",{value:"site",children:ls.habitat.name}),uc&&V.jsx("option",{value:"shoal",children:"Reef shoal"}),ls.kinds.map(_=>V.jsx("option",{value:_,children:ta[_][0]},_))]})]})]}),Me==="surface"&&qe&&V.jsxs("div",{className:"animal-controls watch-controls",children:[V.jsxs("button",{className:"watch-life crew-button",type:"button","aria-label":ye?"Return to ship":"Follow deck crew",onClick:()=>fc(ye?"":"captain"),children:[V.jsx(za,{name:ye?"close":"people"}),ye&&ee&&ee.kind!=="wildlife"?ee.label:"Crew"]}),V.jsxs("label",{className:"deck-picker",children:[V.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:V.jsx("path",{d:"m4 6 4 4 4-4"})}),V.jsxs("select",{"aria-label":"Deck watch and departures",value:ye,onChange:_=>{_.target.value==="air"?(ke(),Oa("air")):_.target.value==="watch-flight"?ke(!0):_.target.value==="watch-boat"?te.current=Ie.current:fc(_.target.value)},children:[V.jsx("option",{value:"",children:"Return to ship"}),Object.entries(B2).map(([_,Fe])=>V.jsx("optgroup",{label:Fe,children:dt.filter(De=>De.duty===_).map(({id:De,title:mt})=>V.jsx("option",{value:De,children:mt},De))},_)),ee?.kind==="crew"&&!Ve&&V.jsxs("optgroup",{label:"Stay with crew",children:[V.jsx("option",{value:"watch-flight",children:"Watch takeoff"}),V.jsx("option",{value:"watch-boat",children:"Watch boat launch"})]}),V.jsxs("optgroup",{label:"Departures",children:[V.jsx("option",{value:"air",children:"Launch aircraft"}),V.jsxs("option",{value:"boat",children:["Deploy ",r0(qe).toLowerCase()]})]})]})]})]}),Me==="air"&&T&&!Ve&&V.jsxs("button",{className:"watch-life flight-again",type:"button","aria-label":"Replay launch from "+T,onClick:()=>ke(),children:[V.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:V.jsx("path",{d:"M3 11a9 9 0 1 1 2 7M3 4v7h7"})}),T]}),wo.aboveHorizon&&(Me==="sky"||Me==="stars")&&V.jsxs("button",{className:"watch-life find-body",type:"button",onClick:()=>{ze.current=Me==="stars",de.current?.navigation.findBody()},children:[V.jsx(za,{name:Kt==="sun"?"day":"moon"}),Kt==="sun"?"Find Sun":"Find Moon"]}),Me==="sky"&&Ro&&V.jsxs("button",{className:"watch-life find-aurora",type:"button",onClick:()=>de.current?.navigation.findAurora(),children:[V.jsx(za,{name:"wind"}),"Aurora"]}),V.jsx("div",{className:"trial-layers",role:"group","aria-label":"Camera",children:Ei.slice().reverse().map(_=>V.jsxs("button",{type:"button","aria-pressed":Me===_,onClick:()=>{O.current=null,se(null),ze.current=!1,_===Me?de.current?.navigation.recenter():Oa(_)},children:[V.jsx(za,{name:_}),_==="subsurface"?"Depths":_]},_))})]}),V.jsxs("button",{ref:ra,"aria-label":"Plot","aria-description":`Current layer: ${Me}`,type:"button",className:"mobile-plot-menu","aria-expanded":Do,"aria-controls":["plot-bearing","plot-contact-key","plot-celestial",...Me==="stars"||Me==="subsurface"?["plot-environment"]:[]].join(" "),onClick:()=>Do?ir():Nt(!0),children:[V.jsx("small",{children:Me}),"Plot"]}),V.jsxs("details",{id:"plot-bearing",className:"plot-data-readout",open:No==="plot",children:[V.jsxs("summary",{id:"tactical-heading",onClick:_=>{_.preventDefault(),fs("plot",No!=="plot")},children:[V.jsxs("span",{className:"hud-label-long",children:[Me.toUpperCase()," · PLOT"]}),V.jsx("span",{className:"hud-label-short",children:"VIEW"}),V.jsx("b",{"aria-hidden":"true"})]}),V.jsxs("div",{className:"plot-data-details",children:[V.jsx("strong",{children:"SIMULATION GRID N-04"}),V.jsx("div",{className:"depth-control",role:"group","aria-label":"Tactical plot view",children:Ei.map(_=>V.jsx("button",{type:"button","aria-pressed":Me===_,onClick:()=>Oa(_),children:_},_))}),V.jsx("p",{className:"plot-gesture-help",children:"Zoom out from the depths through Surface, Air and Sky to Stars. Reverse the scroll or pinch to come back."}),V.jsxs("div",{className:"plot-data-telemetry",children:[V.jsx("i",{"aria-hidden":"true",children:V.jsx("b",{style:{transform:`rotate(${Be.heading}deg)`}})}),V.jsxs("div",{children:[V.jsxs("span",{children:["VIEW · ",Me.toUpperCase()]}),V.jsxs("strong",{children:[String(Be.heading).padStart(3,"0"),"° ",Be.direction]}),V.jsxs("small",{children:["ELEVATION ",Be.elevation>=0?"+":"",Be.elevation,"° · RANGE ",Be.distance.toFixed(1)]})]})]}),_t&&V.jsxs("button",{className:"plot-focus-action",type:"button",onClick:()=>{ir(),K.current?.focus({preventScroll:!0}),de.current?.navigation.focus()},children:["Focus ",_t," ",V.jsx("kbd",{"aria-hidden":"true",children:"F"})]})]})]}),V.jsxs("details",{id:"plot-contact-key",className:"legend",open:No==="contacts",children:[V.jsxs("summary",{onClick:_=>{_.preventDefault(),fs("contacts",No!=="contacts")},children:[V.jsx("span",{className:"hud-label-long",children:"CONTACT KEY"}),V.jsx("span",{className:"hud-label-short",children:"KEY"}),V.jsx("b",{"aria-hidden":"true"})]}),V.jsxs("div",{className:"legend-items",children:[V.jsxs("span",{children:[V.jsx("i",{className:"friendly"})," FRIENDLY"]}),V.jsxs("span",{children:[V.jsx("i",{className:"unknown"})," UNKNOWN"]}),V.jsxs("span",{children:[V.jsx("i",{className:"objective"})," OBJECTIVE"]}),V.jsx("small",{children:vc})]})]}),V.jsx("p",{className:"visually-hidden","aria-live":"polite","aria-atomic":"true",children:no}),yo&&wo&&V.jsx(Gg,{celestial:yo,bodyKind:Kt,time:a,scenarioDate:To.calendarDate,viewHeading:Be.heading,currentPhaseContentActive:R,opticalAppearance:hh,open:No==="celestial",onOpenChange:_=>fs("celestial",_)}),Me==="stars"&&V.jsxs("details",{id:"plot-environment",className:"environment-readout star-environment-readout",open:No==="environment",children:[V.jsxs("summary",{onClick:_=>{_.preventDefault(),fs("environment",No!=="environment")},children:[V.jsx("strong",{className:"hud-label-long",children:"SKY LIGHTS"}),V.jsx("strong",{className:"hud-label-short",children:"STARS"}),V.jsx("b",{"aria-hidden":"true"})]}),V.jsxs("div",{className:"environment-readout-details",children:[V.jsxs("span",{children:[Ft.stars.length," VISIBLE LIGHTS · FULL STARFIELD"]}),V.jsx("small",{children:"Crystalline canopy · tactical contacts are omitted"})]})]}),Me==="subsurface"&&V.jsxs("details",{id:"plot-environment",className:"environment-readout life-environment-readout",open:No==="environment",children:[V.jsxs("summary",{onClick:_=>{_.preventDefault(),fs("environment",No!=="environment")},children:[V.jsx("strong",{className:"hud-label-long",children:"SUBSURFACE DATA"}),V.jsx("strong",{className:"hud-label-short",children:"SUBSEA"}),V.jsx("b",{"aria-hidden":"true"})]}),V.jsxs("div",{className:"environment-readout-details",children:[V.jsxs("span",{children:[Ct.fishLabel," · ",Ln," schools · ",Ct.schoolCount," fish · ",Ct.solitaryCount," foragers · ",qt.length," larger animals"]}),V.jsxs("label",{className:"bottom-survey",children:[V.jsx("span",{children:ls.habitat.name}),V.jsx("span",{"aria-hidden":"true",children:"⌄"}),V.jsxs("select",{"aria-label":"Explore seafloor",value:"",onChange:_=>{const Fe=_.target.value;Fe&&(fs("environment",!1),or(Fe==="site"?void 0:Fe))},children:[V.jsx("option",{value:"",children:"Explore seafloor"}),V.jsx("option",{value:"site",children:ls.habitat.name}),uc&&V.jsx("option",{value:"shoal",children:"Reef shoal"}),ls.kinds.map(_=>V.jsx("option",{value:_,children:ta[_][0]},_))]})]}),V.jsxs("small",{children:[Ct.depthLabel," · wildlife is non-tactical scenery · ",Ft.stars.length," brightness-qualified celestial points · ",Ba.description]})]})]}),V.jsx("span",{id:"battlefield-state-note",className:"visually-hidden",children:`Viewing ${Me}. Heading ${Be.heading} degrees ${Be.direction}; elevation ${Be.elevation} degrees. ${b}, ${t}, ${i}, ${a}. Weather: ${f?"storming with ":""}${o==="none"?Vd(s):`${Je.precipitation.presentation} ${o}`}. Wind travels toward ${y} degrees at ${w} knots; current travels toward ${x} degrees at ${p} knots; resulting waves travel toward ${Gt.travelHeading} degrees.${Je.stormLight.visible?" Static low-poly lightning geometry remains visible with localized, eased, non-flashing cloud-interior light.":""}${a==="day"?"":" Visible selected vessels, submarines, aircraft, and creatures retain crisp native-color silhouettes; supported WebGL rendering spreads their own colors softly into nearby darkness. Decorative modulation is disabled with reduced motion."}${Ro?" Aurora is visible and described separately.":""}${Me==="stars"?` Sky conditions: ${er.clarity}. The complete crystalline canopy remains present in every Stars view.`:""}${Me==="subsurface"?` ${Ct.depthLabel}. ${Ln} schools of ${Ct.fishLabel}, ${Ct.schoolCount} fish in all, and ${Ct.solitaryCount} foragers.`:""}`}),V.jsxs("span",{id:"environment-visual-note",className:"visually-hidden",children:["Scroll down or pinch your fingers together to rise from Subsurface through Surface, Air and Sky to Stars. Scroll up or spread your fingers to descend toward the ship and below the water. Change layers with Shift and scroll, a vertical two-finger swipe, Page Up and Page Down, or the labelled options in Plot. Drag or use arrow keys on the plot to rotate the current view.",_t&&` Double-click or double-tap the water, or press F on the plot, to frame your ${_t}.`]}),V.jsxs("span",{id:"weather-visual-note",className:"visually-hidden",children:[Je.description," ",a==="day"?"Dream emission is inactive in daylight.":"Visible vessels, submarines, aircraft, and creatures keep their native faceted cores. Supported WebGL rendering adds shape-derived, short-range colored light with depth and fog attenuation; reduced motion holds the light steady. The non-WebGL fallback preserves readable cores without decorative halos."]}),V.jsx("span",{id:"contact-visual-note",className:"visually-hidden",children:vc}),V.jsx("span",{id:"wave-visual-note",className:"visually-hidden",children:Gt.description}),qt.length>0&&V.jsxs(V.Fragment,{children:[V.jsx("button",{type:"button",className:"wildlife-keyboard-greet",onClick:rh,children:"Greet a visible animal"}),V.jsxs("span",{id:"wildlife-visual-note",className:"visually-hidden",children:[ih," Each moving detail follows a bounded ecological route. Birds coordinate flapping and gliding in squadrons, and marine pods travel together. Upright penguin details autonomously cycle through forming ranks, marching, left and right turns, inspection, about-face, saluting, foraging, and standing rest. Animals lie down only on supporting ice; never the whole group of penguins. Greeting a resting penguin prompts a grounded recovery, confused head scratch, and return to rest without spinning. Reduced motion holds a stable articulated pose. Every response is habitat-appropriate and changes no gameplay state."]})]}),V.jsx("span",{id:"wildlife-reaction-status",className:"visually-hidden",role:"status","aria-live":"polite","aria-atomic":"true",children:Fo.message}),Me==="subsurface"&&V.jsx("span",{id:"subsurface-optics-note",className:"visually-hidden",children:Ba.description}),Ro&&V.jsx("span",{id:"aurora-visual-note",className:"visually-hidden",children:Bo.description}),(Ft.stars.length>0||Ft.nebulae.length>0)&&V.jsxs("span",{id:"starfield-visual-note",className:"visually-hidden",children:[uh,rr>0&&" Clouds of interstellar dust and moving layers of brushwork cross the Milky Way behind the stars. Stars view reveals the full chart even in daylight."]})]})}const C3=Ae.memo(x3);export{C3 as default};
