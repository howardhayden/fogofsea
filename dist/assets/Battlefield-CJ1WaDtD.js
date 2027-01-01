import{r as Pe,j as Y}from"./interface-runtime-j-Q777Kj.js";import{p as $h,s as Ti,u as gl,a as Wh,v as Ri,b as If,c as _f,d as $f,w as Bh,e as Nh,f as Oh,g as qh,h as Uh,r as Vh,F as Ta,i as Vs,j as Yh,k as Gh,l as yl,m as qi,n as vl,o as Fr,q as Cn,S as Dn,t as Wf,x as Hh,y as Bf,z as Xh,A as wl,B as Kh,C as Zh,D as Qh,E as Jh,G as ed,H as td,I as Nf,J as y0,K as od,L as v0,M as ad,N as sd,O as nd,P as xl,Q as id,R as rd,T as cd,U as ld,V as Tr,W as Rr,X as fd,Y as ud,Z as hd,_ as bl}from"./navigationAudio-BQ1087rQ.js";import{B as pt,a as ct,d as nt,S as yt,A as Of,P as _a,V as te,h as ke,i as Ui,R as Os,L as qf,j as xa,C as Ie,k as It,l as Ft,m as Mt,n as Xt,F as Qe,o as dd,p as $a,I as Ia,e as $o,q as qs,r as Y0,D as Vt,s as Tn,t as wo,M as Ne,u as Ys,c as At,v as Uf,w as G0,U as Gs,x as Hs,y as pd,z as md,E as Vf,H as Yf,J as Vi,K as w0,g as ra,G as oo,N as Xs,O as gd,Q as cs,W as Gf,X as Hf,Y as as,Z as Xf,_ as H0,$ as yd,a0 as Kf,a1 as va,a2 as x0,a3 as Rs,a4 as vd,a5 as X0,a6 as K0,a7 as wd,a8 as Ml,T as xd,f as Zf,a9 as bd,aa as Md,ab as Qf,ac as Yi,ad as kd,ae as Sd,af as kl,ag as zd,ah as Ad,ai as Jf,aj as Pd,ak as eu,al as Cd,am as tu,an as Gi,ao as _s,ap as Sl,aq as Hi,ar as La,as as $s,at as b0,au as Dd,av as Z0,aw as ou,ax as M0,ay as au,az as k0,aA as Fd,aB as zl,aC as Td,aD as Rd,aE as Ld,aF as Ed,aG as jd,aH as Id,aI as _d,aJ as Al,aK as $d,aL as Wd,aM as Bd,aN as Nd}from"./three-renderer-BKAUQyqO.js";import{w as kn,P as su,A as S0,c as Li,e as Od,a as qd,b as Pl,I as Aa,H as Ud,T as Vd,d as Yd}from"./index-hfhb-FNw.js";import{s as vt,a as it,b as yn,c as Q0,d as nu,e as Gd,w as Hd,f as Xd,g as Kd,r as Cl,V as Ei,h as jo,v as Zd,i as Qd,j as Jd,k as e1,l as t1,m as o1,n as a1,o as s1,t as n1,u as i1,p as r1,q as Dl}from"./wildlife-C6fwhFDo.js";import{c as Fl}from"./liveSea-x5XnG19H.js";import"./sea-wasm-Ko6L7ZtZ.js";function c1(e,t,a){const{plan:s,frame:o}=e,n=s.siblings,r=new pt,i=new ct(new Float32Array(3*n.length),3).setUsage(nt),c=new ct(new Float32Array(3*n.length),3).setUsage(nt);r.setAttribute("position",i),r.setAttribute("radiance",c);const l=new yt({vertexShader:`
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
      }`,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Of}),f=new _a(r,l);f.frustumCulled=!1,f.name="wandering-planets",f.renderOrder=-19,t.add(f);const u=new te,h=new te,m=new te;return g=>{o.starVector(h,g);for(let M=0;M<n.length;M++){const p=n[M];$h(u,o,p,g);const w=u.length(),v=m.subVectors(u,h).length();u.divideScalar(w);const x=Math.acos(ke.clamp(u.dot(m)/v,-1,1)),b=(Math.sin(x)+(Math.PI-x)*Math.cos(x))/Math.PI,y=p.body.density<2500,d=b*p.body.albedo*(p.body.radius/v)**2*h.lengthSq()/(w*w),z=a*Math.min(1.2,Math.sqrt(Math.max(0,d*12e8)));i.setXYZ(M,u.x*300,u.y*300,u.z*300),c.setXYZ(M,z*(y?.74:1),z*.9,z*(y?1:.65))}i.needsUpdate=c.needsUpdate=!0}}function l1(e,t,a,s,o,n){const{frame:r,plan:i}=e,c=s.intensity,l=new te,f=new te,u=new te,h=new te,m=new te,g=new te,M=new te,p=r.x.clone().multiplyScalar(-i.observer.axis);p.y-=i.observer.body.radius;const w=new te(0,-i.observer.body.radius,0),v=[{centre:p,r:i.primary.radius},...i.moons.map(y=>({centre:new te,r:y.body.radius})),{centre:f,r:i.navigator.body.radius}],x=a?a.children[0].material.uniforms:null,b=x?.uTransit.value;return y=>{r.starVector(l,y),o.copy(l).normalize(),Ti(f,r,i.navigator,y),n.copy(f).normalize();const d=t?n:o,z=t?f.length():l.length(),S=t?i.navigator.body.radius:i.starRadius;g.copy(d).negate(),h.set(0,1,0),Math.abs(g.y)>.99999&&h.set(0,0,1),h.cross(g).normalize(),m.crossVectors(g,h),u.subVectors(l,f).normalize(),t&&x&&x.uSun.value.set(u.dot(h),u.dot(m),u.dot(g)),b&&b.set(0,0,0);let k=1,P=1;for(let A=0;A<v.length;A++){const{centre:D,r:C}=v[A];if(D===f&&t)continue;A>0&&D!==f&&Ti(D,r,i.moons[A-1],y);const L=D.dot(d);if(L>0&&L<z){const F=S*L/z,T=D.lengthSq()-L*L;if(T<(C+F)**2){const j=gl(F,C,Math.sqrt(Math.max(0,T)));b&&j<k&&b.set(D.dot(h)/F,D.dot(m)/F,C/F),k*=j}}}if(t)for(let A=0;A<v.length;A++){const D=A===v.length-1?w:v[A].centre,C=D===w?i.observer.body.radius:v[A].r;M.subVectors(D,f);const L=M.dot(u);if(L<=0)continue;const F=M.lengthSq()-L*L;F<(S+C)**2&&(P*=gl(S,C,Math.sqrt(Math.max(0,F))))}a&&x&&(a.visible=d.y>=0&&k>0,x.uEclipse.value=P),s.position.copy(s.target.position).addScaledVector(d,60),s.intensity=d.y<0?0:c*k*P}}function Xi(e){let t=e.next();for(;!t.done;)t=e.next();return t.value}const po=256;let Tl;function*f1(){if(kn){const f=kn.ocean_spectrum;for(;;){yield;const u=f();if(u)return new Uint8Array(kn.memory.buffer,u,po*po*4).slice()}}const e=po*po,t=Array.from({length:4},()=>new Float32Array(e)),[a,s,o,n]=t,r=Float32Array.from({length:po},(f,u)=>Math.sin(u*2*Math.PI/po)),i=po-1,c=f=>f-Math.floor(f);for(let f=1;f<=64;f++){f%4===1&&(yield);const u=5*Math.pow(7,c(f*.754877666)),h=(c(f*.569840296)-.5)*1.93,m=Math.round(u*Math.cos(h)),g=Math.round(u*Math.sin(h)),M=Math.round(po*c(f*.414213562*f)),p=1/u;for(let w=0;w<po;w++)for(let v=0,x=w*g+M;v<po;v++,x+=m){const b=w*po+v,y=r[x&i]*p,d=r[x+po/4&i]*p;a[b]+=m*d,s[b]+=g*d,o[b]+=y,n[b]+=(m*m+g*g)*y}}const l=new Uint8Array(e*4);for(const[f,u]of t.entries()){yield;let h=0;for(let g=0;g<e;g++)h+=u[g]**2;const m=42/Math.sqrt(h/e);for(let g=0;g<e;g++)l[g*4+f]=Math.round(ke.clamp(127.5+u[g]*m,0,255))}return l}function u1(){return Xi(iu())}function*iu(){const e=Tl??(yield*f1()),t=new Ui(Tl??=e,po,po);return t.name="wind-wave-slopes-height-curvature",t.wrapS=t.wrapT=Os,t.generateMipmaps=!0,t.minFilter=qf,t.magFilter=xa,t.needsUpdate=!0,t}const h1=new URL(""+new URL("painted-swells-Boitv_Wj.webp",import.meta.url).href,import.meta.url).href,d1={day:[203567,282986,2734255,13956337,16772543],dawn:[661814,1525603,6205881,13951974,16763015],dusk:[988723,1914967,5605788,16768206,16755558],night:[199195,600132,1668227,9026518,13035263]},p1=`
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
`,m1=`
        vec3 swellNormal=normalize(vec3(-seaSlope.x,1.,seaSlope.y));
        vec3 toSwell=vec3(seaPoint.x,seaPoint.z,-seaPoint.y)-cameraPosition;
        vec3 incident=dot(toSwell,toSwell)<1.e-10 ? vec3(0.,-1.,0.) : normalize(toSwell);
        vec3 swellRay=reflect(incident,swellNormal);
        // A trough below the horizon receives the horizon colour. The
        // actual perturbed normal gates the return at the waterline.
        vec3 horizonRay=vec3(swellRay.x,max(.001,swellRay.y),swellRay.z);
        seaVista=vistaRadiance(normalize(horizonRay));
`,g1=`
    // Keep a broad reflected image under the painted light and sparkle.
    // Break it up with the fine ripples, retaining the full Schlick term.
    float skyWeight=(.29+.23*seaClear)*(.79+.21*detail);
    #ifdef SEA_SURGE
      // A breaking bore can turn its face away from the underlying swell.
      skyWeight*=1.-.84*smoothstep(.15,1.8,bore);
    #endif
    reflected=mix(reflected,seaVista,skyWeight);
`,y1=e=>`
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
    reflected = mix(reflected, seaZenith, smoothstep(0.12, 0.87, elevation));${e?g1:""}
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
`;function v1(e,t,a,s,o,n,r){const i={value:0},c=e.userData.seaWindow={value:0},[l,f=l]=t.components,u=C=>new te(...t.components.map(C)),[h,m,g,M,p]=d1[a].map(C=>new Ie(C));o&&(h.lerp(m,.12),m.lerp(g,.07));const[w,v,x]=s.colors.map(C=>new Ie(C)),b=s.light?.direction??new te(0,1,0),y=Math.sqrt(ke.clamp(s.light?.brightness??0,0,1)),d=ke.smoothstep(s.atmosphere.fog.horizonDensity,.006,.042),z={clear:1,cumulus:.86,altocumulus:.78,stratocumulus:.54,stratus:.31,nimbostratus:.22,cumulonimbus:.14}[s.atmosphere.clouds.regime],S=(1-.82*d)*z,k=y*S*(a==="night"?.47:1),P=u1();e.addEventListener("dispose",()=>P.dispose()),e.forceSinglePass=!0;const A=a==="night"&&S>.3,D={value:null};return A&&typeof document<"u"&&n.bind(Wh,e,C=>{C.wrapS=Os},C=>{D.value=C,r?.()}),e.customProgramCacheKey=()=>(A?"ocean-reflected-sky-v2":"wind-driven-ocean-v1")+(Ri(e)?"-vista":""),e.onBeforeCompile=C=>{const L=Ri(e),F=L?`
varying vec3 seaVista;
`:"";if(L&&(C.uniforms.vistaProbe={value:L}),A){const[T,j,I,B]=If[s.painting??"tide"],{key:$,fill:Z}=_f(o?"light":"dark",a),N=W=>new Ie(W).multiply($).add(Z);C.defines={...C.defines,SEA_PAINTED_NIGHT:1},Object.assign(C.uniforms,{seaBrush:D,seaShift:{value:B},seaAurora:{value:s.aurora??0},seaInk:{value:N(T)},seaWash:{value:N(j)},seaFoil:{value:N(I)}})}Object.assign(C.uniforms,{seaTime:i,seaWindow:c,seaSpectrum:{value:P},seaKx:{value:u(T=>T.directionX*T.frequency)},seaKy:{value:u(T=>T.directionY*T.frequency)},seaSpeed:{value:u(T=>T.angularSpeed)},seaPhase:{value:u(T=>T.phase)},seaAmplitude:{value:u(T=>T.amplitude)},seaSteepness:{value:l.steepness},seaWind:{value:new Ft(f.directionX,f.directionY)},seaClear:{value:S},seaChop:{value:.54+l.steepness*.85+t.whitecapFraction*.26},seaWhitecaps:{value:t.whitecapFraction},seaInvHeight:{value:2/Math.max(.16,t.peakToTrough)},seaDeep:{value:h},seaBody:{value:m},seaShoulder:{value:g},seaCrest:{value:M},seaGlint:{value:p},seaSky:{value:v},seaZenith:{value:w},seaHorizon:{value:x},seaLuminary:{value:new It(b.x,-b.z,b.y,k)}}),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
`+p1+F+(L?$f:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
        seaPoint = transformed;
        #ifdef SEA_SURGE
          bore = surge;
        #endif
        seaSlope = swellSlope(position.xy) * (1.0 - smoothstep(34.0, 86.0, length(position.xy)));${L?m1:""}
      `),C.fragmentShader=C.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+F+y1(!!L)).replace("#include <map_fragment>","").replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>",`outgoingLight = oceanRadiance(getShadowMask());
 diffuseColor.a *= 1.-.58*seaWindow*(1.-smoothstep(.62,2.6,length(vViewPosition)));
#include <opaque_fragment>`).replace("#include <fog_fragment>",`#include <fog_fragment>
        #ifdef USE_FOG
          // Match the canopy's horizon haze before the outer mesh ends.
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(70.0, 168.0, length(seaPoint.xy)));
        #endif
      `)},typeof document<"u"&&n.bind(h1,e,C=>{C.wrapS=C.wrapT=Os,C.anisotropy=4},C=>{e.map=C,e.needsUpdate=!0,r?.()}),i}const ru=Math.PI*2,Zo=96;function*w1(e,t){const a=[];for(const[s,o,n,r,i]of[[.006,.149,.079,.037,.022],[-.038,.099,.074,.049,-.018],[.075,.108,.063,.046,.033],[.013,.027,.065,.089,.024],[-.142,.118,.049,.08,-.028],[.177,.085,.034,.082,.025]]){yield;const c=e.residents.filter(f=>{const u=.009+.52*f.size;return!f.refuge&&Math.abs(f.x-e.x-s)<=n+.012+u&&Math.abs(f.z-e.z-o)<=r+Math.abs(i)+.001+u}),l=new Float64Array(Zo*3);for(let f=0;f<Zo;f++){f===Zo/2&&(yield);const u=f*ru/Zo,h=s+n*Math.cos(u)+.011*Math.sin(u*3),m=o+r*Math.sin(u)+i*Math.cos(u);let g=e.y+t(h,m);for(const M of c){const p=M.x-e.x-h,w=M.z-e.z-m,v=.009+.52*M.size;if(p*p+w*w>v*v)continue;const x=M.kind==="table"?.55:M.kind==="boulder"?.66:M.kind==="staghorn"?.82:1;g=Math.max(g,M.y+M.size*x)}l[3*f]=e.x+h,l[3*f+1]=g+.009,l[3*f+2]=e.z+m}for(const f of[-1,1])for(let u=0;u<Zo*2;u++){const h=3*((Zo*2+f*u)%Zo),m=(h+Zo*3-3*f)%(Zo*3),g=Math.hypot(l[h]-l[m],l[h+2]-l[m+2]);l[h+1]=Math.max(l[h+1],l[m+1]-.78*g)}a.push(l)}return a}function Ms(e,t,a,s=!1){const o=e[(t+e.length-3)%e.length],n=e[t],r=e[(t+3)%e.length],i=e[(t+6)%e.length],c=r-o,l=2*o-5*n+4*r-i,f=3*(n-r)+i-o;return s?.5*(c+a*(2*l+3*f*a)):n+.5*a*(c+a*(l+a*f))}function x1(e,t,a,s,o){const{points:n,speed:r,offset:i,lane:c,drift:l}=t,f=a*r+i,u=(f+.157*Math.sin(4*f)+.048*Math.sin(7*f)+.015*Math.sin(e.phase+a*1.7))/ru,h=(u-Math.floor(u))*Zo,m=3*Math.floor(h),g=h-Math.floor(h),M=Ms(n,m,g,!0),p=Ms(n,m+1,g,!0),w=Ms(n,m+2,g,!0),v=Math.max(1e-5,Math.hypot(M,w)),x=c+.001*Math.sin(2.35*a+e.phase);return s.set(Ms(n,m,g)+x*w/v,Ms(n,m+1,g)+l+.0019*Math.sin(e.phase+a*2),Ms(n,m+2,g)-x*M/v),o&&(o.pitch=Math.atan2(p,v)*Math.sign(r)),Math.atan2(-w*r,M*r)}function b1(e){switch(e.kind){case"boulder":return .43*e.size;case"staghorn":return .235*e.size;case"table":return .162*e.size;case"fan":case"whip":return .14*e.size;default:return .32*e.size}}function M1(...e){return Xi(cu(...e))}function*cu(e,t,a,s){if(a<=0)return[];const o=[];for(const f of e.residents)f.y>t(f.x,f.z)+f.size*.19||f.size<.006||o.push(f);const n=new Float32Array(o.length),r=[];for(let f=0;f<o.length;f++){const u=o[f];n[f]=b1(u),u.size>=.012&&!u.stand&&!u.lookout&&(!s||u.z>e.z-.135)&&r.push(f)}const i=[],c=new Uint32Array(o.length);for(let f=0;f<r.length;f++){s&&(f&15)===0&&(yield);const u=r[f],h=o[u];let m=0;for(let g=0;g<o.length;g++){const M=o[g],p=.116+n[g];Math.abs(M.x-h.x)<p&&Math.abs(M.z-h.z)<p&&(c[m++]=g)}for(let g=f+1;g<r.length;g++){const M=r[g],p=o[M],w=p.x-h.x,v=p.z-h.z,x=w*w+v*v;if(x>.073*.073)continue;const b=Math.sqrt(x),y=b-n[u]-n[M];if(y<.0047||y>Math.min(.032,1.1*Math.max(h.size,p.size)))continue;const d=(n[u]+.5*y)/b,z=h.x+w*d,S=h.z+v*d,k=Math.min(.027,y);for(let P=-1;P<=1;P+=2){const A=P*w/b,D=-P*v/b;let C=!0,L=0;for(let T=0;T<m;T++){const j=c[T];if(j===u||j===M)continue;const I=o[j],B=I.x-z,$=I.z-S,Z=n[j]+.34*k;if(Math.abs(B)>Z+k*1.64||Math.abs($)>Z+k*1.64)continue;const N=B*D+$*A,W=B*A-$*D,Q=N-Math.max(-.36*k,Math.min(N,1.08*k));if(Q*Q+W*W<Z*Z){C=!1;break}N<0&&Math.abs(W)<Z+.37*k&&(L=1)}if(!C)continue;const F=L*.51+A*.65+(s?2.3*(S-e.z):0)+.11*Math.min(3,(h.size+p.size)*.5/k);i.push({x:z,z:S,y:t(z,S),size:k,sin:D,cos:A,yaw:Math.atan2(D,A),left:P===1?h:p,right:P===1?p:h,floor:t,score:F})}}}i.sort((f,u)=>u.score-f.score);const l=[];if(s)for(const f of o.some(u=>u.kind==="boulder")?[.021,.009,.007]:[.009,.007]){let u=-1/0,h;for(const m of i){if(l.some(M=>(M.x-m.x)**2+(M.z-m.z)**2<84e-5))continue;const g=m.score-2.4*Math.abs(Math.log(m.size/f));g>u&&(h=m,u=g)}if(h&&l.push(h),l.length===a)return l}for(const f of i)if(!l.some(u=>(u.x-f.x)**2+(u.z-f.z)**2<Math.max(.021,(u.size+f.size)*.8)**2)&&(l.push(f),l.length===a))break;return l}const ji=2*Math.PI,Rl=2.3999632;function k1(e,t,a,s){const o=vt(it(e,t,"reef sand"))()*ji,n=a/s,r=s+1,i=new Float32Array(r*r);for(let l=0;l<r;l++)for(let f=0;f<r;f++){const u=f*n-a/2,h=l*n-a/2,m=Math.sin(91*u-42*h+o+1.3*Math.sin(26*h+u*12)),g=Math.max(0,Math.min(1,(a/2-Math.hypot(u,h))/.06));i[l*r+f]=g*(.0014+22e-5*m+47e-5*Math.cos(21*u+17*h))}function c(l,f){const u=Math.max(0,Math.min(1,l/a+.5))*s,h=Math.max(0,Math.min(1,f/a+.5))*s,m=Math.min(s-1,Math.floor(u)),g=Math.min(s-1,Math.floor(h)),M=u-m,p=h-g,w=m+g*r,v=i[w+r],x=i[w+1];return M+p<1?p*v+M*x+(1-M-p)*i[w]:(1-M)*v+(1-p)*x+(M+p-1)*i[w+r+1]}return{homes:[],height:c,phase:o}}function*S1(e){const{site:t,habitat:a,kinds:s,id:o,seed:n,relief:r,specimens:i,span:c,plant:l}=e,f=vt(it(n,o,"coral accretion")),u=o==="equatorial-convergence",h=o==="western-tropical-passage",{height:m,phase:g}=r,M=D=>D[Math.floor(f()*D.length)],p=(D,C,L,F)=>l(t,D,C,L,F/c(D)),w=(D,C)=>{const L=Math.sin(39*D+g)+Math.sin(39*C+16*D)+.68*Math.cos(67*C-41*D);return u?L>.44?"fan":L<-.88?"sponge":"soft":h&&L>-.28?"table":L<(h?-1.32:-.93)?"boulder":"staghorn"},v=u?"sponge":"boulder",x=(D,C)=>t.y+m(D-t.x,C-t.z);function b(D,C,L,F,T,j){const I=p(D,C,L,F);return I.tint=Math.max(.016,Math.min(.984,j+.12*(f()-.5))),I.y=T,I}const y=u?.81:1;function d(D,C,L,F){const T=.5+.48*Math.cos(27*D-19*C+g)*Math.sin(13*D+33*C),j=w(D,C),I=x(D,C)-.075*L;b(v,D,C,L,I,T);let B=I+L*(u?.38:.32);const $=ji*f();F&&(D+=.1*L*Math.cos($),C+=.1*L*Math.sin($),b(v,D,C,L*.89,B,T),B+=L*.27,C<t.z+.054&&Math.sin(34*D+g)+Math.cos(37*C)>.37&&(b(v,D,C,L*.76,B,T-.13),B+=L*.258)),b(j==="boulder"&&!u?"staghorn":j,D,C,L*(.61+f()*.34),B,T);const N=F?6:4;for(let W=0;W<N;W++){const Q=$+Rl*W,X=L*(.2+.098*f()),ee=D+X*Math.cos(Q),ae=C+X*Math.sin(Q),ne=W===0||f()<.48?j:M(a.canopy),G=L*(.39+.31*f())*y,ce=B-L*(.052+.2*W/N);if(b(ne,ee,ae,G,ce,T+.24*Math.sin(Q)),W%2===0){const E=f()<.57?ne:M(a.understory);b(E,ee+.21*G*Math.cos(Q),ae+.21*G*Math.sin(Q),G*(.51+.4*f()),ce+.15*G,T+.22*Math.cos(Q))}}}for(let D=-5;D<=5;D++){yield;const C=g+D*2.19,L=.152+.036*Math.sin(C)+.018*f()-(D===0?.079:0);let F=0;for(let T=-.267;T<L;F++){const j=D*.056+.028*Math.sin(18*T+C)+.012*Math.cos(43*T+C)+.007*(f()-.5),I=(.054+.02*f())*(1-.44*Math.max(0,T+.06)/.25);if(j*j+T*T<.133){const B=T<.04||Math.sin(C+T*33)>.69;if(d(t.x+j,t.z+T,I,B),F%2===0||f()<.34){const $=(F%4===0?-1:1)*I*.52;d(t.x+j+$,t.z+T+.009,I*(.51+.34*f()),!1)}}T+=I*(.58+.18*f())}}yield;const z=t.residents.length;for(let D=0;D<z;D++){const C=t.residents[D];if(C.kind!==v||C.y>t.y+.003)continue;const L=ji*f();for(let F=0;F<3;F++){const T=L+F*Rl,j=C.x+Math.cos(T)*C.size*.448,I=C.z+Math.sin(T)*C.size*.448,B=M(F===2?a.apron:a.understory),$=Math.min(c(B),C.size*.48)*(.66+f()*.51);b(B,j,I,$,x(j,I)-$*.035,C.tint-.13)}}for(let D=0;D<14;D++){const C=g+1.74*D,L=t.x-.232+.035*D+.005*Math.sin(C),F=t.z+.155+.019*Math.sin(C*2),T=.022+.013*f();D%4!==2&&d(L,F,T,!1);for(let j=0;j<3;j++){const I=L+.012*Math.sin(C+j),B=F-.018+j*.019,$=u?M(a.canopy):h&&j===0?"table":"staghorn";b($,I,B,.024+.015*f(),x(I,B)-.001,.43+.36*Math.sin(C))}}const S=s.filter(D=>D!==a.visitor&&!["crab","lobster","shrimp"].includes(D));S.sort((D,C)=>c(C)-c(D));let k=-.186;for(const D of S){const C=c(D),L=t.x+k+.65*C,F=t.z+.226+.012*Math.sin(28*k+g);k+=1.3*C+.012;const T=l(t,D,L,F,1,!1,D==="fan"?.18:.42);T.lookout=!0,D==="boulder"&&(T.y-=.09*C);for(let j=0;j<8;j++){const I=.11+j*.413,B=L+Math.cos(I)*C*.82,$=F-Math.sin(I)*C*.82,Z=M(a.understory);p(Z,B,$,Math.min(c(Z),C*(.29+.33*f())))}i.set(D,T)}yield;const P=yield*cu(t,x,22,!0);yield,lu(e,t,P,f),yield,(yield*w1(t,m)).forEach((D,C)=>{const L=C<4?17:9,F=[1.18,3.58,3.72,.53,2.45,4.3][C];for(let T=0;T<L;T++){const j=p(a.visitor,t.x,t.z,c(a.visitor)*(.88+.46*f()));j.path={points:D,guide:C===0&&T===8,speed:(C%2?1:-1)*(.29+C*.021),offset:F+.085*T+.066*f(),lane:(f()-.5)*.012,drift:f()*.014}}})}function lu(e,t,a,s){const{habitat:o,plant:n,specimens:r,relief:i,site:c,span:l}=e;let f=-1/0;const u=o.fauna.filter(h=>h==="lobster"||h==="crab"||h==="shrimp").sort((h,m)=>l(m)-l(h));for(let h=0;h<a.length;h++){const m=a[h],g=u[(h+(t===c?0:i.homes.length))%u.length];i.homes.push(m);const M=!r.has(g),p=n(t,g,m.x,m.z,M?1:Math.min(1,.65*m.size/l(g)),!1,m.yaw-(g==="crab"?1:1.18));p.refuge={home:m,side:s()-.5,reach:.48,lift:0,period:7+s()*6,offset:M?.13:s()},M&&r.set(g,p);const w=m.size>.016?5:3;for(let v=0;v<w;v++){const x=n(t,o.visitor,m.x,m.z,.83+.4*s());if(x.refuge={home:m,side:(v%2?1:-1)*(.25+s()*.58),reach:1.08+s()*.98,lift:.43+s()*.79,offset:(v/w+.17*s()+h*.29)%1,period:3.8+s()*3.3},t===c&&v===1){const b=x.refuge,y=m.size*b.reach,d=m.size*b.side;let z=x.size*3;for(let k=0;k<t.residents.length;k++){const P=t.residents[k],A=P.x-m.x,D=P.z-m.z;if(P.refuge||A*A+D*D>(y*2+P.size+z)**2)continue;const C=A*m.sin+D*m.cos,L=Math.min(1,Math.max(0,C/y)),F=A*m.cos-D*m.sin-d*L*L,T=m.y+m.size*(.3+b.lift*L*L),j=Math.max(0,P.y-T,T-P.y-.75*P.size),I=Math.sqrt(F*F+(C-y*L)**2+j*j)-P.size*.44;z=Math.min(z,I)}const S=z/x.size+.28*m.cos-.28*Math.abs(b.side);S>f&&(f=S,r.set(o.visitor,x))}}}}function*z1(e,t){const a=vt(it(e.seed,e.id,"outer reef")),s=e.habitat.canopy;for(let o=1;o<t.length;o++){(o&31)===1&&(yield);const n=t[o];if(o>25&&(n.rx<.54||a()>.24))continue;const r=n.angle+a()*ji,i=.44*Math.min(n.rx,n.rz),c=n.x+i*Math.sin(r),l=n.z+i*Math.cos(r);for(let f=0;f<26;f++){const u=(f-12)*.009,h=.023*Math.sin(f*.84)+a()*.022,m=s[(o+Math.floor(f/3))%s.length],g=c+u*Math.cos(r)+h*Math.sin(r),M=l-u*Math.sin(r)+h*Math.cos(r);Math.hypot(g-n.x,M-n.z)<.64*Math.min(n.rx,n.rz)&&e.plant(n,m,g,M,.57+.72*a())}lu(e,n,M1(n,()=>n.y,1,!1),a)}}const Do=2.86/148,ss={penguin:[.89,1.19,1.42,1.09,0],seal:[1.77,2.58,2.287,1.31,-.05],whale:[12.2,16.1,3.492,1.98,-.19],dolphin:[2.31,3.15,2.613,1.48,-.24],shark:[2.45,3.85,2.601,1.46,-.29],seabird:[1.72,2.52,2.41,1.36,0],shorebird:[.61,.93,2.41,1.36,0],turtle:[1.07,1.49,1.982,1.28,0],manta:[3.61,5.96,3.422,1.94,-.22],orca:[5.43,7.81,2.478,1.47,-.29],fish:[.37,.58,1.052,.59,-.09],ray:[1.46,2.31,1.706,.93,-.11],solitary:[.83,1.21,1.052,.59,-.09]};function z0(e,t){const[a,s,o]=ss[e];return(a+(s-a)*t)*Do/o}const oa={damsel:["Damselfish",.143],anthias:["Anthias",.166],wrasse:["Wrasse",.21],arcticCod:["Arctic cod",.18],notothen:["Antarctic rockcod",.26],staghorn:["Branching coral",1.75],table:["Table coral",2.3],boulder:["Boulder coral",2.5],fan:["Sea fan",1.15],sponge:["Tube sponge",.85],vase:["Glass sponge",1.25],whip:["Sea whip",1.35],soft:["Soft coral",.75],kelp:["Oarweed",4.1],sugar:["Sugar kelp",3.7],red:["Red algae",.54],grass:["Neptune grass",1.05],wrack:["Brown algae",.85],halimeda:["Halimeda",.34],crab:["Crab",.24],lobster:["Spiny lobster",.68],shrimp:["Shrimp",.18],star:["Sea star",.35],brittle:["Brittle star",.27],cucumber:["Sea cucumber",.32],urchin:["Sea urchin",.19],anemone:["Anemone",.29]},Ll={"pelagic-island-arc":{name:"Volcanic reef",visitor:"damsel",rock:6838131,sand:8893857,canopy:["boulder","staghorn","boulder","staghorn"],understory:["halimeda","sponge","boulder"],apron:["halimeda","urchin","cucumber"],fauna:["lobster","crab","anemone","shrimp","star","urchin","cucumber"]},"western-tropical-passage":{name:"Table reef",visitor:"damsel",rock:9528946,sand:10144697,canopy:["table","staghorn","table","fan","boulder"],understory:["soft","sponge","halimeda","staghorn"],apron:["cucumber","halimeda","star"],fauna:["anemone","lobster","crab","urchin","star","shrimp","cucumber"]},"equatorial-convergence":{name:"Channel wall",visitor:"anthias",rock:5850481,sand:5867932,canopy:["fan","whip","fan","sponge"],understory:["soft","sponge","whip"],apron:["brittle","star","cucumber"],fauna:["shrimp","anemone","brittle","crab","star","cucumber"]},"temperate-strait":{name:"Seagrass meadow",visitor:"wrasse",rock:8474727,sand:7904136,canopy:["wrack","fan","wrack","grass"],understory:["red","sponge","soft","wrack"],apron:["grass","grass","grass","cucumber"],fauna:["crab","anemone","urchin","shrimp","star","cucumber"]},"boreal-ice-gate":{name:"Kelp forest",visitor:"arcticCod",rock:5459567,sand:6065297,canopy:["kelp","sugar","kelp","kelp"],understory:["red","sugar","red","soft"],apron:["brittle","urchin","star"],fauna:["urchin","crab","anemone","star","brittle","shrimp"]},"polar-archipelago":{name:"Arctic kelp beds",visitor:"arcticCod",rock:5655398,sand:4880790,canopy:["sugar","sugar","kelp"],understory:["red","red","soft","sugar"],apron:["brittle","cucumber","star"],fauna:["anemone","star","urchin","shrimp","brittle","cucumber"]},"southern-ice-margin":{name:"Slope gardens",visitor:"notothen",rock:5261173,sand:4675705,canopy:["fan","whip","vase","fan"],understory:["vase","soft","whip"],apron:["cucumber","brittle","star"],fauna:["brittle","shrimp","anemone","star","cucumber","urchin"]},"austral-research-corridor":{name:"Sponge gardens",visitor:"notothen",rock:6378612,sand:5539995,canopy:["vase","vase","soft","fan"],understory:["soft","whip","vase"],apron:["star","cucumber","brittle"],fauna:["star","anemone","brittle","shrimp","urchin","cucumber"]}};function J0(e){const t={"reef-shelf":"pelagic-island-arc","pelagic-deep":"equatorial-convergence","temperate-channel":"temperate-strait","polar-shelf":"boreal-ice-gate","polar-trench":"southern-ice-margin","glacial-sound":"austral-research-corridor"}[e.key],a=e.regionId&&Object.hasOwn(Ll,e.regionId)?e.regionId:t,s=Ll[a],o=[...new Set([...s.canopy,...s.understory,...s.fauna,...s.apron,s.visitor])];return{id:a,habitat:s,kinds:o}}const A0=72,P0=184,Ho=A0/P0,cn=2*Math.PI;function vn(e,t){return Math.abs(e-1.65-1.1*Math.sin(t*.21))}function wn(e,t,a){const s=.09*Math.sin(.73*t+Math.cos(a*.56))+.09*Math.cos(1.28*a+t*.16)+.15*Math.sin(.24*t-.28*a);if(e.seabedY!==null)return e.seabedY+s;const o=Math.max(0,1-vn(t,a)/4.7);return(e.key==="polar-trench"?-8.45:-7.05)+s-15*o*o}function Lr(e,t,a){const s=Math.floor(t/Ho)*Ho,o=Math.floor(a/Ho)*Ho,n=(t-s)/Ho,r=(a-o)/Ho,i=wn(e,s,o+Ho),c=wn(e,s+Ho,o);return n+r<=1?i*r+c*n+(1-n-r)*wn(e,s,o):i*(1-n)+c*(1-r)+(n+r-1)*wn(e,s+Ho,o+Ho)}const Sn=.86,ea=104;function si(e,t,a){const s=Math.max(0,Math.min(1,(.43-Math.hypot(e,t))/.1)),o=Math.max(0,Math.min(1,(t-.04)*28)),n=Math.max(0,Math.min(1,(.083-t)*4.3)),r=e+.051*Math.sin(t*25+e*7),i=.42+.19*Math.cos(38*r)+.26*Math.sin(41*t+15*e)+.13*Math.sin(88*r-37*t),c=.39*Math.sin(125*e+41*t)*Math.cos(94*t)+.22*Math.sin(55*t-86*e),l=a==="temperate-channel"?.36:a==="polar-shelf"?.56:a==="glacial-sound"?.73:1;return s*(.002+.002*(1-.88*o)*c+l*n*(.033+.106*i))}function A1(e,t,a){const s=Sn/ea,o=Math.floor(e/s)*s,n=Math.floor(t/s)*s,r=(e-o)/s,i=(t-n)/s,c=si(o,n+s,a),l=si(o+s,n,a);return r+i<1?i*c+r*l+(1-r-i)*si(o,n,a):(1-r)*c+(1-i)*l+(r+i-1)*si(o+s,n+s,a)}function*P1(e,t){const{id:a,habitat:s,kinds:o}=J0(e),n=vt(it(t,a,"rock garden")),r=d=>d[Math.floor(n()*d.length)],i=[],c=[],l=new Map,f=e.seabedY===null,u=e.key==="polar-shelf",h=e.season==="summer",m=f?7.8:4.44,g=3.59;function M(d,z,S,k,P,A){const D=Lr(e,d,z),C=Math.min(-5.04,D+P),L={x:d,y:C,z,rx:S,rz:k,rise:C-D,angle:A,residents:[]};return i.push(L),L}function p(d,z,S,k,P,A=!1,D=n()*cn,C=!1){const L=P*oa[z][1]*Do,F=A?Lr(e,S,k):d.y+(d===w?b(S-m,k-g):0),T={kind:z,x:S,z:k,size:L,heading:D,stand:C,y:F-L*(s.fauna.includes(z)?.009:.041),phase:n()*cn,tint:n(),id:c.length};return d.residents.push(T),c.push(T),T}const w=M(m,g,.81,.76,.95,.08),v=a==="temperate-strait",x=e.key==="reef-shelf"||e.key==="pelagic-deep"?k1(t,a,Sn,ea):void 0,b=x?.height??((d,z)=>A1(d,z,e.key)),y=x&&{site:w,habitat:s,kinds:o,id:a,seed:t,relief:x,specimens:l,plant:p,span:d=>oa[d][1]*Do};if(y)yield,yield*S1(y);else{const d=u?1.28:1,z=u?.026:v?.019:.031;for(let F=0;F<13;F++)for(let T=-10;T<=10;T++){const j=(T+n()*.81-.4)*z,I=.045-.028*(F+n()*.73),B=Math.sin(17*I)*.052-.023;if(Math.abs(j-B)<.045&&F<7||j*j+I*I>.345*.345)continue;const $=j<-.084+.061*Math.cos(14*I),Z=v&&!$?"grass":s.canopy[(Math.floor((j+.47)*8)+Math.floor(3*Math.sin(F*.23))+s.canopy.length)%s.canopy.length],N=r(s.understory),W=n()<.74||F>7;p(w,W?Z:N,m+j,g+I,(.76+n()*.63)*d*(F<2?.74:1))}const S=o.filter(F=>F!==s.visitor).sort((F,T)=>oa[F][1]-oa[T][1]);let k=0;const P=S.map(F=>{const T=oa[F][1]*Do*(u?.42:.65)+.006;k+=T;const j=k;return k+=T,j});S.forEach((F,T)=>{const j=P[T]-k*.5,I=.115+Math.cos(19*j)*.027,B=p(w,F,m+j,g+I,1,!1,F==="fan"?.18:F==="crab"?-.53:.42);l.set(F,B)});for(let F=0;F<142;F++){const T=n()*cn,j=.16+n()*.215,I=j*Math.cos(T),B=j*Math.sin(T);B<.025||B<.18&&Math.abs(I)<k*.55||Math.abs(I)<.07&&B<.34||p(w,n()<.48?r(s.fauna):r(s.understory),m+I,g+B,.7+n()*.65)}for(let F=0;F<550;F++){const T=F*2.4,j=.38*Math.sqrt(n()),I=j*Math.cos(T),B=j*Math.sin(T);if(B>.05&&B<.18&&Math.abs(I)<k*.54||B>.18&&Math.abs(I)<.065&&n()>.3)continue;const $=v&&I>-.08?"grass":r(B>.13?s.apron:s.understory);p(w,n()<.26?r(s.fauna):$,m+I,g+B,.46+n()*.78)}const A=s.visitor,D=A==="notothen",C=D?8:v?11:u?18:28,L=vt(it(t,a,"reef-visitors"));for(let F=0;F<C;F++){const T=m+(L()-.5)*(D?.35:.21),j=g+(D?.085:.052)+(L()-.5)*.078,I=p(w,A,T,j,.76+L()*.46,!1,0);I.y=w.y+(D?.024:u?.145:.084)+L()*(D?.017:.046),F===0&&l.set(A,I)}if(v)for(let F=0;F<1950;F++){(F&511)===0&&(yield);const T=.091+.19*Math.sin(F*2.4)*Math.sqrt(n()),j=-.083+.193*Math.cos(F*2.4)*Math.sqrt(n());j<.075+.026*Math.cos(27*T)&&T*T+j*j<.34*.34&&p(w,"grass",m+T,g+j,.7+.72*n())}}yield;for(let d=0;d<25;d++){const z=d*2.4,S=.78+.92*(d/25)+n()*.14,k=m+Math.cos(z)*S,P=g+Math.sin(z)*S*.87;if(f&&vn(k,P)<4.2)continue;const A=.36+.27*n(),D=(1.07-.52*d/25)*(.58+.41*n()),C=M(k,P,A,A*.86,D,z);C.y=Math.min(C.y,w.y-.07-.34*d/25),C.rise=C.y-Lr(e,k,P);const L=r(s.canopy);for(let F=0;F<15;F++){const T=k+.49*A*Math.sin(2.4*F)*Math.sqrt(n()),j=P+.46*A*Math.cos(2.4*F)*Math.sqrt(n()),I=F%3===0?r(s.understory):L,B=(.061+.121*n())*(v?.72:1);p(C,I,T,j,B/(oa[I][1]*Do),!1,n()*cn,!0),F%4===0&&p(C,r(s.fauna),T+.02,j+.025,.78+.39*n())}}for(let d=-12;d<=12;d++)for(let z=-12;z<=12;z++){z===-12&&(yield);const S=1.88*(d+.72*(n()-.5)),k=1.88*(z+.72*(n()-.5));if(Math.hypot(S-m,k-g)<2.1||Math.hypot(S,k)>23||f&&vn(S,k)<4.45)continue;const A=.42*Math.sin(.57*S+.2*k)+.25*Math.cos(1.08*k-.23*S);if(n()>.76+A*.57)continue;const D=.58+.41*n()+.24*A,C=2+Math.floor(3*n()),L=2.1+.52*Math.sin(.38*S+.15*k),F=r(s.canopy);for(let T=0;T<C;T++){const j=L+.93*n()+T*2.4,I=T===0?0:D*(.75+.52*n()),B=D*(T===0?1:.29+.43*n()),$=B*(.62+.41*n()),Z=S+Math.sin(j)*I,N=k+Math.cos(j)*I;if(f&&vn(Z,N)<4.35||Math.hypot(Z-m,N-g)<1.06)continue;const W=M(Z,N,B,$,B*(.29+.62*n())+.032,L+n()*.42),Q=n()<.72?F:r(s.canopy),X=T?5:10,ee=u&&!h?.86:1;for(let ne=0;ne<X;ne++){const G=ne*2.4+n()*.33,ce=Math.sqrt(n())*.52*Math.min(B,$),E=Z+Math.cos(G)*ce,q=N+Math.sin(G)*ce,K=ne===1?r(s.fauna):ne%4===3?r(s.understory):Q;p(W,K,E,q,(.73+.66*n())*ee)}const ae=T?7:16;for(let ne=0;ne<ae;ne++){const G=ne*2.4+.21*n(),ce=Math.sqrt((ne+.33)/ae),E=Math.cos(G)*ce*.64*B,q=Math.sin(G)*ce*.62*$,K=Z+E*Math.cos(W.angle)+q*Math.sin(W.angle),le=N+q*Math.cos(W.angle)-E*Math.sin(W.angle),re=ne%4===0?r(s.canopy):Q,ue=(.21+.27*n())*Math.min(.7,B),Se=re==="grass"||re==="wrack"||re==="whip"?ue*.53:ue;p(W,re,K,le,Se*ee/(oa[re][1]*Do),!1,n()*cn,!0)}if(!T)for(let ne=0;ne<8;ne++){const G=Z+B*(1.11+n()*.49),ce=N+$*(n()-.5)*1.9;f&&vn(G,ce)<4||p(W,r(s.apron),G,ce,.72+.5*n(),!0)}}}return y&&(yield*z1(y,i)),{id:a,habitat:s,kinds:o,site:w,outcrops:i,residents:c,specimens:l,surface:b,homes:x?.homes??[]}}function C1(e,t){const a=vt(e),s=[],o=[],n=new Ie(5451607),r=new Ie(7423586),i=new Ie(16770743),c=t?[11557498,14847860,14522753,10906006]:[6721398,9088637,12813166,11433365];function l(u,h,m){const g=.85+.15*a();for(const M of[u,h,m])s.push(M.x,M.y,M.z),o.push(M.c.r*g,M.c.g*g,M.c.b*g)}for(let u=0;u<2;u++){const h=4-u,m=2*Math.PI/h,g=a()*2*Math.PI;for(let M=0;M<h;M++){const p=m*(1.01+a()*.56),w=g+M*m+.28*a(),v=u?-.31-.18*a():-.023+.053*a(),x=(a()-.5)*.24,b=(t?.39:.28)+.36*a(),y=new Ie(c[Math.floor(a()*c.length)]),d=y.clone().lerp(i,.48+.46*a()),z=4-M%2;let S=[];for(let k=0;k<=z+1;k++){const P=k===0||k===z+1,A=(k+(P?0:(a()-.5)*.42))/(z+1),D=w+A*p,C=Math.cos(D),L=Math.sin(D),F=(W,Q,X)=>({x:W*C,y:Q,z:W*L,c:X}),T=v+x*(A-.5)+.055*Math.sin(D*5)+.046*(a()-.5),j=.585+.16*u,I=.79+.28*u+.11*a(),B=I+.065+b*Math.sin(Math.PI*A)*(.63+.46*a()),$=T-.052+a()*.093,Z=F(j,Math.min(-.13,T-.14),r),N=P?[Z]:[Z,F(I,T+.077,y),F(B-.047,$,d),F(B,$-.052-.04*a(),y),F(j+.08,T-.31,n)];for(let W=0;W<4&&k>0;W++)P||l(S[W]??S[0],N[W],N[W+1]),k>1&&l(S[W],N[W+1]??N[0],S[W+1]);S=N}}}const f=new pt;return f.setAttribute("position",new Qe(s,3)),f.setAttribute("color",new Qe(o,3)),f.computeVertexNormals(),f}function*D1(e,t,a,s){const o=t.id==="western-tropical-passage";if(!o&&t.id!=="pelagic-island-arc")return[];const n=vt(it(t.id,s,"reef banks")),r=[[],[],[]];for(let g=1;g<t.outcrops.length;g++)r[Math.floor(n()*r.length)].push(t.outcrops[g]);const i=new Mt,c=new te,l=new Ie(11589626),f=new Ie(16766119),u=new Ie,h=2*Math.PI*n(),m=[];for(const[g,M]of r.entries()){if(!M.length)continue;yield;const p=C1(it(s,"plates",g),o),w=new Xt(p,a,M.length);w.name="reef-bank-"+g;for(const[v,x]of M.entries()){i.makeRotationY(x.angle).scale(c.set(x.rx,x.rise,x.rz)).setPosition(x.x,x.y,x.z),w.setMatrixAt(v,i);const b=.5+.32*Math.cos(.83*x.x+.38*x.z+h)+.18*Math.sin(.73*x.z-.57*x.x);w.setColorAt(v,u.copy(l).lerp(f,b).multiplyScalar(.79+.21*n()))}e.add(w),m.push(w)}return m}function F1(){const e=[],t=new dd,a=new te,s=new te,o=new te,n=new te,r=new te,i=new te,c=[0,-.32,.32,-.65,.65,-1,1,-1.56,1.56,2.2,-2.2,Math.PI],l={id:-1,theta:0,phi:0},f=[new te,new te,new te,new te,new te];function u(h,m,g,M,p,w){const v=w[M.id*2],x=w[M.id*2+1],b=h.x-M.x,y=h.z-M.z;if(t.origin.set(v*b-x*y,h.y-M.y,x*b+v*y).divideScalar(M.size),t.direction.set(v*m.x-x*m.z,m.y,x*m.x+v*m.z),p.boundingSphere||p.computeBoundingSphere(),!t.intersectsSphere(p.boundingSphere))return!1;const d=p.attributes.position,z=p.index?.count??d.count,S=(g/M.size)**2;for(let k=0;k<z;k+=3)if(o.fromBufferAttribute(d,p.index?p.index.getX(k):k),n.fromBufferAttribute(d,p.index?p.index.getX(k+1):k+1),r.fromBufferAttribute(d,p.index?p.index.getX(k+2):k+2),t.intersectTriangle(o,n,r,!1,i)&&i.distanceToSquared(t.origin)<S)return!0;return!1}return(h,m,g,M,p,w,v,x)=>{if(h.id===l.id)return l;l.id=h.id,l.theta=g,l.phi=M;const b=h.refuge.home,y=p*1.32;e.length=0;for(let z=0;z<w.length;z++){const S=w[z];(S.x-m.x)**2+(S.z-m.z)**2+(S.y-m.y)**2<(S.size*1.4+y+b.size)**2&&e.push(S)}f[0].copy(m),f[3].set(b.x,b.y+Math.min(m.y-b.y,b.size*.31),b.z),f[4].copy(f[3]).addScaledVector(s.set(b.sin,0,b.cos),b.size*.7);let d=1/0;for(let z=0;z<4;z++){const S=z===3?.38:M-.32*z;for(const k of c){let P=Math.abs(k)*.19+Math.abs(M-S)*.47;if(!(P>=d)){s.setFromSphericalCoords(1,S,g+k),a.set(s.z,0,-s.x).setLength(h.size*.31),f[1].addVectors(m,a),f[2].subVectors(m,a);for(let A=0;A<f.length&&P<d;A++)for(let D=0;D<e.length;D++){const C=e[D],L=f[A],F=C.x-L.x,T=C.y-L.y,j=C.z-L.z,I=F*s.x+T*s.y+j*s.z;if(I<-C.size*1.4||I>y+C.size*1.4)continue;const B=(F-p*s.x)**2+(T-p*s.y)**2+(j-p*s.z)**2;if(u(L,s,y,C,v(C.id,B<(7.4*C.size)**2),x)){P+=A===0?8:A<=2?2:1;break}}if(P<d&&(d=P,l.theta=g+k,l.phi=S),d===0)return l}}}return l}}const fu=e=>e*e*(3-2*e);function uu(e,t,a,s,o){const n=e.home,r=n.x+(n.cos*t+n.sin*s)*n.size,i=n.z+(n.cos*s-n.sin*t)*n.size;return o.set(r,n.floor(r,i)+a*n.size,i)}function T1(e,t,a,s){const o=a*.57+e.phase,n=(1+t.offset+a/t.period+.048*Math.sin(o))%1,r=fu(Math.max(0,Math.min(1,n/.3,(.79-n)/.123))),i=Math.sin(2.1*a+e.phase),c=-.284+(.31+t.reach)*r+.014*i,l=(.035+.092*r)*Math.sin(o*1.34)+.023*t.side,f=e.kind==="shrimp"?.046+.051*Math.pow(Math.max(0,i),6):.001;return uu(t,l,f,c,s)}function R1(e,t,a,s,o){const n=.52*a+e.phase,r=(1+t.offset+a/t.period+.042*Math.sin(n))%1,i=r<.5?4.2:-8.2,c=Math.max(0,Math.min(1,(r<.5?r:r-.825)*i)),l=fu(c),f=6*c*(1-c)*i*(1/t.period+.02184*Math.cos(n)),u=a*1.93+e.phase,h=a*1.34+t.offset*2*Math.PI,m=l*l,g=.102*Math.sin(u)+m*(t.side+.275*Math.sin(h)),M=-.19+t.reach*l+.067*Math.cos(u)+.126*Math.cos(h)*m,p=.302+.027*Math.sin(u)+m*(t.lift+.127*Math.cos(h));if(uu(t,g,p,M,s),M>.52){const b=t.home.floor(s.x,s.z)+e.size*.51,y=s.y-b,d=e.size*.48;y<d&&(s.y=y<=-d?b:b+(y+d)**2/(4*d))}const w=.19686*Math.cos(u)+2*l*f*(t.side+.275*Math.sin(h))+.3685*m*Math.cos(h),v=t.reach*f-.12931*Math.sin(u)+.252*l*f*Math.cos(h)-.16884*m*Math.sin(h),x=.05211*Math.cos(u)+2*l*f*(t.lift+.127*Math.cos(h))-.17018*m*Math.sin(h);return o&&(o.pitch=Math.max(-.62,Math.min(.62,Math.atan2(x,Math.hypot(w,v))))),t.home.yaw+Math.atan2(-v,w)}const ks=2*Math.PI,fo=16773060,Er=1514553,Ao=new te(0,1,0),Xo=new te(1,0,0),Ga=new te(0,0,1);function L1(e,t,a){const s=vt(t),o=s()>.5,n=[],r=[],i=[],c=new Map;function l(d){n.push(d[0],d[1],d[2]);let z=c.get(d[3]);z||(z=new Ie(d[3]),c.set(d[3],z)),r.push(z.r,z.g,z.b),i.push(d[4]??0)}function f(d,z,S){l(d),l(z),l(S)}const u=new te,h=new te,m=new te;function g(d,z,S,k){let P=[];for(let A=0;A<d.length;A++){const D=d[Math.max(0,A-1)],C=d[Math.min(A+1,d.length-1)],[L,F,T,j,I,B=0,$=j]=d[A];u.set(C[0]-D[0],C[1]-D[1],C[2]-D[2]).normalize(),m.crossVectors(u,S).normalize(),h.crossVectors(m,u);const Z=[];for(let N=0;N<z;N++){const W=j*Math.cos(N*ks/z),Q=$*Math.sin(N*ks/z);Z.push([L+W*h.x+Q*m.x,F+W*h.y+Q*m.y,T+W*h.z+Q*m.z,k?k(A,N,I):I,B])}if(A)for(let N=0;N<z;N++){const W=(N+1)%z;d[A-1][3]&&f(P[N],P[W],Z[N]),j&&f(Z[N],P[W],Z[W])}P=Z}}function M(d,z,S,k,P,A=k,D=k,C=0){g([[d,z-A,S,0,P,C],[d,z,S,k,P,C,D],[d,z+A,S,0,P,C]],4,Xo)}function p(d,z,S,k,P){g([[d,z-k,S,0,6046276],[d,z-.48*k,S,.87*k,3549506],[d,z+.31*k,S,k,Er],[d,z+.78*k,S,.67*k,2107461],[d,z+k,S,0,4740482]],7,Xo),M(d+.54*k,z+.47*k,S+.64*k*P,k*.32,16776934)}function w(d,z,S){const k=[],P=[];for(const[A,D,C,L,F,T]of d)k.push([A-L*z,D,C-L*S,F,T]),P.push([A+L*z,D,C+L*S,F,T]);for(let A=1;A<d.length;A++)f(k[A-1],P[A-1],k[A]),d[A][3]&&f(k[A],P[A-1],P[A])}if(e==="crab"){const d=o?14373171:11225144,z=o?8466761:7615554,S=o?16746578:15562308;g([[0,.053,0,0,z],[0,.092,0,.17,16037760,0,.227],[0,.168,0,.207,d,0,.258],[0,.224,0,.176,S,0,.205],[0,.256,0,0,d]],a?16:6,Xo,(k,P,A)=>P%4===1?d:A);for(const k of[-1,1]){for(let D=0;D<4;D++){const C=.126-.084*D,L=(1.36-D)*.084,F=(.5-.038*Math.abs(D-1.45))*k,T=[[C,.116,.13*k,.034,z],[C+L,.164,F*.73,.032,S,.18],[C+L*1.28,.117,F*.91,.023,d,.48],[C+L*1.55,.048,F*.97,.015,fo,.75],[C+L*1.86,0,F,0,z,1]];a?g(T,5,Xo):w([T[0],T[1],T[4]],1,0)}const P=[[.13,.124,.142*k,.042,z],[.226,.133,.284*k,.05,d,.06],[.303,.19,.292*k,.082,S,.1,.061],[.365,.201,.263*k,.071,d,.17,.051],[.403,.19,.225*k,.035,S,.22],[.414,.174,.168*k,0,fo,.34]],A=[[.348,.224,.257*k,.036,d,.16],[.375,.266,.216*k,.03,S,.25],[.393,.258,.178*k,.023,fo,.36],[.401,.224,.15*k,0,fo,.45]];if(a){g(P,7,Ao),g(A,5,Ao),g([[.146,.172,.099*k,.032,S],[.189,.241,.108*k,.021,16757086]],6,Ga),p(.191,.247,.109*k,.037,k),M(.2,.135,.026*k,.024,16100725,.029,.028),g([[.191,.174,.044*k,.006,z],[.247,.187,.055*k,.004,S,.49],[.282,.216,.087*k,0,fo,1]],4,Ga);for(let D=0;D<4;D++){const C=-.105+D*.058,L=(.086+.064*Math.sin(D*.91))*k,F=.257-.032*Math.hypot(C/.176,L/.205);M(C,F,L,.015,o?16764788:16758117,.008,.023),g([[C,.155,.224*k,.024,d],[C+.018,.171,(.253+.024*Math.sin(D*.9))*k,0,S]],4,Ao)}M(-.019,.248,.05*k,.024,d,.009,.022),M(.072,.241,.065*k,.014,fo,.009,.024)}else g([P[0],P[2],P[5]],4,Ao),w([A[0],A[1],A[3]],1,0),M(.184,.225,.1*k,.033,Er)}}if(e==="lobster"||e==="shrimp"){const d=e==="shrimp",z=d?o?16271940:15296082:o?8864560:3493720,S=d?16757365:15107903,k=d?14038085:5843523,P=d?16773336:16767614;for(let F=-2;F<=2;F++){const T=[[-.316,.071,.012*F,.017,z,.16],[-.411+.008*F*F,.037,.049*F,.012,S,.27,.038],[-.449+.011*F*F,.016,.056*F,.006,k,.34,.032],[-.462+.011*F*F,.012,.057*F,0,P,.36]];a?g(T,5,Ao):w(T.map(([j,I,B,$,Z,N,W])=>[j,I,B,W??$,Z,N]),0,1)}const A=d?.129:.031,D=[[-.369,.057,0,0,k,.24]];for(let F=0;F<6;F++){const T=F/5,j=-.337+T*.289,I=.075+.036*T+A*Math.sin(T*(d?2.41:2.03)),B=d?.031+.04*T:.042+.04*T;if(D.push([j,I,0,B,S,.19*(1-T),B*(d?.86:1.24)]),a&&D.push([j+.023,I+.006,0,B*.99,z,.17*(1-T),B*1.09],[j+.028,I+.007,0,B*.89,k,.16*(1-T),B]),d&&a&&F>0)for(const $ of[-1,1])g([[j,I-.61*B,.024*$,.013,z,.1],[j-.037,I-.091,.029*$,.017,S,.33,.005],[j-.058,I-.112,.036*$,0,P,.65]],4,Ga)}g(a?D:[D[0],D[2],D[5],D[6]],a?9:4,Ao,(F,T,j)=>T===0&&d||F%3===1&&T===2?P:j);const C=d?.168:.15,L=[[-.109,C,0,.044,k],[-.042,C,0,d?.082:.106,z,0,d?.063:.119],[.098,C,0,d?.079:.109,S,0,d?.065:.123],[.18,C-.005,0,d?.057:.074,z,0,.071],[.217,C+.017,0,0,P]];g(a?L:[L[0],L[2],L[4]],a?10:5,Ao,(F,T,j)=>T===0&&d?P:j),a&&g([[.142,C+.045,0,.032,z],[.244,C+.079,0,.018,S],[d?.357:.276,C+.106,0,0,P]],5,Ga);for(const F of[-1,1]){const T=d?.152:.232;for(let I=0;I<5;I++){const B=.141-I*(d?.041:.051),$=(2-I)*.053+(d?.095:0),Z=[[B,C-.037,.034*F,.018,k],[B+$*.43,.108,T*.78*F,d?.009:.019,z,.22],[B+$*.71,.063,T*F,d?.007:.013,P,.54],[B+$,0,T*.94*F,0,S,1]];a?g(Z,4,Xo):w([Z[0],Z[1],Z[3]],1,0)}const j=[[.15,C+.056,.052*F,.02,z],[.247,C+.133,.089*F,.016,S,.08],[.327,C+.181,.129*F,.011,k,.22],[.422,C+.211,.195*F,.008,P,.48],[.537,C+.193,.304*F,.005,S,.78],[.67,C+.106,.439*F,0,P,1]];if(d)for(const I of j)I[1]-=.105*(I[5]??0),I[2]*=.64,I[3]*=.65;if(a){g(j,4,Ga),g([[.177,C,.05*F,.007,z],[.32,C+.036,.069*F,.005,P,.41],[.452,C-.012,.072*F,0,P,1]],4,Ga),p(.18,C+.029,.064*F,.027,F);for(let I=0;I<5;I++){const B=.111-.042*I;d||g([[B,C+.064,.06*F,.021,z],[B+.027,C+.126,.078*F,0,P]],4,Ga),M(B,C+.024,(d?.056:.109)*F,.011,P,.022,.012)}}else w([j[0],j[2],j[5]],0,1),M(.175,C+.042,.076*F,.029,Er)}}if(e==="star"||e==="brittle"){const d=e==="brittle",z=d?.078:.16,S=d?o?9853305:10570814:o?15684151:16224307,k=d?16623704:16764526,P=d?4663633:12596550;for(let D=0;D<5;D++){const C=ks*D/5,L=Math.cos(C),F=Math.sin(C),T=.456+.065*s(),j=s()*ks,I=[],B=d?a?14:6:a?6:4;for(let $=0;$<=B;$++){const Z=$/B,N=z*.45+(T-z*.45)*Z,W=Math.sin(Z*(d?7.6:2.4)+j)*Z*(d?.103:.032),Q=L*N-F*W,X=F*N+L*W,ee=(d?.024:.101)*(1-.9*Z),ae=(d?.008:.006)+ee*(d?.84:.58),ne=d&&$%3===1?k:$===B?fo:S,G=(d?.74:.17)*Z*Z;if(I.push([Q,ae,X,ee*.64,ne,G,ee]),!(!a||$===0||$===B)){for(const ce of[-1,1]){const E=ce*ee;d?g([[Q-F*E*.82,ae,X+L*E*.82,.004,S,G],[Q+L*E*.49-F*E*1.83,ae+.004,X+F*E*.49+L*E*1.83,0,fo,G]],3,Ao):M(Q-F*E*.49,ae+ee*.48,X+L*E*.49,ee*.104,k,ee*.107,ee*.11,G)}d||M(Q,ae+ee*.64,X,ee*.156,fo,ee*.11,ee*.156,G)}}a||!d?g(I,a?d?4:7:3,Ao,($,Z,N)=>Z===0&&!d?k:Z===3?P:N):w(I,-F,L)}const A=d?.054:.135;if(g([[0,.002,0,0,P],[0,.028,0,z,S],[0,A*.83,0,z*.79,S],[0,A,0,0,k]],a?15:5,Xo,(D,C,L)=>C%3===1?k:L),a)for(let D=0;D<5;D++){const C=D*ks/5;M(.55*z*Math.cos(C),A*.91,.55*z*Math.sin(C),.086*z,fo)}}if(e==="urchin"){const d=o?5317203:2108502,z=o?11159935:4353158,S=o?16757401:8182458;g([[0,0,0,0,d],[0,.126,0,.242,d],[0,.235,0,.23,d],[0,.332,0,.136,z],[0,.36,0,0,d]],a?15:5,Xo);const k=a?124:30;for(let P=0;P<k;P++){const A=-.327+1.32*(P+.45)/k,D=P*2.39996323,C=Math.cos(D)*Math.sqrt(1-A*A),L=Math.sin(D)*Math.sqrt(1-A*A),F=.389+.117*s(),T=P%5===0||P%7===0,j=[[.209*C,.168+.159*A,.209*L,a?.024:.064,d],[C*F*.72,.168+.72*A*F,L*F*.72,.013,T?S:z,.04],[C*F,.168+A*F,L*F,0,T?fo:S,.096]];a?g(j,3,Ao):w([j[0],j[2]],-Math.sin(D),Math.cos(D))}}if(e==="cucumber"){const d=o?10043476:5795164,z=o?6561604:3358288,S=o?15829837:14920556,k=[],P=a?14:6;for(let A=0;A<=P;A++){const D=A/P,C=D*.88-.46,L=.07*Math.sin(Math.PI*D),F=Math.pow(Math.sin(D*Math.PI),.52),T=A===0||A===P?0:.043+.105*F,j=.088+.041*F+.016*Math.cos(D*8.2);if(k.push([C,j,L,T,d,.066*F,T*1.06]),!(!a||T===0)){for(let I=-2;I<=2;I++){const B=.608*I+.08*s(),$=Math.cos(B),Z=Math.sin(B),N=.026+.037*s(),W=T*1.06;g([[C,j+$*T*.85,L+Z*W*.85,.026,z,.066*F],[C-.006,j+$*(T+.012),L+Z*(W+.012),.015,S,.1],[C-.018,j+$*(T+N),L+Z*(W+N),0,fo,.19]],4,Xo)}for(const I of[-1,1])g([[C,j*.58,L+.66*T*I,.019,d],[C,.007,L+.78*T*I,0,S,.29]],4,Xo)}}g(k,a?12:6,Ao,(A,D,C)=>D>=4&&D<=8?z:C);for(let A=0;A<(a?10:6);A++){const D=A*ks/(a?10:6),C=Math.cos(D),L=Math.sin(D),F=[[.355,.118+.039*C,.039*L,.015,z],[.449,.119+.088*C,.088*L,.011,S,.47],[.5,.116+.1*C,.1*L,0,fo,.95]];a?(g(F,4,Ao),M(.47,.119+.095*C,.095*L,.017,fo,.016,.016,.72)):w(F,0,1)}}if(e==="anemone"){const d=o?10107254:1404277,z=o?16149108:3193247,S=o?16757621:9168831,k=o?16772531:16762317;g([[0,0,0,0,d],[0,.012,0,.205,d],[0,.14,0,.159,z],[0,.241,0,.256,d,.07],[0,.283,0,.21,z,.1],[0,.271,0,.086,S,.1],[0,.307,0,.056,k,.1],[0,.255,0,0,d,.1]],a?18:5,Xo,(A,D,C)=>A>3&&D%3===1?S:C);const P=a?36:15;for(let A=0;A<P;A++){const D=A>=P*.59,C=A*2.39996323,L=Math.cos(C),F=Math.sin(C),T=(s()-.5)*.151,j=(D?.13:.359)+s()*(D?.12:.123),I=.394+s()*.225+(D?.121:0),B=D?.114:.218,$=a?D?.028:.035:.051,Z=[[L*B,.246,F*B,$,d,.065],[L*B*1.17-F*T,.338,F*B*1.17+L*T,$*.94,z,.25],[L*j-F*T*.84,I*.84,F*j+L*T*.84,$*.62,S,.67],[L*j,I,F*j,$*.88,k,.95],[L*j*.985,I+.027,F*j*.985,0,k,1]];a?g(Z,5,new te(-F,0,L)):w([Z[0],Z[2],Z[4]],-F,L)}}const v=new pt;v.setAttribute("position",new Qe(n,3)),v.setAttribute("color",new Qe(r,3)),v.setAttribute("flex",new Qe(i,1)),v.computeBoundingBox();const{min:x,max:b}=v.boundingBox,y=1/Math.max(b.x-x.x,b.z-x.z);return v.applyMatrix4(new Mt().makeScale(y,y,y).setPosition(-(b.x+x.x)*.5*y,-x.y*y,-(b.z+x.z)*.5*y)),v.computeVertexNormals(),v}const E1={damsel:{depth:.194,width:.079,fork:.118,spread:.146,eye:.042,back:1471150,flank:3072957,band:4307447,fin:4704222,belly:12516321,flash:14352367},anthias:{depth:.148,width:.067,fork:.128,spread:.181,eye:.038,back:14037848,flank:16746039,band:16755778,fin:16204624,belly:16768430,flash:16767862},wrasse:{depth:.104,width:.052,fork:-.024,spread:.083,eye:.026,back:1659997,flank:3714949,band:16540972,fin:3840387,belly:16772031,flash:7402222},arcticCod:{depth:.089,width:.043,fork:.049,spread:.092,eye:.034,back:6510952,flank:9930116,band:10921377,fin:7825783,belly:15199194,flash:16773053},notothen:{depth:.122,width:.094,fork:-.027,spread:.101,eye:.036,back:3753539,flank:8554067,band:11835747,fin:9728077,belly:16768429,flash:14214547}};function j1(e,t,a){const s=E1[e],o=vt(t),{fork:n,spread:r,eye:i,back:c,flank:l,band:f,fin:u,belly:h,flash:m}=s,g=e==="damsel",M=e==="anthias",p=e==="wrasse",w=e==="notothen",v=e==="arcticCod",x=s.depth*(.95+.1*o()),b=s.width*(.94+.12*o()),y=yn(),d=v?.018:p?-.012:-.007,z=w?.94:p?.65:.79,S=[[-.291,.003,x*.22,b*.25],[-.224,.004,x*.31,b*.32],[-.164,.008,x*(g?.61:.49),b*.51],[-.054,.011,x*.78,b*.74],[.065,.009,x*.94,b*.89],[.164,.007,x,b],[.253,.009,x*(w?1:.93),b*.98],[.341,.009,x*z,b*(w?1:.84)],[.423,.005,x*(w?.58:.41),b*(w?.78:.57)],[.477,d-.008,x*.19,b*.28],[.5,d,x*.076,b*.14]],k=(N,W)=>{if(W>.78)return c;if(W<-.52)return h;if(w&&N<.44&&W>-.4){const Q=Math.sin(39*N+W*3.6)+.57*Math.cos(62*N-W*7.8);if(Q>.46)return c;if(Q<-.7)return m}if(p&&N<.35){if(!a&&W>0)return f;const Q=.17*Math.sin((N-.01)*22);if(Math.abs(W-Q)<.24)return f;if(W<Q)return W<-.41?h:m}return N>.23&&N<.3&&W<.67&&(M||g)?f:W>.42?l:W<-.22?w?f:h:f};y.profile(a?S:[S[0],S[3],S[5],S[7],S[10]],k,a?16:6);const P=-.241,A=N=>-.5+(n>0?n*(1-Math.abs(N)**1.86):-n*Math.abs(N)**1.92),D=a?[-1,-.85,-.57,-.27,0,.27,.57,.85,1]:[-1,-.55,0,.55,1];y.skin("y",D.map(N=>{const W=A(N),Q=P-(P-W-.014)*Math.abs(N)**.83;return[r*N,(W+Q)*.5,0,(Q-W)*.5,.012-.01*Math.abs(N)]}),(N,W)=>Math.abs(N)>.88*r?m:W<-.56?c:W>.24?u:l,a?6:4);function C(N,W,Q,X,ee,ae=0){const ne=W*x*X,G=[ne,N,0,Q,.012],ce=[ne+W*ee*.72,N-.027,0,Q*.88,.007],E=[ne+W*ee,N-.043+ae,0,Q*.44,.003];y.skin("y",a?[G,ce,E]:[G,E],(q,K)=>q===E[0]?M?f:m:K<-.5?c:u,a?6:3)}if(v?(C(.178,1,.077,.8,.064),C(.022,1,.071,.81,.046),C(-.146,1,.086,.43,.042),C(-.114,-1,.112,.35,.047),a&&C(.053,-1,.074,.66,.045)):(C(.041,1,.235,.55,x*(w?.69:.8)),a&&(w||M)&&C(.203,1,.056,.76,x*.81,.039),C(-.037,-1,.15,.47,x*.62)),a)for(const N of[-1,1]){const W=w?.184:p?.085:.105,Q=b*.84;y.skin("z",[[N*Q,.183,-.012,.026,.027],[N*(Q+W*.39),.108,-.022,.059,w?.07:.03],[N*(Q+W*.81),.037,-.046,.063,w?.096:.032],[N*(Q+W),-.027,-.06,.024,w?.076:.012]],(ne,G,ce)=>Math.abs(ne)===Q+W?m:G<-.3||ce<-.49?u:w?f:l,6),y.skin("y",[[-.71*x,.146,.039*N,.037,.012],[-1.04*x,.085,.052*N,.034,.008],[-(M?1.71:1.19)*x,M?-.105:.014,.064*N,.009,.003]],ne=>Math.abs(ne)>1.14*x?m:u,4);const X=x*(w?.425:.3)+.005,ee=b*(w?.846:.724),ae=ee+.28*i;if(y.skin("z",[[(ee-.44*i)*N,.343,X,1.19*i,1.15*i],[ae*N,.343,X,1.14*i,1.11*i],[(ee+.34*i)*N,.346,X,.97*i,.94*i],[(ee+.64*i)*N,.346,X,.66*i,.66*i]],(ne,G,ce)=>Math.abs(ne)<=ae?m:ce<-.34?4534342:991032,10),y.oval(.346+.26*i,X+.3*i,N*(ee+.659*i),i*.29,i*.28,i*.11,16775647,5),y.skin("y",[[-.44*x,.273,.84*b*N,.004,.004],[.011,.241,.99*b*N,.008,.005],[.45*x,.259,.886*b*N,.005,.004]],(ne,G)=>G>0?m:c,4),g||M||w)for(let ne=0;ne<4;ne++){const G=.14-.054*ne,ce=ne%2?m:g?8449535:f,E=x*(.36+.075*Math.sin(ne*2))+.007,q=b*(.928-.05*ne)*N;y.skin("z",[[q-.006*N,G,E,.011,.007],[q+.004*N,G,E,.009,.006]],ce,4)}}a&&v&&y.skin("y",[[-.002,.468,0,.005,.003],[-.046,.462,0,.002,.001]],h,4);const L=y.geometry().toNonIndexed();L.deleteAttribute("eyeFold"),L.deleteAttribute("normal"),L.computeBoundingBox();const{min:F,max:T}=L.boundingBox,j=1/(T.x-F.x);L.applyMatrix4(new Mt().makeScale(j,j,j).setPosition(-.5*j*(T.x+F.x),-.5*j*(T.y+F.y),-.5*j*(T.z+F.z)));const{color:I,position:B}=L.attributes,$=new Float32Array(I.count*3),Z=new Float32Array(I.count);for(let N=0;N<I.count;N++)$[N*3]=I.getX(N),$[N*3+1]=I.getY(N),$[N*3+2]=I.getZ(N),Z[N]=Math.max(0,(-B.getX(N)-.06)/.44)**1.56;return L.setAttribute("color",new ct($,3)),L.setAttribute("flex",new ct(Z,1)),L.computeVertexNormals(),L}const jr=Math.PI*2,{sin:Et,cos:Qo}=Math,ma=(e=0,t=0,a=0)=>new te(e,t,a),eo=(e,t,a)=>ma(Qo(e)*t,a,Et(e)*t),I1={kelp:[4804653,5866309,11710004,15978853],sugar:[5388841,9004833,12752940,16768378],grass:[4547385,2459223,8303680,13823361],wrack:[5714210,8869156,12092720,15912537],red:[5839160,10429261,15093094,16753537],halimeda:[1402972,4560203,9291604,14347417]};function _1(e,t,a){const s=vt(t),[o,n,r,i]=I1[e].map(d=>new Ie(d)),c=jr*s(),l=s()*.33;if(e==="kelp"||e==="sugar"){const d=.5+.5*Et(c);n.lerp(new Ie(2318159),.65*d),r.lerp(new Ie(8627017),.76*d)}n.lerp(r,l),r.lerp(i,l*.67);const f=[],u=[],h=new Ie(9723950),m=ma(),M=ma(0,e==="grass"?.021:.053,0);function p(d,z,S){for(const{point:k,color:P}of[d,z,S])f.push(k.x,k.y,k.z),u.push(P.r,P.g,P.b)}function w(d,z,S,k,P,A){const D=z.clone().sub(d).normalize(),C=ma(0,0,1).cross(D).normalize(),L=D.clone().cross(C);function F(j){const I=jr*j/P,B=C.clone().multiplyScalar(Qo(I)).addScaledVector(L,Et(I)),$=A.clone().multiplyScalar(.88+.12*Qo(I));return[{point:d.clone().addScaledVector(B,S),color:$},{point:z.clone().addScaledVector(B,k),color:$}]}let T=F(0);for(let j=1;j<=P;j++){const I=F(j);p(T[0],I[0],T[1]),p(T[1],I[0],I[1]),T=I}}if(w(m,M,.03,.019,a?6:3,o),a&&e!=="grass")for(let d=0;d<6;d++){const z=c+jr*d/6,S=eo(z,.038,.026);w(M,S,.012,.008,3,o),w(S,eo(z+.25,.064+.019*Et(3*z),.003),.008,.002,3,o)}function v(d,z,S,k=0){const P=[];for(let A=0;A<=d;A++){const D=A/d,{spine:C,angle:L,width:F,fold:T,tone:j}=S(D),I=eo(L,F,0),B=eo(L+Math.PI/2,F,0);let $;for(let Z=0;Z<=z;Z++){const N=2*Z/z-1,W=Math.abs(N),Q=k*(Et(41*D+1.4*N+c)+.36*Qo(19*D-3*N)),X=C.clone().addScaledVector(I,N*(1+.22*Q*W)).addScaledVector(B,T*(1-W)+W**3*Q),ee=j.clone().lerp(i,a?(.09+.05*N+.06*Q)*W:.05);Z===z/2&&z>1&&ee.multiplyScalar(1.14);const ae={point:X,color:ee};A&&Z&&$&&(p($,P[Z-1],P[Z]),p(P[Z],P[Z-1],ae)),$=P[Z],P[Z]=ae}}}if(e==="kelp"){const d=eo(c,.037,.24+.1*s());w(M,d,.019,.014,a?6:3,o.clone().lerp(n,.5));const z=d.clone().add(ma(.043,.095,.012));v(a?4:1,a?4:1,k=>({spine:d.clone().lerp(z,k),angle:0,width:.014+.12*k,fold:.27*(1-k),tone:n.clone().lerp(r,.34*k)}));const S=7+Math.floor(3*s());for(let k=0;k<S;k++){const P=2*k/(S-1)-1,A=z.clone().add(ma(.112*P,0,0)),D=(.73-.18*Math.abs(P))*(.83+.23*s()),C=.25+.34*s(),L=k*2.4+c,F=(.024+.024*s())*(a?1:1.15),T=s()*.34;v(a?13:4,a?2:1,j=>{const I=P*(.14*j+.14*j*j)+.032*j*Et(7*j+L),B=D*j-C*j**3*(.24+.56*P*P),$=.127*j*Et(L)+.16*j**2+.053*j*Et(6*j+L);return{spine:A.clone().add(ma(I,B,$)),angle:j*(.94*Et(4*j+L)+.6*P),width:F*(.54+.55*Et(2.8*j)-.41*j**7),fold:.24*j*Qo(5*j+L),tone:n.clone().lerp(r,.2+T+.41*Et(2.41*j))}},.19)}}else if(e==="sugar")for(const d of[1,-1]){const z=d===1?1:.52+.24*s(),S=eo(d*.76,.043,.126*z);w(M,S,.017,.012,a?5:3,o.clone().lerp(n,.4));const k=d*(.26+.36*s()),P=.095+.035*s(),A=c+d;v(a?30:12,a?6:1,D=>{const C=eo(k,d*(.19*D+.085*D*D),.91*D-.05*D**4).add(ma(.042*D*Et(8*D+A),.004*D*Qo(41*D+A),.076*D*Qo(9*D+A))),L=(.13+.91*Et(Math.PI*D)**.58+.1*D)*(1+.11*Et(29*D+A));return{spine:S.clone().addScaledVector(C,z),angle:k+.54*Et(6*D+A)+D*.75,width:P*L*z,fold:.12+.101*Qo(38*D+A),tone:n.clone().lerp(r,.26+.48*D+.14*Et(14*D+A))}},.25)}else if(e==="grass")for(let d=-1;d<=1;d++){const z=ma(d*.058,.013,.013*d);d&&(a?w(M,z,.012,.011,4,o):p({point:M,color:o},{point:z,color:o},{point:m,color:o}));for(let S=0;S<6;S++){const k=c+2.4*S+d*1.91,P=.1+.067*S+.13*s(),A=.7+.27*s()-.031*S,D=s();!a&&S%2||v(a?8:4,a?2:1,C=>({spine:z.clone().add(eo(k+.17*Et(5*C),P*C*C,A*C-.061*S*C**3)),width:(a?.013:.022)*(1-.4*C**12),angle:k+1.57+1.1*C*Et(3*C+k),fold:.28,tone:o.clone().lerp(n,Math.min(1,C*5)).lerp(r,.23+.54*C).lerp(h,S>2?D*C**11:0)}))}}else if(e==="wrack")for(let d=0;d<4;d++){const z=c+d*2.4,S=.68+.24*s(),k=.13+.28*s(),P=A=>M.clone().add(eo(z+.28*Et(6*A+z),k*A**1.42,A*S));v(a?6:3,a?2:1,A=>({spine:P(A),angle:z+1.2*A,width:(a?.023:.036)*(1.1-.78*A),fold:.36,tone:o.clone().lerp(r,A)}));for(let A=0;A<6;A++){const D=P(.17+A*.133),C=z+A*2.4,L=.14+.095*s(),F=T=>D.clone().add(eo(C,L*T*(1.28-.45*T),L*T*(.54+.36*T)));if(!(!a&&A===0)&&(v(a?4:1,1,T=>({spine:F(T),angle:C+.93+T,width:(a?.024:.042)*(1-.56*T),fold:0,tone:n.clone().lerp(r,.24+.68*T)})),!!a)){for(let T=0;T<4;T++){const j=F(.16+.19*T),I=C+(T%2?1:-1)*1.13;v(2,1,B=>({spine:j.clone().add(eo(I,L*.43*B,L*.45*B)),angle:I+.82,width:.021*(1-.72*B),fold:0,tone:n.clone().lerp(i,.23+.36*B)}))}if(A>=3){const T=F(.65);w(F(.49),T,.004,.019,3,r),w(T,F(.8),.019,.004,3,r.clone().lerp(i,.43))}}}}else if(e==="red"){let d=function(z,S,k,P){const A=(.33-.05*P)*(.89+.25*s()),D=.087-.018*P,C=s()-.5,L=F=>z.clone().add(eo(S,k*A*F,A*F)).add(eo(S+1.57,.07*F*Et(4*F+c+k),0));if(v(a?5:1,a?2:1,F=>({spine:L(F),angle:S+.61*C*F,width:D*(a?.31+.76*Et((P===2?3.04:2.57)*F):.72+.15*F),fold:.32,tone:n.clone().lerp(r,.11+.3*P+.22*F)}),.32),P<2)for(const F of[-1,1])d(L(.95),S+.52*C,k*.68+F*(.43+.19*s()),P+1)};for(let z=0;z<4;z++)d(M,c+2.4*z,.3+.49*s(),0)}else{let d=function(z,S,k,P){const A=(.25-.026*P)*(.96+.24*s()),D=A*(.53+.17*s()),C=eo(S,Qo(k),-Et(k)),L=eo(S,Et(k),Qo(k)),F=($,Z)=>z.clone().addScaledVector(C,D*$).addScaledVector(L,A*Z),T=n.clone().lerp(r,.13+.23*P),j={point:F(0,.49).add(eo(S+1.57,.031,0)),color:T},B=(a?[[0,0],[.6,.06],[1,.5],[.9,.84],[.52,1],[0,.94],[-.52,1],[-.9,.84],[-1,.5],[-.6,.06]]:[[0,0],[1,.53],[.52,1],[-.52,1],[-1,.53]]).map(([$,Z])=>({point:F($,Z),color:T.clone().lerp(i,.08+.24*Z)}));if(a)for(let $=0;$<B.length;$++)p(j,B[$],B[($+1)%B.length]);else for(let $=1;$<B.length-1;$++)p(B[0],B[$],B[$+1]);if(P<3)for(const $ of[-1,1])P===2&&$===1||d(F($*.52,1),S+.48*(s()-.5),k*.61+$*(.17+.33*s()),P+1)};for(let z=0;z<2;z++)d(M,c+z*1.35,.18+.36*s(),0)}let x=0;for(let d=1;d<f.length;d+=3)x=Math.max(x,f[d]);const b=new Float32Array(f.length/3);for(let d=0;d<f.length;d+=3)f[d]/=x,f[d+1]=Math.max(0,f[d+1]/x),f[d+2]/=x,b[d/3]=f[d+1]**1.5;const y=new pt;return y.setAttribute("position",new Qe(f,3)),y.setAttribute("color",new Qe(u,3)),y.setAttribute("flex",new ct(b,1)),y.computeVertexNormals(),y.computeBoundingSphere(),y}const $1={staghorn:[[6369619,14637398,16751729,16772029],[5252963,11357099,15699140,14743807],[5584197,12282177,16761700,16773567]],table:[[6434885,13456732,16749673,16769968],[5123675,9913486,15435446,16767934],[2704988,3574931,8770992,16773024]],boulder:[[3885399,5670488,10077277,16772485],[3879257,5399961,4639162,16773022],[5779272,11817552,16750947,16767384]],fan:[[5514564,12399712,16411232,16764551],[4268114,9061276,14513605,16436707],[6828076,13261098,16755519,16771999]],sponge:[[7482161,14568228,16747568,16767595],[6367556,12004951,16745065,16759158],[7029290,12941858,16107064,16771734]],vase:[[4481141,8695742,13232342,16776419],[6050650,12233876,15850671,16775389],[5657200,10262963,13882072,16187373]],whip:[[6763322,12344119,16359248,16772543],[6500690,12670321,16357002,16772057],[5324107,12360567,16241818,16775901]],soft:[[7615815,13526110,16750192,16770743],[6502739,12940178,16233139,16773591],[6570048,14054454,16759123,16773561]]},Ir=Math.PI*2,ua=Math.PI*(3-Math.sqrt(5)),St=(e,t,a)=>new te(Math.cos(e)*t,a,Math.sin(e)*t),io=(e,t,a)=>e.clone().lerp(t,a);function hu(e,t,a,s=!1){const o=vt(t),n=vt(t^12854687),r=$1[e],[i,c,l,f]=r[Math.floor(o()*r.length)].map(W=>new Ie(W)),u=Ir*o(),h=[],m=[],g=s?new Map:null,M=[];function p(W){if(g){const ee=g.get(W);if(ee!==void 0){M.push(ee);return}M.push(g.size),g.set(W,g.size)}const{p:Q,c:X}=W;h.push(Q.x,Q.y,Q.z),m.push(X.r,X.g,X.b)}function w(W,Q,X){p(W),p(Q),p(X)}function v(W,Q){for(let X=0;X<W.length;X++){const ee=(X+1)%W.length;w(W[X],Q[X],W[ee]),w(W[ee],Q[X],Q[ee])}}function x(W,Q){for(let X=0;X<W.length;X++)w(W[X],Q,W[(X+1)%W.length])}function b(W,Q){return Array.from({length:W},(X,ee)=>Q(ee*Ir/W,ee))}function y(W,Q,X,ee,ae,ne,G=4,ce){const E=Q.clone().sub(W).normalize(),q=(Math.abs(E.z)<.8?new te(0,0,1):new te(1,0,0)).cross(E).normalize(),K=q.clone().cross(E),le=(Se,Ce,fe)=>b(G,xe=>({p:Se.clone().addScaledVector(q,Ce*Math.cos(xe)).addScaledVector(K,Ce*Math.sin(xe)),c:fe})),re=le(W,X,ae);if(!ee)return x(re,{p:Q,c:ne});const ue=le(Q,ee,ne);v(re,ue),ce&&x(ue,{p:Q.clone().addScaledVector(E,ee*.92),c:ce})}function d(){const W=new te,Q=(ee,ae,ne,G,ce,E)=>{const q=(le,re,ue)=>b(3,Se=>({p:St(Se+u,re,0).add(le),c:ue})),K=q(ae,G,E);v(q(ee,ne,ce),K),w(K[0],K[2],K[1])},X=St(u,.063,.54);a?y(W,X,.085,.024,i,l,5,f):Q(W,X,.085,.028,i,f);for(let ee=0;ee<6;ee++){const ae=u+Ir*(ee+.3*o())/6,ne=.22+.096*o(),G=.167+.148*o(),ce=St(ae,ne,G),E=io(i,c,.5+.43*o()),q=io(l,f,.43+.38*o()),K=ce.clone().add(St(ae-.56,.127+.055*o(),.162+.1*o())),le=ce.clone().add(St(ae+1.73,.122+.049*o(),.16+.18*o()));if(!a){y(W,ce,.087,.056,i,E,3),Q(ce,K,.065,.025,E,q),Q(ce,le,.052,.019,c,f);continue}const re=St(ae-.22,ne*.52,G*.7);y(W,re,.076,.061,i,E,5),y(re,ce,.067,.044,E,c,5);for(const ue of[K,le]){const Se=ce.clone().lerp(ue,.55).add(St(ae,.038,-.014));y(ce,Se,.048,.035,c,l,5),y(Se,ue,.037,.016,l,q,5,f);for(let Ce=0;Ce<4;Ce++){const fe=ce.clone().lerp(Se,.12+.27*Ce),xe=ae+Ce*ua+.51*n(),oe=fe.clone().add(St(xe,.072,.046+.069*n())),he=oe.clone().add(St(xe,.012,.039+.06*n()));y(fe,oe,.024,.017,c,l,3),y(oe,he,.018,.01,l,q,3,f)}}for(let ue=0;ue<3;ue++){const Se=ue===0?re:ue===1?ce:X.clone().multiplyScalar(.52+.28*n()),Ce=Se.clone().add(St(ae+1.2*ue,.053,.092+.095*n()));y(Se,Ce,.036,.017,c,l,3,f);const fe=Se.clone().lerp(Ce,.51);y(fe,fe.clone().add(St(ae+ue*1.63,.063,.081)),.02,.01,l,q,3,f)}}}function z(){const W=a?24:12;for(let Q=0;Q<3;Q++){const X=u+Q*ua,ee=(Q===0?.39:.32)*(.94+o()*.15),ae=.134+.108*Q,ne=St(X,.162+.035*o(),ae),G=io(c,l,.09+.18*Q),ce=io(i,c,.38+.29*Q),E=fe=>ee*(1+.16*Math.sin(3*fe+X)+.106*Math.cos(5*fe+u)+.066*Math.sin(8*fe-u)),q=(fe,xe)=>St(fe,xe*E(fe),xe*(.027*Math.sin(2*fe+X)+.029*Math.sin(fe-X)+.02*Math.cos(4*fe+X)+.042*xe)).add(ne),K=(fe,xe,oe,he)=>b(W,ge=>({p:q(ge,fe).add(new te(0,xe,0)),c:io(oe,he,.5+.5*Math.sin(5*ge+X))})),le=K(1,-.006,l,f),re={p:ne.clone().add(new te(0,-.068,0)),c:i};if(y(new te,ne.clone().add(new te(0,-.043,0)),.087,.048,i,c,a?6:3),!a){const fe=K(.87,-.038,ce,c).filter((xe,oe)=>oe%2===0);for(let xe=0;xe<fe.length;xe++){const oe=fe[xe],he=fe[(xe+1)%fe.length],ge=le[2*xe+1];ge.p.y+=.027+.017*Math.cos(2*xe+X),ge.c=f,w(oe,le[2*xe],ge),w(oe,ge,he),w(he,ge,le[(2*xe+2)%W])}x(fe.reverse(),re),x(le,{p:ne,c:ce});continue}const ue=K(.94,-.033,ce,c);x(ue.slice().reverse(),re),v(ue,le);const Se=K(.945,.011,f,l),Ce=K(.65,.009,G,c);v(le,Se),v(Se,Ce),x(Ce,{p:ne,c:ce});for(let fe=0;fe<32;fe++){const xe=X+fe*ua,oe=.93*Math.sqrt(fe/32),he=q(xe,oe),ge=he.clone().add(St(xe,.048*oe*oe,.026+.052*n()));he.y-=.012,y(he,ge,.024,.011,G,io(c,l,.23+.77*oe),3,f)}}}function S(){const W=a?36:12,Q=a?20:5,X=.5+.112*o(),ee=St(u,.108,0);let ae;for(let ne=0;ne<Q;ne++){const G=ne/Q,ce=b(W,E=>{const q=.084*Math.sin(3*E+u)+.044*Math.sin(5*E-u),K=G*Math.PI*.5,le=Math.cos(E)*Math.cos(K),re=Math.sin(E)*Math.cos(K),ue=4.3*le+u,Se=4.9*re+u*.75,Ce=.85*Math.sin(2*Se+.7*ue)+.92*Math.cos(ue+Se),fe=14*K+1.6*Math.sin(2.1*ue+.93*Math.sin(Se)-K*4)+1.66*Math.cos(Se+1.37*Math.sin(ue+Se))+Ce,xe=Math.sin(fe)*.5+.5,oe=io(l,f,.42+.3*Math.cos(Se+ue*.72)),he=xe>.49?io(c,oe,(xe-.49)/.51):io(i,c,xe/.49),ge=(.388+q+.101*Math.sin(Math.PI*G)+.038*xe)*Math.cos(K),De=(X+.037*xe+q*.89*Math.sin(G*Math.PI))*Math.sin(K);return{p:St(E,ge,De).addScaledVector(ee,G),c:ne===0?i:he}});ae&&v(ae,ce),ae=ce}x(ae,{p:ee.clone().setY(X+.018),c})}function k(){const W=(o()-.5)*.36,Q=new te(0,.107,0);y(new te,Q,.048,.031,i,c,a?6:3);const X=a?12:8,ee=a?6:4,ae=(G,ce)=>{const E=G*1.185+.048*Math.sin(G*8+ce*9+u),q=ce*(.608+.058*Math.cos(u+7*G)+.034*Math.sin(21*G));return new te(Math.sin(E)*q+W*ce*ce,.105+Math.cos(E)*q,ce*(.069*Math.sin(u+3*G+ce*2.5)+.028*Math.sin(G*7+u)))},ne=(G,ce,E,q,K)=>{if(a)return y(G,ce,E,.74*E,q,K,3);const le=new te(ce.y-G.y,G.x-ce.x,0).normalize(),re=(Ce,fe,xe)=>({p:Ce.clone().addScaledVector(le,fe),c:xe}),ue=re(G,E,q),Se=re(ce,E*.7,K);w(ue,Se,re(ce,-E*.7,K)),w(ue,re(ce,-E*.7,K),re(G,-E,q))};for(let G=0;G<=X;G++){const ce=2*G/X-1;for(let E=0;E<ee;E++){const q=E/ee,K=(E+1)/ee,le=ae(ce,q),re=ae(ce,K),ue=io(c,l,q),Se=K===1?f:io(c,l,K);if(ne(le,re,(a?.022:.026)*(1-.69*q),ue,Se),G<X&&E>0){const Ce=(G+E)%2===0?.74:-.31;if(ne(le,ae(ce+2/X,q+Ce/ee),a?.007:.012,ue,Se),a){const fe=le.clone().lerp(re,.24),xe=ae(ce+(n()>.5?1:-1)/X,K+.054);if(y(fe,xe,.011,.004,ue,l,3,f),E>2){const oe=K+.079,he=ae(ce+.83/X,oe);y(le.clone().lerp(re,.64),he,.007,0,l,f,3)}}}}}}function P(W){const Q=W?1:a?6:4,X=W?a?24:9:a?9:5;for(let ee=0;ee<Q;ee++){const ae=u+ua*ee,ne=W||ee===0?0:.21+.037*o(),G=W?.27+.065*o():ee===0?.153:.096+.045*o(),ce=W?.94:ee===0?.62:.31+.24*o(),E=W?.57+.12*o():.82,q=re=>St(ae,ne*(.53+.99*re)+.04*re*re,ce*re);let K;const le=(re,ue,Se,Ce=!1)=>{const fe=b(X,(xe,oe)=>{const he=.075*Math.sin(xe*3+ae+re)+.053*Math.sin(xe*5+ae),ge=G*ue*(1+he),De=W?Math.round(re*14):ee,_e=Ce&&(oe+De)%2===0?io(Se,f,.57):Se;return{p:q(re).add(St(xe,ge,re*re*ce*.031*Math.sin(xe*3+u))),c:_e}});K&&v(K,fe),K=fe};if(!a)le(0,.65,i),W&&(le(.31,1.02,c),le(.64,1.07,l),le(.87,.91,l)),le(1,E,l),le(.985,E*.72,f);else{if(le(0,.63,i),W)for(let re=1;re<=13;re++){const ue=re/14,Se=.63+.427*Math.sin(ue*Math.PI)+.012*Math.cos(re*2.6);le(ue,Se,io(c,l,ue),!0)}else le(.22,.96,c),le(.54,.88,c,!0),le(.82,1.03,l),le(.92,.81,l,!0);le(1,E,f),le(.98,E*.76,l),le(.86,E*.7,i)}x(K,{p:q(.61),c:i.clone().multiplyScalar(.23)})}}function A(){for(let W=0;W<3;W++){const Q=u+ua*W,X=.69+o()*.27,ee=ne=>St(Q,ne*(.206+.086*Math.sin(6*ne+Q)),X*ne).add(St(Q+1.57,ne*.087*Math.sin(ne*7+u),0)),ae=a?14:6;for(let ne=0;ne<ae;ne++){const G=ne/ae,ce=ee(G),E=ee((ne+1)/ae),q=(a?.02:.025)*(1-.52*G),K=io(c,l,G),le=ce.clone().lerp(E,ne===0?0:-.093);if(y(le,E,q,.92*q,ne===0?i:K,ne+1===ae?f:K,a?5:3,ne+1===ae?f:void 0),a)for(let re=0;re<4;re++){const ue=ce.clone().lerp(E,re*.21+.08);y(ue,ue.clone().add(St(ua*(ne*4+re),.032,.012)),.011,0,K,f,3)}}}}function D(){for(let Q=0;Q<6;Q++){const X=u+ua*Q,ee=Q===0?.03:.176+.061*o(),ae=Q===0?.46:.24+.18*o(),ne=St(X,ee*.8,ae*.61),G=St(X,ee,ae),ce=io(c,l,.12+.36*o());y(St(X,.052,0),ne,.088,.062,i,c,a?6:3),y(ne,G,.069,.057,c,ce,a?6:3);for(let E=0;E<(a?5:3);E++){const q=X+E*ua,K=G.clone().add(St(q,.082,.075+.092*n()));if(!a){y(G,K,.046,0,ce,f,3);continue}const le=G.clone().lerp(K,.61);y(G,le,.04,.029,ce,l,5),y(le,K,.032,.043,l,l,5,f);for(let re=0;re<4;re++){const ue=K.clone().add(St(re*ua+q,.052,.042));y(K,ue,.023,0,l,f,3)}}}}switch(e){case"staghorn":d();break;case"table":z();break;case"boulder":S();break;case"fan":k();break;case"sponge":P(!1);break;case"vase":P(!0);break;case"whip":A();break;case"soft":D();break}const C=new pt,L=new Qe(h,3);C.setAttribute("position",L),C.setAttribute("color",new Qe(m,3)),C.computeBoundingBox();const F=C.boundingBox,T=F.getSize(new te),j=vt(t^3787642)(),I=e==="staghorn"?.703+.114*j:e==="table"?.457+.078*j:e==="boulder"?.548+.106*j:void 0,B=1/Math.max(T.x,I?0:T.y,T.z),$=I?I/T.y:B,Z={staghorn:0,table:0,boulder:0,fan:.55,sponge:.08,vase:0,whip:1,soft:.41}[e],N=new Float32Array(L.count);for(let W=0;W<L.count;W++){const Q=L.getY(W)-F.min.y;N[W]=Z*(Q/T.y)**2,L.setXYZ(W,L.getX(W)*B,Q*$,L.getZ(W)*B)}return g?C.setIndex(M):(C.setAttribute("flex",new Qe(N,1)),C.computeVertexNormals()),C.computeBoundingBox(),C.computeBoundingSphere(),C}function*W1(e,t,a,s,o){const n=vt(s),{site:r,habitat:i}=a,c=new Ie,l=new Mt,f=new te,u=new $a(Sn,Sn,ea,ea);u.rotateX(-Math.PI/2);const h=u.getAttribute("position"),m=new Qe(new Float32Array(h.count*3),3),g=new Ie(i.rock),M=new Ie(i.sand),p=new Float32Array(h.count);yield;const w=Sn/ea;if(a.homes.length)for(const A of r.residents){if((A.id&511)===0&&(yield),A.refuge||A.path)continue;const C=A.size*.72/w,L=(A.x-r.x)/w+ea*.5,F=(A.z-r.z)/w+ea*.5,T=Math.max(0,Math.ceil(L-C)),j=Math.min(ea,Math.floor(L+C));for(let I=Math.max(0,Math.ceil(F-C));I<=Math.min(ea,F+C);I++)for(let B=T;B<=j;B++){const $=((B-L)**2+(I-F)**2)/(C*C);$<1&&(p[I*(ea+1)+B]+=(1-$)**2)}}for(let A=0;A<h.count;A++){(A&1023)===0&&(yield);const D=h.getX(A),C=h.getZ(A),L=a.surface(D,C);h.setY(A,L-2e-5);const F=a.homes.length?.73-.27*Math.min(1,p[A]):t.key==="temperate-channel"&&D>-.08?.78:ke.smoothstep(C+.047*Math.sin(46*D),.03,.24)*.47;c.copy(g).lerp(M,F).multiplyScalar((.9+n()*.18)*(.24+.76/(1+p[A]*.65))),m.setXYZ(A,c.r,c.g,c.b)}u.setAttribute("color",m),yield,u.computeVertexNormals();const v=new Xt(u,o,1);v.setMatrixAt(0,l.makeTranslation(r.x,r.y,r.z)),v.setColorAt(0,c.setHex(16777215)),v.name="reef-crest",e.add(v),yield;const x=new Ia(1,0),b=x.getAttribute("position"),y=new Qe(new Float32Array(b.count*3),3);for(let A=0;A<b.count;A++){const D=.78+b.getY(A)*.16;y.setXYZ(A,D,D,D)}x.setAttribute("color",y);const d=a.homes.filter(A=>Math.abs(A.x-r.x)<.42&&Math.abs(A.z-r.z)<.42),z=new Xt(x,o,a.outcrops.length*5+1800+d.length*48);let S=0;const k=(A,D,C,L,F)=>{f.set(L,F,L*(.49+.52*n())),l.makeRotationY(n()*6.28).scale(f).setPosition(A,D,C),z.setMatrixAt(S,l),z.setColorAt(S++,c)};for(const A of a.outcrops)for(let D=0;D<5;D++){const C=(.28+n()*.55)*A.rx,L=A.angle+2.13*D+n();c.copy(g).lerp(M,n()*.49),k(A.x+Math.sin(L)*A.rx*.87,A.y-A.rise*(.67+.14*n()),A.z+Math.cos(L)*A.rz*.87,C,A.rise*(.43+.28*n()))}const P=a.homes.length?Array.from(a.specimens.values()):[];for(let A=0;A<1800;A++){(A&127)===0&&(yield);const D=A*2.4,C=Math.sqrt(n())*.407,L=C*Math.cos(D),F=C*Math.sin(D),T=F>.056&&F<.2&&Math.abs(L)<.25;if(d.some(I=>Math.hypot(I.x-r.x-L,I.z-r.z-F)<I.size*1.48))continue;const j=T?17e-5+n()*77e-5:6e-4+.009*Math.pow(n(),3);P.some(I=>Math.hypot(I.x-r.x-L,I.z-r.z-F)<I.size*1.04+j)||(c.copy(g).lerp(M,n()).multiplyScalar(.63+n()*.88),k(r.x+L,r.y+a.surface(L,F),r.z+F,j,j*(.23+.63*n())))}yield;for(const A of d)for(let D=0;D<48;D++){const C=D*2.4,L=(.44+n()*.75)*A.size,F=A.x+L*Math.cos(C),T=A.z+L*Math.sin(C),j=(.007+.069*n()**2)*A.size;c.copy(M).lerp(g,n()).multiplyScalar(.56+n()*.94),k(F,A.floor(F,T),T,j,.49*j)}return z.name="reef-rubble",z.count=S,e.add(z),z}function zn(e){const t={start:0,count:0};return e.setUsage(nt),(a,s)=>{s<=a||(t.start=a*e.itemSize,t.count=(s-a)*e.itemSize,e.updateRanges[0]=t,e.updateRanges.length=1,e.needsUpdate=!0)}}function _r(e){e.frustumCulled=!1;const t=e.instanceMatrix.array.slice(),a=e.instanceColor.array.slice(),s=e.count,o=new $o,n=new qs,r=new Mt,i=new Float32Array(s*6);e.geometry.boundingBox||e.geometry.computeBoundingBox();const c=new Float32Array(s),l=new Int32Array(s).fill(-1);for(let g=0;g<s;g++){const M=g*16;n.copy(e.geometry.boundingBox).applyMatrix4(r.fromArray(t,M)),n.min.toArray(i,g*6),n.max.toArray(i,g*6+3),c[g]=Math.max(Math.hypot(t[M],t[M+2]),t[M+5],Math.hypot(t[M+8],t[M+10]))*(e.name==="shelf-outcrops"||e.name.startsWith("reef-bank")?2.9:1.05)}const f=e.instanceMatrix,u=e.instanceColor,h=zn(f),m=zn(u);return(g,M)=>{let p=0,w=s,v=0;for(let x=0;x<s;x++){const b=x*16;if(o.center.set(t[b+12],t[b+13],t[b+14]),o.radius=c[x],n.min.fromArray(i,x*6),n.max.fromArray(i,x*6+3),!!g.intersectsBox(n)&&!(o.center.distanceToSquared(M)>Math.min(576,900*900*o.radius*o.radius))){if(l[p]===x){p++;continue}l[p]=x,w=Math.min(w,p),v=p+1;for(let y=0;y<16;y++)f.array[16*p+y]=t[b+y];u.setXYZ(p,a[3*x],a[3*x+1],a[3*x+2]),p++}}e.count=p,e.visible=p>0,h(w,v),m(w,v)}}function B1(e,t){const a=new yt({transparent:!0,depthWrite:!1,side:Y0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`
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
      }`}),s=new Xt(new $a(1,1).rotateX(-Math.PI/2),a,t);return s.name="substrate-contact",s.instanceMatrix.setUsage(nt),s.frustumCulled=!1,s.renderOrder=-9,e.add(s),s}function $r(e,t,a,s=!1,o=!1){return new yt({uniforms:{...e,daylight:{value:t},flow:{value:a}},defines:s?{BEDROCK:1}:o?{COLONY:1}:{},side:Vt,vertexColors:!0,vertexShader:`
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
    `})}function N1(e){const t=[],a=[],o=(h,m,g)=>Array.from({length:9},(M,p)=>{const w=p*Math.PI*2/9+.06*Math.sin(e+p*4.71),v=m*(1+.115*Math.sin(p*4+e)+.054*Math.cos(p*13.7+h));return new te(Math.cos(w)*v,h+g*Math.sin(p*5.67+e),Math.sin(w)*v)}),n=(h,m,g,M)=>{for(const p of[h,m,g])t.push(p.x,p.y,p.z),a.push(M,M,M)},r=o(0,.797,0),i=o(-.24,1.03,.176),c=o(-.61,1.3,.233),l=o(-1.85,1.86,.11),f=new te;for(let h=0;h<9;h++){const m=(h+1)%9;n(f,r[m],r[h],1);for(const[g,M]of[[r,i],[i,c],[c,l]])n(g[h],g[m],M[h],.82+.14*Math.cos(h*2.7)),n(g[m],M[m],M[h],.81+.11*Math.sin(h*2.5))}const u=new pt;return u.setAttribute("position",new Qe(t,3)),u.setAttribute("color",new Qe(a,3)),u.computeVertexNormals(),u}function O1(e,t,a){const s=new Xt(N1(e),a,t);return s.name="shelf-outcrops",s}const El=512,xn=new Set(["kelp","sugar","red","wrack","grass","halimeda"]),C0=new Set(["table","staghorn","boulder","whip","fan","soft","vase","sponge"]),ta=new Set(["damsel","anthias","wrasse","arcticCod","notothen"]),bn=new Set(["crab","lobster","shrimp"]),jl={kelp:.29,sugar:.28,red:.2,wrack:.15,grass:.21,halimeda:.09,fan:.072,soft:.12,whip:.13,anemone:.095,brittle:.033,star:.016,cucumber:.024};function q1(e,t,a){return ta.has(e)?j1(e,t,a):xn.has(e)?_1(e,t,a):C0.has(e)?hu(e,t,a):L1(e,t,a)}function du(e,t,a,s){if(e.path)return x1(e,e.path,t,a,s);if(e.refuge)return R1(e,e.refuge,t,a,s);const o=e.kind==="notothen",n=t*(o?.24:.38)+.47*e.phase+e.id%2*3.14,r=.21*t+e.phase,i=o?.031:.118,c=o?.012:.053,l=.5+.5*Math.cos(1.9*r);return a.set(e.x+i*Math.cos(n),e.y+l*.009+.002*Math.sin(2*n),e.z+c*Math.sin(n)),Math.atan2(-c*Math.cos(n),-i*Math.sin(n))}function ni(e,t,a){if(a.set(e.x,e.y,e.z),ta.has(e.kind))du(e,t,a);else{if(e.refuge)return T1(e,e.refuge,t,a);if(bn.has(e.kind)){const s=t*.39+e.phase,o=e.size*(.43*Math.sin(s)+.18*Math.cos(s*1.71)),n=e.kind==="shrimp",r=e.heading+(e.kind==="crab"?Math.PI*.5:0);a.x+=o*Math.cos(r),a.z-=o*Math.sin(r),n&&(a.y+=e.size*(.17+.08*Math.sin(4.13*s)+.48*Math.pow(Math.max(0,Math.cos(s)),6)))}}return a}function*U1(e,t,a,s,o,n){const r=yield*P1(t,a);yield;const{site:i,outcrops:c,residents:l,specimens:f,habitat:u}=r,h=ke.clamp(.72+n*.26,.65,1.5),m=$r(s,o,h),g=$r(s,o,h,!1,!0),M=O1(a,c.length,$r(s,o,h,!0)),p=new Mt,w=new te,v=new te,x=new Ie;for(const[pe,ze]of c.entries())w.set(ze.rx,ze.rise,ze.rz),p.makeRotationY(ze.angle).scale(w).setPosition(ze.x,ze.y,ze.z),M.setMatrixAt(pe,p),M.setColorAt(pe,x.setHex(u.rock).multiplyScalar(.8+.28*Math.sin(pe*5.1)));e.add(M),yield;const b=yield*W1(e,t,r,a,M.material);yield;const y=_r(M),d=_r(b);yield;const z=(yield*D1(e,r,M.material,a)).map(_r);yield;const S=new Mt,k=B1(e,2048),P=zn(k.instanceMatrix),A=[],D=new Map,C=new Map,L=[],F=[],T=new Float32Array(l.length),j=new Float32Array(l.length),I=new Float32Array(l.length),B=new Float32Array(l.length),$=new Float32Array(l.length*2),Z=16;for(let pe=0;pe<l.length;pe++){(pe&1023)===0&&(yield);const ze=l[pe],R=ze.kind;D.set(R,(D.get(R)??0)+1),ze.stand&&C.set(R,(C.get(R)??0)+1),(ta.has(R)||bn.has(R))&&F.push(ze);const U=xn.has(R)||C0.has(R);T[pe]=xn.has(R)?Math.min(.017,ze.size*.51):ze.size*(U?.91:1.31),j[pe]=ze.y+ze.size*(u.fauna.includes(R)?.023:.051),I[pe]=(ze.size*(ze.stand?286:U?172:195))**2,B[pe]=(ze.size*(r.homes.length&&U?7.4:Z))**2,$[2*pe]=Math.cos(ze.heading),$[2*pe+1]=Math.sin(ze.heading)}yield;const N=new Uint32Array(c.length+1);for(let pe=0;pe<c.length;pe++){for(const ze of c[pe].residents)!ta.has(ze.kind)&&!bn.has(ze.kind)&&L.push(ze);N[pe+1]=L.length}function W(pe,ze){const R=C.get(pe)??0,O=ze?D.get(pe)-R:D.get(pe)+Math.min(El,6*R),U=C0.has(pe)&&!jl[pe],V=it(a,pe),J=U?hu(pe,V,ze,!0):q1(pe,V,ze),ie=new Xt(J,U?g:m,O);ie.name="seafloor-"+pe+(ze?"-near":"-far"),ie.frustumCulled=!1,ie.instanceMatrix.setUsage(nt);const ve=new wo(new Float32Array(O*3),3);ve.setUsage(nt),ie.instanceColor=ve,ie.count=0,e.add(ie);const se=ta.has(pe),me=se||bn.has(pe),de={mesh:ie,colors:ve,extras:0,mobile:me,swimmer:se,first:O,end:0,rate:se?-2:me?-1:jl[pe]??0,matrices:zn(ie.instanceMatrix),pigments:zn(ve),ids:new Int32Array(O).fill(-1)};return A.push(de),de}const Q=new Map;for(const pe of r.kinds){yield;const ze=W(pe,!1);yield,Q.set(pe,[ze,W(pe,!0)])}yield;const X=new $o,ee=new Tn,ae=new Mt,ne=l.map(pe=>Q.get(pe.kind)),G=new Int32Array(l.length),ce=new Int32Array(c.length);let E=0,q=0,K=0,le=0,re=-1;const ue=l.filter(pe=>!pe.stand).length,Se=new $o,Ce=F1(),fe=(pe,ze)=>ne[pe][+ze].mesh.geometry,xe=new te,oe={point:xe,distance:0,phi:1,theta:0},he=new te;let ge=0;const De=-(c.length+1),_e=l.find(pe=>pe.path?.guide);function qe(pe){if(pe===De&&_e)return{kind:"seafloor",key:"inspect/seafloor/shoal",species:"shoal",index:pe,label:"Reef shoal"};const ze=l[pe];return{kind:"seafloor",key:"inspect/seafloor/"+pe,index:pe,species:ze?.kind,label:ze?oa[ze.kind][0]:u.name}}function We(pe,ze){if(pe===De&&_e)ni(_e,ze,xe),oe.distance=.063,oe.phi=1.28,oe.theta=.025;else if(pe<0){const R=c[-pe-1]??i,O=R===i;xe.set(R.x,R.y+(t.key==="polar-shelf"?.059:.024),R.z+(O?.013:0)),oe.distance=O?t.key==="reef-shelf"?.49:.38:Math.min(1.16,R.rx*1.41),oe.theta=O?.13:R.angle,oe.phi=O?1.23:.75,O&&r.homes.length&&(xe.set(i.x,i.y+.046,i.z+.058),oe.phi=1.255,oe.theta=.046,oe.distance=.253)}else{const R=l[pe];if(!R)return null;const O=Q.get(R.kind)[1].mesh.geometry;O.boundingBox||O.computeBoundingBox();const U=O.boundingBox.max.y;if(ni(R,ze,xe),ta.has(R.kind)||(xe.y+=U*R.size*.46),oe.distance=R.size*(xn.has(R.kind)?1.98:1.84),oe.theta=ta.has(R.kind)?.35:R.heading+(bn.has(R.kind)?.88:.17),oe.phi=ta.has(R.kind)?1.31:U<.46?.75:1.12,R.refuge){const V=ta.has(R.kind);oe.distance=R.size*(V?3.56:3.08);const J=Ce(R,xe,R.refuge.home.yaw+(V?.04:-.04),V?1.36:1.19,oe.distance,L,fe,$);oe.theta=J.theta,oe.phi=J.phi}else R.lookout&&(oe.theta=.08,oe.phi=U<.46||R.size<.012?.47:.94)}return oe}const rt={pitch:0},wt=new Mt;function Be(pe,ze,R,O){const U=pe.mesh.count++,V=pe.mobile||ze.stand&&R!==ze.size;if(!V&&pe.ids[U]===ze.id)return;if(pe.ids[U]=V?-1:ze.id,pe.first=Math.min(pe.first,U),pe.end=U+1,pe.swimmer)p.makeRotationY(O),(ze.refuge||ze.path)&&p.multiply(wt.makeRotationZ(rt.pitch)),p.scale(w.setScalar(R)).setPosition(v),pe.mesh.setMatrixAt(U,p);else{const ie=pe.mesh.instanceMatrix.array,ve=U*16,se=R*(O===ze.heading?$[ze.id*2]:Math.cos(O)),me=R*(O===ze.heading?$[ze.id*2+1]:Math.sin(O));ie[ve]=se,ie[ve+2]=-me,ie[ve+5]=R,ie[ve+8]=me,ie[ve+10]=se,ie[ve+12]=v.x,ie[ve+13]=v.y,ie[ve+14]=v.z}let J=ze.tint;if(ze.refuge){const ie=ze.refuge.home,ve=((v.x-ie.x)*ie.sin+(v.z-ie.z)*ie.cos)/ie.size;ve<.4&&(J=ke.smoothstep(ve,-.23,.4)-1)}pe.colors.setXYZ(U,ze.phase,pe.rate,J)}function Ge(pe,ze,R,O){const U=pe.size,V=pe.id,J=ne[V],ie=J[0].swimmer,ve=R===V;let se=pe.heading;if(O){if(!ve){const be=pe.x-he.x,we=pe.y-he.y,Re=pe.z-he.z;if(be*be+we*we+Re*Re>I[V]*2+.24*.24*2)return}ie?se=du(pe,ze,v,rt):ni(pe,ze,v)}else v.set(pe.x,pe.y,pe.z);const me=v.distanceToSquared(he);if(!ve&&(me>I[V]||(Se.center.set(v.x,v.y+U*.38,v.z),Se.radius=U*.98,!ee.intersectsSphere(Se))))return;const de=J[+(ve||!pe.stand&&me<B[V])];if(pe.stand&&me<1.21&&de.extras+6<=El){de.extras+=6;const be=1-ke.smoothstep(me,.4,1.21);Be(de,pe,U*(1-.71*be),se);for(let we=0;we<6;we++){const Re=pe.phase+2.4*we,je=U*(.23+.031*we);v.set(pe.x+je*Math.cos(Re),pe.y,pe.z+je*Math.sin(Re)),Be(de,pe,U*be*(.28+.063*Math.cos(Re)),Re)}}else Be(de,pe,U,se);if(!pe.stand&&((ve||me<(pe.refuge||pe.path?38025:8100)*U*U)&&(G[E++]=V),!ie&&me<2401*U*U&&k.count<k.instanceMatrix.count)){const be=T[V];p.makeRotationY(se).scale(w.set(be,1,be*.78)),p.setPosition(v.x,pe.refuge?v.y+U*.015:j[V],v.z),k.setMatrixAt(k.count++,p)}}function He(pe,ze,R=-1){ge=ze,pe.updateMatrixWorld(),he.copy(pe.position),ae.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse);const O=!ae.equals(S),U=O||R!==re;if(re=R,O){S.copy(ae),ee.setFromProjectionMatrix(ae),y(ee,he),d(ee,he);for(let V=0;V<z.length;V++)z[V](ee,he)}for(let V=0;V<A.length;V++){const J=A[V];!U&&!J.mobile||(J.mesh.count=J.extras=J.end=0,J.first=J.ids.length)}if(U){k.count=E=K=0;for(let V=0;V<c.length;V++){const J=c[V],ve=X.center.set(J.x,J.y,J.z).distanceToSquared(he);if(ve>361||(X.radius=Math.max(J.rx,J.rz)+.4,!ee.intersectsSphere(X)))continue;ve<180&&(ce[K++]=V);const se=N[V+1];for(let me=N[V];me<se;me++)Ge(L[me],ze,R,!1)}le=k.count,q=E}else k.count=le,E=q;for(let V=0;V<F.length;V++)Ge(F[V],ze,R,!0);k.visible=k.count>0,P(U?0:le,k.count);for(let V=0;V<A.length;V++){const J=A[V];!U&&!J.mobile||(J.mesh.visible=J.mesh.count>0,J.matrices(J.first,J.end),J.pigments(J.first,J.end))}}function ye(pe){for(let ze=0;ze<E;ze++){const R=l[G[ze]];ni(R,ge,v),ta.has(R.kind)||(v.y+=R.size*(xn.has(R.kind)?.42:.22)),pe(R.id,v,R.size*.5,!1)}for(let ze=0;ze<K;ze++){const R=ce[ze],O=c[R];he.distanceToSquared(v.set(O.x,O.y,O.z))>O.rx*O.rx*2.8&&pe(-R-1,v,Math.min(O.rx,O.rz)*.71,!0)}}return{count:ue,draws:A,choice:qe,track:We,pick:ye,update:He,specimen:pe=>pe==="shoal"?_e?De:-1:f.get(pe)?.id??-1,name:u.name,site:i,residents:l}}const D0=`
  uniform sampler2D waves;
  uniform float seconds;
  uniform vec3 upperWater, midWater, deepWater;
  uniform vec4 beam;
`,V1=`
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
`;function*Y1(e){const t=e.index.array,a=e.getAttribute("position").array,s=e.getAttribute("normal"),o=s.array;o.fill(0);for(let n=0;n<t.length;n+=3){n%12288===0&&(yield);const r=3*t[n],i=3*t[n+1],c=3*t[n+2],l=a[c]-a[i],f=a[c+1]-a[i+1],u=a[c+2]-a[i+2],h=a[r]-a[i],m=a[r+1]-a[i+1],g=a[r+2]-a[i+2],M=f*g-u*m,p=u*h-l*g,w=l*m-f*h;o[r]+=M,o[r+1]+=p,o[r+2]+=w,o[i]+=M,o[i+1]+=p,o[i+2]+=w,o[c]+=M,o[c+1]+=p,o[c+2]+=w}yield,e.normalizeNormals(),s.needsUpdate=!0}function*G1({scene:e,water:t,clock:a,profile:s,time:o,polar:n,lightTheme:r,rockSeed:i,currentSpeed:c=1,light:l}){const f={day:1,dawn:.68,dusk:.51,night:.18}[o]*(r?1.22:1),u=(d,z)=>new Ie(n?z:d).multiplyScalar(f),h=l?.direction??new te(0,1,0),m=ke.clamp(l?.brightness??0,0,1),g=yield*iu();t.addEventListener("dispose",()=>g.dispose());const M={waves:{value:g},seconds:a,upperWater:{value:u(4966851,8505564)},midWater:{value:u(479334,868961)},deepWater:{value:u(134692,266017)},beam:{value:new It(h.x,h.y,h.z,m)}};e.fog&&e.fog.color.copy(M.midWater.value);const p=new Ne(new Ia(280,2),new yt({uniforms:M,side:Ys,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 sight;
      void main() {
        sight = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
      }
    `,fragmentShader:V1}));p.name="underwater-scattering",p.renderOrder=-30,p.frustumCulled=!1,e.add(p);const w=t.onBeforeCompile;t.forceSinglePass=!0,t.customProgramCacheKey=()=>"subsurface-light",t.onBeforeCompile=(d,z)=>{w.call(t,d,z),Object.assign(d.uniforms,M),d.fragmentShader=D0+d.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 point = swellPosition.xy;
        vec4 ridges = texture2D(waves, point * 0.065 - 0.014 * seconds * waveDirection);
        vec4 wavelets = texture2D(waves, point * 0.225 + 0.18 * ridges.rg - 0.021 * seconds * waveDirection);
        float sunlight = smoothstep(0.42, 0.82, ridges.b * 0.63 + wavelets.b * 0.37);
        outgoingLight = outgoingLight * 0.26 + mix(midWater, upperWater, 0.15 + sunlight * (0.43 + 0.66 * beam.w));
        diffuseColor.a *= (1.0 - smoothstep(9.0, 27.0, length(vViewPosition))) * (0.74 + 0.42 * sunlight);
        #include <opaque_fragment>
      `)},yield;const v=new $a(A0,A0,P0,P0);yield,v.rotateX(-Math.PI/2);const x=v.getAttribute("position");for(let d=0;d<x.count;d++)(d&2047)===0&&(yield),x.setY(d,wn(s,x.getX(d),x.getZ(d)));yield*Y1(v);const b=new At({color:new Ie(J0(s).habitat.sand).multiplyScalar(.57*f),transparent:!0});b.onBeforeCompile=d=>{Object.assign(d.uniforms,M),d.vertexShader=`varying vec3 seafloor; varying float shoreTilt;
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
      `)},b.customProgramCacheKey=()=>"rippled-seabed";const y=new Ne(v,b);return y.renderOrder=-15,y.name="sand-and-caustics",e.add(y),yield,yield*U1(e,s,i,M,f,c)}function H1(e,t,a){const s=vt(t),o=e*Math.cos(Math.PI/8),n=new Uf(e,e*1.04,.24,8),r=[],i=[],c=[];function l(d,z,S,k,P,A){return r.push(d,z,S),i.push(k,P,A),r.length/3-1}function f(d,z,S){for(let k=0;k<S;k++){const P=(k+1)%S;c.push(d+k,z+k,z+P,d+k,z+P,d+P)}}const u=Math.PI*2,h=96,m=l(0,.12,0,1,.6,1),g=Array.from({length:h},(d,z)=>{const S=u*z/h,k=.5+.26*Math.sin(5*S)+.18*Math.cos(9*S)+.06*Math.sin(17*S),P=o/Math.cos(S%(u/8)-u/16),A=.066+.31*k+.13*s();return{x:Math.sin(S),z:Math.cos(S),base:P,reach:A,rise:.008+Math.pow(s(),3)*.114*k,cut:s()}}),M=6;for(let d=0;d<M;d++){const z=r.length/3;g.forEach(({x:S,z:k,base:P,reach:A,rise:D,cut:C},L)=>{const F=P+A*[0,.35,.76,.96,1.03,1.09][d],T=[.12,.12+D*.35,.12+D,.054+C*.047,-.008-.034*C,-.12][d];l(S*F,T,k*F,[1,.99,.8,.32,.11,.02][d],C,[1,.94,1,.9,.74,.44][d]),d===0&&c.push(m,z+L,z+(L+1)%h)}),d&&f(z-h,z,h)}const p=r.length/3-h,w=l(0,-.12,0,0,0,.18);for(let d=0;d<h;d++)c.push(p+(d+1)%h,p+d,w);for(let d=0;d<66;d++){const z=g[Math.floor(h*s())],S=d%3===0,k=z.base+z.reach*(S?1.36:.82)+(S?.73*s():0),P=z.x*k,A=z.z*k,D=Math.min((k-o)*.82,(S?.29:.18)*(.36+.64*s())),C=S?.011+s()*.043:.121+D*.38*s(),L=5+Math.floor(s()*3),F=r.length/3,T=s()*u;for(let I=0;I<2;I++)for(let B=0;B<L;B++){const $=T+u*B/L,Z=D*(.76+s()*.35)*(I?.7:1),N=I?C+s()*D*.17:S?-.12:.032;l(P+Math.sin($)*Z,N,A+Math.cos($)*Z*.65,I?.83:.19,s(),I?.99:.55)}f(F+L,F,L);const j=l(P,C+D*.38,A,1,.94,1);for(let I=0;I<L;I++)c.push(j,F+L+I,F+L+(I+1)%L)}n.clearGroups(),n.deleteAttribute("normal"),n.deleteAttribute("uv"),n.setAttribute("position",new Qe(r,3)),n.setAttribute("stratum",new Qe(i,3)),n.setIndex(c);const v=a.children.find(d=>d instanceof G0),x=v?.position.clone().normalize()??new te(.36,.87,.32).normalize(),b=ke.clamp((v?.intensity??2.5)*.4,.11,1),y=new yt({fog:!0,uniforms:Gs.merge([Hs.fog,{uSun:{value:x},uSeed:{value:s()*35},uDay:{value:b},uRadius:{value:o}}]),vertexShader:`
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
      }`});return new Ne(n,y)}class X1{heights={value:null};grid=new It;values=new Float32Array;water;source;version=-1;fit(t){const a=t.getAttribute("seaElevation"),s=a??t.getAttribute("position");if(this.water!==t||this.source!==s||a&&this.values!==a.array){this.heights.value?.dispose(),this.water=t,this.source=s,this.version=-1;const{width:o,height:n,widthSegments:r,heightSegments:i}=t.parameters;this.grid.set(r,i,r/o,i/n),this.values=a?a.array:new Float32Array(s.count),this.heights.value=new Ui(this.values,r+1,i+1,pd,md)}if(this.version!==s.version){if(this.version=s.version,!a)for(let o=0;o<s.count;o++)this.values[o]=s.getZ(o);this.heights.value.needsUpdate=!0}}dispose(){this.heights.value?.dispose(),this.heights.value=null,this.water=void 0,this.source=void 0,this.values=new Float32Array}}const Ii=new WeakMap,K1=`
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
`;function pu(e,t,a){const s=e>1.2,o=s?3.75:2.86,n=s?.91:.67,r=-1.17*e,i=new $a(o*2.36,o*1.02,23,11);i.translate(-o*.595-r,0,0);const c=i.getAttribute("position");c.setUsage(nt),i.setAttribute("color",new ct(new Float32Array(c.count*4).fill(1),4));const l=new At({color:t?9023950:14743028,vertexColors:!0,transparent:!0,opacity:.28,depthWrite:!1,side:Vt,forceSinglePass:!0}),f=new It(0,0,o,n);l.customProgramCacheKey=()=>a?"vessel-grid-3":"vessel-wash-3",l.onBeforeCompile=h=>{a?(h.uniforms.seaGrid={value:a.grid},h.uniforms.seaHeight=a.heights):h.uniforms.washFlow={value:f},h.uniforms.washOrigin={value:r},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
        varying vec2 washLocal;
        uniform float washOrigin;
        ${a?`attribute vec4 stream;
        attribute float washPower;
        varying vec4 flowAtHull;
        varying float strengthAtHull;
        uniform highp sampler2D seaHeight;
        uniform vec4 seaGrid;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        washLocal = position.xy + vec2(washOrigin,0.0);
        ${a?K1:""}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)};const u=new Ne(i,l);return u.name="surface-vessel-wake",u.userData.washFlow=f,u.userData.washScale=e,u.renderOrder=4,u.rotation.x=-Math.PI/2,u.position.set(r,-.08,0),u}function Z1(e,t,a,s){const o=e*.3,n=-e*.235,r=s?.619:t*.504;return{flying:!1,lamps:[{kind:"port",point:[-.058,a+.123,-r]},{kind:"starboard",point:[-.058,a+.123,r]},{kind:"masthead",point:[o,a+.388,0]},{kind:"masthead",point:[n,a+.766,0]},{kind:"aft",point:[s?-2.118:-e*.48,a+.084,0]},{kind:"maneuver",point:[n-.018,a+.893,0]}]}}function Q1(e,t){const a=s=>e?[.253,.015,s*.226]:[t?-.205:-.357,.148,s*(t?.895:.789)];return{flying:!0,lamps:[{kind:"port",point:a(-1)},{kind:"starboard",point:a(1)},{kind:"aft",point:e?[-1.071,.317,0]:[-.767,.05,0]},{kind:"beacon",point:e?[-1.027,.388,0]:[-.18,.17,0]},{kind:"beacon",point:e?[.06,-.178,0]:[-.068,-.11,0]}]}}const J1={port:16719891,starboard:65382,masthead:16776177,aft:16776177,beacon:16717843,maneuver:16777215};function mu(e,t,a=1){const s=[],o=[],n=[],r=ke.degToRad(e.flying?110:112.5);for(const{kind:m,point:g}of e.lamps){const M=m==="port"?-r:m==="starboard"?0:m==="masthead"?-r:-Math.PI,p=m==="port"?0:m==="starboard"||m==="masthead"?r:Math.PI;o.push(...g);const w=new Ie(J1[m]);n.push(w.r,w.g,w.b),s.push(M,p,m==="aft"?r:0,m==="beacon"?1:m==="maneuver"?2:0)}const i=a>1?new Vf:new pt,c=a>1?new wo(new Float32Array(a*16),16).setUsage(nt):void 0;c&&i.setAttribute("lampFrame",c),i.setAttribute("position",new Qe(o,3)),i.setAttribute("color",new Qe(n,3)),i.setAttribute("sector",new Qe(s,4));const l={value:1},f={value:0},u=new Yf({transparent:!0,vertexColors:!0,depthWrite:!1,size:.39,fog:!0});u.customProgramCacheKey=()=>c?"lamp-formation-v2":"civilian-position-lamps-v2",u.onBeforeCompile=m=>{Object.assign(m.uniforms,{beacon:l,maneuver:f,steady:{value:t||e.flying?1:0}}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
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
        if (lampPower<.002) gl_Position=vec4(2.,2.,2.,1.);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
        varying float lampPower;`).replace("#include <opaque_fragment>",`
        float r=length(gl_PointCoord-.5)*2.;
        float center=1.-smoothstep(.085,.207,r);
        float bloom=.79*exp(-r*4.)*(1.-smoothstep(.71,1.,r));
        diffuseColor.a=lampPower*clamp(center+bloom,0.,1.);
        if(diffuseColor.a<.003) discard;
        outgoingLight*=1.6;
        #include <opaque_fragment>`)};const h=new _a(i,u);return h.name=e.flying?"aircraft-position-lights":"underway-position-lights",h.renderOrder=6,h.userData.dreamEmissionExcluded=!0,{lights:h,beacon:l,maneuver:f,plan:e,underway:t,transforms:c}}function ep(e=typeof window>"u"?void 0:window,t=()=>performance.now()/1e3){let a=-1/0,s=[];function o(n){const r=n.detail,i=r?.id;if(r?.reason!=="playing"||i!=="starboard"&&i!=="port"&&i!=="astern"&&i!=="doubt"){s=[];return}a=t()+.04,s=Bh(i)}return e?.addEventListener("sea-whistle-state",o),{active(){if(!s.length)return!1;const n=t()-a;for(const r of s)if(n>=r.start&&n<r.start+r.length)return!0;return!1},dispose(){s=[],e?.removeEventListener("sea-whistle-state",o)}}}const ec=`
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
`,Ze={bridgeGlass:18367062,lamp:50320005,topside:50331648,deck:67108864,submerged:83886080,canopy:102449748,stripe:132494178,vent:137381973,cabin:150994944,crate:167772160,bunting:184549376,airframe:201326592,wing:218103808,turbine:234881024,fan:251658240,airGlass:269824842,inlet:286598187,surveyWing:301989888,landingPad:321997649,spar:341932675},tp=`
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
`,op=`
    vec3 incidentSky=vistaRadiance(vec3(east,abs(reflectedY),south))/light;
    float polish=1.-clamp(roughnessFactor,0.,1.);
    float share=(.31+.27*polish+.09*edge)*(.84+.16*detail);
    highSky=mix(highSky,incidentSky,share);
    horizon=mix(horizon,incidentSky,share*.78);
    // Below the horizon the reflected ray sees the ocean. The second
    // bounce is weaker and takes on the blue-green tint of the water.
    seaReturn+=incidentSky*vec3(.043,.074,.091)*(.72+.28*detail);
`,ap=`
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
`,sp=`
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
`,np=e=>`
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
    vec3 aperture=mix(vec3(.36,.83,.96),marineSky,.21);${e?ap:""}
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
    vec3 seaReturn=mix(vec3(.013,.092,.173),marineSky,.055);${e?op:""}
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
`,gu=new WeakMap;function ip(e){return gu.get(e)?.()}function rp(e,t,a,s){const o={value:0};e.userData.causticClock=o;const n=a?"SUB":s?"SHIP":"AIR",r={value:new te(s?.bridgeX??0,s?.bridgeZ??0,s?.id??0)};function i(l){Object.assign(l.uniforms,{bridge:r,marineTime:o}),l.defines={...l.defines,["MARINE_"+n]:1}}let c;gu.set(e,()=>c||(c=new Vi({side:e.side,colorWrite:!1}),a||(c.customProgramCacheKey=()=>"marine-glow-depth-"+n,c.onBeforeCompile=l=>{i(l),l.vertexShader=`attribute float finishId; uniform vec3 bridge; uniform float marineTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Il)}),c)),e.addEventListener("dispose",()=>{c?.dispose(),c=void 0}),e.customProgramCacheKey=()=>"maritime-finish-10-"+n+(Ri(e)?"-vista":""),e.onBeforeCompile=l=>{i(l);const f=Ri(e);f&&(l.uniforms.vistaProbe={value:f}),Object.assign(l.uniforms,{hullPlan:{value:new te(s?.length??1,s?.beam??1,s?.deckY??0)},marineNight:{value:t?1:0},marineSky:{value:e.userData.marineSky??new Ie(10731224)}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
`+tp+ec+(f?$f:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${sp}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor+=weight*(.54-.37*brush);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        // Keep a band of sky light across the changes of plane of the loft.
        // The geometric normal still defines each cut of the silhouette.
        if(dot(curveView,curveView)>.002) {
          vec3 profile=normalize(curveView);
          if(dot(profile,normal)<0.) profile=-profile;
          normal=normalize(mix(normal,profile,.57));
        }`).replace("#include <opaque_fragment>",np(!!f)+`
#include <opaque_fragment>`)}}const ii=[[-.94,-.7],[-.7,-1],[.32,-.93],[.73,-.58],[1,0],[.73,.58],[.32,.93],[-.7,1],[-.94,.7]],_l=[[-1,-.73],[-.83,-1],[.64,-1],[.96,-.64],[1,.41],[.76,.72],[.29,.72],[.03,1],[-.91,1],[-1,.77]],ft=[[-1,-.71],[-.83,-1],[.62,-1],[1,-.68],[1,.68],[.62,1],[-.83,1],[-1,.71]];function Ki(){const e=[],t=[],a=[],s=[],o=[],n=new Map,r=new Ie,i=new Map;function c(p,w){let v=i.get(p);v||(v=new Map,i.set(p,v));const x=v.get(w);if(x!==void 0)return x;const b=e.length/3;v.set(w,b);const[y,d,z]=p;r.setHex(w&16777215);const S=.87+.09*Math.min(1,Math.max(0,d+.35))+.045*Math.cos(y*1.62-z*2.2);e.push(y,d,z),t.push(r.r*S,r.g*S,r.b*S),a.push(w>>>24);const k=n.get(p);return k?o.push(...k):o.push(0,0,0),b}function l(p,w,v,x){s.push(c(p,x),c(w,x),c(v,x))}function f(p,w,v,x=!1){const b=p.length,y=p.map((d,z)=>{const S=p[z>0?z-1:x?b-1:0],k=p[z<b-1?z+1:x?0:b-1],P=new te().fromArray(k).sub(new te().fromArray(S)).normalize(),A=Math.abs(P.y)>.9?new te(1,0,0):new te(0,1,0),D=new te().crossVectors(P,A).normalize(),C=new te().crossVectors(P,D);return[0,1,2].map(L=>{const F=Math.PI*2*L/3;return new te().fromArray(d).addScaledVector(D,w*Math.cos(F)).addScaledVector(C,w*Math.sin(F)).toArray()})});for(let d=0;d<(x?b:b-1);d++){const z=y[d],S=y[(d+1)%b];for(let k=0;k<3;k++){const P=(k+1)%3;l(z[k],z[P],S[k],v),l(z[P],S[P],S[k],v)}}}function u(p,w,v,x,b,y,d,z,S,k,P,A=!0){const D=(j,I)=>p.map(([B,$])=>[w+B*x*.5*I,j,v+$*b*.5*I]),C=D(y,z),L=D(d,S),F=[w,d,v],T=[w,y,v];for(let j=0;j<p.length;j++){const I=(j+1)%p.length;l(C[j],L[j],C[I],k),l(C[I],L[j],L[I],k),P!==void 0&&(p===ns||p===ft?j>0&&I!==0&&l(L[0],L[I],L[j],P):l(F,L[I],L[j],P)),A&&l(T,C[j],C[I],k)}}function h(p,w,v,x,b,y){const d=[p,b,v-x/2],z=[w,b,v-x/2],S=[w,b,v+x/2],k=[p,b,v+x/2];l(d,S,z,y),l(d,k,S,y)}function m(p,w,v,x,b,y=0){const d=p.map(([P,A,D,C])=>Array.from({length:w},(L,F)=>{const T=F/w*Math.PI*2;return[P,A+D*Math.cos(T),y+C*Math.sin(T)]}));d.forEach((P,A)=>P.forEach((D,C)=>{const L=d[Math.max(0,A-1)][C],F=d[Math.min(A+1,d.length-1)][C],T=new te().fromArray(F).sub(new te().fromArray(L)),j=new te().fromArray(P[(C+1)%w]).sub(new te().fromArray(P[(C+w-1)%w]));n.set(D,j.cross(T).normalize().toArray())}));for(let P=1;P<d.length;P++){const A=d[P-1],D=d[P];for(let C=0;C<w;C++){const L=(C+1)%w,F=Math.cos((C+.5)/w*Math.PI*2),T=F>.49?v:F<-.49?b:x;l(A[C],A[L],D[C],T),l(A[L],D[L],D[C],T)}}const z=d.length-1,S=[p[z][0],p[z][1],y],k=[p[0][0],p[0][1],y];for(let P=0;P<w;P++){const A=(P+1)%w;l(k,d[0][A],d[0][P],x),l(S,d[z][P],d[z][A],v)}}function g(p,w,v,x){const b=p.map(([d,z])=>[d,z,w-v/2]),y=p.map(([d,z])=>[d,z,w+v/2]);for(let d=1;d<p.length-1;d++)l(b[0],b[d+1],b[d],x),l(y[0],y[d],y[d+1],x);for(let d=0;d<p.length;d++){const z=(d+1)%p.length;l(y[d],b[d],y[z],x),l(y[z],b[d],b[z],x)}}function M(p,w,v=!1,x){const b=new pt;b.setAttribute("position",new Qe(e,3)),b.setAttribute("color",new Qe(t,3)),b.setAttribute("curveNormal",new Qe(o,3)),b.setAttribute("finishId",new w0(a,1)),b.setIndex(s),b.computeVertexNormals();const y=new Ne(b,new ra({color:16251642,flatShading:!0,vertexColors:!0,roughness:.56,metalness:.09}));return rp(y.material,w,v,x),y.name=p,y}return{face:l,course:u,stripe:h,loft:m,fin:g,tube:f,finish:M}}const ns=[[-1,-1],[1,-1],[1,1],[-1,1]],$l=new WeakMap;function Zi(e,t,a){let s=$l.get(e);s||$l.set(e,s=new Map);let o=s.get(t);return o||(o=a(),o.geometry.userData.fleetPart=!0,s.set(t,o)),o.clone()}function yu(e,t,a,s,o="",n){if(n)return Zi(n,`hull:${o}:${e}:${t}:${a}:${s}`,()=>yu(e,t,a,s,o));const{face:r,course:i,stripe:c,tube:l,loft:f,finish:u}=Ki(),h=o==="expeditionary-aviation-dock",m=o==="stealth-littoral-corvette",g=o==="short-deck-aviation-ship"||o==="uncrewed-aviation-ship",M=o==="area-defense-destroyer",p=e&&!h,w=e?3.75:t?2.5:2.86,v=e?.91:t?.82:.67,x=h?.239:p?.2:t?.14:m?.067:.115,b=15132892,y=2109498,d=6388355,z=15893810,S=new Ie(a).lerp(new Ie(1979464),.49).getHex(),k=Ze.topside+(h?11680292:m?3492958:t?2511461:S),P=Ze.deck+(p?3952468:5399920),A=p?g?-.15:.19:h?.71:t?.4:m?.18:.035,D=p?.36:0,C=x+(p?.096:h?.185:0);function L(E,q,K,le){const re=ue=>E.map(([Se,Ce,fe])=>[Se,Ce+q*ue,fe]);l(re(1),.00135,15265253,!0),le&&l(re(.48),9e-4,12899539,!0),E.forEach(([ue,Se,Ce],fe)=>{const[xe,,oe]=E[(fe+1)%E.length],he=Math.ceil(Math.hypot(xe-ue,oe-Ce)/K);for(let ge=0;ge<he;ge++){const De=ue+(xe-ue)*ge/he,_e=Ce+(oe-Ce)*ge/he;l([[De,Se,_e],[De,Se+q,_e]],.00125,12964302)}})}const F=[[-.95,-.64],[-.83,-.91],[-.59,-1],[.27,-1],[.53,-.89],[.77,-.56],[.93,-.23],[1.03,0],[.93,.23],[.77,.56],[.53,.89],[.27,1],[-.59,1],[-.83,.91],[-.95,.64]];i(F,0,0,w,v,-.4,-.195,.69,.93,8731176,void 0,!0),i(F,0,0,w,v,-.195,-.112,.93,.945,2308422,void 0,!1),i(F,0,0,w,v,-.112,x-.022,.945,1,k,void 0,!1),i(F,0,0,w,v,x-.022,x,1,1.006,m?y:10203577,P,!1);function T(E,q,K,le,re,ue,Se,Ce,fe=1,xe=ns){i(xe,E,q,re,ue,K,le,1,fe,Se,Ce,!1)}function j(E,q,K,le,re,ue){c(E-K/2,E+K/2,q,le,re,ue)}for(const E of[-1,1]){const q=v*.5*E,K=e?[-.88,-.28,.32]:[-.54,-.21];for(const[le,re]of K.entries()){const ue=e?.47:.255,Se=x-(e?.214:.15);if(T(re,q-E*.008,Se,x-.038,ue,.042,y,y),T(re,q,x-.045,x-.018,ue+.04,.088,d,b),!(le===0&&E>0))if(le!==1)T(re,q+.01*E,Se+.016,Se+.082,ue*.81,.084,z,16764065,.72,ft);else for(const Ce of[-1,0,1])T(re+Ce*ue*.28,q+.012*E,Se,x-.043,.014,.023,d,void 0)}}function I(E,q){j(E,0,.66,.53,q+.003,Ze.landingPad)}const B=C+.004;if(p){i(_l,0,0,4.18,1.22,x,x+.068,.88,1,y,d),i(_l,0,0,4.22,1.235,x+.068,C,1,1,b,P,!0);for(const E of[-.445,.065])c(-1.94,1.81,E,.018,B,b),c(-1.9,1.71,E-.04,.012,B,b);for(let E=0;E<11;E++)c(-1.65+E*.312,-1.47+E*.312,-.205,.029,B,16366686);for(const E of[-1.81,1.79])for(let q=0;q<5;q++)j(E,-.37+q*.08,.19,.04,B,b);for(const E of[-1.28,1.14]){const q=E<0?.335:.245;j(E,q,.52,.3,B,Ze.stripe),j(E,q,.465,.244,B+.003,7440010),j(E,q,.01,.244,B+.006,y)}for(let E=0;E<8;E++)j(-1.63+E*.401,-.54,.056,.035,B,Ze.lamp);for(const E of[-1.468,-1.106]){const K=B+.003;T(E,.389,K+.003,K+.013,.062,.026,15244852,16763736,.94,ft),T(E-.012,.389,K+.013,K+.022,.026,.023,Ze.bridgeGlass,b,.86,ft);for(const le of[-1,1])for(const re of[-.02,.02]){const ue=.389+le*.015,Se=(oe,he)=>[E+re+.006*Math.cos(oe*Math.PI/4),K+.006+.006*Math.sin(oe*Math.PI/4),he],Ce=[E+re,K+.006,ue],fe=Array.from({length:8},(oe,he)=>Se(he,ue)),xe=Array.from({length:8},(oe,he)=>Se(he,ue-le*.005));for(let oe=0;oe<8;oe++){const he=(oe+1)%8,ge=fe[oe],De=fe[he],_e=xe[oe],qe=xe[he];r(Ce,ge,De,y),r(ge,De,_e,y),r(_e,De,qe,y)}}j(E+.014,.389,.021,.003,K+.0134,b)}for(let E=0;E<3;E++){const q=-.84+.047*E,K=.235;T(q,K,C,C+.023,.039,.031,Ze.crate+(E===1?4159877:12151625),16305289),j(q,K,.004,.03,C+.0234,b)}for(const E of[-1,1]){const q=E>0?-.93:-.14,K=E>0?1.48:2.81;T(q,.541*E,x+.012,x+.043,K,.086,Ze.vent,d),l([[q-K*.49,x+.063,.587*E],[q+K*.49,x+.063,.587*E]],.006,b)}}else if(h){I(-.71,x+.004),T(.57,0,x,C,1.57,.72,Ze.cabin+15525327,d,.88,ft),T(.53,0,x+.107,x+.153,1.55,.698,Ze.bridgeGlass,b,.99,ft),T(.46,0,x+.157,x+.175,1.46,.7,b,d);const E=x;for(const q of[-1,1])l([[-1.38,E,q*.29],[-1.56,E+.52,q*.286],[-1.04,E,q*.29]],.035,z),l([[-1.39,E,q*.29],[-1.36,E+.237,q*.29]],.014,y),l([[-1.55,E+.524,q*.295],[-1.55,E+.526,0]],.035,z),l([[-1.55,E+.5,q*.16],[-1.51,E+.205,q*.16]],.005,y),T(-.297,.216*q,E,E+.112,.137,.178,Ze.crate+(q>0?3111817:16228676),b,.98);T(-1.48,0,E+.1,E+.211,.3,.382,z,b,.83,ft),T(-1.46,0,E+.209,E+.29,.188,.248,Ze.bridgeGlass,16352562,.72,ft)}else if(t){T(-1.4,0,.19,.222,.69,.56,y,P);for(const E of[-1,1])l([[-1.03,.052,.21*E],[-1.61,.191,.21*E]],.018,d);I(-1.4,.226),j(-.64,0,.92,.64,B,y);for(const E of[-1,1])for(const[q,K]of[-.87,-.44].entries()){const le=q===(E>0?0:1)?12215103:3832707;T(K,E*.15,B,B+.17,.404,.245,Ze.crate+le,le);for(const re of[-.12,.12])j(K+re,E*.15,.018,.24,B+.003+.17,13350277)}for(const E of[-1,1])l([[-.336,B,.31*E],[-.475,B+.46,.283*E],[-.657,B,.31*E]],.026,15444547),l([[-.477,B+.45,.285*E],[-.477,B+.45,0]],.032,15308078),l([[-.48,B+.42,E*.233],[-.89,B+.29,E*.226]],.006,y);l([[-.39,B+.373,0],[-.85,B+.42,0],[-1.02,B+.385,0]],.024,15181625),l([[-1.02,B+.38,0],[-1.02,B+.162,0]],.006,y)}else{I(-.93,B);const E=[[-1,-.98],[-.24,-.98],[.23,-.86],[.64,-.49],[1,0],[.64,.49],[.23,.86],[-.24,.98],[-1,.98]];T(.927,0,B-.006,B+.044,.966,.555,k,P,.973,E),T(.761,0,B+.044,B+.076,.38,.251,y,d,.92,ft);for(const q of[-1,1])j(.766,q*.08,.26,.011,B+.078,b);m&&T(-.2,0,B,B+.153,.842,.473,4215136,5926002,.71,ft)}const $=A,Z=D,N=C,W=p?.78:m?.727:.83,Q=p?.29:h?.525:.415;T($,Z,N,N+.152,W,Q,Ze.cabin+(m?5333618:h?14407883:10793909),5335156,.88,ft),T($+.066,Z,N+.152,N+.195,W*.82,Q*.93,Ze.bridgeGlass,void 0,1.06,ft),T($+.066,Z,N+.195,N+.218,W*.97,Q*1.1,m?8953254:b,d,1,ft),T($+.09,Z,N+.218,N+.29,W*.67,Q*.88,Ze.bridgeGlass,void 0,1.07,ft),T($+.09,Z,N+.29,N+.315,W*.82,Q*1.05,m?d:b,9676456,.96,ft);for(const E of[-1,1])T($+.024,Z+E*Q*.478,N+.067,N+.132,W*.58,.032,Ze.vent,b),T($+.27,Z+E*Q*.34,N+.315,N+.347,.044,.04,y,d);const X=$-(p?.505:m?.51:.5);T(X,Z,N,N+.243,.255,Q*.78,m?y:5465204,void 0,.76,ft),T(X,Z,N+.243,N+.282,.194,Q*.59,m?8299431:z,void 0,1,ft),T(X,Z,N+.282,N+.329,.194,Q*.59,Ze.vent,y,.92,ft);const ee=$-.044;!m&&!p&&(T($+.166,Z,N+.305,N+.359,.081,.081,y,d,.9),f([[-.075,.36,.016,.015],[-.049,.365,.06,.059],[0,.37,.075,.077],[.049,.365,.06,.059],[.075,.36,.016,.015]].map(([E,q,K,le])=>[$+.18+E,N+q,K,le]),8,b,b,b,Z)),T(ee,Z,N+.315,N+.545,m||M?.297:.142,m||M?.188:.1,m?y:d,b,m?.62:.38),T(ee,Z,N+.525,N+.7,.024,.024,y,b);for(const[E,q]of[.442,.545,.625].entries()){const K=.29-E*.079;T(ee,Z,N+q,N+q+.021,K,.052,y,b);for(const le of[-1,1])T(ee+le*K*.42,Z,N+q+.02,N+q+.068,.018,.016,Ze.spar,Ze.spar)}if(T(ee,Z,N+.699,N+.723,.039,.035,d,b),h||L(ft.map(([E,q])=>[$+.09+E*W*.37,N+.315,Z+q*Q*.48]),p?.009:.012,.128,!1),!p){L(F.map(([K,le])=>[K*w*.491,x+(K>.3&&!h&&!t?.03:0),le*v*.488]),h?.013:.016,h?.32:.221,!m&&!h);const E=w*.48,q=x+(!t&&!h?.045:0);l([[E,q,0],[E,q+.126,0]],.006,12044748),l([[E,q+.1,0],[E,q+.13,0]],.007,d);for(const K of[-1,1]){const le=w*.414;if(T(le,K*.066,q,q+.039,.064,.036,y,d),l([[le-.045,q+.038,K*.066],[le+.045,q+.038,K*.066]],.009,b),T($+W*.343,Z+K*Q*.476,C+.013,C+.124,.056,.019,d,b),!t&&!h)for(const re of[.76])l([[re-.03,B+.078,K*.064],[re-.03,B+.099,K*.064],[re+.03,B+.099,K*.064],[re+.03,B+.078,K*.064]],.0045,b)}}for(const E of[-1,1]){const q=Z+E*Q*.34;l([[$+.27,N+.342,q],[$+.322,N+.47,q]],.0045,6386308),l([[ee,N+.653,Z],[$+.274,N+.381,q]],.003,2637129),l([[ee,N+.678,Z],[X,N+.35,Z+E*Q*.21]],.0029,2307907),l([[X,N+.328,Z+E*Q*.21],[X,N+.36,Z+E*Q*.21]],.007,11649983),l([[ee,N+.522,Z],[ee,N+.492,Z+E*.18]],.0065,d),l([[ee,N+.492,Z+E*.18],[ee,N+.588,Z+E*.18]],.004,b)}l([[ee,N+.716,Z],[ee,N+.832,Z]],.0045,y);const ae=(E,q)=>[ee-E*.027,N+(q?.818:.754)-.003*E+(E===6&&!q?.021:0),Z],ne=Array.from({length:7},(E,q)=>[ae(q,!1),ae(q,!0)]);for(let E=0;E<6;E++){const[q,K]=ne[E],[le,re]=ne[E+1],ue=Ze.bunting+(E===1?b:16088873);r(q,K,re,ue),r(q,re,le,ue),r(q,re,K,ue),r(q,le,re,ue)}const G=Z1(w,v,p?C:x,p);for(const{point:[E,q,K],kind:le}of G.lamps){if(le==="maneuver")continue;const re=p?C:x,ue=le==="masthead"&&E<0,Se=q+(ue?.117:0),Ce=ue?E-.018:E;if(le==="masthead"){const fe=p?.155:0,xe=q-.063;l([[Ce,re,fe],[Ce,xe,0],[Ce,Se-.01,0]],.009,d),l([[Ce-.056,re,p?.228:-.114],[Ce,xe,0],[Ce+.056,re,p?.192:.114]],.0037,y),ue&&l([[Ce,q-.018,-.085],[Ce,q-.018,.085]],.006,b)}else l([[Ce,re,K],[Ce,Se-.01,K]],.006,d)}const ce=u(e?"flight-deck-and-island":"hull-and-wheelhouse",s,!1,{length:w,beam:v,deckY:x,bridgeX:A,bridgeZ:D,id:h?52:g?24:p?18:m?73:t?65:M?41:39});return ce.userData.navigationPlan=G,ce}function vu(e,t,a){if(a)return Zi(a,`sub:${e}:${t}`,()=>vu(e,t));const{loft:s,course:o,fin:n,tube:r,stripe:i,finish:c}=Ki(),l=e?1.2:1.04,f=Ze.submerged,u=e?16292156:13787442,h=1717313,m=3692387,g=11322044;s([[-l,0,.056,.055],[-l*.94,0,.079,.078],[-l*.79,0,.124,.126],[-l*.63,0,.173,.178],[-l*.42,0,.198,.204],[.07,0,.211,.22],[l*.55,.002,.21,.216],[l*.78,.008,.195,.202],[l*.88,.013,.164,.171],[l*.946,.013,.12,.131],[l*.99,.014,.059,.059],[l,.014,.019,.019]],28,f+3560036,f+2637905,f+1386041);for(const M of[.594,.639]){const p=(M-.55)/.23;s([[l*M,.004,.214-p*.015,.22-p*.014],[l*(M+.013),.004,.213-p*.015,.219-p*.014]],20,u,u,u)}s([[-l-.049,0,.064,.066],[-l-.04,0,.081,.082],[-l+.039,0,.071,.073]],14,m,m,m),s([[-l-.054,0,.055,.055],[-l-.05,0,.055,.055]],12,h,h,h),s([[-l-.067,0,.011,.011],[-l-.054,0,.024,.024]],10,u,u,u),o(ii,0,0,1.36*l,.235,.132,.228,1.23,.81,2900553,2241343);for(const M of[-1,1])i(-.48*l,.26*l,M*.075,.01,.231,12833471);for(const M of[-.34*l,.41*l])o(ft,M,0,.135,.124,.228,.239,1,.88,11648946,6455170,!1);o(ft,.108,0,.53,.18,.21,.267,1.22,.946,m,h,!1),o(ft,.112,0,.49,.173,.265,.36,1,.82,m,h,!1),o(ft,.112,0,.402,.143,.36,.37,1,.99,u,u,!1),o(ft,.112,0,.401,.14,.37,.396,1,.971,Ze.canopy,h,!1),o(ft,.112,0,.39,.13,.396,.428,1,.92,2506316,9480103,!1);for(const M of[.017,.148]){const p=M<.1?.53:.485;o(ns,M,0,.025,.019,.428,p,1,1,4216934,12897470,!1),o(ns,M,0,.032,.022,p,p+.012,1,1,12222545,15716769,!1)}for(const M of[-1,1]){for(const p of[-.44,-.26,-.08,.1,.28,.46])r([[p,.224,M*.081],[p,.261,M*.081]],.0032,g);r([[-.49,.237,M*.081],[-.44,.261,M*.081],[.46,.261,M*.081],[.5,.232,M*.081]],.0034,g);for(const p of[-.039,-.008])r([[p,.257,M*.097],[p,.402,M*.076]],.004,h);for(const p of[.28,.31,.34,.37]){const w=M*(.097-(p-.257)*.15);r([[-.039,p,w],[-.008,p,w]],.0034,g)}for(const p of[.07,.139,.208])o(ns,p,M*.064,.039,.009,.402,.417,1,1,Ze.canopy,h)}if(e){o(ii,.128,0,.17,.64,.3,.331,.86,1,h,m);for(const M of[-1,1])i(.08,.14,M*.284,.024,.334,u)}else{o(ii,.43,0,.17,.82,0,.041,.87,1,h,m);for(const M of[-1,1])i(.39,.452,M*.358,.026,.044,u)}for(const M of[-1,1]){const p=M*.112;s([[l*.793,.058,.025,.024],[l*.857,.058,.037,.036],[l*.906,.058,.03,.029]],8,m,m,m,p),s([[l*.906,.058,.021,.022],[l*.915,.058,.017,.017]],8,Ze.canopy,Ze.canopy,Ze.canopy,p)}return i(-.57*l,-.48*l,0,.062,.232,u),o(ii,-l*.79,0,.245,.62,-.018,.015,.94,1,3429995,6523282),n([[-l*.91,.052],[-l*.68,.052],[-l*.77,.268],[-l*.88,.286]],0,.042,4941943),n([[-l*.88,-.25],[-l*.78,-.242],[-l*.69,-.055],[-l*.91,-.055]],0,.042,3295320),n([[-l*.885,.225],[-l*.754,.225],[-l*.768,.257],[-l*.884,.267]],0,.044,u),c("submersible-hull-and-sail",t,!0)}const cp=[[-.49,-.99],[-.3,-1.02],[.22,-.17],[.3,0],[.22,.17],[-.3,1.02],[-.49,.99],[-.18,.12],[-.18,-.12]],lp=[[-.25,-1],[-.08,-1.05],[.18,-.11],[.18,.11],[-.08,1.05],[-.25,1],[-.12,0]],fp=[[-.3,-.65],[-.09,-.68],[.26,-.1],[.26,.1],[-.09,.68],[-.3,.65],[-.05,0]];function wu(e,t,a,s,o){if(o)return Zi(o,`air:${e}:${t}:${a}:${s}`,()=>wu(e,t,a,s));const{loft:n,course:r,fin:i,tube:c,stripe:l,face:f,finish:u}=Ki(),h=e.includes("uncrewed"),m=e.includes("rescue"),g=m?16077601:15631926,M=14606294,p=7506070,w=2375249,v=Ze.airframe+2311256,x=Ze.airframe+new Ie(a).lerp(new Ie(13818847),.65).getHex(),b=/surveillance|patrol|relay|refueling|support/.test(e);if(t){const d=m?Ze.airframe+15226906:h?v:x;n([[-1.042,.11,.026,.03],[-.989,.11,.05,.042],[-.872,.11,.048,.046],[-.505,.081,.075,.074],[-.298,.052,.132,.139],[-.21,.041,.177,.174],[-.103,.037,.196,.189],[.178,.039,.211,.202],[.312,.026,.198,.198],[.458,.002,.148,.168],[.567,-.018,.098,.115],[.617,-.03,.052,.062],[.63,-.026,.013,.016]],16,d,d,v),n([[.174,.116,.112,.192],[.25,.11,.136,.204],[.383,.102,.13,.196],[.5,.076,.11,.163],[.568,.042,.078,.11],[.596,.018,.044,.067]],14,Ze.airGlass,Ze.airGlass,w),c([[.201,.243,0],[.335,.25,0],[.477,.207,0],[.567,.136,0],[.608,.051,0]],.013,M);for(const z of[-1,1]){c([[.193,-.106,z*.165],[.191,.128,z*.205],[.199,.234,z*.085]],.012,M),c([[.433,.014,z*.19],[.402,.141,z*.192],[.401,.214,z*.073]],.0095,p),r(ft,.021,z*.186,.264,.051,-.069,.143,.975,1,d,p);for(const S of[-.045,.087])r(ft,S,z*.209,.111,.022,.038,.136,1,.97,Ze.canopy,w);c([[-.062,.003,z*.216],[.058,.003,z*.216]],.009,w),c([[-.046,-.036,z*.211],[.098,-.036,z*.211]],.018,g),c([[-.327,-.186,.217*z],[-.25,-.207,.217*z],[.319,-.207,.217*z],[.393,-.167,.217*z]],.023,w);for(const S of[-.089,.248])c([[S,-.188,z*.22],[S,-.089,z*.16],[S,-.066,z*.124]],.018,p);n([[-.244,.174,.039,.038],[-.195,.184,.07,.072],[-.022,.194,.072,.074],[.096,.192,.046,.051]],9,p,p,w,.117*z),n([[-.294,.188,.036,.041],[-.205,.175,.045,.044]],9,w,w,w,.117*z),r(ns,.481,z*.076,.055,.042,-.108,-.088,1,.94,w,p)}r(ft,.03,0,.217,.21,.169,.267,1,.75,p,w),r(ft,.03,0,.075,.075,.245,.33,1,.7,w,p);for(const z of[-.744,-.675]){const S=z<-.7?.062:.067;n([[z,.098,S,S],[z+.045,.096,S+.004,S+.004]],10,g,g,g)}i([[-1.044,.056],[-.826,.091],[-.982,.361],[-1.069,.369]],0,.055,v),i([[-1.062,.309],[-.945,.309],[-.976,.357],[-1.065,.365]],0,.058,g),r(ft,-.732,0,.113,.459,.092,.115,1,.94,w,M);for(const z of[-1,1])r(ns,-.735,z*.194,.088,.049,.115,.12,1,1,g,g,!1);c([[-.974,.236,0],[-.974,.236,.075]],.023,p);for(let z=0;z<4;z++){const S=(L,F)=>[-.974+Math.cos(z*Math.PI/2)*L-Math.sin(z*Math.PI/2)*F,.236+Math.sin(z*Math.PI/2)*L+Math.cos(z*Math.PI/2)*F,.071],k=S(0,-.013),P=S(.168,-.019),A=S(.167,.011),D=S(0,.012),C=Ze.fan+(z%2===0?w:g);f(k,P,A,C),f(k,A,D,C),f(k,A,P,C),f(k,D,A,C)}r(ft,-1.027,0,.035,.032,.362,.38,1,.75,w,p)}else{r(b?lp:cp,0,0,1.7,b?1.84:1.65,-.025,.045,.96,1,v,(b?Ze.surveyWing:Ze.wing)+(h?6388620:10203068)),r(fp,-.5,0,.87,.88,.045,.08,.96,1,w,x);const z=h?Ze.airframe+4546424:x,S=b?.667:.832;if(n([[-.754,.052,.039,.044],[-.65,.034,.064,.075],[-.415,.028,.085,.112],[-.169,.032,.122,.147],[.05,.041,.14,.148],[.247,.043,.131,.135],[.434,.024,.099,.105],[.556,.017,.078,.086],[S-.044,.001,.026,.027],[S,0,.006,.006]],18,z,z,v),h||(n([[.013,.134,.044,.059],[.101,.146,.071,.081],[.193,.144,.089,.09],[.319,.126,.079,.078],[.402,.109,.052,.064],[.477,.083,.021,.032]],14,Ze.canopy,Ze.canopy,w),n([[.229,.141,.092,.092],[.244,.141,.091,.091]],12,p,p,w),c([[.036,.179,0],[.118,.225,0],[.2,.235,0],[.317,.211,0],[.455,.124,0]],.007,p)),b){i([[-.697,.046],[-.285,.061],[-.545,.354],[-.676,.358]],0,.051,v),i([[-.677,.271],[-.469,.271],[-.526,.333],[-.676,.335]],0,.053,g);for(const k of[-1,1])for(const P of[-.283,-.206,-.129,-.052,.025]){const A=.154+.089*Math.min(0,P);r(ft,P,k*A,.028,.074,.047,.014,1,.98,Ze.canopy,p)}}else for(const k of[-1,1])i([[-.71,.038],[-.273,.042],[-.534,.327],[-.677,.331]],.137*k,.026,v),i([[-.681,.259],[-.48,.259],[-.531,.32],[-.675,.324]],.137*k,.029,g),i([[-.683,.218],[-.447,.218],[-.459,.235],[-.681,.235]],.137*k,.028,M);for(const k of[-1,1]){const P=(b?.352:.118)*k,A=b?-.068:.007,D=b?0:-.414;n([[D-.287,A,.052,.054],[D-.226,A,.065,.067],[D-.142,A,.086,.088],[D+.11,A,.088,.091],[D+.211,A,.067,.072]],12,p,p,w,P),n([[D+.207,A,.069,.074],[D+.224,A,.07,.074]],12,M,M,M,P),n([[D+.225,A,.058,.062],[D+.231,A,.052,.059]],12,Ze.inlet,Ze.inlet,Ze.inlet,P),n([[D-.328,A,.053,.053],[D-.273,A,.055,.057]],12,Ze.turbine+4477275,Ze.turbine+4477275,Ze.turbine+4477275,P),n([[D-.332,A,.045,.046],[D-.328,A,.046,.047]],10,1385515,1385515,1385515,P),b&&c([[D,A,P],[.071,.018,P]],.042,p)}for(const k of[-1,1]){const P=b?-.124:-.276,A=k*(b?.826:.72),D=$=>[b?.121+$:.162+$,.046,k*.17],C=$=>[P+$,.046,A],L=[D(0),D(-.022),C(.034),C(.063)];k<0&&L.reverse();const[F,T,j,I]=L;f(F,T,j,15068905),f(F,j,I,15068905),c([[P-.049,.046,A],[P-.081,.132,A+k*.069]],.014,p),l(P-.065,P+.057,A,.062,.047,15435067),l(P-.043,P+.082,A-k*.064,.037,.047,15787719);const B=p;r(ft,P-.081,A+k*.069,.024,.024,.129,.144,1,.77,B,B,!1)}}const y=u(t?"rotorcraft-cabin-and-boom":"wing-and-canopy",s);return y.userData.navigationPlan=Q1(t,b),y}function xu(e){if(e)return Zi(e,"rotor",()=>xu());const{course:t,finish:a}=Ki();t(ft,0,0,.113,.113,-.028,.042,1,.71,3162449,8821919);for(const s of[0,Math.PI*2/3,Math.PI*4/3]){const o=Math.cos(s),n=Math.sin(s),r=(i,c,l)=>{const f=(i+c)/2,u=(c-i)/2,m=[[-u,-.035],[u,-.012],[u,.06],[-u,.044]].map(([g,M])=>[g*o-M*n,g*n+M*o]);t(m,f*o,f*n,2,2,0,.018,1,1,l,l)};r(.031,.109,9546415),r(.109,.681,2965837),r(.681,.73,14936539),r(.73,.83,15319427)}return a("three-blade-rotor",!1)}function up(e,t){const a=Ii.get(e);if(a)return a.fit(t);const s=t.getAttribute("position"),o=e.geometry.getAttribute("position"),{width:n,height:r,widthSegments:i,heightSegments:c}=t.parameters;e.updateWorldMatrix(!0,!1);const l=e.matrixWorld.elements;if(!(Math.abs(l[9])<.001)){for(let f=0;f<o.count;f++){const u=o.getX(f),h=o.getY(f),m=l[0]*u+l[4]*h+l[12],g=l[1]*u+l[5]*h+l[13],M=l[2]*u+l[6]*h+l[14],p=ke.clamp((m/n+.5)*i,0,i-1e-6),w=ke.clamp((M/r+.5)*c,0,c-1e-6),v=Math.floor(p),x=Math.floor(w),b=p-v,y=w-x,d=x*(i+1)+v,z=d+i+1,S=d+1,k=z+1,P=b+y<=1,A=s.getZ(P?d:k),D=P?s.getZ(S)-A:A-s.getZ(z),C=P?s.getZ(z)-A:A-s.getZ(S),L=P?0:1,F=A+(b-L)*D+(y-L)*C,T=D*i/n*l[8]+C*c/r*l[10],j=l[9]-T;o.setZ(f,(F+.025-g)/(j>.001?j:l[9]))}o.needsUpdate=!0}}function hp(e,t,a,s){const o=e.getAttribute("position"),n=e.getAttribute("color"),r=e.getAttribute("waveDetail"),i=1/Math.max(.08,t.peakToTrough*.5);for(let c=0;c<o.count;c++){const l=Q0(t,o.getX(c),o.getY(c),s)*(r?.getX(c)??1),f=ke.clamp(l*i,-1,1),u=Math.max(0,f-.2),h=Math.max(0,f+.3)*.085+u*u*.25,m=1+Math.min(0,f)*.26;o.setZ(c,l),n.setXYZ(c,a.r*m+h*.53,a.g*m+h*.77,a.b*m+h*.87)}o.needsUpdate=n.needsUpdate=!0}function dp(e,t){const a={value:0},{directionX:s,directionY:o}=t.components[0];return e.customProgramCacheKey=()=>"underwater-surface",e.onBeforeCompile=n=>{n.uniforms.crestTime=a,n.uniforms.waveDirection={value:new Ft(s,o)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      `)},a}function pp(){const e=[],t=[],a=[[[-.81,-.08,0],[-.58,-.01,.045],[-.35,.09,.065],[-.08,.12,.035],[.16,.07,0]],[[.23,.08,0],[.38,.055,.036],[.62,-.015,.026],[.79,-.09,0]],[[-.55,-.15,0],[-.36,-.11,.023],[-.18,-.1,0]]];for(const o of a)for(const[n,[r,i,c]]of o.entries()){const l=e.length/3;e.push(r,i-c,0,r,i+c,0),n&&(o[n-1][2]>0&&t.push(l-2,l,l-1),c>0&&t.push(l,l+1,l-1))}const s=new pt;return s.setAttribute("position",new Qe(e,3)),s.setIndex(t),s}const ya={horizontalSegments:72,verticalSegments:10,veilCount:5,maxCurtains:7,maxVertices:52045},Wr={base:.9,textureContribution:.26,darknessContribution:.06};function ri(e,t,a){const s=ya.verticalSegments+1,o=(ya.horizontalSegments+1)*s;return e*o+t*s+a}function mp(e){const t=ya.horizontalSegments,a=ya.verticalSegments,s=(t+1)*(a+1)*ya.veilCount,o=ya.maxVertices/ya.maxCurtains,n=new Float32Array(o*3),r=new Float32Array(o*2),i=new Uint8Array(o);let c=0;const l=[-2,-1,0,1,2];l.forEach((p,w)=>{for(let v=0;v<=t;v+=1){const x=v/t,b=x-.5,d=x*Math.PI*2+e.phase*.3,z=Math.pow(Math.max(0,Math.sin(x*Math.PI)),.48),S=Math.sin(d*1.8+e.phase*.22),k=(x-(.51+.1*Math.sin(e.phase)))/.121,P=Math.exp(-k*k),A=-e.width*.095*Math.sin(2.65*k)*P,D=b*e.width+e.lateralBend*(.42*Math.sin(2.45*d)+.21*S)+A,C=e.verticalSpan*(.23*Math.sin(d*1.16)+.1*Math.sin(d*2.9+S)+.035*Math.sin(d*5.5)+.21*P*Math.cos(2.1*k)),L=e.curvature*Math.sin(d*.84+e.phase*.19)+e.rippleDepth*Math.sin(2.45*d+S)+e.curvature*.4*P,F=e.verticalSpan*(.19+1.09*z)*(.92+.12*Math.cos(2.1*d)),T=p*e.thickness*(.14+.09*S);for(let j=0;j<=a;j+=1){const I=j/a,B=.8-I,$=D+B*e.verticalSkew*(.35+.38*S)+T*Math.sin(d),Z=C+B*F,N=L+T+B*e.rippleDepth*.095,W=c++;n[3*W]=$,n[3*W+1]=Z,n[3*W+2]=N,r[2*W]=x,r[2*W+1]=I,i[W]=w}}});const f=new Uint16Array(l.length*t*a*6),u=new Float32Array(o).fill(1),h=new Uint8Array(s);let m=0;function g(p,w,v){const x=m/3;if(h[v]){const b=c++;n[3*b]=n[3*v],n[3*b+1]=n[3*v+1],n[3*b+2]=n[3*v+2],r[2*b]=r[2*v],r[2*b+1]=r[2*v+1],i[b]=i[v],v=b}else h[v]=1;u[v]=.976+(x*17+e.layer*23)%9/8*.024,f[m++]=p,f[m++]=w,f[m++]=v}for(let p=0;p<l.length;p+=1)for(let w=0;w<t;w+=1)for(let v=0;v<a;v+=1){const x=ri(p,w,v),b=ri(p,w,v+1),y=ri(p,w+1,v),d=ri(p,w+1,v+1);(w+v+p)%2===0?(g(x,b,y),g(b,d,y)):(g(x,b,d),g(x,d,y))}const M=new pt;return M.name="fastnoise-domain-warp-spline-veils",M.setAttribute("position",new ct(n,3)),M.setAttribute("uv",new ct(r,2)),M.setAttribute("aVeilIndex",new ct(i,1)),M.setAttribute("aFacetShade",new ct(u,1)),M.setIndex(new ct(f,1)),M.computeVertexNormals(),M.computeBoundingBox(),M.computeBoundingSphere(),M}const gp=`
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
`;function yp(e,t){return new yt({name:"fastnoise-domain-warp-spline-aurora-material",uniforms:Gs.merge([Hs.fog,{uColor:{value:new Ie(e.color)},uAccentColor:{value:new Ie(e.accentColor)},uLowerEdgeColor:{value:new Ie(e.lowerEdgeColor)},uOpacity:{value:e.opacity},uTime:{value:0},uPhase:{value:e.phase},uWaveAmplitude:{value:e.waveAmplitude},uWaveSpeed:{value:e.waveSpeed},uDarkness:{value:t.darknessMultiplier},uProminence:{value:nu(e.layer)}}]),vertexShader:`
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
      ${gp}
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
    `,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,fog:!0,side:Vt,blending:Xs,toneMapped:!1})}function vp(e,t){const a=new oo;a.name="fastnoise-domain-warp-aurora-engine";const s=t.visible?t.bands.slice(0,ya.maxCurtains).map((o,n)=>{const r=new Ne(mp(o),yp(o,t));return r.name=`${t.hemisphere}-snaking-aurora-${n+1}`,r.position.set(o.x,o.height,o.depth),r.rotation.y=o.tilt,r.rotation.x=o.pitch,r.rotation.z=o.roll,r.renderOrder=-14,r.frustumCulled=!1,Object.assign(r.userData,{baseX:o.x,baseY:o.height,baseZ:o.depth,baseRotationX:o.pitch,baseRotationY:o.tilt,baseRotationZ:o.roll,baseOpacity:o.opacity,phase:o.phase,lowerEdgeColor:o.lowerEdgeColor,layer:o.layer,hemisphere:t.hemisphere,lateralDrift:o.lateralDrift,verticalDrift:o.verticalDrift,depthDrift:o.depthDrift,primaryPeriod:o.primaryPeriod,secondaryPeriod:o.secondaryPeriod,veilCount:ya.veilCount}),a.add(r),r}):[];return e.add(a),{root:a,curtains:s,plan:t,source:"fastnoise-lite-domain-warp-mit-adaptation"}}function wp(e,t,a){if(!e)return;const s=a?0:Math.max(0,t);e.curtains.forEach((o,n)=>{const r=o.userData.phase,i=Math.sin(s/o.userData.primaryPeriod*Math.PI*2+r),c=Math.sin(s/o.userData.secondaryPeriod*Math.PI*2+r*.61+n*.37),l=Math.sin(s/(o.userData.primaryPeriod*.53)*Math.PI*2+r*1.29),f=i*.48+c*.33+l*.19;if(o.position.x=o.userData.baseX+(a?0:f*o.userData.lateralDrift),o.position.y=o.userData.baseY+(a?0:(c*.67+l*.33)*o.userData.verticalDrift),o.position.z=o.userData.baseZ+(a?0:(i*.48-c*.35+l*.17)*o.userData.depthDrift),o.rotation.y=o.userData.baseRotationY+(a?0:f*.018),o.rotation.x=o.userData.baseRotationX+(a?0:c*.021+l*.014),o.rotation.z=o.userData.baseRotationZ+(a?0:i*.018-c*.012),o.material instanceof yt){o.material.uniforms.uTime.value=s;const u=a?.94:.9+(f*.5+.5)*.1;o.material.uniforms.uOpacity.value=o.userData.baseOpacity*u}})}const Ot=Object.freeze({version:"ndcg-0.2-view-conditioned-native-color",sigmaRatios:Object.freeze([.012,.035,.075]),weights:Object.freeze([.65,.3,.05]),gain:.28,supportSigmas:3,taperStart:2.5,primaryPeriod:31,secondaryPeriod:47,luminanceKnee:.22,luminanceCeiling:.35});function xp(e){if(!Number.isFinite(e)||e<0||e>=Ot.supportSigmas)return 0;const t=Math.max(0,(e-Ot.taperStart)/.5),a=1-t*t*(3-2*t);return Math.exp(-.5*e*e)*a}function bp(e=.5){if(!Number.isFinite(e)||e<.25||e>.5)throw new RangeError("Invalid glow quadrature step");const t=[],a=Math.ceil(Ot.supportSigmas/e);let s=0;for(let o=-a;o<=a;o++)for(let n=-a;n<=a;n++){const r=xp(Math.hypot(n*e,o*e));r!==0&&(t.push({x:n*e,y:o*e,weight:r}),s+=r)}return Object.freeze(t.map(o=>Object.freeze({...o,weight:o.weight/s})))}const ia=bp();function Mp(e,t,a,s){if(s||!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(a))return 1;const o=Math.max(0,e);return 1+.02*Math.sin(o%Ot.primaryPeriod*Math.PI*2/Ot.primaryPeriod+t%(Math.PI*2))+.01*Math.sin(o%Ot.secondaryPeriod*Math.PI*2/Ot.secondaryPeriod+a%(Math.PI*2))}function kp(e,t,a,s){if(!es(e)||!es(t)||!es(a)||!es(s))return 0;const o=e*a*s/(2*t);return Number.isFinite(o)?o:0}function Wl(e,t,a){return(t.x-e.x)*(a.y-e.y)-(t.y-e.y)*(a.x-e.x)}const es=e=>Number.isFinite(e)&&e>0,Br=e=>Number.isFinite(e)&&e>=0,Nr=(e,t)=>e.x-t.x||e.y-t.y;function bu(){return{sorted:[],hull:[]}}function Sp(e,t=bu()){if(e.length<3)return 0;const{sorted:a,hull:s}=t,o=e.length<=16;for(let l=0;l<e.length;l++){const f=e[l];if(!Number.isFinite(f.x)||!Number.isFinite(f.y))return 0;let u=l;if(o)for(;u>0&&Nr(f,a[u-1])<0;)a[u]=a[u-1],u--;a[u]=f}o||(a.length=e.length,a.sort(Nr));let n=0;for(let l=0;l<e.length;l++){const f=a[l];(n===0||Nr(f,a[n-1])!==0)&&(a[n++]=f)}if(n<3)return 0;let r=0;for(let l=0;l<n;l++){const f=a[l];for(;r>=2&&Wl(s[r-2],s[r-1],f)<=0;)r--;s[r++]=f}const i=r;for(let l=n-2;l>=0;l--){const f=a[l];for(;r>i&&Wl(s[r-2],s[r-1],f)<=0;)r--;s[r++]=f}let c=0;for(let l=1;l<r;l++){const f=s[l-1],u=s[l];c+=f.x*u.y-f.y*u.x}return Number.isFinite(c)?Math.abs(c)*.5:0}function zp(e,t,a,s,o,n){if(!es(e)||!es(t)||!es(n)||!Br(a)||!Br(s)||!Br(o))return 0;const r=Math.max(a*s,a*o,s*o);if(!Number.isFinite(r)||r<=0)return 0;const i=n*Math.sqrt(t/r);return!Number.isFinite(i)||i<=0?0:Math.min(e,i)}const Bl=Object.freeze({frequencyHz:.24,amplitude:.1}),Pi=Object.freeze({haloMeshesPerSubject:0,maxHaloMeshes:0,maxSourceTextureSize:2048,maxBufferPixels:8388608});function Ap(e,t){return 1}function F0(e,t,a,s=1){if(!["ship","submarine","aircraft","creature"].includes(a))throw new RangeError("Unknown dream-emission kind");if(!["dawn","day","dusk","night"].includes(t))throw new RangeError("Unknown dream-emission time");if(!Number.isFinite(e))throw new RangeError("Invalid dream-emission seed");const o=vt(it(e,a,"dream-emission")),n=t!=="day";return Object.freeze({kind:a,enabled:n,haloStrength:n?Ot.gain:0,primaryPeriod:Ot.primaryPeriod,secondaryPeriod:Ot.secondaryPeriod,primaryPhase:o()*Math.PI*2,secondaryPhase:o()*Math.PI*2})}function Mu(e){return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0}function Pp(e,t,a,s){const o=Mp(t,e.primaryPhase,e.secondaryPhase,a),n=Mu(s);if(a||!e.enabled||e.kind==="creature"||n===0||!Number.isFinite(t)||!Number.isFinite(e.primaryPhase)||!Number.isFinite(e.secondaryPhase))return o;const r=Nh(Math.max(0,t),e.primaryPhase,Bl.frequencyHz);return o+r*Bl.amplitude*n}function Nl(e,t){const a=e.userData.dreamEmission;a&&(a.movementIntensity=a.profile.kind==="creature"?0:Mu(t))}function Ol(e){let t=e;for(;t;){if(!t.visible||t.userData.dreamEmissionAuthorized===!1)return!1;t=t.parent}return!0}function Cp(e,t){if(e===t.userData.ring||e===t.userData.wake||e.geometry instanceof cs)return!0;let a=e;for(;a&&a!==t;){if(a.userData.dreamEmissionExcluded===!0||/(?:wake|reaction|dream-emission-aura|contact-marker)/i.test(a.name))return!0;a=a.parent}return!1}function T0(e,t){if(ku(e),!t.enabled||e.userData.dreamEmissionAuthorized===!1||![t.haloStrength,t.primaryPhase,t.secondaryPhase].every(Number.isFinite)||t.haloStrength<0||t.haloStrength>1)return;e.updateWorldMatrix(!0,!0);const a=e.matrixWorld.clone().invert(),s=new qs,o=new Mt,n=[];if(e.traverse(i=>{if(!(i instanceof Ne)||i instanceof Xt||i instanceof gd||Cp(i,e))return;const c=i.material;(c instanceof ra||c instanceof At)&&(i.morphTargetInfluences?.length||(n.push({mesh:i,material:c}),(!i.geometry.userData.fleetPart||!i.geometry.boundingBox)&&i.geometry.computeBoundingBox(),i.geometry.boundingBox&&(o.multiplyMatrices(a,i.matrixWorld),s.union(i.geometry.boundingBox.clone().applyMatrix4(o)))))}),!n.length||s.isEmpty())return;const r=s.clone();e.userData.dreamEmission={profile:t,parts:n,referenceBox:r,referenceSphere:r.getBoundingSphere(new $o),haloFactor:1,movementIntensity:0},e.userData.dreamEmissionHaloMeshes=0}function ku(e){e.userData.dreamEmission&&(delete e.userData.dreamEmission,delete e.userData.dreamEmissionHaloMeshes)}function Dp(e,t,a){for(const s of e){const o=s.userData.dreamEmission;o&&(o.haloFactor=Pp(o.profile,t,a,o.movementIntensity))}}const Ss={maxGroups:6,maxIndividuals:48,maxBirds:24,maxPenguins:14,maxSeals:8,maxLargeAnimals:8},ql={winter:1,spring:.55,summer:0,autumn:0},ci={winter:0,spring:.45,summer:1,autumn:.7},Ul={winter:.08,spring:.82,summer:1,autumn:.52},Vl={winter:0,spring:.67,summer:1,autumn:.31},Yl={winter:.43,spring:.89,summer:1,autumn:.64},Or={winter:.28,spring:.9,summer:1,autumn:.62},Gl={winter:.32,spring:.82,summer:1,autumn:.74},Ci={"pelagic-island-arc":{climate:"ocean",proximityToLand:"coastal",iceEdge:!1,candidates:[["dolphin",8],["shark",5],["turtle",5],["manta",5],["whale",4,ql],["seabird",12]]},"western-tropical-passage":{climate:"ocean",proximityToLand:"coastal",iceEdge:!1,candidates:[["dolphin",8],["turtle",6],["shark",5],["whale",3,ql],["seabird",12],["shorebird",7]]},"equatorial-convergence":{climate:"ocean",proximityToLand:"near-land",iceEdge:!1,candidates:[["dolphin",8],["turtle",5],["shark",4],["manta",6,{wet:1,dry:.72}],["seabird",10],["shorebird",9,{wet:.82,dry:1}]]},"temperate-strait":{climate:"ocean",proximityToLand:"near-land",iceEdge:!1,candidates:[["dolphin",8],["seal",4],["shark",4,{winter:.5,spring:.75}],["turtle",4,{winter:0,spring:.5,autumn:.75}],["seabird",11],["shorebird",8,{winter:.42,spring:.88,autumn:.78}]]},"boreal-ice-gate":{climate:"arctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["seal",8],["dolphin",7,{winter:0,spring:.5,autumn:.62}],["orca",5,{winter:.5,spring:.78}],["whale",4,ci],["seabird",10,Ul],["shorebird",6,Vl]]},"polar-archipelago":{climate:"arctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["seal",8],["orca",6,{winter:0,spring:0,autumn:.48}],["whale",4,{...ci,spring:0}],["seabird",11,Ul],["shorebird",5,Vl]]},"southern-ice-margin":{climate:"antarctic",proximityToLand:"offshore",iceEdge:!0,candidates:[["penguin",14,Yl],["seal",8],["whale",5,ci],["orca",6,Gl],["seabird",13,Or]]},"austral-research-corridor":{climate:"antarctic",proximityToLand:"near-land",iceEdge:!0,candidates:[["penguin",14,Yl],["seal",8],["whale",4,ci],["orca",5,Gl],["seabird",12,Or],["shorebird",4,Or]]}},Su={turtle:"sea turtles",manta:"manta rays",orca:"orcas",penguin:"penguins",seal:"seals",whale:"humpback whales",dolphin:"dolphins",shark:"sharks",seabird:"pelagic seabirds",shorebird:"coastal birds"},Fp={turtle:"Sea turtle",manta:"Manta ray",orca:"Orca",whale:"Humpback",dolphin:"Dolphin",shark:"Shark",penguin:"Penguin",seal:"Seal",seabird:"Seabird",shorebird:"Shorebird"};function Tp(e){return Fp[e]}function Di(e,t,a){return Math.max(t,Math.min(a,Number.isFinite(e)?e:t))}function Rp(e){return e==="antarctic"?Ci["southern-ice-margin"]:e==="arctic"?Ci["polar-archipelago"]:Ci["pelagic-island-arc"]}function Lp(e,t){if(e==="manta")return 0;const a=e==="seabird"||e==="shorebird";if(a&&t.storming)return 0;const s=a?{dawn:.86,day:1,dusk:.68,night:.1}:e==="penguin"?{dawn:.82,day:1,dusk:.76,night:.34}:{dawn:.9,day:1,dusk:.95,night:.72};let o=t.storming?e==="whale"||e==="dolphin"?.44:.24:1;t.precipitation!=="none"&&(o*=a?.38:.78),o*={clear:1,scattered:.96,broken:.82,overcast:a?.64:.88}[t.clouds],a?o*=1-Di((t.windSpeed-18)/32,0,.78):o*=1-Di((t.seaState-4)/7,0,.42),o*=.42+Di(t.visibility/11,0,1)*.58;const n=a||e==="penguin"?0:e==="shark"||e==="turtle"?.12:.36;return n+(1-n)*o*s[t.time]}function Ep(e,t){return e==="seabird"||e==="shorebird"?t()<.56?"gliding":"circling":e==="penguin"?"commuting":e==="seal"?t()<.58?"commuting":"swimming":e==="whale"||e==="orca"||e==="turtle"?"surfacing":e==="shark"?"swimming":e==="dolphin"&&t()<.68?"porpoising":"swimming"}const jp={seabird:[.166,.064,1.56,.82],shorebird:[.205,.078,1.14,.64],whale:[.105,.029,1.34,.63],orca:[.147,.047,1.22,.51],shark:[.142,.038,1.03,.52],dolphin:[.134,.026,1.14,.47],seal:[.163,.06,.63,.29],penguin:[.199,.057,.49,.19],turtle:[.103,.043,.66,.24],manta:[.119,.039,.92,.36]},Ip={turtle:[30,50],penguin:[40,100],seal:[65,155],manta:[36,105],shark:[65,190],dolphin:[42,105],whale:[75,205],orca:[50,165]};function _p(e,t,a,s,o){const n=vt(it(e,t,"members")),r=it(e,t,"group-route"),i=vt(r),c=t==="seabird"||t==="shorebird",l=o+(i()-.5)*.25,u=(t==="turtle"||t==="seal"||t==="penguin"||t==="shorebird"?7:9.5)+i()*3,h=Math.cos(l)*u,m=c?5.5+i()*5:.08,g=Math.sin(l)*u,M=i()*Math.PI*2,p=t==="turtle"?.32:t==="shark"?.26:t==="manta"?.28:0,[w,v,x,b]=jp[t],y=w+i()*v,d=x+i()*b,z=.72+i()*.14,S=ss[t][1]*Do,k=S*(c?1.16:t==="turtle"?1.92:t==="manta"?1.51:1.33),P=(c?Math.ceil((a-1)/2):(Math.min(3,a)-1)/2)*k,A=Math.max(d,P*1.35/(z*z)),D=i()<.5?-1:1,[C,L]=c?[0,0]:Ip[t],F=(C+i()*(L-C))*Do,T=vt(it(e,t,"resting-waypoints")),j=t==="penguin"&&s>1?Math.min(s-1,Math.max(1,Math.floor(s*.28))):0,I=new Set(Array.from({length:j?s:0},($,Z)=>({index:Z,order:T()})).sort(($,Z)=>$.order-Z.order).slice(0,j).map(({index:$})=>$));let B=0;return Array.from({length:a},($,Z)=>{const N=Math.ceil(Z/2),W=Z===0?0:Z%2?-1:1,Q=-(c?N*1.04:Math.floor(Z/3)*1.62)*S,X=(c?W*N:Z%3-(Math.min(a,3)-1)/2)*k;return{id:`${t}-${Z}`,memberIndex:Z,groupSize:a,groupSeed:r,drillIndex:I.has(Z)?-1:B++,drillCount:a-j,groupX:h,groupY:m,groupZ:g,routePhase:M-D*Z*p,formationX:Q,formationZ:X,x:h+Q,y:m,z:g+X,depth:F+(n()-.5)*(c?0:.36*S),scale:z0(t,n()),heading:l,phase:M+Z*.38+n()*.15,speed:y,radius:A,routeEccentricity:z,routeDirection:D,restingPose:I.has(Z)}})}function $p(e){const t=Ci[e.regionId],a=t?.climate===e.climate?t:Rp(e.climate),s=vt(it(e.seed,e.regionId,"wildlife-grounds"))()*Math.PI*2,o=[];let n=Ss.maxIndividuals;a.candidates.forEach(([f,u,h],m)=>{if(n<=0||o.length>=Ss.maxGroups)return;const g=f==="seabird"||f==="shorebird",M=f==="shorebird"&&a.proximityToLand==="coastal"?.62:1,p=h?.[e.season]??1,w=f==="penguin"?Ss.maxPenguins:f==="seal"?Ss.maxSeals:g?Ss.maxBirds:Ss.maxLargeAnimals,v=vt(it(e.seed,e.regionId,f,"wildlife-plan")),x=v(),b=f==="turtle"||f==="shark"||f==="manta"?.74+v()*.26:1,y=Math.min(u,w)*Di(p*M*b,0,1),d=Math.min(n,Math.floor(y*Lp(f,e)+x)),z=g?d:Math.min(n,Math.floor(y+x));if(!z)return;const S=e.storming||e.time==="night",k=f==="seal"&&(!a.iceEdge||S)||f==="dolphin"&&e.storming?"swimming":Ep(f,v),P=s+m*Math.PI*2/a.candidates.length;o.push({id:`${f}-${m}`,kind:f,label:Su[f],behavior:k,count:z,surfaceCount:d,members:_p(e.seed,f,z,d,P)}),n-=z});const r=o.reduce((f,u)=>f+u.count,0),i=o.map(f=>`${f.count} ${f.label}`).join(", "),c=`${a.proximityToLand.replace("-"," ")}${a.iceEdge?" at an ice edge":""}`,l=r?`Across all views, the area supports ${r} animals (${i}). Their presence fits the accepted region, ${e.season} season, ${e.time}, weather, sea state, visibility, and ${c}. Wildlife is non-tactical scenery. It never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`:`No recognizable wildlife is visible in this view because the accepted region, ${e.season} season, ${e.time}, weather, sea state, visibility, and ${c} do not support a credible sighting. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`;return{seed:e.seed,regionId:e.regionId,proximityToLand:a.proximityToLand,iceEdge:a.iceEdge,groups:o,individualCount:r,description:l}}function tc(e,t){if(t==="stars")return[];const a=[],s=t==="subsurface";for(const o of e.groups){const n=o.kind==="seabird"||o.kind==="shorebird",r=s?o.count:o.surfaceCount;if(!r||s&&(n||o.behavior==="resting"))continue;const i=o.kind==="penguin"&&s&&e.iceEdge,c=e.iceEdge&&(o.kind==="penguin"||o.kind==="seal")&&(o.behavior==="commuting"||o.behavior==="resting"),l=s?"subsurface":n?"air":c?"ice":"surface";for(let f=0;f<r;f++){const u=o.members[f];if(i&&u.restingPose)continue;const h=u.restingPose&&l==="ice",m=i?o.members[u.drillIndex??u.memberIndex]:u;a.push({...u,memberIndex:m.memberIndex,groupSize:i?u.drillCount??r:r,drillCount:(u.drillCount??o.count)-(o.count-r),formationX:m.formationX,formationZ:m.formationZ,x:m.x,z:m.z,restingPose:h,groupId:o.id,kind:o.kind,label:o.label,medium:l,behavior:s?"swimming":h?"resting":o.behavior})}}return a}function Wp(e,t){const a=tc(e,t),s=new Map;a.forEach(r=>s.set(r.kind,(s.get(r.kind)??0)+1));const o=[...s.entries()].map(([r,i])=>`${i} ${Su[r]}`).join(", "),n=`${e.proximityToLand.replace("-"," ")}${e.iceEdge?" at an ice edge":""}`;return a.length?`${a.length} environmental wildlife forms are visible in the ${t} view: ${o}. The sighting fits the accepted region and ${n}. Wildlife is non-tactical scenery: it never represents a contact, identity clue, sensing capability, decision, score, or operational claim.`:`No recognizable wildlife is visible in the ${t} view. The scenario's validated ecological context remains ${n}. Wildlife never represents a contact, sensing capability, decision, score, or operational claim.`}function Hl(e){return e.kind==="fish"?"The fish tilts into a playful bank, flashing its fins.":e.kind==="ray"?"The ray banks in greeting on a broad sweep of its wings.":e.kind==="manta"?"The manta ray dips one wing and banks through a long, sweeping glide.":e.kind==="turtle"?"The sea turtle raises its head and paddles forward with a pair of broad strokes.":e.kind==="orca"?e.medium==="surface"?"The orca rolls onto one flank, then slips under the waves.":"The orca banks past on a powerful sweep of its tail.":e.kind==="penguin"?e.restingPose&&e.medium==="ice"?"The resting penguin braces with its flippers, pushes itself upright, confusedly scratches its head with one flipper, then settles happily back down at its waypoint.":e.medium==="subsurface"?"The penguin darts through the water, loops back, and seems delighted by the attention.":"The penguin gives a bright little hop and flutters its flippers on the ice.":e.kind==="seal"?e.medium==="ice"?"The seal lifts a flipper, wiggles happily, and settles back onto the ice.":e.medium==="subsurface"?"The seal rolls through the water and loops back with an easy flick of its flippers.":"The seal bobs above the waves and answers with a cheerful little splash.":e.kind==="whale"?e.medium==="subsurface"?"The whale rolls gently through the water, its tail sweeping a broad, calm arc.":"The whale rises into a slow, joyful roll and leaves a low faceted splash among the waves.":e.kind==="dolphin"?e.medium==="subsurface"?"The dolphin darts ahead, turns neatly, and loops back through a trail of bubbles.":"The dolphin arcs playfully over the next wave and slips back into the water.":e.kind==="shark"?e.medium==="subsurface"?"The shark sweeps into a smooth turn, flicks its tail, and cruises back through the blue.":"The shark lifts its dorsal fin through the next wave, gives a lively tail flick, and slips safely below the surface again.":e.kind==="shorebird"?"The coastal bird gives an eager wing flutter and hops into a small sea breeze.":"The seabird banks toward the breeze, flutters brightly, and settles back into its glide."}const Bp={Fusilier:{depth:.136,eye:.029,fork:.17,dorsal:1,back:2643370,flank:5229543,line:16767827,fin:16762191},"Bigeye scad":{depth:.117,eye:.044,fork:.18,dorsal:2,back:2316150,flank:8244153,line:16768900,fin:7322534},Mackerel:{depth:.094,eye:.021,fork:.17,dorsal:2,back:1669499,flank:6803148,line:3626100,fin:4482686},"Arctic cod":{depth:.112,eye:.031,fork:.11,dorsal:3,back:6378849,flank:11973804,line:16771019,fin:8421267},Lanternfish:{depth:.116,eye:.049,fork:.12,dorsal:1,back:2699604,flank:5467041,line:10208228,fin:7969995},Silverfish:{depth:.091,eye:.029,fork:.13,dorsal:2,back:5334153,flank:10079194,line:16121855,fin:9022154},Trevally:{depth:.17,eye:.025,fork:.2,dorsal:2,back:2709873,flank:7911353,line:14542782,fin:14197842},Tuna:{depth:.136,eye:.022,fork:.21,dorsal:2,back:1652597,flank:4423102,line:11719917,fin:15252057},"Sea bass":{depth:.126,eye:.024,fork:.13,dorsal:2,back:4154996,flank:7646127,line:14017988,fin:6784652},Cod:{depth:.131,eye:.023,fork:.085,dorsal:3,back:7888199,flank:11769453,line:16772543,fin:12161894},Toothfish:{depth:.127,eye:.028,fork:.08,dorsal:2,back:3618891,flank:7828615,line:11775405,fin:6250356},Icefish:{depth:.109,eye:.033,fork:.1,dorsal:2,back:7042176,flank:11586258,line:13952984,fin:11122124}};function Np(e,t){const a=e&&Bp[e];if(t||!a)return{...Gd(t),hinge:t?.13:.075,detail:0};const{depth:s,eye:o,fork:n,back:r,flank:i,line:c,fin:l,dorsal:f}=a,u=yn(),h=yn(),m=yn(),g=yn(),M=.036+.34*s,p=e==="Tuna"||e==="Mackerel",w=e==="Icefish"||e==="Toothfish";u.profile([[-.39,0,s*.18,M*.23],[-.26,0,s*.44,M*.48],[-.12,.003,s*.76,M*.78],[.049,.004,s,M],[.17,.003,s,M],[.28,0,s*.84,M*.83],[.364,-.009,s*(w?.43:.56),M*.55],[.436,w?.003:-.014,s*.11,M*.18]],(S,k)=>k>.73?r:k>.33?i:k>-.1&&S<.25?c:k<-.72?e==="Lanternfish"?7046563:16774110:12116459,12);for(const S of[-1,1])h.skin("y",[[0,-.045,0,.075,.016],[n*.44*S,-.111,0,n<.12?.096:.063,.012],[n*S,-.239,0,.017,.005]],(k,P)=>Math.abs(k)>=n?13757931:P<-.45?r:l,6);m.skin("z",[[0,.075,-.013,.057,.018],[.041,.023,-.028,.064,.016],[.105,p?-.151:-.09,-.074,.009,.006]],(S,k)=>k>.6?c:l,6);function v(S,k,P,A,D,C=u){C.skin("y",[[k,S,0,P,.011],[k+A,S-P*.55,0,P*.19,.003]],(L,F)=>F<0?D:l,5)}v(.065,s*.77,f>1?.083:.157,s*.75,r),f>1&&v(-.099,s*.58,.072,s*.53,r),f>2&&v(-.241,s*.38,.072,s*.43,r),v(-.132,-s*.53,.082,-s*.55,12771035);for(const S of[-1,1])g.eye(.277,.023,M*.78*S,o,S);if(p)for(let S=0;S<5;S++)for(const k of[-1,1])v(-.18-S*.035,k*s*(.54-S*.079),.017,k*.024,l,g);const x=m.geometry(),b=x.clone().scale(1,1,-1),y=b.getIndex().array;for(let S=0;S<y.length;S+=3)[y[S],y[S+1]]=[y[S+1],y[S]];const d=g.geometry(),z={body:Gf([u.geometry(),d]),tail:h.geometry(),fin:x,right:b};for(const S of Object.values(z))S.userData.fleetPart=!0;return{...z,hinge:M*.72,detail:d.index.count}}function Op(e,t){const a=t==="Mackerel"?1:t==="Lanternfish"?2:t==="Cod"||t==="Arctic cod"?3:e.detail?4:0;function s(n,r,i,c){const l=new Qe(new Float32Array(n.attributes.position.count*3),3);for(let f=0;f<l.count;f++)l.setXYZ(f,r,i,c);return n.setAttribute("swimJoint",l),n}const o=Gf([s(e.tail,-.36,0,0),s(e.fin,0,e.hinge,0),s(e.right,0,-e.hinge,0),s(e.body,0,0,a)]);return e.detail&&(o.userData.distanceCount=o.index.count-e.detail),o}function qp(e){const t=e.onBeforeCompile;e.customProgramCacheKey=()=>"swimming-wildlife-gouache",e.onBeforeCompile=(a,s)=>{t.call(e,a,s),a.vertexShader=a.vertexShader.replace("#include <common>",`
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
        #include <opaque_fragment>`)}}function Up(e,t,a,s,o,n){const r=new pt;for(const[u,h]of Object.entries(t.attributes))r.setAttribute(u,h);r.setIndex(t.index);const i=new Hf(new Float32Array(s*5),5).setUsage(nt);r.setAttribute("finAngles",new as(i,3,0)),r.setAttribute("tailAngles",new as(i,2,3));const c=new Xt(r,a,s);c.name=o,c.instanceMatrix.setUsage(nt),c.matrixAutoUpdate=!1;const l=new $o(new te(0,-4,0),n?0:15);c.boundingSphere=l;const f={mesh:c,bounds:l,angles:i,school:n,longest:0,next:0,updated:NaN};if(n&&t.userData.distanceCount){const u=new te,h=new Ft;c.onBeforeRender=(m,g,M)=>{const p=-u.copy(l.center).applyMatrix4(M.matrixWorldInverse).z-l.radius,w=.5*m.getDrawingBufferSize(h).y*M.projectionMatrix.elements[5];r.setDrawRange(0,p*8>f.longest*w?t.userData.distanceCount:1/0)}}return e.add(c),f}const R0=32,Ws=Math.PI*2;function li(e,t,a){return e<=t||e>=a?0:Math.sin((e-t)/(a-t)*Math.PI)**2}function fi(e,t,a){return e<=t||e>=a?0:Math.PI/(a-t)*Math.sin((e-t)/(a-t)*Ws)}function qr(e,t,a){const s=Math.max(0,Math.min(1,(e-t)/(a-t)));return(a-t)*(s/2-Math.sin(Ws*s)/(Ws*2))}function zu(e){const t=e.schoolSize===void 0,a=Math.max(1,Math.min(48,Math.floor(e.schoolSize??10))),s=Math.max(0,Math.min(t?48:384,Math.floor(e.schoolCount))),o=Math.max(0,Math.min(t?8:16,Math.floor(e.solitaryCount)));return{schoolCount:s,solitaryCount:o,size:a,groups:Math.ceil(s/a)}}function Au(e){const{schoolCount:t,solitaryCount:a,groups:s,size:o}=zu(e),n=e.schoolSize===void 0||!!e.rayLabel;return Array.from({length:t+a},(r,i)=>{const c=i<t,l=i-t,f=c?Math.floor(i/o):s+l,u=c?i%o:0;return{groupId:c?`fish-school-${f}`:`foraging-individual-${l}`,memberIndex:u,routeIndex:f,school:c,kind:!c&&n&&l%3===0?"ray":"fish",medium:"subsurface"}})}function Vp(){return{time:NaN,clock:0,travel:0,headingRate:0,cosine:0,sine:0,x:0,z:0,dx:0,dz:0,spread:0,spreadRate:0,regroupRate:0,forageRate:0,turnRate:0,surgeRate:0,regroup:0,forage:0,turn:0,surge:0,phase:"cruise"}}function Yp(e,t,a){const s=new Ne(t.body,a);s.name="sea-life-body",e.add(s);const o=new oo;o.name="sea-life-tail-joint",o.position.x=-.36;const n=new Ne(t.tail,a);o.add(n);const r=new oo,i=new oo;r.name="sea-life-left-fin-joint",i.name="sea-life-right-fin-joint",r.position.z=t.hinge,i.position.z=-r.position.z,r.add(new Ne(t.fin,a));const c=new Ne(t.right,a);return i.add(c),e.add(o,r,i),s.matrixAutoUpdate=n.matrixAutoUpdate=r.children[0].matrixAutoUpdate=c.matrixAutoUpdate=!1,{tail:o,leftFin:r,rightFin:i}}function Gp(e,t,a,s){return t?z0("ray",s):a&&e.fishLength?e.fishLength*(.85+.3*s)*Do/ss.fish[2]:!a&&e.solitaryLabel==="Icefish"?(.45+.2*s)*Do/ss.solitary[2]:!a&&e.solitaryLabel==="Sea bass"?(.6+.25*s)*Do/ss.solitary[2]:z0(a?"fish":"solitary",s)}const L0=[[.355,-.015,.033],[.68,.077,-.103],[1.45,-.17,.21],[3.78,.51,-.63],[7.2,-.29,-.26],[9.5,1.5,.88],[11.6,-2.3,-.73],[14.5,.83,1.2],[16.8,-3.3,.56],[18.1,3.21,-.19]];function Hp(e,t,a,s){const o=vt(t),n=[],r=new ra({color:new Ie(a).lerp(new Ie(16777215),.81),vertexColors:!0});Hd(r),s&&qp(r);const i=[],{groups:c,solitaryCount:l,schoolCount:f,size:u}=zu(e),h=e.schoolSize===void 0,m=e.light==="night"?1:e.light==="dawn"||e.light==="dusk"?.5:0,g=e.key==="polar-trench"||e.key==="pelagic-deep";for(let b=0;b<c+l;b++){const y=b<c,z=(b-c)/Math.max(1,l)*Ws+.4,[S,k,P]=L0[b%L0.length],A=y?h?.55+o()*.16:.077+.024*b+o()*.024:.68+o()*.24,D=h?y?.139:.136:y?(.011+o()*.007)/A:.076,C=!h&&g&&b>=3?(1-m)*(e.fishLabel==="Lanternfish"?3.2:1.25):0,L=y?h?-2.1-b*.52:-2.5-S*.12+P-C:-2.8-o()*1.3-C;i.push({frame:Vp(),anchorSlot:y&&b<3&&!h?b:-1,depthFloor:(e.seabedY??-12)+1.1,x:y?h?b%2===0?-4.2:4.2:9.5-.671*S+.741*k:Math.cos(z)*10,y:Math.max((e.seabedY??-12)+1.1,L),z:y?h?(Math.floor(b/2)-.5)*7:10.5-.741*S-.671*k:Math.sin(z)*10,radius:A,eccentricity:h?.58+o()*.2:(b<2?.86:.67)+o()*.12,speed:D,clockOffset:o()*R0,headingOffset:o()*Ws,dive:h?.32:y?.019+A*.061:.103,waveHeight:h||!y?.012:.004,scullHeight:h||!y?.003:.0011})}const M=Au(e),p=new Map,w=new Map,v=new Map,x=M.reduce((b,y)=>b+ +(y.kind==="ray"),0);for(const{kind:b,school:y,memberIndex:d,routeIndex:z,groupId:S}of M){const k=i[z],P=b==="ray",A=Gp(e,P,y,o()),D=new oo;D.name=P?"environmental-sea-ray":"environmental-school-fish",D.scale.setScalar(A);const C=P?e.rayLabel:y?e.fishLabel:e.solitaryLabel,L=C||b,F=p.get(L)??Np(C,P);p.set(L,F);let T;if(s){const ne=y?S:b;let G=v.get(ne);if(!G){const ce=w.get(L)??Op(F,C);w.set(L,ce);const E=y?Math.min(u,f-z*u):P?x:l-x;G=Up(s,ce,r,E,ne,y),v.set(ne,G)}T={draw:G,index:G.next++}}else T=Yp(D,F,r);const j=z%3,I=h?3:j===1?4:6,B=Math.floor(d/I),$=d%I-(I-1)/2,Z=B/Math.max(1,Math.ceil(u/I)-1),N=j===0?.54+.6*Math.sin(Z*Math.PI):j===1?.89:.65+.68*Z,W=(e.fishLength??.27)*Do,Q=((Math.ceil(u/I)-1)*.5-B)*2.87-(j===1?Math.abs($):0)-(h?0:o()*.71),X=h?0:($+B%2*.38+(o()-.5)*.29)*2.5*N,ee=h?0:(o()-.5)*(j===1?3:5)+.73*Math.sin(B),ae={route:k,rig:T,row:B,offsetX:y?h?-B*.021:Q*W:0,offsetZ:y?h?$*.015:X*W:0,offsetY:y&&!h?ee*W:0,phase:o()*Ws,lastTime:NaN,lastGreeting:NaN};if("draw"in T&&y){T.draw.longest=Math.max(T.draw.longest,A*ss.fish[2]);const ne=T.draw.bounds;ne.radius=Math.max(ne.radius,Math.hypot(ae.offsetX,ae.offsetZ)+Math.abs(ae.offsetY)+.065)}D.userData.seaLife=ae,D.userData.wildlifeTime=r.userData.wildlifeTime,D.userData.environmentalWildlife=!0,D.userData.groupId=S,D.userData.memberId=`${S}-${d}`,D.userData.memberIndex=d,D.userData.kind=b,D.userData.species=C,D.userData.medium="subsurface",D.userData.reactionStartedAt=Number.NEGATIVE_INFINITY,D.userData.schoolMember=y,D.userData.baseX=k.x,D.userData.baseY=k.y,D.userData.baseZ=k.z,D.userData.radius=k.radius+Math.hypot(ae.offsetX,ae.offsetZ),n.push(D)}return n.length===0&&r.dispose(),oc(n,0,!0),n}function Xp(e,t,a){const s=a.x-t.x,o=a.y-t.y,n=a.z-t.z,r=Math.hypot(s,n),i=Math.hypot(r,o);if(!e.length||!(r>1e-5)||!Number.isFinite(i))return;const c=-n/r,l=s/r,f=ke.clamp(i/9,.77,1.48),u=e[0].userData,h=u.motionState==="active-pose-frozen",m=u.seaLife.lastTime;let g=!1;for(const M of e){const p=M.userData.seaLife,{route:w,rig:v}=p;if(w.anchorSlot<0)continue;const[x,b,y]=L0[w.anchorSlot],d=b*f;w.x=t.x+s*x/i+c*d,w.z=t.z+n*x/i+l*d,w.y=ke.clamp(t.y+o*x/i+y,w.depthFloor,-1.26),w.frame.time=NaN,M.userData.baseX=w.x,M.userData.baseY=w.y,M.userData.baseZ=w.z,p.lastTime=NaN,"draw"in v&&(v.draw.updated=NaN),g=!0}if(g){for(const M of e)M.userData.seaLife.route.anchorSlot=-1;oc(e,m,h)}}function Kp(e,t,a){const s=e.frame;if(s.time===t)return s;const o=t+e.clockOffset,n=o%R0,r=Math.floor(o/R0),i=li(n,19,25),c=li(n,25,32),l=li(n,14,19),f=li(n,1,13),u=a?1.38:2.44,h=o*u,m=fi(n,1,13),g=f*Math.sin(h)*(.48/u),M=.48*(f*Math.cos(h)+m*Math.sin(h)/u),p=r*35.7+n+2.1*qr(n,14,19)+.3*qr(n,19,25)-.7*qr(n,25,32)+g,w=e.headingOffset+e.speed*p,v=-Math.sin(w),x=Math.cos(w)*e.eccentricity,b=1/Math.sqrt(v*v+x*x),y=v*b,d=-x*b,z=1-i*.4,S=fi(n,19,25),k=e.speed*(1+2.1*l+.3*i-.7*c+M),P=-e.eccentricity*k/(v*v+x*x);return s.time=t,s.clock=o,s.travel=p,s.headingRate=P,s.cosine=y,s.sine=d,s.x=e.x+Math.cos(w)*e.radius,s.z=e.z+Math.sin(w)*e.radius*e.eccentricity,s.dx=v*e.radius*k,s.dz=x*e.radius*k,s.spread=z,s.spreadRate=-.4*S,s.regroupRate=S,s.forageRate=fi(n,25,32),s.turnRate=fi(n,14,19),s.surgeRate=m,s.regroup=i,s.forage=c,s.turn=l,s.surge=f,s.phase=n<14?"cruise":n<19?"turn":n<25?"regroup":"forage",s}function oc(e,t,a){const s=a||!Number.isFinite(t)?0:Math.max(0,t);for(let o=0;o<e.length;o++){const n=e[o],r=n.userData.seaLife,{route:i,rig:c}=r,l=(t-n.userData.reactionStartedAt)/1.8,f=l>=0&&l<=1?a?1:Math.sin(l*Math.PI):0;if(n.userData.motionState=a?"active-pose-frozen":"coordinated-route-active",r.lastTime===s&&r.lastGreeting===f)continue;const u=n.userData.kind==="ray";n.userData.wildlifeTime.value=s;const h=Kp(i,s,u),{clock:m,travel:g,headingRate:M,cosine:p,sine:w,spread:v,spreadRate:x,turn:b,regroup:y,forage:d,surge:z}=h,S=p*r.offsetX+w*r.offsetZ*v,k=-w*r.offsetX+p*r.offsetZ*v,P=h.dx+M*k+w*r.offsetZ*x,A=h.dz-M*S+p*r.offsetZ*x,D=m*1.44-r.row*.78,C=s*1.64+r.phase,L=u?.031:i.waveHeight,F=u?.011:i.scullHeight,T=L*z*Math.sin(D)+.48*r.offsetZ*b,j=F*(1.2-y-d);n.position.set(h.x+S,i.y-d*i.dive+r.offsetY*v+Math.sin(C)*j+T,h.z+k);const I=-i.dive*h.forageRate+r.offsetY*x+1.64*Math.cos(C)*j-F*(h.regroupRate+h.forageRate)*Math.sin(C)+L*(h.surgeRate*Math.sin(D)+1.44*z*Math.cos(D))+.48*r.offsetZ*h.turnRate,B=Math.atan2(I,Math.sqrt(P*P+A*A)),$=s*(u?1.31:5.18)+g*(u?1.04:3.1)+r.phase+.47*Math.sin(C),Z=Math.sin($),N=Math.sin($-.93),W=N*(u?.23:.51+.18*b+.16*Math.cos(C)),Q=u?N*.15:.028*Z,X=.094*Math.cos(C),ee=Z*(u?.63:.27)+f*.26,ae=N*(u?.28:.14),ne=f*.52+Math.atan(M*.56)+(u?.31:.12)*Math.sin(C)+.05*N;if(n.rotation.set(ne,Math.atan2(-A,P),B,"YZX"),n.userData.behaviorPhase=h.phase,"draw"in c){const{draw:G,index:ce}=c;n.updateMatrix(),G.mesh.setMatrixAt(ce,n.matrix);const E=G.angles.array,q=ce*5;E[q]=ee,E[q+1]=X,E[q+2]=ae,E[q+3]=W,E[q+4]=Q,(G.updated!==s||r.lastTime===s)&&(G.updated=s,G.angles.needsUpdate=!0,G.mesh.instanceMatrix.needsUpdate=!0,G.school&&G.bounds.center.set(h.x,i.y-d*i.dive,h.z))}else c.tail.rotation.set(0,W,Q),c.leftFin.rotation.set(ee+X,0,ae),c.rightFin.rotation.set(-ee+X,0,ae);r.lastTime=s,r.lastGreeting=f}}const ho=56,Jo=32,Ja=32,E0=32,Fn=new Float32Array(E0**3);let Ha=2246822507;for(let e=0;e<Fn.length;e++)Ha^=Ha<<13,Ha^=Ha>>>17,Ha^=Ha<<5,Fn[e]=(Ha>>>0)/4294967296;function ui(e,t,a){const s=Math.floor(e),o=Math.floor(t),n=Math.floor(a),r=h=>h*h*(3-2*h),i=r(e-s),c=r(t-o),l=r(a-n),f=(h,m)=>{const g=((n+m&31)*E0+(o+h&31))*E0,M=Fn[g+(s&31)];return M+(Fn[g+(s+1&31)]-M)*i};return(f(0,0)*(1-c)+f(1,0)*c)*(1-l)+(f(0,1)*(1-c)+f(1,1)*c)*l}const hi=e=>Math.max(0,Math.min(1,e)),ln=new Map;function Zp(e,t,a){const s=[t,e.shapeSeed,...a.toArray().map(w=>w.toFixed(4))].join("/"),o=ln.get(s);if(o)return o;const n=e.shapeSeed%104729/104729*Math.PI*2,r=n*2.14,i=t==="stratus"||t==="nimbostratus",c=t==="cumulonimbus",l=Math.sin(n)<0?-1:1,f=w=>Fn[e.shapeSeed+Math.imul(w,2731)&32767],u=Array.from({length:8+Math.floor(f(1)*7)},(w,v)=>{const x=v*6+13,b=v===0?-.13+.25*Math.sin(n):f(x)*1.56-.78,y=Math.max(.16,1-Math.abs(b+.16)*.89);return{u:b,z:v===0?-.08:f(x+1)*1.09-.53,radius:v===0?.31:.12+f(x+2)*.24,spread:v===0?.44:.22+.35*f(x+3),height:(v===0?.8:.21+f(x+4)*.71)*y*(c?1.29:i?.39:1)}}),h=(c?.96:.75)*(.73+.27*f(9)),m=new Float32Array(ho*Jo*Ja);for(let w=1;w<Ja-1;w++){const v=2*(w+.5)/Ja-1;for(let x=1;x<ho-1;x++){const b=2*(x+.5)/ho-1,y=b*l,d=v-.09*Math.sin(y*4+n),z=1-(b/.97)**2-(d/.88)**2;if(z<-.22)continue;const S=Math.sqrt(Math.max(0,z)),k=hi((y+.38)*1.06),P=-.207-S*.055+k*.045+.027*Math.sin(y*5+d*2-n),A=ui(y*4.6+r,r*.47,d*3.9);let D=-.063+.116*S+.19*(A-.5),C=0;for(const L of u){const F=1-((y-L.u)/L.radius)**2-((d-L.z)/L.spread)**2;F<=0||(C=Math.max(C,L.height*Math.sqrt(F)))}D+=C*h;for(let L=1;L<Jo-1;L++){const F=2*(L+.5)/Jo-1,T=1-(b*b+F*F+v*v);if(T<=.055||F>D+.32||F<P-.19)continue;const j=ui(y*4.7+r,F*3.1+r*.4,v*3.5),I=ui(y*12.4-r,F*8.1,v*8.7+r),B=ui(y*24.6,F*13.5+r,v*15.4),$=(j-.49)*.3+(I-.5)*.195+(B-.5)*.121,Z=Math.min((D+$-F)*3.6,(F-P+$*.62)*4.4,z*.91+$+.7*(A-.59),(T-.055)*2.7),N=hi(.68+C*1.36+(A-.5)*1.13);m[(w*Jo+L)*ho+x]=hi(Z*(2.6+j*.8))*N*(.87+.13*I)}}}const g=new Uint8Array(m.length*4),M=ho*Jo,p=[.068,.165,.33,.62].map(w=>{const v=Math.round(a.x*ho*.5*w),x=Math.round(a.y*Jo*.5*w),b=Math.round(a.z*Ja*.5*w);return{x:v,y:x,z:b,offset:v+x*ho+b*M}});for(let w=0;w<m.length;w++){if(m[w]===0)continue;const v=w%ho,x=Math.floor(w/ho)%Jo,b=Math.floor(w/M);let y=0;for(let D=0;D<p.length;D++){const C=p[D];if(v+C.x<0||v+C.x>=ho||x+C.y<0||x+C.y>=Jo||b+C.z<0||b+C.z>=Ja)break;y+=m[w+C.offset]*(.56+D*.22)}const d=(m[w-1]-m[w+1])*ho,z=(m[w-ho]-m[w+ho])*Jo,S=(m[w-M]-m[w+M])*Ja,k=Math.max(.7,Math.hypot(d,z,S)),P=hi((d*a.x+z*a.y+S*a.z)/k),A=m[w]*255;g[w*4]=Math.round(A),g[w*4+1]=Math.round(A*Math.exp(-y*1.25)),g[w*4+2]=Math.round(A*P),g[w*4+3]=Math.round(A*(.5+.5*z/k))}return ln.size>=20&&ln.delete(ln.keys().next().value),ln.set(s,g),g}function Qp(e,t,a=new te(-.45,.78,.43).normalize()){const s=new Xf(Zp(e,t,a),ho,Jo,Ja);return s.format=H0,s.minFilter=xa,s.magFilter=xa,s.unpackAlignment=1,s.needsUpdate=!0,s}const Co=128,Ts=28,di=Co*Co;let Xl;function Jp(){const e=new Float32Array(di*Ts),t=new Uint8Array(e.length*2);let a=1257607707;const s=()=>(a^=a<<13,a^=a>>>17,a^=a<<5,(a>>>0)/4294967296),o=i=>i*i*(3-2*i),n=i=>Math.max(0,Math.min(1,i)),r=(i,c,l)=>{const f=i*i,u=new Float32Array(f*(c+1));for(let p=0;p<u.length;p++)u[p]=(s()*2-1)*l;const h=new Int32Array(Co),m=new Int32Array(Co),g=new Float32Array(Co);for(let p=0;p<Co;++p){const w=(p+.5)*i/Co;h[p]=Math.floor(w),m[p]=(h[p]+1)%i,g[p]=o(w-h[p])}const M=new Float32Array(i);for(let p=0;p<Ts;++p){const w=(p+.5)*c/Ts,v=Math.floor(w)*f,x=o(w-Math.floor(w));for(let b=0;b<Co;b++){const y=v+h[b]*i,d=v+m[b]*i;for(let S=0;S<i;++S){const k=u[y+S]+g[b]*(u[d+S]-u[y+S]),P=u[y+S+f]+g[b]*(u[d+S+f]-u[y+S+f]);M[S]=k+x*(P-k)}const z=p*di+b*Co;for(let S=0;S<Co;S++){const k=M[h[S]];e[z+S]+=k+g[S]*(M[m[S]]-k)}}}};r(5,1,.265),r(9,1,.192),r(17,3,.14),r(38,6,.092),r(73,12,.055),r(111,21,.031);for(let i=0;i<di;++i){let c=1;for(let l=Ts-1;l>=0;--l){const f=(l+.5)/Ts,u=.42*f**2+.4*f**7,h=.59*(1-f)**18,m=i+l*di,g=.52+e[m]-u-h;t[2*m]=Math.round(n(g)*255),t[2*m+1]=Math.round(c*255),c*=1-.22*n((g-.5)*5)}}return t}function e2(){Xl??=Jp();const e=new Xf(Xl,Co,Co,Ts);return e.format=yd,e.minFilter=e.magFilter=xa,e.wrapS=e.wrapT=Os,e.unpackAlignment=1,e.needsUpdate=!0,e}const t2=`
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
`,zt=256;let Ur;function o2(){if(!Ur){const t=new Uint8Array(zt*zt*4),a=new Float32Array(zt*zt),s=new Float32Array(zt*zt);let o=704062937;for(let i=0;i<s.length;i++)o^=o<<13,o^=o>>>17,o^=o<<5,s[i]=(o>>>0)/4294967295;const n=(i,c,l,f)=>{const u=i*l/zt,h=c*l/zt,m=Math.floor(u),g=Math.floor(h),M=(m+1)%l,p=(g+1)%l,w=ke.smoothstep(u-m,0,1),v=ke.smoothstep(h-g,0,1),x=ke.lerp(s[f+m+g*l],s[f+M+g*l],w),b=ke.lerp(s[f+m+p*l],s[f+M+p*l],w);return ke.lerp(x,b,v)};for(let i=0;i<zt;i++)for(let c=0;c<zt;c++){const l=i*zt+c,f=n(c,i,6,0),u=n(c,i,13,64)*.52+n(c,i,29,256)*.27+n(c,i,57,1100)*.14+n(c,i,123,4400)*.07;a[l]=.51*f+.49*u,t[l*4]=Math.round(a[l]*255),t[l*4+3]=Math.round(n(c,i,5,20100)*255)}const r=i=>Math.round(255*ke.clamp(.5+3.6*i,0,1));for(let i=0;i<zt;i++)for(let c=0;c<zt;c++){const l=i*zt+c;t[l*4+1]=r(a[i*zt+(c+zt-2)%zt]-a[i*zt+(c+2)%zt]),t[l*4+2]=r(a[(i+zt-2)%zt*zt+c]-a[(i+2)%zt*zt+c])}Ur=t}const e=new Ui(Ur,zt,zt);return e.magFilter=xa,e.minFilter=qf,e.generateMipmaps=!0,e.wrapS=e.wrapT=Os,e.needsUpdate=!0,e}function a2(e,t,a,s,o){const n=e.clouds.regime,r={clear:0,cumulus:.31,altocumulus:.35,stratocumulus:.63,stratus:.84,nimbostratus:.92,cumulonimbus:.97}[n];if(!r)return null;const i=o2(),c=e2(),l={value:0},f=new yt({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ys,uniforms:{uDeck:{value:c},uSheet:{value:i},uTime:l,uSun:{value:t},uLit:{value:a},uShade:{value:s},uRim:{value:o},uOffset:{value:new Ft(e.seed%1031/1031,e.seed%907/907)},uDrift:{value:new Ft(e.clouds.driftX,e.clouds.driftZ)},uCover:{value:r},uMist:{value:ke.smoothstep(e.fog.horizonDensity,.008,.056)}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        vec3 viewRay = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * vec4(viewRay, 1.0);
      }
    `,fragmentShader:t2});f.addEventListener("dispose",()=>{i.dispose(),c.dispose()});const u=new Kf(208,48,16,0,Math.PI*2,0,Math.PI*.5),h=new Ne(u,f);return h.name="maritime-high-cloud-deck",h.frustumCulled=!1,h.renderOrder=-13,{mesh:h,time:l,sheetMap:i}}function s2(e,t){const a=new yt({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Ys,uniforms:{uHaze:{value:e},uWidth:{value:.085+2.2*t}},vertexShader:`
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
    `}),s=new Ne(new Kf(180,48,10,0,Math.PI*2,1.31,.91),a);return s.name="maritime-horizon-haze",s.frustumCulled=!1,s.renderOrder=-19,s}const n2={groups:15},zs=Math.PI*2,i2=ke.clamp;function r2(e,t,a,s){const o=vt(e),n=[],r=[],i=[],c=Number.isFinite(t)?i2(Math.floor(t),0,n2.groups):0;function l(w,v,x,b,y,d){const z=n.length/3;return n.push(w,v,x),r.push(b,y,d),z}function f(w,v,x){for(let b=0;b<x;b++){const y=(b+1)%x;i.push(w+b,v+b,w+y,w+y,v+b,v+y)}}function u(w,v,x,b,y){const d=Math.cos(x),z=Math.sin(x),S=b*(.3+.09*o()),k=-.21+o()*.23,P=o()*zs,A=43,D=15;let C=-1;for(let L=0;L<=A;L++){let F=function(G,ce,E,q){const K=T*b+ce*.23*Math.sin(P+T*3.4),le=X*G;l(w+K*d-le*z,B+(W-B)*ce,v+K*z+le*d,E,q,ee)};const T=2*L/A-1,j=(T-k)/.33,I=Math.sqrt(Math.max(0,1-j*j)),B=I>0?y*(.5*I+.038*Math.sin(j*8+P)):-.91,$=Math.max(0,1-Math.abs(T-.44)*1.85),Z=.15*Math.max(0,Math.sin(T*22+P))**9,N=.74-.51*T*T+.45*$+.13*Math.sin(T*8+P)-Z,W=Math.max(B+.17*y,y*(N+.095*o())),Q=.71+.24*Math.sin(T*4+P)+.17*o(),X=S*(.95-.58*T*T),ee=o(),ae=n.length/3,ne=1-.59*Math.sqrt(I);if(F(Q*.95,0,0,ne*.5),F(Q*1.16,.15,.05,ne*.76),F(Q*.91,.26,0,ne*.7),F(Q,.46+.11*ee,.08*ee,.84),F(Q*(.86+.15*ee),.64+.11*ee,.13+.28*ee,.93),F(Q*.69,.81+.086*ee,.96,1),F(.14,1,1,1),F(-.27,.86+.13*o(),1,1),F(-.62,.78,.9,.84),F(-.79,.73,.19,.73),F(-.82,.36,.01,.71),F(-.92,.18,.09,.55),F(-.76,0,0,ne*.4),F(-.34,.04,0,.1),F(.31,.02,0,.17),C>=0&&f(C,ae,D),L===0||L===A){const G=l(w+T*b*d,(B+W)*.5,v+T*b*z,.15,.78,ee);for(let ce=0;ce<D;ce++){const E=ae+ce,q=ae+(ce+1)%D;L===A?i.push(G,q,E):i.push(G,E,q)}}C=ae}}function h(w,v,x,b,y){const d=o()*zs,z=o()*zs,S=x*(.43+.37*o()),k=y?36:x>1?12:7,P=y?8:5,A=o()*zs,D=o()<.44,C=n.length/3,L=Array.from({length:k},(I,B)=>{const $=B/k*zs,Z=.83+.15*o()+.095*Math.sin($*3+d)+.049*Math.cos($*5-d),N=x*Z*Math.cos($),W=-S*Z*Math.sin($),Q=Math.max(0,Math.cos($-A)),X=y&&!D?.34+.52*Q+.087*Math.sin($*6+d)+.15*o():.77+.1*Math.sin($+d)+.09*o();return{dx:N*Math.cos(z)+W*Math.sin(z),dz:W*Math.cos(z)-N*Math.sin(z),top:b*X,wall:.76+o()*.18,ridge:o()}});for(let I=0;I<P;I++){const B=y?I:[0,1,4,5,7][I];for(const $ of L){const Z=$.top,N=[1.06,1,.92,.98,$.wall,$.wall*.89,.54,.24][B],W=[-.89,Z*.13,Z*.25,Z*.41,Z*.84,Z,Z*(.87+.24*$.ridge),Z*.23+.77*b][B],Q=[0,0,.05,.16,.14,.92,1,1][B],X=[.15,.71,.63,.87,.83,.96,.92,1][B];l(w+$.dx*N,W,v+$.dz*N,Q,X,$.ridge)}I&&f(C+I*k,C+(I-1)*k,k)}const F=l(w,b,v,1,1,.73),T=C+(P-1)*k,j=l(w,-.93,v,0,.12,.15);for(let I=0;I<k;I++){const B=(I+1)%k;i.push(T+I,T+B,F,C+B,C+I,j)}}for(let w=0;w<c;w++){const v=-1.13+zs*w/c+(o()-.5)*.089,x=w%3===0||w===2,b=w===0?41:(x?44:29)+14*o(),y=Math.sin(v)*b,d=-Math.cos(v)*b,z=x?5.4+o()*2.4:1.3+2.05*o();w===0?u(y,d,v+.04,7.4,5.72):h(y,d,z,x?2.2+o()*3.5:.23+o()*.42,x);const S=x?7:3;for(let k=0;k<S;k++){const P=z*(1.1+1.02*o()),A=v+k*2.4+o()*.73,D=z*(.035+.17*o());h(y+Math.cos(A)*P,d+Math.sin(A)*P,D,Math.min(.41,D*(.46+.25*o())),!1)}}const m=new pt;m.setAttribute("position",new Qe(n,3)),m.setAttribute("aSurface",new Qe(r,3)),m.setIndex(i);const g=a.clone();g.y=Math.max(.33,g.y),g.normalize();const M=new yt({uniforms:Gs.merge([Hs.fog,{uLight:{value:g},uNight:{value:s?1:0},uWhite:{value:new Ie(s?11458548:16252927)},uBlue:{value:new Ie(s?1322849:1331846)},uGreen:{value:new Ie(s?695483:4183533)}}]),vertexShader:`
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
      }`,fog:!0,side:Vt,toneMapped:!1}),p=new Ne(m,M);return p.name="glacial-slabs-and-fragments",p}function Vr(e,t,a,s,o,n,r,i,c=0){const l=t.dot(a);return l<=0||t.lengthSq()-l*l>(n*Math.max(1,c)+o*r+l*i)**2?(e.set(0,0,0,0),!1):(t.applyQuaternion(s).divideScalar(o),e.set(t.x,t.y,t.z,n/o),!0)}function c2(e,t,a){const{views:s,frame:o,plan:n,worlds:r}=e,i=new te,c=new va,l=new Mt,f=new te,u=new te,h=new te,m=new te(0,-n.observer.body.radius,0),g=new te,M=new te,p=new te,w=new te,v=t.map((b,y)=>{const d=b.getObjectByName("mineral-globe"),z=y?n.moons[y-1]:void 0,S=z?.body??n.primary,k=s[y].direction.clone().multiplyScalar(s[y].distance),P=b.children.map(A=>({mesh:A,pass:A.renderOrder}));return{body:b,mask:a[y],orbit:z,physical:S,centre:k,parts:P,direction:s[y].direction.clone(),range:s[y].distance,inverse:b.quaternion.clone().invert(),uniforms:d.material.uniforms}});for(let b=1;b<v.length;b++)v[b].uniforms.externalProfile.value=v[0].uniforms.ringProfile.value;function x(b){o.starVector(M,b),Ti(g,o,n.navigator,b);const y=(o.epoch+b)*n.observer.rate%(2*Math.PI);for(let d=0;d<v.length;d++){const z=v[d],S=r[d],{body:k,mask:P,centre:A,direction:D,uniforms:C}=z;z.orbit&&(Ti(A,o,z.orbit,b),z.range=A.length(),D.copy(A).divideScalar(z.range)),Oh(w,o,S.inclination??0,S.node??0,b),f.crossVectors(D,w),f.lengthSq()<1e-14&&f.copy(o.x).projectOnPlane(w),f.normalize(),u.crossVectors(f,w),c.setFromUnitVectors(w,o.y),h.copy(f).applyQuaternion(c);const L=Math.atan2(-h.dot(o.z),h.dot(o.x));C.framePhase.value.set(L,y+L),k.position.copy(D).multiplyScalar(250),k.quaternion.setFromRotationMatrix(l.makeBasis(f,w,u)),k.scale.setScalar(250*z.physical.radius/z.range),z.inverse.copy(k.quaternion).invert(),C.observer.value.copy(k.position).negate().applyQuaternion(z.inverse).divideScalar(k.scale.x),P&&(P.position.copy(k.position),P.quaternion.copy(k.quaternion),P.scale.copy(k.scale))}for(let d=0;d<v.length;d++){const z=v[d],S=z.uniforms,k=Math.max(1.134,z.physical.ringOuter),P=z.physical.radius;p.subVectors(M,z.centre);const A=p.length();p.divideScalar(A);const D=n.starRadius/Math.sqrt(A*A-n.starRadius**2);S.stellarSlope.value=D,S.irradiance.value.copy(r[d].beam).multiplyScalar((n.starDistance/A)**2),S.sunward.value.copy(p).applyQuaternion(z.inverse),Vr(S.oceanShade.value,i.subVectors(m,z.centre),p,z.inverse,P,n.observer.body.radius,k,D),Vr(S.lunarShade.value,i.subVectors(g,z.centre),p,z.inverse,P,n.navigator.body.radius,k,D),S.beltPole.value.w=0;let C=0,L=0;for(let F=0;F<v.length;F++){if(d===F)continue;const T=v[F];(T.range<z.range||T.range===z.range&&F<d)&&C++;const j=L++===0?S.eclipseA:S.eclipseB,I=T.physical.ringOuter;Vr(j.value,i.subVectors(T.centre,z.centre),p,z.inverse,P,T.physical.radius,k,D,I)&&I&&(w.set(0,1,0).applyQuaternion(T.body.quaternion).applyQuaternion(z.inverse),S.beltPole.value.set(w.x,w.y,w.z,I))}for(let F=0;F<z.parts.length;F++){const T=z.parts[F];T.mesh.renderOrder=T.pass-C*.045}}}return x(0),x}const ts=14,ac=`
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
`,l2=`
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
`,f2=ac+`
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
`,u2=`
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
`,h2=ac+`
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
`;function Kl(e,t,a,s,o,n){const r=[],i=[],c=[],l=Math.cos(t),f=Math.sin(t);function u(m,g){const M=r.length/3,p=1/a,w=Math.sqrt(1-p*p);for(let v=0;v<=g;v++){const x=Math.PI*((e?0:1)+(m?2:1)*v/g),b=Math.cos(x),y=Math.sin(x);for(const d of m?[.967,1.134]:[1.17,o])m?r.push(d*w*b,l*d*w*y+f*p,-f*d*w*y+l*p):r.push(d*b,0,-d*y),i.push(d,Number(m));if(v<g){const d=M+v*2;c.push(d,d+1,d+2,d+2,d+1,d+3)}}}s&&u(!1,84),e&&!n&&u(!0,96);const h=new pt;return h.setAttribute("position",new Qe(r,3)),h.setAttribute("uv",new Qe(i,2)),h.setIndex(c),h}const d2={agate:0,ocean:1,caldera:2,frost:3,ochre:4,jet:5,basalt:6},p2=new Float32Array(ts*4);function m2(e){const t=vt(it(e,"impacts")),a=new Float32Array(ts*4),s=t()*Math.PI*2;for(let o=0;o<ts;o++){const n=(o*5+2)%ts,r=2*(n+.25+.5*t())/ts-1,i=Math.sqrt(1-r*r),c=s+n*2.39996323+.83*(t()-.5),l=.077+.099*t()+(o<3?.19:0);a[4*o]=i*Math.cos(c),a[4*o+1]=r,a[4*o+2]=i*Math.sin(c),a[4*o+3]=1/l}return a}let pi;function Pu(){return pi||(pi=new Ia(1,8),pi.computeVertexNormals()),new pt().copy(pi)}function g2(e,t,a,s,o,n,r=!1,i,c=Pu()){const l=vt(it(s,"agate")),f=i?.ringed??!0,u=i?.terrain==="basalt",h=f?ke.clamp(i?.ringOuter??1.94,1.5,1.94):1.94,m=250*Math.sin(i?.angularRadius??ke.degToRad(7.4+2.1*l())),g=i?.axialTilt??.19+.36*l(),M=i?.roll??(l()<.5?-1:1)*(.12+.81*l()),p=e.clone().normalize();p.lengthSq()||p.set(0,0,-1);const w=Math.abs(p.y)>.9999?new te(0,0,1):new te(0,1,0),v=new oo;v.name=(i?.terrain??"agate")+"-world",v.position.copy(p).multiplyScalar(250),v.scale.setScalar(m),v.quaternion.setFromRotationMatrix(new Mt().lookAt(new te,p,w)),v.rotateZ(M),v.rotateX(g);const x=v.quaternion.clone().invert(),b=v.position.clone().negate().applyQuaternion(x).divideScalar(m),y=t.clone().normalize().applyQuaternion(x),d=1.49+.14*l(),z=new It(.77/(h-1.17),d,.007+.024*l(),d+(l()<.5?-.1:.1)),S=i?.profile??qh(s,i?.terrain??"agate"),k=i?.epoch??0,P=i?.spinRate??.0037,A=i?.ringRate??.008,D={airBasis:{value:new te(Math.cos(g),-Math.sin(g),1/Math.sqrt(1-1/b.lengthSq()))},framePhase:{value:new Ft},epochPhase:{value:new te(k*P%(2*Math.PI),k*S.winds.y%(2*Math.PI),k*A)},oceanShade:{value:new It(0,0,0,0)},lunarShade:{value:new It(0,0,0,0)},beltPole:{value:new It(0,0,0,0)},externalProfile:{value:z},surfaceKind:{value:d2[i?.terrain??"agate"]},hasBelt:{value:f},lowColor:{value:S.low},highColor:{value:S.high},mineral:{value:S.mineral},plates:{value:S.plates},geology:{value:S.geology},climate:{value:S.climate},winds:{value:S.winds},stormA:{value:S.stormA},stormB:{value:S.stormB},irradiance:{value:i?.beam?.clone()??new Ie(1,1,1)},stellarSlope:{value:.00465},eclipseA:{value:new It(0,0,0,0)},eclipseB:{value:new It(0,0,0,0)},ringProfile:{value:z},impacts:{value:u?m2(s):p2},spinRate:{value:P},ringRate:{value:A},observer:{value:b},sunward:{value:y},dye:{value:a.clone()},variation:{value:new te(l(),l(),l())},visibility:{value:ke.clamp(o,0,1)},bodyClock:n},C=(j,I)=>new yt({vertexShader:j,fragmentShader:I,uniforms:D,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:X0,blendSrc:vd,blendDst:x0,blendSrcAlpha:Rs,blendDstAlpha:x0}),L=f||!u?C(u2,h2):null;L&&f&&(L.side=Vt);function F(j,I,B,$){const Z=new Ne(I,B);Z.name=j,Z.renderOrder=$,v.add(Z)}const T=r?-1:0;return L&&F(f?"far-dust-and-atmosphere":"atmosphere",Kl(!0,g,b.length(),f,h,u),L,-28.86+T),F("mineral-globe",c,C(l2,f2),-28.85+T),L&&f&&F("near-dust",Kl(!1,g,b.length(),!0,h,u),L,-28.84+T),v}function y2(e,t,a,s,o){const n=Pu();return e.map(r=>g2(r.direction,t,r.dye,r.seed,a,s,o,r,n))}function v2(e){const t=new oo;t.name=e.name+"-eclipse",t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale);const a={colorWrite:!1,depthWrite:!0,depthTest:!0,toneMapped:!1},s=`
    varying vec2 lane;
    void main(){
      lane=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w*.99996;
    }
  `,o=new yt({...a,vertexShader:s,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),n=e.getObjectByName("near-dust"),r=n?new yt({...a,vertexShader:s,alphaToCoverage:!0,side:Vt,uniforms:{ringProfile:n.material.uniforms.ringProfile},fragmentShader:ac+`
      varying vec2 lane;
      void main(){
        // Exclude the atmospheric annulus and the empty lanes. The
        // fractional cover of ice filters the rays through its fine gaps.
        if(lane.y>.5)discard;
        float opacity=dust(lane.x);
        if(opacity<.075)discard;
        gl_FragColor=vec4(1.,1.,1.,opacity);
      }
    `}):null;for(const i of e.children){if(!(i instanceof Ne)||i.name==="atmosphere")continue;const c=i.name==="mineral-globe",l=new Ne(i.geometry,c?o:r);l.name=i.name+"-eclipse",l.renderOrder=c?-28.4:-28.3,t.add(l)}return t}const fn=kn;function w2(e){const t=e.memory.buffer,a=e.fleet_capacity(),s=e.fleet_slots();return{slots:s,points:new Float64Array(t,e.fleet_buffer(0),a*4),candidates:new Uint16Array(t,e.fleet_buffer(1),a*s)}}let Yr;function x2(e){const t=e.length;if(!fn||t<=64||t>fn.fleet_capacity())return!1;Yr?.points.buffer!==fn.memory.buffer&&(Yr=w2(fn));const{points:a,candidates:s,slots:o}=Yr;for(let n=0;n<t;n++){const r=e[n],i=r.position;a[n*4]=i[0],a[n*4+1]=i[1],a[n*4+2]=i[2],a[n*4+3]=r.clearanceRadius}if(!fn.fleet_clearance(t))return!1;for(let n=0;n<t;n++){const r=e[n],i=r.position;let c=r.visualScale;for(let l=n*o;l<(n+1)*o;l++){const f=s[l]-1;if(f<0)break;const u=e[f],h=u.position,m=Math.hypot(i[0]-h[0],i[1]-h[1],i[2]-h[2]);c=Math.min(c,m/((r.clearanceRadius+u.clearanceRadius)*1.08))}r.visualScale=c}return!0}const b2=new Set(["air-independent-submarine","long-endurance-submarine"]),M2=new Set(["fleet-aviation-ship","short-deck-aviation-ship","expeditionary-aviation-dock","uncrewed-aviation-ship"]),k2=Math.PI*(3-Math.sqrt(5));function Zl(e){if(e===void 0)return 0;if(!Number.isInteger(e)||e<0||e>99)throw new RangeError("Formation counts must be whole numbers from 0 to 99.");return e}function un(e,t,a,s,o){return{key:`${a}:${e}:${t}`,type:e,ordinal:t,domain:a,role:s,position:[0,0,0],heading:-.16,visualScale:1,clearanceRadius:o}}function Gr(e,t,a,s,o,n=!1){e.forEach((r,i)=>{const c=o+i*Math.PI*2/e.length;r.position=n&&e.length===1?[0,s,0]:[Math.cos(c)*t,s,Math.sin(c)*a]})}function Ql(e,t,a,s,o){e.forEach((n,r)=>{const i=Math.sqrt(t**2+(r+.5)/e.length*(a**2-t**2)),c=o+r*k2;n.position=[Math.cos(c)*i,s+Math.sin(c*2)*.28,Math.sin(c)*i*.78],n.heading=-.16+Math.sin(c)*.12})}function Ls(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function j0(e){if(!e.length)return null;const t=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(const n of e)for(let r=0;r<3;r++)t[r]=Math.min(t[r],n.position[r]),a[r]=Math.max(a[r],n.position[r]);let s=a[1]-t[1]>a[0]-t[0]?1:0;a[2]-t[2]>a[s]-t[s]&&(s=2),e.sort((n,r)=>n.position[s]-r.position[s]);const o=Math.floor(e.length/2);return{member:e[o],axis:s,minimum:t,maximum:a,lower:j0(e.slice(0,o)),upper:j0(e.slice(o+1))}}function _i(e,t,a,s){if(!e)return s;const[o,n,r]=t.position;if(Math.hypot(Math.max(0,e.minimum[0]-o,o-e.maximum[0]),Math.max(0,e.minimum[1]-n,n-e.maximum[1]),Math.max(0,e.minimum[2]-r,r-e.maximum[2]))/a>s)return s;e.member!==t&&(s=Math.min(s,Ls(t.position,e.member.position)/a));const c=t.position[e.axis]-e.member.position[e.axis];return s=_i(c<=0?e.lower:e.upper,t,a,s),Math.abs(c)/a<=s&&(s=_i(c<=0?e.upper:e.lower,t,a,s)),s}function S2(e){if(e.length<=64){for(let s=0;s<e.length;s++)for(let o=s+1;o<e.length;o++){const n=Math.min(1,Ls(e[s].position,e[o].position)/((e[s].clearanceRadius+e[o].clearanceRadius)*1.08));e[s].visualScale=Math.min(e[s].visualScale,n),e[o].visualScale=Math.min(e[o].visualScale,n)}return}const t=new Map;for(const s of e){const o=t.get(s.clearanceRadius)??[];o.push(s),t.set(s.clearanceRadius,o)}const a=new Map([...t].map(([s,o])=>[s,j0(o)]));for(const s of e){s.visualScale=_i(a.get(s.clearanceRadius),s,(s.clearanceRadius+s.clearanceRadius)*1.08,s.visualScale);for(const[o,n]of a)o!==s.clearanceRadius&&(s.visualScale=_i(n,s,(s.clearanceRadius+o)*1.08,s.visualScale))}}function Cu(e,t,a="solo"){const s=[],o=[],n=[],r=[],i=[];for(const l of su){const f=Zl(e[l.id]);for(let u=0;u<f;u++)b2.has(l.id)?n.push(un(l.id,u,"subsurface","undersea-screen",1.3)):M2.has(l.id)?s.push(un(l.id,u,"surface","aviation-core",2.6)):l.screenUnit?o.push(un(l.id,u,"surface","surface-screen",1.7)):s.push(un(l.id,u,"surface","support-core",1.7))}for(const l of S0){const f=Zl(t[l.id]),u=l.kind==="rotary"||l.kind==="uncrewed-vertical";for(let h=0;h<f;h++)(u?r:i).push(un(l.id,h,"air",u?"rotary-support":"fixed-wing-screen",l.kind.startsWith("uncrewed")?.88:1.1))}Gr(s,3.5,3.2,.16,Math.PI*.82,!0),Gr(o,8.3,7.3,.16,Math.PI*.1),Gr(n,8.8,6.8,-4.25,Math.PI*.3),Ql(r,1.8,6.7,3.65,.6),Ql(i,3.2,9.2,6.45,1.4);const c=[...s,...o,...n,...r,...i];return a!=="solo"?Uh(c,a):(x2(c)||S2(c),c.forEach(l=>{l.clearanceRadius*=l.visualScale}),c)}const Jl=new WeakMap,z2=Object.freeze([0,0,0]);function I0(e){const t=Jl.get(e);if(t&&t.position===e.position&&t.heading===e.heading&&t.visualScale===e.visualScale)return t;const a=Object.freeze({position:e.position,velocity:z2,heading:e.heading,bank:0,pitch:0,visualScale:e.visualScale,speed:0,moving:!1,motionStrength:0});return Jl.set(e,a),a}function Hr(e,t,a){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*a}function mi(e){const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function hn(e,t){return Math.max(-t,Math.min(t,e))}function Xr(e,t){const a=Math.cos(t),s=Math.sin(t);return[e[0]*a-e[2]*s,e[1],e[0]*s+e[2]*a]}function gi(e,t,a,s,o,n,r,i,c,l){const f=a-e,u=t*s,h=10*f-6*u,m=-15*f+8*u,g=6*f-3*u,M=64*o**3*(1-o)**3,p=192*o**2-768*o**3+960*o**4-384*o**5,w=384*o-2304*o**2+3840*o**3-1920*o**4;i[r]=e+u*o+h*o**3+m*o**4+g*o**5+M*n,c[r]=(u+3*h*o**2+4*m*o**3+5*g*o**4+p*n)/s,l[r]=(6*h*o+12*m*o**2+20*g*o**3+w*n)/s**2}function $i(e){const t=qi(),a=[0,0,0],s=e.target.drill?Yh():void 0;return(o,n,r=0)=>{const i=Du(e,o,n,t,a,s);if(i!==t){for(let c=0;c<3;c++)t.position[c]=i.position[c],t.velocity[c]=i.velocity[c];t.heading=i.heading,t.bank=i.bank,t.pitch=i.pitch,t.visualScale=i.visualScale,t.speed=i.speed,t.moving=i.moving,t.motionStrength=i.motionStrength,t.advance=i.advance}return r&&(t.position[1]+=r),t}}function Es(e,t,a=!1){return Du(e,t,a)}function Du(e,t,a,s,o,n){const{target:r,from:i,duration:c,startedAt:l,bend:f}=e;if(a||e.frozen)return I0(r);if(r.drill)return Gh(e,t,s,n);const u=r.role==="fixed-wing-screen",h=c>0&&t<l+c;if(!h&&!u)return I0(r);if(h&&t<=l)return i;const m=h?Math.max(0,Math.min(1,(t-l)/c)):1,g=e.localFrom??i,M=s??qi(),{position:p,velocity:w}=M,v=o??[0,0,0];if(h)if(e.polar){const k=e.polar;gi(k.fromRadius,k.radialVelocity,k.toRadius,c,m,0,0,p,w,v),gi(g.position[1],g.velocity[1],r.position[1],c,m,f[1],1,p,w,v),gi(k.fromAngle,k.angularVelocity,k.toAngle,c,m,0,2,p,w,v);const P=p[0],A=w[0],D=w[2],C=Math.cos(p[2]),L=Math.sin(p[2]),F=v[0]-P*D**2,T=2*A*D+P*v[2];p[0]=P*C,p[2]=P*L,w[0]=A*C-P*L*D,w[2]=A*L+P*C*D,v[0]=F*C-T*L,v[2]=F*L+T*C}else for(let k=0;k<3;k++)gi(g.position[k],g.velocity[k],r.position[k],c,m,f[k],k,p,w,v);else for(let k=0;k<3;k++)p[k]=r.position[k],w[k]=v[k]=0;if(u){const k=Ta,P=(t-(e.patrolOrigin??0))*k,A=Math.cos(P),D=Math.sin(P),C=p[0],L=p[2],F=v[0]-2*k*w[2]-k**2*C,T=v[2]+2*k*w[0]-k**2*L,j=w[0]-k*L,I=w[2]+k*C;v[0]=F*A-T*D,v[2]=F*D+T*A,w[0]=j*A-I*D,w[2]=j*D+I*A,p[0]=C*A-L*D,p[2]=C*D+L*A}const x=Vs(r.type),b=Math.hypot(w[0],w[1],w[2]),y=Math.hypot(w[0],w[2]);let d,z=0,S=0;if(r.domain!=="air"){const k=w[0]+Math.cos(r.heading)*yl,P=w[2]-Math.sin(r.heading)*yl;d=x.propulsion==="azimuth-thruster"?r.heading:Math.atan2(-P,k),S=r.domain==="subsurface"?hn(Math.atan2(w[1],Math.hypot(k,P)),.12):0}else if(u){d=y>1e-6?Math.atan2(-w[2],w[0]):i.heading;const k=y>1e-6?(w[2]*v[0]-w[0]*v[2])/y**2:0;z=hn(-Math.atan2(y*k,1.8),x.maxBank),S=hn(Math.atan2(w[1],y),.22)}else{const k=y>1e-5?Math.atan2(-w[2],w[0]):i.heading;d=Hr(i.heading,k,mi(m/.3)),d=Hr(d,r.heading,mi((m-.65)/.35));const P=v[0]*Math.cos(d)-v[2]*Math.sin(d),A=v[0]*Math.sin(d)+v[2]*Math.cos(d);S=hn(-Math.atan2(P,5),.22),z=hn(Math.atan2(A,5),x.maxBank)}if(h){const k=mi(m/.12);d=Hr(i.heading,d,k),z=i.bank+(z-i.bank)*k,S=i.pitch+(S-i.pitch)*k}return M.heading=d,M.bank=z,M.pitch=S,M.visualScale=i.visualScale+(r.visualScale-i.visualScale)*mi(m),M.speed=b,M.moving=h||u,M.motionStrength=Math.min(1,b/x.relativeSpeed),s&&(M.advance=void 0),M}function A2(e,t,a,s=!1){if(t[0]?.drill)return Vh(e,t,a,s);e?.values().next().value?.target.drill&&(e=void 0);const o=new Map,n=[...e?.values()??[]].find(i=>i.target.role==="fixed-wing-screen"&&!i.frozen)?.patrolOrigin??a,r=t.flatMap(i=>{const c=e?.get(i.key);return c?[{target:i,sample:Es(c,a,s)}]:[]});for(const i of t){const c=e?.get(i.key);if(c&&Ls(c.target.position,i.position)<1e-6&&Math.abs(c.target.heading-i.heading)<1e-6&&Math.abs(c.target.visualScale-i.visualScale)<1e-6&&!s&&!c.frozen){o.set(i.key,c);continue}let f=c&&!s?Es(c,a):I0(i);if((!c||c.frozen)&&!s&&i.role==="fixed-wing-screen"&&(f=Es({target:i,from:f,startedAt:a,duration:0,bend:[0,0,0],patrolOrigin:n},a)),!c&&e?.size&&!s){const S=f.position,k=A=>A.target.clearanceRadius/A.target.visualScale*A.sample.visualScale,P=A=>r.some(D=>D.target.domain===i.domain&&Ls(A,D.sample.position)<i.clearanceRadius+k(D)+.3);if(P(S)){const A=Math.atan2(S[2],S[0]),D=r.find(I=>I.target.domain===i.domain&&Ls(S,I.sample.position)<i.clearanceRadius+k(I)+.3),C=D?Math.atan2(D.sample.position[2],D.sample.position[0]):A,L=D?Math.atan2(D.target.position[2],D.target.position[0]):A,F=Math.atan2(Math.sin(L-C),Math.cos(L-C)),T=F===0?-1:-Math.sign(F);let j;if(i.role==="aviation-core"||i.role==="support-core"){const I=Math.cos(A),B=Math.sin(A),$=Math.hypot(i.position[0],i.position[2]),Z=r.flatMap(N=>{if(N.target.domain!==i.domain)return[];const[W,Q,X]=N.sample.position,ee=W*I+X*B,ae=W**2+X**2+(Q-i.position[1])**2-ee**2,ne=i.clearanceRadius+k(N)+.3;return ae>=ne**2?[]:[ee+Math.sqrt(ne**2-ae)+.001]}).filter(N=>N>$&&N<=9.2).sort((N,W)=>N-W);for(const N of Z){const W=[I*N,i.position[1],B*N];if(!P(W)){j=W;break}}}for(const I of i.domain==="air"?[10,8.8,7.2,5.5,3.5]:[9.2,8,6.7]){if(j)break;for(let B=1;B<=16&&!j;B++)for(const $ of[T,-T]){const Z=[Math.cos(A+$*B*Math.PI/12)*I,i.position[1],Math.sin(A+$*B*Math.PI/12)*I];if(!P(Z)){j=Z;break}}if(j)break}if(j&&(f={...f,position:j},i.role==="fixed-wing-screen")){const I={...i,position:Xr(j,-(a-n)*Ta)};f=Es({target:I,from:f,startedAt:a,duration:0,bend:[0,0,0],patrolOrigin:n},a)}}}c||r.push({target:i,sample:f});const u=i.role==="fixed-wing-screen",h=u?Xr(f.position,-(a-n)*Ta):f.position,m=u?Xr(f.velocity,-(a-n)*Ta):f.velocity,g=u?[m[0]+Ta*h[2],m[1],m[2]-Ta*h[0]]:m,M=Ls(h,i.position),p=Vs(i.type),w=!s&&(M>1e-6||Math.abs(f.visualScale-i.visualScale)>1e-6)?Math.max(p.minimumDuration,M*1.9/p.relativeSpeed,Math.sqrt(M*6/p.acceleration)):0,v=i.position[0]-h[0],x=i.position[2]-h[2],b=Math.hypot(v,x)||1,y=(it(i.key)&1)===0?1:-1,d=Math.min(.48,M*.09)*y,z={target:i,from:f,startedAt:a,duration:w,bend:[-x/b*d,0,v/b*d],frozen:s,patrolOrigin:u?n:void 0,localFrom:u?{position:h,velocity:g}:void 0};if((i.role==="surface-screen"||i.role==="undersea-screen"||u)&&Math.hypot(h[0],h[2])>1){const S=Math.hypot(h[0],h[2]),k=Math.atan2(h[2],h[0]),P=Math.atan2(i.position[2],i.position[0]);let A=Math.atan2(Math.sin(P-k),Math.cos(P-k));if(u&&A<-1e-6&&(A+=Math.PI*2),z.polar={fromAngle:k,toAngle:k+A,fromRadius:S,toRadius:Math.hypot(i.position[0],i.position[2]),angularVelocity:(h[0]*g[2]-h[2]*g[0])/S**2,radialVelocity:(h[0]*g[0]+h[2]*g[2])/S},w>0){const D=Math.max(S,z.polar.toRadius),C=L=>{const F=Math.abs(L)*D+Math.abs(S-z.polar.toRadius),T=Math.max(w,F*1.9/p.relativeSpeed,Math.sqrt(F*6/p.acceleration));if(!u)return T;const j=Math.sqrt(1.8*Math.tan(p.maxBank)/D);return Math.max(T,L*1.9/Math.max(.04,j-Ta))};z.duration=C(A),u&&A<.5*z.polar.angularVelocity*z.duration&&(A+=Math.PI*2,z.polar.toAngle=k+A,z.duration=C(A))}}o.set(i.key,z)}for(const i of["surface-screen","undersea-screen","fixed-wing-screen"]){const c=[...o.values()].filter(f=>f.target.role===i&&f.startedAt===a&&f.duration>0&&f!==e?.get(f.target.key)),l=c.reduce((f,u)=>Math.max(f,u.duration),0);c.forEach(f=>{f.duration=l})}return o}function P2(e,t){const a=new Ia(1,t?1:4);a.rotateY(.39),a.rotateX(t?-.43:.15),a.rotateZ(-.16);const s=a.getAttribute("position"),o=new te,n=t?.034:.047;for(let r=0;r<s.count;r++){const{x:i,y:c,z:l}=o.fromBufferAttribute(s,r);o.set(i+n*Math.sin(11*c+7*l),c+n*Math.sin(7*i-13*l),l+n*Math.sin(9*c-8*i)).setLength(e),s.setXYZ(r,o.x,o.y,o.z)}return a.computeVertexNormals(),a}const C2=`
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
  }`,D2=`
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
  }`;function F2(e,t,a){const s=[],o=(c,l,f)=>{const u=c%12*Math.PI/6;s.push(e*l*Math.cos(u),e*l*Math.sin(u),e*f)},n=c=>o(c,1,0),r=c=>{const l=c%12;o(l+.31,.62+.04*Math.cos(2*l),.78+.05*Math.sin(2*l))};if(a)for(let c=0;c<12;c++)n(c),o(c,t,0),o(c+1,t,0),n(c),o(c+1,t,0),n(c+1);else for(let c=0;c<12;c+=2)r(c),n(c),n(c+1),r(c),n(c+1),r(c+2),r(c+2),n(c+1),n(c+2),o(0,0,1),r(c),r(c+2);const i=new pt;return i.setAttribute("position",new Qe(s,3)),i.computeVertexNormals(),i}const T2=`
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
  }`,R2=`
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
  }`,L2=`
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
  }`;function Fu(e){return e.appearance==="direct through the water surface"?1:e.label==="commanding"?1.03:1.45}function Tu(e,t,a){const s=e.kind==="moon",o=e.theme==="light",n=new oo,r={value:0};n.userData.clock=r;const i=t.appearance==="direct through the water surface"?1:t.label==="commanding"?1.55:1.45,c=t.bodyRadius*(s?i:Fu(t)),l=!s&&(e.time==="dawn"||e.time==="dusk"),f=s?o?16774885:15988220:l?o?16772293:16768687:16774593,u={uClock:r,uRadius:{value:c},uTransit:{value:new te},uEclipse:{value:1},uStrength:{value:s?t.haloOpacity:Math.sqrt(t.haloOpacity/.34)},uTint:{value:new Ie(f)},uExtent:{value:s?1.46:t.haloRadius/t.bodyRadius},...s?{uSun:{value:e.sun}}:{uCrown:{value:new Ie(e.time==="dawn"?o?16763882:16762337:l?o?16762061:16757951:16772037)},uBase:{value:new Ie(l?16776635:16776419)},uTwilight:{value:l?1:0}}};for(const h of[!0,!1]){const m=h?c*u.uExtent.value:c,g=s?h?L2:D2:h?R2:T2,M=s?h?"moon-illuminated-halo":"moon-illuminated-facets":h?"sun-corona":"sun-photosphere",p=new yt({name:M+"-material",defines:{LUNAR:s,CORONA:!s&&h,DISC_DEPTH:h?".99982":".99975"},uniforms:{...Gs.clone(Hs.fog),...u},vertexShader:C2,fragmentShader:`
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
        ${g}
        #undef main
        void main(){
          if(uTransit.z>0. && distance(vDisc,uTransit.xy)<uTransit.z)discard;
          discLight();
          #ifdef LUNAR
            gl_FragColor.rgb*=mix(vec3(.34,.085,.057),vec3(1.),uEclipse);
          #endif
        }`,transparent:h,depthTest:!0,depthWrite:!h&&!0,blending:h?s?Of:X0:Xs,blendSrc:Rs,blendDst:x0,fog:!0,toneMapped:!1}),w=s?P2(m,h):F2(c,u.uExtent.value,h),v=new Ne(w,p);v.name=M,v.renderOrder=h?-18:0,n.add(v)}return n}function E2(e,t,a,s="dark"){return Tu({kind:"sun",time:e,theme:s},t)}function j2(e,t,a,s,o){const n=e.clone().normalize().negate(),r=Math.abs(n.y)<.99999?new te(0,1,0):new te(0,0,1);r.cross(n).normalize();const i=new te().crossVectors(n,r),c=t.clone().normalize(),l=new te(c.dot(r),c.dot(i),c.dot(n)).normalize(),f=Tu({kind:"moon",sun:l,theme:a},s);return f.name="moon-illuminated-phase",f.userData.phaseRendering="illuminated-facets-only",f.userData.illuminationDirection=c,f.userData.illuminatedTowardObserver=l.z,f}const I2={light:{dawn:[16112076,10401725,5602437],day:[14478317,11128530,5213073],dusk:[15387335,10263210,4940149],night:[3160914,6518665,2571088]},dark:{dawn:[6049881,10844784,3230809],day:[6716803,7904672,3562852],dusk:[4800082,9201778,2965842],night:[1054759,3426136,1451834]}},Ru=["air-independent-submarine","long-endurance-submarine"],_2=["fleet-aviation-ship","short-deck-aviation-ship","expeditionary-aviation-dock","uncrewed-aviation-ship"],_0=["rotary-surveillance-aircraft","maritime-mission-helicopter","mine-countermeasure-rotorcraft","shipborne-rescue-rotorcraft","heavy-utility-rotorcraft","uncrewed-surveillance-rotorcraft","uncrewed-logistics-aircraft"];function js(e){return e!=="subsurface"&&e!=="stars"}function $2(e,t,a,s){const o=new oo,n=Ru.includes(e),r=_2.includes(e),i=r?1.6:n?.75:1;if(n)o.add(vu(e==="long-endurance-submarine",a==="night",s));else{const l=e==="undersea-systems-tender"||e==="autonomous-mine-support-ship";o.add(yu(r,l,t,a==="night",e,s));const f=pu(i,a==="night");return o.add(f),o.userData.wake=f,o}const c=new Ne(new cs(.78*i,.803*i,48),new At({color:a==="night"?8694197:11127233,transparent:!0,opacity:.38,depthWrite:!1,side:Vt}));return c.rotation.x=-Math.PI/2,c.position.y=-.24,o.add(c),o.userData.ring=c,o}function W2(e,t,a,s){const o=new oo,n=_0.includes(e),r=e.includes("uncrewed")?.78:1,i=wu(e,n,t,a==="night",s);if(i.scale.setScalar(r),o.add(i),n){const l=xu(s);l.scale.setScalar(r),l.position.set(.03*r,.32*r,0),o.add(l),o.userData.rotor=l}const c=new Ne(new cs(.42*r,.46*r,32),new At({color:11131343,transparent:!0,opacity:.58,side:Vt}));return c.rotation.x=-Math.PI/2,c.position.y=-.25,o.add(c),o.userData.ring=c,o}function B2(e,t,a){const s=new Map;for(const r of t){if(r.medium!=="ice"||r.kind!=="penguin"&&r.kind!=="seal")continue;const i=s.get(r.groupId)??[];i.push(r),s.set(r.groupId,i)}const o=new Map;if(s.size===0)return o;let n=0;for(const[r,i]of s){const c=i[0].kind==="penguin"?Math.max(2.6,Math.sqrt(i.length)*.7):Math.max(2.1,Math.sqrt(i.length)*.8),l=c/Math.cos(Math.PI/8),f=.2*Math.PI+n/s.size*Math.PI*2,u={id:`wildlife-floe-${r}`,x:Math.cos(f)*18,z:Math.sin(f)*18,topY:.16,radius:c},h=H1(l,it(i[0].groupSeed,r,a),e);h.name=u.id,h.position.set(u.x,u.topY-.12,u.z),h.rotation.y=n*.37,h.userData.wildlifeSupport=u,e.add(h),o.set(r,u),n+=1}return o}function ef(e,t){const a=new oo;a.name="disclosed-contact";const s=t==="dark"?15770026:11095899,o=new At({color:s,transparent:!0,opacity:.78,side:Vt});if(e.domain==="air"){const i=new Ne(new xd(.28,0),o);i.rotation.z=Math.PI/4;const c=new Ne(new Zf(.1,.025,1.05),o);a.add(i,c)}else if(e.domain==="surface"){const i=new Ne(new bd(.36,0),o);i.scale.set(1.65,.34,.58),a.add(i)}else{const i=new Ne(new Md(.2,.72,3,6),o);i.rotation.z=Math.PI/2,i.scale.y=.55,a.add(i)}const n=new Ne(new cs(.58,.64,24),new At({color:s,transparent:!0,opacity:.43,side:Vt}));n.rotation.x=-Math.PI/2,n.position.y=e.domain==="air"?-.42:-.3,a.add(n);const r=new Ne(new Qf(.2,.62,3),o);return r.position.y=e.domain==="air"?.76:.62,r.rotation.x=Math.PI,a.add(r),a.position.set(e.x,e.y,e.z),a.rotation.y=e.heading,a.scale.setScalar(e.scale),a}function N2(e,t,a=.056,s=new te(-.58,.74,.34).normalize()){const o=new Ia(330,t==="night"?3:20),n=o.index?o.toNonIndexed():o;n!==o&&o.dispose();const r=n.getAttribute("position"),i=new Float32Array(r.count*3),c=Cn(Dn[e][t],e,t,a),[l,f,u]=c,h=t==="night"?null:Jh(e,t,a,c,s),m=new Ie(l),g=new Ie(f),M=new Ie(u),p=new Ie;for(let v=0;v<r.count/3;v++){const x=.965+v*17%9/240;for(let b=0;b<3;b++){const y=v*3+b,d=r.getY(y)/330;h?(h(p,r.getX(y)/330,d,r.getZ(y)/330),p.multiplyScalar(.997+.003*x)):(p.copy(g).lerp(d>0?m:M,Math.abs(d)),p.multiplyScalar(.9+.1*x)),i[y*3]=p.r,i[y*3+1]=p.g,i[y*3+2]=p.b}}n.setAttribute("color",new ct(i,3));const w=new Ne(n,new At({vertexColors:!0,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));return ed(n,t),w.name="faceted-pastel-sky-canopy",w.renderOrder=-30,w.frustumCulled=!1,w}function O2(e,t){const a=Gs.clone(Hs.fog);return new yt({uniforms:{...a,uTime:{value:0},uColor:{value:new Ie(t?15200751:12112087)},uOpacity:{value:e.precipitation.opacity},uFallSpeed:{value:e.precipitation.fallSpeed},uStreakLength:{value:e.precipitation.streakLength},uParticleSize:{value:e.precipitation.particleSize},uDrift:{value:new Ft(e.precipitation.driftX,e.precipitation.driftZ)},uCloudDrift:{value:new Ft(e.clouds.driftX,e.clouds.driftZ)}},vertexShader:t?`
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
    `,transparent:!0,depthTest:!0,depthWrite:!1,blending:Xs,fog:!0})}function Lu(e,t){const a=e.shapeSeed%104729/104729*Math.PI*2,s=t==="stratus"||t==="nimbostratus";return new te(1.83+.38*Math.cos(a),s?1.2:(t==="cumulonimbus"?1.86:1.82)+.49*Math.sin(a),1.41)}function q2(e,t){const a=new Ia(1,3),s=a.getAttribute("position"),o=a.getAttribute("normal").clone();a.setAttribute("aShellNormal",o);const n=new Float32Array(s.count),r=new te(-.45,.78,.43).normalize(),i=new te;for(let l=0;l<s.count;l+=3)i.set(o.getX(l)+o.getX(l+1)+o.getX(l+2),o.getY(l)+o.getY(l+1)+o.getY(l+2),o.getZ(l)+o.getZ(l+1)+o.getZ(l+2)).normalize(),n.fill(.96+.04*i.dot(r),l,l+3);a.setAttribute("aFacetShade",new ct(n,1));const c=Lu(e,t);return a.scale(c.x,c.y,c.z),a}const tf={day:[16776175,7575481,16776690],dawn:[16766643,6317453,16773068],dusk:[16758921,6444936,16767128],night:[6848427,1647936,9942994]};function U2(e,t,a,s){const o=e==="nimbostratus"||e==="cumulonimbus",n=a==="dusk"||a==="dawn",r=y0(a,s),i=t==="light",[c,l]=Cn(Dn[t][a],t,a,s),f=new Ie(c).lerp(new Ie(l),.45),u=a==="night"?i?.86:.39:i?1.04:.74,[h,m,g]=tf[a].map((M,p)=>{const w=new Ie(M);n&&w.lerp(new Ie(tf.day[p]).multiplyScalar(.62),1-r);const v=e==="cumulonimbus"?.34:o?.57:1;w.lerp(f,p===1?.32:p===0?.12:.04);const x=p===2&&a!=="night"?.38:0;return w.multiplyScalar(ke.lerp(u,1,x)*v)});return{lit:h,shade:m,rim:g}}function V2(e,t,a,{lit:s,shade:o,rim:n},r){const i=Lu(e,t),c=new yt({uniforms:Gs.merge([Hs.fog,{uLit:{value:s},uShadow:{value:o},uRim:{value:n},uSunDirection:{value:a},uExtent:{value:i},uOpacity:{value:e.opacity},uTime:{value:0},uPhase:{value:e.phase},uBreathAmplitude:{value:e.breathAmplitude},uBreathSpeed:{value:e.breathSpeed},uMorphAmplitude:{value:e.morphAmplitude},uMorphSpeed:{value:e.morphSpeed}}]),vertexShader:`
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
    `,transparent:!0,depthTest:!0,depthWrite:!1,side:Y0,blending:Xs,fog:!0,toneMapped:!1}),l=a.clone().applyQuaternion(new va().setFromEuler(new Yi(e.pitch,e.yaw,0)).invert());l.divide(i).divide(new te(e.scaleX,e.scaleY,e.scaleZ)).normalize();const f=Qp(e,t,l);return c.uniforms.uVapor={value:f},r&&(c.defines.WIND_DETAIL=1,c.uniforms.uSheet={value:r}),c.addEventListener("dispose",()=>f.dispose()),c}function Kr(e,t=!1){e.onBeforeCompile=a=>{a.vertexShader=`varying vec3 vShape, vRay;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vShape = ${t?"vec3(uv * 2.0 - 1.0, 0.0)":"position"};
      vRay = (inverse(modelViewMatrix) * vec4(mvPosition.xyz, 0.0)).xyz;`),a.fragmentShader=`varying vec3 vShape, vRay;
`+a.fragmentShader.replace("#include <opaque_fragment>",(t?`
      vec2 fade = 1.0 - smoothstep(vec2(.04, .21), vec2(1.0), abs(vShape.xy));
      diffuseColor.a *= fade.x * fade.y * (.85 + .15 * sin(vShape.x * 38.0 + vShape.y * 2.0));`:`
      float thickness = abs(dot(normalize(vShape), normalize(vRay)));
      diffuseColor.a *= smoothstep(.28, .96, thickness);`)+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>t?"weather-veil":"weather-volume"}function Y2(e,t,a,s,o,n){const r=[],i=[],c=[];if(o==="subsurface"||o==="stars")return{fogBanks:r,cloudLayer:null,cloudMasses:i,precipitation:null,rainCurtains:c,stormLight:null};const l=vt(it(t.seed,"atmosphere-geometry")),f=U2(t.clouds.regime,a,s,t.fog.horizonDensity),u=n.clone();u.y=Math.max(s==="night"?.48:.07,u.y),u.normalize();const h=a2(t,u,f.lit,f.shade,f.rim);h&&e.add(h.mesh);const m=new Ia(1,2);t.fog.banks.forEach((x,b)=>{const y=new At({color:a==="dark"?7505555:14016219,transparent:!0,opacity:x.opacity,depthTest:!0,depthWrite:!1,fog:!0});Kr(y);const d=new Ne(m,y);d.name=`drifting-fog-bank-${b+1}`,d.position.set(x.x,x.y,x.z),d.scale.set(x.scaleX,x.scaleY,x.scaleZ),d.renderOrder=-8,d.userData.baseX=x.x,d.userData.baseY=x.y,d.userData.baseZ=x.z,d.userData.phase=x.phase,e.add(d),r.push(d)});let g=null;if(t.clouds.masses.length>0){const x=new oo;g=x,x.name=`${t.clouds.regime}-cloud-layer`,x.frustumCulled=!1,t.clouds.masses.forEach((b,y)=>{const d=new Ne(q2(b,t.clouds.regime),V2(b,t.clouds.regime,u,f,h?.sheetMap));d.name=`${t.clouds.regime}-cohesive-cloud-${y+1}`,d.position.set(b.x,b.y,b.z),d.rotation.set(b.pitch,b.yaw,(l()-.5)*.035),d.scale.set(b.scaleX,b.scaleY,b.scaleZ),d.renderOrder=-12,d.frustumCulled=!1,d.userData.baseX=b.x,d.userData.baseY=b.y,d.userData.baseZ=b.z,d.userData.baseYaw=b.yaw,d.userData.basePitch=b.pitch,d.userData.phase=b.phase,d.userData.driftScale=b.driftScale,x.add(d),i.push(d)}),e.add(x)}let M=null;const p=js(o)?t.precipitation.particleCount:0;if(p>0){const x=t.precipitation.kind==="snow",b=new pt,y=O2(t,x);if(x){const d=new Float32Array(p*3),z=new Float32Array(p),S=new Float32Array(p),k=new Float32Array(p),P=new Float32Array(p);for(let A=0;A<p;A++){const D=t.precipitation.cells[A%t.precipitation.cells.length];d[A*3]=D.x+(l()-.5)*D.spreadX*2,d[A*3+1]=l()*(D.cloudBaseY+1)-1,d[A*3+2]=D.z+(l()-.5)*D.spreadZ*2,z[A]=l();const C=l();P[A]=C<.12?1.45+l()*.8:C<.5?.92+l()*.48:.58+l()*.38,S[A]=D.cloudBaseY,k[A]=D.driftScale}b.setAttribute("position",new ct(d,3)),b.setAttribute("aVariation",new ct(z,1)),b.setAttribute("aDepthScale",new ct(P,1)),b.setAttribute("aCloudBase",new ct(S,1)),b.setAttribute("aSourceDrift",new ct(k,1)),M={object:new _a(b,y),material:y}}else{const d=new Float32Array(p*2*3),z=new Float32Array(p*2),S=new Float32Array(p*2),k=new Float32Array(p*2);for(let P=0;P<p;P++){const A=t.precipitation.cells[P%t.precipitation.cells.length],D=A.x+(l()-.5)*A.spreadX*2,C=l()*(A.cloudBaseY+1)-1,L=A.z+(l()-.5)*A.spreadZ*2;d.set([D,C,L,D,C,L],P*6),z[P*2+1]=1,S[P*2]=A.cloudBaseY,S[P*2+1]=A.cloudBaseY,k[P*2]=A.driftScale,k[P*2+1]=A.driftScale}b.setAttribute("position",new ct(d,3)),b.setAttribute("aEndpoint",new ct(z,1)),b.setAttribute("aCloudBase",new ct(S,1)),b.setAttribute("aSourceDrift",new ct(k,1)),M={object:new K0(b,y),material:y}}M.object.name=`${t.precipitation.presentation}-${t.precipitation.kind}`,M.object.renderOrder=2,e.add(M.object)}const w=js(o)?t.precipitation.curtainCount:0;for(let x=0;x<w;x++){const b=t.precipitation.cells[x%t.precipitation.cells.length],y=new Ne(new $a(b.spreadX*(1.9+t.precipitation.tier*.08),b.cloudBaseY+1),new At({color:a==="dark"?7770270:10993350,transparent:!0,opacity:.035+t.precipitation.tier*.027,depthTest:!0,depthWrite:!1,side:Vt,fog:!0}));Kr(y.material,!0),y.name=`rain-curtain-${x+1}`,y.position.set(b.x,(b.cloudBaseY-1)/2,b.z),y.rotation.y=Math.atan2(t.precipitation.driftX,-t.precipitation.driftZ||1),y.renderOrder=-5,y.userData.baseX=y.position.x,y.userData.baseZ=y.position.z,y.userData.cloudIndex=b.cloudIndex,e.add(y),c.push(y)}let v=null;return t.stormLight.visible&&(v=new Ne(new Ia(5.5,1),new At({color:t.stormLight.color,transparent:!0,opacity:t.stormLight.baseOpacity,depthTest:!0,depthWrite:!1,side:Ys,blending:Xs,fog:!0})),Kr(v.material),v.name="localized-cloud-interior-storm-light",v.position.set(12,10.5,-18),v.scale.set(1.8,.72,1.3),v.renderOrder=-7,e.add(v)),{fogBanks:r,cloudLayer:g,cloudMasses:i,precipitation:M,rainCurtains:c,stormLight:v,upperTime:h?.time}}function As(e,t,a){return((e-t)%a+a)%a+t}function G2(e,t,a,s){const o=s?0:Math.max(0,a);e.upperTime&&(e.upperTime.value=o);for(let n=0;n<e.fogBanks.length;n++){const r=e.fogBanks[n];r.position.x=As(r.userData.baseX+t.fog.driftX*o,-30,60),r.position.z=As(r.userData.baseZ+t.fog.driftZ*o,-30,60),r.position.y=r.userData.baseY+(s?0:Math.sin(o*.055+r.userData.phase)*.06)}for(let n=0;n<e.cloudMasses.length;n++){const r=e.cloudMasses[n],i=r.userData.phase,c=r.userData.driftScale,l=Math.sin(o*t.clouds.speed*.54+i),f=Math.sin(o*t.clouds.speed*.31+i*1.47+n*.29);r.position.x=s?r.userData.baseX:As(r.userData.baseX+t.clouds.driftX*o*c,-42,84),r.position.z=s?r.userData.baseZ:As(r.userData.baseZ+t.clouds.driftZ*o*c,-52,48),r.position.y=r.userData.baseY+(s?0:(l*.68+f*.32)*.16),r.rotation.y=r.userData.baseYaw+(s?0:l*.018),r.rotation.x=r.userData.basePitch+(s?0:f*.009),r.material instanceof yt&&(r.material.uniforms.uTime.value=o)}e.precipitation&&(e.precipitation.material.uniforms.uTime.value=o);for(let n=0;n<e.rainCurtains.length;n++){const r=e.rainCurtains[n],i=e.cloudMasses[r.userData.cloudIndex];r.position.x=i?i.position.x+t.precipitation.driftX*.16:As(r.userData.baseX+t.precipitation.driftX*o*.16,-24,48),r.position.z=i?i.position.z+t.precipitation.driftZ*.16:As(r.userData.baseZ+t.precipitation.driftZ*o*.16,-28,48),r.material instanceof At&&(r.material.opacity=.035+t.precipitation.tier*.027+(s?0:Math.sin(o*.17+n)*.008))}if(e.stormLight?.material instanceof At){const n=Math.sin(o/t.stormLight.minCycleSeconds*Math.PI*2+t.stormLight.phase),r=Math.sin(o/(t.stormLight.minCycleSeconds*1.73)*Math.PI*2+t.stormLight.phase*.61),i=s?0:Math.max(0,Math.min(1,.5+n*.36+r*.14)),c=i*i*(3-2*i);e.stormLight.material.opacity=t.stormLight.baseOpacity+(t.stormLight.peakOpacity-t.stormLight.baseOpacity)*c}}const yi={surfaceVisible:!1,depthVisible:!1,opacity:0};function*H2(e){const{scene:t,colors:a,theme:s,viewLayer:o,starfieldPlan:n,contactPlan:r,wavePlan:i,auroraPlan:c,atmospherePlan:l,time:f,climate:u,region:h,exerciseId:m,lifeProfile:g,wildlifePlan:M,displayedFleet:p,displayedAirWing:w,result:v}=e,x=e.solarDirection??new te(-.58,.74,.34).normalize(),b=e.painting??td(u,f),y=o==="subsurface"?null:N2(s,f,l.fog.horizonDensity,x),d={observation:e.observation,skyRotation:n.skyRotation,chartSeed:n.seed,skySeed:e.skySeed??n.seed,theme:s,time:f,region:h,sun:x,moon:e.lunarDirection??new te(0,-1,0),fog:l.fog.horizonDensity,pigments:If[b]};let z,S=0,k=!1;y&&t.add(y);const P=y?vl(e.paintTextures,d,y.material):null;if(yield,y&&P){if(Fr(y.material,P.probe),t.fog){const[,qe,We]=Cn(Dn[s][f],s,f,l.fog.horizonDensity);t.fog.color.setHex(We).lerp(new Ie(qe),.18),l.clouds.regime==="cumulonimbus"&&t.fog.color.multiplyScalar(.63),t.add(s2(t.fog.color,l.fog.horizonDensity))}const oe=Wf(f,o,n.counts.nebula,l.fog.horizonDensity,l.clouds.regime),he=l.fog.horizonDensity<.016&&["clear","cumulus","altocumulus"].includes(l.clouds.regime);k=he&&f!=="night"&&(o==="air"||o==="surface");const ge=o==="stars"||o==="sky"||o==="surface"&&!k&&oe>0;Hh(y.material,oe,s==="light",Bf(o,c.visible),e.paintTextures,e.onPaintReady,b,n.stars,f,l.clouds,e.skyRenderer??(u==="ocean"?"depth":"veils"),o==="sky"&&he,x,k,e.skySeed??n.seed,y,l.fog.horizonDensity,n.seed,ge,n,{axis:P.frame.y,rate:-P.plan.observer.rate,sunAt:P.frame.sunAt}),y.material.userData.paintable=ge&&y.children.length>0;const De=o==="stars",_e=1-ke.smoothstep(l.fog.horizonDensity,.009,.038);if(S=De?1:_e*(f==="night"?.63:f==="day"?.1:.29),S>.04){z=y2(P.worlds,x,S,y.material.userData.skyClock,k);for(const qe of z)y.add(qe)}}yield;const A=n.stars.length||n.nebulae.length?Xh(t,n,{...wl,intensity:wl.intensity*{night:1,dusk:.35,dawn:.3,day:.06}[f]},Nf(o,f)):null;if(z&&P&&y){const oe=A?.starBatches.length?z.map(v2):[];if(A)for(const De of oe)A.root.add(De);const he=y.material.userData.skyClock,ge=c2(P,z,oe);if(P.comet){const De=Kh(P.comet,S,he);k&&(De.renderOrder-=1),y.add(De);const _e=oe.length?Zh(De):void 0;_e&&A?.root.add(_e);const qe=Qh(P.comet,P.plan,P.frame,De,_e);he.sampleOrbit=We=>{ge?.(We),qe(We)}}else ge&&(he.sampleOrbit=ge)}yield;const D=o==="stars"?1:i.gridSegments*(o==="surface"||o==="air"?2:1),C=new $a(85,85,D,D),L=C.attributes.position;if(o==="surface"||o==="air"){const oe=C.parameters.width/2,he=oe*.8,ge=new Float32Array(L.count).fill(1);for(let De=0;De<L.count;De++){const _e=L.getX(De),qe=L.getY(De),We=Math.max(Math.abs(_e),Math.abs(qe));if(We<=he)continue;const rt=(We-he)/(oe-he),wt=1+rt*rt*(240/Math.hypot(_e,qe)-1);L.setXY(De,_e*wt,qe*wt),ge[De]=1-ke.smoothstep(We*wt,he,86)}C.setAttribute("waveDetail",new ct(ge,1))}L.setUsage(nt),C.setAttribute("color",new Qe(L.count*3,3).setUsage(nt)),hp(C,i,new Ie(a[2]),0),C.computeVertexNormals();const F=new ra({color:16777215,roughness:o==="subsurface"?.46:.63,metalness:.05,transparent:!0,vertexColors:!0,flatShading:o==="subsurface",opacity:o==="subsurface"?.38:o==="sky"?.82:.96,depthWrite:o!=="subsurface",side:Vt}),T=P??vl(e.paintTextures,d,F);Fr(F,T.probe);const j=Cn(Dn[s][f],s,f,l.fog.horizonDensity),[,I,B]=j,$=new Ie(I).lerp(new Ie(B),.54),Z=o==="stars"?{value:0}:o==="subsurface"?dp(F,i):v1(F,i,f,{colors:j,atmosphere:l,light:e.waterLight,painting:b,aurora:c.visible?c.intensity:0},s==="light",e.paintTextures,e.onPaintReady),N=new Ne(C,F);N.name="low-poly-water",N.renderOrder=0,N.rotation.x=-Math.PI/2,N.receiveShadow=!0,N.visible=o!=="stars",t.add(N);let W=null;if(i.foamPatches.length&&o!=="subsurface"&&o!=="stars"){const oe=pp(),he=new At({color:$.clone().lerp(new Ie(15070697),f==="night"?.2:.58),transparent:!0,opacity:f==="night"?.35:.6,depthWrite:!1,side:Vt});W=new Xt(oe,he,i.foamPatches.length),W.instanceMatrix.setUsage(nt),W.name="low-poly-whitecaps",W.frustumCulled=!1,W.renderOrder=3,t.add(W)}let Q=null;if(c.visible&&o!=="stars"&&o!=="subsurface"&&(Q=vp(t,c)),l.stormLight.visible&&o!=="subsurface"&&o!=="stars"){const oe=[[0,10.6],[.23,9.47],[.12,9.42],[.62,8.55],[.49,8.51],[.71,8.11],[.47,7.39],[.65,7.34],[.38,6.76],[.19,6.69],[-.09,5.81],[-.34,5.76],[-.5,5.29],[-.39,5.24],[-.73,4.72]],he=[],ge=qe=>{for(let We=1;We<qe.length;We++)he.push(...qe[We-1],0,...qe[We],0)};ge(oe),ge([oe[5],[1.1,7.87],[1.29,7.35],[1.61,7.12]]),ge([oe[8],[0,6.48],[-.25,6.44],[-.69,5.95]]);const De=new pt;De.setAttribute("position",new Qe(he,3));const _e=new K0(De,new wd({color:15922687,transparent:!0,opacity:.62,depthWrite:!1}));_e.position.set(12,0,-18),t.add(_e)}let X=null,ee=[],ae=null;if(o==="subsurface"){const oe=vt(it(m,h,u,"silt"));yield,ae=yield*G1({currentSpeed:e.currentSpeed,scene:t,water:F,clock:Z,profile:g,time:f,polar:u!=="ocean",lightTheme:s==="light",rockSeed:it(m,h,u,"rocks"),light:e.waterLight});const he=520,ge=new Float32Array(he*3);for(let We=0;We<he;We++)ge[We*3]=(oe()-.5)*42,ge[We*3+1]=-6+oe()*5.4,ge[We*3+2]=(oe()-.5)*42;const De=new pt;De.setAttribute("position",new ct(ge,3));const _e=new Yf({color:s==="dark"?8826800:12112331,size:.063,transparent:!0,opacity:.45,depthWrite:!1});_e.onBeforeCompile=We=>{We.fragmentShader=We.fragmentShader.replace("#include <opaque_fragment>",`
        diffuseColor.a *= 1.0 - smoothstep(0.05, 0.50, length(gl_PointCoord - 0.5));
        #include <opaque_fragment>
      `)},X=new _a(De,_e),t.add(X);const qe=u==="ocean"?s==="dark"?8235178:12046536:s==="dark"?9547452:12966104;ee=Hp(g,it(m,h,u,"fauna"),qe,t)}yield;const ne=tc(M,o),G=B2(t,ne,s);u!=="ocean"&&o!=="subsurface"&&o!=="stars"&&t.add(r2(it(m,h,u,"ice"),15-G.size,x,f==="night"));const ce=ne.map(oe=>{const he=Xd(oe,s,t),ge=G.get(oe.groupId);return oe.medium==="ice"&&ge&&(he.userData.support=ge,he.userData.baseX=ge.x,he.userData.baseY=ge.topY,he.userData.baseZ=ge.z,he.position.set(ge.x,ge.topY,ge.z)),t.add(he),he}),E=new Ml(64,32,16777215,16777215);E.name="non-painting-surface-grid-reference",E.position.y=.06,E.visible=yi.surfaceVisible,E.material.transparent=!0,E.material.opacity=yi.opacity,E.material.colorWrite=!1,E.material.depthWrite=!1,t.add(E);const q=new Ml(58,29,16777215,16777215);q.name="non-painting-depth-grid-reference",q.position.y=-6.18,q.visible=yi.depthVisible,q.material.transparent=!0,q.material.opacity=yi.opacity,q.material.colorWrite=!1,q.material.depthWrite=!1,t.add(q);const K=e.formationPlan??Cu(p,w),le=Ap(l.fog.horizonDensity,l.precipitation.tier);function re(oe){for(const he of oe.children)he instanceof Ne&&he.material instanceof ra&&(he.material.userData.marineSky=$,Fr(he.material,T.probe))}const ue=[];if(yield,o!=="stars")for(const oe of K){if(oe.domain==="air")continue;const{type:he}=oe,ge=Ru.includes(he);if(o==="subsurface"&&!ge)continue;const De=$2(he,v===!0?8630182:9084837,f,t);re(De),T0(De,F0(it(m,oe.key),f,ge?"submarine":"ship",le)),De.position.fromArray(oe.position),De.rotation.y=oe.heading,De.scale.setScalar(oe.visualScale),De.userData.baseY=oe.position[1],De.userData.formationUnit=oe,t.add(De),ue.push(De),ue.length%8===0&&(yield)}const Se=[];if(o!=="subsurface"&&o!=="stars")for(const oe of K){if(oe.domain!=="air")continue;const{type:he}=oe,ge=W2(he,v===!0?8635062:9549487,f,t);re(ge),T0(ge,F0(it(m,oe.key),f,"aircraft",le)),ge.position.fromArray(oe.position),ge.rotation.y=oe.heading,ge.scale.setScalar(oe.visualScale),ge.userData.baseY=oe.position[1],ge.userData.baseX=ge.position.x,ge.userData.formationUnit=oe,t.add(ge),Se.push(ge),Se.length%8===0&&(yield)}yield;const Ce=new Map;if(o==="surface"||o==="air")for(const oe of["surface","air"]){const he=Li(r,oe);if(!he.length)continue;const ge=new oo;ge.name=`disclosed-${oe}-contacts`,ge.visible=oe===o;for(const De of he)ge.add(ef(De,s));Ce.set(oe,ge),t.add(ge)}else Li(r,o).forEach(oe=>t.add(ef(oe,s)));function fe(oe){for(const[he,ge]of Ce)ge.visible=he===oe}const xe=Y2(t,l,s,f,o,x);return{setAboveWaterView:fe,seekLight:T.seekLight,skyCanopy:y,water:N,waterGeometry:C,crestClock:Z,wavePlan:i,foamMesh:W,auroraEngine:Q,underseaSilt:X,seabed:ae,seaCreatures:ee,wildlife:ce,ships:ue,aircraft:Se,atmosphere:xe,starfield:A}}const Bs=1536,aa=15,sa=48,Ns=Bs/sa*aa*6;function X2(){const e=new Uint16Array(2*sa*Ns);let t=0;for(let a=1;a<=Bs;a++)for(let s=1;s<=aa;s++){const o=a*(aa+1)+s;e[t++]=o-aa-2,e[t++]=o-1,e[t++]=o,e[t++]=o,e[t++]=o-aa-1,e[t++]=o-aa-2}return e.copyWithin(sa*Ns,0,sa*Ns),new ct(e,1)}function K2(e){const t=e.geometry,a=t.getAttribute("position"),s=Bs/sa,o=new te,n=Array.from({length:sa},(c,l)=>{const f=new qs,u=l*s*(aa+1),h=u+(s+1)*(aa+1);for(let m=u;m<h;m++)f.expandByPoint(o.fromBufferAttribute(a,m));return f.expandByScalar(.01)}),r=new Mt,i=new Tn;e.onBeforeRender=(c,l,f)=>{r.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(r);let u=-1,h=-1,m=0,g=0;for(let p=0;p<sa;p++)i.intersectsBox(n[p])&&(u<0?u=p:p-h-1>g&&(g=p-h-1,m=p),h=p);if(u<0){t.setDrawRange(0,0);return}const M=u+sa-h-1;M>=g&&(g=M,m=u),t.setDrawRange(m*Ns,(sa-g)*Ns)}}function Z2(e,t,a,s,o){const n=vt(it(e,"high coast")),r=t==="night",i=t==="dawn"||t==="dusk",c=new Ie(r?793650:i?3157063:1917009),l=new Ie(r?4279912:i?16163193:o?7508124:11060691),f=new Ie(r?5333893:i?16236702:13689578),u=new oo;u.name="outer-islands";const h=X2(),m=Q2(c,l,f,a,r,i,s,o),{smoothstep:g,clamp:M}=ke,p=new te,w=Math.PI*2;for(let v=0;v<3;v++){const x=[],b=[],y=142-36*v,d=Array.from({length:22},()=>[n()*w,.04+n()*.2,.018+n()*.153]);d.push([-.54,.23,.135],[-1.65,.2,.103]);const z=n()*w;for(let P=0;P<=Bs;P++){const A=P%Bs*w/Bs;let D=0;for(const[j,I,B]of d){const $=Math.abs(A-j),Z=Math.min($,Math.abs($-w));D=Math.max(D,B*Math.max(0,1-Z/(I*1.5)))}const C=Math.cos(A*13+z)*.012+Math.sin(A*33+z)*.007+Math.sin(A*93+z)*.005+Math.sin(A*271+z)*.0022+Math.sin(A*471-z*3)*.0016+Math.sin(A*661+z)*84e-5,L=g(Math.abs(A-4.925),.03,.33),F=(D+C)*(1-.23*v)*(.17+.83*L)-.005*v,T=Math.sin(A*57+z)+.55*Math.sin(A*148)+.29*Math.sin(A*329);for(let j=0;j<=aa;j++){const I=j/aa,B=Math.min(1,I*1.25)-Math.max(0,I-.8)*5.4,$=y*(1+.17*(I-.75)+.045*Math.sin(A*9+z)+.014*T),Z=A+.023*Math.sin(19*A+z)*(1-I),N=y*(F*B+.004*Math.sin(85*Z+I*5)+.003*T-.008);p.set(Math.sin(Z)*$,N,-Math.cos(Z)*$),x.push(p.x,p.y,p.z);const W=M(.37+.25*T+.2*Math.cos(Z*28+z),.04,.96);b.push(N/y,W,v*.5)}}const S=new pt;S.setAttribute("position",new Qe(x,3)),S.setAttribute("aRelief",new Qe(b,3)),S.setIndex(h),S.setDrawRange(0,sa*Ns);const k=new Ne(S,m);K2(k),u.add(k)}return u}function Q2(e,t,a,s,o,n,r,i){return new yt({uniforms:{uBlue:{value:e},uHaze:{value:t},uSnow:{value:a},uSun:{value:s},uSnowline:{value:r?.042:.126},uWeather:{value:i?.37:0},uGrazing:{value:n?1:0},uDay:{value:o?.19:1}},vertexShader:`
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
      }`,fog:!1,side:Vt,toneMapped:!1})}const Ra=kn,$0=4096,Zr=new Array(4);let J2=0;function em(e){return(e%24+24)%24}function Eu(e,t){return .8*e-.6*t}function sc(e,t){const a=e-(t-11)*2.8,s=Math.min(1,t/2,(24-t)/2),o=(n,r)=>Math.exp(-n*n/(r*r));return s*s*(3.3*o(a,a>0?3.6:7.5)-.74*o(a-6.1,5.1)-.52*o(a+11,4.5)+1.32*o(a+16,5.2))}const ja=(e,t,a)=>sc(Eu(e,t),a);function tm(e){const a=e.components.map(o=>{const n=.22*o.directionX*o.frequency,r=.22*o.directionY*o.frequency;return{c:o,sx:Math.sin(n),cx:Math.cos(n),sy:Math.sin(r),cy:Math.cos(r)}}),s={height:0,x:0,y:0};return(o,n,r,i)=>{let c=0,l=0,f=0;for(const{c:u,sx:h,cx:m,sy:g,cy:M}of a){const p=(o*u.directionX+n*u.directionY)*u.frequency-r*u.angularSpeed+u.phase,w=Math.sin(p),v=Math.cos(p);c+=An(w,v,u.steepness,u.amplitude),l+=An(w*m+v*h,v*m-w*h,u.steepness,u.amplitude),f+=An(w*M+v*g,v*M-w*g,u.steepness,u.amplitude)}return i!==void 0&&(c+=ja(o,n,i),l+=ja(o+.22,n,i),f+=ja(o,n+.22,i)),s.height=c,s.x=(l-c)/.22,s.y=(f-c)/.22,s}}function An(e,t,a,s){const o=Math.max(0,e);return s*(e+.36*a*e*t+.22*a*(o*o*o-.1875))}function om(e,t){const a=e.y,s=Math.cos(a),o=Math.sin(a),n=Math.atan(t.x*s+t.y*o)*.38,r=Math.atan(t.y*s-t.x*o)*.32;e.set(e.x+r,a,e.z+n,"YZX")}let Pa;function am(e,t=!0){const a=e.index.array,s=e.attributes.position.array,o=e.attributes.normal,n=o.array;if(t&&Ra&&s instanceof Float32Array&&n instanceof Float32Array&&s.length<=3*$0&&n.length===s.length&&a.length<=6*$0){const r=Ra.memory.buffer;if((!Pa||Pa.vertices.buffer!==r||Pa.vertices.length!==s.length||Pa.faces.length!==a.length)&&(Pa={faces:new Uint32Array(r,Ra.ocean_buffer(5,0),a.length),vertices:new Float32Array(r,Ra.ocean_buffer(6,0),s.length),out:new Float32Array(r,Ra.ocean_buffer(7,0),n.length)}),Pa.faces.set(a),Pa.vertices.set(s),Ra.ocean_normals(s.length/3,a.length)){n.set(Pa.out),o.needsUpdate=!0;return}}n.fill(0);for(let r=0;r<a.length;r+=3){const i=a[r]*3,c=a[r+1]*3,l=a[r+2]*3,f=s[l]-s[c],u=s[l+1]-s[c+1],h=s[l+2]-s[c+2],m=s[i]-s[c],g=s[i+1]-s[c+1],M=s[i+2]-s[c+2],p=u*M-h*g,w=h*m-f*M,v=f*g-u*m;n[i]+=p,n[i+1]+=w,n[i+2]+=v,n[c]+=p,n[c+1]+=w,n[c+2]+=v,n[l]+=p,n[l+1]+=w,n[l+2]+=v}for(let r=0;r<n.length;r+=3){const i=n[r],c=n[r+1],l=n[r+2],f=1/(Math.sqrt(i*i+c*c+l*l)||1);n[r]=i*f,n[r+1]=c*f,n[r+2]=l*f}o.needsUpdate=!0}function sm(e,t,a,s){const o=e.geometry,n=o.getAttribute("position"),r=new ct(new Float32Array(n.count),1).setUsage(nt);for(let h=0;h<n.count;h++)r.setX(h,n.getZ(h));o.setAttribute("seaElevation",r);const i=h=>`attribute float seaElevation;
`+h.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z=seaElevation;`),c=e.material,l=c.onBeforeCompile,f=c.customProgramCacheKey(),u=s&&!o.hasAttribute("surge");if(c.customProgramCacheKey=()=>f+(u?"-wave-tint":"-wave-height"),c.onBeforeCompile=(h,m)=>{l.call(c,h,m),h.vertexShader=i(h.vertexShader),u&&(h.uniforms.oceanBase={value:a},h.uniforms.inverseAmplitude={value:1/Math.max(.08,t.peakToTrough*.5)},h.vertexShader=`uniform vec3 oceanBase; uniform float inverseAmplitude;
`+h.vertexShader.replace("#include <color_vertex>",`
        float ratio=clamp(seaElevation*inverseAmplitude,-1.,1.);
        float cap=max(0.,ratio-.2);
        float shine=max(0.,ratio+.3)*.085+cap*cap*.25;
        vColor=oceanBase*(1.+min(0.,ratio)*.26)+shine*vec3(.53,.77,.87);
        `))},c.depthWrite){const h=new Vi({side:c.side,colorWrite:!1});h.customProgramCacheKey=()=>"displaced-water-depth",h.onBeforeCompile=m=>{m.vertexShader=i(m.vertexShader)},e.customDepthMaterial=h,c.addEventListener("dispose",()=>h.dispose())}return nm(o,t,a,s&&!u)}function nm(e,t,a,s,o=!0){const n=e.getAttribute("position"),r=e.getAttribute("color"),i=e.getAttribute("waveDetail")?.array,c=e.getAttribute("surge"),l=e.getAttribute("seaElevation");if(o&&Ra&&n.count>0&&n.count<=$0&&t.components.length<=3&&n.array instanceof Float32Array&&n.array.length===n.count*3&&(!s||r?.array.length===n.count*3)){let g=function(){const d=p.memory.buffer,z=(S,k=1)=>new Float32Array(d,p.ocean_buffer(S,w),k*n.count);return{position:z(0,3),detail:z(1),elevation:l?z(2):null,rise:c?z(3):null,tint:s?z(4,3):null}},M=function(){if(y.position.set(n.array),i?y.detail.set(i):y.detail.fill(1),!p.ocean_begin(w,n.count))throw new Error("Invalid ocean grid");for(const d of t.components)if(!p.ocean_wave(w,d.directionX,d.directionY,d.frequency,d.phase,d.angularSpeed,d.steepness,d.amplitude))throw new Error("Invalid wave count");Zr[w]=v};const p=Ra,w=J2++%Zr.length,v=Symbol(),x=(c?1:0)|(s?2:0),b=1/Math.max(.08,t.peakToTrough*.5);let y=g();return M(),(d,z)=>{if(y.position.buffer!==p.memory.buffer&&(y=g()),Zr[w]!==v&&M(),!p.ocean_step(w,d,z,x,b,a.r,a.g,a.b))throw new Error("Ocean grid was not prepared");n.array.set(y.position),y.elevation?(l.array.set(y.elevation),l.needsUpdate=!0):n.needsUpdate=!0,y.rise&&(c.array.set(y.rise),c.needsUpdate=!0),y.tint&&(r.array.set(y.tint),r.needsUpdate=!0)}}const f=new Float64Array(n.count),u=c?Float32Array.from(f,(g,M)=>Eu(n.getX(M),n.getY(M))):null,h=t.components.map(g=>{const M=new Float64Array(n.count),p=new Float64Array(n.count);for(let w=0;w<n.count;w++){const v=(n.getX(w)*g.directionX+n.getY(w)*g.directionY)*g.frequency+g.phase;M[w]=Math.sin(v),p[w]=Math.cos(v)}return{c:g,sin:M,cos:p}}),m=1/Math.max(.08,t.peakToTrough*.5);return(g,M)=>{f.fill(0);for(const{c:p,sin:w,cos:v}of h){const x=Math.cos(p.angularSpeed*g),b=Math.sin(p.angularSpeed*g),y=p.steepness;for(let d=0;d<f.length;d++){const z=w[d]*x-v[d]*b;f[d]+=An(z,v[d]*x+w[d]*b,y,p.amplitude)}}for(let p=0;p<n.count;p++){const w=i?.[p]??1,v=f[p]*w,x=u?sc(u[p],M)*w:0;if(c&&c.setX(p,x),n.setZ(p,v+x),l&&l.setX(p,v+x),!s)continue;const b=Math.min(1,Math.max(-1,v*m)),y=Math.max(0,b-.2),d=Math.max(0,b+.3)*.085+y*y*.25,z=1+Math.min(0,b)*.26;r.setXYZ(p,a.r*z+d*.53,a.g*z+d*.77,a.b*z+d*.87)}l?l.needsUpdate=!0:n.needsUpdate=!0,c&&(c.needsUpdate=!0),s&&(r.needsUpdate=!0)}}function im(e,t){const a={value:0},s=vt(7712);t!=="tsunami"&&(u=>{const h=new Uf(1,1,1,84,44,!0),m=new yt({uniforms:{t:a},transparent:!0,depthWrite:!1,side:Vt,vertexShader:`
        uniform float t;
        varying vec2 v;
        varying vec3 n;
        void main() {
          float y=uv.y;
          float a=uv.x*6.283185;
          v=vec2(a,y);
          float r=${u?"0.28+0.32*exp(-21.*y)+3.25*pow(y,3.4)":"21.+y*7."};
          float center=${u?"1.":"0."};
          r*=1.+.10*sin(a*3.+8.*y-t*3.)+.066*sin(7.*a-9.*y+t*4.);
          vec3 p=vec3(r*sin(a),y*${u?"7.6":"10."},r*cos(a));
          p.xz+=center*vec2(-10.7+sin(y*4.+.5*t)*.72+3.*y,-8.9+cos(y*6.+t*.48)*.45);
          p.y+=${u?"-.48":"-.45+.66*sin(3.*a+t*.42)+.29*cos(7.*a-t*.33)"};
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
          float a=v.x+${u?"1.2*t-3.8*v.y":".036*t-.21*v.y"};
          vec2 q=vec2(sin(a),cos(a))*${u?"(3.+v.y*2.)":"(11.+v.y*3.85)"}+vec2(.14*t,-.19*t);
          q+=vec2(cloud(q*.57),cloud(q*.85+23.)) * 1.48;
          float f=cloud(q)*.5+cloud(q*2.51)*.28+.15*cloud(q*6.2)+.07*cloud(q*13.);
          float light=dot(n,vec3(.55,0.,.7))*.5+.5;
          vec3 dark=vec3(.067,.105,.155),pale=vec3(.65,.73,.78);
          float alpha=smoothstep(.04,.33,v.y+(f-.46)*.54)*(1.-smoothstep(.6,1.,v.y));
          gl_FragColor=vec4(mix(dark,pale,clamp((.62*f+.28*light)${u?"":"*.78"},0.,1.)),alpha*${u?"(.68+.31*f)":"smoothstep(.05,.64,f)*.93"});
        }`}),g=new Ne(h,m);g.frustumCulled=!1,g.renderOrder=2,e.add(g)})(t==="waterspout");const n=t==="tsunami"?3600:2200,r=new pt,i=new Float32Array(n*4);for(let u=0;u<i.length;u++)i[u]=s();r.setAttribute("position",new ct(new Float32Array(n*3),3)),r.setAttribute("seed",new ct(i,4));const c={value:0},l=new yt({uniforms:{t:a,crest:c},transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),f=new _a(r,l);return f.frustumCulled=!1,f.renderOrder=3,e.add(f),u=>{a.value=u,c.value=sc((u-11)*2.8,u)}}const ga=256;let Fi,of;function*rm(){let e=843291;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,a=new Uint8Array(ga*ga*4);for(let o=0;o<a.length;o+=4)a[o]=128,a[o+1]=128,a[o+3]=Math.round(255*t());function s(o,n,r,i,c,l,f){const u=Math.floor(n),h=Math.floor(r),m=Math.ceil(i),g=Math.ceil(c);for(let M=-g;M<=g;M++){const p=M/c,w=Math.round(l*M);for(let v=-m;v<=m;v++){const x=v/i,b=1-x*x-p*p;if(b<=0)continue;const y=((h+M&255)*ga+(u+w+v&255))*4+o,d=Math.min(1,b*3)*(.56+.44*t());a[y]=Math.max(0,Math.min(255,a[y]+f*d))}}}for(let o=0;o<740;o++){(o&15)===0&&(yield);const n=ga*t(),r=ga*t(),i=(t()-.5)*.9;s(0,n,r,5+t()*9,6+t()*14,i,(t()-.5)*78);for(let c=0;c<13;c++){const l=4+t()*8;s(1,n+t()*17-8,r+t()*17-8,.65+t()*1.28,l,i+.15*t(),(t()-.5)*144)}}yield;for(let o=0;o<38;o++){const n=ga*t(),r=ga*t();for(let i=0;i<15;i++){const c=(t()-.5)*31,l=(t()-.5)*19;s(2,n+c,r+l,1+t()*2.1,1.4+t()*2.6,.21+c*.03,122+t()*120)}}return a}function*ju(){for(;!Fi;){const e=(of??=rm()).next();if(!e.done){yield;continue}Fi=e.value,of=void 0}return Fi}function cm(){const e=Fi??Xi(ju()),t=new Ui(e,ga,ga,H0);return t.name="Deck watch · brush impressions",t.wrapS=t.wrapT=Os,t.magFilter=xa,t.minFilter=kd,t.generateMipmaps=!0,t.needsUpdate=!0,t}const lm=[[8665139,13654824,15956513,16227400,12167072,16772050],[2106168,3159630,3490407,3232364,5327716,6911367],[10449246,12749939,12494247,15051912,14337729,16772829],[2132595,4960909,8832592,9813051,13094234,6669235],[9004377,10197144,12623747,15308121,16760699,16113605],[10248512,13013857,12429725,15182967,15979415,16772041]],fm=lm.flat().map(e=>"vec3("+new Ie(e).toArray().map(t=>t.toFixed(5)).join(",")+")"),um=`
vec3 sailorFur(vec3 base) {
  const vec3 swatch[36]=vec3[36](${fm.join(",")});
  int family=int(sailorForm.x);
  int index=int(clamp(crewEmotion.x*6.,0.,5.));
  vec3 colour=swatch[family*6+index];
  if(sailorForm.z==2.)return mix(base,colour*.41,.51);
  return colour;
}
`,hm=`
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
`,dm={captain:{id:0,coat:1456473,cap:16775910,scarf:16760642},lookout:{id:1,coat:15313999,cap:1808792,scarf:1078654},signal:{id:2,coat:16766008,cap:16143392,scarf:14830098},engineer:{id:3,coat:1475960,cap:16758314,scarf:2633804},deckhand:{id:4,coat:2319524,cap:13776933,scarf:16339253},medic:{id:5,coat:6739634,cap:7856583,scarf:1533298}},pm=["fox","penguin","rabbit","tree frog","cat","pup"],mm=[15956513,3159630,16772829,9813051,16113605,16772041],gm={fair:0,rain:1,cold:2,storm:3,heat:4},ht={neutral:0,joy:1,grumpy:2,surprise:3,focus:4,worried:5,tired:6,relieved:7,angry:8},Nt=1517117,Ht=16772553,to=16760644,Ps=16732457,Qr=0,ym=1,vm=2,wm=4,xm=6,af=7,bm=8,sf=12,Ko=13,ha=14,vi=15,dn=16,Jr=17,wi=18,Mm=19,nf=28,rf=29,cf=1,Cs=2,lf=3,e0=4,t0=5,km=6,Ds=7,Sm=8,xi=9,Lt=10,o0=11;function zm(e,t=!1,a,s="fair",o,n="classic"){const{id:r,coat:i,cap:c,scarf:l}=dm[e],f=a??r,u=pm[f],h=f===0,m=f===1,g=f===2,M=f===3,p=f===4,w=f===5,v=n!=="classic",x=v&&(m||g||p),b=v&&n==="arctic",y=v?m?b?9879250:1394265:g?b?14349302:15244373:p?b?9218757:16771784:w?b?3953261:16103522:h?b?13427948:16083495:b?11389768:2210207:mm[f],d=w?b?2241357:8471354:b?2638438:5320247,z=v?m?b?15692866:16026665:p?b?14874362:16771791:g?b?15661055:16771272:h?d:w?b?16768416:16770495:b?16299351:9036222:h?6435115:m?to:y,S=e==="captain",k=e==="lookout",P=e==="signal",A=e==="engineer",D=e==="deckhand",C=e==="medic",L=s==="rain"||s==="storm",F=s==="cold",T=s==="heat",j=s==="storm",I=L||F,B=[],$=[],Z=[],N=[],W=[],Q=new Ie;let X=Qr;function ee(R,O,U,V,J,ie=0){const ve=$.length/3;$.push(R,O,U),t&&J===cf&&(I||T)&&O>.13&&O<.48&&(V=T?Ht:i),Q.setHex(V),Z.push(Q.r,Q.g,Q.b),N.push(X,J,r,Math.round(ie*256));const se=v?b?4:3:V===y?1:V===15180384||V===14391642||V===6435115?2:0;return B.push(f,gm[s],se),ve}function ae(R,O,U=0,V=10,J=5){const ie=t?J:V;let ve=-1,se=!1;for(const[me,de,be,we,Re]of R){const je=$.length/3,Ue=!we||!Re;for(let et=0;et<(Ue?1:ie);et++){const tt=et*Math.PI*2/ie;ee(de+we*Math.cos(tt),me,be+Re*Math.sin(tt),O,U)}if(ve>=0)for(let et=0;et<ie;et++){const tt=(et+1)%ie;se||W.push(ve+et,Ue?je:je+et,ve+tt),Ue||W.push(se?ve:ve+tt,je+et,je+tt)}ve=je,se=Ue}}function ne(R,O,U,V,J,ie,ve,se=0,me=8){ae((t?[-1,0,1]:se===o0||se===sf||se===dn||se===Cs?[-1,-.74,-.31,.31,.74,1]:[-1,-.47,.47,1]).map(be=>{const we=Math.sqrt(1-be*be);return[O+be*J,R,U,we*V,we*ie]}),ve,se,me,4)}function G(R,O,U,V,J=0,ie=U,ve=7){const se=t?4:Math.max(4,Math.round(ve*.72)),me=new te().fromArray(O).sub(new te().fromArray(R)).normalize(),de=new te(0,1,0);Math.abs(me.y)>.93&&de.set(1,0,0),de.cross(me).normalize();const be=new te().crossVectors(me,de),we=$.length/3;for(const Re of[R,O]){const je=J===e0?Math.hypot(Re[0]-.024,Re[1]-.44,Math.abs(Re[2])-oe*.93):0;for(let Ue=0;Ue<se;Ue++){const et=Math.PI*2*Ue/se,tt=Re===R?U:ie,mt=tt*Math.cos(et),qt=tt*Math.sin(et);ee(Re[0]+mt*de.x+qt*be.x,Re[1]+mt*de.y+qt*be.y,Re[2]+mt*de.z+qt*be.z,V,J,je)}}for(let Re=0;Re<se;Re++){const je=we+(Re+1)%se,Ue=we+Re;W.push(Ue,je,Ue+se,Ue+se,je,je+se),Re>0&&Re<se-1&&W.push(we,je,Ue,we+se,Ue+se,je+se)}}function ce(R,O,U,V,J,ie,ve,se=0){const me=$.length/3;for(let de=0;de<8;de++)ee(R+(de&1?V:-V),O+(de&2?J:-J),U+(de&4?ie:-ie),ve,se);for(const[de,be,we,Re]of[[0,4,6,2],[1,3,7,5],[2,6,7,3],[0,1,5,4],[0,2,3,1],[4,5,7,6]])W.push(me+de,me+be,me+we,me+de,me+we,me+Re)}const E=15051337,q=16767874,K=9192750,le=5451570,re=11981276,ue=1401211,Se=16177556;function Ce(R,O,U,V,J,ie,ve,se,me=0){const de=$.length/3;for(const be of[-1,1])for(const[we,Re]of[[V-ve,ie],[-V+ve,ie],[-V,ie-ve],[-V,-ie+ve],[-V+ve,-ie],[V-ve,-ie],[V,-ie+ve],[V,ie-ve]])ee(R+we,O+J*be,U+Re,se,me);for(let be=0;be<8;be++){const we=de+be,Re=de+(be+1)%8;W.push(we,we+8,Re,Re,we+8,Re+8),be>0&&be<7&&W.push(de,we,Re,de+8,Re+8,we+8)}}function fe(R,O,U,V=0){const J=R.map(ve=>new te(...ve));let ie=new te(0,1,0);for(let ve=0;ve<J.length;ve++){const se=J[Math.max(0,ve-1)],me=J[Math.min(ve+1,J.length-1)],de=new te().subVectors(me,se).normalize();Math.abs(ie.dot(de))>.985&&(ie=Math.abs(de.x)<.8?new te(1,0,0):new te(0,0,1));const be=new te().crossVectors(de,ie).normalize();ie=new te().crossVectors(be,de);const we=$.length/3;for(const Re of[ie,be,ie.clone().negate(),be.clone().negate()]){const je=J[ve].clone().addScaledVector(Re,O);ee(je.x,je.y,je.z,U,V)}if(ve>0)for(let Re=0;Re<4;Re++){const je=we+Re,Ue=we+(Re+1)%4;W.push(je-4,Ue-4,je,je,Ue-4,Ue)}}}const xe=(R,O,U,V,J=16,ie=7)=>ae(t?O:R,U,V,J,ie);if(X=xm,v&&h){const R=[[.146,-.185,0,0,0],[.18,-.298,-.064,.117,.121],[.243,-.364,-.177,.14,.17],[.32,-.41,-.285,.17,.213],[.424,-.451,-.372,.159,.191],[.525,-.454,-.432,.13,.153],[.604,-.422,-.484,.102,.113],[.683,-.399,-.504,.059,.061],[.748,-.347,-.512,0,0]];xe(R,[R[0],R[3],R[5],R[8]],y,Ds,10,4)}else if(h)xe([[.13,-.154,0,0,0],[.174,-.275,0,.139,.114],[.282,-.383,0,.148,.137],[.404,-.46,0,.118,.115],[.52,-.48,0,.069,.064],[.636,-.531,0,0,0]],[[.118,-.188,0,0,0],[.261,-.341,0,.195,.155],[.42,-.459,0,.12,.117],[.617,-.529,0,0,0]],y,Ds,9,4);else if(v&&p){const R=b?[[-.166,.162,-.092,0],[-.277,.184,-.191,.068],[-.337,.204,-.323,.083],[-.354,.235,-.425,.087],[-.349,.293,-.506,.095],[-.333,.372,-.556,.097],[-.307,.458,-.56,.093],[-.288,.539,-.556,.093],[-.281,.613,-.541,.089],[-.27,.67,-.51,.079],[-.259,.709,-.461,.066],[-.246,.728,-.424,.043],[-.242,.73,-.396,0]]:[[-.148,.153,-.053,0],[-.279,.196,-.198,.062],[-.347,.248,-.342,.065],[-.356,.315,-.453,.064],[-.354,.409,-.504,.064],[-.351,.529,-.526,.065],[-.343,.616,-.522,.067],[-.329,.69,-.499,.066],[-.317,.73,-.458,.063],[-.302,.742,-.411,.061],[-.292,.733,-.382,.049],[-.29,.715,-.362,.028],[-.287,.704,-.357,0]],O=t?[R[0],R[3],R[6],R[9],R[12]]:R,U=t?4:6;for(let V=0;V<O.length;V++){const[J,ie,ve,se]=O[V],me=O[Math.max(V-1,0)],de=O[Math.min(V+1,O.length-1)],be=new te().fromArray(de).sub(new te().fromArray(me)).normalize(),we=new te(1,0,0).cross(be).normalize(),Re=be.clone().cross(we),je=$.length/3;for(let Ue=0;Ue<U;Ue++){const et=Ue*2*Math.PI/U,tt=new te(J,ie,ve).addScaledVector(we,Math.cos(et)*se).addScaledVector(Re,Math.sin(et)*se);if(ee(tt.x,tt.y,tt.z,b?y:16028982,Ds),V){const mt=je-U+Ue,qt=je-U+(Ue+1)%U;V>1&&W.push(mt,qt,mt+U),V<O.length-1&&W.push(mt+U,qt,qt+U)}}}}else if(p||w){const R=[[.145,-.146,0,0,0],[.2,-.292,0,.107,.068],[.307,-.391,0,.071,.059],[.46,-.378,0,.055,.056],[.534,-.344,0,0,0]];xe(R,[R[0],R[1],R[2],R[4]],w?v?d:14391642:y,Ds,7,4)}else m?ae([[.109,-.189,0,0,0],[.165,-.292,0,.136,.103],[.226,-.195,0,0,0]],y,Ds,7,4):M||ne(-.254,.228,0,.108,.108,.102,Ht,Ds);X=ym;const oe=M?.379:m?.348:g?.273:.308,he=M?.324:g?.239:.283,ge=x?m?b?.344:.315:g?b?.294:.31:b?.351:.342:v?h?b?.321:.334:w?b?.321:.319:b?.349:.362:p?.351:h?.322:w?.302:g?.274:m?.283:.31,De=x?m?b?.281:.268:g?.295:.312:v?h?b?.379:.408:w?b?.346:.362:.315:h?.382:m?.255:w?.301:.272,_e=g?v?.81:.786:M?v?.828:.826:.893,qe=x?m?b?.694:.702:g?.641:.696:v?M?.738:w?.706:.702:g?.623:M?.756:.709,We=x?m?.634:g?.577:.635:v?M?.64:w?.643:.645:g?.565:M?.636:.641,rt=M?b?.771:.766:qe,wt=x?m?b?.119:.13:g?b?.113:.121:b?.122:.126:v?M?b?.207:.187:b?h?.122:.123:.133:M?.242:m?.123:h?.127:p?.096:.117,Be=[[.066,-.013,0,0,0],[.094,-.015,0,he*.62,oe*.67],[.176,-.018,0,he*.92,oe*.94],[.314,.003,0,he*1.086,oe*1.04],[.472,.006,0,he,oe],[We-.068,.003,0,he*.886,ge*.94],[We,.002,0,De,ge],[qe,.004,0,h?.281:.254,ge*.954],[qe+(_e-qe)*.58,-.009,0,.204,ge*.8],[_e-.013,-.017,0,.126,ge*.48],[_e,-.014,0,0,0]];x?(Be[5]=[We-.06,.009,0,g?.248:m?.272:.271,ge*.944],Be[7]=[qe,.004,0,g?.247:m?b?.277:.254:.282,ge*.977],Be[8]=[qe+(_e-qe)*.56,-.003,0,g?.214:m?.227:.246,ge*(m?.821:.844)],m||Be.splice(6,0,[We-.031,.01,0,g?.278:.296,ge*.99])):v&&(Be[5]=[.572,.003,0,M?.314:w?.291:.262,ge*(M?1:.951)],Be[7]=[qe,.004,0,M?.25:h?.294:.281,ge*(w?.991:.943)],Be[8]=[qe+(_e-qe)*.56,-.002,0,M?.194:.233,ge*(w?.858:.805)],Be[6][3]=M?.304:w?.344:De,w&&Be.splice(6,0,[.603,0,0,.333,.322]),h&&Be.splice(6,0,[.603,.003,0,.334,.33]));const Ge=$.length;if(xe(Be,[Be[0],Be[2],Be[3],Be[5],Be[Be.length-4],Be[Be.length-1]],y,cf,v?20:16,7),x&&!m)for(let R=Ge;R<$.length;R+=3){const O=$[R],U=$[R+1],V=Math.abs($[R+2]);(U===We||U===We-.031)&&(O<0?$[R]*=.76:$[R]-=(g?.038:.041)*Math.min(1,V*V/.021)*Math.min(1,O*4))}else if(v&&!M&&!m)for(let R=Ge;R<$.length;R+=3){const O=Math.abs($[R+2]),U=$[R+1];(U===We||U===.603)&&($[R]<0?$[R]*=h?.65:.75:h?$[R]-=(U===We?.124:.078)*Math.min(1,O/.156)*Math.min(1,$[R]*5):$[R]-=.051*Math.min(1,O*O/.023)*Math.min(1,$[R]*5))}else if(h)for(let R=Ge;R<$.length;R+=3)$[R+1]===We&&($[R]*=$[R]<0?.62:1-.31*Math.min(1,Math.abs($[R+2])*6.3));if(v&&m){const R=De,O=b?.064:.079,U=[[.588,R+.004,0,0,0],[.603,R+.015,0,.048,O*.47],[.625,R+.024,0,.077,O*.96],[.641,R+.018,0,.074,O],[.66,R+.005,0,.053,O*.73],[.669,R-.012,0,0,0]];xe(U,[U[0],U[2],U[5]],b?16749904:16757548,Cs,14,4)}else if(x){const R=De+.012,O=We+.007,U=g?.024:.029,V=[[O-.023,R-.002,0,0,0],[O-.012,R+.006,0,.013,U*.52],[O+.003,R+.004,0,.018,U],[O+.012,R,0,.013,U*.96],[O+.017,R-.004,0,0,0]];xe(V,[V[0],V[2],V[4]],g?b?8405844:7746616:12209234,Cs,8,4)}else if(v&&!M){const R=h?De:.347,O=h?.041:.047,U=[[.626,R+.008,0,0,0],[.639,R+.011,0,.026,O*.71],[.657,R+.008,0,.036,O],[.673,R-.002,0,.027,O*.89],[.678,R-.006,0,0,0]];xe(U,[U[0],U[2],U[4]],2892337,Cs,10,4)}else m?ae([[.59,.261,0,0,0],[.645,.29,0,.109,.078],[.674,.26,0,.051,.057],[.687,.204,0,0,0]],to,Cs,7,4):M||ne(De+.006,We+.01,0,h?.038:.022,h?.032:.021,h?.044:.026,p||g?10437702:2694953,Cs,9);for(const R of[-1,1]){if(!t){const O=x?m?b?.266:.24:g?.231:.263:v?M?b?.255:.276:h?b?.268:.26:b?.254:.249:M?.224:h?.257:m?.229:p?.245:.235,U=x?m?b?.043:.04:g?.038:.04:v?M?b?.052:.057:w?.04:.036:M?.046:w?.039:m?.036:p?.026:h?.03:.033;if(ne(O,rt,wt*R,U*.86,U*1.09,U,2167834,sf,12),!v&&(h||p))for(let V=0;V<2;V++){const J=ge-.041,ie=(p?.582:.588)+V*.034,ve=(h?.064:.055)*(1-.18*V);ae([[ie-.036,.032,R*(J-.025),0,0],[ie-.004,.04,R*J,.055,.04],[ie+.023,.021,R*(J+.01),.036,.029],[ie+.021,-.036,R*(J+ve),0,0]],h?16770748:y,Ko,6)}if(v&&p)for(let V=-1;V<=1;V++){const J=[.214,.61+.014*V,.2*R],ie=[.134,.616+.043*V,(.402-.014*Math.abs(V))*R];G(J,ie,.0037,b?3556191:5584186,0,.0012,5)}else if(p)for(let V=0;V<3;V++){const J=.634-.019*V;G([.201,J,R*.184],[.181-.029*V,J+.025-.023*V,R*(.397-.021*V)],.004,6832699,0,.0016,5)}}if(v&&m)if(t)b?ae([[.54,0,.245*R,0,0],[.612,.02,.312*R,.079,.066],[.679,-.011,.372*R,0,0]],10734042,Ko,8,4):ae([[.702,.043,.213*R,0,0],[.793,.044,.294*R,.075,.09],[.927,-.023,.401*R,0,0]],16755740,Lt,8,4);else if(!b)ae([[.717,.041,.213*R,0,0],[.76,.072,.238*R,.081,.067],[.792,.074,.26*R,.067,.082],[.827,.044,.311*R,.046,.07],[.871,.017,.365*R,.026,.034],[.927,-.023,.401*R,0,0]],16750611,Lt,10),ae([[.702,.043,.259*R,0,0],[.734,.038,.278*R,.048,.054],[.751,.021,.31*R,.049,.061],[.779,-.017,.363*R,.026,.047],[.846,-.058,.418*R,0,0]],16757792,Lt,9);else for(let O=0;O<2;O++){const U=.589+.058*O;ae([[U-.041,.014,.245*R,0,0],[U-.016,.022,.287*R,.078,.058],[U+.014,.009,.31*R,.071,.05],[U+.032,-.011,(O?.375:.36)*R,0,0]],10734042,Ko,8)}else if(v&&g)if(!b&&R<0){if(t){ae([[.51,.097,-.345,0,0],[.596,.086,-.33,.09,.069],[.753,-.016,-.283,.104,.105],[.84,-.075,-.196,0,0]],13067058,Lt,8,4);continue}ae([[.663,-.066,-.166,0,0],[.716,-.07,-.192,.072,.071],[.78,-.063,-.206,.069,.071],[.816,-.065,-.227,0,0]],13067058,Lt,8),ae([[.51,.097,-.345,0,0],[.524,.097,-.341,.048,.044],[.578,.091,-.335,.085,.069],[.668,.052,-.318,.109,.08],[.752,-.012,-.286,.107,.093],[.796,-.044,-.243,.093,.095],[.823,-.061,-.217,.063,.064],[.84,-.075,-.196,0,0]],13067058,Lt,10),ae([[.548,.161,-.343,0,0],[.585,.173,-.337,.016,.038],[.669,.156,-.316,.021,.044],[.736,.112,-.295,.018,.035],[.786,.052,-.265,0,0]],16420473,Lt,10)}else{const O=b?R===1?.332:.29:.28,U=b?R===1?1.108:1.144:1.119,V=b?12969713:11950640,J=[[.605,-.063,.155*R,0,0],[.72,-.062,.224*R,.073,.06],[.813,-.051,.243*R,.082,.074],[.914,-.063,(O-.027)*R,.086,.082],[U-.097,-.072,O*R,.079,.081],[U-.043,-.079,(O+.003)*R,.061,.063],[U-.012,-.081,O*R,.035,.036],[U,-.08,(O-.002)*R,0,0]];if(xe(J,[J[0],J[2],J[4],J[7]],V,Lt,10,4),t)continue;ae([[.749,.004,.229*R,0,0],[.841,.02,.246*R,.019,.036],[.91,.023,(O-.027)*R,.023,.049],[U-.102,.009,O*R,.021,.048],[U-.057,-.013,(O+.003)*R,.013,.031],[U-.038,-.027,O*R,0,0]],b?16683681:16747129,Lt,10)}else if(v&&p){const O=b?.291:.304,U=b?1.011:1,V=b?3626612:R>0?3753555:15435322,J=[[.707,-.036,.18*R,0,0],[.777,-.036,.226*R,.103,.112],[.84,-.026,.246*R,.097,.108],[.884,-.038,.266*R,.084,.086],[U-.052,-.045,O*R,.054,.05],[U-.013,-.059,(O+.009)*R,.026,.026],[U,-.063,(O+.008)*R,0,0]],ie=[1.049,-.06,.339*R,0,0];if(xe(J,[J[0],J[2],b?ie:J[6]],V,Lt,8,4),t)continue;ae([[.79,.066,.204*R,0,0],[.832,.073,.247*R,.016,.069],[.876,.05,.27*R,.023,.057],[U-.068,.016,O*R,.017,.033],[U-.033,-.008,(O+.014)*R,0,0]],b?15110292:16292230,Lt,6),b&&ae([[.931,-.052,.284*R,0,0],[.981,-.057,.302*R,.045,.039],[1.025,-.057,.323*R,.023,.018],ie],2570313,Lt,6);for(let ve=0;ve<(b?2:1);ve++){const se=.558+.062*ve,me=b?ve?.407:.383:.374;ae([[se-.041,.019,.252*R,0,0],[se-.019,.042,.288*R,.078,.062],[se+.021,.029,.322*R,.077,.058],[se+.05,-.023,me*R,0,0]],16773337,Ko,6)}}else if(v&&h){const O=b?.019:0,U=b?.312:.349,V=[[.711,-.058,.153*R,0,0],[.789,-.042,.218*R,.082,.092],[.846,-.032,.236*R,.092,.109],[.918,-.056,(U-.068)*R,.075,.082],[1.013+O,-.088,(U-.023)*R,.049,.045],[1.072+O,-.092,(U-.008)*R,.024,.021],[1.09+O,-.085,U*R,0,0]];if(xe(V,[V[0],V[2],V[6]],y,Lt,8,4),t)continue;const J=b?16028296:16750983;ae([[.804,.033,.212*R,0,0],[.847,.056,.243*R,.018,.067],[.907,.023,(U-.056)*R,.023,.049],[.969,-.016,(U-.036)*R,.017,.028],[1.029+O,-.045,(U-.018)*R,0,0]],J,Lt,6);for(let ie=0;ie<2;ie++){const ve=.56+.054*ie,se=(ie?.411:.368)-(b?.012:0);ae([[ve-.048,.056,.23*R,0,0],[ve-.019,.053,.266*R,.111,.067],[ve+.006,.045,.303*R,.11,.068],[ve+.033,.016,(se-.037)*R,.074,.037],[ve+.071,-.025,se*R,0,0]],16773078,Ko,6)}}else if(v&&w){const O=R>0,U=b?d:O?10572855:7420978;if(t){const V=b?[.682,-.051,.344*R,0,0]:O?[.546,.032,.364*R,0,0]:[.719,-.043,.188*R,0,0],J=b?[.906,-.077,.214*R,0,0]:O?[.877,-.079,.184*R,0,0]:[.997,-.084,.275*R,0,0];ae([V,[b?.804:O?.669:.863,0,(O&&!b?.338:.278)*R,.112,.085],J],U,Lt,8,4)}else!b&&!O?(ae([[.719,-.043,.188*R,0,0],[.805,-.035,.231*R,.096,.091],[.871,-.041,.254*R,.085,.091],[.942,-.067,.272*R,.072,.065],[.984,-.085,.276*R,.038,.038],[.997,-.084,.275*R,0,0]],U,Lt,12),ae([[.797,.05,.222*R,0,0],[.842,.057,.248*R,.014,.051],[.918,.01,.272*R,.017,.039],[.959,-.024,.277*R,0,0]],15438466,Lt,9)):b?(ae([[.682,-.051,.344*R,0,0],[.721,-.015,.345*R,.077,.045],[.804,-.022,.309*R,.098,.082],[.876,-.049,.246*R,.081,.075],[.898,-.068,.223*R,.041,.049],[.906,-.077,.214*R,0,0]],d,Lt,8),ae([[.713,.087,.317*R,0,0],[.741,.095,.322*R,.039,.053],[.815,.08,.289*R,.059,.091],[.882,.013,.242*R,.066,.044],[.902,-.008,.218*R,0,0]],3491942,Lt,8)):ae([[.546,.032,.364*R,0,0],[.567,.024,.36*R,.07,.044],[.624,.006,.358*R,.119,.078],[.704,-.024,.336*R,.115,.078],[.797,-.042,.277*R,.096,.07],[.865,-.086,.204*R,.044,.036],[.877,-.079,.184*R,0,0]],U,Lt,11)}else if(v&&M)ne(b?.156:.171,rt,wt*R,.116,b?.123:.137,b?.12:.139,y,o0,16);else if(g||h||p){const O=g?.661:.762,U=g?.167:p?.285:.237,V=1,J=g?.123:.179,ie=O+(g?.134:.07),ve=[[O-.066,-.024,R*J,0,0],[ie,-.024,R*J,.087,g?.082:.104],[V-.067,-.041,R*U,.058,g?.061:.046],[V,-.062,R*U,0,0]];xe(ve,[ve[0],ve[1],ve[3]],y,Lt,8,4),t||ae([[ie-.032,.061,J*R,0,0],[ie+.005,.062,(J+.008)*R,.012,.057],[V-.068,.013,U*R,.014,.03],[V-.022,-.027,U*R,0,0]],h?7484208:16031117,Lt,6)}else if(M)ne(.103,.762,.242*R,.124,.134,.128,y,o0,12);else if(w){const O=[[.525,-.01,.361*R,0,0],[.555,.011,.345*R,.077,.069],[.664,-.027,.312*R,.119,.089],[.79,-.069,.253*R,.086,.072],[.84,-.086,.153*R,0,0]];xe(O,[O[0],O[2],O[4]],15180384,Lt,8,4)}}for(const R of[-1,1])if(P){const O=$.length;if(t)ne(0,.639,.27*R,.077,.081,.045,Nt);else{const J=(ie,ve,se,me,de=0)=>G([.004,.636,ie*R],[.004,.636,ve*R],se,me,de,se,13);J(.236,.292,.088,Nt),J(.29,.302,.09,re,21),J(.301,.327,.081,c),J(.326,.337,.059,10893349),J(.336,.342,.048,Nt),J(.341,.347,.023,q,21),fe([[0,.66,.328*R],[0,.745,.281*R],[0,.793,.205*R],[0,.802,.101*R],[0,.79,0]],.018,Nt);for(const ie of[-1,1])G([0,.743,.283*R],[.064*ie,.661,.314*R],.011,re,21),G([.064*ie,.661,.31*R],[.064*ie,.661,.336*R],.014,E,21);R>0&&(fe([[.045,.607,.332],[.154,.541,.256],[.224,.508,.133],[.267,.515,.067]],.009,Nt),G([.256,.514,.095],[.274,.514,.036],.019,Nt,0,.022),G([.269,.514,.048],[.273,.514,.038],.023,E,21))}const U=qe-.623,V=(M?.387:w?.374:ge)-.274;for(let J=O;J<$.length;J+=3)$[J+1]+=U,$[J+2]+=V*R*Math.min(1,Math.abs($[J+2])/.19),$[J]>.21&&($[J]+=De-.272)}if(P&&!g&&!h&&!p){const R=M?.823:.862,O=[[R-.046,-.027,0,0,0],[R,-.027,0,.168,.162],[.923,-.026,0,.17,.154],[.976,-.023,0,.104,.103],[1,-.023,0,0,0]];xe(O,[O[0],O[1],O[4]],c,t0,10,4)}if((L||T)&&!t){const R=g?.747:M?.818:.849,O=T?16507050:j?16756009:i,U=T?.306:L?.258:.193;if(!P&&!A){const V=$.length;ae([[R-.009,-.023,0,.164,.136],[R-.005,-.044,0,U,.245],[R+.008,-.044,0,U,.245],[R+.021,-.023,0,.159,.142]],O,wi,16);for(let J=V;J<$.length;J+=3)$[J+1]-=.103*Math.max(0,-$[J]-.072);L&&ae([[R-.204,-.229,0,.043,.147],[R-.164,-.234,0,.051,.184],[R-.078,-.201,0,.066,.207],[R,-.149,0,.075,.175]],O,Jr,12)}}if(!P){const R=$.length,O=A?.805:.841,U=1,V=S?.144:A?.194:.168,J=S||A,ie=D?-.082:S?.044:-.031,ve=[[O-.039,0,ie,0,0],[O,0,ie,V,V*.91],[O+.042,0,ie,V*1.03,V*.94],[U-.038,J?.02:-.041,ie,V*(S?1.16:.82),V*(S?1.08:.79)],[U,0,ie,0,0]];if(xe(ve,[ve[0],ve[1],ve[3],ve[4]],c,t0,11,5),J&&ne(.121,O+.013,ie,.113,.016,.131,S?Nt:c,0,9),!t)if(k&&ne(-.091,.975,-.036,.048,.025,.045,l,vi),S){const de=[];for(let be=-5;be<=5;be++){const we=be*.23;de.push([.009+.149*Math.cos(we),.888-.024*Math.cos(we),ie+.143*Math.sin(we)])}for(let be=1;be<de.length;be++)G(de[be-1],de[be],.0064,16759889,ha,.0064,5);for(const be of[de[0],de[10]])ne(...be,.012,.012,.013,to,ha);G([.169,.918,ie],[.189,.918,ie],.041,15177774,ha,.035,16),G([.189,.918,ie],[.193,.918,ie],.028,1263443,0,.028,14);for(const be of[-1,1])G([.194,.918,ie],[.194,.918+.023*be,ie],.009,Ht,ha,.001,5),G([.194,.918,ie],[.194,.918,ie+.021*be],.009,to,ha,.001,5)}else if(A){ae([[.814,0,ie,.192,.169],[.823,0,ie,.213,.195],[.834,0,ie,.201,.19],[.844,0,ie,.183,.171]],15110422,ha,16);for(const de of[-1,1])G([.149,.854,ie+.072*de],[.135,.942,ie+.054*de],.012,to,0,.016),G([.135,.942,ie+.054*de],[0,.985,ie+.043*de],.016,to,0,.012)}else ae([[O+.003,0,ie,.162,.151],[O+.012,0,ie,.183,.169],[O+.049,0,ie,.184,.17],[O+.061,0,ie,.161,.145]],c,t0,18),(D||k)&&(G([.169,O+.034,ie],[.191,O+.034,ie],.027,to,ha,.024,12),ne(.192,O+.034,ie,.004,.014,.014,i));const se=g?.102:0,me=1-se*.22;for(let de=R;de<$.length;de+=3)$[de+1]-=M&&!A?(1-$[de+1])*.225:se,$[de+2]*=me,v&&g&&($[de+2]=($[de+2]+.031)*.855,$[de+1]+=.036),v&&M&&($[de+1]+=.007*Math.min(1,(1-$[de+1])*18),$[de+2]*=.79,$[de]-=.009),v&&h&&($[de+1]+=.012)}X=Qr;const He=(g?.46:.506)-(F?.035:L?.011:0),ye=g?.265:M?.347:.304;if(!t&&I){const R=F?.032:j?.023:.014,O=he*1.09+R,U=oe*1.04+R,V=[[.149,-.011,0,he*.84,oe*.94],[.178,-.012,0,he*.98+R,oe+R],[.269,-.006,0,O,U],[.331,.003,0,O+.005,U+.006],[.429,.004,0,he*1.044+R,oe*1.017+R],[He-.014,.005,0,ye,oe*1.03],[He+.003,0,0,ye*.86,oe*.88]];if(F&&V.splice(3,0,[.305,0,0,O-.017,U-.018]),ae(V,i,Jr,16),F)ae([[He-.071,0,0,ye*.92,oe],[He-.056,.006,0,ye+.032,oe+.051],[He-.023,.008,0,ye+.025,oe+.044],[He+.004,0,0,ye*.83,oe]],l,wi,16),ae([[He+.006,0,0,ye*.98,oe*1.042],[He+.034,0,0,ye+.016,oe+.03],[He+.061,0,0,ye*.965,oe*1.065],[He+.069,0,0,ye*.87,oe*.91]],Ht,Ko,16);else if(j){for(const J of[-1,1]){const ie=J*oe*.48;ae([[.229,O*.76,ie,0,0],[.257,O*.795,ie,.057,.09],[.386,O*.775,ie,.062,.098],[.467,ye*.807,ie,.043,.076],[.492,ye*.743,ie,0,0]],Ps,wi,8),G([O*.932,.352,ie-.057],[O*.932,.352,ie+.057],.012,Ht,21,.012,5)}ce(O+.011,.301,0,.012,.02,.096,Nt),Ce(O+.022,.301,0,.014,.028,.034,.008,E,21)}if(!D&&!j)for(const J of[.249,.342,.413]){const ie=O-(J>.4?.016:0);G([ie-.008,J,0],[ie+.023,J,0],.015,Nt,0,.014,8),G([ie+.022,J,0],[ie+.026,J,0],.01,q,21,.008,8)}}else!t&&T&&ae([[.256,0,0,he*1.073,oe*1.04],[.287,.001,0,he*1.124,oe*1.07],[.411,.003,0,he*1.094,oe*1.046],[He-.008,.003,0,ye,oe*1.03]],i,Jr,16);if(t)ne(.004,He,0,ye*1.03,.057,oe*1.08,i,lf);else if(ae([[He-.049,.004,0,ye*.97,oe*1.052],[He-.011,.005,0,ye,oe*1.061],[He+.027,.004,0,ye*.951,oe*1.026],[He+.037,0,0,ye*.75,oe*.76]],i,lf,16),(S||D||k)&&!I){ne(ye,He-.023,0,.043,.034,.046,l,vi,10);for(const R of[-1,1])ae([[He-.173+R*.025,ye+.054,.079*R,0,0],[He-.131+R*.02,ye+.049,.059*R,.013,.042],[He-.079,ye+.03,.023*R,.016,.029],[He-.022,ye,.005*R,0,0]],l,vi,7);G([ye+.04,He-.024,0],[ye+.046,He-.024,0],.016,to,ha,.014,10)}for(const R of[0,1]){const O=R*2-1;X=vm+R;const U=(M?.216:.137)*O;if(I){const se=m?.135:.1,me=m?.089:.074;xe([[0,.031,U,0,0],[.003,.031,U,se,me],[.041,.036,U,se,me],[.075,.009,U,.071,.066],[.139,0,U,.064,.068],[.145,0,U,0,0]],[[0,.035,U,0,0],[.04,.036,U,se,me],[.143,0,U,0,0]],Nt,Mm,8,4),t||G([0,.089,U],[0,.113,U],.074,F?Ht:to,F?Ko:wi,.073,8)}else if(G([0,.035,U],[0,.151,U*.92],.044,z,0,.065,6),v&&m&&!t?ae([[0,.04,U,0,0],[.011,.048,U,.104,.085],[.029,.044,U,.113,.092],[.051,.016,U,.086,.074],[.08,-.003,U,.055,.048],[.115,-.013,U,0,0]],z,0,11):ne(.039,.04,U,m?.13:.085,.04,m?.091:.063,z,dn,9),!t)if(v&&M){ae([[.004,.078,U,.048,.045],[.014,.078,U,.066,.084],[.032,.066,U,.067,.077],[.05,.052,U,.047,.052],[.065,.033,U,0,0]],y,0,12);for(let se=-1;se<=1;se++)G([.053,.031,U+se*.03],[.149-.022*Math.abs(se),.023,U+se*.064],.024,y,0,.02),ne(.143-.022*Math.abs(se),.022,U+se*.064,.032,.021,.026,b?16231222:16757561,0,9)}else for(let se=-1;se<=1;se++){const me=m?.056:.033;ne((m?.133:.091)-Math.abs(se)*.012,.025,U+me*se,m?.058:.034,.023,m?.038:.022,z,x&&m?0:Ko,x&&m?9:6)}X=wm+R;const V=[.024,.44,oe*.93*O];let J=[.145,.274,(oe+.023)*O];P&&(J=[.115,.438,.427*O]),S&&R&&(J=m&&v?[.155,.608,.405]:v?[.145,.621,.414]:[.105,.608,.392]),A&&R&&(J=[.29,.355,.293]),k&&R&&(X=af,J=[.33,rt-.093,wt+.017]),D&&(J=[.32,.332,.183*O]),C&&(J=R?[.26,.388,.228]:[.172,.334,-.29]);const ie=I?F?l:Nt:v&&m&&b?6456745:m?y:z,ve=k&&R?[.242,.425,.264]:[V[0]*.4+J[0]*.6,V[1]*.4+J[1]*.6,V[2]*.4+J[2]*.6+.025*O];if(t)G([.02,.44,oe*.76*O],J,.086,I?i:ie,0,.05);else{const se=F?.086:L?.081:.072,me=v&&p?8:11;G(V,ve,se,i,e0,se-.008,me),G(ve,J,se-.008,I?i:ie,I?e0:dn,I?.058:.048,10);const de=we=>[ve[0]+(J[0]-ve[0])*we,ve[1]+(J[1]-ve[1])*we,ve[2]+(J[2]-ve[2])*we],be=I?.47:0;if(G(de(be),de(be+(T?.28:.16)),se,T||F?Ht:S?to:l,S?ha:vi,se-.003,me),v&&m&&S&&R&&!I){const[we,Re,je]=J;ae([[Re-.104,we-.04,je-.039,0,0],[Re-.079,we-.02,je-.022,.045,.056],[Re-.031,we,je-.008,.05,.072],[Re+.026,we+.008,je+.018,.044,.068],[Re+.074,we+.015,je+.039,.032,.053],[Re+.101,we+.013,je+.051,.018,.025],[Re+.119,we+.012,je+.056,0,0]],ie,dn,12)}else ne(...J,.059,.058,.055,ie,dn,v&&p?8:10);if(S&&R&&!I&&!(v&&m)){ne(J[0]+.053,J[1],J[2],.013,.029,.028,13922149,Ko);for(let we=-1;we<=1;we++){const Re=J[1]+.044-.011*Math.abs(we);ne(J[0]+.02,Re,J[2]+.034*we,.037,.026,.022,z,Ko),ne(J[0]+.055,Re,J[2]+.034*we,.009,.012,.011,16621709)}}}if(P&&o==="flags")if(G([.115,.438,.35*O],[.164,.438,.747*O],.014,K,24,.012),t)ce(.15,.36,.655*O,.012,.079,.09,O>0?Ps:to,nf);else{G([.164,.438,.737*O],[.167,.438,.766*O],.018,E,21,.015);for(const se of[!1,!0]){const me=$.length/3;for(let de=0;de<=4;de++){const be=.431-.047*de;for(let we=0;we<3;we++){const Re=.534+.097*we;if(ee(.135+.012*we+.016*Math.sin(de*2.46+we*.54),be+.009*Math.sin(de+we),Re*O,O>0?Ps:to,nf),!de||!we)continue;const je=me+de*3+we;se?W.push(je-1,je-3,je-4,je-1,je,je-3):W.push(je-4,je-3,je-1,je-3,je,je-1)}}}}else if(P)if(t)G(J,[.153,.438,.681*O],.022,Ps,xi,.029);else{const se=(me,de,be,we,Re=0)=>G([.115+.15*(me-.427),.438,me*O],[.115+.15*(de-.427),.438,de*O],be,we,Re,be,v?6:8);se(.346,.51,.025,Nt),se(.343,.363,.033,re,21),se(.477,.514,.034,ue),se(.495,.504,.036,q,21),se(.512,.677,.027,Ps,xi),se(.532,.546,.028,Ht,21),se(.65,.661,.028,Ht,21),se(.677,.688,.028,Nt),fe([[.107,.438,.352*O],[.114,.375,.361*O],[.107,.361,.394*O],[.117,.403,.432*O]],.006,K)}if(S&&!R){const se=me=>[J[0]+.92*me,J[1]+.31*me,J[2]-.17*me];if(G(se(-.153),se(.157),.044,Ht,25,.044,11),t)continue;for(const me of[-1,1])G(se(.086*me),se(.107*me),.049,ue,0,.049,10),G(se(.096*me),se(.101*me),.05,q,21,.05,10);G(se(.157),se(.16),.034,K),G(se(.16),se(.163),.028,Se),G(se(.163),se(.166),.016,le),fe([se(.09),[.246,.283,-.388],[.208,.232,-.402],[.179,.246,-.39],se(.09)],.005,E,21)}if(A&&R&&t&&o==="lantern")G(J,[J[0],J[1]+.123,J[2]],.032,Nt,0,.044),ne(J[0],J[1]+.16,J[2],.089,.087,.089,to,xi);else if(A&&R&&t&&o==="clipboard")ce(.342,.394,.228,.02,.135,.096,Ht,rf);else if(A&&R&&o==="lantern"){const[se,me,de]=J;G([se,me-.046,de],[se,me+.094,de],.032,Nt,0,.027),ae([[me+.062,se,de,.023,.023],[me+.092,se,de,.072,.072],[me+.111,se,de,.074,.074],[me+.219,se,de,.066,.066],[me+.235,se,de,.052,.052]],to,xi,8),G([se,me+.208,de],[se,me+.253,de],.086,ue,21,.047,10);{G([se,me+.074,de],[se,me+.105,de],.081,E,21,.079,10);for(const be of[-1,1])G([se,me+.093,de+.077*be],[se,me+.21,de+.069*be],.009,E,21),G([se+.077*be,me+.093,de],[se+.069*be,me+.21,de],.007,E,21)}}else if(A&&R&&o==="clipboard"){const se=$.length;Ce(.342,.394,.228,.02,.135,.096,.014,K,24),Ce(.363,.394,.228,.005,.113,.081,.004,Ht,rf),ce(.371,.504,.228,.011,.015,.05,E,21),ce(.381,.505,.228,.005,.007,.031,Nt),G([.352,.488,.323],[.375,.322,.338],.009,to),G([.375,.322,.338],[.378,.295,.341],.009,Ht,0,.001);for(let me=se;me<$.length;me+=3)$[me]-=.21*($[me+1]-.394)}else if(A&&R){const se=(me,de=0,be=0)=>[J[0]+.446*me+.716*de+.537*be,J[1]+.895*me-.357*de-.268*be,J[2]-.6*de+.8*be];if(G(se(-.117),se(.169),.019,re,21,.025),t)for(const me of[-1,1])G(se(.151),se(.219,.048*me),.018,re,21);else{G(se(-.103),se(.084),.028,ue,0,.028,9);for(const et of[-.105,-.083,.063,.083])G(se(et),se(et+.011),.029,E,21,.029);const me=Array.from({length:11},(et,tt)=>se(-.137+.028*Math.cos(tt*.62832),.028*Math.sin(tt*.62832)));fe(me,.011,re,21);const de=[[.109,-.015],[.155,-.068],[.201,-.072],[.234,-.045],[.184,-.032],[.164,.001],[.188,.037],[.244,.027],[.222,.067],[.168,.082],[.12,.032]],be=$.length/3,we=de.length;for(const et of[-1,1])for(const[tt,mt]of de)ee(...se(tt,mt,et*.022),re,21);const Re=de.map(([et,tt])=>new Ft(tt,et)),je=kl.isClockWise(Re),Ue=kl.triangulateShape(Re,[]);for(const[et,tt,mt]of Ue)W.push(be+mt,be+tt,be+et,be+we+et,be+we+tt,be+we+mt);for(let et=0;et<we;et++){const tt=be+et,mt=be+(et+1)%we;je?W.push(tt,tt+we,mt,mt,tt+we,mt+we):W.push(tt,mt,tt+we,mt,mt+we,tt+we)}G(se(.138,0,-.035),se(.138,0,.035),.022,E,21,.022,10),G(se(.138,0,-.037),se(.138,0,.037),.012,Nt)}}}if(X=D?bm:Qr,D&&o==="rope")if(t)ne(.37,.318,0,.075,.141,.174,Se,23);else{const R=v?14:16;for(let O=0;O<5;O++){const U=[];for(let V=0;V<=R;V++){const J=V*Math.PI/(R/2);U.push([.374+.009*Math.sin(J*2+O)-.007*O,.307+(.151-.012*O)*Math.cos(J),(.2-.012*O)*Math.sin(J)])}fe(U,.022,Se,23)}for(const O of[-.022,0,.022])G([.358,.368,O],[.358,.471,O],.034,ue,0,.027);fe([[.388,.415,.047],[.406,.337,.09],[.39,.221,.074],[.407,.184,.028],[.405,.202,-.046]],.018,Se,23)}else if(D&&o==="supplies")if(t)ce(.371,.31,0,.093,.113,.163,11957054);else{Ce(.371,.3,0,.1,.089,.169,.011,K,20);for(const R of[.219,.28,.341,.402])Ce(.371,R,0,.11,.026,.178,.009,15248482,20);for(const R of[-1,1]){ce(.483,.309,.147*R,.009,.121,.021,K,24);for(const O of[.219,.402])G([.491,O,.147*R],[.497,O,.147*R],.011,E,21);ne(.375,.401,.086*R,.062,.059,.067,R>0?Ps:to,0,9),ne(.382,.457,.069*R,.021,.009,.037,5744723)}}else if(D&&t)ce(.38,.32,0,.087,.107,.163,14261592,Sm);else if(D){Ce(.38,.312,0,.096,.097,.168,.017,13076294,20),Ce(.38,.229,0,.099,.017,.171,.018,K,24),Ce(.38,.401,0,.099,.023,.171,.018,15644008,20),Ce(.38,.383,0,.1,.005,.172,.017,le);for(const O of[-1,1]){const U=.115*O;ce(.38,.322,U,.102,.11,.019,ue);for(const V of v?[0]:[-.008,.008])fe([[.283,.244,U+V],[.282,.422,U+V],[.298,.437,U+V],[.469,.437,U+V],[.488,.421,U+V],[.488,.228,U+V],[.475,.214,U+V],[.31,.214,U+V]],.006,Se,23);ce(.489,.286,U,.007,.022,.025,E,21),ce(.496,.286,U,.003,.013,.016,K),ce(.499,.289,U,.003,.005,.017,q,21),fe([[.305,.349,.167*O],[.32,.353,.204*O],[.406,.353,.204*O],[.429,.349,.167*O]],.009,le),ce(.409,.301,.169*O,.042,.025,.004,Ht,25)}ce(.48,.321,0,.004,.049,.078,Ht,22),G([.484,.285,-.061],[.493,.285,-.061],.023,11284532,0,.022,12),G([.493,.285,-.061],[.495,.285,-.061],.013,15688516);const R=v?8:12;for(let O=0;O<3;O++){const U=.061-.014*O;fe(Array.from({length:R+1},(V,J)=>{const ie=J*Math.PI/(R/2);return[.38+U*Math.cos(ie),.435+.003*O,U*Math.sin(ie)]}),.009,Se,23)}ce(.381,.439,.045,.013,.012,.033,K),fe([[.439,.434,0],[.46,.433,-.046],[.481,.422,-.077],[.491,.374,-.099]],.008,Se,23)}if(C&&t)ce(.146,.249,-.324,.111,.094,.065,1792373,km);else if(C){Ce(.146,.231,-.323,.124,.092,.066,.021,K,24),Ce(.146,.158,-.323,.126,.019,.067,.019,le),Ce(.146,.306,-.323,.128,.035,.071,.018,ue,24),Ce(.146,.278,-.391,.105,.044,.009,.008,ue,24),ce(.146,.235,-.399,.1,.005,.005,11102780),G([.146,.27,-.4],[.146,.27,-.41],.05,Ht,26,.05,13),G([.269,.245,-.319],[.278,.245,-.319],.044,Ht,26,.044,13);for(const O of[-.079,.079]){const U=.146+O;ce(U,.25,-.399,.014,.073,.008,le),ce(U,.23,-.407,.02,.018,.006,E,21),ce(U,.23,-.412,.012,.01,.004,K),ce(U,.23,-.416,.002,.012,.002,q,21),G([U,.294,-.406],[U,.294,-.412],.008,q,21)}fe([[.061,.333,-.327],[.083,.371,-.327],[.209,.371,-.327],[.231,.333,-.327]],.012,le);const R=[[.174,.335,-.348],[.244,.359,-.26],[.301,.407,-.108],[.302,.437,.004],[.254,.499,.135],[.13,.533,.219],[.023,.527,.273]];fe(R,.022,K,24),fe(R.map(([O,U,V])=>[O+.016,U+.004,V]),.0055,Se),G([.295,.396,-.145],[.308,.411,-.091],.026,E,21)}if(k){const R=$.length;if(X=af,t)G([.213,.71,.123],[.51,.71,.123],.049,Nt,0,.062,9),G([.462,.71,.123],[.535,.71,.123],.086,E,21);else{const V=(J,ie,ve,se,me=21,de=ve)=>G([J,.71,.123],[ie,.71,.123],ve,se,me,de,12);V(.194,.234,.055,Nt,0,.05),V(.233,.312,.04,E),V(.247,.261,.047,q),V(.296,.442,.052,K,24,.061);for(const J of[.292,.31,.392,.421])V(J,J+.012,.061+(J-.292)*.05,E);V(.428,.497,.07,ue,0,.08),V(.49,.538,.082,E),V(.528,.543,.084,q),V(.542,.546,.073,Nt,0),V(.546,.552,.063,1459816,27,.057),ne(.552,.728,.109,.005,.016,.018,10022632,21),ne(.552,.741,.133,.004,.007,.007,Ht,21),fe([[.301,.666,.162],[.321,.576,.209],[.384,.543,.205],[.445,.578,.19],[.475,.66,.17]],.008,le),G([.455,.763,.133],[.455,.8,.133],.029,E,21,.031,8),G([.455,.791,.133],[.455,.805,.133],.032,Nt,0,.031,10)}const O=wt-.123,U=rt-.71;for(let V=R;V<$.length;V+=3)$[V+1]+=U,$[V+2]+=O}const pe=new pt;pe.name="watch-"+e+"-"+u+(v?"-"+n:"");const ze=v?h?b?1.109:1.09:g?b?1.144:1.119:p&&b?1.049:1:1;if(ze!==1)for(let R=0;R<$.length;R++)$[R]/=ze;return pe.setAttribute("position",new Qe($,3)),pe.setAttribute("color",new Qe(Z,3)),pe.setAttribute("sailorForm",new w0(B,3)),pe.setAttribute("sailorPiece",new w0(N,4)),pe.setIndex(W),pe.computeVertexNormals(),pe.computeBoundingBox(),pe.computeBoundingSphere(),pe.boundingSphere.radius+=.13+(ze-1),pe}function Iu(e){return e.replace("void main() {",`void main() {
    mat4 watchFrame=instanceMatrix;
    watchFrame[0].w=affineRow.x; watchFrame[1].w=affineRow.y; watchFrame[2].w=affineRow.z;
    #define instanceMatrix watchFrame
  `)}const _u=`
vec2 watchEye(float animal, bool styled, bool arctic) {
  if(styled) {
    if(animal==1.) return arctic ? vec2(.119,.694) : vec2(.13,.702);
    if(animal==2.) return vec2(arctic?.113:.121,.641);
    if(animal==4.) return vec2(arctic?.122:.126,.696);
    if(animal==3.) return arctic ? vec2(.207,.771) : vec2(.187,.766);
    if(animal==0.) return vec2(arctic?.122:.133,.702);
    return vec2(arctic?.123:.133,.706);
  }
  float gap=animal==3.?.242:animal==1.?.123:animal==0.?.127:animal==4.?.096:.117;
  return vec2(gap,animal==3.?.766:animal==2.?.623:.709);
}
`,$u=`
${_u}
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
  if(styled && animal==2.) p*=arctic ? 1.144 : 1.119;
  if(arctic && animal==4.) p*=1.049;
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
`,Am=`
${_u}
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
  bool roundFace=styled && (bird || hare || kitten);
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
      if(styled && bird) {
        if(!arctic) {
          // The lobes of the white breast sweep out towards the gold crest.
          float wing=.752+.044*sin(smoothstep(.0,.139,z)*1.57)-.049*smoothstep(.167,.238,z);
          float edge=.21+.048*(1.-smoothstep(.53,.661,p.y))-.06*smoothstep(.722,.806,p.y);
          float hem=1.-smoothstep(wing-aa,wing+aa,p.y);
          cheek=hem*(1.-smoothstep(edge-aa,edge+aa,z));
          float slash=.763+.031*sin(11.*z-.17)+.046*smoothstep(.19,.325,z);
          float flare=band(p.y-slash,.01+.012*smoothstep(.096,.273,z),aa)*smoothstep(.036,.122,z);
          dye=mix(dye,vec3(1.,.46,.022),flare*smoothstep(.03,.096,p.x));
          float fringe=softDot(vec2(z-.239,p.y-.628+.114*(z-.24)),vec2(.046,.087),aa);
          dye=mix(dye,vec3(1.,.42,.018),fringe*smoothstep(-.06,.12,p.x));
        } else {
          // Soft emperor chick hood with a snow-white mask and chin band.
          float hem=.533+.036*smoothstep(.11,.317,z);
          float hood=smoothstep(hem-aa,hem+aa,p.y);
          dye=mix(dye,vec3(.014,.04,.091),hood);
          float edge=softDot(vec2(p.z,p.y-.672),vec2(.273,.128),aa);
          edge=max(edge,softDot(vec2(z-.107,p.y-.688),vec2(.145,.128),aa));
          dye=mix(dye,vec3(.23,.468,.607),edge*smoothstep(-.03,.08,p.x));
          cheek=softDot(vec2(p.z,p.y-.688),vec2(.259,.104),aa);
          cheek=max(cheek,softDot(vec2(z-.11,p.y-.695),vec2(.136,.114),aa));
          bib=softDot(vec2(p.z,p.y-.322),vec2(.243,.199),aa);
          float cap=softDot(vec2(z-.288,p.y-.619+.037*p.x),vec2(.029,.061),aa);
          dye=mix(dye,vec3(1.,.586,.077),cap*smoothstep(.025,.091,p.x));
          float badge=softDot(vec2(p.z,p.y-.798-.029*smoothstep(.0,.047,z)),vec2(.051,.026),aa);
          dye=mix(dye,vec3(.644,.846,.93),badge*smoothstep(.062,.104,p.x));
        }
      } else if(styled && hare) {
        float soft=softDot(vec2(z-.06,p.y-.548),vec2(.114,.063),aa);
        float slope=.55+.022*cos(z*19.)+.049*smoothstep(.185,.313,z);
        cheek=max(soft,(1.-smoothstep(slope-aa,slope+aa,p.y))*smoothstep(.39,.502,p.y));
        if(!arctic){
          float blaze=.026+.128*(1.-smoothstep(.563,.65,p.y))+.02*smoothstep(.667,.746,p.y);
          cheek=max(cheek,band(p.z-.011*sin((p.y-.577)*26.),blaze,aa));
          float sable=softDot(vec2(z-.183,p.y-.743),vec2(.157,.143),aa);
          dye=mix(dye,vec3(.533,.167,.061),sable*.74*smoothstep(.025,.17,p.x));
          float cloud=softDot(vec2(z-.211,p.y-.531-.39*(z-.211)),vec2(.064,.037),aa);
          cheek=max(cheek,cloud);
        } else {
          float hood=.58+.139*(1.-smoothstep(.0,.123,z))+.051*smoothstep(.154,.283,z);
          float crest=smoothstep(hood-aa,hood+aa,p.y);
          dye=mix(dye,vec3(.276,.514,.673),crest*.76);
          float blaze=.046+.159*(1.-smoothstep(.564,.682,p.y));
          cheek=max(cheek,band(p.z,blaze,aa)*smoothstep(.437,.58,p.y));
        }
      } else if(styled && kitten) {
        float muzzle=softDot(vec2(z-.062,p.y-.614),vec2(.127,.068),aa);
        float hem=.604+.02*cos(z*21.)+.025*smoothstep(.159,.292,z);
        cheek=max(muzzle,(1.-smoothstep(hem-aa,hem+aa,p.y))*smoothstep(.366,.511,p.y));
        if(!arctic) {
          vec3 marmalade=vec3(.93,.227,.034), tar=vec3(.036,.063,.091);
          float brow=.03+.087*(1.-smoothstep(.62,.762,p.y));
          float orange=smoothstep(brow-aa,brow+aa,-p.z-.036*sin((p.y-.673)*18.));
          orange*=smoothstep(.592-aa,.592+aa,p.y+.032*cos(z*15.));
          float black=softDot(vec2(p.z-.217-.49*(p.y-.734),p.y-.814),vec2(.164,.161),aa);
          black=max(black,step(0.,p.z)*smoothstep(.77-aa,.77+aa,p.y)*smoothstep(.12,.21,p.z));
          dye=mix(dye,marmalade,orange);
          dye=mix(dye,tar,black);
          float spots=softDot(vec2(p.z-.288,p.y-.218),vec2(.159,.145),aa);
          dye=mix(dye,marmalade,spots);
          dye=mix(dye,tar,softDot(vec2(p.z+.258,p.y-.312),vec2(.119,.133),aa));
          float mark=softDot(vec2(z-.262,p.y-.713-.189*(z-.22)),vec2(.073,.015),aa);
          mark+=softDot(vec2(z-.275,p.y-.678+.045*(z-.22)),vec2(.062,.013),aa);
          dye=mix(dye,vec3(.413,.078,.019),mark*orange);
        } else {
          vec3 slate=vec3(.035,.076,.15);
          float arrow=abs(z-.028-.03*smoothstep(.71,.825,p.y))+.136*abs(p.y-.853);
          float stripe=(1.-smoothstep(.021-aa,.021+aa,arrow))*smoothstep(.728,.776,p.y);
          float sides=softDot(vec2(z-.119-.51*(p.y-.795),p.y-.839),vec2(.025,.082),aa);
          float arc=softDot(vec2(z-.302,p.y-.711-.32*(z-.26)),vec2(.097,.02),aa);
          arc+=softDot(vec2(z-.328,p.y-.664-.232*(z-.267)),vec2(.115,.017),aa);
          dye=mix(dye,slate,clamp(stripe+sides+arc,0.,1.));
          float pale=softDot(vec2(p.z,p.y-.676),vec2(.04,.052),aa);
          cheek=max(cheek,pale);
          float curl=softDot(vec2(z-.271,p.y-.266-.32*(z-.262)),vec2(.086,.037),aa);
          dye=mix(dye,slate,.67*curl);
        }
      } else if(bird) {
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
      if(roundFace && arctic) dye=mix(dye,vec3(.932,.986,1.),cream);
      else dye=mix(dye,fox&&arctic?vec3(.965,.99,1.):frog&&styled?vec3(1.,.9,.601):wool,cream);
      if(roundFace && p.x>.065 && p.y>.514){
        // Fine seafroth freckles. Leave the irises and catchlights clear.
        if(kitten) {
          for(int k=0;k<3;k++){
            float u=float(k);
            float dotA=softDot(vec2(z-.106-.018*u,p.y-.625+.011*mod(u,2.)-.003*u),vec2(.006-u*.0003),aa);
            dye=mix(dye,arctic?vec3(.061,.134,.201):vec3(.279,.077,.043),.84*dotA);
          }
        } else {
          vec2 anchor=bird?vec2(.178,.635):vec2(.177,.582);
          vec2 mask=vec2(z,p.y)-anchor;
          float blush=softDot(mask,vec2(bird?.041:.052,bird?.021:.025),aa+.003);
          vec3 berry=bird&&!arctic?vec3(.996,.303,.042):vec3(1.,.24,.227);
          dye=mix(dye,berry,(.63+.21*joy)*blush);
          for(int k=0;k<3;k++){
            float u=float(k);
            float spot=softDot(mask-vec2(-.014+.017*u,.002-.006*mod(u,2.)),vec2(.0058-u*.0006),aa);
            dye=mix(dye,wool,.87*spot);
          }
        }
      }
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
      if((role==2. || role==3.) && p.y<(roundFace && hare?.463:.494) && p.y>.19) {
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
        float radius=roundFace ? (bird?.033:hare?.03:.034) : styled ? (frog ? (arctic?.048:.053) : pup?.031:.029)
          : frog?.044:pup?.035:kitten?.022:fox?.024:.029;
        float iris=softDot(lens,vec2(mix(radius,.038,lid),mix(radius*1.08,.0065,lid))*(1.+.23*startled),aa);
        if(!styled && (frog || bird)) dye=mix(dye,wool,softDot(eye,vec2(radius+.012,radius+.015),aa)*(1.-lid));
        if(kitten && styled) {
          vec3 rim=arctic?vec3(.047,.602,.624):vec3(.902,.46,.05);
          float edge=softDot(lens,vec2(.041,.044),aa);
          dye=mix(dye,coffee,softDot(lens,vec2(.044,.046),aa)*(1.-lid));
          dye=mix(dye,rim,edge*(.79-.19*smoothstep(-.02,.027,eye.y))*(1.-lid));
        }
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
          if(roundFace){
            if(hare) line=arctic?vec3(.058,.143,.232):vec3(.304,.072,.029);
            if(kitten) line=arctic?vec3(.869,.939,1.):wool;
            if(bird) line=arctic?vec3(.12,.243,.349):gold;
            float liftNew=bird&&!arctic?.077:hare?.06:.067;
            brow=softDot(vec2(eye.x+.009,eye.y-liftNew-(bend-.17)*eye.x),vec2(bird?.022:.027,.0095),aa);
            if(!bird || arctic) dye=mix(dye,line,brow*detail*(.75+.21*response));
          } else if(styled && pup) {
            vec3 hair=arctic?vec3(.96,.457,.126):p.z<0.?wool:coffee;
            brow=softDot(vec2(eye.x+.004,eye.y-lift-bend*eye.x),vec2(.032,.015),aa);
            dye=mix(dye,hair,brow*detail*.91);
          } else if(!styled || !frog) dye=mix(dye,fox&&arctic?vec3(.033,.088,.155):line,brow*detail*browAlpha);
        }
      }
      if(finish==1.) {
        vec2 cheek=eye-vec2(frog?-.043:.036,frog?-.106:-.061);
        float blush=softDot(cheek,vec2(.044,.021),aa+.007);
        if(!roundFace || kitten) dye=mix(dye,vec3(1.,.266,.213),blush*(.28+.26*joy+.19*relief+.31*frown));
        if(detail>0. && (!styled && (pup || hare))) {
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
          if(roundFace){
            smileY=hare?.544:.601;
            span=hare?.045:.06;
          } else if(styled) {
            smileY=frog?.612:fox?.607:.599;
            span=frog?(arctic?.077:.107):fox?.061:.057;
          }
          float curve=.007+.015*joy+.01*relief-.03*frown-.024*worry-.009*fatigue-.007*attention;
          float arc=smileY+curve*(frog?1.55:1.)*pow(min(1.,z/span),2.);
          if(styled && frog) arc+=.012*smoothstep(.038,span,z)+.003*sin(25.*p.z);
          if(styled && (fox || pup)) arc+=.008*(1.-smoothstep(.0,.025,z))+.007*smoothstep(.025,span,z);
          if(roundFace) {
            float u=min(1.,z/span);
            arc=smileY+.012*pow(abs(u*2.-1.),1.65)+curve*u*u;
          }
          else if(kitten || hare) arc+=.007*(1.-smoothstep(0.,.026,z));
          float smile=band(p.y-arc,frog?.007:.005,aa)*(1.-smoothstep(span-aa,span+aa,z));
          float nose=!frog && !(styled && pup) ? band(p.z,.0035,aa)*band(p.y-smileY-.021,.019,aa) : 0.;
          float mouth=softDot(vec2(p.z,p.y-smileY),vec2(.041,.003+.028*joy),aa);
          mouth*=1.-smoothstep(arc-aa,arc+aa,p.y);
          float gasp=softDot(vec2(p.z,p.y-smileY+.004),vec2(.02,.025),aa);
          if(styled && pup && !arctic) {
            float pant=softDot(vec2(p.z,p.y-.592),vec2(.036,.024),aa)*(1.-smoothstep(arc-aa,arc+aa,p.y));
            mouth=max(mouth,pant);
          }
          if(roundFace) {
            float open=(hare && !arctic?.011:0.)+.021*joy;
            mouth=softDot(vec2(p.z,p.y-smileY+.001),vec2(hare?.027:.034,open+.001),aa)*(1.-smoothstep(arc-aa,arc+aa,p.y))*smoothstep(.0,.007,open);
            nose=band(p.z,.0033,aa)*band(p.y-smileY-.022,.011,aa);
          }
          float lips=mix(max(nose,max(smile,mouth)),gasp,startled);
          dye=mix(dye,coffee,lips*detail);
          float tongue=softDot(vec2(p.z,p.y-smileY+.025),styled?vec2(.029,.016):vec2(.032,.013),aa);
          if(roundFace)tongue=softDot(vec2(p.z,p.y-smileY+.015),vec2(.021,.01),aa);
          dye=mix(dye,vec3(1.,.18,.19),tongue*mouth*detail);
        }
      }
    }
  } else if(styled && bird && finish==0. && p.y<.138) {
    float depth=smoothstep(.0,.065,p.y);
    dye=mix(dye*.63,dye,depth);
    float edge=1.-smoothstep(.095,.18,p.x);
    dye=mix(dye,arctic?vec3(1.,.391,.127):vec3(1.,.53,.032),.68*(1.-edge));
    float glow=softDot(vec2(p.x-.094,abs(p.z)-.14),vec2(.073,.054),.014);
    dye=mix(dye,vec3(1.,.8,.33),.35*glow*smoothstep(.034,.054,p.y));
  } else if(finish==10. && styled && hare) {
    if(arctic) {
      float tip=1.003+(p.z<0.?.033:0.)+.046*sin(20.*z)+.13*(p.x+.043);
      float ink=smoothstep(tip-aa,tip+aa,p.y);
      if(dye.b>dye.r) {
        dye=mix(dye,vec3(.037,.097,.187),ink);
        dye=mix(dye,vec3(.42,.775,.845),band(p.y-tip-.024,.008,aa));
      }
    }
  } else if(finish==10. && styled && fox) {
    float cap=smoothstep(.972-aa,.972+aa,p.y-.40*(z-.26));
    if(p.x<-.022 || p.y>1.0 || z>.325)
      dye=mix(dye,arctic?vec3(.034,.088,.155):vec3(.062,.021,.026),cap);
  } else if(finish==2. && bird && styled) {
    float seam=.622+(.013+.009*joy-.018*frown)*smoothstep(.0,.069,z);
    dye=mix(dye,arctic?vec3(.692,.062,.035):vec3(.91,.172,.014),1.-smoothstep(seam-aa,seam+aa,p.y));
    dye=mix(dye,vec3(.113,.024,.018),band(p.y-seam,.004+.007*joy+.014*startled,aa));
    float nose=softDot(vec2(z-.022,p.y-.657),vec2(.005,.0035),aa);
    dye=mix(dye,vec3(.319,.092,.021),nose*smoothstep(.277,.299,p.x));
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
    if(styled && kitten) {
      float t=p.y+.018*sin(17.*z);
      vec3 dark=arctic?vec3(.044,.093,.167):vec3(.051,.069,.087);
      if(arctic){
        for(int k=0;k<3;k++) {
          float at=.27+.104*float(k);
          dye=mix(dye,dark,band(t-at,.022,aa));
        }
        dye=mix(dye,dark,smoothstep(.593-aa,.593+aa,t));
        dye=mix(dye,vec3(.887,.971,.995),smoothstep(.718-aa,.718+aa,t+.055*(1.-smoothstep(.392,.49,z))));
      } else {
        dye=mix(dye,dark,band(t-.334,.033,aa));
        dye=mix(dye,wool,band(t-.464,.037,aa));
        dye=mix(dye,dark,smoothstep(.55-aa,.55+aa,t));
        dye=mix(dye,wool,smoothstep(.704-aa,.704+aa,t+.067*(1.-smoothstep(.368,.444,z))));
      }
    } else if(styled && fox) {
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
`,W0=new WeakMap;function Pm(e){const t=W0.get(e);if(!t)throw new TypeError("Expected a sailor material");if(t.depth)return t.depth;const a=new Vi({depthPacking:zd});return a.customProgramCacheKey=()=>"watch-shadow-v5",a.onBeforeCompile=s=>{s.uniforms.affineRow={value:new Float32Array(3)},s.uniforms.watchClock=t.clock,s.vertexShader=$u+Iu(s.vertexShader).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 sailorNormal=normal;
      sailorPose(transformed,sailorNormal);`)},t.depth=a,a}function Cm(e){const t=new Sd({vertexColors:!0}),a=cm();return W0.set(t,{clock:e}),t.addEventListener("dispose",()=>{const s=W0.get(t);a.dispose(),s.depth?.dispose(),s.depth=void 0}),t.name="deck-watch",t.customProgramCacheKey=()=>"deck-watch-v7",t.onBeforeCompile=s=>{s.uniforms.affineRow={value:new Float32Array(3)},s.uniforms.watchClock=e,s.uniforms.brushPrint={value:a},s.vertexShader=$u+um+Iu(s.vertexShader).replace("#include <color_vertex>",`#include <color_vertex>
        if(sailorForm.z>0. && sailorForm.z<3.) vColor.rgb=sailorFur(vColor.rgb);`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 sailorPoint=position;
        sailorPose(sailorPoint,objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=sailorPoint;`),s.fragmentShader=Am+ec+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 sailorGlint;
        sailorDye(diffuseColor.rgb,sailorGlint);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        vec3 facet=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        float cut=abs(sailorPaint.x-12.)<.5 ? .08 : .41;
        if(dot(facet,facet)>1.e-28) normal=normalize(mix(normal,normalize(facet),cut));`).replace("#include <opaque_fragment>",`
        ${hm}
        #include <opaque_fragment>`)},t}function Dm(e,t,a,s,o,n){return o||n>=40?"storm":e==="arctic"||e==="antarctic"||s==="snow"?"cold":s==="rain"?"rain":t==="day"&&a==="summer"?"heat":"fair"}const ff=[0,0,1,1,2,2],uf=["classic","harbor","arctic"];function Fm(e,t,a){const s=vt(it("watch",e,t)),o=it("watch-variant",e,t),n=ff.map((r,i)=>i);return Array.from({length:a},(r,i)=>{if(i%n.length===0)for(let f=n.length-1;f>0;f--){const u=Math.floor(s()*(f+1));[n[f],n[u]]=[n[u],n[f]]}const c=n[i%n.length],l=uf[(o+ff[c]+Math.floor(i/n.length))%uf.length];return{species:c,variant:l,dye:Math.fround(s()),temperament:s(),offset:Math.fround(s()*6.28),pace:.78+.39*s(),delay:.06+.48*s()}})}function Tm(){return{mood:ht.neutral,strength:0,brace:0,lean:0,nod:0,gaze:0,gesture:0,yaw:0,work:0,glyph:0,cue:0,cueAt:-1/0}}const Po=ke.smoothstep;function Rm(e,t){const a=t.offset,s=e*t.pace;return s+a*2.5+.72*Math.sin(s*.53+a)+.94*Math.sin(s*.24+2.8*a)}function B0(e,t,a,s={wind:0,gust:0,heel:0,sea:0}){return s.wind=Math.min(1,t.wind/55),s.gust=.66+.21*Math.sin(.94*a),s.heel=Po(Math.abs(e.heel),.024,.17),s.sea=.18*Po(t.seaState,3,8),s}function Lm(e,t,a,s,o,n,r,i=B0(s,o,n)){const{temperament:c,offset:l,delay:f}=a,u=n*a.pace,h=Po(Math.sin(u*.95+l)+.48*Math.sin(.494*u-l),-.32,.84),m=Po(Math.cos(u*.59-l)+.4*Math.sin(u*.86+l),.35,1.2),g=o.weather==="storm",M=g||o.weather==="rain",p=t.duty==="sight"||t.duty==="bridge",w=t.duty==="boat"||t.duty==="care",v=t.duty==="flight",x=i.wind*(i.gust+.13*Math.cos(2.23*n+l)),b=i.heel;e.brace=Math.min(1,x*.79+b*.75+s.surge*.83+i.sea),e.lean=ke.clamp(Math.sin(s.windAngle-t.yaw)*x-4*s.heel,-1,1),e.work=t.role==="signal"?t.task:t.task*(.23+.77*h),e.nod=.14*h,e.gaze=p?.22*m:t.duty==="plant"?-.57*h:0,e.gesture=m*(t.role==="captain"?.18:.46),e.yaw=t.route?0:(.15+.27*Number(p))*(h-.58*m-.35),e.mood=h>.62?ht.focus:ht.neutral,e.strength=.66;let y=0;t.tool==="clipboard"&&(e.gaze=-.73*h,e.nod=.49*h,e.gesture=h),(t.tool==="rope"||t.tool==="supplies"||t.role==="deckhand")&&(e.gaze=-.36*(1-r),e.gesture=.7*(1-r),e.nod=.39*m*(1-r)),M?(e.mood=c<.22?ht.worried:c<.54||g?ht.grumpy:ht.focus,e.strength=g?.92:.64,e.gaze-=x*.29):o.weather==="cold"&&h<.21&&c<.52?e.mood=ht.tired:o.weather==="heat"&&c>.68&&m>.62&&(e.mood=ht.tired,e.nod=.34,e.gesture=.84);const d=n-s.selectedAt;if(s.highlighted&&d<3.6&&!o.reduced){const k=Po(d,.49,.92)*(1-Po(d,1.96,3.55));e.gesture=k,e.nod=k*(.65+.35*Math.sin(8*d)),d>.55&&d<2.99&&(e.mood=g?c>.5?ht.angry:ht.grumpy:M?ht.worried:c<.33&&d<1.54?ht.surprise:c>.82&&t.role!=="captain"?o.weather==="heat"?ht.tired:ht.grumpy:c>.57&&t.role!=="captain"?ht.relieved:ht.joy,e.strength=.97,y=1)}if(o.result!==null&&(e.mood=o.result?c<.51?ht.relieved:ht.joy:c<.38?ht.tired:ht.worried,e.strength=.94,e.gesture=o.result?.91:.08,e.gaze=o.result?.49:-.52,y=2),s.launch>0&&s.launch<16&&w){const k=Po(s.launch,0,.79)*(1-Po(s.launch,15.57,16)),P=s.launch<3.15||s.launch>12.95;e.yaw=s.turn*k,e.nod=.16*h,e.gaze=(s.aboard?.41:-.43)*k,e.work=(P?.97:.29)*k,e.gesture=P?.93:.38,e.mood=s.launch<1.46?ht.surprise:s.launch>14.1?ht.relieved:ht.focus,e.strength=.89,P&&(y=s.launch<3.15?3:4)}if(s.aircraft>.001&&(v||p)){const k=s.aircraft*(v?1:.69);e.yaw=s.bearing*k,e.gaze=s.aloft?.83*k:-.19*k,e.work=t.task+(1-t.task)*k,e.gesture=k,e.mood=v?ht.focus:ht.surprise,e.strength=.95,p&&(y=5)}else s.relief>0&&v&&!g&&(e.mood=ht.relieved,e.gesture=s.relief,e.gaze=.6*s.relief,e.strength=s.relief,y=6);const z=n-s.whistleAt-f;if(z>=0&&z<3.12&&(p||t.role==="signal"||s.warning)){const k=Po(z,0,.35)*(1-Po(z,2,3.1));e.gesture=k,e.nod=k,e.gaze=.37*k,e.yaw+=.57*k*(t.z>0?1:-1),e.mood=s.warning?ht.surprise:ht.focus,e.strength=.96,y=7}(s.surge>.18||g&&(s.flash>.76+f*.3||b>.81))&&(e.mood=s.surge>.56?ht.surprise:c<.31?ht.angry:c>.63?ht.worried:ht.grumpy,e.strength=1,e.nod=.62*b,e.gaze=Math.max(s.flash,s.surge)*.74,e.gesture=1,e.work*=.34,y=8),y!==e.cue&&(e.cue=y,y&&(n-e.cueAt>1.75||y===1||y===8)&&(e.cueAt=n));const S=n-e.cueAt-(y===1?.06:f);e.glyph=y&&e.mood!==ht.focus&&!o.reduced?Po(S,0,.18)*(1-Po(S,.83,1.27)):0}function Wu(e){switch(e){case"fleet-aviation-ship":case"short-deck-aviation-ship":case"uncrewed-aviation-ship":return[-1.42,.301,-.205];case"expeditionary-aviation-dock":return[-.71,.247,0];case"undersea-systems-tender":case"autonomous-mine-support-ship":return[-1.4,.23,0];case"stealth-littoral-corvette":return[-.93,.075,0];case"area-defense-destroyer":case"multirole-frigate":return[-.93,.123,0];default:return}}const a0=1.45,s0=3.3,Em=4,jm=7.25;function Im(e){const t=new Map,a={},s={},o=new Map;for(const i of e){if(i.domain==="subsurface")continue;const c=o.get(i.type)??[];c.push(i),o.set(i.type,c),(i.domain==="air"?s:a)[i.type]=c.length}if(!Object.keys(s).length||!Object.keys(a).length)return t;for(const i of o.values())i.sort((c,l)=>c.ordinal-l.ordinal);const{assignmentsByAircraft:n}=Od(su,S0,a,s),r=new Map;for(const i of S0){const c=o.get(i.id);if(!c)continue;const l=i.kind==="rotary"||i.kind==="uncrewed-vertical",f=l?.228:/surveillance|patrol|relay|refueling|support/.test(i.id)?.157:.1,u=l?.236:.224,h=u*f*(i.id.includes("uncrewed")?.78:1),{relativeSpeed:m}=Vs(i.id);let g=0;for(const[M,p]of Object.entries(n[i.id])){const w=o.get(M),v=Wu(M);if(!v){g+=p;continue}let x=r.get(M)??0;for(let b=0;b<p;b++,x++){const y=w[x%w.length],d=c[g++],z=Math.floor(x/w.length)*Em,S=y.heading,k=y.position[0]+Math.cos(S)*3.7*y.visualScale,P=y.position[2]-Math.sin(S)*3.7*y.visualScale;t.set(d.key,{aircraftKey:d.key,hostKey:y.key,vertical:l,deck:v,start:z,duration:jm,clearance:h,deckScale:u,course:S,waypointX:k,waypointZ:P,relativeSpeed:m})}r.set(M,x)}}return t}const Ca=new te,Xa=new te,n0=new te,pn=new Yi,i0=new va,bi=e=>Math.atan2(Math.sin(e),Math.cos(e)),Fs=(e,t,a)=>e+(t-e)*a;function _m(e,t,a,s,o,n=1,r){const i=s-e.start;if(i<0)return null;if(i>=e.duration)return a;t.matrixWorldAutoUpdate&&t.updateWorldMatrix(!0,!1),t.matrixWorld.decompose(Ca,i0,n0),pn.setFromQuaternion(i0,"YZX");const[c,l,f]=e.deck,u=e.deckScale*n0.x,h=s0-a0,m=Math.min(1,Math.max(0,(i-a0)/h)),g=e.vertical?0:1.72-c,M=e.vertical?m:Math.max(0,(m-.76)/.24),p=e.vertical?1.04:.136,w=pn.z+(e.vertical?0:.15*M*M*(3-2*M));Ca.set(c+g*m*m,l+e.clearance+p*M*M,f).applyMatrix4(t.matrixWorld),Xa.set(2*g*m/h,2*p*M/(h*(e.vertical?1:.24)),0).multiply(n0).applyQuaternion(i0);const v=e.duration-s0,x=Math.max(0,i-s0)/v,b=1-x,y=x*x*x*(10+x*(-15+6*x)),d=n*30*x*x*b*b/v,z=x*b*b*b*(1+3*x)*v,S=n*b*b*(1+2*x-15*x*x),k=64*x*x*x*b*b*b,P=n*192*x*x*b*b*(1-2*x)/v,[A,D,C]=a.position;let L=pn.y,F=0;if(x>0)if(e.vertical||a.advance!==void 0)L+=y*bi(a.heading-L);else{const X=Ta*b*v/n,ee=Math.cos(X),ae=Math.sin(X),ne=a.heading-X,G=A*ee-C*ae-e.waypointX-1.2*Math.cos(ne),ce=C*ee+A*ae-e.waypointZ+1.2*Math.sin(ne),E=Math.atan2(-ce,G),q=ke.smoothstep(x,0,.54),K=ke.smoothstep(x,.42,.98),le=bi(E-e.course);L=e.course+(1-q)*bi(L-e.course)+q*le+K*(bi(ne-E)+X),F=-1.6*Math.sin(le)}const T=F*Math.sin(e.course),j=F*Math.cos(e.course),I=Xa.x*S+(A-Ca.x)*d+T*P+y*a.velocity[0],B=Xa.y*S+(D-Ca.y)*d+y*a.velocity[1],$=Xa.z*S+(C-Ca.z)*d+j*P+y*a.velocity[2],Z=(a.advance??0)*y,N=r??qi(),{position:W,velocity:Q}=N;return W[0]=Fs(Ca.x,A,y)+z*Xa.x+k*T,W[1]=Fs(Ca.y,D,y)+z*Xa.y,W[2]=Fs(Ca.z,C,y)+z*Xa.z+k*j,Q[0]=I+(o?.velocity[0]??0)*(1-y),Q[1]=B+(o?.velocity[1]??0)*(1-y),Q[2]=$+(o?.velocity[2]??0)*(1-y),N.speed=Math.hypot(Q[0],Q[1],Q[2]),N.heading=L,N.advance=Z,N.pitch=Fs(w,a.pitch,y)+(e.vertical?-.08:.14)*k,N.bank=Fs(pn.x,a.bank,y)+(e.vertical?0:.25)*k*Math.sin(pn.y-L),N.visualScale=Fs(u,a.visualScale,y),N.moving=i>a0,N.motionStrength=Math.min(1,N.speed/e.relativeSpeed),N}function $m(e,t){const a=new $a(1,1),s=new wo(new Float32Array(t*2),2).setUsage(nt);a.setAttribute("reaction",s);const o=new yt({depthWrite:!1,transparent:!0,toneMapped:!1,vertexShader:`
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
    `}),n=new Xt(a,o,t);n.name="watch-reactions",n.userData.dreamEmissionExcluded=!0,n.frustumCulled=!1,n.renderOrder=9,n.instanceMatrix.setUsage(nt),n.count=0,n.visible=!1,e.add(n);const r=new Mt,i=new te,c={start:0,count:0},l={start:0,count:0};return{begin(){n.count=0},add(f,u,h,m,g){const M=n.count++;i.copy(f).addScaledVector(u,h*(.683+.037*g)),r.elements[0]=h*.322,n.setMatrixAt(M,r.setPosition(i)),s.setXY(M,m,g)},end(){n.visible=n.count>0,n.visible&&(n.instanceMatrix.clearUpdateRanges(),s.clearUpdateRanges(),c.count=n.count*16,l.count=n.count*2,n.instanceMatrix.updateRanges.push(c),s.updateRanges.push(l),n.instanceMatrix.needsUpdate=s.needsUpdate=!0)}}}const nc={captain:"Captain",lookout:"Lookout",signal:"Flight director",engineer:"Engineer",deckhand:"Deckhand",medic:"Medic"},Wm={captain:"bridge",lookout:"sight",signal:"flight",engineer:"plant",deckhand:"stores",medic:"care"},Bm={bridge:"Bridge",sight:"Lookouts",flight:"Flight deck",boat:"Boat handling",stores:"Stores and lines",plant:"Engineering",care:"Medical"};function Bu(e){const t=e==="fleet-aviation-ship",a=t||e==="short-deck-aviation-ship"||e==="uncrewed-aviation-ship",s=e==="expeditionary-aviation-dock",o=e==="undersea-systems-tender"||e==="autonomous-mine-support-ship",n=e==="stealth-littoral-corvette";return{full:t,flat:a,dock:s,support:o,low:n,modelLength:a||s?3.75:o?2.5:2.86,lengthMetres:t?310:a?252:s?226:o?121:n?115:e==="area-defense-destroyer"?167:148}}function Nu(e){const{full:t,flat:a,dock:s,support:o,low:n,modelLength:r,lengthMetres:i}=Bu(e);function c(w,v,x,b,y,d,z=0,S=1){const k=r*y/i;return{role:w,x:v,y:x,z:b,height:k,yaw:d,route:z,task:S,id:w,title:nc[w],duty:Wm[w]}}const l=a?t?.19:-.15:s?.71:o?.4:n?.18:.035,f=a?.296:s?.239:o?.14:n?.067:.115,u=s?f+.185:f,h=c("captain",l+.105,u+.3153,a?.457:s?.174:.142,1.79,-.94),m=a?[h,c("lookout",1.66,.2963,.107,1.77,-.49),c("signal",-1.132,.2963,.112,1.68,-.98,0,.38),c("engineer",1.073,.3033,.288,1.66,-1.13),c("deckhand",.683,.2963,.419,1.59,-.2,.743),c("medic",-1.917,.2963,.187,1.68,-.93,0,.6)]:s?[h,c("lookout",1.472,f+3e-4,.032,1.7,-.51),c("medic",1.09,u+3e-4,.259,1.7,-.97),c("signal",-.427,f+3e-4,.325,1.66,-.93,0,.38),c("engineer",-1.284,f+3e-4,.204,1.63,-1.1),c("deckhand",.002,u+3e-4,.292,1.59,-.2,.369)]:o?[h,c("lookout",.918,f+3e-4,.024,1.7,-.54),c("signal",-.75,f+3e-4,.354,1.66,-.97,0,.38),c("engineer",-.241,f+.0043,.299,1.63,-1.05),c("deckhand",.014,f+3e-4,.271,1.56,-.2,.64)]:[h,c("lookout",1.025,f+.0483,.03,1.72,-.52),c("engineer",.635,f+.0803,.046,1.59,-1.04),c("signal",-.666,f+.0073,.219,1.68,-1.18,0,.38),c("deckhand",-.432,f+3e-4,.275,1.56,-.3,.765)];function g(w,v,x,b,y,d,z,S,k,P=0){const A=c(x,y,d+3e-4,z,x==="lookout"?1.72:x==="deckhand"?1.61:1.66,S,P,x==="signal"?.28:.85);m.push({...A,id:w,title:v,duty:b,tool:k})}const M=u+.315,p=a?.36:0;g("log","Log keeper","engineer","bridge",l+.153,M,p-.104,-1.06,"clipboard"),g("wing","Bridge lookout","lookout","sight",l+.012,M,p-(a?.108:s?.19:.146),1.28),a?(g("aft","Stern lookout","lookout","sight",-1.816,f,.14,-2.08),g("relay","Signal relay","signal","flight",-1.59,f,.152,-.75,"flags"),g("tug","Tractor mechanic","engineer","flight",-1.417,f+.007,.406,-2.87),g("tug-lamp","Lift inspector","engineer","flight",-1.07,f+.007,.343,-1.19,"lantern"),g("tally","Freight tally","engineer","stores",-.796,f,.197,-.99,"clipboard"),g("stow","Storekeeper","deckhand","stores",-.942,f,.276,-.64,"supplies",.087),g("stern-line","Stern lines","deckhand","boat",-1.818,f,.316,-.57,"rope",.242),g("davit","Davit watch","signal","boat",-.848,f,.504,-1.6,"flags"),g("rescue","Rescue party","medic","boat",-.777,f,.494,-1.52),g("line","Boat lines","deckhand","boat",-.947,f,.438,-1.73,"rope"),g("runner","Flight supplies","deckhand","flight",-.972,f,.128,-.55,"supplies",.452),g("hatch","Hatch inspection","engineer","plant",-.394,f,.157,-.72,"lantern"),g("assist","Assistant director","signal","flight",.62,f,.114,-.95),g("forward","Forward lines","deckhand","stores",.444,f,.16,-.69,"rope",.312),g("lift","Forward lift","engineer","plant",1.256,f+.007,.214,-1.06,"lantern"),g("bow-stores","Forward stores","deckhand","stores",.867,f,.089,-.52,"supplies",.45),g("relief","First aid","medic","care",1.555,f,.209,-.72),g("landing","Forward signal","signal","flight",1.718,f,.166,-1.22,"flags"),g("checks","Lift records","engineer","flight",1.015,f+.007,.327,-1.05,"clipboard"),g("bay","Hangar runner","deckhand","stores",-.664,f,.097,-.63,void 0,.255)):s?(g("aft","Stern lookout","lookout","sight",-1.598,f,.173,-2.39),g("relay","Signal relay","signal","flight",-1.123,f,-.155,1.12,"flags"),g("tug","Gantry crew","engineer","plant",-1.261,f,-.212,1.07),g("tug-lamp","Sling inspection","engineer","plant",-1.26,f,.114,-.73,"lantern"),g("tally","Freight tally","engineer","stores",-.399,f+.007,-.227,1.36,"clipboard"),g("stow","Storekeeper","deckhand","stores",-.395,f+.007,.157,-.81,"supplies"),g("davit","Davit watch","signal","boat",-.923,f,.359,-1.52,"flags"),g("rescue","Rescue party","medic","boat",-.816,f,.349,-1.63),g("line","Boat lines","deckhand","boat",-.96,f,.319,-.96,"rope",.271),g("runner","Stores runner","deckhand","stores",.022,u,-.284,.71,"supplies",.325),g("assist","Forward survey","engineer","bridge",1.165,u,.065,-.43,"clipboard"),g("hatch","Hatch inspection","engineer","plant",1.152,u,-.128,.72,"lantern"),g("forward","Forward lines","deckhand","stores",1.441,f,-.105,.82,"rope",.129),g("landing","Forward signal","signal","flight",1.476,f,.177,-1.24,"flags"),g("port","Port lookout","lookout","sight",1.031,u,-.248,.9)):o?(g("tally","Cargo survey","engineer","stores",-.42,f+.004,-.288,.97,"clipboard"),g("stow","Storekeeper","deckhand","stores",-.16,f,-.211,.34,"supplies",.308),g("line","Boat lines","deckhand","boat",-.582,f,.354,-1.42,"rope",.132),g("davit","Davit watch","signal","boat",-.383,f,.355,-1.07,"flags"),g("relay","Signal relay","signal","flight",-.74,f,-.349,1.65,"flags"),g("hatch","Hatch inspection","engineer","plant",.64,f,-.295,1.14,"lantern"),g("relief","First aid","medic","care",.547,f,-.289,1.31),g("runner","Cargo runner","deckhand","stores",.148,f,-.274,1.09,void 0,.299),g("tug","Crane mechanic","engineer","plant",-.773,f+.004,.302,-.62),g("aft","Stern lookout","lookout","sight",-.814,f,-.344,2.48),g("forward","Forward lines","deckhand","stores",.846,f,.115,-.54,"rope",.12)):(g("davit","Davit watch","signal","boat",-.555,f,.276,-1.24,"flags"),g("line","Boat lines","deckhand","boat",-.474,f,.279,-1.64,"rope"),g("hatch","Hatch inspection","engineer","plant",.89,f+.08,-.031,-2.86,"lantern"),g("tally","Stores audit","engineer","stores",.562,f+.048,.176,-1.33,"clipboard"),g("runner","Port runner","deckhand","stores",-.497,f,-.273,1.16,"supplies",.758),g("relay","Signal relay","signal","flight",-.676,f+.007,-.218,1.08,"flags"),g("relief","First aid","medic","care",.525,f+.048,-.195,.98),g("forward","Forward lines","deckhand","stores",.595,f+.048,-.169,1.13,"rope",.195),g("aft","Aft lookout","lookout","sight",-.581,f,-.211,2.23),g("pump","Pump engineer","engineer","plant",.465,f+.048,.189,-.91),g("bosun","Deck survey","engineer","boat",-.624,f,.282,-1.28,"clipboard"));for(const w of m)w.id==="log"&&(w.view=a?.46:s?.99:1.28),w.id==="lookout"&&(w.view=s?.58:o?.78:1.12),w.id==="hatch"&&(w.view=a?1.1:s||o?void 0:-1.49),w.id==="tally"&&a&&(w.view=1.35),w.id==="stow"&&(w.view=s?-.01:a?.45:void 0),w.id==="forward"&&a&&(w.view=.88);return m}function Nm(e){if(e.kind!=="rescue"&&e.kind!=="landing")return[];const{modelLength:t,lengthMetres:a}=Bu(e.unit.type),s=t/(a*e.length);function o(n,r,i,c,l,f,u=1){return{role:n,x:r,y:i,z:c,height:l*s,yaw:f,route:0,task:u,id:n,title:nc[n],duty:"boat"}}return e.kind==="rescue"?[o("lookout",.302,.1428,.019,1.7,-.81),o("medic",-.304,.1193,.023,1.68,-1.42,.64)]:[o("deckhand",.32,.1563,.035,1.59,-.97),o("engineer",-.085,.1563,.069,1.63,-1.34)]}function Om(e,t,a){if(a.x=e.x,a.yaw=e.yaw,a.stride=0,!e.route)return a;const s=e.route/(e.height*2.35)+1.4,o=t%(s*2),n=o>=s,r=o-(n?s:0),i=Math.min(1,r/(s-1.4)),c=i*i*(3-2*i);return a.x+=e.route*(n?1-c:c),a.yaw=-Math.PI*(n?1:0)+(n?1:-1)*Math.PI*ke.smoothstep(r,s-1.28,s-.17),a.stride=4*i*(1-i),a}class qm extends wo{constructor(t,a,s){super(t.array.subarray(a,a+s*12),12),this.data=t,this.offset=a}data;offset;isInterleavedBufferAttribute=!0}function Ou(e,t,a,s){for(let o=0;o<4;o++)e[t++]=a[s++],e[t++]=a[s++],e[t++]=a[s++],e[t++]=o===3?1:0}class Um extends Xt{getMatrixAt(t,a){Ou(a.elements,0,this.instanceMatrix.array,t*12)}setMatrixAt(t,a){const s=this.instanceMatrix.array;for(let o=0;o<4;o++)for(let n=0;n<3;n++)s[t*12+o*3+n]=a.elements[o*4+n]}}function hf(e){const t=o=>new Hf(new Float32Array(e*o),o,1).setUsage(nt),a=t(12),s=t(12);return{matrices:a,cues:s}}function Vm(e,t,a,s,o){const{role:n,count:r,small:i,species:c,variant:l,tool:f,base:u}=t,h=zm(n,i,c,a,f,l),{matrices:m,cues:g}=o;h.setAttribute("crewMotion",new as(g,4,u*12)),h.setAttribute("crewEmotion",new as(g,4,u*12+4)),h.setAttribute("crewAction",new as(g,4,u*12+8));const M=new Um(h,s,0);return M.instanceMatrix=new qm(m,u*12,r),M.name="watch-"+n+(i?"-distant":""),M.userData.species=c,M.userData.variant=l,M.userData.dreamEmissionExcluded=!0,M.instanceMatrix.setUsage(nt),M.count=0,M.visible=!1,M.frustumCulled=!1,M.receiveShadow=!0,M.castShadow=!i,i||(M.customDepthMaterial=Pm(s)),e.add(M),{mesh:M,pool:o,base:u,matrixRange:{start:u*12,count:0},cueRange:{start:u*12,count:0}}}function df(e,t){const{matrices:a,cues:s}=e,o=a.updateRanges,n=s.updateRanges;o.length=n.length=0;let r=-1/0;for(let i=0;i<t.length;i++){const c=t[i],l=c.stream;if(!l)continue;const f=l.mesh.count;if(l.mesh.visible=f>0,!f)continue;const u=c.base-r;r=c.base+f,u<=2?(o[o.length-1].count+=(u+f)*12,n[n.length-1].count+=(u+f)*12):(l.matrixRange.count=f*12,l.cueRange.count=f*12,o.push(l.matrixRange),n.push(l.cueRange))}o.length&&(o.length===1&&o[0].count===a.array.length&&(o.length=n.length=0),a.needsUpdate=s.needsUpdate=!0)}function Ym(e,t,a){e.clearUpdateRanges(),t<e.count&&(a.count=t*e.itemSize,e.updateRanges.push(a)),e.needsUpdate=!0}const Gm={seed:0,weather:"fair",wind:0,windHeading:0,seaState:1,result:null,reduced:!1},pf=e=>Math.atan2(Math.sin(e),Math.cos(e));function Hm(e,t,a,s=Gm){const o={value:0},n=new Map(a?.subjects.map(E=>[E.unit.key,E])),r=new Map,i=t.flatMap(E=>{const q=E.userData.formationUnit;if(q.domain!=="surface")return[];let K=r.get(q.type);K||r.set(q.type,K=Nu(q.type));const le=n.get(q.key),re={ship:E,unit:q,stations:K,boat:le,launch:null,lastFlight:-1/0,departedAt:-1/0,inView:!1};if(!le)return[re];const ue=Nm(le);return ue.length?[re,{...re,launch:le,stations:ue}]:[re]}),c=new Map;function l(E,{species:q,variant:K},le){const re=le&&E.tool!=="flags"?void 0:E.tool,ue=E.role+":"+q+":"+K+":"+re+":"+le;let Se=c.get(ue);return Se||c.set(ue,Se={role:E.role,species:q,variant:K,tool:re,small:le,count:0,base:0}),Se.count++,Se}const f=[],u=new Map;let h=0;const m=i.map(E=>{const{unit:q,launch:K,stations:le}=E;K||(h+=le.length);const re=K?.id??q.key+"/watch",ue=Fm(s.seed,re,le.length),Se=Wu(q.type),Ce=le.map((fe,xe)=>{const{role:oe,title:he}=fe,ge=ue[xe],De=re+"/"+fe.id,_e={id:De,unit:q,role:oe,title:he,aboard:!!K,point:new te,height:0,yaw:0,distance:0,visible:!1},qe=Se?pf(Math.atan2(fe.z-Se[2],Se[0]-fe.x)-fe.yaw):0,We=K?1.45+fe.yaw:fe.view??(oe==="captain"?.43:fe.route?void 0:1.52+fe.yaw),rt={frame:E,station:fe,subject:_e,bearing:qe,view:We,animal:ge,response:Tm(),near:l(fe,ge,!1),far:l(fe,ge,!0)};return f.push(_e),u.set(De,rt),rt});return{frame:E,seats:Ce}}),g=[],M=[];let p=0,w=0;for(const E of c.values())E.small?(E.base=w,w+=E.count,M.push(E)):(E.base=p,p+=E.count,g.push(E));const v=[];let x,b,y;function d(E){y??=Cm(o);const q=E.small?x??=hf(w):b??=hf(p),K=Vm(e,E,s.weather,y,q);return v.push(K),E.stream=K,K}const z=f.length&&!s.reduced?$m(e,f.length):null,S={aircraft:0,launch:0,flash:0,selectedAt:-1/0,whistleAt:-1/0,warning:!1,turn:0,bearing:0,heel:0,surge:0,aloft:!1,windAngle:0,relief:0,aboard:!1,highlighted:!1},k=B0(S,s,0);let P=null;const A=f.length?C(f.length):null,D={start:0,count:0};function C(E){const q=new At({color:1450288,transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});q.onBeforeCompile=re=>{re.vertexShader=`varying vec2 contact;
`+re.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
contact=2.*uv-1.;`),re.fragmentShader=`varying vec2 contact;
`+re.fragmentShader.replace("#include <opaque_fragment>",`float heel=length(vec2(contact.x-.075,abs(contact.y)-.29)); diffuseColor.a*=.54*(1.-smoothstep(.03,.98,dot(contact,contact)))+.46*(1.-smoothstep(.11,.34,heel));
#include <opaque_fragment>`)};const K=new $a(.93,1.02).rotateX(-Math.PI/2),le=new Xt(K,q,E);return le.name="watch-footprints",le.userData.dreamEmissionExcluded=!0,le.frustumCulled=!1,le.instanceMatrix.setUsage(nt),e.add(le),le}const L=new Mt,F=new Mt,T=new te,j=new te,I={x:0,yaw:0,stride:0},B=new Tn,$=new $o,Z=new Mt,N=new Map(m[0]?.seats.map(E=>[E.station.id,E])),W=Array.from(new Set(i[0]?.stations.map(E=>E.role)));let Q=0,X=0,ee=!1;function ae(E,q){ee=!0;for(let K=0;K<6;K++){const le=B.planes[K].distanceToPoint(E);if(le<-q)return!1;le<q&&(ee=!1)}return!0}function ne({ship:E,launch:q},K){if(!E.visible)return!1;if(q){if(!q.height||($.center.setFromMatrixPosition(q.matrix),K&&!ae($.center,.66*q.height)))return!1;L.copy(q.matrix),Q=q.height,X=q.heading}else{if(Q=E.scale.x,!(Q>0)||K&&!ae(E.position,2.56*Q))return!1;E.matrixAutoUpdate?L.compose(E.position,E.quaternion,E.scale):L.copy(E.matrix),X=E.rotation.y}return j.setFromMatrixColumn(L,1),!0}function G({station:E,view:q,animal:K},le,re){E.route?Om(E,Rm(le,K),I):(I.x=E.x,I.yaw=E.yaw,I.stride=0);const ue=L.elements;return T.set(ue[0]*I.x+ue[4]*E.y+ue[8]*E.z+ue[12],ue[1]*I.x+ue[5]*E.y+ue[9]*E.z+ue[13],ue[2]*I.x+ue[6]*E.y+ue[10]*E.z+ue[14]),re.point.copy(T).addScaledVector(j,E.height*.5),re.height=E.height*Q,re.distance=re.height*2.52,re.yaw=X+(q??(E.z<0?Math.PI:0)+.86*Math.cos(I.yaw)*(E.z<0?-1:1)),re}function ce(E,q){if(!E||!ne(E.frame,!1))return null;const K=E.target??={...E.subject,point:new te};return K.visible=E.subject.visible,G(E,q,K)}return{count:h,roles:W,subjects:f,*prepare(){M.length&&!y&&(yield*ju());for(const E of M)E.stream||(d(E),yield)},focus(E,q){return ce(N.get(E),q)},track(E,q){return ce(u.get(E),q)},whistle(E,q){S.whistleAt=E,S.warning=q},update(E,q,K,le,re=null,ue=0,Se=!1){if(!A)return;A.count=0,z?.begin(),o.value=K,re!==P&&(P=re,S.selectedAt=K),S.flash=ue,Z.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),B.setFromProjectionMatrix(Z,E.coordinateSystem,E.reversedDepth);const Ce=q*.5*E.projectionMatrix.elements[5],fe=E.matrixWorldInverse.elements;for(const xe of v)xe.mesh.count=0;for(const{frame:xe,seats:oe}of m){const{unit:he,ship:ge,launch:De,boat:_e}=xe;if(S.aircraft=le.get(he.key)??0,S.aircraft>0&&(K-xe.lastFlight>.35&&(xe.departedAt=K),xe.lastFlight=K),!ne(xe,!0)){if(xe.inView)for(const We of oe)We.subject.visible=!1;xe.inView=!1;continue}xe.inView=!0;const qe=F.extractRotation(L).elements;S.aloft=K-xe.departedAt>1.42,S.relief=1-ke.smoothstep(K-xe.lastFlight,.53,1.77),S.launch=_e?.voyage??0,S.aboard=!!De,S.windAngle=ke.degToRad(90-s.windHeading)-X,S.heel=De?De.matrix.elements[9]/Q:ge.rotation.x,S.surge=Se?ke.smoothstep(Math.abs(ge.position.y),.4,2.14):0,B0(S,s,K,k);for(const We of oe){const{station:rt,animal:wt,response:Be}=We,Ge=G(We,K,We.subject),He=Ge.height;if(ee?Ge.visible=!0:($.center.copy(Ge.point),$.radius=.88*He,Ge.visible=B.intersectsSphere($)),!Ge.visible)continue;const ye=fe[2]*T.x+fe[6]*T.y+fe[10]*T.z+fe[14],pe=Ce*He<-ye*15,ze=pe?We.far:We.near,{mesh:R,pool:O,base:U}=ze.stream??d(ze);if(S.highlighted=Ge.id===P,S.bearing=We.bearing,_e&&S.launch>0&&S.launch<16&&(rt.duty==="boat"||rt.duty==="care")){const we=De?ge.position:_e.point;S.turn=pf(Math.atan2(T.z-we.z,we.x-T.x)-X-I.yaw)}Lm(Be,rt,wt,S,s,K,I.stride,k);const V=R.count++,J=I.yaw+Be.yaw,ie=Math.cos(J),ve=Math.sin(J),se=R.instanceMatrix.array,me=12*V;for(let we=0;we<3;we++)se[me+we]=He*(qe[we]*ie-qe[8+we]*ve),se[me+3+we]=He*qe[4+we],se[me+6+we]=He*(qe[we]*ve+qe[8+we]*ie);if(se[me+9]=T.x,se[me+10]=T.y,se[me+11]=T.z,!pe){const we=16*A.count++,Re=A.instanceMatrix.array;Ou(Re,we,se,me),z&&Be.glyph>.005&&(S.highlighted||wt.temperament>.72)&&z.add(Ge.point,j,rt.height,Be.mood,Be.glyph)}const de=(U+V)*12,be=O.cues.array;be[de]=I.stride,be[de+1]=wt.offset,be[de+2]=Be.work,be[de+3]=He,be[de+4]=wt.dye,be[de+5]=Be.mood,be[de+6]=Be.strength,be[de+7]=Be.brace,be[de+8]=Be.lean,be[de+9]=Be.nod,be[de+10]=Be.gaze,be[de+11]=Be.gesture}}z?.end(),A.visible=A.count>0,A.visible&&Ym(A.instanceMatrix,A.count,D),x&&df(x,M),b&&df(b,g)}}}function qu(e){switch(e){case"expeditionary-aviation-dock":return"landing";case"undersea-systems-tender":return"inspection";case"autonomous-mine-support-ship":return"survey";default:return"rescue"}}function r0(e){return{landing:"Landing craft",inspection:"Inspection sub",survey:"Survey launch",rescue:"Ship’s boat"}[qu(e)]}const ro=1783107,mf=1340042,uo=16773583,Ka=16737569,Mi=16760629,Mn=11192782,Za=1806227;function Xm(e){const t=[],a=[],s=[],o=new Ie,n=(u,h,m,g)=>(o.setHex(g),a.push(o.r,o.g,o.b),t.push(u,h,m)/3-1),r=(u,h,m,g)=>s.push(u,h,m,u,m,g);function i(u,h,m,g,M,p,w,v=1){const x=t.length/3;for(const b of[-1,1]){const y=(b===1?v:1)*.5;for(const[d,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])n(u+d*g*y,h+b*M*.5,m+z*p*y,w)}r(x,x+1,x+2,x+3),r(x+7,x+6,x+5,x+4);for(let b=0;b<4;b++){const y=x+b,d=x+(b+1)%4;r(y,y+4,d+4,d)}}function c(u,h,m,g,M,p,w=.2){const v=e==="inspection"&&M>.08?8:6;let x=0;const b=g<.09&&M>.1,y=b||w===1?[[-.5,1],[.5,1]]:[[-.5,w],[-.39,1],[.39,1],[.5,w]];for(const[d,z]of y){const S=t.length/3;for(let k=0;k<v;k++){const P=k*(2*Math.PI/v);n(u+d*g,h+Math.cos(P)*z*M,m+Math.sin(P)*z*M,p)}for(let k=0;k<v;k++){const P=(k+1)%v;d>-.5&&r(x+k,x+P,S+P,S+k),!b&&k>0&&k<v-1&&(d===-.5&&s.push(S,S+P,S+k),d===.5&&s.push(S,S+k,S+P))}x=S}}function l(u,h,m,g){i(u,h+.025,0,m,.05,g,uo),i(u,h+.087,0,m,.081,g,mf,.84),i(u,h+.136,0,m*1.04,.021,g*1.14,uo);for(const M of[-1,1])i(u-.038,h+.087,.457*g*M,.014,.08,.022,Mn),i(u+.455*m,h+.087,.438*g*M,.02,.08,.02,uo);i(u-.036,h+.16,0,.061,.033,.049,Ka)}if(e==="inspection"){c(.016,0,0,.878,.116,Mi,.52);for(const u of[-.261,.238])c(u,0,0,.084,.121,ro,.93),c(u+.021,0,0,.027,.124,uo,1);c(.45,0,0,.115,.087,ro,.58),c(.496,0,0,.052,.059,mf,.62),i(.045,.122,0,.188,.079,.107,Za,.72),i(.026,.17,0,.087,.027,.085,uo);for(const u of[-1,1]){const h=.124*u;c(-.376,0,h,.262,.064,Za,.82),c(-.501,0,h,.035,.056,ro,1),i(-.025,-.111,h*.67,.56,.032,.03,ro),i(-.113,.005,h*.88,.19,.035,.082,Ka)}}else{const u=e==="landing",h=e==="survey",m=u?Za:h?Mi:Ka,g=u?[[-.46,-.146],[-.39,-.177],[.47,-.177],[.507,-.141],[.507,.141],[.47,.177],[-.39,.177],[-.46,.146]]:[[-.46,-.154],[.19,-.18],[.38,-.141],[.507,-.025],[.507,.025],[.38,.141],[.19,.18],[-.46,.154]];for(const[M,p,w,v,x]of[[-.134,-.022,.67,.947,ro],[-.022,.078,.947,1,m],[.078,.098,1,1.02,ro],[.098,.115,1.02,1,uo]]){const b=M<-.1?n(0,M,0,x):-1,y=p>.1?n(0,p,0,u?ro:Mn):-1,d=t.length/3,z=y<0?2:3;for(const[S,k]of g){const P=!u&&S>.3?(S-.3)*.173:0;n(S*w,M+P,k*w,x),n(S*v,p+P,k*v,x),y>=0&&n(S*v,p+P,k*v,u?ro:Mn)}for(let S=0;S<g.length;S++){const k=d+S*z,P=d+(S+1)%g.length*z;r(k,k+1,P+1,P),b>=0&&s.push(b,k,P),y>=0&&s.push(y,P+2,k+2)}}if(u){l(-.296,.115,.248,.29);for(const M of[-1,1])i(.147,.13,M*.159,.677,.041,.039,Ka),i(.147,.151,M*.159,.677,.006,.04,uo),i(.083,.17,M*.159,.222,.041,.039,Ka),i(.083,.192,M*.159,.223,.006,.042,uo),i(.083,.172,.065*M,.185,.117,.117,M>0?Mi:Za),i(.083,.232,.065*M,.041,.008,.116,uo);for(const M of[-.085,.32]){i(M,.133,.046,.113,.036,.175,Za),i(M,.153,.046,.116,.006,.178,ro);for(const p of[-1,1])i(M+p*.052,.157,.046,.006,.003,.174,Mi)}i(.478,.157,0,.044,.115,.318,Mn);for(const M of[-.109,0,.109])i(.505,.163,M,.02,.119,.028,ro)}else{l(h?-.093:-.038,.115,h?.35:.274,.228),i(-.456,.076,0,.088,.124,.135,ro,.83);for(const M of[-1,1]){c(-.077,.077,M*.151,.733,.042,h?Za:Ka,.56);for(const p of[-.253,.116])i(p,.077,M*.167,.046,.085,.059,ro)}if(h)i(.29,.144,0,.131,.045,.182,uo,.82),i(-.222,.311,0,.019,.102,.021,ro),i(-.222,.367,0,.043,.034,.166,uo,.81);else{i(.162,.137,0,.078,.044,.208,Za),i(.162,.162,0,.084,.008,.213,uo),i(.303,.126,0,.183,.023,.208,uo,.93),i(.303,.14,0,.163,.005,.178,ro),i(-.306,.117,0,.166,.004,.222,ro);for(const M of[-1,1])i(-.304,.118,.118*M,.17,.006,.012,uo),i(.302,.138,.097*M,.148,.008,.011,Ka)}}}const f=new pt;return f.setAttribute("position",new Qe(t,3)),f.setAttribute("color",new Qe(a,3)),f.setIndex(s),f.computeVertexNormals(),f}function Km(){const e=[],t=[],a=[];for(const o of[-1,1])for(let n=0;n<=18;n++){const r=n/18,i=.43-r*1.84,c=.017+.134*r,l=.07+.356*r+.051*Math.sin(r*3.7)+.016*Math.sin(r*30),f=Math.sin(Math.PI*r)**.7*(.62+.25*Math.sin(37*r)),u=e.length/3;for(const h of[-1,0,1])e.push(i,0,o*(l+h*c)),t.push(.75,.96,1,h===0?f:0);if(n)for(let h=u;h<=u+1;h++)a.push(h-3,h,h-2,h,h+1,h-2)}const s=new pt;return s.setAttribute("position",new Qe(e,3)),s.setAttribute("color",new Qe(t,4)),s.setIndex(a),s}function Zm(){const e=[],t=[],a=[];for(let o=0;o<19;o++){const n=o/18,r=.19-n*1.32,i=Math.sin(o*2.4)*(.076+.132*n),c=(.024+.028*(1-n))*(1+.23*Math.sin(o*4.2)),l=e.length/3;e.push(r,.008,i),t.push(.82,.97,1,.61-.33*n);for(let f=0;f<6;f++){const u=f*Math.PI/3;e.push(r+c*Math.cos(u),0,i+c*Math.sin(u)),t.push(.46,.87,.94,.04),a.push(l,l+1+f,l+1+(f+1)%6)}}const s=new pt;return s.setAttribute("position",new Qe(e,3)),s.setAttribute("color",new Qe(t,4)),s.setIndex(a),s}function Qm(e){const t=e.getAttribute("position"),{width:a,height:s,widthSegments:o,heightSegments:n}=e.parameters,r=o/a,i=n/s;return(c,l)=>{const f=ke.clamp(c*r+.5*o,0,o),u=ke.clamp(l*i+.5*n,0,n),h=Math.min(o-1,Math.floor(f)),m=Math.min(n-1,Math.floor(u)),g=f-h,M=u-m,p=m*(o+1)+h,w=t.getZ(p+1),v=t.getZ(p+o+1);return g+M<=1?t.getZ(p)*(1-g-M)+w*g+v*M:t.getZ(p+o+2)*(g+M-1)+w*(1-M)+v*(1-g)}}function Jm(e,t,a){const s=t.type,o=qu(s),n=o==="landing"||s==="fleet-aviation-ship"||s==="short-deck-aviation-ship"||s==="uncrewed-aviation-ship",r=o==="inspection"||o==="survey",i=n?.455:r?.41:.335,c=o==="landing"?.239:n?.2:r?.14:s==="stealth-littoral-corvette"?.067:.115,l=n?.361:.221,f=n?-.88:-.54,u=i+l*.201+(o==="survey"?.02:.012),h=i+(n?.529:.405),m={id:t.key+"/boat",unit:t,role:null,aboard:!1,kind:o,length:l,voyage:0,point:new te,height:0,yaw:0,heading:0,distance:0,visible:!1,matrix:new Mt};return{ship:e,kind:o,edge:i,deck:c,x:f,rest:u,out:h,length:l,subject:m,delay:a%5*.3}}const Da=ke.smoothstep,ki=ke.lerp,eg=2*Math.PI;function tg(e,t,a){const s=[];for(const X of t){const ee=X.userData.formationUnit;ee?.domain==="surface"&&s.push(Jm(X,ee,s.length))}const o=s.map(X=>X.subject),n=new Map(o.map(X=>[X.id,X]));function r(X){const ee=n.get(X);return ee&&ee.height>0?ee:null}if(!s.length)return{subjects:o,track:r,update(){},cull(){},focus:()=>null};function i(X,ee,ae,ne){const G=new Xt(ee,ae,ne);return G.name=X,G.frustumCulled=!1,G.userData.dreamEmissionExcluded=!0,G.instanceMatrix.setUsage(nt),G.count=0,e.add(G),G}const c=new ra({flatShading:!0,vertexColors:!0,roughness:.34,metalness:.12,emissive:1320755,emissiveIntensity:.36});c.customProgramCacheKey=()=>"embarked-crystal-1",c.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 boatPoint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
boatPoint=position;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <opaque_fragment>`)};const l=new Map;for(const X of new Set(s.map(ee=>ee.kind))){const ee=s.filter(ne=>ne.kind===X).length,ae=i("ship-boat-"+X,Xm(X),c,ee);ae.receiveShadow=!0,l.set(X,{mesh:ae,slots:new Array(ee)})}const f=i("ship-boat-davits",new Zf(1,1,1),new ra({roughness:.44,metalness:.33}),s.length*4),u=new Ie(Mn),h=new Ie(13547135);for(let X=0;X<s.length*4;X++)f.setColorAt(X,X%2?h:u);const m=new At({transparent:!0,depthWrite:!1,vertexColors:!0,side:Vt,forceSinglePass:!0}),g=i("ship-boat-wash",Km(),m,s.length);g.renderOrder=3;const M=l.get("inspection")?.mesh.instanceMatrix.count,p=M?i("ship-boat-bubbles",Zm(),m,M):null;p&&(p.renderOrder=3);const w=new te,v=new te,x=new te,b=new te,y=new te,d=new te,z=new te,S=new te,k=new te,P=new te(0,1,0),A=new va,D=new va,C=new va,L=new Yi,F=new Mt,T=[...l.values(),{mesh:f,slots:null},{mesh:g,slots:null}];p&&T.push({mesh:p,slots:null});const j=new Mt,I=new Tn,B=new $o,$=T.map(({mesh:X,slots:ee})=>(X.geometry.computeBoundingSphere(),{mesh:X,slots:ee,range:{start:0,count:0},stride:X===f?4:1}));function Z(X){j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),I.setFromProjectionMatrix(j,X.coordinateSystem,X.reversedDepth);for(const{mesh:ee,slots:ae,range:ne,stride:G}of $){const ce=ee.instanceMatrix,E=ce.array,q=ee.geometry.boundingSphere,{x:K,y:le,z:re}=q.center;let ue=0;for(let Se=0;Se<ee.count;Se+=G){ae&&(ae[Se].visible=!1);for(let Ce=Se;Ce<Se+G;Ce++){const fe=Ce*16;G===4?B.center.set(E[fe+12],E[fe+13],E[fe+14]):B.center.set(K*E[fe]+le*E[fe+4]+re*E[fe+8]+E[fe+12],K*E[fe+1]+le*E[fe+5]+re*E[fe+9]+E[fe+13],K*E[fe+2]+le*E[fe+6]+re*E[fe+10]+E[fe+14]);let xe=E[fe+4]**2+E[fe+5]**2+E[fe+6]**2;if(G!==4&&(xe=Math.max(xe,E[fe]**2+E[fe+1]**2+E[fe+2]**2,E[fe+8]**2+E[fe+9]**2+E[fe+10]**2)),B.radius=q.radius*Math.sqrt(xe),!!I.intersectsSphere(B)){ae&&(ae[Se].visible=!0),ue!==Se&&ce.array.copyWithin(ue*16,Se*16,(Se+G)*16),ue+=G;break}}}ee.count=ue,ee.visible=ue>0,ue&&ue<ce.count&&(ne.count=ue*16,ce.updateRanges.push(ne))}}let N=!1;function W(X,ee,ae){S.subVectors(ee,X);const ne=S.length();k.lerpVectors(X,ee,.5),C.setFromUnitVectors(P,S.multiplyScalar(1/(ne||1))),f.setMatrixAt(f.count++,F.compose(k,C,x.set(ae,Math.max(ae,ne),ae)))}function Q(X,ee,ae,ne=!1){N=!1;for(const{mesh:E}of T)E.count=0;const G=s.length===1;let ce=!1;for(const E of s){const{ship:q,kind:K,edge:le,deck:re,x:ue,rest:Se,out:Ce,length:fe,delay:xe,subject:oe}=E;if(oe.height=0,oe.visible=!1,!q.visible)continue;q.matrixWorldAutoUpdate&&(q.parent===e&&!ce&&(e.updateWorldMatrix(!0,!1),ce=!0),q.updateWorldMatrix(q.parent!==e,!1));const he=q.matrixWorld,ge=he.elements,De=Math.sqrt(ge[0]*ge[0]+ge[1]*ge[1]+ge[2]*ge[2]);if(!(De>0))continue;const _e=ee===null||ne&&K==="rescue"?0:ae?5.3:Math.max(0,Math.min(16,ee-xe));oe.voyage=_e;const qe=Math.min(_e,16-_e),We=Da(qe,0,.93),rt=Da(qe,.93,2.5),wt=Da(qe,2.5,3.28),Be=ki(Se,Ce,We),Ge=re-(fe>.3?.155:.106);v.set(ue,Ge,Be);let He=0;const ye=fe*De;if(rt<1&&A.setFromRotationMatrix(F.extractRotation(he)),rt>0){const U=eg*Da(_e,2.5,13.5),V=G?1.34:fe>.3?.89:.49,J=G?.696:fe>.3?.417:.238,ie=Math.sin(U),ve=Math.cos(U);v.x+=V*ie,v.z+=J*(1-ve),v.applyMatrix4(he);const se=Math.atan2(-ge[2],ge[0])-Math.atan2(J*ie,V*ve),me=Math.cos(se),de=Math.sin(se),be=ye*.47,we=ae?0:X,Re=a(v.x,v.z,we),je=a(v.x+me*be,v.z-de*be,we),Ue=a(v.x+de*be,v.z+me*be,we);He=K==="inspection"?Da(qe,5.57,7.21):0;const et=Math.atan2(je-Re,be),tt=Math.atan2((Re-Ue)*Math.cos(et),be);if(D.setFromEuler(L.set(tt,se,et,"YZX")),p&&He>0){const qt=ye*Da(He,0,.18);k.set(v.x,Re+.012*De,v.z),x.set(qt,.7*qt,qt*(1+.11*Math.sin(4*we))),p.setMatrixAt(p.count++,F.compose(k,D,x))}const mt=He*(1-He)*(_e<8?-1:1);mt?A.setFromEuler(L.set(tt,se,et+mt,"YZX")):rt===1?A.copy(D):A.slerp(D,rt),v.y=ki(v.y,Re-.29*De*He,rt)}else v.applyMatrix4(he);const{mesh:pe,slots:ze}=l.get(K);oe.matrix.compose(v,A,x.setScalar(ye)),oe.point.set(0,K==="inspection"?0:.069,0).applyMatrix4(oe.matrix),oe.height=ye,oe.distance=ye*1.87,oe.heading=Math.atan2(-oe.matrix.elements[2],oe.matrix.elements[0]),oe.yaw=oe.heading+.16,oe.visible=!0,ze[pe.count]=oe,pe.setMatrixAt(pe.count++,oe.matrix),N||(w.copy(v),N=!0);const R=We*(1-Da(qe,3.28,4.11));for(let U=-1;U<=1;U+=2){const V=fe*(K==="rescue"?.414:.28)*U;b.set(ue+V,re-.027,le).applyMatrix4(he),y.set(ue+V,re-.027,ki(Se,Ce,R)).applyMatrix4(he),W(b,y,.012*De);const J=K==="landing"&&U<0?.261:K==="rescue"&&U>0?.136:.115;z.set(V,J*fe,0).multiplyScalar(De).applyQuaternion(A).add(v),d.set(ue+V,re-.042,ki(Se,Ce,R)).applyMatrix4(he),d.lerp(z,1-wt),W(y,d,.0039*De)}const O=wt*(1-Da(He,0,.23));O>0&&(k.copy(v),k.y+=.012*De,k.y+=.29*De*He,g.setMatrixAt(g.count++,F.compose(k,D,x.set(ye*O,ye,ye*O))))}for(const{mesh:E}of T)E.instanceMatrix.clearUpdateRanges(),E.visible=E.count>0,E.visible&&(E.instanceMatrix.needsUpdate=!0)}return Q(0,null,!1),{subjects:o,track:r,update:Q,cull:Z,focus:()=>N?w:null}}const da=64,gf=.024,yf=[16773590,10152174,16762240,3781608,16741197];function og(e,t){const a=new pt,s=new ct(new Float32Array(t.length*da*3),3).setUsage(nt),o=new ct(new Float32Array(t.length*da*3),3),n=new ct(new Float32Array(t.length*da).fill(1),1).setUsage(nt),r=new Float64Array(n.count).fill(-1/0),i=new te;a.setAttribute("position",s),a.setAttribute("color",o),a.setAttribute("age",n);const c=t.map((m,g)=>{const M=new Ie(yf[g%yf.length]);for(let p=0;p<da;p++)M.toArray(o.array,(g*da+p)*3);return{unit:m,offset:g*da,index:0,next:-1/0}}),l=new yt({vertexColors:!0,transparent:!0,depthWrite:!1,uniforms:{pixelHeight:{value:1}},vertexShader:`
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
      }`}),f=new _a(a,l);f.name="sea-trial-display-smoke",f.userData.dreamEmissionExcluded=!0,f.frustumCulled=!1,f.visible=!1;const u=new It;f.onBeforeRender=m=>{l.uniforms.pixelHeight.value=m.getCurrentViewport(u).w},e.add(f);let h=-1/0;return(m,g,M)=>{const p=m-h;h=m;const w=f.visible;if(f.visible=!g&&t[0].group.visible&&Number.isFinite(m),!!f.visible){if(!w||!(p>=0&&p<.3)){r.fill(-1/0);for(const v of c)v.next=-1/0}for(const v of c){const{unit:x,offset:b}=v,y=M.get(x.key),d=Number.isFinite(p)?p*(y?.advance??0):0;for(let S=b;S<b+da;S++){const k=Math.min(1,(m-r[S])/(gf*da));n.setX(S,k),k<1&&s.setXYZ(S,s.getX(S)-d,s.getY(S)+p*k*.19,s.getZ(S)+p*k*.11)}if(m<v.next||!y?.moving||!x.group.visible||x.group.userData.atDeck)continue;i.set(-.72,.02,0).multiply(x.group.scale).applyQuaternion(x.group.quaternion).add(x.group.position);const z=b+v.index;r[z]=m,s.setXYZ(z,i.x,i.y,i.z),n.setX(z,0),v.index=(v.index+1)%da,v.next=Math.max(v.next+gf,m+.001)}s.needsUpdate=n.needsUpdate=!0}}}function Qi(e,t){let a=e;for(;a&&a!==t;){if(!a.visible)return!1;a=a.parent}return a===t&&t.visible}function mn(e,t,a){const s=e.get(t);s?s.push(a):e.set(t,[a])}function na(e){const t=e instanceof Jf?e.stride:e.itemSize,a={start:0,count:0};let s=-1;return(o,n=!0)=>{!n&&s===o||(s=o,e.clearUpdateRanges(),o&&(o<e.count&&(a.count=o*t,e.updateRanges.push(a)),e.needsUpdate=!0))}}function Wi(e,t,a,s){const o=t*16;if(!s){for(let n=0;n<16;n++)if(e.array[o+n]!==Math.fround(a.elements[n])){s=!0;break}}return s&&a.toArray(e.array,o),s}function Ji(e,t,a){const s=t.map(o=>o.layers.mask);for(const o of t)o.layers.disableAll();return a.frustumCulled=!1,a.userData.dreamEmissionExcluded=!0,a.visible=!1,e.add(a),()=>{e.remove(a),t.forEach((o,n)=>{o.layers.mask=s[n]})}}function ag(e,t){const a=t[0],s=a.geometry instanceof cs,o=s?a.geometry.clone():a.geometry,n=s?a.material.clone():a.material,r=s?new wo(new Float32Array(t.length),1).setUsage(nt):void 0;r&&(o.setAttribute("ringAlpha",r),n.forceSinglePass=!0,n.opacity=1,n.customProgramCacheKey=()=>"formation-rings",n.onBeforeCompile=g=>{g.vertexShader=`attribute float ringAlpha; varying float opacityAtRing;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 opacityAtRing=ringAlpha;`),g.fragmentShader=`varying float opacityAtRing;
`+g.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a *= opacityAtRing;
#include <opaque_fragment>`)});const i=new Xt(o,n,t.length);i.instanceMatrix.setUsage(nt);const c=na(i.instanceMatrix),l=r&&na(r);i.name=s?"formation-rings":"formation-instances-"+a.name,i.castShadow=a.castShadow,i.receiveShadow=a.receiveShadow,i.renderOrder=a.renderOrder;const f=Ji(e,t,i),u=new Array(i.castShadow?t.length:0);let h=0,m=0;return i.castShadow&&(i.onBeforeShadow=()=>{i.count=m},i.onAfterShadow=()=>{i.count=h}),{castShadow:i.castShadow,refresh(g,M,p){let w=0,v=0,x=!1,b=!1;for(const y of t)if(!(!Qi(y,e)||!y.material.visible)){if(!g.intersectsObject(y)){if(!i.castShadow||M===!1)continue;if(M){(!p||p.intersectsObject(y))&&(u[v++]=y);continue}}r&&r.getX(w)!==Math.fround(y.material.opacity)&&(r.setX(w,y.material.opacity),b=!0),x=Wi(i.instanceMatrix,w++,y.matrixWorld,x)}i.count=h=w;for(let y=0;y<v;y++)x=Wi(i.instanceMatrix,w++,u[y].matrixWorld,x);m=w,i.visible=w>0,c(m,x),l?.(h,b)},release(){f(),i.dispose(),s&&(o.dispose(),n.dispose())}}}function sg(e,t,a){const{geometry:s,material:o,renderOrder:n}=pu(t[0].userData.washScale,!1,a),r=new wo(new Float32Array(4*t.length),4).setUsage(nt),i=new wo(new Float32Array(t.length),1).setUsage(nt);s.setAttribute("stream",r),s.setAttribute("washPower",i),o.color.setHex(16777215);const c=new Xt(s,o,t.length);c.name="formation-wash",c.renderOrder=n,c.instanceMatrix.setUsage(nt),c.instanceColor=new wo(new Float32Array(3*t.length),3).setUsage(nt);const l=na(c.instanceMatrix),f=na(c.instanceColor),u=na(r),h=na(i),m=c.instanceColor;for(const M of t)Ii.set(M,a);const g=Ji(e,t,c);return{refresh(M){let p=0,w=!1,v=!1,x=!1;for(const b of t){if(!Qi(b,e)||!b.material.visible||!M.intersectsObject(b))continue;w=Wi(c.instanceMatrix,p,b.matrixWorld,w);const y=b.material.color;(m.getX(p)!==Math.fround(y.r)||m.getY(p)!==Math.fround(y.g)||m.getZ(p)!==Math.fround(y.b))&&(m.setXYZ(p,y.r,y.g,y.b),v=!0),b.userData.washFlow.toArray(r.array,p*4),i.getX(p)!==Math.fround(b.material.opacity)&&(i.setX(p,b.material.opacity),x=!0),p++}c.visible=p>0&&!!a.heights.value,c.count=p,l(p,w),f(p,v),u(p),h(p,x)},release(){for(const M of t)Ii.delete(M);g(),c.dispose(),o.dispose(),s.dispose()}}}function ng(e,t){const a=t[0],s=mu(a.plan,a.underway,t.length),o=s.transforms,n=na(o),r=s.lights.geometry,i=Ji(e,t.map(c=>c.lights),s.lights);return{refresh(c){let l=0,f=!1;for(const u of t)!Qi(u.lights,e)||!c.intersectsObject(u.lights)||(f=Wi(o,l++,u.lights.matrixWorld,f),s.beacon.value=u.beacon.value,s.maneuver.value=u.maneuver.value);r.instanceCount=l,s.lights.visible=l>0,n(l,f)},release(){i(),r.dispose(),s.lights.material.dispose()}}}function ig(e,t){const a=t.length*t[0].geometry.getAttribute("position").count,s=new pt,o=new Jf(new Float32Array(a*4),4).setUsage(nt),n=new as(o,3,0),r=new ct(new Float32Array(a*3),3),i=t[0].material.color.clone();for(let S=0;S<a;S++)r.setXYZ(S,i.r,i.g,i.b);let c=!1;const l=new ct(new(a>65535?Uint32Array:Uint16Array)(a*3),1).setUsage(nt);s.setAttribute("position",n),s.setAttribute("trailOpacity",new as(o,1,3)),s.setAttribute("color",r),s.setIndex(l);const f=na(o),u=na(r),h=na(l),m=s.boundingSphere=new $o,g=new At({vertexColors:!0,transparent:!0,depthWrite:!1,side:Vt,forceSinglePass:!0});g.customProgramCacheKey=()=>"formation-trail-opacity",g.onBeforeCompile=S=>{S.vertexShader=`attribute float trailOpacity; varying float trailFade;
`+S.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 trailFade=trailOpacity;`),S.fragmentShader=`varying float trailFade;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a*=trailFade;`)};const M=new Ne(s,g);M.name="formation-travel-strips";const p=Ji(e,t,M),w=t.slice(),v=new Float64Array(t.length),x=new te,b=new $o,y=new Mt,d=new Uint32Array(t.length);let z=0;return{refresh(S){m.makeEmpty();let k=0;for(const L of t){if(!Qi(L,e)||!L.material.visible||(b.copy(L.geometry.boundingSphere).applyMatrix4(L.matrixWorld),!S.intersectsSphere(b)))continue;m.union(b);const F=S.planes[5].distanceToPoint(b.center);let T=k++;for(;T>0&&v[T-1]<F;)w[T]=w[T-1],v[T]=v[T-1],T--;w[T]=L,v[T]=F}M.visible=k>0;let P=0,A=0,D=!1,C=!1;for(let L=0;L<k;L++){const F=w[L],T=F.geometry.getAttribute("position"),{color:j,opacity:I}=F.material,B=F.geometry.drawRange.count,$=F.geometry.index.array,Z=!F.matrixWorld.equals(y);if((L>=z||d[L]!==B)&&(d[L]=B,D=!0),D)for(let Q=0;Q<B;Q++)l.array[A++]=$[Q]+P;else A+=B;const N=B/3+2;if(j.equals(i)||(c=!0),c){const Q=Math.fround(j.r),X=Math.fround(j.g),ee=Math.fround(j.b);for(let ae=P;ae<P+N;ae++)r.getX(ae)===Q&&r.getY(ae)===X&&r.getZ(ae)===ee||(C=!0,r.setXYZ(ae,Q,X,ee))}const W=o.array;if(Z)for(let Q=0;Q<N;Q++)x.fromBufferAttribute(T,Q).applyMatrix4(F.matrixWorld),n.setXYZ(P,x.x,x.y,x.z),W[P++*4+3]=I;else{const Q=T.array;let X=P*4;for(let ee=0;ee<N*3;ee+=3)W[X++]=Q[ee],W[X++]=Q[ee+1],W[X++]=Q[ee+2],W[X++]=I;P+=N}}f(P),c&&u(P,C),z=k,h(A,D),s.setDrawRange(0,A)},release(){p(),g.dispose(),s.dispose()}}}function rg(e,t){const a=new Map,s=new Map,o=new Map,n=[],r=new X1,i=[],c=[];e.traverse(x=>{x instanceof Ad&&x.castShadow&&c.push(x),x instanceof Ne&&!(x instanceof Xt)&&!Array.isArray(x.material)&&x.geometry.userData.fleetPart&&x.layers.mask===1&&mn(a,`${x.geometry.id}:${x.material.id}:${x.castShadow}:${x.receiveShadow}`,x)});for(const x of t){x.trail&&n.push(x.trail),x.wake?.userData.washScale&&mn(o,String(x.wake.userData.washScale),x.wake);const b=x.navigation;b&&mn(s,JSON.stringify(b.plan),b);const y=x.unit.group.userData.ring;y instanceof Ne&&y.geometry instanceof cs&&y.material instanceof At&&mn(a,`marker:${JSON.stringify(y.geometry.parameters)}:${y.material.color.getHex()}:${y.material.depthWrite}`,y);for(const d of x.rings)mn(a,`downwash:${d.material.color.getHex()}`,d)}let l=0;for(const x of o.values())l+=x.length;if(l>=8)for(const x of o.values())i.push(sg(e,x,r));n.length>=8&&i.push(ig(e,n));for(const x of a.values())x.length>1&&i.push(ag(e,x));for(const x of s.values())x.length>1&&i.push(ng(e,x));const f=new Tn,u=new Mt,h=new Mt,m=i.filter(x=>x.castShadow),g=c.length===1&&c[0]instanceof G0?c[0]:void 0,M=e.onBeforeRender;let p=!0,w;const v=function(x,b,y,d,z,S){M.call(e,x,b,y,d,z,S);const k=x.shadowMap?.enabled;u.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse);const P=!p&&h.equals(u);if(P&&w===k)return;let A;if(k&&m.length&&g?.castShadow&&(g.shadow.updateMatrices(g),A=g.shadow.getFrustum()),P){for(const D of m)D.refresh(f,k,A);w=k;return}w=k,h.copy(u),f.setFromProjectionMatrix(u,y.coordinateSystem,y.reversedDepth);for(const D of i)D.refresh(f,k,A);p=!1};return i.length&&(e.onBeforeRender=v),{invalidate(){p=!0},dispose(){e.onBeforeRender===v&&(e.onBeforeRender=M);for(const x of i)x.release();i.length=0,m.length=0,r.dispose()}}}const Rn=Object.freeze({trailPoints:20,trailLifetime:1.6,trailSampleInterval:.09,maxRotorHeight:6.5,maxHistoryStep:4});function Us(e,t=1){return Number.isFinite(e)?Math.max(0,Math.min(t,e)):0}const cg=new Ie(15398641),lg=Array.from({length:Rn.trailPoints+1},(e,t)=>Float64Array.from({length:t},(a,s)=>s?Math.sin(s/(t-1)*Math.PI*.7):0)),fg=Float64Array.from({length:Rn.trailPoints},(e,t)=>.88+Math.sin(t*1.7)*.12);function N0(e,t,a,s,o=0){const n=e.sampleSurfaceHeight?.(t,a,s);return n!==void 0&&Number.isFinite(n)?n:o}function ug({components:e},t){const a=new Float64Array(2*e.length);let s;return{tick(o){const n=Us(o,1e7);s=t?.();for(let r=0;r<e.length;r++){const i=e[r].angularSpeed*n;a[2*r]=Math.cos(i),a[2*r+1]=Math.sin(i)}},place(o){const n=o.phases??=new Float64Array(a.length),r=Math.max(-1e6,Math.min(1e6,o.position.x)),i=Math.max(-1e6,Math.min(1e6,-o.position.z));for(let c=0;c<e.length;c++){const l=e[c],f=(r*l.directionX+i*l.directionY)*l.frequency+l.phase;n[2*c]=Math.sin(f),n[2*c+1]=Math.cos(f)}},height(o){const n=o.phases;let r=0;for(let i=0;i<e.length;i++){const c=e[i],l=a[2*i],f=a[2*i+1],u=n[2*i],h=n[2*i+1];r+=An(u*l-h*f,h*l+u*f,c.steepness,c.amplitude)}return s!==void 0&&(r+=ja(o.position.x,-o.position.z,s)),r}}}function hg(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function dg(e){const t=new Ie(9549487);let a=!1;return e.traverse(s=>{if(a||!(s instanceof Ne)||s===e.userData.wake||s===e.userData.ring)return;const o=s.material;(o instanceof ra||o instanceof At)&&(t.copy(o.color),a=!0)}),t}function Uu(e){return new At({color:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,side:Vt,forceSinglePass:!0,fog:!0,blending:Xs})}function pg(e){const t=new pt,a=Rn.trailPoints;t.setAttribute("position",new ct(new Float32Array(a*2*3),3).setUsage(nt));const s=new Uint16Array((a-1)*6);for(let n=0;n<a-1;n++){const r=n*2;s.set([r,r+1,r+2,r+1,r+3,r+2],n*6)}t.setIndex(new ct(s,1)),t.setDrawRange(0,0);const o=new Ne(t,Uu(e));return o.name="formation-travel-wake",o.userData.dreamEmissionExcluded=!0,t.boundingSphere=new $o,o.visible=!1,o}function mg(e,t,a={}){const s=new oo;s.name="formation-environment-reaction",s.userData.dreamEmissionExcluded=!0,e.add(s);const o=t.map(c=>{const l=new oo;l.name=`formation-reaction:${c.key}`,l.userData.dreamEmissionExcluded=!0,s.add(l);const f=c.group.userData.wake,u=f instanceof Ne&&f.material instanceof At?f:void 0,h=u?.userData.washFlow;h&&(c.type==="undersea-systems-tender"||c.type==="autonomous-mine-support-ship")&&(h.z=2.5,h.w=.82);const m=c.group.children[0],g=m?.userData.navigationPlan,M=g&&c.domain!=="subsurface"?mu(g,!!a.navigationLights):void 0;M&&(M.lights.scale.copy(m.scale),c.group.add(M.lights));const p=m instanceof Ne?m.material.userData?.causticClock:void 0,w=c.domain==="air"&&c.group.userData.rotor instanceof Pd,v=dg(c.group).lerp(new Ie(c.domain==="air"?13098199:13690076),.35),x=Vs(c.type),b=c.domain==="air"?void 0:pg(v);b&&l.add(b);const y=w?Array.from({length:2},()=>{const d=new Ne(new cs(.94,1,36),Uu(v));return d.name="rotor-surface-downwash-reaction",d.userData.dreamEmissionExcluded=!0,d.rotation.x=-Math.PI/2,d.visible=!1,l.add(d),d}):[];return{unit:c,profile:x,root:l,wake:u,causticClock:p,navigation:M,wakeScale:u?.scale.clone(),wakeColor:u?.material.color.clone(),wakeOpacity:a.surfaceWakeOpacity===void 0?u?.material.opacity??0:Us(a.surfaceWakeOpacity),trail:b,rings:y,history:[],recycledHistory:[],anchor:new te,lastAt:-1/0,visualScale:1,sternOffset:u?Math.abs(u.position.x)+.3:c.domain==="subsurface"?1.1:.63}}),n=o.some(c=>c.unit.domain==="surface"&&c.navigation)?ep():void 0,r=t.filter(c=>c.domain==="air"&&c.group.userData.formationUnit?.drill&&!c.group.userData.rotor),i=rg(e,o);return{group:s,units:o,options:a,field:a.wakePlan&&a.sampleSurfaceHeight&&t.some(c=>c.domain==="surface")?ug(a.wakePlan,a.wakeSurge):void 0,demonstration:n,smoke:r.length?og(s,r):void 0,batches:i,dispose:()=>{n?.dispose(),i.dispose()}}}function O0(e){for(;e.history.length;)e.recycledHistory.push(e.history.pop());e.lastAt=-1/0,e.trail&&(e.trail.visible=!1,e.trail.geometry.setDrawRange(0,0),e.trail.material.opacity=0);for(const t of e.rings)t.visible=!1,t.material.opacity=0}function gg(e,t,a,s){const{trail:o,history:n,anchor:r,unit:i}=e;if(!o)return;const c=s.options,l=i.domain==="surface"?s.field:void 0,{trailLifetime:f,trailSampleInterval:u,trailPoints:h,maxHistoryStep:m}=Rn,g=n[n.length-1];for(g&&(t<g.at||r.distanceToSquared(g.position)>m**2)&&O0(e);n.length&&t-n[0].at>f;)e.recycledHistory.push(n.shift());if(a>0&&t-e.lastAt>=u){const k=n[n.length-1];if(!k||r.distanceToSquared(k.position)>4e-4){const P=n.length>=h-1?n.shift():e.recycledHistory.pop()??{position:new te,at:0,strength:0};P.position.copy(r),l?.place(P),P.at=t,P.strength=a,n.push(P),e.lastAt=t}}const M=n[n.length-1],p=a>0&&M&&r.distanceToSquared(M.position)>1e-6,w=Math.min(h,n.length+(p?1:0));if(w<2||!M){o.visible=!1,o.geometry.setDrawRange(0,0);return}const v=o.geometry.getAttribute("position"),x=e.profile.propulsion==="waterjet"?.65:e.profile.propulsion==="pumpjet"?.6:e.profile.propulsion==="electric-screw"?.75:1,b=(i.domain==="surface"?.24:.11)*e.visualScale*x,y=lg[w],d=o.geometry.boundingSphere;d.center.copy(M.position);let z=0;for(let k=0;k<w;k++){const P=k<n.length?n[k].position:r,A=n[Math.max(0,k-1)].position,D=k+1<n.length?n[k+1].position:r,C=D.x-A.x,L=D.z-A.z,F=Math.sqrt(C*C+L*L)||1,j=1-(k<n.length?Us((t-n[k].at)/f):0),I=b*y[k]*j,B=i.domain==="subsurface"?fg[k]:1,$=-L/F*I*B,Z=C/F*I*B,N=k>=n.length||n[k].at===t,W=i.domain==="surface"&&!N?(l?l.height(n[k]):N0(c,P.x,P.z,t,P.y-.035))+.035:P.y,Q=P.x-d.center.x,X=W-d.center.y,ee=P.z-d.center.z;z=Math.max(z,Q*Q+X*X+ee*ee),v.setXYZ(k*2,P.x+$,W,P.z+Z),v.setXYZ(k*2+1,P.x-$,W,P.z-Z)}d.radius=Math.sqrt(z)+b+1e-4,v.needsUpdate=!0,o.geometry.setDrawRange(0,(w-1)*6);const S=1-Us((t-M.at)/f);o.material.opacity=(i.domain==="surface"?.18:.14)*e.profile.disturbance*M.strength*S,o.visible=o.material.opacity>.001&&(i.domain!=="surface"||c.waterVisible!==!1)}function yg(e,t,a,s){e.batches.invalidate(),e.smoke?.(t,a,s);const o=!a&&e.demonstration?.active(),n=Number.isFinite(t),r=!a&&n?t:0,i=r?Math.pow(Math.max(0,Math.cos(r*Math.PI*2)),6):1,c=e.group.parent;e.field?.tick(r);let l=!1;for(const f of e.units){const{unit:u,wake:h,wakeScale:m,wakeColor:g,rings:M,anchor:p}=f,w=s.get(u.key),v=n&&!!w&&hg(u.group),x=!a&&v&&w?.moving?Us(w.motionStrength):0,b=v?r:0;if(f.navigation){const{lights:F,beacon:T,maneuver:j}=f.navigation;F.visible=v&&(!!e.options.navigationLights||u.domain==="air"||!!o),T.value=v?i:1,j.value=o?1:0}if(f.causticClock&&(f.causticClock.value=r),h&&m&&g){const F=x*f.profile.disturbance;h.scale.copy(m),h.userData.washFlow?(h.userData.washFlow.x=b,h.userData.washFlow.y=F):(h.scale.x*=1+F*.55,h.scale.y*=1+F*(f.profile.propulsion==="waterjet"?-.1:.15)),h.material.opacity=Math.min(.55,f.wakeOpacity+F*.12),h.material.color.copy(g).lerp(cg,F*.1)}if(a||!v||e.options.waterVisible===!1&&u.domain!=="subsurface"){O0(f);continue}if(!M.length&&(!f.trail||!x&&!f.history.length))continue;if(u.group.matrixWorldAutoUpdate){const F=u.group.parent===c;F&&!l&&(c?.updateWorldMatrix(!0,!1),l=!0),u.group.updateWorldMatrix(!F,!1)}const y=u.group.matrixWorld.elements;f.visualScale=Math.hypot(y[0],y[1],y[2]);const d=-f.sternOffset,z=u.domain==="surface"?-.1:0;if(p.set(d*y[0]+z*y[4]+y[12],d*y[1]+z*y[5]+y[13],d*y[2]+z*y[6]+y[14]),!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(p.z)){O0(f);continue}if(f.trail&&(u.domain==="surface"&&(p.y=N0(e.options,p.x,p.z,t,p.y-.035)+.035),gg(f,t,x,e)),!M.length)continue;const S=y[12],k=y[13],P=y[14],A=N0(e.options,S,P,t),D=k-A,C=Us(1-Math.max(0,D)/Rn.maxRotorHeight),L=(.38+.62*x)*f.profile.disturbance;for(let F=0;F<M.length;F++){const T=M[F],j=((t*.45+F*.5)%1+1)%1,I=(.9+j*1.35)*f.visualScale;T.position.set(S,A+.045,P),T.scale.set(I,I*.8,1),T.material.opacity=Math.sin(j*Math.PI)*.16*L*C,T.visible=D>0&&T.material.opacity>.001}}}function Vu(e,t){const{time:a,celestial:s,aircraftCount:o,subsurfaceOptics:n,completeStarfieldPlan:r,sight:i}=e,c=a==="night"?"moon":"sun",l=s[c],f=c==="moon"?s.moon.illumination:1,u=Kd({body:c,viewLayer:t,supportedAircraftCount:o,aboveHorizon:l.aboveHorizon,subsurfaceTransmission:n.activeBodyVisible}),h=l.aboveHorizon&&f>=.002&&(t==="surface"||t==="sky"),m=od(r,{...i,viewLayer:t});return{activeBodyKind:c,activeBody:l,activeBodyBrightness:f,celestialProminence:u,celestialReflectionVisible:h,starfieldPlan:m}}function*vf(e,t,a,s,o=Vu(e,t)){const{starfieldSeed:n,season:r,currentSpeed:i,windHeading:c,windSpeed:l,seaState:f,extreme:u,live:h,painting:m,skyRenderer:g,skySeed:M,trials:p,storming:w,climate:v,time:x,region:b,regionId:y,displayedFleet:d,displayedAirWing:z,formationPlan:S,exerciseId:k,result:P,theme:A,celestial:D,subsurfaceOptics:C,reducedMotion:L,contactPlan:F,lifeProfile:T,wildlifePlan:j,wavePlan:I,auroraPlan:B,atmospherePlan:$}=e,{visibility:Z,precipitation:N}=e.sight,{activeBodyKind:W,activeBody:Q,activeBodyBrightness:X,celestialProminence:ee,celestialReflectionVisible:ae,starfieldPlan:ne}=o,G=B.visible&&t!=="stars"&&t!=="subsurface",ce={paint:null},E=I2[A][x];yield;const q=t==="stars"?A==="dark"?2698059:5331064:t==="subsurface"?A==="dark"?1059640:3234920:E[0];s.background=new Ie(q),s.fog=t==="stars"?null:new eu(q,t==="subsurface"?.052:$.fog.horizonDensity);const K=new Cd(t==="stars"?10262728:t==="subsurface"?5079440:E[1],t==="subsurface"?464674:x==="night"?1515566:14147800,t==="stars"?.72:t==="subsurface"?1.35:x==="night"?1.13:x==="day"?1.7:1.45);s.add(K);const le=v0(D.sun.azimuth,D.sun.altitude),re=new te(le.x,le.y,le.z).normalize(),ue=t==="subsurface"?Cl(le):null,Se=ue?new te(ue.x,ue.y,ue.z).normalize():re,Ce=x==="dusk"||x==="dawn",fe=new G0(Ce?16761225:x==="night"?11455231:16774620,x==="night"?.12+1.05*X:w?1.1:Ce?3.2:2.5);Ce&&t==="surface"&&K.groundColor.setHex(6640220),fe.position.copy(re).multiplyScalar(60),e.observation&&fe.color.multiply(ad(e.observation.plan)),fe.castShadow=!1,t!=="subsurface"&&t!=="stars"&&s.add(fe);let xe=null;W==="sun"&&ee.renderInScene&&(xe=E2(x,ee,!1,A),s.add(xe));const oe=v0(D.moon.azimuth,D.moon.altitude),he=new te(oe.x,oe.y,oe.z).normalize(),ge=t==="subsurface"?Cl(oe):null,De=ge?new te(ge.x,ge.y,ge.z).normalize():he;x==="night"&&(Q.aboveHorizon?fe.position.copy(he).multiplyScalar(60):fe.intensity=0,G&&K.color.lerp(new Ie(5092515),.15*B.intensity));let _e=null;W==="moon"&&ee.renderInScene&&(_e=j2(he,re,A,ee),s.add(_e));const qe=t==="subsurface"&&C.activeBodyVisible,{skyCanopy:We,seekLight:rt,setAboveWaterView:wt,water:Be,waterGeometry:Ge,crestClock:He,foamMesh:ye,auroraEngine:pe,underseaSilt:ze,seaCreatures:R,seabed:O,wildlife:U,ships:V,aircraft:J,atmosphere:ie,starfield:ve}=yield*H2({observation:e.observation,painting:m,skyRenderer:g,skySeed:M,solarDirection:re,lunarDirection:he,waterLight:ae||qe?{direction:W==="sun"?Se:De,brightness:X*(qe?C.transmittance:1)}:void 0,paintTextures:a,onPaintReady:()=>ce.paint?.(),scene:s,colors:E,theme:A,viewLayer:t,starfieldPlan:ne,contactPlan:F,wavePlan:I,auroraPlan:B,atmospherePlan:$,time:x,climate:v,region:b,exerciseId:k,lifeProfile:T,currentSpeed:i,wildlifePlan:j,displayedFleet:d,displayedAirWing:z,formationPlan:S,result:P}),se=e.observation,me=t==="stars"?1:x==="night"?.62:x==="day"?.06:.28,de=se&&ve?.starBatches.length&&t!=="subsurface"?c1(se,ve.root,me):null,be=se&&t!=="subsurface"?l1(se,x==="night",_e??xe,fe,re,he):null;function we(st){if(rt(st),be?.(st),de?.(st),se&&ve&&t!=="subsurface"){const{frame:ut}=se;for(const Ct of ve.starBatches)Ct.mesh.quaternion.setFromAxisAngle(ut.y,-st*ut.observer.rate)}}we(0),t==="surface"&&(p||v!=="ocean"||y!=="equatorial-convergence")&&s.add(Z2(y,x,re,v!=="ocean",w)),yield;const Re=u==="tsunami",je=u&&t!=="stars"&&t!=="subsurface"?im(s,u):null;if(Re){Ge.setAttribute("surge",new ct(new Float32Array(Ge.getAttribute("position").count),1).setUsage(nt));const st=Be.material;st.defines={...st.defines,SEA_SURGE:1}}const Ue=t==="surface"&&x!=="night"&&re.y>0&&V.length>0&&!w;if(Ue){const st=V.length===1,ut=st?3.1:15,Ct=st||window.matchMedia("(pointer:coarse)").matches?1024:2048;fe.castShadow=!0,fe.shadow.mapSize.set(Ct,Ct),fe.shadow.bias=-7e-5,fe.shadow.normalBias=st?.004:.012,Object.assign(fe.shadow.camera,{left:-ut,right:ut,top:ut,bottom:-ut,near:20,far:92}),fe.shadow.camera.updateProjectionMatrix(),s.add(fe.target);for(const Ye of V)Ye.traverse(H=>{H instanceof Ne&&H.material instanceof ra&&!H.material.transparent&&(H.castShadow=!0,H.receiveShadow=!0)})}U.forEach((st,ut)=>{T0(st,F0(it(k,y,String(st.userData.memberId??ut),"creature-glow"),x,"creature"))});const et=[...V,...J,...U],tt=[...V,...J];if(h)for(const st of V){const ut=st.userData.formationUnit,Ct=new Ne(new Qf(.25,.36,4),new At({color:ut.ordinal===0?7464447:16757829,fog:!1}));Ct.rotation.z=Math.PI,Ct.position.set(0,1.64,0),st.add(Ct)}const mt={value:0},qt=mg(s,tt.map(st=>{const ut=st.userData.formationUnit;return{key:ut.key,type:ut.type,domain:ut.domain,group:st}}),{waterVisible:Be.visible,navigationLights:x!=="day"||w||N!=="none"||Z<=6,surfaceWakeOpacity:.2+I.whitecapFraction*.24,wakePlan:I,wakeSurge:Re?()=>mt.value:void 0,sampleSurfaceHeight:(st,ut,Ct)=>Q0(I,st,-ut,Ct)+(Re?ja(st,-ut,mt.value):0)}),ca=[],Fo=new Set;for(const st of V){const ut=st.userData.wake;if(!ut)continue;const Ct=Ii.get(ut);Ct&&Fo.has(Ct)||(Ct&&Fo.add(Ct),ca.push(ut))}const Ut=Qm(Ge),co=tg(s,V,Ut),mo=Dm(v,x,r,N,w||!!u,l),To=Hm(s,V,co,{seed:it(n,k,"shipmates"),weather:mo,wind:l,windHeading:c,seaState:f,result:P,reduced:L}),Wa=Be.visible?sm(Be,I,new Ie(E[2]),t==="subsurface"):null;function Ba(){ce.paint=null,qt.dispose(),et.forEach(ku),Yu(s),fe.dispose()}return{skyCanopy:We,seekLight:we,setAboveWaterView:wt,water:Be,waterGeometry:Ge,crestClock:He,foamMesh:ye,auroraEngine:pe,underseaSilt:ze,seaCreatures:R,seabed:O,wildlife:U,ships:V,aircraft:J,atmosphere:ie,starfield:ve,sunLight:fe,sunAirDirection:re,sunDirection:Se,moonDirection:De,sunDisk:xe,moonDisk:_e,scene:s,shadows:Ue,surge:Re,oceanEvent:je,dreamSubjects:et,formationSubjects:tt,formationEffects:qt,surfaceHeight:Ut,boats:co,weather:mo,watch:To,wakes:ca,moveOcean:Wa,refresh:ce,surgeClock:mt,dispose:Ba}}function Yu(e){const t=new Set,a=s=>{t.has(s)||(t.add(s),s.dispose())};e.traverse(s=>{if(s instanceof Xt&&s.dispose(),s instanceof Ne||s instanceof _a||s instanceof tu||s instanceof K0){a(s.geometry);const o=s.material;Array.isArray(o)?o.forEach(a):o&&a(o)}})}const vg=`
 varying vec2 coord;
 void main(){
   coord=.5+.5*position.xy;
   gl_Position=vec4(position.xy,-1.,1.);
 }`,wf=`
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
 }`;function c0(e,t){return{target:new _s(e,t,{depthBuffer:!1,generateMipmaps:!1}),eye:new Gi,time:0}}function xf(e,t,a,s,o){const n=t.projectionMatrix.elements,r=a.projectionMatrix.elements,i=t.matrixWorld.elements,c=a.matrixWorld.elements;function l(m,g){return c[m]*i[g]+c[m+1]*i[g+1]+c[m+2]*i[g+2]}const f=r[0]*s,u=r[5]*o;e.set(f*l(0,0)/n[0],f*l(0,4)/n[5],-f*l(0,8),u*l(4,0)/n[0],u*l(4,4)/n[5],-u*l(4,8),-l(8,0)/n[0],-l(8,4)/n[5],l(8,8));const h=e.elements;for(let m=0;m<3;m++)h[m+6]+=h[m]*n[8]+h[m+3]*n[9];for(let m=0;m<9;m+=3)h[m]-=h[m+2]*r[8]*s,h[m+1]-=h[m+2]*r[9]*o;return e}function Si(e,t,a=-1,s=-1,o=1,n=1,r=-1,i=1){const c=e.elements;for(let l=0;l<4;l++){const f=l&1?i:r,u=l&2?o:a,h=c[2]*f+c[5]*u+c[8],m=c[1]*f+c[4]*u+c[7];if(h<=0||Math.abs(c[0]*f+c[3]*u+c[6])>h*(1-2*t.x)||m>h*(n-2*t.y)||m<h*(s+2*t.y))return!1}return!0}const pa=new Float64Array(8),bf=new Float64Array(10),l0=new Float64Array(12);function Mf(e,t,a,s,o,n,r,i){const c=s.elements,l=o>>1,f=o&1?1:-1,u=l===0?1-2*n.x:(o&1?i:-r)-2*n.y,h=f*c[l]-u*c[2],m=f*c[3+l]-u*c[5],g=f*c[6+l]-u*c[8]+1e-6;let M=e[t-2],p=e[t-1],w=M*h+p*m+g,v=0;for(let x=0;x<t;x+=2){const b=e[x],y=e[x+1],d=b*h+y*m+g;if(d>=0!=w>=0){const z=w/(w-d);a[v++]=M+z*(b-M),a[v++]=p+z*(y-p)}d>=0&&(a[v++]=b,a[v++]=y),M=b,p=y,w=d}return v}function bg(e,t,a,s,o,n,r=0,i=n,c=-1,l=1){if(r>=i)return!1;pa[0]=pa[6]=-1,pa[2]=pa[4]=1,pa[1]=pa[3]=2*r/n-1,pa[5]=pa[7]=2*i/n-1;let f=1,u=-1,h=1,m=-1;for(let p=0;p<4;p++){const w=Mf(pa,8,bf,t,p,s,c,l);if(w)for(let v=0;v<4;v++){const x=Mf(bf,w,l0,a,v,s,c,l);for(let b=0;b<x;b+=2){const y=l0[b],d=l0[b+1];f=Math.min(f,y),u=Math.max(u,y),h=Math.min(h,d),m=Math.max(m,d)}}}if(f>u)return!1;const g=Math.max(0,Math.floor((.5+.5*f)*o)-2),M=Math.max(r,Math.floor((.5+.5*h)*n)-2);return e.set(g,M,Math.min(o,Math.ceil((.5+.5*u)*o)+2)-g,Math.min(i,Math.ceil((.5+.5*m)*n)+2)-M),!0}class Mg{constructor(t,a,s,o){this.width=t,this.height=a,this.canopy=s,this.strips=t*a>6e6?9:5,this.wide=t+2*Math.ceil(t*.12);const n=Math.ceil((a+2*Math.ceil(a*.062))/(2*this.strips))*2;this.tall=n*this.strips,this.past=c0(this.wide,this.tall),this.future=c0(this.wide,this.tall),this.work=c0(this.wide,this.tall),this.uniforms.inset.value.set(.5/this.wide,.5/this.tall),this.safe.copy(this.uniforms.inset.value).addScalar(.0091),this.strip=new _s(this.wide,n,{samples:o,depthBuffer:!1,generateMipmaps:!1}),this.blit=new Ne(this.geometry,new yt({vertexShader:vg,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{strip:{value:this.strip.texture}},fragmentShader:"uniform sampler2D strip; varying vec2 coord; void main(){gl_FragColor=texture2D(strip,coord);}"})),this.full.frustumCulled=this.blit.frustumCulled=this.image.frustumCulled=!1}width;height;canopy;past;future;work;strips;wide;tall;strip;geometry=new pt().setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3));blit;uniforms={past:{value:null},future:{value:null},toPast:{value:new Sl},toFuture:{value:new Sl},fraction:{value:0},inset:{value:new Ft},rows:{value:new Ft(0,1)}};image=new Ne(this.geometry,new yt({uniforms:this.uniforms,vertexShader:wf,fragmentShader:wg,depthTest:!1,depthWrite:!1,toneMapped:!1}));full=new Ne(this.geometry,new yt({uniforms:this.uniforms,vertexShader:wf,fragmentShader:xg,depthTest:!1,depthWrite:!1,toneMapped:!1}));area=new It;fillEye=new Gi;screen=new Hi;safe=new Ft;save=new te;reveal=new It;fromBottom=!1;index=0;pages=0;previousTime=0;following=!1;stride=0;interval=1/120;direction=new te;displacement=new te;previousView=new va;turn=new va;bearing=new te;*warm(t,a){for(const s of[this.strip,this.work.target,this.future.target,this.past.target])t.initRenderTarget(s),s===this.work.target&&this.width*this.height>6e6?yield"linking":yield;try{t.setRenderTarget(this.strip),t.compile(this.canopy,a),t.setRenderTarget(this.work.target),t.compile(this.blit,this.screen)}finally{t.setRenderTarget(null)}t.compile(this.canopy,a),t.compile(this.image,this.screen),t.compile(this.full,this.screen),yield}prime(t,a){const{strip:s,work:o,canopy:n}=this,r=n.material.userData.skyClock.value;s.scissor.set(0,0,8,8),s.scissorTest=!0,o.target.scissor.set(0,this.tall-s.height,8,8),o.target.scissorTest=!0;try{this.advance(t,a,r,0);for(const{target:i}of[this.past,this.future])t.setRenderTarget(i),t.clear(!0,!1,!1)}finally{t.setRenderTarget(null),s.scissorTest=o.target.scissorTest=!1,this.restart()}}restart(){this.pages=this.index=this.previousTime=0}advance(t,a,s,o,n){const{work:r,canopy:i,strip:c}=this,l=i.material.userData.skyClock,f=r.eye;if(this.index===0){f.copy(a,!1);const m=(this.pages?this.strips*1.46-.5:2*this.strips-2)*this.interval,g=n?.(f,m)===!0;if(g&&!this.pages)f.quaternion.slerp(a.quaternion,.5),f.position.lerp(a.position,.5);else if(!g&&this.pages&&!this.following){this.turn.copy(this.previousView).invert().multiply(a.quaternion),this.turn.w<0&&this.turn.set(-this.turn.x,-this.turn.y,-this.turn.z,-this.turn.w);const M=2*Math.acos(Math.min(1,this.turn.w));M>1e-6&&M<1.25?(this.bearing.set(this.turn.x,this.turn.y,this.turn.z).normalize(),this.stride=this.stride>.48*M&&this.stride<2.1*M?.8*M+.2*this.stride:M,this.turn.setFromAxisAngle(this.bearing,Math.min(1.25,this.stride*1.66)),f.quaternion.multiply(this.turn),this.direction.set(0,0,o).applyQuaternion(f.quaternion),this.displacement.set(0,0,o).applyQuaternion(a.quaternion),f.position.add(this.direction.sub(this.displacement))):this.stride=0}else this.stride=0;this.following=g,this.previousView.copy(a.quaternion),f.updateMatrixWorld(),r.time=s+(this.strips*(this.pages?2:1)-1)*this.interval}const u=t.autoClear;this.save.copy(i.position);const h=this.fromBottom?this.index*c.height:this.tall-c.height*(this.index+1);try{l.value=r.time,i.position.copy(f.position),i.updateMatrixWorld(!0),c.viewport.set(0,-h,this.wide,this.tall);const m=f.projectionMatrix.elements,g=m[0],M=m[5],p=m[8],w=m[9];m[0]*=this.width/this.wide,m[8]*=this.width/this.wide,m[5]*=this.height/this.tall,m[9]*=this.height/this.tall;try{t.setRenderTarget(c),t.autoClear=!0;const v=i.material.userData.selectCloudStrip?.(f,c);try{t.render(i,f)}finally{v?.()}}finally{m[0]=g,m[5]=M,m[8]=p,m[9]=w}r.target.viewport.set(0,h,this.wide,c.height),t.setRenderTarget(r.target),t.autoClear=this.index===0,t.render(this.blit,this.screen)}finally{l.value=s,i.position.copy(this.save),i.updateMatrixWorld(!0),t.autoClear=u,t.setRenderTarget(null)}if(++this.index===this.strips){const m=this.past;this.past=this.future,this.future=r,this.work=m,this.pages=Math.min(this.pages+1,2),this.index=0}}draw(t,a,s,o,n,r){const{canopy:i,uniforms:c}=this,l=i.material.userData.skyClock.value,f=l-this.previousTime;(f>.15||f<0)&&(this.pages=0,this.index=0),f>0&&f<.05&&(this.interval+=.16*(f-this.interval)),this.previousTime=l,!this.pages&&!this.index&&(this.fromBottom=n),f!==0&&this.advance(t,a,l,s,r),a.updateMatrixWorld();const u=t.getScissorTest();let h=0,m=this.height;if(u){const F=t.getPixelRatio();t.getScissor(this.reveal),h=Math.max(0,Math.floor(this.reveal.y*F)),m=Math.min(m,Math.ceil((this.reveal.y+this.reveal.w)*F)+1)}const g=2*h/this.height-1,M=2*m/this.height-1;if(!this.pages&&!this.index)return o();const p=this.pages?2:2*this.index/this.strips,w=this.fromBottom?-1:1-p,v=this.fromBottom?p-1:1,x=c.inset.value;this.pages?c.rows.value.set(0,2):c.rows.value.set(.5+.5*w+x.y,.5+.5*v-x.y);const b=this.pages?this.future:this.work,y=this.pages<2?b:this.past,d=ke.clamp((l-y.time)/Math.max(.001,b.time-y.time),0,1);c.past.value=y.target.texture,c.future.value=b.target.texture,this.direction.subVectors(b.eye.position,y.eye.position);const z=this.direction.lengthSq(),S=this.displacement.subVectors(a.position,y.eye.position).dot(this.direction);c.fraction.value=z>1e-4?ke.lerp(d,ke.clamp(S/z,0,1),ke.smoothstep(z,1e-4,.16)):d;const k=xf(c.toPast.value,a,y.eye,this.width/this.wide,this.height/this.tall),P=xf(c.toFuture.value,a,b.eye,this.width/this.wide,this.height/this.tall),A=c.fraction.value,D=(A===1||Si(k,this.safe,g,w,M,v))&&(A===0||Si(P,this.safe,g,w,M,v));D&&c.fraction.value===1&&(c.past.value=c.future.value,k.copy(P),c.fraction.value=0);const C=!D&&!Si(k,x,g,w,M,v)&&!Si(P,x,g,w,M,v)&&bg(this.area,k,P,x,this.width,this.height,h,m,w,v),L=t.autoClear;try{if(this.image.material.depthWrite=this.image.material.depthTest=C,t.autoClear=!0,t.render(D?this.full:this.image,this.screen),t.autoClear=!1,C){i.traverse(kg);const F=this.area.z<this.width||this.area.w<m-h;F&&(u||t.getScissor(this.reveal),t.setScissor(this.area.multiplyScalar(1/t.getPixelRatio())),u||t.setScissorTest(!0));const T=i.material.userData.skyClock;this.pages||this.save.copy(i.position);try{this.pages||(this.fillEye.copy(a,!1),this.fillEye.position.copy(b.eye.position),T.value=b.time,i.position.copy(b.eye.position),i.updateMatrixWorld(!0)),t.render(i,this.pages?a:this.fillEye)}finally{this.pages||(T.value=l,i.position.copy(this.save),i.updateMatrixWorld(!0)),F&&(u||t.setScissorTest(!1),t.setScissor(this.reveal))}t.clearDepth()}i.visible=!1,o()}finally{C&&i.traverse(Sg),i.visible=!0,t.autoClear=L}}dispose(){this.past.target.dispose(),this.future.target.dispose(),this.work.target.dispose(),this.strip.dispose(),this.geometry.dispose(),this.image.material.dispose(),this.full.material.dispose(),this.blit.material.dispose()}}function kg(e){e instanceof Ne&&(e.material.depthTest=!0)}function Sg(e){e instanceof Ne&&(e.material.depthTest=!1)}const _o=new WeakMap;function Gu(e,t,a,s){let o=_o.get(t);if(o&&(o.width!==a||o.height!==s)&&(o.dispose(),_o.delete(t),o=void 0),!o){const n=Math.min(4,e.capabilities.maxSamples);o=new Mg(a,s,t,n),_o.set(t,o)}return o}function Hu(e){_o.get(e)?.dispose(),_o.delete(e)}function Xu(e,t,a){return t*a>=12e5&&t*a<=12e6&&Math.max(t,a)*1.36<=e.capabilities.maxTextureSize}const kf=new WeakSet;function ic(e){kf.has(e)||(kf.add(e),e.material.addEventListener("dispose",()=>Hu(e)))}function zg(e,t){const a=_o.get(e);!a||_o.has(t)||(_o.delete(e),a.restart(),a.canopy=t,ic(t),_o.set(t,a))}function Ku(e,t,a){const s=window.devicePixelRatio||1;if(a)return s;const o=window.matchMedia("(pointer: coarse)").matches?245e4:44e5;return Math.min(s,2.6,Math.sqrt(o/Math.max(1,e*t)))}function*Ag(e,t,a,s=!1){const o=e.getSize(new Ft),n=Ku(o.x,o.y,!s),r=Math.floor(o.x*n),i=Math.floor(o.y*n);Xu(e,r,i)&&(ic(a),yield*Gu(e,a,r,i).warm(e,t))}function Pg(e,t,a){t instanceof Gi&&_o.get(a)?.prime(e,t)}function Cg(e,t,a,s,o,n){let r;const i=new Ft;ic(t);function c(){r?.restart(),r=void 0}function l(){const f=a.background;a.background=null;try{o()}finally{a.background=f}}return{draw(f,u=!1){const{x:h,y:m}=e.getDrawingBufferSize(i);if(r??=_o.get(t),r&&(h!==r.width||m!==r.height)&&(c(),Hu(t)),!t.children[0]?.visible||!Xu(e,h,m))return o();r??=Gu(e,t,h,m),r.draw(e,s,f,l,u,n)},dispose:c}}function Sf(e,t){const a=performance.now()+t;do{const s=e.next();if(s.done)return!0;if(s.value==="linking")return!1}while(performance.now()<a);return!1}function*f0(e,t){const a=e.info.programs?.length??0,s=t();s&&(yield*s);const o=e.info.programs?.slice(a)??[];if(!o.length)return;yield"linking";const n=e.getContext(),r=n.getExtension("KHR_parallel_shader_compile"),i=performance.now()+250;for(const c of o)if(c.program){for(;r&&performance.now()<i&&!n.getProgramParameter(c.program,r.COMPLETION_STATUS_KHR);)yield"linking";c.getUniforms(),c.getAttributes(),yield}}class Dg{settings;entries=new Map;pending=new Map;preparing=new Map;previous;timer;frame;current(t){return this.settings===t}contextLost(){this.pause();for(const t of this.entries.keys())this.preparing.delete(t)}activate(t,a,s,o){if(this.pause(),this.settings!==t){const c=this.entries.get(a);this.entries.delete(a),this.dispose(),this.previous=c,this.settings=t}this.preparing.delete(a);const n=this.entries.get(a);if(n)return n;const r=this.pending.get(a),i=Xi(r?.stage??vf(t,a,s,new La,o));return this.previous?.skyCanopy&&i.skyCanopy?.material.userData.paintable&&!t.reducedMotion&&zg(this.previous.skyCanopy,i.skyCanopy),this.pending.delete(a),this.entries.set(a,i),i}*prepareLayer(t,a,s,o,n){const r=new La,i={scene:r,stage:vf(t,a,n,r)};this.pending.set(a,i);const c=yield*i.stage;this.pending.delete(a),this.entries.set(a,c),yield,yield*c.watch.prepare(),yield*f0(s,()=>{const f=s.shadowMap.enabled;s.shadowMap.enabled=c.shadows;try{s.compile(c.scene,o)}finally{s.shadowMap.enabled=f}}),(a==="stars"||a==="sky")&&(yield*n.upload(s));const l=c.skyCanopy;l&&l.material.userData.paintable&&!t.reducedMotion&&typeof window<"u"&&(yield*f0(s,()=>Ag(s,o,l,a!=="stars")),yield,Pg(s,o,l)),this.preparing.delete(a)}task(t,a,s,o,n){const r=this.preparing.get(a);if(r)return r;if(this.entries.has(a))return null;const i=this.prepareLayer(t,a,s,o,n);return this.preparing.set(a,i),i}select(t,a,s,o,n){if(this.settings!==t)return null;this.pause();const r=this.task(t,a,s,o,n);return r?()=>this.preparing.get(a)!==r||Sf(r,5):null}*prepareViews(t,a,s,o,n){yield*f0(a,()=>n.prepare(a));for(const r of["stars","sky","subsurface","surface"]){const i=this.task(t,r,a,s,o);i&&(yield*i)}}prepare(t,a,s,o){this.pause();const n=this.settings;if(!n||this.entries.size===4&&!this.preparing.size)return;const r=this.prepareViews(n,t,a,s,o),i=()=>{this.frame=void 0,!(document.hidden||t.getContext().isContextLost())&&(o.active||!Sf(r,n.live?1.5:3))&&(this.frame=requestAnimationFrame(i))};this.timer=window.setTimeout(()=>{this.timer=void 0,this.frame=requestAnimationFrame(i)},50)}pause(){this.timer!==void 0&&window.clearTimeout(this.timer),this.frame!==void 0&&cancelAnimationFrame(this.frame),this.timer=this.frame=void 0}presented(){this.previous?.dispose(),this.previous=void 0}dispose(){this.pause(),this.presented();for(const t of this.entries.values())t.dispose();this.entries.clear();for(const{scene:t}of this.pending.values())Yu(t);this.pending.clear(),this.preparing.clear(),this.settings=void 0}}function Fg(e,t){const a=new Mt;let s=!0;for(const o of t)if(o.parent===e){o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1;for(const n of o.children)!(n instanceof Ne)||!n.geometry.userData.fleetPart||o.userData.rotor===n||(n.updateMatrix(),n.matrixAutoUpdate=!1,n.matrix.equals(a)&&(n.matrixWorldAutoUpdate=!1,n.matrixWorld=o.matrixWorld))}return{begin(){e.matrixWorldAutoUpdate=!0,e.updateWorldMatrix(!0,!1),s=e.matrixWorld.equals(a),e.matrixWorldAutoUpdate=!1},publish(o){o.parent===e&&(o.matrix.compose(o.position,o.quaternion,o.scale),s?o.matrixWorld.copy(o.matrix):o.matrixWorld.multiplyMatrices(e.matrixWorld,o.matrix),o.matrixWorldNeedsUpdate=!0)}}}function Tg(e){e.matrixWorldAutoUpdate=!0,e.updateMatrixWorld(),e.matrixWorldAutoUpdate=!1}function q0(e,t){return 1-Math.pow(1-e,t*60)}function Zu(e,t){let a,s;function o(){s!==void 0&&(clearTimeout(s),s=void 0)}function n(){o(),a?.dispose(),a=void 0}return{acquire(){return o(),a??=e()},idle(){a&&s===void 0&&(s=setTimeout(n,t))},dispose:n}}const U0=4.65,Qu=1.8,Ju=2.55;function eh(e,t,a){const s=Fl.findIndex(r=>r===t.type);if(s<0||t.ordinal<0||t.ordinal>1)return!1;const o=e.boats[t.ordinal*Fl.length+s];if(!o)return!1;const n=t.ordinal===0?-1:1;return a.position[0]=n*(Qu+Ju*s),a.position[1]=0,a.position[2]=(o.position-1)*U0,a.heading=(n<0?0:Math.PI)+n*Math.sign(o.lane-o.position)*1.12,a.visualScale=.74,!0}function Rg(e,t,a){const s=Math.hypot(12,21),o=U0*21/s,n=Qu+2*Ju+1.4,r=U0*12/s+1.4;return Math.max(s,o+e*Math.max(2*n/Math.max(1,t),2*r/Math.max(32,a-6)))}class zf{eye=new te;camera;halfWidth=0;halfHeight=0;x=0;y=0;tolerance=0;best=1/0;depth=1/0;hit=null;begin(t,a,s,o,n,r){this.camera=t,this.halfWidth=o*.5,this.halfHeight=n*.5,this.x=a-this.halfWidth,this.y=this.halfHeight-s,this.tolerance=r?22:10,this.hit=null,this.best=this.depth=1/0}consider(t,a,s,o=!1){const n=this.eye.copy(a).applyMatrix4(this.camera.matrixWorldInverse),r=-n.z;if(r<=this.camera.near||r>=this.camera.far||s<=0)return;const i=this.camera.projectionMatrix,c=s*i.elements[5]*this.halfHeight/r;n.applyMatrix4(i);const l=n.x*this.halfWidth-this.x,f=n.y*this.halfHeight-this.y,u=o?Math.min(c,this.tolerance*2):Math.max(c,this.tolerance),h=l*l+f*f;if(h>u*u)return;const m=o?4+h/(u*u):h<=c*c?h/(c*c):2+h/(u*u);m>this.best||m===this.best&&r>=this.depth||(this.best=m,this.depth=r,this.hit=t)}}function Lg(e){const t=Math.min(.3,Math.max(.001,e*.34));return{minimum:t,near:Math.min(.025,t*.18)}}const Eg={penguin:"Penguin drills",seal:"Seal colony",seabird:"Seabird flight",shorebird:"Shorebird flight",dolphin:"Dolphin pod",whale:"Humpback pod",orca:"Orca pod",shark:"Sharks",turtle:"Sea turtles",manta:"Manta rays",fish:"Fish school",ray:"Rays"};function th(e,t){const a=new Map;return e.forEach((s,o)=>{const n=t(s),r=a.get(n);r?r.push(o):a.set(n,[o])}),a}function jg(e,t){const a=t?[...e,...Au(t)]:e,s=[],o=new Map;let n=a.length,r=0;for(const[i,c]of th(a,l=>l.groupId)){const{kind:l,medium:f}=a[c[0]],u=c.length;if(u>1){const h=l==="fish"?`${t?.fishLabel??"Fish"} school ${++r}`:l==="penguin"&&f!=="ice"?"Swimming penguins":l==="seal"&&f!=="ice"?"Swimming seals":Eg[l];s.push({index:n++,name:`${h} · ${u}`,kind:l,medium:f,groupId:i,group:!0,count:u})}for(const h of c){const m=l==="fish"?(u>1?t?.fishLabel:t?.solitaryLabel)??"Fish":l==="ray"?t?.rayLabel??"Ray":Tp(l),g=(o.get(m)??0)+1;o.set(m,g);const M=e[h]?.restingPose?" · Resting":"",p=u>1||l==="fish"||l==="ray"?`${m} ${g}${M}`:m;s.push({index:h,name:p,kind:l,medium:f,groupId:i,group:!1,count:1})}}return s}function Ig(e,t){const a=e.find(o=>o.index===t)?.groupId,s=new Set(e.filter(o=>o.group&&o.kind==="fish").map(o=>o.groupId));return e.filter(o=>o.group||o.groupId===a||!s.has(o.groupId))}function _g(e,t=[]){const a=[...e,...t],s=[...th(a,i=>i.userData.groupId).values()].filter(i=>i.length>1),o=a.map(i=>({point:new te,radius:0,heading:0,animal:i,group:!1,count:1})),n=s.map(i=>({point:new te,radius:0,heading:0,group:!0,count:i.length,animal:a[i.find(c=>!a[c].userData.restingPose)??i[0]]}));function r(i){const c=o[i],{animal:l,point:f}=c,u=ss[l.userData.kind];return f.set(u[4]*l.scale.x,0,0).applyQuaternion(l.quaternion).add(l.position),c.radius=u[3]*Math.abs(l.scale.x),c.heading=l.rotation.y,c}return{sample(i){if(!Number.isInteger(i)||i<0||i>=o.length+s.length)return null;if(i<o.length)return r(i);const c=i-o.length,l=s[c],f=n[c],u=f.point.set(0,0,0);for(let m=0;m<l.length;m++)u.add(r(l[m]).point);u.multiplyScalar(1/l.length);let h=0;for(let m=0;m<l.length;m++){const g=o[l[m]];h=Math.max(h,u.distanceTo(g.point)+g.radius)}return f.radius=h,f.heading=f.animal.rotation.y,f}}}function $g(e,t,a,s=!1){const o=Im(e),n=new Map,r=new Map,i=new Map;for(const[c,l]of o){const f=a?.get(c),u=l.hostKey;if(s||f?.launch.hostKey===u){const h=s?t-l.duration:f.at,m=s?1:f.speed;n.set(c,{launch:l,at:h,speed:m}),r.set(u,Math.max(r.get(u)??t,h+4/m))}else i.set(u,(i.get(u)??0)+1)}for(const[c,l]of o){if(n.has(c))continue;const f=l.hostKey,u=Math.max(1,((i.get(f)-1)*4+l.duration)/13),h=r.get(f)??t;n.set(c,{launch:l,at:h,speed:u}),r.set(f,h+4/u)}return n}function rc(e,t){return t==="subsurface"?e.domain==="subsurface":t==="surface"||t==="air"?e.domain!=="subsurface":!1}function Af(e,t){e.position.fromArray(t.position);const a=e.rotation;(a.x!==t.bank||a.y!==t.heading||a.z!==t.pitch||a.order!=="YZX")&&a.set(t.bank,t.heading,t.pitch,"YZX"),e.scale.setScalar(t.visualScale),e.userData.baseY=t.position[1]}function Wg(e,t,a,s,o){const n=e.position.clone().sub(t).normalize(),r=new te().crossVectors(e.up,n).normalize(),i=new te().crossVectors(n,r).normalize(),c=new te,l=Math.tan(ke.degToRad(e.fov/2)),f=l*Math.max(.1,e.aspect);let u=e.position.distanceTo(t);for(const h of a.values()){if(!rc(h.target,o))continue;const m=Vs(h.target.type);if(m.handling==="fast-fixed-wing"||m.handling==="persistent-fixed-wing"){const p=Math.max(Math.hypot(h.from.position[0],h.from.position[2]),Math.hypot(h.target.position[0],h.target.position[2]))+h.target.clearanceRadius+1.1,w=Math.max(h.from.position[1],h.target.position[1]);for(const v of[-p,p])for(const x of[-p,p])c.set(v,w,x).sub(t),u=Math.max(u,c.dot(n)+Math.max(Math.abs(c.dot(r))/f,(Math.abs(c.dot(i))+h.target.clearanceRadius)/l))}const g=Math.max(0,h.startedAt+h.duration-s),M=g>0?$i(h):void 0;for(let p=0;p<=(g>0?16:0);p++){const w=M?M(s+g*p/16,!1):Es(h,s),v=h.target.clearanceRadius/h.target.visualScale*w.visualScale+1.1;c.fromArray(w.position).sub(t),u=Math.max(u,c.dot(n)+Math.max((Math.abs(c.dot(r))+v)/f,(Math.abs(c.dot(i))+v)/l))}}return u}function Pf(e,t,a,s,o){const n=[...e.values()].filter(x=>x.target.domain===t),r=n[0].target.drill,i=t==="subsurface",c=t==="air",l=new te(0,i?-3.96:c?5.8:.51,0),f=r==="wheel"?.74:i?1.14:r==="wave"?1.02:1.33,u=i?1.42:r==="wheel"?.83:c?1.02:1.13,h=new $s(1,u,f),m=new te().setFromSpherical(h),g=new te(m.z,0,-m.x).normalize(),M=new te().crossVectors(m,g),p=Math.tan(ke.degToRad(o/2)),w=p*Math.max(.1,s),v=new te;for(const x of n){const b=Math.max(0,x.startedAt+x.duration-a),y=sd(t),d=x.target.clearanceRadius*1.06,z=d*(i?.32:.67),S=x.frozen?0:64,k=$i(x);for(let P=0;P<=S;P++){const A=k(a+P*(b+y)/64,!1);v.fromArray(A.position).sub(l);const D=(Math.abs(v.dot(g))+d)/(.89*w),C=(Math.abs(v.dot(M))+z)/(.71*p);h.radius=Math.max(h.radius,v.dot(m)+Math.max(D,C))}}return i&&(h.phi=Math.max(h.phi,Math.acos(Math.min(1,2.5/h.radius)))),{target:l,offset:h}}function u0(e,t,a,s){const o=e.domElement,n=Math.floor(t*s),r=Math.floor(a*s);n!==o.width&&r!==o.height&&n*o.height>2e6&&(o.height=1),e.setDrawingBufferSize(t,a,s),o.style.width=t+"px",o.style.height=a+"px"}const wa=e=>e==="air"||e==="surface";function oh(e,t,a=!1){const s=Ei.indexOf(e)-Ei.indexOf(t);if(!s||wa(e)&&wa(t))return null;const o=e==="subsurface"||t==="subsurface",n=a?o?.23:.18:.4+.055*Math.abs(s)+(o?.09:0);return{water:o,direction:Math.sign(s),seconds:n}}const Bg=`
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
`;class Ng{mesh;camera=new Hi;screen=new La;size=new Ft;previousScissor=new It;snapshot=Zu(()=>{const t=new b0(this.size.x,this.size.y);return t.minFilter=t.magFilter=xa,{image:t,checked:!1,dispose:()=>t.dispose()}},3e3);acquireSnapshot(){const t=this.snapshot.acquire(),{width:a,height:s}=t.image.image;return a===this.size.x&&s===this.size.y?t:(this.snapshot.dispose(),this.snapshot.acquire())}canCapture(t){const{x:a,y:s}=t.getDrawingBufferSize(this.size);return a>0&&s>0&&a<=t.capabilities.maxTextureSize&&s<=t.capabilities.maxTextureSize&&!t.getRenderTarget()&&!t.getContext().isContextLost()}copy(t){const a=this.acquireSnapshot(),s=t.getContext();try{return t.copyFramebufferToTexture(a.image),s.isContextLost()||!a.checked&&s.getError()!==s.NO_ERROR?null:(a.checked=!0,a.image)}catch{return null}}uniforms={previousFrame:{value:null},progress:{value:0},climb:{value:0},throughWater:{value:0},approach:{value:0}};start=0;duration=0;capturedAt=null;destination=null;constructor(){const t=new pt;t.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3)),this.mesh=new Ne(t,new yt({uniforms:this.uniforms,toneMapped:!1,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord; void main(){coord=.5+.5*position.xy; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Bg})),this.mesh.frustumCulled=!1,this.screen.add(this.mesh)}prepare(t){t.compile(this.screen,this.camera),!this.active&&this.canCapture(t)&&(!this.acquireSnapshot().checked&&!this.copy(t)?this.snapshot.dispose():this.snapshot.idle())}get active(){return!!this.uniforms.previousFrame.value}get startsAtBottom(){return this.active&&this.uniforms.climb.value<0}capture(t,a,s,o,n,r){const i=oh(a,s,o);if(!i)return;const c=performance.now();if(!this.canCapture(t))return this.cancel();r();const l=this.copy(t);if(!l)return this.cancel();this.uniforms.previousFrame.value=l,this.uniforms.progress.value=0,this.uniforms.approach.value=0,this.uniforms.climb.value=i.direction,this.uniforms.throughWater.value=Number(i.water),this.destination=s,this.start=n,this.capturedAt=c,this.duration=i.seconds}arrive(t){this.capturedAt!==null&&(this.start-=Math.min(1/30,Math.max(0,t-this.capturedAt)/1e3),this.capturedAt=null)}push(t){this.active&&(this.uniforms.approach.value=Math.max(this.uniforms.approach.value,.066*(1-Math.exp(-t*2.8))))}approach(t,a,s,o){this.push(o),this.draw(t,a,s)}clip(t,a,s){if(a>=1||t.getRenderTarget()||t.getScissorTest())return!1;const{x:o,y:n}=t.getDrawingBufferSize(this.size),r=Math.min(n,Math.max(0,Math.ceil(a*n)+3)),i=t.getPixelRatio(),c=s?n-r:0;return t.getScissor(this.previousScissor),t.setScissor(0,c/i,(o+1)/i,(r+1)/i),t.setScissorTest(!0),!0}unclip(t){t.setScissorTest(!1),t.setScissor(this.previousScissor)}blend(t,a,s,o,n=!1){this.arrive(performance.now());const r=Math.max(0,(s-this.start)/this.duration),i=this.uniforms.throughWater.value,c=i?1.58:2.18,l=i?.008:.03,f=this.uniforms.climb.value>0;if(this.destination===a&&c*r<l-1e-4){this.draw(t,a,s);return}if((a==="stars"||n)&&this.destination===a&&this.clip(t,c*r-l,f))try{o()}finally{this.unclip(t)}else o();if(r<1&&this.clip(t,c*(1-r)-l,!f))try{this.draw(t,a,s)}finally{this.unclip(t)}else this.draw(t,a,s)}interrupt(t){if(!this.active||this.duration<=.11)return;const a=ke.clamp((t-this.start)/this.duration,0,1);this.duration=.11,this.start=t-a*this.duration}draw(t,a,s){if(!this.active)return;const o=Math.max(0,(s-this.start)/this.duration);if(this.destination!==a&&!(wa(a)&&this.destination&&wa(this.destination))){this.cancel();return}if(o>=1){this.detach(),this.snapshot.idle();return}this.uniforms.progress.value=o;const n=t.autoClear;t.autoClear=!1;try{t.render(this.screen,this.camera)}finally{t.autoClear=n}}detach(){this.uniforms.previousFrame.value=null,this.destination=null,this.capturedAt=null}cancel(){this.detach(),this.snapshot.dispose()}dispose(){this.cancel(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Pn=42;function Og(e,t){const a=e&&t?e/t:1;return new Gi(Pn,a,.1,450)}const h0=.3,d0=8,Qa={subsurface:.46,surface:1,air:2.25,sky:4.2,stars:6.2},p0=[{lower:"subsurface",upper:"surface",inward:.61,outward:.72},{lower:"surface",upper:"air",inward:1.48,outward:1.85},{lower:"air",upper:"sky",inward:2.95,outward:3.4},{lower:"sky",upper:"stars",inward:4.8,outward:5.4}];function Qt(e,t){return{target:t.clone(),offset:new $s().setFromVector3(e.clone().sub(t))}}function m0(e,t,a,s){const o=Math.min(1,Math.max(0,a)),n=ke.smootherstep(o,0,1),r=t.offset.theta-e.offset.theta,i=e.offset.radius,c=t.offset.radius,l=Math.min(i,c)>0?Math.max(i,c)/Math.min(i,c):1,f=ke.smoothstep(l,2,6),u=ke.lerp(i,c,n),h=f?ke.lerp(u,i*(c/i)**n,f):u;s.target.lerpVectors(e.target,t.target,f?(h-i)/(c-i):n),s.offset.set(h,ke.lerp(e.offset.phi,t.offset.phi,n),e.offset.theta+Math.atan2(Math.sin(r),Math.cos(r))*n)}function qg(e,t,a,s){const o=t.target.clone(),n=t.offset.clone(),r=e.offset.theta-n.theta;if(n.theta+=ke.clamp(Math.atan2(Math.sin(r),Math.cos(r)),-.38,.38),n.radius*=s>0?.91:1.14,a==="subsurface")n.phi=Math.acos(ke.clamp((-1.26-o.y)/n.radius,-.8,.8)),o.y=Math.min(o.y,-1.26-n.radius*Math.cos(n.phi));else if(n.phi=ke.clamp(n.phi-.17*s,.08,3.07),a!=="stars"){const i=o.y+n.radius*Math.cos(n.phi);o.y+=Math.max(0,(a==="sky"?1.3:.56)-i)}return{target:o,offset:n}}function Ug(e,t,a,s){const o=e.domain==="subsurface",n=new te(...t);n.y+=o?.12:.28*e.visualScale;const r=(o?.56:s<.8?1.03:.64)*Math.max(.34,s)*Math.tan(ke.degToRad(Pn/2)),i=ke.clamp(e.clearanceRadius/r,o?4.6:4.25,38),c=o?Math.acos(Math.min(Math.cos(1.43),(-1.2-n.y)/i)):ke.degToRad(82);return{target:n,offset:new $s(i,c,a+(o?.52:s<.8?1.22:.96))}}function Vg(e,t,a,s,o,n,r){const i=x=>x instanceof Node&&!!t.domElement?.contains(x);function c(x){if(x.ctrlKey||x.altKey||x.metaKey||!i(x.target))return;const b=x.deltaMode===WheelEvent.DOM_DELTA_LINE?16:x.deltaMode===WheelEvent.DOM_DELTA_PAGE?e.clientHeight:1;if(!x.shiftKey){if(!r||!x.deltaY)return;x.preventDefault(),x.stopPropagation(),r(x.deltaY*b);return}x.preventDefault(),x.stopPropagation();const y=a.wheelBurst,d=y&&x.timeStamp-y.time<210?y:{time:x.timeStamp,distance:0,stepped:!1},z=Math.abs(x.deltaY)>=Math.abs(x.deltaX)?x.deltaY:x.deltaX;d.distance+=z*b,d.time=x.timeStamp,a.wheelBurst=d,!d.stepped&&Math.abs(d.distance)>=44&&(d.stepped=!0,s(d.distance<0?-1:1))}let l=[],f=1,u=!1,h=0,m;function g(x){const b=Array.from(x.touches);f=o(),h=x.timeStamp,u=!1,l=b.length===2&&b.every(y=>i(y.target))?b.map(y=>({start:y,last:y})):[],l.length===2&&m===void 0&&(m=t.enableRotate,t.enableRotate=!1)}function M(x){if(l.length!==2||x.touches.length!==2)return;const[b,y]=l,d=Array.from(x.touches),z=d.find(A=>A.identifier===b.start.identifier),S=d.find(A=>A.identifier===y.start.identifier);if(!z||!S)return;const k=Math.hypot(b.start.clientX-y.start.clientX,b.start.clientY-y.start.clientY),P=Math.hypot(z.clientX-S.clientX,z.clientY-S.clientY);if(!(P<2||k<2)){if(!u){const A=z.clientY-b.start.clientY,D=S.clientY-y.start.clientY,C=z.clientX-b.start.clientX,L=S.clientX-y.start.clientX;if(A*D>=0&&Math.abs(A)+Math.abs(D)>1.5*(Math.abs(C)+Math.abs(L))){const F=Math.min(Math.hypot(C,A),Math.hypot(L,D))<3,T=Math.abs(b.start.clientY-y.start.clientY)>.65*k;if(!F||!T||x.timeStamp-h<100)return}if(Math.abs(P-k)<2)return;u=!0}n(f*k/P)}}function p(x){if(x.touches.length||w(),l.length!==2)return;for(const D of Array.from(x.changedTouches)){const C=l.find(({start:L})=>L.identifier===D.identifier);C&&(C.last=D)}if(x.touches.length)return;const[b,y]=l;l=[];const d=b.last.clientX-b.start.clientX,z=b.last.clientY-b.start.clientY,S=y.last.clientX-y.start.clientX,k=y.last.clientY-y.start.clientY,P=Math.hypot(b.start.clientX-y.start.clientX,b.start.clientY-y.start.clientY);if(Math.hypot(d-S,z-k)<=Math.max(18,P*.2)&&z*k>0&&Math.min(Math.abs(z),Math.abs(k))>=54&&Math.abs(d)<Math.abs(z)*.58&&Math.abs(S)<Math.abs(k)*.58)u&&n(f),s(z<0?-1:1);else if(P>=2){const D=Math.hypot(b.last.clientX-y.last.clientX,b.last.clientY-y.last.clientY);D>=2&&(u||Math.abs(D-P)>3)&&n(f*P/D)}}function w(){m!==void 0&&(t.enableRotate=m,m=void 0)}function v(){l=[],w()}return e.addEventListener("wheel",c,{capture:!0,passive:!1}),e.addEventListener("touchstart",g,{passive:!0}),e.addEventListener("touchmove",M,{passive:!0}),e.addEventListener("touchend",p,{passive:!0}),e.addEventListener("touchcancel",v),()=>{w(),e.removeEventListener("wheel",c,!0),e.removeEventListener("touchstart",g),e.removeEventListener("touchmove",M),e.removeEventListener("touchend",p),e.removeEventListener("touchcancel",v)}}function Yg(e){const{container:t,framingArea:a,fallback:s,camera:o,motion:n,memory:r,reduced:i}=e;let c=e.zoomLayer??e.layer;const l=c,f=jo[l],u=r.views[l],h=[...n.keys()].join("|"),m=[...n.values()].map(({target:H})=>H),g=()=>m.filter(H=>rc(H,c)),M=H=>m.find(Me=>Me.domain===H&&Me.key===u?.shipKey)??m.find(Me=>Me.domain===H),p=M("surface"),w=M("subsurface"),v=()=>c==="subsurface"&&w?w:p,x=Qt(new te(...f.camera),new te(...f.target)),b=r.last?.pose??u?.pose??x,y=new Dd(o,e.activeCanvas??s);y.enablePan=!1,y.enableDamping=!i,y.dampingFactor=.18,y.rotateSpeed=.65,y.zoomSpeed=2,y.touches.TWO=null,y.minPolarAngle=f.minPolarAngle,y.maxPolarAngle=f.maxPolarAngle,y.minDistance=.3,y.maxDistance=1e3;let d=u?.manual??!1,z=u?.zoom??Qa[l],S=null,k=l==="air",P="",A=!1;const D=o.near;let C=.032;function L(H,Me=.094){A=H;const Ee=Lg(Me);C=Ee.minimum,y.minDistance=H?C:.3;const Oe=H?Ee.near:Math.min(D,Math.max(2e-4,y.getDistance()*.12));o.near!==Oe&&(o.near=Oe,o.updateProjectionMatrix())}let F=0,T=!1;const j=Qt(o.position,y.target),I=Qt(o.position,y.target);let B=null,$=0,Z=!1,N=null,W=!1,Q=1,X=25,ee=0,ae;const ne=Qt(o.position,y.target);let G=0,ce=0,E=-1,q=0;const K=e.live?.current,le=K&&t.closest(".live-match"),re=le?.querySelector(".live-header"),ue=le?.querySelector(".live-center"),Se=le?.querySelector(".live-orders");let Ce=0,fe=0;const xe=qi(),oe=Qt(o.position,y.target),he=Qt(o.position,y.target);let ge=0;const De=new te,_e=new te,qe=new te,We=new te;let rt=[];const wt=e.skyTarget,Be=wt?.aboveHorizon?v0(wt.azimuth,wt.altitude):null;let Ge;function He(){y.domElement===s&&(Ge=Be?s.querySelectorAll(".fallback-sun")[0]:void 0,rt=Array.from(s.querySelectorAll("[data-unit-id]"),H=>({element:H,unit:n.get(H.dataset.unitId)?.target})),W&&ye())}He();function ye(){o.updateMatrixWorld(),o.getWorldDirection(De),ee=o.position.distanceTo(y.target);const H=Math.round(ee*10)/10,Me={...Zd(De.x,De.y,De.z),distance:H};if(e.onTelemetry(Me),y.domElement===s){const Ee=t.clientWidth*.5,Oe=t.clientHeight*.5,Le=Math.hypot(De.x,De.z),Ve=50*(Ce+fe)/ce+50*De.y/(Le*Math.tan(ke.degToRad(o.fov/2)));if(s.style.setProperty("--plot-horizon",`${ke.clamp(Ve,-100,100).toFixed(2)}%`),Ge&&Be){_e.set(Be.x,Be.y,Be.z).transformDirection(o.matrixWorldInverse);const dt=-_e.z;if(Ge.hidden=dt<.05,!Ge.hidden){const Wt=Number(Ge.dataset.tangent)*(2*Oe)*o.projectionMatrix.elements[5]/dt;_e.applyMatrix4(o.projectionMatrix),Ge.style.left=`${(1+_e.x)*50}%`,Ge.style.top=`${(1-_e.y)*50}%`,Ge.style.width=`${Wt}px`}}pe(Ee,Oe)}return Me}function pe(H,Me){for(const{element:Ee,unit:Oe}of rt){if(!Oe)continue;const Le=K&&eh(K.state,Oe,xe)?xe:Oe;We.fromArray(Le.position),_e.copy(We).project(o),qe.set(Math.cos(Le.heading),0,-Math.sin(Le.heading)).add(We).project(o);const Ve=(qe.x-_e.x)*H,dt=-(qe.y-_e.y)*Me,Wt=Math.atan2(dt,Ve);Ee.style.left=`${(_e.x+1)*50}%`,Ee.style.top=`${(1-_e.y)*50}%`,Ee.style.visibility=_e.z>=-1&&_e.z<=1?"":"hidden";const go=ke.clamp(Math.hypot(Ve,dt)/20,.25,5);Ee.style.transform=`translate(-50%, -50%) rotate(${Wt}rad) scale(${go*Le.visualScale})`}}function ze(){W&&y.domElement===s&&pe(G/2,ce/2)}K&&(K.paintFallback=ze);function R(H){const Me=jo[c];if(y.minPolarAngle=Math.min(Me.minPolarAngle,H.offset.phi),c==="subsurface"&&!A&&H.target.y<-1.2){const Ve=Math.acos(Math.min(1,(-1.2-H.target.y)/H.offset.radius));y.minPolarAngle=Math.max(y.minPolarAngle,Ve)}if(y.maxPolarAngle=Math.max(c==="sky"?3.095:Me.maxPolarAngle,H.offset.phi),P.startsWith("inspect/seafloor/")&&(y.minPolarAngle=.12,y.maxPolarAngle=1.43),y.minDistance=Math.min(A?C:.3,H.offset.radius),!A){const Ve=Math.min(D,Math.max(2e-4,H.offset.radius*.12));o.near!==Ve&&(o.near=Ve,o.updateProjectionMatrix())}ee=H.offset.radius,y.target.copy(H.target);const{radius:Ee,phi:Oe,theta:Le}=H.offset;o.position.setFromSphericalCoords(Ee,ke.clamp(Oe,y.minPolarAngle,y.maxPolarAngle),Le).add(y.target),o.lookAt(y.target)}function O(){!$&&!i&&($=Z?-1:requestAnimationFrame(U))}function U(H){if($=0,(B||S)&&(N=null),B){B.time??=H-8;const Me=Math.min(1,(H-B.time)/120),Ee=ke.lerp(B.from,B.to,1-(1-Me)**3);Me===1&&(B=null),tt(Ee),B&&O()}else if(S){S.time??=H,ge=H;const Me=(H-S.time)/S.duration;m0(S.start,S.end,Me,oe),R(oe),ye(),Me<1?O():(S=null,y.update())}else{const Me=N===null?.016666666666666666:(H-N)/1e3;if(N=H,Me<=0)return O();y.dampingFactor=q0(.18,Math.min(.25,Me));const Ee=y.update();y.dampingFactor=.18,Ee?O():N=null}}function V(H,Me,Ee){if(ae=void 0,B=null,Me&&!i){const Oe=Qt(o.position,y.target),Le=Ee&&e.transferring?.()?oh(Ee,c):null,Ve=Le?qg(Oe,H,c,Le.direction):Oe;Le&&R(Ve);const dt=Le?1e3*Le.seconds+145:550;S={start:Ve,end:H,time:null,duration:dt},O()}else S=null,R(H),y.update(),ye(),e.onStillFrame()}function J(H){const Me=n.get(H.key),Ee=Es(Me,e.elapsed(),i);return Ug(H,Ee.position,Ee.heading,Q)}function ie(H){return ke.smoothstep(Math.log(H/X),Math.log(.7),Math.log(2.7))}function ve(H){const Me=e.skyTarget;if(!Me?.aboveHorizon){const{camera:Le,target:Ve}=jo[H];return Qt(new te(...Le),new te(...Ve))}const Ee=ke.clamp(Me.altitude,H==="sky"?10:0,87),Oe=new $s(15,Math.PI/2+ke.degToRad(Ee),-ke.degToRad(Me.azimuth));return{offset:Oe,target:new te(0,1.3-15*Math.cos(Oe.phi),0)}}function se(){const H=c,Me=jo[H],Ee=Qt(new te(...Me.camera),new te(...Me.target));if(e.trials&&H==="sky")return ve(H);if(e.live&&H==="surface"){const Le=ce/(2*Math.tan(ke.degToRad(Pn/2))),Ve=Rg(Le,q,fe-Ce);return Qt(new te(0,12,21).setLength(Ve),new te)}if(e.trials&&m[0]?.drill&&(H==="surface"||H==="subsurface"||H==="air")&&m.some(Le=>Le.domain===H))return Pf(n,H,e.elapsed(),Q,Pn);if(e.trials&&H==="surface"&&p){const Le=J(p);return Le.offset.phi=ke.degToRad(Q<.8?89.8:88.4),Le.target.y+=Math.min(.62,Le.offset.radius*.073),Le}if(e.trials&&H==="air"){const Le=m.find(Ve=>Ve.domain==="air");if(Le){const Ve=J(Le);return Ve.offset.radius=Math.max(2.75,2.7/Q),Ve.offset.phi=1.47,Ve.target.y+=.08,Ve}}if(H==="air"){const Le=p?J(p):Qt(new te(...jo.surface.camera),new te(...jo.surface.target)),Ve=X*2.25,dt=ie(Ve)-ie(X);return Le.target.y+=X*.09*dt,Le.offset.set(Ve,Le.offset.phi-.66*dt,r.last?.layer==="surface"?r.last.pose.offset.theta:Le.offset.theta),me(Le,!0)}const Oe=g().length;return H==="subsurface"&&Oe===1&&w?J(w):H==="surface"&&Oe===1&&p?J(p):me(Ee)}function me(H,Me=!1){const Ee=c,Oe=jo[Ee],Le=g();if(!Le.length)return H;const Ve=new qs;for(const yo of Le)Ve.expandByPoint(We.fromArray(yo.position));const dt=Me?H.target:Ve.getCenter(new te),Wt=o.clone();Wt.aspect=Q;const go=Me?H.offset.radius:Oe.minDistance,lo=H.offset.clone(),ao=()=>(Wt.position.setFromSpherical(lo).setLength(go).add(dt),Wg(Wt,dt,n,e.elapsed(),Ee));return lo.radius=ao(),Ee==="subsurface"&&dt.y+lo.radius*Math.cos(lo.phi)>-1.25&&(lo.phi=Math.acos(ke.clamp((-1.55-dt.y)/lo.radius,-1,1)),lo.radius=ao()),{target:dt,offset:lo}}function de(){const H=t.clientWidth,Me=t.clientHeight;if(!H||!Me)return;const Ee=a.offsetLeft,Oe=a.offsetWidth||H,Le=Math.max(re?re.offsetTop+re.offsetHeight:0,ue?ue.offsetTop+ue.offsetHeight:0),Ve=Se?.offsetTop??Me;if(!(W&&H===G&&Me===ce&&Ee===E&&Oe===q&&Le===Ce&&Ve===fe))if(Ce=Le,fe=Ve,G=H,ce=Me,E=Ee,q=Oe,Q=Oe/Me,X=p?J(p).offset.radius:25,o.aspect=H/Me,we(),W)!d&&g().length?V(se(),!1):(ye(),e.onStillFrame());else{W=!0,R(b);let dt=u?.pose??x;(K||e.trials&&!(d&&u?.roster===h)||!d&&(!u||u.roster!==h))&&(dt=se());const Wt=r.last&&(r.last.layer!==l||r.last.pose!==dt);V(dt,!K&&!!Wt,r.last?.layer)}}function be(){N=null,e.onInterrupt?.(),T=!0,S=null,B=null,d=!0}function we(){if(!G||!ce)return;const H=1-ke.smoothstep(z,2.7,Qa.sky),Me=(G/2-E-q/2)*H,Ee=(ce-Ce-fe)/2;Me!==0||Ee!==0?o.setViewOffset(G,ce,Me,Ee,G,ce):o.clearViewOffset(),o.updateProjectionMatrix()}function Re(H){c!==H&&(k=!1,P="",c=H,e.onZoomLayer(H))}function je(H){let Me=c;if(z>H)for(const Ee of p0)Me===Ee.lower&&z>=Ee.outward&&(Me=Ee.upper);else for(let Ee=p0.length-1;Ee>=0;Ee--){const Oe=p0[Ee];Me===Oe.upper&&z<=Oe.inward&&(Me=Oe.lower)}Re(Me)}function Ue(H,Me){if(w&&c==="subsurface"){const Ro=J(w);return Ro.offset.radius*=H/Qa.subsurface,Ro}const Ee=X*H,Oe=ie(Ee)-ie(X),Le=Me.offset.phi-.66*Oe,Ve=ke.smootherstep(Math.log(H),Math.log(2.25),Math.log(4.2)),dt=ke.smootherstep(Math.log(H),Math.log(4.2),Math.log(6.2)),Wt=w?0:1-ke.smoothstep(H,.46,.82),go=Me.target.clone(),lo=ke.lerp(ke.lerp(ke.lerp(Le,1.48,Wt),1.91,Ve),2.5,dt),ao=Me.target.y+X*.09*Oe+Ee*Math.cos(Le);let yo=ke.lerp(ao,X*.95+5+1.8*H,Ve);return!w&&H<.82&&(yo=H<.62?ke.lerp(-3.75,-.35,ke.smoothstep(H,.39,.62)):ke.lerp(-.35,ao,ke.smoothstep(H,.62,.82))),go.y=yo-Ee*Math.cos(lo),{target:go,offset:new $s(Ee,lo,Me.offset.theta)}}function et(H,Me){if(H=ke.clamp(H,h0,d0),Math.abs(z-H)<1e-7||Me<=0)return;if(A){const Wo=ke.clamp(Me*H/z,C,Math.max(12,Me));o.position.sub(y.target).setLength(Wo).add(y.target),ee=Wo,z=H;return}const Ee=p?J(p):Qt(new te(...jo.surface.camera),new te(...jo.surface.target));if(!ae){const Wo=Qt(o.position,y.target);Wo.offset.radius=Me,ae={pose:Wo,level:z,routePose:Ue(z,Ee)}}const Oe=ae,Le=Oe.routePose,Ve=z;z=H,je(Ve);const dt=Ue(H,Ee),Wt=!!w&&c==="subsurface",go=-1.2,ao=w&&Le.target.y<go!==Wt?0:Wt?1:1-ke.smootherstep(Math.abs(Math.log2(H/Oe.level)),0,1),yo=dt.offset.radius*(Oe.pose.offset.radius/Le.offset.radius)**ao,Ro=ke.clamp(dt.offset.phi+(Oe.pose.offset.phi-Le.offset.phi)*ao,.08,3.06),xo=Oe.pose.target.y+Oe.pose.offset.radius*Math.cos(Oe.pose.offset.phi)-(Le.target.y+Le.offset.radius*Math.cos(Le.offset.phi));if(ne.offset.set(yo,Ro,Oe.pose.offset.theta),ne.target.copy(dt.target),ne.target.x+=(Oe.pose.target.x-Le.target.x)*ao,ne.target.z+=(Oe.pose.target.z-Le.target.z)*ao,Wt){ne.target.y+=(Oe.pose.target.y-Le.target.y)*ao;const Wo=Math.acos(ke.clamp((go-ne.target.y)/yo,-1,1));ne.offset.phi=Math.max(Ro,Wo)}else ne.target.y+=dt.offset.radius*Math.cos(dt.offset.phi)+xo*ao-yo*Math.cos(Ro);we(),R(ne)}function tt(H){et(H,y.getDistance()),y.update(),ye(),e.onStillFrame()}function mt(H){be(),tt(H)}function qt(H){const Me=z,Ee=B?.to??Me,Oe=ke.clamp(Ee*.95**(-.02*H),h0,d0);be(),B={from:Me,to:Oe,time:null},O()}function ca(){const H=y.getDistance();if(!A&&c==="sky"&&o.position.y<1.3&&(y.target.y+=1.3-o.position.y,o.position.y=1.3),!S&&ee>0)if(Math.abs(H-ee)>1e-5){const Me=ke.clamp(z*H/ee,h0,d0);if(Math.abs(Me-z)>1e-7)et(Me,ee);else{const Ee=Qt(o.position,y.target);Ee.offset.radius=ee,R(Ee)}}else ae&&(Math.abs(y.getPolarAngle()-ne.offset.phi)>1e-4||Math.abs(y.getAzimuthalAngle()-ne.offset.theta)>1e-4)&&(ae=void 0);ye(),e.onStillFrame(),O()}function Fo(){const H=v();if(!H||!W)return;if(e.trials&&H.drill&&(c==="surface"||c==="air"||c==="subsurface")){d=!1,z=Qa[c],we(),V(Pf(n,c,e.elapsed(),Q,Pn),!0),e.onKey("Framed all five performers.");return}d=!0;const Me=H.domain==="subsurface"?"subsurface":"surface";z=Qa[Me],Re(Me),we(),V(J(H),!0),e.onKey(`Focused on ${H.type.replaceAll("-"," ")}.`)}let Ut=null,co=null;function mo(){Ut=null,co=null}function To(H){const Me=H.target;if(!v()||!H.isPrimary||H.button!==0||!(Me instanceof Element)||!y.domElement?.contains(Me)||Me.closest(".wildlife-creature")){mo();return}Ut=H}function Wa(H){Ut?.pointerId===H.pointerId&&Math.hypot(H.clientX-Ut.clientX,H.clientY-Ut.clientY)>7&&mo()}function Ba(H){if(!Ut||Ut.pointerId!==H.pointerId)return;const Me=Math.hypot(H.clientX-Ut.clientX,H.clientY-Ut.clientY);if(H.defaultPrevented||H.timeStamp-Ut.timeStamp>400||Me>7){mo();return}Ut=null,!A&&co&&co.pointerType===H.pointerType&&H.timeStamp-co.timeStamp<=350&&Math.hypot(co.clientX-H.clientX,co.clientY-H.clientY)<=22?(co=null,Fo()):co=H}function st(H){if(H.target!==t||H.ctrlKey||H.altKey||H.metaKey)return;if(A&&(H.key==="Escape"||H.key.toLowerCase()==="f")){H.preventDefault(),H.stopPropagation(),e.leaveSubject?.();return}if(v()&&H.key.toLowerCase()==="f"){H.preventDefault(),H.repeat||Fo();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","_"].includes(H.key))return;H.preventDefault(),be();const Me=Qt(o.position,y.target),Ee=Me.offset,Oe=H.key==="+"||H.key==="=",Le=H.key==="-"||H.key==="_";Oe||Le?tt(z*(Oe?1/1.13:1.13)):(H.key==="ArrowLeft"&&(Ee.theta-=.12),H.key==="ArrowRight"&&(Ee.theta+=.12),H.key==="ArrowUp"&&(Ee.phi-=.08),H.key==="ArrowDown"&&(Ee.phi+=.08),Ee.phi=ke.clamp(Ee.phi,y.minPolarAngle,y.maxPolarAngle),Ee.radius=ke.clamp(Ee.radius,y.minDistance,y.maxDistance),V(Me,!1));const Ve=ye();e.onKey(`View ${Ve.heading} degrees ${Ve.direction}, elevation ${Ve.elevation} degrees, range ${Ve.distance.toFixed(1)}.`)}y.addEventListener("start",be),y.addEventListener("change",ca),t.addEventListener("keydown",st),t.addEventListener("pointerdown",To),t.addEventListener("pointermove",Wa),t.addEventListener("pointerup",Ba),t.addEventListener("pointercancel",mo);const ut=Vg(t,y,r,e.onLayerStep,()=>z,mt,i?void 0:qt);function Ct(){if(!W)return;const H=Qt(o.position,y.target);A||(r.views[c]={pose:S?.end??H,zoom:z,roster:h,manual:d,shipKey:v()?.key}),r.last={layer:c,pose:H}}de();const Ye=new ResizeObserver(de);Ye.observe(t),Ye.observe(a);for(const H of[re,ue,Se])H&&Ye.observe(H);return{connect(H){y.domElement!==H&&(y.disconnect(),y.connect(H),H===s?He():ye())},focus:Fo,get automaticFlight(){return k},openingSightline(){const{target:H,offset:Me}=se();return{eye:new te().setFromSpherical(Me).add(H),target:H}},switchAboveWater(H){if(!W||!wa(H)||!wa(c))return!1;Ct();const Me=r.views[H];return c=H,k=H==="air",P="",L(!1),d=!!(Me?.manual&&Me.roster===h),z=d&&Me?Me.zoom:Qa[H],we(),V(d&&Me?Me.pose:se(),!0),!0},trackAircraft(){k=!0},reframe(){P=""},recenter(){P="",L(!1),k=c==="air",d=!1,z=Qa[c],we(),V(se(),!0)},follow(H,Me,Ee,Oe,Le,Ve){if(W){if(H!==P&&(P=H,L(H.startsWith("inspect/"),Ee),A&&(z=1),T=!1,j.target.copy(y.target),j.offset.setFromVector3(o.position.clone().sub(y.target)),F=Ve,S=null,B=null,ae=void 0),T){S||(o.position.sub(y.target).add(Me),y.target.copy(Me));return}I.target.copy(Me),I.offset.set(Ee/Math.min(1,Math.max(.34,Q)),Oe,Le),m0(j,I,i?1:(Ve-F)/.72,oe),R(oe),ye()}},findBody(){V(ve(c),!0)},findAurora(){V(Qt(new te(...jo.sky.camera),new te(...jo.sky.target)),!0)},track(H,Me,Ee=1.32){if(!(!W||S&&!Me))if(P&&(P="",L(!1),z=1),Me){S=null;const Oe=H.clone();R({target:Oe,offset:new $s(Me/Math.min(1,Math.max(.34,Q)),Ee,.82)}),ye()}else o.position.sub(y.target).add(H),y.target.copy(H)},refreshFallback:He,get orbitRadius(){return y.getDistance()},useRenderClock(H){Z!==H&&(Z=H,N=null,$&&($>0&&cancelAnimationFrame($),$=0,O()))},forecastSky(H,Me){return!S||S.time===null?!1:(m0(S.start,S.end,(ge-S.time+Me*1e3)/S.duration,he),H.position.setFromSpherical(he.offset).add(he.target),H.lookAt(he.target),!0)},beforeDisplayFrame(H){$===-1&&U(H)},dispose(){Ct(),$>0&&cancelAnimationFrame($),$=0,Ye.disconnect(),K?.paintFallback===ze&&delete K.paintFallback,ut(),t.removeEventListener("keydown",st),t.removeEventListener("pointerdown",To),t.removeEventListener("pointermove",Wa),t.removeEventListener("pointerup",Ba),t.removeEventListener("pointercancel",mo),y.removeEventListener("change",ca),y.removeEventListener("start",be),y.dispose(),s.style.removeProperty("--plot-horizon")}}}function g0({phaseAngle:e,southernHemisphere:t,size:a}){const s=`moon-lit-${Pe.useId().replaceAll(":","")}`,o=nd(e,t),n=(e%360+360)%360,r=n>0&&n<180;return Y.jsxs("svg",{className:`${a==="detail"?"phase-swatch":"low-poly-swatch"} moon-phase-swatch ${r?"waxing":"waning"}`,viewBox:"-1.08 -1.08 2.16 2.16","aria-hidden":"true",focusable:"false","data-dark-side":"transparent",children:[Y.jsx("defs",{children:Y.jsx("clipPath",{id:s,children:Y.jsx("path",{d:o})})}),Y.jsxs("g",{clipPath:`url(#${s})`,children:[Y.jsx("rect",{x:"-1.08",y:"-1.08",width:"2.16",height:"2.16",className:"moon-phase-base"}),Y.jsx("path",{d:"M-1.05 -.2 L-.08 -1.08 L.12 .08 L-.72 .62 Z",className:"moon-phase-facet cool"}),Y.jsx("path",{d:"M-.08 -1.08 L1.08 -.46 L.12 .08 Z",className:"moon-phase-facet bright"}),Y.jsx("path",{d:"M.12 .08 L1.08 -.46 L.8 1.08 L-.18 .76 Z",className:"moon-phase-facet pearl"})]})]})}function Gg({celestial:e,bodyKind:t,time:a,scenarioDate:s,viewHeading:o,currentPhaseContentActive:n,opticalAppearance:r,open:i,onOpenChange:c}){const l=e[t],f=t==="moon"?"Moon":"Sun",u=(l.azimuth-o+540)%360-180,h=Math.round(Math.abs(u)),m=h<=3?"ON CURRENT BEARING":`TURN ${u>0?"RIGHT":"LEFT"} ${h}°`,g=e.clock??(a==="dawn"?"06:00":a==="day"?"13:00":a==="dusk"?"18:00":"23:00"),M=`${Math.abs(e.observer.latitude)}°${e.observer.latitude<0?"S":"N"}, ${Math.abs(e.observer.longitude)}°${e.observer.longitude<0?"W":"E"}`,p=t==="moon"?`; ${Math.round(e.moon.illumination*100)} percent illuminated`:"",w=`${f} altitude ${Math.round(l.altitude)} degrees; azimuth ${Math.round(l.azimuth)} degrees ${xl(l.azimuth)}; ${l.aboveHorizon?"above":"below"} the horizon${p}. ${r}. ${s} at ${g} local time. Observer ${M}.${l.aboveHorizon?"":` ${m}.`}`;return Y.jsxs(Y.Fragment,{children:[Y.jsx("span",{id:"sky-model-note",className:"visually-hidden",children:w}),Y.jsxs("div",{id:"plot-celestial",className:"sky-readout","data-expanded":i?"true":"false","data-current-phase":n?"true":"false",role:"group","aria-label":`${f} position recap`,children:[Y.jsxs("button",{className:"sky-readout-toggle",type:"button","aria-expanded":i,"aria-controls":i?"sky-readout-details":void 0,"aria-label":`${i?"Close":"Show"} ${f} position recap`,onClick:()=>c(!i),children:[t==="moon"?Y.jsx(g0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"compact"}):Y.jsx("i",{className:"low-poly-swatch sun","aria-hidden":"true"}),Y.jsxs("span",{className:"sky-readout-label-long",children:[f.toUpperCase()," ",l.aboveHorizon?"POSITION":"BELOW"]}),Y.jsx("span",{className:"sky-readout-label-short",children:"SKY DATA"}),Y.jsx("b",{"aria-hidden":"true",children:i?"−":"+"})]}),i&&Y.jsxs("div",{id:"sky-readout-details",className:"sky-readout-details",children:[Y.jsxs("div",{className:"sky-mini","aria-hidden":"true",children:[Y.jsx("span",{children:"N"}),Y.jsx("span",{children:"E"}),Y.jsx("span",{children:"S"}),Y.jsx("span",{children:"W"}),Y.jsx("span",{children:"N"}),Y.jsx("i",{}),Y.jsx("b",{className:`${l.aboveHorizon?"":"below"}${e.observer.latitude<0?" southern":""}`,style:{left:`${l.azimuth/360*100}%`,bottom:`${Math.max(3,Math.min(91,l.altitude/90*88+3))}%`},children:t==="moon"?Y.jsx(g0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"compact"}):Y.jsx("i",{className:"low-poly-swatch sun"})})]}),t==="moon"&&Y.jsx(g0,{phaseAngle:e.moon.phaseAngle,southernHemisphere:e.observer.latitude<0,size:"detail"}),Y.jsxs("div",{className:"sky-readout-copy",children:[Y.jsx("strong",{children:t==="moon"?e.moon.phaseName:f}),Y.jsxs("span",{children:[f," altitude ",Math.round(l.altitude),"° · azimuth ",Math.round(l.azimuth),"° ",xl(l.azimuth)," · ",l.aboveHorizon?"above":"below"," horizon",t==="moon"?` · ${Math.round(e.moon.illumination*100)}% lit`:""]}),Y.jsx("span",{children:r}),!l.aboveHorizon&&Y.jsxs("span",{className:"sky-direction",children:[Y.jsx("b",{"aria-hidden":"true",style:{transform:`rotate(${u}deg)`},children:"↑"}),m]}),Y.jsxs("small",{children:[s," · ",g," local time · observer ",M]})]})]})]})]})}const Hg=`
  varying vec2 frameUV;
  void main(){
    frameUV = position.xy * .5 + .5;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,ah=`
  varying vec2 frameUV;
  uniform sampler2D zMap;
  uniform vec2 lens;
  // Perspective depth varies linearly in reciprocal distance. The two
  // coefficients turn it directly into signed defocus in focus-band units.
  float defocus(vec2 p) {
    return lens.x + texture2D(zMap, p).x * lens.y;
  }
`,Xg=ah+`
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
`,Kg=ah+`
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
`;class Zg{constructor(t){this.renderer=t;const a=t.getContext(),s=Math.min(4,t.capabilities.maxSamples),n=a.getInternalformatParameter(a.RENDERBUFFER,a.SRGB8_ALPHA8,a.SAMPLES)?.includes(s)?Z0:ou;this.frame=new _s(1,1,{colorSpace:n,samples:s,depthTexture:new M0(1,1,au)}),this.horizontal=new _s(1,1,{colorSpace:n,depthBuffer:!1}),this.vertical=new _s(1,1,{colorSpace:n,depthBuffer:!1}),this.passes=[this.frame,this.horizontal,this.vertical];const r={vertexShader:Hg,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:k0},i={lens:{value:this.lens},zMap:{value:this.frame.depthTexture}};this.blur=new yt({...r,fragmentShader:Xg,uniforms:{...i,source:{value:this.frame.texture},strideUV:{value:this.stride},secondPass:{value:!1}}}),this.composite=new yt({...r,fragmentShader:Kg,uniforms:{...i,strength:{value:1},sharp:{value:this.frame.texture},diffuseLight:{value:this.vertical.texture}}});const c=new pt;c.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new Ne(c,this.blur),this.quad.frustumCulled=!1,this.screen.add(this.quad)}renderer;frame;horizontal;vertical;passes;size=new Ft;lens=new Ft;stride=new Ft;blur;composite;screen=new La;camera=new Hi;quad;failed=!1;render(t,a,s,o){const n=this.renderer,{x:r,y:i}=n.getDrawingBufferSize(this.size);if(this.failed||n.getRenderTarget()||!(r&&i&&s>a.near&&o>0)){n.render(t,a);return}const c=this.frame.width!==r||this.frame.height!==i;this.frame.setSize(r,i),this.horizontal.setSize(Math.ceil(r/2),Math.ceil(i/2)),this.vertical.setSize(this.horizontal.width,this.horizontal.height);const l=s/o;this.composite.uniforms.strength.value=1-ke.smoothstep(l,12,21.5),this.lens.set(l*(1-s/a.near),l*s*(1/a.near-1/a.far));const f=ke.clamp(Math.min(r,i)*.00265,1.25,3.35),u=n.autoClear,h=n.getContext();try{n.autoClear=!0;for(const m of this.passes){if(n.setRenderTarget(m),c&&h.checkFramebufferStatus(h.FRAMEBUFFER)!==h.FRAMEBUFFER_COMPLETE){this.failed=!0;break}if(m===this.frame)n.render(t,a);else{const g=m===this.vertical;this.stride.set(g?0:f/r,g?f/i:0),this.blur.uniforms.secondPass.value=g,this.blur.uniforms.source.value=g?this.horizontal.texture:this.frame.texture,this.quad.material=this.blur,n.render(this.screen,this.camera)}}}finally{n.setRenderTarget(null),n.autoClear=u}this.failed?n.render(t,a):(this.quad.material=this.composite,n.render(this.screen,this.camera))}dispose(){this.frame.dispose(),this.horizontal.dispose(),this.vertical.dispose(),this.quad.geometry.dispose(),this.blur.dispose(),this.composite.dispose()}}const Qg=`
  varying vec2 vUv;
  void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,sh=`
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
  ${sh}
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
`,gn=128,nh=`
  flat varying vec4 uSourceBounds;
  flat varying vec4 uSlopes;
  flat varying vec2 uCaptureRect;
  flat varying float uReference;
  flat varying vec3 uRadius, uMip, uUnit, uWide;
  flat varying float uGain;
  flat varying float uSourceNear;
  flat varying vec4 uClamp;
`,Bi=ia.flatMap((e,t)=>t===0||e.y!==ia[t-1].y?[t]:[]),V0=Math.max(...ia.map(e=>Math.max(Math.abs(e.x),Math.abs(e.y)))),jt=Bi.length,Ea=1/(ia[Bi[1]].y-ia[0].y),os=-ia[0].y*Ea,o3=`
  attribute vec4 tileBounds;
  attribute vec4 tileData;
  attribute vec4 tileSlopes;
  attribute vec3 tileLight;
  uniform vec2 uSourceSize;
  uniform vec3 uSigmaRatios;
  uniform vec2 uFullSize;
  ${nh}
  void main() {
    uSourceBounds = tileBounds;
    uSlopes=tileSlopes;
    uCaptureRect = tileData.xy;
    // The three radii, sparse levels, and valid texture rectangle
    // belong to the emitter. Their values are constant over this tile.
    uReference = tileLight.x;
    uRadius = uReference * uSigmaRatios;
    uUnit = ${Ea}. / max(uRadius,vec3(.001));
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
      }`;return a+t}const Ni=[],rs=[];Bi.forEach((e,t)=>{Ni.push(rs.length/is);const s=(Bi[t+1]??ia.length)-e,o=Math.ceil(s/is);for(let n=0;n<o;n++){const r=e+Math.round(s*n/o),i=e+Math.round(s*(n+1)/o);for(let c=r;c<r+is;c++)rs.push(c<i?ia[c]:{...ia[i-1],weight:0})}});const ih=rs.length,Is=ih/is,Cf=Ni.map(e=>(1<<e)-1).concat(2**Is-1);function Df(e){return`
      // Walk only groups that survive all support tests. Isolating the
      // lowest bit produces an exact power of two. The float exponent
      // gives its index in GLSL ES 3.00 without a search or logarithm.
      for(int hits=columns;hits!=0;hits&=hits-1){
        int k=(floatBitsToInt(float(hits & -hits))>>23)-127;
        ${a3(e)}
      }`}const Oi=Math.max(...ia.map(e=>(Math.abs(e.x)+Math.abs(e.y))*Ea)),Io=2*Oi+1;function Fa(e,t){const a=e===0?jt:Io,s=e===0?os:Oi;return Array.from({length:a+1},(o,n)=>{let r=0;for(let i=0;i<ih;i++){const c=rs[i],l=(c.x+e*c.y)*Ea+s;(t?l>=n:l<n)&&(r|=1<<Math.floor(i/is))}return r})}const s3=Float32Array.from(rs,e=>e.x),n3=Float32Array.from({length:Is},(e,t)=>rs[t*is].y),i3=Float32Array.from(rs,e=>e.weight);function Ff(e){const t=Array.from({length:e},(i,c)=>c),a=i=>i===0?"a":"a+"+2*i+".*stepUv",s=t.map(i=>t.map(c=>`textureLod(uEmission,vec2((${a(c)}).x,(${a(i)}).y),level).a`)),o=e-1;function n(i,c,l,f){return t.map(u=>{const h=u>0?`${c}[lower${f}[${u-1}]]`:"",m=u<o?`${l}[upper${f}[${u}]]`:"";return`int ${i}${u}=${[h,m].filter(Boolean).join("&")};`}).join(`
    `)}const r=t.slice(0,-1).map(i=>2*i+".").join(",");return`
    vec${o} offsets=vec${o}(${r})*cell;
    vec${o} xs=seam.x+offsets,ys=seam.y+offsets;
    ivec${o} lowerX=ivec${o}(clamp(ceil((xs-.51)*unit)+${os}.,0.,${jt}.));
    ivec${o} upperX=ivec${o}(clamp(floor((xs+.51)*unit)+${os+1}.,0.,${jt}.));
    ivec${o} lowerY=ivec${o}(clamp(ceil((ys-.51)*unit)+${os}.,0.,${jt}.));
    ivec${o} upperY=ivec${o}(clamp(floor((ys+.51)*unit)+${os+1}.,0.,${jt}.));
    ${n("x","left","right","X")}
    ${n("y","above","below","Y")}
    groups=${s.map((i,c)=>`(y${c} & (${i.map((l,f)=>`(x${f} & -int(${l}>0.))`).join("|")}))`).join(`
           |`)};
  `}const r3=`
  precision highp float;
  uniform sampler2D uEmission;
  uniform sampler2D uSourceDepth;
  uniform sampler2D uSceneDepth;
  uniform vec2 uFullSize;
  uniform vec2 uSourceSize;
  uniform vec2 uNearFar;
  ${nh}
  uniform vec3 uSigmaRatios;
  uniform vec3 uWeights;
  uniform vec4 uTapX[${Is}];
  uniform float uTapY[${Is}];
  uniform vec4 uTapW[${Is}];
  ${sh}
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
    const int left[${jt+1}] = int[${jt+1}](${Fa(0,!0).join(",")});
    const int right[${jt+1}] = int[${jt+1}](${Fa(0,!1).join(",")});
    // Horizontal groups cannot cross a row boundary. The sentinels
    // at either end handle cuts outside the disk.
    const int below[${jt+1}] = int[${jt+1}](${Cf.join(",")});
    const int above[${jt+1}] = int[${jt+1}](${Ni.map(e=>-1<<e).concat(0).join(",")});
    vec2 seam=corner+cell-(gl_FragCoord.xy-uCaptureRect);
    if(wide>0.) {
      ${Ff(5)}
    } else {
      ${Ff(3)}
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
      const int firstGroup[${jt+1}] = int[${jt+1}](${Ni.join(",")},${Is});
      float rowRadius = max(radius, 0.001);
      const int fromLeft[${jt+1}] = int[${jt+1}](${Fa(0,!0).join(",")});
      const int fromRight[${jt+1}] = int[${jt+1}](${Fa(0,!1).join(",")});
      vec2 low = (uSourceBounds.xy - gl_FragCoord.xy - 0.5) * ${Ea.toFixed(1)} / rowRadius;
      vec2 high = (uSourceBounds.zw - gl_FragCoord.xy + 0.5) * ${Ea.toFixed(1)} / rowRadius;
      ivec2 first = ivec2(clamp(ceil(low) + ${os.toFixed(1)}, 0., ${jt.toFixed(1)}));
      ivec2 last = ivec2(clamp(floor(high) + ${(os+1).toFixed(1)}, 0., ${jt.toFixed(1)}));
      int columns = groups & fromLeft[first.x] & fromRight[last.x];
      // A half-pixel of rounding on each axis gives a one-pixel guard
      // on the diagonals. Reject a group only if all four taps miss.
      const int riseLo[${Io+1}] = int[${Io+1}](${Fa(1,!0).join(",")});
      const int riseHi[${Io+1}] = int[${Io+1}](${Fa(1,!1).join(",")});
      const int fallLo[${Io+1}] = int[${Io+1}](${Fa(-1,!0).join(",")});
      const int fallHi[${Io+1}] = int[${Io+1}](${Fa(-1,!1).join(",")});
      vec2 lo=(uSlopes.xy-diag-1.)*${Ea}./rowRadius;
      vec2 hi=(uSlopes.zw-diag+1.)*${Ea}./rowRadius;
      ivec2 beginD=ivec2(clamp(ceil(lo)+${Oi}.,0.,${Io}.));
      ivec2 endD=ivec2(clamp(floor(hi)+${Oi+1}.,0.,${Io}.));
      columns &= riseLo[beginD.x] & riseHi[endD.x] & fallLo[beginD.y] & fallHi[endD.y];
      const int belowRow[${jt+1}] = int[${jt+1}](${Cf.join(",")});
      columns &= (-1 << firstGroup[first.y]) & belowRow[last.y];
      // Clear destination depth always passes the occlusion test. Branch
      // once per band so these pixels never issue any source-depth reads.
      // A far object even one depth unit away from clear uses the full path.
      if(destinationDepth>=1.) {
        ${Df(!1)}
      } else {
        ${Df(!0)}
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
`;function Tf(e,t,a){const s=Math.ceil(a/4);return t>=e&&t<=a&&t-e<s*1.5?t:Math.min(a,Math.ceil(e/s)*s)}function zi(e,t,a=Fd,s=!1){const o=new _s(1,1,{type:a,format:H0,minFilter:xa,magFilter:xa,depthBuffer:e,stencilBuffer:s,samples:t});return o.texture.colorSpace=ou,o.texture.generateMipmaps=!1,e&&(o.depthTexture=s?new M0(1,1,Id,void 0,void 0,void 0,void 0,void 0,void 0,_d):new M0(1,1,au),o.depthTexture.minFilter=Al,o.depthTexture.magFilter=Al),o}class l3{constructor(t,a){this.renderer=t,this.supported=t.extensions.has("EXT_color_buffer_float")&&t.getContext().getContextAttributes()?.alpha===!0;const s=Math.min(4,t.capabilities.maxSamples),o=t.getContext().getContextAttributes()?.stencil===!0;this.base=zi(!0,s,$d,o),this.emission=zi(!0,s),this.accumulation=zi(!1,0),this.displayBase.colorSpace=zl,this.triangle=new pt,this.triangle.setAttribute("position",new Qe([-1,-1,0,3,-1,0,-1,3,0],3)),this.glowMaterial=new yt({vertexShader:o3,fragmentShader:r3,uniforms:{uEmission:{value:this.emission.texture},uSourceDepth:{value:this.emission.depthTexture},uSceneDepth:{value:this.base.depthTexture},uFullSize:{value:this.fullSize},uSourceSize:{value:this.sourceSize},uNearFar:{value:this.nearFar},uSigmaRatios:{value:new te().fromArray(Ot.sigmaRatios)},uWeights:{value:new te().fromArray(Ot.weights)},uTapX:{value:s3},uTapY:{value:n3},uTapW:{value:i3}},depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1,blending:X0,blendSrc:Rs,blendDst:Rs,blendEquation:Rd,blendSrcAlpha:Rs,blendDstAlpha:Rs,blendEquationAlpha:Td}),this.compositeMaterial=new yt({vertexShader:Qg,fragmentShader:c3,uniforms:{uBase:{value:this.displayBase},uGlow:{value:this.accumulation.texture},uBaseOrigin:{value:this.copyOrigin},uFullSize:{value:this.fullSize},uKnee:{value:Ot.luminanceKnee},uCeiling:{value:Ot.luminanceCeiling}},depthTest:!1,depthWrite:!1,blending:k0,toneMapped:!1}),this.quads.setAttribute("position",new Qe([0,0,0,1,0,0,1,1,0,0,1,0],3)),this.quads.setIndex([0,1,2,0,2,3]),this.quads.setAttribute("tileBounds",this.bounds.setUsage(nt)),this.quads.setAttribute("tileData",this.tileData.setUsage(nt)),this.quads.setAttribute("tileLight",this.light.setUsage(nt)),this.quads.setAttribute("tileSlopes",this.slopes.setUsage(nt));const n=new Ne(this.quads,this.glowMaterial);n.frustumCulled=!1,this.pageScene.add(n),this.screenMesh=new Ne(this.triangle,this.compositeMaterial),this.screenMesh.frustumCulled=!1,this.screenScene.add(this.screenMesh),this.captureScene.matrixWorldAutoUpdate=!1,this.pageScene.matrixWorldAutoUpdate=!1,this.screenScene.matrixWorldAutoUpdate=!1,this.subjects=[],this.setSubjects(a)}renderer;status="off";renderedSubjects=0;skippedForBudget=0;subjects;captureMaterials=[];captureMaterialCount=0;base;emission;accumulation;displayBase=new b0(1,1);triangle;screenScene=new La;screenCamera=new Hi;captureScene=new La;batches=[];pageScene=new La;quads=new Vf;bounds=new wo(new Float32Array(gn*4),4);tileData=new wo(new Float32Array(gn*4),4);light=new wo(new Float32Array(gn*3),3);slopes=new wo(new Float32Array(gn*4),4);streams=[this.bounds,this.tileData,this.light,this.slopes];ranges=new WeakMap;upload(t,a){if(t.clearUpdateRanges(),a<t.count){let s=this.ranges.get(t);s||(s={start:0,count:0},this.ranges.set(t,s)),s.count=a*t.itemSize,t.updateRanges.push(s)}t.needsUpdate=!0}screenMesh;glowMaterial;compositeMaterial;supported;fullSize=new Ft;sourceSize=new Ft(1,1);nearFar=new Ft;captureRect=new It;point=new te;partProjection=new Mt;center=new te;worldScale=new te;referenceSize=new te;worldBox=new qs;scratchBox=new qs;previousViewport=new It;previousScissor=new It;previousClearColor=new Ie;copyOrigin=new Ft;screenArea=new It;displayCut=new It;hull=bu();referencePoints=Array.from({length:8},()=>new Ft);disposed=!1;depths=[Y0,Ys,Vt].map(t=>new Vi({side:t,colorWrite:!1}));hidden=new At({visible:!1});depthSwaps=[];depthScene=null;prepareDepth(t){this.depthScene!==t&&(this.depthScene=t,this.depthSwaps.length=0,t.traverse(a=>{if(!(a instanceof Ne||a instanceof _a||a instanceof tu))return;const s=a.material;if(!(Array.isArray(s)||!a.layers.mask)){if(!s.depthWrite||!s.depthTest)this.depthSwaps.push({mesh:a,original:s,depth:this.hidden});else if(a instanceof Ne&&s.visible&&!s.alphaTest&&!s.alphaHash&&!s.polygonOffset&&(s instanceof At||s instanceof ra)&&!("displacementMap"in s&&s.displacementMap)){const o=a.name==="low-poly-water",n=o?a.customDepthMaterial:ip(s);(n||o||s.onBeforeCompile===Ld.prototype.onBeforeCompile)&&this.depthSwaps.push({mesh:a,original:s,depth:n??this.depths[s.side]})}}}));for(const{mesh:a,depth:s,original:o}of this.depthSwaps)a.material=o.visible?s:this.hidden}displayCopyVerified=!1;displayCopyFailed=!1;displayResolve="untried";sourceTargets=[];pendingSources=[];sourceTargetPixels=0;sourceUseSerial=0;setSubjects(t){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");this.clearSubjects();const a=new Map,s=new Set;for(const o of new Set(t)){const n=o.userData.dreamEmission;if(!n?.profile.enabled)continue;const r={root:o,runtime:n,parts:[],captureRect:new It,sourceBounds:new It,slopes:new It,nearestDepth:0,reference:0,maskLimit:-1};this.subjects.push(r);for(const i of n.parts){const c=i.material;if(c.map||c.alphaMap||c.alphaTest)continue;const l=[i.mesh.geometry.id,c.side,+c.vertexColors,+c.fog].join("/"),f=a.get(l);f?(f.length===1&&s.add(f[0].source),s.add(i),f.push({subject:r,source:i})):a.set(l,[{subject:r,source:i}])}}for(const o of this.subjects)for(const n of o.runtime.parts){if(s.has(n))continue;o.scene||(o.scene=new La,o.scene.visible=!1,this.captureScene.add(o.scene));const{material:r,tile:i}=this.acquireCaptureMaterial(n),c=new Ne(n.mesh.geometry,r);c.matrixAutoUpdate=!1,c.frustumCulled=!1,o.scene.add(c),o.parts.push({source:n,visible:!1,proxy:c,material:r,tile:i})}for(const o of a.values()){if(o.length<2)continue;const n=o[0].source,{material:r}=this.acquireCaptureMaterial(n),i=new Xt(n.mesh.geometry,r,o.length);r.color.setRGB(1,1,1),r.opacity=1,i.instanceColor=new wo(new Float32Array(o.length*3),3).setUsage(nt),i.instanceMatrix.setUsage(nt),i.frustumCulled=!1,i.boundingSphere=new $o,i.count=0,this.captureScene.add(i),this.batches.push(i);for(const{subject:c,source:l}of o)c.parts.push({source:l,visible:!1,batch:i})}}acquireCaptureMaterial(t){let a=this.captureMaterials[this.captureMaterialCount++];if(!a){const n=new At({transparent:!0,blending:k0,depthWrite:!0,toneMapped:!1});a={material:n,tile:new It},this.captureMaterials.push(a);const r=a;n.onBeforeCompile=i=>{r.uniforms=i.uniforms,i.uniforms.uSceneDepth={value:this.base.depthTexture},i.uniforms.uFullSize={value:this.fullSize},i.uniforms.uCaptureRect={value:r.tile},i.uniforms.uPageSize={value:this.sourceSize},i.vertexShader=i.vertexShader?.replace("#include <common>",`#include <common>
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
${t3}`)},n.customProgramCacheKey=()=>"ndcg-atlas-source-v2"}const{material:s}=a,o=t.material;return s.color.copy(o.color),s.map=o.map,s.alphaMap=o.alphaMap,s.alphaTest=o.alphaTest,s.opacity=o.opacity,s.vertexColors=o.vertexColors,s.side=o.side,s.fog=o.fog,s.needsUpdate=!0,a}projectedReference(t,a){const{root:s,runtime:o}=t;this.center.copy(o.referenceSphere.center).applyMatrix4(s.matrixWorld).applyMatrix4(a.matrixWorldInverse),this.worldScale.setFromMatrixScale(s.matrixWorld);const n=Math.max(Math.abs(this.worldScale.x),Math.abs(this.worldScale.y),Math.abs(this.worldScale.z)),r=o.referenceSphere.radius*2*n,i=kp(r,-this.center.z,a.projectionMatrix.elements[5],this.fullSize.y);if(!i)return 0;o.referenceBox.getSize(this.referenceSize);const c=Math.abs(this.referenceSize.x*this.worldScale.x),l=Math.abs(this.referenceSize.y*this.worldScale.y),f=Math.abs(this.referenceSize.z*this.worldScale.z);for(let h=0;h<8;h++){if(this.point.set(h&1?o.referenceBox.max.x:o.referenceBox.min.x,h&2?o.referenceBox.max.y:o.referenceBox.min.y,h&4?o.referenceBox.max.z:o.referenceBox.min.z).applyMatrix4(s.matrixWorld).applyMatrix4(a.matrixWorldInverse),-this.point.z<=a.near)return 0;this.point.applyMatrix4(a.projectionMatrix),this.referencePoints[h].set((this.point.x*.5+.5)*this.fullSize.x,(this.point.y*.5+.5)*this.fullSize.y)}const u=Sp(this.referencePoints,this.hull);return zp(i,u,c,l,f,r)}prepareSubject(t,a){const s=t.root;if(!Ol(s))return 0;this.worldBox.makeEmpty();let o=0;t.maskLimit=4;for(const z of t.parts){const S=z.source.material;z.visible=Ol(z.source.mesh)&&S.visible&&S.opacity>0,z.batch||(z.proxy.visible=z.visible),z.visible&&((S.opacity<.5||S.map||S.alphaMap||S.vertexColors&&z.source.mesh.geometry.getAttribute("color")?.itemSize===4)&&(t.maskLimit=-1),o++,z.batch||(z.proxy.matrixWorld.copy(z.source.mesh.matrixWorld),z.material.color.copy(S.color),z.material.opacity=S.opacity),z.source.mesh.geometry.boundingBox&&(this.scratchBox.copy(z.source.mesh.geometry.boundingBox).applyMatrix4(z.source.mesh.matrixWorld),this.worldBox.union(this.scratchBox)))}if(!o||this.worldBox.isEmpty())return 0;const n=this.projectedReference(t,a);if(!Number.isFinite(n)||n<=0)return 0;let r=1/0,i=-1/0,c=1/0,l=-1/0,f=1/0;for(let z=0;z<8;z++){if(this.point.set(z&1?this.worldBox.max.x:this.worldBox.min.x,z&2?this.worldBox.max.y:this.worldBox.min.y,z&4?this.worldBox.max.z:this.worldBox.min.z).applyMatrix4(a.matrixWorldInverse),-this.point.z<=a.near)return this.skippedForBudget++,0;f=Math.min(f,-this.point.z),this.point.applyMatrix4(a.projectionMatrix);const S=(this.point.x*.5+.5)*this.fullSize.x,k=(this.point.y*.5+.5)*this.fullSize.y;r=Math.min(r,S),i=Math.max(i,S),c=Math.min(c,k),l=Math.max(l,k)}const u=Ot.supportSigmas*Ot.sigmaRatios[2]*n+2;if(r=Math.floor(r-u),c=Math.floor(c-u),i=Math.ceil(i+u),l=Math.ceil(l+u),i<=0||l<=0||r>=this.fullSize.x||c>=this.fullSize.y)return 0;const h=i-r,m=l-c,g=Math.min(Pi.maxSourceTextureSize,this.renderer.capabilities.maxTextureSize);if(h>g||m>g)return this.skippedForBudget++,0;this.captureRect.set(r,c,h,m),t.captureRect.copy(this.captureRect);let M=1/0,p=1/0,w=-1/0,v=-1/0,x=1/0,b=-1/0,y=1/0,d=-1/0;for(const{source:z,visible:S}of t.parts){if(!S)continue;const k=z.mesh.geometry.boundingBox;if(k){this.partProjection.multiplyMatrices(a.matrixWorldInverse,z.mesh.matrixWorld).premultiply(a.projectionMatrix);for(let P=0;P<8;P++){this.point.set(P&1?k.max.x:k.min.x,P&2?k.max.y:k.min.y,P&4?k.max.z:k.min.z).applyMatrix4(this.partProjection);const A=(this.point.x*.5+.5)*this.fullSize.x,D=(this.point.y*.5+.5)*this.fullSize.y;x=Math.min(x,A+D),b=Math.max(b,A+D),y=Math.min(y,A-D),d=Math.max(d,A-D),M=Math.min(M,this.point.x),w=Math.max(w,this.point.x),p=Math.min(p,this.point.y),v=Math.max(v,this.point.y)}}}return t.sourceBounds.set((M*.5+.5)*this.fullSize.x-2,(p*.5+.5)*this.fullSize.y-2,(w*.5+.5)*this.fullSize.x+2,(v*.5+.5)*this.fullSize.y+2),t.slopes.set(x-4,y-4,b+4,d+4),t.nearestDepth=f,n}acquireSourceTarget(t,a){const s=t*a,o=Pi.maxSourceTextureSize**2;if(s>o)return null;for(const i of this.sourceTargets)if(!(i.used||i.target.width!==t||i.target.height!==a))return i.used=!0,i.lastUsed=++this.sourceUseSerial,i;for(;this.sourceTargetPixels+s>o;){let i=-1;for(let l=0;l<this.sourceTargets.length;l++){const f=this.sourceTargets[l];!f.used&&(i<0||f.lastUsed<this.sourceTargets[i].lastUsed)&&(i=l)}if(i<0)return null;const[c]=this.sourceTargets.splice(i,1);this.sourceTargetPixels-=c.target.width*c.target.height,c.target.dispose()}const n=zi(!0,this.emission.samples);Math.max(t,a)<=512&&(n.texture.generateMipmaps=!0,n.texture.minFilter=Ed),n.setSize(t,a);const r={target:n,used:!0,lastUsed:++this.sourceUseSerial};return this.sourceTargets.push(r),this.sourceTargetPixels+=s,r}flushPage(t,a,s){const o=this.pendingSources.length;if(!o)return;const n=this.acquireSourceTarget(a,s);if(!n)throw new Error("Validated glow atlas exceeds allocation ceiling");const r=this.renderer;this.sourceSize.set(a,s);for(const i of this.batches)i.count=0,i.colorsChanged=!1;for(let i=0;i<o;i++){const c=this.pendingSources[i];this.tileData.setW(i,n.target.texture.generateMipmaps?c.maskLimit:-1);const l=this.tileData.getX(i),f=this.tileData.getY(i);c.scene&&(c.scene.visible=!0);for(const u of c.parts){if(!u.visible)continue;const h=u.batch;if(!h){u.tile.set(l,f,a,s);continue}const m=h.count++;h.setMatrixAt(m,u.source.mesh.matrixWorld);const g=h.instanceMatrix.array;g[m*16+3]=l,g[m*16+7]=f,g[m*16+11]=u.source.material.opacity;const M=u.source.material.color,p=h.instanceColor;(p.getX(m)!==Math.fround(M.r)||p.getY(m)!==Math.fround(M.g)||p.getZ(m)!==Math.fround(M.b))&&(p.setXYZ(m,M.r,M.g,M.b),h.colorsChanged=!0)}}for(const i of this.batches)i.visible=i.count>0,i.visible&&(this.upload(i.instanceMatrix,i.count),i.colorsChanged&&this.upload(i.instanceColor,i.count));try{r.setRenderTarget(n.target),r.autoClear=!0,r.render(this.captureScene,t),r.autoClear=!1,r.setRenderTarget(this.accumulation),this.renderedSubjects===0&&r.clear(!0,!1,!1),this.glowMaterial.uniforms.uEmission.value=n.target.texture,this.glowMaterial.uniforms.uSourceDepth.value=n.target.depthTexture,this.quads.instanceCount=o;for(const i of this.streams)this.upload(i,o);r.render(this.pageScene,this.screenCamera),this.renderedSubjects+=o}finally{for(const i of this.pendingSources)i.scene&&(i.scene.visible=!1);this.pendingSources.length=0,n.used=!1}}drawPages(t,a){this.captureScene.fog=t.fog;let s=0,o=0,n=0,r=0;const i=Math.min(512,this.renderer.capabilities.maxTextureSize);for(const c of this.subjects){const l=t.matrixWorldAutoUpdate?this.prepareSubject(c,a):c.reference;if(!l)continue;const f=c.sourceBounds,u=Math.max(c.captureRect.x,Math.floor(f.x)-1),h=Math.max(c.captureRect.y,Math.floor(f.y)-1),m=Math.min(c.captureRect.x+c.captureRect.z,Math.ceil(f.z)+1)-u,g=Math.min(c.captureRect.y+c.captureRect.w,Math.ceil(f.w)+1)-h;s+m>i&&(o+=n,s=0,n=0);const M=this.pendingSources.length;M&&(M>=gn||o+g>i||m>i||r>i)&&(this.flushPage(a,ke.ceilPowerOfTwo(r),ke.ceilPowerOfTwo(o+n)),s=o=n=r=0);const p=this.pendingSources.length,w=Ot.supportSigmas*Ot.sigmaRatios[2]*l;c.slopes.toArray(this.slopes.array,p*4),this.bounds.setXYZW(p,f.x,f.y,f.z,f.w),this.tileData.setXYZW(p,u-s,h-o,w,0),this.light.setXYZ(p,l,c.runtime.profile.haloStrength*c.runtime.haloFactor,c.nearestDepth),this.pendingSources.push(c),s+=m,n=Math.max(n,g),r=Math.max(r,s)}this.flushPage(a,ke.ceilPowerOfTwo(r),ke.ceilPowerOfTwo(o+n))}setBaseSamples(t){this.base.samples!==t&&(this.base.dispose(),this.base.samples=t)}resolveDisplay(t,a){if(this.displayResolve==="unsupported")return!1;const s=this.renderer,o=s.getContext();if(!("blitFramebuffer"in o)||this.displayResolve==="untried"&&(o.getParameter(o.SAMPLES)!==Math.min(4,s.capabilities.maxSamples)||o.getParameter(o.DEPTH_BITS)!==24))return this.displayResolve="unsupported",!1;s.render(t,a),this.setBaseSamples(0);const n=this.screenArea,r=n.x,i=n.y,c=r+n.z,l=i+n.w;s.setRenderTarget(this.base);try{o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.blitFramebuffer(r,i,c,l,r,i,c,l,o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT,o.NEAREST)}finally{s.setRenderTarget(null)}return this.displayResolve==="untried"&&(this.displayResolve=o.getError()===o.NO_ERROR?"supported":"unsupported"),!0}copyDisplay(){const t=this.screenArea,a=this.fullSize.x,s=this.fullSize.y,o=Tf(t.z,this.displayBase.image.width,a),n=Tf(t.w,this.displayBase.image.height,s);if(this.copyOrigin.set(Math.min(t.x,a-o),Math.min(t.y,s-n)),(this.displayBase.image.width!==o||this.displayBase.image.height!==n)&&(this.displayBase.dispose(),this.displayBase=new b0(o,n),this.displayBase.colorSpace=zl,this.displayCopyVerified=!1),this.compositeMaterial.uniforms.uBase.value=this.displayBase,this.renderer.copyFramebufferToTexture(this.displayBase,this.copyOrigin),!this.displayCopyVerified){const r=this.renderer.getContext();if(r.getError()!==r.NO_ERROR)return this.displayCopyFailed=!0,this.status="core-only-capability",!1;this.displayCopyVerified=!0}return!0}render(t,a,s){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");const o=this.renderer;if(this.renderedSubjects=0,this.skippedForBudget=0,o.getDrawingBufferSize(this.fullSize),this.fullSize.x<1||this.fullSize.y<1){this.status="off";return}const n=o.getRenderTarget()===null&&o.outputColorSpace===Z0;if(!this.subjects.length||!this.supported||this.displayCopyFailed||!n||this.fullSize.x*this.fullSize.y>Pi.maxBufferPixels){this.status=this.subjects.length?!this.supported||this.displayCopyFailed||!n?"core-only-capability":"core-only-budget":"off",o.render(t,a);return}const r=this.fullSize.x,i=this.fullSize.y,c=this.screenArea.set(0,0,r,i);if(!t.matrixWorldAutoUpdate){let M=1/0,p=-1/0,w=1/0,v=-1/0;for(const x of this.subjects){if(x.reference=this.prepareSubject(x,a),!x.reference)continue;const b=x.sourceBounds,y=Ot.supportSigmas*Ot.sigmaRatios[2]*x.reference+2;M=Math.min(M,b.x-y),w=Math.min(w,b.y-y),p=Math.max(p,b.z+y),v=Math.max(v,b.w+y)}if(M=Math.max(0,Math.floor(M)),w=Math.max(0,Math.floor(w)),p=Math.min(r,Math.ceil(p)),v=Math.min(i,Math.ceil(v)),M>=p||w>=v){this.status=this.skippedForBudget?"core-only-budget":"sampled-radial-native-color",o.render(t,a);return}c.set(M,w,p-M,v-w)}const l=o.getRenderTarget();o.getViewport(this.previousViewport),o.getScissor(this.previousScissor),o.getClearColor(this.previousClearColor);const f=o.getScissorTest(),u=o.getClearAlpha(),h=o.autoClear,m=o.toneMapping;this.status="sampled-radial-native-color";const g=c.z<r||c.w<i;if(this.base.setSize(r,i),this.accumulation.setSize(r,i),this.base.scissorTest=this.accumulation.scissorTest=g,g){this.base.scissor.copy(c);const M=Math.max(0,c.x-1),p=Math.max(0,c.y-1);this.accumulation.scissor.set(M,p,Math.min(r,c.x+c.z+1)-M,Math.min(i,c.y+c.w+1)-p)}this.nearFar.set(a.near,a.far);try{o.setScissorTest(!1);const M=this.resolveDisplay(t,a);if(o.autoClear=!0,o.toneMapping=jd,this.displayResolve!=="supported"){this.setBaseSamples(Math.min(4,o.capabilities.maxSamples)),o.setRenderTarget(this.base);const p=s?.visible,w=o.shadowMap?.enabled;w&&(o.shadowMap.enabled=!1),this.prepareDepth(t);try{s&&(s.visible=!1),o.render(t,a)}finally{for(const{mesh:v,original:x}of this.depthSwaps)v.material=x;w&&(o.shadowMap.enabled=!0),s&&p!==void 0&&(s.visible=p)}}if(o.setClearColor(0,0),o.autoClear=!1,this.drawPages(t,a),this.skippedForBudget>0&&(this.status=this.renderedSubjects>0?"partial-core-only-budget":"core-only-budget"),o.setScissorTest(!1),o.setRenderTarget(l),o.setViewport(this.previousViewport),o.toneMapping=m,o.autoClear=h,o.setClearColor(this.previousClearColor,u),M||o.render(t,a),this.renderedSubjects===0)return;if(this.displayResolve==="supported")this.copyOrigin.set(0,0),this.compositeMaterial.uniforms.uBase.value=this.base.texture;else if(!this.copyDisplay())return;if(o.autoClear=!1,g){const p=o.getPixelRatio?.()??1;o.setScissor(this.displayCut.copy(c).multiplyScalar(1/p)),o.setScissorTest(!0)}o.render(this.screenScene,this.screenCamera)}finally{for(const M of this.sourceTargets)M.used=!1;this.pendingSources.length=0,o.setRenderTarget(l),o.setViewport(this.previousViewport),o.setScissor(this.previousScissor),o.setScissorTest(f),o.setClearColor(this.previousClearColor,u),o.autoClear=h,o.toneMapping=m}}handleContextRestored(){if(this.disposed)throw new Error("DreamGlowRenderer has been disposed");this.displayCopyVerified=!1,this.displayCopyFailed=!1,this.displayResolve="untried",this.status="off"}clearSubjects(){for(const t of this.batches)t.dispose();this.batches.length=0,this.captureScene.clear(),this.captureScene.fog=null,this.depthScene=null,this.depthSwaps.length=0;for(const t of this.subjects)t.scene?.clear();for(let t=0;t<this.captureMaterialCount;t++){const a=this.captureMaterials[t];a.material.map=null,a.material.alphaMap=null,a.uniforms?.map&&(a.uniforms.map.value=null),a.uniforms?.alphaMap&&(a.uniforms.alphaMap.value=null)}this.captureMaterialCount=0,this.subjects.length=0,this.renderedSubjects=0,this.skippedForBudget=0,this.status="off"}dispose(){if(!this.disposed){this.disposed=!0,this.hidden.dispose(),this.depths.forEach(t=>t.dispose()),this.base.dispose(),this.emission.dispose(),this.accumulation.dispose(),this.displayBase.dispose(),this.glowMaterial.dispose(),this.compositeMaterial.dispose(),this.triangle.dispose();for(const t of this.sourceTargets)t.target.dispose();this.sourceTargets.length=0,this.pendingSources.length=0,this.sourceTargetPixels=0,this.clearSubjects();for(const{material:t}of this.captureMaterials)t.dispose();this.captureMaterials.length=0,this.screenScene.clear(),this.pageScene.clear(),this.quads.dispose()}}}function Rf(e){let t=null;function a(s){t=requestAnimationFrame(a),e(s)}return{start(){t===null&&(t=requestAnimationFrame(a))},stop(){t!==null&&cancelAnimationFrame(t),t=null}}}function f3(e,t){let a=null,s=null,o=null,n=!0;function r(){a&&e.deleteSync(a),s&&e.deleteSync(s),a=s=null,o=null}function i(l){if(!a)return!0;const f=e.clientWaitSync(a,0,0);return f===e.TIMEOUT_EXPIRED&&(o??=l,l-o<250)?!1:f===e.WAIT_FAILED||f===e.TIMEOUT_EXPIRED?(r(),n=!1,!0):(e.deleteSync(a),a=null,o=null,!0)}function c(l){(t==="stars"||t==="sky"||l)&&n?(a=s,s=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),s||(r(),n=!1)):s&&r()}return{ready:i,submit:c,clear:r}}class u3{constructor(t=new Wd){this.loader=t}loader;entries=new Map;bind(t,a,s,o){let n=this.entries.get(t);if(!n){const l=new Set,f=this.loader.load(t,u=>{const h=this.entries.get(t);if(h?.texture===u){h.loaded=!0;for(const m of l)m(u);l.clear()}},void 0,()=>{if(this.entries.get(t)?.texture===f){this.entries.delete(t);for(const u of l)u(null);l.clear(),f.dispose()}});s(f),n={texture:f,loaded:!1,waiting:l},this.entries.set(t,n)}if(n.loaded){o(n.texture);return}const{waiting:r}=n,i=()=>{r.delete(c),a.removeEventListener("dispose",i)},c=l=>{i(),l&&o(l)};r.add(c),a.addEventListener("dispose",i)}*upload(t){for(const a of this.entries.values())a.loaded&&(t.initTexture(a.texture),yield)}dispose(){for(const{texture:t,waiting:a}of this.entries.values()){for(const s of a)s(null);a.clear(),t.dispose()}this.entries.clear()}}function h3(e){if(!e)return;const t=e.getContext("2d");if(!t)return;const a=Number(e.dataset.phase),s=e.dataset.color,o=e.dataset.accent,n=e.dataset.lower,r=1024,i=220;e.width=r,e.height=i;const c=(g,M)=>{const p=parseInt(g.slice(1,3),16),w=parseInt(g.slice(3,5),16),v=parseInt(g.slice(5,7),16);return`rgba(${p},${w},${v},${M})`},l=g=>{const M=Math.sin(g*127.1+a*13.7)*4375.54;return M-Math.floor(M)},f=g=>{const M=(g-(.5+.07*Math.cos(a)))/.115,p=Math.exp(-M*M),w=r*(g-.096*Math.sin(2.6*M)*p),v=139+23*Math.sin(g*9.1+a)+12*Math.sin(g*20+a*.4)+7*Math.sin(g*30+1.8*Math.sin(g*11+a))-23*Math.cos(2.2*M)*p;return{x:w,y:v}},u=620;for(let g=0;g<2;g++)for(let M=0;M<=u;M++){const p=(M+.55*l(M))/u,{x:w,y:v}=f(p),x=.5+.5*Math.sin(21.6*p+1.7*Math.sin(p*9+a)),b=.35+.65*(.5+.5*Math.sin(13*p+a)),y=l(M+127)**2,d=g===0?11+16*x:18+56*x+59*y*(.3+.7*x)+12*Math.sin(29*p+a),z=(.08*Math.sin(18*p+a)-.035)*d,S=t.createLinearGradient(w,v-d,w,v+4);S.addColorStop(0,c(o,0)),S.addColorStop(.28,c(o,g===0?.015:(.035+.2*y)*b)),S.addColorStop(.72,c(s,g===0?.18:(.09+.41*y)*b)),S.addColorStop(.93,c(s,g===0?.36:(.23+.49*y)*b)),S.addColorStop(1,c(s,0)),t.strokeStyle=S,t.lineWidth=g===0?5.7:.65+2.25*l(M+83)**2,t.beginPath(),t.moveTo(w+z,v-d),t.quadraticCurveTo(w+z*.22,v-d*.33,w,v+4),t.stroke()}const h=t.createLinearGradient(0,0,r,0),m=.48+.1*Math.cos(a);h.addColorStop(0,c(s,.86)),h.addColorStop(m-.08,c(s,.88)),h.addColorStop(m,c(n,.96)),h.addColorStop(m+.07,c(s,.88)),h.addColorStop(1,c(s,.86));for(const[g,M]of[[10,c(s,.14)],[4.5,c(s,.48)],[1.85,h]]){t.beginPath();for(let p=0;p<=u;p++){const w=f(p/u);p===0?t.moveTo(w.x,w.y):t.lineTo(w.x,w.y)}t.strokeStyle=M,t.lineWidth=g,t.stroke()}}function Ai(e,t){return Ku(e.clientWidth,e.clientHeight,t==="stars")}const d3=`url(${fd})`,p3=Object.freeze([]);function Lf(e,t){return e?t?`${t} unidentified ${e} contact marker${t===1?" is":"s are"} shown because the selected force has credited ${e}-detection capability. Markers communicate uncertainty, not exact identity or opposing composition.`:`No canonical disclosed ${e} estimate is available to render; sensing capability alone never creates a contact marker.`:"No contact markers are shown in this view."}function Ef(e,t){return Object.keys(e).length===Object.keys(t).length&&Object.entries(t).every(([a,s])=>e[a]===s)}function m3({fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s},o=500){const[n,r]=Pe.useState(()=>({fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s}));return Pe.useEffect(()=>{const i=window.setTimeout(()=>r(c=>Ef(c.fleet,e)&&Ef(c.airWing,t)&&c.lowSignatureFleet===a&&c.lowSignatureAircraft===s?c:{fleet:e,airWing:t,lowSignatureFleet:a,lowSignatureAircraft:s}),o);return()=>window.clearTimeout(i)},[t,o,e,s,a]),n}function g3(){const[e,t]=Pe.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return Pe.useEffect(()=>{const a=window.matchMedia("(prefers-reduced-motion: reduce)"),s=()=>t(a.matches);return s(),a.addEventListener("change",s),()=>a.removeEventListener("change",s)},[]),e}function y3(e,t=960){if(e.length<=t)return e;const a=e.length/t;return Array.from({length:t},(s,o)=>e[Math.floor(o*a)])}function v3(e){const t=Math.hypot(e.x,e.y,e.z)||1,a=Math.atan2(e.x,-e.z),s=Math.asin(Math.max(-1,Math.min(1,e.y/t)));return{left:Math.max(1,Math.min(99,50+a/(Math.PI*2)*100)),top:Math.max(1,Math.min(99,50-s/Math.PI*100))}}function jf(e){const t=Math.sin((e+1)*12.9898)*43758.5453;return t-Math.floor(t)}function $t(e,t,a){e.dataset[t]!==a&&(e.dataset[t]=a)}function w3(e,t){return{trackLostContext:o=>{o.preventDefault(),$t(e,"webgl","unavailable"),delete e.dataset.renderedLayer,delete e.dataset.renderedTheme},trackRestoredContext:()=>{t.current+=1,$t(e,"webgl","initializing")}}}function x3({extreme:e=null,climate:t,time:a,clouds:s,precipitation:o,seaState:n,visibility:r,season:i,scenarioDate:c,observerLatitude:l,observerLongitude:f,storming:u,lightningCapable:h,windHeading:m,windSpeed:g,currentHeading:M,currentSpeed:p,waveHeading:w,region:v,regionId:x,fleet:b,airWing:y,lowSignatureFleet:d,lowSignatureAircraft:z,exerciseId:S,result:k,theme:P,contactVisibility:A,disclosedContacts:D,visualActive:C=!0,currentPhaseContentActive:L=!1,trials:F=!1,trialHost:T,drill:j="solo",skyEdition:I=0,matchSeed:B,phaseTarget:$,painting:Z,skyRenderer:N,live:W,onTrialLayer:Q}){const X=Pe.useRef(null),ee=Pe.useRef(!C),ae=Pe.useRef(null);Pe.useEffect(()=>{ee.current=!C,ae.current?.(ee.current)},[C]);const ne=Pe.useRef(()=>{}),G=Pe.useRef(null),ce=Pe.useRef(null),E=Pe.useRef(null),q=Pe.useRef(0),K=Pe.useRef(0),le=Pe.useRef(null),re=Pe.useRef(null),ue=Pe.useRef(!1),[Se,Ce]=Pe.useState(!1),fe=Pe.useRef({views:{}}),xe=Pe.useRef(null),oe=Pe.useRef(null),he=Pe.useRef(null),ge=Pe.useRef(null),De=Pe.useRef(null),[_e,qe]=Pe.useState(0),We=Pe.useRef(null),rt=Pe.useRef(null),wt=Pe.useRef(null),Be=Pe.useRef(null),Ge=Pe.useRef(0),He=Pe.useRef(0);Pe.useEffect(()=>(He.current=Ge.current,window.dispatchEvent(new CustomEvent("sea-extreme",{detail:e})),()=>{window.dispatchEvent(new CustomEvent("sea-extreme",{detail:null}))}),[e]);const[ye,pe]=Pe.useState("surface"),ze=Pe.useRef("surface"),R=Pe.useRef(null),[O,U]=Pe.useState(null),V=Pe.useCallback(_=>{_&&R.current?.key===_.key&&he.current?.navigation.reframe(),R.current=_,U(_),_||he.current?.navigation.recenter(),ge.current?.()},[U]),J=O?.kind==="wildlife"?O.choice.index:-1,ie=O?.kind==="crew"&&!O.aboard?O.id.slice(O.id.lastIndexOf("/")+1):O?.kind==="boat"?"boat":"",ve=Pe.useRef(null),se=Pe.useRef(null),me=Pe.useRef({key:"",at:0,run:0,launched:!1}),de=(_=!1)=>{_||(R.current&&V(null),he.current?.navigation.trackAircraft()),me.current.launched=!0,me.current.at=Ge.current,me.current.run++,ge.current?.()},be=Pe.useRef(!1);Pe.useEffect(()=>{Q?.(ye)},[ye,Q]);const[we,Re]=Pe.useState({layer:"surface"}),je=ye==="air"?"surface":ye,[Ue,et]=Pe.useState({heading:0,elevation:0,direction:"N",distance:0}),tt=Pe.useRef(Ue),[mt,qt]=Pe.useState(""),ca=Pe.useRef(null),[Fo,Ut]=Pe.useState(!1),[co,mo]=Pe.useState({identity:"",disclosure:null}),[To,Wa]=Pe.useState({memberId:"",message:"",nonce:0}),[Ba]=Pe.useState(()=>{const _=new Uint32Array(2);if(typeof globalThis.crypto?.getRandomValues=="function")globalThis.crypto.getRandomValues(_);else for(let Te=0;Te<_.length;Te++)_[Te]=Math.floor(Math.random()*2**32);return _}),st=it("chart",B??Ba[0],I),ut=it("sky",B??Ba[1],I),Ct=Pe.useMemo(()=>id(st,ut),[st,ut]),Ye=g3(),{fleet:H,airWing:Me,lowSignatureFleet:Ee,lowSignatureAircraft:Oe}=m3({fleet:b,airWing:y,lowSignatureFleet:d,lowSignatureAircraft:z},F?0:500),Le=Pe.useMemo(()=>Cu(H,Me,F?j:void 0),[H,Me,F,j]);Pe.useEffect(()=>{const _=R.current;if(F&&ye==="surface"&&_?.kind==="crew"&&Le.some(Fe=>_.id.startsWith(Fe.key+"/")))return;R.current=null;const Te=window.setTimeout(()=>{R.current||U(null)},0);return()=>window.clearTimeout(Te)},[Le,ye,t,a,c,e,S,x,F]);const Ve=F?Le.find(_=>_.domain==="surface")?.type:void 0,dt=Pe.useMemo(()=>Ve?Nu(Ve):[],[Ve]);Pe.useEffect(()=>{ve.current=null},[Ve,ye,j]);const Wt=ye==="subsurface"&&Le.some(_=>_.domain==="subsurface")?"submarine":Le.some(_=>_.domain==="surface")?"ship":null,go=ye==="subsurface",lo=Pe.useMemo(()=>{const _=Le.filter(Fe=>Fe.domain!=="air"&&(!go||Fe.domain==="subsurface")),Te=go?[]:Le.filter(Fe=>Fe.domain==="air");return Y.jsxs(Y.Fragment,{children:[_.map(Fe=>Y.jsxs("i",{"data-unit-id":Fe.key,"data-side":W?Fe.ordinal:void 0,className:`fallback-ship fallback-${Fe.type} ship-${Fe.role}`,style:{left:`${50+Fe.position[0]*3.8}%`,top:`${61+Fe.position[2]*2.4}%`,transform:`translate(-50%, -50%) rotate(${-Fe.heading}rad) scale(${Fe.visualScale})`},children:[Y.jsx("i",{className:"wake-port"}),Y.jsx("i",{className:"wake-starboard"}),Y.jsx("span",{className:"hull"}),Y.jsx("span",{className:"deck"}),Y.jsx("span",{className:"bridge"})]},Fe.key)),Te.map(Fe=>Y.jsx("i",{"data-unit-id":Fe.key,className:`fallback-aircraft ${_0.includes(Fe.type)?"rotor":"wing"}`,style:{left:`${50+Fe.position[0]*3.8}%`,top:`${49-Fe.position[1]*3.6+Fe.position[2]*1.1}%`,transform:`translate(-50%, -50%) rotate(${-Fe.heading}rad) scale(${Fe.visualScale})`}},Fe.key))]})},[Le,go,W]),ao=Pe.useMemo(()=>Object.values(H).reduce((_,Te)=>_+Te,0),[H]),yo=Pe.useMemo(()=>Object.values(Me).reduce((_,Te)=>_+Te,0),[Me]),Ro=Pe.useMemo(()=>rd(Ct,c,a,l,f,$),[Ct,c,a,l,f,$]),{celestial:xo,frame:{skyRotation:Wo}}=Ro,Jt=a==="night"?"moon":"sun",bo=xo[Jt],Na=Pe.useMemo(()=>Qd({body:Jt,bodyAboveHorizon:bo.aboveHorizon,bodyAltitude:bo.altitude,moonIllumination:xo.moon.illumination,time:a,clouds:s,precipitation:o,visibility:r,seaState:n}),[bo.aboveHorizon,bo.altitude,Jt,xo.moon.illumination,s,o,n,a,r]),er=Pe.useMemo(()=>Jd({time:a,clouds:s,precipitation:o,visibility:r,aircraftCount:yo,vesselCount:ao,lowSignatureAircraft:Oe,lowSignatureVessels:Ee}),[a,s,o,r,yo,ao,Oe,Ee]),cc=Pe.useMemo(()=>e1(st,Rr.fieldStars),[st]),lc=Pe.useMemo(()=>cd({seed:st,skySeed:ut,skyRotation:Wo,theme:P,placements:cc,visibleCount:Rr.fieldStars}),[cc,st,ut,Wo,P]),Kt=Pe.useMemo(()=>t1({seed:it(S,v,t,c),seaState:n,storming:u,waveHeading:w,windHeading:m,windSpeed:g,currentHeading:M,currentSpeed:p}),[t,M,p,S,o,v,c,n,u,w,m,g]),ot=Pe.useMemo(()=>o1({seed:it(S,v,c,"atmosphere"),climate:t,clouds:s,precipitation:o,seaState:n,visibility:r,storming:u,lightningCapable:h,windHeading:m,windSpeed:g}),[t,s,S,h,o,v,c,n,u,a,r,m,g]),Bo=Pe.useMemo(()=>a1({seed:it(S,v,c),climate:t,latitude:l,season:i,time:a,clouds:s,precipitation:o,storming:u}),[t,s,S,l,o,v,c,i,u,a]),Lo=Bo.visible&&ye!=="stars"&&ye!=="subsurface",Ln=Pe.useRef(null),Dt=Pe.useMemo(()=>s1(t,v,S,x,i,a),[t,v,S,x,i,a]),ls=Pe.useMemo(()=>J0(Dt),[Dt]),fc=Dt.key==="reef-shelf"||Dt.key==="pelagic-deep",tr=Pe.useRef(null),or=_=>{const Te=tr.current?.(_);Te&&V(Te)},ba=Pe.useMemo(()=>$p({seed:it(S,x,"wildlife"),regionId:x,climate:t,season:i,time:a,clouds:s,precipitation:o,storming:u,windSpeed:g,seaState:n,visibility:r}),[t,s,S,o,x,n,i,u,a,r,g]),Yt=Pe.useMemo(()=>tc(ba,je),[je,ba]),rh=Pe.useMemo(()=>Wp(ba,ye),[ye,ba]),Oa=Pe.useMemo(()=>jg(Yt,je==="subsurface"?Dt:void 0),[Yt,Dt,je]),En=Pe.useMemo(()=>Ig(Oa,J),[Oa,J]),jn=Dt.schoolCount/(Dt.schoolSize??10),In=O?.kind==="wildlife"&&!O.choice.group?Oa.find(_=>_.group&&_.groupId===O.choice.groupId):void 0,uc=_=>{const Te=Le.find(Rt=>Rt.domain==="surface");if(!_||!Te)return V(null);const Fe=_==="boat",gt=dt.find(Rt=>Rt.id===_);if(!Fe&&!gt)return V(null);Fe&&(ve.current=Ge.current);const la=Te.key+(Fe?"/boat":"/watch/"+_);V({kind:Fe?"boat":"crew",key:"inspect/"+la,id:la,aboard:!1,role:gt?.role??null,label:gt?.title??r0(Te.type)})},ar=_=>{const Te=Oa.find(Fe=>Fe.index===_);V(Te?{kind:"wildlife",key:"inspect/wildlife/"+_,choice:Te}:null)},hc=_=>{ne.current(_.id),Wa(Te=>({memberId:_.id,message:Hl(_),nonce:Te.nonce+1}))},ch=()=>{if(!Yt.length)return;const _=Yt.findIndex(Te=>Te.id===To.memberId);hc(Yt[(_+1)%Yt.length])},dc=D?.length?D:p3,{air:pc,surface:mc,subsurface:gc}=A,Ma=Pe.useMemo(()=>qd(it(S,v,t,"unknown-contacts"),{air:pc,surface:mc,subsurface:gc},dc),[pc,t,dc,S,v,gc,mc]),sr=Pe.useMemo(()=>Pl(ye),[ye]),_n=Pe.useMemo(()=>Li(Ma,ye),[Ma,ye]),yc=Pe.useMemo(()=>Lf(sr,_n.length),[sr,_n.length]),$n=Pe.useRef(null),fs=Pe.useMemo(()=>({starfieldSeed:st,season:i,currentSpeed:p,windHeading:m,windSpeed:g,seaState:n,extreme:e,live:!!W,painting:Z,skyRenderer:N,skySeed:ut,trials:F,storming:u,climate:t,time:a,region:v,regionId:x,displayedFleet:H,displayedAirWing:Me,formationPlan:Le,exerciseId:S,result:k,theme:P,observation:Ro,celestial:xo,subsurfaceOptics:Na,reducedMotion:Ye,contactPlan:Ma,lifeProfile:Dt,wildlifePlan:ba,wavePlan:Kt,auroraPlan:Bo,atmospherePlan:ot,completeStarfieldPlan:lc,aircraftCount:yo,sight:{time:a,clouds:s,precipitation:o,visibility:r,seaState:n,maximumVisible:er.starCount,subsurfaceOptics:Na}}),[st,i,p,m,g,n,e,W,Z,N,ut,F,u,t,a,v,x,H,Me,Le,S,k,P,Ro,xo,Na,Ye,Ma,Dt,ba,Kt,Bo,ot,lc,yo,s,o,r,er.starCount]),nr=Pe.useMemo(()=>Vu(fs,je),[fs,je]),{celestialProminence:vo,celestialReflectionVisible:vc,starfieldPlan:Tt,activeBodyBrightness:lh}=nr,wc=Pe.useMemo(()=>Se?[]:y3(Tt.stars),[Se,Tt.stars]),fh=Pe.useMemo(()=>wc.map((_,Te)=>{const Fe=v3(_),gt=_.population==="nebula"?.66+_.scale*1.55:.72+_.scale*1.15;return Y.jsx("i",{className:`${_.population} ${_.depth} ${_.motion} ${_.prominence}`,style:{left:`${Fe.left}%`,top:`${Fe.top}%`,transform:`scale(${gt}) rotate(${_.rotation}rad)`,animationDelay:`${-jf(Te)*4.8}s`,animationDuration:`${2.4+jf(Te+97)*3.1}s`}},`${_.nebulaId??"field"}-${Te}`)}),[wc]),uh=Pe.useMemo(()=>ld(Tt),[Tt]),Ks=`${S}:${c}:${a}:${ye}:${L?"current":"planning"}`,No=co.identity===Ks?co.disclosure:null,us=(_,Te)=>{mo(Fe=>Te?{identity:Ks,disclosure:_}:Fe.identity===Ks&&Fe.disclosure===_?{identity:Ks,disclosure:null}:Fe)},ir=()=>{Ut(!1),mo({identity:Ks,disclosure:null})},Zs=Pe.useCallback((_,Te=!0)=>{rt.current?.(ze.current,_,Te),_==="air"&&ze.current!=="air"&&!me.current.launched&&(me.current.launched=!0,me.current.at=Ge.current,me.current.run++),ze.current=_,(_==="air"||_==="surface")&&wt.current?.(_),pe(_);const Fe=Li(Ma,_).length;qt(`View layer changed to ${_}. ${Lf(Pl(_),Fe)}`)},[Ma]),qa=Pe.useCallback(_=>{if(R.current=null,U(null),be.current=!1,Ut(!1),mo({identity:"",disclosure:null}),X.current?.focus({preventScroll:!0}),_===ze.current){he.current?.navigation.recenter();return}const Te=wa(ze.current)&&wa(_);Zs(_,!1),(!Te||!he.current?.navigation.switchAboveWater(_))&&Re({layer:_})},[Zs,Ut,mo,Re,U]);Pe.useEffect(()=>{const _=X.current,Te=oe.current;if(!_||!Te||!xe.current)return;const Fe=Be.current?.exerciseId===S?Be.current.state:void 0,gt=Fe&&Be.current?.plan===Le&&Be.current.reduced===Ye?Fe:A2(Fe,Le,Ge.current,Ye);if(F){const Bt=Le.map(Mo=>Mo.key).join("|");me.current.key!==Bt&&(me.current.key=Bt,me.current.launched=ze.current==="air",me.current.at=Ge.current,me.current.run++)}Be.current={exerciseId:S,state:gt,plan:Le,reduced:Ye};const la=Og(_.clientWidth,_.clientHeight);F&&wa(ze.current)&&(la.near=.025);const Rt=Yg({container:_,framingArea:xe.current,fallback:Te,camera:la,activeCanvas:_.dataset.webgl==="ready"?G.current?.domElement:void 0,trials:F,skyTarget:bo,live:W,layer:we.layer,zoomLayer:ze.current,motion:gt,memory:fe.current,reduced:Ye,leaveSubject:()=>V(null),onZoomLayer:Zs,onLayerStep:Bt=>qa(Dl(ze.current,Bt)),onInterrupt:()=>We.current?.interrupt(Ge.current),transferring:()=>!!We.current?.active,elapsed:()=>Ge.current,onStillFrame:()=>ge.current?.(),onKey:qt,onTelemetry:Bt=>{const Mo=tt.current;Mo.heading===Bt.heading&&Mo.elevation===Bt.elevation&&Mo.distance===Bt.distance||(tt.current=Bt,et(Bt))}});return he.current={camera:la,navigation:Rt},F&&be.current&&ze.current==="stars"&&Rt.findBody(),()=>{Rt.dispose(),he.current=null}},[V,F,W,S,bo,ba,Le,Ye,we,qa,Zs]),Pe.useEffect(()=>{he.current?.navigation.refreshFallback()},[ye]),Pe.useEffect(()=>{if(!he.current||!Be.current||!X.current||!oe.current||!xo||!bo)return;const _=X.current,Te=oe.current,{camera:Fe,navigation:gt}=he.current,la=Be.current.state,Rt=je;let Bt=null,Mo=()=>{};if(ue.current)return;let Ke=G.current;if(!Ke){const Ae=document.createElement("canvas"),Xe=Ae.getContext("webgl2",{antialias:!0,alpha:!0,stencil:!0});if(!Xe){ue.current=!0,$t(_,"webgl","unavailable");return}try{Ke=new Bd({canvas:Ae,context:Xe,antialias:!0,alpha:!1})}catch{ue.current=!0,$t(_,"webgl","unavailable");return}Ke.shadowMap.enabled=!1,Ke.outputColorSpace=Z0,Ke.domElement.setAttribute("aria-hidden","true"),Ke.domElement.tabIndex=-1;const{trackLostContext:at,trackRestoredContext:xt}=w3(_,q);Ke.domElement.addEventListener("webglcontextlost",at),Ke.domElement.addEventListener("webglcontextrestored",xt),le.current=at,re.current=xt,_.appendChild(Ke.domElement),G.current=Ke}const Mc=Ke.getSize(new Ft),so=We.current??=new Ng,cr=E.current??=new u3,ka=$n.current??=new Dg,kc=De.current!==null&&De.current!==Rt;let Oo=Ke.getContext().isContextLost();(!kc||Ye||Oo||!ka.current(fs))&&so.cancel();const Sc=so.active&&ka.select(fs,Rt,Ke,Fe,cr);if(Sc){const Ae=Ke;gt.connect(Ae.domElement);let Xe=0,at=0,xt=!1;const Gt=()=>{xt||(xt=!0,Pt.stop(),qe(Eo=>Eo+1))},lt=()=>{ka.contextLost(),so.cancel(),Ce(!1),Gt()},Pt=Rf(Eo=>{if(Ae.getContext().isContextLost())return lt();at+=Math.min(1/20,Math.max(0,Eo-Xe)/1e3),Xe=Eo,so.approach(Ae,ze.current,Ge.current,at),Sc()&&Gt()}),Go=()=>{xt||document.hidden||ee.current?Pt.stop():(Xe=performance.now(),Pt.start())};return rt.current=(Eo,oi,vs)=>{!so.active||document.hidden||ee.current||xt||so.capture(Ae,Eo,oi,vs,Ge.current,()=>{so.approach(Ae,Eo,Ge.current,at)})},ae.current=Go,document.addEventListener("visibilitychange",Go),Ae.domElement.addEventListener("webglcontextlost",lt),Go(),()=>{Pt.stop(),ae.current=null,rt.current=null,document.removeEventListener("visibilitychange",Go),Ae.domElement.removeEventListener("webglcontextlost",lt)}}De.current=Rt;const lr=Ai(_,Rt),zc=Ke.getPixelRatio()!==lr||Mc.x!==_.clientWidth||Mc.y!==_.clientHeight;let Bn=_.clientWidth,Nn=_.clientHeight,On=zc&&so.active;zc&&!On&&u0(Ke,_.clientWidth,_.clientHeight,lr);const qn=Zu(()=>new Zg(Ke),2500);let fr,Ac=()=>{},Pc=()=>{};const ur=()=>{$n.current?.contextLost(),so.cancel(),qn.dispose(),fr=void 0,Bt=null,Oo=!0,Ce(!1),Ac(),gt.connect(Te),$t(_,"webgl","unavailable"),delete _.dataset.renderedLayer,delete _.dataset.renderedTheme},Cc=Ae=>{Ae.preventDefault(),ur()},Dc=()=>{Oo=!1,gt.connect(Ke.domElement),$t(_,"webgl","initializing"),Pc()};Ke.domElement.addEventListener("webglcontextlost",Cc),Ke.domElement.addEventListener("webglcontextrestored",Dc),(Oo||!kc||_.dataset.webgl!=="ready")&&$t(_,"webgl",Oo?"unavailable":"initializing"),gt.connect(Oo?Te:Ke.domElement);const Qs=ka.activate(fs,Rt,cr,nr),{skyCanopy:hs,setAboveWaterView:Fc,water:hr,waterGeometry:Tc,crestClock:yh,foamMesh:dr,auroraEngine:vh,underseaSilt:pr,seaCreatures:Un,seabed:qo,wildlife:mr,ships:Uo,aircraft:Sa,atmosphere:Rc,starfield:Ua,sunLight:fa,sunAirDirection:gr,sunDirection:wh,moonDirection:xh,sunDisk:Vn,moonDisk:Yn,scene:Vo,shadows:ds,surge:Js,oceanEvent:bh,dreamSubjects:yr,formationSubjects:Gn,formationEffects:Mh,surfaceHeight:kh,boats:Hn,weather:Sh,watch:en,wakes:Lc,moveOcean:Ec}=Qs;Qs.refresh.paint=()=>Mo(),Ke.shadowMap.enabled=ds,ds&&(Ke.shadowMap.type=Nd);let Va=0;if(qo&&(tr.current=Ae=>qo.choice(Ae?qo.specimen(Ae):-1),_.dataset.seafloorResidents=String(qo.count)),Un.length){const Ae=[S,x,j,...Le.map(Xe=>Xe.key)].join("/");Ln.current?.key!==Ae&&(Ln.current={key:Ae,...gt.openingSightline()}),Xp(Un,Ln.current.eye,Ln.current.target)}wt.current=Fc,(ze.current==="surface"||ze.current==="air")&&Fc(ze.current);const jc=Ae=>{const{reason:Xe,id:at}=Ae.detail;Xe==="playing"&&en.whistle(Ge.current,at==="doubt")};F&&window.addEventListener("sea-whistle-state",jc),$t(_,"watchWeather",Sh),Tr(Ua,lr,window.devicePixelRatio);const vr=_g(mr,Un),tn=new te;let Yo=0;const Xn=hr.material.userData.seaWindow;let Ic=ds?fa.shadow.camera.right:0;const wr=new Map,zh=new Map(Uo.map(Ae=>[Ae.userData.formationUnit.key,Ae])),Ah=se.current?.exerciseId===S?se.current.plan:void 0,xr=$g(Le,F?0:Ge.current,F?void 0:Ah,!F&&Ye);F||(se.current={exerciseId:S,plan:xr});const Ya=Sa.map(Ae=>{const Xe=Ae.userData.formationUnit,at=xr.get(Xe.key),xt=$i(la.get(Xe.key));return{unit:Xe,entry:at,ship:at&&zh.get(at.launch.hostKey),profile:Vs(Xe.type),sample:xt}});$t(_,"watchkeepers",String(en.count)),$t(_,"embarked",String(xr.size)),$t(_,"flightHost",Ya[0]?.entry?.launch.hostKey??"");const _c=ce.current,ko=_c??new l3(Ke,[]);ce.current=ko,_c||(K.current=q.current);const $c=()=>{K.current!==q.current&&(ko.handleContextRestored(),K.current=q.current)};$c(),ko.setSubjects(yr);const ps=new zf,Kn=new zf,Ph=(Ae,Xe,at,xt)=>Kn.consider(Ae,Xe,at,xt),za={id:-1,x:0,y:0},Ch=[...en.subjects,...Hn.subjects].map(Ae=>({member:Ae,target:{kind:Ae.role?"crew":"boat",key:"inspect/"+Ae.id,id:Ae.id,label:Ae.title??(Ae.role?nc[Ae.role]:r0(Ae.unit.type)),role:Ae.role,aboard:Ae.aboard}})),Dh=Oa.map(Ae=>({kind:"wildlife",key:"inspect/wildlife/"+Ae.index,choice:Ae})),Fh=Ya.map(({unit:Ae},Xe)=>({kind:"aircraft",key:"inspect/"+Ae.key,index:Xe,label:(_0.includes(Ae.type)?"Rotorcraft ":"Fixed-wing ")+(Ae.ordinal+1)})),br=new te,Wc=Ya.map(({unit:Ae})=>Ae.type.includes("uncrewed")?.78:1),Bc=Ae=>{const Xe=Ke.domElement.getBoundingClientRect();if(!Xe.width||!Xe.height)return null;ps.begin(Fe,Ae.clientX-Xe.left,Ae.clientY-Xe.top,Xe.width,Xe.height,Ae.pointerType!=="mouse");for(const{member:at,target:xt}of Ch)at.visible&&ps.consider(xt,at.point,at.height*(at.role?.62:.5));for(const at of Dh){const xt=vr.sample(at.choice.index);xt?.animal.visible&&ps.consider(at,xt.point,xt.radius,xt.group)}for(let at=0;at<Sa.length;at++){const xt=Sa[at];if(!xt.visible)continue;const Gt=Wc[at]*xt.scale.x;br.copy(xt.position),br.y+=.074*Gt,ps.consider(Fh[at],br,.78*Gt)}return!ps.hit&&qo&&(Kn.begin(Fe,Ae.clientX-Xe.left,Ae.clientY-Xe.top,Xe.width,Xe.height,Ae.pointerType!=="mouse"),qo.pick(Ph),Kn.hit!==null)?qo.choice(Kn.hit):ps.hit},Nc=Ae=>{n1(Ae,Ge.current);const Xe={kind:Ae.userData.kind,medium:Ae.userData.medium,restingPose:!!Ae.userData.restingPose};Wa(at=>({memberId:String(Ae.userData.memberId),message:Hl(Xe),nonce:at.nonce+1})),_.dataset.wildlifeLastReaction=String(Ae.userData.kind),Mo()};ne.current=Ae=>{const Xe=mr.find(at=>at.userData.memberId===Ae);Xe&&Nc(Xe)};let Oc=-1/0;const on=()=>{za.id=-1},qc=Ae=>{if(Ae.button!==0||!Ae.isPrimary)return on();za.id=Ae.pointerId,za.x=Ae.clientX,za.y=Ae.clientY},Uc=Ae=>Math.hypot(Ae.clientX-za.x,Ae.clientY-za.y)>7,Vc=Ae=>{if(Ae.pointerId!==za.id||(on(),Uc(Ae)))return;const Xe=Bc(Ae);if(Xe){if(Ae.preventDefault(),Xe.kind==="wildlife"&&!Xe.choice.group){const at=vr.sample(Xe.choice.index);at&&Nc(at.animal)}V(Xe)}},Yc=Ae=>{Ae.pointerId===za.id&&Uc(Ae)&&on(),!(Ae.buttons||Ae.pointerType!=="mouse"||Ae.timeStamp-Oc<32)&&(Oc=Ae.timeStamp,Ke.domElement.style.cursor=Bc(Ae)?"pointer":"grab")};Ke.domElement.addEventListener("pointerdown",qc),Ke.domElement.addEventListener("pointercancel",on),Ke.domElement.addEventListener("pointerup",Vc),Ke.domElement.addEventListener("pointermove",Yc);let Gc=-1/0;const Hc=new Mt,ms=Kt.components[0],Th=new va().setFromEuler(new Yi(-Math.PI/2,0,Math.atan2(ms.directionY,ms.directionX)+Math.PI/2)),Xc=new te,Kc=new te,Zc=new te,Rh=tm(Kt);let Mr=0;const Qc=new Mt,an=new te,Zn=new Map,gs=new te;let Jc=0,sn=1/0;const kr=Fg(Vo,Gn),el=Uo.map(Ae=>{const Xe=Ae.userData.formationUnit,at=la.get(Xe.key),xt=$i(at),Gt=!W&&!at.target.drill&&!at.duration?xt(0,Ye):null;return{unit:Xe,sample:Gt?()=>Gt:xt}}),Lh=ms.angularSpeed/Math.max(.1,ms.frequency);$t(_,"formationUnits",String(Gn.length));let tl=-1,ol=-1,Sr=-1,zr=NaN,al="",sl="",nl="";const il=()=>ko.render(Vo,Fe,Ua?.root),Qn=hs&&hs.material.userData.paintable&&!Ye?Cg(Ke,hs,Vo,Fe,il,gt.forecastSky):null,rl=()=>{Tg(Vo),sn<Yo*10?(bl(Ua,Fe),qn.acquire().render(Vo,Fe,sn,Yo*.46)):(qn.idle(),bl(Ua,Fe),Qn?Qn.draw(gt.orbitRadius,so.startsAtBottom):il())},cl=()=>{so.active?so.blend(Ke,ze.current,Ge.current,rl,(a==="day"||!yr.length)&&sn>=Yo*10):rl()};rt.current=(Ae,Xe,at)=>{Ye||ee.current||Oo||document.hidden||Bt===null||so.capture(Ke,Ae,Xe,at,Ge.current,()=>{const Gt=(Ma.contacts.length?Vo.getObjectsByProperty("name","disclosed-contact"):[]).filter(Pt=>Pt.visible);for(const Pt of Gt)Pt.visible=!1;const lt=Fe.position.y;Fe.position.y=Jc;try{cl()}finally{Fe.position.y=lt;for(const Pt of Gt)Pt.visible=!0}})};const Jn=Ke.getContext(),Ar=f3(Jn,Rt),Eh=[Jn.DEPTH],ll=Ae=>{if(ee.current){Bt=null;return}if(Oo){Bt=null;return}if(Ke.getContext().isContextLost()){ur();return}if(document.hidden||!_.clientWidth||!_.clientHeight){Bt=null;return}if(!ys&&!Ar.ready(Ae)||(gt.beforeDisplayFrame(Ae),ze.current!==Rt&&!(Rt==="surface"&&ze.current==="air")))return;if(On){On=!1;const $e=Ai(_,Rt);Tr(Ua,$e,window.devicePixelRatio),Bn=_.clientWidth,Nn=_.clientHeight,u0(Ke,Bn,Nn,$e),so.push(1/120)}const Xe=Bt===null?1/60:Math.min(.25,Math.max(0,Ae-Bt)/1e3);!Ye&&Bt!==null&&(Ge.current+=Xe),Bt=Ye&&!W?null:Ae;const at=W?q0(.34,Xe):0,xt=W?q0(.16,Xe):0,Gt=Rt==="surface"&&ze.current==="air"?"air":Rt,lt=Ge.current,Pt=Ye?0:lt;Mr=Ye?9:lt-He.current,Qs.surgeClock.value=Va=em(Mr),bh?.(Js?Va:Mr),kr.begin();let Go=0;for(let $e=0;$e<Uo.length;$e++){const Je=Uo[$e],{unit:Zt}=el[$e],_t=el[$e].sample(lt,Ye);if(W&&eh(W.current.state,Zt,_t)){const no=_t.position[2],ws=Je.userData.liveZ??no;_t.position[2]=Je.userData.liveZ=ws+(no-ws)*at;const xs=Je.userData.liveAngle??_t.heading,zo=_t.heading-xs;_t.heading=Je.userData.liveAngle=xs+xt*Math.atan2(Math.sin(zo),Math.cos(zo))}Zn.set(Zt.key,_t),_t.moving&&(Go+=1),Af(Je,_t),Nl(Je,_t.motionStrength);const bt=Je;if(bt.userData.baseY>=0&&hr.visible){const no=Rh(bt.position.x,-bt.position.z,Pt,Js?Va:void 0);bt.position.y=bt.userData.baseY*bt.scale.y+no.height,om(bt.rotation,no)}else bt.position.y=bt.userData.baseY+(Ye?0:Math.sin(lt*.72+$e)*.035);kr.publish(bt);const So=bt.userData.ring;So&&(F||bt.userData.wake)?So.visible=!1:So&&So.scale.setScalar(Ye?1:1+Math.sin(lt*1.5+$e)*.07)}Yo=0,wr.clear();const Eo=F&&!me.current.launched,oi=Eo?0:Ye?1/0:lt-me.current.at;let vs="none";for(let $e=0;$e<Sa.length;$e++){const Je=Sa[$e],{unit:Zt,entry:_t,ship:bt,profile:So}=Ya[$e];if(Je.visible=!!bt&&!!_t,!bt||!_t)continue;const{launch:no,at:ws,speed:xs}=_t,zo=((F?oi:lt)-ws)*xs;if(zo<0){Je.visible=!1;continue}const Ih=zo+no.start,Dr=Je.userData.rotor,pl=Ya[$e].sample(lt,Ye,Dr&&!Ye?Math.sin(lt*.82+$e)*.035:0),bs=_m(no,bt,pl,Ih,Zn.get(no.hostKey),xs,pl);if(Je.visible=!!bs,!bs)continue;$e||(vs=zo<1.45?"deck":zo<no.duration?"launch":"flight");const ml=zo<3.3;if(Je.userData.atDeck=ml,!Eo&&zo<4){const _h=ke.smoothstep(zo,0,.69)*(1-ke.smoothstep(zo,3.3,4));wr.set(no.hostKey,_h)}Je.userData.ring&&(Je.userData.ring.visible=!F&&!ml),bs.moving&&Go++,Af(Je,bs),kr.publish(Je),Zn.set(Zt.key,bs),Nl(Je,bs.motionStrength),Dr&&(Dr.rotation.y=Ye||Eo?0:Math.max(0,zo)/xs*8.5*So.propulsorRate)}tl!==Go&&(tl=Go,$t(_,"formationMoving",String(Go))),al!==vs&&(al=vs,$t(_,"departure",vs)),Ec?.(Pt,Va);const nn=F?ve.current===null?null:lt-ve.current:W?null:lt%48;Hn.update(Pt,nn,Ye,!F);const Pr=nn===null?"stowed":Ye?"deployed":nn<2.5?"lowering":nn<13.5?"underway":nn<16?"recovering":"stowed";sl!==Pr&&(sl=Pr,$t(_,"shipBoat",Pr)),ds&&Uo.length===1&&(fa.target.position.copy(Uo[0].position),fa.position.copy(fa.target.position).addScaledVector(gr,60)),yg(Mh,lt,Ye,Zn),oc(Un,lt,Ye),i1(mr,Kt,lt,Ye,kh);const kt=R.current;if(Xn&&(Xn.value=0),kt?.kind==="seafloor"&&qo){const $e=qo.track(kt.index,Pt);$e&&gt.follow(kt.key,$e.point,$e.distance,$e.phi,$e.theta,lt)}else if(kt?.kind==="wildlife"){const $e=vr.sample(kt.choice.index);if($e){const{point:Je,radius:Zt,heading:_t,group:bt}=$e,So=kt.choice.medium==="surface",no=kt.choice.medium==="ice"&&kt.choice.kind==="penguin",ws=bt?no?.82:1.06:So?.97:no?1.32:1.22;gt.follow(kt.key,Je,Zt*(bt?3.72:3.92),ws,bt?.82:_t+(no?.54:.69),lt),Xn&&So&&(Xn.value=1-ke.smoothstep(Fe.position.distanceTo(Je),Math.max(.52,Zt*5),Math.max(1.7,Zt*10))),!bt&&Rt!=="subsurface"&&!So&&(Yo=Zt*2,tn.copy(Je))}}else if(kt?.kind==="crew"||kt?.kind==="boat"){const $e=kt.role?en.track(kt.id,Pt):Hn.track(kt.id);$e&&(kt.role&&(Yo=$e.height,tn.copy($e.point)),gt.follow(kt.key,$e.point,$e.distance,kt.role?1.39:1.12,$e.yaw,lt))}else if(kt?.kind==="aircraft"){const $e=Sa[kt.index];if($e?.visible){const Je=Wc[kt.index]*$e.scale.x;gs.copy($e.position),gs.y+=.074*Je,gt.follow(kt.key,gs,Je*2.12,1.22,$e.rotation.y+.84,lt)}}else if(F&&j==="solo"&&Gt==="air"&&gt.automaticFlight&&Sa[0]?.visible){const $e=Sa[0],Je=ke.smoothstep(oi,2.8,6.9),Zt=Ya[0].entry?.launch.vertical&&Ya[0].entry.launch.deck[2]===0,_t=ke.lerp(Zt?1.46:1.68,2.83,Je),bt=Zt?.5+.32*Je:2.48-.3*Je;gs.copy($e.position),gs.y+=.074,gt.follow("air-"+me.current.run,gs,_t,1.245+.245*Je,bt,lt)}qo?.update(Fe,Pt,kt?.kind==="seafloor"?kt.index:-1);const hl=Fe.position.y;if(Js&&Gt==="surface"&&!kt){const $e=ja(Fe.position.x,-Fe.position.z,Va),Je=Uo[0],Zt=Je?ja(Je.position.x,-Je.position.z,Va):0;Fe.position.y=Math.max($e+.65,hl+.84*Zt+.16*$e)}if(G2(Rc,ot,lt,Ye),Dp(yr,lt,Ye),Qs.seekLight(Pt),hs&&(hs.position.copy(Fe.position),hs.material.userData.skyClock.value=Pt),Vn&&(Vn.userData.clock.value=Pt),Yn&&(Yn.userData.clock.value=Pt),Vo.fog instanceof eu&&Rt!=="subsurface"){Fe.getWorldDirection(Zc);const $e=Math.asin(Math.max(-1,Math.min(1,Zc.y)))*180/Math.PI;Vo.fog.density=r1(ot,$e,Fe.position.y),zr!==Vo.fog.density&&(zr=Vo.fog.density,$t(_,"fogDensity",zr.toFixed(5)))}if(pr&&(pr.rotation.y=Ye?0:Math.sin(lt*.045)*.035,pr.position.x=Ye?0:Math.sin(lt*.08)*.12),hd(Ua,lt,Ye,Fe.position),hr.visible&&Ec){yh.value=Pt;for(let $e=0;$e<Lc.length;$e++)up(Lc[$e],Tc);ds&&(Ye||lt-Gc>=.45)&&(am(Tc),Gc=lt)}if(dr){for(let $e=0;$e<Kt.foamPatches.length;$e++){const Je=Kt.foamPatches[$e],Zt=Pt*Lh+Je.phaseOffset*.31,_t=ke.euclideanModulo(Je.x+ms.directionX*Zt+42,84)-42,bt=ke.euclideanModulo(Je.y+ms.directionY*Zt+42,84)-42,So=Q0(Kt,_t,bt,Pt)+.035;Xc.set(_t,So+(Js?ja(_t,bt,Va):0),-bt),Kc.set(Je.scale*(1.3+Kt.whitecapFraction),Je.scale*.42,1),Hc.compose(Xc,Th,Kc),dr.setMatrixAt($e,Hc)}dr.instanceMatrix.needsUpdate=!0}wp(vh,lt,Ye),Vn&&Vn.position.copy(Fe.position).addScaledVector(wh,vo.distance),Yn&&Yn.position.copy(Fe.position).addScaledVector(xh,vo.distance),Fe.updateMatrixWorld(),Hn.cull(Fe);const dl=Rc.stormLight?.material,Cr=ot.stormLight;en.update(Fe,Ke.domElement.height,Pt,wr,kt?.kind==="crew"?kt.id:null,dl instanceof At?(dl.opacity-Cr.baseOpacity)/Math.max(.001,Cr.peakOpacity-Cr.baseOpacity):0,Js);let ai=0;Qc.multiplyMatrices(Fe.projectionMatrix,Fe.matrixWorldInverse);for(const $e of Gn)!$e.visible||!rc($e.userData.formationUnit,Gt)||(an.copy($e.position).applyMatrix4(Qc),Math.abs(an.x)<=1&&Math.abs(an.y)<=1&&an.z>=-1&&an.z<=1&&(ai+=1));ol!==ai&&(ol=ai,$t(_,"formationVisible",String(ai))),sn=Yo?Fe.position.distanceTo(tn):1/0;const rn=sn<Yo*10;if(ds){const $e=rn?Yo*5:Uo.length===1?3.1:15;if($e!==Ic){Ic=$e;const Je=fa.shadow;Je.bias=rn?-4e-6:-7e-5,Je.normalBias=rn?Yo*.0035:Uo.length===1?.004:.012,Object.assign(Je.camera,{left:-$e,right:$e,bottom:-$e,top:$e}),Je.camera.updateProjectionMatrix(),!rn&&Uo.length>1&&(fa.target.position.set(0,0,0),fa.position.copy(gr).multiplyScalar(60))}rn&&(fa.target.position.copy(tn),fa.position.copy(tn).addScaledVector(gr,60))}if(Jc=Fe.position.y,cl(),Jn.invalidateFramebuffer(Jn.FRAMEBUFFER,Eh),Fe.position.y=hl,Ke.getContext().isContextLost()){ur();return}ys||Ar.submit(ko.status==="sampled-radial-native-color"||ko.status==="partial-core-only-budget"||Gn.length>=64),nl!==ko.status&&(nl=ko.status,$t(_,"dreamGlowProfile",ko.status)),Sr!==ko.renderedSubjects&&(Sr=ko.renderedSubjects,$t(_,"dreamGlowSources",String(Sr))),fr!==Gt&&(ka.presented(),fr=Gt,$t(_,"renderedLayer",Gt),$t(_,"renderedTheme",P),$t(_,"webgl","ready"),(F||W)&&Ce(!0))},ei=Rf(ll);Ac=ei.stop;const ys=Ye&&!W;gt.useRenderClock(!ys),ys&&(Mo=()=>ll(0),ge.current=Mo);function ti(){Bt=null,document.hidden||ee.current||Oo?ei.stop():ys?Mo():ei.start(),document.hidden||ee.current||Oo||ys?ka.pause():ka.prepare(Ke,Fe,cr,so)}Pc=()=>{Qn?.dispose(),$c(),ti()};const fl=()=>ti();document.addEventListener("visibilitychange",fl),ae.current=ti,ti();const jh=()=>{if(On||!_.clientWidth||!_.clientHeight||Bn===_.clientWidth&&Nn===_.clientHeight&&Ke.getPixelRatio()===Ai(_,Rt))return;const Ae=Ai(_,Rt);Tr(Ua,Ae,window.devicePixelRatio),u0(Ke,_.clientWidth,_.clientHeight,Ae),Bn=_.clientWidth,Nn=_.clientHeight,Mo()},ul=new ResizeObserver(jh);return ul.observe(_),()=>{ei.stop(),gt.useRenderClock(!1),Ar.clear(),ul.disconnect(),ae.current=null,ge.current=null,rt.current=null,wt.current=null,Ke.domElement.removeEventListener("pointerdown",qc),Ke.domElement.removeEventListener("pointercancel",on),Ke.domElement.removeEventListener("pointerup",Vc),Ke.domElement.removeEventListener("pointermove",Yc),Ke.domElement.removeEventListener("webglcontextlost",Cc),Ke.domElement.removeEventListener("webglcontextrestored",Dc),document.removeEventListener("visibilitychange",fl),Ke.domElement.style.removeProperty("cursor"),ne.current=()=>{},delete _.dataset.renderedLayer,delete _.dataset.renderedTheme,tr.current=null,delete _.dataset.seafloorResidents,Qs.refresh.paint=null,Qn?.dispose(),qn.dispose(),ko.clearSubjects(),delete _.dataset.dreamGlowProfile,delete _.dataset.dreamGlowSources,delete _.dataset.watchkeepers,delete _.dataset.watchWeather,F&&window.removeEventListener("sea-whistle-state",jc),delete _.dataset.embarked,delete _.dataset.flightHost,delete _.dataset.departure,delete _.dataset.shipBoat,delete _.dataset.formationUnits,delete _.dataset.formationMoving,delete _.dataset.formationVisible,ka.pause()}},[V,fs,nr,g,Oa,e,W,j,F,t,a,x,H,Me,Le,S,P,je,we,xo,bo,vo,Ye,Ma,Kt,Bo,ot,qa,Zs,_e]),Pe.useEffect(()=>()=>{const _=G.current,Te=X.current;if($n.current?.dispose(),$n.current=null,ce.current?.dispose(),ce.current=null,We.current?.dispose(),We.current=null,E.current?.dispose(),E.current=null,_){const Fe=le.current,gt=re.current;Fe&&_.domElement.removeEventListener("webglcontextlost",Fe),gt&&_.domElement.removeEventListener("webglcontextrestored",gt),_.renderLists.dispose(),_.dispose(),_.forceContextLoss(),_.domElement.parentNode&&_.domElement.parentNode.removeChild(_.domElement)}G.current=null,le.current=null,re.current=null,q.current=0,K.current=0,ue.current=!1,Te&&delete Te.dataset.webgl},[]);const hh=_=>{_.key!=="PageUp"&&_.key!=="PageDown"||(_.preventDefault(),qa(Dl(ye,_.key==="PageUp"?-1:1)))},dh=ye==="subsurface"?Na.activeBodyVisible?`${Jt==="sun"?"Sun":"Moon"} light is seen directly through the water surface—not as a reflection`:`${Jt==="sun"?"Sun":"Moon"} light does not pass the modeled water-and-weather sightline in this view`:bo.aboveHorizon?bo.aboveHorizon&&(ye==="surface"||ye==="air"||ye==="sky")?`The ${Jt} is direct; the broken facets on the water are its reflection`:`The ${Jt} is a direct sky sightline, not a reflection`:`The ${Jt} is not visible because it is below the horizon`,ph=y0(a,ot.fog.horizonDensity),xc=ke.degToRad(xo.sun.azimuth-Ue.heading),rr=Wf(a,ye,Tt.counts.nebula,ot.fog.horizonDensity,ot.clouds.regime),bc=_f(P,a,ot.fog.horizonDensity),mh=ye==="stars"?bc.transmission:P==="light"?.21:.06,gh=Bf(ye,Lo)*bc.exposure,Wn=ye!=="subsurface"?Cn(Dn[P][a],P,a,ot.fog.horizonDensity).map(_=>`#${_.toString(16).padStart(6,"0")}`):null;return Y.jsxs("div",{"data-sea-event":e??void 0,className:`battlefield-canvas layer-${ye}`,"data-hud-open":No??"none","data-plot-menu":Fo?"open":"closed",onKeyDownCapture:_=>{_.key==="Escape"&&Fo&&ca.current?.offsetParent&&(_.stopPropagation(),ir(),ca.current.focus())},"data-focused-subject":O?.key,"data-starfield-seed":Tt.seed,"data-starfield-stars":Tt.stars.length,"data-starfield-near":Tt.counts.near,"data-starfield-far":Tt.counts.far,"data-starfield-still":Tt.counts.still,"data-starfield-swirling":Tt.counts.swirling,"data-starfield-field-stars":Tt.counts.field,"data-starfield-nebula-stars":Tt.counts.nebula,"data-sky-seed":ut,"data-system-id":st+"-"+ut,"data-primary-radius":Ct.plan.primary.radius,"data-system-planets":1+Ct.plan.siblings.length,"data-system-moons":2+Ct.plan.moons.length,"data-sky-rotation":Tt.skyRotation?.elements.join(","),"data-sky-painting":Z,"data-sky-renderer":N,"data-trial-drill":F?j:void 0,"data-starfield-nebulae":Tt.nebulae.length,"data-starfield-meshes":Tt.stars.length>0?Rr.maxMeshes:0,"data-starfield-occlusion":"scene-depth","data-starfield-appearance":Tt.appearance,"data-starfield-animation":Ye?"still":"alive-bounded-wander","data-sky-canopy":ye==="subsurface"?"subsurface":"faceted-pastel-gradient","data-sky-twilight-warmth":ye==="subsurface"?"0":y0(a,ot.fog.horizonDensity).toFixed(3),"data-time":a,"data-dream-emission":a==="day"?"off":Ye?"still":"breathing","data-dream-emission-halo":a==="day"?"none":"shape-derived-radial-convolution","data-dream-emission-fallback":"core-only-reduced-profile","data-dream-emission-occlusion":"scene-depth-fog-waves","data-dream-emission-max-halo-meshes":Pi.maxHaloMeshes,"data-dream-emission-halo-meshes":0,"data-weather-tier":ot.precipitation.tier,"data-fog-class":ot.fog.classification,"data-fog-banks":ot.fog.banks.length,"data-fog-density":ot.fog.horizonDensity.toFixed(5),"data-cloud-regime":ot.clouds.regime,"data-cloud-masses":ot.clouds.masses.length,"data-cloud-lobes":ot.clouds.lobeCount,"data-cloud-geometry":ot.clouds.masses.length?"cohesive-faceted-shells":"none","data-cloud-motion":ot.clouds.masses.length?Ye?"still":"bounded-drifting-breathing-morphing":"none","data-precipitation-presentation":ot.precipitation.presentation,"data-precipitation-source":"cloud-bases","data-precipitation-cells":ot.precipitation.cells.length,"data-precipitation-particle-size":ot.precipitation.particleSize.toFixed(2),"data-precipitation-fall-speed":ot.precipitation.fallSpeed.toFixed(2),"data-precipitation-streak-length":ot.precipitation.streakLength.toFixed(2),"data-precipitation-rendered":o!=="none"&&js(ye)?o:"none","data-precipitation-particles":js(ye)?ot.precipitation.particleCount:0,"data-rain-curtains":js(ye)?ot.precipitation.curtainCount:0,"data-storm-light":ot.stormLight.visible?"localized-non-flashing":"none","data-subsurface-aperture":Na.surfaceApertureOpen?"open":"closed","data-celestial-visible":vo.renderInScene?"true":"false","data-celestial-appearance":vo.renderInScene?vo.appearance:"not visible","data-celestial-reflection":vc?Jt:"none","data-moon-phase-geometry":Jt==="moon"?"illuminated-facets-only":"not-active","data-moon-dark-side":Jt==="moon"?"transparent":"not-active","data-wave-components":Kt.components.length,"data-wave-foam-patches":Kt.foamPatches.length,"data-wave-heading":Math.round(Kt.travelHeading),"data-wave-peak-to-trough":Kt.peakToTrough,"data-aurora":Lo?Bo.hemisphere:"none","data-aurora-bands":Lo?Bo.bands.length:0,"data-aurora-geometry":Lo?"domain-warp-spline-multiveils":"none","data-aurora-engine":Lo?"fastnoise-lite-domain-warp-mit-adaptation":"none","data-aurora-motion":Lo?Ye?"still":"snaking-wavering-breathing":"none","data-aurora-darkness":Bo.darknessMultiplier.toFixed(2),"data-render-scheduling":Ye?"event-driven":"animated","data-contact-domain":sr??"none","data-visible-unknown-contacts":_n.length,"data-habitat":je==="subsurface"?Dt.key:void 0,"data-seafloor":je==="subsurface"?ls.habitat.name:void 0,"data-fish-species":je==="subsurface"?Dt.fishLabel:void 0,"data-fish-schools":je==="subsurface"?jn:void 0,"data-fish-individuals":je==="subsurface"?Dt.schoolCount+Dt.solitaryCount:void 0,"data-wildlife-groups":new Set(Yt.map(_=>_.groupId)).size,"data-wildlife-individuals":Yt.length,"data-wildlife-proximity":ba.proximityToLand,"data-wildlife-status":"environmental-nontactical","data-wildlife-engine":Yt.length?"articulated-low-poly-wildlife":"none","data-wildlife-motion":Yt.length?Ye?"active-pose-frozen":"bounded-route-active":"none","data-wildlife-route":Yt.length?"coordinated-ecological-groups":"none","data-wildlife-resting-penguins":Yt.filter(_=>_.kind==="penguin"&&_.restingPose).length,"data-wildlife-interaction":Yt.length?"click-or-keyboard-greeting":"none","data-wildlife-last-reaction":To.memberId||"none",ref:X,role:"group",tabIndex:0,"aria-label":"Interactive three-dimensional tactical plot","aria-describedby":`battlefield-state-note sky-model-note environment-visual-note weather-visual-note contact-visual-note wave-visual-note${Yt.length?" wildlife-visual-note":""}${Tt.stars.length>0||Tt.nebulae.length>0?" starfield-visual-note":""}${Lo?" aurora-visual-note":""}${ye==="subsurface"?" subsurface-optics-note":""}`,"aria-keyshortcuts":`ArrowLeft ArrowRight ArrowUp ArrowDown + - PageUp PageDown${Wt?" F":""}`,onKeyDown:hh,children:[Y.jsx("div",{ref:xe,className:"plot-framing-area","aria-hidden":"true",style:{position:"absolute",left:"var(--battlefield-safe-left, 0px)",right:"var(--battlefield-safe-right, 0px)",height:0,pointerEvents:"none"}}),Y.jsx("div",{ref:oe,className:"fallback-scene","aria-hidden":"true",children:Y.jsxs("div",{className:"fallback-layers",children:[Wn&&Y.jsx("div",{className:"fallback-warm-sky",style:{background:`radial-gradient(ellipse at ${50+85*Math.sin(xc)}% 95%, rgba(255,195,138,${ph*(.14+.18*Math.max(0,Math.cos(xc)))}), transparent 56%), linear-gradient(180deg, ${Wn[0]}, ${Wn[1]} 64%, ${Wn[2]})`}}),Y.jsxs("div",{className:"fallback-stars",style:{opacity:Nf(ye,a)},children:[!Se&&rr>0&&Y.jsx("div",{className:"fallback-night-wash",style:{opacity:rr*(1-mh),filter:`brightness(${gh**(1/2.2)})`},children:Y.jsx("div",{style:{backgroundImage:d3,transform:ud(Ue.heading,Ue.elevation)}})}),fh]}),Jt==="sun"&&vo.renderInScene&&ye!=="subsurface"&&Y.jsx("div",{className:"fallback-sun","data-tangent":Fu(vo)*vo.haloRadius/vo.distance,style:{opacity:ye==="stars"?1:Math.exp(-((vo.distance*ot.fog.horizonDensity)**2))},children:Y.jsx("i",{style:{width:`${100*vo.bodyRadius/vo.haloRadius}%`}})}),Lo&&Y.jsx("div",{className:"fallback-aurora",style:{mixBlendMode:"normal"},children:Bo.bands.map((_,Te)=>Y.jsx("i",{style:{left:`${Math.max(-105,Math.min(78,-23+_.x*.94))}%`,top:`${Math.max(-22,37-_.height*(ye==="surface"?.81:.78))}%`,width:`${Math.max(128,_.width*1.63)}%`,minWidth:0,height:`${Math.max(23,_.verticalSpan*4.6)}%`,WebkitMaskImage:"linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",maskImage:"linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%)",WebkitMaskComposite:"source-in",maskComposite:"intersect","--aurora-color":`#${_.color.toString(16).padStart(6,"0")}`,"--aurora-accent":`#${_.accentColor.toString(16).padStart(6,"0")}`,"--aurora-lower-edge":`#${_.lowerEdgeColor.toString(16).padStart(6,"0")}`,"--aurora-opacity":Math.min(.94,_.opacity*1.85)*nu(_.layer),"--aurora-duration":`${Math.round(_.primaryPeriod)}s`,"--aurora-phase":`${-_.phase*3}s`,"--aurora-depth":`${(Te-(Bo.bands.length-1)/2)*24}px`,"--aurora-tilt":`${_.tilt}rad`},children:Y.jsx("canvas",{ref:h3,"data-phase":_.phase,"data-color":`#${_.color.toString(16).padStart(6,"0")}`,"data-accent":`#${_.accentColor.toString(16).padStart(6,"0")}`,"data-lower":`#${_.lowerEdgeColor.toString(16).padStart(6,"0")}`},_.phase)},Te))}),Y.jsx("div",{className:`fallback-clouds ${ot.clouds.regime}`,children:ot.clouds.masses.map((_,Te)=>Y.jsx("i",{style:{left:`${Math.max(-18,Math.min(92,46+_.x*1.75))}%`,top:`${Math.max(1,38-_.y*2.35)}%`,width:`${Math.max(11,_.scaleX*2.5)}%`,height:`${Math.max(5,_.scaleY*4.25)}%`,opacity:_.opacity,"--cloud-duration":`${Math.round(30+1/_.breathSpeed)}s`,"--cloud-drift-x":`${(ot.clouds.driftX>=0?1:-1)*(5+_.driftScale*3)}%`,"--cloud-phase":`${-_.phase*4}s`}},Te))}),Y.jsx("div",{className:`fallback-fog ${ot.fog.classification}`,children:ot.fog.banks.map((_,Te)=>Y.jsx("i",{style:{left:`${Math.max(-15,Math.min(95,50+_.x*1.8))}%`,top:`${46+Te*6}%`,width:`${Math.max(24,_.scaleX*4)}%`,opacity:_.opacity,animationDelay:`${-_.phase*2}s`}},Te))}),Y.jsx("div",{className:"fallback-horizon"}),vc&&Y.jsxs("div",{className:`fallback-celestial-reflection ${Jt}`,style:{opacity:Math.sqrt(lh)},children:[Y.jsx("i",{}),Y.jsx("i",{}),Y.jsx("i",{}),Y.jsx("i",{}),Y.jsx("i",{})]}),Y.jsx("div",{className:`fallback-waves ${u?"storm":o}`,style:{"--wave-duration":`${Math.max(2.8,8/Kt.components[0].angularSpeed)}s`}}),u&&h&&Y.jsx("i",{className:"fallback-lightning"}),Y.jsx("div",{className:"fallback-grid",style:{transform:`rotateX(64deg) rotateZ(${-Ue.heading}deg)`}}),t!=="ocean"&&(ye==="air"||ye==="surface")&&Array.from({length:9},(_,Te)=>Y.jsx("i",{className:`ice-floe ice-${Te+1}`},Te)),lo,Y.jsx("div",{className:"fallback-sea-life",children:je==="subsurface"&&Array.from({length:Dt.solitaryCount+jn},(_,Te)=>Y.jsx("i",{className:Te<Dt.solitaryCount?"solitary":"schooling",style:{left:`${12+Te*23%76}%`,top:`${24+Te*17%57}%`,animationDelay:`${-(Te%9)*.7}s`}},Te))}),Y.jsxs("div",{className:"fallback-wildlife",children:[Yt.map((_,Te)=>_.medium==="ice"&&Y.jsx("b",{className:"wildlife-support",style:{left:`${Math.max(4,Math.min(94,50+_.x*2.1))}%`,top:`${59+Te*7%20}%`,transform:`translate(-24px, ${_.kind==="seal"?5:10}px)`}},`support-${_.id}`)),Yt.map((_,Te)=>Y.jsx("i",{className:`wildlife-creature wildlife-${_.kind} wildlife-${_.medium}${_.restingPose?" wildlife-resting":""}${To.memberId===_.id?" reacting":""}`,onClick:()=>hc(_),style:{left:`${Math.max(4,Math.min(94,50+_.x*2.1))}%`,top:`${_.medium==="air"?Math.max(8,Math.min(52,55-_.y*3.8)):_.medium==="subsurface"?Math.max(38,Math.min(88,48+_.depth*8)):59+Te*7%20}%`,"--wildlife-scale":Math.max(.46,Math.min(.66,.42+_.scale*.45)).toFixed(2),"--wildlife-duration":`${Math.round(10+1/_.speed)}s`,"--wildlife-delay":`${(-_.phase*2).toFixed(1)}s`}},`${_.groupId}-${_.id}-${To.memberId===_.id?To.nonce:0}`))]}),_n.map((_,Te)=>Y.jsx("i",{className:`fallback-contact contact-${_.domain}`,style:{left:`${Math.max(5,Math.min(94,50+_.x*2.9))}%`,top:`${_.domain==="air"?18+Te*13%24:_.domain==="surface"?42+Te*17%31:52+Te*19%30}%`,transform:`scale(${_.scale}) rotate(${_.heading}rad)`}},`${_.domain}-${Te}`)),o!=="none"&&js(ye)&&Y.jsx("div",{className:`fallback-weather ${o} weather-tier-${ot.precipitation.tier} ${ot.precipitation.presentation}`,children:ot.precipitation.cells.map((_,Te)=>Y.jsx("i",{style:{left:`${Math.max(-8,Math.min(94,46+_.x*1.75-_.spreadX*1.35))}%`,top:`${Math.max(8,Math.min(46,47-_.cloudBaseY*2.35))}%`,width:`${Math.max(13,_.spreadX*2.7)}%`,"--weather-flake-size":`${Math.max(2.6,ot.precipitation.particleSize*.72).toFixed(1)}px`,"--weather-density":`${Math.max(6,29-ot.precipitation.tier*4.2).toFixed(1)}px`,"--weather-phase":`${-(Te*.47+_.driftScale).toFixed(2)}s`}},Te))})]})}),O&&!(F&&ye==="surface"&&Ve&&ie)&&Y.jsxs("div",{className:"subject-controls",children:[In&&Y.jsxs("button",{type:"button",onClick:()=>ar(In.index),"aria-label":"Follow "+In.name,children:[Y.jsx(Aa,{name:"people"}),Y.jsx("span",{children:In.name.split(" · ")[0]})]}),Y.jsxs("button",{type:"button","aria-label":"Return to formation",onClick:()=>V(null),children:[Y.jsx("span",{children:O.kind==="wildlife"?O.choice.name:O.label}),Y.jsx(Aa,{name:"close"})]})]}),F&&Y.jsxs("div",{className:"trial-nav",children:[Y.jsx(Ud,{heading:Ue.heading,direction:Ue.direction}),Y.jsx(Vd,{heading:Ue.heading,windHeading:m,speed:g,sea:n,elevation:Ue.elevation}),Oa.length>0&&(ye==="surface"||ye==="subsurface")&&Y.jsxs("div",{className:"animal-controls",children:[Y.jsxs("button",{className:"watch-life","aria-label":"Follow wildlife",type:"button",onClick:()=>{const _=En.findIndex(Te=>Te.index===J);ar(En[(_+1)%En.length].index)},children:[Y.jsx(Aa,{name:"animal"}),"Wildlife"]}),Y.jsxs("label",{className:"wildlife-choices",children:[Y.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:Y.jsx("path",{d:"m4 6 4 4 4-4"})}),Y.jsxs("select",{"aria-label":"Choose wildlife",value:J,onChange:_=>ar(Number(_.target.value)),children:[Y.jsx("option",{value:-1,children:"Return to formation"}),En.map(_=>Y.jsx("option",{value:_.index,children:_.name},_.index))]})]})]}),ye==="subsurface"&&Y.jsxs("div",{className:"animal-controls watch-controls seafloor-controls",children:[Y.jsxs("button",{type:"button",className:"watch-life crew-button","aria-label":"Explore seafloor",onClick:()=>or(),children:[Y.jsx(Aa,{name:"subsurface"}),"Seafloor"]}),Y.jsxs("label",{className:"deck-picker",children:[Y.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:Y.jsx("path",{d:"m4 6 4 4 4-4"})}),Y.jsxs("select",{"aria-label":"Seafloor life",value:O?.kind==="seafloor"?O.species??"site":"",onChange:_=>{const Te=_.target.value;Te?or(Te==="site"?void 0:Te):V(null)},children:[Y.jsx("option",{value:"",children:"Return to formation"}),Y.jsx("option",{value:"site",children:ls.habitat.name}),fc&&Y.jsx("option",{value:"shoal",children:"Reef shoal"}),ls.kinds.map(_=>Y.jsx("option",{value:_,children:oa[_][0]},_))]})]})]}),ye==="surface"&&Ve&&Y.jsxs("div",{className:"animal-controls watch-controls",children:[Y.jsxs("button",{className:"watch-life crew-button",type:"button","aria-label":ie?"Return to ship":"Follow deck crew",onClick:()=>uc(ie?"":"captain"),children:[Y.jsx(Aa,{name:ie?"close":"people"}),ie&&O&&O.kind!=="wildlife"?O.label:"Crew"]}),Y.jsxs("label",{className:"deck-picker",children:[Y.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:Y.jsx("path",{d:"m4 6 4 4 4-4"})}),Y.jsxs("select",{"aria-label":"Deck watch and departures",value:ie,onChange:_=>{_.target.value==="air"?(de(),qa("air")):_.target.value==="watch-flight"?de(!0):_.target.value==="watch-boat"?ve.current=Ge.current:uc(_.target.value)},children:[Y.jsx("option",{value:"",children:"Return to ship"}),Object.entries(Bm).map(([_,Te])=>Y.jsx("optgroup",{label:Te,children:dt.filter(Fe=>Fe.duty===_).map(({id:Fe,title:gt})=>Y.jsx("option",{value:Fe,children:gt},Fe))},_)),O?.kind==="crew"&&!Ye&&Y.jsxs("optgroup",{label:"Stay with crew",children:[Y.jsx("option",{value:"watch-flight",children:"Watch takeoff"}),Y.jsx("option",{value:"watch-boat",children:"Watch boat launch"})]}),Y.jsxs("optgroup",{label:"Departures",children:[Y.jsx("option",{value:"air",children:"Launch aircraft"}),Y.jsxs("option",{value:"boat",children:["Deploy ",r0(Ve).toLowerCase()]})]})]})]})]}),ye==="air"&&T&&!Ye&&Y.jsxs("button",{className:"watch-life flight-again",type:"button","aria-label":"Replay launch from "+T,onClick:()=>de(),children:[Y.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:Y.jsx("path",{d:"M3 11a9 9 0 1 1 2 7M3 4v7h7"})}),T]}),bo.aboveHorizon&&(ye==="sky"||ye==="stars")&&Y.jsxs("button",{className:"watch-life find-body",type:"button",onClick:()=>{be.current=ye==="stars",he.current?.navigation.findBody()},children:[Y.jsx(Aa,{name:Jt==="sun"?"day":"moon"}),Jt==="sun"?"Find Sun":"Find Moon"]}),ye==="sky"&&Lo&&Y.jsxs("button",{className:"watch-life find-aurora",type:"button",onClick:()=>he.current?.navigation.findAurora(),children:[Y.jsx(Aa,{name:"wind"}),"Aurora"]}),Y.jsx("div",{className:"trial-layers",role:"group","aria-label":"Camera",children:Ei.slice().reverse().map(_=>Y.jsxs("button",{type:"button","aria-pressed":ye===_,onClick:()=>{R.current=null,U(null),be.current=!1,_===ye?he.current?.navigation.recenter():qa(_)},children:[Y.jsx(Aa,{name:_}),_==="subsurface"?"Depths":_]},_))})]}),Y.jsxs("button",{ref:ca,"aria-label":"Plot","aria-description":`Current layer: ${ye}`,type:"button",className:"mobile-plot-menu","aria-expanded":Fo,"aria-controls":["plot-bearing","plot-contact-key","plot-celestial",...ye==="stars"||ye==="subsurface"?["plot-environment"]:[]].join(" "),onClick:()=>Fo?ir():Ut(!0),children:[Y.jsx("small",{children:ye}),"Plot"]}),Y.jsxs("details",{id:"plot-bearing",className:"plot-data-readout",open:No==="plot",children:[Y.jsxs("summary",{id:"tactical-heading",onClick:_=>{_.preventDefault(),us("plot",No!=="plot")},children:[Y.jsxs("span",{className:"hud-label-long",children:[ye.toUpperCase()," · PLOT"]}),Y.jsx("span",{className:"hud-label-short",children:"VIEW"}),Y.jsx("b",{"aria-hidden":"true"})]}),Y.jsxs("div",{className:"plot-data-details",children:[Y.jsx("strong",{children:"SIMULATION GRID N-04"}),Y.jsx("div",{className:"depth-control",role:"group","aria-label":"Tactical plot view",children:Ei.map(_=>Y.jsx("button",{type:"button","aria-pressed":ye===_,onClick:()=>qa(_),children:_},_))}),Y.jsx("p",{className:"plot-gesture-help",children:"Zoom out from the depths through Surface, Air and Sky to Stars. Reverse the scroll or pinch to come back."}),Y.jsxs("div",{className:"plot-data-telemetry",children:[Y.jsx("i",{"aria-hidden":"true",children:Y.jsx("b",{style:{transform:`rotate(${Ue.heading}deg)`}})}),Y.jsxs("div",{children:[Y.jsxs("span",{children:["VIEW · ",ye.toUpperCase()]}),Y.jsxs("strong",{children:[String(Ue.heading).padStart(3,"0"),"° ",Ue.direction]}),Y.jsxs("small",{children:["ELEVATION ",Ue.elevation>=0?"+":"",Ue.elevation,"° · RANGE ",Ue.distance.toFixed(1)]})]})]}),Wt&&Y.jsxs("button",{className:"plot-focus-action",type:"button",onClick:()=>{ir(),X.current?.focus({preventScroll:!0}),he.current?.navigation.focus()},children:["Focus ",Wt," ",Y.jsx("kbd",{"aria-hidden":"true",children:"F"})]})]})]}),Y.jsxs("details",{id:"plot-contact-key",className:"legend",open:No==="contacts",children:[Y.jsxs("summary",{onClick:_=>{_.preventDefault(),us("contacts",No!=="contacts")},children:[Y.jsx("span",{className:"hud-label-long",children:"CONTACT KEY"}),Y.jsx("span",{className:"hud-label-short",children:"KEY"}),Y.jsx("b",{"aria-hidden":"true"})]}),Y.jsxs("div",{className:"legend-items",children:[Y.jsxs("span",{children:[Y.jsx("i",{className:"friendly"})," FRIENDLY"]}),Y.jsxs("span",{children:[Y.jsx("i",{className:"unknown"})," UNKNOWN"]}),Y.jsxs("span",{children:[Y.jsx("i",{className:"objective"})," OBJECTIVE"]}),Y.jsx("small",{children:yc})]})]}),Y.jsx("p",{className:"visually-hidden","aria-live":"polite","aria-atomic":"true",children:mt}),xo&&bo&&Y.jsx(Gg,{celestial:xo,bodyKind:Jt,time:a,scenarioDate:Ro.calendarDate,viewHeading:Ue.heading,currentPhaseContentActive:L,opticalAppearance:dh,open:No==="celestial",onOpenChange:_=>us("celestial",_)}),ye==="stars"&&Y.jsxs("details",{id:"plot-environment",className:"environment-readout star-environment-readout",open:No==="environment",children:[Y.jsxs("summary",{onClick:_=>{_.preventDefault(),us("environment",No!=="environment")},children:[Y.jsx("strong",{className:"hud-label-long",children:"SKY LIGHTS"}),Y.jsx("strong",{className:"hud-label-short",children:"STARS"}),Y.jsx("b",{"aria-hidden":"true"})]}),Y.jsxs("div",{className:"environment-readout-details",children:[Y.jsxs("span",{children:[Tt.stars.length," VISIBLE LIGHTS · FULL STARFIELD"]}),Y.jsx("small",{children:"Crystalline canopy · tactical contacts are omitted"})]})]}),ye==="subsurface"&&Y.jsxs("details",{id:"plot-environment",className:"environment-readout life-environment-readout",open:No==="environment",children:[Y.jsxs("summary",{onClick:_=>{_.preventDefault(),us("environment",No!=="environment")},children:[Y.jsx("strong",{className:"hud-label-long",children:"SUBSURFACE DATA"}),Y.jsx("strong",{className:"hud-label-short",children:"SUBSEA"}),Y.jsx("b",{"aria-hidden":"true"})]}),Y.jsxs("div",{className:"environment-readout-details",children:[Y.jsxs("span",{children:[Dt.fishLabel," · ",jn," schools · ",Dt.schoolCount," fish · ",Dt.solitaryCount," foragers · ",Yt.length," larger animals"]}),Y.jsxs("label",{className:"bottom-survey",children:[Y.jsx("span",{children:ls.habitat.name}),Y.jsx("span",{"aria-hidden":"true",children:"⌄"}),Y.jsxs("select",{"aria-label":"Explore seafloor",value:"",onChange:_=>{const Te=_.target.value;Te&&(us("environment",!1),or(Te==="site"?void 0:Te))},children:[Y.jsx("option",{value:"",children:"Explore seafloor"}),Y.jsx("option",{value:"site",children:ls.habitat.name}),fc&&Y.jsx("option",{value:"shoal",children:"Reef shoal"}),ls.kinds.map(_=>Y.jsx("option",{value:_,children:oa[_][0]},_))]})]}),Y.jsxs("small",{children:[Dt.depthLabel," · wildlife is non-tactical scenery · ",Tt.stars.length," brightness-qualified celestial points · ",Na.description]})]})]}),Y.jsx("span",{id:"battlefield-state-note",className:"visually-hidden",children:`Viewing ${ye}. Heading ${Ue.heading} degrees ${Ue.direction}; elevation ${Ue.elevation} degrees. ${v}, ${t}, ${i}, ${a}. Weather: ${u?"storming with ":""}${o==="none"?Yd(s):`${ot.precipitation.presentation} ${o}`}. Wind travels toward ${m} degrees at ${g} knots; current travels toward ${M} degrees at ${p} knots; resulting waves travel toward ${Kt.travelHeading} degrees.${ot.stormLight.visible?" Static low-poly lightning geometry remains visible with localized, eased, non-flashing cloud-interior light.":""}${a==="day"?"":" Visible selected vessels, submarines, aircraft, and creatures retain crisp native-color silhouettes; supported WebGL rendering spreads their own colors softly into nearby darkness. Decorative modulation is disabled with reduced motion."}${Lo?" Aurora is visible and described separately.":""}${ye==="stars"?` Sky conditions: ${er.clarity}. The complete crystalline canopy remains present in every Stars view.`:""}${ye==="subsurface"?` ${Dt.depthLabel}. ${jn} schools of ${Dt.fishLabel}, ${Dt.schoolCount} fish in all, and ${Dt.solitaryCount} foragers.`:""}`}),Y.jsxs("span",{id:"environment-visual-note",className:"visually-hidden",children:["Scroll down or pinch your fingers together to rise from Subsurface through Surface, Air and Sky to Stars. Scroll up or spread your fingers to descend toward the ship and below the water. Change layers with Shift and scroll, a vertical two-finger swipe, Page Up and Page Down, or the labelled options in Plot. Drag or use arrow keys on the plot to rotate the current view.",Wt&&` Double-click or double-tap the water, or press F on the plot, to frame your ${Wt}.`]}),Y.jsxs("span",{id:"weather-visual-note",className:"visually-hidden",children:[ot.description," ",a==="day"?"Dream emission is inactive in daylight.":"Visible vessels, submarines, aircraft, and creatures keep their native faceted cores. Supported WebGL rendering adds shape-derived, short-range colored light with depth and fog attenuation; reduced motion holds the light steady. The non-WebGL fallback preserves readable cores without decorative halos."]}),Y.jsx("span",{id:"contact-visual-note",className:"visually-hidden",children:yc}),Y.jsx("span",{id:"wave-visual-note",className:"visually-hidden",children:Kt.description}),Yt.length>0&&Y.jsxs(Y.Fragment,{children:[Y.jsx("button",{type:"button",className:"wildlife-keyboard-greet",onClick:ch,children:"Greet a visible animal"}),Y.jsxs("span",{id:"wildlife-visual-note",className:"visually-hidden",children:[rh," Each moving detail follows a bounded ecological route. Birds coordinate flapping and gliding in squadrons, and marine pods travel together. Upright penguin details autonomously cycle through forming ranks, marching, left and right turns, inspection, about-face, saluting, foraging, and standing rest. Animals lie down only on supporting ice; never the whole group of penguins. Greeting a resting penguin prompts a grounded recovery, confused head scratch, and return to rest without spinning. Reduced motion holds a stable articulated pose. Every response is habitat-appropriate and changes no gameplay state."]})]}),Y.jsx("span",{id:"wildlife-reaction-status",className:"visually-hidden",role:"status","aria-live":"polite","aria-atomic":"true",children:To.message}),ye==="subsurface"&&Y.jsx("span",{id:"subsurface-optics-note",className:"visually-hidden",children:Na.description}),Lo&&Y.jsx("span",{id:"aurora-visual-note",className:"visually-hidden",children:Bo.description}),(Tt.stars.length>0||Tt.nebulae.length>0)&&Y.jsxs("span",{id:"starfield-visual-note",className:"visually-hidden",children:[uh,rr>0&&" Clouds of interstellar dust and moving layers of brushwork cross the Milky Way behind the stars. Stars view reveals the full chart even in daylight."]})]})}const C3=Pe.memo(x3);export{C3 as default};
