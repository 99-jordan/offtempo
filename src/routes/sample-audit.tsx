import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SITE } from "@/lib/site-config";

const TITLE = "Sample OffTempo Review — OffTempo";
const DESCRIPTION =
  "A fictional OffTempo Review demonstrating the Momentum Index across Clarity, Momentum, Proof, Reach and Conversion.";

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

/** Dimension scores out of 20 — total 54/100 */
const SCORES = [
  ["01 Clarity — positioning and offer messaging", 10],
  ["02 Momentum — brand and touchpoints that match the work", 9],
  ["03 Proof — evidence visible before the conversation", 14],
  ["04 Reach — discoverability and accurate representation", 10],
  ["05 Conversion — journeys that turn interest into action", 11],
] as const;

const FINDINGS = [
  [
    "Finding 1 — Position is competent but commercially indistinct",
    "The firm describes what it does, but not who it is for or what it should be known for. Prospective clients must infer fit from generic capability language.",
    "Define a sharper category position, primary audience and the two or three claims the firm must own across every surface.",
  ],
  [
    "Finding 2 — Presence makes the offer harder to understand than it should be",
    "Website structure, copy and profiles do not present one coherent picture of the business. The quality of the work is stronger than the quality of its representation.",
    "Align priority pages, profiles and offer language so the digital representation matches the firm’s actual standard.",
  ],
  [
    "Finding 3 — Proof exists but is unevenly surfaced",
    "Reviews, credentials and case evidence exist, but proof is inconsistently presented across the website and public profiles. Trust must be assembled rather than received.",
    "Consolidate proof so credibility is visible at the points of decision — not scattered across disconnected surfaces.",
  ],
  [
    "Finding 4 — Prominence is fragmented across discovery environments",
    "The firm is discoverable in places, but representation across search, local discovery and AI-assisted research is inconsistent with the intended position.",
    "Align naming, descriptions and priority offer language across discovery surfaces; retest key prompts and queries after changes.",
  ],
  [
    "Finding 5 — Performance systems are underdeveloped",
    "Enquiry paths exist, but conversion clarity, measurement and a rhythm of improvement are limited. Attention does not reliably become commercial action.",
    "Clarify the next valuable action on priority pages, install a simple analytics baseline, then sequence experimentation against the Transformation roadmap.",
  ],
] as const;

const PLAN = [
  [
    "Position",
    [
      "Confirm audience, category and owned narrative",
      "Agree the claims that must appear everywhere",
      "Map current representation against that standard",
    ],
  ],
  [
    "Presence",
    [
      "Align priority pages and profiles to one coherent story",
      "Clarify offer architecture and information hierarchy",
      "Remove contradictions across key surfaces",
    ],
  ],
  [
    "Proof",
    [
      "Strengthen proof presentation at decision points",
      "Align reviews, credentials and case evidence",
      "Establish a practical review and response rhythm",
    ],
  ],
  [
    "Prominence",
    [
      "Align naming and descriptions across discovery surfaces",
      "Improve technical and entity clarity where it matters",
      "Retest search and AI-assisted representation",
    ],
  ],
  [
    "Performance",
    [
      "Clarify conversion paths on priority pages",
      "Install measurement baselines",
      "Define the Transformation sequence and next experiments",
    ],
  ],
] as const;

function ScoreRow({ label, score }: { label: string; score: number }) {
  const max = 20;
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border py-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <div className="mt-2 h-1 w-full max-w-sm bg-secondary" aria-hidden="true">
          <div className="h-full bg-accent" style={{ width: `${(score / max) * 100}%` }} />
        </div>
      </div>
      <p className="text-sm font-semibold tabular-nums">
        {score}
        <span className="text-muted-foreground">/{max}</span>
      </p>
    </div>
  );
}

function SampleAudit() {
  const total = SCORES.reduce((sum, [, score]) => sum + score, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-4xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
        <p className="eyebrow">Sample report</p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">
          Sample OffTempo Review
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          A fictional demonstration of how {SITE.method} diagnoses where momentum is lost — and
          recommends a {SITE.transformationOffer} path.
        </p>

        <p className="mt-8 border-l-2 border-accent bg-accent-soft p-5 text-sm leading-relaxed">
          This sample uses a fictional firm named Harbour &amp; Co Advisory. It is not based on a
          real business.
        </p>

        <dl className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2">
          {[
            ["Business", "Harbour & Co Advisory"],
            ["Location", "London"],
            ["Focus", "Founder-led professional services"],
            ["Momentum Index", `${total}/100`],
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
            Harbour &amp; Co Advisory has credible work and a functional digital footprint. Its
            presence, however, does not make the firm easy to understand or choose. Positioning is
            vague, digital representation dilutes the offer, proof is unevenly surfaced and
            discovery environments tell slightly different stories. The firm is present online — but
            not deliberately represented.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">Momentum Index — {SITE.method}</h2>
          <div className="mt-6 border-t border-border">
            {SCORES.map(([label, score]) => (
              <ScoreRow key={label} label={label} score={score} />
            ))}
          </div>
          <p className="mt-5 text-sm font-medium tabular-nums">
            Total {total}
            <span className="font-normal text-muted-foreground">/100</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Illustrative scores for a fictional firm. They are not live measurements or a scientific
            market benchmark.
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
          <h2 className="text-2xl font-semibold">Recommended Transformation sequence</h2>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2">
            {PLAN.map(([phase, items]) => (
              <div key={phase} className="bg-background p-6 sm:last:odd:col-span-2">
                <p className="eyebrow">{phase}</p>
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
          <h2 className="text-2xl font-semibold">Want this for your business?</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Start the {SITE.reviewOffer} at {SITE.price}. If {SITE.transformationOffer} is warranted,
            you will receive a precise proposal.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.stripePaymentLink}
              className="ot-pill-cta ot-pill-cta--accent px-6 py-3.5 text-sm font-medium"
            >
              Start the {SITE.reviewOffer} — {SITE.price}
            </a>
            <a
              href="/#start"
              className="ot-pill-cta ot-pill-cta--ghost px-6 py-3.5 text-sm font-medium hover:bg-background"
            >
              Request a conversation
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
