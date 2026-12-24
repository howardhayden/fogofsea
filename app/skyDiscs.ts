import * as THREE from "three";
import type { CelestialProminence } from "./viewModel";
import type { BattlefieldTheme, BattlefieldTime } from "./battlefieldScene";

// The moon and its thin shell use a perturbed sphere. Neighbouring
// faces keep precisely the same shared edges, even on a non-indexed mesh.
function lunarFacets(radius: number, halo: boolean) {
  const geometry = new THREE.IcosahedronGeometry(1, halo ? 1 : 4);
  geometry.rotateY(.39);
  geometry.rotateX(halo ? -.43 : .15);
  geometry.rotateZ(-.16);
  const points = geometry.getAttribute("position");
  const point = new THREE.Vector3();
  const shift = halo ? .034 : .047;
  for (let i = 0; i < points.count; i++) {
    const { x, y, z } = point.fromBufferAttribute(points, i);
    point.set(
      x + shift * Math.sin(11*y + 7*z),
      y + shift * Math.sin(7*x - 13*z),
      z + shift * Math.sin(9*y - 8*x),
    ).setLength(radius);
    points.setXYZ(i, point.x, point.y, point.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

// Map the local angular silhouette into the observer's horizon frame. Using
// the orthographic projection of the solid keeps its astronomical phase
// independent of the apparent size chosen for each camera.
const discVertex = `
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
  }`;

const lunarSurface = `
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
  }`;

// The core and corona share a twelve-sided cut. Each pair of spokes
// meets the same smaller hexagon, so the planes in the core stay broad
// at close range. The corona is open in the middle, even without depth.
function solarFacets(radius: number, extent: number, halo: boolean) {
  const positions: number[] = [];
  const vertex = (step: number, r: number, height: number) => {
    const a = step % 12 * Math.PI / 6;
    positions.push(radius*r*Math.cos(a), radius*r*Math.sin(a), radius*height);
  };
  const edge = (i: number) => vertex(i, 1, 0);
  const shoulder = (i: number) => {
    const k = i % 12;
    vertex(k + .31, .62 + .04*Math.cos(2*k), .78 + .05*Math.sin(2*k));
  };
  if (halo) {
    for (let i=0; i<12; i++) {
      edge(i); vertex(i, extent, 0); vertex(i+1, extent, 0);
      edge(i); vertex(i+1, extent, 0); edge(i+1);
    }
  } else {
    for (let i=0; i<12; i+=2) {
      shoulder(i); edge(i); edge(i+1);
      shoulder(i); edge(i+1); shoulder(i+2);
      shoulder(i+2); edge(i+1); edge(i+2);
      vertex(0, 0, 1); shoulder(i); shoulder(i+2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  return geometry;
}

const solarSurface = `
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
  }`;

// Transmit some of the star light through the whole corona. The upper
// planes scatter blush, the lower planes pick up light from the horizon.
// Extinction and emission are separate so that even a very pale sky
// retains colour, and the polygon ends cleanly without a drawn outline.
const solarCorona = `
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
  }`;

// A shallow, angular extension of the native colour. The face planes of the
// outer shell set the extinction distance, so no rectangular sprite, ring or
// screen-space bloom is needed. The lunar shadow stays open to the stars.
const lunarShell = `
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
  }`;

/** Match the chart's apparent diameter at a vertical field of view of 42°.
 * Keep the smaller Sun visible from the fleet and respect refraction below. */
export function solarScale(prominence: CelestialProminence) {
  if (prominence.appearance === "direct through the water surface") return 1;
  return prominence.label === "commanding" ? 1.03 : 1.45;
}

type DiscLight =
  | { kind: "sun"; time: BattlefieldTime; theme: BattlefieldTheme }
  | { kind: "moon"; sun: THREE.Vector3; theme: BattlefieldTheme };

function skyDisc(light: DiscLight, prominence: CelestialProminence, alwaysOnTop: boolean) {
  const moon = light.kind === "moon";
  const bright = light.theme === "light";
  const group = new THREE.Group();
  const clock = { value: 0 };
  group.userData.clock = clock;
  const lunarScale = prominence.appearance === "direct through the water surface" ? 1 :
    prominence.label === "commanding" ? 1.55 : 1.45;
  const radius = prominence.bodyRadius * (moon ? lunarScale : solarScale(prominence));
  const twilight = !moon && (light.time === "dawn" || light.time === "dusk");
  const tint = moon ? (bright ? 0xfff6e5 : 0xf3f5fc) :
    twilight ? (bright ? 0xffecc5 : 0xffdeaf) : 0xfff5c1;
  const uniforms = {
    uClock: clock, uRadius: { value: radius },
    uTransit:{value:new THREE.Vector3()},uEclipse:{value:1},
    // The chart's .34 opacity is the reference exposure for the new
    // premultiplied corona. Other views receive less scattered light.
    uStrength: { value: moon ? prominence.haloOpacity : Math.sqrt(prominence.haloOpacity/.34) },
    uTint: { value: new THREE.Color(tint) },
    uExtent: { value: moon ? 1.46 : prominence.haloRadius/prominence.bodyRadius },
    ...(moon ? { uSun: { value: light.sun } } : {
      uCrown: { value: new THREE.Color(light.time === "dawn" ? (bright ? 0xffcbea : 0xffc5e1)
        : twilight ? (bright ? 0xffc4cd : 0xffb4bf) : 0xffebc5) },
      uBase: { value: new THREE.Color(twilight ? 0xfffdbb : 0xfffce3) },
      uTwilight: { value: twilight ? 1 : 0 },
    }),
  };
  for (const halo of [true, false]) {
    const extent = halo ? radius * uniforms.uExtent.value : radius;
    const effect = moon ? (halo ? lunarShell : lunarSurface) : (halo ? solarCorona : solarSurface);
    const name = moon ? (halo ? "moon-illuminated-halo" : "moon-illuminated-facets") :
      (halo ? "sun-corona" : "sun-photosphere");
    const material = new THREE.ShaderMaterial({
      name: name + "-material",
      defines: { LUNAR: moon, CORONA: !moon && halo, DISC_DEPTH: halo ? ".99982" : ".99975" },
      uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...uniforms },
      vertexShader: discVertex,
      fragmentShader: `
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
        ${effect}
        #undef main
        void main(){
          if(uTransit.z>0. && distance(vDisc,uTransit.xy)<uTransit.z)discard;
          discLight();
          #ifdef LUNAR
            gl_FragColor.rgb*=mix(vec3(.34,.085,.057),vec3(1.),uEclipse);
          #endif
        }`,
      transparent: halo,
      depthTest: !alwaysOnTop,
      depthWrite: !halo && !alwaysOnTop,
      blending: halo ? (moon ? THREE.AdditiveBlending : THREE.CustomBlending) : THREE.NormalBlending,
      blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      fog: true,
      toneMapped: false,
    });
    const geometry = moon ? lunarFacets(extent,halo) : solarFacets(radius,uniforms.uExtent.value,halo);
    const mesh = new THREE.Mesh(geometry,material);
    mesh.name = name;
    mesh.renderOrder = alwaysOnTop ? (halo ? 19 : 20) : (halo ? -18 : 0);
    group.add(mesh);
  }
  return group;
}

export function createLowPolySun(time: BattlefieldTime, prominence: CelestialProminence, alwaysOnTop: boolean, theme: BattlefieldTheme = "dark") {
  return skyDisc({ kind: "sun", time, theme }, prominence, alwaysOnTop);
}

export function createLowPolyMoon(
  cameraToMoonDirection: THREE.Vector3,
  sunDirection: THREE.Vector3,
  theme: BattlefieldTheme,
  prominence: CelestialProminence,
  alwaysOnTop: boolean,
) {
  // Resolve the scene sun in the observer's tangent basis. The sub-surface
  // disc can then use the refracted bearing without changing the moon phase.
  const front = cameraToMoonDirection.clone().normalize().negate();
  const east = Math.abs(front.y) < .99999 ? new THREE.Vector3(0,1,0) : new THREE.Vector3(0,0,1);
  east.cross(front).normalize();
  const north = new THREE.Vector3().crossVectors(front, east);
  const sun = sunDirection.clone().normalize();
  const local = new THREE.Vector3(sun.dot(east), sun.dot(north), sun.dot(front)).normalize();
  const group = skyDisc({ kind: "moon", sun: local, theme }, prominence, alwaysOnTop);
  group.name = "moon-illuminated-phase";
  group.userData.phaseRendering = "illuminated-facets-only";
  group.userData.illuminationDirection = sun;
  group.userData.illuminatedTowardObserver = local.z;
  return group;
}
