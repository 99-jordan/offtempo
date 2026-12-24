import { z } from "zod";
import { createServerFn } from "@tanstack/react-start";
import { SITE } from "@/lib/site-config";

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

type MailEnv = {
  /** Cloudflare Email Service binding, set up in vite.config.ts */
  EMAIL?: {
    send(message: {
      from: { email: string; name: string };
      to: string;
      replyTo: { email: string; name: string };
      subject: string;
      text: string;
    }): Promise<unknown>;
  };
  /**
   * The inbox that gets enquiries. A secret on the Worker, because this repo is
   * public. It must be a verified destination address in Cloudflare.
   */
  ENQUIRY_TO?: string;
};

const mailSchema = leadSchema.extend({
  // The scan form packs several answers into the message
  message: z.string().trim().min(1).max(2000),
  source_page: z.string().max(200),
});

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

const sendLead = createServerFn({ method: "POST" })
  .validator((data: unknown) => mailSchema.parse(data))
  .handler(async ({ data }) => {
    const { env } = (await import("cloudflare:workers")) as { env: MailEnv };
    if (!env.EMAIL || !env.ENQUIRY_TO) throw new Error("Enquiry email is not set up");

    const name = oneLine(data.full_name);
    const kind = data.source_page === "/book-call" ? "Call request" : "New enquiry";
    await env.EMAIL.send({
      from: { email: SITE.contactEmail, name: `${SITE.name} website` },
      to: env.ENQUIRY_TO,
      replyTo: { email: data.email, name },
      subject: `${kind}: ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${data.email}`,
        `Website: ${data.website || "(none given)"}`,
        `Page: ${data.source_page}`,
        "",
        data.message,
        "",
        "Reply to this email to answer them directly.",
      ].join("\n"),
    });
  });

/**
 * SUBMISSION LOGIC: single point of integration for every form on the site.
 * Each enquiry is emailed to OffTempo by Cloudflare; nothing is stored here.
 */
export async function submitLead(
  input: LeadInput,
  sourcePage: string,
): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    await sendLead({ data: { ...input, source_page: sourcePage } });
    return { ok: true };
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : String(cause);
    console.error("Lead submission failed", message);
    return { ok: false, message };
  }
}
