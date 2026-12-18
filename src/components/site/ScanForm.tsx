import { useState } from "react";
import { z } from "zod";
import { submitLead } from "@/lib/leads";
import { SITE } from "@/lib/site-config";
import { Dictate } from "@/components/site/Dictate";

const websitePattern = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/[^\s]*)?$/i;

const scanSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  website: z
    .string()
    .trim()
    .max(255)
    .regex(websitePattern, "Please enter your website, e.g. yourbrand.com"),
  offer: z
    .string()
    .trim()
    .min(10, "A sentence is enough: what you sell, and who buys it")
    .max(600),
  rivals: z.string().trim().max(300).optional().or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm we may email you the scan" }),
  }),
});

type ScanInput = z.infer<typeof scanSchema>;
type Errors = Partial<Record<keyof ScanInput, string>>;

const EMPTY = { full_name: "", email: "", website: "", offer: "", rivals: "", consent: false };

const fieldClass =
  "w-full border-0 border-b border-black/15 bg-transparent px-0 py-2.5 text-sm text-[var(--ot-ink)] outline-none transition-colors placeholder:text-black/30 focus:border-[var(--ot-electric)] focus:ring-0";

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-black/60">
        {label}
        {hint && <span className="ml-1 font-normal text-black/35">{hint}</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p className="mt-1 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function ScanForm({ idPrefix = "" }: { idPrefix?: string } = {}) {
  const id = (k: string) => `${idPrefix}scan_${k}`;
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [honeypot, setHoneypot] = useState("");

  function set(key: keyof typeof EMPTY, value: string | boolean) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (status === "sending" || honeypot) return;

    const parsed = scanSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ScanInput;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    const d = parsed.data;
    const message = [
      "Spectrum Scan request",
      `What they sell and who buys: ${d.offer}`,
      `Rivals: ${d.rivals ? d.rivals : "(none given)"}`,
    ].join("\n");
    const result = await submitLead(
      { full_name: d.full_name, email: d.email, website: d.website, message, consent: true },
      "/spectrum-scan",
    );
    if (result.ok) {
      setValues(EMPTY);
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border-t border-black/10 pt-8">
        <p className="text-lg font-medium">You're in the queue.</p>
        <p className="mt-2 text-sm text-black/50">
          We'll run your scan and email your spectrum, with the counts behind it and your first
          three fixes, within two working days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label="Name" error={errors.full_name}>
          <input
            id={id("name")}
            className={fieldClass}
            value={values.full_name}
            onChange={(e) => set("full_name", e.target.value)}
            autoComplete="name"
          />
        </Field>
        <Field id={id("email")} label="Email" error={errors.email}>
          <input
            id={id("email")}
            type="email"
            className={fieldClass}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            autoComplete="email"
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id={id("website")} label="Your website" error={errors.website}>
          <input
            id={id("website")}
            className={fieldClass}
            placeholder="yourbrand.com"
            value={values.website}
            onChange={(e) => set("website", e.target.value)}
            autoComplete="url"
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id={id("offer")} label="What do you sell, and who buys it?" error={errors.offer}>
          <textarea
            id={id("offer")}
            rows={3}
            className={fieldClass}
            placeholder="e.g. Sustainable surf trips for UK beginners aged 25 to 40"
            value={values.offer}
            onChange={(e) => set("offer", e.target.value)}
          />
          <Dictate value={values.offer} onChange={(v) => set("offer", v)} label="what you sell and who buys it" />
        </Field>
      </div>

      <div className="mt-5">
        <Field
          id={id("rivals")}
          label="Who do you lose deals to?"
          hint="(optional, up to three)"
          error={errors.rivals}
        >
          <input
            id={id("rivals")}
            className={fieldClass}
            placeholder="rivalone.com, rivaltwo.com"
            value={values.rivals}
            onChange={(e) => set("rivals", e.target.value)}
          />
          <Dictate value={values.rivals} onChange={(v) => set("rivals", v)} label="who you lose deals to" />
        </Field>
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("hp")}>Leave this field empty</label>
        <input
          id={id("hp")}
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id={id("consent")}
          type="checkbox"
          checked={values.consent}
          onChange={(e) => set("consent", e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[var(--ot-electric)]"
        />
        <label htmlFor={id("consent")} className="text-sm text-black/45">
          Email me my scan. OffTempo may follow up about it once.{" "}
          <a
            className="underline underline-offset-2"
            href="/legal/privacy"
            target="_blank"
            rel="noopener"
          >
            Privacy notice
          </a>
        </label>
      </div>
      {errors.consent && (
        <p className="mt-1 text-sm text-destructive" role="alert">
          {errors.consent}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="ot-pill-cta ot-pill-cta--ink mt-8 w-full touch-manipulation px-7 py-3.5 text-sm font-semibold disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Run my free scan"}
      </button>

      {status === "error" && (
        <p className="mt-4 text-sm text-destructive" role="alert">
          {SITE.contactEmail
            ? `Something went wrong. Please try again or email ${SITE.contactEmail}.`
            : "Something went wrong. Please try again in a moment."}
        </p>
      )}
    </form>
  );
}
