import { RAY_TABLE_GLSL } from './gargantuaRays.js';

export const blackHoleGeodesicVertexShader = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const blackHoleGeodesicFragmentShader = /* glsl */ `
  precision highp float;
  uniform sampler2D uNoise, uGas;
  uniform float uTime, uScale, uDiskInner, uDiskOuter, uCoordinateTime, uSpace;
  uniform mat4 uInvModelMatrix;
  varying vec3 vWorldPos;
  const float PI = 3.14159265359;
  ${RAY_TABLE_GLSL}
  const vec3 ivory = vec3(1., .79, .50);

  float sqrBH(float x) { return x*x; }
  float hash31(vec3 p) {
    p = fract(p * .1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x+p.y)*p.z);
  }
  float grain(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(.06711056,.00583715)))) - .5;
  }

  float tortoise(float r) { return r + log(max(.001,r-1.)); }

  // The apparent star positions come from the asymptotic direction of the
  // escaping ray. Filter compressed stellar images to avoid single-frame flashes.
  vec3 stars(vec3 p, float footprint) {
    vec3 id = floor(p);
    float l = hash31(id);
    vec3 offset = vec3(hash31(id+1.73),hash31(id+5.61),hash31(id+11.27))-.5;
    vec3 d = fract(p)-.5-.54*offset;
    float s2 = .0065 + .38*footprint*footprint;
    float spot = exp(-dot(d,d)/s2) * .0065/s2;
    vec3 tint = mix(vec3(.61,.78,1.),vec3(1.,.78,.54),hash31(id+2.44));
    return tint * spot * smoothstep(.946,1.,l);
  }

  vec3 night(vec3 dir, vec3 skyRay, float spread) {
    vec3 st = stars(skyRay*106.,106.*spread)*1.6
            + stars(skyRay*182.+31.7,182.*spread)*.72;
    vec2 uv = vec2(atan(skyRay.x,-skyRay.z)/(2.*PI),skyRay.y*.31);
    vec4 nebula = textureLod(uNoise,uv,0.);
    float band = exp(-sqrBH(dot(skyRay,vec3(.36,.80,.48))*4.1));
    float cloud = dot(nebula,vec4(.38,.32,.22,.08));
    vec3 col = vec3(.020,.025,.050) + vec3(.045,.057,.098) * band * cloud;
    col += st * (.41+1.15*smoothstep(-.08,.4,dir.y));
    return col;
  }

  // Local atmospheric scattering is on the observer's side of the lens.
  vec3 twilight(vec3 dir) {
    vec2 p = dir.xy * vec2(.52,1.66) + vec2(uTime*.00053, .65);
    vec4 v = textureLod(uNoise,p,0.);
    vec4 w = textureLod(uNoise,p*vec2(.58,1.26)+.045*v.rg,0.);
    float haze = dot(v+w-1.,vec4(.49,.31,.14,.06));
    float band = exp(-pow(max(0.,dir.y+.115)/.237,1.68));
    float glow = exp(-sqrBH((dir.x-.04)/.72));
    return vec3(.46,.172,.050)*band*(.29+.31*glow+.26*haze)
         + vec3(.32,.15,.065)*glow*exp(-sqrBH(max(0.,dir.y+.16)/.105));
  }

  // Approximate blackbody chromaticity. t = 1 is the hottest unshifted gas.
  vec3 incandescence(float t) {
    vec3 c = mix(vec3(1.,.155,.022),vec3(1.,.36,.095),smoothstep(.34,.62,t));
    c = mix(c,vec3(1.,.60,.27),smoothstep(.58,.86,t));
    c = mix(c,vec3(1.,.76,.47),smoothstep(.82,1.12,t));
    return mix(c,vec3(1.,.86,.68),smoothstep(1.10,1.50,t));
  }

  // The baked gas, sampled with exact screen derivatives. Explicit gradients keep
  // the mip level free of seams at the angular wrap and safe inside branches.
  vec4 gasTile(vec2 turnsLr, vec4 d, float omega, float phase, vec2 offset, float zoom) {
    const float WIND = .15;
    float twist = omega*phase*${(32 / (2 * Math.PI)).toFixed(6)};
    float shear = WIND + 1.5*twist;
    vec2 uv = vec2(2.*(turnsLr.x-twist+WIND*turnsLr.y), 1.4*turnsLr.y);
    vec2 dx = vec2(2.*(d.x+shear*d.y),1.4*d.y);
    vec2 dy = vec2(2.*(d.z+shear*d.w),1.4*d.w);
    // Streams are far longer than wide, so a slightly sharp mip level does not shimmer.
    float sharp = zoom*.72;
    return textureGrad(uGas,uv*zoom+offset,dx*sharp,dy*sharp)-vec4(.5,.36,.5,.5);
  }

  // One thin surface crossing. All images share the same emissivity,
  // orbital motion and emission time, with no image-order brightness multiplier.
  // d holds the screen derivatives (dTurns/dx, du/dx, dTurns/dy, du/dy).
  vec4 disk(vec2 ray, vec4 d, float turns, float L, float lapse, float clockTime, bool primary) {
    float u = ray.x;
    if (u <= 1./uDiskOuter || u >= 1./uDiskInner) return vec4(0.);
    float r = 1./u;
    float x = (r-uDiskInner)/(uDiskOuter-uDiskInner);
    float omega = sqrt(.5*u*u*u);
    float g = sqrt(1.-1.5*u)/(lapse*(1.-omega*L));
    float emission = clockTime - (ray.y - tortoise(r));
    // Two staggered flow patches prevent an infinitely wound-up texture.
    float cycle = emission/32.;
    vec2 phase = fract(vec2(cycle,cycle+.5))-.5;
    float w = smoothstep(0.,.5,abs(phase.x));
    float lr = log(r/uDiskInner);
    d.yw *= -r;
    vec2 at = vec2(turns,lr);
    vec2 jump = vec2(0.,.37)+floor(vec2(cycle,cycle+.5))*.381966;
    // Positive angular momentum around +Y. atan(x,z) increases along the flow.
    vec4 gas = mix(gasTile(at,d,omega,phase.x,vec2(0.,jump.x),1.),
                   gasTile(at,d,omega,phase.y,vec2(.47,jump.y),1.),w)
             * inversesqrt(w*w+(1.-w)*(1.-w));
    // Close-up strands, only where the screen can resolve them.
    float resolved = primary ? 1.-smoothstep(.0012,.0045,min(length(d.xy),length(d.zw))) : 0.;
    if (resolved > .01) {
      float p = w < .5 ? phase.x : phase.y;
      vec4 fine = gasTile(at,d,omega,p,vec2(.21,.63)+(w<.5?jump.x:jump.y),4.);
      float settle = smoothstep(.02,.16,abs(w-.5));
      gas += fine*vec4(.42,.50,.10,.55)*resolved*settle;
    }

    float structure = 1.05*gas.r + .78*gas.g + .40*gas.b;
    float taper = 1.-smoothstep(.30,1.,x+.20*gas.b);
    float lip = smoothstep(0.,.05,x);
    float depth = 4.6*exp(2.7*structure+.5*gas.b)*taper*lip;
    float alpha = 1.-exp(-depth);

    // Zero-torque thin disk profile, normalized at r = (49/36) r_in.
    // I_obs = g^4 I_em in bolometric light, T_obs = g T_em.
    float h = uDiskInner*u;
    float flux = 17.6514*h*h*h*(1.-sqrt(h));
    float bolometric = flux * sqrBH(g*g);
    float temp = pow(max(.00001,bolometric),.25);
    // Expose the smooth brightness first and apply the gas detail afterwards. The
    // approaching side stays radiant without bleaching its own texture.
    float exposed = 1.24*bolometric/(1.+1.15*bolometric);
    float detail = exp(clamp(2.15*structure,-2.5,1.05));
    // Light from the hot inner rim rakes across the relief of the gas.
    float relief = clamp(1.+1.9*gas.a,.35,1.9);
    vec3 color = incandescence(temp*(1.+.30*structure));
    return vec4(color*exposed*detail*relief*alpha,alpha);
  }

  // Translucent raised stream retained from the original composition. It is
  // art-directed, separate from the physical equatorial disk intersections.
  vec3 plume(vec2 screen, bool wideLens, float approach) {
    float x = screen.x;
    float h = wideLens ? screen.y+1.38-.013*x : screen.y-.51-.083*x;
    float fall = exp(-sqrBH(h/.62)-sqrBH((x+.35)/mix(6.9,3.6,uSpace)));
    if (fall < .003) return vec3(0.);
    // Streams fan out with distance from the bright contact point.
    float fan = 1.+.05*abs(x+3.);
    vec2 p = vec2(x*.050-uTime*.012,h/fan*.34);
    vec4 a = textureLod(uGas,p+vec2(0.,.41),1.)-vec4(.5,.36,.5,.5);
    vec4 b = textureLod(uGas,p*vec2(3.,2.3)+vec2(-.014*uTime,.17)+a.br*.03,1.)-vec4(.5,.36,.5,.5);
    float gas = exp(clamp(2.5*(a.r+.8*a.g)+1.7*(b.r+.7*b.g),-2.6,1.25));
    float contact = exp(-sqrBH((x+3.05)/1.62));
    float tail = smoothstep(-7.4,-2.3,x);
    float core = exp(-sqrBH((h+.16*a.b+.05*a.r)/(.095+.021*abs(x))));
    vec3 tint = mix(vec3(.96,.36,.11),vec3(1.,.74,.42),tail);
    float light = (.035+.74*core+.15*exp(-sqrBH(h/.3)))*(.10+.92*gas);
    return tint * light * fall * (.22+.78*tail+1.5*contact) * (wideLens?.46:1.) * (.76+.42*approach);
  }

  vec3 film(vec3 c) {
    c = max(vec3(0.),c);
    return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  }

  void main() {
    vec3 eyeRay = normalize(vWorldPos-cameraPosition);
    vec3 rd = mat3(uInvModelMatrix)*eyeRay;
    vec3 ro = (uInvModelMatrix*vec4(cameraPosition,1.)).xyz/uScale;
    float R = length(ro);
    float lapse = sqrt(1.-1./R);
    vec3 er = ro/R;
    vec3 normal = cross(er,rd);
    float sine = max(.00001,length(normal));
    normal /= sine;
    vec3 et = cross(normal,er);
    float b = R*sine/lapse;
    float diff = b-CRIT;
    float aa = max(.0001,length(vec2(dFdx(b),dFdy(b))));
    float outside = smoothstep(-.67*aa,.67*aa,diff);
    float column = rayColumn(b);
    float cameraPhase = phaseAtCamera(asin(min(sine,1.)),b);
    float rows = rayRows(b);
    float cameraT = orbit(column,cameraPhase*rows).y - tortoise(R);
    float clockTime = uCoordinateTime + cameraT;
    float escape = textureLod(uRays,vec2(column,.5/ROWS),0.).x - cameraPhase;
    vec3 skyRay = transpose(mat3(uInvModelMatrix))*(cos(escape)*er+sin(escape)*et);
    float spread = max(length(dFdx(skyRay)),length(dFdy(skyRay)));
    float L = -b*normal.y;
    float approach = clamp(.5-.5*normal.y,0.,1.);
    // Observer is above the disk. Every half orbit is another plane crossing.
    float phi = atan(er.y,-et.y);
    vec3 node = er*cos(phi)+et*sin(phi);
    float az = atan(node.x,node.z);
    float turns = az/(2.*PI);
    vec2 dTurns = vec2(dFdx(turns),dFdy(turns));
    dTurns -= floor(dTurns+.5);
    vec3 accumColor = vec3(0.);
    float transmission = 1., nearSide = 1.;
    for(int i=0; i<3; i++) {
      float angle = cameraPhase+phi+float(i)*PI;
      vec2 ray = orbit(column,angle*rows);
      vec4 d = vec4(dTurns.x,dFdx(ray.x),dTurns.y,dFdy(ray.x));
      // Derivatives are taken above, so hidden images can be skipped safely.
      if (transmission < .012) continue;
      vec4 layer = disk(ray,d,turns+.5*float(i),L,lapse,clockTime,i==0);
      accumColor += transmission*layer.rgb;
      transmission *= 1.-layer.a;
      if (i == 0) nearSide = transmission;
    }
    // Everything beyond the gas: skip it when no light gets through.
    if (transmission*outside > .004) {
      // Less twilight haze between the shadow and the arch gives the lens its depth.
      float haze = (1.-uSpace)*mix(.22,1.,smoothstep(.5,2.3,diff));
      vec3 sky = night(eyeRay,skyRay,spread);
      if (haze > .004) sky += twilight(eyeRay)*haze;
      accumColor += transmission*outside*sky;
    }

    // Finite pixel footprint for unresolved higher-order images and lens glare.
    // Glare falls off quickly inwards, so the shadow itself stays black.
    float sigma = sqrt(aa*aa*.55+.006*.006);
    float rim = exp(-sqrBH(diff/sigma)) * .019/sigma;
    float halo = diff < 0. ? .13*exp(diff*9.) : .13*exp(-diff*4.5)+.016*exp(-sqrBH(diff/.9));
    float ambient = .016*exp(-sqrBH((diff-1.)/2.3))*outside;
    vec3 hot = mix(vec3(1.,.50,.21),vec3(1.,.90,.72),approach);
    // The ring lies behind the near side of the disk and must not shine through it.
    accumColor += (hot*(rim+halo)+ambient*vec3(1.,.49,.19))*nearSide*nearSide*(.42+1.36*approach);
    vec3 tangent = normalize(cross(-er,vec3(0.,1.,0.)));
    vec3 pole = cross(tangent,-er);
    vec2 screen = vec2(dot(rd,tangent),dot(rd,pole))*R/max(.15,dot(-er,rd));
    bool wideLens = cameraPosition.z>30.;
    accumColor += plume(screen,wideLens,approach) * (.22+.78*transmission);
    vec2 moonCenter = wideLens ? vec2(-0.019, 0.362) : vec2(-0.226, 0.174);
    float moonRadius = wideLens ? 0.0116 : 0.0143;
    vec2 face = (eyeRay.xy / max(0.01, -eyeRay.z) - moonCenter) / moonRadius;
    float rho = length(face);
    float edge = max(0.012, fwidth(rho) * 0.68);
    float coverage = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, rho);
    if (coverage > 0.001) {
      float z = sqrt(max(0.0, 1.0 - rho * rho));
      vec3 mNorm = vec3(face, z);
      float diffuse = max(0.0, dot(mNorm, normalize(vec3(0.70, -0.24, -0.86))));
      float terminator = smoothstep(-0.08, 0.55, diffuse);
      float crescent = exp(-sqrBH((rho - 0.92) / max(0.085, edge)))
        * smoothstep(0.12, 0.88, face.x - 0.28 * face.y);
      float atmoRim = exp(-sqrBH((rho - 0.97) / max(0.045, edge)))
        * smoothstep(0.20, 0.95, face.x - 0.25 * face.y);
      vec3 moonLight = vec3(0.006, 0.0062, 0.008)
        + ivory * (0.14 * terminator + 0.40 * crescent)
        + vec3(1.0, 0.92, 0.78) * atmoRim * 0.28;
      accumColor = mix(accumColor, moonLight, coverage);
    }
    #ifdef HDR_PASS
      gl_FragColor = vec4(accumColor,1.);
    #else
      gl_FragColor = vec4(film(accumColor*1.11)+grain(gl_FragCoord.xy)/255.,1.);
    #endif
  }
`;
