import { Check, AlertTriangle, Minus } from "lucide-react";

function StatusRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "good" | "warn" | "neutral";
}) {
  const Icon = tone === "good" ? Check : tone === "warn" ? AlertTriangle : Minus;
  return (
    <div className="flex items-center justify-between border-b border-border py-2.5 last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="flex items-center gap-1.5 text-xs font-medium">
        <Icon className={tone === "warn" ? "h-3.5 w-3.5 text-accent" : "h-3.5 w-3.5 text-accent"} />
        {value}
      </span>
    </div>
  );
}

/** Illustrative interface only — not live data. */
export function AuditMock() {
  return (
    <div className="border border-border bg-surface shadow-[0_18px_50px_-32px_rgba(21,23,21,0.45)]">
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="ml-3 truncate text-[11px] text-muted-foreground">
          localedge / visibility-review — illustrative example
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Clinic visibility score</p>
            <p className="mt-1 text-4xl font-semibold tracking-tight">
              54<span className="text-lg text-muted-foreground">/90</span>
            </p>
          </div>
          <p className="text-xs text-muted-foreground">Sample clinic</p>
        </div>

        <div className="mt-4 h-1.5 w-full bg-secondary" aria-hidden="true">
          <div className="h-full bg-accent" style={{ width: "60%" }} />
        </div>

        <div className="mt-5">
          <StatusRow label="Google Search" value="Partially optimised" tone="warn" />
          <StatusRow label="Google Maps" value="Visible, incomplete" tone="warn" />
          <StatusRow label="AI search accuracy" value="Inconsistent" tone="warn" />
          <StatusRow label="Reviews" value="Healthy" tone="good" />
        </div>

        <div className="mt-5 border border-border bg-background p-4">
          <p className="eyebrow">Priority actions</p>
          <ul className="mt-2 space-y-1.5 text-xs text-foreground">
            <li>1. Rebuild implant page around patient questions</li>
            <li>2. Complete Google profile services and categories</li>
            <li>3. Correct inconsistent clinic details across directories</li>
          </ul>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          {[
            { l: "Your clinic", v: "54" },
            { l: "Competitor A", v: "71" },
            { l: "Competitor B", v: "66" },
          ].map((c) => (
            <div key={c.l} className="border border-border bg-background px-2 py-3">
              <p className="text-lg font-semibold">{c.v}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{c.l}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[11px] text-muted-foreground">
          Illustrative interface. Not live data.
        </p>
      </div>
    </div>
  );
}
