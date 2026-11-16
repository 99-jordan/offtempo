import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { publishScrollBrandProgress } from "@/lib/scroll-progress";

type Props = {
  children: ReactNode;
};

/**
 * Weighted inertial scroll — heavier wheel feel with a little drift after the gesture stops.
 */
export function SmoothScroll({ children }: Props) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const onScroll = () => publishScrollBrandProgress(window.scrollY);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({
      lerp: 0.072,
      duration: 1.35,
      smoothWheel: true,
      wheelMultiplier: 0.82,
      touchMultiplier: 1.05,
      syncTouch: true,
    });

    lenis.on("scroll", ({ scroll }: { scroll: number }) => {
      publishScrollBrandProgress(scroll);
    });

    publishScrollBrandProgress(window.scrollY);

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return children;
}