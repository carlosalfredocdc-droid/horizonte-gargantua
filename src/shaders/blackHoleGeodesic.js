import { WIDTH, STEPS, ARC, CRITICAL, B_MAX } from '../physics/optics.js';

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
  uniform sampler2D uRays, uNoise;
  uniform float uTime, uScale, uDiskInner, uDiskOuter, uCoordinateTime;
  uniform mat4 uInvModelMatrix;
  varying vec3 vWorldPos;
  const float PI = 3.14159265359;
  const float CRIT = ${CRITICAL};
  const float BMAX = ${B_MAX}.0;
  const float WIDTH = ${WIDTH}.0;
  const float ROWS = ${STEPS+2}.0;
  const float STEPS_PER_RAD = ${STEPS / ARC};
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

  // The same incoming-angle quadrature as observerAngle() in optics.js.
  float jacobian(float z, float b) {
    float s = sin(z)/b;
    float u = s;
    for(int i=0; i<3; i++) u = s * inversesqrt(1.-u);
    return sqrt(1.-u)/(1.-1.5*u);
  }
  float phaseAtCamera(float z, float b) {
    return z * (.173927423*(jacobian(.069431844*z,b) + jacobian(.930568156*z,b))
              + .326072577*(jacobian(.330009478*z,b) + jacobian(.669990522*z,b)));
  }
  vec2 orbit(float column, float row) {
    return textureLod(uRays, vec2(column, (row+1.5)/ROWS), 0.).rg;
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

  vec3 night(vec3 dir, vec3 skyRay) {
    float spread = max(length(dFdx(skyRay)),length(dFdy(skyRay)));
    vec3 st = stars(skyRay*106.,106.*spread)*1.6
            + stars(skyRay*182.+31.7,182.*spread)*.72;
    vec2 uv = vec2(atan(skyRay.x,-skyRay.z)/(2.*PI),skyRay.y*.31);
    vec4 nebula = texture2D(uNoise,uv);
    float band = exp(-sqrBH(dot(skyRay,vec3(.36,.80,.48))*4.1));
    float cloud = dot(nebula,vec4(.38,.32,.22,.08));
    vec3 col = vec3(.020,.025,.050) + vec3(.045,.057,.098) * band * cloud;
    col += st * (.41+1.15*smoothstep(-.08,.4,dir.y));
    return col;
  }

  // Local atmospheric scattering is on the observer's side of the lens.
  vec3 twilight(vec3 dir) {
    vec2 p = dir.xy * vec2(.52,1.66) + vec2(uTime*.00053, .65);
    vec4 v = texture2D(uNoise,p);
    vec4 w = texture2D(uNoise,p*vec2(.58,1.26)+.045*v.rg);
    float haze = dot(v+w-1.,vec4(.49,.31,.14,.06));
    float band = exp(-pow(max(0.,dir.y+.115)/.237,1.68));
    float glow = exp(-sqrBH((dir.x-.04)/.72));
    return vec3(.46,.172,.050)*band*(.29+.31*glow+.26*haze)
         + vec3(.32,.15,.065)*glow*exp(-sqrBH(max(0.,dir.y+.16)/.105));
  }

  // Staggered flow patches prevent an infinitely wound-up texture. Angular
  // wrapping is seamless because the texture is periodic with integer turns.
  vec4 flow(vec2 uv, float lod) {
    vec4 warp = textureLod(uNoise,uv*vec2(1.,.40),max(0.,lod-1.))-.5;
    vec2 warped = uv + vec2(.052*warp.g,.042*warp.r+.013*warp.g+.004*warp.b);
    vec4 gas = textureLod(uNoise,warped,lod)-.5;
    vec4 fine = textureLod(uNoise,warped*vec2(4.,1.87)+gas.gr*vec2(.024,.009),lod+.8)-.5;
    return gas*.71 + fine*.42 + warp*.24;
  }

  // One thin surface crossing. All images share the same emissivity,
  // orbital motion and emission time, with no image-order brightness multiplier.
  vec4 disk(vec2 ray, float az, float L, float lapse, float clockTime, float radialPixel) {
    float u = ray.x;
    if (u <= 1./uDiskOuter || u >= 1./uDiskInner) return vec4(0.);
    float r = 1./u;
    float x = (r-uDiskInner)/(uDiskOuter-uDiskInner);
    float omega = sqrt(.5*u*u*u);
    float g = sqrt(1.-1.5*u)/(lapse*(1.-omega*L));
    float emission = clockTime - (ray.y - tortoise(r));
    float turns = az/(2.*PI);
    float cycle = emission/32.;
    vec2 phase = fract(vec2(cycle,cycle+.5))-.5;
    float w = smoothstep(0.,.5,abs(phase.x));
    // Positive angular momentum around +Y. atan(x,z) increases along the flow.
    vec2 angles = turns - omega * phase * (32./(2.*PI));
    float lr = log(r/uDiskInner);
    float lod = clamp(log2(max(1., radialPixel*512.*.78)),0.,8.);
    vec2 coord = vec2(-.14*lr,1.4*lr);
    vec4 a = flow(coord+vec2(angles.x*2.,phase.x*.017),lod);
    vec4 b = flow(coord+vec2(angles.y*2.,phase.y*.017)+vec2(.47,.73),lod);
    vec4 gas = mix(a,b,w)*inversesqrt(w*w+(1.-w)*(1.-w));
    float filaments = dot(gas,vec4(.58,.76,.58,.37));
    float turbulent = exp(clamp(filaments*2.02,-1.9,1.35));
    float crevice = smoothstep(-.34,.13,gas.g*.6+gas.r*.5+gas.b*.44);
    float taper = 1.-smoothstep(.36,1.,x);
    float depth = (1.9+.8*crevice) * taper * smoothstep(0.,.055,x);
    float alpha = 1.-exp(-depth);
    // Zero-torque thin disk profile, normalized at r = (49/36) r_in.
    // I_obs = g^4 I_em in bolometric light, T_obs = g T_em.
    float h = uDiskInner*u;
    float flux = 17.6514*h*h*h*(1.-sqrt(h));
    float bolometric = flux * sqrBH(g*g);
    float temp = pow(max(.00001,bolometric),.25);
    vec3 color = mix(vec3(1.,.30,.083),vec3(1.,.65,.32),smoothstep(.38,.87,temp));
    color = mix(color,vec3(1.,.875,.69),smoothstep(.71,1.22,temp+.18*filaments));
    float light = 1.41*bolometric*turbulent*(.51+.62*crevice);
    // Compress only the extreme hot spots before optical scattering.
    light = light / (1.+light*.21);
    return vec4(color*light*alpha,alpha);
  }

  // Translucent raised stream retained from the original composition. It is
  // art-directed, separate from the physical equatorial disk intersections.
  vec3 plume(vec2 screen, bool wideLens, float approach) {
    float x = screen.x;
    float h = wideLens ? screen.y+1.38-.013*x : screen.y-.51-.083*x;
    float fall = exp(-sqrBH(h/.62)-sqrBH((x+.35)/6.9));
    vec2 p = vec2(x*.058-uTime*.023,h*.57);
    vec4 v = texture2D(uNoise,p*vec2(.61,.46))-.5;
    p.y += .069*v.r+.024*v.g;
    vec4 a = texture2D(uNoise,p + vec2(-.008*uTime,.4))-.5;
    vec4 b = texture2D(uNoise,p*vec2(1.74,1.42)+vec2(uTime*.005,.18)+a.rg*.019)-.5;
    float f = dot(a*.74+b*.52+v*.28,vec4(.81,.77,.66,.48));
    float gas = exp(clamp(f*2.55,-2.,1.3));
    float contact = exp(-sqrBH((x+3.05)/1.62));
    float tail = smoothstep(-7.4,-2.3,x);
    float core = exp(-sqrBH((h+.062*a.r+.044*v.r)/(.095+.021*abs(x))));
    vec3 tint = mix(vec3(.96,.36,.11),vec3(1.,.78,.47),tail);
    float light = (.052+.74*core+.16*exp(-sqrBH(h/.3)))*(.31+.79*gas);
    return tint * light * fall * (.22+.78*tail+2.1*contact) * (wideLens?.46:1.) * (.76+.42*approach);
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
    float branch = diff < 0. ? CRIT : BMAX-CRIT;
    float column = .5+.5*sign(diff)*pow(abs(diff)/branch,1./3.);
    float cameraPhase = phaseAtCamera(asin(min(sine,1.)),b);
    float rows = STEPS_PER_RAD / min(1.,b/3.);
    float cameraT = orbit(column,cameraPhase*rows).y - tortoise(R);
    float clockTime = uCoordinateTime + cameraT;
    float escape = textureLod(uRays,vec2(column,.5/ROWS),0.).x - cameraPhase;
    vec3 skyRay = transpose(mat3(uInvModelMatrix))*(cos(escape)*er+sin(escape)*et);
    vec3 cosmos = night(eyeRay,skyRay);
    vec3 atmosphere = twilight(eyeRay);
    float L = -b*normal.y;
    float approach = clamp(.5-.5*normal.y,0.,1.);
    // Observer is above the disk. Every half orbit is another plane crossing.
    float phi = atan(er.y,-et.y);
    vec3 node = er*cos(phi)+et*sin(phi);
    float az = atan(node.x,node.z);
    vec3 accumColor = vec3(0.);
    float transmission = 1.;
    for(int i=0; i<3; i++) {
      float angle = cameraPhase+phi+float(i)*PI;
      vec2 ray = orbit(column,angle*rows);
      float footprint = length(vec2(dFdx(ray.x),dFdy(ray.x)))/max(.06,ray.x);
      vec4 layer = disk(ray,az+float(i)*PI,L,lapse,clockTime,footprint);
      accumColor += transmission*layer.rgb;
      transmission *= 1.-layer.a;
    }
    accumColor += transmission*outside*(cosmos+atmosphere);

    // Finite pixel footprint for unresolved higher-order images and lens glare.
    float sigma = sqrt(aa*aa*.55+.006*.006);
    float rim = exp(-sqrBH(diff/sigma)) * .016/sigma;
    float halo = .105*exp(-abs(diff)*4.)+.102*exp(-sqrBH((diff-.32)/.78));
    float ambient = .092*exp(-sqrBH((diff-1.)/2.3))*outside;
    vec3 hot = mix(vec3(1.,.53,.24),vec3(1.,.91,.70),approach);
    accumColor += (hot*(rim+halo)+ambient*vec3(1.,.49,.19))*transmission*(.42+1.36*approach);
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
