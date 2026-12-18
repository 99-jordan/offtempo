import { useState } from "react";
import { SPECTRUM, statusOf, strength, type SpectrumBand } from "@/data/spectrum";

/**
 * The Spectrum Scan hero: the business enters as a beam of white light,
 * the prism splits it into seven colours, and each colour shines as brightly
 * as that part of the business comes through. Tap a colour to read it.
 */

const W = 1000;
const H = 600;
// Prism: apex and base corners
const APEX = [430, 96] as const;
const BL = [292, 478] as const;
const BR = [568, 478] as const;
const BEAM_Y = 300;

/** x on the left face of the prism at height y */
function leftX(y: number) {
  return BL[0] + ((BL[1] - y) / (BL[1] - APEX[1])) * (APEX[0] - BL[0]);
}
/** x on the right face of the prism at height y */
function rightX(y: number) {
  return APEX[0] + ((y - APEX[1]) / (BR[1] - APEX[1])) * (BR[0] - APEX[0]);
}

const ENTRY = [leftX(BEAM_Y), BEAM_Y] as const;
const EXIT_TOP = 262;
const EXIT_STEP = 9;
const FAN_TOP = 118;
const FAN_STEP = 64;

function bandPath(i: number) {
  const y0 = EXIT_TOP + i * EXIT_STEP;
  const y1 = y0 + EXIT_STEP;
  const Y0 = FAN_TOP + i * FAN_STEP;
  const Y1 = Y0 + FAN_STEP;
  return `M ${rightX(y0)} ${y0} L ${W} ${Y0} L ${W} ${Y1} L ${rightX(y1)} ${y1} Z`;
}

function insidePath() {
  const y0 = EXIT_TOP;
  const y1 = EXIT_TOP + SPECTRUM.length * EXIT_STEP;
  return `M ${ENTRY[0]} ${ENTRY[1] - 1.5} L ${rightX(y0)} ${y0} L ${rightX(y1)} ${y1} L ${ENTRY[0]} ${ENTRY[1] + 1.5} Z`;
}

function opacityFor(b: SpectrumBand) {
  if (b.potential) return 0.9;
  return 0.14 + strength(b) * 0.86;
}

export function Prism({ caption }: { caption?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const shown = active ?? SPECTRUM.length - 1;
  const current = SPECTRUM[shown]!;
  const status = statusOf(current);

  return (
    <figure className="prism">
      <div className="prism__stage">
        <svg viewBox={`0 0 ${W} ${H}`} className="prism__svg" role="group" aria-label="Sample Spectrum Scan: seven colours from Inside to Untapped revenue">
          <defs>
            <filter id="prism-glow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <linearGradient id="prism-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.04" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="prism-floor" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.18" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* floor */}
          <rect x="0" y={BR[1]} width={W} height="1.2" fill="url(#prism-floor)" />

          {/* white beam: your business, as it is */}
          <g className="prism__beam">
            <rect x="0" y={BEAM_Y - 9} width={ENTRY[0]} height="18" fill="#fff" opacity="0.18" filter="url(#prism-glow)" />
            <rect x="0" y={BEAM_Y - 2} width={ENTRY[0]} height="4" fill="#fff" rx="2" />
            <circle cx={ENTRY[0]} cy={ENTRY[1]} r="10" fill="#fff" opacity="0.55" filter="url(#prism-glow)" />
          </g>

          {/* the spectrum */}
          <g className="prism__fan">
            <g filter="url(#prism-glow)" opacity="0.55">
              {SPECTRUM.map((b, i) => (
                <path key={b.key} d={bandPath(i)} fill={b.hex} opacity={opacityFor(b) * (active === null || active === i ? 1 : 0.35)} />
              ))}
            </g>
            {SPECTRUM.map((b, i) => {
              const dim = active !== null && active !== i;
              return (
                <path
                  key={b.key}
                  d={bandPath(i)}
                  fill={b.hex}
                  className="prism__band"
                  data-potential={b.potential ? "" : undefined}
                  opacity={opacityFor(b) * (dim ? 0.4 : 1)}
                  tabIndex={0}
                  role="button"
                  aria-label={`${b.colour}, ${b.name}: ${b.hits} of ${b.total} ${b.measure}. ${statusOf(b)}.`}
                  aria-pressed={active === i}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive(i);
                    }
                  }}
                />
              );
            })}
            {/* potential: violet gets a dashed edge, the room still to fill */}
            <path d={bandPath(SPECTRUM.length - 1)} fill="none" stroke="#fff" strokeOpacity="0.55" strokeDasharray="5 6" strokeWidth="1.2" pointerEvents="none" />
            {SPECTRUM.map((b, i) => (
              <text
                key={b.key}
                x={W - 18}
                y={FAN_TOP + i * FAN_STEP + FAN_STEP / 2 + 5}
                textAnchor="end"
                className="prism__label"
                data-active={active === i}
              >
                {b.name}
              </text>
            ))}
          </g>

          {/* faint light inside the glass */}
          <path d={insidePath()} fill="#fff" opacity="0.35" className="prism__inside" />

          {/* the prism */}
          <path
            d={`M ${APEX[0]} ${APEX[1]} L ${BR[0]} ${BR[1]} L ${BL[0]} ${BL[1]} Z`}
            fill="url(#prism-glass)"
            stroke="#fff"
            strokeOpacity="0.7"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d={`M ${APEX[0] + 2} ${APEX[1] + 22} L ${BL[0] + 16} ${BL[1] - 8}`}
            stroke="#fff"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="prism__chips" role="group" aria-label="Choose a colour">
        {SPECTRUM.map((b, i) => (
          <button
            key={b.key}
            type="button"
            aria-pressed={shown === i}
            onClick={() => setActive(i)}
            className="prism__chip"
            style={{ "--c": b.hex } as React.CSSProperties}
          >
            <span aria-hidden />
            {b.colour}
          </button>
        ))}
      </div>

      <div className="prism__readout" aria-live="polite">
        <div>
          <p className="prism__name" style={{ color: current.hex }}>
            {current.colour}: {current.name}
          </p>
          <p className="prism__reading">
            <span className="prism__count">
              {current.hits}
              {!current.potential && <span className="prism__of"> of {current.total}</span>}
            </span>{" "}
            {current.measure}
          </p>
        </div>
        <p className="prism__status" data-status={status}>
          {status === "Untapped" ? "Highest potential" : status}
        </p>
      </div>

      {caption && <figcaption className="prism__caption">{caption}</figcaption>}
    </figure>
  );
}
