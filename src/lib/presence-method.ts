export type PresenceStageId =
  | "position"
  | "structure"
  | "authority"
  | "visibility"
  | "growth";

export type PresenceStage = {
  id: PresenceStageId;
  number: string;
  title: string;
  question: string;
  evidence: string;
  decision: string;
  change: string;
  outcome: string;
  connects: PresenceStageId[];
};

/** Five-stage Presence Method — interconnected diagnostic framework for /approach */
export const PRESENCE_METHOD_STAGES: readonly PresenceStage[] = [
  {
    id: "position",
    number: "01",
    title: "Position",
    question: "What is this business for, and who should believe that?",
    evidence:
      "Category language, offer architecture, pricing signals, competitor contrast and the story leadership tells in conversation.",
    decision:
      "Whether the market can distinguish the business — or is guessing from a list of capabilities.",
    change: "Sharper positioning, audience focus and owned claims carried across surfaces.",
    outcome: "A clear commercial identity people can repeat back without paraphrasing.",
    connects: ["structure", "authority"],
  },
  {
    id: "structure",
    number: "02",
    title: "Structure",
    question: "Does information design explain the offer — or obscure it?",
    evidence:
      "Website hierarchy, service pages, navigation, profiles, schema and how proof is placed relative to claims.",
    decision:
      "Whether understanding is helped by architecture — or left to the prospect’s patience.",
    change: "Information hierarchy, page logic, messaging systems and coherent visual language.",
    outcome: "Surfaces that explain faster than a sales conversation would need to.",
    connects: ["position", "visibility"],
  },
  {
    id: "authority",
    number: "03",
    title: "Authority",
    question: "Is belief supported before anyone speaks to you?",
    evidence:
      "Reviews, cases, credentials, press, founder visibility, third-party mentions and consistency of proof.",
    decision: "Whether trust is earned in public — or requested as a leap of faith.",
    change: "Proof systems, reputation surfacing and evidence at points of evaluation.",
    outcome: "Credibility that prospects can verify without asking permission.",
    connects: ["structure", "growth"],
  },
  {
    id: "visibility",
    number: "04",
    title: "Visibility",
    question: "Can the right people — and the systems assisting them — encounter you accurately?",
    evidence:
      "Search performance, local and category queries, entity consistency, AI-readable facts and channel presence.",
    decision:
      "Whether discovery puts you in the consideration set — with an accurate representation.",
    change: "Technical SEO, entity hygiene, content that answers real queries, listing accuracy.",
    outcome: "Being findable with the same story you tell on your owned surfaces.",
    connects: ["authority", "growth"],
  },
  {
    id: "growth",
    number: "05",
    title: "Growth",
    question: "Does interest convert into the action that matters commercially?",
    evidence:
      "Enquiry paths, forms, scheduling, follow-up, CRM signals, offer sequencing and drop-off points.",
    decision: "Whether momentum is captured — or dissipated after the first click.",
    change: "Conversion paths, enquiry design, measurement and commercial follow-through.",
    outcome: "A decision environment where choosing you feels obvious, not effortful.",
    connects: ["visibility", "position"],
  },
] as const;

export const PRESENCE_METHOD_TAGLINE =
  "Position → Structure → Authority → Visibility → Growth";