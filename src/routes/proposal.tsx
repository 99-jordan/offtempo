import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site-config";

const TITLE = "Sprint proposal template — LocalEdge";
const DESCRIPTION =
  "A print-friendly Dental Search Visibility Sprint proposal template for independent UK dental clinics.";

export const Route = createFileRoute("/proposal")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/proposal" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/proposal" }],
  }),
  component: Proposal,
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 border-t border-border pt-8">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function Proposal() {
  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-background print:bg-white">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-3 border border-border bg-secondary p-4">
          <p className="text-xs text-muted-foreground">
            Editable proposal template — replace the bracketed placeholders before sending.
          </p>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-accent px-4 py-2 text-xs font-medium text-accent-foreground"
          >
            Print or save as PDF
          </button>
        </div>

        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="text-base font-semibold">
              Local<span className="text-accent">Edge</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Search visibility for independent UK dental clinics
            </p>
          </div>
          <div className="text-right text-xs text-muted-foreground">
            <p>{SITE.founder}</p>
            <p>{SITE.location}</p>
            <p>{SITE.contactEmail}</p>
            <p className="mt-1">{today}</p>
          </div>
        </header>

        <h1 className="mt-10 text-3xl font-semibold leading-tight">
          Dental Search Visibility Sprint — proposal
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Prepared for [Clinic name], [Clinic town] · Prepared by Jordan Yussuf
        </p>

        <Block title="1. Summary">
          <p>
            [Clinic name] wishes to be found more easily by prospective patients searching for
            [priority treatment one] and [priority treatment two] in [clinic town]. This proposal
            sets out a fixed-scope, 30-day sprint to audit and improve how the clinic appears across
            Google Search, Google Maps, its own website and AI-assisted search tools.
          </p>
        </Block>

        <Block title="2. Objectives">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Improve the completeness and accuracy of the clinic's local search presence.</li>
            <li>Strengthen the two priority treatment pages for patient decision-making.</li>
            <li>Make clinic information consistent and machine-readable.</li>
            <li>Establish a practical, compliant review request and response process.</li>
          </ul>
        </Block>

        <Block title="3. Scope of work">
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Visibility baseline across Google, Maps and AI-assisted searches.</li>
            <li>Google Business Profile review and improvement.</li>
            <li>Improvements to up to two priority treatment pages.</li>
            <li>Local search signal and business-information consistency review.</li>
            <li>Patient-question content (approved FAQs).</li>
            <li>Technical foundations: indexing, metadata, internal links, structured data.</li>
            <li>Reviews and reputation process.</li>
            <li>Competitor comparison against the strongest visible local clinics.</li>
            <li>AI search accuracy checks.</li>
            <li>Final report with before-and-after summary and a 90-day plan.</li>
          </ol>
        </Block>

        <Block title="4. Out of scope">
          <p>
            Complete website redesign, paid advertising, unlimited new pages, ongoing monthly SEO,
            and any work requiring additional third-party software or directory fees without prior
            approval.
          </p>
        </Block>

        <Block title="5. Timeline">
          <ul className="space-y-1.5">
            <li>Week 1 — Kickoff, access, baseline and competitor review.</li>
            <li>Week 2 — Google Business Profile and first priority treatment page.</li>
            <li>Week 3 — Second priority treatment page, FAQs and structured data.</li>
            <li>Week 4 — Retesting, review process and final report.</li>
          </ul>
        </Block>

        <Block title="6. Investment">
          <p className="text-foreground">
            <span className="text-2xl font-semibold">£495</span> one-time, founding-client rate. No
            long-term contract. Includes 14 days of post-delivery email support.
          </p>
        </Block>

        <Block title="7. What we need from the clinic">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Access to the clinic website content management system.</li>
            <li>Manager access to the Google Business Profile.</li>
            <li>Access to analytics tools, where available.</li>
            <li>A named contact for clinical approval of treatment content.</li>
          </ul>
        </Block>

        <Block title="8. Assumptions and limitations">
          <p>
            Search platforms control their own results. LocalEdge does not guarantee rankings,
            traffic, enquiries or inclusion in AI-generated answers. All healthcare and treatment
            information must be reviewed and approved by the clinic before publication.
          </p>
        </Block>

        <Block title="9. Acceptance">
          <div className="mt-4 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">Signed for [Clinic name]</p>
              <div className="mt-10 border-b border-border" />
              <p className="mt-2 text-xs text-muted-foreground">Name, role and date</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Signed for LocalEdge</p>
              <div className="mt-10 border-b border-border" />
              <p className="mt-2 text-xs text-muted-foreground">Jordan Yussuf, date</p>
            </div>
          </div>
        </Block>

        <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          LocalEdge · {SITE.location} · {SITE.contactEmail}
        </p>
      </div>
    </div>
  );
}
