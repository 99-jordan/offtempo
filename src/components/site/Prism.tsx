import { memo, useEffect, useMemo, useRef, useState } from "react";
import { SPECTRUM, statusOf, strength, type SpectrumBand } from "@/data/spectrum";

/**
 * Spectrum Scan hero visual. A beam of white light (the business) travels in
 * a straight line into a glass prism standing on the floor, bends as it
 * enters, and comes out the far face as seven colours. Each colour is traced
 * with Snell's law, so it leaves on its own straight line at its own angle:
 * red bends least and rides highest, violet bends most. Red is the widest
 * beam, violet the finest. Dispersion is exaggerated so the seven can be
 * read. Hover, focus or tap a colour.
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

// Prism, point up, standing on the floor: front face A B C, back face offset by D (three-quarter view)
const A: P = [410, 150];
const B: P = [280, 478];
const C: P = [540, 478];
const D: P = [96, -42];
const A2 = add(A, D);
const B2 = add(B, D);
const C2 = add(C, D);
const FLOOR = 478;

const BEAM_FROM: P = [-60, 450];
const ENTRY = lerp(A, B, 0.5);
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
const N_LEFT = outward(A, B, -1);
const N_RIGHT = outward(A, C, 1);

// Refractive index per colour, red to violet (spread exaggerated so the lines separate)
const N_RED = 1.28;
const N_VIOLET = 1.6;
const FAR = 1500;

const RAYS = SPECTRUM.map((_, i) => {
  const n = N_RED + ((N_VIOLET - N_RED) * i) / (SPECTRUM.length - 1);
  const inside = refract(BEAM_DIR, N_LEFT, 1 / n);
  const exit = cross(ENTRY, inside, A, C);
  const dir = refract(inside, mul(N_RIGHT, -1), n);
  const far = add(exit, mul(dir, FAR));
  // red the widest beam, violet the finest
  const width = 8 - i * 1.05;
  return { exit, dir, far, width, angle: (Math.atan2(dir[1], dir[0]) * 180) / Math.PI };
});
const EXIT = lerp(RAYS[0]!.exit, RAYS[RAYS.length - 1]!.exit, 0.5);

/** A wedge around each line, halfway to its neighbours, so the hit area is generous */
const HIT_D = RAYS.map((r, i) => {
  const side = (
    o: (typeof RAYS)[number] | undefined,
    away: (typeof RAYS)[number] | undefined,
  ): [P, P] =>
    o
      ? [lerp(r.exit, o.exit, 0.5), lerp(r.far, o.far, 0.5)]
      : [r.exit, lerp(r.far, away!.far, -0.5)];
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
          <defs>
            <clipPath id={`pz-air-${i}`}>
              <rect x="-200" y="-600" width={VW + 1400} height={FLOOR + 600} />
            </clipPath>
          </defs>
          <g clipPath={`url(#pz-air-${i})`}>
            {/* bloom: the light's soft glow in the air */}
            <line
              x1={r.exit[0]}
              y1={r.exit[1]}
              x2={r.far[0]}
              y2={r.far[1]}
              stroke={`url(#pz-ray-${b.key})`}
              strokeWidth={r.width * 4.5}
              opacity={g * 0.32}
              filter="url(#pz-glow)"
            />
            {/* the line itself */}
            <line
              x1={r.exit[0]}
              y1={r.exit[1]}
              x2={r.far[0]}
              y2={r.far[1]}
              stroke={`url(#pz-ray-${b.key})`}
              strokeWidth={r.width * 1.9}
              opacity={g * 0.55}
              filter="url(#pz-soft)"
            />
            <line
              x1={r.exit[0]}
              y1={r.exit[1]}
              x2={r.far[0]}
              y2={r.far[1]}
              stroke={`url(#pz-core-${b.key})`}
              strokeWidth={r.width}
              opacity={0.55 + g * 0.45}
            />
            {/* hot centre of the beam */}
            <line
              x1={r.exit[0]}
              y1={r.exit[1]}
              x2={r.far[0]}
              y2={r.far[1]}
              stroke={`url(#pz-hot-${b.key})`}
              strokeWidth={Math.max(0.8, r.width * 0.3)}
              opacity={0.5 + g * 0.4}
            />
          </g>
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
      el.style.setProperty("--floor-y", `${project(width, height, [0, FLOOR])[1]}px`);
      el.style.setProperty("--mexit-y", `${project(width, height, [0, FLOOR * 2 - EXIT[1]])[1]}px`);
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
            <filter
              id="pz-glow"
              filterUnits="userSpaceOnUse"
              x="-80"
              y="-120"
              width="1760"
              height="1140"
            >
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter
              id="pz-soft"
              filterUnits="userSpaceOnUse"
              x="-80"
              y="-120"
              width="1760"
              height="1140"
            >
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
            {SPECTRUM.map((b, i) => {
              const r = RAYS[i]!;
              const end = add(r.exit, mul(r.dir, 1150));
              const line = {
                gradientUnits: "userSpaceOnUse" as const,
                x1: r.exit[0],
                y1: r.exit[1],
              };
              return (
                <g key={b.key}>
                  <linearGradient id={`pz-ray-${b.key}`} {...line} x2={end[0]} y2={end[1]}>
                    <stop offset="0" stopColor={b.hex} stopOpacity="1" />
                    <stop offset="0.55" stopColor={b.hex} stopOpacity="0.8" />
                    <stop offset="1" stopColor={b.hex} stopOpacity="0.35" />
                  </linearGradient>
                  {/* the core runs white-hot out of the glass, then takes its colour */}
                  <linearGradient id={`pz-hot-${b.key}`} {...line} x2={end[0]} y2={end[1]}>
                    <stop offset="0" stopColor="#fff" />
                    <stop
                      offset="0.4"
                      stopColor={`color-mix(in srgb, ${b.hex} 45%, #fff)`}
                      stopOpacity="0.8"
                    />
                    <stop
                      offset="1"
                      stopColor={`color-mix(in srgb, ${b.hex} 70%, #fff)`}
                      stopOpacity="0.2"
                    />
                  </linearGradient>
                  <linearGradient id={`pz-core-${b.key}`} {...line} x2={end[0]} y2={end[1]}>
                    <stop offset="0" stopColor="#fff" />
                    <stop offset="0.06" stopColor={`color-mix(in srgb, ${b.hex} 55%, #fff)`} />
                    <stop offset="0.5" stopColor={b.hex} stopOpacity="0.95" />
                    <stop offset="1" stopColor={b.hex} stopOpacity="0.45" />
                  </linearGradient>
                </g>
              );
            })}
            <linearGradient
              id="pz-beam"
              gradientUnits="userSpaceOnUse"
              x1={BEAM_FROM[0]}
              y1={BEAM_FROM[1]}
              x2={ENTRY[0]}
              y2={ENTRY[1]}
            >
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.35" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff" stopOpacity="1" />
            </linearGradient>
            {/* glass: clear in the middle, brighter toward the edges (Fresnel), darker where it is thickest */}
            <linearGradient
              id="pz-front"
              gradientUnits="userSpaceOnUse"
              x1={B[0]}
              y1={A[1]}
              x2={C[0]}
              y2={B[1]}
            >
              <stop offset="0" stopColor="#e6f4ff" stopOpacity="0.2" />
              <stop offset="0.35" stopColor="#b9dcff" stopOpacity="0.05" />
              <stop offset="0.7" stopColor="#9cc8ff" stopOpacity="0.07" />
              <stop offset="1" stopColor="#d4ecff" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient
              id="pz-depth"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1={A[1]}
              x2="0"
              y2={B[1]}
            >
              <stop offset="0" stopColor="#0b1a33" stopOpacity="0" />
              <stop offset="1" stopColor="#06101f" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient
              id="pz-side"
              gradientUnits="userSpaceOnUse"
              x1={A[0]}
              y1={A[1]}
              x2={C2[0]}
              y2={C2[1]}
            >
              <stop offset="0" stopColor="#d8eeff" stopOpacity="0.16" />
              <stop offset="0.5" stopColor="#8fbfff" stopOpacity="0.04" />
              <stop offset="1" stopColor="#c6e4ff" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="pz-streak" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.5" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="pz-flare">
              <stop offset="0" stopColor="#fff" stopOpacity="1" />
              <stop offset="0.22" stopColor="#fff" stopOpacity="0.45" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="pz-caustic">
              <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pz-rainbow" x1="0" y1="0" x2="1" y2="0">
              {SPECTRUM.map((b, i) => (
                <stop key={b.key} offset={i / (SPECTRUM.length - 1)} stopColor={b.hex} />
              ))}
            </linearGradient>
            <linearGradient id="pz-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1b2440" stopOpacity="0.85" />
              <stop offset="1" stopColor="#05070d" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="pz-reflect-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="1" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask
              id="pz-reflect-mask"
              maskUnits="userSpaceOnUse"
              x="-200"
              y={FLOOR}
              width={VW + 400}
              height={VH - FLOOR}
            >
              <rect
                x="-200"
                y={FLOOR}
                width={VW + 400}
                height={VH - FLOOR}
                fill="url(#pz-reflect-fade)"
              />
            </mask>
            <clipPath id="pz-front-clip">
              <polygon points={pts(A, B, C)} />
            </clipPath>
            <clipPath id="pz-side-clip">
              <polygon points={pts(A, C, C2, A2)} />
            </clipPath>
          </defs>
          <rect x="-200" y={FLOOR} width={VW + 400} height={VH - FLOOR} fill="url(#pz-floor)" />
          <rect x="-200" y={FLOOR} width={VW + 400} height="1" fill="#fff" opacity="0.07" />
          {/* the prism stands on the floor: its contact shadow, and the base darker where the glass is thickest */}
          <polygon
            points={pts(B, C, add(C, [150, 26]), add(B, [70, 34]))}
            fill="#000"
            opacity="0.45"
            filter="url(#pz-glow)"
          />
          <polygon points={pts(B, C, C2, B2)} fill="#000" opacity="0.5" filter="url(#pz-soft)" />
        </svg>

        {/* the glossy floor mirrors the light, and the mirror image travels with it: the beam's reflection runs in with the beam, the colours' reflection shoots out with the colours */}
        {/* light landing on the floor beside the prism: focused white under the glass and a faint rainbow, arriving with the colours */}
        <div className="prism3d__layer prism3d__floorglow">
          <svg {...SVG_PROPS} aria-hidden>
            <ellipse
              cx={(B[0] + C[0]) / 2 + 70}
              cy={FLOOR + 14}
              rx="70"
              ry="7"
              fill="url(#pz-caustic)"
              filter="url(#pz-soft)"
            />
            <ellipse
              cx={C[0] + 120}
              cy={FLOOR + 16}
              rx="110"
              ry="7"
              fill="url(#pz-rainbow)"
              opacity="0.4"
              filter="url(#pz-glow)"
            />
          </svg>
        </div>
        <div className="prism3d__layer prism3d__floorclip">
          <div
            className="prism3d__layer prism3d__beamref"
            style={
              {
                "--dx": -BEAM_DIR[0] * BEAM_LEN,
                "--dy": BEAM_DIR[1] * BEAM_LEN,
              } as React.CSSProperties
            }
          >
            <svg {...SVG_PROPS} aria-hidden>
              <g mask="url(#pz-reflect-mask)" opacity="0.32" filter="url(#pz-glow)">
                <g transform={`translate(0 ${FLOOR * 2}) scale(1 -1)`}>
                  <line
                    x1={BEAM_FROM[0]}
                    y1={BEAM_FROM[1]}
                    x2={ENTRY[0]}
                    y2={ENTRY[1]}
                    stroke="#fff"
                    strokeWidth="6"
                    opacity="0.6"
                  />
                </g>
              </g>
            </svg>
          </div>
          <div className="prism3d__layer prism3d__rayref">
            <svg {...SVG_PROPS} aria-hidden>
              <g mask="url(#pz-reflect-mask)" opacity="0.32" filter="url(#pz-glow)">
                <g transform={`translate(0 ${FLOOR * 2}) scale(1 -1)`}>
                  {/* the light inside the glass shows in the floor too, filling the gap between prism and colours */}
                  <polygon
                    points={pts(ENTRY, RAYS[0]!.exit, RAYS[RAYS.length - 1]!.exit)}
                    fill="#fff"
                    opacity="0.5"
                  />
                  {RAYS.map((r, i) => (
                    <line
                      key={`in-${i}`}
                      x1={ENTRY[0]}
                      y1={ENTRY[1]}
                      x2={r.exit[0]}
                      y2={r.exit[1]}
                      stroke={SPECTRUM[i]!.hex}
                      strokeWidth={r.width * 1.2}
                      opacity="0.9"
                    />
                  ))}
                  <circle cx={EXIT[0]} cy={EXIT[1]} r="40" fill="url(#pz-flare)" opacity="0.6" />
                  {RAYS.map((r, i) => (
                    <line
                      key={i}
                      x1={r.exit[0]}
                      y1={r.exit[1]}
                      x2={r.far[0]}
                      y2={r.far[1]}
                      stroke={SPECTRUM[i]!.hex}
                      strokeWidth={r.width * 1.4}
                      opacity={glowFor(SPECTRUM[i]!)}
                    />
                  ))}
                </g>
              </g>
            </svg>
          </div>
        </div>

        {/* the incoming beam: one straight line of white light */}
        <div
          className="prism3d__layer prism3d__beam"
          style={
            {
              "--dx": -BEAM_DIR[0] * BEAM_LEN,
              "--dy": -BEAM_DIR[1] * BEAM_LEN,
            } as React.CSSProperties
          }
        >
          <svg {...SVG_PROPS} aria-hidden>
            <line
              x1={BEAM_FROM[0]}
              y1={BEAM_FROM[1]}
              x2={ENTRY[0]}
              y2={ENTRY[1]}
              stroke="url(#pz-beam)"
              strokeWidth="36"
              opacity="0.2"
              filter="url(#pz-glow)"
            />
            <line
              x1={BEAM_FROM[0]}
              y1={BEAM_FROM[1]}
              x2={ENTRY[0]}
              y2={ENTRY[1]}
              stroke="url(#pz-beam)"
              strokeWidth="16"
              opacity="0.5"
              filter="url(#pz-soft)"
            />
            <line
              x1={BEAM_FROM[0]}
              y1={BEAM_FROM[1]}
              x2={ENTRY[0]}
              y2={ENTRY[1]}
              stroke="url(#pz-beam)"
              strokeWidth="8.5"
            />
            <line
              x1={BEAM_FROM[0]}
              y1={BEAM_FROM[1]}
              x2={ENTRY[0]}
              y2={ENTRY[1]}
              stroke="#fff"
              strokeWidth="3"
              opacity="0.9"
            />
          </svg>
        </div>
        {/* the far side of the glass sits behind the colours, which leave through its front edge */}
        <svg {...SVG_PROPS} aria-hidden>
          {/* edges at the back, seen through the glass */}
          <polyline
            points={pts(B, B2, A2)}
            fill="none"
            stroke="#cfe6ff"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <line
            x1={B2[0]}
            y1={B2[1]}
            x2={C2[0]}
            y2={C2[1]}
            stroke="#cfe6ff"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <polygon points={pts(A, C, C2, A2)} fill="url(#pz-side)" />
          <g clipPath="url(#pz-side-clip)">
            <polygon
              points={pts(
                lerp(A, A2, 0.42),
                lerp(A, A2, 0.62),
                lerp(C, C2, 0.62),
                lerp(C, C2, 0.42),
              )}
              fill="url(#pz-streak)"
              opacity="0.22"
            />
          </g>
          <polyline
            points={pts(A, A2, C2, C)}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </>
    ),
    [],
  );

  const front = useMemo(
    () => (
      <>
        {/* light inside the glass: the colours already parting on their way across */}
        <div className="prism3d__layer prism3d__inner">
          {/* revealed by a sliding window, so the light visibly travels across the glass at the beam's own pace */}
          <div className="prism3d__sweep">
            <div className="prism3d__sweepin">
              <svg {...SVG_PROPS} aria-hidden>
                <g clipPath="url(#pz-front-clip)">
                  <polygon
                    points={pts(ENTRY, RAYS[0]!.exit, RAYS[RAYS.length - 1]!.exit)}
                    fill="#fff"
                    opacity="0.14"
                    filter="url(#pz-soft)"
                  />
                  <ellipse
                    cx={(ENTRY[0] + EXIT[0]) / 2}
                    cy={(ENTRY[1] + EXIT[1]) / 2}
                    rx={Math.hypot(EXIT[0] - ENTRY[0], EXIT[1] - ENTRY[1]) / 2}
                    ry="16"
                    transform={`rotate(${(Math.atan2(EXIT[1] - ENTRY[1], EXIT[0] - ENTRY[0]) * 180) / Math.PI} ${(ENTRY[0] + EXIT[0]) / 2} ${(ENTRY[1] + EXIT[1]) / 2})`}
                    fill="#dff1ff"
                    opacity="0.1"
                    filter="url(#pz-glow)"
                  />
                  {/* a faint internal reflection off the far face, down to the base */}
                  <line
                    x1={EXIT[0]}
                    y1={EXIT[1]}
                    x2={lerp(B, C, 0.7)[0]}
                    y2={B[1]}
                    stroke="#fff"
                    strokeWidth="2"
                    opacity="0.08"
                  />
                  {RAYS.map((r, i) => (
                    <g key={i}>
                      <line
                        x1={ENTRY[0]}
                        y1={ENTRY[1]}
                        x2={r.exit[0]}
                        y2={r.exit[1]}
                        stroke={SPECTRUM[i]!.hex}
                        strokeWidth={r.width * 1.6}
                        opacity="0.35"
                        filter="url(#pz-soft)"
                      />
                      <line
                        x1={ENTRY[0]}
                        y1={ENTRY[1]}
                        x2={r.exit[0]}
                        y2={r.exit[1]}
                        stroke={SPECTRUM[i]!.hex}
                        strokeWidth={r.width * 0.6}
                        opacity="0.8"
                      />
                    </g>
                  ))}
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* the prism, in glass: static */}
        <svg {...SVG_PROPS} aria-hidden>
          <polygon points={pts(A, B, C)} fill="url(#pz-front)" />
          <polygon points={pts(A, B, C)} fill="url(#pz-depth)" />
          {/* bevel: a thin bright band just inside each front edge */}
          <polygon
            points={pts(
              lerp(A, lerp(B, C, 0.5), 0.035),
              lerp(B, lerp(A, C, 0.5), 0.03),
              lerp(C, lerp(A, B, 0.5), 0.03),
            )}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.12"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* specular streaks: a soft vertical reflection on each face */}
          <g clipPath="url(#pz-front-clip)">
            <polygon
              points={pts(
                [A[0] - 52, A[1]],
                [A[0] - 26, A[1]],
                [B[0] + 84, B[1]],
                [B[0] + 40, B[1]],
              )}
              fill="url(#pz-streak)"
              opacity="0.35"
            />
            <polygon
              points={pts(
                [A[0] + 22, A[1]],
                [A[0] + 30, A[1]],
                [C[0] - 70, C[1]],
                [C[0] - 86, C[1]],
              )}
              fill="url(#pz-streak)"
              opacity="0.18"
            />
          </g>
          {/* rims: crisp edges with a hint of colour fringing, as thick glass gives */}
          <polygon
            points={pts(A, B, C)}
            fill="none"
            stroke="#7fe3ff"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeLinejoin="round"
            transform="translate(-1 0)"
          />
          <polygon
            points={pts(A, B, C)}
            fill="none"
            stroke="#ffb08a"
            strokeOpacity="0.3"
            strokeWidth="1.2"
            strokeLinejoin="round"
            transform="translate(1 0)"
          />
          <polygon
            points={pts(A, B, C)}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.85"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* light catching the top ridge and the near base edge */}
          <line
            x1={A[0]}
            y1={A[1]}
            x2={A2[0]}
            y2={A2[1]}
            stroke="#fff"
            strokeWidth="3"
            opacity="0.55"
            filter="url(#pz-soft)"
          />
          <line
            x1={B[0]}
            y1={B[1]}
            x2={C[0]}
            y2={C[1]}
            stroke="#cfe8ff"
            strokeWidth="2.5"
            opacity="0.35"
            filter="url(#pz-soft)"
          />
          <circle cx={A[0]} cy={A[1]} r="10" fill="url(#pz-flare)" opacity="0.6" />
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
      aria-label="Sample Spectrum Scan: white light through a prism, split into seven colours from Product to Sales, then Untapped revenue"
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
              dy={-(RAYS[i]!.width / 2 + 9)}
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
