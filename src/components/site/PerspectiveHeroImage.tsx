import type { PerspectiveHero } from "@/data/perspective-heroes";

type Variant = "feature" | "article" | "thumb" | "masthead";

export function PerspectiveHeroImage({
  hero,
  variant = "feature",
  className = "",
  priority = false,
}: {
  hero: PerspectiveHero;
  variant?: Variant;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`perspective-figure perspective-figure--${variant} ${className}`.trim()}>
      <div className="perspective-figure__frame">
        <img
          src={hero.src}
          alt={hero.alt}
          className="perspective-figure__img"
          style={{ objectPosition: hero.focal }}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
        />
        <div className="perspective-figure__veil" aria-hidden />
      </div>
      {hero.credit && variant !== "thumb" ? (
        <figcaption className="perspective-figure__credit">
          {hero.creditUrl ? (
            <a href={hero.creditUrl} target="_blank" rel="noreferrer noopener">
              {hero.credit}
            </a>
          ) : (
            hero.credit
          )}
        </figcaption>
      ) : null}

      <style>{`
        .perspective-figure {
          margin: 0;
        }
        .perspective-figure__frame {
          position: relative;
          overflow: hidden;
          background: #1a1a18;
        }
        .perspective-figure__img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(100%) contrast(1.08);
          transform: scale(1.02);
          opacity: 1;
        }
        .perspective-figure__veil {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            165deg,
            rgba(244, 241, 236, 0.06) 0%,
            rgba(10, 10, 10, 0.18) 55%,
            rgba(10, 10, 10, 0.35) 100%
          );
          pointer-events: none;
        }
        .perspective-figure--masthead .perspective-figure__frame {
          aspect-ratio: 21 / 9;
          max-height: min(52vh, 28rem);
        }
        @media (min-width: 768px) {
          .perspective-figure--masthead .perspective-figure__frame {
            aspect-ratio: 2.4 / 1;
          }
        }
        .perspective-figure--feature .perspective-figure__frame {
          aspect-ratio: 4 / 5;
          min-height: 16rem;
        }
        @media (min-width: 1024px) {
          .perspective-figure--feature .perspective-figure__frame {
            aspect-ratio: 3 / 4;
            min-height: 22rem;
          }
        }
        .perspective-figure--article .perspective-figure__frame {
          aspect-ratio: 2.2 / 1;
          max-height: min(42vh, 22rem);
        }
        @media (min-width: 768px) {
          .perspective-figure--article .perspective-figure__frame {
            aspect-ratio: 2.6 / 1;
            max-height: min(48vh, 26rem);
          }
        }
        .perspective-figure--thumb .perspective-figure__frame {
          aspect-ratio: 1 / 1;
          width: 5.5rem;
        }
        @media (min-width: 640px) {
          .perspective-figure--thumb .perspective-figure__frame {
            width: 7rem;
          }
        }
        .perspective-figure__credit {
          margin-top: 0.45rem;
          font-size: var(--ot-text-2xs);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.32);
        }
        .perspective-figure__credit a {
          color: inherit;
          text-decoration: underline;
          text-underline-offset: 2px;
        }
      `}</style>
    </figure>
  );
}
