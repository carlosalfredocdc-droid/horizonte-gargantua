/**
 * Multi-plane backlit Earth silhouette scene ("a contraluz de Gargantua").
 * Uses true atmospheric perspective, Gargantua-aligned rim lighting, long grounded cast shadows,
 * subtle wind/lamp animations, and depth-layered parallax synchronized with the 3D camera.
 *
 * Depth order (back -> front):
 *  1. Horizon atmospheric mist & distant prairie ridge
 *  2. Far wooden farmhouse (left-mid distance, glowing window, faint drifting chimney smoke, cast shadow)
 *  3. Midground pickup truck (right-mid, golden backlit rim, faint taillight, long cast shadow)
 *  4. Foreground centered person looking out at Gargantua (subtle breathing/coat sway, rim light, long cast shadow)
 *  5. Immediate foreground swaying prairie grass blades
 */
export default function HorizonForeground({ isPortrait = false }) {
  const viewBox = isPortrait ? '430 -620 745 1520' : '0 0 1600 900';
  const preserveAspect = isPortrait ? 'xMidYMax meet' : 'xMidYMax slice';

  return (
    <div className="horizon-stage" aria-hidden="true">
      {/* Warm golden-amber atmospheric horizon mist wrapping Gargantua's lower light */}
      <div className="horizon-atmo-glow" />

      {/* Main responsive backlit landscape SVG (anchored to bottom, adapts cleanly to desktop & phone) */}
      <svg
        className="horizon-svg"
        viewBox={viewBox}
        preserveAspectRatio={preserveAspect}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Distant horizon warm rim fade */}
          <linearGradient id="farHillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b1214" />
            <stop offset="22%" stopColor="#0d0a0f" />
            <stop offset="100%" stopColor="#050508" />
          </linearGradient>

          {/* Midground dry prairie ground gradient catching faint golden bounce light near horizon */}
          <linearGradient id="groundGrad" x1="0.52" y1="0" x2="0.48" y2="1">
            <stop offset="0%" stopColor="#261914" />
            <stop offset="14%" stopColor="#120d10" />
            <stop offset="48%" stopColor="#08070b" />
            <stop offset="100%" stopColor="#030306" />
          </linearGradient>

          {/* Long soft cast shadow gradient away from Gargantua */}
          <linearGradient id="castShadowGrad" x1="0.5" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#010103" stopOpacity="0.82" />
            <stop offset="65%" stopColor="#010103" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#010103" stopOpacity="0" />
          </linearGradient>

          {/* Golden Gargantua contraluz rim-light stroke gradient */}
          <linearGradient id="rimLightGold" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#ffdfba" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#e8a464" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#a05a32" stopOpacity="0" />
          </linearGradient>

          {/* Subtle backlit horizon atmospheric bloom */}
          <radialGradient id="horizonSunMist" cx="54%" cy="62%" r="48%">
            <stop offset="0%" stopColor="#ffd8a8" stopOpacity="0.24" />
            <stop offset="40%" stopColor="#d98c4a" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Soft glow filter for house window & pickup light */}
          <filter id="softWarmGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Subtle smoke blur */}
          <filter id="smokeBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>

          {/* Grounded shadow blur */}
          <filter id="shadowBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        {/* Atmospheric scatter mist hugging the horizon line */}
        <rect x="0" y="340" width="1600" height="560" fill="url(#horizonSunMist)" />

        {/* === LAYER 1: FAR HORIZON RIDGE (Parallax 0.25x) === */}
        <g className="layer-far">
          <path
            d="M -60 636 Q 180 618 420 627 T 920 623 T 1360 629 T 1660 622 L 1660 940 L -60 940 Z"
            fill="url(#farHillGrad)"
          />
          {/* Thin sunlit horizon rim grazing the distant prairie ridge */}
          <path
            d="M -60 636 Q 180 618 420 627 T 920 623 T 1360 629 T 1660 622"
            fill="none"
            stroke="#f2c088"
            strokeOpacity="0.28"
            strokeWidth="1.6"
          />

          {/* Distant wispy windbreak trees on far left & right horizon */}
          <path
            d="M 118 628 C 122 608 134 606 138 627 M 142 627 C 148 602 166 600 172 626 M 1390 627 C 1396 608 1412 606 1418 627 M 1426 626 C 1434 611 1446 610 1451 626"
            fill="#0d0a10"
          />
        </g>

        {/* === LAYER 2: MAIN GROUND PLANE & FAR WOODEN FARMHOUSE (Parallax 0.45x) === */}
        <g className="layer-house">
          {/* Mid-far rolling prairie earth */}
          <path
            d="M -60 644 Q 320 635 760 640 T 1660 645 L 1660 940 L -60 940 Z"
            fill="url(#groundGrad)"
          />
          {/* Subtle golden horizon reflection across the dusty flat */}
          <ellipse cx="835" cy="656" rx="460" ry="18" fill="#e6a364" opacity="0.09" />

          {/* Far wooden fence line receding left */}
          <g stroke="#140f12" strokeWidth="1.5" opacity="0.82">
            <line x1="360" y1="646" x2="650" y2="646" />
            <line x1="360" y1="651" x2="650" y2="651" />
            <line x1="395" y1="641" x2="395" y2="656" />
            <line x1="440" y1="641" x2="440" y2="656" />
            <line x1="485" y1="641" x2="485" y2="656" />
            <line x1="605" y1="641" x2="605" y2="656" />
            <line x1="644" y1="642" x2="644" y2="656" />
          </g>

          {/* WOODEN FARMHOUSE (placed farther away on the left-mid ridge for true spatial depth) */}
          <g transform="translate(502, 588) scale(0.78)">
            {/* Long cast shadow stretching forward-left away from Gargantua */}
            <polygon
              points="18,74 134,74 -72,126 -142,112"
              fill="url(#castShadowGrad)"
              filter="url(#shadowBlur)"
            />

            {/* Whisper-subtle chimney smoke drifting with the twilight breeze */}
            <g className="house-smoke" filter="url(#smokeBlur)">
              <path
                d="M 102 8 C 106 -8 124 -16 142 -24 C 158 -31 178 -34 196 -42"
                fill="none"
                stroke="#d6b292"
                strokeOpacity="0.16"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>

            {/* Chimney */}
            <rect x="97" y="10" width="9" height="22" fill="#0b080d" />
            {/* Main wooden house body */}
            <rect x="24" y="34" width="92" height="40" fill="#09070c" />
            {/* Classic steep gable roof */}
            <polygon points="14,36 70,4 126,36" fill="#08060b" />
            {/* Side wooden shed / porch extension */}
            <polygon points="116,44 146,52 146,74 116,74" fill="#0a080d" />
            {/* Front porch awning & slender wooden posts */}
            <polygon points="6,52 24,44 24,52" fill="#09070c" />
            <line x1="10" y1="52" x2="10" y2="74" stroke="#0c090e" strokeWidth="2.2" />
            <line x1="20" y1="52" x2="20" y2="74" stroke="#0c090e" strokeWidth="2.2" />
            <line x1="136" y1="53" x2="136" y2="74" stroke="#0c090e" strokeWidth="2.2" />

            {/* Subtle warm Gargantua contraluz rim along roof ridge & right eaves */}
            <polyline
              points="70,4 126,36"
              fill="none"
              stroke="#ffd4a3"
              strokeOpacity="0.72"
              strokeWidth="1.6"
            />
            <line
              x1="116"
              y1="44"
              x2="146"
              y2="52"
              stroke="#f0b072"
              strokeOpacity="0.52"
              strokeWidth="1.3"
            />
            <line
              x1="106"
              y1="10"
              x2="106"
              y2="24"
              stroke="#f2ba82"
              strokeOpacity="0.45"
              strokeWidth="1.1"
            />

            {/* Tiny warm indoor lamp glowing softly through farmhouse windows */}
            <g className="house-window-glow" filter="url(#softWarmGlow)">
              <rect x="44" y="47" width="11" height="13" rx="0.8" fill="#ffb86c" opacity="0.82" />
              <rect x="82" y="47" width="11" height="13" rx="0.8" fill="#ffad5c" opacity="0.68" />
              <rect x="64" y="21" width="9" height="8" rx="0.6" fill="#ffbe78" opacity="0.52" />
            </g>
            {/* Window mullions */}
            <g stroke="#140c0a" strokeWidth="0.9">
              <line x1="49.5" y1="47" x2="49.5" y2="60" />
              <line x1="44" y1="53.5" x2="55" y2="53.5" />
              <line x1="87.5" y1="47" x2="87.5" y2="60" />
              <line x1="82" y1="53.5" x2="93" y2="53.5" />
            </g>

            {/* Distant farm windmill behind the house */}
            <g transform="translate(-26, -12)" opacity="0.78">
              <polygon points="10,86 15,24 18,24 23,86" fill="none" stroke="#0d0a10" strokeWidth="1.6" />
              <line x1="12" y1="60" x2="21" y2="60" stroke="#0d0a10" strokeWidth="1.2" />
              <line x1="13" y1="42" x2="20" y2="42" stroke="#0d0a10" strokeWidth="1.2" />
              <g className="windmill-blades" transform="translate(16.5, 24)">
                <line x1="-13" y1="0" x2="13" y2="0" stroke="#181218" strokeWidth="1.8" />
                <line x1="0" y1="-13" x2="0" y2="13" stroke="#181218" strokeWidth="1.8" />
                <line x1="-9" y1="-9" x2="9" y2="9" stroke="#181218" strokeWidth="1.4" />
                <line x1="-9" y1="9" x2="9" y2="-9" stroke="#181218" strokeWidth="1.4" />
                <circle r="2.2" fill="#e6b07a" opacity="0.45" />
              </g>
            </g>
          </g>
        </g>

        {/* === LAYER 3: MIDGROUND VINTAGE PICKUP TRUCK (Parallax 0.72x) === */}
        <g className="layer-pickup">
          <g transform="translate(918, 646) scale(0.92)">
            {/* Deep grounded cast shadow stretching forward-left across the dusty ground */}
            <polygon
              points="18,86 244,86 122,158 -135,146"
              fill="url(#castShadowGrad)"
              filter="url(#shadowBlur)"
            />
            {/* Tight contact shadow directly beneath the chassis & tires */}
            <ellipse cx="132" cy="88" rx="116" ry="7.5" fill="#010103" opacity="0.92" />

            {/* Pickup truck silhouette (classic Interstellar square-body truck facing slightly left toward horizon) */}
            <path
              d="
                M 16 74
                L 16 54
                C 16 49 20 45 27 44
                L 84 41
                L 106 16
                C 110 12 115 10 122 10
                L 166 10
                C 171 10 175 13 176 18
                L 180 42
                L 246 42
                C 251 42 254 45 254 50
                L 254 71
                L 258 73
                L 258 79
                L 240 80
                C 238 66 226 57 212 57
                C 198 57 186 66 184 80
                L 86 80
                C 84 66 72 57 58 57
                C 44 57 32 66 30 80
                L 12 79
                L 12 74
                Z
              "
              fill="#060509"
            />

            {/* Slightly translucent backlit cab glass showing warm sky glow right through the windows! */}
            <path
              d="M 92 41 L 111 18 L 142 18 L 142 41 Z"
              fill="#c9854c"
              opacity="0.28"
            />
            <path
              d="M 148 18 L 170 18 L 173 41 L 148 41 Z"
              fill="#a8683c"
              opacity="0.20"
            />
            {/* Side mirror */}
            <path d="M 98 37 L 91 34 L 91 41 L 97 41 Z" fill="#07060a" />

            {/* Wheels & grounded tires */}
            <circle cx="58" cy="79" r="19" fill="#040407" />
            <circle cx="58" cy="79" r="10.5" fill="#100d12" />
            <circle cx="58" cy="79" r="4" fill="#2b201c" />
            <circle cx="212" cy="79" r="19" fill="#040407" />
            <circle cx="212" cy="79" r="10.5" fill="#100d12" />
            <circle cx="212" cy="79" r="4" fill="#2b201c" />

            {/* Crisp golden Gargantua contraluz rim-light tracing hood, roof, windshield & cargo bed */}
            <path
              d="M 22 44 L 84 41 L 106 16 C 110 12 115 10 122 10 L 166 10 C 171 10 175 13 176 18 L 180 42 L 248 42"
              fill="none"
              stroke="url(#rimLightGold)"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            {/* Faint warm glint on front fender & side mirror */}
            <path
              d="M 17 52 L 23 45"
              fill="none"
              stroke="#ffd4a3"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />

            {/* Subtle warm red taillight ember pulsing gently on rear corner */}
            <rect
              className="pickup-taillight"
              x="249"
              y="48"
              width="5"
              height="10"
              rx="1.5"
              fill="#ff5c38"
              filter="url(#softWarmGlow)"
            />
          </g>
        </g>

        {/* === LAYER 4: CENTERED PERSON LOOKING AT GARGANTUA (Foreground Center, Parallax 1.0x) === */}
        <g className="layer-person">
          <g transform="translate(800, 672)">
            {/* Long dramatic cast shadow stretching forward-left from the boots toward the viewer */}
            <polygon
              points="-18,166 18,166 -95,290 -195,274"
              fill="url(#castShadowGrad)"
              filter="url(#shadowBlur)"
            />
            {/* Grounded boot contact shadow */}
            <ellipse cx="0" cy="167" rx="34" ry="5.5" fill="#010103" opacity="0.92" />

            {/* Standing silhouette from behind looking straight toward the horizon & Gargantua */}
            <g className="person-breathe">
              {/* Head & natural hair silhouette */}
              <ellipse cx="0" cy="14" rx="12.5" ry="15" fill="#050408" />
              {/* Neck */}
              <rect x="-5.5" y="26" width="11" height="10" fill="#050408" />

              {/* Shoulders, calm stance & softly wind-stirred jacket */}
              <path
                className="person-coat"
                d="
                  M -6 33
                  C -18 35 -28 41 -31 53
                  L -35 96
                  C -36 102 -31 105 -26 104
                  L -22 80
                  L -24 114
                  C -10 118 10 118 24 114
                  L 22 80
                  L 26 104
                  C 31 105 36 102 35 96
                  L 31 53
                  C 28 41 18 35 6 33
                  Z
                "
                fill="#050408"
              />

              {/* Legs & boots planted steadily on the prairie */}
              <path
                d="
                  M -21 112
                  L -19 164
                  L -26 167
                  L -6 167
                  L -5 122
                  L 5 122
                  L 6 167
                  L 26 167
                  L 19 164
                  L 21 112
                  Z
                "
                fill="#040407"
              />

              {/* Crisp warm Gargantua contraluz rim-light hugging the head & shoulders! */}
              <path
                d="M -11.5 9 C -9 -2 9 -2 11.5 9"
                fill="none"
                stroke="#ffe3c2"
                strokeOpacity="0.88"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M -30 52 C -27 41 -17 35 -6 33 M 6 33 C 17 35 27 41 30 52"
                fill="none"
                stroke="url(#rimLightGold)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* Subtle warm rim grazing outer sleeves */}
              <path
                d="M -31 53 L -34.5 92 M 31 53 L 34.5 92"
                fill="none"
                stroke="#e8a464"
                strokeOpacity="0.34"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>

        {/* === LAYER 5: IMMEDIATE FOREGROUND SWAYING PRAIRIE GRASS (Parallax 1.35x) === */}
        <g className="layer-grass" fill="none" stroke="#030306" strokeLinecap="round">
          <g className="grass-sway-a">
            <path d="M 30 905 Q 42 848 64 812" strokeWidth="3.2" />
            <path d="M 55 905 Q 62 856 80 826" strokeWidth="2.4" />
            <path d="M 110 905 Q 116 842 138 802" strokeWidth="3.0" />
            <path d="M 145 905 Q 158 860 176 832" strokeWidth="2.2" />
            <path d="M 220 905 Q 232 852 252 820" strokeWidth="2.6" />
            <path d="M 340 905 Q 350 864 366 842" strokeWidth="2.0" />
            <path d="M 1220 905 Q 1232 862 1252 835" strokeWidth="2.2" />
            <path d="M 1340 905 Q 1352 848 1378 810" strokeWidth="2.8" />
            <path d="M 1430 905 Q 1445 845 1472 802" strokeWidth="3.2" />
            <path d="M 1510 905 Q 1522 854 1546 818" strokeWidth="2.6" />
          </g>
          <g className="grass-sway-b">
            <path d="M 80 905 Q 92 858 112 824" strokeWidth="2.2" />
            <path d="M 185 905 Q 194 862 210 834" strokeWidth="2.0" />
            <path d="M 280 905 Q 292 868 308 846" strokeWidth="1.9" />
            <path d="M 480 905 Q 488 874 502 856" strokeWidth="1.7" />
            <path d="M 1110 905 Q 1120 872 1136 852" strokeWidth="1.8" />
            <path d="M 1285 905 Q 1298 858 1320 826" strokeWidth="2.3" />
            <path d="M 1390 905 Q 1406 854 1430 816" strokeWidth="2.5" />
            <path d="M 1475 905 Q 1488 858 1512 824" strokeWidth="2.4" />
            <path d="M 1560 905 Q 1570 850 1592 812" strokeWidth="3.0" />
          </g>
          {/* Thin backlit golden highlight on a few tall grass tips */}
          <g className="grass-sway-a" stroke="#d99a5e" strokeOpacity="0.22" strokeWidth="1.1">
            <path d="M 128 820 Q 134 810 138 802" />
            <path d="M 244 834 Q 248 826 252 820" />
            <path d="M 1368 824 Q 1373 816 1378 810" />
            <path d="M 1460 818 Q 1466 809 1472 802" />
          </g>
        </g>
      </svg>

      {/* Subtle cinema letterbox-free vignette & horizon atmosphere */}
      <div className="cinema-vignette" />
    </div>
  );
}
