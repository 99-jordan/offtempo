import { Link } from "@tanstack/react-router";
import type { PerspectiveArticle } from "@/data/perspectives";
import { PerspectiveMarkdown } from "@/components/site/PerspectiveMarkdown";
import { getPerspectiveCta, getPerspectiveCtaButtonLabel } from "@/data/perspective-ctas";
import { getPerspectiveHero } from "@/data/perspective-heroes";
import { PerspectiveHeroImage } from "@/components/site/PerspectiveHeroImage";
import { formatPerspectiveLongDate } from "@/lib/perspective-dates";

import { OT } from "@/lib/offtempo-palette";
const BLUE = OT.blueDeep;

export function PerspectiveArticleView({
  article,
  markdown,
}: {
  article: PerspectiveArticle;
  markdown: string;
}) {
  const date = formatPerspectiveLongDate(article.publishedAt);
  const seriesLabel = `${article.seriesNumber} · ${article.category.toUpperCase()}`;
  const cta = getPerspectiveCta(article.slug);
  const hero = getPerspectiveHero(article.slug);

  return (
    <article className={`perspective-article perspective-article--${article.layout}`}>
      <Link to="/perspectives" className="perspective-back">
        ← Insights
      </Link>
      <PerspectiveHeroImage hero={hero} variant="article" priority className="perspective-article__hero" />
      <header className="perspective-header">
        <p className="perspective-header__series">{seriesLabel}</p>
        <p className="perspective-header__meta">
          {date ? <span>{date}</span> : null}
          <span>{article.readMinutes} min read</span>
        </p>
        <h1 className="perspective-header__title">
          <span className="perspective-header__line">{article.title}</span>
          {article.titleSecondary ? (
            <span className="perspective-header__line perspective-header__line--soft">
              {article.titleSecondary}
            </span>
          ) : null}
        </h1>
        {article.standfirst ? (
          <p className="perspective-header__standfirst">{article.standfirst}</p>
        ) : null}
      </header>

      <PerspectiveMarkdown markdown={markdown} layout={article.layout} />

      {cta ? (
        <aside className="perspective-cta">
          <p className="perspective-cta__text">{cta.teaser}</p>
          {cta.enquiryOnly ? (
            <a href="/#start" className="perspective-cta__btn ot-pill-cta ot-pill-cta--electric">
              {getPerspectiveCtaButtonLabel(cta)}
            </a>
          ) : (
            <Link
              to="/perspectives/$slug/next"
              params={{ slug: article.slug }}
              className="perspective-cta__btn ot-pill-cta ot-pill-cta--electric"
            >
              {getPerspectiveCtaButtonLabel(cta)}
            </Link>
          )}
        </aside>
      ) : null}

      {article.sources.length > 0 ? (
        <footer className="perspective-sources">
          <h2 className="perspective-sources__title">Sources</h2>
          <ol className="perspective-sources__list">
            {article.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer noopener">
                  {source.title}
                </a>
              </li>
            ))}
          </ol>
        </footer>
      ) : null}

      <style>{`
        .perspective-back {
          display: inline-block;
          margin-bottom: 2rem;
          font-size: var(--ot-text-sm);
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.45);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .perspective-back:hover {
          color: ${BLUE};
        }
        .perspective-article__hero {
          margin: 0 0 2.25rem;
        }
        .perspective-header__series {
          margin: 0;
          font-size: var(--ot-text-xs);
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: ${BLUE};
        }
        .perspective-header__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1.25rem;
          margin: 0.75rem 0 0;
          font-size: var(--ot-text-xs);
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.38);
        }
        .perspective-header__title {
          margin: 1.35rem 0 0;
          font-family: var(--font-display);
          font-weight: 650;
          letter-spacing: -0.04em;
          line-height: 1.02;
        }
        .perspective-article--spread .perspective-header__title {
          font-size: clamp(2.35rem, 6vw, 4rem);
          max-width: 18ch;
        }
        .perspective-article--ledger .perspective-header__title {
          font-size: clamp(2.15rem, 5.5vw, 3.65rem);
          max-width: 20ch;
        }
        .perspective-article--column .perspective-header__title {
          font-size: clamp(2.25rem, 5vw, 3.45rem);
          max-width: 22ch;
          margin-inline: auto;
          text-align: center;
        }
        .perspective-header__line {
          display: block;
        }
        .perspective-header__line--soft {
          font-weight: 480;
          font-style: italic;
          color: rgba(10, 10, 10, 0.72);
        }
        .perspective-header__standfirst {
          margin: 1.35rem 0 0;
          max-width: 36rem;
          font-size: 1.15rem;
          font-style: italic;
          line-height: 1.5;
          letter-spacing: -0.015em;
          color: rgba(10, 10, 10, 0.55);
        }
        .perspective-article--column .perspective-header__standfirst {
          margin-inline: auto;
          text-align: center;
        }

        .perspective-cta {
          margin-top: clamp(3rem, 8vw, 4.5rem);
          padding: 1.75rem 0;
          border-top: 1px solid rgba(10, 10, 10, 0.1);
          max-width: 32rem;
        }
        .perspective-cta__text {
          margin: 0;
          font-size: var(--ot-text-base);
          line-height: 1.55;
          color: rgba(10, 10, 10, 0.55);
        }
        .perspective-cta__btn {
          margin-top: 1.25rem;
          font-weight: 650;
          letter-spacing: 0.02em;
        }

        .perspective-sources {
          margin-top: 2.5rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(10, 10, 10, 0.08);
          max-width: 40rem;
        }
        .perspective-sources__title {
          margin: 0;
          font-size: var(--ot-text-xs);
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.4);
        }
        .perspective-sources__list {
          margin: 1rem 0 0;
          padding-left: 1.15rem;
          font-size: 0.875rem;
          line-height: 1.55;
          color: rgba(10, 10, 10, 0.55);
        }
        .perspective-sources__list a {
          color: ${BLUE};
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .perspective-sources__note {
          color: rgba(10, 10, 10, 0.42);
        }
        .perspective-sources__evidence {
          margin: 1.25rem 0 0;
          font-size: var(--ot-text-sm);
          line-height: 1.5;
          color: rgba(10, 10, 10, 0.4);
        }
      `}</style>
    </article>
  );
}
