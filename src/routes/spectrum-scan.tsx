import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { SpectrumBars, bandStatus, type Band } from "@/components/site/SpectrumBars";
import { ScanForm } from "@/components/site/ScanForm";

const TITLE = "Spectrum Scan: does AI recommend you? — OffTempo";
const DESCRIPTION =
  "A free check of how ChatGPT, Claude and Google's AI answer the questions your buyers ask: whether they name you, how they describe you, who they pick instead, and the first three fixes.";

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

/** Sample result for a fictional brand: 12 buyer questions × 3 AIs × search on/off = 72 answers. */
const SAMPLE: readonly Band[] = [
  { label: "Presence", measure: "answers name the brand", hits: 19, total: 72 },
  { label: "Clarity", measure: "mentions describe it correctly", hits: 13, total: 19 },
  { label: "Reviews", measure: "mentions point to its reviews", hits: 3, total: 19 },
  { label: "Press & awards", measure: "cited sources are press or awards about it", hits: 2, total: 46 },
  { label: "Directories", measure: "cited sources are directories it's listed in", hits: 10, total: 46 },
  { label: "Price", measure: "mentions give a price", hits: 0, total: 19 },
];


/** Hearing ranges in Hz, drawn on a log scale from 10 Hz to 200 kHz. */
const LISTENERS = [
  ["People", "about 20 Hz to 20 kHz", 20, 20000],
  ["Dogs", "up to about 45 kHz", 67, 45000],
  ["Bats", "well past 100 kHz", 2000, 120000],
] as const;

function logPos(hz: number) {
  const min = Math.log10(10);
  const max = Math.log10(200000);
  return ((Math.log10(hz) - min) / (max - min)) * 100;
}

const RIVALS = [
  ["Rival one", 41],
  ["Rival two", 33],
  ["Rival three", 12],
] as const;

const FIXES = [
  [
    "Say your price where AI can read it",
    "Not one answer could quote a price, so the AIs sent price-led buyers to rivals that publish one. A plain “from £…” line on the site fixes that.",
  ],
  [
    "Get into the two directories AI trusts for your category",
    "Rival one is listed in both of the directories cited most often. The brand is in neither.",
  ],
  [
    "Make “award-winning” checkable",
    "The site says award-winning, but nothing links to the award. Name it, add the year and link to the source, so the claim can be verified.",
  ],
] as const;

const LEVERS = [
  ["Presence", "When buyers ask who to choose, are you in the answer at all?"],
  ["Clarity", "When you are named, is the signal crisp? Is what you do described correctly?"],
  ["Reviews", "Do the AIs lean on your reviews, or on a rival's?"],
  ["Press & awards", "Is there coverage or recognition the machines can cite?"],
  ["Directories", "Are you listed where the AIs go to check a category?"],
  ["Price", "Can the AI tell a buyer what you cost?"],
] as const;

const STEPS = [
  ["01", "You tell us", "Your website, what you sell, who buys it, and who you lose deals to. Two minutes."],
  [
    "02",
    "We ask the machines",
    "Twelve questions your buyers really ask, put to ChatGPT, Claude and Google's AI, with web search on and off. That's 72 answers, read and counted.",
  ],
  [
    "03",
    "You get your spectrum",
    "Each lever in tune, off-beat or silent, the counts behind it, who the AIs picked instead, the sources they cited, and your first three fixes.",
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
                <span className="font-normal">When buyers ask AI who to choose,</span>
                <br />
                does it name you?
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-black/60 sm:text-lg">
                More buyers now ask ChatGPT, Claude and Google's AI before they reach your site. We
                ask them the questions your buyers ask, count what comes back, and show you where
                you're in tune, off-beat or silent.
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
              caption="Sample result for a fictional brand: 12 buyer questions, 3 AIs, search on and off, 72 answers. Tap a band to read it."
            />
          </div>
        </section>

        {/* Listeners */}
        <section className="border-t border-black/10">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Dogs hear what we can't. So do bats. So does AI.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-black/60">
                Every listener has its own range. AI tunes into a few frequencies: a clear account of
                what you do, claims it can check, reviews and press it trusts, and the directories
                it reads. Say the right thing outside that range and, to the machine, you're silent.
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/60">
                The Spectrum Scan measures how strong and how crisp your signal is on each of those
                frequencies, so you know what AI hears, what it misses, and how to speak its language.
              </p>
            </div>
            <ul className="self-center">
              {LISTENERS.map(([who, range, lo, hi]) => (
                <li key={who} className="border-b border-black/10 py-4 first:border-t">
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-semibold text-[var(--ot-ink)]">{who}</span>
                    <span className="text-black/50">{range}</span>
                  </div>
                  <div className="relative mt-3 h-1.5 bg-black/[0.06]" aria-hidden>
                    <div
                      className="absolute inset-y-0 bg-[var(--ot-ink)]/70"
                      style={{ left: `${logPos(lo)}%`, width: `${logPos(hi) - logPos(lo)}%` }}
                    />
                  </div>
                </li>
              ))}
              <li className="border-b border-black/10 py-4">
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-semibold text-[var(--ot-ink)]">AI</span>
                  <span className="text-black/50">what it can read, check and cite</span>
                </div>
                <div className="spx-range mt-3 h-1.5" aria-hidden />
              </li>
            </ul>
          </div>
        </section>

        {/* Sample spectrum */}
        <section className="border-t border-black/10">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionEyebrow>What the sample found</SectionEyebrow>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Every band is a count you can check.
            </h2>

            <dl className="spectrum__counts mt-10">
              {SAMPLE.map((band) => (
                <div key={band.label} className="spectrum__count">
                  <dt>{band.label}</dt>
                  <dd>
                    <span className="font-semibold tabular-nums text-[var(--ot-ink)]">
                      {band.hits} of {band.total}
                    </span>{" "}
                    {band.measure}
                  </dd>
                  <dd className="text-black/45">{bandStatus(band.hits, band.total)}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 grid gap-10 border-t border-black/10 pt-10 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Who the AIs picked instead</h3>
                <ul className="mt-5 space-y-4">
                  {RIVALS.map(([name, hits]) => (
                    <li key={name}>
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="font-medium text-[var(--ot-ink)]">{name}</span>
                        <span className="tabular-nums text-black/50">named in {hits} of 72</span>
                      </div>
                      <div className="mt-2 h-1 w-full bg-black/[0.06]" aria-hidden>
                        <div
                          className="h-full bg-[var(--ot-ink)]/70"
                          style={{ width: `${(hits / 72) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                  <li>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-medium text-[var(--ot-electric)]">The brand</span>
                      <span className="tabular-nums text-black/50">named in 19 of 72</span>
                    </div>
                    <div className="mt-2 h-1 w-full bg-black/[0.06]" aria-hidden>
                      <div className="h-full bg-[var(--ot-electric)]" style={{ width: `${(19 / 72) * 100}%` }} />
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">First three fixes</h3>
                <ol className="mt-5 space-y-6">
                  {FIXES.map(([title, body], i) => (
                    <li key={title} className="grid grid-cols-[2rem_1fr] gap-2">
                      <span className="text-sm font-semibold tabular-nums text-[var(--ot-electric)]">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="font-medium text-[var(--ot-ink)]">{title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-black/55">{body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* What we listen for */}
        <section className="border-t border-black/10 bg-[#F3EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionEyebrow tone="purple">The frequencies AI tunes into</SectionEyebrow>
            <div className="mt-10 grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
              {LEVERS.map(([name, q]) => (
                <div key={name} className="bg-[#F3EFE6] p-6 sm:p-7">
                  <p className="font-semibold text-[var(--ot-ink)]">{name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-black/55">{q}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-black/50">
              <span className="font-medium text-black/70">In tune</span> means the lever shows up in
              60% or more of what we counted. <span className="font-medium text-black/70">Off-beat</span>{" "}
              is 20 to 59%. <span className="font-medium text-black/70">Silent</span> is under 20%.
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
                Hear how the machines hear you.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/55">
                Free, and you don't need to book a call. Your spectrum, the counts behind it and
                your first three fixes arrive by email within two working days.
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-black/45">
                Want the whole business looked at, not just how AI sees it? That's the{" "}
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
