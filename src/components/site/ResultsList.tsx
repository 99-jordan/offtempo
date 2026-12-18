import { Link } from "@tanstack/react-router";
import { ANGLES, type AngleSlug } from "@/data/angles";
import { OT } from "@/lib/offtempo-palette";

export type ResultItem = {
  title: string;
  tagline: string;
  pillar?: AngleSlug;
};

const GREY = "#ECE8E0"; // warm grey from the cream palette (was neutral #EBEBEB)
const OBSIDIAN = OT.obsidian;
const IN = "cubic-bezier(0.22, 0.8, 0.28, 1)";

/* Card highlight rules, emitted once for mouse hover (fine pointers only, so a tap on a
   phone doesn't leave the card stuck blue) and once for keyboard focus. */
const cardState = (S: string) => `
        .cap-card${S} .cap-card__line-idle,
        .cap-card${S} .cap-card__line-hover {
          transition: opacity 0.22s ${IN};
        }

        .cap-card${S} {
          background-color: var(--ot-electric);
        }

        .cap-card${S} .cap-card__title {
          color: #ffffff;
          transition: color 0.18s ${IN};
        }

        .cap-card${S} .cap-card__line-idle {
          opacity: 0;
        }

        .cap-card${S} .cap-card__line-hover {
          opacity: 1;
        }

        .cap-card${S} .cap-card__products:not(.cap-card__products--spacer) {
          visibility: visible;
          opacity: 1;
          transition: opacity 0.22s ${IN} 0.04s, visibility 0s;
        }
        @media (max-width: 960px) {
          .cap-card${S} .cap-card__products:not(.cap-card__products--spacer) {
            display: block;
          }
        }
`;

function pillarMeta(pillar?: AngleSlug) {
  if (!pillar) return null;
  return ANGLES.find((a) => a.slug === pillar) ?? null;
}

function CapabilityCard({ item }: { item: ResultItem }) {
  const angle = pillarMeta(item.pillar);
  const productName = angle?.productName ?? item.title;
  const hoverLine = angle?.productTagline ?? item.tagline;
  const products = angle?.includes.slice(0, 8) ?? [];

  const body = (
    <div className="cap-card__layout">
      <div className="cap-card__copy">
        <h3 className="cap-card__title">{productName}</h3>
        <p className="cap-card__line">
          <span className="cap-card__line-idle">{item.tagline}</span>
          <span className="cap-card__line-hover">{hoverLine}</span>
        </p>
      </div>

      {products.length > 0 ? (
        <div className="cap-card__products">
          <p className="cap-card__products-label">Includes</p>
          <ul className="cap-card__products-list">
            {products.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="cap-card__products cap-card__products--spacer" aria-hidden />
      )}
    </div>
  );

  return (
    <article className="cap-card">
      {item.pillar ? (
        <Link
          to="/angles"
          hash={item.pillar}
          resetScroll
          className="cap-card__hit"
          aria-label={`${productName} — explore in capabilities`}
        >
          {body}
        </Link>
      ) : (
        <div className="cap-card__hit">{body}</div>
      )}
    </article>
  );
}

export function ResultsList({ items }: { items: readonly ResultItem[] }) {
  return (
    <nav className="cap-nav" aria-label="What we change">
      <div className="cap-stack">
        {items.map((item) => (
          <CapabilityCard key={item.title} item={item} />
        ))}
      </div>

      <style>{`
        .cap-stack {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          width: 100%;
        }

        .cap-card {
          border-radius: 1rem;
          background-color: ${GREY};
          transition: background-color 0.28s ${IN};
        }

        .cap-card__hit {
          display: block;
          text-decoration: none;
          color: inherit;
          padding: clamp(1.15rem, 2vw, 1.55rem) clamp(1.35rem, 3vw, 2.35rem);
          border-radius: inherit;
        }

        .cap-card__hit:focus-visible {
          outline: 2px solid var(--ot-electric);
          outline-offset: 2px;
        }

        .cap-card__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(13.5rem, 0.75fr);
          align-items: start;
          gap: clamp(1.5rem, 4vw, 4rem);
        }

        /* Fixed weight + size — hover only changes colour (no morphing text) */
        .cap-card__title {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(1.65rem, 3.4vw, 2.85rem);
          font-weight: 600;
          line-height: 1.05;
          letter-spacing: -0.038em;
          color: ${OBSIDIAN};
          transition: color 0.12s ease-out;
        }

        .cap-card__line {
          position: relative;
          display: block;
          margin: 0.5rem 0 0;
          max-width: 40rem;
          min-height: 1.45em;
          font-family: var(--font-display);
          font-size: clamp(0.8125rem, 1.15vw, 0.9rem);
          font-weight: 500;
          line-height: 1.45;
        }

        .cap-card__line-idle,
        .cap-card__line-hover {
          display: block;
          transition: opacity 0.1s ease-out;
        }


        .cap-card__line-hover {
          position: absolute;
          left: 0;
          top: 0;
          right: 0;
          opacity: 0;
          color: rgba(255, 255, 255, 0.9);
        }

        .cap-card__line-idle {
          color: color-mix(in srgb, ${OBSIDIAN} 62%, transparent);
        }

        .cap-card__products {
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.1s ease-out, visibility 0.1s ease-out;
        }

        .cap-card__products--spacer {
          min-height: 1px;
        }

        .cap-card__products-label {
          margin: 0 0 0.55rem;
          font-size: 0.625rem;
          font-weight: 650;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.85);
        }

        .cap-card__products-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.2rem 1.25rem;
        }

        .cap-card__products-list li {
          font-size: 0.8125rem;
          font-weight: 500;
          line-height: 1.35;
          color: rgba(255, 255, 255, 0.92);
        }

        @media (hover: hover) and (pointer: fine) {
${cardState(":hover")}
        }

${cardState(":has(:focus-visible)")}

        @media (max-width: 960px) {
          .cap-card__layout {
            grid-template-columns: 1fr;
          }

          .cap-card__products--spacer {
            display: none;
          }

          .cap-card__products:not(.cap-card__products--spacer) {
            display: none;
          }

          .cap-card__products-list {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cap-card,
          .cap-card__title,
          .cap-card__line-idle,
          .cap-card__line-hover,
          .cap-card__products {
            transition: none !important;
          }
        }
      `}</style>
    </nav>
  );
}