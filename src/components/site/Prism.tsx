import { memo, useEffect, useMemo, useRef, useState } from "react";
import { SPECTRUM, statusOf, strength, type SpectrumBand } from "@/data/spectrum";

/**
 * Spectrum Scan hero visual. A beam of white light (the business) travels in
 * a straight line into a glass prism, bends as it enters, and comes out the
 * far face as seven colours. Each colour is traced with Snell's law, so it
 * leaves on its own straight line at its own angle: red bends least, violet
 * most. The prism hangs point-down, which is what sends the colours upward,
 * so the biggest untapped revenue (violet) rises highest. Dispersion is
 * exaggerated so the seven lines can be read. Hover, focus or tap a colour.
 */

const VW = 1600;
const VH = 900;
type P = readonly [number, number];

const add = (p: P, q: P): P => [p[0] + q[0], p[1] + q[1]];
const sub = (p: P, q: P): P => [p[0] - q[0], p[1] - q[1]];
const mul = (p: P, k: number): P => [p[0] * k, p[1] * k];
const dot = (p: P, q: P) => p[0] * q[0] + p[1] * q[1];
const unit = (p: P): P => mul(p, 1 / Math.hypot(p[0], p[1]));
const lerp = (p: P, q: P, t: number): P => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const pts = (...ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

// Prism, point down: front face TL TR V, back face offset by D (three-quarter view from above)
const TL: P = [285, 178];
const TR: P = [545, 178];
const V: P = [415, 500];
const D: P = [96, -42];
const TL2 = add(TL, D);
const TR2 = add(TR, D);
const V2 = add(V, D);
const FLOOR = 600;

const BEAM_FROM: P = [-60, 200];
const ENTRY = lerp(TL, V, 0.4);
const BEAM_DIR = unit(sub(ENTRY, BEAM_FROM));
const BEAM_LEN = Math.hypot(ENTRY[0] - BEAM_FROM[0], ENTRY[1] - BEAM_FROM[1]);

/** Bend unit direction d through a surface with normal n (facing the light), eta = n1 / n2 */
function refract(d: P, n: P, eta: number): P {
  const c = -dot(n, d);
  const k = Math.max(0, 1 - eta * eta * (1 - c * c));
  return unit(add(mul(d, eta), mul(n, eta * c - Math.sqrt(k))));
}
/** Where the ray o + t d crosses the line through a and b */
function cross(o: P, d: P, a: P, b: P): P {
  const e = sub(b, a);
  const w = sub(a, o);
  const t = (w[0] * e[1] - w[1] * e[0]) / (d[0] * e[1] - d[1] * e[0]);
  return add(o, mul(d, t));
}
const outward = (a: P, b: P, side: number): P => {
  const e = unit(sub(b, a));
  const n: P = [e[1], -e[0]];
  return n[0] * side < 0 ? mul(n, -1) : n;
};
const N_LEFT = outward(TL, V, -1);
const N_RIGHT = outward(TR, V, 1);

// Refractive index per colour, red to violet (spread exaggerated so the lines separate)
const N_RED = 1.3;
const N_VIOLET = 1.75;
const FAR = 2400;

const RAYS = SPECTRUM.map((_, i) => {
  const n = N_RED + ((N_VIOLET - N_RED) * i) / (SPECTRUM.length - 1);
  const inside = refract(BEAM_DIR, N_LEFT, 1 / n);
  const exit = cross(ENTRY, inside, TR, V);
  const dir = refract(inside, mul(N_RIGHT, -1), n);
  const far = add(exit, mul(dir, FAR));
  return { exit, dir, far, angle: (Math.atan2(dir[1], dir[0]) * 180) / Math.PI };
});
const EXIT = lerp(RAYS[0]!.exit, RAYS[RAYS.length - 1]!.exit, 0.5);

/** A wedge around each line, halfway to its neighbours, so the hit area is generous */
const HIT_D = RAYS.map((r, i) => {
  const side = (o: (typeof RAYS)[number] | undefined, away: (typeof RAYS)[number] | undefined): [P, P] =>
    o ? [lerp(r.exit, o.exit, 0.5), lerp(r.far, o.far, 0.5)] : [r.exit, lerp(r.far, away!.far, -0.5)];
  const [a0, a1] = side(RAYS[i - 1], RAYS[i + 1]);
  const [b0, b1] = side(RAYS[i + 1], RAYS[i - 1]);
  return `M ${pts(a0)} L ${pts(a1)} L ${pts(b1)} L ${pts(b0)} Z`;
});

/** A colour's name sits on its line, ending just inside the picture's visible right edge */
const labelOn = (i: number, x: number) => {
  const r = RAYS[i]!;
  return { x, y: r.exit[1] + (r.dir[1] * (x - r.exit[0])) / r.dir[0], angle: r.angle };
};

function glowFor(b: SpectrumBand) {
  return b.potential ? 1 : 0.3 + strength(b) * 0.7;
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
  const r = RAYS[i]!;
  const g = glowFor(b);
  return (
    <div
      className="prism3d__layer prism3d__band"
      data-on={on ? "" : undefined}
      style={
        {
          "--i": i,
        } as React.CSSProperties
      }
    >
      <div className="prism3d__bandin">
        <svg {...SVG_PROPS} aria-hidden>
          {/* bloom: the light's soft glow in the air */}
          <line x1={r.exit[0]} y1={r.exit[1]} x2={r.far[0]} y2={r.far[1]} stroke={`url(#pz-ray-${b.key})`} strokeWidth="22" opacity={g * 0.34} filter="url(#pz-glow)" />
          {/* the line itself */}
          <line x1={r.exit[0]} y1={r.exit[1]} x2={r.far[0]} y2={r.far[1]} stroke={`url(#pz-ray-${b.key})`} strokeWidth="5" opacity={g * 0.5} filter="url(#pz-soft)" />
          <line x1={r.exit[0]} y1={r.exit[1]} x2={r.far[0]} y2={r.far[1]} stroke={`url(#pz-core-${b.key})`} strokeWidth="1.6" opacity={0.55 + g * 0.45} strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
});

/** A soft glint that runs out along a line now and then: a small element outside the colour's layer, so it costs almost nothing to move */
const Glint = memo(function Glint({ i, on }: { i: number; on: boolean }) {
  const b = SPECTRUM[i]!;
  const r = RAYS[i]!;
  return (
    <span className="prism3d__glintwrap" data-on={on ? "" : undefined}>
      <span
        className="prism3d__glint"
        style={
          {
            "--i": i,
            "--ex": r.exit[0],
            "--ey": r.exit[1],
            "--a": `${r.angle}deg`,
            "--c": b.hex,
            "--g": glowFor(b),
          } as React.CSSProperties
        }
      />
    </span>
  );
});

/**
 * Layered for smoothness: every moving part is its own composited layer, and
 * only its transform or opacity animates. The blurred light is drawn once and
 * never re-filtered, so the entrance, the shimmer and the hover stay on the GPU.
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
      const [ex, ey] = project(width, height, EXIT);
      const [nx, ny] = project(width, height, ENTRY);
      const k = scaleOf(width, height);
      el.style.setProperty("--k", String(k));
      setLabelX(Math.round(Math.min(1000, width / k - 40)));
      el.style.setProperty("--exit-x", `${ex}px`);
      el.style.setProperty("--exit-y", `${ey}px`);
      el.style.setProperty("--entry-x", `${nx}px`);
      el.style.setProperty("--entry-y", `${ny}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    // The shimmer only runs while the light is on screen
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
        {/* floor, shadow and shared definitions: static */}
        <svg {...SVG_PROPS} aria-hidden>
          <defs>
            <filter id="pz-glow-xl" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="30" />
            </filter>
            <filter id="pz-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id="pz-soft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
            {SPECTRUM.map((b, i) => {
              const r = RAYS[i]!;
              const end = add(r.exit, mul(r.dir, 1150));
              const line = { gradientUnits: "userSpaceOnUse" as const, x1: r.exit[0], y1: r.exit[1] };
              return (
                <g key={b.key}>
                  <linearGradient id={`pz-ray-${b.key}`} {...line} x2={end[0]} y2={end[1]}>
                    <stop offset="0" stopColor={b.hex} stopOpacity="1" />
                    <stop offset="0.55" stopColor={b.hex} stopOpacity="0.8" />
                    <stop offset="1" stopColor={b.hex} stopOpacity="0.35" />
                  </linearGradient>
                  {/* the core runs white-hot out of the glass, then takes its colour */}
                  <linearGradient id={`pz-core-${b.key}`} {...line} x2={end[0]} y2={end[1]}>
                    <stop offset="0" stopColor="#fff" />
                    <stop offset="0.06" stopColor={`color-mix(in srgb, ${b.hex} 55%, #fff)`} />
                    <stop offset="0.5" stopColor={b.hex} stopOpacity="0.95" />
                    <stop offset="1" stopColor={b.hex} stopOpacity="0.45" />
                  </linearGradient>
                </g>
              );
            })}
            <linearGradient id="pz-beam" gradientUnits="userSpaceOnUse" x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]}>
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.35" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="pz-front" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#dff3ff" stopOpacity="0.26" />
              <stop offset="0.5" stopColor="#bfe3ff" stopOpacity="0.06" />
              <stop offset="1" stopColor="#8fc9ff" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id="pz-side" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#cfe9ff" stopOpacity="0.14" />
              <stop offset="1" stopColor="#7fb6ff" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="pz-top" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#e8f6ff" stopOpacity="0.32" />
              <stop offset="1" stopColor="#9fd2ff" stopOpacity="0.14" />
            </linearGradient>
            <radialGradient id="pz-flare">
              <stop offset="0" stopColor="#fff" stopOpacity="1" />
              <stop offset="0.22" stopColor="#fff" stopOpacity="0.45" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pz-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1b2440" stopOpacity="0.85" />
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
              <polygon points={pts(TL, TR, V)} />
            </clipPath>
            <clipPath id="pz-below-floor">
              <rect x="-200" y={FLOOR} width={VW + 400} height={VH} />
            </clipPath>
          </defs>
          <rect x="-200" y={FLOOR} width={VW + 400} height={VH - FLOOR} fill="url(#pz-floor)" />
          <rect x="-200" y={FLOOR} width={VW + 400} height="1" fill="#fff" opacity="0.07" />
          {/* the prism floats; its shadow sits soft on the floor */}
          <ellipse cx={V[0] + 40} cy={FLOOR + 8} rx="170" ry="13" fill="#000" opacity="0.5" filter="url(#pz-glow)" />
        </svg>

        {/* a faint mirror image of the lines in the glossy floor */}
        <div className="prism3d__layer prism3d__floorlight">
          <svg {...SVG_PROPS} aria-hidden>
            <g clipPath="url(#pz-below-floor)" mask="url(#pz-reflect-mask)" opacity="0.22" filter="url(#pz-glow)">
              <g transform={`translate(0 ${FLOOR * 2}) scale(1 -1)`}>
                {RAYS.map((r, i) => (
                  <line key={i} x1={r.exit[0]} y1={r.exit[1]} x2={r.far[0]} y2={r.far[1]} stroke={SPECTRUM[i]!.hex} strokeWidth="6" opacity={glowFor(SPECTRUM[i]!)} />
                ))}
                <line x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]} stroke="#fff" strokeWidth="6" opacity="0.6" />
              </g>
            </g>
          </svg>
        </div>

        {/* the incoming beam: one straight line of white light */}
        <div className="prism3d__layer prism3d__beam" style={{ "--dx": -BEAM_DIR[0] * BEAM_LEN, "--dy": -BEAM_DIR[1] * BEAM_LEN } as React.CSSProperties}>
          <svg {...SVG_PROPS} aria-hidden>
            <line x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]} stroke="url(#pz-beam)" strokeWidth="24" opacity="0.2" filter="url(#pz-glow)" />
            <line x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]} stroke="url(#pz-beam)" strokeWidth="5" opacity="0.55" filter="url(#pz-soft)" />
            <line x1={BEAM_FROM[0]} y1={BEAM_FROM[1]} x2={ENTRY[0]} y2={ENTRY[1]} stroke="url(#pz-beam)" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      </>
    ),
    [],
  );

  const front = useMemo(
    () => (
      <>
        {/* light inside the glass: the colours already parting on their way across */}
        <div className="prism3d__layer prism3d__inner">
          <svg {...SVG_PROPS} aria-hidden>
            <g clipPath="url(#pz-front-clip)">
              <polygon points={pts(ENTRY, RAYS[0]!.exit, RAYS[RAYS.length - 1]!.exit)} fill="#fff" opacity="0.1" filter="url(#pz-soft)" />
              {RAYS.map((r, i) => (
                <line key={i} x1={ENTRY[0]} y1={ENTRY[1]} x2={r.exit[0]} y2={r.exit[1]} stroke={SPECTRUM[i]!.hex} strokeWidth="1.4" opacity="0.75" />
              ))}
            </g>
          </svg>
        </div>

        {/* the prism, in glass: static */}
        <svg {...SVG_PROPS} aria-hidden>
          <line x1={TL2[0]} y1={TL2[1]} x2={V2[0]} y2={V2[1]} stroke="#fff" strokeOpacity="0.12" strokeWidth="1" />
          <polygon points={pts(TR, V, V2, TR2)} fill="url(#pz-side)" />
          <polygon points={pts(TL, TR, TR2, TL2)} fill="url(#pz-top)" />
          <polygon points={pts(TL, TR, V)} fill="url(#pz-front)" />
          <g clipPath="url(#pz-front-clip)">
            <polygon points={pts([TL[0] + 30, TL[1]], [TL[0] + 52, TL[1]], [V[0] + 6, V[1]], [V[0] - 4, V[1]])} fill="#fff" opacity="0.12" />
          </g>
          <polyline points={pts(TL, TL2, TR2, TR)} fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.3" strokeLinejoin="round" />
          <polyline points={pts(TR2, V2, V)} fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points={pts(TL, TR, V)} fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1={TL[0]} y1={TL[1]} x2={TR[0]} y2={TR[1]} stroke="#fff" strokeWidth="3" opacity="0.3" filter="url(#pz-soft)" />
        </svg>

        {/* where the light meets the glass, and where the colours leave it */}
        <div className="prism3d__layer prism3d__flare prism3d__flare--entry">
          <svg {...SVG_PROPS} aria-hidden>
            <circle cx={ENTRY[0]} cy={ENTRY[1]} r="38" fill="url(#pz-flare)" opacity="0.5" />
          </svg>
        </div>
        <div className="prism3d__layer prism3d__flare prism3d__flare--exit">
          <svg {...SVG_PROPS} aria-hidden>
            <circle cx={EXIT[0]} cy={EXIT[1]} r="30" fill="url(#pz-flare)" opacity="0.45" />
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
      {/* hover, focus or tap a colour; its name appears along its line */}
      <svg {...SVG_PROPS} className="prism3d__svg prism3d__ui">
        {SPECTRUM.map((b, i) => (
          <path
            key={b.key}
            d={HIT_D[i]}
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
              dy="-9"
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
