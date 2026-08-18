import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  id?: string;
  className?: string;
  /** Three strong colours that blend near the cursor. */
  colors: readonly [string, string, string];
  /** Light surfaces need a different blend so the glow stays visible. */
  tone?: "dark" | "light";
  children: ReactNode;
};

/**
 * Section wrapper with a soft multi-colour glow that tracks near the pointer.
 */
export function MouseGlowSection({
  id,
  className = "",
  colors,
  tone = "dark",
  children,
}: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, active: false });
  const raf = useRef(0);

  useEffect(() => {
    const root = rootRef.current;
    const glow = glowRef.current;
    if (!root || !glow) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      glow.style.opacity = "0";
      return;
    }

    const tick = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;
      glow.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`;
      glow.style.opacity = p.active ? "1" : "0";
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      pos.current.tx = e.clientX - rect.left;
      pos.current.ty = e.clientY - rect.top;
      pos.current.active = true;
    };
    const onLeave = () => {
      pos.current.active = false;
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf.current);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const [c1, c2, c3] = colors;

  return (
    <section
      id={id}
      ref={rootRef}
      className={`relative overflow-hidden border-t border-border ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-0 h-[480px] w-[480px] opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background: `
            radial-gradient(circle at 42% 40%, ${c1} 0%, transparent 52%),
            radial-gradient(circle at 62% 48%, ${c2} 0%, transparent 48%),
            radial-gradient(circle at 48% 62%, ${c3} 0%, transparent 50%)
          `,
          filter: "blur(32px)",
          mixBlendMode: tone === "light" ? "multiply" : "screen",
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">{children}</div>
    </section>
  );
}
