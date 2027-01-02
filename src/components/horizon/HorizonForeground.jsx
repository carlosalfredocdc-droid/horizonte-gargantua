import { useEffect, useState } from 'react';
import HorizonWaterCanvas from './HorizonWaterCanvas';
import HorizonGrassCanvas from './HorizonGrassCanvas';

/**
 * Multi-plane backlit lakeside prairie foreground ("a contraluz de Gargantua").
 *
 * Depth order (back -> front):
 *  1. Animated reflective lake/water plane & warm horizon mist (HorizonWaterCanvas)
 *  2. Midground shoreline silhouettes & lit 3/4 architecture:
 *     - Classic spinning farm windmill nestled behind the homestead
 *     - Centered vintage square-body pickup truck on the glowing shoreline
 *     - 3/4 perspective farmhouse on the right with dormers, porch, chimney & warm glowing windows
 *  3. Animated multi-layer backlit prairie grass field swaying in traveling wind waves (HorizonGrassCanvas)
 *  4. Subtle cinematic telemetry HUD & vignette
 */
export default function HorizonForeground({ pointerRef, quality }) {
  const isPortrait = quality?.isPortrait ?? false;
  const [hudStats, setHudStats] = useState({ elapsed: '00:00:00', fps: 60 });

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    let frameCount = 0;
    let lastSample = start;
    let measuredFps = 60;

    const tick = (now) => {
      frameCount += 1;
      const dt = now - lastSample;
      if (dt >= 500) {
        measuredFps = Math.max(1, Math.min(240, Math.round((frameCount * 1000) / dt)));
        frameCount = 0;
        lastSample = now;

        const totalSec = Math.floor((now - start) / 1000);
        const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
        const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
        const secs = String(totalSec % 60).padStart(2, '0');
        setHudStats({ elapsed: `${hrs}:${mins}:${secs}`, fps: measuredFps });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Desktop frames full 1600-wide horizon; portrait frames truck + windmill + farmhouse cleanly
  const viewBox = isPortrait ? '590 0 820 340' : '0 0 1600 340';

  return (
    <div className="horizon-stage" aria-hidden="true">
      {/* === LAYER 1: ANIMATED REFLECTIVE WATER & HORIZON ATMOSPHERE === */}
      <HorizonWaterCanvas pointerRef={pointerRef} quality={quality} />

      {/* === LAYER 2: MIDGROUND WINDMILL, PICKUP TRUCK & 3/4 FARMHOUSE === */}
      <div className="horizon-midground-wrap">
        <svg
          className="horizon-midground-svg"
          viewBox={viewBox}
          preserveAspectRatio="xMidYMax meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Warm golden backlit rim gradient */}
            <linearGradient id="rimGold" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#ffeab8" stopOpacity="0.98" />
              <stop offset="45%" stopColor="#f5a642" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#a84a14" stopOpacity="0.28" />
            </linearGradient>

            {/* Roof slope catching rich warm Gargantua amber glow on the left fading to deep umber */}
            <linearGradient id="houseRoofLeft" x1="0" y1="0.12" x2="1" y2="0.88">
              <stop offset="0%" stopColor="#5e2c0f" />
              <stop offset="30%" stopColor="#3b1a09" />
              <stop offset="68%" stopColor="#1e0c05" />
              <stop offset="100%" stopColor="#110704" />
            </linearGradient>

            {/* Right gable roof overhang shadow */}
            <linearGradient id="houseRoofRight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#261107" />
              <stop offset="100%" stopColor="#0b0503" />
            </linearGradient>

            {/* Left porch clapboard wall subtly warmed by indoor amber light */}
            <linearGradient id="houseSideWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1c0b05" />
              <stop offset="50%" stopColor="#331708" />
              <stop offset="100%" stopColor="#1f0d05" />
            </linearGradient>

            {/* Front/right 3/4 gable facade */}
            <linearGradient id="houseFrontWall" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#200d05" />
              <stop offset="60%" stopColor="#140804" />
              <stop offset="100%" stopColor="#0a0403" />
            </linearGradient>

            {/* Rich warm honey-cream window glass gradient */}
            <linearGradient id="windowCream" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#fff0c6" />
              <stop offset="52%" stopColor="#ffc86e" />
              <stop offset="100%" stopColor="#e88228" />
            </linearGradient>

            {/* Warm amber-red hearth glow for right entry doorway & center porch window */}
            <radialGradient id="hearthRedGlow" cx="50%" cy="46%" r="62%">
              <stop offset="0%" stopColor="#ff9a42" />
              <stop offset="46%" stopColor="#d13b12" />
              <stop offset="100%" stopColor="#5e1406" />
            </radialGradient>

            {/* Warm window light spill cast down onto porch floor & ground */}
            <radialGradient id="porchSpill" cx="50%" cy="30%" r="55%">
              <stop offset="0%" stopColor="#ffb856" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#d96e20" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>

            {/* Soft warm glow filter for lit farmhouse windows */}
            <filter id="windowWarmGlow" x="-65%" y="-65%" width="230%" height="230%">
              <feGaussianBlur stdDeviation="4.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Stronger warm halo for porch spill & hearth light */}
            <filter id="softHalo" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="7.5" />
            </filter>

            {/* Soft golden optical light-wrap glow along strongly backlit edges */}
            <filter id="backlightHalo" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.6" result="wrap" />
              <feMerge>
                <feMergeNode in="wrap" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Deep recessed porch & eave ambient occlusion */}
            <linearGradient id="porchDepthAO" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#030101" stopOpacity="0.92" />
              <stop offset="38%" stopColor="#050201" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#050201" stopOpacity="0" />
            </linearGradient>

            {/* Soft grounded contact AO gradient */}
            <radialGradient id="contactAO" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#020101" stopOpacity="0.95" />
              <stop offset="68%" stopColor="#040201" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#040201" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* --- 2A. DISTANT FARM WINDMILL (kept behind the homestead left-rear) --- */}
          <g className="layer-windmill">
            <g transform="translate(992, 194)">
              {/* Ground contact shadow */}
              <ellipse cx="0" cy="144" rx="22" ry="3.2" fill="#060302" opacity="0.82" />

              {/* Slender tapered 4-leg steel lattice tower */}
              <g stroke="#140b07" strokeLinecap="round" fill="none">
                {/* Main outer legs */}
                <line x1="-15" y1="144" x2="-3.4" y2="6" strokeWidth="2.1" />
                <line x1="15" y1="144" x2="3.4" y2="6" strokeWidth="2.1" />
                {/* Inner perspective legs */}
                <line x1="-7" y1="144" x2="-1.6" y2="6" strokeWidth="1.2" opacity="0.8" />
                <line x1="7" y1="144" x2="1.6" y2="6" strokeWidth="1.2" opacity="0.8" />

                {/* Horizontal girts & cross-bracing */}
                <line x1="-13.2" y1="122" x2="13.2" y2="122" strokeWidth="1.15" />
                <line x1="-11.0" y1="96" x2="11.0" y2="96" strokeWidth="1.15" />
                <line x1="-8.8" y1="70" x2="8.8" y2="70" strokeWidth="1.1" />
                <line x1="-6.6" y1="45" x2="6.6" y2="45" strokeWidth="1.05" />
                <line x1="-4.8" y1="24" x2="4.8" y2="24" strokeWidth="1.0" />

                {/* X-braces */}
                <line x1="-13" y1="122" x2="11" y2="96" strokeWidth="0.9" opacity="0.85" />
                <line x1="13" y1="122" x2="-11" y2="96" strokeWidth="0.9" opacity="0.85" />
                <line x1="-11" y1="96" x2="8.8" y2="70" strokeWidth="0.9" opacity="0.85" />
                <line x1="11" y1="96" x2="-8.8" y2="70" strokeWidth="0.9" opacity="0.85" />
                <line x1="-8.8" y1="70" x2="6.6" y2="45" strokeWidth="0.85" opacity="0.85" />
                <line x1="8.8" y1="70" x2="-6.6" y2="45" strokeWidth="0.85" opacity="0.85" />
                <line x1="-6.6" y1="45" x2="4.8" y2="24" strokeWidth="0.8" opacity="0.85" />
                <line x1="6.6" y1="45" x2="-4.8" y2="24" strokeWidth="0.8" opacity="0.85" />
              </g>

              {/* Warm golden backlight rim along left tower leg */}
              <line
                x1="-15.3"
                y1="142"
                x2="-3.6"
                y2="6"
                stroke="#f8cc8e"
                strokeOpacity="0.52"
                strokeWidth="0.95"
              />

              {/* Platform & vane tail extending slightly right */}
              <line x1="-6.5" y1="10" x2="6.5" y2="10" stroke="#180d08" strokeWidth="2.0" />
              <line x1="2" y1="0" x2="26" y2="-2" stroke="#160c07" strokeWidth="1.5" />
              <polygon points="20,-6 32,-8 31,4 20,2" fill="#130a06" />
              <line x1="20" y1="-6" x2="32" y2="-8" stroke="#f0be7c" strokeOpacity="0.48" strokeWidth="0.9" />

              {/* Classic multi-blade rotating farm windmill wheel */}
              <g className="windmill-wheel">
                <circle r="22" fill="none" stroke="#180d08" strokeWidth="1.4" />
                <circle r="11" fill="none" stroke="#1a0e09" strokeWidth="0.9" />
                <circle r="22.4" fill="none" stroke="#f5c686" strokeOpacity="0.28" strokeWidth="0.8" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <g key={deg} transform={`rotate(${deg})`}>
                    <polygon points="-1.2,-6 1.8,-6 2.9,-21.5 -1.9,-21.5" fill="#150b07" />
                    <line x1="-1.2" y1="-7" x2="-1.8" y2="-21" stroke="#e8b06c" strokeOpacity="0.28" strokeWidth="0.55" />
                  </g>
                ))}
                <circle r="3.2" fill="#120906" />
                <circle r="1.4" fill="#f2c484" opacity="0.65" />
              </g>
            </g>
          </g>

          {/* --- 2B. 3/4 PERSPECTIVE FARMHOUSE (Right side, grounded on shoreline y=340) --- */}
          <g className="layer-house">
            <g transform="translate(1042, 138)">
              {/* Grounded contact shadow along foundation */}
              <ellipse cx="154" cy="202" rx="156" ry="5.2" fill="#050302" opacity="0.94" />

              {/* Subtle warm ambient window light spill across the porch deck */}
              <ellipse cx="94" cy="196" rx="74" ry="12" fill="url(#porchSpill)" />
              <ellipse cx="226" cy="196" rx="54" ry="10" fill="url(#porchSpill)" opacity="0.65" />

              {/* Main chimney rising from roof ridge */}
              <g>
                <rect x="150" y="14" width="18" height="34" fill="#150a05" />
                <rect x="147" y="12" width="24" height="5.5" fill="#1a0d07" />
                {/* Golden backlight rim on left side of chimney */}
                <line x1="150.2" y1="14" x2="150.2" y2="43" stroke="#f5c686" strokeOpacity="0.62" strokeWidth="1.2" />
                <line x1="147" y1="12.4" x2="171" y2="12.4" stroke="#ffd8a0" strokeOpacity="0.45" strokeWidth="0.9" />
              </g>

              {/* Left long clapboard wall under the covered porch */}
              <polygon points="22,126 172,126 172,201 22,201" fill="url(#houseSideWall)" />

              {/* Subtle horizontal clapboard siding texture */}
              <g stroke="#0b0503" strokeWidth="0.8" opacity="0.45">
                <line x1="22" y1="138" x2="172" y2="138" />
                <line x1="22" y1="148" x2="172" y2="148" />
                <line x1="22" y1="158" x2="172" y2="158" />
                <line x1="22" y1="168" x2="172" y2="168" />
                <line x1="22" y1="178" x2="172" y2="178" />
                <line x1="22" y1="188" x2="172" y2="188" />
              </g>

              {/* Right front 3/4 gable facade */}
              <polygon points="172,126 232,40 294,126 294,201 172,201" fill="url(#houseFrontWall)" />

              {/* Warm interior glow halos behind ground-floor porch windows */}
              <g className="house-window-glow" filter="url(#softHalo)" opacity="0.58">
                <rect x="34" y="140" width="128" height="36" rx="4" fill="#ffad54" opacity="0.42" />
                <rect x="74" y="142" width="22" height="38" rx="4" fill="#ff6a2c" opacity="0.48" />
                <rect x="192" y="144" width="32" height="44" rx="5" fill="#d93b14" opacity="0.72" />
                <rect x="241" y="142" width="20" height="34" rx="4" fill="#ffbe68" opacity="0.55" />
              </g>

              {/* Ground-floor lit windows under left covered porch (matching reference rhythm) */}
              <g className="house-window-glow" filter="url(#windowWarmGlow)">
                {/* Left pair */}
                <rect x="38" y="144" width="9.5" height="25" rx="0.8" fill="url(#windowCream)" />
                <rect x="54" y="144" width="9.5" height="25" rx="0.8" fill="url(#windowCream)" opacity="0.92" />

                {/* Center-left warmer doorway/window */}
                <rect x="75" y="144" width="16.5" height="36" rx="0.8" fill="#ffae5c" opacity="0.88" />
                <rect x="77.5" y="146.5" width="11.5" height="19" rx="0.6" fill="#fff0cc" opacity="0.95" />

                {/* Right-center porch windows */}
                <rect x="104" y="144" width="9.5" height="26" rx="0.8" fill="url(#windowCream)" opacity="0.94" />
                <rect x="122" y="144" width="9.5" height="26" rx="0.8" fill="url(#windowCream)" opacity="0.96" />
                <rect x="145" y="143" width="11" height="28" rx="0.8" fill="url(#windowCream)" />
              </g>

              {/* Crisp dark window frames & mullions on left porch */}
              <g stroke="#140905" strokeWidth="1.05" fill="none">
                <rect x="38" y="144" width="9.5" height="25" />
                <line x1="38" y1="156" x2="47.5" y2="156" />
                <rect x="54" y="144" width="9.5" height="25" />
                <line x1="54" y1="156" x2="63.5" y2="156" />
                <rect x="75" y="144" width="16.5" height="36" />
                <line x1="83.2" y1="144" x2="83.2" y2="180" />
                <rect x="104" y="144" width="9.5" height="26" />
                <line x1="104" y1="157" x2="113.5" y2="157" />
                <rect x="122" y="144" width="9.5" height="26" />
                <line x1="122" y1="157" x2="131.5" y2="157" />
                <rect x="145" y="143" width="11" height="28" />
                <line x1="145" y1="157" x2="156" y2="157" />
              </g>

              {/* Upper gable attic window (front right triangle) */}
              <g className="house-window-glow" filter="url(#windowWarmGlow)">
                <rect x="225" y="79" width="12.5" height="22" rx="0.8" fill="url(#windowCream)" />
              </g>
              <g stroke="#120804" strokeWidth="1.1" fill="none">
                <rect x="225" y="79" width="12.5" height="22" />
                <line x1="225" y1="90" x2="237.5" y2="90" />
              </g>

              {/* Right entry porch interior: signature warm reddish-amber doorway + bright cream window */}
              <g className="house-window-glow" filter="url(#windowWarmGlow)">
                <rect x="197" y="148" width="22" height="42" rx="1.2" fill="url(#hearthRedGlow)" opacity="0.95" />
                <rect x="245" y="146" width="13.5" height="29" rx="0.8" fill="url(#windowCream)" />
              </g>
              <g stroke="#110704" strokeWidth="1.2" fill="none">
                <rect x="197" y="148" width="22" height="42" />
                <rect x="245" y="146" width="13.5" height="29" />
                <line x1="245" y1="160" x2="258.5" y2="160" />
              </g>

              {/* Porch dark soffit shadow, recessed ceiling AO & deck base */}
              <rect x="10" y="126" width="162" height="9" fill="#060302" />
              <rect x="22" y="133" width="150" height="24" fill="url(#porchDepthAO)" />
              {/* Cast shadow under right gable roof overhang & entry porch */}
              <polygon points="172,126 232,40 294,126 286,126 232,52 178,126" fill="#040201" opacity="0.68" />
              <rect x="174" y="136" width="122" height="22" fill="url(#porchDepthAO)" />
              <rect x="10" y="195" width="164" height="6" fill="#090403" />

              {/* Tiny seated dog silhouette on far-left porch corner (matching reference charm) */}
              <path
                d="M 21 195 L 22 187 C 22 185 24 184 25.5 184 L 26.5 181.5 L 28.5 183 C 30.5 184.5 31.5 188 31.5 191 L 34 192.5 L 33.5 195 Z"
                fill="#070403"
              />

              {/* Left covered porch slender wooden posts & low rail (with subtle shadow offset behind each post) */}
              <g stroke="#040201" strokeOpacity="0.58" strokeLinecap="square">
                <line x1="17" y1="130" x2="17" y2="200" strokeWidth="2.8" />
                <line x1="51" y1="130" x2="51" y2="200" strokeWidth="2.6" />
                <line x1="97" y1="130" x2="97" y2="200" strokeWidth="2.6" />
                <line x1="141" y1="130" x2="141" y2="200" strokeWidth="2.6" />
                <line x1="171" y1="130" x2="171" y2="200" strokeWidth="3.0" />
              </g>
              <g stroke="#0a0503" strokeLinecap="square">
                <line x1="14" y1="128" x2="14" y2="200" strokeWidth="3.2" />
                <line x1="48" y1="128" x2="48" y2="200" strokeWidth="2.8" />
                <line x1="94" y1="128" x2="94" y2="200" strokeWidth="2.8" />
                <line x1="138" y1="128" x2="138" y2="200" strokeWidth="2.8" />
                <line x1="168" y1="128" x2="168" y2="200" strokeWidth="3.4" />
                {/* Subtle left porch railing */}
                <line x1="14" y1="185" x2="36" y2="185" strokeWidth="1.6" />
              </g>
              {/* Delicate warm rim glints on porch posts facing Gargantua */}
              <g stroke="#f0b66e" strokeOpacity="0.34" strokeWidth="0.8">
                <line x1="12.6" y1="130" x2="12.6" y2="195" />
                <line x1="46.8" y1="142" x2="46.8" y2="194" />
                <line x1="92.8" y1="142" x2="92.8" y2="194" />
                <line x1="136.8" y1="142" x2="136.8" y2="194" />
              </g>

              {/* Right-front lower entry porch awning roof & corner posts */}
              <polygon points="170,130 282,115 310,132 178,136" fill="#170b06" />
              <polygon points="174,132 310,132 310,137 174,137" fill="#090402" />
              <line x1="176" y1="134" x2="176" y2="200" stroke="#090402" strokeWidth="3.0" />
              <line x1="274" y1="135" x2="274" y2="200" stroke="#090402" strokeWidth="2.8" />
              <line x1="302" y1="135" x2="302" y2="200" stroke="#080402" strokeWidth="3.2" />
              {/* Warm edge catch on entry awning */}
              <line x1="172" y1="130" x2="282" y2="115.5" stroke="#c88246" strokeOpacity="0.32" strokeWidth="1.0" />

              {/* === MAIN STEEP PITCHED ROOF (drawn cleanly over upper walls) === */}
              {/* Left primary roof slope facing Gargantua */}
              <polygon points="72,44 232,37 169,129 1,129" fill="url(#houseRoofLeft)" />

              {/* Subtle roof shingle/slate texture lines on left slope */}
              <g stroke="#0e0603" strokeWidth="0.9" opacity="0.36">
                <line x1="59" y1="60" x2="219" y2="54" />
                <line x1="46" y1="76" x2="207" y2="71" />
                <line x1="33" y1="92" x2="195" y2="88" />
                <line x1="20" y1="108" x2="183" y2="105" />
                <line x1="9" y1="121" x2="173" y2="120" />
              </g>

              {/* Cast shadows thrown by the chimney and both dormers down-right onto the roof slope */}
              <polygon points="168,39 182,45 174,56 156,44" fill="#060302" opacity="0.58" />
              <polygon points="92,76 116,96 104,104 66,94" fill="#060302" opacity="0.62" />
              <polygon points="143,74 168,94 156,102 117,92" fill="#060302" opacity="0.64" />

              {/* Right gable roof overhang bargeboard */}
              <polygon points="232,37 238,37 308,129 294,129 232,46" fill="url(#houseRoofRight)" />
              {/* Left gable eave shadow fascia */}
              <polygon points="1,129 169,129 169,134 3,134" fill="#090402" />

              {/* Warm Gargantua optical backlight rim hugging the roof ridge & left slope edge */}
              <polyline
                points="1,129 72,44 232,37"
                fill="none"
                stroke="url(#rimGold)"
                strokeWidth="2.35"
                strokeLinejoin="round"
                filter="url(#backlightHalo)"
              />
              <polyline
                points="1,129 72,44 232,37"
                fill="none"
                stroke="#fff0c8"
                strokeOpacity="0.62"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <line
                x1="232"
                y1="37"
                x2="306"
                y2="128"
                stroke="#d6782a"
                strokeOpacity="0.46"
                strokeWidth="1.2"
              />

              {/* === TWO ROOF DORMERS (BUHARDILLAS) ON LEFT ROOF SLOPE === */}
              {/* Dormer 1 (left) */}
              <g transform="translate(64, 58)">
                {/* Dormer dark side & front body */}
                <polygon points="0,16 14,5 28,16 28,36 0,36" fill="#180c06" />
                <polygon points="28,16 40,26 40,36 28,36" fill="#0c0503" />
                {/* Dormer pitched little roof */}
                <polygon points="-5,17 14,2 33,17 29,19 14,7 -1,19" fill="#1c0e07" />
                <polygon points="14,2 33,17 44,26 26,12" fill="#0f0603" />
                {/* Warm backlit dormer roof rim */}
                <polyline points="-4,17 14,2 31,15" fill="none" stroke="#ffcf78" strokeOpacity="0.88" strokeWidth="1.55" filter="url(#backlightHalo)" />
                {/* Bright glowing dormer window */}
                <g className="house-window-glow" filter="url(#windowWarmGlow)">
                  <rect x="9" y="16" width="10" height="14.5" rx="0.7" fill="url(#windowCream)" />
                </g>
                <rect x="9" y="16" width="10" height="14.5" fill="none" stroke="#140905" strokeWidth="0.9" />
              </g>

              {/* Dormer 2 (right) */}
              <g transform="translate(115, 56)">
                <polygon points="0,16 14,5 28,16 28,36 0,36" fill="#180c06" />
                <polygon points="28,16 40,26 40,36 28,36" fill="#0c0503" />
                <polygon points="-5,17 14,2 33,17 29,19 14,7 -1,19" fill="#1c0e07" />
                <polygon points="14,2 33,17 44,26 26,12" fill="#0f0603" />
                <polyline points="-4,17 14,2 31,15" fill="none" stroke="#ffc668" strokeOpacity="0.82" strokeWidth="1.45" filter="url(#backlightHalo)" />
                <g className="house-window-glow" filter="url(#windowWarmGlow)">
                  <rect x="9" y="16" width="10" height="14.5" rx="0.7" fill="url(#windowCream)" />
                </g>
                <rect x="9" y="16" width="10" height="14.5" fill="none" stroke="#140905" strokeWidth="0.9" />
              </g>
            </g>
          </g>

          {/* --- 2C. CENTERED CLASSIC PICKUP TRUCK (Facing left on glowing shoreline y=340) --- */}
          <g className="layer-pickup">
            <g transform="translate(684, 286)">
              {/* Grounded contact AO shadows beneath tires + soft under-chassis shadow (preserving bright clearance!) */}
              <ellipse cx="30" cy="54" rx="18" ry="3.4" fill="url(#contactAO)" />
              <ellipse cx="123" cy="54" rx="18" ry="3.4" fill="url(#contactAO)" />
              <ellipse cx="78" cy="54.5" rx="78" ry="3.2" fill="url(#contactAO)" opacity="0.78" />

              {/* Classic square-body pickup silhouette facing left */}
              <path
                d="
                  M 4 38
                  L 4 32
                  L 7 30
                  L 7 24
                  C 7 21 10 19.5 16 19.2
                  L 53 18.2
                  L 67 4.2
                  C 69.2 2.2 72.2 1.8 76.5 1.8
                  L 96.5 1.8
                  C 99.5 1.8 101.4 3.4 101.8 6.4
                  L 102.5 19.2
                  L 148 19.4
                  C 150.8 19.5 152.2 21 152.2 23.8
                  L 152.2 34.8
                  L 155 35.8
                  L 155 39.5
                  L 141 39.8
                  C 139.2 29.8 132 25.5 123 25.5
                  C 114 25.5 106.8 29.8 105 39.8
                  L 48 39.8
                  C 46.2 29.8 39 25.5 30 25.5
                  C 21 25.5 13.8 29.8 12 39.8
                  L 4 39.2
                  Z
                "
                fill="#0b0604"
              />

              {/* Subtle dark under-chassis differential/frame hint */}
              <rect x="46" y="39" width="60" height="2.2" fill="#0c0705" />

              {/* Front & rear tires grounded cleanly at y=54 with subtle backlit metallic rims */}
              <g>
                {/* Front wheel */}
                <circle cx="30" cy="41.5" r="12.5" fill="#070403" />
                <circle cx="30" cy="41.5" r="7.2" fill="#130a06" stroke="#f0be7a" strokeOpacity="0.46" strokeWidth="1.2" />
                <circle cx="30" cy="41.5" r="2.3" fill="#d99d5e" opacity="0.42" />
                {/* Rear wheel */}
                <circle cx="123" cy="41.5" r="12.5" fill="#070403" />
                <circle cx="123" cy="41.5" r="7.2" fill="#130a06" stroke="#f0be7a" strokeOpacity="0.46" strokeWidth="1.2" />
                <circle cx="123" cy="41.5" r="2.3" fill="#d99d5e" opacity="0.42" />
              </g>

              {/* Delicate golden Gargantua contraluz rim with optical light-wrap tracing hood, windshield, cab roof & bed */}
              <path
                d="M 10 19.6 L 53 18.2 L 67 4.2 C 69.2 2.2 72.2 1.8 76.5 1.8 L 96.5 1.8 C 99.5 1.8 101.4 3.4 101.8 6.4 L 102.5 19.2 L 149 19.4"
                fill="none"
                stroke="#ffcf78"
                strokeOpacity="0.88"
                strokeWidth="2.0"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#backlightHalo)"
              />
              <path
                d="M 10 19.6 L 53 18.2 L 67 4.2 C 69.2 2.2 72.2 1.8 76.5 1.8 L 96.5 1.8 C 99.5 1.8 101.4 3.4 101.8 6.4 L 102.5 19.2 L 149 19.4"
                fill="none"
                stroke="#fff4d2"
                strokeOpacity="0.72"
                strokeWidth="0.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Crisp wheel-well backlit catchlights */}
              <path
                d="M 14.5 34.5 C 17 28 23 25.6 30 25.6 C 37 25.6 43 28 45.5 34.5"
                fill="none"
                stroke="#ffc668"
                strokeOpacity="0.72"
                strokeWidth="1.25"
              />
              <path
                d="M 107.5 34.5 C 110 28 116 25.6 123 25.6 C 130 25.6 136 28 138.5 34.5"
                fill="none"
                stroke="#ffc668"
                strokeOpacity="0.72"
                strokeWidth="1.25"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* === LAYER 3: ANIMATED MULTI-LAYER PRAIRIE GRASS FIELD (In front of shoreline) === */}
      <HorizonGrassCanvas pointerRef={pointerRef} quality={quality} />

      {/* === LAYER 4: CINEMA VIGNETTE & MINIMAL TELEMETRY HUD === */}
      <div className="cinema-vignette" />

      <div className="horizon-hud">
        {/* Bottom-left subtle orbital/horizon telemetry */}
        <div className="hud-telemetry">
          <div className="hud-row">
            <span className="hud-label">ALT</span>
            <span className="hud-val">2.09 M</span>
            <span className="hud-gap" />
            <span className="hud-label">HORIZON</span>
            <span className="hud-val">17.8 Rₛ</span>
          </div>
          <div className="hud-row">
            <span className="hud-label">T</span>
            <span className="hud-val">{hudStats.elapsed}</span>
            <span className="hud-gap" />
            <span className="hud-val">{hudStats.fps} FPS</span>
            <span className="hud-sep">·</span>
            <span className="hud-val">100%</span>
          </div>
        </div>

        {/* Bottom-center refined serif caption */}
        <div className="hud-center-title">
          <span className="hud-dots" />
          <span className="hud-title-active">Aurum</span>
          <span className="hud-rule" />
          <span className="hud-title-muted">Horizonte</span>
        </div>

        {/* Subtle faint right-edge horizon elevation scale (desktop) */}
        <div className="hud-right-scale">
          <div className="hud-tick-row">
            <span>70</span>
            <i />
          </div>
          <div className="hud-tick-minor" />
          <div className="hud-tick-minor" />
          <div className="hud-tick-row">
            <span>105</span>
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}
