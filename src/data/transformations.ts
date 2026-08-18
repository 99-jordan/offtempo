export type EvidencePoint = {
  /** Large status line with the visual authority of a statistic */
  status: string;
  detail: string;
};

export type TransformationCase = {
  id: string;
  name: string;
  initials: string;
  category: string;
  /** Client mark shown top-right on the card */
  logo?: string;
  /** Wider wordmark treatment for horizontal logos */
  logoWide?: boolean;
  /** Opening “From … to …” clause (regular weight) */
  fromClause: string;
  /** Outcome half of the transformation (bold) */
  toClause: string;
  body: string;
  evidence: readonly EvidencePoint[];
  impact: readonly string[];
  /** Founder-owned venture — quieter framing */
  ownVenture?: boolean;
};

/**
 * Evidence is rendered as stacked status|detail rows, so copy can vary
 * in length without breaking visual alignment across cards.
 */
export const TRANSFORMATIONS: readonly TransformationCase[] = [
  {
    id: "ringa-ring",
    name: "Ringa Ring",
    initials: "RR",
    category: "Brand / AI / Digital",
    logo: "/client-logos/ringa-ring.svg",
    fromClause: "From another generic AI voice agent",
    toClause: "to a modern call-handling brand around a problem businesses already understand.",
    body: "I rebuilt Ringa Ring end to end — offer architecture, messaging, identity, digital experience and search visibility. The product stopped leading with “AI technology” and started selling a clearer commercial outcome: better call handling and fewer missed opportunities.",
    evidence: [
      {
        status: "FULL BRAND REBUILD",
        detail: "Positioning, identity and experience rebuilt end to end.",
      },
      {
        status: "HUMANS + AI",
        detail: "Structured for customers and for AI-led discovery.",
      },
      {
        status: "CLEAR OFFER",
        detail: "Technology framed as an immediate business proposition.",
      },
    ],
    impact: [
      "Clearer positioning",
      "Greater trust",
      "Easier AI understanding",
      "More qualified enquiries",
    ],
  },
  {
    id: "pmc",
    name: "PMC",
    initials: "PMC",
    category: "Brand / Property / Digital",
    logo: "/client-logos/pmc.png",
    fromClause: "From one presence serving mixed audiences",
    toClause: "to two clearly differentiated service brands inside one coherent business.",
    body: "I led brand discovery across PMC Executive and PMC Collective, creating two market-facing platforms around distinct propositions while keeping a connected identity. Positioning, interaction and first impressions were rebuilt rather than simply reskinned.",
    evidence: [
      {
        status: "2 EXPERIENCES",
        detail: "Dedicated platforms for Executive and Collective.",
      },
      {
        status: "1 ECOSYSTEM",
        detail: "Two offers clarified without fragmenting the business.",
      },
      {
        status: "DISCOVERY → BUILD",
        detail: "Strategy carried into the customer-facing experience.",
      },
    ],
    impact: [
      "Clearer positioning",
      "Better first impressions",
      "Stronger digital presence",
      "Greater trust",
    ],
  },
  {
    id: "solma-ai",
    name: "Solma AI",
    initials: "SA",
    category: "Product / Startup / AI",
    logo: "/client-logos/solma.png",
    fromClause: "From an early-stage AI proposition",
    toClause: "to a working product with a credible market-facing presence.",
    body: "I helped turn Solma from concept into something people could experience — developing the MVP, transforming its digital launch platform and sharpening how the product was communicated. That credibility helped secure its first brand collaboration.",
    evidence: [
      {
        status: "WORKING MVP",
        detail: "Concept translated into something tangible and usable.",
      },
      {
        status: "1ST COLLABORATION",
        detail: "Credibility that helped secure an early partnership.",
      },
      {
        status: "LAUNCH PLATFORM",
        detail: "A stronger market-facing experience around the product.",
      },
    ],
    impact: [
      "Greater trust",
      "Better first impressions",
      "Increased visibility",
      "Stronger digital presence",
    ],
  },
  {
    id: "salt-atlas",
    name: "Salt Atlas",
    initials: "SX",
    category: "SEO / Travel / Growth",
    logo: "/client-logos/salt-atlas.png",
    fromClause: "From an emerging surf-expedition company",
    toClause: "to a more discoverable, credible and partner-ready digital brand.",
    body: "I focused on how Salt Atlas is found and understood — SEO strategy, AI SEO, search architecture, redirects and the wider digital presence. That foundation also supported partnership outreach and more credible collaboration conversations.",
    evidence: [
      {
        status: "SEARCH ARCHITECTURE",
        detail: "SEO shaped around journeys that matter commercially.",
      },
      {
        status: "AI DISCOVERABILITY",
        detail: "Structure designed for search and AI-led discovery.",
      },
      {
        status: "PARTNERSHIPS",
        detail: "Digital credibility extended into outreach work.",
      },
    ],
    impact: [
      "Increased visibility",
      "Easier AI understanding",
      "Greater trust",
      "Stronger digital presence",
    ],
  },
  {
    id: "trouser-project",
    name: "Trouser Project",
    initials: "TP",
    category: "Fashion / Brand / Creative",
    logo: "/client-logos/trouser-project.png",
    fromClause: "From a local Manchester fashion business",
    toClause: "to a distinctive brand capable of travelling beyond its immediate community.",
    body: "I worked at the foundations — clarifying identity, directing photography and video, shaping visual language and building a stronger local presence. That consistency improved first impressions locally and gave the brand a base for wider national visibility.",
    evidence: [
      {
        status: "LOCAL → NATIONAL",
        detail: "Local foundations built to support wider recognition.",
      },
      {
        status: "CREATIVE DIRECTION",
        detail: "Identity, photography and marketing under one direction.",
      },
      {
        status: "BRAND CONSISTENCY",
        detail: "A recognisable presence across physical and digital.",
      },
    ],
    impact: [
      "Better first impressions",
      "Greater trust",
      "Increased visibility",
      "Stronger digital presence",
    ],
  },
  {
    id: "maples",
    name: "Maples",
    initials: "M",
    category: "Hospitality / Digital",
    logo: "/client-logos/maples.png",
    fromClause: "From a café with almost no digital footprint",
    toClause: "to a modern brand that can be discovered, understood and bought from online.",
    body: "I am building Maples' first dedicated digital presence — translating a physical business into a market-facing brand, developing its first platform and introducing click-and-collect so attention becomes orders rather than passive information.",
    evidence: [
      {
        status: "0 → 1 PRESENCE",
        detail: "The café's first dedicated digital home online.",
      },
      {
        status: "CLICK + COLLECT",
        detail: "Digital attention turned directly into transactions.",
      },
      {
        status: "PHYSICAL → DIGITAL",
        detail: "A local business repositioned for modern behaviour.",
      },
    ],
    impact: [
      "Stronger digital presence",
      "Better first impressions",
      "Increased visibility",
      "Active digital conversion",
    ],
  },
  {
    id: "florentis-ai",
    name: "Florentis AI",
    initials: "FA",
    category: "Positioning / AI / Consulting",
    logo: "/client-logos/florentis.png",
    fromClause: "From a broad, generic AI consultancy",
    toClause: "to a focused proposition with a clearer reason to choose it.",
    body: "I helped Florentis rethink how it presented its consultancy — narrowing the offer, clarifying positioning and rebuilding the digital experience around what it could genuinely deliver. Generic AI language gave way to clearer customer-facing value.",
    evidence: [
      {
        status: "OFFER REFOCUSED",
        detail: "Broad capability turned into clearer commercial services.",
      },
      {
        status: "PRESENCE REBUILT",
        detail: "Messaging and experience aligned to the new direction.",
      },
      {
        status: "CATEGORY CLARITY",
        detail: "Generic AI language replaced by clearer customer value.",
      },
    ],
    impact: [
      "Clearer positioning",
      "Greater trust",
      "Easier AI understanding",
      "More qualified enquiries",
    ],
  },
  {
    id: "juepitah",
    name: "Juepitah",
    initials: "J",
    category: "Founder / Fashion / Art",
    ownVenture: true,
    logo: "/client-logos/juepitah.png",
    fromClause: "From hand-painted clothing as a starting point",
    toClause: "to a fully realised slow-fashion and wearable-art brand.",
    body: "Juepitah was my proving ground. I built the business from the ground up — product, identity, positioning, creative direction and marketing. Painted clothing became wearable art, opening exhibition and sales opportunities far beyond the original starting point.",
    evidence: [
      {
        status: "0 → BRAND",
        detail: "Created, positioned and developed from the ground up.",
      },
      {
        status: "CLOTHING → ART",
        detail: "A fundamental repositioning rather than a cosmetic rebrand.",
      },
      {
        status: "EXHIBITION + SALES",
        detail: "Opportunities opened far beyond the original starting point.",
      },
    ],
    impact: [
      "Clearer positioning",
      "Greater trust",
      "Better first impressions",
      "Increased visibility",
    ],
  },
] as const;
