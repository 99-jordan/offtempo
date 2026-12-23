import { useEffect, useRef, useState, type RefObject } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { SITE } from "@/lib/site-config";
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

type Band = { rect: DOMRect; radius: number };

/**
 * Split a light/dark pair of layers exactly along a dark band's outline: the dark
 * layer shows only over the band, the light one everywhere else. Used for the logo
 * and for the fade behind it, so both change colour on the same line. A band can be
 * a full-width section or a card.
 */
function splitPair(light: HTMLElement | null, dark: HTMLElement | null, bands: Band[]) {
  if (!light || !dark) return;
  const box = light.getBoundingClientRect();
  const hit = bands.find(
    ({ rect: r }) =>
      r.bottom > box.top && r.top < box.bottom && r.right > box.left && r.left < box.right,
  );
  if (!hit) {
    dark.style.clipPath = "inset(0 0 100% 0)";
    light.style.clipPath = "none";
    return;
  }
  const { rect, radius: c } = hit;
  const [x, y, w, h] = [rect.left - box.left, rect.top - box.top, rect.width, rect.height];
  const arc = (dx: number, dy: number) => `a${c} ${c} 0 0 1 ${dx} ${dy}`;
  const band =
    `M${x + c} ${y}h${w - 2 * c}${arc(c, c)}v${h - 2 * c}${arc(-c, c)}` +
    `h${2 * c - w}${arc(-c, -c)}v${2 * c - h}${arc(c, -c)}Z`;
  dark.style.clipPath = `path("${band}")`;
  light.style.clipPath = `path(evenodd, "M0 0H${box.width}V${box.height}H0Z${band}")`;
}

type ElRef = RefObject<HTMLElement | null>;

function useBandSplit(pairs: readonly (readonly [ElRef, ElRef])[], pathname: string) {
  const pairsRef = useRef(pairs);
  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const bands = Array.from(document.querySelectorAll("[data-dark-band]"), (el) => ({
        rect: el.getBoundingClientRect(),
        radius: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
      }));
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
  const scrolled = useScrolled();
  const lightRef = useRef<HTMLImageElement>(null);
  const darkRef = useRef<HTMLImageElement>(null);
  const stripLightRef = useRef<HTMLSpanElement>(null);
  const stripDarkRef = useRef<HTMLSpanElement>(null);
  useBandSplit(
    [
      [lightRef, darkRef],
      [stripLightRef, stripDarkRef],
    ],
    pathname,
  );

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
          <span className="site-header__mark-stack">
            <img src={SITE.mark} alt="" width={44} height={44} className="site-header__mark-img site-header__mark-img--light" ref={lightRef} />
            <img src={SITE.markDark} alt="" width={44} height={44} className="site-header__mark-img site-header__mark-img--dark" ref={darkRef} />
          </span>
        </Link>

        <nav aria-label="Primary" className="site-header__nav">
          <div className="site-header__pill">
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
              {LINKS.map((item, i) => {
                return (
                  <Link
                    key={item.label}
                    ref={(node) => {
                      itemRefs.current[i] = node;
                    }}
                    to={item.to}
                    hash={"hash" in item ? item.hash : undefined}
                    className="site-header__link"
                    onMouseEnter={() => setHoverIndex(i)}
                    onFocus={() => setHoverIndex(i)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div aria-hidden className="site-header__switch" style={switchStyle}>
                {LINKS.map((item) => (
                  <span key={item.label} className="site-header__link">
                    {item.label}
                  </span>
                ))}
              </div>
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
    </>
  );
}
