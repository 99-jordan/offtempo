import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { SpectrumBars, bandStatusFor, type Band } from "@/components/site/SpectrumBars";
import { ScanForm } from "@/components/site/ScanForm";

const TITLE = "Free Spectrum Scan: is your business on the right frequency? — OffTempo";
const DESCRIPTION =
  "A free first look at your business from the outside: brand, marketing, sales and search read as light and sound, where you're in tune, off-beat or silent, and the revenue routes you're not playing yet.";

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

/** Sample result for a fictional brand. One band per thing OffTempo builds, plus the routes not played yet. */
const SAMPLE: readonly Band[] = [
  { label: "Brand & positioning", wave: "Colour", measure: "brand and positioning checks passed", hits: 8, total: 12 },
  { label: "Marketing engine", wave: "Volume", measure: "marketing checks passed", hits: 4, total: 10 },
  { label: "Sales & pipeline", wave: "Tempo", measure: "sales and pipeline checks passed", hits: 1, total: 8 },
  { label: "Digital & AI search", wave: "Range", measure: "AI answers name the brand", hits: 19, total: 72 },
  { label: "Hidden frequencies", measure: "likely revenue routes in use", hits: 1, total: 4, hidden: true },
];

/** What each band's count is made of, in plain words. */
const CHECKS: Record<string, string> = {
  "Brand & positioning":
    "Can a stranger tell what you sell, who it's for and why you, in ten seconds? Does the brand look as good as the work?",
  "Marketing engine":
    "Are you reaching buyers on a steady rhythm, on the channels they use, with something worth their attention?",
  "Sales & pipeline":
    "Does interest turn into conversations and deals: a clear way to enquire, follow-up that happens, a price, a proposal?",
  "Digital & AI search":
    "Can Google and AI find you, understand you and recommend you? Twelve buyer questions to ChatGPT, Claude and Google's AI, with search on and off: 72 answers, counted.",
  "Hidden frequencies":
    "Routes businesses like yours make money from: partners, new audiences, packaging, pricing, pairings. Which are you playing?",
};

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
    "Open a partner route",
    "Rivals one and two both sell through partners who bring them customers. The brand has no partner offer or terms, so nobody can send it work. This is the biggest untapped frequency.",
  ],
  [
    "Put follow-up on a rhythm",
    "Enquiries get one reply and then nothing. A simple follow-up sequence and a stated price would turn more of the interest the brand already has into sales.",
  ],
  [
    "Make “award-winning” checkable",
    "The site says award-winning, but nothing links to the award. Name it, add the year and link to the source, so buyers, press and AI can all verify it.",
  ],
] as const;

/** What the scan reads: the four things OffTempo builds, in light and sound, plus the routes not played yet. */
const BANDS = [
  ["Colour", "Brand & positioning", "How clear, vivid and distinct the brand and offer look, or how muted and generic."],
  ["Volume", "Marketing engine", "How far and how steadily your message carries to the people who should hear it."],
  ["Tempo", "Sales & pipeline", "How quickly and reliably interest becomes a conversation, then a sale."],
  ["Range", "Digital & AI search", "Whether Google and AI tools can find you, understand you and recommend you."],
  ["Hidden frequencies", "Revenue routes", "The partners, audiences and income streams nobody is tuned into yet."],
] as const;

/** Salt Atlas, read band by band. Facts as on the homepage card; no revenue figures. */
const SALT_ATLAS = [
  ["Hidden frequencies", "A surf travel marketplace with no supply. The route nobody had played was partners: sustainable surf operators around the world, signed one by one."],
  ["Brand & positioning", "Built the commercial models and redesigned the site so travellers and partners could see exactly what Salt Atlas offers."],
  ["Marketing engine", "Co-led the marketing: the site, Meta campaigns and social."],
  ["Sales & pipeline", "Built the partner sales system: timed follow-ups, media permissions and commission structures."],
] as const;

const STEPS = [
  ["01", "You tell us", "Your website, what you sell, who buys it, and who you lose deals to. Two minutes."],
  [
    "02",
    "We listen from the outside",
    "We read your business the way a buyer or partner meets it: brand, offer, marketing, the path from enquiry to sale, and how Google and AI describe you. Then we look for the routes you're not playing.",
  ],
  [
    "03",
    "You get your spectrum",
    "Each band marked in tune, off-beat or silent, with the counts behind it, the two or three untapped routes most worth chasing, and your first three fixes.",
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
                <span className="font-normal">Is your business</span>
                <br />
                on the right frequency?
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-black/60 sm:text-lg">
                We find the opportunity you can't see from inside. The Spectrum Scan is the free
                first look: your brand, marketing, sales and search, read as light and sound, plus
                the revenue routes you're not playing yet.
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
              caption="Sample result for a fictional brand. Tap a band to read it."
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
                Every listener has its own range. Customers listen for a clear offer. Partners listen
                for a reason to work with you. AI listens for facts it can check. A business can
                sound great from inside and still be silent to the people it needs.
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/60">
                The scan listens from the outside, across the four things OffTempo builds, and for
                the frequencies nobody is playing yet. Those are usually where the next revenue is.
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
                  <span className="font-semibold text-[var(--ot-ink)]">Your business</span>
                  <span className="text-black/50">brand, marketing, sales, search, and what's unplayed</span>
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
                    <span className="mt-1 block text-black/45">{CHECKS[band.label]}</span>
                  </dd>
                  <dd className="text-black/45">{bandStatusFor(band)}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 grid gap-10 border-t border-black/10 pt-10 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Digital & AI search: who got recommended instead</h3>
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

        {/* What the scan reads */}
        <section className="border-t border-black/10 bg-[#F3EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionEyebrow tone="purple">What the scan reads</SectionEyebrow>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              The four things we build, in light and sound. And the routes nobody's playing.
            </h2>
            <div className="mt-10 grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-5">
              {BANDS.map(([wave, name, q]) => (
                <div key={wave} className="bg-[#F3EFE6] p-6 sm:p-7">
                  <p className="text-2xl font-semibold tracking-tight text-[var(--ot-ink)]">{wave}</p>
                  <p className="mt-1 text-sm font-medium text-black/60">{name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-black/55">{q}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-black/50">
              <span className="font-medium text-black/70">In tune</span> means 60% or more of what we
              counted for that band came through. <span className="font-medium text-black/70">Off-beat</span>{" "}
              is 20 to 59%. <span className="font-medium text-black/70">Silent</span> is under 20%.
            </p>
          </div>
        </section>

        {/* Salt Atlas */}
        <section className="border-t border-black/10">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <SectionEyebrow>The scan in practice</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Salt Atlas: the frequency nobody was playing.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-black/60">
                Jordan joined Salt Atlas as a founding member, found where it could make money, then
                built everything behind it. In five weeks it reached 45 partners, six figures in booking
                enquiries and its first commission.
              </p>
              <a
                href="/#transformations"
                className="mt-6 inline-block text-sm font-semibold text-[var(--ot-ink)] underline underline-offset-4 hover:text-[var(--ot-blue-deep)]"
              >
                See the work
              </a>
            </div>
            <ul className="border-t border-black/10">
              {SALT_ATLAS.map(([band, body]) => (
                <li key={band} className="grid gap-2 border-b border-black/10 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <p className="text-sm font-semibold text-[var(--ot-ink)]">{band}</p>
                  <p className="text-sm leading-relaxed text-black/60">{body}</p>
                </li>
              ))}
            </ul>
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
                Hear how your business sounds.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/55">
                Free, and you don't need to book a call. Your spectrum, the counts behind it and
                your first three fixes arrive by email within two working days.
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-black/45">
                The free scan is a quick readout. The full scan, with a plan to retune the business,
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
