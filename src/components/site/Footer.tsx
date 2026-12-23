import { SITE } from "@/lib/site-config";
import { LEGAL, LEGAL_DOCS } from "@/lib/legal-config";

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
                src={SITE.logoBlend ? SITE.logoEchoDark : SITE.logoEcho}
                alt={SITE.name}
                className={`h-9 w-auto max-w-[11.5rem] object-contain object-left${SITE.logoBlend ? " ot-logo-blend" : ""}`}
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
                  Book a free call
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
                <a className="hover:text-foreground" href="/angles">
                  What we build
                </a>
              </li>
              <li>
                <a className="hover:text-foreground" href="/spectrum-scan">
                  The Spectrum Scan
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
          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
          >
            {LEGAL_DOCS.slice(1).map((d) => (
              <a key={d.href} className="hover:text-foreground" href={d.href}>
                {d.label}
              </a>
            ))}
          </nav>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            © {year} {LEGAL.entityName || SITE.name}. All rights reserved.
            {LEGAL.entityName ? (
              <>
                {" "}
                {SITE.name} is a trading name of {LEGAL.entityName}
                {LEGAL.companyNumber
                  ? `, registered in ${LEGAL.registeredIn}, company number ${LEGAL.companyNumber}`
                  : ""}
                {LEGAL.address
                  ? `. ${LEGAL.entityType === "company" ? "Registered office" : "Address"}: ${LEGAL.address}`
                  : ""}
                .
              </>
            ) : null}{" "}
            <a className="underline underline-offset-4 hover:text-foreground" href="/legal">
              Company and legal information
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
