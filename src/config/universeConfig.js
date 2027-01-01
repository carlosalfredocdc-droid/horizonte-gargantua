/**
 * Central configuration for the standalone "Horizonte · Gargantua" backlit Earth scene.
 * Preserves the full Black Hole 2.0 geodesic shader & 70mm IMAX palette towering
 * monumentally above a twilight prairie horizon.
 */

export const UNIVERSE_COLORS = {
  // Deep twilight sky: midnight indigo zenith melting into warm Gargantua-lit horizon haze
  spaceVoid: '#02040d',
  spaceDeepBlue: '#0b142c',
  spaceGalacticBand: '#1a274d',
  spaceVioletTint: '#2f1e54',
  horizonGlowWarm: '#9e5c32',
  horizonGlowGold: '#f2ba7e',

  // Subtle high-altitude violet/indigo atmospheric nebulae
  nebulaVioletDeep: '#472580',
  nebulaVioletSoft: '#7e52c2',
  nebulaIndigo: '#1f3272',
  nebulaCyanWhisper: '#275c88',

  // Gargantua (Interstellar 70mm film) palette
  blackHoleCore: '#fffbf4',
  blackHoleGold: '#f7d1a3',
  blackHoleAmber: '#df9452',
  blackHoleBronze: '#7d3f22',
  blackHoleVioletEdge: '#3e2466',
};

export const BLACK_HOLE_CONFIG = {
  // Monumental full-disk framing: spans almost the entire sky width while keeping both glowing arches uncropped!
  position: [0.0, 9.2, -74],
  // Classic Interstellar edge-on ~3.5° tilt viewed slightly from above + graceful diagonal sweep
  rotation: [0.135, 0.03, 0.16],
  // Large physical scale calibrated to the deeper camera distance so it fills the sky completely
  scale: 6.2,
  diskInnerRs: 2.52,
  diskOuterRs: 10.6,
  diskHeightRs: 0.34,
  spinSpeed: 0.40,
};

export const CAMERA_CONFIG = {
  desktop: {
    fov: 46,
    basePosition: [0, 0.4, 24.5],
    lookAt: [0, 3.8, -50],
    parallaxX: 1.45,
    parallaxY: 0.72,
  },
  mobile: {
    fov: 62,
    basePosition: [0, 0.8, 36.5],
    lookAt: [0, 4.4, -50],
    parallaxX: 1.1,
    parallaxY: 0.6,
  },
};

export const POSTPROCESSING_CONFIG = {
  bloomThreshold: 1.08,
  bloomSmoothing: 0.22,
  bloomIntensity: 0.36,
  bloomRadius: 0.60,
  vignetteOffset: 0.28,
  vignetteDarkness: 0.46,
};

export const QUALITY_PROFILES = {
  high: {
    tier: 'high',
    dpr: [1, 1.5],
    minDpr: 0.9,
    maxDpr: 1.5,
    starCount: 2200,
    dustCount: 260,
    nebulaCount: 5,
    nebulaOctaves: 4,
    blackHoleSteps: 50,
    enablePostProcessing: true,
  },
  mobile: {
    tier: 'mobile',
    dpr: [0.85, 1.2],
    minDpr: 0.75,
    maxDpr: 1.2,
    starCount: 1100,
    dustCount: 120,
    nebulaCount: 3,
    nebulaOctaves: 3,
    blackHoleSteps: 36,
    enablePostProcessing: false,
  },
};
