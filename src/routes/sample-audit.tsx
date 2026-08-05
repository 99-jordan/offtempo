import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SITE } from "@/lib/site-config";

const TITLE = "Sample Dental Search Visibility Audit — LocalEdge";
const DESCRIPTION =
  "A fictional demonstration audit showing how LocalEdge identifies dental clinic visibility problems across Google, Maps and AI search, and turns them into practical actions.";

export const Route = createFileRoute("/sample-audit")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/sample-audit" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/sample-audit" }],
  }),
  component: SampleAudit,
});

const SCORES = [
  ["Google Business Profile completeness", 7],
  ["Google Maps and local visibility", 5],
  ["Priority treatment-page quality", 4],
  ["Crawlability and indexing", 8],
  ["Business-information consistency", 6],
  ["Reviews and reputation", 7],
  ["Local authority and directories", 5],
  ["Structured data", 4],
  ["AI visibility and accuracy", 8],
] as const;

const FINDINGS = [
  [
    "Finding 1 — Implant page lacks decision-stage information",
    "The page introduces dental implants but does not clearly explain suitability, the consultation process, indicative treatment stages or commonly asked patient questions.",
    "Restructure the page around patient intent, add approved FAQs and strengthen internal links from relevant pages.",
  ],
  [
    "Finding 2 — Google profile services are incomplete",
    "The clinic profile does not fully reflect the priority services promoted on the website.",
    "Review the clinic's primary and secondary categories, service listings, descriptions and booking links.",
  ],
  [
    "Finding 3 — Invisalign positioning is generic",
    "The Invisalign page uses broad language that does not explain why a patient should choose this clinic over another local provider.",
    "Add clinic-specific process information, practitioner-reviewed answers and clearer consultation next steps.",
  ],
  [
    "Finding 4 — Machine-readable clinic information is limited",
    "Basic website information is present, but relevant structured data is incomplete.",
    "Implement appropriate organisation, local business, service and FAQ markup only where supported by visible page content.",
  ],
  [
    "Finding 5 — AI answers are inconsistent",
    "In fictional test searches, AI assistants understand that the clinic offers general dentistry but do not consistently associate it with implant treatment.",
    "Improve consistency across the clinic website, Google profile and reputable third-party sources. Retest the same prompts over time.",
  ],
] as const;

const PLAN = [
  [
    "Week 1",
    [
      "Confirm clinic details and account access",
      "Complete search and competitor baseline",
      "Agree priority treatments",
    ],
  ],
  [
    "Week 2",
    [
      "Improve Google Business Profile",
      "Update implant treatment page",
      "Correct inconsistent business information",
    ],
  ],
  [
    "Week 3",
    [
      "Update Invisalign page",
      "Add practitioner-reviewed patient FAQs",
      "Implement supported structured data",
    ],
  ],
  [
    "Week 4",
    [
      "Retest priority Google, Maps and AI searches",
      "Introduce the review request and response process",
      "Deliver the final report and 90-day plan",
    ],
  ],
] as const;

function ScoreRow({ label, score }: { label: string; score: number }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border py-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <div className="mt-2 h-1 w-full max-w-sm bg-secondary" aria-hidden="true">
          <div className="h-full bg-accent" style={{ width: `${score * 10}%` }} />
        </div>
      </div>
      <p className="text-sm font-semibold tabular-nums">
        {score}
        <span className="text-muted-foreground">/10</span>
      </p>
    </div>
  );
}

function SampleAudit() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="eyebrow">Sample report</p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
          Sample Dental Search Visibility Audit
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          A fictional demonstration of how LocalEdge identifies visibility problems and turns them
          into practical actions.
        </p>

        <p className="mt-8 border-l-2 border-accent bg-accent-soft p-5 text-sm leading-relaxed">
          This sample uses a fictional clinic named North London Dental Studio. It is not based on a
          real dental practice.
        </p>

        <dl className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2">
          {[
            ["Clinic", "North London Dental Studio"],
            ["Location", "Islington, London"],
            ["Priority treatments", "Dental implants and Invisalign"],
            ["Overall illustrative score", "54/90"],
          ].map(([k, v]) => (
            <div key={k} className="bg-background p-6">
              <dt className="eyebrow">{k}</dt>
              <dd className="mt-2 text-sm font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">Executive summary</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            North London Dental Studio has a technically functional website and a generally positive
            local reputation. However, its implant and Invisalign pages provide limited
            differentiation, several patient questions are unanswered and the clinic's service
            information is not consistently represented across its online profiles. The clinic is
            discoverable, but stronger competitors communicate their treatments more clearly.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">Nine-point scoring</h2>
          <div className="mt-6 border-t border-border">
            {SCORES.map(([label, score]) => (
              <ScoreRow key={label} label={label} score={score} />
            ))}
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            These are illustrative scores for a fictional clinic. They are not live measurements.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">Priority findings</h2>
          <div className="mt-6 space-y-px border border-border bg-border">
            {FINDINGS.map(([title, body, action]) => (
              <article key={title} className="bg-background p-7">
                <h3 className="text-[15px] font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                <p className="mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed">
                  <span className="font-medium">Recommended action: </span>
                  {action}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">30-day action plan</h2>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2">
            {PLAN.map(([week, items]) => (
              <div key={week} className="bg-background p-6">
                <p className="eyebrow">{week}</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {items.map((i) => (
                    <li key={i} className="border-b border-border pb-2 last:border-0">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border border-border bg-secondary p-8">
          <h2 className="text-2xl font-semibold">Want this for your clinic?</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Book a 15-minute visibility review, or start the founding-client sprint at £495 with
            30-day delivery.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.bookingLink}
              className="inline-flex items-center justify-center bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Book a visibility review
            </a>
            <a
              href={SITE.stripePaymentLink}
              className="inline-flex items-center justify-center border border-foreground px-6 py-3.5 text-sm font-medium transition-colors hover:bg-background"
            >
              Start the £495 sprint
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
