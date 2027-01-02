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
  horizonGlowWarm: '#bf6120',
  horizonGlowGold: '#ffbe66',

  // Subtle high-altitude violet/indigo atmospheric nebulae
  nebulaVioletDeep: '#472580',
  nebulaVioletSoft: '#7e52c2',
  nebulaIndigo: '#1f3272',
  nebulaCyanWhisper: '#275c88',

  // Gargantua (Interstellar warm golden-amber 70mm film) palette
  blackHoleCore: '#fff3d4',
  blackHoleGold: '#ffbc63',
  blackHoleAmber: '#e67822',
  blackHoleBronze: '#8a350c',
  blackHoleVioletEdge: '#331407',
};

export const BLACK_HOLE_CONFIG = {
  // Monumental horizon-grazing framing: massive wing sweeps across 90% of the sky
  position: [24, 5, -74],
  // Classic Interstellar edge-on ~3.5° tilt viewed slightly from above + graceful diagonal sweep
  rotation: [0.135, 0.03, 0.16],
  // Large physical scale calibrated to the deeper camera distance so it dominates the sky
  scale: 10.5,
  // Relativistic Kerr spin parameter a* (creates genuine frame-dragging & D-shaped shadow asymmetry)
  kerrSpin: 0.82,
  // Kerr prograde ISCO moves inward compared to static Schwarzschild (3.0 R_s)
  diskInnerRs: 2.22,
  diskOuterRs: 12.0,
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
    lookAt: [10, 2, -50],
    parallaxX: 1.1,
    parallaxY: 0.6,
  },
};

export const POSTPROCESSING_CONFIG = {
  bloomThreshold: 1.04,
  bloomSmoothing: 0.24,
  bloomIntensity: 0.42,
  bloomRadius: 0.68,
  vignetteOffset: 0.30,
  vignetteDarkness: 0.40,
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
    blackHoleSteps: 56,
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
    blackHoleSteps: 38,
    enablePostProcessing: false,
  },
};
