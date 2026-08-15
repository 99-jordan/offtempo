import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const websitePattern =
  /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/[^\s]*)?$/i;

export const leadSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(100),
  clinic_name: z.string().trim().min(2, "Please enter your business name").max(120),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address")
    .max(255),
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .or(z.literal("")),
  website: z
    .string()
    .trim()
    .max(255)
    .regex(websitePattern, "Please enter a valid website address"),
  location: z.string().trim().min(2, "Please enter a town or postcode").max(120),
  priority_treatment_one: z
    .string()
    .trim()
    .min(2, "Please enter your primary offer or audience")
    .max(120),
  priority_treatment_two: z.string().trim().max(120).optional().or(z.literal("")),
  improvement_goal: z
    .string()
    .trim()
    .min(10, "Please tell us a little more")
    .max(1000),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm we may contact you" }),
  }),
});

export type LeadInput = z.infer<typeof leadSchema>;

/**
 * ---------------------------------------------------------------------------
 * SUBMISSION LOGIC — single point of integration.
 * Swap the body of this function to send leads somewhere else (CRM, email API)
 * without touching the form component.
 * ---------------------------------------------------------------------------
 */
export async function submitLead(
  input: LeadInput,
  sourcePage: string,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const { error } = await supabase.from("visibility_leads").insert({
    full_name: input.full_name,
    clinic_name: input.clinic_name,
    email: input.email,
    phone: input.phone ? input.phone : null,
    website: input.website,
    location: input.location,
    priority_treatment_one: input.priority_treatment_one,
    priority_treatment_two: input.priority_treatment_two
      ? input.priority_treatment_two
      : null,
    improvement_goal: input.improvement_goal,
    consent: input.consent,
    source_page: sourcePage,
  });

  if (error) {
    console.error("Lead submission failed", error.message);
    return { ok: false, message: error.message };
  }

  return { ok: true };
}
