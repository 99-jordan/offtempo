import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { PerspectiveArticle } from "@/data/perspectives";
import type { PerspectiveCta } from "@/data/perspective-ctas";
import { LeadForm } from "@/components/site/LeadForm";
import { SITE } from "@/lib/site-config";
import { articleFullTitle } from "@/lib/perspective-article";

import { OT } from "@/lib/offtempo-palette";
const BLUE = OT.blueDeep;

export function PerspectiveCtaPage({
  article,
  cta,
}: {
  article: PerspectiveArticle;
  cta: PerspectiveCta;
}) {
  const sourcePage = `/perspectives/${article.slug}/next`;

  return (
    <div className="perspective-next">
      <Link
        to="/perspectives/$slug"
        params={{ slug: article.slug }}
        className="perspective-next__back"
      >
        ← Back to essay
      </Link>

      <p className="perspective-next__from">
        From: <span>{articleFullTitle(article)}</span>
      </p>

      <h1 className="perspective-next__headline">{cta.page.headline}</h1>
      {cta.page.subhead ? <p className="perspective-next__subhead">{cta.page.subhead}</p> : null}
      <p className="perspective-next__body">{cta.page.body}</p>
      {cta.page.detail ? <p className="perspective-next__detail">{cta.page.detail}</p> : null}

      {cta.enquiryOnly ? null : (
        <div className="perspective-next__actions">
          <a href={SITE.stripePaymentLink} className="perspective-next__primary ot-pill-cta ot-pill-cta--electric">
            {SITE.reviewOffer} — {SITE.price}
            <ArrowRight className="h-4 w-4" />
          </a>
          <p className="perspective-next__or">or request via the form</p>
        </div>
      )}

      <div className="perspective-next__form">
        <LeadForm sourcePage={sourcePage} variant="editorial" />
      </div>

      <style>{`
        .perspective-next__back {
          display: inline-block;
          margin-bottom: 2rem;
          font-size: 0.8125rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: rgba(10, 10, 10, 0.45);
          text-decoration: none;
        }
        .perspective-next__back:hover {
          color: ${BLUE};
        }
        .perspective-next__from {
          margin: 0;
          font-size: 0.8125rem;
          color: rgba(10, 10, 10, 0.42);
        }
        .perspective-next__from span {
          font-weight: 600;
          color: rgba(10, 10, 10, 0.55);
        }
        .perspective-next__headline {
          margin: 1.25rem 0 0;
          max-width: 16ch;
          font-family: var(--font-display);
          font-size: clamp(2.25rem, 5.5vw, 3.5rem);
          font-weight: 650;
          line-height: 1.05;
          letter-spacing: -0.04em;
        }
        .perspective-next__subhead {
          margin: 1rem 0 0;
          max-width: 32rem;
          font-size: 1.1rem;
          font-style: italic;
          line-height: 1.45;
          color: rgba(10, 10, 10, 0.52);
        }
        .perspective-next__body,
        .perspective-next__detail {
          margin: 1.25rem 0 0;
          max-width: 36rem;
          font-size: 1.02rem;
          line-height: 1.65;
          color: rgba(10, 10, 10, 0.58);
        }
        .perspective-next__actions {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(10, 10, 10, 0.1);
        }
        .perspective-next__primary {
          padding: 0.85rem 1.5rem;
          font-size: 0.875rem;
          font-weight: 650;
        }
        .perspective-next__or {
          margin: 1rem 0 0;
          font-size: 0.8125rem;
          color: rgba(10, 10, 10, 0.4);
        }
        .perspective-next__form {
          margin-top: 2.5rem;
          max-width: 32rem;
        }
      `}</style>
    </div>
  );
}
