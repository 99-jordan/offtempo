import { ArrowRight, Check, Compass, Hammer, LineChart, PenTool } from "lucide-react";
import { ApRow } from "@/components/approach/ApRow";
import { SITE } from "@/lib/site-config";

const REVIEW = [
  "In-depth analysis",
  "Clear findings",
  "Prioritised recommendations",
  "Sample report (see above)",
] as const;

const TRANSFORMATION = [
  ["Strategic plan", Compass],
  ["Content & design", PenTool],
  ["Technical development", Hammer],
  ["Measurement & refinement", LineChart],
] as const;

export function ChapterPractice() {
  return (
    <ApRow
      id="chapter-practice"
      tone="light"
      layout="r6"
      num="06"
      label="The practice"
      title="From insight to impact."
      body={
        <p>
          The {SITE.price} Digital Presence Review gives you clarity. If you need more, the Digital
          Presence Transformation turns that insight into action.
        </p>
      }
      link={{ href: "/sample-audit", text: "See what’s included" }}
    >
      <div className="ap-col">
        <p className="ap-price">{SITE.price}</p>
        <h3 className="ap-offer">Digital Presence Review</h3>
        <ul className="ap-checks">
          {REVIEW.map((t) => (
            <li key={t}>
              <Check aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <p className="ap-fine">Fixed scope · written report and debrief.</p>
      </div>

      <div className="ap-col">
        <h3 className="ap-offer ap-offer--spaced">Digital Presence Transformation</h3>
        <p className="ap-fine ap-fine--lead">
          A separately scoped, implementation-focused service — agreed by proposal after the Review.
        </p>
        <ul className="ap-icon-list ap-icon-list--tight">
          {TRANSFORMATION.map(([t, Icon]) => (
            <li key={t}>
              <Icon aria-hidden className="ap-icon-list__icon" />
              <p className="ap-icon-list__title">{t}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="ap-col ap-col--panel">
        <a href={SITE.bookingLink} className="ap-image ap-image--close">
          <p>
            Make your value
            <br />
            unmistakable.
          </p>
          <span className="ap-image__cta">
            Start the Review — {SITE.price}
            <ArrowRight aria-hidden />
          </span>
        </a>
      </div>
    </ApRow>
  );
}
