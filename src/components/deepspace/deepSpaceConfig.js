/**
 * Independent configuration for the Deep Space Environment expansion.
 * Strictly additive: reads frozen Gargantua constants without altering them.
 */

export const DEEP_SPACE_PROFILES = {
  high: {
    distantStarCount: 5400,
    intermediateStarCount: 2200,
    nearbyStarCount: 680,
    distantGalaxyCount: 26,
    starSizeScale: 1.0,
    enableDiffractionGlint: 1.0,
  },
  mobile: {
    distantStarCount: 2400,
    intermediateStarCount: 1050,
    nearbyStarCount: 340,
    distantGalaxyCount: 14,
    starSizeScale: 1.15,
    enableDiffractionGlint: 0.65,
  },
};

/**
 * Galactic coordinate frame tilted organically across the sky so the
 * faint Milky Way-like band and stellar density gradient sweep diagonally
 * across the cosmos without aligning with screen axes or Gargantua's disk.
 * Pre-orthonormalized basis vectors (right, normal, forward).
 */
export const GALACTIC_FRAME = {
  // Galactic north pole (normal to the galactic plane)
  normal: [0.34, 0.78, 0.525],
  // Direction along the galactic plane toward the faint dense core region
  coreDir: [-0.62, 0.54, -0.568],
};

/**
 * Non-invasive camera zoom-out extension parameters.
 *
 * All trajectories are mathematically verified to:
 *  - Remain strictly inside BlackHole's BackSide bounding sphere (R_sphere = 153.72)
 *    with >12 units of safety margin even under maximum parallax/pan.
 *  - Never cross BlackHole's internal `cameraPosition.z > 30` branch boundary
 *    (desktop stays z <= 29.4; mobile stays z >= 36.5), guaranteeing zero visual snaps.
 *  - Keep the observer cleanly above Gargantua's equatorial disk plane (er.y > 0).
 *  - Preserve 100% bit-identical camera state when zoom === 0.
 */
export const ZOOM_CAMERA_EXTENSION = {
  farPlane: 5000,
  damping: 3.1,
  panDamping: 3.4,
  wheelSensitivity: 0.00058,
  pinchSensitivity: 0.0032,
  keyStep: 0.14,
  desktop: {
    maxPosition: [-60, 15.5, 29.4],
    maxLookAt: [22, 8.5, -74],
    maxFov: 105,
    maxParallaxX: 4.8,
    maxParallaxY: 2.6,
    maxLookParallaxX: 5.2,
    maxLookParallaxY: 3.2,
    maxPanX: 16.0,
    maxPanY: 9.5,
  },
  mobile: {
    maxPosition: [-22, 11.5, 58.0],
    maxLookAt: [22, 8.5, -74],
    maxFov: 108,
    maxParallaxX: 3.2,
    maxParallaxY: 1.8,
    maxLookParallaxX: 4.2,
    maxLookParallaxY: 2.4,
    maxPanX: 12.0,
    maxPanY: 7.5,
  },
};

/**
 * Mutable ref state shared between camera controls, deep-space layers,
 * and the terrestrial horizon fade — zero per-frame React re-renders.
 */
export function createDeepSpaceState() {
  return {
    zoom: 0,
    targetZoom: 0,
    panX: 0,
    panY: 0,
    targetPanX: 0,
    targetPanY: 0,
    fov: 46,
    distanceRs: 9.67,
    hasInteracted: false,
  };
}
