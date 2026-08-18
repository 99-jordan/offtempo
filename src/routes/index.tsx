import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { LeadForm } from "@/components/site/LeadForm";
import { ResultsList } from "@/components/site/ResultsList";
import { SelectedTransformations } from "@/components/site/SelectedTransformations";
import { MouseGlowSection } from "@/components/site/MouseGlowSection";
import { SITE } from "@/lib/site-config";

const TITLE = "LocalEdge — Digital Presence Consultancy";
const DESCRIPTION =
  "LocalEdge transforms how ambitious founder-led businesses are represented, understood and chosen online. Digital Presence Review from £495.";

/** Strong per-section palettes — used for accents and cursor glow. */
const GLOW = {
  hero: ["#0066FF", "#00E5FF", "#7B61FF"] as const,
  shift: ["#FF3D00", "#FF8A00", "#FFD600"] as const,
  begin: ["#C026FF", "#FF2D6A", "#7B61FF"] as const,
  start: ["#00E676", "#00C2FF", "#39FF14"] as const,
};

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
          name: "LocalEdge",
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

const RESULTS = [
  { title: "Greater trust", tagline: "Credibility that reads before the conversation." },
  { title: "Clearer positioning", tagline: "Who you are for—made unmistakable." },
  { title: "Better first impressions", tagline: "The market sees quality, not approximation." },
  { title: "Easier AI understanding", tagline: "Structured so people and machines get you right." },
  { title: "Increased visibility", tagline: "Found when it matters—accurately represented." },
  { title: "More qualified enquiries", tagline: "Attention from the right clients, not noise." },
  { title: "Stronger digital presence", tagline: "One coherent presence. Deliberate, not accidental." },
  { title: "Active digital conversion", tagline: "Attention turned into enquiry, booking, sale or partnership." },
] as const;

const SHIFTS = [
  "Unclear positioning becomes unmistakable.",
  "Fragmented representation becomes coherent.",
  "Weak first impressions become decisive.",
  "Invisible businesses become understood—and chosen.",
] as const;

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* 01 — Hero · electric blue */}
        <MouseGlowSection
          colors={GLOW.hero}
          className="!border-t-0 bg-[#070B14]"
        >
          <div className="fade-up max-w-3xl pb-2 pt-24 sm:py-8 sm:pt-28">
            <p
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em]"
              style={{ color: "#5B8CFF" }}
            >
              {SITE.category}
            </p>
            <h1 className="mt-5 text-[2.75rem] font-semibold leading-[1.02] tracking-tight text-white sm:mt-6 sm:text-6xl lg:text-[4.25rem]">
              Local<span style={{ color: "#0066FF" }}>Edge</span>
            </h1>
            <p className="mt-7 max-w-2xl text-xl font-semibold leading-snug tracking-tight text-white sm:mt-10 sm:text-3xl lg:text-[2.15rem]">
              {SITE.tagline}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:mt-12 sm:flex-row">
              <a
                href="#start"
                className="inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                style={{ background: "#0066FF" }}
              >
                Start a Presence Review
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/approach"
                className="inline-flex min-h-12 touch-manipulation items-center justify-center border border-white/80 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Read the approach
              </a>
            </div>
          </div>
        </MouseGlowSection>

        {/* 02 — Results · electric blue pills (no cursor glow) */}
        <section className="border-t border-border bg-[#F4F1EC] text-[#0a0a0a]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <p
              className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em]"
              style={{ color: "#0066FF" }}
            >
              Results
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight text-black sm:text-4xl">
              What changes.
            </h2>
            <div className="mt-14">
              <ResultsList items={RESULTS} />
            </div>
          </div>
        </section>

        <SelectedTransformations />

        {/* 03 — The shift · orange / amber */}
        <MouseGlowSection colors={GLOW.shift} className="bg-[#140A04]">
          <p
            className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em]"
            style={{ color: "#FF8A00" }}
          >
            The shift
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Strong businesses are still poorly represented online.
          </h2>
          <ul className="mt-14 border-t border-white/15">
            {SHIFTS.map((line, i) => (
              <li
                key={line}
                className="grid gap-3 border-b border-white/15 py-7 sm:grid-cols-[3rem_1fr] sm:gap-8"
              >
                <span className="text-sm tabular-nums" style={{ color: "#FF8A00" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{line}</p>
              </li>
            ))}
          </ul>
        </MouseGlowSection>

        {/* 04 — Begin · violet / magenta */}
        <MouseGlowSection id="review" colors={GLOW.begin} className="bg-[#120816]">
          <p
            className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em]"
            style={{ color: "#C026FF" }}
          >
            Begin
          </p>
          <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Two clear steps.
          </h2>

          <div className="mt-14 border-t border-white/15">
            <div className="grid gap-4 border-b border-white/15 py-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-sm" style={{ color: "#FF2D6A" }}>
                  01
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {SITE.reviewOffer}
                </h3>
                <p className="mt-3 text-base text-white/60">
                  Fixed scope. Presence Index. Priority findings. Recommended path.
                </p>
              </div>
              <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {SITE.price}
              </p>
            </div>

            <div className="grid gap-4 border-b border-white/15 py-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-sm" style={{ color: "#C026FF" }}>
                  02
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {SITE.transformationOffer}
                </h3>
                <p className="mt-3 text-base text-white/60">
                  Full engagement. Scoped by diagnosis. Priced by proposal.
                </p>
              </div>
              <p className="text-lg font-medium text-white/55">By proposal</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.stripePaymentLink}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              style={{ background: "#C026FF" }}
            >
              Start the Review — {SITE.price}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/approach"
              className="inline-flex items-center justify-center border border-white/80 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              How the work is done
            </a>
          </div>
        </MouseGlowSection>

        {/* 05 — Start · electric green / cyan */}
        <MouseGlowSection id="start" colors={GLOW.start} className="bg-[#04140C]">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p
                className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "#00E676" }}
              >
                Start
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Request a Presence Review.
              </h2>
              <p className="mt-8 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Tell us the business.
                <br />
                We show you the presence.
              </p>
              <ul className="mt-10 space-y-3 text-sm text-white/55">
                <li>
                  <a href="/approach" className="underline underline-offset-4 hover:text-white">
                    The approach
                  </a>
                </li>
                <li>
                  <a
                    href="/sample-audit"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    Sample report
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-sm border border-white/10 bg-black/25 sm:backdrop-blur-sm">
              <LeadForm sourcePage="/" />
            </div>
          </div>
        </MouseGlowSection>
      </main>
      <Footer />
    </div>
  );
}
