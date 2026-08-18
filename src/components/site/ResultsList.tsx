import { useState } from "react";
import { ArrowRight } from "lucide-react";

export type ResultItem = {
  title: string;
  tagline: string;
};

const DUR = "0.38s";
const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const ELECTRIC_BLUE = "#0066FF";

function ResultRow({
  item,
  index,
  isActive,
  isDimmed,
  onEnter,
  onLeave,
}: {
  item: ResultItem;
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      className={`results-row${isActive ? " results-row--active" : ""}${isDimmed ? " results-row--dimmed" : ""}`}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={onEnter}
      tabIndex={0}
      role="listitem"
    >
      <div className="results-row__card-wrap">
        <div
          aria-hidden
          className="results-row__pill"
          style={{
            opacity: isActive ? 1 : 0,
            transition: `opacity ${DUR} ${EASE}`,
          }}
        />

        <div className="results-row__inner">
          <div className="results-row__title-wrap">
            <h3 aria-hidden={isActive} className="results-row__title results-row__title--idle">
              {item.title}
            </h3>
            <h3 aria-hidden={!isActive} className="results-row__title results-row__title--active">
              {item.title}
            </h3>
          </div>

          <p className="results-row__tagline">{item.tagline}</p>

          <div className="results-row__meta">
            <span className="results-row__index">{String(index + 1).padStart(2, "0")}</span>
            <span className="results-row__arrow" aria-hidden>
              <ArrowRight size={20} strokeWidth={2.5} />
            </span>
          </div>
        </div>
      </div>

      <div className="results-row__divider" />
    </div>
  );
}

export function ResultsList({ items }: { items: readonly ResultItem[] }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className="results-list"
      role="list"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {items.map((item, i) => (
        <ResultRow
          key={item.title}
          item={item}
          index={i}
          isActive={hoveredIndex === i}
          isDimmed={hoveredIndex !== null && hoveredIndex !== i}
          onEnter={() => setHoveredIndex(i)}
          onLeave={() => setHoveredIndex((cur) => (cur === i ? null : cur))}
        />
      ))}

      <style>{`
        .results-list {
          border-top: 1px solid rgba(0, 0, 0, 0.12);
        }
        .results-row {
          position: relative;
          cursor: default;
          opacity: 1;
          transition: opacity 0.3s ${EASE};
        }
        .results-row--dimmed {
          opacity: 0.35;
        }
        .results-row--active {
          opacity: 1;
        }
        .results-row__card-wrap {
          position: relative;
          padding: 1.5rem 0;
        }
        .results-row__pill {
          position: absolute;
          inset: 0 -1.25rem;
          border-radius: 9999px;
          background: ${ELECTRIC_BLUE};
          box-shadow: 0 10px 32px -10px rgba(0, 102, 255, 0.65);
          pointer-events: none;
        }
        .results-row__inner {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr) auto;
          align-items: center;
          gap: 2rem;
          padding: 0 1.25rem;
        }
        .results-row__title-wrap {
          position: relative;
          min-width: 0;
        }
        .results-row__title {
          font-size: clamp(1.35rem, 2.8vw, 2rem);
          line-height: 1.15;
          margin: 0;
          transition: opacity ${DUR} ${EASE};
        }
        .results-row__title--idle {
          font-family: Inter, ui-sans-serif, system-ui, sans-serif;
          font-weight: 600;
          color: #0a0a0a;
          letter-spacing: -0.03em;
        }
        .results-row--active .results-row__title--idle {
          opacity: 0;
        }
        .results-row:not(.results-row--active) .results-row__title--idle {
          opacity: 1;
        }
        .results-row__title--active {
          position: absolute;
          inset: 0;
          font-family: "Playfair Display", Georgia, "Times New Roman", serif;
          font-weight: 600;
          color: #ffffff;
          letter-spacing: -0.02em;
          opacity: 0;
        }
        .results-row--active .results-row__title--active {
          opacity: 1;
        }
        .results-row__tagline {
          font-size: 0.95rem;
          line-height: 1.45;
          margin: 0;
          color: rgba(10, 10, 10, 0.55);
          transition: color ${DUR} ${EASE};
        }
        .results-row--active .results-row__tagline {
          color: rgba(255, 255, 255, 0.82);
        }
        .results-row__meta {
          position: relative;
          width: 2.5rem;
          height: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-shrink: 0;
        }
        .results-row__index {
          font-size: 0.8125rem;
          font-variant-numeric: tabular-nums;
          color: rgba(10, 10, 10, 0.4);
          transition: opacity ${DUR} ${EASE};
        }
        .results-row--active .results-row__index {
          opacity: 0;
        }
        .results-row__arrow {
          position: absolute;
          right: 0;
          color: #ffffff;
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity ${DUR} ${EASE}, transform ${DUR} ${EASE};
        }
        .results-row--active .results-row__arrow {
          opacity: 1;
          transform: translateX(0);
        }
        .results-row__divider {
          height: 1px;
          background: rgba(0, 0, 0, 0.12);
          transition: opacity ${DUR} ${EASE};
        }
        .results-row--active .results-row__divider {
          opacity: 0;
        }
        @media (max-width: 640px) {
          .results-row__card-wrap {
            padding: 1.1rem 0;
          }
          .results-row__pill {
            inset: 0 -0.5rem;
            border-radius: 1rem;
          }
          .results-row__inner {
            grid-template-columns: 1fr auto;
            gap: 0.5rem 0.75rem;
            padding: 0 0.65rem;
          }
          .results-row__tagline {
            grid-column: 1 / -1;
            grid-row: 2;
            font-size: 0.875rem;
          }
          .results-row__title {
            font-size: clamp(1.15rem, 5vw, 1.45rem);
          }
          /* Avoid dual-font ghosting when titles wrap differently on narrow screens */
          .results-row__title--active {
            font-family: Inter, ui-sans-serif, system-ui, sans-serif;
            letter-spacing: -0.03em;
          }
        }
        @media (hover: none) {
          .results-row {
            -webkit-tap-highlight-color: transparent;
          }
        }
      `}</style>
    </div>
  );
}
