import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

export const SLIDE_BOUNCE = "cubic-bezier(0.22, 1.45, 0.36, 1)";

type Pill = { x: number; w: number; y: number; h: number; visible: boolean };

/** Shared sliding highlight — follows hover, resets to the rest index on leave. */
export function useSlidingPill(targetIndex: number | null) {
  const holderRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [pill, setPill] = useState<Pill>({ x: 0, w: 0, y: 0, h: 0, visible: false });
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
    setPill({ x: eb.left - hb.left, w: eb.width, y: eb.top - hb.top, h: eb.height, visible: true });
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
      setPill({ x: eb.left - hb.left, w: eb.width, y: eb.top - hb.top, h: eb.height, visible: true });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(holder);
    return () => ro.disconnect();
  }, [targetIndex]);

  const switchStyle: CSSProperties = {
    transform: `translateX(${pill.x}px)`,
    width: pill.w,
    opacity: pill.visible ? 1 : 0,
    transition: canAnimate
      ? `transform 0.5s ${SLIDE_BOUNCE}, width 0.5s ${SLIDE_BOUNCE}`
      : "none",
  };

  return { holderRef, itemRefs, pill, switchStyle };
}

type VPill = { y: number; h: number; visible: boolean };

/** Vertical sliding highlight for the nav rail. */
export function useSlidingPillVertical(targetIndex: number | null) {
  const holderRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [pill, setPill] = useState<VPill>({ y: 0, h: 0, visible: false });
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
    setPill({ y: eb.top - hb.top, h: eb.height, visible: true });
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
      setPill({ y: eb.top - hb.top, h: eb.height, visible: true });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(holder);
    return () => ro.disconnect();
  }, [targetIndex]);

  const switchStyle: CSSProperties = {
    transform: `translateY(${pill.y}px)`,
    height: pill.h,
    opacity: pill.visible ? 1 : 0,
    transition: canAnimate
      ? `transform 0.5s ${SLIDE_BOUNCE}, height 0.5s ${SLIDE_BOUNCE}`
      : "none",
  };

  return { holderRef, itemRefs, pill, switchStyle };
}
