import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site-config";
import { PRESENCE_LAYERS } from "@/lib/presence-layers";

const TITLE = "OffTempo Transformation proposal — OffTempo";
const DESCRIPTION =
  `A print-friendly ${SITE.transformationOffer} proposal template structured around ${SITE.method}.`;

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
            className="ot-pill-cta ot-pill-cta--accent px-4 py-2 text-xs font-medium"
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
            {SITE.contactEmail ? <p>{SITE.contactEmail}</p> : null}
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
            [Business name] wishes to strengthen how it is represented, understood and chosen online
            — particularly for [primary offer / audience] among [ideal clients] in [market]. This
            proposal sets out a OffTempo Transformation engagement structured around{" "}
            {SITE.method}, following findings from the OffTempo Review dated [review date].
          </p>
        </Block>

        <Block title="2. Objectives">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Clarify positioning: who the business is for and what it should be known for.</li>
            <li>Make digital representation match the quality of the business.</li>
            <li>Surface proof and credibility at points of decision.</li>
            <li>Improve accurate discoverability across modern research environments.</li>
            <li>Remove friction between attention and meaningful commercial action.</li>
          </ul>
        </Block>

        <Block title="3. Methodology">
          <p className="mb-3">
            All work follows {SITE.method}. Scope is organised as one coherent engagement, not a
            catalogue of disconnected services. {SITE.methodShorthand}
          </p>
          <ol className="list-decimal space-y-1.5 pl-5">
            {PRESENCE_LAYERS.map((layer) => (
              <li key={layer.id}>
                <span className="font-medium text-foreground">{layer.id}</span> — {layer.summary}
              </li>
            ))}
          </ol>
        </Block>

        <Block title="4. Scope of work">
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>Apply Review findings to a Transformation roadmap with clear sequencing.</li>
            <li>Position: define and embed the owned narrative across priority surfaces.</li>
            <li>
              Presence: align website, profiles and offer presentation into one coherent
              representation.
            </li>
            <li>Proof: strengthen evidence and reputation presentation at decision points.</li>
            <li>Prominence: improve discoverability foundations and representation checks.</li>
            <li>Performance: clarify conversion paths and install measurement baselines.</li>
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
            <li>Phase 1 — Position and Presence foundations.</li>
            <li>Phase 2 — Proof and Prominence improvements.</li>
            <li>Phase 3 — Performance systems, retesting and final report.</li>
            <li>
              Exact dates: [start date] to [end date], subject to timely access and approvals.
            </li>
          </ul>
        </Block>

        <Block title="7. Investment">
          <p className="text-foreground">
            <span className="text-2xl font-semibold">£[amount]</span> as proposed for this
            engagement. Payment terms: [terms]. No long-term retainer unless separately agreed.
          </p>
          <p className="mt-3">
            The OffTempo Review ({SITE.price}) is a prior fixed-scope diagnostic and is not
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

        <Block title="9. Terms, assumptions and responsibilities">
          <p>
            This proposal is an Order under the OffTempo{" "}
            <a className="underline underline-offset-4" href="/legal/terms-of-business">
              terms of business
            </a>
            , which apply to it. Our commitment is to deliver the scope above with reasonable care
            and skill. Commercial results such as rankings, traffic, enquiries or inclusion in
            AI-generated answers also depend on the business, its market and third-party platforms,
            so they are not contractual commitments unless listed in this proposal with a stated
            measure and timeframe (clause 5). Forecasts in this proposal are our honest opinion on
            the information available today.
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
              <p className="text-xs text-muted-foreground">Signed for OffTempo</p>
              <div className="mt-10 border-b border-border" />
              <p className="mt-2 text-xs text-muted-foreground">Jordan Yussuf, date</p>
            </div>
          </div>
        </Block>

        <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          OffTempo · {SITE.location}
          {SITE.contactEmail ? ` · ${SITE.contactEmail}` : ""}
        </p>
      </div>
    </div>
  );
}
