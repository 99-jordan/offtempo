import { useState } from "react";
import { leadSchema, submitLead, type LeadInput } from "@/lib/leads";
import { SITE } from "@/lib/site-config";

type Errors = Partial<Record<keyof LeadInput, string>>;

const EMPTY = {
  full_name: "",
  email: "",
  website: "",
  message: "",
  consent: false,
};

function Field({
  id,
  label,
  optional,
  error,
  editorial,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean | undefined;
  error?: string | undefined;
  editorial?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className={`block text-sm font-medium${editorial ? " text-black/55" : ""}`}
      >
        {label}
        {optional && (
          <span className={`ml-1 font-normal${editorial ? " text-black/35" : " text-muted-foreground"}`}>
            (optional)
          </span>
        )}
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

const inputClass =
  "w-full border border-border bg-surface px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent";

const editorialInputClass =
  "w-full border-0 border-b border-black/15 bg-transparent px-0 py-2.5 text-sm text-[var(--ot-ink)] outline-none transition-colors placeholder:text-black/30 focus:border-[var(--ot-electric)] focus:ring-0";

export function LeadForm({
  sourcePage = "/",
  variant = "default",
}: {
  sourcePage?: string;
  variant?: "default" | "editorial";
}) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [honeypot, setHoneypot] = useState("");

  function set(key: keyof typeof EMPTY, value: string | boolean) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    if (honeypot) return; // silent drop for bots

    const parsed = leadSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof LeadInput;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    const result = await submitLead(parsed.data, sourcePage);
    if (result.ok) {
      setValues(EMPTY);
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={
          variant === "editorial"
            ? "border-t border-black/10 pt-8"
            : "border border-accent bg-accent-soft p-8"
        }
      >
        <p className="text-lg font-medium">Thank you.</p>
        <p
          className={`mt-2 text-sm${variant === "editorial" ? " text-black/50" : " text-muted-foreground"}`}
        >
          Your details have been received and Jordan will contact you using the information
          provided.
        </p>
      </div>
    );
  }

  const isEditorial = variant === "editorial";
  const fieldClass = isEditorial ? editorialInputClass : inputClass;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={
        isEditorial ? "bg-transparent" : "bg-transparent p-5 sm:border sm:border-border sm:bg-background sm:p-8"
      }
    >
      <div className="grid gap-4 sm:gap-5 sm:grid-cols-2">
        <Field id="full_name" label="Name" error={errors.full_name} editorial={isEditorial}>
          <input
            id="full_name"
            className={fieldClass}
            value={values.full_name}
            onChange={(e) => set("full_name", e.target.value)}
            autoComplete="name"
          />
        </Field>
        <Field id="email" label="Email" error={errors.email} editorial={isEditorial}>
          <input
            id="email"
            type="email"
            className={fieldClass}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            autoComplete="email"
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="website" label="Website" optional error={errors.website} editorial={isEditorial}>
          <input
            id="website"
            className={fieldClass}
            placeholder="yourbusiness.com"
            value={values.website}
            onChange={(e) => set("website", e.target.value)}
            autoComplete="url"
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field
          id="message"
          label="What are you starting, and what's in the way?"
          error={errors.message}
          editorial={isEditorial}
        >
          <textarea
            id="message"
            rows={4}
            className={fieldClass}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
          />
        </Field>
      </div>

      {/* Honeypot — hidden from users */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website_hp">Leave this field empty</label>
        <input
          id="company_website_hp"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-5 flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(e) => set("consent", e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[oklch(0.68_0.055_155)]"
        />
        <label
          htmlFor="consent"
          className={`text-sm${isEditorial ? " text-black/45" : " text-muted-foreground"}`}
        >
          I agree that OffTempo may contact me about this enquiry.{" "}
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
        className={
          isEditorial
            ? "ot-pill-cta ot-pill-cta--ink mt-8 w-full touch-manipulation px-7 py-3.5 text-sm font-semibold disabled:opacity-60 sm:w-auto"
            : "ot-pill-cta ot-pill-cta--accent mt-6 w-full touch-manipulation px-6 py-3.5 text-sm font-medium disabled:opacity-60 sm:w-auto sm:py-3"
        }
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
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
