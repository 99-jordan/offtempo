import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { ApRow } from "@/components/approach/ApRow";

const OPTIONS = [
  {
    q: "People don’t understand the offer",
    tag: "Comprehension",
    evidence:
      "Short visits, overlapping service pages, enquiries that ask basic scoping questions.",
    fix: "Clearer positioning, restructured service pages, sharper language.",
    outcome: "The right visitors recognise themselves.",
  },
  {
    q: "People understand, but don’t trust it",
    tag: "Belief",
    evidence: "Strong delivery, but proof is thin, scattered or buried.",
    fix: "Surface cases, reviews and credentials where doubt forms.",
    outcome: "Belief that can be verified before a conversation.",
  },
  {
    q: "People trust it, but don’t know what to do next",
    tag: "Action",
    evidence: "Several competing contact routes, unclear follow-up, friction on mobile.",
    fix: "One dominant next step; simpler enquiry design and follow-up.",
    outcome: "Interest that becomes a conversation.",
  },
  {
    q: "The positioning is unclear",
    tag: "Positioning",
    evidence: "Language interchangeable with competitors; compared with the wrong alternatives.",
    fix: "Define audience, category and the claims to own — before channel spend.",
    outcome: "A story people can repeat back.",
  },
  {
    q: "The problem isn’t visibility, it’s relevance",
    tag: "Relevance",
    evidence: "Traffic arrives, but from the wrong queries and the wrong audiences.",
    fix: "Align content to the questions the right buyers actually ask.",
    outcome: "Fewer, better visitors.",
  },
] as const;

export function ChapterQuestion() {
  const [active, setActive] = useState(0);
  const o = OPTIONS[active] ?? OPTIONS[0];

  return (
    <ApRow
      id="chapter-question"
      tone="dark"
      layout="r2"
      num="02"
      label="The question behind the question"
      title="The right answer starts with a better question."
      body={
        <p>
          When a business says “We need more traffic”, it’s rarely the real problem. The goal isn’t
          more visitors — it’s understanding what’s missing.
        </p>
      }
      link={{ href: "#chapter-choice", text: "Explore the possibilities" }}
    >
      <div className="ap-col">
        <div className="ap-panel">
          <p className="ap-panel__title">What’s really going on?</p>
          <p className="ap-panel__sub">Click a possible cause to see how the thinking changes.</p>
          <ul className="ap-options">
            {OPTIONS.map((opt, i) => (
              <li key={opt.q}>
                <button
                  type="button"
                  className={`ap-option${i === active ? " is-active" : ""}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <span>{opt.q}</span>
                  <ChevronRight aria-hidden className="ap-option__icon" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="ap-col" aria-live="polite">
        <p className="ap-side-title">Each diagnosis changes the solution.</p>
        <p className="ap-list-title ap-list-title--mt">If it’s {o.tag.toLowerCase()}…</p>
        <dl className="ap-facts">
          <div>
            <dt>Evidence</dt>
            <dd>{o.evidence}</dd>
          </div>
          <div>
            <dt>Intervention</dt>
            <dd>{o.fix}</dd>
          </div>
          <div>
            <dt>Outcome</dt>
            <dd>{o.outcome}</dd>
          </div>
        </dl>
        <ol className="ap-flow" aria-label="Reasoning flow">
          <li className="ap-flow__node ap-flow__node--blue">Observe</li>
          <li className="ap-flow__node ap-flow__node--violet">Analyse</li>
          <li className="ap-flow__node ap-flow__node--rose">Solve</li>
        </ol>
      </div>
    </ApRow>
  );
}
