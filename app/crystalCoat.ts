// The coloured return lies beneath a much sharper colourless glaze.
// r is the reflected eye ray in world coordinates. The angular width is
// measured before diverging on material IDs. Keep the energy of narrow
// glints as they fall below a pixel, including on a distant formation.
export const crystalCoatGLSL = /* glsl */ `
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
`;
