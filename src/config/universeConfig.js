export const BLACK_HOLE_CONFIG = {
  // Monumental horizon-grazing framing: massive wing sweeps across 90% of the sky
  position: [24, 5, -74],
  // Preserve the original inclination and roll.
  rotation: [0.135, 0.03, 0.16],
  // Large physical scale calibrated to the deeper camera distance so it dominates the sky
  scale: 10.5,
  diskInnerRs: 3,
  diskOuterRs: 12.0,
  // Observer time scale in Rs/c per second of playback.
  timeScale: 1.12,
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
  bloomThreshold: 0.73,
  bloomSmoothing: 0.24,
  bloomIntensity: 0.195,
  bloomRadius: 0.68,
  vignetteOffset: 0.30,
  vignetteDarkness: 0.30,
};

export const QUALITY_PROFILES = {
  high: {
    tier: 'high',
    minDpr: 0.72,
    maxDpr: 1.5,
    maxPixels: 3150000,
    dustCount: 260,
    enablePostProcessing: true,
  },
  mobile: {
    tier: 'mobile',
    minDpr: 0.82,
    maxDpr: 1.85,
    maxPixels: 1200000,
    dustCount: 120,
    enablePostProcessing: false,
  },
};
