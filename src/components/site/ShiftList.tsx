import { useCallback, useEffect, useRef, useState } from "react";
import { OT } from "@/lib/offtempo-palette";

const DUR = "0.38s";
const WEIGHT_DUR = "0.62s";
const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const WEIGHT_EASE = "cubic-bezier(0.33, 1, 0.68, 1)";

const ORANGE = OT.orange;

const SHIFTS = [
  "Scattered activity becomes focused action.",
  "Leads falling through gaps become a working pipeline.",
  "Disconnected tools become systems that work together.",
  "“We should probably fix this” becomes a clear next move.",
] as const;

function ShiftRow({
  line,
  index,
  align,
  isActive,
  isDimmed,
  onSelect,
  onEnter,
}: {
  line: string;
  index: number;
  align: "left" | "right";
  isActive: boolean;
  isDimmed: boolean;
  onSelect: () => void;
  onEnter: () => void;
}) {
  const label = String(index + 1).padStart(2, "0");

  return (
    <li
      className={`shift-row shift-row--${align}${isActive ? " shift-row--active" : ""}${isDimmed ? " shift-row--dimmed" : ""}`}
      onMouseEnter={onEnter}
    >
      <button
        type="button"
        className="shift-row__trigger"
        aria-current={isActive ? "true" : undefined}
        onClick={onSelect}
      >
        <span className="shift-row__index" aria-hidden>
          {label}
        </span>
        <span className="shift-row__line">{line}</span>
      </button>
    </li>
  );
}

export function ShiftList() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const move = useCallback((delta: number) => {
    setActive((prev) => {
      const next = prev + delta;
      if (next < 0) return SHIFTS.length - 1;
      if (next >= SHIFTS.length) return 0;
      return next;
    });
  }, []);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        move(1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        move(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        setActive(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setActive(SHIFTS.length - 1);
      }
    };

    node.addEventListener("keydown", onKeyDown);
    return () => node.removeEventListener("keydown", onKeyDown);
  }, [move]);

  return (
    <>
      <div
        ref={listRef}
        className="shift-stage mx-auto mt-14 w-full max-w-6xl sm:mt-20"
        tabIndex={0}
        role="region"
        aria-label="The four shifts"
      >
        <ul className="shift-list" role="list">
          {SHIFTS.map((line, i) => (
            <ShiftRow
              key={line}
              line={line}
              index={i}
              align={i % 2 === 0 ? "left" : "right"}
              isActive={active === i}
              isDimmed={active !== i}
              onSelect={() => setActive(i)}
              onEnter={() => setActive(i)}
            />
          ))}
        </ul>
      </div>

      <style>{`
        .shift-stage {
          outline: none;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
        .shift-stage:focus-visible {
          box-shadow: 0 0 0 2px ${ORANGE};
          border-radius: 0.25rem;
        }

        .shift-list {
          list-style: none;
          margin: 0;
          padding: 0;
          border-top: 1px solid rgba(10, 10, 10, 0.1);
          min-width: min(100%, 52rem);
        }

        .shift-row {
          transition: opacity ${DUR} ${EASE};
        }
        .shift-row--dimmed {
          opacity: 0.32;
        }
        .shift-row--dimmed:hover {
          opacity: 0.72;
        }

        .shift-row__trigger {
          display: flex;
          align-items: baseline;
          gap: 1rem 1.5rem;
          width: 100%;
          margin: 0;
          padding: clamp(1.35rem, 3vw, 2.25rem) 0;
          border: 0;
          border-bottom: 1px solid rgba(10, 10, 10, 0.1);
          background: transparent;
          text-align: left;
          cursor: pointer;
          transition: opacity ${DUR} ${EASE};
        }

        .shift-row--left .shift-row__trigger {
          justify-content: flex-start;
        }
        .shift-row--right .shift-row__trigger {
          flex-direction: row-reverse;
          justify-content: flex-start;
          text-align: right;
        }

        .shift-row__index {
          flex: 0 0 auto;
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          line-height: 0.9;
          letter-spacing: -0.04em;
          color: rgba(255, 106, 0, 0.22);
          transition: color ${WEIGHT_DUR} ${WEIGHT_EASE};
        }
        .shift-row--active .shift-row__index {
          color: ${ORANGE};
        }

        .shift-row__line {
          flex: 0 1 auto;
          min-width: 0;
          margin: 0;
          font-size: clamp(1.2rem, 2.4vw, 2.1rem);
          font-weight: 500;
          line-height: 1;
          letter-spacing: -0.035em;
          color: var(--ot-ink);
          white-space: nowrap;
          transition:
            font-weight ${WEIGHT_DUR} ${WEIGHT_EASE},
            letter-spacing ${WEIGHT_DUR} ${WEIGHT_EASE},
            color ${DUR} ${EASE};
        }
        .shift-row--active .shift-row__line {
          font-weight: 700;
          letter-spacing: -0.042em;
        }
      `}</style>
    </>
  );
}
