import type { TransformationCase } from "@/data/transformations";

type Props = {
  item: TransformationCase;
  index: number;
};

/**
 * Editorial case-study spread — narrative column, client mark, stat band, wordmark.
 */
export function TransformationCard({ item, index }: Props) {
  const pullQuote = item.evidence[0];

  return (
    <article
      className={`tf-card${item.ownVenture ? " tf-card--own" : ""}${item.logo ? " tf-card--has-logo" : ""}`}
      aria-label={`${item.name}: ${item.fromClause} ${item.toClause}`}
    >
      <div className="tf-card__main">
        <div className="tf-card__copy">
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

          {pullQuote ? (
            <figure className="tf-card__pull">
              <blockquote className="tf-card__pull-text">{pullQuote.detail}</blockquote>
              <figcaption className="tf-card__pull-cite">{pullQuote.status}</figcaption>
            </figure>
          ) : null}
        </div>

        {item.logo ? (
          <div className="tf-card__mark" aria-hidden>
            <img
              src={item.logo}
              alt=""
              className="tf-card__logo"
              loading="lazy"
              decoding="async"
              width={192}
              height={192}
            />
          </div>
        ) : (
          <div className="tf-card__mark tf-card__mark--initials" aria-hidden>
            <span>{item.initials}</span>
          </div>
        )}
      </div>

      <div className="tf-card__bottom">
        <ul className="tf-card__stats" aria-label={`${item.name} outcomes`}>
          {item.stats.map((stat) => (
            <li key={stat.label} className="tf-card__stat">
              <span className="tf-card__stat-value">{stat.value}</span>
              <span className="tf-card__stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>
        <p className="tf-card__name">{item.name}</p>
      </div>
    </article>
  );
}
