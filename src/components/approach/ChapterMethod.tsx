import { useState } from "react";
import { ApRow } from "@/components/approach/ApRow";
import { PRESENCE_METHOD_STAGES, type PresenceStageId } from "@/lib/presence-method";
import { SITE } from "@/lib/site-config";

const QUESTIONS = [
  ["What are we trying to resolve?", "question"],
  ["What evidence do we examine?", "evidence"],
  ["What decision does it inform?", "decision"],
  ["What might we change?", "change"],
  ["What tangible outcome does the client receive?", "outcome"],
] as const;

const CX = 180;
const CY = 165;
const R = 112;

function pos(i: number) {
  const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
  return { x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R };
}

export function ChapterMethod() {
  const [stageId, setStageId] = useState<PresenceStageId>("position");
  const [open, setOpen] = useState(0);
  const idx = PRESENCE_METHOD_STAGES.findIndex((s) => s.id === stageId);
  const stage = PRESENCE_METHOD_STAGES[idx] ?? PRESENCE_METHOD_STAGES[0]!;
  const here = pos(idx);

  return (
    <ApRow
      id="chapter-method"
      tone="dark"
      layout="r4"
      num="04"
      label="Diagnostic framework"
      title="Five stages. One system."
      body={
        <p>
          {SITE.method} maps five interconnected levers — from positioning to growth. Each stage
          strengthens the others, and the whole is greater than the sum of its parts.
        </p>
      }
      link={{ href: "#chapter-experiment", text: "Explore the method" }}
    >
      <div className="ap-col">
        <div className="ap-pent">
          <svg viewBox="0 0 360 330" className="ap-pent__svg" role="presentation">
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(244,240,232,0.14)" />
            {stage.connects.map((id) => {
              const j = PRESENCE_METHOD_STAGES.findIndex((s) => s.id === id);
              const p = pos(j);
              return (
                <line
                  key={id}
                  x1={here.x}
                  y1={here.y}
                  x2={p.x}
                  y2={p.y}
                  stroke="rgba(120,150,255,0.8)"
                  strokeWidth="1.25"
                />
              );
            })}
          </svg>
          <p className="ap-pent__center" aria-hidden>
            Presence
            <br />
            Method
          </p>
          <ol className="ap-pent__nodes">
            {PRESENCE_METHOD_STAGES.map((s, i) => {
              const p = pos(i);
              const connected = stage.connects.includes(s.id);
              return (
                <li
                  key={s.id}
                  style={{ left: `${(p.x / 360) * 100}%`, top: `${(p.y / 330) * 100}%` }}
                >
                  <button
                    type="button"
                    className={`ap-pent__node ap-pent__node--${i < 2 ? "blue" : "rose"}${
                      s.id === stageId ? " is-active" : connected ? " is-linked" : ""
                    }`}
                    aria-pressed={s.id === stageId}
                    onClick={() => {
                      setStageId(s.id);
                      setOpen(0);
                    }}
                  >
                    <span className="ap-pent__num">{s.number}</span>
                    <span className="ap-pent__name">{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="ap-col" aria-live="polite">
        <p className="ap-side-title">Each stage answers five key questions:</p>
        <p className="ap-list-title ap-list-title--mt">
          {stage.number} · {stage.title}
        </p>
        <ol className="ap-qa">
          {QUESTIONS.map(([label, key], i) => (
            <li key={key}>
              <button
                type="button"
                className={i === open ? "is-open" : undefined}
                aria-expanded={i === open}
                onClick={() => setOpen(i)}
              >
                <span className="ap-qa__n">{String(i + 1).padStart(2, "0")}</span>
                {label}
              </button>
              {i === open ? <p className="ap-qa__a">{stage[key]}</p> : null}
            </li>
          ))}
        </ol>
        <p className="ap-supports">
          Supports{" "}
          {stage.connects
            .map((id) => PRESENCE_METHOD_STAGES.find((s) => s.id === id)?.title)
            .join(" · ")}
        </p>
      </div>

      <div className="ap-col ap-col--panel">
        <div className="ap-image ap-image--spectrum">
          <p>
            Strategy
            <br />+<br />
            Technology
            <br />+<br />
            Human behaviour
            <br />+<br />
            Design
            <br />=<br />
            <strong>How the business shows up — and converts.</strong>
          </p>
        </div>
      </div>
    </ApRow>
  );
}
