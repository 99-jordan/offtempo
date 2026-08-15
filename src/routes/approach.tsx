import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, X, ChevronDown, ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AuditMock } from "@/components/site/AuditMock";
import { SITE } from "@/lib/site-config";

const TITLE = "The approach — LocalEdge";
const DESCRIPTION =
  "How LocalEdge works: The Presence Method™, Digital Presence Transformation, and the Digital Presence Review for ambitious founder-led businesses.";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/approach" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/approach" }],
  }),
  component: Approach,
});

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`border-t border-border ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">{children}</div>
    </section>
  );
}

const PROBLEMS = [
  {
    title: "Unclear positioning",
    body: "The business is competent, but its digital presence does not make clear who it is for, what it stands for, or why it should be chosen.",
  },
  {
    title: "Fragmented representation",
    body: "Website, profiles, content and reputation signals tell slightly different stories—so people and machines struggle to form a coherent view.",
  },
  {
    title: "Weak first impressions",
    body: "Prospective clients decide quickly. If structure, proof and clarity are thin, attention moves to a competitor that feels more established.",
  },
  {
    title: "Invisible to modern discovery",
    body: "Search, local discovery and AI assistants reward businesses that are structured, credible and easy to understand—not those that simply exist online.",
  },
] as const;

const METHOD = [
  [
    "01",
    "Position",
    "Clarify who the business is, who it serves and what it should be known for. Without this, every subsequent improvement is decoration.",
  ],
  [
    "02",
    "Structure",
    "Create a digital foundation that is clear to both people and AI—through information architecture, website structure, experience, metadata and semantic organisation.",
  ],
  [
    "03",
    "Authority",
    "Increase trust through reputation, proof, reviews, content, profiles and the credibility signals that make a business feel established.",
  ],
  [
    "04",
    "Visibility",
    "Improve discoverability across search, AI-assisted research, local discovery and the technical foundations that support them.",
  ],
  [
    "05",
    "Growth",
    "Optimise continuously through conversion improvements, analytics, experimentation and sensible automation—so presence compounds over time.",
  ],
] as const;

const TRANSFORMATION_PHASES = [
  ["Position", "Define the narrative, audience and category authority the business must own."],
  ["Structure", "Rebuild clarity across architecture, pages, metadata and machine-readable organisation."],
  ["Authority", "Strengthen proof, reputation systems and credibility across the surfaces that matter."],
  ["Visibility", "Improve how the business is found and accurately represented in discovery environments."],
  ["Growth", "Install measurement, conversion discipline and a rhythm of continuous improvement."],
] as const;

const REVIEW_INCLUDED = [
  "Presence Index across The Presence Method stages",
  "Priority findings with commercial implication",
  "Evidence from public digital surfaces and discovery checks",
  "Clarity on positioning gaps and structural weaknesses",
  "Recommended Transformation path and sequencing",
  "Written report suitable for founder decision-making",
  "One debrief conversation",
  "No long-term contract",
] as const;

const REVIEW_EXCLUDED = [
  "Full Digital Presence Transformation implementation",
  "Complete website rebuild",
  "Paid media management",
  "Ongoing retainers without a separate agreement",
  "Guaranteed rankings or enquiry volume",
  "Work requiring third-party fees without prior approval",
] as const;

const GOOD_FIT = [
  "You lead a founder-led or principal-led business with ambition beyond a basic online brochure",
  "You want a coherent digital presence, not disconnected channel tactics",
  "You already have a functioning website or digital footprint to improve",
  "You can provide access to relevant accounts when work proceeds",
  "You value strategy, clarity and measured implementation over noise",
  "You understand that stronger presence requires accurate information and ongoing consistency",
] as const;

const BAD_FIT = [
  "You want guaranteed rankings or a fixed volume of leads",
  "You are looking for the cheapest website or a generic marketing package",
  "You want disconnected SEO, content or design work without a unifying strategy",
  "You cannot provide access to the surfaces that need improvement",
  "Your claims, offers or business information cannot be verified",
  "You want misleading tactics, fake reviews or anything that breaches platform rules",
] as const;

const FAQS = [
  [
    "What is a Digital Presence Consultancy?",
    "It is a strategy-led practice focused on how a business is represented, understood and chosen online. LocalEdge does not sell disconnected website, search or content packages. Every engagement follows one methodology: The Presence Method.",
  ],
  [
    "What is the difference between the Review and Transformation?",
    "The Digital Presence Review is a fixed-scope diagnostic. It scores presence across the Method, surfaces priority findings and recommends a path. Digital Presence Transformation is the full engagement that implements the Method end to end. Transformation is scoped and priced by proposal after the Review.",
  ],
  [
    "What is The Presence Method?",
    "It is LocalEdge’s five-stage framework: Position, Structure, Authority, Visibility and Growth. It keeps every project coherent—so work on clarity, trust, discoverability and conversion reinforces the same commercial story.",
  ],
  [
    "Do you sell websites or SEO as standalone services?",
    "No. Structure, discoverability and conversion work may form part of a Transformation, but they are never sold as disconnected products. The offer is transformation of digital presence.",
  ],
  [
    "How does AI understanding fit in?",
    "People increasingly research through AI assistants as well as search. Clear positioning, structured information, consistent proof and accurate representation make a business easier for both people and machines to understand. There is no secret switch that guarantees inclusion in an AI answer.",
  ],
  [
    "Do you guarantee results?",
    "No. Platforms control their own results. LocalEdge guarantees the agreed work, documentation and process—not a particular ranking, traffic volume or enquiry count.",
  ],
  [
    "Will you need access to our accounts?",
    "For the Review, much can be assessed from public surfaces. For Transformation, relevant access typically includes the website, analytics and key profiles. Requirements are confirmed before work begins.",
  ],
  [
    "What happens after I request a Review?",
    "Jordan will confirm suitability, arrange next steps and, where appropriate, proceed with the £495 Digital Presence Review. Transformation proposals follow only when the Review suggests a clear mandate.",
  ],
] as const;

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] font-medium transition-colors hover:text-accent"
        >
          {q}
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      {open && <p className="max-w-3xl pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>}
    </div>
  );
}

function Approach() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section>
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <p className="eyebrow">Information</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-5xl">
              How LocalEdge works
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              The full methodology, engagement model and practical detail behind the Digital
              Presence Consultancy. For results first, return to the{" "}
              <a href="/" className="underline underline-offset-4 hover:text-foreground">
                home page
              </a>
              .
            </p>
          </div>
        </section>

        <Section>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <h2 className="max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
              Strong businesses are still poorly represented online.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
              Ambition is not the issue. Representation is. When positioning is vague, structure is
              weak and proof is scattered, the market forms an incomplete picture—long before a
              conversation begins.
            </p>
          </div>

          <ol className="mt-14 border-t border-border">
            {PROBLEMS.map((p, i) => (
              <li
                key={p.title}
                className="grid gap-2 border-b border-border py-7 sm:grid-cols-[3rem_1fr_1.5fr] sm:gap-8"
              >
                <span className="text-sm text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[15px] font-semibold">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="method" className="bg-secondary">
          <p className="eyebrow">Methodology</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
            The Presence Method™
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Every LocalEdge engagement follows one coherent process. Not a catalogue of services—a
            single methodology for transforming digital presence.
          </p>

          <ol className="mt-14 border-t border-border">
            {METHOD.map(([n, title, body]) => (
              <li
                key={n}
                className="grid gap-3 border-b border-border py-8 sm:grid-cols-[4rem_10rem_1fr] sm:items-baseline sm:gap-8"
              >
                <span className="text-sm text-accent">{n}</span>
                <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="engagement">
          <p className="eyebrow">Flagship engagement</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
            {SITE.transformationOffer}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            The full application of The Presence Method for businesses ready to change how they are
            represented, understood and chosen. Scope is defined by diagnosis—not by a menu of
            add-ons.
          </p>

          <ol className="mt-12 border-t border-border">
            {TRANSFORMATION_PHASES.map(([title, body], i) => (
              <li
                key={title}
                className="grid gap-2 border-b border-border py-6 sm:grid-cols-[3rem_1fr_1.6fr] sm:gap-8"
              >
                <span className="text-sm text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[15px] font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>

          <p className="mt-8 border-l-2 border-accent bg-accent-soft p-5 text-sm leading-relaxed">
            Digital Presence Transformation is scoped and priced by proposal following a Digital
            Presence Review. There is no public package price for the full engagement.
          </p>
        </Section>

        <Section id="review" className="bg-secondary">
          <div className="mx-auto max-w-3xl border border-border bg-background p-8 sm:p-12">
            <p className="eyebrow">Entry point</p>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">{SITE.reviewOffer}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A fixed-scope diagnostic that scores your presence across The Presence Method, names
              the issues that matter commercially, and recommends whether Transformation is the
              right next step.
            </p>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="text-5xl font-semibold tracking-tight">{SITE.price}</span>
              <span className="text-sm text-muted-foreground">One-time · fixed scope</span>
            </p>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <p className="eyebrow">Included</p>
                <ul className="mt-4 space-y-2.5">
                  {REVIEW_INCLUDED.map((i) => (
                    <li key={i} className="flex gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow">Not included</p>
                <ul className="mt-4 space-y-2.5">
                  {REVIEW_EXCLUDED.map((i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-muted-foreground">
                      <X className="mt-0.5 h-4 w-4 shrink-0" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={SITE.stripePaymentLink}
                className="inline-flex flex-1 items-center justify-center bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                Start the Review — {SITE.price}
              </a>
              <a
                href="/#start"
                className="inline-flex flex-1 items-center justify-center border border-foreground px-6 py-3.5 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Request a conversation
              </a>
            </div>
          </div>
        </Section>

        <Section>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Fictional demonstration</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                See how a Presence Review reads
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                An editorial sample of how LocalEdge turns digital presence into an index, a set of
                priority findings and a recommended Transformation path.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Positioning is competent but commercially indistinct",
                  "Structure makes the offer harder to understand than it should be",
                  "Authority and visibility signals are uneven across surfaces",
                ].map((f) => (
                  <li key={f} className="flex gap-3 border-b border-border pb-3 text-sm">
                    <span className="text-accent">—</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="/sample-audit"
                className="mt-8 inline-flex items-center gap-2 bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                View the sample report
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <AuditMock />
          </div>
        </Section>

        <Section className="bg-secondary">
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">Is this the right fit?</h2>
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
            <div className="bg-background p-8">
              <h3 className="text-lg font-semibold">A strong fit</h3>
              <ul className="mt-5 space-y-3">
                {GOOD_FIT.map((i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-background p-8">
              <h3 className="text-lg font-semibold">Probably not the right fit</h3>
              <ul className="mt-5 space-y-3">
                {BAD_FIT.map((i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section>
          <div className="grid gap-12 md:grid-cols-[220px_1fr] md:items-start">
            <div
              className="flex aspect-[4/5] items-center justify-center border border-border bg-secondary"
              aria-label="Portrait placeholder for Jordan Yussuf"
            >
              <span className="text-4xl font-semibold tracking-tight text-muted-foreground">JY</span>
            </div>
            <div>
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                A founder-led consultancy
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                LocalEdge is led by Jordan Yussuf, a London-based strategist working with
                founder-led businesses that need their digital presence to match the quality of
                their work.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                The practice exists to replace fragmented marketing activity with one coherent
                methodology—so representation, understanding and choice online become deliberate
                rather than accidental.
              </p>
            </div>
          </div>
        </Section>

        <Section id="faqs" className="bg-secondary">
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-10 border-t border-border">
            {FAQS.map(([q, a]) => (
              <Faq key={q} q={q} a={a} />
            ))}
          </div>
        </Section>

        <Section>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Begin with clarity. Transform with intent.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Start with a Digital Presence Review. If Transformation is warranted, you will receive
              a precise proposal—not a catalogue of services.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={SITE.stripePaymentLink}
                className="inline-flex items-center justify-center bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                Start the Review — {SITE.price}
              </a>
              <a
                href="/#start"
                className="inline-flex items-center justify-center border border-foreground px-6 py-3.5 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Request a conversation
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
