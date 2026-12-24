import type {OrbitPlan,Track} from "./orbitPlan";

const G=6.67430e-11;

// Reconstruct initial Cartesian state independently of camera projection.
// All generated orbits are low-eccentricity. Iterate Kepler's equation
// here so a fault in the renderer's Newton solver cannot validate itself.
function initial(p:Float64Array,v:Float64Array,i:number,t:Track){
  const {phase,eccentricity:e,axis:a,rate,periapsis:w,node:n,inclination:b}=t;
  let E=phase;
  for(let j=0;j<12;j++)E=phase+e*Math.sin(E);
  const c=Math.cos(E),s=Math.sin(E),r=Math.sqrt(1-e*e),d=rate/(1-e*c);
  const cw=Math.cos(w),sw=Math.sin(w),cn=Math.cos(n),sn=Math.sin(n);
  const put=(out:Float64Array,x:number,y:number)=>{
    const u=cw*x-sw*y,z=sw*x+cw*y;
    out[i]=u*cn-z*sn*Math.cos(b);
    out[i+1]=z*Math.sin(b);
    out[i+2]=-u*sn-z*cn*Math.cos(b);
  };
  put(p,a*(c-e),a*s*r);
  put(v,-a*s*d,a*c*r*d);
}

// Full star + planetary system + satellites over the short timescale.
// Repeat on the slow timescale with the moon system reduced to its mass
// at the barycentre. Each drift-kick pair accounts for action and reaction.
// This is a bounded perturbation screen, not proof of geological stability.
function integrate(plan:OrbitPlan,fast:boolean,cycles:number){
  const {primary,observer,navigator,moons,starDistance:R,starMass,siblings}=plan;
  const satellites=[observer,navigator,...moons];
  const groupMass=satellites.reduce((sum,t)=>sum+t.body.mass,primary.mass);
  const all=fast?[...siblings,...satellites]:siblings;
  const count=all.length+2,n=3*count,firstMoon=2+siblings.length;
  const m=new Float64Array(count),r=new Float64Array(count);
  const p=new Float64Array(n),v=new Float64Array(n),acc=new Float64Array(n);
  const inner=new Float64Array(count),outer=new Float64Array(count);
  const rate=Math.sqrt(G*(starMass+groupMass)/R**3);
  const hill=.35*R*Math.cbrt(primary.mass/(3*starMass));
  let fastest=rate;
  m[0]=starMass;r[0]=plan.starRadius;
  m[1]=fast?primary.mass:groupMass;r[1]=primary.radius*Math.max(1,primary.ringOuter);
  inner[1]=(.90*R)**2;outer[1]=(1.10*R)**2;
  p[3]=R;v[5]=-R*rate;
  for(let i=2;i<count;i++){
    const t=all[i-2],k=3*i;
    const satellite=i>=firstMoon;
    m[i]=t.body.mass;r[i]=t.body.radius;
    const roche=2.44*r[i]*Math.cbrt(m[satellite?1:0]/m[i]);
    inner[i]=Math.max(roche,.8*t.axis)**2;
    outer[i]=Math.min(satellite?hill:Infinity,1.2*t.axis)**2;
    fastest=Math.max(fastest,t.rate);
    initial(p,v,k,t);
  }
  // The stellar reference plane is tilted relative to the satellite
  // plane. Use the same ascending node and obliquity as the local sky.
  const c=Math.cos(plan.obliquity),s=Math.sin(plan.obliquity);
  for(const field of [p,v])for(let i=1;i<firstMoon;i++){
    const k=i*3,y=field[k+1],z=field[k+2];
    field[k+1]=c*y-s*z;
    field[k+2]=s*y+c*z;
  }
  // Give the planet its reflex motion. Translating the entire close
  // group preserves each incoming two-body state relative to the host.
  for(const field of [p,v]){
    for(let k=0;k<3;k++){
      let reflex=0;
      for(let i=firstMoon;i<count;i++)reflex+=field[3*i+k]*m[i];
      field[3+k]-=reflex/groupMass;
      for(let i=firstMoon;i<count;i++)field[3*i+k]+=field[3+k];
      let centroid=0,total=0;
      for(let i=0;i<count;i++){centroid+=m[i]*field[3*i+k];total+=m[i];}
      centroid/=total;
      for(let i=k;i<n;i+=3)field[i]-=centroid;
    }
  }
  function accelerate(){
    acc.fill(0);
    let potential=0;
    for(let i=0,a=0;i<count;i++,a+=3){
      for(let j=i+1,b=a+3;j<count;j++,b+=3){
        const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
        const rr=x*x+y*y+z*z;
        if(rr<=(r[i]+r[j])**2)return NaN;
        if(i===(j>=firstMoon?1:0)&&(rr<inner[j]||rr>outer[j]))return NaN;
        const f=G/Math.sqrt(rr),s=f/rr;
        const left=m[j]*s,right=m[i]*s;
        acc[a]+=left*x;acc[a+1]+=left*y;acc[a+2]+=left*z;
        acc[b]-=right*x;acc[b+1]-=right*y;acc[b+2]-=right*z;
        potential-=f*m[i]*m[j];
      }
    }
    return potential;
  }
  function energy(potential:number){
    for(let i=0,a=0;i<count;i++,a+=3)potential+=.5*m[i]*(v[a]**2+v[a+1]**2+v[a+2]**2);
    return potential;
  }
  const reference=energy(accelerate());
  if(!(reference<0&&Number.isFinite(reference)))return false;
  const dt=2*Math.PI/(fastest*96);
  for(let step=1;step<=96*cycles;step++){
    for(let k=0;k<n;k++){
      v[k]+=.5*dt*acc[k];
      p[k]+=dt*v[k];
    }
    const potential=accelerate();
    if(!Number.isFinite(potential))return false;
    for(let k=0;k<n;k++)v[k]+=.5*dt*acc[k];
    if(step%16===0&&!(Math.abs(energy(potential)/reference-1)<.001))return false;
  }
  return true;
}

// Only called when commissioning a system, never on a render tick.
// Longer reproducible runs can use more orbital cycles in offline tests.
export function orbitStability(plan:OrbitPlan,cycles=4):string[]{
  if(!Number.isInteger(cycles)||cycles<1||cycles>100000)throw RangeError("Invalid integration length");
  const issues:string[]=[];
  if(!integrate(plan,false,cycles))issues.push("planets/perturbation");
  if(!integrate(plan,true,cycles))issues.push("satellites/perturbation");
  return issues;
}
