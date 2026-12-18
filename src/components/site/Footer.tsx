import { SITE } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();
  const hasEmail = Boolean(SITE.contactEmail);
  const hasLinkedIn = Boolean(SITE.linkedIn);

  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="/" className="inline-flex items-center" aria-label={`${SITE.name} home`}>
              <img
                src={SITE.logoEcho}
                alt={SITE.name}
                className="h-9 w-auto max-w-[11.5rem] object-contain object-left"
              />
            </a>
            <p className="mt-1 text-sm uppercase tracking-[0.14em] text-muted-foreground">
              {SITE.category}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE.tagline}
            </p>
          </div>

          <div className="text-sm">
            <p className="eyebrow">Contact</p>
            <p className="mt-3">{SITE.founder}</p>
            <p className="text-muted-foreground">{SITE.location}</p>
            {hasEmail ? (
              <p className="mt-2">
                <a
                  className="underline underline-offset-4 hover:text-accent"
                  href={`mailto:${SITE.contactEmail}`}
                >
                  {SITE.contactEmail}
                </a>
              </p>
            ) : (
              <p className="mt-2">
                <a className="underline underline-offset-4 hover:text-accent" href="/#start">
                  Request an {SITE.reviewOffer}
                </a>
              </p>
            )}
          </div>

          <div className="text-sm">
            <p className="eyebrow">More</p>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>
                <a className="hover:text-foreground" href="/#transformations">
                  Work
                </a>
              </li>
              <li>
                <a className="hover:text-foreground" href="/approach">
                  Approach
                </a>
              </li>
              <li>
                <a className="hover:text-foreground" href="/angles">
                  Capabilities
                </a>
              </li>
              <li>
                <a className="hover:text-foreground" href="/spectrum-scan">
                  Free Spectrum Scan
                </a>
              </li>
              <li>
                <a className="hover:text-foreground" href="/perspectives">
                  Insights
                </a>
              </li>
              {hasLinkedIn ? (
                <li>
                  <a
                    className="hover:text-foreground"
                    href={SITE.linkedIn}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    LinkedIn
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {SITE.name} does not guarantee revenue, rankings, lead volume or specific commercial
            outcomes. Recommendations are grounded in available evidence and professional judgement;
            outcomes depend on the business, market and execution environment.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            © {year} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}