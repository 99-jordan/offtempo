import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { PerspectiveArticle, PerspectiveCategory } from "@/data/perspectives";
import { articleFullTitle } from "@/lib/perspective-article";
import { formatPerspectiveListDate, perspectiveDateToTime } from "@/lib/perspective-dates";
import { getPerspectiveHero } from "@/data/perspective-heroes";

import { OT } from "@/lib/offtempo-palette";
const BLUE = OT.blueDeep;
const INK = "var(--ot-ink)";

const CATEGORY_ORDER: PerspectiveCategory[] = [
  "Digital Growth & AI Search",
  "Sales & Pipeline",
  "Brand & Positioning",
  "Marketing Engine",
  "Presence",
  "Search & AI",
  "Proof",
  "Strategy",
  "Buyer behaviour",
  "Performance",
  "Conversion",
  "Authority",
];

function categoryCounts(articles: readonly PerspectiveArticle[]) {
  const map = new Map<PerspectiveCategory, number>();
  for (const cat of CATEGORY_ORDER) map.set(cat, 0);
  for (const a of articles) {
    map.set(a.category, (map.get(a.category) ?? 0) + 1);
  }
  return map;
}

export function PerspectivesIndex({ articles }: { articles: readonly PerspectiveArticle[] }) {
  const [topicOpen, setTopicOpen] = useState(true);
  // On phones and tablets the topics start folded, so the articles come first.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(max-width: 899px)").matches) setTopicOpen(false);
    setSettled(true);
  }, []);
  const [selected, setSelected] = useState<Set<PerspectiveCategory>>(() => new Set());

  const counts = useMemo(() => categoryCounts(articles), [articles]);

  const visible = useMemo(() => {
    const sorted = [...articles].sort((a, b) => {
      if (a.publishedAt && b.publishedAt) {
        return perspectiveDateToTime(b.publishedAt) - perspectiveDateToTime(a.publishedAt);
      }
      if (a.publishedAt) return -1;
      if (b.publishedAt) return 1;
      return a.publishOrder - b.publishOrder;
    });
    if (selected.size === 0) return sorted;
    return sorted.filter((a) => selected.has(a.category));
  }, [articles, selected]);

  const publishedCount = articles.filter((a) => a.status === "published").length;

  function toggleCategory(cat: PerspectiveCategory) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }

  return (
    <div className="perspectives-studio">
      <aside className="perspectives-studio__filters" aria-label="Filter essays">
        <p className="perspectives-studio__label">/ Filters</p>
        <div className="perspectives-studio__filter-group">
          <button
            type="button"
            className="perspectives-studio__filter-toggle"
            onClick={() => setTopicOpen((o) => !o)}
            aria-expanded={topicOpen}
          >
            Topic
            <ChevronDown
              className={`perspectives-studio__chevron${topicOpen ? " is-open" : ""}`}
              size={14}
              strokeWidth={2.25}
              aria-hidden
            />
          </button>
          {topicOpen ? (
            <ul className={`perspectives-studio__topics${settled ? "" : " is-initial"}`}>
              {CATEGORY_ORDER.map((cat) => {
                const n = counts.get(cat) ?? 0;
                if (n === 0) return null;
                const checked = selected.has(cat);
                return (
                  <li key={cat}>
                    <label className="perspectives-studio__topic">
                      <input
                        type="checkbox"
                        className="perspectives-studio__checkbox"
                        checked={checked}
                        onChange={() => toggleCategory(cat)}
                      />
                      <span className="perspectives-studio__topic-name">{cat}</span>
                      <span className="perspectives-studio__topic-count">({n})</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
        {selected.size > 0 ? (
          <button
            type="button"
            className="perspectives-studio__clear"
            onClick={() => setSelected(new Set())}
          >
            Clear filters
          </button>
        ) : null}
      </aside>

      <div className="perspectives-studio__main">
        <header className="perspectives-studio__head">
          <h1 className="perspectives-studio__title">
            Insights
            <sup className="perspectives-studio__count">({publishedCount})</sup>
          </h1>
          <p className="perspectives-studio__lede">
            Research on how founder-led businesses are found, understood and chosen — when the work
            is strong but the market still misreads it.
          </p>
        </header>

        <div className="perspectives-studio__cols" aria-hidden>
          <span className="perspectives-studio__col-label perspectives-studio__col-label--date">
            / Date
          </span>
          <span className="perspectives-studio__col-label perspectives-studio__col-label--name">
            / Name
          </span>
        </div>

        <ul className="perspectives-studio__list">
          {visible.map((article) => (
            <ListRow key={article.slug} article={article} />
          ))}
        </ul>

        {visible.length === 0 ? (
          <p className="perspectives-studio__empty">No essays match these filters.</p>
        ) : null}
      </div>

      <style>{`
        .perspectives-studio {
          display: grid;
          gap: 2.5rem 2rem;
          align-items: start;
        }
        @media (min-width: 900px) {
          .perspectives-studio {
            grid-template-columns: minmax(0, 11.5rem) minmax(0, 1fr);
            gap: 2.5rem 4.5rem;
          }
        }

        .perspectives-studio__filters {
          position: sticky;
          top: 6.5rem;
        }
        .perspectives-studio__label,
        .perspectives-studio__col-label {
          margin: 0;
          font-size: var(--ot-text-xs);
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.38);
          font-variant-numeric: tabular-nums;
        }

        .perspectives-studio__filter-group {
          margin-top: 1.25rem;
        }
        .perspectives-studio__filter-toggle {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0;
          border: none;
          background: none;
          font-family: inherit;
          font-size: var(--ot-text-sm);
          font-weight: 600;
          color: ${BLUE};
          cursor: pointer;
          text-align: left;
        }
        .perspectives-studio__chevron {
          flex-shrink: 0;
          color: rgba(10, 10, 10, 0.35);
          transition: transform 0.25s ease;
        }
        .perspectives-studio__chevron.is-open {
          transform: rotate(180deg);
        }

        .perspectives-studio__topics {
          margin: 0.85rem 0 0;
          padding: 0;
          list-style: none;
        }
        .perspectives-studio__topic {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          padding: 0.35rem 0;
          font-size: var(--ot-text-sm);
          line-height: 1.35;
          color: rgba(10, 10, 10, 0.72);
          cursor: pointer;
        }
        .perspectives-studio__topic:hover .perspectives-studio__topic-name {
          color: ${INK};
        }
        .perspectives-studio__checkbox {
          margin: 0;
          width: 0.875rem;
          height: 0.875rem;
          flex-shrink: 0;
          accent-color: ${BLUE};
          cursor: pointer;
        }
        .perspectives-studio__topic-count {
          color: rgba(10, 10, 10, 0.38);
          font-variant-numeric: tabular-nums;
        }
        .perspectives-studio__clear {
          margin-top: 1rem;
          padding: 0;
          border: none;
          background: none;
          font-family: inherit;
          font-size: var(--ot-text-2xs);
          font-weight: 600;
          color: rgba(10, 10, 10, 0.45);
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
        }
        .perspectives-studio__clear:hover {
          color: ${BLUE};
        }

        .perspectives-studio__title {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(3rem, 10vw, 5.5rem);
          font-weight: 650;
          letter-spacing: -0.045em;
          line-height: 0.95;
        }
        .perspectives-studio__count {
          margin-left: 0.15em;
          font-size: 0.28em;
          font-weight: 600;
          letter-spacing: 0;
          color: rgba(10, 10, 10, 0.4);
          vertical-align: super;
        }
        .perspectives-studio__lede {
          margin: 1.35rem 0 0;
          max-width: 32rem;
          font-size: var(--ot-text-base);
          line-height: 1.55;
          color: rgba(10, 10, 10, 0.5);
        }

        .perspectives-studio__cols {
          display: none;
          margin-top: 2.75rem;
          padding-bottom: 0.65rem;
          border-bottom: 1px solid rgba(10, 10, 10, 0.12);
        }
        @media (min-width: 640px) {
          .perspectives-studio__cols {
            display: grid;
            grid-template-columns: 6.75rem minmax(0, 1fr);
            gap: 1.5rem;
            padding-left: 1.25rem;
          }
        }

        .perspectives-studio__list {
          margin: 0;
          padding: 0;
          list-style: none;
          border-top: 1px solid rgba(10, 10, 10, 0.12);
        }
        @media (min-width: 640px) {
          .perspectives-studio__list {
            border-top: none;
          }
        }

        .perspectives-studio__row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 0.75rem 1rem;
          align-items: center;
          padding: 1.15rem 0.75rem;
          margin: 0 -0.75rem;
          border-bottom: 1px solid rgba(10, 10, 10, 0.1);
          text-decoration: none;
          color: inherit;
          border-radius: 2px;
          transition: background 0.2s ease, color 0.2s ease;
        }
        @media (min-width: 640px) {
          .perspectives-studio__row {
            grid-template-columns: 6px 6.75rem minmax(0, 1fr) 2rem;
            gap: 0 1.5rem;
            padding: 1.05rem 1.25rem;
            margin: 0 -1.25rem;
          }
        }
        .perspectives-studio__row--link:hover,
        .perspectives-studio__row--link:focus-visible {
          background: rgba(0, 102, 255, 0.09);
          outline: none;
        }
        .perspectives-studio__row--link:hover .perspectives-studio__row-title,
        .perspectives-studio__row--link:focus-visible .perspectives-studio__row-title {
          color: ${INK};
        }
        .perspectives-studio__row--link:hover .perspectives-studio__marker,
        .perspectives-studio__row--link:focus-visible .perspectives-studio__marker {
          background: ${BLUE};
        }
        .perspectives-studio__row--static {
          opacity: 0.5;
          cursor: default;
        }

        .perspectives-studio__marker {
          display: none;
          width: 6px;
          height: 6px;
          margin-top: 0.55rem;
          background: rgba(10, 10, 10, 0.2);
          transition: background 0.2s ease;
        }
        @media (min-width: 640px) {
          .perspectives-studio__marker {
            display: block;
          }
        }

        .perspectives-studio__row-date {
          font-size: var(--ot-text-sm);
          font-weight: 500;
          font-variant-numeric: tabular-nums;
          letter-spacing: 0.02em;
          color: rgba(10, 10, 10, 0.42);
        }
        @media (max-width: 639px) {
          .perspectives-studio__row-date {
            grid-column: 1;
            font-size: var(--ot-text-xs);
            text-transform: uppercase;
            letter-spacing: 0.08em;
          }
        }

        .perspectives-studio__row-title {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(1.125rem, 2.5vw, 1.45rem);
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1.25;
          color: rgba(10, 10, 10, 0.88);
          transition: color 0.2s ease;
        }
        @media (max-width: 639px) {
          .perspectives-studio__row-title {
            grid-column: 1;
          }
        }

        .perspectives-studio__row-plus {
          font-size: 1.125rem;
          font-weight: 300;
          line-height: 1;
          color: rgba(10, 10, 10, 0.35);
          justify-self: end;
        }
        .perspectives-studio__row--link:hover .perspectives-studio__row-plus {
          color: ${BLUE};
        }

        .perspectives-studio__empty {
          margin: 2rem 0 0;
          font-size: var(--ot-text-sm);
          color: rgba(10, 10, 10, 0.45);
        }

        @media (max-width: 899px) {
          .perspectives-studio__filters {
            position: static;
            order: 1;
          }
          .perspectives-studio { gap: 1.5rem; }
          .perspectives-studio__main { display: contents; }
          .perspectives-studio__cols { order: 2; margin-top: 0; }
          .perspectives-studio__list, .perspectives-studio__empty { order: 3; }
          .perspectives-studio__label { display: none; }
          .perspectives-studio__filter-group { margin-top: 0; }
          .perspectives-studio__filter-toggle { min-height: 44px; }
          .perspectives-studio__topics { margin-top: 0.25rem; }
          .perspectives-studio__topics.is-initial { display: none; }
          .perspectives-studio__topic { min-height: 44px; align-items: center; }
          .perspectives-studio__checkbox { width: 1.15rem; height: 1.15rem; }
          .perspectives-studio__clear { min-height: 44px; }
        }
        @media (min-width: 640px) and (max-width: 899px) {
          .perspectives-studio__topics { display: grid; grid-template-columns: 1fr 1fr; column-gap: 2rem; }
          .perspectives-studio__list { margin-top: -1.5rem; }
        }
      `}</style>
    </div>
  );
}

const warmedHeroSrc = new Set<string>();

function warmPerspectiveHero(slug: string) {
  const src = getPerspectiveHero(slug).src;
  if (warmedHeroSrc.has(src)) return;
  warmedHeroSrc.add(src);
  const img = new Image();
  img.src = src;
}

function ListRow({ article }: { article: PerspectiveArticle }) {
  const title = articleFullTitle(article);
  const date = formatPerspectiveListDate(article.publishedAt);
  const isLink = article.status === "published";

  const inner = (
    <>
      <span className="perspectives-studio__marker" aria-hidden />
      <time className="perspectives-studio__row-date" dateTime={article.publishedAt ?? undefined}>
        {article.status === "forthcoming" ? "Soon" : date}
      </time>
      <p className="perspectives-studio__row-title">{title}</p>
      <span className="perspectives-studio__row-plus" aria-hidden>{isLink ? "+" : "·"}</span>
    </>
  );

  return (
    <li>
      {isLink ? (
        <Link
          to="/perspectives/$slug"
          params={{ slug: article.slug }}
          preload="intent"
          className="perspectives-studio__row perspectives-studio__row--link"
          onMouseEnter={() => warmPerspectiveHero(article.slug)}
          onFocus={() => warmPerspectiveHero(article.slug)}
        >
          {inner}
        </Link>
      ) : (
        <div className="perspectives-studio__row perspectives-studio__row--static">{inner}</div>
      )}
    </li>
  );
}
