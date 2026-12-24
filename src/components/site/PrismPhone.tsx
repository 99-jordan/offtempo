import { memo, useRef } from "react";
import { SPECTRUM, statusOf, strength } from "@/data/spectrum";

/**
 * The prism for phones: the same scene, framed for a small upright screen. The
 * beams fan wide and widen as they travel, so each is thick enough to pick with a
 * thumb. No SVG blurs (phones redraw those on the CPU, which is what stuttered):
 * the glow is a few stacked see-through wedges, drawn once. Only opacity and
 * transform ever move. A tap anywhere near a beam picks it.
 */

const H = 300;
/** Beams run on past the right edge, for phones held sideways */
const REACH = 1400;
const FLOOR = 198;

type P = readonly [number, number];
const at = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const pts = (...ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

const A: P = [100, 34];
const B: P = [36, FLOOR];
const C: P = [164, FLOOR];
const D: P = [34, -15];
const [A2, B2, C2] = [A, B, C].map((p): P => [p[0] + D[0], p[1] + D[1]]) as [P, P, P];
const ENTRY = at(A, B, 0.52);
const BEAM_FROM: P = [-30, 176];

const LAST = SPECTRUM.length - 1;
const RAYS = SPECTRUM.map((_, i) => {
  const exit = at(A, C, 0.38 + 0.022 * i);
  // evenly parted where they meet a phone's right edge, red on top and widest
  const edge: P = [400, 17 + (166 / LAST) * i];
  const slope = (edge[1] - exit[1]) / (edge[0] - exit[0]);
  const half = 8.6 - i * 0.45; // half its width at that edge
  /** The beam's outline, k times its true width */
  const wedge = (k: number) => {
    const near = 1.1 * k;
    const far = (half * k * (REACH - exit[0])) / (edge[0] - exit[0]);
    const y = exit[1] + slope * (REACH - exit[0]);
    return pts(
      [exit[0], exit[1] - near],
      [REACH, y - far],
      [REACH, y + far],
      [exit[0], exit[1] + near],
    );
  };
  return { exit, slope, wedge, angle: (Math.atan(slope) * 180) / Math.PI };
});
const EXIT = at(RAYS[0]!.exit, RAYS[LAST]!.exit, 0.5);

const SVG = {
  viewBox: `0 0 400 ${H}`,
  preserveAspectRatio: "xMinYMid meet",
  className: "prism-phone__svg",
  "aria-hidden": true,
} as const;

/** Wide and faint to narrow and bright, in steps too small to see: one soft-edged beam */
const GLOW = Array.from({ length: 14 }, (_, n) => {
  const p = n / 13;
  return [2.2 - 1.8 * p, 0.03 + 0.24 * p * p] as const;
});

const Ray = memo(function Ray({ i, on }: { i: number; on: boolean }) {
  const b = SPECTRUM[i]!;
  const r = RAYS[i]!;
  const g = b.potential ? 1 : 0.5 + strength(b) * 0.5;
  return (
    <svg {...SVG} className="prism-phone__svg prism-phone__ray" data-on={on ? "" : undefined}>
      <defs>
        <clipPath id={`pp-air-${i}`}>
          <rect x="0" y="-400" width={REACH} height={FLOOR + 400} />
        </clipPath>
        <linearGradient
          id={`pp-hot-${i}`}
          gradientUnits="userSpaceOnUse"
          x1={r.exit[0]}
          y1="0"
          x2="400"
          y2="0"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#pp-air-${i})`} opacity={g}>
        {GLOW.map(([k, o]) => (
          <polygon key={k} points={r.wedge(k)} fill={b.hex} opacity={o} />
        ))}
        <polygon points={r.wedge(0.16)} fill={`url(#pp-hot-${i})`} opacity="0.8" />
      </g>
    </svg>
  );
});

const Scene = memo(function Scene() {
  return (
    <>
      <svg {...SVG}>
        <defs>
          <linearGradient id="pp-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b2440" stopOpacity="0.85" />
            <stop offset="1" stopColor="#05070d" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pp-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask
            id="pp-mirror"
            maskUnits="userSpaceOnUse"
            x="-50"
            y={FLOOR}
            width={REACH}
            height="90"
          >
            <rect x="-50" y={FLOOR} width={REACH} height="90" fill="url(#pp-fade)" />
          </mask>
          <radialGradient id="pp-pool">
            <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pp-shade">
            <stop offset="0" stopColor="#000" stopOpacity="0.6" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="-50" y={FLOOR} width={REACH} height={H - FLOOR} fill="url(#pp-floor)" />
        <rect x="-50" y={FLOOR} width={REACH} height="0.6" fill="#fff" opacity="0.1" />
        <ellipse cx="122" cy={FLOOR + 5} rx="92" ry="11" fill="url(#pp-shade)" />
      </svg>
      {/* the floor's reflection arrives with the light */}
      <svg {...SVG} className="prism-phone__svg prism-phone__mirror">
        <g mask="url(#pp-mirror)">
          <g transform={`translate(0 ${FLOOR * 2}) scale(1 -1)`}>
            <line
              x1={BEAM_FROM[0]}
              y1={BEAM_FROM[1]}
              x2={ENTRY[0]}
              y2={ENTRY[1]}
              stroke="#fff"
              strokeWidth="5"
              opacity="0.14"
            />
            {RAYS.map((r, i) =>
              [2.2, 1.8, 1.4, 1, 0.6].map((k) => (
                <polygon
                  key={`${i}-${k}`}
                  points={r.wedge(k)}
                  fill={SPECTRUM[i]!.hex}
                  opacity="0.045"
                />
              )),
            )}
          </g>
        </g>
        <ellipse cx="126" cy={FLOOR + 5} rx="34" ry="3" fill="url(#pp-pool)" />
      </svg>
      {/* the far side of the glass, behind the light */}
      <svg {...SVG}>
        <polygon points={pts(A, C, C2, A2)} fill="#a9d0ff" opacity="0.07" />
        <polyline
          points={pts(B, B2, A2)}
          fill="none"
          stroke="#cfe6ff"
          strokeOpacity="0.18"
          strokeWidth="0.7"
        />
        <polyline
          points={pts(B2, C2)}
          fill="none"
          stroke="#cfe6ff"
          strokeOpacity="0.14"
          strokeWidth="0.7"
        />
        <polyline
          points={pts(A, A2, C2, C)}
          fill="none"
          stroke="#fff"
          strokeOpacity="0.5"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>
      <svg {...SVG} className="prism-phone__svg prism-phone__beam">
        <defs>
          <linearGradient
            id="pp-beam"
            gradientUnits="userSpaceOnUse"
            x1="-10"
            y1="0"
            x2={ENTRY[0]}
            y2="0"
          >
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.8" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>
        {(
          [
            [13, 0.06],
            [9.5, 0.09],
            [6.5, 0.16],
            [4.2, 0.5],
            [2.6, 1],
          ] as const
        ).map(([w, o]) => (
          <line
            key={w}
            x1={BEAM_FROM[0]}
            y1={BEAM_FROM[1]}
            x2={ENTRY[0]}
            y2={ENTRY[1]}
            stroke="url(#pp-beam)"
            strokeWidth={w}
            opacity={o}
          />
        ))}
      </svg>
    </>
  );
});

const Glass = memo(function Glass() {
  return (
    <svg {...SVG}>
      <defs>
        <linearGradient id="pp-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6f4ff" stopOpacity="0.18" />
          <stop offset="0.5" stopColor="#b9dcff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#d4ecff" stopOpacity="0.16" />
        </linearGradient>
        <radialGradient id="pp-flare">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <polygon points={pts(A, B, C)} fill="url(#pp-front)" />
      {/* the colours already parting on their way across the glass */}
      <g className="prism-phone__inner">
        {RAYS.map((r, i) => (
          <line
            key={i}
            x1={ENTRY[0]}
            y1={ENTRY[1]}
            x2={r.exit[0]}
            y2={r.exit[1]}
            stroke={SPECTRUM[i]!.hex}
            strokeWidth="2.2"
            opacity="0.6"
          />
        ))}
        <circle cx={ENTRY[0]} cy={ENTRY[1]} r="13" fill="url(#pp-flare)" />
        <circle cx={EXIT[0]} cy={EXIT[1]} r="13" fill="url(#pp-flare)" />
      </g>
      <polygon
        points={pts(A, B, C)}
        fill="none"
        stroke="#7fe3ff"
        strokeOpacity="0.35"
        strokeWidth="0.8"
        strokeLinejoin="round"
        transform="translate(-0.6 0)"
      />
      <polygon
        points={pts(A, B, C)}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.88"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export function PrismPhone({
  active,
  onActive,
}: {
  active: number | null;
  onActive: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  /** The beam nearest the finger, or null on the prism itself */
  const pick = (e: React.MouseEvent) => {
    const box = ref.current!.getBoundingClientRect();
    const k = H / box.height;
    const x = (e.clientX - box.left) * k;
    const y = (e.clientY - box.top) * k;
    if (x < EXIT[0] + 10 || y > FLOOR + 20) return onActive(null);
    let best = 0;
    let gap = Infinity;
    RAYS.forEach((r, i) => {
      const d = Math.abs(r.exit[1] + r.slope * (x - r.exit[0]) - y);
      if (d < gap) [best, gap] = [i, d];
    });
    onActive(best);
  };

  return (
    <div
      ref={ref}
      className="prism-phone"
      data-active={active === null ? undefined : ""}
      role="img"
      aria-label={`White light through a prism, split into seven colours: ${SPECTRUM.map((b) => `${b.name}, ${statusOf(b).toLowerCase()}`).join("; ")}`}
      onClick={pick}
      style={
        {
          "--ox": `${(EXIT[0] / H) * 100}cqh`,
          "--oy": `${(EXIT[1] / H) * 100}cqh`,
        } as React.CSSProperties
      }
    >
      <Scene />
      <div className="prism-phone__rays">
        {SPECTRUM.map((b, i) => (
          <Ray key={b.key} i={i} on={active === i} />
        ))}
      </div>
      <Glass />
    </div>
  );
}
