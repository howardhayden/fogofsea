import{s as U,a as V,r as Wa}from"./wildlife-CpTGGq6z.js";import{k as ee,j as J,a0 as xt,ac as ta,m as ye,V as D,C as R,av as Oa,B as aa,F as Ct,S as Je,a1 as $e,a2 as sa,a3 as oa,a4 as na,l as kt,M as Mt,d as ia,s as It,G as qa,t as Se,n as Ea,aO as Tt,a as Re,a5 as _a,U as ja,x as Ua,ap as Bt,h as St,Z as At,aA as ra,R as Ye,i as zt,aP as ft,I as Ha,A as la,p as Va,W as Ga,X as Na,y as $a,L as Ka}from"./three-renderer-Bh2lujm7.js";import{w as Xa}from"./index-CsTKthoz.js";function Ja(){return{position:[0,0,0],velocity:[0,0,0],heading:0,bank:0,pitch:0,visualScale:1,speed:0,moving:!1,motionStrength:0}}const K=(e,t,a,s,o,n=0,i=1,r=1)=>Object.freeze({propulsion:e,handling:t,minimumDuration:a,relativeSpeed:s,acceleration:o,maxBank:n,propulsorRate:i,disturbance:r}),Ya=K("multi-screw","large-displacement",5.1,1.6,.5,0,.65,1),et=K("twin-screw","large-displacement",4.7,1.8,.6,0,.75,.9),Za=K("twin-screw","escort",3.8,2.2,.8,0,1,.85),Qa=K("twin-screw","escort",3.5,2.3,.9,0,.9,.7),es=K("waterjet","littoral",2.7,2.8,1.5,0,1.4,.55),Dt=K("azimuth-thruster","precision-support",3.8,1.8,.85,0,.8,.5),ts=K("electric-screw","quiet-patrol",4.2,1.65,.6,0,.65,.2),as=K("pumpjet","ocean-submarine",3.7,2.2,.8,0,.9,.3),tt=K("turbofan","fast-fixed-wing",2.7,4.2,2.3,.65,1,.25),ke=K("turbofan","fast-fixed-wing",3.2,3.5,1.7,.5,1,.22),He=K("turboprop","persistent-fixed-wing",3.8,2.8,1.2,.38,1.1,.2),Wt=K("rotor","rotary",2.8,2.1,1.45,.28,1,.8),at=K("rotor","rotary",3.5,1.7,1,.22,.8,1),Ot=K("electric-rotor","rotary",2.2,1.8,1.8,.3,1.3,.35),qt=Object.freeze({"fleet-aviation-ship":Ya,"short-deck-aviation-ship":et,"expeditionary-aviation-dock":et,"uncrewed-aviation-ship":et,"area-defense-destroyer":Za,"multirole-frigate":Qa,"stealth-littoral-corvette":es,"autonomous-mine-support-ship":Dt,"undersea-systems-tender":Dt,"air-independent-submarine":ts,"long-endurance-submarine":as,"deck-multirole-aircraft":tt,"deck-long-range-strike-aircraft":ke,"deck-interceptor-aircraft":tt,"short-takeoff-aircraft":tt,"short-deck-strike-aircraft":ke,"electromagnetic-support-aircraft":ke,"fixed-wing-surveillance-aircraft":He,"maritime-patrol-aircraft":He,"command-relay-aircraft":He,"rotary-surveillance-aircraft":at,"maritime-mission-helicopter":Wt,"mine-countermeasure-rotorcraft":at,"shipborne-rescue-rotorcraft":Wt,"heavy-utility-rotorcraft":at,"uncrewed-combat-aircraft":ke,"long-endurance-uncrewed-strike":He,"low-signature-uncrewed-scout":ke,"uncrewed-refueling-aircraft":ke,"uncrewed-surveillance-rotorcraft":Ot,"uncrewed-logistics-aircraft":Ot});function ss(e){const t=Object.hasOwn(qt,e)?qt[e]:void 0;if(!t)throw new RangeError(`No presentation propulsion profile for ${e}.`);return t}const os=4,po=Math.PI*2/80,mo={solo:"Solo",chevron:"Chevron",fan:"Fan break",wave:"Rolling wave",wheel:"Pinwheel"},ca=[0,-1,1,-2,2],pt=2*Math.PI,Et=(e,t)=>Math.max(-t,Math.min(t,e)),ns=e=>e*e*(3-2*e),is={chevron:[1,0,0,0],fan:[0,1,0,0],wave:[0,0,1,0],wheel:[0,0,0,1]};function ha(e){return e==="air"?10:e==="surface"?18:15}function ua(){return{weights:[0,0,0,0],turn:0}}function rs(){return{shape:ua(),before:[0,0,0],after:[0,0,0]}}function mt(e,t,a=ua()){const s=is[e.target.drill],o=pt/ha(e.target.domain),n=t-e.startedAt,i=e.cue;if(!i||n>=e.duration){for(let r=0;r<4;r++)a.weights[r]=s[r];a.turn=s[3]*n*o}else{const r=ns(Math.max(0,n/e.duration));for(let l=0;l<4;l++)a.weights[l]=i.from[l]+(s[l]-i.from[l])*r;a.turn=(i.turn+i.rate*n)*(1-r)+s[3]*n*o*r}return a}const Z=1/120;function ls(e,t){const{weights:a,turn:s}=mt(e,t),o=(mt(e,t+Z).turn-s)/Z;return{from:a,turn:Math.atan2(Math.sin(s),Math.cos(s)),rate:o}}function st(e,t,a,s){const{target:o}=e,n=ca[o.ordinal],i=Math.abs(n),{weights:[r,l,c,h],turn:u}=mt(e,t,s),m=(t-e.patrolOrigin)*pt/ha(o.domain),d=(1+Math.sin(m))*.5,y=m-n*1.13,p=i===2?1:2,g=Math.sign(n)*p*pt/5,f=r*(1-i)*(2.35+.7*Math.sin(m))+l*(1-i)*(3.2-4.65*d)+c*2.55*Math.sin(y)+h*5.9*Math.cos(g),b=n*(r*2.2+l*(2.16+d*.91)+c*2.2)+h*5.9*Math.sin(g),w=u+(r*.32+c*.12)*Math.sin(m)+l*.09*Math.cos(m),x=Math.cos(w),v=Math.sin(w),k=o.clearanceRadius,M=r*.56*Math.cos(m-i*.92)+l*.45*(i-1)*Math.cos(m)+c*Math.cos(y)+h*.74*Math.sin(u+g*2),S=o.domain==="air"?5.8+1.18*M:o.domain==="subsurface"?-3.96+.74*M:.16;return a[0]=k*(f*x-b*v+.48*(1-h)*Math.cos(m)),a[1]=S,a[2]=k*(f*v+b*x+.66*(1-h)*Math.sin(m)),a}function cs(e,t,a=Ja(),s=rs()){const{target:o}=e,n=st(e,t-Z,s.before,s.shape),i=st(e,t+Z,s.after,s.shape),r=st(e,t,a.position,s.shape),l=(i[0]-n[0])/(2*Z),c=(i[1]-n[1])/(2*Z),h=(i[2]-n[2])/(2*Z),u=(i[0]+n[0]-2*r[0])/(Z*Z),m=(i[2]+n[2]-2*r[2])/(Z*Z),d=ss(o.type),y=o.domain==="air",p=Math.hypot(l,c,h),g=(y?6.1:os)*(1-s.shape.weights[3]),f=l+g,b=Math.max(.01,Math.hypot(f,h)),w=(f*m-h*u)/b,x=d.handling==="rotary"?(u*f+m*h)/b*.034:0;return a.velocity[0]=l,a.velocity[1]=c,a.velocity[2]=h,a.heading=Math.atan2(-h,f),a.bank=y?Et(Math.atan2(w,4.1),d.maxBank):0,a.pitch=Et(Math.atan2(c,b)-x,y?.24:.14),a.visualScale=o.visualScale,a.speed=p,a.moving=!0,a.advance=g,a.motionStrength=Math.min(1,p/d.relativeSpeed),a}function da(e,t,a,s){const o=s?.target.drill&&!s.frozen&&!a?ls(s,t):void 0;return{target:e,frozen:a,startedAt:t,duration:o?2.5+Math.abs(o.turn)*.65:0,bend:[0,0,0],cue:o,patrolOrigin:o?s.patrolOrigin:t,from:{position:e.position,velocity:[0,0,0],heading:e.heading,bank:0,pitch:0,visualScale:e.visualScale,speed:0,moving:!1,motionStrength:0}}}function go(e,t){if(new Set(e.map(a=>a.domain)).size!==e.length)throw new RangeError("Choose one performer per domain for a Sea trials drill.");return e.flatMap(a=>ca.map((s,o)=>{const n=Math.min(1.48,a.clearanceRadius),i={...a,ordinal:o,drill:t,key:`${a.domain}:${a.type}:${o}`,clearanceRadius:n,visualScale:a.visualScale*n/a.clearanceRadius},r=cs(da(i,0,!1),0);return i.position=r.position,i.heading=r.heading,i}))}function yo(e,t,a,s){const o=new Map;for(const n of t){const i=e?.get(n.key),r=i&&i.target.drill===n.drill&&i.frozen===s;o.set(n.key,r?i:da(n,a,s,i))}return o}const fa=66743e-15,hs=600,ue=e=>Number.isFinite(e)&&e>0,Me=(e,t)=>Number.isFinite(e)&&Number.isFinite(t)&&Math.abs(e-t)<=1e-8*Math.abs(t);function _t(e,t,a){const{radius:s,density:o,mass:n,spinRate:i,ringOuter:r}=e;if(!ue(s)||!ue(o)||!ue(n)){a.push(t+"/body");return}Me(n/(4*Math.PI*s**3/3),o)||a.push(t+"/mass"),i**2*s**3<fa*n||a.push(t+"/spin"),r!==0&&!(r>1&&r<=2.44*Math.cbrt(o/hs))&&a.push(t+"/ring")}function gt(e){const{starDistance:t,starMass:a,primary:s,observer:o,moons:n}=e,i=[];_t(s,"primary",i),(!ue(a)||!ue(t)||a<=s.mass)&&i.push("star");const r=.35*t*Math.cbrt(s.mass/(3*a)),l=s.radius*Math.max(1,s.ringOuter);(!ue(r)||l>=r)&&i.push("primary/hill");const c=[o,...n],h=u=>u===0?"observer":"moon"+(u-1);for(const[u,m]of c.entries()){const d=h(u),{axis:y,eccentricity:p,rate:g,phase:f,inclination:b,node:w,periapsis:x,body:v}=m;if(_t(v,d,i),v.mass>=s.mass&&i.push(d+"/hierarchy"),!(ue(y)&&p>=0&&p<1&&ue(g)&&Math.abs(b)<Math.PI/2&&Number.isFinite(f)&&Number.isFinite(w)&&Number.isFinite(x))){i.push(d+"/elements");continue}const k=y*(1-p),M=y*(1+p),S=v.radius*Math.max(1,v.ringOuter);k<=l+S&&i.push(d+"/contact"),k<2.44*v.radius*Math.cbrt(s.mass/v.mass)&&i.push(d+"/roche"),M>r&&i.push(d+"/hill"),v.ringOuter&&S>.35*k*Math.cbrt(v.mass/(3*s.mass))&&i.push(d+"/ring-hill");const L=fa*(s.mass+v.mass);Me(g**2*y**3,L)||i.push(d+"/period");const A=g*y*Math.sqrt(1-p*p),F=A/(1-p),z=A/(1+p),C=-L/(2*y),I=Math.sqrt(L*y*(1-p*p));(!Me(.5*F**2-L/k,C)||!Me(.5*z**2-L/M,C)||!Me(k*F,I)||!Me(M*z,I))&&i.push(d+"/conservation");for(let B=0;B<u;B++){const W=c[B],T=W.axis,O=y>T?k-T*(1+W.eccentricity):T*(1-W.eccentricity)-M,N=.5*(y+T)*Math.cbrt((v.mass+W.body.mass)/(3*s.mass)),$=W.body.radius*Math.max(1,W.body.ringOuter);O<=S+$?i.push(h(B)+"+"+d+"/crossing"):O<5*N&&i.push(h(B)+"+"+d+"/spacing")}}return i}const ve=66743e-15,Be=2*Math.PI;function Ce(e,t,a,s=0){return{radius:e,density:t,mass:4*Math.PI/3*t*e**3,spinRate:a,ringOuter:s}}function ot(e,t,a,s,o=!1){const n=Math.sqrt(ve*(e.mass+t.mass)/a**3);return t.spinRate=n,{axis:a,rate:n,body:t,eccentricity:o?0:.004+.064*s(),phase:o?0:s()*Be,inclination:o?0:s()*.28,node:o?0:s()*Be,periapsis:o?0:s()*Be}}function us(e,t){const a=U(V(e,"architecture")),s=Math.floor(a()*3),o=a()<.47;for(let l=0;l<32;l++){const c=U(V(e,"assembly",l)),h=92e5+62e5*c(),u=o?39e6+395e5*c():h,m=o?930+1320*c():3470+2370*c(),d=(o?8+11*c():14+41*c())*3600,y=(c()<.08?-1:1)*Be/d,p=Ce(u,m,y,c()<(o?.69:.3)?1.5+.44*c():0),g=(.79+c()*.52)*198847e25,f=(.96+c()*.65)*149597870700,b=Ce(u*(o?.039+.032*c():.074+.036*c()),2350+1470*c(),0),w=ot(p,b,u*(5.05+2.75*c()+1.38*(1-t)),c,!0),x=[];for(let k=0;k<s;k++){const M=c()>.32,S=u*(o?.023+.056*c():.035+.088*c()),L=Ce(S,M?2600+1350*c():1200+740*c(),0),A=k===0&&c()<.69,F=x.length?Math.max(x[0].axis,w.axis):w.axis,z=A?w.axis*(.46+.23*c()):F*(1.52+.58*c());x.push(ot(p,L,z,c))}const v={starMass:g,starDistance:f,primary:p,observer:w,moons:x};if(!gt(v).length)return v}const n=Ce(175e5,4110,Be/9e4),i=ot(n,Ce(139e4,2960,0),n.radius*7,a,!0),r={starMass:198847e25,starDistance:19e10,primary:n,observer:i,moons:[]};if(gt(r).length)throw Error("Invalid isolated orbit");return r}const yt=2*Math.PI,X=e=>Math.min(1,Math.max(0,e));function pa(e,t){const a=t?e.moons[t-1]:void 0,s=a?.body??e.primary,o=ve*s.mass/s.radius**2,n=255*(e.starMass/198847e25)*Math.sqrt(149597870700/e.starDistance),i=a?10.5*.003*ve*e.primary.mass**2*s.radius**3*a.rate*a.eccentricity**2/(4*Math.PI*a.axis**6):0,r=(n**4+i/5670374419e-17)**.25,l=X(o*s.radius/625e5*(255/r)*2);return{body:s,gravity:o,equilibrium:n,temperature:r,tidalFlux:i,retention:l}}function ds(e,t,a){const{body:s,temperature:o,tidalFlux:n,retention:i}=pa(e,t),r=a();if(s.radius>3e7)return r<X(.5+(o-230)/230)?"agate":"jet";if(t)return n>1.4&&(s.density>2e3||o>330)?"caldera":s.density<2e3&&o<270?"frost":i<.14?"basalt":r<X(n*.5)?"caldera":r<.65?"basalt":"ochre";const l=o+i*(18+52*a());return r<.12+.2*X((l-298)/50)?"caldera":l<254?"frost":l>340||r>.72?"ochre":"ocean"}function j(e,t,a){return new R().setHSL(e/360,t,a,Oa)}function fs(e,t,a,s,o){const n=9+42*(1-t)+16*(o()-.5),i=166+50*a+22*(o()-.5),r=206+54*o(),l=.44+.28*o();if(e==="agate"||e==="jet"){const m=o()<.18*t+.53*s+(e==="jet"?-.05:.28),d=m?n-45+64*o():i-48+117*o(),y=m?1:-1;return{tint:j(d,.72+.21*o(),l).getHex(),low:j(d-21*y,.62+.21*o(),.27+.12*o()),high:j(d+26*y,.74,.72+.17*o()),mineral:j(m?i:n,.85,.64)}}const c=j(n+10,.69,.72),h=j(i,.73,.91),u=j(r,.38,.23);return e==="ocean"?{tint:j(i,.66+.21*o(),.21+.42*l).getHex(),low:j(i+22,.79,.25),high:j(75+76*a,.35+.19*o(),l*.78),mineral:c}:e==="frost"?{tint:j(i+20,.63+.17*o(),.31+.54*l).getHex(),low:j(i+38,.63,.33),high:h,mineral:j(n,.49,.64).lerp(j(i-10,.73,.64),a)}:e==="basalt"?{tint:j(n-12,.09+.23*o(),l).getHex(),low:u,high:j(n,.21,l+.12),mineral:j(r,.29,.71)}:{tint:j(n,.63,l).getHex(),low:u.lerp(j(n-9,.55,.32),e==="ochre"?.77:.18),high:c,mineral:j(n+9,.79,.83)}}function ps(e){const t=new xt().setFromEuler(new ta(yt*e(),Math.asin(2*e()-1),yt*e(),"YXZ")),a=new ye;for(let s=0;s<4;s++){const o=(s+.17+.66*e())*.5-1,n=Math.sqrt(1-o*o),i=s*2.39996323+.96*(e()-.5);new D(Math.cos(i)*n,o,Math.sin(i)*n).applyQuaternion(t).toArray(a.elements,4*s),a.elements[4*s+3]=.38*(e()-.5)}return a}function jt(e,t,a){const s=t*(.09+.54*e()),o=Math.sqrt(1-s*s),n=e()*yt,i=a*(.18+.22*e());return new ee(o*Math.cos(n),s,o*Math.sin(n),1/(i*i))}function ms(e,t,a,s=0){const o=a?pa(a,s):void 0,{temperature:n=255,gravity:i=9.81,retention:r=1,tidalFlux:l=0,body:c}=o??{},h=U(V("nebular-minerals",a?.primary.mass??e)),u=U(V(e,"surface")),m=X(.63*h()+.37*X(((c?.density??3500)-1250)/4250)),d=X((n-160)/170),y=X(.44*h()+.34*(1-d)+.22*u()),p=fs(t,m,y,d,U(V(e,"pigment"))),g=l/(.7+l),f=X(.15+.49*u()+.49*g+(t==="caldera"?.31:0)),b=X((251-n)/85+.27*(y-.5)-.32*g),w=.44+.15*y+.09*(u()-.5),x=X(.23+.44*r+.32*y+.29*(u()-.5)),v=t==="basalt"?0:X(.11+.74*Math.sqrt(r)+.15*y),k=c?.radius??6371e3,M=c?.spinRate??1e-4,S=(38+156*u())*(.78+.5*d),L=J.clamp(.148*Math.sqrt(k*Math.abs(M)/S),.56,1.86),A=Math.sign(M)*S/k,F=1/Math.sqrt(L),z=u()<.5?1:-1;return{...p,plates:ps(u),climate:new ee(w,b,x,v),geology:new ee(1.7+3.5*u(),.14+.25*u()/(1+i/22),f,.33+.59*u()),winds:new ee(L,A,.49+.91*u(),.18+.64*u()),stormA:jt(u,z,F),stormB:jt(u,-z,F*.78)}}const vt=2*Math.PI;function ma(e,t){const a=e%vt;let s=a-t,o=a+t,n=a;for(let i=0;i<12;i++){const r=n-t*Math.sin(n)-a;if(Math.abs(r)<1e-13)break;r>0?o=n:s=n;const l=n-r/(1-t*Math.cos(n));n=l<s||l>o?(s+o)*.5:l}return n}function gs(e,t,a,s=0){const o=t.eccentricity,n=ma(t.phase+t.rate*a,o),i=t.axis*(Math.cos(n)-o),r=t.axis*Math.sqrt(1-o*o)*Math.sin(n),l=Math.cos(t.periapsis),c=Math.sin(t.periapsis),h=i*l-r*c,u=i*c+r*l,m=t.node-s*a,d=Math.cos(m),y=Math.sin(m),p=u*Math.cos(t.inclination);return e.set(h*d-p*y,u*Math.sin(t.inclination),-h*y-p*d)}function Ut(e,t,a,s){const{x:o,y:n,z:i,observer:r}=t;gs(e,a,s,r.rate);const l=e.x-r.axis,c=e.y,h=e.z;return e.copy(o).multiplyScalar(l).addScaledVector(n,c).addScaledVector(i,h),e.y-=r.body.radius,e}function nt(e,t,a){const s=e.length();return{direction:e.divideScalar(s),distance:s,angularRadius:Math.asin(t/s),extent:Math.asin(a*t/s)}}function it(e,t,a){const s=t.body.radius,o=Math.sqrt(t.axis**2-s**2*(1-e.y**2))-e.y*s,n=e.clone().multiplyScalar(-o);n.y-=s,n.normalize();const i=n.clone().cross(new D(0,1,0)).normalize().applyAxisAngle(n,a);return{x:n,y:i.clone().cross(n),z:i,observer:t}}function rt(e,t,a){const s=Math.cos(Math.max(.42,e.extent+.18));return e.direction.y>Math.sin(e.extent+.008)&&e.direction.dot(t)<s&&e.direction.dot(a)<s}function ys(e,t,a,s,o){const{primary:n,observer:i}=e,r=e.moons.map(f=>({...f})),l=U(V(t,"sightlines")),c=n.ringOuter||1.134,h=Math.asin(c*n.radius/(i.axis-i.body.radius))+.016,u=l()<.5?-1:1;let m;for(let f=0;f<56;f++){const b=f<8?u*(f%2?-1:1)*(.035+l()*.31):f*2.39996323,w=h+(f<8?.013+.08*l()+a*.031:.08*l()),x=new D(Math.sin(b)*Math.cos(w),Math.sin(w),-Math.cos(b)*Math.cos(w)),k=it(x,i,0).x.clone().multiplyScalar(-i.axis);k.y-=i.body.radius;const M=nt(k,n.radius,c);if(rt(M,s,o)){m=M;break}}if(!m)throw Error("No horizon bearing for primary");let d=[m],y=it(m.direction,i,0),p=[];for(let f=0;f<14&&d.length<=r.length;f++){const b=it(m.direction,i,(l()-.5)*2.36),w=[m];for(let x=0;x<r.length;x++){const v=r[x],k=l()*vt;let M;for(let S=0;S<34;S++){v.phase=(k+2.39996323*S)%vt;const L=Ut(new D,b,v,0),A=nt(L,v.body.radius,1.134);if(!rt(A,s,o)||w.some(z=>A.direction.dot(z.direction)>=Math.cos(z.extent+A.extent+.045))||x===0&&S<13&&f%2===0&&A.direction.dot(m.direction)<.84)continue;let F=!0;for(let z=300;z<=900;z+=300){const C=Ut(new D,b,v,z);if(!rt(nt(C,v.body.radius,1.134),s,o)){F=!1;break}}if(F){M=A;break}}if(!M)break;w.push(M)}w.length>d.length&&(d=w,y=b,p=r.map(x=>x.phase))}const g=r.slice(0,d.length-1).map((f,b)=>({...f,phase:p[b]}));return{plan:{...e,moons:g},frame:y,views:d}}function vs(e,t,a,s,o){const n=U(V(t,"comet"));if(n()>=.36||!a.lengthSq()||!s.lengthSq())return null;const i=a.clone().normalize(),r=s.clone().normalize(),{starDistance:l,primary:c,starMass:h}=e,u=l*Math.cbrt(c.mass/(3*h)),m=l*(1.02+.1*n())+5*u,d=.53+.39*n(),y=1.34*(n()-.5),p=m*(1+d),g=p/(1+d*Math.cos(y)),f=Math.sqrt(ve*h/p),b=l*(.13+.17*n());for(let w=0;w<36;w++){const x=(n()-.5)*(n()<.66?1.45:2*Math.PI),v=.21+n()*.95,k=new D(Math.sin(x)*Math.cos(v),Math.sin(v),-Math.cos(x)*Math.cos(v)),M=k.dot(i);if(Math.abs(M)>.88)continue;const S=l*M+Math.sqrt(g*g-l*l*(1-M*M)),L=k.clone().multiplyScalar(S).addScaledVector(i,-l),A=L.clone().normalize(),F=A.clone().projectOnPlane(k).normalize(),z=F.clone().cross(k),C=n()*Math.PI*2,B=z.clone().applyAxisAngle(A,C).multiplyScalar(f*(1+d*Math.cos(y))).addScaledVector(A,f*d*Math.sin(y)),W=B.clone().negate().projectOnPlane(k).normalize();if(Math.abs(W.dot(z))<.36)continue;const T=Math.min(.195,b*A.dot(F)/(S+b*A.dot(k))),O=T+.026;if(T>.045&&v>O+.035&&!(Math.max(M,k.dot(r))>Math.cos(O+.42))&&!o.some(N=>k.dot(N.direction)>Math.cos(N.extent+O+.048)))return{seed:t,direction:k,position:L,velocity:B,periapsis:m,eccentricity:d,ion:F,trail:W,length:T,extent:O}}return null}const ws=`
  varying vec3 mark;
  uniform float clock, exposure, phase;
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
    gl_FragColor=sRGBTransferOETF(vec4(colour,clamp(alpha*exposure,0.,1.)));
  }
`;function vo(e,t,a){const s=[],o=[],n=[],i=U(V(e.seed,"coma")),r=e.ion.clone().cross(e.direction),l=e.trail.dot(e.ion),c=e.trail.dot(r);function h(g,f,b,w,x){s.push(g,f,0),o.push(b,w,x)}for(const g of[!0,!1]){const f=g?16:10;for(let b=0;b<=f;b++){const w=b/f,x=e.length,v=g?x*(.61*w+.25*l*w*w):x*w,k=g?x*.33*c*w*w:0,M=.0014+x*(g?.141:.063)*Math.sin(Math.PI*w*.93),S=s.length/3;h(v,k-M,w,-1,+g),h(v,k+M,w,1,+g),b<f&&n.push(S,S+2,S+1,S+1,S+2,S+3)}}const u=s.length/3,m=.012+i()*.005;for(const g of[-1,1])for(const f of[-1,1])h(m*f,m*g,f,g,2);n.push(u,u+1,u+2,u+2,u+1,u+3);for(let g=0;g<7;g++){const f=s.length/3,b=1.25-.46*Math.cos((g+.5)*Math.PI*2/7);h(0,0,b,0,3);for(const w of[g,g+1]){const x=w*Math.PI*2/7;h(m*.16*Math.cos(x),m*.12*Math.sin(x),b,0,3)}n.push(f,f+1,f+2)}const d=new aa;d.setAttribute("position",new Ct(s,3)),d.setAttribute("trace",new Ct(o,3)),d.setIndex(n);const y=new Je({uniforms:{clock:a,exposure:{value:t},phase:{value:2*Math.PI*i()},bend:{value:new kt}},vertexShader:`attribute vec3 trace; varying vec3 mark; uniform vec2 bend;
      void main(){
        mark=trace;
        vec3 p=position;
        if(trace.z==1.)p.xy+=bend*trace.x*trace.x;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:ws,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:na,blendSrc:oa,blendDst:$e,blendSrcAlpha:sa,blendDstAlpha:$e}),p=new Mt(d,y);return p.name="stellar-comet",p.renderOrder=-28.99,p.position.copy(e.direction).multiplyScalar(250),p.quaternion.setFromRotationMatrix(new ye().makeBasis(e.ion,r,e.direction.clone().negate())),p.scale.setScalar(250),p}function wo(e){const t=new Je({colorWrite:!1,depthWrite:!0,depthTest:!0,toneMapped:!1,vertexShader:`attribute vec3 trace;
      void main(){
        if(trace.z<2.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z=gl_Position.w*.99996;
      }`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),a=new Mt(e.geometry,t);return a.name="comet-eclipse",a.renderOrder=-28.4,a.position.copy(e.position),a.quaternion.copy(e.quaternion),a.scale.copy(e.scale),a}function bo(e,t,a,s,o){const{velocity:n,position:i,eccentricity:r}=e,l=ve*t.starMass,c=t.starDistance,h=e.periapsis/(1-r),u=h*Math.sqrt(1-r*r),m=i.clone().cross(n),d=n.clone().cross(m).divideScalar(l).addScaledVector(i,-1/i.length()).normalize(),y=m.normalize().cross(d),p=Math.atan2(i.dot(y)/u,i.dot(d)/h+r),g=p-r*Math.sin(p),f=Math.sqrt(l/h**3),b=a.clone().normalize(),w=(Math.abs(b.y)>.9999?new D(0,0,1):new D(0,1,0)).projectOnPlane(b).normalize(),x=Math.sqrt((l+ve*t.primary.mass)/c**3),v=new xt,k=new ye,M=new D,S=new D,L=new D,A=e.ion.clone().cross(e.direction),F=e.trail.dot(e.ion),z=e.trail.dot(A),C=s.material.uniforms.bend.value;function I(B){const W=ma(g+B*f,r),T=Math.cos(W),O=Math.sin(W);v.setFromAxisAngle(w,-x*B),M.copy(d).multiplyScalar(h*(T-r)).addScaledVector(y,u*O).applyQuaternion(v).addScaledVector(b,c).normalize().negate(),s.position.copy(M).multiplyScalar(-250),S.copy(b).negate().projectOnPlane(M),S.lengthSq()<1e-16&&S.copy(w).projectOnPlane(M),S.normalize(),A.crossVectors(M,S),s.quaternion.setFromRotationMatrix(k.makeBasis(S,A,M)),L.copy(d).multiplyScalar(h*O).addScaledVector(y,-u*T).applyQuaternion(v).projectOnPlane(M),L.lengthSq()<h*h*1e-16?L.copy(S):L.normalize(),C.set(.25*e.length*(L.dot(S)-F),.33*e.length*(L.dot(A)-z)),o&&(o.position.copy(s.position),o.quaternion.copy(s.quaternion),o.scale.copy(s.scale))}return I(0),I}const Ve=[[1324411,4628479,3276743,16739988,16768423],[7479365,15626172,8880127,16730167,16761197],[742997,1620456,10682321,6862335,16773825],[4269401,11235831,16490159,16742953,16773081],[2563424,7437311,3734015,12932095,12450559],[5839201,11691263,3469e3,16726393,16765598],[1200718,5739229,9568150,16749928,16770990],[2569057,9338866,3794924,16740750,16758938],[6369577,16281251,7586301,16742446,16765035],[804202,6575596,4124123,16757075,15913468],[1714528,3309055,8705023,16078799,16768714],[4467803,9273849,7731626,15884697,16767618]];function bs(e){const t=U(V(e,"companion")),a=Math.floor(5*t()),s=.065+.19*t(),o=a===0?.59+.39*t():a===1?.09+.16*t():.38+.61*t(),n=a===3?2:2+Math.floor(3*t()),i=a===3?.21+.22*t():0;return{family:a,scale:s,ratio:o,arms:n,bar:i}}function we(e,t){const a=V("firmament",e,t),s=U(a),o=Math.floor(Ve.length*s()),n=s(),i=U(V(a,"spectrum")),[,r,l]=Ve[o],[c,,,h,u]=Ve[Math.floor(i()*Ve.length)],m=(i()-.5)*.19,d=Math.PI*(s()-.5),y=.48+.65*n+.42*s(),p=.54+.95*n,g=(s()<.5?-1:1)*(3.7+5.6*s()),f=bs(a);return{seed:a,family:o,depth:n,ink:c,blue:r,cool:l,warm:h,core:u,inclination:d,winding:g,thickness:y,separation:p,companion:f,hueShift:m}}class xs{constructor(t){this.wasm=t;const a=t.memory.buffer,s=this.capacity=t.stars_capacity();this.envelope=new Float64Array(a,t.stars_buffer(0),s*4),this.planes=new Float64Array(a,t.stars_buffer(1),24),this.visible=new Uint32Array(a,t.stars_buffer(2),s),this.source=new Float32Array(a,t.stars_buffer(3),s*32),this.upload=new Float32Array(a,t.stars_buffer(4),s*16)}wasm;resident;envelope;planes;visible;source;upload;capacity;get current(){return this.source.buffer===this.wasm.memory.buffer}select(t,a,s,o,n,i){const r=i.length;if(this.resident!==t){for(let h=0;h<r;h++){const u=h*4;this.envelope[h]=s[u],this.envelope[h+this.capacity]=s[u+1],this.envelope[h+2*this.capacity]=s[u+2],this.envelope[h+3*this.capacity]=s[u+3]}let c=0;for(const h of a)this.source.set(h.source,c),c+=h.source.length;this.resident=t}for(let c=0;c<6;c++){const h=o.planes[c];h.normal.toArray(this.planes,c*4),this.planes[c*4+3]=h.constant}const l=this.wasm.stars_select(r,Number(n));return i.set(this.visible.subarray(0,l)),l}gather(t,a,s,o,n){const i=this.wasm.stars_pack(t,a,s);o.set(this.upload.subarray(0,i),a*n)}}const Ge=Xa;let lt;const Ht=[16,3,4,4,1,4],Vt=.018,ct=512;class ks{constructor(t,a=1,s=!0){this.mesh=t,this.total=t.count,this.selectedCount=this.total;const o=t.geometry.getAttribute("aTwinkleProfile"),n=t.geometry.getAttribute("aShiftProfile"),i=t.geometry.getAttribute("aBaseAlpha");if(!t.instanceColor)throw new Error("Starfield requires native instance colors");const r=t.geometry.getAttribute("aAtmosphereProfile");this.snapshots=[t.instanceMatrix,t.instanceColor,o,n,i,...r?[r]:[]].map(p=>(p.setUsage(ia),{attribute:p,source:new Float32Array(p.array)})),this.usesRust=!!(s&&Ge&&this.total>=ct&&this.total<=Ge.stars_capacity()&&this.snapshots.every(({attribute:p,source:g},f)=>p.itemSize===Ht[f]&&g.length===this.total*Ht[f])),this.envelopes=new Float64Array(this.total*4),this.selected=new Uint32Array(this.total),this.pending=new Uint32Array(this.total);const l=t.geometry.getAttribute("position"),c=t.geometry.getAttribute("aFacetHalo");let h=0,u=0,m=0;for(let p=0;p<l.count;p++){const g=Math.hypot(l.getX(p),l.getY(p),l.getZ(p)),f=c.getX(p);f<1.5?h=Math.max(h,g):f<2.5?u=Math.max(u,g*a):m=Math.max(m,g)}u=Math.max(u,h),m=Math.max(m,u);const d=this.snapshots[0].source;let y=1/0;for(let p=0;p<this.total;p++){const g=p*16,f=Math.max(Math.hypot(d[g],d[g+1],d[g+2]),Math.hypot(d[g+4],d[g+5],d[g+6]),Math.hypot(d[g+8],d[g+9],d[g+10])),b=p*4;this.envelopes[b]=d[g+12],this.envelopes[b+1]=d[g+13],this.envelopes[b+2]=d[g+14];const w=r?r.getX(p):0,x=w>1.5?m:w>.5?u:h;this.envelopes[b+3]=x*f*(1+Math.abs(o.getW(p)))+Math.sqrt(3)*Math.abs(n.getW(p))+.01,this.selected[p]=p;const v=d[g+12],k=d[g+13],M=d[g+14],S=Math.sqrt(v*v+k*k+M*M);this.total>=ct&&(this.envelopes[b+3]+=Vt*S),y=Math.min(y,S)}this.nearest=y,t.computeBoundingSphere()}mesh;snapshots;envelopes;selected;pending;retained=new It;nearest;projection=new ye;previous=new ye;frustum=new It;hasPrevious=!1;selectedCount;total;field=Symbol();usesRust;covered(){for(let t=0;t<6;t++){const a=this.retained.planes[t],s=this.frustum.planes[t];if(!((Vt-a.normal.distanceTo(s.normal))*this.nearest>Math.abs(s.constant-a.constant)))return!1}return!0}selectFallback(t){const a=this.frustum.planes;let s=0;for(let o=0;o<this.total;o++){const n=o*4,i=this.envelopes[n],r=this.envelopes[n+1],l=this.envelopes[n+2],c=this.envelopes[n+3];let h=!1;if(t)for(let u=0;u<a.length;u++){const m=a[u];if(m.normal.x*i+m.normal.y*r+m.normal.z*l+m.constant<-c){h=!0;break}}h||(this.pending[s++]=o)}return s}prepare(t){if(t.updateWorldMatrix(!0,!1),this.mesh.updateWorldMatrix(!0,!1),this.projection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.mesh.matrixWorld),this.hasPrevious&&this.projection.equals(this.previous))return this.selectedCount;const a=this.projection.elements.every(Number.isFinite);if(a&&this.frustum.setFromProjectionMatrix(this.projection,t.coordinateSystem),a&&this.hasPrevious&&this.total>=ct&&this.covered())return this.selectedCount;this.usesRust&&Ge&&!lt?.current&&(lt=new xs(Ge));const s=this.usesRust?lt:void 0,o=s?s.select(this.field,this.snapshots,this.envelopes,this.frustum,a,this.pending):this.selectFallback(a);let n=0;const i=Math.min(o,this.selectedCount);for(;n<i&&this.pending[n]===this.selected[n];)n++;if(n!==o||o!==this.selectedCount){let r=o;if(o===this.selectedCount)for(;r>n&&this.pending[r-1]===this.selected[r-1];)r--;for(let c=0;c<this.snapshots.length;c++){const{attribute:h,source:u}=this.snapshots[c],m=h.array,d=h.itemSize;if(s)s.gather(c,n,r,m,d);else for(let y=n;y<r;y++){const p=this.pending[y]*d,g=y*d;for(let f=0;f<d;f++)m[g+f]=u[p+f]}r>n&&(h.updateRanges.length?(h.clearUpdateRanges(),h.addUpdateRange(0,o*d)):h.addUpdateRange(n*d,(r-n)*d),h.needsUpdate=!0)}const l=this.selected;this.selected=this.pending,this.pending=l,this.selectedCount=o,this.mesh.count=o}return a&&this.retained.copy(this.frustum),this.previous.copy(this.projection),this.hasPrevious=a,o}}const Y=Object.freeze({tau:6.28318530718,irregularFrequency:.613,crystallineFrequency:1.731,irregularPhase:1.71,crystallinePhase:.47,primaryWeight:.55,irregularWeight:.28,crystallineWeight:.17});function xo(e,t,a){if(![e,t,a].every(Number.isFinite))return 0;const s=Y,o=Math.sin(e*s.tau*a+t),n=Math.sin(e*s.tau*a*s.irregularFrequency+t*s.irregularPhase),i=Math.sin(e*s.tau*a*s.crystallineFrequency+t*s.crystallinePhase);return o*s.primaryWeight+n*s.irregularWeight+i*s.crystallineWeight}const Ms=`
      float sampleStarShimmer(float elapsed, float phase, float frequency) {
        float primary = sin(elapsed * ${Y.tau} * frequency + phase);
        float irregular = sin(elapsed * ${Y.tau} * frequency * ${Y.irregularFrequency} + phase * ${Y.irregularPhase});
        float crystalline = sin(elapsed * ${Y.tau} * frequency * ${Y.crystallineFrequency} + phase * ${Y.crystallinePhase});
        return primary * ${Y.primaryWeight} + irregular * ${Y.irregularWeight} + crystalline * ${Y.crystallineWeight};
      }
`,Ss=Object.freeze({enabled:!0,intensity:1,bloomIntensity:.055,bloomRadius:3.2,diffuseIntensity:.165,diffuseRadius:6.4,edgeSoftness:.38,irregularity:.16,chromaticVariance:.06,twinkleAmount:0,heroFrequency:.02});function Q(e,t,a,s){return Number.isFinite(e)?Math.max(a,Math.min(s,e)):t}function ga(e){return{enabled:e.enabled===!0,intensity:Q(e.intensity,0,0,1),bloomIntensity:Q(e.bloomIntensity,0,0,.12),bloomRadius:Q(e.bloomRadius,3.2,1.6,4.2),diffuseIntensity:Q(e.diffuseIntensity,0,0,.24),diffuseRadius:Q(e.diffuseRadius,6.4,1.6,8),edgeSoftness:Q(e.edgeSoftness,.38,.05,.7),irregularity:Q(e.irregularity,.16,0,.35),chromaticVariance:Q(e.chromaticVariance,.06,0,.12),twinkleAmount:Q(e.twinkleAmount,0,0,.06),heroFrequency:Q(e.heroFrequency,.02,.01,.03)}}function ht(e,t){const a=Math.sin(e.x*12.9898+e.y*78.233+e.z*37.719+e.rotation*19.19+t)*43758.5453;return a-Math.floor(a)}function As(e,t=Ss){const a=ga(t),s=e.stars.map((r,l)=>({star:r,index:l})).sort((r,l)=>l.star.brightness-r.star.brightness||r.index-l.index),o=new Set(s.filter(({star:r})=>r.prominence==="jewel").slice(0,Math.round(e.stars.length*a.heroFrequency)).map(({index:r})=>r)),n=new Set(s.filter(({index:r})=>!o.has(r)).slice(0,Math.round(e.stars.length*.1)).map(({index:r})=>r)),i=new Set(s.filter(({index:r})=>!o.has(r)&&!n.has(r)).slice(0,Math.round(e.stars.length*(.4-a.heroFrequency))).map(({index:r})=>r));return e.stars.map((r,l)=>{const c=o.has(l)?3:n.has(l)?2:i.has(l)?1:0,h=ht(r,31.71),u=c===0?0:c===1?Math.floor(h*2):c===2?1+Math.floor(h*4):Math.floor(h*6),m=Math.hypot(r.x,r.y,r.z)||1,d=.87+.13*Math.sin(r.x/m*3.7+r.z/m*2.3+e.seed%17);return{starClass:["micro","standard","accent","hero"][c],classIndex:c,strength:(.8+ht(r,27.19)*.2)*d,shape:u,variation:ht(r,37.11)}})}const P={fieldStars:3072,nebulaCount:16,starsPerNebula:768,densityCandidatesPerField:3072,maxMeshes:1,minTwinkleHz:.22,maxTwinkleHz:.72,maxTwinkleAmplitude:.46,maxPulseAmplitude:.31,minShiftHz:.18,maxShiftHz:.48,minShiftWorldUnits:2.8,maxShiftWorldUnits:9.6,minRadius:88,nearRadiusMax:206,maxRadius:404,haloRadius:1.5,haloAlphaFactor:.26,maxHaloAlpha:.23,minDensity:.28,maxDensity:1,maxAmbientScale:.96,minJewelScale:1.12,nebulaJewelScaleSpan:.64,fieldJewelScaleSpan:.62,maxJewelScale:1.92},ya={dark:[16777215,16776692,16120831,16774892,16183551,15794169,16768490,14283775,15064319,16769479,14811094,16774328,9101311,11967231,16747208,16756600],light:[16777215,16776173,15595775,16773606,15854335,15400950,16766181,13430527,14471167,16766389,14220233,16772522,6605037,9991656,15295405,15305822]};function zs(e,t){const a=ya[e];return a[t%a.length]}const Ps=["white","pastel","white","white","pastel","white","pastel","white","vibrant","pastel","white","pastel","pastel","white","pastel","vibrant"],va={white:[0,0,0,0,0,0,1,2,3,4,5],pastel:[0,0,0,0,0,1,1,2,2,3,4,5,6,7,8,9,10,11],vibrant:[0,0,0,0,1,1,2,2,3,4,5,5,6,7,8,9,12,13,14,15]},Gt=[0,0,0,0,0,0,0,0,1,1,1,2,2,2,3,3,4,4,5,5,6,7,8,9,10,11],Ke=[0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,4,4,4,5,5,5,5,5,5,6,7,8,9,10,11,13,15];function wa(e,t){return Number.isFinite(e)?Math.max(0,Math.min(t,Math.floor(e))):0}function De(e,t,a){const s=Math.hypot(e,t,a)||1;return{x:e/s,y:t/s,z:a/s}}function Nt(e){return e-Math.floor(e)}function Ne(e,t){return e.x*t.x+e.y*t.y+e.z*t.z}function ut(e,t){return De(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x)}function wt(e,t,a=0){const s=Math.PI*(3-Math.sqrt(5)),o=Math.max(1,Math.floor(t)),n=Math.max(0,Math.min(o-1,Math.floor(e))),i=1-(n+.5)/o*2,r=Math.sqrt(Math.max(0,1-i*i)),l=n*s+a;return{x:Math.cos(l)*r,y:i,z:Math.sin(l)*r}}function ba(e,t){const a=Math.max(0,Math.min(P.nebulaCount-1,Math.floor(t))),s=U((e^1940501585)>>>0),o=s()*Math.PI*2,n=s()*2-1,i=s()*Math.PI*2,r=Math.sqrt(Math.max(0,1-n*n)),l=De(Math.cos(i)*r,n,Math.sin(i)*r),c=U((e^Math.imul(a+1,2654435761)^2769414579)>>>0),h=wt(a,P.nebulaCount,o),u=Math.abs(h.y)>.84?{x:1,y:0,z:0}:{x:0,y:1,z:0},m=ut(h,u),d=ut(h,m),y=c()*Math.PI*2,p=Math.cos(y),g=Math.sin(y),f=De(m.x*p+d.x*g,m.y*p+d.y*g,m.z*p+d.z*g),b=ut(h,f),w=o+(a+.5)/P.nebulaCount*Math.PI*2+(c()-.5)*.16;return{index:a,axis:h,tangent:f,bitangent:b,sharedAxis:l,candidatePhase:w,sampleOffset:c()}}function xa(e,t){const a=De(t.x,t.y,t.z),s=Ne(a,e.sharedAxis),o=Ne(a,e.axis),n=Ne(a,e.tangent),i=Ne(a,e.bitangent),l=(.42*.5*(3*s*s-1)+.48*o+.4*(2*n*i)+.34*.5*(5*i*i*i-3*i)+.28*(o*o-n*n))*2.2,c=.5+.5*l/Math.sqrt(1+l*l);return P.minDensity+(P.maxDensity-P.minDensity)*c}function Fs(e,t,a){const s=Math.PI*(3-Math.sqrt(5)),o=1-(e+.5)/Math.max(1,t)*2,n=Math.asin(Math.max(-1,Math.min(1,o))),i=e*s+a,r=Math.max(-Math.PI*.497,Math.min(Math.PI*.497,n+Math.sin(i*2+a*.7)*Math.cos(n)*.13+Math.sin(i-n*3-a)*Math.cos(n)*.055)),l=i+Math.sin(n*2.2+a)*.24+Math.sin(i*3-n+a*.4)*.075,c=Math.cos(r);return De(Math.cos(l)*c,Math.sin(r),Math.sin(l)*c)}function Ls(e,t){return e.length===0?.5:e.reduce((a,s)=>a+xa(s,t),0)/e.length}function ka(e,t){const a=Nt((e+1)*.7548776662466927+t/(Math.PI*2)),s=Nt((e+1)*.5698402909980532+t/Math.PI);return a<.12?P.minRadius+s*(180-P.minRadius):a<.4?150+s*120:a<.74?230+s*108:310+s*(P.maxRadius-310)}function Ma(e){return e.reduce((t,a)=>(t[a.depth]+=1,t[a.motion]+=1,t[a.population]+=1,t),{near:0,far:0,still:0,swirling:0,field:0,nebula:0})}function Rs(e){const t=P.densityCandidatesPerField,a=new Float64Array(t);let s=0;for(let l=0;l<t;l+=1){const c=wt(l,t,e.candidatePhase),h=xa(e,c);a[l]=h,s+=h}const o=s/P.starsPerNebula,n=[];let i=0,r=a[0];for(let l=0;l<P.starsPerNebula;l+=1){const c=(l+e.sampleOffset)*o;for(;i<t-1&&r<c;)i+=1,r+=a[i];n.push({candidateIndex:i,direction:wt(i,t,e.candidatePhase),density:a[i]})}return n}function Cs(e,t,a){const s=e.densityField,o=va[e.colorFamily],n=s.index;return Rs(s).map(({candidateIndex:r,direction:l,density:c},h)=>{const u=n*P.densityCandidatesPerField+r,m=P.fieldStars+n*P.starsPerNebula+h,d=(c-P.minDensity)/(P.maxDensity-P.minDensity),y=ka(u,a+.37),p=y<=P.nearRadiusMax,g=.62+y/P.maxRadius*.38,f=.78+y/P.maxRadius*.22,b=.9+d*.18,w=h===n*47%P.starsPerNebula,x=w||(h+n*3)%11===0,v=t(),k=t();return{x:l.x*y,y:l.y*y,z:l.z*y,scale:w?P.maxJewelScale:x?(P.minJewelScale+Math.pow(v,.9)*P.nebulaJewelScaleSpan)*f*(.96+d*.08):Math.min(P.maxAmbientScale,(.39+Math.pow(v,1.34)*.44)*b*g),colorIndex:w?0:x?Ke[(n+h)%Ke.length]:o[(e.colorIndex+h)%o.length],depth:p?"near":"far",motion:m%32===0?"still":"swirling",population:"nebula",prominence:x?"jewel":"ambient",nebulaId:e.id,twinkleBand:h%3,rotation:t()*Math.PI*2,brightness:w?.98:x?Math.min(.96,.7+Math.pow(k,.86)*.22+d*.04):Math.min(.9,.13+Math.pow(k,1.18)*.61+d*.13)}})}function ko(e){const t=wa(e.visibleCount,Math.min(P.fieldStars,e.placements.length)),a=U(e.seed^5370206),s=a()*Math.PI*2,o=Array.from({length:t>0?P.nebulaCount:0},(l,c)=>ba(e.seed,c)),n=e.placements.slice(0,t).map((l,c)=>{const h=Fs(c,t,s+1.137),u=Ls(o,h),m=ka(c,s+2.17),d=m<=P.nearRadiusMax?"near":"far",y=c%32===0?"still":"swirling",p=d==="near"?.24:.15,g=a(),f=l.scale*p*(.82+g*.38),b=.62+m/P.maxRadius*.38,w=.78+m/P.maxRadius*.22,x=c%211===0,v=x||c%11===3,k=x?P.maxJewelScale:v?(P.minJewelScale+Math.pow(g,.9)*P.fieldJewelScaleSpan)*w:d==="near"?Math.min(P.maxAmbientScale,Math.max(.48,f*2.32))*b:Math.min(.8,Math.max(.4,f*2.55))*b,M=a(),S=a();return{x:h.x*m,y:h.y*m,z:h.z*m,scale:k,colorIndex:x?0:v?Ke[Math.floor(M*Ke.length)]:Gt[Math.floor(M*Gt.length)],depth:d,motion:y,population:"field",prominence:v?"jewel":"ambient",twinkleBand:c%3,rotation:a()*Math.PI*2,brightness:x?.985:v?.74+Math.pow(S,.84)*.2:Math.min(.9,.1+Math.pow(S,1.5)*.7+u*.1)}}),i=o.map((l,c)=>{const h=Ps[c],u=va[h];return{id:`nebula-${c+1}`,densityField:l,colorFamily:h,colorIndex:Math.floor(a()*u.length)}}),r=[...n,...i.flatMap(l=>Cs(l,a,s))];return{seed:e.seed,theme:e.theme,appearance:"direct sky",stars:r,nebulae:i,counts:Ma(r)}}function Mo(e,t){return e==="stars"||e==="subsurface"?1:t==="dawn"?.42:t==="dusk"?.5:1}function So(e,t){if(t.viewLayer==="stars")return e;const a={night:.08,dusk:.5,dawn:.56,day:.93}[t.time],s={stars:0,sky:.01,air:.03,surface:.02,subsurface:.82}[t.viewLayer],o={clear:0,scattered:.035,broken:.13,overcast:.31}[t.clouds],n=t.precipitation==="none"?0:.16,i=Math.max(0,8-t.visibility)*.018,r=t.viewLayer==="subsurface"?Math.max(0,t.seaState-2)*.018:0,l=a+s+o+n+i+r,c=Math.min(.997,t.viewLayer==="subsurface"?Math.max(l,t.subsurfaceOptics?.starThreshold??1):l),h=t.viewLayer==="subsurface"?1:t.time==="dawn"?.86:t.time==="dusk"?.84:1,u=Math.min(c,h),m=wa(t.maximumVisible,e.stars.length),d=t.precipitation==="none"&&t.clouds!=="overcast"&&t.time!=="day",y=t.viewLayer==="subsurface"?t.subsurfaceOptics?.activeBodyVisible&&t.subsurfaceOptics.nebulaTransmission?e.nebulae.slice(0,1):[]:d?e.nebulae:[],p=new Set(y.map(v=>v.id)),g=e.stars.filter(v=>v.y>0),b=(t.viewLayer==="subsurface"&&(!t.subsurfaceOptics?.surfaceApertureOpen||!t.subsurfaceOptics.activeBodyVisible)?[]:g.filter(v=>v.population==="field"||v.nebulaId!==void 0&&p.has(v.nebulaId))).filter(v=>v.brightness>=u).sort((v,k)=>k.brightness-v.brightness).slice(0,m).flatMap(v=>{if(t.viewLayer!=="subsurface")return[v];const k=Wa(v);if(!k)return[];const M=Math.hypot(v.x,v.y,v.z);return[{...v,x:k.x*M,y:k.y*M,z:k.z*M,scale:v.scale*(.72+(t.subsurfaceOptics?.transmittance??0)*.28),brightness:v.brightness*(.42+(t.subsurfaceOptics?.transmittance??0)*.58)}]}),w=new Set(b.flatMap(v=>v.nebulaId?[v.nebulaId]:[])),x=y.filter(v=>w.has(v.id));return{...e,appearance:t.viewLayer==="subsurface"?"direct through the water surface":"direct sky",stars:b,nebulae:x,counts:Ma(b)}}function ce(e,t){const a=Math.sin(e.x*12.9898+e.y*78.233+e.z*37.719+e.rotation*19.19+t)*43758.5453;return a-Math.floor(a)}const Sa=.34;function Is(e){const t=new Tt(.82,0),a=new Tt(P.haloRadius,0),s=t.getAttribute("position"),o=a.getAttribute("position"),n=new Float32Array((s.count+o.count)*3);n.set(s.array),n.set(o.array,s.count*3);const i=new Float32Array(s.count+o.count);i.fill(1,s.count);const r=new aa;if(r.name="paired-octahedral-star-core-and-halo",r.setAttribute("position",new Re(n,3)),r.setAttribute("aFacetHalo",new Re(i,1)),r.computeVertexNormals(),t.dispose(),a.dispose(),e){const l=r.getAttribute("normal"),c=new Float32Array(n.length+36);c.set(n);const h=new Float32Array(c.length);h.set(l.array);const u=new Float32Array(i.length+12);u.set(i);const m=[-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0];for(let d=0;d<2;d++){const y=d===0?e.bloomRadius:e.diffuseRadius;for(let p=0;p<m.length;p++)c[n.length+d*18+p]=m[p]*y;for(let p=0;p<6;p++)h[n.length+d*18+p*3+2]=1;u.fill(d+2,i.length+d*6,i.length+(d+1)*6)}r.setAttribute("position",new Re(c,3)),r.setAttribute("normal",new Re(h,3)),r.setAttribute("aFacetHalo",new Re(u,1))}return r}function Ts(e){return new Je({uniforms:ja.merge([Ua.fog,{uTime:{value:0},uFacetSampling:{value:1}},...e?[{uAtmosphere:{value:new ee(e.intensity,e.bloomIntensity,e.bloomRadius,e.edgeSoftness)},uDiffuseAtmosphere:{value:new kt(e.diffuseIntensity,e.diffuseRadius)},uAtmosphereDetail:{value:new D(e.irregularity,e.chromaticVariance,e.twinkleAmount)}}]:[]]),vertexShader:`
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
      ${e?`
      attribute vec4 aAtmosphereProfile;
      varying vec4 vAtmosphereProfile;
      varying vec2 vAtmosphereUv;
      uniform vec4 uAtmosphere;
      uniform vec2 uDiffuseAtmosphere;
      uniform vec3 uAtmosphereDetail;
      `:""}
      #include <fog_pars_vertex>
      ${Ms}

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
        ${e?`
        vAtmosphereProfile = aAtmosphereProfile;
        vAtmosphereUv = position.xy / (aFacetHalo > 2.5 ? uDiffuseAtmosphere.y : uAtmosphere.z);
        if (aFacetHalo > 1.5) {
          // The very same pulse and wander locate each decoration. Added
          // surfaces have no independent position, orbital path or clock.
          vec4 center = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          center.xyz += shift;
          mvPosition = modelViewMatrix * center;
          float radiusFactor = aFacetHalo < 2.5 ? ${Sa} : 1.0;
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
      ${e?`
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
        ${e?"if (vFacetHalo <= 1.5)":""} {
          float facetLight = 0.42 + abs(vViewNormal.z) * 0.58;
          // The second octahedral skin is a visible native-colour crystalline
          // flash, not a soft sprite or white bloom. It shares the core's depth,
          // instance, and slow twinkle, so the complete canopy remains one draw.
          float shell = step(0.5, vFacetHalo);
          float layerLight = mix(facetLight, 0.54 + abs(vViewNormal.z) * 0.32, shell);
          float layerAlpha = mix(
            clamp(vAlpha, 0.0, 1.0),
            clamp(vAlpha * ${P.haloAlphaFactor.toFixed(2)}, 0.0, ${P.maxHaloAlpha.toFixed(2)}),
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
        ${e?`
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
          float drift = ${e.twinkleAmount>0?"1.0 + sin(uTime * 0.11 + variation * 6.28318530718) * uAtmosphereDetail.z":"1.0"};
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
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,fog:!0,blending:_a,toneMapped:!1})}function Bs(e,t,a,s){if(e.stars.length===0)return[];const o=Is(s),n=new Float32Array(e.stars.length*4),i=new Float32Array(e.stars.length*4),r=new Float32Array(e.stars.length);if(o.setAttribute("aTwinkleProfile",new Se(n,4)),o.setAttribute("aShiftProfile",new Se(i,4)),o.setAttribute("aBaseAlpha",new Se(r,1)),s){const f=As(e,s),b=new Float32Array(e.stars.length*4);f.forEach((w,x)=>b.set([w.classIndex,w.strength,w.shape,w.variation],x*4)),o.setAttribute("aAtmosphereProfile",new Se(b,4))}const l=Ts(s),c=new Ea(o,l,e.stars.length);c.name="distant-faceted-star-points",c.frustumCulled=!1;const h=new ye,u=new xt,m=new ta,d=new D,y=new D,p=new R,g=ya[e.theme];return e.stars.forEach((f,b)=>{const w=b*4,x=ce(f,.17);n[w]=f.rotation+ce(f,2.31)*Math.PI*2,n[w+1]=P.minTwinkleHz+x*(P.maxTwinkleHz-P.minTwinkleHz),n[w+2]=.18+ce(f,4.91)*(P.maxTwinkleAmplitude-.18),n[w+3]=.1+ce(f,7.73)*(P.maxPulseAmplitude-.1),i[w]=ce(f,9.17)*Math.PI*2,i[w+1]=ce(f,10.37)*Math.PI*2,i[w+2]=P.minShiftHz+ce(f,11.21)*(P.maxShiftHz-P.minShiftHz),i[w+3]=f.motion==="swirling"?P.minShiftWorldUnits+ce(f,12.43)*(P.maxShiftWorldUnits-P.minShiftWorldUnits):0;const v=f.prominence==="jewel"?.1:0;r[b]=a*Math.min(.98,v+(f.population==="nebula"?.39+f.brightness*.57:.34+f.brightness*.58)),y.set(f.x,f.y,f.z),m.set(f.rotation,f.rotation*.61,f.rotation*1.37),u.setFromEuler(m),d.set(f.scale,f.scale*.94,f.scale*.86),h.compose(y,u,d),c.setMatrixAt(b,h),c.setColorAt(b,p.setHex(g[f.colorIndex%g.length]))}),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.renderOrder=-20,t.add(c),[{mesh:c,material:l,culling:new ks(c,Sa)}]}function Ao(e,t,a,s=1){const o=new qa;o.name="procedural-starfield",e.add(o);const n=a?ga(a):void 0,i=n?.enabled&&n.intensity>0&&t.appearance==="direct sky"?n:void 0,r=Bs(t,o,s,i),l=t.nebulae;return{root:o,plan:t,starBatches:r,nebulae:l}}function zo(e,t,a,s){if(!e)return;const o=a?0:Math.max(0,t);s&&e.root.position.copy(s),e.starBatches.forEach(n=>{n.material.uniforms.uTime.value=o})}function Po(e,t,a){if(!e)return;const s=Math.min(1.8,a||1);for(const o of e.starBatches)o.material.uniforms.uFacetSampling.value=t/s}function Fo(e,t){if(e)for(const a of e.starBatches)a.culling.prepare(t)}function Lo(e){const t=e.appearance==="direct through the water surface"?" These are direct refracted sightlines through the water surface, not reflections.":"";return`${e.stars.length} brightness-qualified, artistically enlarged faceted lights spanning radically layered near and far depth, forming one continuous sky-covering white-dominant crystalline canopy with restrained pale cyan, lavender, rose, peach, mint, gold, and jewel-color accents. Abundant irregular glints and occasional larger white jewel facets each carry a visible native-color angular halo; ${e.counts.nebula} clustered points overlap across ${e.nebulae.length} real irregular low-frequency harmonic density and luminance fields without separate oval panels, painted clouds, radial kernels, hard islands, or empty gaps. Exuberant independent non-flashing scintillation, strong size breathing, and emphatic bounded non-orbital positional wandering honor reduced-motion preferences without loops, trails, lines, or curls, while scene depth and atmospheric fog keep the canopy behind clouds, waves, vessels, and aircraft.${t}`}function Aa(e,t){const{sharedAxis:a,sampleOffset:s,tangent:o}=ba(e,0),n=a.x<0?-1:1,i=t===void 0?null:we(e,t),r=U(i?.seed??e),l=n*(i?i.inclination:.34+.46*Math.abs(a.y)),c=new D(n*(.08+.075*s),.095+.061*o.y,-1).normalize();i&&c.set(.72*(r()-.5),.033+.41*r(),-1).normalize();const h=new D(-Math.sin(l),Math.cos(l),0),u=new D().crossVectors(c,h).normalize();h.crossVectors(u,c);const m=new Bt().set(u.x,u.y,u.z,h.x,h.y,h.z,-c.x,-c.y,-c.z),d=new D(-n*(.204+.08*s),.17+.039*a.z,-1).normalize();i&&d.copy(c).addScaledVector(u,(r()<.5?-1:1)*(.15+.65*r())).addScaledVector(h,.22+.33*r()).normalize();const y=d.dot(h);y<.2&&d.addScaledVector(h,.2-y).normalize();const p=new D(n,i?Math.tan(Math.PI*(r()-.5)):.33+.28*a.z,0),g=new D().crossVectors(p,d).normalize();p.crossVectors(d,g);const f=new Bt().set(p.x,p.y,p.z,g.x,g.y,g.z,-d.x,-d.y,-d.z);return{basis:m,satellite:f,phase:i?r():.5+.5*a.z}}const za=`
  uniform mat3 galacticBasis;
  uniform mat3 companionBasis;
  uniform float discPhase;
  // At twilight only the brightest structures survive. Clouds and the
  // atmosphere in the ordinary Sky still control line-of-sight visibility.
  float spaceExposure(float chart) {
    return dot(hour,vec4(.36,.14,.44,1.))*chart + (1.-chart)*hour.w*.82;
  }
`,Ds=za+`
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
`;function Pa(e){const t=U(V(e.seed,"disc")),a=2+Math.floor(3*t()),s=1.59+.68*e.depth+.21*t(),o=(.23+.22*t())*Math.sign(e.winding),n=2*Math.PI*t(),i=.69+1.84*t(),r=(.046+.097*t())*e.thickness;return{arms:a,observer:s,pitch:o,phase:n,opticalDepth:i,scaleHeight:r}}const Ie=[6,12,12,12],Te=256;function Fa(e){const{arms:t,observer:a,pitch:s,phase:o,opticalDepth:n}=e,i=[0,.39*a,a,a+.93,a+4.5],r=1/Math.tan(s),l=ft.toHalfFloat,c=new Uint16Array(Te*Ie.length*4);for(let u=0;u<Te;u++){const m=(u+.5)*2*Math.PI/Te,d=Math.sin(m),y=Math.cos(m);for(let p=0;p<Ie.length;p++){const g=(i[p+1]-i[p])/Ie[p];let f=0,b=0,w=0,x=0;for(let k=0;k<Ie[p];k++){const M=i[p]+(k+.5)*g,S=M*d,L=a-M*y,A=Math.sqrt(S*S+L*L);if(A>=4.5)break;const F=g*Math.exp(-A)*Math.min(1,(4.5-A)*2),z=A*A,C=F*z/(z+.16),I=t*(Math.atan2(S,L)-.5*r*Math.log(z+.09))+o,B=.5+.5*Math.cos(I),W=.5+.5*Math.cos(I-Math.sign(s)*.61),T=C*(.23+2.25*B**4),O=C*(.14+2.95*W**3);f+=F,b+=O,w+=T,x+=M*(F+T+O)}const v=(p*Te+u)*4;c[v]=l(f),c[v+1]=l(b),c[v+2]=l(n*w),c[v+3]=l(x/(f+b+w||1))}}const h=new St(c,Te,Ie.length,At,ra);return h.name="galactic-sightlines",h.wrapS=Ye,h.minFilter=h.magFilter=zt,h.generateMipmaps=!1,h.needsUpdate=!0,h}const $t=new WeakMap;function La(e,t,a){let s=$t.get(e);s||(s=new Map,$t.set(e,s));let o=s.get(t.seed);if(!o){const i=Pa(t);o={profile:i,columns:Fa(i),users:0},s.set(t.seed,o)}o.users++;const n=()=>{a.removeEventListener("dispose",n),--o.users===0&&(s.delete(t.seed),o.columns.dispose())};return a.addEventListener("dispose",n),o}const We={enabled:!0,backgroundNoiseOpacity:.045,backgroundNoiseScale:5.5,twilightWarmth:1};function Xe(e,t,a,s){return Number.isFinite(e)?Math.max(t,Math.min(a,e)):s}function Ws(e,t=We){return t.enabled?Xe(t.backgroundNoiseOpacity,0,.08,.045)*{night:1,dusk:.45,dawn:.4,day:.16}[e]:0}function Ra(e,t,a=We){if(!a.enabled||e!=="dawn"&&e!=="dusk"||!Number.isFinite(t))return 0;const s=Math.max(0,(t-.004)/.052),o=Xe((s-.08)/.24,0,1,1);return(1-o*o*(3-2*o))*Xe(a.twilightWarmth,0,1,1)}const Ca={light:{dawn:[7438747,12623786,15779753],day:[6592445,10406105,15262925],dusk:[6776454,11700894,15054239],night:[4476275,6451090,8229276]},dark:{dawn:[3420239,7757427,11171183],day:[4419216,8760766,13030350],dusk:[2697030,6311276,10185077],night:[2238275,3620195,5072240]}},Os={light:{dawn:[7049916,15775149,16770749],dusk:[5989784,14650510,16763015]},dark:{dawn:[5599127,13933731,16308658],dusk:[4738176,13334919,16101241]}};function Ia(e,t,a,s,o=We){const n=Ra(a,s,o);if(!n||a!=="dawn"&&a!=="dusk")return e;const i=Os[t][a];return e.map((r,l)=>new R(r).lerp(new R(i[l]),n).getHex())}function qs(e,t,a=.004,s=!1){const o=e==="light",n=t==="night",[i,r,l]=Ia(Ca[e][t],e,t,a),c=new R(r).lerp(new R(i),n?.36:.19).lerp(new R(l),n?.06:t==="day"?.18:.47),h=n?o?.21:.06:t==="day"?o?.42:.26:o?.32:.19,u=n?.4:o?1.03:.84,m=new R(1,1,1).lerp(c,n?.1:.25).multiplyScalar(u);n&&(m.r*=.75,m.b*=1.33,c.b*=1.27);const d=n?o?.235:.065:(o?.19:.09)+(s?{dawn:.37,day:.44,dusk:.26}[t]:0),y=c.multiplyScalar(d);return{key:m,fill:y,transmission:h,exposure:u}}function Ro(e,t,a,s,o){const[n,i,r]=s.map(f=>new R(f)),l=t==="day",c=new R(e==="dark"?2185607:5279681),h=new R(l?e==="light"?10077914:8301504:t==="dawn"?e==="light"?11056855:7768763:e==="light"?10917822:6840209),u=new R(t==="dawn"?e==="light"?16761006:14913689:e==="light"?16750214:14113399),m=new R(t==="dawn"?e==="light"?8427204:5861282:e==="light"?6451614:4279417),d=new R(l?16774620:t==="dawn"?e==="light"?16768932:16499592:e==="light"?16756066:15895367),y=new R(l?16776692:16774332),p=l?1-J.smoothstep(a,.008,.024):Ra(t,a),g=Math.hypot(o.x,o.z)||1;return(f,b,w,x)=>{const v=Math.max(0,w),k=(b*o.x+x*o.z)/(g*(Math.hypot(b,x)||1)),M=J.smoothstep(v,0,l?.19:.25),S=J.smoothstep(v,l?.1:.052,l?.89:.49);if(f.copy(r).lerp(i,M).lerp(n,S),l){const I=Math.exp(-((v-.39)**2)/.063);f.lerp(c,p*.79*I)}const L=1-J.smoothstep(v,.015,l?.39:.32);f.lerp(h,p*L*.81*(1-k)*.5);const A=J.smoothstep(k,-.24,1);if(!l){const I=Math.exp(-((v-.135)**2)/.006);f.lerp(u,p*(.29+.42*A)*I);const B=1-J.smoothstep(v,.031,.121);f.lerp(m,p*B*(1-A)*.84)}const F=Math.exp(-((v-.042)**2)/(l?.024:.008));f.lerp(d,p*(l?.28:.53)*A*F);const z=Math.max(0,1-(b*o.x+w*o.y+x*o.z)),C=.36/(1+26*z)+.51/(1+289*z);return f.lerp(y,p*C)}}function me(e){return e-Math.floor(e)}function he(e,t,a){e=me(e*.1031),t=me(t*.1031),a=me(a*.1031);const s=e*(t+33.33)+t*(a+33.33)+a*(e+33.33);return e+=s,t+=s,a+=s,me((e+t)*a)}function dt(e,t,a){const s=Math.floor(e),o=Math.floor(t),n=Math.floor(a),i=u=>u*u*(3-2*u),r=i(me(e)),l=i(me(t)),c=i(me(a)),h=(u,m,d)=>u+(m-u)*d;return h(h(h(he(s,o,n),he(s+1,o,n),r),h(he(s,o+1,n),he(s+1,o+1,n),r),l),h(h(he(s,o,n+1),he(s+1,o,n+1),r),h(he(s,o+1,n+1),he(s+1,o+1,n+1),r),l),c)}const Kt=new Map;function Co(e,t,a=We){const s=Ws(t,a);if(s===0)return;const o=Xe(a.backgroundNoiseScale,2,12,5.5),n=e.getAttribute("position"),i=e.getAttribute("color"),r=e instanceof Ha&&e.parameters.radius===330&&o===We.backgroundNoiseScale?e.parameters.detail:-1,l=r===3||r===20,c=l?Kt.get(r):void 0,h=l&&!c?new Float32Array(n.count):void 0;for(let u=0;u<n.count;u++){let m=c?.[u];if(m===void 0){const y=Math.hypot(n.getX(u),n.getY(u),n.getZ(u))||1,p=n.getX(u)/y*o,g=n.getY(u)/y*o,f=n.getZ(u)/y*o,b=dt(p,g,f)*.7+dt(p*2.07+13.7,g*2.07+5.1,f*2.07+9.3)*.26+dt(p*6.1+3.2,g*6.1+11.4,f*6.1+4.7)*.04;m=Math.fround(b*2-1),h&&(h[u]=m)}const d=1+m*s;i.setXYZ(u,i.getX(u)*d,i.getY(u)*d,i.getZ(u)*d)}h&&Kt.set(r,h),i.needsUpdate=!0}const Es=`
  uniform highp sampler2D vistaProbe;
  vec3 vistaRadiance(vec3 ray){
    vec2 uv=vec2(.5+.159154943*atan(ray.x,-ray.z+1e-7),.5+.318309886*asin(clamp(ray.y,-1.,1.)));
    return textureLod(vistaProbe,uv,0.).rgb;
  }
`,Ta=new WeakMap;function Io(e,t){Ta.set(e,t)}function _s(e){return Ta.get(e)}const Ae=96,Oe=48,ge=new Float32Array(Ae*Oe*3);for(let e=0;e<Oe;e++){const t=Math.PI*((e+.5)/Oe-.5),a=Math.cos(t);for(let s=0;s<Ae;s++){const o=2*Math.PI*((s+.5)/Ae-.5),n=3*(e*Ae+s);ge[n]=a*Math.sin(o),ge[n+1]=Math.sin(t),ge[n+2]=-a*Math.cos(o)}}const js={agate:11175139,ocean:1478316,caldera:11622229,basalt:9799823,frost:8638433,ochre:15309144,jet:4940492};function Us(e){const{chartSeed:t,skySeed:a,region:s,sun:o,moon:n,pigments:i}=e,{seed:r,depth:l}=we(t,a),c=V(r,s,"orbit"),{plan:h,frame:u,views:m}=ys(us(c,l),c,l,o,n),d=gt(h);if(d.length)throw Error("Invalid orbit after framing "+d.join(","));const y=u.y,p=m.map(({direction:f,angularRadius:b,extent:w},x)=>{const v=V(c,"body",x),k=U(v),M=x?h.moons[x-1].body:h.primary,S=ds(h,x,k),L=ms(v,S,h,x),A=new R(js[S]).lerp(new R(i[x?5:2]),.08+.21*k()).lerp(new R(i[6]),k()*.13).lerp(new R(L.tint),.6),F=Math.sqrt(ve*M.mass/M.radius**3),z=f.clone().cross(new D(0,1,0)).normalize(),C=z.clone().cross(f),I=Math.atan2(-y.dot(z),y.dot(C));return{direction:f,seed:v,terrain:S,profile:L,ringed:M.ringOuter>0,angularRadius:b,extent:w,dye:A,spinRate:M.spinRate-h.observer.rate,ringRate:F,ringOuter:M.ringOuter,axialTilt:.09+.54*k(),roll:I+.34*(k()-.5)}}),g=vs(h,c,o,n,p);return{plan:h,frame:u,views:m,worlds:p,comet:g}}function Hs(e,t){const{sun:a,moon:s,chartSeed:o,theme:n,time:i,fog:r,pigments:l}=e,c=Us(e),{worlds:h}=c,u=i==="night",m=i==="dawn"||i==="dusk",d=h.map(G=>({direction:G.direction,dye:G.dye,width:1/Math.max(.002,4*(1-Math.cos(G.angularRadius))),gain:.28+.72*Math.max(0,-G.direction.dot(a))})),[y,p,g]=Ia(Ca[n][i],n,i,r).map(G=>new R(G)),f=we(o,e.skySeed),b=new R(f.blue).offsetHSL(f.hueShift,0,0).lerp(new R(l[2]),.11),w=new R(f.core).offsetHSL(f.hueShift,0,0).lerp(new R(l[6]),.11),x=new R(u?12704511:m?16760710:16774618),{basis:v}=Aa(o,e.skySeed),k=v.elements,M=u?s:a,S=1-.82*J.smoothstep(r,.005,.055),L=S*(u?.62:m?2.05:3.2)*J.smoothstep(M.y,-.18,.06),A=t?.profile??Pa(f),F=t?.columns??Fa(A),{width:z,height:C}=F.image,I=F.image.data,B=ft.fromHalfFloat,W=(n==="light"?1.12:.97)*(u?.135:m?.2:.12)*S,T=new Uint16Array(Ae*Oe*4),O=new R,N=ft.toHalfFloat;for(let G=0,de=0;G<ge.length;G+=3,de+=4){const fe=ge[G],te=ge[G+1],ae=ge[G+2],H=Math.abs(te),se=fe*k[1]+te*k[4]+ae*k[7],qe=fe*k[0]+te*k[3]+ae*k[6],Ee=-(fe*k[2]+te*k[5]+ae*k[8]);let pe=0,oe=0;const _e=1-J.smoothstep(Math.abs(se)/f.thickness,.27,.63);if(_e>0){const ne=Math.atan2(qe,Ee)/(2*Math.PI),E=Math.floor((ne-Math.floor(ne))*z)%z,_=1/Math.sqrt(1-se*se),q=Math.abs(se)*_/A.scaleHeight;for(let le=C-1;le>=0;le--){const ie=4*(le*z+E),xe=q*B(I[ie+3]),Qe=Math.exp(-.685*xe),Ft=_*B(I[ie+2])*Qe*Qe;le===1&&(pe+=Math.max(0,Ee)*Math.exp(-8.4*Math.hypot(qe,1.38*se))*2);const Lt=Math.exp(-.51*Ft),Rt=Math.exp(-1.18*Ft);pe=Lt*(Lt*pe+.36*_*B(I[ie])*Math.exp(-.53*xe)),oe=Rt*(Rt*oe+.74*_*B(I[ie+1])*Qe)}}const je=Math.max(0,fe*M.x+te*M.y+ae*M.z);let ze=0,Pe=0,Ue=0;for(let ne=0;ne<d.length;ne++){const{direction:E,dye:_,width:q,gain:le}=d[ne],ie=1-(1-fe*E.x-te*E.y-ae*E.z)*q;if(ie<=0)continue;const xe=W*ie*ie*ie*le;ze+=xe*_.r,Pe+=xe*_.g,Ue+=xe*_.b}O.copy(p).lerp(y,H).lerp(g,(1-H)**5);const Fe=te<0?.26:.91,Le=L*(.16*je**8+.84*je**170),Ze=W*_e/(1+pe+oe),be=W*.05+Ze*pe,re=W*.05+Ze*oe;T[de]=N(Fe*O.r+Le*x.r+be*w.r+re*b.r+ze),T[de+1]=N(Fe*O.g+Le*x.g+be*w.g+re*b.g+Pe),T[de+2]=N(Fe*O.b+Le*x.b+be*w.b+re*b.b+Ue),T[de+3]=N(1)}t||F.dispose();const $=new St(T,Ae,Oe,At,ra);return $.name="celestial-radiance",$.wrapS=Ye,$.minFilter=$.magFilter=zt,$.generateMipmaps=!1,$.needsUpdate=!0,{probe:$,...c,direction:h[0].direction}}const Xt=new WeakMap;function To(e,t,a){let s=Xt.get(e);s||(s=new Map,Xt.set(e,s));const o=t,n=[o.region,o.time,o.theme,o.fog,o.chartSeed,o.skySeed,...o.pigments,...o.sun,...o.moon].join("/");let i=s.get(n);if(!i){const l=La(e,we(o.chartSeed,o.skySeed),a);i={users:0,vista:Hs(o,l)},s.set(n,i)}i.users++;function r(){a.removeEventListener("dispose",r),--i.users===0&&(i.vista.probe.dispose(),s.delete(n))}return a.addEventListener("dispose",r),i.vista}function Vs(){const e=new ee;let t=0;return{swell:e,sampleOrbit:void 0,get value(){return t},set value(a){t=a,this.sampleOrbit?.(a),e.set(Math.sin(a*.151),Math.sin(a*.233),Math.sin(a*.317),Math.sin(a*.097))}}}const Pt=`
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
`,Gs=Pt+`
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
`,Jt=[new URL(""+new URL("sky-clouds-dgLmYZ3K.jpg",import.meta.url).href,import.meta.url).href,new URL(""+new URL("sky-cirrus-XV_hlHDn.jpg",import.meta.url).href,import.meta.url).href],Yt=[{count:42,width:1.04,height:.66,depth:840,period:28},{count:76,width:.61,height:.38,depth:496,period:24},{count:94,width:.36,height:.18,depth:267,period:19}],Ba=new Va(1,1,9,7),Ns=Array.from(Ba.index.array).filter((e,t)=>{const a=Math.floor(t/6);return a!==0&&a!==8&&a!==54&&a!==62});function $s(e,t,a,s){const o=.6048*s,n=e*(.741+.0445*a),i=t*(.586+.074*o+.071*a),r=.165*(o+.075*a);return Math.hypot(n,i,r)+.002}function Ks(e,t,a){const s=t.elements,o=a?.viewport,n=a&&o&&o.w>0?Math.max(-1,2*(-4-o.y)/o.w-1):-1,i=a&&o&&o.w>0?Math.min(1,2*(a.height+4-o.y)/o.w-1):1;for(let r=0;r<4;++r){const l=r>>1,c=r&1?-1:1,h=r<2?1:r===2?-n:i,u=e[r].set(c*s[l]+h*s[3],c*s[l+4]+h*s[7],c*s[l+8]+h*s[11],c*s[l+12]+h*s[15]),m=Math.hypot(u.x,u.y,u.z);m>1e-12?(u.multiplyScalar(1/m),u.w=Math.max(0,u.w)*(4/302)+1e-4):u.set(0,0,0,1)}}function Xs(e,t,a,s=we(e,e)){const o=new la;o.setIndex(Ns),o.setAttribute("position",Ba.getAttribute("position").clone());const n=Yt.reduce((d,y)=>d+y.count,0),i=new Float32Array(n*4),r=new Float32Array(n*4),l=new Float32Array(n*4),c=new Float32Array(n*4),h=Math.PI*(3-Math.sqrt(5));let u=0;for(const[d,y]of Yt.entries()){const p=d+2,g=U(V(e,t,p,"air")),{depth:f,inclination:b}=s,w=6.283*g(),x=y.depth*(1+(f-.5)*(.84-.42*p)),v=1+(f-.5)*.61,k=(g()-.5)*.37+b*.16,M=.93+.19*f*(1-.48*p);for(let S=0;S<y.count;S++,u+=4){const L=S*h+w+(g()-.5)*.32;let A=2*(S+.15+.7*g())/y.count-1;const F=Math.sin(2*L+b*3+w);A=.77*A+.14+(.03+.12*f)*(1-A*A)*F;const z=Math.sqrt(1-A*A);i.set([Math.sin(L)*z,A,-Math.cos(L)*z,1/x],u);const C=k+(g()-.5)*.63,I=.79+.53*g(),B=y.width*I/v,W=(.7+.57*g())*(t==="dawn"?.77:1);r.set([B,y.height*W*v,C,g()>.5?1:-1],u);const T=(p===4?.29:p===3?.49:.65)+.33*g(),O=Math.floor(g()*8);l.set([O,T,(g()-.5)*(1-T),(g()-.5)*(1-T)],u),c.set([y.period*M*(.8+.56*g()),g(),(.61+.85*g())*(.83+.29*f),g()],u)}}const m=new Float32Array(n);for(let d=0;d<n;d++)m[d]=$s(r[4*d],r[4*d+1],c[4*d+2],.69+.6*s.depth);o.setAttribute("cloudRadius",new Se(m,1)),o.instanceCount=n;for(const[d,y]of Object.entries({guide:i,shape:r,source:l,cycle:c}))o.setAttribute(d,new Se(y,4));return o}function Js(e){const t=e.geometry,a=t.instanceCount,s=new la;s.setIndex(t.index),s.setAttribute("position",t.getAttribute("position"));const o=new Ga(new Float32Array(a*16),16,1);o.setUsage(ia);const n=new Float32Array(a*16);for(const[y,p]of["guide","shape","source","cycle"].entries()){const g=t.getAttribute(p).array;for(let f=0;f<a;f++)for(let b=0;b<4;b++)n[16*f+y*4+b]=g[4*f+b];s.setAttribute(p,new Na(o,4,4*y))}const i=t.getAttribute("cloudRadius").array,r=new ye,l=new D,c=Array.from({length:4},()=>new ee),h=new Int32Array(a).fill(-1),u={start:0,count:0};function m(){e.geometry=t}function d(y,p){r.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),Ks(c,r,p),l.setFromMatrixPosition(y.matrixWorld);const g=l.lengthSq()*6;let f=0,b=!1;e:for(let w=0;w<a;++w){const x=16*w,v=n[x+3],k=v/Math.sqrt(1+g*v*v),M=n[x]-l.x*k,S=n[x+1]-l.y*k,L=n[x+2]-l.z*k,A=i[w];for(let F=0;F<4&&A<2;F++){const z=c[F];if(M*z.x+S*z.y+L*z.z+z.w<-A)continue e}if(h[f]!==w){h[f]=w;for(let F=0;F<16;F++)o.array[16*f+F]=n[x+F];b=!0}f++}return b&&(o.clearUpdateRanges(),u.count=f*16,o.updateRanges.push(u),o.needsUpdate=!0),s.instanceCount=f,e.geometry=s,m}return{select:d,dispose:()=>s.dispose()}}const Da=`
  uniform vec2 skyWind;
  uniform float skyClock,nightPaintExposure,nightPaintStrength;
  uniform vec3 skyInk,skyFoil,skyGlaze,skyAccent,skyGold,skyWash;
  varying vec3 vRay;
  varying vec2 vMark,vFace;
  flat varying vec4 vFrame,vWeather;
  varying vec3 vTangent;
  varying vec4 vIrradiance;
  varying float vOpen;
`,Ys=Da+Pt+za+`
  attribute vec4 guide, shape, source, cycle;
  uniform sampler2D skyDensity;
  uniform float fromDeck;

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
      vec2 angular=vec2(.5+atan(ray.x,-ray.z)*.159154943,.5+asin(clamp(ray.y,-1.,1.))*.318309886);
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
`,Zt=Da+Pt+`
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
`;function Zs(e,t,a,s,o,n,i=n.nightPaintExposure.value===1,r=we(a,a)){const l=Xs(a,s,o,r),c=new Je({uniforms:n,vertexShader:Ys,fragmentShader:i?Zt.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);"):Zt,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:na,blendSrc:oa,blendDst:$e,blendSrcAlpha:sa,blendDstAlpha:$e}),h=new Mt(l,c),u=o?null:Js(h);return u&&(t.userData.selectCloudStrip=u.select),h.name="billowing-pigment",h.frustumCulled=!1,h.renderOrder=e.renderOrder+(o?1:1.5),e.add(h),t.addEventListener("dispose",()=>{delete t.userData.selectCloudStrip,u?.dispose(),h.removeFromParent(),l.dispose(),c.dispose()}),h}const Qs=`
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
`,eo=`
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
`,Bo=new URL(""+new URL("sky-fallback-C7wrIhv8.png",import.meta.url).href,import.meta.url).href;function Do(e,t){return e==="stars"?1:t?.32:.68}function Wo(e,t,a,s,o="clear"){if(t==="stars")return 1;if(!a||t==="subsurface"||e==="day")return 0;const n=e==="night"?1:e==="dusk"?.13:.08,i=1-J.smoothstep(s,.009,.034),r={clear:1,cumulus:.66,altocumulus:.66,stratocumulus:.22,stratus:0,nimbostratus:0,cumulonimbus:0}[o];return n*i*r}const Oo={wash:"Watercolor",depth:"Deep light",veils:"High clouds"},qo={tide:"Peacock tide",ember:"Ember sails",iris:"Iris bloom",reef:"Coral reef",orchid:"Orchid dusk",monsoon:"Monsoon",citron:"Citron sun",lagoon:"Blue lagoon"},Qt=new URL(""+new URL("sky-light-DKkEAgfk.png",import.meta.url).href,import.meta.url).href,to=new URL(""+new URL("firmament-teyRUVH1.png",import.meta.url).href,import.meta.url).href,ao={tide:[1129117,1699779,9589245,0,40163,16738453,16767877],ember:[3676519,15745147,16752174,.335,12860984,5466095,16771988],iris:[1190835,12823807,4752636,-.312,6506205,16417988,7995375],reef:[1382248,16737368,51899,.163,11674508,16764746,16758676],orchid:[3216504,16402863,7489279,-.183,10039764,3261933,16757107],monsoon:[1188435,5206760,5428408,.455,1591955,11243251,14614165],citron:[1586003,16758318,9102940,-.427,1673578,15687245,16774316],lagoon:[597346,3969535,57277,.071,1135052,11359211,16750996]};function Eo(e,t){return t==="dawn"?"reef":t==="dusk"?"ember":e==="ocean"?"iris":"tide"}function so(e,t=!1,a=!1){const n=t?4:1,i=new Uint8Array(256*128*n);for(const{x:l,y:c,z:h,brightness:u,population:m,colorIndex:d}of e){if(m!=="nebula"||u<=0)continue;const y=Math.hypot(l,h);if(y===0&&c===0)continue;const p=(.5+Math.atan2(l,-h)/(2*Math.PI))*256-.5,g=(.5+Math.atan2(c,y)/Math.PI)*128-.5,f=Math.floor(p),b=Math.floor(g),w=t?zs(a?"light":"dark",d):0,x=w>>16,v=w>>8&255,k=w&255,M=Math.min(1,Math.max(0,x-k)/48),S=Math.min(1,Math.max(0,Math.max(v,k)-x)/48),L=Math.min(1,Math.max(0,Math.min(x,k)-v)/38),A=u*173/Math.max(.32,y/Math.hypot(y,c));for(let F=0;F<2;F++)for(let z=0;z<2;z++){const C=n*(J.clamp(b+F,0,127)*256+(f+z&255)),I=(1-Math.abs(f+z-p))*(1-Math.abs(b+F-g))*A;i[C]=Math.min(255,i[C]+Math.round(I)),t&&(i[C+1]=Math.min(255,i[C+1]+Math.round(I*M)),i[C+2]=Math.min(255,i[C+2]+Math.round(I*S)),i[C+3]=Math.min(255,i[C+3]+Math.round(I*L)))}}const r=new St(i,256,128,t?At:$a);return r.wrapS=Ye,r.magFilter=zt,r.minFilter=Ka,r.generateMipmaps=!0,r.needsUpdate=!0,r}const oo=`
  varying vec3 celestialRay;
  uniform sampler2D skyBrush, skyLight, skyDensity;
  uniform vec2 skyWind;
  uniform vec3 skyInk, skyWash, skyFoil, skyGlaze, skyAccent, skyGold;
  uniform float skyShift, nightPaintStrength, nightPaintExposure, skyApplied, skyTransmission;
`,no=`
  // A wet edge catches pigment as water leaves the wash. The transitions
  // sit inside one another, so a gap in one reveals several thinner colours.
  vec3 glaze(vec3 base, vec3 pigment, float field, float load) {
    float fill=smoothstep(-.31,.32,field);
    float pool=1.-smoothstep(.0,.09,abs(field+.038));
    vec3 stained=mix(base,pigment,load*(.86*fill+.14*smoothstep(-.084,.012,field)));
    return stained*(1.-.104*pool*load);
  }
  vec3 atmosphere(vec2 p, vec3 look) {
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
    float gleam=textureLod(skyDensity,p,2.27).r;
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

`;function _o(e,t,a,s,o,n,i,r,l,c,h="wash",u=!1,m,d=!1,y=0,p,g=.004,f=y,b=!1){const w=Vs();e.userData.skyClock=w;const x=s===1,v=x||b,k=u&&!x&&l!=="night";if(typeof document>"u"||!k&&!t&&!d)return;const[M,S,L,A,F,z,C]=ao[i],I=V(y,i,l,h),B=U(I),W=new D(B(),B(),B()),T={value:null},O={value:null},N=Jt.map(()=>({value:null})),$=d?null:so(r,!0,a);$&&e.addEventListener("dispose",()=>$.dispose());const G={value:0},de=new ee(+(l==="dawn"),+(l==="day"),+(l==="dusk"),+(l==="night")),fe=m?.clone().normalize()??new D(-.58,.74,.34).normalize(),te={wash:.95,depth:.58,veils:1.19}[h],ae=qs(a?"light":"dark",l,g,x),H=we(f,y),se=Aa(f,y),{depth:qe,separation:Ee,thickness:pe}=H,oe=(E,_,q)=>new R(E).offsetHSL(H.hueShift,0,0).lerp(new R(_),.11).multiplyScalar(q),_e=.69+.6*qe,je=U(V(H.seed,"satellite")),{scale:ze,ratio:Pe,arms:Ue,bar:Fe,family:Le}=H.companion,be={skyRelief:{value:new ee(1/pe,Ee,_e,.67+.77*je())},orbitShape:{value:new ee(1/ze,1/(ze*Pe),H.winding,Ue)},companionProfile:{value:new D(Le,Fe,1/Math.sqrt(Pe))},gasBlue:{value:oe(H.blue,L,1.11)},gasCool:{value:oe(H.cool,S,1.17)},gasWarm:{value:oe(H.warm,z,1.21)},gasCore:{value:oe(H.core,C,1.08)},deepInk:{value:new R(H.ink).offsetHSL(H.hueShift,0,0).multiplyScalar(.98)},galacticBasis:{value:se.basis},companionBasis:{value:se.satellite},discPhase:{value:se.phase},skyKey:{value:ae.key},skyFill:{value:ae.fill},skyWind:{value:new kt(c.driftX,c.driftZ)},skyClock:w,skySwell:{value:w.swell},skyBrush:T,skySeed:{value:W},skySun:{value:fe},hour:{value:de},skyInk:{value:new R(M).lerp(new R(H.ink),.33)},skyWash:{value:new R(S)},skyFoil:{value:new R(L)},skyGlaze:{value:new R(F)},skyAccent:{value:new R(z)},skyGold:{value:new R(C)},nightPaintExposure:{value:s},nightPaintStrength:{value:d?.62:x?1:k?l==="day"?.38:.45:t*(a?.79:.94)}};if(!d){const E=_s(e),_=x||l==="night"?La(o,H,e):null;e.onBeforeCompile=q=>{E&&(q.uniforms.vistaProbe={value:E}),Object.assign(q.uniforms,be,{discColumns:{value:_?.columns??null},discHeight:{value:_?.profile.scaleHeight??1},skyTransmission:{value:x?ae.transmission:0},skyShift:{value:A+W.x},skyLight:O,skyApplied:G,skyDensity:{value:$}}),q.vertexShader=`varying vec3 celestialRay;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 celestialRay = position;`);const le={wash:no,depth:Qs,veils:eo}[h];q.fragmentShader=oo+Gs+Ds+le+(E?Es:"")+q.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 look=normalize(celestialRay);
        float footprint=max(length(dFdx(look)),length(dFdy(look)));
        float level=clamp(log2(max(1.,950.*footprint)),0.,2.65);
        // Atmospheric paint contributes nothing below the start of its
        // altitude smoothstep. The chart still paints the full sphere.
        if(skyApplied>.5 && (nightPaintExposure>.99 || look.y>.002)) {
          float lon=atan(look.x,-look.z);
          float lat=asin(clamp(look.y,-1.,1.));
          vec2 starUV=vec2(.5+lon*.159154943,.5+lat*.318309886);
          vec2 angular=starUV+current(look);
          vec4 flux=textureLod(skyDensity,starUV,2.73);
          vec3 sky=paintedLight(flux,angular,look,atmosphere(angular,look),level);
          sky=deepSky(sky,look,flux,level);
          ${E?`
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
      `),v&&(q.fragmentShader=q.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);"))},e.customProgramCacheKey=()=>"sky-"+h+(v?"-display":"")+(E?"-vista":"")}const re=p&&Zs(p,e,I,l,d,{...be,skyDensity:{value:$},fromDeck:{value:+d},pigmentWeight:{value:te},cloudMap:N[0],cirrusMap:N[1]},v,H);re&&(re.visible=!1);const ne=()=>{if(!T.value||!d&&!O.value)return;const E=N.every(q=>q.value),_=E?2:d?0:1;G.value!==_&&(G.value=_,re&&(re.visible=E),n?.())};for(const[E,_]of[[to,T],[Qt,O]])d&&E===Qt||o.bind(E,e,q=>{q.wrapS=Ye},q=>{_.value=q,ne()});Jt.forEach((E,_)=>{o.bind(E,e,()=>{},q=>{N[_].value=q,ne()})})}function jo(e,t){const s=(1.25-(e%360+360)%360/360)%1;return`translate(${-50*(s<.5?s+1:s)}%, ${-50+t/1.8}%)`}const Uo=[{id:"starboard",name:"Turning to starboard",pattern:"1 short"},{id:"port",name:"Turning to port",pattern:"2 short"},{id:"astern",name:"Astern propulsion",pattern:"3 short"},{id:"doubt",name:"Doubt or danger",pattern:"5 short, rapid"},{id:"making-way",name:"Making way in fog",pattern:"1 prolonged"},{id:"stopped",name:"Underway, stopped in fog",pattern:"2 prolonged"}],bt={"fleet-aviation-ship":131,"short-deck-aviation-ship":143,"expeditionary-aviation-dock":151,"uncrewed-aviation-ship":159,"area-defense-destroyer":169,"multirole-frigate":183,"stealth-littoral-corvette":266,"autonomous-mine-support-ship":294,"undersea-systems-tender":194};function io(e){if(e==="stopped")return[{start:0,length:5},{start:7,length:5}];if(e==="making-way")return[{start:0,length:5}];const t={starboard:1,port:2,astern:3,doubt:5}[e];return Array.from({length:t},(a,s)=>({start:s*(e==="doubt"?1.22:2),length:1}))}const ea=new WeakMap;function ro(e,t,a){const s=ea.get(e)??new Map;ea.set(e,s);const o=`${t}-${a}`,n=s.get(o);if(n)return n;const i=24e3,r=e.createBuffer(1,a*i,i),l=r.getChannelData(0);let c=0,h=0,u=t;for(let m=0;m<l.length;m++){const d=m/i,y=a-d,p=(1-Math.exp(-47*d))*(1-Math.exp(-33*y));u=Math.imul(u,1664525)+1013904223>>>0,h+=.16*(u/2147483648-1-h),c+=Math.PI*2*t/i*(.985+.015*p+.002*Math.sin(8.2*d)+.004*h);const g=.44*Math.sin(c)+.32*Math.sin(2*c+.07)+.235*Math.sin(3*c-.1)+.072*Math.sin(4*c)+.048*Math.sin(5*c+.13)+.031*Math.sin(6*c);l[m]=p*(g+h*.12)*(.92+.035*Math.cos(d*12.6))}return s.set(o,r),r}function lo(e,t,a,s,o,n,i){if(!Object.hasOwn(bt,s))return[];const r=e.createGain();r.gain.value=n;const l=e.createStereoPanner();return l.pan.value=i,r.connect(l).connect(t),io(a).map(c=>{const h=e.createBufferSource();return h.buffer=ro(e,bt[s],c.length),h.connect(r),h.start(o+c.start),h})}const co=.75*(.72*.55)*.52;function Ho(e,t=window){let a,s=[],o,n=0,i=!1;function r(c="ended",h=!1){n++,clearTimeout(o);for(const u of s)u.onended=null,u.stop(),u.disconnect();s.length&&(s=[],t.dispatchEvent(new CustomEvent("sea-whistle-state",{detail:{id:null,reason:c}}))),a&&(h||c==="muted"||a.state!=="running")&&(a.onstatechange=null,a.state!=="closed"&&a.close().catch(()=>{}),a=void 0),i||e(c)}async function l(c,h){if(i)return;r();const u=n,m=t.AudioContext??t.webkitAudioContext;if(!m||!Object.hasOwn(bt,h))return r("muted");try{const d=a??=new m;if(d.state!=="running"){if(e("starting"),o=setTimeout(()=>r("muted"),2200),await d.resume(),u!==n)return;clearTimeout(o)}if(d.state!=="running")return r("muted");s=lo(d,d.destination,c,h,d.currentTime+.04,co,0),s[s.length-1].onended=()=>{u===n&&r()},d.onstatechange=()=>{u===n&&d.state!=="running"&&r("muted")},t.dispatchEvent(new CustomEvent("sea-whistle-state",{detail:{id:c,reason:"playing"}})),e("playing")}catch{u===n&&r("muted")}}return{play:l,stop:()=>r(),hide:()=>r("ended",!0),dispose(){i=!0,r("ended",!0)}}}export{bo as A,Ro as B,Co as C,Eo as D,Mo as E,po as F,Ra as G,So as H,ha as I,ko as J,Lo as K,Po as L,P as M,Bo as N,jo as O,zo as P,Fo as Q,Uo as R,Ca as S,Ho as T,qo as U,mo as V,Oo as W,qs as a,Es as b,xo as c,Ut as d,ms as e,go as f,ss as g,rs as h,cs as i,os as j,Ja as k,To as l,Io as m,Ia as n,Wo as o,ao as p,_o as q,yo as r,to as s,Do as t,Ao as u,_s as v,io as w,Ss as x,vo as y,wo as z};
