import { SITE } from "@/lib/site-config";

export function ApproachFooter() {
  return (
    <footer className="ap-footer">
      <div className="ap-footer__inner">
        <a href="/" className="ap-footer__brand" aria-label={`${SITE.name} home`}>
          {SITE.name}
        </a>
        <p className="ap-footer__tag">Strategic digital presence for ambitious businesses.</p>
        <a href={SITE.bookingLink} className="ap-footer__pill">
          Book a {SITE.price} Review →
        </a>
        <nav aria-label="Footer" className="ap-footer__nav">
          <a href="/">Home</a>
          <a href="/approach">Approach</a>
          <a href="/angles">Capabilities</a>
          <a href="/perspectives">Insights</a>
        </nav>
      </div>
      <p className="ap-footer__legal">
        {SITE.name} does not guarantee revenue, rankings, lead volume or specific commercial
        outcomes. Recommendations rest on available evidence and professional judgement. © 2026{" "}
        {SITE.name}.
      </p>
    </footer>
  );
}
