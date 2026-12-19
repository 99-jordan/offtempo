/**
 * Spectrum Scan: seven colours, from the inside of the business (red, long slow
 * waves) out to the biggest untapped revenue (violet, short high-energy waves).
 * Sample figures are for a fictional brand and are labelled as such on the page.
 */

export type SpectrumBand = {
  key: string;
  colour: string;
  hex: string;
  /** Who or what this colour stands for */
  name: string;
  /** The question the scan asks of this colour */
  question: string;
  /** What was counted, in plain words */
  measure: string;
  hits: number;
  total: number;
  /** Violet: counts routes found rather than checks passed */
  potential?: boolean;
};

export const SPECTRUM: readonly SpectrumBand[] = [
  {
    key: "red",
    colour: "Red",
    hex: "#E5243B",
    name: "Inside",
    question: "Do you and your team tell one clear story, and could the business handle more work tomorrow?",
    measure: "inside checks passed",
    hits: 7,
    total: 10,
  },
  {
    key: "orange",
    colour: "Orange",
    hex: "#FF7A1A",
    name: "Offer & brand",
    question: "Is it clear what you sell, who it's for and why it's worth paying for?",
    measure: "offer and brand checks passed",
    hits: 8,
    total: 12,
  },
  {
    key: "yellow",
    colour: "Yellow",
    hex: "#FFD23F",
    name: "Customers",
    question: "Do buyers get it, trust it and act, or does interest drop away before the sale?",
    measure: "customer checks passed",
    hits: 5,
    total: 12,
  },
  {
    key: "green",
    colour: "Green",
    hex: "#2FC973",
    name: "Partners",
    question: "Who could sell, supply or build with you, and is there a reason and an easy way for them to?",
    measure: "partner checks passed",
    hits: 1,
    total: 8,
  },
  {
    key: "blue",
    colour: "Blue",
    hex: "#1E8CFF",
    name: "Search & AI",
    question: "When buyers ask Google, ChatGPT, Claude or Gemini who to choose, are you in the answer?",
    measure: "AI answers name the brand",
    hits: 19,
    total: 72,
  },
  {
    key: "indigo",
    colour: "Indigo",
    hex: "#5240FF",
    name: "Press & community",
    question: "Is there coverage, recognition and word of mouth that others can repeat and check?",
    measure: "press and community checks passed",
    hits: 1,
    total: 10,
  },
  {
    key: "violet",
    colour: "Violet",
    hex: "#A23BFF",
    name: "Untapped revenue",
    question: "Which revenue routes are you not playing yet: partners, commission models, new audiences, pairings?",
    measure: "high-potential revenue routes found, none in play yet",
    hits: 3,
    total: 3,
    potential: true,
  },
];

export function strength(b: SpectrumBand) {
  return b.total === 0 ? 0 : b.hits / b.total;
}

export function statusOf(b: SpectrumBand) {
  if (b.potential) return "Untapped";
  const s = strength(b);
  if (s >= 0.6) return "Bright";
  if (s >= 0.2) return "Faint";
  return "Dark";
}
