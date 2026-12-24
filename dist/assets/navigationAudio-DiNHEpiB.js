import{s as X,a as K,r as Qa}from"./wildlife-C6fwhFDo.js";import{k as lt,h as st,a1 as ya,ac as va,m as mt,V as q,C as E,av as ts,ap as Zt,B as ba,F as De,S as ae,a2 as Qt,a3 as wa,a4 as xa,a5 as Ma,l as Pe,M as Fe,i as Re,_ as Ie,aA as ka,R as se,j as Le,aO as Ce,I as es,E as Sa,p as as,t as Lt,X as ss,d as Aa,Y as os,s as je,G as ns,n as is,aP as He,a as Wt,A as rs,U as cs,x as ls,y as hs,L as us}from"./three-renderer-BKAUQyqO.js";import{w as ds}from"./index-CpiYza5U.js";function fs(){return{position:[0,0,0],velocity:[0,0,0],heading:0,bank:0,pitch:0,visualScale:1,speed:0,moving:!1,motionStrength:0}}const et=(t,e,a,s,o,n=0,i=1,r=1)=>Object.freeze({propulsion:t,handling:e,minimumDuration:a,relativeSpeed:s,acceleration:o,maxBank:n,propulsorRate:i,disturbance:r}),ps=et("multi-screw","large-displacement",5.1,1.6,.5,0,.65,1),re=et("twin-screw","large-displacement",4.7,1.8,.6,0,.75,.9),ms=et("twin-screw","escort",3.8,2.2,.8,0,1,.85),gs=et("twin-screw","escort",3.5,2.3,.9,0,.9,.7),ys=et("waterjet","littoral",2.7,2.8,1.5,0,1.4,.55),_e=et("azimuth-thruster","precision-support",3.8,1.8,.85,0,.8,.5),vs=et("electric-screw","quiet-patrol",4.2,1.65,.6,0,.65,.2),bs=et("pumpjet","ocean-submarine",3.7,2.2,.8,0,.9,.3),ce=et("turbofan","fast-fixed-wing",2.7,4.2,2.3,.65,1,.25),Ft=et("turbofan","fast-fixed-wing",3.2,3.5,1.7,.5,1,.22),$t=et("turboprop","persistent-fixed-wing",3.8,2.8,1.2,.38,1.1,.2),Ve=et("rotor","rotary",2.8,2.1,1.45,.28,1,.8),le=et("rotor","rotary",3.5,1.7,1,.22,.8,1),Ue=et("electric-rotor","rotary",2.2,1.8,1.8,.3,1.3,.35),Ge=Object.freeze({"fleet-aviation-ship":ps,"short-deck-aviation-ship":re,"expeditionary-aviation-dock":re,"uncrewed-aviation-ship":re,"area-defense-destroyer":ms,"multirole-frigate":gs,"stealth-littoral-corvette":ys,"autonomous-mine-support-ship":_e,"undersea-systems-tender":_e,"air-independent-submarine":vs,"long-endurance-submarine":bs,"deck-multirole-aircraft":ce,"deck-long-range-strike-aircraft":Ft,"deck-interceptor-aircraft":ce,"short-takeoff-aircraft":ce,"short-deck-strike-aircraft":Ft,"electromagnetic-support-aircraft":Ft,"fixed-wing-surveillance-aircraft":$t,"maritime-patrol-aircraft":$t,"command-relay-aircraft":$t,"rotary-surveillance-aircraft":le,"maritime-mission-helicopter":Ve,"mine-countermeasure-rotorcraft":le,"shipborne-rescue-rotorcraft":Ve,"heavy-utility-rotorcraft":le,"uncrewed-combat-aircraft":Ft,"long-endurance-uncrewed-strike":$t,"low-signature-uncrewed-scout":Ft,"uncrewed-refueling-aircraft":Ft,"uncrewed-surveillance-rotorcraft":Ue,"uncrewed-logistics-aircraft":Ue});function ws(t){const e=Object.hasOwn(Ge,t)?Ge[t]:void 0;if(!e)throw new RangeError(`No presentation propulsion profile for ${t}.`);return e}const xs=4,on=Math.PI*2/80,nn={solo:"Solo",chevron:"Chevron",fan:"Fan break",wave:"Rolling wave",wheel:"Pinwheel"},za=[0,-1,1,-2,2],we=2*Math.PI,Ne=(t,e)=>Math.max(-e,Math.min(e,t)),Ms=t=>t*t*(3-2*t),ks={chevron:[1,0,0,0],fan:[0,1,0,0],wave:[0,0,1,0],wheel:[0,0,0,1]};function Pa(t){return t==="air"?10:t==="surface"?18:15}function Fa(){return{weights:[0,0,0,0],turn:0}}function Ss(){return{shape:Fa(),before:[0,0,0],after:[0,0,0]}}function xe(t,e,a=Fa()){const s=ks[t.target.drill],o=we/Pa(t.target.domain),n=e-t.startedAt,i=t.cue;if(!i||n>=t.duration){for(let r=0;r<4;r++)a.weights[r]=s[r];a.turn=s[3]*n*o}else{const r=Ms(Math.max(0,n/t.duration));for(let h=0;h<4;h++)a.weights[h]=i.from[h]+(s[h]-i.from[h])*r;a.turn=(i.turn+i.rate*n)*(1-r)+s[3]*n*o*r}return a}const rt=1/120;function As(t,e){const{weights:a,turn:s}=xe(t,e),o=(xe(t,e+rt).turn-s)/rt;return{from:a,turn:Math.atan2(Math.sin(s),Math.cos(s)),rate:o}}function he(t,e,a,s){const{target:o}=t,n=za[o.ordinal],i=Math.abs(n),{weights:[r,h,u,c],turn:l}=xe(t,e,s),p=(e-t.patrolOrigin)*we/Pa(o.domain),d=(1+Math.sin(p))*.5,f=p-n*1.13,m=i===2?1:2,y=Math.sign(n)*m*we/5,g=r*(1-i)*(2.35+.7*Math.sin(p))+h*(1-i)*(3.2-4.65*d)+u*2.55*Math.sin(f)+c*5.9*Math.cos(y),v=n*(r*2.2+h*(2.16+d*.91)+u*2.2)+c*5.9*Math.sin(y),b=l+(r*.32+u*.12)*Math.sin(p)+h*.09*Math.cos(p),x=Math.cos(b),w=Math.sin(b),M=o.clearanceRadius,S=r*.56*Math.cos(p-i*.92)+h*.45*(i-1)*Math.cos(p)+u*Math.cos(f)+c*.74*Math.sin(l+y*2),k=o.domain==="air"?5.8+1.18*S:o.domain==="subsurface"?-3.96+.74*S:.16;return a[0]=M*(g*x-v*w+.48*(1-c)*Math.cos(p)),a[1]=k,a[2]=M*(g*w+v*x+.66*(1-c)*Math.sin(p)),a}function zs(t,e,a=fs(),s=Ss()){const{target:o}=t,n=he(t,e-rt,s.before,s.shape),i=he(t,e+rt,s.after,s.shape),r=he(t,e,a.position,s.shape),h=(i[0]-n[0])/(2*rt),u=(i[1]-n[1])/(2*rt),c=(i[2]-n[2])/(2*rt),l=(i[0]+n[0]-2*r[0])/(rt*rt),p=(i[2]+n[2]-2*r[2])/(rt*rt),d=ws(o.type),f=o.domain==="air",m=Math.hypot(h,u,c),y=(f?6.1:xs)*(1-s.shape.weights[3]),g=h+y,v=Math.max(.01,Math.hypot(g,c)),b=(g*p-c*l)/v,x=d.handling==="rotary"?(l*g+p*c)/v*.034:0;return a.velocity[0]=h,a.velocity[1]=u,a.velocity[2]=c,a.heading=Math.atan2(-c,g),a.bank=f?Ne(Math.atan2(b,4.1),d.maxBank):0,a.pitch=Ne(Math.atan2(u,v)-x,f?.24:.14),a.visualScale=o.visualScale,a.speed=m,a.moving=!0,a.advance=y,a.motionStrength=Math.min(1,m/d.relativeSpeed),a}function Ra(t,e,a,s){const o=s?.target.drill&&!s.frozen&&!a?As(s,e):void 0;return{target:t,frozen:a,startedAt:e,duration:o?2.5+Math.abs(o.turn)*.65:0,bend:[0,0,0],cue:o,patrolOrigin:o?s.patrolOrigin:e,from:{position:t.position,velocity:[0,0,0],heading:t.heading,bank:0,pitch:0,visualScale:t.visualScale,speed:0,moving:!1,motionStrength:0}}}function rn(t,e){if(new Set(t.map(a=>a.domain)).size!==t.length)throw new RangeError("Choose one performer per domain for a Sea trials drill.");return t.flatMap(a=>za.map((s,o)=>{const n=Math.min(1.48,a.clearanceRadius),i={...a,ordinal:o,drill:e,key:`${a.domain}:${a.type}:${o}`,clearanceRadius:n,visualScale:a.visualScale*n/a.clearanceRadius},r=zs(Ra(i,0,!1),0);return i.position=r.position,i.heading=r.heading,i}))}function cn(t,e,a,s){const o=new Map;for(const n of e){const i=t?.get(n.key),r=i&&i.target.drill===n.drill&&i.frozen===s;o.set(n.key,r?i:Ra(n,a,s,i))}return o}function qe(t,e,a,s=0){const o=X(t^K("a",a,s)),n=X(e^K("b",a,s));return()=>{const i=o()+n();return i>=1?i-1:i}}const $e=66743e-15,Ps=5670374419e-17;function Fs(t){const{starLuminosity:e,starDistance:a,observer:s,primary:o}=t,{pressure:n,opticalDepth:i,internalHeat:r}=t.ocean,h=s.body.albedo,u=o.albedo,{body:c,axis:l}=s,p=o.radius/l,d=e/(4*Math.PI*a**2),f=Math.asin(p)/Math.PI,m=F=>e*(1-h)/(16*Math.PI*F**2),y=u*(1-h)*d*p**2/16,g=(1-u)*d*p**2/16;let v=2*t.starMass/o.mass*(l/(a-l))**3;for(const F of[t.navigator,...t.moons]){const C=F.axis*(F.axis>l?1-F.eccentricity:1+F.eccentricity),L=(l/(C-l))**2,B=(l/C)**2,I=C>l?L-B:L+B;v+=F.body.mass/o.mass*I*Math.min(1,s.rate/F.rate)}const x=10.5*.003*$e*o.mass**2*c.radius**3*s.rate/(4*Math.PI*l**6)*(s.eccentricity**2+v**2),w=y+g+x+r,M=m(a+l)*(1-f)+w-x,S=m(a-l)+w,k=F=>(F*(1+.75*i)/Ps)**.25,z=$e*c.mass/c.radius**2,R=1100*Math.sqrt(d/1361),T=z*c.radius*4652e-29/(1380649e-29*R);return{sunlight:d,pressure:n,gravity:z,jeans:T,reflected:y,thermal:g,tidal:x,eclipse:f,cool:M,hot:S,minimum:k(M),maximum:k(S)}}function Rs(t,e){const{ocean:a}=t,s=t.observer.body.albedo;if(!a||!(s>=.1&&s<=.6&&a.opticalDepth>.25&&a.opticalDepth<1.8&&a.internalHeat>=0&&a.internalHeat<1)){e.push("ocean/atmosphere");return}const{pressure:o,gravity:n,jeans:i,tidal:r,hot:h,minimum:u,maximum:c}=Fs(t);n>=3.5&&n<=16&&i>=36&&o>=65e3&&o<=175e3||e.push("ocean/retention"),r<1&&u>=276&&c<=309&&h<272||e.push("ocean/energy")}const _t=66743e-15,pt=t=>Number.isFinite(t)&&t>0,ut=(t,e)=>Number.isFinite(t)&&Number.isFinite(e)&&Math.abs(t-e)<=1e-8*Math.abs(e);function Is(t,e,a){const{radius:s,density:o,mass:n,spinRate:i,ringOuter:r}=t;if(!pt(s)||!pt(o)||!pt(n)){a.push(e+"/body");return}t.albedo>0&&t.albedo<1||a.push(e+"/albedo"),ut(n/(4*Math.PI*s**3/3),o)||a.push(e+"/mass"),i**2*s**3<_t*n||a.push(e+"/spin"),r!==0&&!(e==="primary"&&r>=1.5&&r<=Math.min(1.94,2.44*Math.cbrt(o/1500)))&&a.push(e+"/ring")}function Ls(t,e){const a=Math.max(t,e)/Math.min(t,e);if(a>3.05)return!1;for(let s=1;s<=5;s++){const o=Math.round(s*a);if(o>s&&o<=s+2&&Math.abs(s*a-o)<.015*o)return!0}return!1}function Xe(t,e,a,s,o,n,i){const r=n==="moons"?5:9;for(const[h,u]of t.entries()){const c=e[h],{axis:l,eccentricity:p,rate:d,phase:f,inclination:m,node:y,periapsis:g,body:v}=u;if(Is(v,c,i),v.mass>=a&&i.push(c+"/hierarchy"),!(pt(l)&&p>=0&&p<1&&pt(d)&&Math.abs(m)<Math.PI/2&&Number.isFinite(f)&&Number.isFinite(y)&&Number.isFinite(g))){i.push(c+"/elements");continue}const b=l*(1-p),x=l*(1+p),w=v.radius*Math.max(1,v.ringOuter);b<=s+w&&i.push(c+"/contact");const M=2.44*v.radius*Math.cbrt(a/v.mass);if(b<M)i.push(c+"/roche");else if(b<1.12*M)i.push(c+"/roche-margin");else if(n==="moons"){const C=a/(a+v.mass);21*.003/(8*Math.PI*_t)*d**5*v.radius**3*(C*p)**2<=(v.density<2250?3:50)||i.push(c+"/heating")}x>o&&i.push(c+"/hill"),v.ringOuter&&w>.35*b*Math.cbrt(v.mass/(3*a))&&i.push(c+"/ring-hill");const S=_t*(a+v.mass);ut(d**2*l**3,S)||i.push(c+"/period");const k=d*l*Math.sqrt(1-p*p),z=k/(1-p),R=k/(1+p),T=-S/(2*l),F=Math.sqrt(S*l*(1-p*p));(!ut(.5*z**2-S/b,T)||!ut(.5*R**2-S/x,T)||!ut(b*z,F)||!ut(x*R,F))&&i.push(c+"/conservation");for(let C=0;C<h;C++){const L=t[C],B=L.axis,I=l>B?b-B*(1+L.eccentricity):B*(1-L.eccentricity)-x,P=.5*(l+B)*Math.cbrt((v.mass+L.body.mass)/(3*a)),A=L.body.radius*Math.max(1,L.body.ringOuter);I<=w+A?i.push(e[C]+"+"+c+"/crossing"):I<r*P?i.push(e[C]+"+"+c+"/spacing"):Ls(d,L.rate)&&i.push(e[C]+"+"+c+"/resonance")}}}function Te(t){const{starDistance:e,starMass:a,starRadius:s,starTemperature:o,starLuminosity:n,primary:i,observer:r,moons:h,navigator:u,siblings:c}=t,l=[],p=a/198847e25;p>=.8&&p<=1.25&&pt(e)&&a>i.mass&&pt(s)&&o>=4600&&o<=7100&&ut(4*Math.PI*s**2*5670374419e-17*o**4,n)&&Math.abs(n/(3828e23*p**4)-1)<.15&&Math.abs(s/(6957e5*p**.8)-1)<.1||l.push("star"),Math.abs(t.obliquity)<=.25||l.push("primary/tilt");const d=.35*e*Math.cbrt(i.mass/(3*a)),f=i.radius*Math.max(1,i.ringOuter);if((!pt(d)||f>=d)&&l.push("primary/hill"),!u||!Array.isArray(c)||!c.length||c.length>8||h.length>2)return l.push("system/roster"),l;(r.eccentricity!==0||r.phase!==0||r.node!==0||r.inclination!==0||r.periapsis!==0||!ut(r.body.spinRate,r.rate))&&l.push("observer/lock");const m=[r,...h,u];Xe(m,["observer",...h.map((v,b)=>"moon"+b),"navigator"],i.mass,f,d,"moons",l);for(const v of m){let b=0;for(const x of m)x.axis<v.axis&&(b+=x.body.mass/(i.mass+x.body.mass)*x.rate*x.axis);b>.03*v.axis*v.rate&&l.push("satellites/reflex")}const y=Math.sqrt(_t*(a+i.mass)/e**3);return Xe([{body:i,axis:e,rate:y,eccentricity:0,phase:0,inclination:0,node:0,periapsis:0},...c],["primary",...c.map((v,b)=>"planet"+b)],a,s,1/0,"planets",l),Rs(t,l),Cs(t,d,l),l}function Cs(t,e,a){const{primary:s,observer:o}=t,n=o.body.mass,i=s.mass,r=o.axis;if(s.radius<3e7){const f=.33*(i*s.radius**2+n*o.body.radius**2);(!ut(s.spinRate,o.rate)||!(n*i/(n+i)*r*r>3*f))&&a.push("ocean/darwin");return}const h=s.spinRate>o.rate;let u=h?e:Math.max(s.radius*Math.max(1,s.ringOuter)+o.body.radius,2.44*o.body.radius*Math.cbrt(i/n));for(const f of[t.navigator,...t.moons]){const m=2*Math.cbrt((n+f.body.mass)/(3*i));h&&f.axis>r&&(u=Math.min(u,f.axis*(1-f.eccentricity-m)/(1+m))),!h&&f.axis<r&&(u=Math.max(u,f.axis*(1+f.eccentricity+m)/(1-m)))}const c=1e5,l=.3,p=(h?1:-1)*(u**6.5-r**6.5);2/13*p*c*Math.sqrt(i/_t)/(3*l*n*s.radius**5)>=1e9*31557600||a.push("ocean/migration")}const Ke=66743e-15;function qs(t,e,a,s){const{phase:o,eccentricity:n,axis:i,rate:r,periapsis:h,node:u,inclination:c}=s;let l=o;for(let w=0;w<12;w++)l=o+n*Math.sin(l);const p=Math.cos(l),d=Math.sin(l),f=Math.sqrt(1-n*n),m=r/(1-n*p),y=Math.cos(h),g=Math.sin(h),v=Math.cos(u),b=Math.sin(u),x=(w,M,S)=>{const k=y*M-g*S,z=g*M+y*S;w[a]=k*v-z*b*Math.cos(c),w[a+1]=z*Math.sin(c),w[a+2]=-k*b-z*v*Math.cos(c)};x(t,i*(p-n),i*d*f),x(e,-i*d*m,i*p*f*m)}function Ye(t,e,a){const{primary:s,observer:o,navigator:n,moons:i,starDistance:r,starMass:h,siblings:u}=t,c=[o,n,...i],l=c.reduce((I,P)=>I+P.body.mass,s.mass),p=e?[...u,...c]:u,d=p.length+2,f=3*d,m=2+u.length,y=new Float64Array(d),g=new Float64Array(d),v=new Float64Array(f),b=new Float64Array(f),x=new Float64Array(f),w=new Float64Array(d),M=new Float64Array(d),S=Math.sqrt(Ke*(h+l)/r**3),k=.35*r*Math.cbrt(s.mass/(3*h));let z=S;y[0]=h,g[0]=t.starRadius,y[1]=e?s.mass:l,g[1]=s.radius*Math.max(1,s.ringOuter),w[1]=(.9*r)**2,M[1]=(1.1*r)**2,v[3]=r,b[5]=-r*S;for(let I=2;I<d;I++){const P=p[I-2],A=3*I,W=I>=m;y[I]=P.body.mass,g[I]=P.body.radius;const D=2.44*g[I]*Math.cbrt(y[W?1:0]/y[I]);w[I]=Math.max(D,.8*P.axis)**2,M[I]=Math.min(W?k:1/0,1.2*P.axis)**2,z=Math.max(z,P.rate),qs(v,b,A,P)}const R=Math.cos(t.obliquity),T=Math.sin(t.obliquity);for(const I of[v,b])for(let P=1;P<m;P++){const A=P*3,W=I[A+1],D=I[A+2];I[A+1]=R*W-T*D,I[A+2]=T*W+R*D}for(const I of[v,b])for(let P=0;P<3;P++){let A=0;for(let O=m;O<d;O++)A+=I[3*O+P]*y[O];I[3+P]-=A/l;for(let O=m;O<d;O++)I[3*O+P]+=I[3+P];let W=0,D=0;for(let O=0;O<d;O++)W+=y[O]*I[3*O+P],D+=y[O];W/=D;for(let O=P;O<f;O+=3)I[O]-=W}function F(){x.fill(0);let I=0;for(let P=0,A=0;P<d;P++,A+=3)for(let W=P+1,D=A+3;W<d;W++,D+=3){const O=v[D]-v[A],_=v[D+1]-v[A+1],U=v[D+2]-v[A+2],G=O*O+_*_+U*U;if(G<=(g[P]+g[W])**2)return NaN;if(P===(W>=m?1:0)&&(G<w[W]||G>M[W]))return NaN;const Q=Ke/Math.sqrt(G),tt=Q/G,V=y[W]*tt,H=y[P]*tt;x[A]+=V*O,x[A+1]+=V*_,x[A+2]+=V*U,x[D]-=H*O,x[D+1]-=H*_,x[D+2]-=H*U,I-=Q*y[P]*y[W]}return I}function C(I){for(let P=0,A=0;P<d;P++,A+=3)I+=.5*y[P]*(b[A]**2+b[A+1]**2+b[A+2]**2);return I}const L=C(F());if(!(L<0&&Number.isFinite(L)))return!1;const B=2*Math.PI/(z*96);for(let I=1;I<=96*a;I++){for(let A=0;A<f;A++)b[A]+=.5*B*x[A],v[A]+=B*b[A];const P=F();if(!Number.isFinite(P))return!1;for(let A=0;A<f;A++)b[A]+=.5*B*x[A];if(I%16===0&&!(Math.abs(C(P)/L-1)<.001))return!1}return!0}function Ts(t,e=4){if(!Number.isInteger(e)||e<1||e>1e5)throw RangeError("Invalid integration length");const a=[];return Ye(t,!1,e)||a.push("planets/perturbation"),Ye(t,!0,e)||a.push("satellites/perturbation"),a}const gt=66743e-15,Jt=2*Math.PI;function te(t,e,a,s=0){return{radius:t,density:e,mass:4*Math.PI/3*e*t**3,spinRate:Jt/(a*3600),ringOuter:s,albedo:.3}}function Be(t,e,a,s,o){const n=Math.sqrt(gt*(t+e.mass)/a**3);if(o!=="planet"&&(e.spinRate=n),o==="observer")return{axis:a,rate:n,body:e,eccentricity:0,phase:0,inclination:0,node:0,periapsis:0};const i=o==="planet";let r=i?.058:.035;if(!i){const h=e.density<2250?3:50,u=10.5*.003*gt*t**2*e.radius**3*n/(4*Math.PI*a**6);r=Math.min(r,Math.sqrt(h/u))}return{axis:a,rate:n,body:e,eccentricity:r*s()**2,phase:s()*Jt,inclination:s()*(i?.083:.134),node:s()*Jt,periapsis:s()*Jt}}function Bs(t,e,a,s){const o=Math.floor(t()*4),n=(o?0:1)+Math.floor(t()*(o?3:2)),i=[];for(const r of[!0,!1]){let h=s,u=a;for(let c=0;c<(r?o:n);c++){const l=r?t()<.87:t()<.38,p=l?265e4+77e5*t():165e5+t()*(r?15e6:45e6),d=l?3450+2200*t()+p*1e-4:840+1140*t(),f=te(p,d,l?10+52*t():9+17*t()),m=.14+.22*t()+9.4*Math.cbrt((h.mass+f.mass)/(3*e)),y=(2+m)/(2-m);if(u*=r?1/y:y,u<.075*a||u>7*a)break;i.push(Be(e,f,u,t,"planet")),h=f}}return i}function Os(t,e,a,s,o){const n=[a],i=e.radius,r=Math.max(2.34*i,2.6*i*Math.cbrt(e.density/3300)),h=Math.min(52*i,.86*s);for(let u=0;u<1+o;u++){for(let c=0;c<40;c++){const l=r*(h/r)**t(),p=Math.hypot(a.axis,l),d=Math.min(p*(.0023+.0045*t()),(.035+.08*t())*i,54e5),f=te(d,t()<.26?1300+950*t():2700+1450*t(),24);if(!(l<2.62*i*Math.cbrt(e.density/f.density))&&!n.some(m=>Math.abs(l-m.axis)<(l+m.axis)*(.034+2.8*Math.cbrt((f.mass+m.body.mass)/(3*e.mass))))){n.push(Be(e.mass,f,l,t,"moon"));break}}if(n.length!==u+2)return}return n.slice(1)}function Ws(t,e,a,s){const o=.87+.32*t(),n=o*198847e25,i=6957e5*o**.8*(.958+.084*t()),r=3828e23*o**4*(.91+.18*t()),h=(r/(4*Math.PI*5670374419e-17*i**2))**.25,u=Math.sqrt(r/(4*Math.PI*(1180+302*t()))),c=76e3+63e3*t(),l=.217+.148*t(),p={pressure:c,opticalDepth:(.61+.39*t())*(c/1e5)**.4,internalHeat:.043+.105*t()},d=.12+.46*t(),f=a?32e6+465e5*t():107e5+47e5*t(),m=a?965+1210*t():5080+2060*t(),y=(t()<.08?-1:1)*(a?8+11*t():14+41*t()),g=te(f,m,y,t()<(a?.69:.3)?1.5+.44*t():0),v=te(369e4+t()*(a?267e4:67e4),4260+1340*t(),24),b=Be(g.mass,v,f*((a?7.2:9.6)+4.6*t()+1.25*(1-s)),t,"observer");g.albedo=d,v.albedo=l,a||(g.spinRate=b.rate);const x=.35*u*Math.cbrt(g.mass/(3*n)),w=Os(t,g,b,x,e);if(!w)return;const[M,...S]=w,k=Bs(t,n,u,g);for(const{body:z}of[...w,...k])z.albedo=z.density<2100?.34+.39*t():.085+.38*t();return{starMass:n,starDistance:u,starRadius:i,starLuminosity:r,starTemperature:h,ocean:p,primary:g,observer:b,navigator:M,moons:S,siblings:k,obliquity:(t()-.5)*.46}}function Es(t,e,a){if(!Number.isFinite(t)||!Number.isFinite(e)||a!==void 0&&!Number.isFinite(a))throw RangeError("Invalid system seed or depth");const s=(o,n)=>a===void 0?X(K(t,o,n)):qe(t,a,o,n);for(let o=0;o<128;o++){const n=s("architecture",Math.floor(o/6)),i=Math.floor(n()*3),r=n()<.41,h=Ws(s("assembly",o),i,r,Math.max(0,Math.min(1,e)));if(h&&!Te(h).length&&!Ts(h).length)return h}throw Error("No admissible system for this seed")}const Me=2*Math.PI,ot=t=>Math.min(1,Math.max(0,t));function Ia(t,e){const a=e?t.moons[e-1]:void 0,s=a?.body??t.primary,o=gt*s.mass/s.radius**2,n=(t.starLuminosity*(1-s.albedo)/(16*Math.PI*5670374419e-17))**.25/Math.sqrt(t.starDistance),i=a?10.5*.003*gt*t.primary.mass**2*s.radius**3*a.rate*a.eccentricity**2/(4*Math.PI*a.axis**6):0,r=(n**4+i/5670374419e-17)**.25,h=ot(o*s.radius/625e5*(255/r)*2);return{body:s,gravity:o,equilibrium:n,temperature:r,tidalFlux:i,retention:h}}function Ds(t,e,a){const{body:s,temperature:o,tidalFlux:n,retention:i}=Ia(t,e),r=a();if(s.radius>3e7)return r<ot(.5+(o-230)/230)?"agate":"jet";if(e)return n>1.4&&(s.density>2e3||o>330)?"caldera":s.density<2e3&&o<270?"frost":i<.14?"basalt":r<ot(n*.5)?"caldera":r<.65?"basalt":"ochre";const h=o+i*(18+52*a());return r<.12+.2*ot((h-298)/50)?"caldera":h<254?"frost":h>340||r>.72?"ochre":"ocean"}function $(t,e,a){return new E().setHSL(t/360,e,a,ts)}function js(t,e,a,s,o){const n=9+42*(1-e)+16*(o()-.5),i=166+50*a+22*(o()-.5),r=206+54*o(),h=.44+.28*o();if(t==="agate"||t==="jet"){const p=o()<.18*e+.53*s+(t==="jet"?-.05:.28),d=p?n-45+64*o():i-48+117*o(),f=p?1:-1;return{tint:$(d,.72+.21*o(),h).getHex(),low:$(d-21*f,.62+.21*o(),.27+.12*o()),high:$(d+26*f,.74,.72+.17*o()),mineral:$(p?i:n,.85,.64)}}const u=$(n+10,.69,.72),c=$(i,.73,.91),l=$(r,.38,.23);return t==="ocean"?{tint:$(i,.66+.21*o(),.21+.42*h).getHex(),low:$(i+22,.79,.25),high:$(75+76*a,.35+.19*o(),h*.78),mineral:u}:t==="frost"?{tint:$(i+20,.63+.17*o(),.31+.54*h).getHex(),low:$(i+38,.63,.33),high:c,mineral:$(n,.49,.64).lerp($(i-10,.73,.64),a)}:t==="basalt"?{tint:$(n-12,.09+.23*o(),h).getHex(),low:l,high:$(n,.21,h+.12),mineral:$(r,.29,.71)}:{tint:$(n,.63,h).getHex(),low:l.lerp($(n-9,.55,.32),t==="ochre"?.77:.18),high:u,mineral:$(n+9,.79,.83)}}function Hs(t){const e=new ya().setFromEuler(new va(Me*t(),Math.asin(2*t()-1),Me*t(),"YXZ")),a=new mt;for(let s=0;s<4;s++){const o=(s+.17+.66*t())*.5-1,n=Math.sqrt(1-o*o),i=s*2.39996323+.96*(t()-.5);new q(Math.cos(i)*n,o,Math.sin(i)*n).applyQuaternion(e).toArray(a.elements,4*s),a.elements[4*s+3]=.38*(t()-.5)}return a}function Je(t,e,a){const s=e*(.09+.54*t()),o=Math.sqrt(1-s*s),n=t()*Me,i=a*(.18+.22*t());return new lt(o*Math.cos(n),s,o*Math.sin(n),1/(i*i))}function _s(t,e,a,s=0){const o=a?Ia(a,s):void 0,{temperature:n=255,gravity:i=9.81,retention:r=1,tidalFlux:h=0,body:u}=o??{},c=X(K("nebular-minerals",a?.primary.mass??t)),l=X(K(t,"surface")),p=ot(.63*c()+.37*ot(((u?.density??3500)-1250)/4250)),d=ot((n-160)/170),f=ot(.44*c()+.34*(1-d)+.22*l()),m=js(e,p,f,d,X(K(t,"pigment"))),y=h/(.7+h),g=ot(.15+.49*l()+.49*y+(e==="caldera"?.31:0)),v=ot((251-n)/85+.27*(f-.5)-.32*y),b=.44+.15*f+.09*(l()-.5),x=ot(.23+.44*r+.32*f+.29*(l()-.5)),w=e==="basalt"?0:ot(.11+.74*Math.sqrt(r)+.15*f),M=u?.radius??6371e3,S=u?.spinRate??1e-4,k=(38+156*l())*(.78+.5*d),z=st.clamp(.148*Math.sqrt(M*Math.abs(S)/k),.56,1.86),R=Math.sign(S)*k/M,T=1/Math.sqrt(z),F=l()<.5?1:-1;return{...m,plates:Hs(l),climate:new lt(b,v,x,w),geology:new lt(1.7+3.5*l(),.14+.25*l()/(1+i/22),g,.33+.59*l()),winds:new lt(z,R,.49+.91*l(),.18+.64*l()),stormA:Je(l,F,T),stormB:Je(l,-F,T*.78)}}const kt=2*Math.PI;function La(t,e){const a=t%kt;let s=a-e,o=a+e,n=a;for(let i=0;i<12;i++){const r=n-e*Math.sin(n)-a;if(Math.abs(r)<1e-13)break;r>0?o=n:s=n;const h=n-r/(1-e*Math.cos(n));n=h<s||h>o?(s+o)*.5:h}return n}function Oe(t,e,a,s=0){const o=e.eccentricity,n=La(e.phase+e.rate*a,o),i=e.axis*(Math.cos(n)-o),r=e.axis*Math.sqrt(1-o*o)*Math.sin(n),h=Math.cos(e.periapsis),u=Math.sin(e.periapsis),c=i*h-r*u,l=i*u+r*h,p=e.node-s*a,d=Math.cos(p),f=Math.sin(p),m=l*Math.cos(e.inclination);return t.set(c*d-m*f,l*Math.sin(e.inclination),-c*f-m*d)}function yt(t,e,a,s){const{x:o,y:n,z:i,observer:r}=e;Oe(t,a,(e.epoch??0)+s,r.rate);const h=t.x-r.axis,u=t.y,c=t.z;return t.copy(o).multiplyScalar(h).addScaledVector(n,u).addScaledVector(i,c),t.y-=r.body.radius,t}function Ze(t,e,a){const s=t.length();return{direction:t.divideScalar(s),distance:s,angularRadius:Math.asin(e/s),extent:Math.asin(a*e/s)}}function jt(t,e,a){const s=X(K(e,"pole")),o=t.obliquity,n=Math.cos(o),i=Math.sin(o),r=s()*kt+a.longitude*kt/360,h=a.latitude*kt/360,{observer:u,starDistance:c}=t,l=new q(0,Math.sin(h),-Math.cos(h)),p=new q(0,Math.cos(h),Math.sin(h)).applyAxisAngle(l,-r),d=p.clone().cross(l),f=Math.sqrt(gt*(t.starMass+t.primary.mass)/c**3),m=u.rate-f,y=kt/m,g=kt*(a.day+a.hour/24)-r;let v=g/m;for(let k=0;k<6;k++){const z=f*v,R=u.rate*v,T=u.axis/c,F=Math.atan2(n*Math.sin(z)+T*Math.sin(R),Math.cos(z)+T*Math.cos(R)),C=Math.atan2(Math.sin(F-z),Math.cos(F-z));v=(g+C)/m}const b=(k,z,R)=>{const T=u.rate*(v+R),F=Math.cos(T),C=Math.sin(T),L=z.x,B=n*z.y-i*z.z,I=i*z.y+n*z.z;return k.copy(p).multiplyScalar(F*L-C*I).addScaledVector(l,B).addScaledVector(d,C*L+F*I)},x=(k,z)=>{const R=f*(v+z);return k.set(-Math.cos(R)*c,0,Math.sin(R)*c),b(k,k,z).addScaledVector(p,-u.axis),k.y-=u.body.radius,k},w={x:p,y:l,z:d,epoch:v,observer:u,stellarRate:f,solarPeriod:y,inertialAt:b,starVector:x,sunAt:(k,z)=>x(k,z).normalize(),moonAt:(k,z)=>yt(k,w,t.navigator,z).normalize(),skyRotation:new Zt},M=w.skyRotation.elements,S=new q;for(let k=0;k<3;k++)S.set(0,0,0).setComponent(k,1),b(S,S,0).toArray(M,k*3);return w}function Vs(t,e,a,s){return Oe(t,a,e.epoch+s),e.inertialAt(t,t,s),t.add(e.starVector(Us,s))}const Us=new q;function Ca(t,e){const a=e.x.clone().multiplyScalar(-t.observer.axis);a.y-=t.observer.body.radius;const s=[Ze(a,t.primary.radius,t.primary.ringOuter||1.134)];for(const o of t.moons)s.push(Ze(yt(new q,e,o,0),o.body.radius,1.134));return{plan:t,frame:e,views:s}}function Gs(t,e){const a=X(K(e,"site")),s=jt(t,e,{latitude:Math.asin(2*a()-1)*360/kt,longitude:360*a()-180,day:0,hour:12});return Ca(t,s)}function ue(t,e,a){if(a>=t+e)return 1;if(a<=Math.abs(t-e))return e>=t?0:1-e*e/(t*t);const s=(a*a+t*t-e*e)/(2*a),o=Math.sqrt(Math.max(0,t*t-s*s)),n=t*t*Math.atan2(o,s)+e*e*Math.atan2(o,a-s)-a*o;return Math.min(1,Math.max(0,1-n/(Math.PI*t*t)))}function Ns(t,e,a,s,o){const n=s-e.observer.rate*(e.epoch+o),i=Math.sin(a);return t.copy(e.y).multiplyScalar(Math.cos(a)).addScaledVector(e.x,i*Math.sin(n)).addScaledVector(e.z,i*Math.cos(n))}function $s({starLuminosity:t,starTemperature:e,starDistance:a}){const s=h=>Math.expm1(14387769/(h*5772))/Math.expm1(14387769/(h*e)),o=s(620),n=s(545),i=s(455),r=t/(4*Math.PI*a*a*1361);return new E(o,n,i).multiplyScalar(r/(.2126*o+.7152*n+.0722*i))}const de=2*Math.PI;function qa(t,e,a){const{eccentricity:s,peri:o,quad:n}=t,i=t.periapsis/(1-s),r=i*Math.sqrt(1-s*s),h=Math.sqrt(gt*e.starMass/i**3),u=new q,c=new q,l={...t,position:new q,velocity:new q,direction:new q,ion:new q,trail:new q,length:0,extent:0,activity:0},{position:p,velocity:d,direction:f,ion:m,trail:y}=l;return g=>{const v=La(t.mean+(a.epoch+g)*h,s),b=Math.cos(v),x=Math.sin(v);p.copy(o).multiplyScalar(i*(b-s)).addScaledVector(n,r*x),d.copy(o).multiplyScalar(-i*x).addScaledVector(n,r*b).multiplyScalar(h/(1-s*b)),a.starVector(u,g),a.inertialAt(c,p,g),f.addVectors(c,u);const w=f.length();f.divideScalar(w),c.normalize(),m.copy(c).projectOnPlane(f);const M=m.length();M<1e-9&&m.copy(a.y).projectOnPlane(f),m.lengthSq()<1e-18&&m.copy(a.x).projectOnPlane(f),m.normalize(),a.inertialAt(y,d,g).negate().projectOnPlane(f),y.lengthSq()<1e-12?y.copy(m):y.normalize();const S=e.starLuminosity/(4*Math.PI*p.lengthSq());l.activity=Math.min(1,Math.sqrt(S/1350));const k=t.plume*l.activity;return l.length=Math.min(.195,k*M/Math.max(.06*w,w+k*c.dot(f))),l.extent=l.length+.026,l}}function Xs(t,e){const a=[],s=gt*t.starMass,o=2/e.position.length()-e.velocity.lengthSq()/s,i=1-e.position.clone().cross(e.velocity).lengthSq()*o/s;o>0&&e.eccentricity>=0&&e.eccentricity<1&&Math.abs(i-e.eccentricity**2)<1e-9&&Math.abs(e.periapsis*o+e.eccentricity-1)<1e-9||a.push("ellipse"),Math.abs(e.peri.dot(e.quad))<1e-9&&Math.abs(e.peri.lengthSq()-1)<1e-9&&Math.abs(e.quad.lengthSq()-1)<1e-9||a.push("basis");const r=(1-e.eccentricity)/o,h=(1+e.eccentricity)/o;r>16*t.starRadius||a.push("photosphere");const u=(c,l,p)=>{const d=5*c*Math.cbrt(p/(3*t.starMass));return r>c*(1+l)+d||h<c*(1-l)-d};u(t.starDistance,0,t.primary.mass)||a.push("host");for(const c of t.siblings)u(c.axis,c.eccentricity,c.body.mass)||a.push("sibling");return a}function Ks(t,e,a){const s=X(K(e,"comet"));if(s()>=.36)return null;const{starDistance:o,primary:n,starMass:i}=t,r=[{axis:o,eccentricity:0,body:n},...t.siblings].map(x=>{const w=x.axis*(x.eccentricity+5*Math.cbrt(x.body.mass/(3*i)));return{inner:x.axis-w,outer:x.axis+w}}).sort((x,w)=>x.inner-w.inner),h=[];let u=Math.max(16*t.starRadius,.15*o);for(const{inner:x,outer:w}of r)u*1.19<x&&u<1.75*o&&h.push({from:u,to:x}),u=Math.max(u,w);let c,l;if(h.length&&s()<.86){const{from:x,to:w}=h[Math.floor(s()*h.length)];c=x+.04*(w-x)+.33*(w-x)*s(),l=(.16+.8*s())*(w-c)/(w+c)}else c=u*(1.02+.1*s()),l=.21+.55*s();const p=s()*2-1,d=Math.sqrt(1-p*p),f=de*s(),m=new q(d*Math.cos(f),p,d*Math.sin(f)),y=new q(Math.sin(f),0,-Math.cos(f)).applyAxisAngle(m,de*s()),g={seed:e,periapsis:c,eccentricity:l,mean:de*s(),peri:m,quad:y,plume:o*(.14+.23*s())},v=qa(g,t,a)(0),b=Xs(t,v);if(b.length)throw Error("Invalid comet "+b.join(","));return v}const Ys=`
  varying vec3 mark;
  uniform float clock, exposure, phase, activity;
  void main(){
    vec3 colour;
    float alpha;
    if(mark.z>2.5){
      colour=mark.x*vec3(.71,1.03,1.34);
      alpha=1.;
    }else if(mark.z>1.5){
      float r=length(mark.xy);
      colour=mix(vec3(.98,1.26,1.31),vec3(.17,.76,.83),smoothstep(.0,.74,r));
      alpha=(.97*exp(-8.*r)+.62*exp(-3.1*r))*(1.-smoothstep(.56,1.,r));
    }else{
      bool dust=mark.z>.5;
      float t=mark.x;
      float u=18.*t-(dust?.56:1.47)*clock+phase;
      float lane=mark.y+.08*t*sin(u+3.1*mark.y);
      float threads=.5+.5*sin(17.*lane+.76*sin(.79*u+3.*lane));
      float taper=1.-smoothstep(.125,1.,t);
      float soft=1.-smoothstep(.09,1.,abs(lane));
      float core=exp(-21.*lane*lane);
      float mist=soft*(.61+.27*threads+.12*sin(u-6.*lane));
      if(dust){
        colour=mix(vec3(.97,.31,.084),vec3(1.,.86,.62),.6*core+.29*threads);
        alpha=(.72*mist+.19*core)*taper;
      }else{
        colour=mix(vec3(.095,.29,.98),vec3(.61,1.09,1.37),.29*threads+.68*core);
        alpha=(.78*mist+.54*core)*taper;
      }
    }
    gl_FragColor=sRGBTransferOETF(vec4(colour,clamp(alpha*exposure*sqrt(activity),0.,1.)));
  }
`,Ht=.195;function Ta(t){return Math.max(.08,t)}function ln(t,e,a){const s=[],o=[],n=[],i=X(K(t.seed,"coma")),r=t.ion.clone().cross(t.direction),h=t.trail.dot(t.ion),u=t.trail.dot(r);function c(y,g,v,b,x){s.push(y,g,0),o.push(v,b,x)}for(const y of[!0,!1]){const g=y?16:10;for(let v=0;v<=g;v++){const b=v/g,x=Ht,w=y?x*(.61*b+.25*h*b*b):x*b,M=y?x*.33*u*b*b:0,S=.0014+x*(y?.141:.063)*Math.sin(Math.PI*b*.93),k=s.length/3;c(w,M-S,b,-1,+y),c(w,M+S,b,1,+y),v<g&&n.push(k,k+2,k+1,k+1,k+2,k+3)}}const l=s.length/3,p=.012+i()*.005;for(const y of[-1,1])for(const g of[-1,1])c(p*g,p*y,g,y,2);n.push(l,l+1,l+2,l+2,l+1,l+3);for(let y=0;y<7;y++){const g=s.length/3,v=1.25-.46*Math.cos((y+.5)*Math.PI*2/7);c(0,0,v,0,3);for(const b of[y,y+1]){const x=b*Math.PI*2/7;c(p*.16*Math.cos(x),p*.12*Math.sin(x),v,0,3)}n.push(g,g+1,g+2)}const d=new ba;d.setAttribute("position",new De(s,3)),d.setAttribute("trace",new De(o,3)),d.setIndex(n);const f=new ae({uniforms:{clock:a,headScale:{value:Ta(t.activity)},plumeScale:{value:t.length/Ht},activity:{value:t.activity},exposure:{value:e},phase:{value:2*Math.PI*i()},bend:{value:new Pe}},vertexShader:`attribute vec3 trace; varying vec3 mark; uniform vec2 bend; uniform float plumeScale,headScale;
      void main(){
        mark=trace;
        vec3 p=position;
        if(trace.z==1.)p.xy+=bend*trace.x*trace.x;
        p.xy*=trace.z<1.5?plumeScale:headScale;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:Ys,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Ma,blendSrc:xa,blendDst:Qt,blendSrcAlpha:wa,blendDstAlpha:Qt}),m=new Fe(d,f);return m.name="stellar-comet",m.renderOrder=-28.99,m.position.copy(t.direction).multiplyScalar(250),m.quaternion.setFromRotationMatrix(new mt().makeBasis(t.ion,r,t.direction.clone().negate())),m.scale.setScalar(250),m}function hn(t){const e=new ae({colorWrite:!1,depthWrite:!0,depthTest:!0,toneMapped:!1,uniforms:{headScale:t.material.uniforms.headScale},vertexShader:`attribute vec3 trace; uniform float headScale;
      void main(){
        if(trace.z<2.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position*headScale,1.);
        gl_Position.z=gl_Position.w*.99996;
      }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),a=new Fe(t.geometry,e);return a.name="comet-eclipse",a.renderOrder=-28.4,a.position.copy(t.position),a.quaternion.copy(t.quaternion),a.scale.copy(t.scale),a}function un(t,e,a,s,o){const n=qa(t,e,a),i=new mt,r=new q,h=t.ion.clone().cross(t.direction),u=t.trail.dot(t.ion),c=t.trail.dot(h),{bend:l,activity:p,plumeScale:d}=s.material.uniforms;function f(m){const{direction:y,ion:g,trail:v,length:b,activity:x}=n(m);r.copy(y).negate(),h.crossVectors(r,g),s.position.copy(y).multiplyScalar(250),s.quaternion.setFromRotationMatrix(i.makeBasis(g,h,r)),l.value.set(.25*Ht*(v.dot(g)-u),.33*Ht*(v.dot(h)-c)),d.value=b/Ht,p.value=x,s.material.uniforms.headScale.value=Ta(x),o&&(o.position.copy(s.position),o.quaternion.copy(s.quaternion),o.scale.copy(s.scale))}return f(0),f}const Xt=[[1324411,4628479,3276743,16739988,16768423],[7479365,15626172,8880127,16730167,16761197],[742997,1620456,10682321,6862335,16773825],[4269401,11235831,16490159,16742953,16773081],[2563424,7437311,3734015,12932095,12450559],[5839201,11691263,3469e3,16726393,16765598],[1200718,5739229,9568150,16749928,16770990],[2569057,9338866,3794924,16740750,16758938],[6369577,16281251,7586301,16742446,16765035],[804202,6575596,4124123,16757075,15913468],[1714528,3309055,8705023,16078799,16768714],[4467803,9273849,7731626,15884697,16767618]];function Js(t){const e=X(K(t,"companion")),a=Math.floor(5*e()),s=.065+.19*e(),o=a===0?.59+.39*e():a===1?.09+.16*e():.38+.61*e(),n=a===3?2:2+Math.floor(3*e()),i=a===3?.21+.22*e():0;return{family:a,scale:s,ratio:o,arms:n,bar:i}}function At(t,e){const a=K("firmament",t,e),s=qe(t,e,"disc"),o=Math.floor(Xt.length*s()),n=s(),i=X(K(a,"spectrum")),[,r,h]=Xt[o],[u,,,c,l]=Xt[Math.floor(i()*Xt.length)],p=(i()-.5)*.19,d=Math.PI*(s()-.5),f=.48+.65*n+.42*s(),m=.54+.95*n,y=(s()<.5?-1:1)*(3.7+5.6*s()),g=Js(a);return{seed:a,family:o,depth:n,ink:u,blue:r,cool:h,warm:c,core:l,inclination:d,winding:y,thickness:f,separation:m,companion:g,hueShift:p}}const fe=[{maximum:22.5,name:"new moon",glyph:"🌑"},{maximum:67.5,name:"waxing crescent",glyph:"🌒"},{maximum:112.5,name:"first quarter",glyph:"🌓"},{maximum:157.5,name:"waxing gibbous",glyph:"🌔"},{maximum:202.5,name:"full moon",glyph:"🌕"},{maximum:247.5,name:"waning gibbous",glyph:"🌖"},{maximum:292.5,name:"last quarter",glyph:"🌗"},{maximum:337.5,name:"waning crescent",glyph:"🌘"},{maximum:360,name:"new moon",glyph:"🌑"}];function Zs(t){const e=fe.find(a=>t<a.maximum)??fe[fe.length-1];return{phaseName:e.name,phaseGlyph:e.glyph}}function dn(t,e){const a=t*Math.PI/180,s=e*Math.PI/180,o=Math.cos(s);return{x:Math.sin(a)*o,y:Math.sin(s),z:-Math.cos(a)*o}}function fn(t,e=!1,a=12){const s=Math.max(6,Math.min(24,Math.floor(Number.isFinite(a)?a:12))),o=((Number.isFinite(t)?t:0)%360+360)%360,n=o*Math.PI/180;if((1-Math.cos(n))/2<5e-4)return"";const r=o>0&&o<180,h=r?1:-1,u=r?1:-1,c=[],l=d=>Math.round(d*1e3)/1e3,p=d=>l(e?-d:d);for(let d=0;d<=s;d+=1){const f=-1+d*2/s,m=Math.sqrt(Math.max(0,1-f*f));c.push([p(h*m),l(f)])}for(let d=s;d>=0;d-=1){const f=-1+d*2/s,m=Math.sqrt(Math.max(0,1-f*f)),y=u*Math.cos(n)*m;c.push([p(y),l(f)])}return c.map(([d,f],m)=>`${m===0?"M":"L"}${d} ${f}`).join(" ")+" Z"}function pn(t){const e=["N","NE","E","SE","S","SW","W","NW"];return e[Math.round((t%360+360)%360/45)%e.length]}const ke=180/Math.PI,Qe=864e5,ta=Date.UTC(2026,0,1),Qs={dawn:6,day:13,dusk:18,night:23};function to(t,e){const{seed:a,depth:s}=At(t,e);return{id:K(t,e,"orbit",a),plan:Es(t,s,e)}}function Ba(t){const e=Math.asin(Math.max(-1,Math.min(1,t.y)))*ke;return{altitude:e,azimuth:(360+Math.atan2(t.x,-t.z)*ke)%360,aboveHorizon:e>=0}}function ea(t,e){const a=yt(new q,t,e.navigator,0),o=t.starVector(new q,0).sub(a).normalize();a.normalize();const n=(1-o.dot(a))*.5,i=Math.acos(Math.min(1,Math.max(-1,o.dot(a))))*ke,r=yt(new q,t,e.navigator,1),h=t.starVector(new q,1).sub(r).normalize(),u=r.normalize().dot(h)<=a.dot(o),c=u?i:360-i;return{...Ba(a),phaseAngle:c,illumination:n,waxing:u,...Zs(c)}}function eo(t,e){const a=[],{x:s,y:o,z:n,skyRotation:i}=e,r=(f,m)=>Math.abs(f-m)<1e-8;(![s,o,n].every(f=>r(f.lengthSq(),1))||!r(s.clone().cross(o).dot(n),1)||!r(i.determinant(),1))&&a.push("orientation");const h=new q,u=new q,c=new q;for(let f=0;f<3;f++)h.set(0,0,0).setComponent(f,1),e.inertialAt(u,h,0),c.copy(h).applyMatrix3(i).distanceTo(u)<1e-8||a.push("sidereal-matrix");const l=s.clone().multiplyScalar(t.observer.axis);l.y+=t.observer.body.radius;const p=e.starVector(new q,0);e.sunAt(u,0).distanceTo(c.copy(p).normalize())<1e-8||a.push("solar-direction");for(const f of t.siblings){const m=Oe(c,f,e.epoch).applyMatrix3(i);Vs(u,e,f,0).sub(p).distanceTo(m)<f.axis*1e-8||a.push("sibling-parallax")}r(p.add(l).length()/t.starDistance,1)||a.push("stellar-distance");const d=yt(new q,e,t.navigator,0);r(d.clone().normalize().dot(e.moonAt(new q,0)),1)||a.push("navigation");for(const f of[t.navigator,...t.moons]){const m=yt(d,e,f,0).add(l).length()/f.axis;Math.abs(m-1)<=f.eccentricity+1e-9||a.push("satellite-distance")}return a}function mn(t,e,a,s,o,n){const{plan:i,id:r}=t,h=(Date.parse(e+"T00:00:00Z")-ta)/Qe;let u=Qs[a];const c={day:h,hour:u,latitude:s,longitude:o};let l=jt(i,r,c);if(a==="dawn"||a==="dusk"){const x=new q,w=a==="dawn"?1:-1;let M=u-6,S=u+6;const k=z=>w*(jt(i,r,{...c,hour:z}).sunAt(x,0).y-.018);if(k(M)<=0&&k(S)>=0){for(let z=0;z<17;z++){const R=.5*(M+S);k(R)<0?M=R:S=R}u=.5*(M+S),l=jt(i,r,{...c,hour:u})}}let p=ea(l,i),d=h;if(n!==void 0&&a==="night"){let x=1/0;for(let w=0;w<120;w++){const M=w?jt(i,r,{...c,day:h+w}):l,S=w?ea(M,i):p,z=Math.abs((S.phaseAngle-n+540)%360-180)+Math.max(0,3-S.altitude)*.8+(S.aboveHorizon?0:35)+w*.025;if(z<x&&(x=z,l=M,p=S,d=h+w),x<1)break}}const f=[...Te(i),...eo(i,l)];if(f.length)throw Error("Inconsistent sky "+f.join(", "));const m=new Date(ta+d*Qe),y=m.toISOString().slice(0,10),g=Math.round(u*60)%1440,v=String(Math.floor(g/60)).padStart(2,"0")+":"+String(g%60).padStart(2,"0"),b={date:m,observer:{latitude:s,longitude:o},sun:Ba(l.sunAt(new q,0)),moon:p,localTimeLabel:y+" · "+v+" local solar time",clock:v};return{...t,calendarDate:y,frame:l,celestial:b}}function oe(t,e,a){const s=X(t^1940501585),o=s()*2*Math.PI,n=s()*2-1,i=s()*2*Math.PI,r=new q(Math.cos(i)*Math.sqrt(1-n*n),n,Math.sin(i)*Math.sqrt(1-n*n)),h=s(),u=r.x<0?-1:1,c=e===void 0?null:At(t,e),l=X(c?.seed??t),p=u*(c?c.inclination:.34+.46*Math.abs(r.y)),d=new q(u*(.08+.075*h),.095+.061*Math.sin(o),-1).normalize();c&&d.set(.72*(l()-.5),.033+.41*l(),-1).normalize();const f=new q(-Math.sin(p),Math.cos(p),0),m=new q().crossVectors(d,f).normalize();f.crossVectors(m,d);const y=new Zt().set(m.x,m.y,m.z,f.x,f.y,f.z,-d.x,-d.y,-d.z),g=new q(-u*(.204+.08*h),.17+.039*r.z,-1).normalize();c&&g.copy(d).addScaledVector(m,(l()<.5?-1:1)*(.15+.65*l())).addScaledVector(f,.22+.33*l()).normalize();const v=g.dot(f);v<.2&&g.addScaledVector(f,.2-v).normalize();const b=new q(u,c?Math.tan(Math.PI*(l()-.5)):.33+.28*r.z,0),x=new q().crossVectors(b,g).normalize();b.crossVectors(g,x);const w=new Zt().set(b.x,b.y,b.z,x.x,x.y,x.z,-g.x,-g.y,-g.z);if(a){const M=a.clone().transpose();y.multiply(M),w.multiply(M)}return{basis:y,satellite:w,phase:c?l():.5+.5*r.z}}const Oa=`
  uniform mat3 galacticBasis;
  uniform mat3 companionBasis;
  uniform float discPhase;
  // At twilight only the brightest structures survive. Clouds and the
  // atmosphere in the ordinary Sky still control line-of-sight visibility.
  float spaceExposure(float chart) {
    return dot(hour,vec4(.36,.14,.44,1.))*chart + (1.-chart)*hour.w*.82;
  }
`,ao=Oa+`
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
`;function Wa(t){const e=X(K(t.seed,"disc")),a=2+Math.floor(3*e()),s=1.59+.68*t.depth+.21*e(),o=(.23+.22*e())*Math.sign(t.winding),n=2*Math.PI*e(),i=.69+1.84*e(),r=(.046+.097*e())*t.thickness;return{arms:a,observer:s,pitch:o,phase:n,opticalDepth:i,scaleHeight:r}}const Et=[6,12,12,12],Dt=256;function Ea(t){const{arms:e,observer:a,pitch:s,phase:o,opticalDepth:n}=t,i=[0,.39*a,a,a+.93,a+4.5],r=1/Math.tan(s),h=Ce.toHalfFloat,u=new Uint16Array(Dt*Et.length*4);for(let l=0;l<Dt;l++){const p=(l+.5)*2*Math.PI/Dt,d=Math.sin(p),f=Math.cos(p);for(let m=0;m<Et.length;m++){const y=(i[m+1]-i[m])/Et[m];let g=0,v=0,b=0,x=0;for(let M=0;M<Et[m];M++){const S=i[m]+(M+.5)*y,k=S*d,z=a-S*f,R=Math.sqrt(k*k+z*z);if(R>=4.5)break;const T=y*Math.exp(-R)*Math.min(1,(4.5-R)*2),F=R*R,C=T*F/(F+.16),L=e*(Math.atan2(k,z)-.5*r*Math.log(F+.09))+o,B=.5+.5*Math.cos(L),I=.5+.5*Math.cos(L-Math.sign(s)*.61),P=C*(.23+2.25*B**4),A=C*(.14+2.95*I**3);g+=T,v+=A,b+=P,x+=S*(T+P+A)}const w=(m*Dt+l)*4;u[w]=h(g),u[w+1]=h(v),u[w+2]=h(n*b),u[w+3]=h(x/(g+v+b||1))}}const c=new Re(u,Dt,Et.length,Ie,ka);return c.name="galactic-sightlines",c.wrapS=se,c.minFilter=c.magFilter=Le,c.generateMipmaps=!1,c.needsUpdate=!0,c}const aa=new WeakMap;function Da(t,e,a){let s=aa.get(t);s||(s=new Map,aa.set(t,s));let o=s.get(e.seed);if(!o){const i=Wa(e);o={profile:i,columns:Ea(i),users:0},s.set(e.seed,o)}o.users++;const n=()=>{a.removeEventListener("dispose",n),--o.users===0&&(s.delete(e.seed),o.columns.dispose())};return a.addEventListener("dispose",n),o}const Vt={enabled:!0,backgroundNoiseOpacity:.045,backgroundNoiseScale:5.5,twilightWarmth:1};function ee(t,e,a,s){return Number.isFinite(t)?Math.max(e,Math.min(a,t)):s}function so(t,e=Vt){return e.enabled?ee(e.backgroundNoiseOpacity,0,.08,.045)*{night:1,dusk:.45,dawn:.4,day:.16}[t]:0}function ja(t,e,a=Vt){if(!a.enabled||t!=="dawn"&&t!=="dusk"||!Number.isFinite(e))return 0;const s=Math.max(0,(e-.004)/.052),o=ee((s-.08)/.24,0,1,1);return(1-o*o*(3-2*o))*ee(a.twilightWarmth,0,1,1)}const Ha={light:{dawn:[7438747,12623786,15779753],day:[6592445,10406105,15262925],dusk:[6776454,11700894,15054239],night:[4476275,6451090,8229276]},dark:{dawn:[3420239,7757427,11171183],day:[4419216,8760766,13030350],dusk:[2697030,6311276,10185077],night:[2238275,3620195,5072240]}},oo={light:{dawn:[7049916,15775149,16770749],dusk:[5989784,14650510,16763015]},dark:{dawn:[5599127,13933731,16308658],dusk:[4738176,13334919,16101241]}};function _a(t,e,a,s,o=Vt){const n=ja(a,s,o);if(!n||a!=="dawn"&&a!=="dusk")return t;const i=oo[e][a];return t.map((r,h)=>new E(r).lerp(new E(i[h]),n).getHex())}function no(t,e,a=.004,s=!1){const o=t==="light",n=e==="night",[i,r,h]=_a(Ha[t][e],t,e,a),u=new E(r).lerp(new E(i),n?.36:.19).lerp(new E(h),n?.06:e==="day"?.18:.47),c=n?o?.21:.06:e==="day"?o?.42:.26:o?.32:.19,l=n?.4:o?1.03:.84,p=new E(1,1,1).lerp(u,n?.1:.25).multiplyScalar(l);n&&(p.r*=.75,p.b*=1.33,u.b*=1.27);const d=n?o?.235:.065:(o?.19:.09)+(s?{dawn:.37,day:.44,dusk:.26}[e]:0),f=u.multiplyScalar(d);return{key:p,fill:f,transmission:c,exposure:l}}function gn(t,e,a,s,o){const[n,i,r]=s.map(g=>new E(g)),h=e==="day",u=new E(t==="dark"?2185607:5279681),c=new E(h?t==="light"?10077914:8301504:e==="dawn"?t==="light"?11056855:7768763:t==="light"?10917822:6840209),l=new E(e==="dawn"?t==="light"?16761006:14913689:t==="light"?16750214:14113399),p=new E(e==="dawn"?t==="light"?8427204:5861282:t==="light"?6451614:4279417),d=new E(h?16774620:e==="dawn"?t==="light"?16768932:16499592:t==="light"?16756066:15895367),f=new E(h?16776692:16774332),m=h?1-st.smoothstep(a,.008,.024):ja(e,a),y=Math.hypot(o.x,o.z)||1;return(g,v,b,x)=>{const w=Math.max(0,b),M=(v*o.x+x*o.z)/(y*(Math.hypot(v,x)||1)),S=st.smoothstep(w,0,h?.19:.25),k=st.smoothstep(w,h?.1:.052,h?.89:.49);if(g.copy(r).lerp(i,S).lerp(n,k),h){const L=Math.exp(-((w-.39)**2)/.063);g.lerp(u,m*.79*L)}const z=1-st.smoothstep(w,.015,h?.39:.32);g.lerp(c,m*z*.81*(1-M)*.5);const R=st.smoothstep(M,-.24,1);if(!h){const L=Math.exp(-((w-.135)**2)/.006);g.lerp(l,m*(.29+.42*R)*L);const B=1-st.smoothstep(w,.031,.121);g.lerp(p,m*B*(1-R)*.84)}const T=Math.exp(-((w-.042)**2)/(h?.024:.008));g.lerp(d,m*(h?.28:.53)*R*T);const F=Math.max(0,1-(v*o.x+b*o.y+x*o.z)),C=.36/(1+26*F)+.51/(1+289*F);return g.lerp(f,m*C)}}function St(t){return t-Math.floor(t)}function dt(t,e,a){t=St(t*.1031),e=St(e*.1031),a=St(a*.1031);const s=t*(e+33.33)+e*(a+33.33)+a*(t+33.33);return t+=s,e+=s,a+=s,St((t+e)*a)}function pe(t,e,a){const s=Math.floor(t),o=Math.floor(e),n=Math.floor(a),i=l=>l*l*(3-2*l),r=i(St(t)),h=i(St(e)),u=i(St(a)),c=(l,p,d)=>l+(p-l)*d;return c(c(c(dt(s,o,n),dt(s+1,o,n),r),c(dt(s,o+1,n),dt(s+1,o+1,n),r),h),c(c(dt(s,o,n+1),dt(s+1,o,n+1),r),c(dt(s,o+1,n+1),dt(s+1,o+1,n+1),r),h),u)}const sa=new Map;function yn(t,e,a=Vt){const s=so(e,a);if(s===0)return;const o=ee(a.backgroundNoiseScale,2,12,5.5),n=t.getAttribute("position"),i=t.getAttribute("color"),r=t instanceof es&&t.parameters.radius===330&&o===Vt.backgroundNoiseScale?t.parameters.detail:-1,h=r===3||r===20,u=h?sa.get(r):void 0,c=h&&!u?new Float32Array(n.count):void 0;for(let l=0;l<n.count;l++){let p=u?.[l];if(p===void 0){const f=Math.hypot(n.getX(l),n.getY(l),n.getZ(l))||1,m=n.getX(l)/f*o,y=n.getY(l)/f*o,g=n.getZ(l)/f*o,v=pe(m,y,g)*.7+pe(m*2.07+13.7,y*2.07+5.1,g*2.07+9.3)*.26+pe(m*6.1+3.2,y*6.1+11.4,g*6.1+4.7)*.04;p=Math.fround(v*2-1),c&&(c[l]=p)}const d=1+p*s;i.setXYZ(l,i.getX(l)*d,i.getY(l)*d,i.getZ(l)*d)}c&&sa.set(r,c),i.needsUpdate=!0}const io=`
  uniform highp sampler2D vistaProbe;
  vec3 vistaRadiance(vec3 ray){
    vec2 uv=vec2(.5+.159154943*atan(ray.x,-ray.z+1e-7),.5+.318309886*asin(clamp(ray.y,-1.,1.)));
    return textureLod(vistaProbe,uv,0.).rgb;
  }
`,Va=new WeakMap;function vn(t,e){Va.set(t,e)}function ro(t){return Va.get(t)}const Ct=96,qt=48,nt=new Float32Array(Ct*qt*3);for(let t=0;t<qt;t++){const e=Math.PI*((t+.5)/qt-.5),a=Math.cos(e);for(let s=0;s<Ct;s++){const o=2*Math.PI*((s+.5)/Ct-.5),n=3*(t*Ct+s);nt[n]=a*Math.sin(o),nt[n+1]=Math.sin(e),nt[n+2]=-a*Math.cos(o)}}const co={agate:11175139,ocean:1478316,caldera:11622229,basalt:9799823,frost:8638433,ochre:15309144,jet:4940492};function lo(t){const{chartSeed:e,skySeed:a,pigments:s,observation:o}=t,n=o??to(e,a),{id:i}=n,{plan:r,frame:h,views:u}=o?Ca(n.plan,o.frame):Gs(n.plan,i),c=Te(r);if(c.length)throw Error("Invalid orbit after framing "+c.join(","));const l=$s(r),p=u.map(({direction:f,angularRadius:m,extent:y},g)=>{const v=K(i,"body",g),b=X(v),x=g?r.moons[g-1].body:r.primary,w=Ds(r,g,b),M=_s(v,w,r,g),S=new E(co[w]).lerp(new E(s[g?5:2]),.08+.21*b()).lerp(new E(s[6]),b()*.13).lerp(new E(M.tint),.6),k=Math.sqrt(gt*x.mass/x.radius**3),z=g?r.moons[g-1].inclination:x.spinRate===r.observer.rate?0:.055+.28*b(),R=g?r.moons[g-1].node:b()*2*Math.PI,T=Ns(new q,h,z,R,0),F=Math.abs(f.y)>.9999?new q(0,0,1):new q(0,1,0),C=f.clone().cross(F).normalize(),L=C.clone().cross(f),B=Math.atan2(-T.dot(C),T.dot(L));return{direction:f,beam:l,epoch:h.epoch,seed:v,terrain:w,profile:M,ringed:x.ringOuter>0,angularRadius:m,extent:y,dye:S,spinRate:x.spinRate-r.observer.rate,ringRate:k,ringOuter:x.ringOuter,inclination:z,node:R,axialTilt:Math.asin(st.clamp(-T.dot(f),-1,1)),roll:B}}),d=Ks(r,i,h);return{plan:r,frame:h,views:u,worlds:p,comet:d}}function ho(t,e){const{chartSeed:a,theme:s,time:o,fog:n,pigments:i}=t,r=lo(t),{worlds:h}=r,u=o==="night",c=o==="dawn"||o==="dusk",[l,p,d]=_a(Ha[s][o],s,o,n).map(A=>new E(A)),f=At(a,t.skySeed),m=new E(f.blue).offsetHSL(f.hueShift,0,0).lerp(new E(i[2]),.11),y=new E(f.core).offsetHSL(f.hueShift,0,0).lerp(new E(i[6]),.11),g=new E(u?12704511:c?16760710:16774618).multiply(h[0].beam),{basis:v}=oe(a,t.skySeed,t.skyRotation),b=v.elements,x=1-.82*st.smoothstep(n,.005,.055),w=x*(u?.62:c?2.05:3.2),M=e?.profile??Wa(f),S=e?.columns??Ea(M),{width:k,height:z}=S.image,R=S.image.data,T=Ce.fromHalfFloat,F=(s==="light"?1.12:.97)*(u?.135:c?.2:.12)*x,C=new Uint16Array(Ct*qt*4),L=new E,B=new Float32Array(nt.length);for(let A=0,W=0;A<nt.length;A+=3,W+=4){const D=nt[A],O=nt[A+1],_=nt[A+2],U=Math.abs(O),G=D*b[1]+O*b[4]+_*b[7],Q=D*b[0]+O*b[3]+_*b[6],tt=-(D*b[2]+O*b[5]+_*b[8]);let V=0,H=0;const Y=1-st.smoothstep(Math.abs(G)/f.thickness,.27,.63);if(Y>0){const bt=Math.atan2(Q,tt)/(2*Math.PI),ne=Math.floor((bt-Math.floor(bt))*k)%k,zt=1/Math.sqrt(1-G*G),Ut=Math.abs(G)*zt/M.scaleHeight;for(let wt=z-1;wt>=0;wt--){const Pt=4*(wt*k+ne),Gt=Ut*T(R[Pt+3]),Bt=Math.exp(-.685*Gt),ie=zt*T(R[Pt+2])*Bt*Bt;wt===1&&(V+=Math.max(0,tt)*Math.exp(-8.4*Math.hypot(Q,1.38*G))*2);const Ot=Math.exp(-.51*ie),xt=Math.exp(-1.18*ie);V=Ot*(Ot*V+.36*zt*T(R[Pt])*Math.exp(-.53*Gt)),H=xt*(xt*H+.74*zt*T(R[Pt+1])*Bt)}}L.copy(p).lerp(l,U).lerp(d,(1-U)**5);const Z=O<0?.26:.91,vt=F*Y/(1+V+H),ht=F*.05+vt*V,Tt=F*.05+vt*H;B[A]=Z*L.r+ht*y.r+Tt*m.r,B[A+1]=Z*L.g+ht*y.g+Tt*m.g,B[A+2]=Z*L.b+ht*y.b+Tt*m.b,C[W+3]=15360}e||S.dispose();const I=new Re(C,Ct,qt,Ie,ka);I.name="celestial-radiance",I.wrapS=se,I.minFilter=I.magFilter=Le,I.generateMipmaps=!1;const P=uo(t,r,I,B,g,F,w);return{probe:I,...r,direction:h[0].direction,seekLight:P}}function uo(t,e,a,s,o,n,i){const{worlds:r,views:h,plan:u,frame:c}=e,{starRadius:l}=u,p=new q,d=new q,f=new q,m=new q,y=new q,g=new q(0,-u.observer.body.radius,0),v=r.map((F,C)=>({direction:F.direction.clone(),dye:F.dye.clone().multiply(F.beam),track:C?u.moons[C-1]:void 0,centre:F.direction.clone().multiplyScalar(h[C].distance),radius:C?u.moons[C-1].body.radius:u.primary.radius,width:0,gain:0,range:h[C].distance})),b={track:u.navigator,centre:new q,radius:u.navigator.body.radius},x=[...v,b],w=a.image.data,M=Ce.toHalfFloat;let S=u.observer.rate;for(const{track:F}of x){if(!F)continue;const C=F.eccentricity,L=Math.abs(F.axis-u.observer.axis)-C*F.axis-u.observer.body.radius,B=F.axis*(F.rate*Math.sqrt((1+C)/(1-C))+u.observer.rate*(1+C));S=Math.max(S,B/Math.max(F.body.radius,L))}const k=Math.min(.5,Math.PI/(qt*256*S));let z=NaN;function R(F,C){m.subVectors(p,F).normalize();let L=1;for(let B=0;B<=x.length;B++){const I=B===x.length?g:x[B].centre;if(I===F)continue;y.subVectors(I,F);const P=y.dot(m);if(P<=0)continue;const A=B===x.length?u.observer.body.radius:x[B].radius,W=y.lengthSq()-P*P;W<(C+A)**2&&(L*=ue(C,A,Math.sqrt(Math.max(0,W))))}return L}function T(F){const C=Math.round(F/k);if(z===C)return;z=C;const L=C*k;c.starVector(p,L),d.copy(p).normalize(),yt(b.centre,c,b.track,L);for(let P=1;P<v.length;P++){const A=v[P];yt(A.centre,c,A.track,L),A.range=A.centre.length(),A.direction.copy(A.centre).divideScalar(A.range)}let B=1;if(t.time==="night")f.copy(b.centre).normalize(),B=(.5-.5*f.dot(m.subVectors(p,b.centre).normalize()))*R(b.centre,b.radius);else{f.copy(d);const P=l/p.length();for(let A=0;A<x.length;A++){const W=x[A],D=W.centre.dot(d);if(D<=0)continue;const O=W.centre.lengthSq()-D*D;O<(W.radius+P*D)**2&&(B*=ue(P*D,W.radius,Math.sqrt(Math.max(0,O))))}}const I=i*B*st.smoothstep(f.y,-.18,.06)*u.starDistance**2/p.lengthSq();for(let P=0;P<v.length;P++){const A=v[P];A.width=1/Math.max(.002,4*(1-Math.sqrt(1-(A.radius/A.range)**2)));let W=R(A.centre,A.radius);for(let O=0;O<x.length;O++){const _=x[O];if(A===_)continue;const U=_.centre.dot(A.direction);if(U<=0||U>=A.range)continue;const G=A.radius*U/A.range,Q=_.centre.lengthSq()-U*U;Q<(G+_.radius)**2&&(W*=ue(G,_.radius,Math.sqrt(Math.max(0,Q))))}const D=.5-.5*A.direction.dot(m.subVectors(p,A.centre).normalize());A.gain=n*(.28+.72*D*W)}for(let P=0,A=0;P<nt.length;P+=3,A+=4){const W=nt[P],D=nt[P+1],O=nt[P+2],_=W*f.x+D*f.y+O*f.z;let U=s[P],G=s[P+1],Q=s[P+2];if(_>0){const tt=_*_,V=tt*tt,H=V*V,Y=H*H,Z=Y*Y,vt=Z*Z,ht=I*H*(.16+.84*vt*vt*Z*tt);U+=ht*o.r,G+=ht*o.g,Q+=ht*o.b}for(let tt=0;tt<v.length;tt++){const V=v[tt],H=V.direction,Y=1-(1-W*H.x-D*H.y-O*H.z)*V.width;if(Y<=0)continue;const Z=Y*Y*Y*V.gain;U+=Z*V.dye.r,G+=Z*V.dye.g,Q+=Z*V.dye.b}w[A]=M(U),w[A+1]=M(G),w[A+2]=M(Q)}a.needsUpdate=!0}return T(0),T}const oa=new WeakMap;function bn(t,e,a){let s=oa.get(t);s||(s=new Map,oa.set(t,s));const o=e,n=[o.region,o.time,o.theme,o.fog,o.chartSeed,o.skySeed,o.observation?.frame.epoch,...o.skyRotation?.elements??[],...o.pigments,...o.sun,...o.moon].join("/");let i=s.get(n);if(!i){const h=Da(t,At(o.chartSeed,o.skySeed),a);i={users:0,vista:ho(o,h)},s.set(n,i)}i.users++;function r(){a.removeEventListener("dispose",r),--i.users===0&&(i.vista.probe.dispose(),s.delete(n))}return a.addEventListener("dispose",r),i.vista}function fo(){const t=new lt;let e=0;return{swell:t,sampleGalaxy:void 0,sampleOrbit:void 0,get value(){return e},set value(a){e=a,this.sampleOrbit?.(a),this.sampleGalaxy?.(a),t.set(Math.sin(a*.151),Math.sin(a*.233),Math.sin(a*.317),Math.sin(a*.097))}}}const We=`
  uniform vec3 skySun;
  uniform vec3 skyKey, skyFill;
  // Light the wet paper and the independent marks before compositing.
  // The thinner highlights receive less reflected color than dark ink.
  vec3 lightPigment(vec3 pigment) {
    return pigment*skyKey + skyFill*(1.-clamp(pigment,0.,1.));
  }
  uniform vec4 skySwell;
  uniform vec4 hour; // dawn, day, dusk, night
  uniform vec3 skySeed;
  // Inverse disc breadth, atmospheric depth, swell and irregularity.
  uniform vec4 skyRelief;
  uniform vec3 gasBlue,gasCool,gasWarm,gasCore,deepInk;

  // Irradiance from the chart is measured along the unwarped ray.
  // Weather changes the amount scattered, never the source direction.
  vec3 scatteredAir(vec4 light,vec3 grain,float wet) {
    vec3 incident=gasWarm*light.g+gasCool*light.b+(.37*gasWarm+.63*gasBlue)*light.a;
    float warm=smoothstep(-.32,.41,grain.r-grain.b+.25*(light.g-light.b));
    vec3 pearl=mix(skyFoil,skyGold,smoothstep(.19,.82,wet));
    vec3 tint=mix(mix(gasBlue,gasCool,grain.g),mix(gasWarm,pearl,grain.r),warm);
    return tint*(.53+.74*wet+.38*light.r)+.56*incident;
  }

  vec3 solarLight(vec3 ray) {
    float height = skySun.y;
    // Both twilight and direct light are identically zero this far
    // below the horizon. The same branch applies to every fragment.
    if (height<=-.31) return vec3(0.);
    float facing = max(0.,dot(ray,skySun));
    float direct = smoothstep(-.12,.045,height);
    float twilight = smoothstep(-.31,-.03,height)*(1.-smoothstep(.10,.56,height));
    float tangent = exp(-4.1*abs(ray.y-.07));
    float path = smoothstep(-.33,.04,ray.y);
    float bloom = pow(facing,9.) + .8*pow(facing,54.);
    float glow = .16+.84*pow(facing,2.7);
    return vec3(path*direct*(.14+.28*glow+.49*bloom),
                path*twilight*(.14+.94*glow)*(.26+.74*tangent),
                path*twilight*bloom);
  }

  vec3 sunriseColour() {
    return mix(vec3(1.,.262,.091),vec3(1.,.546,.339),hour.x);
  }
`,po=We+`
  vec2 current(vec3 d) {
    vec3 k=skySeed*6.2831853;
    // Keep the large, seeded contours. Flex their folds by only a small
    // fraction of the angular extent, independently in both directions.
    vec3 a=sin(4.1*d.zxy+k+skySwell.xyz*vec3(.018,-.016,.021));
    vec3 b=cos(6.6*d.yzx+2.3*a+k.zxy+skySwell.zwx*vec3(-.039,.032,-.026));
    float cap=1.-smoothstep(.67,.99,abs(d.y));
    return cap*(vec2(.049,.11)*skyRelief.z*a.xy+vec2(.012,.025)*skyRelief.y*b.yz);
  }

  vec3 paintedLight(vec4 obs, vec2 uv, vec3 ray, vec3 base, float level) {
    vec3 sun=solarLight(ray);
    float wind=.016*skySwell.y+.008*skySwell.w;
    vec2 q=vec2(uv.x+skyShift-.06*wind,.46+.32*ray.y+.12*ray.z+.14*skySeed.y);
    vec2 fine=vec2(3.*q.x+.04*ray.y,.54+.42*ray.y-.27*ray.x);
    vec3 wash=textureLod(skyBrush,q,1.2+level).rgb;
    float grain=textureLod(skyLight,fine,level).r-textureLod(skyLight,fine,level+3.6).r;
    float cap=1.-smoothstep(.78,.996,abs(ray.y));
    float wet=dot(wash,vec3(.32,.42,.26));
    float ripple=cap*(.45*(wet-.5)+.36*grain);
    float tint=clamp(.41+1.34*(wash.g-wash.b)+.32*grain,0.,1.);
    vec3 dye=mix(skyGlaze,skyWash,tint)*(.088+.064*skySeed.y);
    // The four hour flags are mutually exclusive and uniform across
    // the whole dome. Only evaluate the requested pigment recipe.
    vec3 light;
    if(hour.y>.5) {
      vec3 day=mix(vec3(.32,.60,.87),vec3(.062,.205,.47),smoothstep(-.13,.62,ray.y));
      light=day*(.73+ripple)+.37*base+.67*dye;
    } else {
      vec3 water=mix(skyFoil,skyAccent,smoothstep(.29,.63,wet));
      if(hour.w>.5) light=base*(.43+ripple)+.062*skyInk+.79*dye+.043*water;
      else {
        vec3 twilight=hour.x>.5
          ? mix(vec3(.092,.21,.48),vec3(.49,.23,.39),1.-smoothstep(-.44,.36,ray.y))
          : mix(vec3(.124,.064,.30),vec3(.55,.193,.114),1.-smoothstep(-.24,.27,ray.y));
        light=.53*base+.21*water+dye + twilight*(.55+ripple);
      }
    }
    light+=vec3(.55,.76,1.)*sun.x*.36+sunriseColour()*(.67*sun.y+.37*sun.z);
    light+=.10*skyAccent*sun.y+.025*skyGold*sun.x;
    float chart=step(.99,nightPaintExposure);
    float charge=clamp(.15+.85*wet+.26*grain,.13,.94);
    vec3 scatter=scatteredAir(obs,wash,wet);
    float luminance=dot(light,vec3(.26,.6,.14));
    light=mix(light,(.16+.85*luminance)*scatter,(.28+.47*charge)*(.31+.69*chart)*cap);
    light+=.20*sun.x*vec3(.68,.86,1.)+.15*sun.y*sunriseColour();
    light*=1.-.35*hour.w;
    light+=.09*skyWash*obs.r;
    float y=dot(light,vec3(.24,.64,.12));
    light=max(vec3(.005),mix(vec3(y),light,1.09));
    return light/(1.+.47*light);
  }
`,na=[new URL(""+new URL("sky-clouds-dgLmYZ3K.jpg",import.meta.url).href,import.meta.url).href,new URL(""+new URL("sky-cirrus-XV_hlHDn.jpg",import.meta.url).href,import.meta.url).href],ia=[{count:42,width:1.04,height:.66,depth:840,period:28},{count:76,width:.61,height:.38,depth:496,period:24},{count:94,width:.36,height:.18,depth:267,period:19}],Ua=new as(1,1,9,7),mo=Array.from(Ua.index.array).filter((t,e)=>{const a=Math.floor(e/6);return a!==0&&a!==8&&a!==54&&a!==62});function go(t,e,a,s){const o=.6048*s,n=t*(.741+.0445*a),i=e*(.586+.074*o+.071*a),r=.165*(o+.075*a);return Math.hypot(n,i,r)+.002}function yo(t,e,a){const s=e.elements,o=a?.viewport,n=a&&o&&o.w>0?Math.max(-1,2*(-4-o.y)/o.w-1):-1,i=a&&o&&o.w>0?Math.min(1,2*(a.height+4-o.y)/o.w-1):1;for(let r=0;r<4;++r){const h=r>>1,u=r&1?-1:1,c=r<2?1:r===2?-n:i,l=t[r].set(u*s[h]+c*s[3],u*s[h+4]+c*s[7],u*s[h+8]+c*s[11],u*s[h+12]+c*s[15]),p=Math.hypot(l.x,l.y,l.z);p>1e-12?(l.multiplyScalar(1/p),l.w=Math.max(0,l.w)*(4/302)+1e-4):l.set(0,0,0,1)}}function vo(t,e,a,s=At(t,t)){const o=new Sa;o.setIndex(mo),o.setAttribute("position",Ua.getAttribute("position").clone());const n=ia.reduce((d,f)=>d+f.count,0),i=new Float32Array(n*4),r=new Float32Array(n*4),h=new Float32Array(n*4),u=new Float32Array(n*4),c=Math.PI*(3-Math.sqrt(5));let l=0;for(const[d,f]of ia.entries()){const m=d+2,y=X(K(t,e,m,"air")),{depth:g,inclination:v}=s,b=6.283*y(),x=f.depth*(1+(g-.5)*(.84-.42*m)),w=1+(g-.5)*.61,M=(y()-.5)*.37+v*.16,S=.93+.19*g*(1-.48*m);for(let k=0;k<f.count;k++,l+=4){const z=k*c+b+(y()-.5)*.32;let R=2*(k+.15+.7*y())/f.count-1;const T=Math.sin(2*z+v*3+b);R=.77*R+.14+(.03+.12*g)*(1-R*R)*T;const F=Math.sqrt(1-R*R);i.set([Math.sin(z)*F,R,-Math.cos(z)*F,1/x],l);const C=M+(y()-.5)*.63,L=.79+.53*y(),B=f.width*L/w,I=(.7+.57*y())*(e==="dawn"?.77:1);r.set([B,f.height*I*w,C,y()>.5?1:-1],l);const P=(m===4?.29:m===3?.49:.65)+.33*y(),A=Math.floor(y()*8);h.set([A,P,(y()-.5)*(1-P),(y()-.5)*(1-P)],l),u.set([f.period*S*(.8+.56*y()),y(),(.61+.85*y())*(.83+.29*g),y()],l)}}const p=new Float32Array(n);for(let d=0;d<n;d++)p[d]=go(r[4*d],r[4*d+1],u[4*d+2],.69+.6*s.depth);o.setAttribute("cloudRadius",new Lt(p,1)),o.instanceCount=n;for(const[d,f]of Object.entries({guide:i,shape:r,source:h,cycle:u}))o.setAttribute(d,new Lt(f,4));return o}function bo(t){const e=t.geometry,a=e.instanceCount,s=new Sa;s.setIndex(e.index),s.setAttribute("position",e.getAttribute("position"));const o=new ss(new Float32Array(a*16),16,1);o.setUsage(Aa);const n=new Float32Array(a*16);for(const[f,m]of["guide","shape","source","cycle"].entries()){const y=e.getAttribute(m).array;for(let g=0;g<a;g++)for(let v=0;v<4;v++)n[16*g+f*4+v]=y[4*g+v];s.setAttribute(m,new os(o,4,4*f))}const i=e.getAttribute("cloudRadius").array,r=new mt,h=new q,u=Array.from({length:4},()=>new lt),c=new Int32Array(a).fill(-1),l={start:0,count:0};function p(){t.geometry=e}function d(f,m){r.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(t.matrixWorld),yo(u,r,m),h.setFromMatrixPosition(f.matrixWorld);const y=h.lengthSq()*6;let g=0,v=!1;t:for(let b=0;b<a;++b){const x=16*b,w=n[x+3],M=w/Math.sqrt(1+y*w*w),S=n[x]-h.x*M,k=n[x+1]-h.y*M,z=n[x+2]-h.z*M,R=i[b];for(let T=0;T<4&&R<2;T++){const F=u[T];if(S*F.x+k*F.y+z*F.z+F.w<-R)continue t}if(c[g]!==b){c[g]=b;for(let T=0;T<16;T++)o.array[16*g+T]=n[x+T];v=!0}g++}return v&&(o.clearUpdateRanges(),l.count=g*16,o.updateRanges.push(l),o.needsUpdate=!0),s.instanceCount=g,t.geometry=s,p}return{select:d,dispose:()=>s.dispose()}}const Ga=`
  uniform vec2 skyWind;
  uniform float skyClock,nightPaintExposure,nightPaintStrength;
  uniform vec3 skyInk,skyFoil,skyGlaze,skyAccent,skyGold,skyWash;
  varying vec3 vRay;
  varying vec2 vMark,vFace;
  flat varying vec4 vFrame,vWeather;
  varying vec3 vTangent;
  varying vec4 vIrradiance;
  varying float vOpen;
`,wo=Ga+We+Oa+`
  attribute vec4 guide, shape, source, cycle;
  uniform sampler2D skyDensity;
  uniform float fromDeck;
  uniform mat3 chartFromHorizon;

  // Each mark keeps its bearing, source and footprint. The mass expands
  // about a still core. The thinner ends lag behind the central updraft.
  void main() {
    float phi=6.2831853*cycle.w;
    float phase=cycle.y;
    vec3 n=guide.xyz;
    vec3 west=normalize(vec3(-n.z,0.,n.x));
    vec3 up=cross(west,n);
    float roll=shape.z+.095*sin(phi);
    vec3 x=west*cos(roll)+up*sin(roll);
    vec3 y=up*cos(roll)-west*sin(roll);
    vec2 p=position.xy;
    float a=phi+6.2831853*phase;
    float tip=sin(6.1*p.x+2.5*p.y+a);
    float eddy=cos(4.4*p.y-3.5*p.x-.79*a+phi);
    float volume=(.48-dot(p,p))*(.72+.25*tip+.29*eddy)*skyRelief.z;
    vec2 offset=p*vec2(.96+.21*phase,.90+.15*sin(3.14159*phase));
    offset.x+=p.y*(.14*sin(phi)+.12*(phase-.5))+.037*eddy+.019*tip;
    offset.y+=.074*volume+.034*tip-.027*eddy;

    // Gusts change lean within a bounded envelope.
    float beat=6.2831853*skyClock/cycle.x;
    float rise=sin(beat+a);
    float sway=cos(.713*beat+phi);
    float curl=sin(1.37*beat+a+1.94*p.x-1.42*p.y);
    float lean=clamp(dot(x.xz,skyWind)*7.,-.62,.62);
    float reach=cycle.z;
    float wing=dot(p,p);
    offset.x+=reach*(p.y*(.026*sway+.019*lean*rise)+.015*p.x*rise+.029*wing*curl);
    offset.y+=reach*(p.y*(.043*rise+.018*curl)+.018*p.x*sway+.063*wing*curl);
    volume+=reach*wing*(.10*rise+.05*curl);
    vec3 point=n*(1.-.165*volume)+x*shape.x*offset.x+y*shape.y*offset.y;
    vec3 eye=cameraPosition*guide.w;
    vec3 ray=normalize(point-eye*inversesqrt(1.+dot(eye,eye)*6.));
    vRay=ray;
    vIrradiance=vec4(0.);
    vOpen=1.;
    if(fromDeck<.5) {
      vec3 chart=chartFromHorizon*ray;
      vec2 angular=vec2(.5+atan(chart.x,-chart.z)*.159154943,.5+asin(clamp(chart.y,-1.,1.))*.318309886);
      vIrradiance=textureLod(skyDensity,angular,2.17);
      // Leave windows through the billowing washes onto distant landmarks.
      vec3 field=galacticBasis*ray;
      float clear=1.-smoothstep(.018,.28,abs(field.y)*skyRelief.x);
      float satellite=smoothstep(.97,.996,-(companionBasis*ray).z);
      float opening=max(clear,satellite);
      float space=spaceExposure(step(.99,nightPaintExposure));
      vOpen=mix(1.,.37*(1.-.76*opening),space);
    }
    vMark=p*vec2(shape.w,1.);
    vFace=vec2(dot(x,skySun)*shape.w,dot(y,skySun));
    vTangent=vec3(eddy+.079*curl,tip+.11*rise,volume);
    vFrame=source;
    float body=smoothstep(.01,.19,phase)*(1.-smoothstep(.73,.99,phase));
    float density=mix(.055,.979,body)*(.98+.039*rise);
    vWeather=vec4(density,phi,6.2831853*phase+.35*rise,.018*sway+.009*rise);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(ray*302.,1.);
  }
`,ra=Ga+We+`
  uniform sampler2D cloudMap,cirrusMap,skyBrush;
  uniform float pigmentWeight;
  uniform float fromDeck;
  vec3 sampleMark(float tile,vec2 uv,float level){
    if(tile<4.)return textureLod(cloudMap,uv,level).rgb;
    return textureLod(cirrusMap,uv,level).rgb;
  }
  void main() {
    // A fractional interpolation error at an integer tile boundary
    // would sample a different quadrant on alternating fragments.
    float tile=floor(vFrame.x+.5);
    vec3 ray=normalize(vRay);
    float chart=step(.99,nightPaintExposure);
    float air=mix(smoothstep(.006,.185,ray.y),1.,chart);
    vec2 p=vMark;
    float edge=1.-smoothstep(.115,.25,dot(p,p));
    float amount=vWeather.x*air*edge;
    vec2 local=.5+p*vFrame.y+vFrame.zw;
    // The cold paper is not painted. Reconstruct optical coverage from
    // pigment above the indigo ground and fade before every atlas edge.
    vec2 uv=(local+vec2(mod(tile,2.),1.-mod(floor(tile*.5),2.)))*.5;
    vec2 pixel=vec2(length(dFdx(uv)),length(dFdy(uv)));
    float level=clamp(log2(max(1.,627.*max(pixel.x,pixel.y))),0.,4.);
    if(amount<.001) discard;
    vec3 ink=sampleMark(tile,uv,level);
    float weight=max(max(ink.r-.073,ink.g-.111),ink.b-.227);
    // The same exact endpoints govern the coverage calculation below.
    // A zero-alpha mark leaves all samples unchanged and writes no depth.
    if(weight<=.024)discard;
    float angle=vWeather.y;
    // Pigment pulls apart at the edge, then pools back in the same fold.
    float breeze=vWeather.w;
    vec2 wind=vec2(p.x-.46*breeze+angle,.5+.58*p.y+.062*vTangent.x);
    vec3 vapor=textureLod(skyBrush,wind,2.1+level).rgb;
    vec3 eddy=textureLod(skyBrush,vec2(1.67*p.x+.31*breeze,.5+.84*p.y+.06*vTangent.y),1.1+level).rgb;
    float wet=.36*vapor.g+.30*vapor.r+.23*eddy.g+.11*eddy.b;
    float deposit=weight+.31*(wet-.45)+.052*vTangent.y;
    if(deposit<=.02)discard;
    float coverage=smoothstep(.024,.219,weight)*smoothstep(.02,.38,deposit);
    // Lift out the indigo on mixed edge texels. Estimating coverage
    // before computing radiance keeps the wet fringes translucent over
    // bright air without drawing the dark atlas ground as an outline.
    float thin=1.-smoothstep(.035,.48,weight);
    vec3 ground=vec3(.052,.097,.205);
    ink=clamp(ground+(ink-ground)*(1.+thin*1.17),0.,1.);
    vec3 base=ink*ink;
    float luminance=dot(base,vec3(.28,.56,.16));
    vec3 dye=vec3(0.);
    if(hour.y<.5) {
      float tint=clamp(.54+ink.r-ink.b+.36*(wet-.4),0.,1.);
      dye=mix(mix(skyGlaze,skyWash,vapor.r),mix(skyAccent,skyGold,eddy.r),tint);
    }
    float salt=.85+.32*wet+.135*(eddy.b-eddy.r);
    vec3 pigment=base*salt;
    vec3 sun=solarLight(ray);
    vec2 lightUV=uv+.007*vFace;
    vec3 shadow=sampleMark(tile,lightUV,level+2.2);
    float relief=dot(ink-shadow,vec3(.37,.45,.18));
    float silver=max(.0,relief)*(.063+.56*sun.x+.49*sun.y);
    float pool=1.-.10*(1.-smoothstep(.01,.095,abs(deposit-.155)));
    if(hour.y>.5){
      vec3 daylight=mix(vec3(.17,.48,.87),vec3(1.,.96,.85),smoothstep(.095,.69,luminance));
      pigment=mix(pigment,daylight*(.52+.56*luminance),.68);
    }else{
      vec3 wash=pigment*(.52+.25*sun.x)+dye*(.043+.29*luminance);
      if(hour.w>.5) pigment=wash*vec3(.56,.72,1.07)+.036*skyFoil;
      else if(hour.z>.5) pigment=wash*vec3(1.25,.74,.84)+.049*skyAccent;
      else pigment=wash*vec3(.86,.99,1.11)+.046*skyWash;
    }
    pigment+=sunriseColour()*(sun.y*(.18+.53*luminance)+.17*sun.z);
    pigment=(pigment*(.85+.43*sun.x)+silver*mix(skyGold,vec3(1.),.53))*pool;
    // Breaks between weather fronts expose the deeper colour. Convection
    // is slow at this scale, distinct from the gusts at cloud level.
    float front=sin(dot(ray,vec3(4.6,6.1,2.8))+skySeed.z*6.28+.25*skySwell.w);
    float broken=smoothstep(-1.1,.75,front+.39*vTangent.y+.46*(wet-.4));
    float opacity=pigmentWeight*(.63+.31*broken+.12*sin(angle));
    if(chart>.5 || fromDeck<.5){
      vec3 dyeCloud=scatteredAir(vIrradiance,.36*eddy+.36*vapor+.28*ink,wet);
      float brightness=dot(pigment,vec3(.26,.61,.13));
      float transmit=(.32+.68*chart)*(1.-.59*smoothstep(.35,.99,luminance));
      // Blue-violet pockets and small paper highlights separate masses
      // of light. The original mark remains visible inside every front.
      float aperture=smoothstep(.07,.72,weight+.23*(wet-.5));
      float glint=smoothstep(.44,.93,luminance+.25*vTangent.z);
      vec3 ion=(.027+1.42*brightness)*dyeCloud;
      pigment=mix(pigment,ion,transmit*.59*(.69+.36*aperture));
      pigment*=.64+.61*aperture-.22*hour.w;
      pigment+=glint*(.104+.17*vIrradiance.r)*mix(skyGold,vec3(1.),.68);
      opacity*=.86;
    }
    float strength=mix(nightPaintStrength*nightPaintExposure,.87,fromDeck);
    float alpha=min(.95,coverage*amount*strength*opacity*vOpen);
    vec3 lit=pigment/(1.+.28*pigment);
    float grey=dot(lit,vec3(.25,.63,.12));
    lit=mix(vec3(grey),lit,1.20);
    gl_FragColor=vec4(lightPigment(max(vec3(.004),lit)),alpha);
    #include <colorspace_fragment>
  }
`;function xo(t,e,a,s,o,n,i=n.nightPaintExposure.value===1,r=At(a,a)){const h=vo(a,s,o,r),u=new ae({uniforms:n,vertexShader:wo,fragmentShader:i?ra.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);"):ra,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Ma,blendSrc:xa,blendDst:Qt,blendSrcAlpha:wa,blendDstAlpha:Qt}),c=new Fe(h,u),l=o?null:bo(c);return l&&(e.userData.selectCloudStrip=l.select),c.name="billowing-pigment",c.frustumCulled=!1,c.renderOrder=t.renderOrder+(o?1:1.5),t.add(c),e.addEventListener("dispose",()=>{delete e.userData.selectCloudStrip,l?.dispose(),c.removeFromParent(),h.dispose(),u.dispose()}),c}const Mo=`
  vec3 atmosphere(vec2 p,vec3 look,float irradiance) {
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
    float wide = irradiance;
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
`,ko=`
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
  vec3 atmosphere(vec2 p, vec3 look,float irradiance) {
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
    float stars = irradiance;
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
`,me=0x6da012f95c9e88,Kt=198847e25,ca=16735575e-34,Rt=(t,e)=>Math.abs(t-e)<=1e-7*Math.abs(e),Mt=(t,e,a)=>t>=e&&t<=a;function So(t){const e=[],a=t.radius*me,s=t.mass*Kt,o=4*Math.PI/3*a**3;a>0&&s>0&&isFinite(o)&&isFinite(s)&&t.centre.length()>t.radius&&Number.isFinite(t.centre.length())&&Mt(t.temperature,7,35)&&t.dispersion>0||e.push("body");const n=1380649e-29*t.temperature/(2.33*ca),i=1.5*s*((1e3*t.dispersion)**2+n),r=.6*66743e-15*s*s/a;Mt(2*i/r,.55,1.9)||e.push("virial");const h=Math.sqrt(3*Math.PI/(32*66743e-15*(s/o)));Rt(t.freeFall*315576e8,h)||e.push("collapse"),t.stars>0&&t.gas>0&&Rt(t.gas+t.stars,t.mass)&&Mt(t.age,.1,3)&&Mt(t.efficiency,.001,.025)&&Rt(Math.log(t.mass/t.gas)*t.freeFall,t.age*t.efficiency)&&t.sourceMass>0&&t.sourceMass<=t.stars&&t.luminosity>0&&Number.isFinite(t.luminosity)&&t.luminosity<14e30*t.sourceMass&&t.luminosity*t.age*315576e8<7e-4*t.sourceMass*Kt*299792458**2||e.push("stars");const u=t.gas*Kt/(1.4*ca*o),c=26e-20*u*u*4*Math.PI/3*(t.ionRadius*me)**3;t.photons>=0&&t.photons*217896e-23<=t.luminosity&&Mt(t.ionRadius,0,t.radius)&&Rt(c,Math.min(t.photons,26e-20*u*u*o))||e.push("ionization"),Mt(t.dustRatio,.002,.02)&&Rt(t.opacity*me**2/Kt,2e3*t.dustRatio)||e.push("dust");let l=0;for(const p of t.knots)p.radius>0&&p.mass>0&&p.centre.distanceTo(t.centre)+p.radius<=t.radius+1e-9||e.push("knot"),l+=p.mass;return l>0&&l<t.gas&&Number.isInteger(t.tracers)&&Mt(t.tracers,1,32)||e.push("population"),e}function Ao(t,e){const a=[];(!t.length||!Rt(e.determinant(),1))&&a.push("frame");for(let s=0;s<t.length;s++){const o=t[s];Math.abs(o.centre.clone().applyMatrix3(e).y)<=100||a.push("off-plane");for(let n=0;n<s;n++){const i=t[n];o.centre.distanceTo(i.centre)<o.radius+i.radius&&a.push("overlap")}}return a}const It=0x6da012f95c9e88,Se=198847e25,zo=31557600,la=66743e-15*Se/It/1e6,Na=2*Math.PI,ge={minimum:12,maximum:30};function ha(t){const e=2*t()-1,a=Na*t(),s=Math.sqrt(1-e*e);return new q(s*Math.cos(a),s*Math.sin(a),e)}function Po(t,e,a,s){const o=[],n=ha(s),i=6+Math.floor(10*s()),r=a*(.17+.27*s());let h=0;for(let u=0;u<i;u++){const c=e*(.1+.17*s()),l=ha(s).multiplyScalar(e*(.07+.21*s()));l.addScaledVector(n,e*1.45*(u/(i-1)-.5)),l.clampLength(0,e-c);const p=c**3*(.36+s());o.push({centre:l.add(t),radius:c,mass:p}),h+=p}for(const u of o)u.mass*=r/h;return o}function Fo(t,e,a){const s=Math.PI*e**2*(40+116*a()),o=9+17*a(),n=(.39+.6*a())*Math.sqrt(e),i=5*e*(n**2+1380649e-35*o/(2.33*16735575e-34))/(la*s),r=Math.PI*Math.sqrt(e**3/(8*la*s))*It/(1e9*zo),h=(.006+.024*a())*Math.exp(-.8*i),u=.25+2.57*a(),c=-s*Math.expm1(-h*u/r),l=s-c,p=Math.min(c*.37,1.2+(4+Math.sqrt(c))*a()**.72,46),d=Math.min(p**3.5,20**1.5*p**2)*3828e23,m=1380649e-29*(d/(4*Math.PI*5670374419e-17*(6957e5*p**.65)**2))**.25,y=217896e-23/m;let g=0;for(let R=1;R<=4;R++)g+=Math.exp(-R*y)*(y**2+2*y/R+2/(R*R))/R;const v=d*15/Math.PI**4*g/m,b=4*Math.PI/3*(e*It)**3,x=l*Se/(b*1.4*16735575e-34),w=Math.min(e,Math.cbrt(3*v/(4*Math.PI*26e-20*x**2))/It),M=.004+.01*a(),S=20*(M/.01)*Se/(It*It),k=Po(t,e,l,a),z=Math.max(1,Math.floor(Math.min(32,Math.sqrt(c)*2,3+e*151/t.length())));return{centre:t,radius:e,mass:s,temperature:o,dispersion:n,age:u,efficiency:h,freeFall:r,stars:c,gas:l,sourceMass:p,luminosity:d,photons:v,ionRadius:w,dustRatio:M,opacity:S,knots:k,tracers:z}}function Ro(t,e=t,a){const s=qe(t,e,"local-arm"),o=ge.minimum+Math.floor(s()*(ge.maximum-ge.minimum+1)),n=oe(t,e,a).basis.transpose(),i=[];for(let h=0;i.length<o&&h<o*24;h++){const u=8+27*s(),c=120*6.4**s(),l=Na*s(),p=(s()+s()+s()-1.5)*63,d=new q(c*Math.sin(l),p,-c*Math.cos(l)).applyMatrix3(n);if(i.some(m=>d.distanceToSquared(m.centre)<(u+m.radius)**2))continue;const f=Fo(d,u,s);So(f).length||i.push(f)}const r=Ao(i,n.transpose());if(i.length!==o||r.length)throw Error("Invalid molecular population "+r.join(","));return i}function Io(t){return t.map(e=>{const a=e.gas-e.knots.reduce((o,n)=>o+n.mass,0),s=[{centre:e.centre,radius:e.radius,mass:a},...e.knots].map(o=>({centre:o.centre,offset:o.centre.lengthSq()-o.radius**2,extinction:e.opacity*o.mass/(4*Math.PI/3*o.radius**3)}));return{shells:s,centre:e.centre,cutoff:Math.sqrt(s[0].offset)}})}function Lo(t,e,a){let s=0;for(let o=0;o<t.length;o++){const n=t[o];if(!(e.dot(n.centre)<n.cutoff))for(let i=0;i<n.shells.length;i++){const r=n.shells[i],h=e.dot(r.centre),u=h*h-r.offset;if(u<=0)continue;const c=Math.sqrt(u);s+=r.extinction*Math.max(0,Math.min(h+c,a)-(h-c))}}return s}class Co{constructor(e){this.wasm=e;const a=e.memory.buffer,s=this.capacity=e.stars_capacity();this.envelope=new Float64Array(a,e.stars_buffer(0),s*4),this.planes=new Float64Array(a,e.stars_buffer(1),24),this.visible=new Uint32Array(a,e.stars_buffer(2),s),this.source=new Float32Array(a,e.stars_buffer(3),s*32),this.upload=new Float32Array(a,e.stars_buffer(4),s*16)}wasm;resident;envelope;planes;visible;source;upload;capacity;get current(){return this.source.buffer===this.wasm.memory.buffer}select(e,a,s,o,n,i){const r=i.length;if(this.resident!==e){for(let c=0;c<r;c++){const l=c*4;this.envelope[c]=s[l],this.envelope[c+this.capacity]=s[l+1],this.envelope[c+2*this.capacity]=s[l+2],this.envelope[c+3*this.capacity]=s[l+3]}let u=0;for(const c of a)this.source.set(c.source,u),u+=c.source.length;this.resident=e}for(let u=0;u<6;u++){const c=o.planes[u];c.normal.toArray(this.planes,u*4),this.planes[u*4+3]=c.constant}const h=this.wasm.stars_select(r,Number(n));return i.set(this.visible.subarray(0,h)),h}gather(e,a,s,o,n){const i=this.wasm.stars_pack(e,a,s);o.set(this.upload.subarray(0,i),a*n)}}const Yt=ds;let ye;const ua=[16,3,4,4,1,4],da=.018,ve=512;class qo{constructor(e,a=1,s=!0){this.mesh=e,this.total=e.count,this.selectedCount=this.total;const o=e.geometry.getAttribute("aTwinkleProfile"),n=e.geometry.getAttribute("aShiftProfile"),i=e.geometry.getAttribute("aBaseAlpha");if(!e.instanceColor)throw new Error("Starfield requires native instance colors");const r=e.geometry.getAttribute("aAtmosphereProfile");this.snapshots=[e.instanceMatrix,e.instanceColor,o,n,i,...r?[r]:[]].map(m=>(m.setUsage(Aa),{attribute:m,source:new Float32Array(m.array)})),this.usesRust=!!(s&&Yt&&this.total>=ve&&this.total<=Yt.stars_capacity()&&this.snapshots.every(({attribute:m,source:y},g)=>m.itemSize===ua[g]&&y.length===this.total*ua[g])),this.envelopes=new Float64Array(this.total*4),this.selected=new Uint32Array(this.total),this.pending=new Uint32Array(this.total);const h=e.geometry.getAttribute("position"),u=e.geometry.getAttribute("aFacetHalo");let c=0,l=0,p=0;for(let m=0;m<h.count;m++){const y=Math.hypot(h.getX(m),h.getY(m),h.getZ(m)),g=u.getX(m);g<1.5?c=Math.max(c,y):g<2.5?l=Math.max(l,y*a):p=Math.max(p,y)}l=Math.max(l,c),p=Math.max(p,l);const d=this.snapshots[0].source;let f=1/0;for(let m=0;m<this.total;m++){const y=m*16,g=Math.max(Math.hypot(d[y],d[y+1],d[y+2]),Math.hypot(d[y+4],d[y+5],d[y+6]),Math.hypot(d[y+8],d[y+9],d[y+10])),v=m*4;this.envelopes[v]=d[y+12],this.envelopes[v+1]=d[y+13],this.envelopes[v+2]=d[y+14];const b=r?r.getX(m):0,x=b>1.5?p:b>.5?l:c;this.envelopes[v+3]=x*g*(1+Math.abs(o.getW(m)))+Math.sqrt(3)*Math.abs(n.getW(m))+.01,this.selected[m]=m;const w=d[y+12],M=d[y+13],S=d[y+14],k=Math.sqrt(w*w+M*M+S*S);this.total>=ve&&(this.envelopes[v+3]+=da*k),f=Math.min(f,k)}this.nearest=f,e.computeBoundingSphere()}mesh;snapshots;envelopes;selected;pending;retained=new je;nearest;projection=new mt;previous=new mt;frustum=new je;hasPrevious=!1;selectedCount;total;field=Symbol();usesRust;covered(){for(let e=0;e<6;e++){const a=this.retained.planes[e],s=this.frustum.planes[e];if(!((da-a.normal.distanceTo(s.normal))*this.nearest>Math.abs(s.constant-a.constant)))return!1}return!0}selectFallback(e){const a=this.frustum.planes;let s=0;for(let o=0;o<this.total;o++){const n=o*4,i=this.envelopes[n],r=this.envelopes[n+1],h=this.envelopes[n+2],u=this.envelopes[n+3];let c=!1;if(e)for(let l=0;l<a.length;l++){const p=a[l];if(p.normal.x*i+p.normal.y*r+p.normal.z*h+p.constant<-u){c=!0;break}}c||(this.pending[s++]=o)}return s}prepare(e){if(e.updateWorldMatrix(!0,!1),this.mesh.updateWorldMatrix(!0,!1),this.projection.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.mesh.matrixWorld),this.hasPrevious&&this.projection.equals(this.previous))return this.selectedCount;const a=this.projection.elements.every(Number.isFinite);if(a&&this.frustum.setFromProjectionMatrix(this.projection,e.coordinateSystem),a&&this.hasPrevious&&this.total>=ve&&this.covered())return this.selectedCount;this.usesRust&&Yt&&!ye?.current&&(ye=new Co(Yt));const s=this.usesRust?ye:void 0,o=s?s.select(this.field,this.snapshots,this.envelopes,this.frustum,a,this.pending):this.selectFallback(a);let n=0;const i=Math.min(o,this.selectedCount);for(;n<i&&this.pending[n]===this.selected[n];)n++;if(n!==o||o!==this.selectedCount){let r=o;if(o===this.selectedCount)for(;r>n&&this.pending[r-1]===this.selected[r-1];)r--;for(let u=0;u<this.snapshots.length;u++){const{attribute:c,source:l}=this.snapshots[u],p=c.array,d=c.itemSize;if(s)s.gather(u,n,r,p,d);else for(let f=n;f<r;f++){const m=this.pending[f]*d,y=f*d;for(let g=0;g<d;g++)p[y+g]=l[m+g]}r>n&&(c.updateRanges.length?(c.clearUpdateRanges(),c.addUpdateRange(0,o*d)):c.addUpdateRange(n*d,(r-n)*d),c.needsUpdate=!0)}const h=this.selected;this.selected=this.pending,this.pending=h,this.selectedCount=o,this.mesh.count=o}return a&&this.retained.copy(this.frustum),this.previous.copy(this.projection),this.hasPrevious=a,o}}const it=Object.freeze({tau:6.28318530718,irregularFrequency:.613,crystallineFrequency:1.731,irregularPhase:1.71,crystallinePhase:.47,primaryWeight:.55,irregularWeight:.28,crystallineWeight:.17});function wn(t,e,a){if(![t,e,a].every(Number.isFinite))return 0;const s=it,o=Math.sin(t*s.tau*a+e),n=Math.sin(t*s.tau*a*s.irregularFrequency+e*s.irregularPhase),i=Math.sin(t*s.tau*a*s.crystallineFrequency+e*s.crystallinePhase);return o*s.primaryWeight+n*s.irregularWeight+i*s.crystallineWeight}const To=`
      float sampleStarShimmer(float elapsed, float phase, float frequency) {
        float primary = sin(elapsed * ${it.tau} * frequency + phase);
        float irregular = sin(elapsed * ${it.tau} * frequency * ${it.irregularFrequency} + phase * ${it.irregularPhase});
        float crystalline = sin(elapsed * ${it.tau} * frequency * ${it.crystallineFrequency} + phase * ${it.crystallinePhase});
        return primary * ${it.primaryWeight} + irregular * ${it.irregularWeight} + crystalline * ${it.crystallineWeight};
      }
`,Bo=Object.freeze({enabled:!0,intensity:1,bloomIntensity:.055,bloomRadius:3.2,diffuseIntensity:.165,diffuseRadius:6.4,edgeSoftness:.38,irregularity:.16,chromaticVariance:.06,twinkleAmount:0,heroFrequency:.02});function ct(t,e,a,s){return Number.isFinite(t)?Math.max(a,Math.min(s,t)):e}function $a(t){return{enabled:t.enabled===!0,intensity:ct(t.intensity,0,0,1),bloomIntensity:ct(t.bloomIntensity,0,0,.12),bloomRadius:ct(t.bloomRadius,3.2,1.6,4.2),diffuseIntensity:ct(t.diffuseIntensity,0,0,.24),diffuseRadius:ct(t.diffuseRadius,6.4,1.6,8),edgeSoftness:ct(t.edgeSoftness,.38,.05,.7),irregularity:ct(t.irregularity,.16,0,.35),chromaticVariance:ct(t.chromaticVariance,.06,0,.12),twinkleAmount:ct(t.twinkleAmount,0,0,.06),heroFrequency:ct(t.heroFrequency,.02,.01,.03)}}function be(t,e){const a=Math.sin(t.x*12.9898+t.y*78.233+t.z*37.719+t.rotation*19.19+e)*43758.5453;return a-Math.floor(a)}function Oo(t,e=Bo){const a=$a(e),s=t.stars.map((r,h)=>({star:r,index:h})).sort((r,h)=>h.star.brightness-r.star.brightness||r.index-h.index),o=new Set(s.filter(({star:r})=>r.prominence==="jewel").slice(0,Math.round(t.stars.length*a.heroFrequency)).map(({index:r})=>r)),n=new Set(s.filter(({index:r})=>!o.has(r)).slice(0,Math.round(t.stars.length*.1)).map(({index:r})=>r)),i=new Set(s.filter(({index:r})=>!o.has(r)&&!n.has(r)).slice(0,Math.round(t.stars.length*(.4-a.heroFrequency))).map(({index:r})=>r));return t.stars.map((r,h)=>{const u=o.has(h)?3:n.has(h)?2:i.has(h)?1:0,c=be(r,31.71),l=u===0?0:u===1?Math.floor(c*2):u===2?1+Math.floor(c*4):Math.floor(c*6),p=Math.hypot(r.x,r.y,r.z)||1,d=.87+.13*Math.sin(r.x/p*3.7+r.z/p*2.3+t.seed%17);return{starClass:["micro","standard","accent","hero"][u],classIndex:u,strength:(.8+be(r,27.19)*.2)*d,shape:l,variation:be(r,37.11)}})}const j={fieldStars:3072,discStars:12288,maxMeshes:1,minTwinkleHz:.22,maxTwinkleHz:.72,maxTwinkleAmplitude:.46,maxPulseAmplitude:.31,minShiftHz:.18,maxShiftHz:.48,minShiftWorldUnits:2.8,maxShiftWorldUnits:9.6,minRadius:88,nearRadiusMax:206,maxRadius:404,haloRadius:1.5,haloAlphaFactor:.26,maxHaloAlpha:.23,maxAmbientScale:.96,minJewelScale:1.12,nebulaJewelScaleSpan:.64,fieldJewelScaleSpan:.62,maxJewelScale:1.92},Xa={dark:[16777215,16776692,16120831,16774892,16183551,15794169,16768490,13430527,14276095,16769479,13959131,16774328,9101311,11967231,16747208,16756600],light:[16777215,16776173,15595775,16773606,15854335,15400950,16766181,13430527,14471167,16766389,14220233,16772522,6605037,9991656,15295405,15305822]};function Wo(t,e){const a=Xa[t];return a[e%a.length]}const Eo={white:[0,0,0,0,0,0,1,2,3,4,5],pastel:[0,0,0,0,0,1,1,2,2,3,4,7,6,7,8,9,10,11],vibrant:[0,0,0,0,1,1,2,2,3,4,5,5,6,7,8,9,12,13,14,15]},fa=[0,0,0,0,0,0,0,0,1,1,1,2,2,2,3,3,4,4,5,5,6,7,8,9,10,11],Ae=[0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,4,4,4,5,5,7,8,12,13,6,7,8,9,10,11,13,15];function Ka(t,e){return Number.isFinite(t)?Math.max(0,Math.min(e,Math.floor(t))):0}function Do(t,e,a){const s=Math.hypot(t,e,a)||1;return{x:t/s,y:e/s,z:a/s}}function pa(t){return t-Math.floor(t)}function jo(t,e,a){const s=Math.PI*(3-Math.sqrt(5)),o=1-(t+.5)/Math.max(1,e)*2,n=Math.asin(Math.max(-1,Math.min(1,o))),i=t*s+a,r=Math.max(-Math.PI*.497,Math.min(Math.PI*.497,n+Math.sin(i*2+a*.7)*Math.cos(n)*.13+Math.sin(i-n*3-a)*Math.cos(n)*.055)),h=i+Math.sin(n*2.2+a)*.24+Math.sin(i*3-n+a*.4)*.075,u=Math.cos(r);return Do(Math.cos(h)*u,Math.sin(r),Math.sin(h)*u)}function Ya(t,e){const a=pa((t+1)*.7548776662466927+e/(Math.PI*2)),s=pa((t+1)*.5698402909980532+e/Math.PI);return a<.12?j.minRadius+s*(180-j.minRadius):a<.4?150+s*120:a<.74?230+s*108:310+s*(j.maxRadius-310)}function Ja(t){return t.reduce((e,a)=>(e[a.depth]+=1,e[a.motion]+=1,e[a.population]+=1,e),{near:0,far:0,still:0,swirling:0,field:0,nebula:0})}function Ho(t,e,a,s){const o=Io(t.map(d=>d.cloud)),n=[],i=new q,r=j.discStars,h=r-t.reduce((d,f)=>d+f.cloud.tracers,0),u=.13+.14*e(),c=Math.PI*(3-Math.sqrt(5));let l=0,p=0;for(let d=0;d<r;d++){const f=d>=h?t[p]:void 0,m=f?.cloud;let y,g;if(m){if(!l)i.copy(m.centre);else{const L=m.knots[Math.floor(e()*m.knots.length)];i.setFromSphericalCoords(L.radius*Math.cbrt(e()),Math.acos(2*e()-1),e()*2*Math.PI).add(L.centre)}g=i.length(),i.divideScalar(g),y=j.minRadius+316*g/(g+250)}else{const L=1-2*(d+e())/h,B=L*(1-u*(1-L*L)),I=Math.sqrt(1-B*B),P=a+d*c+(e()-.5)*.058/Math.max(.04,I);i.set(I*Math.sin(P),B,-I*Math.cos(P)).applyMatrix3(s),y=Ya(d,a+.37),g=250*(y-88)/Math.max(.01,404-y)}const v=Lo(o,i,g),b=!!m&&!l,x=m?Math.log1p(m.luminosity/3828e23*1e4/g**2)/9:0,w=Math.min(1,.38+.52*e()+x),M=b||d%11===0,S=d%773===0&&!m,k=y/j.maxRadius,z=S?j.maxJewelScale:M?(j.minJewelScale+Math.pow(e(),.9)*j.nebulaJewelScaleSpan)*(.78+.22*k)*(.96+.08*w):Math.min(j.maxAmbientScale,(.39+Math.pow(e(),1.34)*.44)*(.9+.18*w)*(.62+.38*k)),R=f?.colorFamily??(e()<.51?"white":e()<.74?"pastel":"vibrant"),T=M?Ae:Eo[R],F=T[Math.floor(T.length*e())],C=S?.98:b?Math.min(.995,.84+x*.29):M?Math.min(.96,.7+Math.pow(e(),.86)*.22+.04*w):Math.min(.9,.13+Math.pow(e(),1.18)*.61+.13*w);n.push({x:i.x*y,y:i.y*y,z:i.z*y,scale:z,colorIndex:S?0:v>.8?F<6?3:9:F,depth:y<=j.nearRadiusMax?"near":"far",motion:d%32===0?"still":"swirling",population:"nebula",prominence:M||S?"jewel":"ambient",nebulaId:f?.id,twinkleBand:d%3,rotation:e()*Math.PI*2,brightness:C/(1+.22*v)}),m&&++l===m.tracers&&(l=0,p++)}return n}function xn(t){const e=Ka(t.visibleCount,Math.min(j.fieldStars,t.placements.length)),a=X(t.seed^5370206),s=a()*Math.PI*2,o=t.skySeed??t.seed,n=oe(t.seed,o).basis.transpose(),i=t.placements.slice(0,e).map((c,l)=>{const p=jo(l,e,s+1.137),d=.76-.31*Math.abs(p.y),f=Ya(l,s+2.17),m=f<=j.nearRadiusMax?"near":"far",y=l%32===0?"still":"swirling",g=m==="near"?.24:.15,v=a(),b=c.scale*g*(.82+v*.38),x=.62+f/j.maxRadius*.38,w=.78+f/j.maxRadius*.22,M=l%211===0,S=M||l%11===3,k=M?j.maxJewelScale:S?(j.minJewelScale+Math.pow(v,.9)*j.fieldJewelScaleSpan)*w:m==="near"?Math.min(j.maxAmbientScale,Math.max(.48,b*2.32))*x:Math.min(.8,Math.max(.4,b*2.55))*x,z=a(),R=a();return{x:p.x*f,y:p.y*f,z:p.z*f,scale:k,colorIndex:M?0:S?Ae[Math.floor(z*Ae.length)]:fa[Math.floor(z*fa.length)],depth:m,motion:y,population:"field",prominence:S?"jewel":"ambient",twinkleBand:l%3,rotation:a()*Math.PI*2,brightness:M?.985:S?.74+Math.pow(R,.84)*.2:Math.min(.9,.1+Math.pow(R,1.5)*.7+d*.1)}}),r=e?Ro(t.seed,o).map((c,l)=>({id:`nebula-${l+1}`,cloud:c,colorFamily:c.ionRadius/c.radius>.07?"vibrant":c.dustRatio>.008?"pastel":"white"})):[],h=e?i.concat(Ho(r,a,s,n)):i,{skyRotation:u}=t;if(u){const c=new q;for(const l of h)c.copy(l).applyMatrix3(u),l.x=c.x,l.y=c.y,l.z=c.z;for(const{cloud:l}of r){l.centre.applyMatrix3(u);for(const p of l.knots)p.centre.applyMatrix3(u)}}return{seed:t.seed,skyRotation:u,theme:t.theme,appearance:"direct sky",stars:h,nebulae:r,counts:Ja(h)}}function Mn(t,e){return t==="stars"||t==="subsurface"?1:e==="dawn"?.42:e==="dusk"?.5:1}function kn(t,e){if(e.viewLayer==="stars")return t;const a={night:.08,dusk:.5,dawn:.56,day:.93}[e.time],s={stars:0,sky:.01,air:.03,surface:.02,subsurface:.82}[e.viewLayer],o={clear:0,scattered:.035,broken:.13,overcast:.31}[e.clouds],n=e.precipitation==="none"?0:.16,i=Math.max(0,8-e.visibility)*.018,r=e.viewLayer==="subsurface"?Math.max(0,e.seaState-2)*.018:0,h=a+s+o+n+i+r,u=Math.min(.997,e.viewLayer==="subsurface"?Math.max(h,e.subsurfaceOptics?.starThreshold??1):h),c=e.viewLayer==="subsurface"?1:e.time==="dawn"?.86:e.time==="dusk"?.84:1,l=Math.min(u,c),p=Ka(e.maximumVisible,t.stars.length),d=e.precipitation==="none"&&e.clouds!=="overcast"&&e.time!=="day";let f;if(e.viewLayer==="subsurface"&&e.subsurfaceOptics?.activeBodyVisible&&e.subsurfaceOptics.nebulaTransmission){let w=l;for(const M of t.stars)M.nebulaId&&M.y>0&&M.brightness>=w&&(f=M.nebulaId,w=M.brightness)}const m=e.viewLayer==="subsurface"?t.nebulae.filter(w=>w.id===f):d?t.nebulae:[],y=t.stars.filter(w=>w.y>0),v=(e.viewLayer==="subsurface"&&(!e.subsurfaceOptics?.surfaceApertureOpen||!e.subsurfaceOptics.activeBodyVisible)?[]:y.filter(w=>w.population==="field"||(e.viewLayer==="subsurface"?!!f&&w.nebulaId===f:d))).filter(w=>w.brightness>=l).sort((w,M)=>M.brightness-w.brightness).slice(0,p).flatMap(w=>{if(e.viewLayer!=="subsurface")return[w];const M=Qa(w);if(!M)return[];const S=Math.hypot(w.x,w.y,w.z);return[{...w,x:M.x*S,y:M.y*S,z:M.z*S,scale:w.scale*(.72+(e.subsurfaceOptics?.transmittance??0)*.28),brightness:w.brightness*(.42+(e.subsurfaceOptics?.transmittance??0)*.58)}]}),b=new Set(v.flatMap(w=>w.nebulaId?[w.nebulaId]:[])),x=m.filter(w=>b.has(w.id));return{...t,appearance:e.viewLayer==="subsurface"?"direct through the water surface":"direct sky",stars:v,nebulae:x,counts:Ja(v)}}function ft(t,e){const a=Math.sin(t.x*12.9898+t.y*78.233+t.z*37.719+t.rotation*19.19+e)*43758.5453;return a-Math.floor(a)}const Za=.34;function _o(t){const e=new He(.82,0),a=new He(j.haloRadius,0),s=e.getAttribute("position"),o=a.getAttribute("position"),n=new Float32Array((s.count+o.count)*3);n.set(s.array),n.set(o.array,s.count*3);const i=new Float32Array(s.count+o.count);i.fill(1,s.count);const r=new ba;if(r.name="paired-octahedral-star-core-and-halo",r.setAttribute("position",new Wt(n,3)),r.setAttribute("aFacetHalo",new Wt(i,1)),r.computeVertexNormals(),e.dispose(),a.dispose(),t){const h=r.getAttribute("normal"),u=new Float32Array(n.length+36);u.set(n);const c=new Float32Array(u.length);c.set(h.array);const l=new Float32Array(i.length+12);l.set(i);const p=[-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0];for(let d=0;d<2;d++){const f=d===0?t.bloomRadius:t.diffuseRadius;for(let m=0;m<p.length;m++)u[n.length+d*18+m]=p[m]*f;for(let m=0;m<6;m++)c[n.length+d*18+m*3+2]=1;l.fill(d+2,i.length+d*6,i.length+(d+1)*6)}r.setAttribute("position",new Wt(u,3)),r.setAttribute("normal",new Wt(c,3)),r.setAttribute("aFacetHalo",new Wt(l,1))}return r}function Vo(t){return new ae({uniforms:cs.merge([ls.fog,{uTime:{value:0},uFacetSampling:{value:1}},...t?[{uAtmosphere:{value:new lt(t.intensity,t.bloomIntensity,t.bloomRadius,t.edgeSoftness)},uDiffuseAtmosphere:{value:new Pe(t.diffuseIntensity,t.diffuseRadius)},uAtmosphereDetail:{value:new q(t.irregularity,t.chromaticVariance,t.twinkleAmount)}}]:[]]),vertexShader:`
      attribute vec4 aTwinkleProfile;
      attribute vec4 aShiftProfile;
      attribute float aBaseAlpha;
      attribute float aFacetHalo;
      varying vec3 vPointColor;
      varying vec3 vViewNormal;
      varying vec2 vFacetOffset;
      varying float vAlpha;
      varying float vFacetHalo;
      uniform float uTime;
      ${t?`
      attribute vec4 aAtmosphereProfile;
      varying vec4 vAtmosphereProfile;
      varying vec2 vAtmosphereUv;
      uniform vec4 uAtmosphere;
      uniform vec2 uDiffuseAtmosphere;
      uniform vec3 uAtmosphereDetail;
      `:""}
      #include <fog_pars_vertex>
      ${To}

      float wanderHash(float value) {
        float hashed = fract(value * 0.1031);
        hashed *= hashed + 33.33;
        hashed *= hashed + hashed;
        return fract(hashed);
      }

      vec3 wanderTarget(float cell, float seed) {
        return vec3(
          wanderHash(cell + seed * 1.37 + 0.17),
          wanderHash(cell + seed * 2.11 + 7.31),
          wanderHash(cell + seed * 3.17 + 17.73)
        ) * 2.0 - 1.0;
      }

      vec3 sampledWander(float clock, float seed) {
        float cell = floor(clock);
        float unit = fract(clock);
        float eased = unit * unit * (3.0 - 2.0 * unit);
        return mix(wanderTarget(cell, seed), wanderTarget(cell + 1.0, seed), eased);
      }

      void main() {
        float phase = aTwinkleProfile.x;
        float frequency = aTwinkleProfile.y;
        float shimmer = sampleStarShimmer(uTime, phase, frequency);
        float pulse = 1.0 + shimmer * aTwinkleProfile.w;
        vec4 instancePosition = instanceMatrix * vec4(position * pulse, 1.0);
        // Independently hashed targets create a bounded, non-periodic pocket
        // wander. Subtracting the time-zero sample preserves the exact rest
        // pose without an orbit, directional stream, trail, string, or curl.
        float clockOrigin = aShiftProfile.x * 2.705;
        vec3 shift = (
          sampledWander(clockOrigin + uTime * aShiftProfile.z, aShiftProfile.y)
            - sampledWander(clockOrigin, aShiftProfile.y)
        ) * (aShiftProfile.w * 0.5);
        instancePosition.xyz += shift;
        vec4 mvPosition = modelViewMatrix * instancePosition;
        ${t?`
        vAtmosphereProfile = aAtmosphereProfile;
        vAtmosphereUv = position.xy / (aFacetHalo > 2.5 ? uDiffuseAtmosphere.y : uAtmosphere.z);
        if (aFacetHalo > 1.5) {
          // The very same pulse and wander locate each decoration. Added
          // surfaces have no independent position, orbital path or clock.
          vec4 center = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          center.xyz += shift;
          mvPosition = modelViewMatrix * center;
          float radiusFactor = aFacetHalo < 2.5 ? ${Za} : 1.0;
          // Collapse unused quads before rasterization: micro stars receive
          // neither layer, and standard stars receive only the small fringe.
          bool adornmentVisible = aAtmosphereProfile.x > 0.5
            && (aFacetHalo < 2.5 || aAtmosphereProfile.x > 1.5);
          if (adornmentVisible) {
            mvPosition.xy += position.xy * length(instanceMatrix[0].xyz) * pulse * radiusFactor;
          }
        }
        `:""}
        gl_Position = projectionMatrix * mvPosition;
        // The shells supply parallax, never foreground depth. The chart
        // has no fog but still needs the planet, Sun and Moon to occlude
        // every facet and both glow layers, including at the limb.
        gl_Position.z = gl_Position.w * .999999;
        // Project the existing jewel's local offset into the view plane. The
        // falloff follows the native core, including its scale and orientation.
        vFacetOffset = (mat3(modelViewMatrix) * mat3(instanceMatrix) * position).xy
          / max(length(instanceMatrix[0].xyz), 0.0001);
        vPointColor = instanceColor;
        vViewNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vAlpha = aBaseAlpha * (1.0 + shimmer * aTwinkleProfile.z);
        vFacetHalo = aFacetHalo;
        #include <fog_vertex>
        #ifdef USE_FOG
          // The star shell follows the camera. Only the path through the
          // marine layer below the cloud deck contains haze. At the horizon
          // the original full sightline still applies. Use the centre for
          // all facets and both glow layers of this instance.
          vec3 ray = instanceMatrix[3].xyz + shift;
          float altitude = ray.y * inversesqrt(max(dot(ray, ray), 0.0001));
          vFogDepth = min(vFogDepth, 8.0 / max(altitude, 0.001));
        #endif
      }
    `,fragmentShader:`
      uniform float uFacetSampling;
      varying vec3 vPointColor;
      varying vec3 vViewNormal;
      varying vec2 vFacetOffset;
      varying float vAlpha;
      varying float vFacetHalo;
      ${t?`
      varying vec4 vAtmosphereProfile;
      varying vec2 vAtmosphereUv;
      uniform vec4 uAtmosphere;
      uniform vec2 uDiffuseAtmosphere;
      uniform vec3 uAtmosphereDetail;
      uniform float uTime;
      `:""}
      #include <fog_pars_fragment>

      void main() {
        // Derivatives must execute before divergent flow. Only the two
        // octahedra need the rim, pearl and facet lighting that follow.
        float footprint = max(fwidth(vFacetOffset.x), fwidth(vFacetOffset.y)) * uFacetSampling;
        ${t?"if (vFacetHalo <= 1.5)":""} {
          float facetLight = 0.42 + abs(vViewNormal.z) * 0.58;
          // The second octahedral skin is a visible native-colour crystalline
          // flash, not a soft sprite or white bloom. It shares the core's depth,
          // instance, and slow twinkle, so the complete canopy remains one draw.
          float shell = step(0.5, vFacetHalo);
          float layerLight = mix(facetLight, 0.54 + abs(vViewNormal.z) * 0.32, shell);
          float layerAlpha = mix(
            clamp(vAlpha, 0.0, 1.0),
            clamp(vAlpha * ${j.haloAlphaFactor.toFixed(2)}, 0.0, ${j.maxHaloAlpha.toFixed(2)}),
            shell
          );
          // Keep subpixel glints luminous. A resolved jewel has a hot center
          // and a feathered rim, so the outer facets dissolve into the painting.
          float resolved = 1.0 - smoothstep(0.14, 0.42, footprint);
          float radius2 = dot(vFacetOffset, vFacetOffset);
          float rim = smoothstep(mix(0.065, 0.12, shell), mix(0.67, 1.48, shell), radius2);
          layerAlpha *= 1.0 - resolved * rim * mix(0.82, 0.94, shell);
          float pearl = smoothstep(0.55, 0.87, min(vPointColor.r, min(vPointColor.g, vPointColor.b)));
          layerLight *= 1.0 + (0.1 * resolved + 0.20 * pearl) * (1.0 - rim * resolved) * (1.0 - shell);
          gl_FragColor = vec4(vPointColor * layerLight, layerAlpha);
        }
        ${t?`
        else {
          // Unused quads already collapse to one point in the vertex
          // stage. Keep early depth testing available for all layers.
          float starClass = vAtmosphereProfile.x;
          bool outer = vFacetHalo > 2.5;
          float variation = vAtmosphereProfile.w;
          float angle = variation * 6.28318530718;
          mat2 turn = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
          vec2 p = turn * vAtmosphereUv;
          p *= vec2(1.0 + (variation - 0.5) * uAtmosphereDetail.x, 1.0 - (variation - 0.5) * uAtmosphereDetail.x);
          float radial = length(p);
          float decorativeMask;
          if (outer) {
            decorativeMask = exp(-radial * radial * 5.8) * (1.0 - smoothstep(0.76, 0.98, radial));
          } else {
            float shape = vAtmosphereProfile.z;
            float edge = radial;
            if (shape > 0.5 && shape < 1.5) edge = (abs(p.x) + abs(p.y)) * 0.8;
            else if (shape < 2.5 && shape > 1.5) edge = (abs(p.x + p.y * uAtmosphereDetail.x) + abs(p.y)) * 0.8;
            else if (shape < 3.5 && shape > 2.5) edge = pow(pow(abs(p.x), 0.72) + pow(abs(p.y), 0.72), 1.0 / 0.72) * 0.65;
            else if (shape < 4.5 && shape > 3.5) edge = pow(pow(abs(p.x), 4.0) + pow(abs(p.y), 4.0), 0.25);
            else if (shape > 4.5) edge = length(p + vec2(p.y * p.y * uAtmosphereDetail.x, 0.0));
            decorativeMask = (1.0 - smoothstep(0.25, 0.5 + uAtmosphere.w * 0.5, edge)) * 0.48;
          }
          float classGain = starClass > 2.5 ? 1.0 : starClass > 1.5 ? 0.52 : 0.12;
          float drift = ${t.twinkleAmount>0?"1.0 + sin(uTime * 0.11 + variation * 6.28318530718) * uAtmosphereDetail.z":"1.0"};
          float decorativeIntensity = outer ? uDiffuseAtmosphere.x : uAtmosphere.y;
          float decorativeAlpha = uAtmosphere.x * decorativeIntensity * vAtmosphereProfile.y * classGain * vAlpha * drift;
          decorativeAlpha *= decorativeMask;
          float luminance = dot(vPointColor, vec3(0.2126, 0.7152, 0.0722));
          vec3 glowColor = mix(vPointColor, vec3(luminance), uAtmosphereDetail.y);
          gl_FragColor = vec4(glowColor, decorativeAlpha);
        }
        `:""}
        #ifdef USE_FOG
          // The canopy already supplies the fog colour. Apply Three's
          // extinction once to additive light, retaining its native hue.
          vec3 emission = gl_FragColor.rgb;
          #include <fog_fragment>
          gl_FragColor.rgb = emission;
          gl_FragColor.a *= 1.0 - fogFactor;
        #endif
      }
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,fog:!0,blending:rs,toneMapped:!1})}function Uo(t,e,a,s){if(t.stars.length===0)return[];const o=_o(s),n=new Float32Array(t.stars.length*4),i=new Float32Array(t.stars.length*4),r=new Float32Array(t.stars.length);if(o.setAttribute("aTwinkleProfile",new Lt(n,4)),o.setAttribute("aShiftProfile",new Lt(i,4)),o.setAttribute("aBaseAlpha",new Lt(r,1)),s){const g=Oo(t,s),v=new Float32Array(t.stars.length*4);g.forEach((b,x)=>v.set([b.classIndex,b.strength,b.shape,b.variation],x*4)),o.setAttribute("aAtmosphereProfile",new Lt(v,4))}const h=Vo(s),u=new is(o,h,t.stars.length);u.name="distant-faceted-star-points",u.frustumCulled=!1;const c=new mt,l=new ya,p=new va,d=new q,f=new q,m=new E,y=Xa[t.theme];return t.stars.forEach((g,v)=>{const b=v*4,x=ft(g,.17);n[b]=g.rotation+ft(g,2.31)*Math.PI*2,n[b+1]=j.minTwinkleHz+x*(j.maxTwinkleHz-j.minTwinkleHz),n[b+2]=.18+ft(g,4.91)*(j.maxTwinkleAmplitude-.18),n[b+3]=.1+ft(g,7.73)*(j.maxPulseAmplitude-.1),i[b]=ft(g,9.17)*Math.PI*2,i[b+1]=ft(g,10.37)*Math.PI*2,i[b+2]=j.minShiftHz+ft(g,11.21)*(j.maxShiftHz-j.minShiftHz),i[b+3]=g.motion==="swirling"?j.minShiftWorldUnits+ft(g,12.43)*(j.maxShiftWorldUnits-j.minShiftWorldUnits):0;const w=g.prominence==="jewel"?.1:.32*g.brightness*(1-g.brightness);r[v]=a*Math.min(.98,w+(g.population==="nebula"?.39+g.brightness*.57:.34+g.brightness*.58)),f.set(g.x,g.y,g.z),p.set(g.rotation,g.rotation*.61,g.rotation*1.37),l.setFromEuler(p),d.set(g.scale,g.scale*.94,g.scale*.86),c.compose(f,l,d),u.setMatrixAt(v,c),u.setColorAt(v,m.setHex(y[g.colorIndex%y.length]))}),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.renderOrder=-20,e.add(u),[{mesh:u,material:h,culling:new qo(u,Za)}]}function Sn(t,e,a,s=1){const o=new ns;o.name="procedural-starfield",t.add(o);const n=a?$a(a):void 0,i=n?.enabled&&n.intensity>0&&e.appearance==="direct sky"?n:void 0,r=Uo(e,o,s,i),h=e.nebulae;return{root:o,plan:e,starBatches:r,nebulae:h}}function An(t,e,a,s){if(!t)return;const o=a?0:Math.max(0,e);s&&t.root.position.copy(s),t.starBatches.forEach(n=>{n.material.uniforms.uTime.value=o})}function zn(t,e,a){if(!t)return;const s=Math.min(1.8,a||1);for(const o of t.starBatches)o.material.uniforms.uFacetSampling.value=e/s}function Pn(t,e){if(t)for(const a of t.starBatches)a.culling.prepare(e)}function Fn(t){const e=t.appearance==="direct through the water surface"?" These are direct refracted sightlines through the water surface, not reflections.":"";return`${t.stars.length} brightness-qualified, artistically enlarged faceted lights spanning radically layered near and far depth, forming one continuous sky-covering white-dominant crystalline canopy with restrained pale cyan, lavender, rose, peach, mint, gold, and jewel-color accents. Abundant irregular glints and occasional larger white jewel facets each carry a visible native-color angular halo; ${t.counts.nebula} disc lights include associations in ${t.nebulae.length} molecular clouds. Dust, stellar heating and ionized hydrogen shape each region. Exuberant independent non-flashing scintillation, strong size breathing, and emphatic bounded non-orbital positional wandering honor reduced-motion preferences without loops, trails, lines, or curls, while scene depth and atmospheric fog keep the canopy behind clouds, waves, vessels, and aircraft.${e}`}const Rn=new URL(""+new URL("sky-fallback-C7wrIhv8.png",import.meta.url).href,import.meta.url).href;function In(t,e){return t==="stars"?1:e?.32:.68}function Ln(t,e,a,s,o="clear"){if(e==="stars")return 1;if(!a||e==="subsurface"||t==="day")return 0;const n=t==="night"?1:t==="dusk"?.13:.08,i=1-st.smoothstep(s,.009,.034),r={clear:1,cumulus:.66,altocumulus:.66,stratocumulus:.22,stratus:0,nimbostratus:0,cumulonimbus:0}[o];return n*i*r}const Cn={wash:"Watercolor",depth:"Deep light",veils:"High clouds"},qn={tide:"Peacock tide",ember:"Ember sails",iris:"Iris bloom",reef:"Coral reef",orchid:"Orchid dusk",monsoon:"Monsoon",citron:"Citron sun",lagoon:"Blue lagoon"},ma=new URL(""+new URL("sky-light-DKkEAgfk.png",import.meta.url).href,import.meta.url).href,Go=new URL(""+new URL("firmament-teyRUVH1.png",import.meta.url).href,import.meta.url).href,No={tide:[1129117,1699779,9589245,0,40163,16738453,16767877],ember:[3676519,15745147,16752174,.335,12860984,5466095,16771988],iris:[1190835,12823807,4752636,-.312,6506205,16417988,7995375],reef:[1382248,16737368,51899,.163,11674508,16764746,16758676],orchid:[3216504,16402863,7489279,-.183,10039764,3261933,16757107],monsoon:[1188435,5206760,5428408,.455,1591955,11243251,14614165],citron:[1586003,16758318,9102940,-.427,1673578,15687245,16774316],lagoon:[597346,3969535,57277,.071,1135052,11359211,16750996]};function Tn(t,e){return e==="dawn"?"reef":e==="dusk"?"ember":t==="ocean"?"iris":"tide"}function $o(t,e,a,s){const o=a/Math.PI,n=(i,r,h,u,c)=>{const l=o*Math.asin(r/i.length()),p=Math.max(1.12,l),d=(l/p)**2,f=(.5+Math.atan2(i.x,-i.z)/(2*Math.PI))*e-.5,m=(.5+Math.atan2(i.y,Math.hypot(i.x,i.z))/Math.PI)*a-.5,y=Math.cos((m+.5-a/2)/o),g=Math.min(e*.5,p/Math.max(.001,y));for(let v=Math.ceil(m-p);v<=m+p;v++){const b=v<0||v>=a,x=v<0?-1-v:v>=a?2*a-v-1:v;for(let w=Math.ceil(f-g);w<f+g;w++){const M=(((w-f)*y)**2+(v-m)**2)/(p*p);if(M>=1)continue;const S=(1-M)**2*d,k=(x*e+(w+(b?e/2:0)&e-1))*4,z=1/(1+c*S),R=S*255*Math.sqrt(z);t[k]=Math.min(255,Math.round(t[k]*z+R*(h+u))),t[k+1]=Math.min(255,Math.round(t[k+1]*z+R*h)),t[k+2]=Math.min(255,Math.round(t[k+2]*z+R*u)),t[k+3]=Math.round(t[k+3]*z)}}};for(const{cloud:i}of s){const r=i.luminosity/3828e23;for(const c of i.knots){const l=c.mass*i.opacity/(Math.PI*c.radius**2),p=r/(c.radius**2+c.centre.distanceToSquared(i.centre)),d=.72*(1-Math.exp(-l))*p/(p+22);n(c.centre,c.radius,0,d,l)}const h=i.gas/(4*Math.PI/3*i.radius**3),u=h*h*i.ionRadius;n(i.centre,i.ionRadius,1.65*u/(u+13),0,0)}}function Xo(t,e=!1,a=!1,s){const i=e?4:1,r=new Uint8Array(256*128*i);for(const{x:u,y:c,z:l,brightness:p,population:d,colorIndex:f}of t){if(d!=="nebula"||p<=0)continue;const m=Math.hypot(u,l);if(m===0&&c===0)continue;const y=(.5+Math.atan2(u,-l)/(2*Math.PI))*256-.5,g=(.5+Math.atan2(c,m)/Math.PI)*128-.5,v=Math.floor(y),b=Math.floor(g),x=e?Wo(a?"light":"dark",f):0,w=x>>16,M=x>>8&255,S=x&255,k=Math.min(1,Math.max(0,w-S)/48),z=Math.min(1,Math.max(0,Math.max(M,S)-w)/48),R=Math.min(1,Math.max(0,Math.min(w,S)-M)/38),T=p*173/Math.max(.32,m/Math.hypot(m,c));for(let F=0;F<2;F++)for(let C=0;C<2;C++){const L=i*(st.clamp(b+F,0,127)*256+(v+C&255)),B=(1-Math.abs(v+C-y))*(1-Math.abs(b+F-g))*T;r[L]=Math.min(255,r[L]+Math.round(B)),e&&(r[L+1]=Math.min(255,r[L+1]+Math.round(B*k)),r[L+2]=Math.min(255,r[L+2]+Math.round(B*z)),r[L+3]=Math.min(255,r[L+3]+Math.round(B*R)))}}e&&s&&$o(r,256,128,s);const h=new Re(r,256,128,e?Ie:hs);return h.wrapS=se,h.magFilter=Le,h.minFilter=us,h.generateMipmaps=!0,h.needsUpdate=!0,h}const Ko=`
  varying vec3 celestialRay, chartRay;
  uniform sampler2D skyBrush, skyLight, skyDensity;
  uniform vec2 skyWind;
  uniform vec3 skyInk, skyWash, skyFoil, skyGlaze, skyAccent, skyGold;
  uniform float skyShift, nightPaintStrength, nightPaintExposure, skyApplied, skyTransmission;
`,Yo=`
  // A wet edge catches pigment as water leaves the wash. The transitions
  // sit inside one another, so a gap in one reveals several thinner colours.
  vec3 glaze(vec3 base, vec3 pigment, float field, float load) {
    float fill=smoothstep(-.31,.32,field);
    float pool=1.-smoothstep(.0,.09,abs(field+.038));
    vec3 stained=mix(base,pigment,load*(.86*fill+.14*smoothstep(-.084,.012,field)));
    return stained*(1.-.104*pool*load);
  }
  vec3 atmosphere(vec2 p, vec3 look,float irradiance) {
    float cap=1.-smoothstep(.65,.999,abs(look.y));
    float chart=step(.99,nightPaintExposure);
    float polar=1.-step(.5,nightPaintExposure);
    if(cap<=0.) return (skyInk*.57+skyGlaze*.20)*(1.-.24*polar);
    float speed=length(skyWind);
    vec2 flow=skyWind/max(speed,.00001);
    mat2 basis=mat2(flow.x,-flow.y,flow.y,flow.x);
    vec2 eye=basis*cameraPosition.xz;
    vec2 bearing=basis*look.xz;
    float a=6.28318531*(p.x+skyShift);
    float h=look.y-(1.-chart)*.32;
    // The ridges retain their longitude. Swells at different scales
    // open and close the spaces between them without sliding the paper.
    float lift=.55*sin(2.*a+.048*skySwell.w)+.43*cos(3.*a-.058*skySwell.x);
    vec2 offset=vec2(p.x+skyShift,.5+.32*h);
    vec2 high=offset+vec2(-.0008*skySwell.x,.038*lift)+.007*bearing+.00018*eye/skyRelief.y;
    vec2 mid=offset+vec2(.342-.0012*skySwell.y,.18*h+.023*skyRelief.z*sin(4.*a+.115*skySwell.y))+.022*bearing+.00044*eye;
    vec2 low=offset+vec2(.713+.0015*skySwell.w,.31*h+.036*skyRelief.y*cos(4.*a-.084*skySwell.z))+.046*bearing+.00091*eye*skyRelief.y;
    float farWash=textureLod(skyLight,high,.68).r;
    float middle=textureLod(skyLight,mid,1.06).r;
    float closeWash=textureLod(skyLight,low,1.39).r;
    vec3 tip=textureLod(skyBrush,high+vec2(.018,.016),1.2).rgb;
    vec3 fine=textureLod(skyBrush,mid,1.04).rgb;
    float gleam=irradiance;
    float shaft=.5+.5*cos(3.*a-.082*skySwell.y+farWash*.56);
    float coast=h+.28*(farWash-.5)+.19*(middle-.5)+.093*skyRelief.z*lift;
    float shore=h+.21*(middle-.5)+.21*(closeWash-.5)-.12*skyRelief.y*lift;
    // Mix in reflected colour space. Translucent washes share their
    // neighbours' colours between the wet edges. Preserve the paper white.
    vec3 base=mix(sqrt(skyInk),sqrt(skyGlaze),.31+.27*tip.g);
    vec3 paper=mix(base,vec3(.82,.81,1.),.14+.14*farWash);
    vec3 colour=glaze(paper,sqrt(skyFoil),.23-coast+.20*tip.b,.78);
    colour=glaze(colour,sqrt(skyWash),.18-abs(coast-.09)*1.59+.39*(fine.g-.36)+.21*(shaft-.4),.78);
    colour=glaze(colour,sqrt(skyAccent),-.02-shore+.26*(fine.b-.28),.92);
    colour=glaze(colour,sqrt(skyGold),-.23-shore+.11*shaft+.12*(middle-.5),.82);
    float lateLight=smoothstep(-.23,.26,.17-abs(.12+coast)+.31*(middle-.5));
    colour=mix(colour,vec3(1.,.96,.97),.26*lateLight+.10*gleam+.07*tip.r);
    // Water settles into the paper fibres. Short strokes set the scale of
    // this final wash while its movement follows the distant pigment.
    vec2 grain=vec2(2.*high.x+.12,.5+1.85*(high.y-.5));
    // The dry brush catches just the tips of the distant ridges.
    vec2 fibres=grain+vec2(.14*h+.009*lift,.08*(tip.r-tip.g));
    float grainLoad=textureLod(skyLight,fibres,.35).r;
    vec2 tail=vec2(3.*low.x-.0013*skySwell.y,.5+2.33*(low.y-.5)+.12*(middle-farWash));
    vec3 bloom=textureLod(skyBrush,tail,1.18).rgb;
    float edge=1.-smoothstep(.015,.16,abs(fine.g+.36*bloom.g-.56));
    float wet=.52*bloom.r+.27*tip.g+.21*grainLoad;
    vec3 thin=mix(sqrt(skyWash),sqrt(skyGold),smoothstep(.35,.69,wet));
    colour=mix(colour,thin,edge*(.07+.18*smoothstep(.28,.61,wet)));
    colour+=.076*(bloom-bloom.gbr);
    float pooling=1.-smoothstep(.008,.074,abs(middle+.17*grainLoad-.46));
    colour=mix(colour,sqrt(skyGlaze),.105*pooling);
    float stain=.902+.15*farWash+.085*(fine.r-.48)+.11*(closeWash-.5)+.148*(grainLoad-.5)+.087*(bloom.r-.5);
    colour*=stain;
    return mix(skyInk*.57+skyGlaze*.20,colour*colour,cap)*(1.-.24*polar);
  }

`;function Bn(t,e,a,s,o,n,i,r,h,u,c="wash",l=!1,p,d=!1,f=0,m,y=.004,g=f,v=!1,b,x){const w=fo();t.userData.skyClock=w;const M=s===1,S=M||v,k=l&&!M&&h!=="night";if(typeof document>"u"||!k&&!e&&!d)return;const[z,R,T,F,C,L,B]=No[i],I=K(f,i,h,c),P=X(I),A=new q(P(),P(),P()),W={value:null},D={value:null},O=na.map(()=>({value:null})),_=d?null:Xo(r,!0,a,b?.nebulae);_&&t.addEventListener("dispose",()=>_.dispose());const U={value:0},G=new lt(+(h==="dawn"),+(h==="day"),+(h==="dusk"),+(h==="night")),Q=p?.clone().normalize()??new q(-.58,.74,.34).normalize(),tt={wash:.95,depth:.58,veils:1.19}[c],V=no(a?"light":"dark",h,y,M),H=At(g,f),Y=oe(g,f,b?.skyRotation),Z=new Zt;if(x){const J=new mt,at=Y.basis.clone(),N=Y.satellite.clone();w.sampleGalaxy=Nt=>{Z.setFromMatrix4(J.makeRotationAxis(x.axis,-Nt*x.rate)),Y.basis.multiplyMatrices(at,Z),Y.satellite.multiplyMatrices(N,Z),x.sunAt(Q,Nt)},w.sampleGalaxy(0)}const{depth:vt,separation:ht,thickness:Tt}=H,bt=(J,at,N)=>new E(J).offsetHSL(H.hueShift,0,0).lerp(new E(at),.11).multiplyScalar(N),ne=.69+.6*vt,zt=X(K(H.seed,"satellite")),{scale:Ut,ratio:wt,arms:Pt,bar:Gt,family:Bt}=H.companion,Ot={skyRelief:{value:new lt(1/Tt,ht,ne,.67+.77*zt())},orbitShape:{value:new lt(1/Ut,1/(Ut*wt),H.winding,Pt)},companionProfile:{value:new q(Bt,Gt,1/Math.sqrt(wt))},gasBlue:{value:bt(H.blue,T,1.11)},gasCool:{value:bt(H.cool,R,1.17)},gasWarm:{value:bt(H.warm,L,1.21)},gasCore:{value:bt(H.core,B,1.08)},deepInk:{value:new E(H.ink).offsetHSL(H.hueShift,0,0).multiplyScalar(.98)},chartFromHorizon:{value:Z},galacticBasis:{value:Y.basis},companionBasis:{value:Y.satellite},discPhase:{value:Y.phase},skyKey:{value:V.key},skyFill:{value:V.fill},skyWind:{value:new Pe(u.driftX,u.driftZ)},skyClock:w,skySwell:{value:w.swell},skyBrush:W,skySeed:{value:A},skySun:{value:Q},hour:{value:G},skyInk:{value:new E(z).lerp(new E(H.ink),.33)},skyWash:{value:new E(R)},skyFoil:{value:new E(T)},skyGlaze:{value:new E(C)},skyAccent:{value:new E(L)},skyGold:{value:new E(B)},nightPaintExposure:{value:s},nightPaintStrength:{value:d?.62:M?1:k?h==="day"?.38:.45:e*(a?.79:.94)}};if(!d){const J=ro(t),at=M||h==="night"?Da(o,H,t):null;t.onBeforeCompile=N=>{J&&(N.uniforms.vistaProbe={value:J}),Object.assign(N.uniforms,Ot,{discColumns:{value:at?.columns??null},discHeight:{value:at?.profile.scaleHeight??1},skyTransmission:{value:M?V.transmission:0},skyShift:{value:F+A.x},skyLight:D,skyApplied:U,skyDensity:{value:_}}),N.vertexShader=`uniform mat3 chartFromHorizon; varying vec3 celestialRay, chartRay;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 celestialRay = position; chartRay = chartFromHorizon*position;`);const Nt={wash:Yo,depth:Mo,veils:ko}[c];N.fragmentShader=Ko+po+ao+Nt+(J?io:"")+N.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float inverseLength=inversesqrt(dot(celestialRay,celestialRay));
        vec3 look=celestialRay*inverseLength;
        float footprint=max(length(dFdx(look)),length(dFdy(look)));
        float level=clamp(log2(max(1.,950.*footprint)),0.,2.65);
        // Atmospheric paint contributes nothing below the start of its
        // altitude smoothstep. The chart still paints the full sphere.
        if(skyApplied>.5 && (nightPaintExposure>.99 || look.y>.002)) {
          float lon=atan(look.x,-look.z);
          float lat=asin(clamp(look.y,-1.,1.));
          vec2 starUV=vec2(.5+lon*.159154943,.5+lat*.318309886);
          vec2 angular=starUV+current(look);
          // The atmosphere and the local radiance probe are horizon-fixed.
          // Only incident starlight follows the sidereal rotation.
          vec3 sidereal=chartRay*inverseLength;
          vec2 chartUV=vec2(.5+atan(sidereal.x,-sidereal.z)*.159154943,
                            .5+asin(clamp(sidereal.y,-1.,1.))*.318309886);
          vec4 flux=textureLod(skyDensity,chartUV,2.27);
          vec3 sky=paintedLight(flux,angular,look,atmosphere(angular,look,flux.r),level);
          sky=deepSky(sky,look,flux,level);
          ${J?`
          // Low-frequency radiance is the same light reflected by water
          // and enamel. Keep detail and time-varying pigment independent.
          vec3 radiance=textureLod(vistaProbe,starUV,0.).rgb;
          float peak=max(radiance.r,max(radiance.g,radiance.b));
          vec3 lightField=radiance/(1.+.77*peak);
          sky+=lightField*(.085+.15*hour.w+.055*flux.r);
          `:""}
          float altitude=nightPaintExposure>.99?1.:smoothstep(.002,.158,look.y);
          float load=nightPaintStrength*altitude*(1.-skyTransmission);
          diffuseColor.rgb=mix(diffuseColor.rgb,lightPigment(sky)*nightPaintExposure,load);
        }
      `),S&&(N.fragmentShader=N.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);"))},t.customProgramCacheKey=()=>"sky-"+c+(S?"-display":"")+(J?"-vista":"")}const xt=m&&xo(m,t,I,h,d,{...Ot,skyDensity:{value:_},fromDeck:{value:+d},pigmentWeight:{value:tt},cloudMap:O[0],cirrusMap:O[1]},S,H);xt&&(xt.visible=!1);const Ee=()=>{if(!W.value||!d&&!D.value)return;const J=O.every(N=>N.value),at=J?2:d?0:1;U.value!==at&&(U.value=at,xt&&(xt.visible=J),n?.())};for(const[J,at]of[[Go,W],[ma,D]])d&&J===ma||o.bind(J,t,N=>{N.wrapS=se},N=>{at.value=N,Ee()});na.forEach((J,at)=>{o.bind(J,t,()=>{},N=>{O[at].value=N,Ee()})})}function On(t,e){const s=(1.25-(t%360+360)%360/360)%1;return`translate(${-50*(s<.5?s+1:s)}%, ${-50+e/1.8}%)`}const Wn=[{id:"starboard",name:"Turning to starboard",pattern:"1 short"},{id:"port",name:"Turning to port",pattern:"2 short"},{id:"astern",name:"Astern propulsion",pattern:"3 short"},{id:"doubt",name:"Doubt or danger",pattern:"5 short, rapid"},{id:"making-way",name:"Making way in fog",pattern:"1 prolonged"},{id:"stopped",name:"Underway, stopped in fog",pattern:"2 prolonged"}],ze={"fleet-aviation-ship":131,"short-deck-aviation-ship":143,"expeditionary-aviation-dock":151,"uncrewed-aviation-ship":159,"area-defense-destroyer":169,"multirole-frigate":183,"stealth-littoral-corvette":266,"autonomous-mine-support-ship":294,"undersea-systems-tender":194};function Jo(t){if(t==="stopped")return[{start:0,length:5},{start:7,length:5}];if(t==="making-way")return[{start:0,length:5}];const e={starboard:1,port:2,astern:3,doubt:5}[t];return Array.from({length:e},(a,s)=>({start:s*(t==="doubt"?1.22:2),length:1}))}const ga=new WeakMap;function Zo(t,e,a){const s=ga.get(t)??new Map;ga.set(t,s);const o=`${e}-${a}`,n=s.get(o);if(n)return n;const i=24e3,r=t.createBuffer(1,a*i,i),h=r.getChannelData(0);let u=0,c=0,l=e;for(let p=0;p<h.length;p++){const d=p/i,f=a-d,m=(1-Math.exp(-47*d))*(1-Math.exp(-33*f));l=Math.imul(l,1664525)+1013904223>>>0,c+=.16*(l/2147483648-1-c),u+=Math.PI*2*e/i*(.985+.015*m+.002*Math.sin(8.2*d)+.004*c);const y=.44*Math.sin(u)+.32*Math.sin(2*u+.07)+.235*Math.sin(3*u-.1)+.072*Math.sin(4*u)+.048*Math.sin(5*u+.13)+.031*Math.sin(6*u);h[p]=m*(y+c*.12)*(.92+.035*Math.cos(d*12.6))}return s.set(o,r),r}function Qo(t,e,a,s,o,n,i){if(!Object.hasOwn(ze,s))return[];const r=t.createGain();r.gain.value=n;const h=t.createStereoPanner();return h.pan.value=i,r.connect(h).connect(e),Jo(a).map(u=>{const c=t.createBufferSource();return c.buffer=Zo(t,ze[s],u.length),c.connect(r),c.start(o+u.start),c})}const tn=.75*(.72*.55)*.52;function En(t,e=window){let a,s=[],o,n=0,i=!1;function r(u="ended",c=!1){n++,clearTimeout(o);for(const l of s)l.onended=null,l.stop(),l.disconnect();s.length&&(s=[],e.dispatchEvent(new CustomEvent("sea-whistle-state",{detail:{id:null,reason:u}}))),a&&(c||u==="muted"||a.state!=="running")&&(a.onstatechange=null,a.state!=="closed"&&a.close().catch(()=>{}),a=void 0),i||t(u)}async function h(u,c){if(i)return;r();const l=n,p=e.AudioContext??e.webkitAudioContext;if(!p||!Object.hasOwn(ze,c))return r("muted");try{const d=a??=new p;if(d.state!=="running"){if(t("starting"),o=setTimeout(()=>r("muted"),2200),await d.resume(),l!==n)return;clearTimeout(o)}if(d.state!=="running")return r("muted");s=Qo(d,d.destination,u,c,d.currentTime+.04,tn,0),s[s.length-1].onended=()=>{l===n&&r()},d.onstatechange=()=>{l===n&&d.state!=="running"&&r("muted")},e.dispatchEvent(new CustomEvent("sea-whistle-state",{detail:{id:u,reason:"playing"}})),t("playing")}catch{l===n&&r("muted")}}return{play:h,stop:()=>r(),hide:()=>r("ended",!0),dispose(){i=!0,r("ended",!0)}}}export{Wn as $,Bo as A,ln as B,hn as C,un as D,gn as E,on as F,yn as G,Tn as H,Mn as I,ja as J,kn as K,dn as L,$s as M,Pa as N,fn as O,pn as P,to as Q,mn as R,Ha as S,xn as T,Fn as U,zn as V,j as W,Rn as X,On as Y,An as Z,Pn as _,Go as a,En as a0,qn as a1,nn as a2,Cn as a3,No as b,no as c,io as d,wn as e,Ns as f,_s as g,rn as h,ws as i,Ss as j,zs as k,xs as l,fs as m,bn as n,vn as o,Vs as p,_a as q,cn as r,yt as s,Ln as t,ue as u,ro as v,Jo as w,Bn as x,In as y,Sn as z};
