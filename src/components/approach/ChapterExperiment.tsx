import { ApRow } from "@/components/approach/ApRow";

const STEPS = [
  ["What we noticed", "A capability list where a position should be."],
  ["What it might mean", "Visitors must infer who the firm is for."],
  ["What to change", "Audience, claim, service hierarchy, proof placement."],
  ["The proposed solution", "Position first, then structure, then proof."],
] as const;

export function ChapterExperiment() {
  return (
    <ApRow
      id="chapter-experiment"
      tone="light"
      layout="r5"
      num="05"
      label="A thought experiment"
      title="The same business. A very different picture."
      body={
        <p>
          A well-established business. Excellent services. But a digital presence that doesn’t
          reflect its value.
        </p>
      }
      link={{ href: "/sample-audit", text: "See the full example" }}
    >
      <div className="ap-col">
        <div className="ap-shots">
          <figure className="ap-shot">
            <figcaption className="ap-list-title">The current experience</figcaption>
            <div
              className="ap-browser ap-browser--light"
              role="img"
              aria-label="Fictional current website: generic headline and an undifferentiated grid of services"
            >
              <div className="ap-browser__bar">
                <span />
                <span />
                <span />
              </div>
              <div className="ap-browser__body">
                <p className="ap-browser__brand">Northgate Advisory</p>
                <p className="ap-browser__h">Excellence in advisory services</p>
                <p className="ap-browser__s">Bespoke · Holistic · Client-centric</p>
                <span className="ap-browser__btn">Learn more</span>
                <div className="ap-browser__tiles">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span key={i} />
                  ))}
                </div>
                <span className="ap-mark ap-mark--a">1</span>
                <span className="ap-mark ap-mark--b">2</span>
              </div>
            </div>
          </figure>
          <figure className="ap-shot">
            <figcaption className="ap-list-title ap-list-title--blue">
              The recommended approach
            </figcaption>
            <div
              className="ap-browser ap-browser--dark"
              role="img"
              aria-label="Fictional recommended website: a specific audience, one clear action and proof near the claim"
            >
              <div className="ap-browser__bar">
                <span />
                <span />
                <span />
              </div>
              <div className="ap-browser__body">
                <p className="ap-browser__brand">Northgate Advisory</p>
                <p className="ap-browser__h">Succession advice for owner-managed firms</p>
                <p className="ap-browser__s">One conversation. A clear route forward.</p>
                <span className="ap-browser__btn ap-browser__btn--blue">Book a conversation</span>
                <div className="ap-browser__proof">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </figure>
        </div>
        <p className="ap-fine">
          Fictional demonstration of method — not client work, and not evidence of results.
        </p>
      </div>

      <div className="ap-col">
        <p className="ap-side-title">From observation to recommendation</p>
        <ol className="ap-steps">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="ap-steps__n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="ap-steps__t">{t}</p>
                <p className="ap-steps__d">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <a href="/sample-audit" className="ap-link">
          View the sample audit
          <span aria-hidden className="ap-link__icon">
            →
          </span>
        </a>
      </div>
    </ApRow>
  );
}
