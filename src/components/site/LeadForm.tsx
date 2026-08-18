import { useState } from "react";
import { leadSchema, submitLead, type LeadInput } from "@/lib/leads";
import { SITE } from "@/lib/site-config";

type Errors = Partial<Record<keyof LeadInput, string>>;

const EMPTY = {
  full_name: "",
  clinic_name: "",
  email: "",
  phone: "",
  website: "",
  location: "",
  priority_treatment_one: "",
  priority_treatment_two: "",
  improvement_goal: "",
  consent: false,
};

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean | undefined;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium">
        {label}
        {optional && <span className="ml-1 font-normal text-muted-foreground">(optional)</span>}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "w-full border border-border bg-surface px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent";

export function LeadForm({ sourcePage = "/" }: { sourcePage?: string }) {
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
      <div className="border border-accent bg-accent-soft p-8">
        <p className="text-lg font-medium">Thank you.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Your details have been received and Jordan will contact you using the information
          provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="bg-transparent p-5 sm:border sm:border-border sm:bg-background sm:p-8">
      <div className="grid gap-4 sm:gap-5 sm:grid-cols-2">
        <Field id="full_name" label="Full name" error={errors.full_name}>
          <input
            id="full_name"
            className={inputClass}
            value={values.full_name}
            onChange={(e) => set("full_name", e.target.value)}
            autoComplete="name"
          />
        </Field>
        <Field id="clinic_name" label="Business name" error={errors.clinic_name}>
          <input
            id="clinic_name"
            className={inputClass}
            value={values.clinic_name}
            onChange={(e) => set("clinic_name", e.target.value)}
            autoComplete="organization"
          />
        </Field>
        <Field id="email" label="Work email" error={errors.email}>
          <input
            id="email"
            type="email"
            className={inputClass}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            autoComplete="email"
          />
        </Field>
        <Field id="phone" label="Telephone number" optional error={errors.phone}>
          <input
            id="phone"
            type="tel"
            className={inputClass}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            autoComplete="tel"
          />
        </Field>
        <Field id="website" label="Website" error={errors.website}>
          <input
            id="website"
            className={inputClass}
            placeholder="yourbusiness.co.uk"
            value={values.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </Field>
        <Field id="location" label="Town or postcode" error={errors.location}>
          <input
            id="location"
            className={inputClass}
            value={values.location}
            onChange={(e) => set("location", e.target.value)}
          />
        </Field>
        <Field
          id="priority_treatment_one"
          label="Primary offer or audience"
          error={errors.priority_treatment_one}
        >
          <input
            id="priority_treatment_one"
            className={inputClass}
            placeholder="Who you serve, or what you are known for"
            value={values.priority_treatment_one}
            onChange={(e) => set("priority_treatment_one", e.target.value)}
          />
        </Field>
        <Field
          id="priority_treatment_two"
          label="Secondary focus"
          optional
          error={errors.priority_treatment_two}
        >
          <input
            id="priority_treatment_two"
            className={inputClass}
            placeholder="Optional second priority"
            value={values.priority_treatment_two}
            onChange={(e) => set("priority_treatment_two", e.target.value)}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field
          id="improvement_goal"
          label="What should a stronger digital presence achieve for you?"
          error={errors.improvement_goal}
        >
          <textarea
            id="improvement_goal"
            rows={4}
            className={inputClass}
            value={values.improvement_goal}
            onChange={(e) => set("improvement_goal", e.target.value)}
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
        <label htmlFor="consent" className="text-xs text-muted-foreground">
          I agree that LocalEdge may contact me about this enquiry.
        </label>
      </div>
      {errors.consent && (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {errors.consent}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full touch-manipulation bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto sm:py-3"
      >
        {status === "sending" ? "Sending…" : "Request my review"}
      </button>

      {status === "error" && (
        <p className="mt-4 text-sm text-destructive" role="alert">
          Something went wrong. Please try again or email {SITE.contactEmail}.
        </p>
      )}
    </form>
  );
}
