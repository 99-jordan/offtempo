import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search,
  MapPin,
  Globe,
  Star,
  Sparkles,
  Check,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AuditMock } from "@/components/site/AuditMock";
import { LeadForm } from "@/components/site/LeadForm";
import { SITE } from "@/lib/site-config";

const TITLE = "LocalEdge — Search visibility for UK dental clinics";
const DESCRIPTION =
  "LocalEdge helps independent UK dental clinics be easier to find in Google, Maps and AI search. A 30-day Search Visibility Sprint for £495.";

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
          address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
        }),
      },
    ],
  }),
  component: Landing,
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
    title: "Incomplete local presence",
    body: "Your Google Business Profile may not fully represent your treatments, location, opening hours or booking options.",
  },
  {
    title: "Weak treatment pages",
    body: "Important services may have generic or limited pages that do not properly answer patient questions.",
  },
  {
    title: "Inconsistent information",
    body: "Search engines and AI tools can encounter conflicting business details across your website, profiles and directories.",
  },
  {
    title: "Unclear competitive position",
    body: "Without testing real patient searches, it is difficult to know where competitors are outperforming you.",
  },
];

const DELIVERABLES = [
  ["Visibility baseline", "Test how the clinic currently appears across important Google, Maps and AI-assisted searches."],
  ["Google Business Profile review", "Improve relevant categories, services, descriptions, links, images, booking information and profile completeness."],
  ["Priority treatment-page improvements", "Improve up to two commercially important treatment pages, such as implants, Invisalign, veneers or emergency dentistry."],
  ["Local search signals", "Review the clarity and consistency of the clinic's name, contact information, location, opening hours and service areas."],
  ["Patient-question content", "Create or improve useful FAQs based on actual treatment and booking questions."],
  ["Technical foundations", "Review indexing, page titles, metadata, internal links, mobile experience and relevant structured data."],
  ["Reviews and reputation process", "Create a practical system for requesting and responding to patient reviews without using incentives or fake reviews."],
  ["Competitor comparison", "Compare the clinic with the strongest visible local competitors and identify meaningful gaps."],
  ["AI search checks", "Test whether major AI assistants can accurately understand the clinic, its treatments and its location."],
  ["Final report", "Provide a clear before-and-after summary, completed actions and a recommended 90-day plan."],
] as const;

const CHECKLIST = [
  "Google Business Profile completeness",
  "Google Maps and local-search visibility",
  "Priority treatment-page quality",
  "Website crawlability and indexing",
  "Business-information consistency",
  "Review quality, quantity and recency",
  "Local authority and relevant directory presence",
  "Structured data and machine-readable information",
  "AI search visibility and factual accuracy",
];

const PROCESS = [
  ["01", "Initial review", "We confirm the clinic location, priority treatments and commercial goals."],
  ["02", "Visibility audit", "We test relevant searches, review the clinic's profiles and compare the strongest local competitors."],
  ["03", "Implementation", "We complete the agreed priority improvements across the website, Google profile and supporting search signals."],
  ["04", "Final report", "You receive a record of what changed, what we learned and the recommended next steps."],
] as const;

const INCLUDED = [
  "One dental clinic location",
  "One kickoff call",
  "Full nine-point visibility audit",
  "Google Business Profile review",
  "Improvements to up to two priority treatment pages",
  "Local and AI search checks",
  "Competitor comparison",
  "Implementation of agreed priority actions",
  "Final report and 90-day recommendations",
  "14 days of post-delivery email support",
  "No long-term contract",
];

const EXCLUDED = [
  "Complete website redesign",
  "Paid advertising",
  "Unlimited new pages",
  "Ongoing monthly SEO",
  "Guaranteed rankings or lead volume",
  "Work requiring additional third-party software or directory fees without prior approval",
];

const GOOD_FIT = [
  "You operate an independent UK dental clinic",
  "You want more visibility for private or high-value treatments",
  "You already have a functioning website",
  "You can provide access to the necessary website and Google accounts",
  "You want a focused implementation rather than a long agency contract",
  "You understand that meaningful search improvement requires accurate information and ongoing consistency",
];

const BAD_FIT = [
  "You require guaranteed rankings",
  "You want hundreds of generic AI-written articles",
  "You are looking for a full website rebuild within the £495 sprint",
  "You cannot provide access to the relevant clinic accounts",
  "Your clinic information, services or professional claims cannot be verified",
  "You want fake reviews, misleading content or tactics that breach platform rules",
];

const FAQS = [
  ["What is AI search visibility?", "AI search visibility refers to how accurately and prominently a business is represented when people use tools such as ChatGPT, Gemini or Perplexity to research local services. It does not replace conventional SEO. Clear website content, accurate business information, reputable sources and a strong local presence remain essential."],
  ["Is this different from normal SEO?", "The sprint combines established local and technical SEO work with checks designed to understand how AI-assisted search tools interpret the clinic. There is no secret switch that guarantees inclusion in an AI answer."],
  ["Do you guarantee first-page rankings?", "No. Search platforms control their own results and no responsible provider can guarantee a specific ranking. LocalEdge guarantees the agreed work, documentation and implementation process—not a particular position."],
  ["Is this only an audit?", "No. The sprint begins with an audit but also includes the agreed priority implementation work within the stated scope."],
  ["Will you need access to our accounts?", "Usually, yes. Relevant access may include the clinic website, Google Business Profile and analytics tools. Access requirements will be confirmed before work begins."],
  ["Can you rebuild our website?", "A full redesign is not included in the £495 sprint. Larger website or development projects can be quoted separately where appropriate."],
  ["How quickly will we see results?", "Some profile and website changes can appear quickly, while broader search improvements may take longer. Timing depends on the clinic's starting position, competition and how search platforms process changes."],
  ["Do we need an ongoing monthly contract?", "No. The founding-client sprint is a one-time project. Ongoing support can be discussed after delivery but is not required."],
  ["Can you work with multiple clinic locations?", "The £495 sprint covers one location. Multi-location groups require a separate scope and proposal."],
  ["What happens after payment?", "Jordan will contact the clinic to arrange the kickoff, confirm access requirements and agree the two priority treatments."],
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

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section>
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="fade-up">
              <p className="eyebrow">Search visibility for dental clinics</p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-[3.4rem]">
                Be easier to find—in Google, Maps and AI search.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                LocalEdge helps independent dental clinics improve how they appear when prospective
                patients search for treatments online. We identify what is holding your clinic back,
                implement the highest-impact improvements and show you exactly what changed.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE.bookingLink}
                  className="inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                >
                  Book a 15-minute visibility review
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/sample-audit"
                  className="inline-flex items-center justify-center border border-foreground px-6 py-3.5 text-sm font-medium transition-colors hover:bg-secondary"
                >
                  See a sample audit
                </a>
              </div>
              <p className="mt-5 text-xs text-muted-foreground">
                Founding-client sprint: £495 · 30-day delivery · No long-term contract
              </p>
            </div>

            <div className="fade-up">
              <AuditMock />
            </div>
          </div>
        </section>

        {/* Clarity strip */}
        <div className="border-y border-border bg-secondary">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-4">
              {[
                [Search, "Google Search"],
                [MapPin, "Google Maps"],
                [Globe, "Clinic website"],
                [Star, "Reviews"],
                [Sparkles, "AI assistants"],
              ].map(([Icon, label]) => {
                const I = Icon as typeof Search;
                return (
                  <li key={label as string} className="flex items-center gap-2 text-sm font-medium">
                    <I className="h-4 w-4 text-accent" />
                    {label as string}
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
              Patients no longer search in one place. Your clinic information needs to be clear,
              useful and consistent wherever they look.
            </p>
          </div>
        </div>

        {/* Problem */}
        <Section>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <h2 className="max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
              A strong clinic can still be difficult to discover.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
              A prospective patient may search Google, open Maps, compare reviews, visit two clinic
              websites and ask an AI assistant for recommendations before making contact. If your
              treatment information is thin, inconsistent or difficult to understand, another clinic
              may be presented first.
            </p>
          </div>

          <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="bg-background p-7 transition-colors hover:bg-surface">
                <h3 className="text-[15px] font-semibold">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Offer */}
        <Section id="whats-included" className="bg-secondary">
          <p className="eyebrow">What's included</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
            The 30-day Dental Search Visibility Sprint
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            A focused implementation sprint for one dental clinic location. This is not a report that
            leaves you with another list of jobs. The sprint includes the audit, priority
            improvements and a clear record of what was completed.
          </p>

          <ol className="mt-12 border-t border-border">
            {DELIVERABLES.map(([title, body], i) => (
              <li
                key={title}
                className="grid gap-2 border-b border-border py-6 sm:grid-cols-[3rem_1fr_1.4fr] sm:gap-6"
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
            The sprint focuses on the highest-impact work achievable within 30 days. It does not
            include a complete website rebuild or unlimited content production.
          </p>
        </Section>

        {/* Nine-point checklist */}
        <Section>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            The nine areas we inspect
          </h2>
          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {CHECKLIST.map((item, i) => (
              <div key={item} className="bg-background p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-sm font-medium">{item}</h3>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-1 flex-1 bg-secondary" aria-hidden="true" />
                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    Scored 0–10
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Each area is assessed for accuracy, completeness, competitiveness and the patient
            experience. The score is a diagnostic framework, not a claim that search rankings can be
            reduced to one universal number.
          </p>
        </Section>

        {/* Sample audit teaser */}
        <Section className="bg-secondary">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Fictional demonstration — not a real clinic</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                See what the audit actually looks like
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                The sample shows how LocalEdge turns broad search-marketing language into a practical
                list of issues, evidence and actions.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "The implant page does not answer several high-intent patient questions",
                  "The clinic's services are incompletely represented on its Google profile",
                  "AI-assisted searches describe the clinic inconsistently",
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
                View the fictional sample audit
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <AuditMock />
          </div>
        </Section>

        {/* Process */}
        <Section id="process">
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            A simple four-step process
          </h2>
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-4">
            {PROCESS.map(([n, title, body]) => (
              <div key={n} className="bg-background p-7">
                <p className="text-sm text-accent">{n}</p>
                <h3 className="mt-4 text-[15px] font-semibold">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            You retain control of your website, profiles, content and accounts throughout the
            process.
          </p>
        </Section>

        {/* Pricing */}
        <Section id="pricing" className="bg-secondary">
          <div className="mx-auto max-w-3xl border border-border bg-background p-8 sm:p-12">
            <p className="eyebrow">Founding-client offer</p>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Dental Search Visibility Sprint
            </h2>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="text-5xl font-semibold tracking-tight">£495</span>
              <span className="text-sm text-muted-foreground">One-time payment</span>
            </p>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <p className="eyebrow">Included</p>
                <ul className="mt-4 space-y-2.5">
                  {INCLUDED.map((i) => (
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
                  {EXCLUDED.map((i) => (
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
                Start the sprint — £495
              </a>
              <a
                href={SITE.bookingLink}
                className="inline-flex flex-1 items-center justify-center border border-foreground px-6 py-3.5 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Book a visibility review first
              </a>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Not sure whether the sprint is suitable? Book the short review first. There is no
              obligation to purchase.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.16em] text-accent">
              Limited founding-client availability
            </p>
          </div>
        </Section>

        {/* Fit */}
        <Section>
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

        {/* Founder */}
        <Section className="bg-secondary">
          <div className="grid gap-12 md:grid-cols-[220px_1fr] md:items-start">
            <div
              className="flex aspect-[4/5] items-center justify-center border border-border bg-background"
              aria-label="Portrait placeholder for Jordan Yussuf"
            >
              <span className="text-4xl font-semibold tracking-tight text-muted-foreground">JY</span>
            </div>
            <div>
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                A practical, founder-led service
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                LocalEdge is led by Jordan Yussuf, a London-based digital builder working across web
                design, search visibility, customer journeys and AI-enabled business systems.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Jordan created the Dental Search Visibility Sprint to give independent clinics a
                clear, contained way to improve their online presence without immediately committing
                to a large agency retainer.
              </p>
            </div>
          </div>
        </Section>

        {/* Lead form */}
        <Section id="request-review">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                Request a visibility review
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                Tell us about your clinic and the treatments you most want prospective patients to
                find.
              </p>
            </div>
            <LeadForm sourcePage="/" />
          </div>
        </Section>

        {/* FAQs */}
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

        {/* Final CTA */}
        <Section>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Find out what prospective patients are seeing.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Start with a focused review of how your clinic appears across Google, Maps, your
              website and AI-assisted search.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={SITE.bookingLink}
                className="inline-flex items-center justify-center bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                Book a visibility review
              </a>
              <a
                href={SITE.stripePaymentLink}
                className="inline-flex items-center justify-center border border-foreground px-6 py-3.5 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Start the £495 sprint
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
