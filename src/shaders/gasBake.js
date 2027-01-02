/**
 * One-off GPU bake of the accretion gas. The result tiles in both directions.
 *   x = azimuth (one tile = half a turn), y = log radius (one tile = ln r 0.714),
 * so a shape that is round on the disk is 4.4 times denser in x than in y.
 *
 *   R  density: long sheared streams mixed with turbulent eddies
 *   G  filaments: sharp, intermittent hot threads (ridged multifractal)
 *   B  broad temperature and opacity variation
 *   A  slope of the gas surface towards the hole, for light grazing from the hot inner rim
 *
 * All the expensive noise is paid for here, once, instead of per pixel per frame.
 */
export const gasBakeVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
`;

export const gasBakeFragmentShader = /* glsl */ `
  precision highp float;
  precision highp int;
  varying vec2 vUv;

  uint pcg(uint v) {
    uint s = v*747796405u + 2891336453u;
    uint w = ((s >> ((s >> 28u) + 4u)) ^ s)*277803737u;
    return (w >> 22u) ^ w;
  }
  vec2 gradient(ivec2 cell, ivec2 period, uint seed) {
    uvec2 c = uvec2((cell % period + period) % period);
    float a = float(pcg(c.x + pcg(c.y + pcg(seed))) >> 8u) * (6.28318531/16777216.);
    return vec2(cos(a), sin(a));
  }
  // Periodic gradient noise with a C2 fade, so the relief has no creases.
  float gn(vec2 p, ivec2 f, uint seed) {
    vec2 q = p*vec2(f);
    ivec2 i = ivec2(floor(q));
    vec2 t = fract(q);
    vec2 s = t*t*t*(t*(t*6.-15.)+10.);
    float a = dot(gradient(i,f,seed),t);
    float b = dot(gradient(i+ivec2(1,0),f,seed),t-vec2(1.,0.));
    float c = dot(gradient(i+ivec2(0,1),f,seed),t-vec2(0.,1.));
    float d = dot(gradient(i+ivec2(1,1),f,seed),t-vec2(1.,1.));
    return 1.41*mix(mix(a,b,s.x),mix(c,d,s.x),s.y);
  }
  float fbm(vec2 p, ivec2 f, int octaves, float gain, uint seed) {
    float sum = 0., a = 1., norm = 0.;
    for(int i=0; i<octaves; i++) {
      sum += a*gn(p,f,seed+uint(i)*31u);
      norm += a*a;
      a *= gain;
      f *= 2;
    }
    return sum/sqrt(norm);
  }
  // Each octave is strongest where the previous one peaked. This clusters the
  // threads into bundles separated by calm gas, as in real turbulence.
  float ridged(vec2 p, ivec2 f, int octaves, uint seed) {
    float sum = 0., a = .5, w = 1.;
    for(int i=0; i<octaves; i++) {
      float n = 1.-abs(gn(p,f,seed+uint(i)*47u))*1.75;
      n = max(n,0.); n *= n;
      sum += n*a*w;
      w = clamp(n*1.9,0.,1.);
      a *= .62;
      f *= 2;
    }
    return sum;
  }

  vec3 gas(vec2 p) {
    vec2 drift = vec2(fbm(p,ivec2(4,2),3,.5,11u), fbm(p,ivec2(5,2),3,.5,23u));
    vec2 q = p + drift*vec2(.050,.034);
    // Roll-ups along shear layers.
    vec2 curl = vec2(fbm(q,ivec2(13,4),4,.55,37u), fbm(q,ivec2(13,4),4,.55,41u));
    vec2 e = q + curl*vec2(.018,.030);
    float eddy = fbm(e,ivec2(11,3),7,.60,53u);
    float stream = fbm(q+curl*vec2(.012,.007),ivec2(2,7),7,.68,71u);
    float thread = ridged(q+curl*vec2(.016,.011),ivec2(3,11),6,97u);
    float broad = fbm(q,ivec2(3,2),4,.55,131u);
    return vec3(.62*stream+.40*eddy+.22*broad, thread, .72*broad+.35*eddy);
  }
  float height(vec3 g) { return g.r + .9*g.g; }

  void main() {
    vec3 g = gas(vUv);
    const float e = .0016;
    float slope = height(gas(vUv+vec2(0.,e)))-height(gas(vUv-vec2(0.,e)));
    gl_FragColor = vec4(.5+.58*g.r, g.g*1.02, .5+.62*g.b, .5+.9*slope);
  }
`;
