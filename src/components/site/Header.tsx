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

/** True while a dark band (marked data-dark-band) is under the top of the viewport. */
function useOverDarkBand(pathname: string) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const bands = Array.from(document.querySelectorAll<HTMLElement>("[data-dark-band]"));
    if (!bands.length) {
      setDark(false);
      return;
    }
    const over = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.isIntersecting ? over.add(e.target) : over.delete(e.target));
        setDark(over.size > 0);
      },
      { rootMargin: "0px 0px -92% 0px" },
    );
    bands.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, [pathname]);
  return dark;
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
    label: "Capabilities",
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
  const onDark = useOverDarkBand(pathname);
  const markRef = useRef<HTMLSpanElement>(null);
  const scrolled = useScrolled();
  const blendPos = useTrackRect(markRef, SITE.logoBlend);

  return (
    <>
    <header
      className={`site-header pointer-events-none fixed inset-x-0 top-0 z-50${scrolled ? " is-scrolled" : ""}${onDark ? " is-on-dark" : ""}`}
    >
      <div className="site-header__bar pointer-events-auto">
        <Link to="/" aria-label={`${SITE.name} home`} className="site-header__mark">
          {/* negative (cream) mark while the header sits over a dark band; crossfades */}
          <span
            ref={markRef}
            className={`site-header__mark-stack${onDark ? " is-dark" : ""}`}
            style={SITE.logoBlend ? { visibility: "hidden" } : undefined}
          >
            <img src={SITE.mark} alt="" width={32} height={32} className="site-header__mark-img site-header__mark-img--light" />
            <img src={SITE.markDark} alt="" width={32} height={32} className="site-header__mark-img site-header__mark-img--dark" />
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
