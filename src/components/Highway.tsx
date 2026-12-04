/**
 * The Highway of Holiness — the road out of 1:16's own badge, drawn large.
 * Asphalt running away to a lit cross on the horizon, with blue flame standing
 * up both shoulders the way it does on their own artwork. Isaiah 35:8.
 *
 * Everything is worked out from fixed numbers (no randomness), so the server
 * and the browser draw exactly the same picture.
 */

const W = 1200;
const H = 780;
/** Where the road disappears. */
const VX = 600;
const VY = 330;
/** Half the width of the road where it meets the bottom of the frame. */
const BASE = 330;

/** Half-width of the road at a given y. */
const halfAt = (y: number) => (BASE * (y - VY)) / (H - VY);

/** Centre-line dashes, bunching up towards the horizon the way a real road does. */
const DASHES = Array.from({ length: 14 }, (_, i) => {
  const y = VY + (H - VY) / (1 + 0.58 * i);
  const yNext = VY + (H - VY) / (1 + 0.58 * (i + 1));
  const h = (y - yNext) * 0.34;
  const w = Math.max(1.2, halfAt(y) * 0.028);
  return { y, h, w };
});

/**
 * Three uneven flame tongues, each in a 100 x 160 box with its foot at
 * (50,160). Alternating the silhouettes keeps the shoulders from reading as a
 * row of repeated leaves and gives them the wispy, electric look of the
 * ministry's own blue-flame artwork.
 */
const FLAMES = [
  "M50 160 C19 149 4 124 11 96 C16 76 32 66 37 49 C42 32 33 18 45 2 C49 23 62 31 66 49 C70 68 61 82 70 98 C80 116 94 121 87 139 C81 153 65 160 50 160 Z",
  "M50 160 C20 151 7 127 12 101 C16 81 31 70 29 52 C27 36 19 25 28 8 C38 23 45 36 49 53 C55 35 65 19 77 4 C77 27 70 42 76 60 C82 78 96 94 90 119 C85 142 69 156 50 160 Z",
  "M50 160 C23 151 8 130 13 105 C17 85 31 76 37 59 C43 40 38 25 53 6 C54 27 67 37 71 57 C74 75 65 88 74 103 C84 119 92 128 85 142 C78 154 64 160 50 160 Z",
];

/**
 * Where the flames stand: a wall down each shoulder, small and dim in the
 * distance, tall and bright near the camera. `LEANS` varies the heights so the
 * row does not look stamped out.
 */
const STEPS = Array.from({ length: 14 }, (_, i) => i / 14);
const LEANS = [0.92, 1.24, 0.78, 1.1, 0.86, 1.3, 0.96, 0.76, 1.18, 1, 0.84, 1.26, 0.9, 1.08];

export default function Highway({ uid, className = "" }: { uid: string; className?: string }) {
  const flames = STEPS.flatMap((t, i) => {
    const y = H - (H - VY) * t;
    const hw = halfAt(y);
    const scale = (y - VY) / (H - VY);
    const h = (24 + 268 * scale) * LEANS[i];
    const w = 14 + 108 * scale;
    return [-1, 1].map((side) => ({
      key: `${i}${side}`,
      d: FLAMES[(i + (side === 1 ? 1 : 0)) % FLAMES.length],
      x: VX + side * (hw + w * 0.52),
      y: y + 2,
      w,
      h,
      o: 0.3 + 0.6 * scale,
    }));
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04060b" />
          <stop offset="0.6" stopColor="#060c18" />
          <stop offset="1" stopColor="#0b1c36" />
        </linearGradient>
        <linearGradient id={`${uid}-asphalt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7aa8da" />
          <stop offset="0.06" stopColor="#355f94" />
          <stop offset="0.22" stopColor="#1a3458" />
          <stop offset="0.55" stopColor="#101e38" />
          <stop offset="1" stopColor="#080d1a" />
        </linearGradient>
        <linearGradient id={`${uid}-flame`} x1="0" y1="1" x2="0.1" y2="0">
          <stop offset="0" stopColor="#020a2b" />
          <stop offset="0.25" stopColor="#032eaa" />
          <stop offset="0.58" stopColor="#087eff" />
          <stop offset="0.84" stopColor="#18d8ff" />
          <stop offset="1" stopColor="#dffaff" />
        </linearGradient>
        <radialGradient id={`${uid}-vanish`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.18" stopColor="#d6f1ff" stopOpacity="0.62" />
          <stop offset="0.48" stopColor="#2f8bff" stopOpacity="0.26" />
          <stop offset="1" stopColor="#1f7bff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05070d" stopOpacity="0" />
          <stop offset="0.72" stopColor="#05070d" stopOpacity="0.06" />
          <stop offset="1" stopColor="#05070d" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={`${uid}-core`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6fd3ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#b6e7ff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <filter id={`${uid}-soft`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <filter id={`${uid}-glow`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="3.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`${uid}-flame-glow`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5.5" result="wide" />
          <feColorMatrix
            in="wide"
            values="0 0 0 0 0.02  0 0 0 0 0.48  0 0 0 0 1  0 0 0 1 0"
            result="blue"
          />
          <feMerge>
            <feMergeNode in="blue" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect x="0" y="0" width={W} height={H} fill={`url(#${uid}-sky)`} />

      {/* the haze the road comes out of */}
      <ellipse cx={VX} cy={VY} rx="560" ry="150" fill={`url(#${uid}-vanish)`} opacity="0.5" />

      {/* the road */}
      <path
        d={`M ${VX - BASE} ${H} L ${VX - 5} ${VY} L ${VX + 5} ${VY} L ${VX + BASE} ${H} Z`}
        fill={`url(#${uid}-asphalt)`}
      />

      {/* flame standing up both shoulders: a soft wall behind, sharper tongues in front */}
      <g filter={`url(#${uid}-soft)`} opacity="0.34">
        {flames.map((f) => (
          <path
            key={`s${f.key}`}
            d={f.d}
            fill={`url(#${uid}-flame)`}
            opacity={f.o}
            transform={`translate(${f.x - f.w / 2} ${f.y - f.h}) scale(${f.w / 100} ${f.h / 160})`}
          />
        ))}
      </g>
      <g filter={`url(#${uid}-flame-glow)`}>
        {flames.map((f) => (
          <path
            key={`h${f.key}`}
            d={f.d}
            fill={`url(#${uid}-flame)`}
            stroke="#1cc8ff"
            strokeWidth="1.4"
            opacity={f.o * 0.9}
            transform={`translate(${f.x - f.w / 2} ${f.y - f.h}) scale(${f.w / 100} ${f.h / 160})`}
          />
        ))}
      </g>
      {/* the white-hot core of each tongue, so they read as fire and not leaves */}
      {flames.map((f) => (
        <path
          key={`c${f.key}`}
          d={f.d}
          fill={`url(#${uid}-core)`}
          opacity={f.o * 0.52}
          transform={`translate(${f.x - f.w * 0.5 + f.w * 0.27} ${f.y - f.h * 0.6}) scale(${(f.w * 0.46) / 100} ${(f.h * 0.6) / 160})`}
        />
      ))}

      {/* the lit edge of the asphalt */}
      <g stroke="#b6e8ff" strokeLinecap="round" fill="none" opacity="0.95">
        <path d={`M ${VX - BASE} ${H} L ${VX - 4} ${VY}`} strokeWidth="3.4" filter={`url(#${uid}-glow)`} />
        <path d={`M ${VX + BASE} ${H} L ${VX + 4} ${VY}`} strokeWidth="3.4" filter={`url(#${uid}-glow)`} />
      </g>

      {/* centre line */}
      {DASHES.map((d, i) => (
        <rect key={i} x={VX - d.w / 2} y={d.y - d.h} width={d.w} height={d.h} fill="#ffffff" opacity="0.95" />
      ))}

      {/* where it is going — the light at the end of it. The cross itself is in
          the badge that sits over this point on the home page. */}
      <circle cx={VX} cy={VY - 14} r="150" fill={`url(#${uid}-vanish)`} />

      {/* let the bottom of the frame sink back into the page */}
      <rect x="0" y={VY} width={W} height={H - VY} fill={`url(#${uid}-fade)`} />
    </svg>
  );
}
