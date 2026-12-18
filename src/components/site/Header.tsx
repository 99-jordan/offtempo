import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { SITE } from "@/lib/site-config";
import { OT } from "@/lib/offtempo-palette";
import { useSlidingPill } from "@/lib/sliding-pill";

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

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="site-header__bar pointer-events-auto">
        <Link to="/" aria-label={`${SITE.name} home`} className="site-header__mark">
          <img src={SITE.mark} alt="" width={32} height={32} className="site-header__mark-img" />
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

        {/* Glass pill with a slow spectrum ring: the way into the free Spectrum Scan */}
        <Link to="/spectrum-scan" className="site-header__cta site-header__cta--glass">
          <span className="site-header__cta-label">Spectrum Scan</span>
        </Link>
      </div>
    </header>
  );
}
