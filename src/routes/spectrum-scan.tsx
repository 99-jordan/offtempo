import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { SpectrumBars, type Band } from "@/components/site/SpectrumBars";
import { ScanForm } from "@/components/site/ScanForm";

const TITLE = "Free Spectrum Scan: hear how your brand comes across — OffTempo";
const DESCRIPTION =
  "A free scan that plays your brand back as a sound bar: harmony, tempo, volume and echo, the four levers that decide whether buyers and AI pick you, plus the revenue you're not making yet.";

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

/**
 * Sample result for a fictional brand. Four levers decide whether buyers and AI
 * pick a brand; the fifth bar is the revenue nobody has tuned into yet.
 * Built from a brand-positioning review plus 72 AI answers
 * (12 buyer questions × ChatGPT, Claude and Google's AI × search on and off).
 */
const SAMPLE: readonly Band[] = [
  { label: "Harmony", sub: "same story everywhere", measure: "AI descriptions match how the brand describes itself", hits: 11, total: 19 },
  { label: "Tempo", sub: "up to date", measure: "key facts are current across the site, profiles and AI answers", hits: 9, total: 12 },
  { label: "Volume", sub: "trusted sources", measure: "cited sources are press, awards or experts backing the brand", hits: 4, total: 46 },
  { label: "Echo", sub: "others recommend you", measure: "mentions point to reviews or recommendations", hits: 6, total: 19 },
  { label: "Untapped revenue", sub: "not played yet", measure: "likely revenue routes in use", hits: 1, total: 4, hidden: true },
];

/** What each bar measures, in plain words. */
const BARS = [
  ["Harmony", "Same story everywhere", "Your site, profiles, press and AI answers all say the same, clear thing about what you do and who it's for."],
  ["Tempo", "Up to date", "What's out there about you is current. Old prices, old services and old news put you out of time."],
  ["Volume", "Trusted sources", "Press, awards, directories and experts that buyers and AI trust are backing you."],
  ["Echo", "Others recommend you", "Customers and partners repeat your name where buyers and AI can hear it."],
  ["Untapped revenue", "Our speciality", "Partners, commission models, new audiences and pairings you haven't tried. This is the bar most scans miss."],
] as const;

const STEPS = [
  ["01", "You tell us", "Your website, what you sell, and who you lose deals to. Two minutes."],
  [
    "02",
    "We listen from the outside",
    "We review how your brand is positioned, then ask ChatGPT, Claude and Google's AI the questions your buyers ask, and count what comes back.",
  ],
  [
    "03",
    "You get your spectrum",
    "Your sound bar, the counts behind each bar, the untapped revenue most worth chasing, and your first three fixes.",
  ],
] as const;

function SpectrumScan() {
  return (
    <div className="min-h-screen bg-[var(--ot-cream)]">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute right-[-10%] top-[-10%] h-[520px] w-[520px] rounded-full bg-[var(--ot-electric)]/[0.07] blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-[-8%] bottom-[-20%] h-[420px] w-[420px] rounded-full bg-[var(--ot-orange)]/[0.06] blur-3xl"
          />
          <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
            <div>
              <SectionEyebrow tone="purple">Free Spectrum Scan</SectionEyebrow>
              <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--ot-ink)] sm:text-[3.4rem]">
                <span className="font-normal">Hear how your brand</span>
                <br />
                really comes across.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-black/60 sm:text-lg">
                Buyers now ask ChatGPT, Claude and Google's AI who to choose. The Spectrum Scan plays
                your brand back as a sound bar: the four levers that decide whether buyers and AI
                pick you, plus the revenue you're not making yet. Free.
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
            <SpectrumBars
              bands={SAMPLE}
              legend
              caption="Sample result for a fictional brand. Tap a bar to see what we counted."
            />
          </div>
        </section>

        {/* What each bar means */}
        <section className="border-t border-black/10 bg-[#F3EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionEyebrow tone="purple">How to read it</SectionEyebrow>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Four levers that get you picked. One that gets you paid.
            </h2>
            <div className="mt-10 grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-5">
              {BARS.map(([name, plain, q]) => (
                <div key={name} className="bg-[#F3EFE6] p-6 sm:p-7">
                  <p className="text-xl font-semibold tracking-tight text-[var(--ot-ink)]">{name}</p>
                  <p className="mt-1 text-sm font-medium text-black/60">{plain}</p>
                  <p className="mt-3 text-sm leading-relaxed text-black/55">{q}</p>
                </div>
              ))}
            </div>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              <div>
                <dt className="font-semibold text-[var(--ot-electric)]">In tune</dt>
                <dd className="mt-1 text-sm leading-relaxed text-black/55">Tall bar. 60% or more of what we checked is working.</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--ot-orange)]">Off-beat</dt>
                <dd className="mt-1 text-sm leading-relaxed text-black/55">Short bar. 20 to 59% is working. This is slowing you down.</dd>
              </div>
              <div>
                <dt className="font-semibold text-black/50">Silent</dt>
                <dd className="mt-1 text-sm leading-relaxed text-black/55">Barely a bar. Under 20%. Nobody's hearing this part of the business.</dd>
              </div>
            </dl>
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
                Hear how your brand sounds.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/55">
                Free, and you don't need to book a call. Your spectrum, the counts behind it and
                your first three fixes arrive by email within two working days.
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-black/45">
                The free scan is a quick readout. The full scan, with a plan to turn the quiet bars up,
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
