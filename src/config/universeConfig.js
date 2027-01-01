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
  // Towering monumentally above the horizon — fills the vast majority of the sky behind the centered figure!
  position: [2.6, 5.8, -46],
  // Edge-on ~3.5° effective inclination viewed from slightly above the disk plane + gentle diagonal sweep
  rotation: [0.145, 0.04, 0.22],
  // Monumental Schwarzschild radius scale
  scale: 6.7,
  diskInnerRs: 2.55,
  diskOuterRs: 12.8,
  diskHeightRs: 0.36,
  spinSpeed: 0.40,
};

export const CAMERA_CONFIG = {
  desktop: {
    fov: 44,
    basePosition: [0, 0.6, 22.5],
    lookAt: [0, 2.2, -30],
    parallaxX: 1.45,
    parallaxY: 0.72,
  },
  mobile: {
    fov: 54,
    basePosition: [0, 0.8, 28.0],
    lookAt: [0, 2.6, -30],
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
