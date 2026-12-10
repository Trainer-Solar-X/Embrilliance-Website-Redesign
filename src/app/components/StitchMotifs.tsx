/**
 * Decorative embroidery motifs drawn as SVG. All are aria-hidden: they're
 * background texture, never content. Colors come from props so the same
 * motif works on pink, yellow or cream.
 */

const INK = "var(--ink)";

/** A spool of thread, seen from the side. */
export function ThreadSpool({ thread = "var(--sunflower)", className = "" }: { thread?: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 80 110" className={className}>
      {/* thread wraps */}
      <rect x="16" y="16" width="48" height="78" rx="6" fill={thread} stroke={INK} strokeWidth="3" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M18 ${24 + i * 8} Q40 ${28 + i * 8} 62 ${24 + i * 8}`} fill="none" stroke={INK} strokeOpacity="0.28" strokeWidth="2" />
      ))}
      {/* wooden flanges */}
      <rect x="6" y="4" width="68" height="14" rx="5" fill="var(--hoop)" stroke={INK} strokeWidth="3" />
      <rect x="6" y="92" width="68" height="14" rx="5" fill="var(--hoop)" stroke={INK} strokeWidth="3" />
    </svg>
  );
}

/** An eight-point star in satin stitch: solid rays with stitch-direction lines. */
export function StitchStar({
  fill = "var(--sunflower)",
  center = "var(--tangerine)",
  className = "",
}: {
  fill?: string;
  center?: string;
  className?: string;
}) {
  // Alternate long and short rays around the center.
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? (i % 4 === 0 ? 46 : 36) : 15;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
  }
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <polygon points={pts.join(" ")} fill={fill} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {/* satin direction lines along the four main rays */}
      {[0, 90, 180, 270].map((deg) => (
        <path
          key={deg}
          transform={`rotate(${deg} 50 50)`}
          d="M46 14 L54 18 M45 22 L55 26 M44 30 L56 34"
          stroke={INK}
          strokeOpacity="0.25"
          strokeWidth="2"
        />
      ))}
      <circle cx="50" cy="50" r="9" fill={center} stroke={INK} strokeWidth="3" />
      <circle cx="50" cy="50" r="4.5" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.5" strokeDasharray="2.5 2" />
    </svg>
  );
}

/** A diamond worked in cross stitch: one X per cell, hollow in the middle. */
const DIAMOND = [
  "...X...",
  "..XXX..",
  ".XX.XX.",
  "XX...XX",
  ".XX.XX.",
  "..XXX..",
  "...X...",
];
export function CrossStitchDiamond({ color = "var(--cream)", className = "" }: { color?: string; className?: string }) {
  const cell = 10;
  return (
    <svg aria-hidden viewBox={`0 0 ${7 * cell} ${7 * cell}`} className={className}>
      {DIAMOND.flatMap((row, y) =>
        row.split("").map((c, x) =>
          c === "X" ? (
            <path
              key={`${x}-${y}`}
              d={`M${x * cell + 2} ${y * cell + 2} L${x * cell + 8} ${y * cell + 8} M${x * cell + 8} ${y * cell + 2} L${x * cell + 2} ${y * cell + 8}`}
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

/** A satin-stitch column: tight zigzag stitches along a gentle curve. */
export function SatinColumn({
  color = "var(--grape)",
  className = "",
  length = 26,
}: {
  color?: string;
  className?: string;
  length?: number;
}) {
  // Points alternate between two rails; the rails wave slightly.
  const pts: string[] = [];
  for (let i = 0; i <= length; i++) {
    const x = 6 + i * 9;
    const wave = Math.sin(i / 4) * 8;
    const y = (i % 2 ? 34 : 6) + wave;
    pts.push(`${x},${y}`);
  }
  return (
    <svg aria-hidden viewBox={`0 0 ${length * 9 + 12} 50`} className={className}>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  );
}

/** A long running-stitch thread path, meant to stretch across a section. */
export function ThreadPath({
  d,
  color = "var(--cream)",
  className = "",
}: {
  /** Path in a 1200×600 box. */
  d: string;
  color?: string;
  className?: string;
}) {
  return (
    <svg aria-hidden viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className={className}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeDasharray="16 12"
        strokeLinecap="round"
      />
    </svg>
  );
}
