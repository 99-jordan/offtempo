import { SITE } from "@/lib/site-config";

export function ApproachFooter() {
  return (
    <footer className="ap-footer">
      <div className="ap-footer__inner">
        <a href="/" className="ap-footer__brand" aria-label={`${SITE.name} home`}>
          {SITE.name}
        </a>
        <p className="ap-footer__tag">{SITE.tagline}</p>
        <a href={SITE.bookingLink} className="ap-footer__pill">
          Start the {SITE.reviewOffer} — {SITE.price} →
        </a>
        <nav aria-label="Footer" className="ap-footer__nav">
          <a href="/">Home</a>
          <a href="/approach">Approach</a>
          <a href="/angles">What we build</a>
          <a href="/perspectives">Insights</a>
        </nav>
      </div>
      <p className="ap-footer__legal">
        © 2026 {SITE.name}.{" "}
        <a className="underline underline-offset-2 hover:text-white" href="/legal/terms-of-business">
          Terms of business
        </a>{" "}
        ·{" "}
        <a className="underline underline-offset-2 hover:text-white" href="/legal/privacy">
          Privacy
        </a>{" "}
        ·{" "}
        <a className="underline underline-offset-2 hover:text-white" href="/legal/cookies">
          Cookies
        </a>{" "}
        ·{" "}
        <a className="underline underline-offset-2 hover:text-white" href="/legal">
          Legal
        </a>
      </p>
    </footer>
  );
}
