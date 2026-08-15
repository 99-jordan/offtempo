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
        <Icon className="h-3.5 w-3.5 text-accent" />
        {value}
      </span>
    </div>
  );
}

/** Illustrative interface only — not live data. */
export function AuditMock() {
  return (
    <div className="border border-border bg-surface shadow-[0_18px_50px_-28px_rgba(0,0,0,0.55)]">
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="ml-3 truncate text-[11px] text-muted-foreground">
          localedge / presence-review — illustrative example
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Presence Index</p>
            <p className="mt-1 text-4xl font-semibold tracking-tight">
              54<span className="text-lg text-muted-foreground">/100</span>
            </p>
          </div>
          <p className="text-xs text-muted-foreground">Sample firm</p>
        </div>

        <div className="mt-4 h-1.5 w-full bg-secondary" aria-hidden="true">
          <div className="h-full bg-accent" style={{ width: "54%" }} />
        </div>

        <div className="mt-5">
          <StatusRow label="01 Position" value="Indistinct" tone="warn" />
          <StatusRow label="02 Structure" value="Needs work" tone="warn" />
          <StatusRow label="03 Authority" value="Partial" tone="warn" />
          <StatusRow label="04 Visibility" value="Uneven" tone="warn" />
          <StatusRow label="05 Growth" value="Limited" tone="neutral" />
        </div>

        <div className="mt-5 border border-border bg-background p-4">
          <p className="eyebrow">Priority findings</p>
          <ul className="mt-2 space-y-1.5 text-xs text-foreground">
            <li>1. Clarify who the firm is for and what it should be known for</li>
            <li>2. Restructure the offer architecture for people and machines</li>
            <li>3. Strengthen proof and consistency across key surfaces</li>
          </ul>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          {[
            { l: "This firm", v: "54" },
            { l: "Peer A", v: "71" },
            { l: "Peer B", v: "66" },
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
