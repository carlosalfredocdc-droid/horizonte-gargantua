/**
 * Procedural cinematic classic square-body pickup truck renderer for high-DPI offscreen baking.
 * Local coordinate space matches SVG pickup bounds: width ~160, height ~60
 * with origin (0, 0) at top-left and tire ground contact at y = 54.
 */

function traceTruckBodyPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(4, 38);
  ctx.lineTo(4, 32);
  ctx.lineTo(7, 30);
  ctx.lineTo(7, 24);
  ctx.bezierCurveTo(7, 21, 10, 19.5, 16, 19.2);
  ctx.lineTo(53, 18.2);
  ctx.lineTo(67, 4.2);
  ctx.bezierCurveTo(69.2, 2.2, 72.2, 1.8, 76.5, 1.8);
  ctx.lineTo(96.5, 1.8);
  ctx.bezierCurveTo(99.5, 1.8, 101.4, 3.4, 101.8, 6.4);
  ctx.lineTo(102.5, 19.2);
  ctx.lineTo(148, 19.4);
  ctx.bezierCurveTo(150.8, 19.5, 152.2, 21, 152.2, 23.8);
  ctx.lineTo(152.2, 34.8);
  ctx.lineTo(155, 35.8);
  ctx.lineTo(155, 39.5);
  ctx.lineTo(141, 39.8);
  ctx.bezierCurveTo(139.2, 29.8, 132, 25.5, 123, 25.5);
  ctx.bezierCurveTo(114, 25.5, 106.8, 29.8, 105, 39.8);
  ctx.lineTo(48, 39.8);
  ctx.bezierCurveTo(46.2, 29.8, 39, 25.5, 30, 25.5);
  ctx.bezierCurveTo(21, 25.5, 13.8, 29.8, 12, 39.8);
  ctx.lineTo(4, 39.2);
  ctx.closePath();
}

function drawDetailedWheel(ctx, cx, cy, r) {
  // Deep recessed wheel-well shadow halo
  ctx.fillStyle = '#040201';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 1.1, 0, Math.PI * 2);
  ctx.fill();

  // Sculpted rubber tire body with subtle warm sidewall bounce
  const tireGrad = ctx.createRadialGradient(cx - 2.5, cy - 3.0, r * 0.45, cx, cy, r);
  tireGrad.addColorStop(0, '#1c100a');
  tireGrad.addColorStop(0.68, '#0c0705');
  tireGrad.addColorStop(0.92, '#160c07');
  tireGrad.addColorStop(1, '#050302');
  ctx.fillStyle = tireGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Subtle curved rubber sidewall highlight catching Gargantua horizon glow
  ctx.strokeStyle = 'rgba(235, 162, 84, 0.20)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.80, -Math.PI * 0.85, -Math.PI * 0.15);
  ctx.stroke();

  // Recessed steel wheel dish
  const rimR = r * 0.58;
  const rimGrad = ctx.createLinearGradient(cx - rimR, cy - rimR, cx + rimR, cy + rimR);
  rimGrad.addColorStop(0, '#3a2011');
  rimGrad.addColorStop(0.35, '#190d07');
  rimGrad.addColorStop(0.75, '#0b0503');
  rimGrad.addColorStop(1, '#26140a');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, rimR, 0, Math.PI * 2);
  ctx.fill();

  // Metallic outer rim lip specular catching golden backlight
  ctx.strokeStyle = 'rgba(255, 206, 128, 0.62)';
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.arc(cx, cy, rimR, -Math.PI * 0.92, Math.PI * 0.18);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(130, 68, 28, 0.42)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.arc(cx, cy, rimR, Math.PI * 0.18, Math.PI * 1.08);
  ctx.stroke();

  // 5-slot classic steel truck rim vents + lug bolts
  ctx.fillStyle = '#070302';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - 0.3;
    const sx = cx + Math.cos(a) * (rimR * 0.62);
    const sy = cy + Math.sin(a) * (rimR * 0.62);
    ctx.beginPath();
    ctx.arc(sx, sy, 1.05, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center metallic hubcap dome with bright top glint
  const hubGrad = ctx.createRadialGradient(cx - 0.8, cy - 0.9, 0.2, cx, cy, 3.0);
  hubGrad.addColorStop(0, '#ffd89a');
  hubGrad.addColorStop(0.45, '#8c4c1e');
  hubGrad.addColorStop(1, '#180c06');
  ctx.fillStyle = hubGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 2.7, 0, Math.PI * 2);
  ctx.fill();
}

export function paintCinematicPickup(ctx) {
  // 1. Tight grounded contact AO beneath tires + soft under-chassis ambient shadow
  // (keeps bright golden shoreline light visible through the undercarriage clearance!)
  const drawAO = (cx, cy, rx, ry, alpha) => {
    const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, rx);
    g.addColorStop(0, `rgba(2, 1, 1, ${alpha})`);
    g.addColorStop(0.65, `rgba(4, 2, 1, ${(alpha * 0.55).toFixed(3)})`);
    g.addColorStop(1, 'rgba(4, 2, 1, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawAO(30, 54.0, 18, 3.4, 0.96);
  drawAO(123, 54.0, 18, 3.4, 0.96);
  drawAO(77, 54.4, 78, 3.0, 0.72);

  // 2. Mechanical undercarriage details (differential, leaf spring, frame rail & exhaust pipe)
  ctx.fillStyle = '#090503';
  ctx.fillRect(46, 39.2, 60, 2.6);
  // Rear differential pumpkin & exhaust tailpipe peeking slightly behind rear tire
  ctx.beginPath();
  ctx.arc(109, 41.8, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#180d07';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(64, 41.6);
  ctx.lineTo(148, 41.0);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(245, 178, 92, 0.34)';
  ctx.lineWidth = 0.55;
  ctx.beginPath();
  ctx.moveTo(140, 40.5);
  ctx.lineTo(150, 40.4);
  ctx.stroke();

  // 3. Sculpted 3D metallic body shading clipped inside the classic square-body silhouette
  ctx.save();
  traceTruckBodyPath(ctx);
  ctx.clip();

  // Base dark automotive paint (deep metallic bronze-charcoal reflecting sky above & dark ground below)
  const bodyGrad = ctx.createLinearGradient(0, 2, 0, 41);
  bodyGrad.addColorStop(0, '#3a1e0e');     // Warm sky reflection on cab roof crown
  bodyGrad.addColorStop(0.24, '#1b0d07');  // Upper pillars
  bodyGrad.addColorStop(0.44, '#442310');  // Bright sculpted shoulder crease catching horizon!
  bodyGrad.addColorStop(0.56, '#140a05');  // Dark lower flank reflecting earth
  bodyGrad.addColorStop(0.84, '#090403');  // Lower rocker panel shadow
  bodyGrad.addColorStop(1, '#1c0e07');     // Subtle warm ground bounce along rocker edge
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(0, 0, 160, 45);

  // Horizontal directional shading (brighter golden wrap on left hood/fender facing Gargantua)
  const hoodWrap = ctx.createLinearGradient(4, 18, 152, 24);
  hoodWrap.addColorStop(0, 'rgba(255, 186, 94, 0.28)');
  hoodWrap.addColorStop(0.32, 'rgba(235, 144, 58, 0.14)');
  hoodWrap.addColorStop(0.70, 'rgba(120, 56, 18, 0.04)');
  hoodWrap.addColorStop(1, 'rgba(0, 0, 0, 0.32)');
  ctx.fillStyle = hoodWrap;
  ctx.fillRect(4, 18, 152, 24);

  // Crisp metallic side body-line reflection strip running from front fender across door to taillight
  const trimGrad = ctx.createLinearGradient(8, 25.5, 151, 25.5);
  trimGrad.addColorStop(0, 'rgba(255, 224, 156, 0.56)');
  trimGrad.addColorStop(0.45, 'rgba(240, 164, 76, 0.34)');
  trimGrad.addColorStop(1, 'rgba(165, 86, 32, 0.22)');
  ctx.fillStyle = trimGrad;
  ctx.fillRect(8, 24.4, 143, 1.3);
  ctx.fillStyle = 'rgba(4, 2, 1, 0.72)';
  ctx.fillRect(8, 25.7, 143, 1.0);

  // Lower rocker stainless trim strip catching warm bounce
  ctx.fillStyle = 'rgba(210, 134, 62, 0.24)';
  ctx.fillRect(48, 37.6, 56, 0.9);

  // Panel seams: hood shut-line, door seam, cab-to-bed gap!
  ctx.strokeStyle = 'rgba(3, 1, 1, 0.85)';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  // Front hood seam
  ctx.moveTo(52, 18.5);
  ctx.lineTo(52, 39.5);
  // Door vertical shut-line
  ctx.moveTo(96, 19.2);
  ctx.lineTo(96, 39.2);
  // Distinct cab-to-pickup-bed physical gap
  ctx.moveTo(101.8, 19.2);
  ctx.lineTo(101.8, 39.8);
  ctx.stroke();

  // Subtle warm highlight right beside cab-to-bed gap
  ctx.strokeStyle = 'rgba(245, 174, 86, 0.32)';
  ctx.lineWidth = 0.65;
  ctx.beginPath();
  ctx.moveTo(102.7, 19.6);
  ctx.lineTo(102.7, 36.5);
  ctx.stroke();

  // Chrome door handle & subtle keyhole glint
  ctx.fillStyle = '#060302';
  ctx.fillRect(85.5, 22.8, 6.2, 1.8);
  ctx.fillStyle = 'rgba(255, 224, 162, 0.72)';
  ctx.fillRect(86.0, 22.8, 5.2, 0.75);

  // Subtle front headlight bezel glass catchlight on far-left nose
  ctx.fillStyle = '#180c06';
  ctx.fillRect(6.5, 23.2, 2.4, 5.6);
  ctx.fillStyle = 'rgba(255, 218, 148, 0.56)';
  ctx.fillRect(6.5, 23.6, 1.2, 4.4);

  // Subtle dark ruby rear taillight lens (unlit, catching faint twilight glint)
  ctx.fillStyle = '#380e06';
  ctx.fillRect(149.8, 22.5, 2.4, 7.2);
  ctx.fillStyle = 'rgba(232, 86, 40, 0.38)';
  ctx.fillRect(150.2, 23.2, 1.4, 2.8);

  ctx.restore();

  // 4. Translucent backlit cabin glass with realistic interior silhouettes & exterior sky reflection!
  ctx.save();
  ctx.beginPath();
  // Side door + quarter window opening inside cab roof
  ctx.moveTo(57.2, 17.8);
  ctx.lineTo(68.2, 5.6);
  ctx.lineTo(95.5, 5.6);
  ctx.lineTo(97.2, 17.8);
  ctx.closePath();
  ctx.clip();

  // Warm glowing golden horizon light filtering softly through the translucent cab glass
  const glassBacklight = ctx.createLinearGradient(58, 5, 96, 18);
  glassBacklight.addColorStop(0, 'rgba(255, 204, 118, 0.42)');
  glassBacklight.addColorStop(0.55, 'rgba(218, 126, 46, 0.26)');
  glassBacklight.addColorStop(1, 'rgba(92, 42, 14, 0.20)');
  ctx.fillStyle = glassBacklight;
  ctx.fillRect(56, 4, 44, 15);

  // Interior silhouettes visible through the backlit cab glass:
  // Steering wheel rim & column on left
  ctx.strokeStyle = '#090402';
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(64.5, 17.8);
  ctx.lineTo(69.5, 13.4);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(70.5, 13.2, 1.2, 3.0, -0.45, 0, Math.PI * 2);
  ctx.stroke();

  // Bench seat backrest & headrest silhouette on right
  ctx.fillStyle = '#090402';
  ctx.beginPath();
  ctx.moveTo(83.5, 18.0);
  ctx.lineTo(86.2, 10.6);
  ctx.quadraticCurveTo(88.2, 9.6, 91.5, 10.2);
  ctx.lineTo(93.8, 18.0);
  ctx.closePath();
  ctx.fill();

  // Rearview mirror hanging from top windshield
  ctx.fillRect(68.2, 6.2, 2.8, 1.4);

  // Vent window vertical divider bar
  ctx.strokeStyle = '#0b0503';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(68.8, 5.6);
  ctx.lineTo(66.2, 17.8);
  ctx.stroke();

  // Crisp diagonal exterior sky specular reflection across the glass pane
  ctx.fillStyle = 'rgba(255, 240, 198, 0.18)';
  ctx.beginPath();
  ctx.moveTo(73, 5.6);
  ctx.lineTo(81, 5.6);
  ctx.lineTo(75, 17.8);
  ctx.lineTo(68, 17.8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Cab window outer dark rubber weatherstrip & chrome edge catch
  ctx.strokeStyle = '#080402';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(57.2, 17.8);
  ctx.lineTo(68.2, 5.6);
  ctx.lineTo(95.5, 5.6);
  ctx.lineTo(97.2, 17.8);
  ctx.closePath();
  ctx.stroke();

  // Exterior chrome side mirror on slender metal bracket
  ctx.strokeStyle = '#180c07';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(61.5, 18.2);
  ctx.lineTo(59.2, 15.2);
  ctx.stroke();
  ctx.fillStyle = '#0b0503';
  ctx.fillRect(56.8, 13.4, 3.2, 4.2);
  ctx.fillStyle = 'rgba(255, 218, 146, 0.65)';
  ctx.fillRect(56.8, 13.4, 0.9, 3.8);

  // 5. Chrome front & rear bumpers catching crisp metallic specular highlights
  ctx.fillStyle = '#1d0f08';
  ctx.fillRect(2.6, 33.2, 4.8, 5.2);
  ctx.fillStyle = 'rgba(255, 232, 178, 0.85)';
  ctx.fillRect(2.6, 33.2, 4.4, 1.3);

  ctx.fillStyle = '#180c07';
  ctx.fillRect(150.5, 34.8, 5.2, 4.8);
  ctx.fillStyle = 'rgba(255, 210, 134, 0.62)';
  ctx.fillRect(150.8, 34.8, 4.6, 1.1);

  // 6. Detailed 3D wheels & sculpted metallic rims
  drawDetailedWheel(ctx, 30, 41.5, 12.5);
  drawDetailedWheel(ctx, 123, 41.5, 12.5);

  // 7. Optical golden Gargantua contraluz rim wrapping hood, windshield, roof & cargo bed rail
  ctx.save();
  ctx.shadowColor = 'rgba(255, 192, 86, 0.92)';
  ctx.shadowBlur = 4.5;
  ctx.strokeStyle = 'rgba(255, 212, 128, 0.88)';
  ctx.lineWidth = 1.75;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(9, 19.6);
  ctx.lineTo(53, 18.2);
  ctx.lineTo(67, 4.2);
  ctx.bezierCurveTo(69.2, 2.2, 72.2, 1.8, 76.5, 1.8);
  ctx.lineTo(96.5, 1.8);
  ctx.bezierCurveTo(99.5, 1.8, 101.4, 3.4, 101.8, 6.4);
  ctx.lineTo(102.5, 19.2);
  ctx.lineTo(149, 19.4);
  ctx.stroke();
  ctx.restore();

  // Razor-crisp ivory-gold inner specular line
  ctx.strokeStyle = 'rgba(255, 245, 212, 0.78)';
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.moveTo(10, 19.6);
  ctx.lineTo(53, 18.2);
  ctx.lineTo(67, 4.2);
  ctx.bezierCurveTo(69.2, 2.2, 72.2, 1.8, 76.5, 1.8);
  ctx.lineTo(96.5, 1.8);
  ctx.stroke();

  // Crisp wheel-well fender flare golden catchlights
  ctx.strokeStyle = 'rgba(255, 206, 118, 0.76)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(14.5, 34.5);
  ctx.bezierCurveTo(17, 28, 23, 25.6, 30, 25.6);
  ctx.bezierCurveTo(37, 25.6, 43, 28, 45.5, 34.5);
  ctx.moveTo(107.5, 34.5);
  ctx.bezierCurveTo(110, 28, 116, 25.6, 123, 25.6);
  ctx.bezierCurveTo(130, 25.6, 136, 28, 138.5, 34.5);
  ctx.stroke();
}
