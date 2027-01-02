/**
 * Procedural cinematic 3D-layered galvanized steel farm windmill renderer.
 * - `paintWindmillTower`: baked once into high-DPI offscreen canvas (rear/front lattice legs,
 *   bolted gusset plates, central pump rod, wooden platform, ladder rungs & riveted tail vane).
 * - `drawWindmillWheelLive`: rendered per frame at hub (0, 0) with dynamic angle-dependent
 *   golden metallic specular flashes across all 16 pitched galvanized fan blades!
 *
 * Local coordinate space has hub at (0, 0) and ground base at y = 144.
 */

export function paintWindmillTower(ctx) {
  // 1. Grounded contact ambient occlusion beneath the 4 tower footings
  const ao = ctx.createRadialGradient(0, 144, 3, 0, 144, 24);
  ao.addColorStop(0, 'rgba(2, 1, 1, 0.90)');
  ao.addColorStop(0.65, 'rgba(4, 2, 1, 0.48)');
  ao.addColorStop(1, 'rgba(4, 2, 1, 0)');
  ctx.fillStyle = ao;
  ctx.beginPath();
  ctx.ellipse(0, 144, 24, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  const tiers = [
    { y: 144, halfW: 15.2 },
    { y: 121, halfW: 13.0 },
    { y: 95, halfW: 10.8 },
    { y: 69, halfW: 8.6 },
    { y: 45, halfW: 6.5 },
    { y: 24, halfW: 4.7 },
    { y: 7, halfW: 3.3 },
  ];

  // 2. Rear lattice structure (slightly deeper atmospheric dark bronze for true 3D depth)
  ctx.strokeStyle = '#120905';
  ctx.lineCap = 'round';
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(-7.2, 144);
  ctx.lineTo(-1.6, 7);
  ctx.moveTo(7.2, 144);
  ctx.lineTo(1.6, 7);
  ctx.stroke();

  // Rear X-braces
  ctx.strokeStyle = 'rgba(18, 9, 5, 0.72)';
  ctx.lineWidth = 0.7;
  for (let i = 0; i < tiers.length - 1; i++) {
    const a = tiers[i];
    const b = tiers[i + 1];
    ctx.beginPath();
    ctx.moveTo(-a.halfW * 0.47, a.y);
    ctx.lineTo(b.halfW * 0.47, b.y);
    ctx.moveTo(a.halfW * 0.47, a.y);
    ctx.lineTo(-b.halfW * 0.47, b.y);
    ctx.stroke();
  }

  // 3. Central vertical wooden/steel pump rod running up the tower axis
  ctx.strokeStyle = '#170b06';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(0, 144);
  ctx.lineTo(0, 4);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(245, 176, 86, 0.25)';
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(-0.5, 140);
  ctx.lineTo(-0.5, 8);
  ctx.stroke();

  // 4. Front steel lattice girts, X-braces & bolted steel gusset plates
  for (let i = 0; i < tiers.length - 1; i++) {
    const a = tiers[i];
    const b = tiers[i + 1];

    // Horizontal angle-iron girt
    ctx.strokeStyle = '#1a0d07';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(-a.halfW, a.y);
    ctx.lineTo(a.halfW, a.y);
    ctx.stroke();

    // Warm golden edge glint on top of horizontal girt
    ctx.strokeStyle = 'rgba(245, 174, 82, 0.24)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(-a.halfW + 0.5, a.y - 0.5);
    ctx.lineTo(a.halfW - 0.5, a.y - 0.5);
    ctx.stroke();

    // Diagonal front X-bracing
    ctx.strokeStyle = '#160b06';
    ctx.lineWidth = 0.92;
    ctx.beginPath();
    ctx.moveTo(-a.halfW, a.y);
    ctx.lineTo(b.halfW, b.y);
    ctx.moveTo(a.halfW, a.y);
    ctx.lineTo(-b.halfW, b.y);
    ctx.stroke();

    // Subtle bolted steel gusset plates at leg joints
    ctx.fillStyle = '#201008';
    ctx.fillRect(-a.halfW - 1.2, a.y - 1.3, 2.4, 2.6);
    ctx.fillRect(a.halfW - 1.2, a.y - 1.3, 2.4, 2.6);
  }

  // Slender maintenance ladder rungs running up the left-inner rail
  ctx.strokeStyle = '#1b0d07';
  ctx.lineWidth = 0.7;
  for (let ly = 136; ly >= 16; ly -= 6.5) {
    const frac = (144 - ly) / 137;
    const lx = -(15.2 * (1 - frac) + 3.3 * frac);
    ctx.beginPath();
    ctx.moveTo(lx + 1.0, ly);
    ctx.lineTo(lx + 4.8, ly);
    ctx.stroke();
  }

  // 5. Front primary steel angle-iron legs with metallic golden contraluz specular
  ctx.strokeStyle = '#140a06';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-15.2, 144);
  ctx.lineTo(-3.3, 6.5);
  ctx.moveTo(15.2, 144);
  ctx.lineTo(3.3, 6.5);
  ctx.stroke();

  // Warm sunlit galvanized steel rim along the left tower leg facing Gargantua (razor edge, no thick halo)
  ctx.save();
  ctx.shadowColor = 'rgba(255, 198, 96, 0.72)';
  ctx.shadowBlur = 1.2;
  ctx.strokeStyle = 'rgba(255, 228, 154, 0.88)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-15.8, 142);
  ctx.lineTo(-3.8, 6.5);
  ctx.stroke();
  ctx.restore();

  // Faint secondary metallic bounce on inner edge of right leg
  ctx.strokeStyle = 'rgba(232, 152, 68, 0.16)';
  ctx.lineWidth = 0.55;
  ctx.beginPath();
  ctx.moveTo(14.5, 142);
  ctx.lineTo(2.8, 7.5);
  ctx.stroke();

  // 6. Upper wooden maintenance platform, cast-iron gearbox housing & riveted tail vane
  ctx.fillStyle = '#1b0d07';
  ctx.fillRect(-7.5, 10.5, 15, 2.4);
  ctx.fillStyle = 'rgba(255, 202, 118, 0.44)';
  ctx.fillRect(-7.5, 10.2, 15, 0.7);

  // Cast-iron gearbox & pivot neck
  ctx.fillStyle = '#150a05';
  ctx.fillRect(-3.6, -2.5, 8.8, 7.5);
  ctx.fillStyle = 'rgba(255, 206, 122, 0.45)';
  ctx.fillRect(-3.6, -2.5, 8.2, 1.0);

  // Tail boom truss extending right
  ctx.strokeStyle = '#190c06';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(4, -0.5);
  ctx.lineTo(28, -2.4);
  ctx.stroke();
  ctx.strokeStyle = '#140a05';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(4, 2.8);
  ctx.lineTo(22, -0.2);
  ctx.stroke();

  // Galvanized sheet-metal tail vane with structural ribs & warm rim catchlight
  const vaneGrad = ctx.createLinearGradient(20, -8, 34, 4);
  vaneGrad.addColorStop(0, '#361b0c');
  vaneGrad.addColorStop(0.55, '#1b0d07');
  vaneGrad.addColorStop(1, '#0e0604');
  ctx.fillStyle = vaneGrad;
  ctx.beginPath();
  ctx.moveTo(19.5, -5.8);
  ctx.lineTo(34.5, -8.5);
  ctx.lineTo(33.2, 4.4);
  ctx.lineTo(19.5, 2.0);
  ctx.closePath();
  ctx.fill();

  // Vane structural stiffening ribs
  ctx.strokeStyle = 'rgba(7, 3, 2, 0.7)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(20, -2.2);
  ctx.lineTo(33.8, -3.5);
  ctx.moveTo(20, 0.4);
  ctx.lineTo(33.4, 0.8);
  ctx.stroke();

  // Golden top edge on tail vane
  ctx.strokeStyle = 'rgba(255, 212, 134, 0.64)';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(19.5, -5.8);
  ctx.lineTo(34.5, -8.5);
  ctx.stroke();
}

/**
 * Renders the 16-blade galvanized steel windmill wheel live at hub (0, 0)
 * with real-time angle-dependent metallic golden specular reflection as each blade rotates.
 */
export function drawWindmillWheelLive(ctx, rotationRad) {
  ctx.save();
  ctx.rotate(rotationRad);

  const bladeCount = 16;
  const outerR = 23.2;
  const innerR = 6.2;

  // 6 structural radial spokes behind blades
  ctx.strokeStyle = '#180c06';
  ctx.lineWidth = 1.05;
  for (let s = 0; s < 6; s++) {
    const a = (s / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
    ctx.stroke();
  }

  // 16 pitched galvanized steel fan blades with live angle-dependent specular sheen!
  for (let i = 0; i < bladeCount; i++) {
    const localAngle = (i / bladeCount) * Math.PI * 2;
    const worldAngle = localAngle + rotationRad;

    // Gargantua light sits left-above (~ -2.45 rad). Keep blade faces deeply shadowed and trigger
    // small sharp metallic golden flashes only at peak grazing angle!
    const spec = Math.max(0, Math.cos(worldAngle + 2.35));
    const glint = Math.pow(spec, 6.2);

    const rCol = Math.round(9 + spec * 18 + glint * 155);
    const gCol = Math.round(5 + spec * 9 + glint * 98);
    const bCol = Math.round(3 + spec * 3 + glint * 40);

    ctx.save();
    ctx.rotate(localAngle);

    ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
    ctx.beginPath();
    ctx.moveTo(-0.9, -innerR);
    ctx.lineTo(1.5, -innerR);
    ctx.lineTo(2.7, -outerR + 0.6);
    ctx.lineTo(-1.5, -outerR + 0.6);
    ctx.closePath();
    ctx.fill();

    // Crisp hairline metallic edge glint only on backlit leading edge
    if (glint > 0.04) {
      ctx.strokeStyle = `rgba(255, 224, 146, ${(0.14 + glint * 0.80).toFixed(3)})`;
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.moveTo(-0.9, -innerR);
      ctx.lineTo(-1.5, -outerR + 0.6);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Concentric inner & outer steel tension rings
  ctx.strokeStyle = '#0e0704';
  ctx.lineWidth = 1.45;
  ctx.beginPath();
  ctx.arc(0, 0, outerR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#110804';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.arc(0, 0, 12.2, 0, Math.PI * 2);
  ctx.stroke();

  // Sharp golden rim glint wrapping only the sunlit left arc of the wheel ring
  ctx.save();
  ctx.rotate(-rotationRad);
  ctx.strokeStyle = 'rgba(255, 222, 138, 0.72)';
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.arc(0, 0, outerR + 0.3, Math.PI * 0.74, Math.PI * 1.38);
  ctx.stroke();
  ctx.restore();

  // Cast-iron hub boss & bright bolt head
  ctx.fillStyle = '#130905';
  ctx.beginPath();
  ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 216, 138, 0.78)';
  ctx.beginPath();
  ctx.arc(-0.9, -0.9, 1.35, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
