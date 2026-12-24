import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { useState } from "react";
import { Prism, PrismReadout } from "@/components/site/Prism";
import { PrismPhone } from "@/components/site/PrismPhone";
import { SpectrumWaves } from "@/components/site/SpectrumWaves";
import { BookCall } from "@/components/site/BookCall";
import { SITE } from "@/lib/site-config";

const TITLE = "The Spectrum Scan: who can see your business? — OffTempo";
const DESCRIPTION =
  "Shine a business through a prism and it splits into seven colours, from product through to the sale and the revenue you're not making yet. The Spectrum Scan is how we find what's dark, then build it.";

export const Route = createFileRoute("/spectrum-scan")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/spectrum-scan" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/spectrum-scan" }],
  }),
  component: SpectrumScan,
});

const STEPS = [
  [
    "01",
    "We talk",
    "A free 30-minute call about your business: what you sell, who buys it and where it's stuck.",
  ],
  [
    "02",
    "We shine a light through it",
    "In Blind Spot we run the full scan across all seven colours, ask ChatGPT, Claude and Google's AI the questions your buyers ask, and model the revenue routes hiding in the dark.",
  ],
  [
    "03",
    "We light it up",
    "Full Spectrum builds your strongest route from product to sales. Lighthouse keeps every colour lit.",
  ],
] as const;

function SpectrumHero() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="scan-hero" data-dark-band>
      <div className="scan-hero__art" aria-hidden={false}>
        <Prism active={active} onActive={setActive} />
        <PrismPhone active={active} onActive={setActive} />
      </div>
      <div className="scan-hero__inner">
        <div className="scan-hero__copy">
          <p className="scan-hero__eyebrow">The Spectrum Scan</p>
          <h1 className="scan-hero__title">
            <span>Who can</span>
            <br />
            see your business?
          </h1>
          <p className="scan-hero__lede">
            We look at your business from product through to the sale, the team behind each part,
            and the revenue you're not making yet. Then we build what's missing.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <BookCall className="scan-hero__cta">
              Book a free call
              <ArrowRight className="h-4 w-4" />
            </BookCall>
            <p className="text-sm text-white/55">30 minutes. No pitch deck, no obligation.</p>
          </div>
        </div>
        <div className="scan-hero__readout">
          <PrismReadout active={active} onActive={setActive} />
          <p className="scan-hero__note">Sample result for a fictional brand. Hover or tap a colour to read it.</p>
        </div>
      </div>
    </section>
  );
}

function SpectrumScan() {
  return (
    <div className="min-h-screen bg-[var(--ot-cream)]">
      <Header />
      <main>
        <SpectrumHero />

        {/* Who can see you */}
        <section className="border-t border-black/10">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
              <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Product to sale, and the money beyond it.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-black/60">
                Red to indigo runs from your product through to the sale. Violet carries the most energy:
                your biggest untapped revenue. In every colour we also look at the team: who owns it,
                and how its problems are actually getting fixed. Each wave is as tall as that part of
                the business comes through.
              </p>
            </div>
            <div className="mt-12">
              <SpectrumWaves />
            </div>
            <p className="mt-6 text-sm text-black/45">
              Bright: 60% or more of what we checked comes through. Faint: 20 to 59%. Dark: under
              20%. Sample shown for a fictional brand.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-black/10">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionEyebrow>How it works</SectionEyebrow>
            <div className="mt-10 border-t border-black/10">
              {STEPS.map(([n, title, body]) => (
                <div
                  key={n}
                  className="grid gap-4 border-b border-black/10 py-9 lg:grid-cols-[4rem_1fr] lg:gap-10"
                >
                  <p className="text-4xl font-semibold tabular-nums leading-none text-[var(--ot-blue-deep)] sm:text-5xl">
                    {n}
                  </p>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
                    <p className="mt-2 max-w-xl text-base leading-relaxed text-black/55">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form */}
        <section id="scan" className="relative overflow-hidden border-t border-black/10">
          <div
            aria-hidden
            className="pointer-events-none absolute left-[60%] top-0 h-[460px] w-[460px] rounded-full bg-[var(--ot-electric)]/[0.06] blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionEyebrow tone="purple">Start here</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              See your full spectrum.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-black/55">
              The full scan is part of Blind Spot ({SITE.price}), and the full fee comes off Full
              Spectrum if you carry on. It starts with a free 30-minute call.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <BookCall className="ot-pill-cta ot-pill-cta--call gap-2 px-7 py-3.5 text-sm font-semibold">
                Book a free call
                <ArrowRight className="h-4 w-4" />
              </BookCall>
              <a
                href="/#review"
                className="tap-link text-sm font-semibold text-[var(--ot-ink)] underline underline-offset-4 transition-colors hover:text-[var(--ot-blue-deep)]"
              >
                See what each step includes
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
