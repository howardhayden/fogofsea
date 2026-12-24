import * as THREE from "three";

const vertex = /* glsl */ `
  varying vec2 frameUV;
  void main(){
    frameUV = position.xy * .5 + .5;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;

const optics = /* glsl */ `
  varying vec2 frameUV;
  uniform sampler2D zMap;
  uniform vec2 lens;
  // Perspective depth varies linearly in reciprocal distance. The two
  // coefficients turn it directly into signed defocus in focus-band units.
  float defocus(vec2 p) {
    return lens.x + texture2D(zMap, p).x * lens.y;
  }
`;

// Both axes use the same program. Accumulate highlight energy in the spare
// alpha channel, independently of the depth mask, to let bright light spill
// a little across the silhouette while keeping the sailor's paint in focus.
const soften = optics + /* glsl */ `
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
`;

const resolve = optics + /* glsl */ `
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
`;

/** One full-resolution multisampled scene. Only the diffused light gets
 * filtered at half width and height. No float-buffer extensions are needed.
 * Construct on first crew close-up and dispose with the owning scene. */
export class DeckLens {
  private readonly frame: THREE.WebGLRenderTarget;
  private readonly horizontal: THREE.WebGLRenderTarget;
  private readonly vertical: THREE.WebGLRenderTarget;
  private readonly passes: readonly THREE.WebGLRenderTarget[];
  private readonly size = new THREE.Vector2();
  private readonly lens = new THREE.Vector2();
  private readonly stride = new THREE.Vector2();
  private readonly blur: THREE.ShaderMaterial;
  private readonly composite: THREE.ShaderMaterial;
  private readonly screen = new THREE.Scene();
  private readonly camera = new THREE.Camera();
  private readonly quad: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private failed = false;

  constructor(private readonly renderer: THREE.WebGLRenderer) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    const samples = Math.min(4, renderer.capabilities.maxSamples);
    const formats = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.SRGB8_ALPHA8, gl.SAMPLES) as Int32Array | null;
    const colorSpace = formats?.includes(samples) ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace;
    this.frame = new THREE.WebGLRenderTarget(1, 1, {
      colorSpace, samples, depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType),
    });
    this.horizontal = new THREE.WebGLRenderTarget(1, 1, {colorSpace, depthBuffer: false});
    this.vertical = new THREE.WebGLRenderTarget(1, 1, {colorSpace, depthBuffer: false});
    this.passes = [this.frame, this.horizontal, this.vertical];
    const settings = {
      vertexShader: vertex, depthTest: false, depthWrite: false,
      toneMapped: false, blending: THREE.NoBlending,
    };
    const optics = {lens: {value: this.lens}, zMap: {value: this.frame.depthTexture}};
    this.blur = new THREE.ShaderMaterial({...settings, fragmentShader: soften, uniforms: {
      ...optics, source: {value: this.frame.texture}, strideUV: {value: this.stride}, secondPass: {value: false},
    }});
    this.composite = new THREE.ShaderMaterial({...settings, fragmentShader: resolve, uniforms: {
      ...optics, strength: {value: 1}, sharp: {value: this.frame.texture}, diffuseLight: {value: this.vertical.texture},
    }});
    const triangle = new THREE.BufferGeometry();
    triangle.setAttribute("position", new THREE.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0],3));
    this.quad = new THREE.Mesh(triangle, this.blur);
    this.quad.frustumCulled = false;
    this.screen.add(this.quad);
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, focusDistance: number, sharpRadius: number) {
    const renderer = this.renderer;
    const {x:w, y:h} = renderer.getDrawingBufferSize(this.size);
    if (this.failed || renderer.getRenderTarget() || !(w && h && focusDistance > camera.near && sharpRadius > 0)) {
      renderer.render(scene, camera);
      return;
    }
    const check = this.frame.width !== w || this.frame.height !== h;
    this.frame.setSize(w,h);
    this.horizontal.setSize(Math.ceil(w/2), Math.ceil(h/2));
    this.vertical.setSize(this.horizontal.width,this.horizontal.height);
    const q = focusDistance / sharpRadius;
    // Open the aperture as the camera pushes in. The outer edge of
    // the portrait range should blend back into an ordinary deck view.
    this.composite.uniforms.strength.value = 1 - THREE.MathUtils.smoothstep(q, 12, 21.5);
    this.lens.set(q * (1 - focusDistance / camera.near), q * focusDistance * (1 / camera.near - 1 / camera.far));
    const stride = THREE.MathUtils.clamp(Math.min(w,h)*.00265,1.25,3.35);
    const previous = renderer.autoClear;
    const gl = renderer.getContext();
    try {
      renderer.autoClear = true;
      for (const target of this.passes) {
        renderer.setRenderTarget(target);
        if (check && gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
          this.failed = true;
          break;
        }
        if (target === this.frame) renderer.render(scene,camera);
        else {
          const second = target === this.vertical;
          this.stride.set(second ? 0 : stride/w, second ? stride/h : 0);
          this.blur.uniforms.secondPass.value = second;
          this.blur.uniforms.source.value = second ? this.horizontal.texture : this.frame.texture;
          this.quad.material = this.blur;
          renderer.render(this.screen,this.camera);
        }
      }
    } finally {
      renderer.setRenderTarget(null);
      renderer.autoClear = previous;
    }
    if (this.failed) renderer.render(scene,camera);
    else {
      this.quad.material = this.composite;
      renderer.render(this.screen,this.camera);
    }
  }

  dispose() {
    this.frame.dispose();
    this.horizontal.dispose();
    this.vertical.dispose();
    this.quad.geometry.dispose();
    this.blur.dispose();
    this.composite.dispose();
  }
}
