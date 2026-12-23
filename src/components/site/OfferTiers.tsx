import { useId, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { BookCall } from "@/components/site/BookCall";
import { SITE } from "@/lib/site-config";

export type OfferTier = {
  name: string;
  promise: string;
  /** Who should pick this one, in the buyer's own terms */
  fit: string;
  includes: readonly string[];
  guarantee?: string;
  price: string;
  priceNote: string;
  /** The whole cost, when the price is monthly for a fixed time */
  priceTotal?: string;
  /** The tier we lead with: shown as the dark panel */
  lead?: boolean;
  /** A checkable fact beside the number. Never a claim like "best value" (Jordan, 23 Dec). */
  fact?: string;
};

/**
 * The three tiers, side by side so they can be compared at a glance.
 * Every tier runs in the same order (name, promise, who it's for, price, guarantee, button,
 * what's included) and the rows line up across the three. On phones the list
 * folds away, so all three prices are a short scroll apart.
 */
export function OfferTiers({ tiers }: { tiers: readonly OfferTier[] }) {
  return (
    <div className="offer-tiers">
      {tiers.map((tier, i) => (
        <Tier key={tier.name} tier={tier} number={i + 1} />
      ))}
    </div>
  );
}

function Tier({ tier, number }: { tier: OfferTier; number: number }) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  return (
    <article
      className={`offer-tier${tier.lead ? " offer-tier--lead" : ""}`}
      data-dark-band={tier.lead ? "" : undefined}
    >
      <header className="offer-tier__head">
        <p className="offer-tier__meta">
          <span className="offer-tier__num">{String(number).padStart(2, "0")}</span>
          {tier.fact ? <span className="offer-tier__fact">{tier.fact}</span> : null}
        </p>
        <h3 className="offer-tier__name">{tier.name}</h3>
      </header>
      <p className="offer-tier__promise">{tier.promise}</p>
      <p className="offer-tier__fit">
        <strong>For you if</strong> {tier.fit}
      </p>
      <p className="offer-tier__price">
        <strong>{tier.price}</strong>{" "}
        <span>{tier.priceNote}</span>{" "}
        {tier.priceTotal ? <span className="offer-tier__total">{tier.priceTotal}</span> : null}
      </p>
      <p className="offer-tier__guarantee">{SITE.showGuarantees ? tier.guarantee : null}</p>
      <BookCall
        topic={tier.name}
        className={`offer-tier__cta ot-pill-cta ${tier.lead ? "ot-pill-cta--electric" : "ot-pill-cta--ghost"}`}
      >
        Talk about {tier.name}
      </BookCall>
      <div className="offer-tier__more">
        <button
          type="button"
          className="offer-tier__toggle"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((v) => !v)}
        >
          What's included
          <ChevronDown aria-hidden className="h-4 w-4" />
        </button>
        <div id={listId} className={`offer-tier__fold${open ? " is-open" : ""}`}>
          <ul className="offer-tier__list">
            {tier.includes.map((line) => {
              const cut = line.indexOf(": ");
              return (
                <li key={line}>
                  <Check aria-hidden className="h-4 w-4" />
                  <span>
                    {cut === -1 ? (
                      line
                    ) : (
                      <>
                        {line.slice(0, cut + 1)} <em>{line.slice(cut + 2)}</em>
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </article>
  );
}

/** Step 00: the free way in, with the section's main button on it. */
export function IntroCallRow({
  call,
}: {
  call: { name: string; promise: string; includes: readonly string[]; price: string };
}) {
  return (
    <div className="offer-intro">
      <p className="offer-tier__num">00</p>
      <div className="offer-intro__copy">
        <h3>
          {call.name} <span>{call.price}</span>
        </h3>
        <p>{call.promise}</p>
        <ul>
          {call.includes.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <BookCall className="ot-pill-cta ot-pill-cta--call offer-intro__cta">
        Book a free call
        <ArrowRight className="h-4 w-4" />
      </BookCall>
    </div>
  );
}
