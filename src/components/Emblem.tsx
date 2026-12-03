/**
 * 1:16's own badge, redrawn as clean vector from the logo on their Facebook
 * page: "BE HOLY FOR I AM HOLY" around the top, "1 PETER 1:16" around the
 * bottom, the 116 standing in blue flame, and the Highway of Holiness running
 * up out of an open Bible to a lit cross.
 *
 * Two copies of an inline SVG on one page need different gradient ids, so every
 * use passes its own `uid`.
 */

/** One stylised flame, drawn tip-up in a 100 x 160 box with its foot at (50,160). */
const FLAME =
  "M50 160 C18 142 4 112 13 84 C20 61 37 53 41 35 C44 21 38 10 50 0 C55 18 67 28 75 44 C88 68 95 97 86 119 C79 137 65 151 50 160 Z";

/** Flames behind the numerals: [x, foot y, width, height, opacity]. */
const FLAMES: [number, number, number, number, number][] = [
  [94, 322, 96, 172, 0.85],
  [138, 330, 84, 214, 1],
  [196, 326, 92, 242, 0.95],
  [260, 330, 80, 218, 1],
  [316, 322, 98, 174, 0.85],
  [66, 316, 70, 112, 0.6],
  [350, 316, 72, 116, 0.6],
];

export default function Emblem({
  uid,
  compact = false,
  className = "",
}: {
  uid: string;
  /** Drop the ring lettering and the book — for the header, where it is 46px tall. */
  compact?: boolean;
  className?: string;
}) {
  // The words sit on their own arcs: the top one tucked inside the ring, the
  // bottom one further out so it clears the open book.
  const arcTop = "M 72 220 A 148 148 0 0 1 368 220";
  const arcBottom = "M 36 220 A 184 184 0 0 0 404 220";

  return (
    <svg
      viewBox="0 0 440 440"
      className={className}
      role="img"
      aria-label="The 1:16 Church badge: be holy for I am holy, 1 Peter 1:16, with a highway running out of an open Bible to a cross"
    >
      <defs>
        <linearGradient id={`${uid}-flame`} x1="0" y1="1" x2="0.15" y2="0">
          <stop offset="0" stopColor="#06216b" />
          <stop offset="0.35" stopColor="#1668ef" />
          <stop offset="0.72" stopColor="#5cc6ff" />
          <stop offset="1" stopColor="#e4f6ff" />
        </linearGradient>
        <linearGradient id={`${uid}-core`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6fd3ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#bfeaff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id={`${uid}-bone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#e7eef6" />
          <stop offset="1" stopColor="#b9c8da" />
        </linearGradient>
        <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#dff4ff" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#4fb4ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#1f7bff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={`${uid}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* the ring: two blue arcs, open at the top and bottom where the words run */}
      <circle
        cx="220"
        cy="220"
        r="200"
        fill="none"
        stroke={`url(#${uid}-flame)`}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="384 244 384 244"
        strokeDashoffset="192"
        filter={`url(#${uid}-glow)`}
      />

      {/* the flame the numerals stand in */}
      <g filter={`url(#${uid}-blur)`} opacity="0.4">
        {FLAMES.map(([x, y, w, h, o], i) => (
          <path
            key={`b${i}`}
            d={FLAME}
            fill={`url(#${uid}-flame)`}
            opacity={o}
            transform={`translate(${x} ${y - h}) scale(${w / 100} ${h / 160})`}
          />
        ))}
      </g>
      {FLAMES.map(([x, y, w, h, o], i) => (
        <path
          key={`f${i}`}
          d={FLAME}
          fill={`url(#${uid}-flame)`}
          opacity={o}
          transform={`translate(${x} ${y - h}) scale(${w / 100} ${h / 160})`}
        />
      ))}
      {/* the white-hot core of each tongue */}
      {FLAMES.map(([x, y, w, h, o], i) => (
        <path
          key={`c${i}`}
          d={FLAME}
          fill={`url(#${uid}-core)`}
          opacity={o * 0.8}
          transform={`translate(${x + w * 0.26} ${y - h * 0.62}) scale(${(w * 0.48) / 100} ${(h * 0.62) / 160})`}
        />
      ))}

      {/* the numerals, with the road climbing between them */}
      <g style={{ fontFamily: "var(--font-display)" }} fill={`url(#${uid}-bone)`}>
        <text x="202" y="316" textAnchor="end" fontSize="188">
          1
        </text>
        <text x="238" y="316" textAnchor="start" fontSize="188">
          16
        </text>
      </g>

      {/* the Highway of Holiness: asphalt, centre line, and the cross it runs to */}
      <circle cx="220" cy="196" r="66" fill={`url(#${uid}-halo)`} />
      <path d="M198 320 L242 320 L230 198 L210 198 Z" fill="#070c16" />
      <path d="M198 320 L242 320 L230 198 L210 198 Z" fill="none" stroke="#2a63b8" strokeWidth="1.5" opacity="0.8" />
      {[
        [312, 20, 5.2],
        [284, 17, 4.6],
        [260, 14, 4.0],
        [240, 11, 3.4],
        [224, 9, 2.8],
        [211, 7, 2.3],
      ].map(([y, h, w], i) => (
        <rect key={`d${i}`} x={220 - w / 2} y={y - h} width={w} height={h} fill="#eef5fb" opacity="0.92" />
      ))}
      <g fill="#ffffff" filter={`url(#${uid}-glow)`}>
        <rect x="215.5" y="150" width="9" height="52" />
        <rect x="199" y="166" width="42" height="9" />
      </g>

      {!compact && (
        <>
          {/* the open Bible the road comes out of */}
          <g stroke={`url(#${uid}-flame)`} strokeWidth="5" fill="none" filter={`url(#${uid}-glow)`}>
            <path d="M220 326 C196 310 160 306 126 312 L126 348 C160 342 196 346 220 362 Z" fill="#070c16" />
            <path d="M220 326 C244 310 280 306 314 312 L314 348 C280 342 244 346 220 362 Z" fill="#070c16" />
            <path d="M220 326 L220 362" strokeWidth="3" />
          </g>

          <path id={`${uid}-top`} d={arcTop} fill="none" />
          <path id={`${uid}-bottom`} d={arcBottom} fill="none" />
          <g fill="#f6fafe" style={{ fontFamily: "var(--font-display)" }} letterSpacing="1.4">
            <text fontSize="32">
              <textPath href={`#${uid}-top`} startOffset="50%" textAnchor="middle">
                BE HOLY FOR I AM HOLY
              </textPath>
            </text>
            <text fontSize="36">
              <textPath href={`#${uid}-bottom`} startOffset="50%" textAnchor="middle">
                1 PETER 1:16
              </textPath>
            </text>
          </g>
        </>
      )}
    </svg>
  );
}
