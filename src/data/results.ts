import type { AngleSlug } from "@/data/angles";
import type { ResultItem } from "@/components/site/ResultsList";

/** Homepage “What we change” — links to /angles */
export const RESULTS: readonly ResultItem[] = [
  {
    title: "Make the business easier to understand",
    tagline:
      "Clarify the offer, positioning and brand so customers quickly understand what you do, who it's for and why they should choose you.",
    pillar: "understand",
  },
  {
    title: "Build consistent demand",
    tagline:
      "Create a marketing system that brings the right people in through content, outreach, search, partnerships and campaigns.",
    pillar: "demand",
  },
  {
    title: "Turn interest into revenue",
    tagline:
      "Build the sales journey behind the marketing — capture, qualification, CRM, follow-up, pipeline and ownership.",
    pillar: "revenue",
  },
  {
    title: "Build for how customers discover businesses now",
    tagline:
      "Improve website, search and structure so the business is understood by people, Google and AI-powered discovery.",
    pillar: "discovery",
  },
] as const satisfies readonly ResultItem[];

export type { AngleSlug };