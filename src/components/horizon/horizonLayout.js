/**
 * Single source of truth for shoreline geometry and screen-space projection
 * of the midground SVG structures (pickup truck, windmill, farmhouse).
 *
 * Ensures pixel-exact synchronization between:
 *  - WebGL cinematic water reflections (HorizonWaterCanvas)
 *  - Midground SVG architecture & shadows (HorizonForeground)
 *  - Cast shadows & window light spill on the animated grass field (HorizonGrassCanvas)
 */

export const SHORE_FROM_BOTTOM = 0.195; // CSS bottom: 19.5% -> shoreY = 80.5% from top
export const WATER_BAND_FRAC = 0.132;   // Water stretches ~13.2% of viewport height above shoreY
export const WATER_BAND_MIN_PX = 66;
export const PARALLAX_SHORE_Y = -4;

export function getHorizonMetrics(width, height, py = 0) {
  const shoreY = height * (1 - SHORE_FROM_BOTTOM) + py * PARALLAX_SHORE_Y;
  const waterH = Math.max(height * WATER_BAND_FRAC, WATER_BAND_MIN_PX);
  const horizonY = shoreY - waterH;
  return { shoreY, horizonY, waterH };
}

/**
 * Computes the exact screen-space pixel X bounds for the midground SVG elements
 * matching `.horizon-midground-wrap` + `preserveAspectRatio="xMidYMax meet"`.
 */
export function getStructureScreenBounds(width, height, isPortrait, px = 0) {
  const vbX = isPortrait ? 590 : 0;
  const vbW = isPortrait ? 820 : 1600;
  const vbH = 340;

  const wrapW = width * 1.08;
  const wrapLeft = -width * 0.04;
  const wrapH = height * (width <= 768 ? 0.30 : 0.38);

  const scale = Math.min(wrapW / vbW, wrapH / vbH);
  const renderedW = vbW * scale;
  const offsetX = wrapLeft + (wrapW - renderedW) * 0.5;

  const toScreenX = (svgX, layerParallaxPx) =>
    offsetX + (svgX - vbX) * scale + px * layerParallaxPx;

  return {
    scale,
    truck: {
      left: toScreenX(686, -16),
      right: toScreenX(838, -16),
      center: toScreenX(762, -16),
      frontWheel: toScreenX(714, -16),
      rearWheel: toScreenX(807, -16),
    },
    windmill: {
      left: toScreenX(977, -9),
      right: toScreenX(1007, -9),
      center: toScreenX(992, -9),
    },
    house: {
      left: toScreenX(1050, -13),
      right: toScreenX(1346, -13),
      center: toScreenX(1198, -13),
      porchLeft: toScreenX(1062, -13),
      porchRight: toScreenX(1212, -13),
      redDoorCenter: toScreenX(1250, -13),
      rightWinCenter: toScreenX(1294, -13),
    },
  };
}
