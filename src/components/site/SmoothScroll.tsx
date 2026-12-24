import Lenis from "lenis";
import { useRouter } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { publishScrollBrandProgress } from "@/lib/scroll-progress";

type Props = {
  children: ReactNode;
};

/**
 * Weighted inertial scroll — heavier wheel feel with a little drift after the gesture stops.
 */
export function SmoothScroll({ children }: Props) {
  const router = useRouter();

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
      // Fingers get the phone's own scrolling. Driving touch from here made every page lag.
      syncTouch: false,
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

    // A glide left over from the last page would carry the new one down with it, so
    // drop it whenever the page changes and let the router set the scroll position.
    const settle = ({ pathChanged }: { pathChanged: boolean }) => {
      if (!pathChanged) return;
      lenis.stop();
      lenis.start();
    };
    const offLeave = router.subscribe("onBeforeLoad", settle);
    const offArrive = router.subscribe("onRendered", settle);

    return () => {
      offLeave();
      offArrive();
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [router]);

  return children;
}