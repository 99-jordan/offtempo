import type { TransformationCase } from "@/data/transformations";

type Props = {
  item: TransformationCase;
  index: number;
  onNext?: () => void;
  isLast?: boolean;
};

/**
 * Editorial evidence spread.
 * Evidence stacks as full-width rows so varying copy lengths stay aligned
 * without forcing equal column heights.
 */
export function TransformationCard({ item, index, onNext, isLast }: Props) {
  return (
    <article
      className={`tf-card${item.ownVenture ? " tf-card--own" : ""}${item.logo ? " tf-card--has-logo" : ""}`}
      aria-label={`${item.name}: ${item.fromClause} ${item.toClause}`}
    >
      {item.logo ? (
        <div className="tf-card__logo-wrap" aria-hidden>
          <img
            src={item.logo}
            alt=""
            className="tf-card__logo"
            loading="lazy"
            decoding="async"
            width={136}
            height={136}
          />
        </div>
      ) : null}

      <header className="tf-card__header">
        <p className="tf-card__category">
          <span className="tf-card__index">{String(index + 1).padStart(2, "0")}</span>
          {item.category}
        </p>
        {item.ownVenture && <p className="tf-card__own">Own venture</p>}
      </header>

      <h3 className="tf-card__statement">
        <span className="tf-card__from">{item.fromClause} </span>
        <span className="tf-card__to">{item.toClause}</span>
      </h3>

      <p className="tf-card__body">{item.body}</p>

      <div className="tf-card__evidence" role="list">
        {item.evidence.map((ev) => (
          <div key={ev.status} className="tf-card__evidence-row" role="listitem">
            <p className="tf-card__evidence-status">{ev.status}</p>
            <p className="tf-card__evidence-detail">{ev.detail}</p>
          </div>
        ))}
      </div>

      <footer className="tf-card__footer">
        <div className="tf-card__identity">
          <p className="tf-card__name">{item.name}</p>
        </div>

        <ul className="tf-card__impact">
          {item.impact.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {!isLast && onNext && (
          <button
            type="button"
            className="tf-card__next"
            onClick={onNext}
            aria-label="Next transformation"
          >
            <span aria-hidden>→</span>
          </button>
        )}
      </footer>
    </article>
  );
}
