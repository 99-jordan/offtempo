export type MomentumDimension =
  | "Clarity"
  | "Momentum"
  | "Proof"
  | "Reach"
  | "Conversion";

export type LayerDefinition = {
  id: MomentumDimension;
  number: string;
  question: string;
  summary: string;
  plain: string;
};

/** Momentum Index dimensions — used on /approach and sample report. */
export const MOMENTUM_DIMENSIONS: readonly LayerDefinition[] = [
  {
    id: "Clarity",
    number: "01",
    question: "Does the market understand what you do and why it matters?",
    summary:
      "Positioning, offer architecture and messaging — the foundation every other lever depends on.",
    plain: "Be clear",
  },
  {
    id: "Momentum",
    number: "02",
    question: "Does how you show up match the quality of the business?",
    summary:
      "Brand, website and touchpoints aligned so the business feels as capable as it is.",
    plain: "Look aligned",
  },
  {
    id: "Proof",
    number: "03",
    question: "Is there enough evidence for people to believe you?",
    summary: "Case studies, reviews, credentials and authority made visible before the conversation.",
    plain: "Be believed",
  },
  {
    id: "Reach",
    number: "04",
    question: "Can the right people — and the systems assisting them — find you?",
    summary: "Search, AI visibility, partnerships and channels that put you in the consideration set.",
    plain: "Be found",
  },
  {
    id: "Conversion",
    number: "05",
    question: "Does attention turn into meaningful commercial action?",
    summary:
      "Journeys, offers and follow-up that remove friction between interest and commitment.",
    plain: "Convert",
  },
] as const;

/** @deprecated Use MOMENTUM_DIMENSIONS */
export const PRESENCE_LAYERS = MOMENTUM_DIMENSIONS;

export const REVIEW_DELIVERABLES = [
  {
    title: "Executive diagnosis",
    body: "A concise assessment of what is slowing momentum in the market.",
  },
  {
    title: "Market + competitor intelligence",
    body: "Relevant competitors, category patterns and meaningful opportunities.",
  },
  {
    title: "Digital footprint research",
    body: "Website, search, profiles, reviews and other decision surfaces relevant to that business.",
  },
  {
    title: "Human + machine interpretation",
    body: "How clearly prospective customers and digital systems can understand and represent the business.",
  },
  {
    title: "Momentum Index assessment",
    body: "Clarity, Momentum, Proof, Reach and Conversion.",
  },
  {
    title: "Momentum Index",
    body: "A structured score out of 100 showing where the business is currently strongest and weakest.",
  },
  {
    title: "Three priority opportunities",
    body: "The highest-leverage changes rather than an overwhelming dump of minor issues.",
  },
  {
    title: "Recommended Transformation path",
    body: "What should happen, in what sequence and why.",
  },
  {
    title: "Written report + debrief",
    body: "A decision-ready report and one conversation to walk through it.",
  },
] as const;
