import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SITE } from "@/lib/site-config";

const TITLE = "Sample Digital Presence Review — LocalEdge";
const DESCRIPTION =
  "A fictional Digital Presence Review demonstrating how LocalEdge applies The Presence Method to score position, structure, authority, visibility and growth.";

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
  ["01 Position — clarity of who the firm is for", 5],
  ["02 Structure — architecture and semantic clarity", 4],
  ["03 Authority — proof, reputation and credibility", 7],
  ["04 Visibility — discoverability and accurate representation", 5],
  ["05 Growth — conversion discipline and measurement", 4],
] as const;

const FINDINGS = [
  [
    "Finding 1 — Position is competent but commercially indistinct",
    "The firm describes what it does, but not who it is for or what it should be known for. Prospective clients must infer fit from generic capability language.",
    "Define a sharper category position, primary audience and the two or three claims the firm must own across every surface.",
  ],
  [
    "Finding 2 — Structure obscures the offer",
    "Information architecture and page hierarchy make the commercial offer harder to understand than the quality of the work warrants. Metadata and semantic organisation are incomplete.",
    "Restructure priority pages around audience intent, clarify the offer path and strengthen machine-readable organisation where content supports it.",
  ],
  [
    "Finding 3 — Authority signals are uneven",
    "Reviews and credentials exist, but proof is inconsistently presented across the website and public profiles. Trust must be assembled rather than received.",
    "Consolidate proof, reputation systems and credibility signals so authority is visible at the points of decision.",
  ],
  [
    "Finding 4 — Visibility is fragmented",
    "The firm is discoverable in places, but representation across search, local discovery and AI-assisted research is inconsistent with the intended position.",
    "Align naming, descriptions and priority offer language across discovery surfaces; retest key prompts and queries after changes.",
  ],
  [
    "Finding 5 — Growth systems are underdeveloped",
    "Enquiry paths exist, but measurement, conversion clarity and a rhythm of improvement are limited. Presence does not compound.",
    "Install a simple analytics and conversion baseline, then sequence experimentation against the Transformation roadmap.",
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
    "Structure",
    [
      "Restructure priority pages and offer paths",
      "Improve metadata and semantic organisation",
      "Remove contradictions across key surfaces",
    ],
  ],
  [
    "Authority",
    [
      "Strengthen proof and reputation presentation",
      "Align profiles with the intended position",
      "Establish a practical review and response rhythm",
    ],
  ],
  [
    "Visibility & Growth",
    [
      "Retest discovery and AI-assisted representation",
      "Clarify conversion paths on priority pages",
      "Define the Transformation sequence and measurement",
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
          Sample Digital Presence Review
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          A fictional demonstration of how LocalEdge applies {SITE.method} to diagnose digital
          presence and recommend a Transformation path.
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
            ["Presence Index", "54/100"],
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
            vague, structure dilutes the offer, authority is unevenly presented and discovery
            surfaces tell slightly different stories. The firm is present online—but not
            deliberately represented.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold">Presence Index — The Presence Method™</h2>
          <div className="mt-6 border-t border-border">
            {SCORES.map(([label, score]) => (
              <ScoreRow key={label} label={label} score={score} />
            ))}
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            These are illustrative scores for a fictional firm. They are not live measurements.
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
              <div key={phase} className="bg-background p-6">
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
            Start with a Digital Presence Review at {SITE.price}. If Transformation is warranted,
            you will receive a precise proposal.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.stripePaymentLink}
              className="inline-flex items-center justify-center bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Start the Review — {SITE.price}
            </a>
            <a
              href="/#request-review"
              className="inline-flex items-center justify-center border border-foreground px-6 py-3.5 text-sm font-medium transition-colors hover:bg-background"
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
