import { memo, useEffect, useMemo, useRef } from "react";
import { SPECTRUM, statusOf, strength, type SpectrumBand } from "@/data/spectrum";

/**
 * Spectrum Scan hero visual: a beam of white light (the business) strikes a
 * glass prism drawn in three-quarter view, and splits into seven colours that
 * run to the right edge of the page. Red, the inside of the business, bends
 * least and sits lowest; violet, the biggest untapped revenue, bends most and
 * rises highest. Each colour shines as brightly as it comes through in the
 * sample. Hover, focus or tap a colour to read it.
 */

const VW = 1600;
const VH = 900;
type P = readonly [number, number];

// Prism: front triangle A B C, back triangle offset by D (three-quarter view)
const A: P = [410, 196];
const B: P = [286, 512];
const C: P = [536, 512];
const D: P = [96, -42];
const add = (p: P, q: P): P => [p[0] + q[0], p[1] + q[1]];
const lerp = (p: P, q: P, t: number): P => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const A2 = add(A, D);
const B2 = add(B, D);
const C2 = add(C, D);
const FLOOR = 512;

const ENTRY = lerp(A, B, 0.52);
const EXIT = lerp(A, C, 0.44);
const BEAM_FROM: P = [-40, 160];

const pts = (...ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

// The fan: band edges at the right edge of the picture, red lowest
const FAN_BOTTOM = 560;
const FAN_TOP = -230;
const step = (FAN_BOTTOM - FAN_TOP) / SPECTRUM.length;
const faceLen = Math.hypot(C[0] - A[0], C[1] - A[1]);
const faceU: P = [(C[0] - A[0]) / faceLen, (C[1] - A[1]) / faceLen];
const EXIT_GAP = 5.5;

function exitPoint(k: number): P {
  // k from 0 (bottom of red) to 7 (top of violet), centred on EXIT
  const off = (3.5 - k) * EXIT_GAP;
  return [EXIT[0] + faceU[0] * off, EXIT[1] + faceU[1] * off];
}

function band(i: number) {
  const e0 = exitPoint(i);
  const e1 = exitPoint(i + 1);
  const yb = FAN_BOTTOM - i * step;
  const yt = FAN_BOTTOM - (i + 1) * step;
  return { e0, e1, yb, yt, d: `M ${pts(e0)} L ${VW},${yb} L ${VW},${yt} L ${pts(e1)} Z` };
}

/** Point and angle of a band's centre line at x, for its label */
function labelAt(i: number, x: number) {
  const b = band(i);
  const sx = (b.e0[0] + b.e1[0]) / 2;
  const sy = (b.e0[1] + b.e1[1]) / 2;
  const ey = (b.yb + b.yt) / 2;
  const t = (x - sx) / (VW - sx);
  const y = sy + (ey - sy) * t;
  const angle = (Math.atan2(ey - sy, VW - sx) * 180) / Math.PI;
  return { x, y, angle };
}

const BAND_D = SPECTRUM.map((_, i) => band(i).d);
const LABELS = SPECTRUM.map((_, i) => labelAt(i, 800));

function glowFor(b: SpectrumBand) {
  return b.potential ? 1 : 0.22 + strength(b) * 0.78;
}

/** Where a viewBox point lands in the box, for xMinYMid slice */
function project(w: number, h: number, pt: P) {
  const k = Math.max(w / VW, h / VH);
  return [pt[0] * k, h / 2 + (pt[1] - VH / 2) * k] as const;
}

const SVG_PROPS = {
  viewBox: `0 0 ${VW} ${VH}`,
  preserveAspectRatio: "xMinYMid slice",
  className: "prism3d__svg",
} as const;

/** One colour on its own layer; re-renders only when its own highlight changes */
const BandLayer = memo(function BandLayer({ i, on }: { i: number; on: boolean }) {
  const b = SPECTRUM[i]!;
  return (
    <div
      className="prism3d__layer prism3d__band"
      data-on={on ? "" : undefined}
      style={{ "--i": i } as React.CSSProperties}
    >
      <div className="prism3d__bandin">
        <svg {...SVG_PROPS} aria-hidden>
          <g clipPath="url(#pz-above-floor)">
            <path d={BAND_D[i]} fill={b.hex} opacity={glowFor(b) * 0.75} filter="url(#pz-glow-xl)" />
            <path d={BAND_D[i]} fill={`url(#pz-${b.key})`} opacity={glowFor(b)} filter="url(#pz-soft)" />
          </g>
        </svg>
      </div>
    </div>
  );
});

/**
 * Layered for smoothness: every moving part is its own composited layer, and
 * only that layer's transform or opacity animates. The blurred light is drawn
 * once and never re-filtered, so the entrance and the hover stay on the GPU.
 */
export function Prism({
  active,
  onActive,
}: {
  active: number | null;
  onActive: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Keep the fan's and flares' transform origins on the exit and entry points
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const { width, height } = el.getBoundingClientRect();
      const [ex, ey] = project(width, height, EXIT);
      const [nx, ny] = project(width, height, ENTRY);
      el.style.setProperty("--exit-x", `${ex}px`);
      el.style.setProperty("--exit-y", `${ey}px`);
      el.style.setProperty("--entry-x", `${nx}px`);
      el.style.setProperty("--entry-y", `${ny}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Everything that never changes is built once, so a hover only touches the layers it dims
  const back = useMemo(
    () => (
      <>
      {/* floor, shadow and shared definitions: static */}
      <svg {...SVG_PROPS} aria-hidden>
        <defs>
          <filter id="pz-glow-xl" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="34" />
          </filter>
          <filter id="pz-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id="pz-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
          {SPECTRUM.map((b) => (
            <linearGradient key={b.key} id={`pz-${b.key}`} gradientUnits="userSpaceOnUse" x1={EXIT[0]} y1="0" x2={VW} y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="0.05" stopColor={b.hex} stopOpacity="1" />
              <stop offset="0.6" stopColor={b.hex} stopOpacity="0.92" />
              <stop offset="1" stopColor={b.hex} stopOpacity="0.7" />
            </linearGradient>
          ))}
          <linearGradient id="pz-beam" gradientUnits="userSpaceOnUse" x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]}>
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.3" stopColor="#fff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="pz-inner" gradientUnits="userSpaceOnUse" x1={ENTRY[0]} y1={ENTRY[1]} x2={EXIT[0]} y2={EXIT[1]}>
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.45" stopColor="#ffe9b0" />
            <stop offset="0.7" stopColor="#9fe7ff" />
            <stop offset="1" stopColor="#d7a6ff" />
          </linearGradient>
          <linearGradient id="pz-front" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dff3ff" stopOpacity="0.34" />
            <stop offset="0.45" stopColor="#bfe3ff" stopOpacity="0.08" />
            <stop offset="1" stopColor="#8fc9ff" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="pz-side" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0" stopColor="#cfe9ff" stopOpacity="0.16" />
            <stop offset="1" stopColor="#7fb6ff" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="pz-base" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#9ad8ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#5fb2ff" stopOpacity="0.28" />
          </linearGradient>
          <radialGradient id="pz-flare">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.25" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pz-flare-warm">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.3" stopColor="#ffd9a8" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ff9a5c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pz-caustic" x1="0" y1="0" x2="1" y2="0">
            {SPECTRUM.map((b, i) => (
              <stop key={b.key} offset={i / (SPECTRUM.length - 1)} stopColor={b.hex} />
            ))}
          </linearGradient>
          <linearGradient id="pz-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b2440" stopOpacity="0.9" />
            <stop offset="1" stopColor="#05070d" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pz-reflect-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="pz-reflect-mask" maskUnits="userSpaceOnUse" x="-200" y={FLOOR} width={VW + 400} height={VH - FLOOR}>
            <rect x="-200" y={FLOOR} width={VW + 400} height={VH - FLOOR} fill="url(#pz-reflect-fade)" />
          </mask>
          <clipPath id="pz-front-clip">
            <polygon points={pts(A, B, C)} />
          </clipPath>
          <clipPath id="pz-side-clip">
            <polygon points={pts(A, C, C2, A2)} />
          </clipPath>
          <clipPath id="pz-above-floor">
            <rect x="-200" y="-400" width={VW + 400} height={FLOOR + 400} />
          </clipPath>
          <clipPath id="pz-below-floor">
            <rect x="-200" y={FLOOR} width={VW + 400} height={VH} />
          </clipPath>
        </defs>
        <rect x="-200" y={FLOOR} width={VW + 400} height={VH - FLOOR} fill="url(#pz-floor)" />
        <rect x="-200" y={FLOOR} width={VW + 400} height="1" fill="#fff" opacity="0.08" />
        <ellipse cx="470" cy={FLOOR + 10} rx="230" ry="20" fill="#000" opacity="0.55" filter="url(#pz-glow)" />
      </svg>

      {/* light on the floor: reflection and caustic, last to arrive */}
      <div className="prism3d__layer prism3d__floorlight">
        <svg {...SVG_PROPS} aria-hidden>
          <g clipPath="url(#pz-below-floor)" opacity="0.16" filter="url(#pz-glow-xl)" mask="url(#pz-reflect-mask)">
            <g transform={`translate(0 ${FLOOR * 2}) scale(1 -1)`}>
              {SPECTRUM.map((b, i) => (
                <path key={b.key} d={BAND_D[i]} fill={b.hex} opacity={glowFor(b)} />
              ))}
            </g>
          </g>
          <ellipse cx="780" cy={FLOOR + 26} rx="240" ry="10" fill="url(#pz-caustic)" opacity="0.6" filter="url(#pz-glow-xl)" />
        </svg>
      </div>

      {/* the incoming beam */}
      <div className="prism3d__layer prism3d__beam">
        <svg {...SVG_PROPS} aria-hidden>
          <line x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]} stroke="url(#pz-beam)" strokeWidth="26" opacity="0.22" filter="url(#pz-glow)" />
          <line x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]} stroke="url(#pz-beam)" strokeWidth="5" strokeLinecap="round" />
          <line x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]} stroke="url(#pz-beam)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      </>
    ),
    [],
  );
  const front = useMemo(
    () => (
      <>
      {/* the prism, in glass: static */}
      <svg {...SVG_PROPS} aria-hidden>
        <polyline points={pts(B2, A2)} fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1" />
        <polyline points={pts(B2, C2)} fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="1" />
        <line x1={B[0]} y1={B[1]} x2={B2[0]} y2={B2[1]} stroke="#fff" strokeOpacity="0.22" strokeWidth="1" />
        <polygon points={pts(B, C, C2, B2)} fill="url(#pz-base)" />
        <polygon points={pts(A, C, C2, A2)} fill="url(#pz-side)" />
        <polygon points={pts(A, B, C)} fill="url(#pz-front)" />
        <g clipPath="url(#pz-front-clip)">
          <polygon points={pts([A[0] - 30, A[1]], [A[0] - 6, A[1]], [B[0] + 70, B[1]], [B[0] + 22, B[1]])} fill="#fff" opacity="0.16" />
          <polygon points={pts([A[0] + 4, A[1] + 40], [A[0] + 14, A[1] + 40], [C[0] - 120, C[1]], [C[0] - 150, C[1]])} fill="#fff" opacity="0.07" />
        </g>
        <g clipPath="url(#pz-side-clip)">
          <polygon points={pts(lerp(A, A2, 0.35), lerp(A, A2, 0.55), lerp(C, C2, 0.55), lerp(C, C2, 0.35))} fill="#fff" opacity="0.1" />
        </g>
        <polyline points={pts(A, A2, C2, C)} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points={pts(A, B, C)} fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="2" strokeLinejoin="round" />
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="#fff" strokeWidth="3" opacity="0.35" filter="url(#pz-soft)" />
      </svg>

      {/* light travelling through the glass */}
      <div className="prism3d__layer prism3d__inner">
        <svg {...SVG_PROPS} aria-hidden>
          <line x1={ENTRY[0]} y1={ENTRY[1]} x2={EXIT[0]} y2={EXIT[1]} stroke="url(#pz-inner)" strokeWidth="9" opacity="0.5" filter="url(#pz-glow)" />
          <line x1={ENTRY[0]} y1={ENTRY[1]} x2={EXIT[0]} y2={EXIT[1]} stroke="url(#pz-inner)" strokeWidth="2.4" />
          <line x1={ENTRY[0]} y1={ENTRY[1]} x2={lerp(B, C, 0.62)[0]} y2={lerp(B, C, 0.62)[1]} stroke="url(#pz-inner)" strokeWidth="1.2" opacity="0.3" />
        </svg>
      </div>

      {/* flares where the light meets the glass */}
      <div className="prism3d__layer prism3d__flare prism3d__flare--entry">
        <svg {...SVG_PROPS} aria-hidden>
          <circle cx={ENTRY[0]} cy={ENTRY[1]} r="70" fill="url(#pz-flare)" opacity="0.85" />
          <line x1={ENTRY[0] - 46} y1={ENTRY[1]} x2={ENTRY[0] + 46} y2={ENTRY[1]} stroke="#fff" strokeWidth="1.2" opacity="0.7" />
          <line x1={ENTRY[0]} y1={ENTRY[1] - 30} x2={ENTRY[0]} y2={ENTRY[1] + 30} stroke="#fff" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>
      <div className="prism3d__layer prism3d__flare prism3d__flare--exit">
        <svg {...SVG_PROPS} aria-hidden>
          <circle cx={EXIT[0]} cy={EXIT[1]} r="56" fill="url(#pz-flare-warm)" opacity="0.9" />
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
        <BandLayer key={b.key} i={i} on={active === i} />
      ))}
      {front}
      {/* hover, focus or tap a colour; labels fade in along the beams */}
      <svg {...SVG_PROPS} className="prism3d__svg prism3d__ui">
        <g clipPath="url(#pz-above-floor)">
          {SPECTRUM.map((b, i) => (
            <path
              key={b.key}
              d={BAND_D[i]}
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
            const l = LABELS[i]!;
            return (
              <text
                key={b.key}
                x={l.x}
                y={l.y}
                transform={`rotate(${l.angle} ${l.x} ${l.y})`}
                dy="7"
                className="prism3d__label"
                data-on={active === i ? "" : undefined}
              >
                {b.name}
              </text>
            );
          })}
        </g>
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
