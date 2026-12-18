import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { SpectrumBars, bandStatusFor, type Band } from "@/components/site/SpectrumBars";
import { ScanForm } from "@/components/site/ScanForm";

const TITLE = "Free Spectrum Scan: is your business on the right frequency? — OffTempo";
const DESCRIPTION =
  "A free readout of how your business comes across to customers, partners, press and AI: where you're in tune, off-beat or silent, the revenue routes you're not using yet, and your first three fixes.";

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

/** Sample result for a fictional brand. Every band is a count. */
const SAMPLE: readonly Band[] = [
  { label: "Customers", measure: "customer checks passed", hits: 8, total: 12 },
  { label: "Partners", measure: "partner checks passed", hits: 1, total: 8 },
  { label: "Press & community", measure: "press and community checks passed", hits: 3, total: 10 },
  { label: "Search & AI", measure: "AI answers name the brand", hits: 19, total: 72 },
  { label: "Hidden frequencies", measure: "likely revenue routes in use", hits: 1, total: 4, hidden: true },
];

/** What each band's count is made of, in plain words. */
const CHECKS: Record<string, string> = {
  Customers: "Is the offer clear in ten seconds, is there a price, is proof there at the moment of choice, is the next step obvious?",
  Partners: "Is there a reason for another business to send you work, terms they can say yes to, and a page that explains it?",
  "Press & community": "Is there a story worth telling, coverage or awards that can be checked, and a community that talks about you?",
  "Search & AI": "Twelve questions your buyers ask, put to ChatGPT, Claude and Google's AI, with search on and off. 72 answers, counted.",
  "Hidden frequencies": "Revenue routes businesses like yours use: partnerships, new segments, packaging, pricing. Which are you playing?",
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
    "Rivals one and two both sell through referral partners. The brand has no partner page or terms, so nobody can send it work. This is the biggest untapped frequency.",
  ],
  [
    "Say your price where people and AI can read it",
    "Not one AI answer could quote a price, and the site makes buyers ask. A plain “from £…” line helps customers decide and lets AI recommend you on price.",
  ],
  [
    "Make “award-winning” checkable",
    "The site says award-winning, but nothing links to the award. Name it, add the year and link to the source, so press, buyers and AI can all verify it.",
  ],
] as const;

const LISTENING = [
  ["Customers", "Do they get what you sell, why you, and what to do next?"],
  ["Partners", "Is there a reason, and an easy way, for other businesses to send you work?"],
  ["Press & community", "Is there a story and proof worth repeating?"],
  ["Search & AI", "When buyers ask Google or an AI who to choose, are you in the answer?"],
  ["Hidden frequencies", "Which revenue routes are you not playing yet?"],
] as const;

const STEPS = [
  ["01", "You tell us", "Your website, what you sell, who buys it, and who you lose deals to. Two minutes."],
  [
    "02",
    "We listen from the outside",
    "We read your business the way each listener meets it: your site, offer, brand, proof, partner pages and press. Then we put twelve buyer questions to ChatGPT, Claude and Google's AI.",
  ],
  [
    "03",
    "You get your spectrum",
    "Each listener marked in tune, off-beat or silent, with the counts behind it, the revenue routes you're not playing yet, and your first three fixes.",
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
                Customers, partners, press and AI all listen to your business, and each hears a
                different range. The Spectrum Scan shows where you're in tune, off-beat or silent
                with each of them, and finds the revenue routes you're not playing yet.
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
                Every listener has its own range. Customers listen for a clear offer and proof.
                Partners listen for a reason to work with you. Press and community listen for a
                story. AI listens for facts it can check. Play outside someone's range and, to them,
                you're silent.
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/60">
                The scan reads two waves. Colour is how clearly your brand and offer show up. Sound
                is how crisply your message lands with each listener. Together they show who hears
                you, who doesn't, and what to change.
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
                  <span className="text-black/50">five listeners, five ranges</span>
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
                <h3 className="text-lg font-semibold tracking-tight">Search & AI: who got recommended instead</h3>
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

        {/* Who's listening */}
        <section className="border-t border-black/10 bg-[#F3EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <SectionEyebrow tone="purple">Who's listening</SectionEyebrow>
            <div className="mt-10 grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-5">
              {LISTENING.map(([name, q]) => (
                <div key={name} className="bg-[#F3EFE6] p-6 sm:p-7">
                  <p className="font-semibold text-[var(--ot-ink)]">{name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-black/55">{q}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-black/50">
              <span className="font-medium text-black/70">In tune</span> means 60% or more of what we
              counted for that listener came through. <span className="font-medium text-black/70">Off-beat</span>{" "}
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
                Hear how your business sounds.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-black/55">
                Free, and you don't need to book a call. Your spectrum, the counts behind it and
                your first three fixes arrive by email within two working days.
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-black/45">
                The free scan is a quick readout. For the full scan and a plan to act on it, there's
                the{" "}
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
