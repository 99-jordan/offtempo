import { useEffect, useRef, useState } from "react";

const RING_OFFSET = 5;
const STROKE = 2;

type Geom = {
  w: number;
  h: number;
  r: number;
};

type Props = {
  ringId: string;
};

/**
 * A single arc that travels along a rounded-rect path — not a spinning gradient.
 * Geometry is measured from the card so corners match exactly.
 */
export function CardTraceRing({ ringId }: Props) {
  const ringRef = useRef<HTMLDivElement>(null);
  const [geom, setGeom] = useState<Geom | null>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const measure = () => {
      const frame = ring.parentElement;
      const card = frame?.querySelector<HTMLElement>(".tf-card");
      if (!frame || !card || ring.clientWidth < 1) return;

      const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 20;
      setGeom({
        w: ring.clientWidth,
        h: ring.clientHeight,
        r: Math.min(radius + RING_OFFSET, ring.clientWidth / 2 - STROKE, ring.clientHeight / 2 - STROKE),
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ring);
    if (ring.parentElement) ro.observe(ring.parentElement);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const inset = STROKE / 2;
  const rectW = geom ? geom.w - STROKE : 0;
  const rectH = geom ? geom.h - STROKE : 0;

  return (
    <div ref={ringRef} className="tf-slide__ring" aria-hidden>
      {geom ? (
        <svg
          className="tf-slide__ring-svg"
          width="100%"
          height="100%"
          viewBox={`0 0 ${geom.w} ${geom.h}`}
          fill="none"
          overflow="visible"
        >
          <defs>
            <linearGradient
              id={`ring-grad-${ringId}`}
              gradientUnits="userSpaceOnUse"
              x1={inset}
              y1={inset}
              x2={inset + rectW}
              y2={inset + rectH}
            >
              <stop offset="0%" stopColor="var(--ot-electric)" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#E23608" stopOpacity="0.75" />
            </linearGradient>
            <filter
              id={`ring-glow-${ringId}`}
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect
            x={inset}
            y={inset}
            width={rectW}
            height={rectH}
            rx={geom.r}
            ry={geom.r}
            stroke={`url(#ring-grad-${ringId})`}
            strokeWidth={STROKE}
            strokeLinecap="round"
            pathLength={100}
            filter={`url(#ring-glow-${ringId})`}
            className="tf-slide__ring-path"
          />
        </svg>
      ) : null}
    </div>
  );
}
