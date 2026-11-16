import { ApRow } from "@/components/approach/ApRow";

const YOU_ARE = ["Expertise", "Experience", "Capability", "Reputation", "Relationships"];
const WORLD_SEES = [
  "Website",
  "Search results",
  "Social profiles",
  "Reviews",
  "Content",
  "Visual identity",
];

export function ChapterParadox() {
  return (
    <ApRow
      id="chapter-paradox"
      tone="light"
      layout="r1"
      num="01"
      label="The paradox"
      title="The quality of the work isn’t always the quality of its representation."
      body={
        <>
          <p>
            A business can have deep expertise, strong reputation and real value — and still be
            misunderstood online.
          </p>
          <p>The world doesn’t see what you do. It sees what you show.</p>
        </>
      }
      link={{ href: "#chapter-question", text: "Explore" }}
    >
      <div className="ap-col ap-pg">
        <div className="ap-pg__list ap-pg__list--left">
          <p className="ap-list-title">What you are</p>
          <ul className="ap-list">
            {YOU_ARE.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <figure className="ap-art">
          <img
            src="/approach/paradox.jpg"
            alt="A grey office building on the left dissolving into overlapping blue and rose planes on the right: what a business is, and how it is perceived."
            width={800}
            height={595}
            loading="lazy"
            decoding="async"
            className="ap-art__img"
          />
        </figure>

        <div className="ap-pg__list ap-pg__list--right">
          <p className="ap-list-title ap-list-title--rose">What the world sees</p>
          <ul className="ap-list">
            {WORLD_SEES.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <blockquote className="ap-pg__quote">
          <p>The gap between substance and perception isn’t a problem to fix.</p>
          <p>It’s a system to understand.</p>
          <footer className="ap-pg__quote-meta">01 / 06</footer>
        </blockquote>
      </div>
    </ApRow>
  );
}
