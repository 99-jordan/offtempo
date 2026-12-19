import { useEffect, useRef, useState } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

const RESULTS_SUPPORT =
  "Most businesses fix one stage at a time. We look at how your product, offer, marketing and sales work together, and build what's missing between them.";

export function ResultsIntro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`results-intro${visible ? " results-intro--visible" : ""}`}
    >
      <div className="results-intro__grid">
        <div className="results-intro__main">
          <p className="results-intro__label results-intro__reveal results-intro__reveal--0">
            What we change
          </p>

          <h2 className="results-intro__headline results-intro__reveal results-intro__reveal--1">
            <span className="results-intro__line results-intro__thin">One pipeline,</span>
            <span className="results-intro__line results-intro__thick">product to sales.</span>
          </h2>
        </div>

        <p className="results-intro__lead results-intro__reveal results-intro__reveal--2">
          {RESULTS_SUPPORT}
        </p>
      </div>

      <style>{`
        .results-intro {
          width: 100%;
          max-width: none;
        }

        .results-intro__grid {
          display: grid;
          gap: 1.25rem;
          align-items: end;
        }

        @media (min-width: 900px) {
          .results-intro__grid {
            grid-template-columns: minmax(0, 0.56fr) minmax(0, 0.44fr);
            gap: clamp(2rem, 4vw, 3.5rem);
            align-items: end;
          }
        }

        .results-intro__main {
          min-width: 0;
        }

        .results-intro__reveal {
          opacity: 0;
          transform: translate3d(0, 10px, 0);
          transition:
            opacity 0.5s ${EASE},
            transform 0.5s ${EASE};
        }

        .results-intro--visible .results-intro__reveal--0 {
          opacity: 1;
          transform: none;
        }

        .results-intro--visible .results-intro__reveal--1 {
          opacity: 1;
          transform: none;
          transition-delay: 0.05s;
        }

        .results-intro--visible .results-intro__reveal--2 {
          opacity: 1;
          transform: none;
          transition-delay: 0.1s;
        }

        .results-intro__label {
          margin: 0;
          font-family: var(--font-display);
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--ot-rosewood);
        }

        .results-intro__headline {
          margin: clamp(0.75rem, 1.6vw, 1rem) 0 0;
          font-family: var(--font-display);
          font-size: clamp(2.15rem, 4.2vw, 3.35rem);
          line-height: 1.04;
          letter-spacing: -0.038em;
          color: #0a0a0c;
        }

        .results-intro__line {
          display: block;
        }

        .results-intro__thin {
          font-weight: 450;
        }

        .results-intro__thick {
          font-weight: 700;
        }

        .results-intro__lead {
          margin: 0;
          max-width: 26rem;
          font-family: var(--font-display);
          font-size: 0.9375rem;
          font-weight: 450;
          line-height: 1.55;
          color: color-mix(in srgb, #0a0a0c 52%, transparent);
        }

        @media (min-width: 900px) {
          .results-intro__lead {
            justify-self: end;
            padding-bottom: 0.35rem;
            max-width: 22rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .results-intro__reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}