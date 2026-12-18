import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { HomeHero } from "@/components/site/HomeHero";
import { LeadForm } from "@/components/site/LeadForm";
import { ResultsIntro } from "@/components/site/ResultsIntro";
import { ResultsList } from "@/components/site/ResultsList";
import { ShiftList } from "@/components/site/ShiftList";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { SelectedTransformations } from "@/components/site/SelectedTransformations";
import { SITE } from "@/lib/site-config";
import { RESULTS } from "@/data/results";

const TITLE = `${SITE.name} — ${SITE.category}`;
const DESCRIPTION = `${SITE.tagline} ${SITE.audience} Start with a free call.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: SITE.name,
          description: DESCRIPTION,
          areaServed: "United Kingdom",
          founder: { "@type": "Person", name: "Jordan Yussuf" },
          address: {
            "@type": "PostalAddress",
            addressLocality: "London",
            addressCountry: "GB",
          },
        }),
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="home-editorial min-h-screen bg-[var(--ot-cream)] text-[var(--ot-ink)]">
      <Header />
      <main>
        <HomeHero />

        {/* Results — keep confidence, minimal refinement */}
        <section className="relative bg-[var(--ot-cream)]">
          <div className="mx-auto w-full max-w-[min(96vw,82.5rem)] px-5 pb-20 pt-8 sm:px-8 sm:pb-28 sm:pt-10 lg:px-8 lg:pb-32 lg:pt-12">
            <ResultsIntro />
            <div className="mt-10 sm:mt-12 lg:mt-14">
              <ResultsList items={RESULTS} />
            </div>
          </div>
        </section>

        <SelectedTransformations />

        {/* The shift — light editorial, orange entering spatially */}
        <section className="home-shift relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-[20%] top-[12%] h-[480px] w-[480px] rounded-full bg-[var(--ot-orange)]/[0.1] blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-[15%] bottom-[8%] h-[360px] w-[360px] rounded-full bg-[var(--ot-blue-deep)]/[0.06] blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-28 lg:py-32">
            <div className="mx-auto max-w-3xl">
              <SectionEyebrow tone="rosewood" className="mt-0">
                The shift
              </SectionEyebrow>
              <h2 className="mt-5 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
                Strong businesses still lose momentum in how they show up.
              </h2>
            </div>

            <ShiftList />
          </div>
        </section>

        {/* Begin — editorial pricing spread */}
        <section id="review" className="home-begin relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute left-[55%] top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--ot-blue-deep)]/[0.06] blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
            <SectionEyebrow tone="purple">Start here</SectionEyebrow>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Three clear steps.
            </h2>

            <div className="mt-16 border-t border-black/10">
              <div className="grid gap-6 border-b border-black/10 py-12 lg:grid-cols-[4rem_1fr_auto] lg:items-start lg:gap-10 lg:py-14">
                <p className="text-5xl font-semibold tabular-nums leading-none text-[var(--ot-blue-deep)] sm:text-6xl">
                  01
                </p>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {SITE.callOffer}
                  </h3>
                  <p className="mt-3 max-w-lg text-base font-medium leading-relaxed text-black/60">
                    Tell us what you're starting. We'll tell you honestly whether we can help.
                  </p>
                  <p className="mt-2 max-w-lg text-base leading-relaxed text-black/50">
                    No pitch deck, no obligation. If a Review isn't the right next step, we'll say
                    so.
                  </p>
                </div>
                <p className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-right">
                  Free
                </p>
              </div>

              <div className="grid gap-6 border-b border-black/10 py-12 lg:grid-cols-[4rem_1fr_auto] lg:items-start lg:gap-10 lg:py-14">
                <p className="text-5xl font-semibold tabular-nums leading-none text-[var(--ot-blue-deep)]/75 sm:text-6xl">
                  02
                </p>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {SITE.reviewOffer}
                  </h3>
                  <p className="mt-3 max-w-lg text-base font-medium leading-relaxed text-black/60">
                    Find the opportunity before you spend on the build.
                  </p>
                  <ul className="mt-3 max-w-lg list-disc space-y-1 pl-5 text-base leading-relaxed text-black/50">
                    <li>A close look at the offer, brand, proof, reach and sales journey</li>
                    <li>Your Momentum Index score, so you can track progress</li>
                    <li>Priority opportunities, including revenue routes you may be missing</li>
                    <li>A recommended path: what to do first, and what to leave</li>
                  </ul>
                </div>
                <div className="lg:text-right">
                  <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{SITE.price}</p>
                  <a
                    href="/sample-audit"
                    className="mt-3 inline-block text-sm font-medium text-black/55 underline underline-offset-4 transition-colors hover:text-[var(--ot-blue-deep)]"
                  >
                    See a sample Review
                  </a>
                </div>
              </div>

              <div className="grid gap-6 border-b border-black/10 py-12 lg:grid-cols-[4rem_1fr_auto] lg:items-start lg:gap-10 lg:py-14">
                <p className="text-5xl font-semibold tabular-nums leading-none text-[var(--ot-blue-deep)]/45 sm:text-6xl">
                  03
                </p>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {SITE.transformationOffer}
                  </h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-black/50">
                    We build what the Review found: the offer, the partners, the site and the sales
                    system. Scoped to what matters, not a menu of services.
                  </p>
                </div>
                <p className="text-lg font-medium text-black/45 lg:text-right">By proposal</p>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href={SITE.bookingLink}
                className="ot-pill-cta ot-pill-cta--call gap-2 px-7 py-3.5 text-sm font-semibold"
              >
                Book a free call
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={SITE.stripePaymentLink}
                className="text-sm font-semibold text-[var(--ot-ink)] underline underline-offset-4 transition-colors hover:text-[var(--ot-blue-deep)]"
              >
                Or start the {SITE.reviewOffer} now ({SITE.price})
              </a>
            </div>
            <p className="mt-6 text-sm text-black/50">
              Not ready to talk?{" "}
              <a
                href="/spectrum-scan"
                className="font-medium text-[var(--ot-ink)] underline underline-offset-4 transition-colors hover:text-[var(--ot-blue-deep)]"
              >
                Run a free Spectrum Scan
              </a>{" "}
              and find out who can really see your business.
            </p>
          </div>
        </section>

        {/* Start — soft editorial enquiry */}
        <section id="start" className="home-start relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-[10%] bottom-0 h-[400px] w-[400px] rounded-full bg-[var(--ot-orange)]/[0.07] blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute right-[-8%] top-[20%] h-[320px] w-[320px] rounded-full bg-[var(--ot-blue-deep)]/[0.05] blur-3xl"
          />

          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
            <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div>
                <SectionEyebrow tone="rosewood">Enquire</SectionEyebrow>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Tell us what you’re starting.
                </h2>
                <p className="mt-8 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                  We’ll find the opportunity
                  <br />
                  and tell you what to build first.
                </p>
                <p className="mt-10 max-w-md text-base leading-relaxed text-black/60">
                  I'm {SITE.founder.split(" ")[0]}. I've built brands, products and marketplaces from
                  nothing, including my own. I work with a few founders at a time, from Islington,
                  London.
                </p>
                <p className="mt-6 text-sm text-black/45">
                  <a
                    href="/perspectives"
                    className="underline underline-offset-4 transition-colors hover:text-[var(--ot-blue-deep)]"
                  >
                    Explore insights
                  </a>
                </p>
              </div>
              <LeadForm sourcePage="/" variant="editorial" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
