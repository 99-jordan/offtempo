import { useEffect, useRef, useState, type RefObject } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { SITE } from "@/lib/site-config";
import { OT } from "@/lib/offtempo-palette";
import { useSlidingPill } from "@/lib/sliding-pill";
import { BookCall } from "@/components/site/BookCall";

/** Spectrum follows the cursor on the header pill: position and a turn with x. */
function trackGlass(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 100;
  const y = ((e.clientY - r.top) / r.height) * 100;
  el.style.setProperty("--mx", `${x.toFixed(1)}%`);
  el.style.setProperty("--my", `${y.toFixed(1)}%`);
  el.style.setProperty("--scan-a", `${(x * 1.8).toFixed(0)}deg`);
}

/** Where the header mark is, so the blended copy can sit exactly on it. */
function useTrackRect(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [r, setR] = useState<{ x: number; y: number; w: number } | null>(null);
  useEffect(() => {
    if (!on) return;
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const b = el.getBoundingClientRect();
      setR(b.width && b.right > 0 ? { x: b.left, y: b.top, w: b.width } : null);
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(document.documentElement);
    window.addEventListener("resize", read);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", read);
    };
  }, [ref, on]);
  return r;
}

/** Page has scrolled off the very top. */
function useScrolled() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const read = () => setOn(window.scrollY > 8);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  return on;
}

/**
 * Split a light/dark pair of layers exactly at the edge of a dark band: the dark
 * layer shows only over the band, the light one over the rest. Used for the logo
 * and for the frosted strip behind it, so both change colour on the same line.
 */
function splitPair(light: HTMLElement | null, dark: HTMLElement | null, bands: DOMRect[]) {
  if (!light || !dark) return;
  const box = light.getBoundingClientRect();
  const h = box.height;
  const hit = bands.find((r) => r.bottom > box.top && r.top < box.bottom);
  if (!hit) {
    dark.style.clipPath = "inset(0 0 100% 0)";
    light.style.clipPath = "none";
    return;
  }
  const from = Math.max(0, hit.top - box.top);
  const to = Math.min(h, hit.bottom - box.top);
  dark.style.clipPath = `inset(${from}px 0 ${h - to}px 0)`;
  light.style.clipPath = from <= 0 ? `inset(${to}px 0 0 0)` : `inset(0 0 ${h - from}px 0)`;
}

type ElRef = RefObject<HTMLElement | null>;

function useBandSplit(pairs: readonly (readonly [ElRef, ElRef])[], pathname: string) {
  const pairsRef = useRef(pairs);
  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const bands = Array.from(document.querySelectorAll("[data-dark-band]"), (el) => el.getBoundingClientRect());
      for (const [light, dark] of pairsRef.current) splitPair(light.current, dark.current, bands);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", queue, { passive: true });
    const ro = new ResizeObserver(queue);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", queue);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);
}

function navHash(hash: string) {
  return hash.replace(/^#/, "").toLowerCase();
}

const LINKS = [
  {
    label: "Work",
    to: "/" as const,
    hash: "transformations",
    match: (pathname: string, hash: string) =>
      pathname === "/" && navHash(hash) === "transformations",
  },
  {
    label: "What we build",
    to: "/angles" as const,
    match: (pathname: string) => pathname === "/angles",
  },
  {
    label: "Insights",
    to: "/perspectives" as const,
    match: (pathname: string) =>
      pathname === "/perspectives" || pathname.startsWith("/perspectives/"),
  },
] as const;

export function Header() {
  const location = useRouterState({ select: (s) => s.location });
  const { pathname, hash } = location;
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const activeIndex = LINKS.findIndex((item) => item.match(pathname, hash));
  const restIndex = activeIndex === -1 ? null : activeIndex;
  const targetIndex = hoverIndex ?? restIndex;
  const { holderRef, itemRefs, switchStyle } = useSlidingPill(targetIndex);
  const markRef = useRef<HTMLSpanElement>(null);
  const scrolled = useScrolled();
  const blendPos = useTrackRect(markRef, SITE.logoBlend);
  const lightRef = useRef<HTMLImageElement>(null);
  const darkRef = useRef<HTMLImageElement>(null);
  const stripLightRef = useRef<HTMLSpanElement>(null);
  const stripDarkRef = useRef<HTMLSpanElement>(null);
  useBandSplit([[lightRef, darkRef], [stripLightRef, stripDarkRef]], pathname);

  return (
    <>
    <header
      className={`site-header pointer-events-none fixed inset-x-0 top-0 z-50${scrolled ? " is-scrolled" : ""}`}
    >
      <span aria-hidden className="site-header__strip" ref={stripLightRef} />
      <span aria-hidden className="site-header__strip site-header__strip--dark" ref={stripDarkRef} />
      <div className="site-header__bar pointer-events-auto">
        <Link to="/" aria-label={`${SITE.name} home`} className="site-header__mark">
          {/* light and dark versions stacked; split at a dark band's edge */}
          <span
            ref={markRef}
            className="site-header__mark-stack"
            style={SITE.logoBlend ? { visibility: "hidden" } : undefined}
          >
            <img src={SITE.mark} alt="" width={32} height={32} className="site-header__mark-img site-header__mark-img--light" ref={lightRef} />
            <img src={SITE.markDark} alt="" width={32} height={32} className="site-header__mark-img site-header__mark-img--dark" ref={darkRef} />
          </span>
        </Link>

        <nav aria-label="Primary" className="site-header__nav">
          <div
            className="site-header__pill"
            style={{
              borderColor: `${OT.ink}12`,
              backgroundColor: `${OT.cream}ee`,
            }}
          >
            <div
              ref={holderRef}
              className="site-header__links"
              onMouseLeave={() => setHoverIndex(null)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setHoverIndex(null);
                }
              }}
            >
              <div aria-hidden className="site-header__switch" style={switchStyle} />
              {LINKS.map((item, i) => {
                const lit = targetIndex === i;
                return (
                  <Link
                    key={item.label}
                    ref={(node) => {
                      itemRefs.current[i] = node;
                    }}
                    to={item.to}
                    hash={"hash" in item ? item.hash : undefined}
                    className={`site-header__link${lit ? " is-lit" : ""}`}
                    onMouseEnter={() => setHoverIndex(i)}
                    onFocus={() => setHoverIndex(i)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Glass pill with a slow spectrum ring: the way into the Spectrum Scan page */}
        <span className="glass-track" onPointerMove={trackGlass}>
          {pathname === "/spectrum-scan" ? (
            <BookCall className="site-header__cta site-header__cta--glass">
              <span className="site-header__cta-label">Book a meeting</span>
            </BookCall>
          ) : (
            <Link to="/spectrum-scan" className="site-header__cta site-header__cta--glass">
              <span className="site-header__cta-label">Spectrum Scan</span>
            </Link>
          )}
        </span>
      </div>
    </header>
    {SITE.logoBlend && blendPos ? (
      <Link
        to="/"
        aria-hidden
        tabIndex={-1}
        className="site-mark-blend"
        style={{ left: blendPos.x, top: blendPos.y, width: blendPos.w, height: blendPos.w }}
      >
        <img src={SITE.markDark} alt="" width={32} height={32} />
      </Link>
    ) : null}
    </>
  );
}
