import { SITE } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="/" className="inline-flex items-center" aria-label={`${SITE.name} home`}>
              <img src={SITE.logo} alt={SITE.name} className="logo-fire h-8 w-auto" />
            </a>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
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
            <p className="mt-2">
              <a className="underline underline-offset-4 hover:text-accent" href={`mailto:${SITE.contactEmail}`}>
                {SITE.contactEmail}
              </a>
            </p>
          </div>

          <div className="text-sm">
            <p className="eyebrow">More</p>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>
                <a className="hover:text-foreground" href="/approach#faqs">
                  Privacy
                </a>
              </li>
              <li>
                <a className="hover:text-foreground" href="/approach#faqs">
                  Terms
                </a>
              </li>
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
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
            LocalEdge does not guarantee search rankings, traffic, enquiries or inclusion in
            AI-generated answers. Recommendations are grounded in evidence and professional
            judgement; outcomes depend on starting position, competition and ongoing consistency.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            © {year} LocalEdge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
