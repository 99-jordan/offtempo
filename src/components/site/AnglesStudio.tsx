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

/** Tabs follow the pipeline, in the same order and names as the homepage cards. */
const TABS = [...ANGLES].sort((a, b) => a.number.localeCompare(b.number));

import { OT } from "@/lib/offtempo-palette";
const BLUE = OT.blueDeep;
const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

const SECTIONS: { id: AccordionId; title: string }[] = [
  { id: "problem", title: "The problem we solve" },
  { id: "approach", title: "Our approach" },
  { id: "edge", title: "How we give you an edge" },
  { id: "process", title: "Our process" },
];

/** Two-weight headline: a light line, then the point in bold, large. */
function MixedHeadline({ before, emphasis, after }: { before?: string; emphasis: string; after?: string }) {
  return (
    <h2 className="angles-h">
      {before ? <span className="angles-h__light">{before}</span> : null}
      <span className="angles-h__bold">
        {emphasis}
        {after ? <> {after}</> : null}
      </span>
    </h2>
  );
}

function AccordionBody({ angle, id }: { angle: AnglePage; id: AccordionId }) {
  const p = angle.panel;
  if (id === "problem") {
    return (
      <>
        <p className="angles-lead">
          <strong>{p.problemLead}</strong> {p.problemBody}
        </p>
        <p className="mt-6 text-base font-semibold tracking-tight">{p.signsIntro}</p>
        <ul className="angles-dots mt-3">
          {p.signs.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </>
    );
  }
  if (id === "approach") {
    return (
      <>
        {p.approach.map((t, i) => (
          <p key={t} className={i === 0 ? "angles-lead" : "mt-4 text-base leading-relaxed text-black/60"}>
            {t}
          </p>
        ))}
      </>
    );
  }
  if (id === "edge") {
    return (
      <>
        <ul className="angles-dots">
          {p.edge.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {p.edgeSource ? (
          <p className="mt-4 text-xs text-black/40">
            <a href={p.edgeSource.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[var(--ot-ink)]">
              {p.edgeSource.label}
            </a>
          </p>
        ) : null}
      </>
    );
  }
  return (
    <ol className="angles-steps">
      {p.process.map((s, i) => (
        <li key={s.step}>
          <span className="angles-steps__n">{String(i + 1).padStart(2, "0")}</span>
          <span>
            <span className="font-semibold text-[var(--ot-ink)]">{s.step}.</span> {s.body}
          </span>
        </li>
      ))}
    </ol>
  );
}

function PillarAccordion({ angle }: { angle: AnglePage }) {
  const [open, setOpen] = useState<AccordionId | null>("problem");
  const baseId = useId();

  useEffect(() => {
    setOpen("problem");
  }, [angle.slug]);

  const openIndex = SECTIONS.findIndex((x) => x.id === open);

  return (
    <div className="angles-acc">
      {/* where you are in the four sections, like a scroll bar */}
      <span aria-hidden className="angles-track">
        <span
          className="angles-track__thumb"
          style={{ transform: `translateY(${Math.max(openIndex, 0) * 100}%)`, opacity: openIndex < 0 ? 0 : 1 }}
        />
      </span>
      {SECTIONS.map((section) => {
        const isOpen = open === section.id;
        const panelId = `${baseId}-${section.id}`;
        const buttonId = `${panelId}-btn`;
        return (
          <div key={section.id} className="angles-acc__item">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : section.id)}
                className={`angles-acc-btn${isOpen ? " is-open" : ""}`}
              >
                <span className="angles-acc-label">{section.title}</span>
                <span className="angles-acc-icon" aria-hidden>
                  <span />
                  <span />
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
                <div className="angles-acc-inner">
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

  const angle = TABS.find((item) => item.slug === active) ?? TABS[0];
  const activeIndex = TABS.findIndex((item) => item.slug === active);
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
      <div className="flex justify-start">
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
        {TABS.map((item, i) => {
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
              {item.productName}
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
        className="mt-5 rounded-[1.5rem] bg-[#F0EBE3] px-6 py-10 sm:mt-6 sm:px-10 sm:py-14 lg:px-16 lg:py-16"
      >
        <div className="angles-panel">
          <div className="angles-panel__head">
            <p className="text-sm font-medium text-black/45">
              <span className="tabular-nums text-[var(--ot-blue-deep)]/70">{angle.number}</span>
              <span className="mx-2 text-black/25">/</span>
              {angle.productName}
            </p>
            <div className="mt-5">
              <MixedHeadline {...angle.headline} />
            </div>
          </div>
          <div className="angles-panel__acc">
            <PillarAccordion angle={angle} />
          </div>
          <div className="angles-panel__incl">
            <p className="angles-incl__label">Included</p>
            <ul className="angles-incl__list">
              {angle.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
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
        .angles-panel { display: grid; gap: 3rem; }
        .angles-panel__acc { min-width: 0; }
        @media (min-width: 1024px) {
          .angles-panel {
            grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
            grid-template-rows: auto 1fr;
            column-gap: 4.5rem; row-gap: 3rem; min-height: 40rem;
          }
          .angles-panel__head { grid-column: 1; grid-row: 1; }
          .angles-panel__acc { grid-column: 2; grid-row: 1 / span 2; padding-top: 0.6rem; }
          .angles-panel__incl { grid-column: 1; grid-row: 2; align-self: end; }
        }
        .angles-h { font-size: clamp(2.4rem, 5.6vw, 4.6rem); line-height: 1.02; letter-spacing: -0.045em; max-width: 13ch; }
        .angles-h__light { display: block; font-weight: 300; }
        .angles-h__bold { display: block; font-weight: 700; }
        .angles-incl__label { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ot-ink); padding-top: 0.15rem; }
        .angles-panel__incl { display: grid; gap: 0.9rem; max-width: 34rem; }
        .angles-incl__list { columns: 2; column-gap: 1.5rem; font-size: 0.95rem; line-height: 1.75; color: rgba(10, 22, 51, 0.72); }
        .angles-incl__list li { break-inside: avoid; }
        @media (max-width: 639px) {
          .angles-incl__list { columns: 1; }
          .angles-acc { padding-right: 0; }
          .angles-track { display: none; }
          .angles-acc-label { white-space: nowrap; font-size: 1.2rem; }
        }

        .angles-acc { position: relative; padding-right: 2.25rem; }
        .angles-track { position: absolute; right: 0; top: 0.4rem; width: 3px; height: 9rem; border-radius: 3px; background: rgba(10, 22, 51, 0.08); overflow: hidden; }
        .angles-track__thumb { display: block; height: 25%; border-radius: 3px; background: var(--ot-electric); transition: transform 320ms cubic-bezier(0.23, 1, 0.32, 1), opacity 200ms ease; }
        .angles-acc__item + .angles-acc__item { margin-top: 0.35rem; }
        .angles-acc-btn {
          display: inline-flex; align-items: center; gap: 1rem;
          padding: 0.7rem 0; border: 0; background: transparent; text-align: left; cursor: pointer;
          color: inherit; font: inherit; -webkit-tap-highlight-color: transparent;
        }
        .angles-acc-label { font-size: clamp(1.25rem, 2.1vw, 1.75rem); font-weight: 600; letter-spacing: -0.03em; line-height: 1.2; color: var(--ot-ink); transition: color 200ms ease; }
        .angles-acc-btn:not(.is-open) .angles-acc-label { color: rgba(10, 22, 51, 0.78); }
        @media (hover: hover) and (pointer: fine) { .angles-acc-btn:hover .angles-acc-label { color: var(--ot-ink); } }
        .angles-acc-btn:focus-visible { outline: 2px solid var(--ot-electric); outline-offset: 4px; border-radius: 4px; }
        /* plus that turns into a minus: the vertical bar folds away */
        .angles-acc-icon { position: relative; width: 1.05rem; height: 1.05rem; flex-shrink: 0; }
        .angles-acc-icon span { position: absolute; left: 0; top: 50%; width: 100%; height: 2px; margin-top: -1px; border-radius: 2px; background: var(--ot-ink); transition: transform 280ms cubic-bezier(0.23, 1, 0.32, 1); }
        .angles-acc-icon span + span { transform: rotate(90deg); }
        .angles-acc-btn.is-open .angles-acc-icon span + span { transform: rotate(0deg); }
        .angles-acc-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 320ms cubic-bezier(0.23, 1, 0.32, 1); }
        .angles-acc-panel.is-open { grid-template-rows: 1fr; }
        .angles-acc-inner { padding: 0.6rem 0 1.75rem; max-width: 36rem; }
        .angles-lead { font-size: 1.15rem; line-height: 1.55; color: rgba(10, 22, 51, 0.78); letter-spacing: -0.01em; }
        .angles-lead strong { font-weight: 700; color: var(--ot-ink); letter-spacing: -0.02em; }
        .angles-dots { display: grid; gap: 0.6rem; padding-left: 1.1rem; list-style: disc; font-size: 1rem; line-height: 1.55; color: rgba(10, 22, 51, 0.72); }
        .angles-dots li::marker { color: var(--ot-ink); }
        .angles-steps { display: grid; gap: 0.85rem; font-size: 1rem; line-height: 1.5; color: rgba(10, 22, 51, 0.68); }
        .angles-steps li { display: grid; grid-template-columns: 2.25rem 1fr; }
        .angles-steps__n { font-variant-numeric: tabular-nums; font-weight: 600; color: var(--ot-electric); }
        @media (prefers-reduced-motion: reduce) {
          .angles-acc-panel, .angles-track__thumb, .angles-acc-icon span { transition: none; }
          .studio-switch { transition: none !important; }
        }
      `}</style>
    </div>
  );
}
