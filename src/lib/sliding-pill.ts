import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

/** Strong ease-out: leaves at once, settles without passing its target. */
export const SLIDE_EASE = "260ms cubic-bezier(0.23, 1, 0.32, 1)";

type Pill = { top: number; right: number; bottom: number; left: number; visible: boolean };

/**
 * Shared sliding highlight: follows hover, resets to the rest index on leave.
 * `switchStyle` goes on a full-size copy of the items in their lit colours; the
 * clip window slides over it, so a label changes colour exactly at the pill's
 * edge and nothing in the layout moves.
 */
export function useSlidingPill(targetIndex: number | null) {
  const holderRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [pill, setPill] = useState<Pill>({ top: 0, right: 0, bottom: 0, left: 0, visible: false });
  const [canAnimate, setCanAnimate] = useState(false);

  useLayoutEffect(() => {
    const holder = holderRef.current;
    if (targetIndex == null || !holder) {
      setPill((prev) => ({ ...prev, visible: false }));
      return;
    }
    const el = itemRefs.current[targetIndex];
    if (!el) return;
    const hb = holder.getBoundingClientRect();
    const eb = el.getBoundingClientRect();
    setPill({
      top: eb.top - hb.top,
      right: hb.right - eb.right,
      bottom: hb.bottom - eb.bottom,
      left: eb.left - hb.left,
      visible: true,
    });
  }, [targetIndex]);

  useEffect(() => {
    if (!pill.visible) {
      setCanAnimate(false);
      return;
    }
    const id = requestAnimationFrame(() => setCanAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [pill.visible]);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;
    const measure = () => {
      if (targetIndex == null) return;
      const el = itemRefs.current[targetIndex];
      if (!el) return;
      const hb = holder.getBoundingClientRect();
      const eb = el.getBoundingClientRect();
      setPill({
      top: eb.top - hb.top,
      right: hb.right - eb.right,
      bottom: hb.bottom - eb.bottom,
      left: eb.left - hb.left,
      visible: true,
    });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(holder);
    return () => ro.disconnect();
  }, [targetIndex]);

  const switchStyle: CSSProperties = {
    clipPath: `inset(${pill.top}px ${pill.right}px ${pill.bottom}px ${pill.left}px round 999px)`,
    opacity: pill.visible ? 1 : 0,
    transition: canAnimate
      ? `clip-path ${SLIDE_EASE}, opacity 160ms ease-out`
      : "opacity 160ms ease-out",
  };

  return { holderRef, itemRefs, switchStyle };
}
