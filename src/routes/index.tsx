import { createFileRoute } from "@tanstack/react-router";
import { BookCall } from "@/components/site/BookCall";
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

type OfferRow = {
  name: string;
  promise: string;
  includes: readonly string[];
  guarantee?: string;
  price: string;
  priceNote?: string;
  best?: boolean;
};

/** Step 00: the free way in. Sits above the three paid tiers, so it never reads as a fourth. */
const INTRO_CALL = {
  name: "Intro call",
  promise: "30 minutes on your business: what you sell, who buys it and where it's stuck.",
  includes: [
    "An honest view of whether we can help",
    "Which step fits, if any",
    "No pitch deck, no obligation",
  ],
  price: "Free",
} as const;

/** The three tiers, 01 to 03. */
const OFFER_ROWS: readonly OfferRow[] = [
  {
    name: SITE.reviewOffer,
    promise: "We find the revenue you can't see from inside.",
    includes: [
      "The full Spectrum Scan: product through to the sale, the team behind it, and the revenue you're missing",
      "Every stage of your pipeline reviewed against the others",
      "The revenue routes hiding in the gaps, each one modelled: who pays, the price, the margin, the size of the prize",
      "A 90-day plan you can run yourself",
      `The full fee comes off ${SITE.transformationOffer} if you move up within 30 days`,
    ],
    guarantee: "If we don't find a route worth more than the fee, you get your money back.",
    price: SITE.price,
    priceNote: "One-off, 2 to 3 weeks",
  },
  {
    name: SITE.transformationOffer,
    promise: "We build your strongest route, from product to sales.",
    includes: [
      `${SITE.reviewOffer} included`,
      "A project charter before you start: what we deliver, the targets we work towards, what's out of scope",
      "Built end to end across product, offer, marketing and sales",
      "Your Spectrum Scan fixes, launch assets and 30 days of aftercare",
    ],
    guarantee:
      "Month one is paid. After that, stop if you don't believe in it. Everything in the charter is delivered by day 90, or we keep working free until it is.",
    price: SITE.buildPrice,
    priceNote: "A month, for 90 days",
    best: true,
  },
  {
    name: SITE.partnerOffer,
    promise: "We keep watch over every pipeline and keep the edges sharp.",
    includes: [
      "A monthly review of every pipeline, stage against stage, with a scorecard",
      "One new revenue route every quarter",
      "Optional share of the revenue from routes we build, in place of part of the fee",
      "Pause any time after the first 90 days",
    ],
    price: SITE.partnerPrice,
    priceNote: "A month",
  },
];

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
              Start free. Build from there.
            </h2>

            <div className="mt-12 grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 border-t border-black/10 py-6 lg:grid-cols-[4rem_minmax(0,1fr)_auto] lg:gap-x-10">
              <p className="text-xl font-semibold tabular-nums leading-none text-[var(--ot-blue-deep)] sm:text-2xl">
                00
              </p>
              <h3 className="text-lg font-semibold tracking-tight">{INTRO_CALL.name}</h3>
              <p className="text-lg font-semibold tracking-tight sm:text-xl">{INTRO_CALL.price}</p>
              <div className="col-span-3 mt-2 lg:col-span-1 lg:col-start-2 lg:mt-1.5">
                <p className="text-[0.95rem] font-medium leading-relaxed text-black/60">
                  {INTRO_CALL.promise}
                </p>
                <ul className="mt-2 flex list-none flex-col gap-x-6 gap-y-1 text-sm leading-relaxed text-black/60 md:flex-row md:flex-wrap">
                  {INTRO_CALL.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 border-t border-black/10 lg:mt-6">
              {OFFER_ROWS.map((row, i) => (
                <div
                  key={row.name}
                  className={`grid gap-6 border-b border-black/10 py-12 lg:grid-cols-[4rem_1fr_auto] lg:items-start lg:gap-10 lg:py-14${
                    row.best ? " home-offer--best -mx-5 px-5 sm:-mx-8 sm:px-8" : ""
                  }`}
                >
                  <p
                    className="text-5xl font-semibold tabular-nums leading-none text-[var(--ot-blue-deep)] sm:text-6xl"
                    style={{ opacity: [1, 0.8, 0.6][i] }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div>
                    {row.best ? (
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ot-electric)]">
                        Best value
                      </p>
                    ) : null}
                    <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{row.name}</h3>
                    <p className="mt-3 max-w-lg text-base font-medium leading-relaxed text-black/60">
                      {row.promise}
                    </p>
                    <ul className="mt-3 max-w-lg list-disc space-y-1 pl-5 text-base leading-relaxed text-black/50">
                      {row.includes.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    {SITE.showGuarantees && row.guarantee ? (
                      <p className="mt-4 max-w-lg text-sm font-medium leading-relaxed text-[var(--ot-ink)]">
                        {row.guarantee}
                      </p>
                    ) : null}
                  </div>
                  <div className="lg:text-right">
                    <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{row.price}</p>
                    {row.priceNote ? (
                      <p className="mt-2 text-sm font-medium text-black/50">{row.priceNote}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-black/60">
              <span className="font-semibold text-[var(--ot-ink)]">Founding places.</span> Our first{" "}
              {SITE.foundingPlaces} clients pay a lower fee in exchange for a share of the revenue we
              build together. {SITE.foundingPlaces} places, then they're gone.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <BookCall className="ot-pill-cta ot-pill-cta--call gap-2 px-7 py-3.5 text-sm font-semibold">
                Book a free call
                <ArrowRight className="h-4 w-4" />
              </BookCall>
              <a
                href="/spectrum-scan"
                className="tap-link text-sm font-semibold text-[var(--ot-ink)] underline underline-offset-4 transition-colors hover:text-[var(--ot-blue-deep)]"
              >
                See how the Spectrum Scan works
              </a>
            </div>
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
                    className="tap-link underline underline-offset-4 transition-colors hover:text-[var(--ot-blue-deep)]"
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
