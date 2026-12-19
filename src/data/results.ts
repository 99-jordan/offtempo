import type { AngleSlug } from "@/data/angles";
import type { ResultItem } from "@/components/site/ResultsList";

/** Homepage “What we change” — links to /angles */
export const RESULTS: readonly ResultItem[] = [
  {
    title: "Product & Offer",
    tagline:
      "Shape what you sell, and how you price and package it, around what people will actually pay for.",
    pillar: "understand",
  },
  {
    title: "Marketing Engine",
    tagline:
      "Put the right offer in front of the right people, on purpose: content, outreach, partnerships and campaigns.",
    pillar: "demand",
  },
  {
    title: "Search & AI Discovery",
    tagline:
      "Make sure people, Google and AI tools can find you, understand you and recommend you.",
    pillar: "discovery",
  },
  {
    title: "Sales System",
    tagline:
      "Turn interest into sales with a pipeline you can see: capture, follow-up, CRM and ownership.",
    pillar: "revenue",
  },
] as const satisfies readonly ResultItem[];

export type { AngleSlug };