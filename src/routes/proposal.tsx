import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site-config";

const TITLE = "Digital Presence Transformation proposal — LocalEdge";
const DESCRIPTION =
  "A print-friendly Digital Presence Transformation proposal template structured around The Presence Method.";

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
            <p className="mt-1 text-xs text-muted-foreground">{SITE.category}</p>
          </div>
          <div className="text-right text-xs text-muted-foreground">
            <p>{SITE.founder}</p>
            <p>{SITE.location}</p>
            <p>{SITE.contactEmail}</p>
            <p className="mt-1">{today}</p>
          </div>
        </header>

        <h1 className="mt-10 text-3xl font-semibold leading-tight">
          {SITE.transformationOffer} — proposal
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Prepared for [Business name], [Town] · Prepared by Jordan Yussuf
        </p>

        <Block title="1. Summary">
          <p>
            [Business name] wishes to strengthen how it is represented, understood and chosen
            online—particularly for [primary offer / audience] among [ideal clients] in [market].
            This proposal sets out a Digital Presence Transformation engagement structured around{" "}
            {SITE.method}, following findings from the Digital Presence Review dated [review date].
          </p>
        </Block>

        <Block title="2. Objectives">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Clarify positioning: who the business is for and what it should be known for.</li>
            <li>Establish structural clarity for people and machines across priority surfaces.</li>
            <li>Strengthen authority and credibility signals at points of decision.</li>
            <li>Improve accurate discoverability and representation in modern research environments.</li>
            <li>Install a practical growth rhythm: conversion clarity, measurement and iteration.</li>
          </ul>
        </Block>

        <Block title="3. Methodology">
          <p className="mb-3">
            All work follows {SITE.method}. Scope is organised as one coherent engagement, not a
            catalogue of disconnected services.
          </p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>
              <span className="text-foreground font-medium">Position</span> — narrative, audience
              and category authority.
            </li>
            <li>
              <span className="text-foreground font-medium">Structure</span> — architecture,
              experience, metadata and semantic organisation.
            </li>
            <li>
              <span className="text-foreground font-medium">Authority</span> — proof, reputation,
              profiles and credibility signals.
            </li>
            <li>
              <span className="text-foreground font-medium">Visibility</span> — discoverability and
              accurate representation across search and AI-assisted research.
            </li>
            <li>
              <span className="text-foreground font-medium">Growth</span> — conversion, analytics,
              experimentation and sensible automation.
            </li>
          </ol>
        </Block>

        <Block title="4. Scope of work">
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Apply Review findings to a Transformation roadmap with clear sequencing.</li>
            <li>Position: define and embed the owned narrative across priority surfaces.</li>
            <li>Structure: improve information architecture and clarity on agreed pages.</li>
            <li>Authority: strengthen proof, reputation systems and profile consistency.</li>
            <li>Visibility: improve discoverability foundations and representation checks.</li>
            <li>Growth: establish measurement baselines and conversion improvements.</li>
            <li>Final report with completed actions and recommended next cycle.</li>
          </ol>
        </Block>

        <Block title="5. Out of scope">
          <p>
            Work outside the agreed Transformation roadmap; paid media management; unlimited new
            pages or content production; ongoing retainers without a separate agreement; and any
            work requiring third-party software or directory fees without prior approval.
          </p>
        </Block>

        <Block title="6. Timeline">
          <ul className="space-y-1.5">
            <li>Phase 1 — Position and Structure foundations.</li>
            <li>Phase 2 — Authority and Visibility improvements.</li>
            <li>Phase 3 — Growth systems, retesting and final report.</li>
            <li>Exact dates: [start date] to [end date], subject to timely access and approvals.</li>
          </ul>
        </Block>

        <Block title="7. Investment">
          <p className="text-foreground">
            <span className="text-2xl font-semibold">£[amount]</span> as proposed for this
            engagement. Payment terms: [terms]. No long-term retainer unless separately agreed.
          </p>
          <p className="mt-3">
            The Digital Presence Review ({SITE.price}) is a prior fixed-scope diagnostic and is not
            included in this Transformation investment unless noted otherwise.
          </p>
        </Block>

        <Block title="8. What we need from the business">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Access to the website content management system where changes are required.</li>
            <li>Access to relevant profiles and analytics tools.</li>
            <li>A named decision-maker for approvals.</li>
            <li>Accurate information about offers, audiences and claims.</li>
          </ul>
        </Block>

        <Block title="9. Assumptions and limitations">
          <p>
            Platforms control their own results. LocalEdge does not guarantee rankings, traffic,
            enquiries or inclusion in AI-generated answers. Recommendations are grounded in evidence
            and professional judgement; outcomes depend on starting position, competition and
            ongoing consistency.
          </p>
        </Block>

        <Block title="10. Acceptance">
          <div className="mt-4 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">Signed for [Business name]</p>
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
