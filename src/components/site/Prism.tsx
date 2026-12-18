import { memo, useEffect, useMemo, useRef, useState } from "react";
import { SPECTRUM, statusOf, strength, type SpectrumBand } from "@/data/spectrum";

/**
 * Spectrum Scan hero visual, after the classic studio shot: a level beam of
 * white light (the business) strikes a thick glass prism standing on a glossy
 * floor, and leaves as a soft spectrum that widens as it travels, red on top,
 * violet at the bottom. Each colour is one band; the bands touch and blend at
 * their edges, as real light does. Hover, focus or tap a colour to read it.
 */

const VW = 1600;
const VH = 900;
type P = readonly [number, number];

const add = (p: P, q: P): P => [p[0] + q[0], p[1] + q[1]];
const sub = (p: P, q: P): P => [p[0] - q[0], p[1] - q[1]];
const mul = (p: P, k: number): P => [p[0] * k, p[1] * k];
const lerp = (p: P, q: P, t: number): P => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const pts = (...ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const deg = (d: P) => (Math.atan2(d[1], d[0]) * 180) / Math.PI;

// Equilateral prism, seen straight on, standing on the floor
const A: P = [420, 128];
const B: P = [206, 500];
const C: P = [634, 500];
const FLOOR = 500;
const CENTRE: P = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
const RIM = 0.82; // inner edge of the glass frame, as a share of the way out from the centre
const inner = (p: P) => lerp(CENTRE, p, RIM);
const Ai = inner(A);
const Bi = inner(B);
const Ci = inner(C);

// A level beam meets the left face
const BEAM_Y = 384;
const atY = (p: P, q: P, y: number): P => lerp(p, q, (y - p[1]) / (q[1] - p[1]));
const ENTRY = atY(A, B, BEAM_Y);
const BEAM_FROM: P = [-60, BEAM_Y];
const BEAM_LEN = ENTRY[0] - BEAM_FROM[0];

// The spectrum leaves the right face across a short stretch and opens out to the right
const EXIT_TOP = atY(A, C, 292);
const EXIT_BOT = atY(A, C, 352);
const FAR_X = 1720;
const FAR_TOP: P = [FAR_X, -70];
const FAR_BOT: P = [FAR_X, 450];

// Red the widest band, violet the finest
const WEIGHTS = [1.35, 1.22, 1.1, 1, 0.92, 0.85, 0.78];
const TOTAL = WEIGHTS.reduce((a, b) => a + b, 0);
const CUM = WEIGHTS.reduce<number[]>((acc, w) => [...acc, acc[acc.length - 1]! + w / TOTAL], [0]);

const BANDS = SPECTRUM.map((_, i) => {
  const e0 = lerp(EXIT_TOP, EXIT_BOT, CUM[i]!);
  const e1 = lerp(EXIT_TOP, EXIT_BOT, CUM[i + 1]!);
  const f0 = lerp(FAR_TOP, FAR_BOT, CUM[i]!);
  const f1 = lerp(FAR_TOP, FAR_BOT, CUM[i + 1]!);
  const exit = lerp(e0, e1, 0.5);
  const far = lerp(f0, f1, 0.5);
  const dir = sub(far, exit);
  return {
    e0,
    e1,
    f0,
    f1,
    exit,
    dir,
    angle: deg(dir),
    d: `M ${pts(e0)} L ${pts(f0)} L ${pts(f1)} L ${pts(e1)} Z`,
    inside: `M ${pts(ENTRY)} L ${pts(e0)} L ${pts(e1)} Z`,
  };
});
const EXIT = lerp(EXIT_TOP, EXIT_BOT, 0.5);

/** A colour's name sits on its band, ending just inside the picture's visible right edge */
const labelOn = (i: number, x: number) => {
  const b = BANDS[i]!;
  return { x, y: b.exit[1] + (b.dir[1] * (x - b.exit[0])) / b.dir[0], angle: b.angle };
};

function glowFor(b: SpectrumBand) {
  return b.potential ? 1 : 0.4 + strength(b) * 0.6;
}

/** Where a viewBox point lands in the box, for xMinYMid slice */
function scaleOf(w: number, h: number) {
  return Math.max(w / VW, h / VH);
}
function project(w: number, h: number, pt: P) {
  const k = scaleOf(w, h);
  return [pt[0] * k, h / 2 + (pt[1] - VH / 2) * k] as const;
}

const SVG_PROPS = {
  viewBox: `0 0 ${VW} ${VH}`,
  preserveAspectRatio: "xMinYMid slice",
  className: "prism3d__svg",
} as const;

/** One colour on its own layer; re-renders only when its own highlight changes */
const RayLayer = memo(function RayLayer({ i, on }: { i: number; on: boolean }) {
  const b = SPECTRUM[i]!;
  const band = BANDS[i]!;
  const g = glowFor(b);
  return (
    <div className="prism3d__layer prism3d__band" data-on={on ? "" : undefined} style={{ "--i": i } as React.CSSProperties}>
      <div className="prism3d__bandin">
        <svg {...SVG_PROPS} aria-hidden>
          <g clipPath="url(#pz-air)">
            {/* glow in the air around the colour */}
            <path d={band.d} fill={b.hex} opacity={g * 0.45} filter="url(#pz-glow)" />
            {/* the colour itself, soft-edged so neighbours blend */}
            <path d={band.d} fill={`url(#pz-band-${b.key})`} opacity={0.35 + g * 0.65} filter="url(#pz-soft)" />
          </g>
        </svg>
      </div>
    </div>
  );
});

/** A soft glint that runs out along a band now and then: a small element of its own, so it costs almost nothing to move */
const Glint = memo(function Glint({ i, on }: { i: number; on: boolean }) {
  const b = SPECTRUM[i]!;
  const band = BANDS[i]!;
  return (
    <span className="prism3d__glintwrap" data-on={on ? "" : undefined}>
      <span
        className="prism3d__glint"
        style={
          {
            "--i": i,
            "--ex": band.exit[0],
            "--ey": band.exit[1],
            "--a": `${band.angle}deg`,
            "--c": b.hex,
            "--g": glowFor(b),
          } as React.CSSProperties
        }
      />
    </span>
  );
});

/** The glass frame: three bevelled sides around a clear middle (drawn twice: the prism and its reflection) */
const RIM_ART = (
  <>
    {/* the glass frame: three bevelled sides around a clear middle */}
    <polygon points={pts(A, B, Bi, Ai)} fill="url(#pz-rim-left)" />
    <polygon points={pts(A, C, Ci, Ai)} fill="url(#pz-rim-right)" />
    <polygon points={pts(B, C, Ci, Bi)} fill="url(#pz-rim-base)" />
    {/* facet lines along the middle of each side */}
    <polygon points={pts(lerp(CENTRE, A, (1 + RIM) / 2), lerp(CENTRE, B, (1 + RIM) / 2), lerp(CENTRE, C, (1 + RIM) / 2))} fill="none" stroke="#fff" strokeOpacity="0.1" strokeWidth="1" strokeLinejoin="round" />
    <polygon points={pts(A, B, C)} fill="none" stroke="#e9f3ff" strokeOpacity="0.75" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points={pts(Ai, Bi, Ci)} fill="none" stroke="#e9f3ff" strokeOpacity="0.5" strokeWidth="1.2" strokeLinejoin="round" />
  </>
);

/**
 * Layered for smoothness: every moving part is its own composited layer, and
 * only its transform or opacity animates. The blurred light is drawn once and
 * never re-filtered, so the entrance, the glints and the hover stay on the GPU.
 */
export function Prism({
  active,
  onActive,
}: {
  active: number | null;
  onActive: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [labelX, setLabelX] = useState(980);

  // Keep transform origins and travel distances in step with the picture's scale
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const { width, height } = el.getBoundingClientRect();
      const k = scaleOf(width, height);
      const [ex, ey] = project(width, height, EXIT);
      const [nx, ny] = project(width, height, ENTRY);
      el.style.setProperty("--k", String(k));
      el.style.setProperty("--exit-x", `${ex}px`);
      el.style.setProperty("--exit-y", `${ey}px`);
      el.style.setProperty("--entry-x", `${nx}px`);
      el.style.setProperty("--entry-y", `${ny}px`);
      setLabelX(Math.round(Math.min(1000, width / k - 40)));
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    // The glints only run while the light is on screen
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) el.removeAttribute("data-paused");
      else el.setAttribute("data-paused", "");
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);


  const back = useMemo(
    () => (
      <>
        {/* floor, shared definitions: static */}
        <svg {...SVG_PROPS} aria-hidden>
          <defs>
            <filter id="pz-glow" filterUnits="userSpaceOnUse" x="-80" y="-160" width="1880" height="1180">
              <feGaussianBlur stdDeviation="18" />
            </filter>
            <filter id="pz-soft" filterUnits="userSpaceOnUse" x="-80" y="-160" width="1880" height="1180">
              <feGaussianBlur stdDeviation="4" />
            </filter>
            <filter id="pz-fine" filterUnits="userSpaceOnUse" x="-80" y="-160" width="1880" height="1180">
              <feGaussianBlur stdDeviation="1.6" />
            </filter>
            {SPECTRUM.map((b, i) => {
              const band = BANDS[i]!;
              return (
                <linearGradient key={b.key} id={`pz-band-${b.key}`} gradientUnits="userSpaceOnUse" x1={band.exit[0]} y1="0" x2={FAR_X} y2="0">
                  <stop offset="0" stopColor={`color-mix(in srgb, ${b.hex} 70%, #fff)`} />
                  <stop offset="0.12" stopColor={b.hex} />
                  <stop offset="1" stopColor={b.hex} stopOpacity="0.8" />
                </linearGradient>
              );
            })}
            <linearGradient id="pz-beam" gradientUnits="userSpaceOnUse" x1={BEAM_FROM[0]} y1="0" x2={ENTRY[0]} y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
              <stop offset="0.3" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            {/* glass frame: the lit left side brightest, the far right side cooler, the base darkest */}
            <linearGradient id="pz-rim-left" gradientUnits="userSpaceOnUse" x1={B[0]} y1="0" x2={Bi[0]} y2="0">
              <stop offset="0" stopColor="#dbe9f7" stopOpacity="0.55" />
              <stop offset="0.5" stopColor="#8fa6bf" stopOpacity="0.32" />
              <stop offset="1" stopColor="#e8f4ff" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="pz-rim-right" gradientUnits="userSpaceOnUse" x1={C[0]} y1="0" x2={Ci[0]} y2="0">
              <stop offset="0" stopColor="#c7d8ea" stopOpacity="0.5" />
              <stop offset="0.5" stopColor="#6f87a3" stopOpacity="0.26" />
              <stop offset="1" stopColor="#d9eaff" stopOpacity="0.42" />
            </linearGradient>
            <linearGradient id="pz-rim-base" gradientUnits="userSpaceOnUse" x1="0" y1={B[1]} x2="0" y2={Bi[1]}>
              <stop offset="0" stopColor="#b9cbe0" stopOpacity="0.45" />
              <stop offset="1" stopColor="#53687f" stopOpacity="0.3" />
            </linearGradient>
            <radialGradient id="pz-flare">
              <stop offset="0" stopColor="#fff" stopOpacity="1" />
              <stop offset="0.18" stopColor="#fff" stopOpacity="0.55" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pz-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8a9ab3" stopOpacity="0.32" />
              <stop offset="0.12" stopColor="#3a4763" stopOpacity="0.3" />
              <stop offset="1" stopColor="#05070d" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="pz-reflect-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="1" />
              <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="pz-reflect-mask" maskUnits="userSpaceOnUse" x="-200" y={FLOOR} width={VW + 400} height={VH - FLOOR}>
              <rect x="-200" y={FLOOR} width={VW + 400} height={VH - FLOOR} fill="url(#pz-reflect-fade)" />
            </mask>
            <clipPath id="pz-inner-clip">
              <polygon points={pts(Ai, Bi, Ci)} />
            </clipPath>
            <clipPath id="pz-air">
              <rect x="-200" y="-600" width={VW + 600} height={FLOOR + 600} />
            </clipPath>
            <clipPath id="pz-below-floor">
              <rect x="-200" y={FLOOR} width={VW + 400} height={VH} />
            </clipPath>
          </defs>
          {/* glossy floor: a lit strip at the horizon fading into the dark */}
          <rect x="-200" y={FLOOR} width={VW + 400} height={VH - FLOOR} fill="url(#pz-floor)" />
          <rect x="-200" y={FLOOR} width={VW + 400} height="1" fill="#fff" opacity="0.12" />
          <ellipse cx={(B[0] + C[0]) / 2} cy={FLOOR + 3} rx="250" ry="6" fill="#000" opacity="0.45" filter="url(#pz-soft)" />
        </svg>

        {/* the floor mirrors the prism, the beam and the colours */}
        <div className="prism3d__layer prism3d__floorlight">
          <svg {...SVG_PROPS} aria-hidden>
            <g clipPath="url(#pz-below-floor)" mask="url(#pz-reflect-mask)">
              <g transform={`translate(0 ${FLOOR * 2}) scale(1 -1)`} opacity="0.2">
                {RIM_ART}
                <line x1={BEAM_FROM[0]} y1={BEAM_Y} x2={ENTRY[0]} y2={BEAM_Y} stroke="#fff" strokeWidth="6" opacity="0.5" filter="url(#pz-soft)" />
                <g filter="url(#pz-glow)" opacity="0.6">
                  {BANDS.map((band, i) => (
                    <path key={i} d={band.d} fill={SPECTRUM[i]!.hex} opacity={glowFor(SPECTRUM[i]!)} />
                  ))}
                </g>
              </g>
            </g>
          </svg>
        </div>

        {/* the incoming beam: one level line of white light */}
        <div className="prism3d__layer prism3d__beam" style={{ "--dx": -BEAM_LEN, "--dy": 0 } as React.CSSProperties}>
          <svg {...SVG_PROPS} aria-hidden>
            <line x1={BEAM_FROM[0]} y1={BEAM_Y} x2={ENTRY[0]} y2={BEAM_Y} stroke="#fff" strokeWidth="30" opacity="0.14" filter="url(#pz-glow)" />
            <line x1={BEAM_FROM[0]} y1={BEAM_Y} x2={ENTRY[0]} y2={BEAM_Y} stroke="url(#pz-beam)" strokeWidth="12" opacity="0.45" filter="url(#pz-soft)" />
            <line x1={BEAM_FROM[0]} y1={BEAM_Y} x2={ENTRY[0]} y2={BEAM_Y} stroke="url(#pz-beam)" strokeWidth="6" filter="url(#pz-fine)" />
          </svg>
        </div>
      </>
    ),
    [],
  );

  const front = useMemo(
    () => (
      <>
        {/* inside the glass: the light already fanning into colour, warm at first */}
        <div className="prism3d__layer prism3d__inner">
          <svg {...SVG_PROPS} aria-hidden>
            {BANDS.map((band, i) => (
              <path key={i} d={band.inside} fill={SPECTRUM[i]!.hex} opacity="0.75" filter="url(#pz-fine)" />
            ))}
            <path d={`M ${pts(ENTRY)} L ${pts(EXIT_TOP)} L ${pts(EXIT_BOT)} Z`} fill="#fff" opacity="0.18" filter="url(#pz-soft)" />
          </svg>
        </div>

        {/* the glass frame, in front of the light: static */}
        <svg {...SVG_PROPS} aria-hidden>
          {RIM_ART}
          {/* where the colours cross the right side, the glass lights up with them */}
          <path d={`M ${pts(lerp(EXIT_TOP, Ai, 0.02))} L ${pts(EXIT_TOP)} L ${pts(EXIT_BOT)} L ${pts(atY(Ai, Ci, EXIT_BOT[1]))} L ${pts(atY(Ai, Ci, EXIT_TOP[1]))} Z`} fill="#ffd9b0" opacity="0.18" filter="url(#pz-fine)" />
          <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke="#fff" strokeWidth="2.5" opacity="0.25" filter="url(#pz-fine)" />
          <circle cx={A[0]} cy={A[1]} r="9" fill="url(#pz-flare)" opacity="0.6" />
        </svg>

        {/* the bright star where the beam strikes the glass */}
        <div className="prism3d__layer prism3d__flare prism3d__flare--entry">
          <svg {...SVG_PROPS} aria-hidden>
            <circle cx={ENTRY[0]} cy={ENTRY[1]} r="44" fill="url(#pz-flare)" opacity="0.85" />
            <line x1={ENTRY[0] - 34} y1={ENTRY[1]} x2={ENTRY[0] + 34} y2={ENTRY[1]} stroke="#fff" strokeWidth="1.4" opacity="0.7" filter="url(#pz-fine)" />
          </svg>
        </div>
        <div className="prism3d__layer prism3d__flare prism3d__flare--exit">
          <svg {...SVG_PROPS} aria-hidden>
            <circle cx={EXIT[0]} cy={EXIT[1]} r="26" fill="url(#pz-flare)" opacity="0.35" />
          </svg>
        </div>
      </>
    ),
    [],
  );

  return (
    <div
      ref={ref}
      className="prism3d"
      data-active={active === null ? undefined : ""}
      role="group"
      aria-label="Sample Spectrum Scan: white light through a prism, split into seven colours from Inside to Untapped revenue"
    >
      {back}
      {SPECTRUM.map((b, i) => (
        <RayLayer key={b.key} i={i} on={active === i} />
      ))}
      <div className="prism3d__layer prism3d__glints" aria-hidden>
        {SPECTRUM.map((b, i) => (
          <Glint key={b.key} i={i} on={active === i} />
        ))}
      </div>
      {front}
      {/* hover, focus or tap a colour; its name appears on its band */}
      <svg {...SVG_PROPS} className="prism3d__svg prism3d__ui">
        {SPECTRUM.map((b, i) => (
          <path
            key={b.key}
            d={BANDS[i]!.d}
            fill="transparent"
            className="prism3d__hit"
            tabIndex={0}
            role="button"
            aria-pressed={active === i}
            aria-label={`${b.colour}, ${b.name}: ${b.potential ? b.hits : `${b.hits} of ${b.total}`} ${b.measure}. ${statusOf(b)}.`}
            onPointerEnter={() => onActive(i)}
            onPointerLeave={() => onActive(null)}
            onFocus={() => onActive(i)}
            onBlur={() => onActive(null)}
            onClick={() => onActive(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onActive(i);
              }
            }}
          />
        ))}
        {SPECTRUM.map((b, i) => {
          const l = labelOn(i, labelX);
          return (
            <text
              key={b.key}
              x={l.x}
              y={l.y}
              transform={`rotate(${l.angle} ${l.x} ${l.y})`}
              dy="7"
              textAnchor="end"
              className="prism3d__label"
              data-on={active === i ? "" : undefined}
            >
              {b.name}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

/** Chips and readout that sit with the prism; hover a chip to light its colour. */
export function PrismReadout({
  active,
  onActive,
}: {
  active: number | null;
  onActive: (i: number | null) => void;
}) {
  const shown = active ?? SPECTRUM.length - 1;
  const current = SPECTRUM[shown]!;
  const status = statusOf(current);
  return (
    <div className="prism3d-readout">
      <div className="prism3d-readout__chips" role="group" aria-label="Choose a colour">
        {SPECTRUM.map((b, i) => (
          <button
            key={b.key}
            type="button"
            aria-pressed={shown === i}
            onMouseEnter={() => onActive(i)}
            onMouseLeave={() => onActive(null)}
            onFocus={() => onActive(i)}
            onBlur={() => onActive(null)}
            onClick={() => onActive(i)}
            style={{ "--c": b.hex } as React.CSSProperties}
          >
            <span aria-hidden />
            {b.name}
          </button>
        ))}
      </div>
      <div className="prism3d-readout__line" aria-live="polite">
        <p>
          <span className="prism3d-readout__name" style={{ color: current.hex }}>
            {current.colour}
          </span>{" "}
          <span className="prism3d-readout__count">
            {current.hits}
            {!current.potential && <span> of {current.total}</span>}
          </span>{" "}
          {current.measure}
        </p>
        <p className="prism3d-readout__status" data-status={status}>
          {status === "Untapped" ? "Highest potential" : status}
        </p>
      </div>
    </div>
  );
}
