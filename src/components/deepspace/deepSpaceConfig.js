/**
 * Independent configuration for the Deep Space Environment expansion.
 * Strictly additive: reads frozen Gargantua constants without altering them.
 */

export const DEEP_SPACE_PROFILES = {
  high: {
    cosmosCubeSize: 768,
    distantStarCount: 8200,
    intermediateStarCount: 3200,
    nearbyStarCount: 1100,
    distantGalaxyCount: 42,
    starSizeScale: 1.04,
    enableDiffractionGlint: 1.0,
  },
  mobile: {
    cosmosCubeSize: 512,
    distantStarCount: 3600,
    intermediateStarCount: 1450,
    nearbyStarCount: 480,
    distantGalaxyCount: 20,
    starSizeScale: 1.16,
    enableDiffractionGlint: 0.72,
  },
};

/**
 * Galactic coordinate frame tilted organically across the sky so the
 * Milky Way star-cloud band, dark dust rifts, and stellar density gradient
 * sweep cinematically across the deep-space dome.
 */
export const GALACTIC_FRAME = {
  normal: [0.34, 0.78, 0.525],
  coreDir: [-0.62, 0.54, -0.568],
};

/**
 * Non-invasive camera zoom-out extension parameters.
 *
 * Two distinct, mathematically bounded trajectories:
 *  1. Unified Horizon Zoom-Out (`solo = 0`, controlled by scroll/pinch/slider):
 *     Calibrated to the cinematic 2-tap wide-angle sweet spot (46° -> 70° desktop,
 *     62° -> 80° mobile) so Gargantua stays monumental, the farmhouse/pickup/windmill
 *     remain crisp and legible on the expanded backlit prairie, and deep space opens
 *     wide across the sky.
 *  2. Full Solo Gargantua (`solo = 1`, triggered via "Ver Gargantua completo"):
 *     Pulls out further (to 105° desktop / 108° mobile), centers Gargantua in 360°
 *     deep space, and smoothly dissolves the terrestrial foreground.
 *
 * All trajectories remain strictly inside BlackHole's BackSide sphere (R = 153.72),
 * never cross `cameraPosition.z = 30`, and stay cleanly above the disk plane (er.y > 0).
 */
export const ZOOM_CAMERA_EXTENSION = {
  farPlane: 5000,
  damping: 3.2,
  soloDamping: 2.7,
  panDamping: 3.4,
  wheelSensitivity: 0.00105,
  pinchSensitivity: 0.0052,
  keyStep: 0.25,
  desktop: {
    // Unified Horizon Zoom-Out max (exact cinematic 2-tap sweet spot)
    maxPositionHorizon: [-26.0, 6.8, 26.8],
    maxLookAtHorizon: [14.0, 17.5, -62.0],
    maxFovHorizon: 70,
    // Full Solo Gargantua ("Ver Gargantua completo")
    maxPosition: [-60.0, 15.5, 29.4],
    maxLookAt: [22.0, 8.5, -74.0],
    maxFov: 105,
    maxParallaxX: 3.2,
    maxParallaxY: 1.8,
    maxLookParallaxX: 3.6,
    maxLookParallaxY: 2.2,
    maxPanX: 14.0,
    maxPanY: 8.5,
  },
  mobile: {
    maxPositionHorizon: [-10.0, 5.4, 46.0],
    maxLookAtHorizon: [16.0, 20.0, -62.0],
    maxFovHorizon: 80,
    maxPosition: [-22.0, 11.5, 58.0],
    maxLookAt: [22.0, 8.5, -74.0],
    maxFov: 108,
    maxParallaxX: 2.4,
    maxParallaxY: 1.4,
    maxLookParallaxX: 3.0,
    maxLookParallaxY: 1.9,
    maxPanX: 11.0,
    maxPanY: 6.8,
  },
};

/**
 * Mutable ref state shared between camera controls, deep-space layers,
 * and the synchronized terrestrial horizon + expanded prairie layers.
 */
export function createDeepSpaceState() {
  return {
    zoom: 0,
    targetZoom: 0,
    solo: 0,
    targetSolo: 0,
    panX: 0,
    panY: 0,
    targetPanX: 0,
    targetPanY: 0,
    fov: 46,
    distanceRs: 9.67,
    hasInteracted: false,
  };
}
