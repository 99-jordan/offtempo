import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { Prism } from "@/components/site/Prism";
import { SpectrumWaves } from "@/components/site/SpectrumWaves";
import { ScanForm } from "@/components/site/ScanForm";

const TITLE = "Free Spectrum Scan: who can hear your business? — OffTempo";
const DESCRIPTION =
  "Shine your business through a prism and it splits into seven colours, from what happens inside to the biggest revenue you're not making yet. A free scan of which come through bright, faint or dark.";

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
  ["01", "You tell us", "Your website, what you sell, and who you lose deals to. Two minutes."],
  [
    "02",
    "We shine a light through it",
    "We look at your business the way each audience meets it, and ask ChatGPT, Claude and Google's AI the questions your buyers ask. Every colour is a count, not a hunch.",
  ],
  [
    "03",
    "You get your spectrum",
    "All seven colours marked bright, faint or dark, the counts behind them, the violet routes most worth chasing, and your first three fixes.",
  ],
] as const;

function SpectrumScan() {
  return (
    <div className="min-h-screen bg-[var(--ot-cream)]">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
            <div>
              <SectionEyebrow tone="purple">Free Spectrum Scan</SectionEyebrow>
              <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--ot-ink)] sm:text-[3.4rem]">
                <span className="font-normal">Who can</span>
                <br />
                hear your business?
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-black/60 sm:text-lg">
                Shine your business through a prism and it splits into seven colours: from what
                happens inside, out to the biggest revenue you're not making yet. The scan shows
                which come through bright, which are faint, and which are dark.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#scan"
                  className="ot-pill-cta ot-pill-cta--ink gap-2 px-7 py-3.5 text-sm font-semibold"
                >
                  Run my free scan
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="text-sm text-black/45">No call needed. Results by email.</p>
              </div>
            </div>
            <Prism caption="Sample result for a fictional brand. Tap a colour to read it." />
          </div>
        </section>

        {/* Who can hear you */}
        <section className="border-t border-black/10">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
              <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Seven colours. Seven audiences.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-black/60">
                Red light has long, slow waves: that's what's closest to you, the inside of the
                business. Violet has the shortest waves and carries the most energy, just like your
                biggest untapped revenue. Each wave below is as tall as that colour comes through.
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
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <SectionEyebrow tone="purple">Run your scan</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                See your full spectrum.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/55">
                Free, and you don't need to book a call. Your spectrum, the counts behind it and
                your first three fixes arrive by email within two working days.
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-black/45">
                The free scan is a quick readout. The full scan, with a plan to brighten the dark colours,
                is the{" "}
                <a
                  href="/#review"
                  className="font-medium text-[var(--ot-ink)] underline underline-offset-4 hover:text-[var(--ot-blue-deep)]"
                >
                  OffTempo Review
                </a>
                .
              </p>
            </div>
            <ScanForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
