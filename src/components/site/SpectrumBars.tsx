import { useState } from "react";

/**
 * Spectrum Scan visual: light through a prism, read like a sound meter.
 * One column of light per lever, in spectrum order (blue to red, the same
 * light as the hero image). Column height is the real count as a share.
 * In tune ≥ 60%, Off-beat 20–59%, Silent < 20%.
 */

export type Band = {
  label: string;
  /** What was counted, in plain words, e.g. "answers name the brand" */
  measure: string;
  hits: number;
  total: number;
  /** Plain-words line under the label, e.g. "same story everywhere" */
  sub?: string;
  /** The light or sound word for this band, e.g. "Colour", "Tempo" */
  wave?: string;
  /** Untapped band: draw the unplayed range as an outline above the lit part. */
  hidden?: boolean;
};

export function bandStatusFor(b: Band) {
  if (b.hidden) return `${b.total - b.hits} untapped`;
  return bandStatus(b.hits, b.total);
}

export function bandStatus(hits: number, total: number) {
  const share = total === 0 ? 0 : hits / total;
  if (share >= 0.6) return "In tune";
  if (share >= 0.2) return "Off-beat";
  return "Silent";
}

function share(b: Band) {
  return b.total === 0 ? 0 : b.hits / b.total;
}

/** A smooth line through the top of each column: the "sound" over the light. */
function wavePath(bands: readonly Band[]) {
  const n = bands.length;
  const pts: [number, number][] = bands.map((b, i) => [
    ((i + 0.5) / n) * 100,
    100 - Math.max(share(b), 0.015) * 100,
  ]);
  if (pts.length === 0) return "";
  const first = pts[0]!;
  const last = pts[pts.length - 1]!;
  let d = `M 0 ${first[1]} L ${first[0]} ${first[1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!;
    const [x1, y1] = pts[i]!;
    const mx = (x0 + x1) / 2;
    d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`;
  }
  d += ` L 100 ${last[1]}`;
  return d;
}

export function SpectrumBars({
  bands,
  caption,
  legend,
}: {
  bands: readonly Band[];
  caption?: string;
  /** Show the plain-words key under the bars. */
  legend?: boolean;
}) {
  const [active, setActive] = useState(0);
  const current = bands[active] ?? bands[0];
  if (!current) return null;

  return (
    <figure className="spx">
      <div className="spx__stage">
        <div className="spx__grid" aria-hidden />
        <div className="spx__columns" style={{ gridTemplateColumns: `repeat(${bands.length}, minmax(0, 1fr))` }}>
          {bands.map((band, i) => {
            const s = share(band);
            const status = bandStatusFor(band);
            return (
              <button
                key={band.label}
                type="button"
                className="spx__band"
                data-status={band.hidden ? "Hidden" : status}
                aria-pressed={active === i}
                aria-label={`${band.label}: ${band.hits} of ${band.total} ${band.measure}. ${status}.`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                style={
                  {
                    "--x": `${(i / Math.max(bands.length - 1, 1)) * 100}%`,
                    "--h": `${Math.max(s, 0.015) * 100}%`,
                    "--d": `${i * 110}ms`,
                  } as React.CSSProperties
                }
              >
                {band.hidden && <span className="spx__ghost" aria-hidden />}
                <span className="spx__glow" aria-hidden />
                <span className="spx__light" aria-hidden />
              </button>
            );
          })}
        </div>
        <svg
          className="spx__wave"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d={wavePath(bands)} />
        </svg>
        <div className="spx__floor" aria-hidden />
      </div>

      <div className="spx__labels" aria-hidden style={{ gridTemplateColumns: `repeat(${bands.length}, minmax(0, 1fr))` }}>
        {bands.map((band, i) => (
          <span key={band.label} data-active={active === i}>
            {band.label}
            {band.sub && <small>{band.sub}</small>}
          </span>
        ))}
      </div>

      {legend && (
        <ul className="spx__legend">
          <li><span className="spx__key spx__key--tall" aria-hidden /> Tall: in tune</li>
          <li><span className="spx__key spx__key--short" aria-hidden /> Short: off-beat, holding you back</li>
          <li><span className="spx__key spx__key--ghost" aria-hidden /> Dashed: money you're not making yet</li>
        </ul>
      )}

      <div className="spx__readout" aria-live="polite">
        <p className="spx__reading">
          <span className="spx__count">
            {current.hits}
            <span className="spx__of"> of {current.total}</span>
          </span>
          <span className="spx__measure">{current.measure}</span>
        </p>
        <p
          className="spx__status"
          data-status={current.hidden ? "Hidden" : bandStatus(current.hits, current.total)}
        >
          {current.hidden
            ? `${current.total - current.hits} revenue routes not used yet`
            : `${current.label}: ${bandStatus(current.hits, current.total).toLowerCase()}`}
        </p>
      </div>

      {caption && <figcaption className="spx__caption">{caption}</figcaption>}
    </figure>
  );
}
