import { SITE } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-base font-semibold">
              Local<span className="text-accent">Edge</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Search visibility for independent UK dental clinics.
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
                <a className="hover:text-foreground" href="/#faqs">
                  Privacy
                </a>
              </li>
              <li>
                <a className="hover:text-foreground" href="/#faqs">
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
            AI-generated answers. All healthcare and treatment information must be reviewed and
            approved by the relevant clinic before publication.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            © {year} LocalEdge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
