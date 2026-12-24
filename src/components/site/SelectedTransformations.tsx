import { useCallback, useEffect, useRef, useState } from "react";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { ChevronRight } from "lucide-react";
import { CardTraceRing } from "@/components/site/CardTraceRing";
import { TRANSFORMATIONS } from "@/data/transformations";
import { TransformationCard } from "@/components/site/TransformationCard";
import { OT } from "@/lib/offtempo-palette";

type CursorDir = "left" | "right";

export function SelectedTransformations() {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const dirRef = useRef<CursorDir>("right");
  const cursorOnRef = useRef(false);
  const cursorActiveRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [cursorOn, setCursorOn] = useState(false);
  const [cursorDir, setCursorDir] = useState<CursorDir>("right");
  const [cursorActive, setCursorActive] = useState(false);

  activeRef.current = active;
  const canPrev = active > 0;
  const canNext = active < TRANSFORMATIONS.length - 1;

  const scrollRafRef = useRef<number | null>(null);

  const updateFromScroll = useCallback(() => {
    if (scrollRafRef.current != null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track) return;
      const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-tf-card]"));
      if (!cards.length) return;

      const mid = track.scrollLeft + track.clientWidth * 0.28;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const center = card.offsetLeft + card.offsetWidth * 0.35;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActive((prev) => (prev === best ? prev : best));
    });
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll<HTMLElement>("[data-tf-card]")[index];
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
  }, []);

  const goNext = useCallback(() => {
    if (activeRef.current >= TRANSFORMATIONS.length - 1) return;
    scrollToIndex(activeRef.current + 1);
  }, [scrollToIndex]);

  const goPrev = useCallback(() => {
    if (activeRef.current <= 0) return;
    scrollToIndex(activeRef.current - 1);
  }, [scrollToIndex]);

  const pickNearestSlide = useCallback((x: number) => {
    const track = trackRef.current;
    if (!track) return null;
    const slides = Array.from(track.querySelectorAll<HTMLElement>("[data-tf-card]"));
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((slide, i) => {
      const rect = slide.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(x - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  }, []);

  const syncPointer = useCallback(
    (x: number, y: number) => {
      const stage = stageRef.current;
      const cursor = cursorRef.current;
      if (!stage || !cursor) return;

      lastPointerRef.current = { x, y };
      const rect = stage.getBoundingClientRect();
      const dir: CursorDir = x < rect.left + rect.width * 0.5 ? "left" : "right";
      const index = activeRef.current;
      const canGo = dir === "left" ? index > 0 : index < TRANSFORMATIONS.length - 1;

      cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;

      if (dir !== dirRef.current) {
        dirRef.current = dir;
        setCursorDir(dir);
      }

      const show = canGo && cursorOnRef.current;
      if (show !== cursorActiveRef.current) {
        cursorActiveRef.current = show;
        setCursorActive(show);
      }

      setHoveredIndex(pickNearestSlide(x));
    },
    [pickNearestSlide],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onMove = (e: MouseEvent) => syncPointer(e.clientX, e.clientY);
    const onEnter = (e: MouseEvent) => {
      cursorOnRef.current = true;
      setCursorOn(true);
      syncPointer(e.clientX, e.clientY);
    };
    const onLeave = () => {
      cursorOnRef.current = false;
      cursorActiveRef.current = false;
      setCursorOn(false);
      setCursorActive(false);
      setHoveredIndex(null);
    };

    stage.addEventListener("mousemove", onMove, { passive: true });
    stage.addEventListener("mouseenter", onEnter);
    stage.addEventListener("mouseleave", onLeave);
    return () => {
      stage.removeEventListener("mousemove", onMove);
      stage.removeEventListener("mouseenter", onEnter);
      stage.removeEventListener("mouseleave", onLeave);
    };
  }, [syncPointer]);

  useEffect(() => {
    if (!cursorOnRef.current) return;
    const { x, y } = lastPointerRef.current;
    syncPointer(x, y);
  }, [active, syncPointer]);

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

  // A sideways trackpad swipe always drifts a little up or down, and smooth scroll gives
  // that drift to the page. So a swipe that starts sideways belongs to the cards alone.
  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    let sideways = false;
    let last = 0;
    let from = 0;
    let timer = 0;

    const settle = () => {
      sideways = false;
      last = -1000; // whatever comes next is a new gesture
      const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-tf-card]"));
      const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
      const stops = cards.map((c) => c.offsetLeft - pad);
      const x = track.scrollLeft;
      const moved = x - from;
      const near = (v: number) =>
        stops.reduce((best, stop, i) => (Math.abs(stop - v) < Math.abs(stops[best]! - v) ? i : best), 0);
      let index = near(x);
      // A short, clear swipe is enough to turn one card
      if (index === near(from) && Math.abs(moved) > 60) index += Math.sign(moved);
      index = Math.max(0, Math.min(stops.length - 1, index));
      const left = Math.max(0, Math.min(stops[index]!, track.scrollWidth - track.clientWidth));
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const release = () => {
        track.style.scrollSnapType = "";
      };
      if (calm || Math.abs(left - x) < 2) {
        track.scrollLeft = left;
        release();
        return;
      }
      track.scrollTo({ left, behavior: "smooth" });
      timer = window.setTimeout(release, 700);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch to zoom
      const ax = Math.abs(e.deltaX);
      const ay = Math.abs(e.deltaY);
      const fresh = e.timeStamp - last > 160;
      last = e.timeStamp;
      if (fresh || (sideways && ay > 8 && ay > ax * 2)) {
        const next = ax > ay;
        if (next && !sideways) from = track.scrollLeft;
        if (!next && sideways) {
          window.clearTimeout(timer);
          settle();
        }
        sideways = next;
      }
      if (!sideways) return;
      e.preventDefault();
      e.stopPropagation(); // smooth scroll (Lenis) listens on the window and would move the page
      track.style.scrollSnapType = "none";
      track.scrollLeft += e.deltaX * (e.deltaMode === 1 ? 16 : 1);
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 110);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      stage.removeEventListener("wheel", onWheel);
      window.clearTimeout(timer);
    };
  }, []);

  const handleStageClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button, input, textarea, select, label")) return;
    if (dirRef.current === "left" && canPrev) goPrev();
    else if (dirRef.current === "right" && canNext) goNext();
  };

  return (
    <section
      id="transformations"
      className="tf-section border-t border-[var(--ot-ink)]/8 bg-[var(--ot-cream)] text-[var(--ot-ink)]"
      aria-label="Selected transformations"
    >
      <div className="tf-section__intro relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionEyebrow tone="orange">Selected transformations</SectionEyebrow>
        <div className="mt-3 flex flex-col gap-4 sm:mt-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl lg:max-w-none">
            <h2 className="text-[clamp(1.75rem,3.8vw,2.75rem)] font-semibold leading-[1.04] tracking-tight">
              Evidence of what moves businesses forward.
            </h2>
            <p className="mt-2 max-w-xl lg:max-w-none text-[clamp(0.8125rem,1.4vw,0.9375rem)] leading-relaxed text-[var(--ot-ink)]/55 sm:mt-3">
              Positioning, brand, digital experience and systems — selected work where clarity and
              momentum replaced friction.
            </p>
          </div>
          <p className="text-sm tabular-nums text-[var(--ot-ink)]/40">
            {String(active + 1).padStart(2, "0")} / {String(TRANSFORMATIONS.length).padStart(2, "0")}
          </p>
        </div>
      </div>

      <div
        ref={stageRef}
        className={`tf-stage${cursorOn && cursorActive ? " tf-stage--custom-cursor" : ""}`}
        onClick={handleStageClick}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goNext();
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            goPrev();
          }
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Transformation cases — scroll sideways or click to advance"
      >
        <div
          ref={cursorRef}
          className={`tf-cursor tf-cursor--${cursorDir}${cursorOn && cursorActive ? " tf-cursor--visible" : ""}`}
          aria-hidden
        >
          <ChevronRight className="tf-cursor__arrow" strokeWidth={3} />
        </div>

        <div ref={trackRef} className="tf-track" role="list">
          {TRANSFORMATIONS.map((item, i) => (
            <div
              key={item.id}
              className={`tf-slide${active === i ? " tf-slide--active" : ""}`}
              data-tf-card
              role="listitem"
            >
              <div
                className={`tf-slide__frame${
                  hoveredIndex === i || active === i ? " tf-slide__frame--ring" : ""
                }`}
              >
                <CardTraceRing ringId={item.id} />
                <TransformationCard item={item} index={i} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .tf-section {
          --tf-ring-duration: 32s;
          --tf-card-radius: clamp(1.35rem, 2.5vw, 2rem);
          --tf-ring-offset: 5px;
          overflow: visible;
        }

        .tf-section__intro {
          padding-top: clamp(5rem, 8vh, 6rem);
          padding-bottom: clamp(0.75rem, 1.6vh, 1.25rem);
        }

        .tf-stage {
          position: relative;
          outline: none;
          overflow: visible;
        }
        .tf-stage--custom-cursor,
        .tf-stage--custom-cursor .tf-track {
          cursor: none;
        }

        .tf-cursor {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 60;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 9999px;
          background: ${OT.orange};
          color: var(--ot-cream);
          pointer-events: none;
          opacity: 0;
          transform: translate(-9999px, -9999px) translate(-50%, -50%);
          transition: opacity 0.1s ease;
          will-change: transform;
        }
        .tf-cursor--visible { opacity: 1; }
        .tf-cursor__arrow {
          width: 1.125rem;
          height: 1.125rem;
          transition: transform 0.48s cubic-bezier(0.22, 0.8, 0.3, 1);
        }
        .tf-cursor--left .tf-cursor__arrow { transform: rotate(180deg); }
        .tf-cursor--right .tf-cursor__arrow { transform: rotate(0deg); }

        /* Carousel — wide cards, next case peeks in */
        .tf-track {
          display: flex;
          align-items: flex-start;
          gap: clamp(1rem, 2vw, 1.5rem);
          overflow-x: auto;
          overflow-y: hidden;
          overscroll-behavior-x: contain;
          overscroll-behavior-y: auto;
          scroll-snap-type: x mandatory;
          scroll-padding-inline: max(1.25rem, calc((100vw - 76rem) / 2 + 1.25rem));
          padding-inline: max(1.25rem, calc((100vw - 76rem) / 2 + 1.25rem));
          padding-block: calc(var(--tf-ring-offset) + 8px) clamp(1.5rem, 3vh, 2.25rem);
          scrollbar-width: none;
        }
        .tf-track::-webkit-scrollbar { display: none; }

        .tf-slide {
          flex: 0 0 min(86vw, 68rem);
          scroll-snap-align: start;
          min-width: 0;
        }

        .tf-slide__frame {
          position: relative;
          isolation: isolate;
          transform: scale(0.965) translateX(6px);
          opacity: 0.62;
          transition:
            transform 0.7s cubic-bezier(0.22, 0.8, 0.28, 1),
            opacity 0.55s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .tf-slide--active .tf-slide__frame {
          transform: scale(1) translateX(0);
          opacity: 1;
        }

        .tf-slide__ring {
          position: absolute;
          inset: calc(-1 * var(--tf-ring-offset));
          z-index: 2;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.22s ease;
          overflow: visible;
        }
        .tf-slide__ring-svg { display: block; overflow: visible; }
        .tf-slide__frame--ring .tf-slide__ring { opacity: 1; }
        .tf-slide__ring-path {
          fill: none;
          opacity: 0.82;
          stroke-dasharray: 48 52;
          animation: tf-ring-trace var(--tf-ring-duration) linear infinite;
        }
        @keyframes tf-ring-trace {
          to { stroke-dashoffset: -100; }
        }

        /* Editorial case-study card */
        .tf-card {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          min-height: clamp(28rem, 58vh, 36rem);
          --tf-pad: clamp(1.5rem, 3vw, 2.5rem);
          padding: var(--tf-pad);
          background: #E8E4DC;
          color: var(--ot-ink);
          border-radius: var(--tf-card-radius);
          box-shadow: 0 18px 48px -28px rgba(10, 10, 10, 0.14);
        }

        .tf-card__main {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(9rem, 0.85fr);
          gap: clamp(1.25rem, 3vw, 2.5rem);
          align-items: start;
          flex: 1 1 auto;
        }

        .tf-card__header {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0.5rem 1rem;
        }
        .tf-card__category {
          margin: 0;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.62);
        }
        .tf-card__index {
          margin-right: 0.5rem;
          color: #FF6A00;
        }
        .tf-card__own {
          margin: 0;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.62);
        }

        .tf-card__statement {
          margin: clamp(0.85rem, 1.8vh, 1.15rem) 0 0;
          font-size: clamp(1.15rem, 2.2vw, 1.65rem);
          font-weight: 400;
          line-height: 1.22;
          letter-spacing: -0.02em;
        }
        .tf-card__from { color: rgba(10, 10, 10, 0.52); }
        .tf-card__to { font-weight: 600; color: var(--ot-ink); }

        .tf-card__body {
          margin: clamp(0.75rem, 1.4vh, 1rem) 0 0;
          max-width: 38rem;
          font-size: 0.9375rem;
          line-height: 1.5;
          color: rgba(10, 10, 10, 0.68);
        }

        .tf-card__pull {
          margin: clamp(1rem, 2vh, 1.35rem) 0 0;
          padding: 0;
          max-width: 34rem;
        }
        .tf-card__pull-text {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.45;
          color: rgba(10, 10, 10, 0.72);
        }
        .tf-card__pull-cite {
          display: block;
          margin-top: 0.5rem;
          font-size: 0.75rem;
          font-weight: 600;
          font-style: normal;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.62);
        }

        .tf-card__mark {
          display: flex;
          align-items: center;
          justify-content: center;
          align-self: center;
          min-height: clamp(10rem, 22vh, 15rem);
          padding: 0.5rem;
        }
        .tf-card__logo {
          width: clamp(7.5rem, 15vw, 12rem);
          height: clamp(7.5rem, 15vw, 12rem);
          object-fit: contain;
        }
        .tf-card__mark--initials span {
          font-size: clamp(3.25rem, 6.5vw, 4.75rem);
          font-weight: 700;
          letter-spacing: -0.04em;
          color: rgba(10, 10, 10, 0.12);
        }

        .tf-card__bottom {
          display: flex;
          flex-direction: column;
          gap: clamp(1.1rem, 2.2vh, 1.5rem);
          margin-top: clamp(1.25rem, 2.5vh, 1.75rem);
          padding-top: clamp(1rem, 2vh, 1.35rem);
          border-top: 1px solid rgba(10, 10, 10, 0.08);
        }

        .tf-card__name {
          margin: 0;
          font-size: clamp(2rem, 5.5vw, 3.75rem);
          font-weight: 700;
          line-height: 0.92;
          letter-spacing: -0.045em;
          color: var(--ot-ink);
        }

        .tf-card__stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          align-items: start;
          gap: clamp(0.75rem, 1.5vw, 1.25rem);
          margin: 0;
          padding: 0;
          list-style: none;
          width: 100%;
        }
        .tf-card__stat {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          min-width: 0;
        }
        .tf-card__stat-value {
          font-size: clamp(0.95rem, 1.65vw, 1.35rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.03em;
          color: var(--ot-blue-deep);
          text-wrap: balance;
        }
        .tf-card__stat-label {
          font-size: 0.75rem;
          font-weight: 500;
          line-height: 1.35;
          letter-spacing: 0.01em;
          text-transform: none;
          color: rgba(10, 10, 10, 0.62);
          max-width: none;
        }

        /* Phones and tablets, either way up: every card is one screen, below the header and
           above the browser's own bar (svh). The words that fit are decided by the card's
           size, so nothing is ever cut off and nothing leaves a hole. */
        @media (max-width: 1023px), (max-height: 639px) {
          .tf-slide { flex-basis: min(calc(100vw - 2.5rem), 56rem); }
          .tf-track { padding-bottom: 1rem; }
          .tf-slide__frame {
            height: calc(100svh - 5.35rem);
            max-height: 40rem;
            container: tf / size;
          }
          .tf-card { height: 100%; min-height: 0; overflow: hidden; --tf-pad: 1.125rem; }
          .tf-card__main { display: block; flex: 1 1 0; min-height: 0; }
          /* A paragraph that doesn't fully fit wraps into a second column, out of sight,
             instead of being cut mid-line. It is still there for screen readers. */
          .tf-card__copy {
            display: flex; flex-flow: column wrap; align-content: flex-start;
            height: 100%; overflow: hidden;
          }
          .tf-card__copy > * { flex: none; width: 100%; }
          .tf-card__header { min-height: 2.5rem; padding-right: 5.5rem; align-content: center; gap: 0.15rem 1rem; }
          .tf-card__mark {
            position: absolute; top: var(--tf-pad); right: var(--tf-pad);
            width: 5rem; height: 2.5rem; min-height: 0; padding: 0; justify-content: flex-end;
          }
          .tf-card__logo { width: auto; height: auto; max-width: 100%; max-height: 100%; }
          .tf-card__mark--initials span { font-size: 1.75rem; }
          .tf-card__category, .tf-card__own { font-size: 0.6875rem; letter-spacing: 0.08em; }
          .tf-card__statement { margin-top: 0.6rem; font-size: 1.1875rem; line-height: 1.2; text-wrap: wrap; }
          .tf-card__body { margin-top: 0.6rem; font-size: 0.875rem; line-height: 1.42; }
          .tf-card__pull { display: none; }
          .tf-card__bottom { gap: 0.7rem; margin-top: 0.6rem; padding-top: 0.7rem; }
          .tf-card__stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem 1rem; }
          .tf-card__stat { gap: 0.1rem; }
          .tf-card__stat-value { font-size: 1.0625rem; }
          .tf-card__stat-label { line-height: 1.25; }
          .tf-card__name { font-size: 1.75rem; }

          /* Under 600px tall the one-line proof stands in for the paragraph */
          @container tf (max-height: 599.98px) {
            .tf-card__statement { font-size: 1.3125rem; }
            .tf-card__body { display: none; }
            .tf-card__pull { display: block; margin-top: 0.6rem; }
            .tf-card__pull-text { font-size: 0.875rem; line-height: 1.4; }
            .tf-card__pull-cite { display: none; }
          }
          @container tf (min-height: 640px) {
            .tf-card__statement { margin-top: 0.75rem; font-size: 1.3125rem; }
            .tf-card__body { margin-top: 0.75rem; font-size: 0.9375rem; }
          }
          @container tf (min-height: 678px) {
            .tf-card__statement { font-size: 1.4375rem; }
            .tf-card__stats { gap: 0.8rem 1rem; }
            .tf-card__stat-label { font-size: 0.8125rem; }
          }
          @container tf (max-width: 300px) {
            .tf-card__stat-value { font-size: 0.9375rem; }
          }
          /* Oldest, smallest phones */
          @container tf (max-height: 429.98px) {
            .tf-card__own { display: none; }
            .tf-card__stat:nth-child(n + 3) { display: none; }
            .tf-card__statement { margin-top: 0.4rem; font-size: 1rem; }
            .tf-card__stat-label { font-size: 0.6875rem; line-height: 1.2; }
            .tf-card__name { font-size: 1.35rem; }
            .tf-card__bottom { gap: 0.4rem; margin-top: 0.4rem; padding-top: 0.5rem; }
          }
          /* Tablets have the width for the whole story */
          @container tf (min-width: 600px) and (min-height: 440px) {
            .tf-card { --tf-pad: 2rem; }
            .tf-card__mark { width: 9rem; height: 5rem; }
            .tf-card__header { padding-right: 10rem; }
            .tf-card__statement { margin-top: 1.25rem; font-size: 1.75rem; max-width: 34rem; }
            .tf-card__body { display: block; margin-top: 1rem; font-size: 1rem; line-height: 1.5; }
            .tf-card__pull { display: block; margin-top: 1rem; }
            .tf-card__stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
            .tf-card__pull-cite { display: block; }
            .tf-card__name { font-size: 3rem; }
          }
          @container tf (min-width: 600px) and (min-height: 440px) and (max-height: 599.98px) {
            .tf-card__statement { margin-top: 0.6rem; font-size: 1.5rem; max-width: 40rem; }
          }
          /* A phone on its side: the story on the left, the results on the right */
          @container tf (min-width: 520px) and (max-height: 439.98px) {
            .tf-card__statement { font-size: 1.25rem; }
            .tf-card__body { display: none; }
            .tf-card { flex-direction: row; gap: 1.5rem; }
            .tf-card__main { flex: 1 1 50%; position: static; }
            .tf-card__mark { position: absolute; top: auto; bottom: var(--tf-pad); right: auto; left: var(--tf-pad); justify-content: flex-start; }
            .tf-card__header { min-height: 0; padding-right: 0; }
            .tf-card__bottom { flex: 1 1 50%; margin: 0; padding: 0 0 0 1.5rem; border-top: 0; border-left: 1px solid rgba(10, 10, 10, 0.08); justify-content: space-between; }
          }
          @container tf (min-width: 520px) and (min-height: 245px) {
            .tf-card__stat:nth-child(n + 3) { display: flex; }
          }
        }

        /* Laptops and up: heading and card fill exactly one screen. Spacing follows the
           height of the window, so short laptops tighten instead of running over. */
        @media (min-width: 1024px) and (min-height: 640px) {
          .tf-section {
            display: flex;
            flex-direction: column;
            min-height: min(100svh, 68rem);
          }
          .tf-section__intro { width: 100%; padding-top: 4.4rem; padding-bottom: clamp(0.5rem, 1.6vh, 1.25rem); }
          .tf-stage { flex: 1 1 auto; display: flex; min-height: 0; }
          .tf-track { flex: 1 1 auto; min-width: 0; align-items: stretch; padding-bottom: clamp(1.1rem, 3vh, 2.25rem); }
          .tf-slide { display: flex; }
          .tf-slide__frame { flex: 1 1 auto; display: flex; min-width: 0; }
          .tf-card { flex: 1 1 auto; min-width: 0; min-height: 0; --tf-pad: clamp(1.4rem, 3.6vh, 2.5rem); }
          .tf-card__main { grid-template-columns: minmax(0, 1.5fr) minmax(9rem, 0.7fr); }
          .tf-card__statement { margin-top: clamp(0.5rem, 1.6vh, 1.15rem); max-width: 40rem; }
          .tf-card__body { max-width: 42rem; margin-top: clamp(0.5rem, 1.3vh, 1rem); }
          .tf-card__pull { max-width: 42rem; margin-top: clamp(0.6rem, 1.6vh, 1.35rem); }
          .tf-card__pull-cite { margin-top: 0.35rem; }
          .tf-card__mark { min-height: 0; }
          .tf-card__bottom { gap: clamp(0.75rem, 2vh, 1.5rem); margin-top: clamp(0.75rem, 2vh, 1.75rem); padding-top: clamp(0.75rem, 1.8vh, 1.35rem); }
          .tf-card__name { font-size: clamp(2.5rem, 7vh, 3.75rem); }
        }
        /* The logo sits clear of the text column here, so the label can share the menu's line */
        @media (min-width: 1360px) and (min-height: 640px) {
          .tf-section__intro { padding-top: 1.75rem; }
        }

        /* Short laptops: a touch tighter so the whole card still shows */
        @media (min-width: 1024px) and (min-height: 640px) and (max-height: 759px) {
          .tf-section__intro { padding-top: 4rem; }
          .tf-card { --tf-pad: 1.1rem; }
          .tf-card__statement { font-size: 1.35rem; }
          .tf-card__name { font-size: 2.1rem; }
        }
        /* Big monitors: the words grow with the card instead of leaving a hole in it */
        @media (min-width: 1600px) and (min-height: 960px) {
          .tf-card__statement { font-size: 2.25rem; max-width: 46rem; }
          .tf-card__body { font-size: 1.15rem; }
          .tf-card__pull { font-size: 1.1rem; }
          .tf-card__name { font-size: 4.75rem; }
        }

        @media (hover: none), (pointer: coarse) {
          .tf-stage--custom-cursor,
          .tf-stage--custom-cursor .tf-track { cursor: auto; }
          .tf-cursor { display: none; }
          .tf-slide__ring { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .tf-slide__ring-path {
            animation: none;
            stroke-dasharray: 48 52;
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </section>
  );
}
