import { useEffect, useRef } from 'react';
import {
  SHORE_FROM_BOTTOM,
  WATER_BAND_FRAC,
  WATER_BAND_MIN_PX,
  PARALLAX_SHORE_Y,
  getStructureScreenBounds,
} from '../horizon/horizonLayout';
import { bakePhotorealisticSoil } from '../horizon/renderers/paintSoilSurface';

const STEM_PALETTE = [
  '#030201',
  '#060302',
  '#0a0503',
  '#100804',
  '#160b05',
  '#1e0f07',
  '#281409',
  '#331a0b',
  '#40210e',
  '#4f2a12',
];

const OLIVE_STEM_PALETTE = [
  '#040302',
  '#080603',
  '#0f0a05',
  '#171007',
  '#22170a',
  '#2f200e',
];

const TIP_PALETTE = [
  'rgba(182, 86, 20, 0.36)',
  'rgba(218, 114, 30, 0.50)',
  'rgba(244, 148, 42, 0.66)',
  'rgba(255, 184, 64, 0.78)',
  'rgba(255, 214, 108, 0.88)',
  'rgba(255, 240, 174, 0.96)',
];

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function smoothstep01(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

/**
 * Single unbroken full-width photorealistic prairie, baked normal-mapped soil,
 * directional cast shadows, window light pools, 4-LOD swaying grass & seed plumes.
 *
 * Replaces the cropped central grass rectangle seamlessly as soon as zoom-out
 * begins (ZERO seams, ZERO box edges, ZERO doubled/ghosted grass, ZERO transparency).
 * Idle at zero draw cost when zoom === 0 or Solo Gargantua hides the Earth.
 */
export default function HorizonExpandedPrairieCanvas({ pointerRef, quality, deepSpaceRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const isLowTier = quality.tier === 'mobile';
    const isCompact = quality.isPortrait || quality.isMobileViewport;
    const reducedMotion = quality.prefersReducedMotion;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let topOffset = 0;
    let layers = [];
    let seedPlumes = [];
    let wildWeeds = [];
    let soilLayer = null;
    let dustMotes = [];
    let terrainRidge = [];
    let wasVisible = false;

    const stemBuckets = STEM_PALETTE.map(() => []);
    const oliveBuckets = OLIVE_STEM_PALETTE.map(() => []);
    const tipBuckets = TIP_PALETTE.map(() => []);
    const warmSpillBucket = [];
    const redSpillBucket = [];

    const buildEcosystem = () => {
      let seed = 918273;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      const densityScale = Math.max(0.75, Math.min(1.42, width / 1440));

      terrainRidge = [];
      const ridgePts = 64;
      for (let i = 0; i <= ridgePts; i++) {
        const u = i / ridgePts;
        const undulation =
          Math.sin(u * 19.0 + 0.6) * 1.4 +
          Math.sin(u * 43.0 + 2.1) * 0.75 +
          (rand() - 0.5) * 1.1;
        terrainRidge.push({ u, dy: undulation });
      }

      // Bake the EXACT same photorealistic 3D normal-mapped rural soil across 100vw!
      const maxFieldH = Math.max(120, height * 0.34);
      soilLayer = bakePhotorealisticSoil({
        width,
        fieldH: maxFieldH,
        padX: 48,
        padTop: 10,
        terrainRidge,
        isPortrait: quality.isPortrait,
        isLowTier,
      });

      const baseCounts = isLowTier
        ? [600, 620, 560, 320]
        : [1220, 1280, 1140, 620];

      const layerSpecs = [
        {
          count: Math.round(baseCounts[0] * densityScale),
          yMin: -0.015,
          yMax: 0.16,
          hMin: 0.065,
          hMax: 0.145,
          lineWidth: 1.0,
          tipWidth: 0.68,
          parallax: 11,
          flexMin: 0.45,
          flexMax: 0.85,
          rimBoost: 1.24,
        },
        {
          count: Math.round(baseCounts[1] * densityScale),
          yMin: 0.10,
          yMax: 0.48,
          hMin: 0.095,
          hMax: 0.215,
          lineWidth: 1.32,
          tipWidth: 0.84,
          parallax: 18,
          flexMin: 0.60,
          flexMax: 1.08,
          rimBoost: 1.08,
        },
        {
          count: Math.round(baseCounts[2] * densityScale),
          yMin: 0.38,
          yMax: 0.86,
          hMin: 0.125,
          hMax: 0.27,
          lineWidth: 1.78,
          tipWidth: 1.02,
          parallax: 28,
          flexMin: 0.74,
          flexMax: 1.26,
          rimBoost: 0.88,
        },
        {
          count: Math.round(baseCounts[3] * densityScale),
          yMin: 0.74,
          yMax: 1.12,
          hMin: 0.17,
          hMax: 0.35,
          lineWidth: 2.52,
          tipWidth: 1.25,
          parallax: 42,
          flexMin: 0.88,
          flexMax: 1.42,
          rimBoost: 0.70,
        },
      ];

      layers = layerSpecs.map((spec) => {
        const blades = [];
        for (let i = 0; i < spec.count; i++) {
          const uniformX = (i + rand() * 0.92) / spec.count;
          const clumpOffset = Math.sin(uniformX * 48.0) * 0.0045 + (rand() - 0.5) * 0.008;
          const baseXNorm = -0.06 + (uniformX + clumpOffset) * 1.12;
          const depthRow = spec.yMin + rand() * (spec.yMax - spec.yMin);
          const heightVar = rand() < 0.15 ? 1.26 : rand() < 0.22 ? 0.76 : 1.0;

          blades.push({
            baseXNorm,
            depthRow,
            heightFrac: (spec.hMin + rand() * (spec.hMax - spec.hMin)) * heightVar,
            lean: (rand() - 0.40) * 0.62,
            curve: (rand() - 0.5) * 0.42,
            phase: rand() * Math.PI * 2,
            freq: 1.35 + rand() * 2.1,
            flex: spec.flexMin + rand() * (spec.flexMax - spec.flexMin),
            warmTint: rand(),
            isOlive: rand() < 0.26,
          });
        }
        blades.sort((a, b) => a.depthRow - b.depthRow);
        return { ...spec, blades };
      });

      seedPlumes = [];
      const plumeCount = Math.round((isLowTier ? 52 : 104) * densityScale);
      for (let i = 0; i < plumeCount; i++) {
        const depthRow = 0.06 + Math.pow(rand(), 0.85) * 0.86;
        seedPlumes.push({
          baseXNorm: -0.04 + rand() * 1.08,
          depthRow,
          heightFrac: (0.15 + depthRow * 0.16) * (0.85 + rand() * 0.40),
          lean: (rand() - 0.38) * 0.55,
          phase: rand() * Math.PI * 2,
          freq: 1.05 + rand() * 0.9,
          flex: 0.95 + rand() * 0.55,
          plumeLen: 7 + depthRow * 10 + rand() * 6,
          plumeW: 1.4 + depthRow * 1.4 + rand() * 0.9,
          parallax: 14 + depthRow * 24,
        });
      }
      seedPlumes.sort((a, b) => a.depthRow - b.depthRow);

      wildWeeds = [];
      const weedCount = Math.round((isLowTier ? 30 : 62) * densityScale);
      for (let i = 0; i < weedCount; i++) {
        const depthRow = 0.08 + rand() * 0.86;
        const leafCount = 3 + Math.floor(rand() * 4);
        const leaves = [];
        for (let lf = 0; lf < leafCount; lf++) {
          leaves.push({
            angle: -1.1 + (lf / Math.max(1, leafCount - 1)) * 2.2 + (rand() - 0.5) * 0.35,
            len: 0.65 + rand() * 0.55,
            width: 1.4 + rand() * 1.8,
          });
        }
        wildWeeds.push({
          baseXNorm: -0.03 + rand() * 1.06,
          depthRow,
          size: (7 + depthRow * 12) * (0.8 + rand() * 0.5),
          kind: rand() < 0.52 ? 'rosette' : 'branched',
          phase: rand() * Math.PI * 2,
          freq: 1.2 + rand() * 1.1,
          parallax: 13 + depthRow * 26,
          leaves,
        });
      }
      wildWeeds.sort((a, b) => a.depthRow - b.depthRow);

      dustMotes = [];
      const moteCount = isLowTier ? 18 : 36;
      for (let i = 0; i < moteCount; i++) {
        dustMotes.push({
          xNorm: rand(),
          yFrac: -0.35 + rand() * 1.15,
          radius: 0.85 + rand() * 1.75,
          driftX: 0.008 + rand() * 0.018,
          bobAmp: 4 + rand() * 10,
          phase: rand() * Math.PI * 2,
          twinkleFreq: 0.8 + rand() * 1.8,
          parallax: 20 + rand() * 28,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isLowTier ? 1.55 : 1.65);
      topOffset = Math.floor(height * 0.56);
      const slice = height - topOffset;
      canvas.style.top = `${topOffset}px`;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${slice}px`;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.ceil(slice * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, -topOffset * dpr);
      buildEcosystem();
    };

    let timer;
    const deferResize = () => {
      clearTimeout(timer);
      timer = setTimeout(resize, 110);
    };
    resize();
    window.addEventListener('resize', deferResize);

    let rafId = 0;
    const startTime = performance.now();

    const draw = (now) => {
      const ds = deepSpaceRef?.current;
      const z = ds?.zoom ?? 0;
      const solo = ds?.solo ?? 0;

      if (z <= 0.0005 || solo >= 0.996) {
        if (wasVisible) {
          ctx.clearRect(0, topOffset, width, height - topOffset);
          canvas.style.opacity = '0';
          wasVisible = false;
        }
        rafId = requestAnimationFrame(draw);
        return;
      }

      if (!wasVisible || canvas.style.opacity !== '1') {
        canvas.style.opacity = '1';
        wasVisible = true;
      }

      const zEase = smoothstep01(z);
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const px = pointerRef?.current?.x || 0;
      const py = pointerRef?.current?.y || 0;
      const panX = ds?.panX || 0;
      const panY = ds?.panY || 0;

      // Exact transform math matching .horizon-earth-inner (origin 60%, 67.3%)
      const minScale = isCompact ? 0.70 : 0.66;
      const earthScale = 1.0 - (1.0 - minScale) * zEase;
      const horizonShiftVh = (isCompact ? 1.8 : 2.2) * zEase - panY * 3.8 * zEase;
      const shiftVw = (isCompact ? -0.8 : -2.2) * zEase - panX * 5.0 * zEase;

      const originX = width * 0.60;
      const txPx = width * (shiftVw * 0.01);
      const mapX = (x) => originX + (x - originX) * earthScale + txPx;

      const rawBounds = getStructureScreenBounds(width, height, quality.isPortrait, px);
      const bounds = {
        scale: rawBounds.scale * earthScale,
        truck: {
          left: mapX(rawBounds.truck.left),
          right: mapX(rawBounds.truck.right),
          center: mapX(rawBounds.truck.center),
        },
        windmill: {
          left: mapX(rawBounds.windmill.left),
          right: mapX(rawBounds.windmill.right),
          center: mapX(rawBounds.windmill.center),
        },
        house: {
          left: mapX(rawBounds.house.left),
          right: mapX(rawBounds.house.right),
          center: mapX(rawBounds.house.center),
          porchLeft: mapX(rawBounds.house.porchLeft),
          porchRight: mapX(rawBounds.house.porchRight),
          redDoorCenter: mapX(rawBounds.house.redDoorCenter),
        },
      };

      const baseHorizonFrac = 1 - SHORE_FROM_BOTTOM - WATER_BAND_FRAC;
      const baseWaterH = Math.max(height * WATER_BAND_FRAC, WATER_BAND_MIN_PX);
      const scaledHorizonY =
        height * (baseHorizonFrac + horizonShiftVh * 0.01) + py * PARALLAX_SHORE_Y * earthScale;
      const shoreY = scaledHorizonY + baseWaterH * earthScale;
      const fieldH = Math.max(80, height - shoreY + 18);

      ctx.clearRect(0, topOffset, width, height - topOffset);

      const lightCenterX = width * (isCompact ? 0.38 : 0.36) - (px * 10 + panX * 32 * zEase);
      const truckSkew = Math.max(14, (bounds.truck.center - lightCenterX) * 0.32);
      const millSkew = Math.max(20, (bounds.windmill.center - lightCenterX) * 0.38);
      const houseSkew = Math.max(32, (bounds.house.center - lightCenterX) * 0.42);
      const redRadius = Math.max(20, bounds.scale * 42);

      const evalShadowOcc = (bx, rowFrac) => {
        let shadowOcc = 0;
        if (rowFrac < 0.62) {
          const tShiftL = truckSkew * 0.72 * (rowFrac / 0.56);
          const tShiftR = truckSkew * 1.18 * (rowFrac / 0.56);
          const tLeft = bounds.truck.left - 3 + tShiftL;
          const tRight = bounds.truck.right + 3 + tShiftR;
          const feather = 10 + rowFrac * 24;
          const inTruck =
            smoothstep(tLeft - feather, tLeft + feather * 0.4, bx) *
            (1 - smoothstep(tRight - feather * 0.4, tRight + feather, bx)) *
            (1 - smoothstep(0.18, 0.60, rowFrac));
          shadowOcc = Math.max(shadowOcc, inTruck * 0.85);
        }
        if (rowFrac < 0.96) {
          const hShiftL = houseSkew * 0.72 * (rowFrac / 0.92);
          const hShiftR = houseSkew * 1.18 * (rowFrac / 0.92);
          const hLeft = bounds.house.left - 6 + hShiftL;
          const hRight = bounds.house.right + 12 + hShiftR;
          const feather = 14 + rowFrac * 34;
          const inHouse =
            smoothstep(hLeft - feather, hLeft + feather * 0.4, bx) *
            (1 - smoothstep(hRight - feather * 0.4, hRight + feather, bx)) *
            (1 - smoothstep(0.42, 0.95, rowFrac));
          shadowOcc = Math.max(shadowOcc, inHouse * 0.90);
        }
        if (rowFrac < 0.58) {
          const mCenter = bounds.windmill.center + millSkew * 0.9 * (rowFrac / 0.62);
          const mDist = Math.abs(bx - mCenter);
          if (mDist < 22) {
            const inMill = (1 - smoothstep(4, 22, mDist)) * (1 - smoothstep(0.2, 0.58, rowFrac));
            shadowOcc = Math.max(shadowOcc, inMill * 0.50);
          }
        }
        return shadowOcc;
      };

      // --- 1. PHOTOREALISTIC 3D NORMAL-MAPPED RURAL SOIL ACROSS 100VW (ZERO SEAMS!) ---
      ctx.fillStyle = '#040201';
      ctx.fillRect(0, shoreY + 1, width, fieldH + 12);

      if (soilLayer) {
        ctx.drawImage(
          soilLayer.canvas,
          -soilLayer.padX - px * 11,
          shoreY - soilLayer.padTop,
          soilLayer.totalW,
          Math.max(soilLayer.totalH, fieldH + soilLayer.padTop + 12)
        );
      }

      // Crisp golden shoreline bank contour rim
      const bankRimGrad = ctx.createLinearGradient(0, shoreY, width, shoreY);
      bankRimGrad.addColorStop(0, 'rgba(160, 80, 22, 0.10)');
      bankRimGrad.addColorStop(0.36, 'rgba(255, 212, 122, 0.58)');
      bankRimGrad.addColorStop(0.56, 'rgba(225, 134, 44, 0.28)');
      bankRimGrad.addColorStop(0.80, 'rgba(80, 34, 10, 0.08)');
      bankRimGrad.addColorStop(1, 'rgba(24, 10, 4, 0.04)');
      ctx.strokeStyle = bankRimGrad;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let i = 0; i < terrainRidge.length; i++) {
        const pt = terrainRidge[i];
        const rx = -16 + pt.u * (width + 32) - px * 11;
        const ry = shoreY + 1.5 + pt.dy;
        if (i === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.stroke();

      // Grazing horizon bounce across the upper meadow soil
      const groundGlow = ctx.createRadialGradient(
        lightCenterX + width * 0.03,
        shoreY + fieldH * 0.05,
        8,
        lightCenterX + width * 0.03,
        shoreY + fieldH * 0.08,
        width * 0.44
      );
      groundGlow.addColorStop(0, 'rgba(232, 146, 52, 0.14)');
      groundGlow.addColorStop(0.45, 'rgba(128, 62, 16, 0.05)');
      groundGlow.addColorStop(1, 'rgba(8, 3, 2, 0)');
      ctx.fillStyle = groundGlow;
      ctx.fillRect(0, shoreY + 1, width, fieldH);

      // --- 2. DIRECTIONAL CAST SHADOWS & WINDOW LIGHT POOLS MATCHING SCALED STRUCTURES ---
      const drawCastShadowPoly = (xLeft, xRight, reachFrac, skewRight, opacity) => {
        const y0 = shoreY + 1;
        const y1 = shoreY + fieldH * reachFrac;
        const sGrad = ctx.createLinearGradient(0, y0, 0, y1);
        sGrad.addColorStop(0, `rgba(1, 0, 0, ${opacity})`);
        sGrad.addColorStop(0.62, `rgba(2, 1, 1, ${(opacity * 0.72).toFixed(3)})`);
        sGrad.addColorStop(1, 'rgba(2, 1, 1, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.moveTo(xLeft, y0);
        ctx.lineTo(xRight, y0);
        ctx.lineTo(xRight + skewRight * 1.18, y1);
        ctx.lineTo(xLeft + skewRight * 0.72, y1);
        ctx.closePath();
        ctx.fill();
      };

      drawCastShadowPoly(bounds.truck.left - 3, bounds.truck.right + 3, 0.64, truckSkew, 0.92);
      drawCastShadowPoly(bounds.windmill.left - 2, bounds.windmill.right + 2, 0.68, millSkew, 0.72);
      drawCastShadowPoly(bounds.house.left - 6, bounds.house.right + 10, 0.96, houseSkew, 0.95);

      const porchCenter = (bounds.house.porchLeft + bounds.house.porchRight) * 0.5;
      const porchSpan = Math.max(26, (bounds.house.porchRight - bounds.house.porchLeft) * 0.66);
      const porchSpill = ctx.createRadialGradient(
        porchCenter,
        shoreY + 6,
        4,
        porchCenter,
        shoreY + 11,
        porchSpan
      );
      porchSpill.addColorStop(0, 'rgba(255, 192, 88, 0.34)');
      porchSpill.addColorStop(0.45, 'rgba(210, 108, 28, 0.12)');
      porchSpill.addColorStop(1, 'rgba(180, 82, 16, 0)');
      ctx.fillStyle = porchSpill;
      ctx.fillRect(porchCenter - porchSpan, shoreY, porchSpan * 2, fieldH * 0.38);

      const redSpill = ctx.createRadialGradient(
        bounds.house.redDoorCenter,
        shoreY + 6,
        3,
        bounds.house.redDoorCenter,
        shoreY + 10,
        redRadius * 0.85
      );
      redSpill.addColorStop(0, 'rgba(242, 74, 24, 0.32)');
      redSpill.addColorStop(0.55, 'rgba(168, 38, 10, 0.09)');
      redSpill.addColorStop(1, 'rgba(120, 20, 6, 0)');
      ctx.fillStyle = redSpill;
      ctx.fillRect(bounds.house.redDoorCenter - redRadius * 0.9, shoreY, redRadius * 1.8, fieldH * 0.34);

      const drawWeedsInSlice = (minRow, maxRow) => {
        for (let i = 0; i < wildWeeds.length; i++) {
          const w = wildWeeds[i];
          if (w.depthRow < minRow || w.depthRow >= maxRow) continue;
          const wx = w.baseXNorm * width - px * w.parallax;
          if (wx < -30 || wx > width + 30) continue;
          const wy = shoreY + 4 + w.depthRow * fieldH - py * (w.parallax * 0.15);

          const occ = evalShadowOcc(wx, w.depthRow);
          const distToGlow = Math.abs(wx - lightCenterX) / (width * 0.62);
          const dapple = 0.62 + 0.38 * Math.sin(w.baseXNorm * 19.0 + w.depthRow * 8.0);
          const lit = Math.max(0.05, Math.exp(-distToGlow * distToGlow * 1.55)) * (1 - w.depthRow * 0.56) * (1 - occ) * dapple;

          const gust = Math.sin(w.baseXNorm * 6.8 - t * 1.5 + w.depthRow * 2.2) * 0.24;
          const sway = gust + Math.sin(t * w.freq + w.phase) * 0.08;

          const baseR = Math.round(6 + lit * 26);
          const baseG = Math.round(4 + lit * 14);
          const baseB = Math.round(2 + lit * 5);

          if (w.kind === 'rosette') {
            for (let lf = 0; lf < w.leaves.length; lf++) {
              const leaf = w.leaves[lf];
              const a = -Math.PI * 0.5 + leaf.angle * 0.65 + sway;
              const len = w.size * leaf.len;
              const ex = wx + Math.cos(a) * len;
              const ey = wy + Math.sin(a) * len;
              const cpx = wx + Math.cos(a - 0.22) * len * 0.55;
              const cpy = wy + Math.sin(a - 0.22) * len * 0.55;

              ctx.strokeStyle = `rgb(${baseR},${baseG},${baseB})`;
              ctx.lineWidth = leaf.width;
              ctx.beginPath();
              ctx.moveTo(wx, wy);
              ctx.quadraticCurveTo(cpx, cpy, ex, ey);
              ctx.stroke();

              if (lit > 0.30) {
                ctx.strokeStyle = `rgba(255, 198, 92, ${Math.min(0.85, (lit - 0.20) * 1.15).toFixed(3)})`;
                ctx.lineWidth = Math.max(0.45, leaf.width * 0.28);
                ctx.beginPath();
                ctx.moveTo(cpx, cpy);
                ctx.lineTo(ex, ey);
                ctx.stroke();
              }
            }
          } else {
            const topX = wx + (sway * 14 + 2);
            const topY = wy - w.size * 1.15;
            ctx.strokeStyle = `rgb(${baseR + 3},${baseG + 1},${baseB})`;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(wx, wy);
            ctx.quadraticCurveTo(wx + sway * 5, wy - w.size * 0.55, topX, topY);
            const midX = wx * 0.48 + topX * 0.52;
            const midY = wy * 0.48 + topY * 0.52;
            ctx.moveTo(midX, midY);
            ctx.lineTo(midX - w.size * 0.35 + sway * 5, midY - w.size * 0.32);
            ctx.moveTo(midX, midY + 1.5);
            ctx.lineTo(midX + w.size * 0.36 + sway * 5, midY - w.size * 0.26);
            ctx.stroke();

            if (lit > 0.28) {
              ctx.fillStyle = `rgba(255, 214, 118, ${Math.min(0.82, lit * 0.95).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(topX, topY, 1.15, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      };

      const drawPlumesInSlice = (minRow, maxRow) => {
        for (let i = 0; i < seedPlumes.length; i++) {
          const sp = seedPlumes[i];
          if (sp.depthRow < minRow || sp.depthRow >= maxRow) continue;
          const bx = sp.baseXNorm * width - px * sp.parallax;
          if (bx < -25 || bx > width + 25) continue;
          const by = shoreY + 4 + sp.depthRow * fieldH - py * (sp.parallax * 0.15);
          const bh = Math.max(18, sp.heightFrac * fieldH);

          const wave1 = Math.sin(sp.baseXNorm * 7.4 - t * 1.55 + sp.depthRow * 2.4) * 0.65;
          const wave2 = Math.sin(sp.baseXNorm * 14.8 - t * 2.45 + 1.2) * 0.24;
          const flutter = Math.sin(t * sp.freq + sp.phase) * 0.16;
          const wind = (0.16 + (wave1 + wave2) * 0.78 + flutter) * sp.flex;

          const bendX = (sp.lean + wind * 0.64) * bh;
          const tx = bx + bendX;
          const ty = by - bh + Math.min(bh * 0.30, Math.abs(bendX) * 0.28);
          const cx = bx + bendX * 0.38;
          const cy = by - bh * 0.58;

          const occ = evalShadowOcc(bx, sp.depthRow);
          const distToGlow = Math.abs(bx - lightCenterX) / (width * 0.62);
          const dapple = 0.68 + 0.32 * Math.sin(sp.baseXNorm * 16.0 + sp.depthRow * 6.0);
          const lit = Math.max(0.06, Math.exp(-distToGlow * distToGlow * 1.48)) * (1 - sp.depthRow * 0.44) * (1 - occ * 0.92) * dapple;

          ctx.strokeStyle = lit > 0.40 ? 'rgba(54, 26, 9, 0.92)' : 'rgba(10, 5, 2, 0.96)';
          ctx.lineWidth = 0.85 + sp.depthRow * 0.55;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.quadraticCurveTo(cx, cy, tx, ty);
          ctx.stroke();

          const angle = Math.atan2(ty - cy, tx - cx) + Math.PI * 0.5;
          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(angle);
          ctx.fillStyle = lit > 0.38 ? 'rgba(38, 17, 6, 0.96)' : 'rgba(9, 4, 2, 0.98)';
          ctx.beginPath();
          ctx.ellipse(0, 0, sp.plumeW, sp.plumeLen * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();

          if (lit > 0.24) {
            ctx.strokeStyle = `rgba(255, 214, 114, ${Math.min(0.92, (lit - 0.14) * 1.18).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.6, sp.plumeW * 0.46);
            ctx.beginPath();
            ctx.ellipse(
              -sp.plumeW * 0.18,
              -sp.plumeLen * 0.05,
              sp.plumeW * 0.98,
              sp.plumeLen * 0.48,
              0,
              -Math.PI * 0.9,
              Math.PI * 0.15
            );
            ctx.stroke();
          }
          ctx.restore();
        }
      };

      // --- 3. RENDER ONE CONTINUOUS 4-LOD PRAIRIE ACROSS 100VW ---
      ctx.lineCap = 'round';
      const maxStemIdx = STEM_PALETTE.length - 1;
      const maxOliveIdx = OLIVE_STEM_PALETTE.length - 1;
      const maxTipIdx = TIP_PALETTE.length - 1;
      const sliceBounds = [
        [-0.1, 0.20],
        [0.20, 0.50],
        [0.50, 0.82],
        [0.82, 1.25],
      ];

      for (let l = 0; l < layers.length; l++) {
        const layer = layers[l];
        const parallaxX = -px * layer.parallax;
        const parallaxY = -py * (layer.parallax * 0.15);
        const blades = layer.blades;

        for (let bIdx = 0; bIdx < stemBuckets.length; bIdx++) stemBuckets[bIdx].length = 0;
        for (let bIdx = 0; bIdx < oliveBuckets.length; bIdx++) oliveBuckets[bIdx].length = 0;
        for (let bIdx = 0; bIdx < tipBuckets.length; bIdx++) tipBuckets[bIdx].length = 0;
        warmSpillBucket.length = 0;
        redSpillBucket.length = 0;

        for (let i = 0; i < blades.length; i++) {
          const b = blades[i];
          const bx = b.baseXNorm * width + parallaxX;
          if (bx < -28 || bx > width + 28) continue;

          const by = shoreY + 3 + b.depthRow * fieldH + parallaxY;
          const bh = Math.max(9, b.heightFrac * fieldH);

          const wave1 = Math.sin(b.baseXNorm * 7.8 - t * 1.65 + b.depthRow * 2.5) * 0.62;
          const wave2 = Math.sin(b.baseXNorm * 16.5 - t * 2.75 + 1.4 - b.depthRow * 3.4) * 0.28;
          const flutter = Math.sin(t * b.freq + b.phase) * 0.20;
          const gustEnvelope = 0.62 + 0.38 * Math.sin(b.baseXNorm * 3.2 - t * 0.72);

          const windAngle = (0.14 + (wave1 + wave2) * gustEnvelope + flutter) * b.flex;
          const totalBendX = (b.lean + windAngle * 0.56) * bh;
          const tipDrop = Math.min(bh * 0.28, Math.abs(totalBendX) * 0.25);

          const tx = bx + totalBendX;
          const ty = by - bh + tipDrop;
          const cx = bx + totalBendX * (0.36 + b.curve * 0.3);
          const cy = by - bh * 0.55;

          const rowFrac = Math.max(0, Math.min(1, b.depthRow));
          const shadowOcc = evalShadowOcc(bx, rowFrac);

          const distToGlow = Math.abs(bx - lightCenterX) / (width * 0.62);
          const sunFactor = Math.max(0.06, Math.exp(-distToGlow * distToGlow * 1.52));
          const shadowPatch = 0.64 + 0.36 * Math.sin(b.baseXNorm * 22.0 + rowFrac * 9.5);
          const shimmer = 0.80 + 0.20 * Math.max(0, wave1);
          const depthDarken = 1.0 - rowFrac * 0.58;

          const lit = Math.min(
            1,
            sunFactor * depthDarken * layer.rimBoost * shimmer * shadowPatch * (1.0 - shadowOcc)
          );

          const stemLit = lit * 0.72;
          if (b.isOlive) {
            const oIdx = Math.max(0, Math.min(maxOliveIdx, Math.floor(stemLit * maxOliveIdx + 0.15)));
            oliveBuckets[oIdx].push(bx, by, cx, cy, tx, ty);
          } else {
            const sIdx = Math.max(0, Math.min(maxStemIdx, Math.floor(stemLit * maxStemIdx + 0.18)));
            stemBuckets[sIdx].push(bx, by, cx, cy, tx, ty);
          }

          if (lit > 0.26) {
            const u = 0.56;
            const invU = 1 - u;
            const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
            const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
            const scx = invU * cx + u * tx;
            const scy = invU * cy + u * ty;

            const tipNorm = Math.min(1, (lit - 0.22) * (1.12 + b.warmTint * 0.26));
            const tipBucketIdx = Math.max(0, Math.min(maxTipIdx, Math.floor(tipNorm * maxTipIdx)));
            tipBuckets[tipBucketIdx].push(mx, my, scx, scy, tx, ty);
          } else if (rowFrac < 0.30) {
            if (bx > bounds.house.porchLeft - 10 && bx < bounds.house.porchRight + 10 && b.warmTint > 0.48) {
              const u = 0.54;
              const invU = 1 - u;
              const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
              const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
              warmSpillBucket.push(mx, my, invU * cx + u * tx, invU * cy + u * ty, tx, ty);
            } else if (Math.abs(bx - bounds.house.redDoorCenter) < redRadius * 0.62 && b.warmTint > 0.52) {
              const u = 0.54;
              const invU = 1 - u;
              const mx = invU * invU * bx + 2 * invU * u * cx + u * u * tx;
              const my = invU * invU * by + 2 * invU * u * cy + u * u * ty;
              redSpillBucket.push(mx, my, invU * cx + u * tx, invU * cy + u * ty, tx, ty);
            }
          }
        }

        ctx.lineWidth = layer.lineWidth;
        for (let bIdx = 0; bIdx < stemBuckets.length; bIdx++) {
          const pts = stemBuckets[bIdx];
          if (pts.length === 0) continue;
          ctx.strokeStyle = STEM_PALETTE[bIdx];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }
        for (let bIdx = 0; bIdx < oliveBuckets.length; bIdx++) {
          const pts = oliveBuckets[bIdx];
          if (pts.length === 0) continue;
          ctx.strokeStyle = OLIVE_STEM_PALETTE[bIdx];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }

        ctx.lineWidth = layer.tipWidth;
        for (let bIdx = 0; bIdx < tipBuckets.length; bIdx++) {
          const pts = tipBuckets[bIdx];
          if (pts.length === 0) continue;
          ctx.strokeStyle = TIP_PALETTE[bIdx];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 6) {
            ctx.moveTo(pts[j], pts[j + 1]);
            ctx.quadraticCurveTo(pts[j + 2], pts[j + 3], pts[j + 4], pts[j + 5]);
          }
          ctx.stroke();
        }

        if (warmSpillBucket.length > 0) {
          ctx.strokeStyle = 'rgba(255, 186, 86, 0.42)';
          ctx.beginPath();
          for (let j = 0; j < warmSpillBucket.length; j += 6) {
            ctx.moveTo(warmSpillBucket[j], warmSpillBucket[j + 1]);
            ctx.quadraticCurveTo(warmSpillBucket[j + 2], warmSpillBucket[j + 3], warmSpillBucket[j + 4], warmSpillBucket[j + 5]);
          }
          ctx.stroke();
        }
        if (redSpillBucket.length > 0) {
          ctx.strokeStyle = 'rgba(235, 74, 24, 0.38)';
          ctx.beginPath();
          for (let j = 0; j < redSpillBucket.length; j += 6) {
            ctx.moveTo(redSpillBucket[j], redSpillBucket[j + 1]);
            ctx.quadraticCurveTo(redSpillBucket[j + 2], redSpillBucket[j + 3], redSpillBucket[j + 4], redSpillBucket[j + 5]);
          }
          ctx.stroke();
        }

        const [minR, maxR] = sliceBounds[l];
        drawWeedsInSlice(minR, maxR);
        drawPlumesInSlice(minR, maxR);
      }

      if (!reducedMotion) {
        for (let i = 0; i < dustMotes.length; i++) {
          const m = dustMotes[i];
          const mx = (((m.xNorm + t * m.driftX) % 1.08) - 0.04) * width - px * m.parallax;
          const my = shoreY + m.yFrac * fieldH + Math.sin(t * 0.7 + m.phase) * m.bobAmp - py * 6;
          if (my < shoreY - fieldH * 0.65 || my > height - 6) continue;

          const distGlow = Math.abs(mx - lightCenterX) / (width * 0.65);
          const envGlow = Math.max(0.18, Math.exp(-distGlow * distGlow * 1.08));
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * m.twinkleFreq + m.phase));
          const alpha = envGlow * twinkle * 0.40;
          if (alpha < 0.03) continue;

          const mg = ctx.createRadialGradient(mx, my, 0, mx, my, m.radius * 2.6);
          mg.addColorStop(0, `rgba(255, 232, 168, ${alpha.toFixed(3)})`);
          mg.addColorStop(0.45, `rgba(248, 168, 66, ${(alpha * 0.45).toFixed(3)})`);
          mg.addColorStop(1, 'rgba(220, 120, 32, 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(mx, my, m.radius * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      window.removeEventListener('resize', deferResize);
    };
  }, [deepSpaceRef, pointerRef, quality.isMobileViewport, quality.isPortrait, quality.prefersReducedMotion, quality.tier]);

  return <canvas ref={canvasRef} className="horizon-expanded-prairie" aria-hidden="true" />;
}
