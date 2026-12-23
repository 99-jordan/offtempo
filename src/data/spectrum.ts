/**
 * Spectrum Scan: seven colours. Red to indigo runs from product to sale; violet is
 * the biggest untapped revenue. The team is reviewed inside every colour.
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
    name: "Product",
    question: "Does what you sell match what people want, and can the team deliver more of it tomorrow?",
    measure: "product checks passed",
    hits: 7,
    total: 10,
  },
  {
    key: "orange",
    colour: "Orange",
    hex: "#FF7A1A",
    name: "Offer",
    question: "Is it clear what you sell, who it's for, what it costs and why it's worth paying for?",
    measure: "offer checks passed",
    hits: 8,
    total: 12,
  },
  {
    key: "yellow",
    colour: "Yellow",
    hex: "#FFD23F",
    name: "Marketing",
    question: "Are the right people hearing about you, on purpose, through content, outreach and campaigns?",
    measure: "marketing checks passed",
    hits: 5,
    total: 12,
  },
  {
    key: "green",
    colour: "Green",
    hex: "#2FC973",
    name: "Channels",
    question: "Who else could sell for you, like stockists, resellers or partners, and is there a reason and an easy way for them to?",
    measure: "channel checks passed",
    hits: 1,
    total: 8,
  },
  {
    key: "blue",
    colour: "Blue",
    hex: "#1E8CFF",
    name: "Discovery",
    question: "When buyers search Google or ask ChatGPT, Claude or Gemini who to choose, are you in the answer?",
    measure: "AI answers name the brand",
    hits: 19,
    total: 72,
  },
  {
    key: "indigo",
    colour: "Indigo",
    hex: "#5240FF",
    name: "Sales",
    question: "When someone's interested, is there a clear way to buy, and does anyone follow up?",
    measure: "sales checks passed",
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
