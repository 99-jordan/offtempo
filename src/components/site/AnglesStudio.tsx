import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useId, useState } from "react";
import {
  ANGLES,
  resolveAngleSlug,
  type AccordionId,
  type AnglePage,
  type AngleSlug,
} from "@/data/angles";
import { useSlidingPill } from "@/lib/sliding-pill";

import { OT } from "@/lib/offtempo-palette";
const BLUE = OT.blueDeep;
const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

const SECTIONS: { id: AccordionId; title: string }[] = [
  { id: "change", title: "What we change" },
  { id: "product", title: "The product" },
  { id: "includes", title: "What's included" },
  { id: "outcome", title: "The outcome" },
];

function MixedHeadline({
  before,
  emphasis,
  after,
}: {
  before?: string;
  emphasis: string;
  after?: string;
}) {
  return (
    <h2 className="max-w-[16ch] text-[2.15rem] font-normal leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]">
      {before ? `${before} ` : null}
      <span className="font-semibold">{emphasis}</span>
      {after ? <> {after}</> : null}
    </h2>
  );
}

function AccordionBody({ angle, id }: { angle: AnglePage; id: AccordionId }) {
  if (id === "change") {
    return (
      <>
        <p className="text-[0.95rem] font-semibold leading-snug tracking-tight">{angle.changeTitle}</p>
        <p className="mt-3 text-base leading-relaxed text-black/55">{angle.changeBody}</p>
        <p className="ot-type-caption mt-4 font-semibold uppercase tracking-[0.12em] text-black/40">
          Key deliverable
        </p>
        <p className="mt-2 text-base leading-relaxed text-black/55">{angle.keyDeliverable}</p>
      </>
    );
  }
  if (id === "product") {
    return (
      <>
        <p className="text-[0.95rem] font-semibold leading-snug tracking-tight">{angle.productName}</p>
        <p className="mt-2 text-base font-medium text-black/60">{angle.productTagline}</p>
        <p className="mt-3 text-base leading-relaxed text-black/55">{angle.productIntro}</p>
      </>
    );
  }
  if (id === "includes") {
    return (
      <>
        <ul className="space-y-1.5">
          {angle.includes.map((item) => (
            <li key={item} className="text-base leading-relaxed text-black/55">
              {item}
            </li>
          ))}
        </ul>
        {angle.includesNote ? (
          <p className="mt-4 text-base font-medium leading-relaxed text-black/50">{angle.includesNote}</p>
        ) : null}
      </>
    );
  }
  return <p className="text-base leading-relaxed text-black/55">{angle.outcome}</p>;
}

function PillarAccordion({ angle }: { angle: AnglePage }) {
  const [open, setOpen] = useState<AccordionId | null>("change");
  const baseId = useId();

  useEffect(() => {
    setOpen("change");
  }, [angle.slug]);

  return (
    <div className="flex flex-col">
      {SECTIONS.map((section, index) => {
        const isOpen = open === section.id;
        const panelId = `${baseId}-${section.id}`;
        const buttonId = `${panelId}-btn`;
        return (
          <div
            key={section.id}
            className={`relative ${index === 0 ? "" : "border-t border-black/10"}`}
          >
            {isOpen ? (
              <span
                aria-hidden
                className="absolute bottom-3 right-0 top-3 w-px bg-[var(--ot-blue-deep)]"
              />
            ) : null}
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : section.id)}
                className={`angles-acc-btn${isOpen ? " is-open" : ""}`}
              >
                <span className="angles-acc-label">
                  <span className="angles-acc-label__regular">{section.title}</span>
                  <span className="angles-acc-label__bold" aria-hidden>
                    {section.title}
                  </span>
                </span>
                <span className="angles-acc-icon" aria-hidden>
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`angles-acc-panel${isOpen ? " is-open" : ""}`}
            >
              <div className="overflow-hidden">
                <div className="py-1 pr-6 pb-6">
                  <AccordionBody angle={angle} id={section.id} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function AnglesStudio() {
  const navigate = useNavigate();
  const { pathname, hash: locationHash } = useRouterState({ select: (s) => s.location });
  const [active, setActive] = useState<AngleSlug>(() =>
    resolveAngleSlug(typeof window !== "undefined" ? window.location.hash : locationHash),
  );
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  useEffect(() => {
    if (pathname !== "/angles") return;
    const fromRouter = locationHash?.replace(/^#/, "") ?? "";
    const fromWindow =
      typeof window !== "undefined" ? window.location.hash.replace(/^#/, "") : "";
    setActive(resolveAngleSlug(fromRouter || fromWindow));
  }, [pathname, locationHash]);

  useEffect(() => {
    const onHashChange = () => setActive(resolveAngleSlug(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const angle = ANGLES.find((item) => item.slug === active) ?? ANGLES[0];
  const activeIndex = ANGLES.findIndex((item) => item.slug === active);
  const targetIndex = hoverIndex ?? (activeIndex === -1 ? 0 : activeIndex);
  const { holderRef, itemRefs, switchStyle } = useSlidingPill(targetIndex);

  const select = (slug: AngleSlug) => {
    if (slug === active) return;
    setHoverIndex(null);
    setActive(slug);
    navigate({ to: "/angles", hash: slug, replace: true, resetScroll: false });
  };

  return (
    <div className="relative">
      <div className="flex justify-center">
      <div className="inline-flex max-w-full items-center overflow-x-auto rounded-full border border-black/10 bg-[#F0EBE3] p-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div
        ref={holderRef}
        role="tablist"
        aria-label="Service pillars"
        className="studio-tabs relative flex items-center"
        onMouseLeave={() => setHoverIndex(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setHoverIndex(null);
          }
        }}
      >
        <div aria-hidden className="studio-switch" style={switchStyle} />
        {ANGLES.map((item, i) => {
          const lit = targetIndex === i;
          return (
            <button
              key={item.slug}
              ref={(node) => {
                itemRefs.current[i] = node;
              }}
              type="button"
              role="tab"
              aria-selected={item.slug === active}
              id={`tab-${item.slug}`}
              aria-controls="pillar-panel"
              onClick={() => select(item.slug)}
              onMouseEnter={() => setHoverIndex(i)}
              onFocus={() => setHoverIndex(i)}
              className={`studio-pill${lit ? " is-lit" : ""}`}
            >
              {item.navLabel ?? item.title}
            </button>
          );
        })}
      </div>
      </div>
      </div>

      <div
        id="pillar-panel"
        role="tabpanel"
        aria-labelledby={`tab-${angle.slug}`}
        className="mt-6 rounded-[1.75rem] bg-[#F0EBE3] px-6 py-10 sm:mt-8 sm:px-10 sm:py-14 lg:px-14 lg:py-16"
      >
        <div className="angles-panel grid gap-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-20 lg:min-h-[36rem]">
          <div className="order-1 lg:col-start-1 lg:row-start-1">
            <p className="text-base font-semibold tabular-nums text-[var(--ot-blue-deep)]/60">
              {angle.number}
            </p>
            <p className="mt-2 text-base font-medium text-black/50">{angle.productName}</p>
            <div className="mt-5">
              <MixedHeadline {...angle.headline} />
            </div>
          </div>

          <div className="order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <PillarAccordion angle={angle} />
          </div>

          <div className="order-3 lg:col-start-1 lg:row-start-2 lg:self-end">
            <p className="ot-type-eyebrow text-[var(--ot-blue-deep)]">Outcome</p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-black/55">{angle.outcome}</p>
          </div>
        </div>
      </div>

      <style>{`
        .studio-switch {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          border-radius: 9999px;
          background: ${BLUE};
          pointer-events: none;
        }
        .studio-pill {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 9999px;
          padding: 0.45rem 1.1rem;
          border: 0;
          background: transparent;
          font-size: var(--ot-text-sm);
          font-weight: 700;
          letter-spacing: -0.015em;
          color: var(--ot-ink);
          cursor: pointer;
          flex-shrink: 0;
          white-space: nowrap;
          transition: color 0.22s ease;
        }
        .studio-pill.is-lit {
          color: #fff;
        }
        @media (min-width: 640px) {
          .studio-pill {
            padding: 0.5rem 1.25rem;
            font-size: 1rem;
          }
        }
        .angles-acc-btn {
          display: flex;
          width: 100%;
          align-items: baseline;
          justify-content: space-between;
          gap: 1.25rem;
          padding: 1.05rem 1.5rem 1.05rem 0;
          border: 0;
          background: transparent;
          text-align: left;
          cursor: pointer;
          color: inherit;
          font: inherit;
          -webkit-tap-highlight-color: transparent;
        }
        .angles-acc-label {
          position: relative;
          display: inline-block;
          font-size: 1.05rem;
          letter-spacing: -0.02em;
          line-height: 1.25;
        }
        .angles-acc-label__regular,
        .angles-acc-label__bold {
          display: inline-block;
          transition: opacity 0.28s ${EASE};
        }
        .angles-acc-label__regular {
          font-weight: 400;
        }
        .angles-acc-label__bold {
          position: absolute;
          left: 0;
          top: 0;
          font-weight: 700;
          opacity: 0;
          white-space: nowrap;
        }
        .angles-acc-btn:hover .angles-acc-label__regular,
        .angles-acc-btn.is-open .angles-acc-label__regular {
          opacity: 0;
        }
        .angles-acc-btn:hover .angles-acc-label__bold,
        .angles-acc-btn.is-open .angles-acc-label__bold {
          opacity: 1;
        }
        .angles-acc-icon {
          flex-shrink: 0;
          width: 1rem;
          font-size: 1.15rem;
          font-weight: 400;
          line-height: 1;
          color: ${BLUE};
        }
        .angles-acc-panel {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.32s ${EASE};
        }
        .angles-acc-panel.is-open {
          grid-template-rows: 1fr;
        }
        @media (prefers-reduced-motion: reduce) {
          .angles-acc-panel { transition: none; }
          .studio-switch { transition: none !important; }
        }
      `}</style>
    </div>
  );
}
