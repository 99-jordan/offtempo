import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TRANSFORMATIONS } from "@/data/transformations";
import { TransformationCard } from "@/components/site/TransformationCard";

export function SelectedTransformations() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-tf-card]"));
    if (!cards.length) return;

    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const center = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 8);
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll<HTMLElement>("[data-tf-card]")[index];
    if (!card) return;
    const left = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({ left, behavior: "smooth" });
  }, []);

  const goPrev = () => scrollToIndex(Math.max(0, active - 1));
  const goNext = () => scrollToIndex(Math.min(TRANSFORMATIONS.length - 1, active + 1));

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateFromScroll();
    track.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    return () => {
      track.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [updateFromScroll]);

  return (
    <section
      id="transformations"
      className="tf-section border-t border-border bg-[#0a0a0a]"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Selected transformations"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        }
      }}
    >
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#FF6A00]">
          Selected transformations
        </p>
        <div className="mt-4 flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              I change how businesses show up.
            </h2>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-white/55 sm:mt-5 sm:text-base">
              Positioning, identity, digital presence and products designed to make ambitious
              businesses clearer, more credible and easier to choose — by people and by machines.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <p className="text-xs tabular-nums text-white/40">
              {String(active + 1).padStart(2, "0")} / {String(TRANSFORMATIONS.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={goPrev}
              disabled={!canPrev && active === 0}
              className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 hover:bg-white/5 disabled:opacity-30"
              aria-label="Previous transformation"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={active >= TRANSFORMATIONS.length - 1}
              className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 hover:bg-white/5 disabled:opacity-30"
              aria-label="Next transformation"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="tf-track mt-10 pb-16 sm:mt-16 sm:pb-24"
        role="list"
      >
        {TRANSFORMATIONS.map((item, i) => (
          <div key={item.id} className="tf-slide" data-tf-card role="listitem">
            <TransformationCard
              item={item}
              index={i}
              isLast={i === TRANSFORMATIONS.length - 1}
              onNext={goNext}
            />
          </div>
        ))}
      </div>

      <style>{`
        .tf-track {
          display: flex;
          gap: 1.25rem;
          overflow-x: auto;
          overflow-y: visible;
          scroll-snap-type: x proximity;
          scroll-padding-inline: max(1.25rem, calc((100vw - 72rem) / 2 + 1.25rem));
          padding-inline: max(1.25rem, calc((100vw - 72rem) / 2 + 1.25rem));
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .tf-track::-webkit-scrollbar {
          display: none;
        }
        .tf-slide {
          flex: 0 0 min(80vw, 68rem);
          scroll-snap-align: center;
          min-width: 0;
        }
        @media (max-width: 768px) {
          .tf-track {
            scroll-snap-type: x mandatory;
            gap: 0.75rem;
            scroll-padding-inline: 1rem;
            padding-inline: 1rem;
          }
          .tf-slide {
            flex-basis: calc(100vw - 2.75rem);
            scroll-snap-align: start;
          }
        }

        .tf-card {
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: min(68vh, 34rem);
          background: #F4F1EC;
          color: #0a0a0a;
          border-radius: 0.125rem;
          padding: clamp(1.5rem, 3vw, 2.75rem);
        }
        .tf-card--own {
          background: #EFEBE4;
        }
        .tf-card--has-logo .tf-card__header,
        .tf-card--has-logo .tf-card__statement,
        .tf-card--has-logo .tf-card__body {
          padding-right: 9.5rem;
        }

        .tf-card__header {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          justify-content: flex-start;
          gap: 0.75rem 1.25rem;
        }
        .tf-card__logo-wrap {
          position: absolute;
          top: clamp(1.35rem, 2.6vw, 2.15rem);
          right: clamp(1.35rem, 2.6vw, 2.15rem);
          z-index: 2;
          display: flex;
          width: 8.5rem;
          height: 8.5rem;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          background: transparent;
        }
        .tf-card__logo {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
        }
        .tf-card__category {
          margin: 0;
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.45);
        }
        .tf-card__index {
          margin-right: 0.65rem;
          color: #FF6A00;
          letter-spacing: 0.08em;
        }
        .tf-card__own {
          margin: 0;
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.35);
        }

        .tf-card__statement {
          margin: 1.35rem 0 0;
          max-width: 40rem;
          font-size: clamp(1.25rem, 2.3vw, 1.75rem);
          font-weight: 400;
          line-height: 1.3;
          letter-spacing: -0.02em;
        }
        .tf-card__from {
          color: rgba(10, 10, 10, 0.55);
        }
        .tf-card__to {
          font-weight: 600;
          color: #0a0a0a;
        }
        .tf-card__body {
          margin: 1.15rem 0 0;
          max-width: 40rem;
          font-size: 0.9375rem;
          line-height: 1.55;
          color: rgba(10, 10, 10, 0.58);
        }

        /* Stacked rows: status | detail — lengths no longer need to match */
        .tf-card__evidence {
          display: flex;
          flex-direction: column;
          margin-top: auto;
          padding-top: clamp(1.5rem, 3vw, 2.25rem);
        }
        .tf-card__evidence-row {
          display: grid;
          grid-template-columns: minmax(10rem, 0.42fr) minmax(0, 1fr);
          gap: 1rem 1.5rem;
          align-items: baseline;
          padding: 0.9rem 0;
          border-top: 1px solid rgba(10, 10, 10, 0.12);
        }
        .tf-card__evidence-row:last-child {
          border-bottom: 1px solid rgba(10, 10, 10, 0.12);
        }
        .tf-card__evidence-status {
          margin: 0;
          font-size: 0.8125rem;
          font-weight: 700;
          letter-spacing: -0.01em;
          line-height: 1.3;
          text-transform: uppercase;
          color: #0a0a0a;
        }
        .tf-card__evidence-detail {
          margin: 0;
          font-size: 0.875rem;
          line-height: 1.45;
          color: rgba(10, 10, 10, 0.55);
        }

        .tf-card__footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1rem 1.5rem;
          margin-top: 1.5rem;
          padding-top: 1.25rem;
        }
        .tf-card__identity {
          display: flex;
          align-items: center;
          min-width: 0;
        }
        .tf-card__name {
          margin: 0;
          font-size: clamp(1.75rem, 3.5vw, 2.75rem);
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.04em;
          color: #0a0a0a;
        }
        .tf-card__impact {
          display: flex;
          flex: 1 1 12rem;
          flex-wrap: wrap;
          gap: 0.5rem 1.1rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .tf-card__impact li {
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.02em;
          color: rgba(10, 10, 10, 0.5);
        }
        .tf-card__impact li::before {
          content: "·";
          margin-right: 0.55rem;
          color: #FF6A00;
        }
        .tf-card__impact li:first-child::before {
          content: none;
          margin: 0;
        }
        .tf-card__next {
          display: inline-flex;
          height: 2.75rem;
          width: 2.75rem;
          flex-shrink: 0;
          margin-left: auto;
          align-items: center;
          justify-content: center;
          border-radius: 9999px;
          background: #FF6A00;
          color: #fff;
          font-size: 1.15rem;
          line-height: 1;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .tf-card__next:hover {
          opacity: 0.9;
          transform: translateX(2px);
        }

        @media (max-width: 640px) {
          .tf-card {
            min-height: 0;
            padding: 1.25rem;
          }
          /* Logo in-flow on mobile so copy can use full width */
          .tf-card--has-logo .tf-card__header,
          .tf-card--has-logo .tf-card__statement,
          .tf-card--has-logo .tf-card__body {
            padding-right: 0;
          }
          .tf-card__logo-wrap {
            position: static;
            width: 4.5rem;
            height: 4.5rem;
            margin: 0 0 0.85rem auto;
          }
          .tf-card__statement {
            margin-top: 0.85rem;
            font-size: 1.125rem;
            line-height: 1.35;
          }
          .tf-card__body {
            margin-top: 0.85rem;
            font-size: 0.875rem;
            line-height: 1.5;
          }
          .tf-card__evidence {
            padding-top: 1.15rem;
          }
          .tf-card__evidence-row {
            grid-template-columns: 1fr;
            gap: 0.3rem;
            padding: 0.75rem 0;
          }
          .tf-card__evidence-status {
            font-size: 0.75rem;
          }
          .tf-card__evidence-detail {
            font-size: 0.8125rem;
          }
          .tf-card__footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
            margin-top: 1.15rem;
            padding-top: 1rem;
          }
          .tf-card__name {
            font-size: 1.5rem;
          }
          .tf-card__impact {
            flex: none;
            width: 100%;
            gap: 0.4rem 0.85rem;
          }
          .tf-card__impact li {
            font-size: 0.6875rem;
          }
          .tf-card__next {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
