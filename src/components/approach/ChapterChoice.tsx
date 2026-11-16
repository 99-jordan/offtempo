import { useState } from "react";
import { LayoutGrid, MousePointerClick, Search, Star } from "lucide-react";
import { ApRow } from "@/components/approach/ApRow";

const LAYERS = [
  { y: 15.3, name: "Attention", sub: "Found" },
  { y: 35.8, name: "Understanding", sub: "Comprehend" },
  { y: 56.3, name: "Trust", sub: "Believe" },
  { y: 75.8, name: "Choice", sub: "Act" },
] as const;

const ROWS = [
  { title: "Search & AI discovery", sub: "Visibility", Icon: Search },
  { title: "Information design", sub: "Clarity", Icon: LayoutGrid },
  { title: "Reputation & social proof", sub: "Trust", Icon: Star },
  { title: "Experience & conversion", sub: "Action", Icon: MousePointerClick },
] as const;

export function ChapterChoice() {
  const [active, setActive] = useState(0);

  return (
    <ApRow
      id="chapter-choice"
      tone="light"
      layout="r3"
      num="03"
      label="The architecture of choice"
      title="From attention to action — and everything in between."
      body={
        <>
          <p>Discoverability gets you found. Desirability gets you chosen.</p>
          <p>They’re related, but they’re not the same.</p>
        </>
      }
      link={{ href: "#chapter-method", text: "Explore the journey" }}
    >
      <div className="ap-col">
        <div className="ap-funnel">
          <ul className="ap-funnel__labels">
            {LAYERS.map((l, i) => (
              <li key={l.name} style={{ top: `${l.y}%` }}>
                <button
                  type="button"
                  className={i === active ? "is-active" : undefined}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="ap-funnel__name">{l.name}</span>
                  <span className="ap-funnel__sub">({l.sub})</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="ap-funnel__stage">
            <img
              src="/approach/funnel.jpg"
              alt="Four translucent cones stacked from blue to red: attention, understanding, trust and choice."
              width={600}
              height={595}
              loading="lazy"
              decoding="async"
              className="ap-funnel__img"
            />
            <span
              aria-hidden
              className="ap-funnel__pin"
              style={{ top: `${LAYERS[active]?.y ?? LAYERS[0].y}%` }}
            />
          </div>
        </div>
      </div>

      <div className="ap-col">
        <p className="ap-side-title">People don’t just find businesses. They evaluate them.</p>
        <ul className="ap-icon-list">
          {ROWS.map(({ title, sub, Icon }, i) => (
            <li key={title} className={i === active ? "is-active" : undefined}>
              <Icon aria-hidden className="ap-icon-list__icon" />
              <div>
                <p className="ap-icon-list__title">{title}</p>
                <p className="ap-icon-list__sub">({sub})</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="ap-col ap-col--panel">
        <div className="ap-image ap-image--slate">
          <p>Visibility is not the same as being chosen.</p>
        </div>
      </div>
    </ApRow>
  );
}
