/**
 * Photorealistic procedural rural farm soil renderer (baked offscreen on mount/resize).
 *
 * Renders a 3D perspective normal-mapped soil heightfield with:
 *  - Multi-scale granularity (macro terrain undulations, medium dirt clods, fine grit)
 *  - Moisture & compaction variation (damp dark compacted loam vs. dry toasted earth)
 *  - Directional Gargantua horizon lighting, crevice AO & discrete warm mineral micro-glints
 *  - Partially exposed gnarled woody roots with contact shadows & golden rim-light
 *  - Faceted embedded farm stones & gravel of varied sizes with recessed soil pockets
 *  - Dry organic debris (straw fragments, snapped twigs, dried leaf litter)
 */

function makeRng(seedStart = 51923) {
  let s = seedStart;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Fast deterministic 2D hash -> [0, 1)
function hash2(ix, iy) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

// Smooth 2D value noise
function vnoise2(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

// Multi-octave fBm for non-repeating organic soil relief
function fbmSoil(x, y) {
  let val = 0;
  let amp = 0.5;
  let px = x;
  let py = y;
  for (let i = 0; i < 4; i++) {
    val += amp * vnoise2(px, py);
    // Rotate domain per octave to completely eliminate grid/axis alignment
    const nx = px * 1.62 + py * 1.24 + 11.7;
    const ny = -px * 1.24 + py * 1.62 + 7.3;
    px = nx;
    py = ny;
    amp *= 0.5;
  }
  return val;
}

// Cellular clod/lump height (creates crumbly dirt clods & organic soil crevices)
function clodRelief(x, y) {
  const n1 = vnoise2(x * 1.9, y * 1.9);
  const n2 = vnoise2(x * 4.3 + 5.1, y * 4.3 + 2.7);
  // Sharpened ridged crevices + rounded clod tops
  const lump = 1.0 - Math.abs(n1 * 2.0 - 1.0);
  return lump * lump * 0.68 + n2 * 0.32;
}

/**
 * Draws an irregular faceted rural farm stone partially embedded in the soil,
 * with recessed dark contact pocket, short cast shadow, weathered shading, and golden rim.
 */
function drawEmbeddedStone(ctx, x, y, rx, ry, rot, lightFactor, rand) {
  const sides = 6 + Math.floor(rand() * 4);
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + (rand() - 0.5) * 0.25;
    const jitter = 0.76 + rand() * 0.34;
    pts.push({
      x: Math.cos(a) * rx * jitter,
      y: Math.sin(a) * ry * jitter,
    });
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  // 1. Directional ground cast shadow stretching slightly forward-right away from Gargantua
  ctx.fillStyle = 'rgba(2, 1, 1, 0.74)';
  ctx.beginPath();
  ctx.ellipse(rx * 0.35, ry * 0.52, rx * 1.25, ry * 0.85, 0.08, 0, Math.PI * 2);
  ctx.fill();

  // 2. Tight recessed soil socket / contact AO wrapping the embedded stone base
  ctx.fillStyle = 'rgba(3, 1, 1, 0.88)';
  ctx.beginPath();
  ctx.ellipse(0, ry * 0.22, rx * 1.08, ry * 0.92, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Faceted rock body with weathered mineral tone (dark slate-umber / warm sandstone / flint)
  const stoneType = rand();
  let topCol, botCol;
  if (stoneType < 0.4) {
    // Warm toasted sandstone / farm pebble
    topCol = `rgb(${Math.round(52 + lightFactor * 52)},${Math.round(31 + lightFactor * 30)},${Math.round(17 + lightFactor * 14)})`;
    botCol = '#0d0604';
  } else if (stoneType < 0.75) {
    // Dark weathered umber river stone
    topCol = `rgb(${Math.round(38 + lightFactor * 36)},${Math.round(24 + lightFactor * 22)},${Math.round(15 + lightFactor * 12)})`;
    botCol = '#080403';
  } else {
    // Darker basalt / flint pebble catching crisp glint
    topCol = `rgb(${Math.round(28 + lightFactor * 28)},${Math.round(20 + lightFactor * 18)},${Math.round(16 + lightFactor * 11)})`;
    botCol = '#060302';
  }

  const grad = ctx.createLinearGradient(-rx * 0.5, -ry, rx * 0.4, ry);
  grad.addColorStop(0, topCol);
  grad.addColorStop(0.55, '#170b06');
  grad.addColorStop(1, botCol);
  ctx.fillStyle = grad;

  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.closePath();
  ctx.fill();

  // 4. Crisp warm golden horizon rim catching upper-left shoulder of the stone
  if (lightFactor > 0.14) {
    ctx.strokeStyle = `rgba(255, 206, 126, ${(0.22 + lightFactor * 0.50).toFixed(3)})`;
    ctx.lineWidth = Math.max(0.55, Math.min(1.3, ry * 0.34));
    ctx.beginPath();
    const startIdx = Math.floor(sides * 0.52);
    const endIdx = Math.floor(sides * 0.96);
    for (let i = startIdx; i <= endIdx; i++) {
      const p = pts[i % sides];
      if (i === startIdx) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
  }

  // Subtle dirt smudge overlapping bottom edge so the stone sits IN the soil, not on top
  ctx.fillStyle = 'rgba(14, 7, 4, 0.55)';
  ctx.beginPath();
  ctx.ellipse(0, ry * 0.72, rx * 0.85, ry * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws a gnarled, partially exposed woody root winding organically through the soil,
 * disappearing into dirt pockets with contact shadows and a warm backlit top ridge.
 */
function drawExposedRoot(ctx, x0, y0, len, thickness, dirX, lightFactor, rand) {
  const segs = 5;
  const pts = [{ x: x0, y: y0 }];
  let cx = x0;
  let cy = y0;
  for (let i = 1; i <= segs; i++) {
    const step = len / segs;
    cx += dirX * step * (0.75 + rand() * 0.5);
    cy += (rand() - 0.35) * step * 0.42;
    pts.push({ x: cx, y: cy });
  }

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 1. Recessed ground contact shadow directly beneath the exposed root
  ctx.strokeStyle = 'rgba(2, 1, 1, 0.82)';
  ctx.lineWidth = thickness * 1.45;
  ctx.beginPath();
  ctx.moveTo(pts[0].x + 0.8, pts[0].y + thickness * 0.65);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i].x + 0.8, pts[i].y + thickness * 0.65);
  }
  ctx.stroke();

  // 2. Tapered gnarled bark body (segments taper smoothly as root dives back into earth)
  for (let i = 0; i < pts.length - 1; i++) {
    const t = i / (pts.length - 1);
    const w = thickness * (1.0 - t * 0.62);
    const p0 = pts[i];
    const p1 = pts[i + 1];

    // Dark woody umber bark
    ctx.strokeStyle = `rgb(${Math.round(32 + lightFactor * 26)},${Math.round(17 + lightFactor * 14)},${Math.round(9 + lightFactor * 6)})`;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();

    // Warm golden horizon rim grazing upper bark edge
    if (lightFactor > 0.12) {
      ctx.strokeStyle = `rgba(248, 178, 88, ${(0.18 + lightFactor * 0.38).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.45, w * 0.34);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y - w * 0.32);
      ctx.lineTo(p1.x, p1.y - w * 0.32);
      ctx.stroke();
    }

    // Occasional tiny rootlet fork branching off into the dirt
    if (i === 2 && rand() < 0.72) {
      const fx = p0.x + dirX * (len * 0.24);
      const fy = p0.y + (rand() < 0.5 ? 1 : -1) * (4 + rand() * 5);
      ctx.strokeStyle = '#180c06';
      ctx.lineWidth = Math.max(0.7, w * 0.48);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.quadraticCurveTo((p0.x + fx) * 0.5, p0.y + 1.5, fx, fy);
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * Draws scattered dry organic farm litter: straw fragments, snapped dry twigs, and dried leaf shards.
 */
function drawOrganicDebris(ctx, x, y, scale, lightFactor, rand) {
  const kind = rand();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rand() - 0.5) * Math.PI * 0.85);

  if (kind < 0.62) {
    // Dry golden-brown straw / dead grass stalk resting on the soil
    const len = (5 + rand() * 9) * scale;
    const bend = (rand() - 0.5) * 2.4 * scale;

    ctx.strokeStyle = 'rgba(2, 1, 1, 0.62)';
    ctx.lineWidth = Math.max(0.7, 1.05 * scale);
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0.9);
    ctx.quadraticCurveTo(0, bend + 0.9, len * 0.5, 0.9);
    ctx.stroke();

    const r = Math.round(78 + lightFactor * 115);
    const g = Math.round(44 + lightFactor * 66);
    const b = Math.round(16 + lightFactor * 26);
    ctx.strokeStyle = `rgba(${r},${g},${b},${(0.55 + lightFactor * 0.35).toFixed(3)})`;
    ctx.lineWidth = Math.max(0.55, 0.78 * scale);
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0);
    ctx.quadraticCurveTo(0, bend, len * 0.5, 0);
    ctx.stroke();
  } else if (kind < 0.86) {
    // Curled dried leaf / bark husk fragment
    const rx = (2.2 + rand() * 3.0) * scale;
    const ry = (1.0 + rand() * 1.4) * scale;
    ctx.fillStyle = 'rgba(2, 1, 1, 0.68)';
    ctx.beginPath();
    ctx.ellipse(0.5, 0.8, rx * 1.05, ry * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgb(${Math.round(44 + lightFactor * 42)},${Math.round(22 + lightFactor * 22)},${Math.round(10 + lightFactor * 9)})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    if (lightFactor > 0.2) {
      ctx.strokeStyle = `rgba(248, 178, 86, ${(lightFactor * 0.38).toFixed(3)})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(0, 0, rx * 0.7, -Math.PI * 0.85, -Math.PI * 0.15);
      ctx.stroke();
    }
  } else {
    // Snapped dry dark twig with tiny fork
    const len = (6 + rand() * 8) * scale;
    ctx.strokeStyle = 'rgba(2, 1, 1, 0.72)';
    ctx.lineWidth = Math.max(0.9, 1.3 * scale);
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0.9);
    ctx.lineTo(len * 0.5, 0.9);
    ctx.stroke();

    ctx.strokeStyle = `rgb(${Math.round(36 + lightFactor * 28)},${Math.round(19 + lightFactor * 14)},${Math.round(10 + lightFactor * 7)})`;
    ctx.lineWidth = Math.max(0.75, 1.05 * scale);
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0);
    ctx.lineTo(len * 0.5, 0);
    ctx.moveTo(len * 0.1, 0);
    ctx.lineTo(len * 0.35, -2.5 * scale);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Bakes the complete photorealistic rural soil surface into an offscreen canvas.
 * Includes horizontal overscan (`padX`) so cursor parallax never exposes canvas edges.
 *
 * @param {object} opts
 * @param {number} opts.width - Viewport width in CSS pixels
 * @param {number} opts.fieldH - Soil vertical height in CSS pixels (from shoreY to bottom)
 * @param {number} opts.padX - Horizontal parallax overscan in CSS pixels on each side
 * @param {number} opts.padTop - Top padding in CSS pixels above shoreY for ridge undulations
 * @param {Array<{u:number, dy:number}>} opts.terrainRidge - Shoreline undulation profile
 * @param {boolean} opts.isPortrait
 * @param {boolean} opts.isLowTier
 * @returns {{ canvas: HTMLCanvasElement, totalW: number, totalH: number, padX: number, padTop: number }}
 */
export function bakePhotorealisticSoil({
  width,
  fieldH,
  padX,
  padTop,
  terrainRidge,
  isPortrait,
  isLowTier,
}) {
  const totalW = Math.ceil(width + padX * 2);
  const totalH = Math.ceil(fieldH + padTop + 8);

  // Bake at crisp resolution while keeping initial pixel-loop generation fast (< 25ms)
  const bakeScale = isLowTier ? 0.85 : 1.0;
  const bw = Math.max(2, Math.floor(totalW * bakeScale));
  const bh = Math.max(2, Math.floor(totalH * bakeScale));

  const off = document.createElement('canvas');
  off.width = bw;
  off.height = bh;
  const ctx = off.getContext('2d');
  if (!ctx) {
    return { canvas: off, totalW, totalH, padX, padTop };
  }

  // Helper to sample the organic shoreline ridge Y (in CSS px inside offscreen canvas) at xCss
  const sampleRidgeY = (xCss) => {
    const u = Math.max(0, Math.min(1, (xCss - padX + 16) / (width + 32)));
    const idxF = u * (terrainRidge.length - 1);
    const i0 = Math.floor(idxF);
    const i1 = Math.min(terrainRidge.length - 1, i0 + 1);
    const frac = idxF - i0;
    const dy = terrainRidge[i0].dy * (1 - frac) + terrainRidge[i1].dy * frac;
    return padTop + 1.5 + dy;
  };

  // --- PASS 1: PIXEL-LEVEL 3D PERSPECTIVE NORMAL-MAPPED RURAL SOIL HEIGHTFIELD ---
  const img = ctx.createImageData(bw, bh);
  const data = img.data;

  // Gargantua golden backlight anchor across the horizon
  const lightXNorm = isPortrait ? 0.36 : 0.35;
  const lightXCss = padX + width * lightXNorm;

  // Precompute ridge height per column for fast per-pixel clipping & anti-aliased edge
  const ridgeYCol = new Float32Array(bw);
  for (let px = 0; px < bw; px++) {
    ridgeYCol[px] = sampleRidgeY(px / bakeScale) * bakeScale;
  }

  const invFieldH = 1 / Math.max(1, fieldH);
  const invW = 1 / Math.max(1, width);

  for (let py = 0; py < bh; py++) {
    const yCss = py / bakeScale;
    const rawV = (yCss - padTop) * invFieldH;
    const vClamped = Math.max(0, Math.min(1.15, rawV));

    // Perspective depth projection: foreshortens soil tightly near shore (v -> 0), opens in foreground (v -> 1)
    const perspZ = 1.0 / (0.14 + vClamped * 0.86); // ~7.1 near shore -> ~1.0 at bottom
    const wz = perspZ * 5.2;
    // Depth-based darkness falloff (warmer/more lit near horizon shore, deeper cinematic umber toward bottom)
    const depthFade = 1.0 - vClamped * 0.56;
    const fgScale = 0.45 + vClamped * 0.95;

    for (let px = 0; px < bw; px++) {
      const rY = ridgeYCol[px];
      const edgeDelta = py - rY;
      if (edgeDelta < -1.0) continue;

      const edgeAlpha = edgeDelta < 1.0 ? Math.max(0, Math.min(1, (edgeDelta + 1.0) * 0.5)) : 1.0;
      const xCss = px / bakeScale;
      const wx = (xCss - padX - width * 0.5) * invW * perspZ * 10.5;

      // 1. Multi-scale soil elevation:
      //    - Macro rural mounds & compacted footpath/wheel-track depressions
      //    - Medium crumbly loam clods
      //    - Fine gritty dirt grain
      const macroH = fbmSoil(wx * 0.42 + 3.1, wz * 0.55 + 1.4);
      const clodH = clodRelief(wx * 1.45, wz * 1.65);
      const fineGrain = hash2(px + Math.imul(py, 17), py - Math.imul(px, 13));
      const height = macroH * 0.56 + clodH * 0.34 + fineGrain * 0.10;

      // Finite-difference 3D surface slope (normal approximation for directional horizon lighting!)
      const eps = 0.085;
      const hX = fbmSoil((wx + eps) * 0.42 + 3.1, wz * 0.55 + 1.4) * 0.56 +
                 clodRelief((wx + eps) * 1.45, wz * 1.65) * 0.34;
      const hZ = fbmSoil(wx * 0.42 + 3.1, (wz + eps) * 0.55 + 1.4) * 0.56 +
                 clodRelief(wx * 1.45, (wz + eps) * 1.65) * 0.34;

      // Normal vector (nx, ny, nz) where +Z points toward the horizon (Gargantua) and +Y points up
      const slopeGain = 2.65 * fgScale;
      let nx = (height - hX) * slopeGain;
      let nz = (height - hZ) * slopeGain * 1.35;
      const ny = 1.0;
      const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      nx *= invLen;
      const nyN = ny * invLen;
      nz *= invLen;

      // 2. Moisture & compaction variation patches (damp dark compacted loam vs dry toasted earth)
      const moisture = vnoise2(wx * 0.32 + 19.4, wz * 0.38 + 8.2);
      // Damp patches tend to pool in lower soil depressions (low macroH) & near the wet shoreline
      const shoreDamp = Math.max(0, 1.0 - vClamped * 5.2) * 0.42;
      const dampFactor = Math.max(0, Math.min(1, (moisture - 0.38) * 1.55 + (0.52 - macroH) * 0.7 + shoreDamp));

      // 3. Directional illumination from Gargantua's golden-amber horizon glow
      const dxLight = (xCss - lightXCss) / (width * 0.64);
      const horizLight = Math.max(0.14, Math.exp(-dxLight * dxLight * 1.28));

      // Light vector pointing from soil point toward Gargantua's low horizon glow
      const lx = -dxLight * 0.65;
      const ly = 0.34;
      const lz = 0.88;
      const invLLen = 1.0 / Math.sqrt(lx * lx + ly * ly + lz * lz);
      const ndl = Math.max(0, nx * lx * invLLen + nyN * ly * invLLen + nz * lz * invLLen);

      // Crevice ambient occlusion: deep depressions & clod cracks drop into rich dark espresso/obsidian
      const creviceAO = 0.24 + 0.76 * Math.pow(Math.max(0, Math.min(1, (height - 0.16) / 0.72)), 1.25);

      // Grazing horizon rim boost on back-facing upper ridges & top shoreline lip
      const rimSlope = Math.max(0, nz) * (0.45 + 0.55 * horizLight);
      const topBankLip = edgeDelta < 5.0 * bakeScale ? Math.exp(-Math.max(0, edgeDelta) / (2.2 * bakeScale)) : 0;

      // 4. Organic soil color palette: dark obsidian-peat -> roasted umber -> warm toasted earth -> amber
      // Dry soil is warmer roasted terracotta-brown; damp compacted soil is darker rich espresso-black
      const dryR = 54 + macroH * 28 + clodH * 18;
      const dryG = 28 + macroH * 14 + clodH * 9;
      const dryB = 13 + macroH * 6 + clodH * 4;

      const dampR = 20 + macroH * 10;
      const dampG = 10 + macroH * 5;
      const dampB = 5 + macroH * 3;

      let baseR = dryR * (1 - dampFactor) + dampR * dampFactor;
      let baseG = dryG * (1 - dampFactor) + dampG * dampFactor;
      let baseB = dryB * (1 - dampFactor) + dampB * dampFactor;

      // Subtle mineral & organic grain mottling
      const grainMod = 0.78 + fineGrain * 0.44;
      const shade = (0.26 + ndl * 0.92 * horizLight + rimSlope * 0.52) * creviceAO * depthFade * grainMod;

      let r = baseR * shade;
      let g = baseG * shade;
      let b = baseB * shade;

      // Warm golden horizon bounce bathing upper crests & shoreline bank lip
      const warmBounce = (rimSlope * 0.58 + topBankLip * 0.72) * horizLight * depthFade * creviceAO;
      r += warmBounce * 118;
      g += warmBounce * 62;
      b += warmBounce * 20;

      // Damp compacted soil catches a subtle grazing golden sheen on smooth wet patches
      if (dampFactor > 0.45 && ndl > 0.35) {
        const wetSheen = (dampFactor - 0.45) * Math.pow(ndl, 4.0) * horizLight * depthFade * 0.55;
        r += wetSheen * 135;
        g += wetSheen * 78;
        b += wetSheen * 28;
      }

      // Discrete micro-mineral quartz/mica particle glints catching golden horizon light
      if (fineGrain > 0.972 && ndl > 0.28 && creviceAO > 0.42) {
        const speck = ((fineGrain - 0.972) / 0.028) * horizLight * depthFade * 0.85;
        r += speck * 195;
        g += speck * 132;
        b += speck * 54;
      }

      // Preserve deep velvety shadow falloff at the very bottom foreground edge
      const bottomDeepen = 1.0 - Math.max(0, (vClamped - 0.55) / 0.45) * 0.55;
      const idx = (py * bw + px) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(r * bottomDeepen)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(g * bottomDeepen)));
      data[idx + 2] = Math.max(0, Math.min(255, Math.round(b * bottomDeepen)));
      data[idx + 3] = Math.round(edgeAlpha * 255);
    }
  }

  ctx.putImageData(img, 0, 0);

  // --- PASS 2: NATURAL RURAL SURFACE DETAILS (ROOTS, EMBEDDED STONES, ORGANIC DEBRIS) ---
  ctx.save();
  ctx.scale(bakeScale, bakeScale);

  // Clip detail overlays cleanly below the organic shoreline contour
  ctx.beginPath();
  ctx.moveTo(0, totalH);
  for (let i = 0; i < terrainRidge.length; i++) {
    const pt = terrainRidge[i];
    const rx = padX - 16 + pt.u * (width + 32);
    const ry = padTop + 1.5 + pt.dy;
    ctx.lineTo(rx, ry);
  }
  ctx.lineTo(totalW, totalH);
  ctx.closePath();
  ctx.clip();

  const rand = makeRng(84217);
  const densityScale = Math.max(0.75, Math.min(1.35, width / 1440));

  const evalHorizLight = (xCss, rowFrac) => {
    const dx = (xCss - lightXCss) / (width * 0.64);
    return Math.max(0.14, Math.exp(-dx * dx * 1.28)) * (1 - rowFrac * 0.52);
  };

  // 2a. Subtle dark soil depression pockets & earth micro-undulations for extra tactile depth
  const pocketCount = Math.round((isLowTier ? 24 : 52) * densityScale);
  for (let i = 0; i < pocketCount; i++) {
    const row = Math.pow(rand(), 1.15) * 0.88;
    const x = padX * 0.3 + rand() * (totalW - padX * 0.6);
    const y = sampleRidgeY(x) + 4 + row * fieldH;
    const pScale = 0.55 + row * 1.25;
    const rx = (12 + rand() * 28) * pScale;
    const ry = (2.5 + rand() * 6.5) * pScale;
    const g = ctx.createRadialGradient(x, y, 1, x, y, rx);
    g.addColorStop(0, 'rgba(3, 1, 1, 0.42)');
    g.addColorStop(1, 'rgba(3, 1, 1, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, (rand() - 0.5) * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2b. Partially exposed gnarled woody roots emerging along the soil bank & upper prairie dirt
  const rootCount = Math.round((isLowTier ? 9 : 18) * densityScale);
  for (let i = 0; i < rootCount; i++) {
    const row = 0.03 + Math.pow(rand(), 1.4) * 0.52;
    const x = padX * 0.4 + rand() * (totalW - padX * 0.8);
    const y = sampleRidgeY(x) + 4 + row * fieldH;
    const rScale = 0.6 + row * 1.15;
    const len = (20 + rand() * 34) * rScale;
    const thickness = (1.5 + rand() * 2.1) * rScale;
    const dirX = rand() < 0.5 ? 1 : -1;
    const lit = evalHorizLight(x, row);
    drawExposedRoot(ctx, x, y, len, thickness, dirX, lit, rand);
  }

  // 2c. Varied embedded rural farm stones & gravel across depth (sorted back-to-front)
  const stoneCount = Math.round((isLowTier ? 70 : 145) * densityScale);
  const stones = [];
  for (let i = 0; i < stoneCount; i++) {
    const row = Math.pow(rand(), 1.18) * 0.86;
    const isLarge = rand() < 0.16;
    const pScale = 0.48 + row * 1.25;
    const rx = (isLarge ? 3.2 + rand() * 4.4 : 1.1 + rand() * 2.4) * pScale;
    const ry = rx * (0.42 + rand() * 0.26);
    stones.push({
      row,
      x: padX * 0.25 + rand() * (totalW - padX * 0.5),
      rx,
      ry,
      rot: (rand() - 0.5) * 0.45,
    });
  }
  stones.sort((a, b) => a.row - b.row);
  for (let i = 0; i < stones.length; i++) {
    const st = stones[i];
    const y = sampleRidgeY(st.x) + 3 + st.row * fieldH;
    const lit = evalHorizLight(st.x, st.row);
    drawEmbeddedStone(ctx, st.x, y, st.rx, st.ry, st.rot, lit, rand);
  }

  // 2d. Dry organic debris: straw stalks, snapped twigs & dried leaf shards resting on the dirt
  const debrisCount = Math.round((isLowTier ? 65 : 135) * densityScale);
  for (let i = 0; i < debrisCount; i++) {
    const row = Math.pow(rand(), 1.1) * 0.88;
    const x = padX * 0.25 + rand() * (totalW - padX * 0.5);
    const y = sampleRidgeY(x) + 3 + row * fieldH;
    const dScale = 0.55 + row * 1.1;
    const lit = evalHorizLight(x, row);
    drawOrganicDebris(ctx, x, y, dScale, lit, rand);
  }

  ctx.restore();

  return { canvas: off, totalW, totalH, padX, padTop };
}
