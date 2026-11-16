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

/** Illustrative interface only — not live data. Scores total 54/100. */
export function AuditMock() {
  return (
    <div className="border border-border bg-surface shadow-[0_18px_50px_-28px_rgba(0,0,0,0.55)]">
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="h-2.5 w-2.5 rounded-full border border-border" />
        <span className="ml-3 truncate text-[11px] text-muted-foreground">
          offtempo / review — illustrative example
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Momentum Index</p>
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
          <StatusRow label="01 Clarity" value="10/20" tone="warn" />
          <StatusRow label="02 Momentum" value="9/20" tone="warn" />
          <StatusRow label="03 Proof" value="14/20" tone="warn" />
          <StatusRow label="04 Reach" value="10/20" tone="warn" />
          <StatusRow label="05 Conversion" value="11/20" tone="neutral" />
        </div>

        <div className="mt-5 border border-border bg-background p-4">
          <p className="eyebrow">Priority opportunities</p>
          <ul className="mt-2 space-y-1.5 text-xs text-foreground">
            <li>1. Sharpen who the firm is for and what it should be known for</li>
            <li>2. Make the offer easier to understand across key surfaces</li>
            <li>3. Surface proof consistently at points of decision</li>
          </ul>
        </div>

        <p className="mt-4 text-[11px] text-muted-foreground">
          Illustrative interface. Not live data. Layer scores total 54/100.
        </p>
      </div>
    </div>
  );
}
