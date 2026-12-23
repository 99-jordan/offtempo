import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const websitePattern = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/[^\s]*)?$/i;

export const leadSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  website: z
    .string()
    .trim()
    .max(255)
    .regex(websitePattern, "Please enter a valid website address")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little more").max(1000),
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
 * Requires the `enquiries` table (supabase/migrations/20261211_enquiries.sql).
 * ---------------------------------------------------------------------------
 */
export async function submitLead(
  input: LeadInput,
  sourcePage: string,
): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const { error } = await supabase.from("enquiries").insert({
      full_name: input.full_name,
      email: input.email,
      website: input.website ? input.website : null,
      message: input.message,
      consent: input.consent,
      source_page: sourcePage,
    });
    if (error) throw error;
  } catch (cause) {
    // Also catches a build with no database keys, so the form says so instead of hanging
    const message =
      cause instanceof Error ? cause.message : String((cause as { message?: string })?.message);
    console.error("Lead submission failed", message);
    return { ok: false, message };
  }

  return { ok: true };
}
